// Keeps the whole game on the device, so playing solo works with no internet.
// Always takes the newest files when there is internet.
const NAME='snack-stampede-1'
const FILES=['./','style.css','art.js','rules.js','room.js','game.js','manifest.webmanifest','icon-180.png','icon-192.png']
const base=new URL('./',self.location).pathname
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(NAME);await c.addAll(FILES.map(f=>new Request(f,{cache:'no-cache'})));self.skipWaiting()})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('snack-stampede-')&&k!==NAME)await caches.delete(k)
 await self.clients.claim()
})()))
const newest=async r=>{
 const c=await caches.open(NAME),key=r.mode==='navigate'?'./':r
 try{
  const n=await Promise.race([fetch(r.mode==='navigate'?r.url:r,{cache:'no-cache'}),new Promise((_,no)=>setTimeout(no,4000))])
  if(n.ok&&!n.redirected){c.put(key,n.clone()).catch(()=>{});return n}
 }catch{}
 return(await c.match(key))||fetch(r)
}
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url)
 if(r.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(base)||r.headers.has('range'))return
 e.respondWith(newest(r))
})
