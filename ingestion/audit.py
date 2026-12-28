"""Read-only inventory. Never execute macros, SQL, HTML or scripts from a source."""

import argparse
import hashlib
import json
import os
import zipfile
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PRIVATE = ROOT / "private"
EXPECTED = [
    "maquinário vcp3.zip",
    "VSOP’S POD VCP3.zip",
    "VSOP’S POD VCP3(9).zip",
    "VCP3_ACERVO_VISUAL_ORIGINAL.zip",
]
RAG = "VCP3_INDICE_RAG.jsonl"


def digest(data):
    return hashlib.sha256(data).hexdigest()


def lines(data):
    return [json.loads(x) for x in data.splitlines() if x.strip()]


def write(path, obj):
    temp = path.with_suffix(".new")
    temp.write_text(json.dumps(obj, ensure_ascii=False, indent=2), encoding="utf-8")
    os.replace(temp, path)


def audit(folder):
    from xml.etree import ElementTree

    files = sorted(f for f in folder.rglob("*") if f.is_file())
    registry, contents, by_hash, by_name = [], {}, defaultdict(list), defaultdict(set)
    media = set()
    for f in files:
        raw = f.read_bytes()
        sha = digest(raw)
        rel = str(f.relative_to(folder))
        entry = dict(
            path=rel, name=f.name, sha256=sha, bytes=len(raw), classification="restrito"
        )
        registry.append(entry)
        by_name[f.name].add(sha)
        by_hash[sha].append(rel)
        contents[sha] = f
        if f.suffix.lower() in {".zip", ".docx"}:
            with zipfile.ZipFile(f) as z:
                if sum(x.file_size for x in z.infolist()) > 1_500_000_000:
                    raise ValueError("Arquivo excede o limite de inspeção")
                members = []
                for info in z.infolist():
                    if info.is_dir():
                        continue
                    blob = z.read(info)
                    h = digest(blob)
                    members.append(dict(name=info.filename, sha256=h, bytes=len(blob)))
                    by_hash[h].append(rel + "!" + info.filename)
                    by_name[Path(info.filename).name].add(h)
                    if info.filename.startswith("word/media/"):
                        media.add(h)
                    elif info.filename.endswith(".jsonl"):
                        lines(blob)
                    elif info.filename.endswith(".json"):
                        json.loads(blob)
                    elif info.filename == "word/document.xml":
                        ElementTree.fromstring(blob)
                entry["members"] = members
        elif f.suffix == ".jsonl":
            entry["records"] = len(lines(raw))
        elif f.suffix == ".json":
            json.loads(raw)
        elif f.suffix.lower() in [".md", ".txt", ".html", ".sql"]:
            entry["text_chars"] = len(raw.decode("utf-8-sig"))
    rags = [f for f in files if f.name == RAG]
    if len({digest(f.read_bytes()) for f in rags}) != 1:
        raise ValueError("Índice RAG ausente ou ambíguo")
    rows = lines(rags[0].read_bytes())
    docs = {r["document_id"]: r for r in rows}
    available_docx = {
        e["sha256"] for e in registry if e["name"].lower().endswith(".docx")
    }
    available_docx.update(
        m["sha256"]
        for e in registry
        if e["name"].lower().endswith(".zip")
        for m in e.get("members", [])
        if m["name"].lower().endswith(".docx")
    )
    matches = {k: v["sha256_docx"] in available_docx for k, v in docs.items()}
    codes = defaultdict(list)
    for k, d in docs.items():
        if d["sop"]:
            codes[d["sop"]].append(k)
    audit_report = dict(
        files=registry,
        duplicates={h: n for h, n in by_hash.items() if len(n) > 1},
        divergent_names={k: sorted(v) for k, v in by_name.items() if len(v) > 1},
        missing=[n for n in EXPECTED if n not in by_name],
        rag_source_matches=matches,
        same_code_versions={k: v for k, v in codes.items() if len(v) > 1},
        document_status=dict(Counter(v["status_documental"] for v in docs.values())),
        media_hashes_in_docx=len(media),
        rag_rows=len(rows),
        document_count=len(docs),
    )
    PRIVATE.mkdir(exist_ok=True)
    write(PRIVATE / "DOCUMENT_REGISTRY.json", audit_report)
    print(
        len(files),
        "anexos,",
        len(docs),
        "documentos no índice,",
        sum(matches.values()),
        "originais com hash correspondente.",
    )
    return audit_report


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("folder", type=Path)
    audit(p.parse_args().folder.resolve())
