"""Build a browser-only update for an existing authorized local package."""
import json
import re
from pathlib import Path
from shutil import copytree
from urllib.parse import quote
from zipfile import ZIP_DEFLATED, ZipFile

from api.library import Library, STOP, SYN

ROOT = Path(__file__).resolve().parents[1]
WORKSPACE = ROOT.parent
STAGE = WORKSPACE / "VCP3-portable-build"
APP = STAGE / "VCP3-NAVEGADOR"


def main():
    lib = Library(ROOT / "private/catalog.json")
    collections = {
        "document": "documents", "equipment": "equipment", "media": "media",
        "component": "components", "training": "training", "failure": "failures",
        "source": "external",
    }
    items = {
        kind: {row["id"]: row for row in (values.values() if isinstance(values, dict) else values)}
        for kind, key in collections.items() for values in [lib.data[key]]
    }
    resources = {}
    for key, record in lib.data["resources"].items():
        resources[key] = {}
        for kind in ("file", "thumb"):
            if name := record.get(kind):
                if Path(name).name != name or not (ROOT / "private/objects" / name).is_file():
                    raise ValueError("Recurso local inválido ou ausente")
                resources[key][kind] = "../private/objects/" + quote(name, safe="")

    APP.mkdir(parents=True, exist_ok=True)
    copytree(ROOT / "dist/assets", APP / "assets", dirs_exist_ok=True)
    html = (ROOT / "dist/index.html").read_text()
    html = re.sub(r'<link[^>]+rel="(?:manifest|icon)"[^>]*>', "", html)
    html = html.replace('href="/assets/', 'href="./assets/')
    html, count = re.subn(
        r'<script type="module" crossorigin src="/assets/([^"]+)"[^>]*></script>',
        r'<script defer src="./snapshot.js"></script><script defer src="./assets/\1"></script>',
        html,
    )
    if count != 1:
        raise RuntimeError("Formato inesperado do build Vite")
    (APP / "ABRIR-VCP3.html").write_text(html, encoding="utf-8")
    data = {
        "mode": "portable", "catalog": dict(lib.overview(), offline=False),
        "items": items, "resources": resources, "rows": lib.rows,
        "stop": sorted(STOP), "synonyms": [sorted(group) for group in SYN],
    }
    payload = json.dumps(data, ensure_ascii=True, separators=(",", ":")).replace("<", "\\u003c")
    (APP / "snapshot.js").write_text("globalThis.RME_SNAPSHOT = " + payload + ";\n", encoding="utf-8")
    archive = WORKSPACE / "VCP3-NAVEGADOR-atualizacao-privada.zip"
    with ZipFile(archive, "w", compression=ZIP_DEFLATED) as out:
        paths = [APP / filename for filename in ("ABRIR-VCP3.html", "snapshot.js")]
        paths.extend(sorted((APP / "assets").glob("index-*")))
        for path in paths:
            out.write(path, path.relative_to(STAGE))
    with ZipFile(archive) as out:
        if out.testzip():
            raise RuntimeError("Pacote portátil corrompido")
    print(f"Pacote verificado: {archive.name} ({archive.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
