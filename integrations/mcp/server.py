"""Optional MCP stdio adapter. All reads go through the same local API boundary."""

import json
import os
import sys
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import quote, urlencode
from urllib.request import Request, urlopen

spec = json.loads(
    (Path(__file__).resolve().parents[1] / "openapi/openapi.json").read_text(
        encoding="utf-8"
    )
)
routes = {
    r["get"]["operationId"]: (path, r["get"]["parameters"])
    for path, r in spec["paths"].items()
    if path != "/catalog"
}


def respond(m):
    method = m.get("method")
    args = m.get("params", {})
    if "id" not in m:
        return
    base = {"jsonrpc": "2.0", "id": m["id"]}
    if method == "initialize":
        result = dict(
            protocolVersion="2024-11-05",
            capabilities={"tools": {}},
            serverInfo={"name": "vcp3-local", "version": "0.1.0"},
        )
    elif method == "ping":
        result = {}
    elif method == "tools/list":
        result = {
            "tools": [
                dict(
                    name=name,
                    description="Consulta documental local " + name,
                    inputSchema=dict(
                        type="object",
                        properties={p["name"]: {"type": "string"} for p in params},
                        required=[p["name"] for p in params if p["required"]],
                        additionalProperties=False,
                    ),
                )
                for name, (_, params) in routes.items()
            ]
        }
    elif method == "tools/call":
        name = args.get("name")
        values = args.get("arguments", {})
        if name not in routes:
            return dict(
                **base, error={"code": -32602, "message": "Ferramenta desconhecida"}
            )
        route, params = routes[name]
        if (
            not isinstance(values, dict)
            or set(values) - {p["name"] for p in params}
            or any(not isinstance(v, str) or len(v) > 500 for v in values.values())
            or any(p["required"] and p["name"] not in values for p in params)
        ):
            return dict(
                **base, error={"code": -32602, "message": "Argumentos inválidos"}
            )
        if "{id}" in route:
            id = values["id"]
            if not id or "/" in id or id in (".", ".."):
                return dict(
                    **base, error={"code": -32602, "message": "Identificador inválido"}
                )
            route = route.replace("{id}", quote(id, safe=""))
        headers = {}
        if token := os.getenv("RME_API_TOKEN"):
            headers["Authorization"] = "Bearer " + token
        url = (
            "http://127.0.0.1:"
            + str(int(os.getenv("RME_PORT", "4173")))
            + "/api/v1"
            + route
            + "?"
            + urlencode({k: v for k, v in values.items() if k != "id"})
        )
        try:
            with urlopen(Request(url, headers=headers), timeout=15) as r:
                text = r.read().decode()
            result = {"content": [{"type": "text", "text": text}]}
        except (HTTPError, URLError):
            result = {
                "isError": True,
                "content": [
                    {"type": "text", "text": "API local indisponível ou acesso negado."}
                ],
            }
    else:
        return dict(**base, error={"code": -32601, "message": "Método desconhecido"})
    return dict(**base, result=result)


if __name__ == "__main__":
    for line in sys.stdin:
        try:
            reply = respond(json.loads(line))
        except (ValueError, TypeError, AttributeError):
            reply = {
                "jsonrpc": "2.0",
                "id": None,
                "error": {"code": -32600, "message": "Mensagem inválida"},
            }
        if reply is not None:
            print(json.dumps(reply, ensure_ascii=False), flush=True)
