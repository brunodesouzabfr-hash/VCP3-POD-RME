"""Create a static application from the approved, content-addressed archive."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile
from shutil import copyfile, copytree
import json
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from api.library import Library, STOP, SYN

SOURCE = ROOT / 'acervo'
SITE = ROOT / 'site'


def verified(target, data, expected):
    if sha256(data).hexdigest() != expected:
        raise ValueError(f'Falha de integridade em {target.name}')
    target.write_bytes(data)


def restore(target):
    target.mkdir(parents=True, exist_ok=True)
    manifest = json.loads((SOURCE / 'manifesto.json').read_text(encoding='utf8'))
    names = set()
    for part in manifest['parts']:
        if not re.fullmatch(r'lote-[0-9]+\.zip', part['name']):
            raise ValueError('Nome de lote inválido')
        src = SOURCE / 'partes' / part['name']
        if sha256(src.read_bytes()).hexdigest() != part['sha256']:
            raise ValueError('Lote inválido ' + src.name)
        with ZipFile(src) as archive:
            if archive.namelist() != part['files']:
                raise ValueError('Índice de lote divergente')
            for name in part['files']:
                if not re.fullmatch(r'[a-f0-9]{64}\.(jpg|png|webp|docx|gif)', name) or name in names:
                    raise ValueError('Objeto inesperado')
                verified(target / name, archive.read(name), Path(name).stem)
                names.add(name)
    for name, (document, member) in manifest['embedded'].items():
        if document not in names or not re.fullmatch(r'[a-f0-9]{64}\.(jpg|png|gif)', name):
            raise ValueError('Referência inválida')
        with ZipFile(target / document) as archive:
            verified(target / name, archive.read(member), Path(name).stem)
        names.add(name)
    return names


def build():
    dist = ROOT / 'dist' if '--compiled' in sys.argv else ROOT / 'web-shell'
    names = restore(SITE / 'objects')
    lib = Library(SOURCE / 'catalog.json')
    data = lib.data
    collections = dict(document='documents', equipment='equipment', media='media',
                       component='components', training='training', failure='failures', source='external')
    items = {}
    for kind, key in collections.items():
        records = data[key]
        items[kind] = {r['id']:r for r in (records.values() if isinstance(records,dict) else records)}
    resources = {}
    for key, record in data['resources'].items():
        resources[key] = {}
        for kind in ('file','thumb'):
            name = record.get(kind)
            if name:
                if name not in names:
                    raise ValueError('Falta objeto '+name)
                resources[key][kind] = './objects/' + name
    payload = dict(mode='portable', catalog=dict(lib.overview(),offline=False), items=items,
                   resources=resources,rows=lib.rows,stop=sorted(STOP),synonyms=[sorted(s) for s in SYN])
    field = SOURCE / 'campo'
    if (field / 'campo.json').exists():
        entries = json.loads((field / 'campo.json').read_text(encoding='utf8'))
        dest = SITE / 'campo'
        dest.mkdir(exist_ok=True)
        for item in entries:
            name = item['file']
            if not re.fullmatch(r'[A-Za-z0-9_-]+\.(jpg|mp4)', name):
                raise ValueError('Nome de mídia inválido')
            raw = field / name
            data_bytes = raw.read_bytes() if raw.exists() else b''.join(p.read_bytes() for p in sorted(field.glob(name+'.part*')))
            verified(dest/name,data_bytes,item['sha256'])
        payload['field'] = entries
    js = json.dumps(payload,ensure_ascii=True,separators=(',',':')).replace('<',r'\u003c')
    (SITE/'snapshot.js').write_text('globalThis.RME_SNAPSHOT = '+js+';\n',encoding='utf8')
    copytree(dist/'assets',SITE/'assets',dirs_exist_ok=True)
    for name in ['icon-192.png','icon-512.png','rme-vcp3.png','manifest.webmanifest']:
        copyfile(dist/name,SITE/name)
    html = (dist/'index.html').read_text(encoding='utf8')
    html = html.replace('<script type="module" crossorigin','<script defer src="./snapshot.js"></script><script defer')
    html = html.replace(" crossorigin ", " ").replace('"/assets/', '"./assets/').replace('href="/','href="./')
    if './snapshot.js' not in html:
        raise RuntimeError('Verificar saída do Vite')
    (SITE/'index.html').write_text(html,encoding='utf8')
    # Invalidate the shell when the index or UI changes. Media stays on demand.
    worker = (dist/'sw.js').read_text(encoding='utf8')
    key = sha256((js+worker+html).encode()).hexdigest()[:16]
    worker = re.sub('rme-shell-[a-f0-9]+','rme-shell-'+key,worker)
    worker = worker.replace('const URLS=[','const URLS=["/snapshot.js",')
    (SITE/'sw.js').write_text(worker, encoding='utf8')
    print(len(names),'objetos verificados,',len(data['documents']),'documentos,',len(data['media']),'mídias')


if __name__=='__main__':
    build()
    if '--open' in sys.argv:
        from serve_site import serve
        serve()
