// Keeps the whole game on the device, so playing solo works with no internet.
// The game's code always comes fresh when there is internet. Pictures, sound and
// models come from the device; change V when one of those changes.
const V='1',NAME='tidewatch-'+V
const CODE=["./", "manifest.webmanifest", "favicon.svg", "icon-180.png", "icon-192.png", "escape/air.js", "escape/books.js", "escape/chart.js", "escape/chest.js", "escape/crew.js", "escape/design.js", "escape/ending.js", "escape/game.js", "escape/gauges.js", "escape/glass.js", "escape/icons.js", "escape/main.css", "escape/organ.js", "escape/orrery.js", "escape/pipes.js", "escape/portraits.js", "escape/radio.js", "escape/relic.js", "escape/sound.js", "escape/stars.js", "escape/state.js", "escape/three.js", "escape/world.js"]
const MEDIA=["art/beacon.glb", "art/beacon.webp", "art/compass.glb", "art/compass.webp", "art/crown.webp", "art/dawn.webp", "art/fish.glb", "art/fish.webp", "art/study.webp", "art/tide.webp", "art/works.webp", "font/cinzel-latin-700-normal.woff2", "font/lora-latin-700-normal.woff2", "font/nunito-latin-700-normal.woff2", "font/nunito-latin-900-normal.woff2", "sound/latch.mp3", "sound/ocean.mp3", "sound/watch.mp3"]
const base=new URL('./',self.location).pathname
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(NAME);await c.addAll(CODE.map(f=>new Request(f,{cache:'no-cache'})));self.skipWaiting()})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('tidewatch-')&&k!==NAME)await caches.delete(k)
 await self.clients.claim()
 const c=await caches.open(NAME)
 for(const f of MEDIA)try{if(!await c.match(f))await c.add(f)}catch{}
})()))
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
