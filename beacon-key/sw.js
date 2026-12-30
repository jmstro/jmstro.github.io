// Keeps the whole game on the device, so playing solo works with no internet.
// The page and the room code always come fresh when there is internet. The engine and
// the game data are big, so they come from the device. The game data has its version in its
// name, so an update is fetched at once and the engine isn't downloaded again. Change V
// only when the engine files change.
const V='1',NAME='beacon-key-'+V
const CODE=['./','room.js','manifest.webmanifest','icon-180.png','icon-192.png']
const PACK='index-071.pck'
const MEDIA=['index.js','index.wasm',PACK,'index.png','index.audio.worklet.js','index.audio.position.worklet.js']
const base=new URL('./',self.location).pathname
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(NAME);await c.addAll(CODE.map(f=>new Request(f,{cache:'no-cache'})));self.skipWaiting()})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('beacon-key-')&&k!==NAME)await caches.delete(k)
 await self.clients.claim()
})()))
// The big files come afterwards, one by one, when the page asks. A worker that is still
// activating holds up every request, so this must not happen in the step above.
let busy=0
const fill=async()=>{
 if(busy)return
 busy=1
 try{const c=await caches.open(NAME);for(const f of MEDIA)try{if(!await c.match(f))await c.add(f)}catch{}
  // Last update's game data is no use once this one is here.
  if(await c.match(PACK))for(const r of await c.keys())if(/\/index[^/]*\.pck$/.test(r.url)&&!r.url.endsWith('/'+PACK))await c.delete(r)
 }finally{busy=0}
}
self.addEventListener('message',e=>{if(e.data==='fill')e.waitUntil(fill())})
const newest=async r=>{
 const c=await caches.open(NAME),key=r.mode==='navigate'?'./':r
 try{
  const n=await Promise.race([fetch(r.mode==='navigate'?r.url:r,{cache:'no-cache'}),new Promise((_,no)=>setTimeout(no,4000))])
  if(n.ok&&!n.redirected){c.put(key,n.clone()).catch(()=>{});return n}
 }catch{}
 return(await c.match(key))||fetch(r)
}
const kept=async r=>{
 const c=await caches.open(NAME),h=await c.match(r)
 if(h)return h
 const n=await fetch(r)
 if(n.status===200)c.put(r,n.clone()).catch(()=>{})
 return n
}
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url)
 if(r.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(base)||r.headers.has('range'))return
 e.respondWith(MEDIA.includes(u.pathname.slice(base.length))?kept(r):newest(r))
})
