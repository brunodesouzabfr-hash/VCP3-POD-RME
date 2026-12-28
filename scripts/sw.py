from pathlib import Path
import hashlib, json

d = Path("dist")
paths = ["/"] + [
    "/" + p.relative_to(d).as_posix()
    for p in sorted(d.rglob("*"))
    if p.is_file() and p.name != "sw.js"
]
version = hashlib.sha256(
    b"".join((d / (x.lstrip("/") or "index.html")).read_bytes() for x in paths)
).hexdigest()[:16]
(d / "sw.js").write_text(
    'const VERSION="rme-shell-'
    + version
    + '";const URLS='
    + json.dumps(paths)
    + """;
self.addEventListener('install', e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(URLS)).then(()=>self.skipWaiting())));
self.addEventListener('activate', e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('rme-shell-')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', e=>{
 const u=new URL(e.request.url);
 if(e.request.method==='GET'&&u.origin===location.origin&&URLS.includes(u.pathname)&&!u.search){
 e.respondWith(caches.open(VERSION).then(async c=>(await c.match(u.pathname))||fetch(e.request)));
 }
});
""",
    encoding="utf-8",
)
