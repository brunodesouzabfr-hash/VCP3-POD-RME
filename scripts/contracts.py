"""Generate interoperable schemas from the read-only API contracts."""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
string = {"type": "string"}
nullable = {"type": ["string", "null"]}


def obj(**fields):
    return dict(type="object", properties=fields, required=list(fields))


def array(item):
    return dict(type="array", items=item)


def ref(name):
    return {"$ref": "#/components/schemas/" + name}


schemas = {
    "Chunk": obj(
        id=string, section=string, text=string, lines=array({"type": "integer"})
    ),
    "Equipment": obj(
        id=string, modelo=string, fabricante=string, funcao=string, identificacao=string
    ),
    "Media": obj(
        id=string,
        groups=array(string),
        docs=array(string),
        kind={"enum": ["image", "video"]},
        description=string,
        source=string,
    ),
    "Document": obj(
        id=string,
        title=string,
        group=string,
        code=nullable,
        revision=nullable,
        date=nullable,
        archived={"type": "boolean"},
        sha256=string,
        chunks=array(ref("Chunk")),
    ),
    "Hit": obj(
        kind=string,
        id=string,
        title=string,
        group=string,
        reference=string,
        archived={"type": "boolean"},
    ),
    "Failure": obj(
        id=string,
        sintoma=string,
        hipoteses=string,
        asset_familia=string,
        codigo_alarme_literal=nullable,
    ),
    "Component": obj(
        id=string, componente=string, asset_familia=string, part_number=nullable
    ),
    "Training": obj(id=string, titulo=string, equipamento=string, aprendizado=string),
    "Citation": obj(
        document=string,
        title=string,
        code=nullable,
        revision=nullable,
        date=nullable,
        section=string,
        chunk=string,
        lines=array({"type": "integer"}),
        group=string,
    ),
    "Source": obj(id=string, titulo=string, url=string),
    "Evidence": obj(
        query=string,
        equipment=string,
        evidence=array(ref("Citation")),
        mode=string,
        status=string,
    ),
}
ops = [
    (
        "search_knowledge",
        "/search",
        array(ref("Hit")),
        ["q", "group", "kind", "archive"],
    ),
    ("get_equipment", "/equipment/{id}", ref("Equipment"), []),
    ("get_component", "/component/{id}", ref("Component"), []),
    ("get_procedure", "/document/{id}", ref("Document"), []),
    ("get_alarm", "/alarms", array(ref("Failure")), ["q", "group"]),
    (
        "find_related_media",
        "/related-media",
        array(ref("Media")),
        ["document", "group"],
    ),
    ("get_document_reference", "/evidence", ref("Evidence"), ["q", "group"]),
    ("get_safety_requirements", "/document/{id}/safety", array(ref("Chunk")), []),
    (
        "search_troubleshooting",
        "/search-troubleshooting",
        array(ref("Hit")),
        ["q", "group"],
    ),
    ("get_training_content", "/training/{id}", ref("Training"), []),
    ("get_failure", "/failure/{id}", ref("Failure"), []),
    ("get_media", "/media/{id}", ref("Media"), []),
    ("get_source", "/source/{id}", ref("Source"), []),
    ("get_catalog", "/catalog", {"type": "object"}, []),
]
paths = {}
for op, route, result, fields in ops:
    params = [
        dict(name=k, **{"in": "query"}, schema=string, required=False) for k in fields
    ]
    if "{id}" in route:
        params.append(dict(name="id", **{"in": "path"}, schema=string, required=True))
    paths[route] = {
        "get": dict(
            operationId=op,
            parameters=params,
            responses={
                "200": dict(
                    description="Consulta concluída",
                    content={"application/json": {"schema": result}},
                ),
                "401": {"description": "Token necessário"},
                "403": {"description": "Origem inválida"},
                "404": {"description": "Registro ausente"},
                "503": {"description": "Base indisponível"},
            },
        )
    }
spec = dict(
    openapi="3.1.0",
    info=dict(title="VCP3 POD · API local de leitura", version="0.1.0"),
    servers=[{"url": "http://127.0.0.1:4173/api/v1"}],
    paths=paths,
    components=dict(
        schemas=schemas,
        securitySchemes={"localToken": dict(type="http", scheme="bearer")},
    ),
    security=[{"localToken": []}, {}],
)
(ROOT / "integrations/openapi/openapi.json").write_text(
    json.dumps(spec, ensure_ascii=False, indent=2), encoding="utf-8"
)
standalone = json.loads(
    json.dumps(schemas).replace("#/components/schemas/", "#/$defs/")
)
(ROOT / "knowledge/schemas/knowledge.schema.json").write_text(
    json.dumps(
        {
            "$schema": "https://json-schema.org/draft/2020-12/schema",
            "$defs": standalone,
        },
        ensure_ascii=False,
        indent=2,
    ),
    encoding="utf-8",
)
