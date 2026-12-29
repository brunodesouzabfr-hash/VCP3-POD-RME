const VERSION="rme-shell-19cc5b2f6c6e0112";const URLS=["/", "/assets/index-0bG8NQvY.css", "/assets/index-CBSgfpDE.js", "/icon-192.png", "/icon-512.png", "/index.html", "/manifest.webmanifest", "/rme-vcp3.png"];
self.addEventListener('install', e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(URLS)).then(()=>self.skipWaiting())));
self.addEventListener('activate', e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('rme-shell-')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', e=>{
 const u=new URL(e.request.url);
 if(e.request.method==='GET'&&u.origin===location.origin&&URLS.includes(u.pathname)&&!u.search){
 e.respondWith(caches.open(VERSION).then(async c=>(await c.match(u.pathname))||fetch(e.request)));
 }
});
