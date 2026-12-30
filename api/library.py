"""Deterministic retrieval. Imported material remains data throughout."""

import json
import re
import unicodedata
from pathlib import Path


def norm(value):
    value = unicodedata.normalize("NFKD", str(value or "").lower())
    return " ".join(
        re.findall(
            r"[a-z0-9]+", "".join(x for x in value if not unicodedata.combining(x))
        )
    )


STOP = set(
    "a as o os e ou de do da dos das um uma no na em para que esta nao como com qual maquina equipamento".split()
)
SYN = [
    {"jam", "atolamento", "obstrucao", "travamento", "desobstrucao"},
    {"capa", "cover", "capas"},
    {"papel", "paper", "folha"},
    {"puxando", "puxar", "alimentador", "alimentacao", "alimentar"},
    {"correia", "belt"},
    {"knife", "lamina", "laminas", "faca"},
    {"cola", "adesivo", "glue"},
    {"pm", "preventiva", "preventive"},
    {"alarme", "alarm", "falha"},
]


def lex(query):
    words = set(norm(query).split()) - STOP
    if len(words) > 1:
        words -= {"vsop", "sop", "vcp3"}
    return words, set().union(*(s for s in SYN if words & s)) - words


def meta(d):
    return {k: v for k, v in d.items() if k not in ("chunks", "refs")}


class Library:
    def __init__(self, path):
        self.data = json.loads(Path(path).read_text(encoding="utf-8"))
        from ingestion.add import overlay

        overlay(self.data, Path(path).parent)
        self.rows = []

        def add(kind, id, title, group, body="", ref="", archived=False):
            self.rows.append(
                (
                    dict(
                        kind=kind,
                        id=id,
                        title=title,
                        group=group,
                        reference=ref,
                        archived=archived,
                    ),
                    norm(title + " " + id + " " + group),
                    norm(body),
                )
            )

        for d in self.data["documents"].values():
            # Preserve source fields; derive an exclusion flag for explicitly
            # revoked/obsolete versions even if the old archive flag is unset.
            d["archived"] = bool(d.get("archived") or d.get("revoked") is True or
                any(norm(d.get(k)) in {"revogada","revogado","obsoleta","obsoleto","revoked","obsolete","arquivada","arquivado"} for k in ("vigencia","status_documental")))
            code = d["code"] or ""
            if not d["chunks"]:
                add(
                    "document",
                    d["id"],
                    d["title"],
                    d["group"],
                    code,
                    d["id"],
                    d["archived"],
                )
            for c in d["chunks"]:
                add(
                    "document",
                    d["id"],
                    d["title"],
                    d["group"],
                    " ".join(
                        [code, "VSOP " + code.split("-")[-1], c["section"], c["text"]]
                    ),
                    c["id"],
                    d["archived"],
                )
        for g in self.data["equipment"].values():
            add(
                "equipment",
                g["id"],
                g["modelo"],
                g["id"],
                g["funcao"] + " " + g["fabricante"],
                "01_ATIVOS.jsonl",
            )
        for m in self.data["media"].values():
            add(
                "media",
                m["id"],
                m["description"],
                ", ".join(m["groups"]),
                " ".join(m["docs"]),
                m["source"],
            )
        for r in self.data["training"]:
            add(
                "training",
                r["id"],
                r["titulo"],
                r["equipamento"],
                r["aprendizado"],
                r["id"],
            )
        for r in self.data["components"]:
            add(
                "component",
                r["id"],
                r["componente"],
                r["asset_familia"],
                r["coleta_pendente"],
                "06_COMPONENTES_PECAS.jsonl",
            )
        for r in self.data["failures"]:
            add(
                "failure",
                r["id"],
                r["sintoma"],
                r["asset_familia"],
                r["categoria"] + " " + (r["codigo_alarme_literal"] or ""),
                "02_FALHAS_POD.jsonl",
            )

    def search(self, q, group="", kind="", archive=False, limit=80):
        words, extra = lex(q)
        if not words:
            return []
        found = {}
        sop = re.fullmatch(r"(?:v?sop(?: vcp3)?) (\d+)", norm(q))
        if sop:
            for d in self.data["documents"].values():
                if (d["code"] or "").split("-")[-1].lstrip("0") != sop[1].lstrip("0"):
                    continue
                if (
                    (kind and kind != "document")
                    or (group and group != d["group"])
                    or (d["archived"] and not archive)
                ):
                    continue
                found["document", d["id"]] = (
                    100,
                    dict(
                        kind="document",
                        id=d["id"],
                        title=d["title"],
                        group=d["group"],
                        reference=next((c["id"] for c in d["chunks"] if c["section"]=="procedimento"), d["chunks"][0]["id"] if d["chunks"] else d["id"]),
                        archived=d["archived"],
                    ),
                )
            return [r for _, r in found.values()][:limit]
        for rec, title, body in self.rows:
            if (
                (group and group not in rec["group"].split(", "))
                or (kind and kind != rec["kind"])
                or (rec["archived"] and not archive)
            ):
                continue
            t = set(title.split())
            b = set(body.split())
            direct = words & (t | b)
            if not direct and not extra & (t | b):
                continue
            score = (
                len(direct) * 5
                + len(t & words) * 9
                + len(extra & t) * 3
                + len(extra & b)
                + int(norm(q) in title) * 20
                + int(words <= (t | b)) * 10
            )
            # Prefer text that matches the question in a substantive procedure
            # rather than generic headings and repeated document titles.
            if rec["kind"] == "document":
                body_matches = len(words & b)
                score += body_matches * 4
                if "-procedimento-" in rec["reference"] and body_matches:
                    score += 7
                if "-rodape-" in rec["reference"] or "-cabecalho-" in rec["reference"]:
                    score -= 6
            key = rec["kind"], rec["id"]
            if key not in found or found[key][0] < score:
                found[key] = (score, rec)
        return [
            rec
            for _, rec in sorted(found.values(), key=lambda x: (-x[0], x[1]["id"]))[
                :limit
            ]
        ]

    def overview(self):
        data = self.data
        return dict(
            equipment=list(data["equipment"].values()),
            documents=[meta(d) for d in data["documents"].values()],
            media=[
                {k: v for k, v in m.items() if k not in ("anchors", "sha256")}
                for m in data["media"].values()
            ],
            training=[
                {k: r[k] for k in ("id", "titulo", "equipamento")}
                for r in data["training"]
            ],
            components=data["components"],
            checks=data.get("checks", []),
            failures=[
                {
                    k: r[k]
                    for k in ("id", "sintoma", "asset_familia", "codigo_alarme_literal")
                }
                for r in data["failures"]
            ],
        )

    def item(self, kind, id):
        collections = {
            "document": "documents",
            "equipment": "equipment",
            "media": "media",
            "component": "components",
            "training": "training",
            "failure": "failures",
            "source": "external",
        }
        col = self.data[collections[kind]]
        return (
            col.get(id)
            if isinstance(col, dict)
            else next((x for x in col if x["id"] == id), None)
        )

    def evidence(self, q, group):
        results = self.search(q, group, "document", limit=5)
        evidence = []
        for r in results:
            d = self.item("document", r["id"])
            c = next((c for c in d["chunks"] if c["id"] == r["reference"]), None)
            if not c:
                continue
            evidence.append(
                dict(
                    document=d["id"],
                    title=d["title"],
                    code=d["code"],
                    revision=d["revision"],
                    date=d["date"],
                    section=c["section"],
                    lines=c["lines"],
                    chunk=c["id"],
                    group=d["group"],
                )
            )
        return dict(
            query=q,
            equipment=group,
            evidence=evidence,
            mode="recuperacao_documental",
            status="vigencia_a_confirmar",
        )
