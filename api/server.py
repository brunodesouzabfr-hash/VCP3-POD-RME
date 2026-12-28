"""Local, read-only API and application origin."""

import argparse
import base64
import functools
import hmac
import json
import mimetypes
import os
import re
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, quote, unquote, urlsplit
from api.library import Library

ROOT = Path(__file__).resolve().parents[1]
PRIVATE = ROOT / "private"


@functools.lru_cache(maxsize=2)
def snapshot(version):
    return Library(PRIVATE / "catalog.json")


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def send_content(
        self, body, status=200, ctype="application/json; charset=utf-8", extra=()
    ):
        self.send_response(status)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        for k, v in extra:
            self.send_header(k, v)
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header(
            "Content-Security-Policy",
            "default-src 'self'; connect-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; media-src 'self' blob:; object-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
        )
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def output(self, value, status=200):
        self.send_content(json.dumps(value, ensure_ascii=False).encode(), status)

    def serve_blob(self, path, name="", download=False):
        if not path.is_file():
            return self.output({"error": "Arquivo indisponível"}, 404)
        size = path.stat().st_size
        start, end = 0, size - 1
        status = 200
        if header := self.headers.get("Range"):
            m = re.fullmatch(r"bytes=(\d+)-(\d*)", header)
            if not m or int(m[1]) >= size:
                return self.send_content(
                    b"", 416, extra=[("Content-Range", f"bytes */{size}")]
                )
            start = int(m[1])
            end = min(int(m[2]) if m[2] else end, end)
            if end < start:
                return self.output({"error": "Intervalo inválido"}, 416)
            status = 206
        self.send_response(status)
        self.send_header(
            "Content-Type",
            mimetypes.guess_type(str(path))[0] or "application/octet-stream",
        )
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Length", str(max(0, end - start + 1)))
        if status == 206:
            self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        if download:
            self.send_header(
                "Content-Disposition",
                "attachment; filename*=UTF-8''" + quote(name, safe=""),
            )
        self.end_headers()
        if self.command == "HEAD":
            return
        with path.open("rb") as f:
            f.seek(start)
            left = end - start + 1
            while left > 0:
                chunk = f.read(min(left, 131072))
                if not chunk:
                    break
                self.wfile.write(chunk)
                left -= len(chunk)

    def do_HEAD(self):
        self.do_GET()

    def do_GET(self):
        try:
            self.route()
        except (BrokenPipeError, ConnectionResetError):
            pass
        except (ValueError, KeyError):
            self.output({"error": "Consulta inválida"}, 400)

    def route(self):
        host = self.headers.get("Host", "").split(":")[0].lower()
        if host not in ("127.0.0.1", "localhost"):
            return self.output({"error": "Origem local obrigatória"}, 403)
        parsed = urlsplit(self.path)
        path = unquote(parsed.path)
        if self.headers.get("Sec-Fetch-Site") == "cross-site":
            return self.output({"error": "Acesso entre origens bloqueado"}, 403)
        if not path.startswith("/api/"):
            base = (ROOT / "dist").resolve()
            file = (base / (path.lstrip("/") or "index.html")).resolve()
            if not file.is_relative_to(base):
                return self.output({"error": "Caminho inválido"}, 404)
            return self.serve_blob(file)
        token = os.environ.get("RME_API_TOKEN")
        basic = "Basic " + base64.b64encode(("rme:" + str(token)).encode()).decode()
        supplied = self.headers.get("Authorization", "")
        if token and not any(
            hmac.compare_digest(supplied.encode(), s.encode())
            for s in ("Bearer " + token, basic)
        ):
            return self.send_content(
                b'{"error":"Token de leitura requerido"}',
                401,
                extra=[("WWW-Authenticate", 'Basic realm="VCP3 POD local"')],
            )
        query = {k: v[0][:500] for k, v in parse_qs(parsed.query).items()}
        q = query.get("q", "")
        group = query.get("group", "")
        if path == "/api/v1/openapi":
            return self.serve_blob(ROOT / "integrations/openapi/openapi.json")
        if not (PRIVATE / "catalog.json").exists():
            return self.output(
                {"error": "Base privada ausente. Execute a importação."}, 503
            )
        imports = PRIVATE / "imports.sqlite"
        lib = snapshot(
            (
                (PRIVATE / "catalog.json").stat().st_mtime_ns,
                imports.stat().st_mtime_ns if imports.exists() else 0,
            )
        )
        if path == "/api/v1/catalog":
            return self.output(
                dict(**lib.overview(), offline=os.getenv("RME_ALLOW_OFFLINE") == "1")
            )
        if path == "/api/v1/search":
            return self.output(
                lib.search(q, group, query.get("kind", ""), query.get("archive") == "1")
            )
        if path == "/api/v1/search-troubleshooting":
            return self.output(lib.search(q, group, "failure"))
        if path == "/api/v1/evidence":
            return self.output(lib.evidence(q, group))
        if path == "/api/v1/alarms":
            return self.output(
                [
                    r
                    for r in lib.data["failures"]
                    if r["codigo_alarme_literal"]
                    and (not group or group == r["asset_familia"])
                    and (not q or q.casefold() in r["codigo_alarme_literal"].casefold())
                ]
            )
        if path == "/api/v1/related-media":
            return self.output(
                [
                    m
                    for m in lib.overview()["media"]
                    if query.get("document") in m["docs"] or group in m["groups"]
                ]
            )
        parts = path.strip("/").split("/")
        if len(parts) in (4, 5) and parts[:2] == ["api", "v1"]:
            kind, id = parts[2:4]
            if kind in ("file", "thumb") and len(parts) == 4:
                r = lib.data["resources"].get(id, {})
                key = "thumb" if kind == "thumb" else "file"
                if key in r:
                    return self.serve_blob(
                        PRIVATE / "objects" / r[key],
                        r["name"],
                        kind == "file" and id in lib.data["documents"],
                    )
            elif kind in (
                "document",
                "equipment",
                "media",
                "component",
                "training",
                "failure",
                "source",
            ):
                item = lib.item(kind, id)
                if item and len(parts) == 4:
                    return self.output(item)
                if item and kind == "document" and parts[-1] == "safety":
                    return self.output(
                        [
                            c
                            for c in item["chunks"]
                            if c["section"]
                            in ("seguranca", "ptw_hro", "avaliacao_risco")
                        ]
                    )
        return self.output({"error": "Registro não encontrado"}, 404)


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--port", type=int, default=4173)
    p.add_argument("--open", action="store_true", help="Abrir no navegador local")
    args = p.parse_args()
    service = ThreadingHTTPServer(("127.0.0.1", args.port), Handler)
    print(f"VCP3 POD disponível em http://127.0.0.1:{args.port}", flush=True)
    if args.open:
        import webbrowser

        webbrowser.open(f"http://127.0.0.1:{args.port}")
    service.serve_forever()
