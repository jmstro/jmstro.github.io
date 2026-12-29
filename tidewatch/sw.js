// Keeps the whole game on the device, so playing solo works with no internet.
// The game's code always comes fresh when there is internet. Pictures, sound and
// models come from the device; change V when one of those changes.
const V='2',NAME='tidewatch-'+V
const CODE=["./", "manifest.webmanifest", "favicon.svg", "icon-180.png", "icon-192.png", "escape/air.js", "escape/books.js", "escape/chart.js", "escape/chest.js", "escape/crew.js", "escape/design.js", "escape/ending.js", "escape/game.js", "escape/gauges.js", "escape/glass.js", "escape/icons.js", "escape/kit.js", "escape/main.css", "escape/moreicons.js", "escape/organ.js", "escape/orrery.js", "escape/pipes.js", "escape/portraits.js", "escape/radio.js", "escape/relic.js", "escape/sound.js", "escape/stars.js", "escape/state.js", "escape/three.js", "escape/voyage.js", "escape/world.js", "escape/rooms/index.js", "escape/rooms/r04.js", "escape/rooms/r05.js", "escape/rooms/r06.js", "escape/rooms/r07.js", "escape/rooms/r08.js", "escape/rooms/r09.js", "escape/rooms/r10.js", "escape/rooms/r11.js", "escape/rooms/r12.js", "escape/rooms/r13.js", "escape/rooms/r14.js", "escape/rooms/r15.js", "escape/rooms/r16.js", "escape/rooms/r17.js", "escape/rooms/r18.js", "escape/rooms/r19.js", "escape/rooms/r20.js", "escape/rooms/r21.js", "escape/rooms/r22.js", "escape/rooms/r23.js", "escape/p/auroras.js", "escape/p/automaton.js", "escape/p/ballast.js", "escape/p/barrels.js", "escape/p/beds.js", "escape/p/birds.js", "escape/p/bottle.js", "escape/p/cans.js", "escape/p/circuit.js", "escape/p/clams.js", "escape/p/coils.js", "escape/p/crates.js", "escape/p/dolls.js", "escape/p/drill.js", "escape/p/facets.js", "escape/p/flags.js", "escape/p/fuses.js", "escape/p/gasbags.js", "escape/p/gears.js", "escape/p/glyphs.js", "escape/p/greatclock.js", "escape/p/hammer.js", "escape/p/heart.js", "escape/p/icefloor.js", "escape/p/icicles.js", "escape/p/jellies.js", "escape/p/knots.js", "escape/p/lanterns.js", "escape/p/logbook.js", "escape/p/marbles.js", "escape/p/millstone.js", "escape/p/minecart.js", "escape/p/mirrorice.js", "escape/p/mirrors.js", "escape/p/moons.js", "escape/p/mosaic.js", "escape/p/necklace.js", "escape/p/periscope.js", "escape/p/quilt.js", "escape/p/rainbow.js", "escape/p/rods.js", "escape/p/sacks.js", "escape/p/scales.js", "escape/p/seals.js", "escape/p/shadows.js", "escape/p/shellsong.js", "escape/p/sieve.js", "escape/p/sleddogs.js", "escape/p/smugglers.js", "escape/p/snowflake.js", "escape/p/sonar.js", "escape/p/statues.js", "escape/p/stoker.js", "escape/p/telegraph.js", "escape/p/treasure.js", "escape/p/vanes.js", "escape/p/vaultdial.js", "escape/p/vials.js", "escape/p/vines.js", "escape/p/winds.js"]
const MEDIA=["art/study.webp", "art/works.webp", "art/crown.webp", "art/compass.webp", "art/compass.glb", "art/fish.webp", "art/fish.glb", "art/beacon.webp", "art/beacon.glb", "art/tide.webp", "art/dawn.webp", "sound/deep.mp3", "sound/ice.mp3", "sound/island.mp3", "sound/latch.mp3", "sound/ocean.mp3", "sound/sky.mp3", "sound/voyage.mp3", "sound/watch.mp3", "font/cinzel-latin-700-normal.woff2", "font/lora-latin-700-normal.woff2", "font/nunito-latin-700-normal.woff2", "font/nunito-latin-900-normal.woff2", "art/crown-t.webp", "art/r04-t.webp", "art/r05-t.webp", "art/r06-t.webp", "art/r07-t.webp", "art/r08-t.webp", "art/r09-t.webp", "art/r10-t.webp", "art/r11-t.webp", "art/r12-t.webp", "art/r13-t.webp", "art/r14-t.webp", "art/r15-t.webp", "art/r16-t.webp", "art/r17-t.webp", "art/r18-t.webp", "art/r19-t.webp", "art/r20-t.webp", "art/r21-t.webp", "art/r22-t.webp", "art/r23-t.webp", "art/study-t.webp", "art/works-t.webp", "art/r04.webp", "art/r04-relic.webp", "art/r04-relic.glb", "art/r05.webp", "art/r05-relic.webp", "art/r05-relic.glb", "art/r06.webp", "art/r06-relic.webp", "art/r06-relic.glb", "art/r07.webp", "art/r07-relic.webp", "art/r07-relic.glb", "art/r08.webp", "art/r08-relic.webp", "art/r08-relic.glb", "art/r09.webp", "art/r09-relic.webp", "art/r09-relic.glb", "art/r10.webp", "art/r10-relic.webp", "art/r10-relic.glb", "art/r11.webp", "art/r11-relic.webp", "art/r11-relic.glb", "art/r12.webp", "art/r12-relic.webp", "art/r12-relic.glb", "art/r13.webp", "art/r13-relic.webp", "art/r13-relic.glb", "art/r14.webp", "art/r14-relic.webp", "art/r14-relic.glb", "art/r15.webp", "art/r15-relic.webp", "art/r15-relic.glb", "art/r16.webp", "art/r16-relic.webp", "art/r16-relic.glb", "art/r17.webp", "art/r17-relic.webp", "art/r17-relic.glb", "art/r18.webp", "art/r18-relic.webp", "art/r18-relic.glb", "art/r19.webp", "art/r19-relic.webp", "art/r19-relic.glb", "art/r20.webp", "art/r20-relic.webp", "art/r20-relic.glb", "art/r21.webp", "art/r21-relic.webp", "art/r21-relic.glb", "art/r22.webp", "art/r22-relic.webp", "art/r22-relic.glb", "art/r23.webp", "art/r23-relic.webp", "art/r23-relic.glb"]
const base=new URL('./',self.location).pathname
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(NAME);await c.addAll(CODE.map(f=>new Request(f,{cache:'no-cache'})));self.skipWaiting()})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('tidewatch-')&&k!==NAME)await caches.delete(k)
 await self.clients.claim()
})()))
// The big files come afterwards, one by one, when the page asks. A worker that is still
// activating holds up every request, so this must not happen in the step above.
let busy=0
const fill=async()=>{
 if(busy)return
 busy=1
 try{const c=await caches.open(NAME);for(const f of MEDIA)try{if(!await c.match(f))await c.add(f)}catch{}}finally{busy=0}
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
