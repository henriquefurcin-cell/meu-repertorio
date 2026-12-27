/* Meu Repertório 4.43 — GitHub Pages PWA service worker. */
const CACHE='meu-repertorio-shell-v4.43';
const SHELL=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{
 e.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('meu-repertorio-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
 if(r.mode==='navigate'){
  e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(cache=>cache.put('./index.html',copy)).catch(()=>{});}return res;}).catch(()=>caches.match('./index.html').then(cached=>cached||Response.error())));
 }else if(/\/(?:icons\/|manifest\.webmanifest)/.test(new URL(r.url).pathname)){
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(found=>found||fetch(r)));
 }
});
