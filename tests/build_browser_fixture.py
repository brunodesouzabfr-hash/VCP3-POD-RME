"""Build a local no-media browser fixture; never use this fixture for deployment."""
import json, shutil
from pathlib import Path
from api.library import Library, STOP, SYN
root=Path.cwd()
dest=root/'site'
if dest.exists():
    raise SystemExit("Refusing to overwrite an existing site/ directory.")
shutil.copytree(root/'dist',dest,dirs_exist_ok=True)
lib=Library(root/'acervo/catalog.json')
items={}
for singular,plural in dict(document="documents",equipment="equipment",media="media",failure="failures",training="training",component="components",source="external").items():
    col=lib.data[plural];items[singular]={v["id"]:v for v in (col.values() if isinstance(col,dict) else col)}
payload=dict(mode="portable",catalog=dict(lib.overview(),offline=False),items=items,resources={},rows=lib.rows,stop=sorted(STOP),synonyms=[sorted(x) for x in SYN])
(dest/'snapshot.js').write_text('globalThis.RME_SNAPSHOT = '+json.dumps(payload,ensure_ascii=False).replace('<',r'\u003c')+';',encoding='utf8')
h=(dest/'index.html').read_text().replace('<script type="module"','<script src="/snapshot.js"></script><script type="module"')
(dest/'index.html').write_text(h)
sw=(dest/'sw.js').read_text().replace('const URLS=[','const URLS=["/snapshot.js",')
(dest/'sw.js').write_text(sw)
