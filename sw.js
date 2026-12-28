// Garde l'appli disponible hors ligne. À chaque mise à jour, changer VERSION ici ET les « ?v= » (ici et dans index.html).
const VERSION='nutri-v17';
const FILES=['./','index.html','coffre.js?v=17','app.js?v=17','fonte-titres.woff2','fonte-texte.woff2','ciqual.json','prix.json','zxing.min.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return; // Open Food Facts : réseau direct
  // réseau d'abord pour la page (mises à jour), cache sinon
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(VERSION).then(x=>x.put('index.html',c));return r}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok){const c=n.clone();caches.open(VERSION).then(x=>x.put(e.request,c))}return n})));
});
