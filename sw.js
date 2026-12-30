// GameVedha service worker. Bump VERSION on every release so installed copies update.
const VERSION = '1.14.0';
const CACHE='gamevedha-'+VERSION;
const SHELL=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','lib/three.min.js','lib/avatars3d.js','lib/exit.js','lib/help.js','lib/three-gltf.min.js','games/ano-quest/','games/deadly-stunts/','games/animal-riders/','games/mad/','games/money-matters/','games/build-it-face-it/','games/animal-riders/animals.js','games/ultra-shoot/','games/pokepal-quest/','games/turbo-racers/','games/city-dash/','games/chess/','games/times-table/','games/spelling/','games/word-wizard/','games/fraction-pizza/'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL))); });
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('gamevedha-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('message',e=>{ if(e.data==='SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch',e=>{
  const r=e.request, u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin) return;           // fonts etc. go straight to the network
  if(u.pathname.startsWith('/games/dino/')) return;                  // Dino has its own service worker
  // Network first so new releases show up; fall back to the cache when offline.
  e.respondWith(fetch(r).then(res=>{
    if(res.ok){ const copy=res.clone(); caches.open(CACHE).then(c=>c.put(r,copy)); }
    return res;
  }).catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):undefined))));
});
