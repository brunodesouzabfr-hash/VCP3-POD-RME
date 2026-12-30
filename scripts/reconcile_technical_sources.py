"""Generate a local-only companion from explicit, authorized source paths.

Requires openpyxl. No network access. Never write under the repo, dist or site.
The original files remain untouched. The workbook and report are secondary
sources, not OEM instructions. Do not publish the resulting JSON.
"""
import argparse
import hashlib
import json
from pathlib import Path
from zipfile import ZipFile
from collections import Counter
import openpyxl

ROOT = Path(__file__).resolve().parents[1]
GROUPS = ("VAREO", "TITAN", "INFINITRIM", "KOMFI", "CANON", "SMIPACK", "ROBATECH", "ESTA")
QUESTIONS = [
    ("PP-Q1", "Categorias de perigos"),
    ("PP-Q2", "Número e método de medições"),
    ("PP-Q3", "Pergunta ausente"),
    ("PP-Q4", "Fatores de identificação em transportadores"),
    ("PP-Q5", "Necessidade de medir o ponto ilustrado"),
    ("PP-Q6", "Ferramentas e instrumentos"),
    ("PP-Q7", "Registro de rolete móvel"),
    ("PP-Q9", "Periodicidade de inspeção"),
    ("PP-Q11", "Proteção deteriorável"),
    ("PP-ALT", "Acessibilidade e altura"),
]

def sha(path):
    with path.open("rb") as f:
        return hashlib.file_digest(f, "sha256").hexdigest()

def family(value):
    s = str(value).upper()
    matches = [name for name in GROUPS if name in s]
    if len(matches) != 1:
        raise ValueError("Família não reconciliada: " + s)
    return matches[0]

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for arg in ("audit", "cmms", "rag", "os", "workbook", "training", "zip", "base", "txt", "oem", "output"):
        parser.add_argument("--" + arg, type=Path, required=True)
    args = parser.parse_args()
    output = args.output.resolve()
    if output.is_relative_to(ROOT):
        raise ValueError("O complemento privado deve ficar fora do repositório.")
    if output.exists():
        raise FileExistsError("Preserve a versão anterior; escolha outro nome.")
    files = {k: getattr(args, k) for k in ("audit", "cmms", "rag", "os", "workbook", "training", "zip", "base", "txt", "oem")}
    hashes = {k: sha(v) for k, v in files.items()}
    entries = [json.loads(line) for line in args.rag.read_text(encoding="utf8").splitlines() if line.strip()]
    docs = {}
    for row in entries:
        ident = row["document_id"]
        if ident in docs and row["sha256_docx"] != docs[ident]["sha256_docx"]:
            raise ValueError("Conflito de hash em " + ident)
        docs[ident] = row
    with ZipFile(args.zip) as archive:
        original = sum(hashlib.sha256(archive.read(r["caminho_docx"])).hexdigest() == r["sha256_docx"] for r in docs.values())
    catalog = json.loads((ROOT / "acervo/catalog.json").read_text(encoding="utf8"))
    current = sum(catalog["documents"].get(k, {}).get("sha256") == v["sha256_docx"] for k, v in docs.items())
    by_chunk = {r["chunk_id"]:r for r in entries}
    indexed = {ch["id"]:ch for d in catalog["documents"].values() for ch in d["chunks"]}
    chunk_matches = sum(ch["text"] == by_chunk.get(k,{}).get("texto") for k,ch in indexed.items())
    wb = openpyxl.load_workbook(args.workbook, read_only=True, data_only=True)
    collection = []
    for i, row in enumerate(wb["Coleta"].iter_rows(min_row=2, values_only=True), 2):
        if row[0] is None: continue
        collection.append(dict(id=str(row[0]), family=family(row[1]), point=str(row[2]), reference=str(row[3]), state="PENDENTE", page=int(row[13]), row=i))
    failures = []
    for i, row in enumerate(wb["Falhas"].iter_rows(min_row=2, values_only=True), 2):
        if row[0] is None: continue
        failures.append(dict(id="AUD-F-"+str(i), family=family(row[0]), symptom=str(row[1]), hypothesis=str(row[2]), referral=str(row[3]), validation=str(row[4]), page=int(row[5]), row=i))
    backlog = [str(r[0]) for r in wb["Pendências"].iter_rows(min_row=2, values_only=True) if r[0]]
    matrix = json.loads((ROOT / "docs/AUDIT_MATRIX.json").read_text(encoding="utf8"))
    os_example = json.loads(args.os.read_text(encoding="utf8"))
    if os_example.get("exemplo") is not True:
        raise ValueError("A OS fornecida não está marcada como exemplo.")
    roles = dict(audit="Parecer documental rev. 01; não autoriza operação",cmms="Especificação de produto não homologada",
       rag="Índice de recuperação",os="Exemplo de OS, não ocorrência",workbook="Coleta e hipóteses do parecer",training="Compilação secundária; respostas não verificadas",
       zip="Originais VSOP",base="Base de conhecimento",txt="Transcrição complementar",oem="Manual OEM; confirmar aplicabilidade local")
    payload = dict(schema="vcp3.technical-supplement.v1", sources=[
       dict(name=v.name,sha256=hashes[k],role=roles[k]) for k,v in files.items()],
       collection=collection,failures=failures,questions=[dict(id=k,question=v,source=args.training.name) for k,v in QUESTIONS],
       reconciliation=dict(documents=len(docs),rag_chunks=len(entries),original_hash_matches=original,catalog_hash_matches=current,catalog_chunks=len(indexed),verbatim_chunk_matches=chunk_matches,
         workbook_backlog_ids=len(set(backlog)),backlog_matched=len(set(backlog)&{r["id"] for r in matrix}),
         original_training_images_verified=False,source_validation="PENDENTE",os_example_only=True,
         per_family=dict(Counter(x["family"] for x in collection))))
    output.parent.mkdir(parents=True,exist_ok=True)
    with output.open("x",encoding="utf8") as f:
        json.dump(payload,f,ensure_ascii=False,indent=2)
    print(json.dumps(payload["reconciliation"],ensure_ascii=False))

if __name__ == "__main__":
    main()
