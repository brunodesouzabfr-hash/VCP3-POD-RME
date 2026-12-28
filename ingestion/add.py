"""Prepare passive files for local review, then publish selected IDs atomically."""

import argparse
import csv
import io
import json
import sqlite3
import subprocess
import tempfile
import zipfile
from pathlib import Path, PurePosixPath
from xml.etree import ElementTree
from ingestion.audit import PRIVATE, digest

TEXT = {".md", ".txt", ".csv", ".json", ".jsonl"}
IMAGE = {".jpg", ".jpeg", ".png", ".webp"}
SUPPORTED = TEXT | IMAGE | {".mp4", ".zip", ".pdf", ".docx"}
MAX_BYTES = 512 * 1024 * 1024


def db():
    PRIVATE.mkdir(exist_ok=True)
    (PRIVATE / "objects").mkdir(exist_ok=True)
    c = sqlite3.connect(PRIVATE / "imports.sqlite", timeout=30)
    c.execute(
        "CREATE TABLE IF NOT EXISTS items(id TEXT PRIMARY KEY, sha TEXT UNIQUE, data TEXT, approved INTEGER DEFAULT 0)"
    )
    c.execute("CREATE TABLE IF NOT EXISTS origins(id TEXT, path TEXT, UNIQUE(id,path))")
    return c


def members(z):
    entries = [x for x in z.infolist() if not x.is_dir()]
    if len(entries) > 6000 or sum(x.file_size for x in entries) > MAX_BYTES * 3:
        raise ValueError("Limite de expansão excedido")
    for x in entries:
        name = PurePosixPath(x.filename.replace("\\", "/"))
        if (
            name.is_absolute()
            or ".." in name.parts
            or x.flag_bits & 1
            or x.file_size > MAX_BYTES
        ):
            raise ValueError("Membro de arquivo inválido")
    return entries


def sections(raw, ext):
    if ext == ".docx":
        with zipfile.ZipFile(io.BytesIO(raw)) as z:
            members(z)
            xml = z.read("word/document.xml")
            if b"<!DOCTYPE" in xml:
                raise ValueError("DTD não permitido")
            doc = ElementTree.fromstring(xml)
            ns = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
            return [
                ("parágrafo " + str(i), "".join(t.text or "" for t in p.iter(ns + "t")))
                for i, p in enumerate(doc.iter(ns + "p"), 1)
            ]
    if ext == ".pdf":
        if not raw.startswith(b"%PDF-"):
            raise ValueError("PDF inválido")
        from pypdf import PdfReader

        reader = PdfReader(io.BytesIO(raw))
        return [
            ("página " + str(i), p.extract_text() or "")
            for i, p in enumerate(reader.pages, 1)
        ]
    text = raw.decode("utf-8-sig")
    if ext == ".json":
        json.loads(text)
    if ext == ".jsonl":
        for line in text.splitlines():
            if line.strip():
                json.loads(line)
    if ext == ".csv":
        list(csv.reader(io.StringIO(text), strict=True))
    rows = text.splitlines()
    return [
        (
            "linhas " + str(i + 1) + "–" + str(min(i + 30, len(rows))),
            "\n".join(rows[i : i + 30]),
        )
        for i in range(0, len(rows), 30)
    ]


def stage(c, raw, name, origin, depth=0):
    from PIL import Image
    from ingestion.build import keep, thumbnail

    ext = Path(name).suffix.lower()
    if ext not in SUPPORTED:
        return []
    sha = digest(raw)
    id = "X-" + sha[:32]
    c.execute("INSERT OR IGNORE INTO origins VALUES(?,?)", (id, origin))
    if c.execute("SELECT 1 FROM items WHERE sha=?", (sha,)).fetchone():
        return [id]
    if len(raw) > MAX_BYTES:
        raise ValueError("Arquivo excede 512 MiB")
    data = {
        "name": Path(name).name,
        "sha": sha,
        "ext": ext,
        "kind": "document",
        "chunks": [],
    }
    ids = [id]
    if ext == ".zip":
        if depth >= 2:
            raise ValueError("Aninhamento ZIP excedido")
        data["kind"] = "container"
        with zipfile.ZipFile(io.BytesIO(raw)) as z:
            for x in members(z):
                if Path(x.filename).suffix.lower() in SUPPORTED:
                    ids.extend(
                        stage(
                            c,
                            z.read(x),
                            x.filename,
                            origin + "!" + x.filename,
                            depth + 1,
                        )
                    )
    elif ext in IMAGE:
        with Image.open(io.BytesIO(raw)) as im:
            expected = {
                ".jpg": "JPEG",
                ".jpeg": "JPEG",
                ".png": "PNG",
                ".webp": "WEBP",
            }[ext]
            if im.format != expected or im.width * im.height > 60_000_000:
                raise ValueError("Imagem inválida")
            im.verify()
        data.update(kind="image", thumb=thumbnail(raw))
    elif ext == ".mp4":
        if len(raw) < 12 or raw[4:8] != b"ftyp":
            raise ValueError("Contêiner MP4 inválido")
        with tempfile.TemporaryDirectory(dir=PRIVATE) as t:
            f = Path(t) / "check.mp4"
            f.write_bytes(raw)
            report = subprocess.run(
                [
                    "ffprobe",
                    "-v",
                    "error",
                    "-protocol_whitelist",
                    "file",
                    "-select_streams",
                    "v",
                    "-show_entries",
                    "stream=codec_type",
                    "-of",
                    "csv=p=0",
                    str(f),
                ],
                capture_output=True,
                check=True,
                timeout=30,
            )
            if b"video" not in report.stdout:
                raise ValueError("MP4 sem trilha de vídeo")
            poster = Path(t) / "poster.jpg"
            subprocess.run(
                [
                    "ffmpeg",
                    "-v",
                    "error",
                    "-protocol_whitelist",
                    "file",
                    "-i",
                    str(f),
                    "-frames:v",
                    "1",
                    "-vf",
                    "scale=480:-2",
                    str(poster),
                ],
                check=True,
                timeout=45,
            )
            data["thumb"] = thumbnail(poster.read_bytes())
        data["kind"] = "video"
    else:
        for label, text in sections(raw, ext):
            if text.strip():
                data["chunks"].append(
                    dict(
                        id=f"{id}-{len(data['chunks']) + 1}",
                        section=label,
                        text=text,
                        lines=[],
                    )
                )
    data["file"] = keep(raw, ext)
    c.execute(
        "INSERT INTO items(id,sha,data) VALUES(?,?,?)",
        (id, sha, json.dumps(data, ensure_ascii=False)),
    )
    return ids


def approve(c, id, group, title, doc=None):
    from api.library import Library

    lib = Library(PRIVATE / "catalog.json")
    if group not in lib.data["equipment"]:
        raise ValueError("Família fora do inventário")
    row = c.execute("SELECT data FROM items WHERE id=?", (id,)).fetchone()
    if not row:
        raise ValueError("ID desconhecido")
    d = json.loads(row[0])
    if d["kind"] == "container":
        raise ValueError("Revise os membros individualmente")
    if doc and (
        doc not in lib.data["documents"] or lib.data["documents"][doc]["group"] != group
    ):
        raise ValueError("Documento incompatível com o equipamento")
    if d["sha"] in {
        x.get("sha256")
        for typ in ("documents", "media")
        for x in lib.data[typ].values()
        if x["id"] != id
    }:
        raise ValueError("Conteúdo já disponível na base")
    d.update(group=group, title=title, document=doc)
    c.execute(
        "UPDATE items SET approved=1,data=? WHERE id=?",
        (json.dumps(d, ensure_ascii=False), id),
    )


def overlay(data, folder):
    path = folder / "imports.sqlite"
    if not path.exists():
        return
    with sqlite3.connect(path) as c:
        for id, raw in c.execute("SELECT id,data FROM items WHERE approved=1"):
            d = json.loads(raw)
            kind = d["kind"]
            group = d["group"]
            if group not in data["equipment"]:
                continue
            data["resources"][id] = dict(file=d["file"], name=d["name"])
            if kind in ("image", "video"):
                if d.get("thumb"):
                    data["resources"][id]["thumb"] = d["thumb"]
                data["media"][id] = dict(
                    id=id,
                    description=d["title"],
                    docs=[d["document"]]
                    if d.get("document") in data["documents"]
                    else [],
                    groups=[group],
                    kind=kind,
                    source=d["name"],
                    sha256=d["sha"],
                    anchors={},
                    curated=True,
                )
            else:
                data["documents"][id] = dict(
                    id=id,
                    title=d["title"],
                    group=group,
                    code=None,
                    revision=None,
                    date=None,
                    archived=False,
                    tags=[],
                    alerts=[
                        "Importação revisada para consulta documental. Vigência pendente."
                    ],
                    versions=[],
                    refs={},
                    path=d["name"],
                    sha256=d["sha"],
                    original=True,
                    chunks=d["chunks"],
                )


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    sub = p.add_subparsers(dest="action", required=True)
    s = sub.add_parser("stage")
    s.add_argument("file", type=Path)
    a = sub.add_parser("approve")
    a.add_argument("id")
    a.add_argument("--group", required=True)
    a.add_argument("--title", required=True)
    a.add_argument("--document")
    sub.add_parser("list")
    with db() as c:
        args = p.parse_args()
        if args.action == "stage":
            if args.file.stat().st_size > MAX_BYTES:
                raise ValueError("Arquivo excede 512 MiB")
            print(
                "\n".join(
                    stage(c, args.file.read_bytes(), args.file.name, str(args.file))
                )
            )
        elif args.action == "approve":
            approve(c, args.id, args.group, args.title, args.document)
        else:
            for id, raw, status in c.execute("SELECT id,data,approved FROM items"):
                d = json.loads(raw)
                print(id, "liberado" if status else "pendente", d["kind"], d["name"])
