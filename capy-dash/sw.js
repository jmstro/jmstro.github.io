/* Capy Dash: keeps the whole game on the device so it opens with no internet. */
const CACHE='capy-ffbcf66ae0',FILES=["./","app.js","fonts/lilita.woff2","fonts/nunito-800.woff2","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","style.css"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('capy-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||(e.request.mode==='navigate'?(await c.match('index.html')):null)||fetch(e.request)))});
