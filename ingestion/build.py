"""Build a private, content-addressed snapshot from VCP3 sources."""

import argparse
import io
import re
import shutil
import zipfile
from collections import defaultdict
from pathlib import Path
from PIL import Image, ImageOps
from ingestion.audit import ROOT, PRIVATE, RAG, audit, digest, json, lines, write


def keep(data, suffix):
    name = digest(data) + suffix
    path = PRIVATE / "objects" / name
    if not path.exists():
        path.write_bytes(data)
    return name


def thumbnail(data):
    with Image.open(io.BytesIO(data)) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        im.thumbnail((800, 520))
        out = io.BytesIO()
        im.save(out, "WEBP", quality=82)
        return keep(out.getvalue(), ".webp")


def build(folder):
    report = audit(folder)
    by_name = defaultdict(list)
    by_hash = {}
    for entry in report["files"]:
        path = folder / entry["path"]
        by_name[path.name].append(path)
        by_hash[entry["sha256"]] = path
    # Restore referenced originals from supplied archive members when loose copies are absent.
    for entry in report["files"]:
        if not entry["name"].lower().endswith(".zip"):
            continue
        with zipfile.ZipFile(folder / entry["path"]) as archive:
            for member in entry.get("members", []):
                sha = member["sha256"]
                if member["name"].lower().endswith(".docx") and sha not in by_hash:
                    (PRIVATE / "objects").mkdir(exist_ok=True)
                    by_hash[sha] = (
                        PRIVATE
                        / "objects"
                        / keep(archive.read(member["name"]), ".docx")
                    )

    def source(name):
        candidates = by_name[name]
        if len({digest(f.read_bytes()) for f in candidates}) != 1:
            raise ValueError("Fonte ambígua ou ausente: " + name)
        return candidates[0]

    def source_jsonl(name):
        return lines(source(name).read_bytes())

    def source_json(name):
        return json.loads(source(name).read_bytes())

    (PRIVATE / "objects").mkdir(exist_ok=True)
    docs = {}
    media = {}
    resources = {}
    groups = {}
    rag = source_jsonl(RAG)
    txt = source("VCP3_VSOP_CONSOLIDADO_INTEGRAL.txt").read_text(encoding="utf-8")
    sections = re.split(r"(?m)^DOCUMENTO (\d{3}) — [^\n]+\n", txt)
    blocks = dict(zip(sections[1::2], sections[2::2]))
    for r in rag:
        did = r["document_id"]
        sha = r["sha256_docx"]
        if did not in docs:
            file = by_hash.get(sha)
            if file:
                target = PRIVATE / "objects" / (sha + ".docx")
                if not target.exists():
                    shutil.copyfile(file, target)
                resources[did] = dict(
                    file=target.name, name=Path(r["caminho_docx"]).name
                )
            docs[did] = dict(
                id=did,
                title=r["titulo"],
                group=r["equipamento"],
                code=r["sop"],
                revision=r["revisao"],
                date=r["data_revisao"],
                archived=r["status_documental"] == "arquivado",
                tags=r["categorias_busca"],
                alerts=r["alertas_editoriais"],
                versions=r["versoes_mesmo_codigo"],
                refs=r["referencias_vsop"],
                path=r["caminho_docx"],
                sha256=sha,
                original=bool(file),
                chunks=[],
            )
        if r["tipo"] == "texto_fonte":
            if r["texto"] not in blocks.get(did[1:], ""):
                raise ValueError("Texto divergente " + r["chunk_id"])
            docs[did]["chunks"].append(
                dict(
                    id=r["chunk_id"],
                    section=r["secao"],
                    lines=r.get("linhas_locais", []),
                    text=r["texto"],
                )
            )
    occurrence = source_jsonl("VCP3_INDICE_VISUAL.jsonl")
    curation = {
        r["media_id"]: r["descricao_visual_preliminar"]
        for r in source_json("VCP3_AMOSTRA_CURADORIA.json")
    }
    for did, doc in docs.items():
        if not doc["original"]:
            continue
        with zipfile.ZipFile(by_hash[doc["sha256"]]) as z:
            for r in (o for o in occurrence if o["document_id"] == did):
                mid = r["media_id"]
                b = z.read(r["caminho_interno"])
                if digest(b) != r["sha256"]:
                    raise ValueError("Mídia divergente " + mid)
                if mid not in media:
                    suffix = ".jpg" if r["extensao"] == ".mpo" else r["extensao"]
                    resources[mid] = dict(
                        file=keep(b, suffix), name=mid + suffix, thumb=thumbnail(b)
                    )
                    media[mid] = dict(
                        id=mid,
                        description=curation.get(mid, "Ilustração do documento"),
                        groups=[],
                        docs=[],
                        anchors={},
                        kind="image",
                        curated=mid in curation,
                        sha256=r["sha256"],
                        source="VCP3_INDICE_VISUAL.jsonl",
                    )
                m = media[mid]
                if did not in m["docs"]:
                    m["docs"].append(did)
                if doc["group"] not in m["groups"]:
                    m["groups"].append(doc["group"])
                m["anchors"].setdefault(did, []).extend(
                    a["paragrafo_xml"] for a in r["ancoras"]
                )
    with zipfile.ZipFile(source("VCP3_POD_EXPANSAO_OPERACIONAL_01.zip")) as z:
        groups = {r["id"]: r for r in lines(z.read("01_ATIVOS.jsonl"))}
        failures = lines(z.read("02_FALHAS_POD.jsonl"))
        components = lines(z.read("06_COMPONENTES_PECAS.jsonl"))
        checks = lines(z.read("03_CHECKLISTS_POD.jsonl"))
    with zipfile.ZipFile(source("VCP3_POD_ACERVO_MULTIMIDIA_02.zip")) as z:
        for r in lines(z.read("03_FOTOS_ORIGINAIS.jsonl")):
            b = z.read(r["arquivo"])
            if digest(b) != r["sha256"]:
                raise ValueError(r["id"])
            mid = r.get("media_id", r["id"])
            resources[mid] = dict(
                file=keep(b, ".jpg"),
                name=r["arquivo_original"].split("/")[-1],
                thumb=thumbnail(b),
            )
            if mid not in media:
                media[mid] = dict(
                    id=mid,
                    groups=[r["equipamento"]],
                    docs=[],
                    anchors={},
                    kind="image",
                    sha256=r["sha256"],
                )
            media[mid].update(
                description=r["descricao"],
                curated=True,
                photo=r["id"],
                source="03_FOTOS_ORIGINAIS.jsonl",
            )
        training = lines(z.read("02_TRILHAS_DIDATICAS.jsonl"))
        external = lines(z.read("01_FONTES_EXTERNAS.jsonl"))
    catalog = dict(
        equipment=groups,
        documents=docs,
        media=media,
        training=training,
        external=external,
        failures=failures,
        components=components,
        checks=checks,
        general_components=source_json("VCP3_CATALOGO_COMPONENTES.json"),
        candidates=source_jsonl("VCP3_CATALOGO_FALHAS.jsonl"),
        resources=resources,
    )
    write(PRIVATE / "catalog.json", catalog)
    write(
        PRIVATE / "MEDIA_MANIFEST.json", dict(occurrences=occurrence, resources=media)
    )
    for n in ["DOCUMENT_REGISTRY.json", "MEDIA_MANIFEST.json"]:
        shutil.copyfile(PRIVATE / n, ROOT / n)
    print(
        len(media),
        "mídias únicas disponíveis,",
        len(components),
        "componentes e",
        len(training),
        "trilhas.",
    )


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("folder", type=Path)
    build(p.parse_args().folder.resolve())
