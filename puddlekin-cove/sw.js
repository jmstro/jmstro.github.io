// Saves the whole game on the device. Run `node stamp.mjs` after changing any file,
// so that returning players get the new version.
const key='puddlekin-f28bc080f89b23', files=["./","adventure.js","app.js","app.webmanifest","audio.js","care.js","clearing.js","credits.txt","events.js","faces.js","family.js","finish.js","food.js","games.js","icons.js","index.html","items.js","pet.js","pins.js","radio.js","room.js","rules.js","shell.js","shop.js","style.css","three.core.min.js","three.module.min.js","trail.js","training.js","view.js","world.js","icon-180.png","icon-192.png","assets/body.woff2","assets/cove.mp3","assets/icon.png","assets/islanders.webp","assets/pets.json","assets/starters.webp","assets/stockroom.webp","assets/title.woff2","assets/world.bin"]
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(key)
 // Keep the last playable version active until the entire new one is ready.
 const queue=files.filter(path=>path!=='index.html')
 async function collect(){
   while(queue.length){
     const path=queue.shift()
     for(let attempt=0;attempt<3;attempt++){
       try{
         const response=await fetch(new Request(path,{cache:'no-store'}))
         if(!response.ok||response.status===206)throw new Error('Incomplete download')
         if(path==='./')await c.put('index.html',response.clone())
         await c.put(path,response)
         break
       }catch(e){
         if(attempt===2)throw e
         await new Promise(resolve=>setTimeout(resolve,550*(attempt+1)))
       }
     }
   }
 }
 const results=await Promise.allSettled(Array.from({length:4},collect))
 if(results.some(r=>r.status==='rejected')){
   await caches.delete(key)
   throw new Error('The island could not finish downloading')
 }
 await c.put('./offline-ready',new Response(key))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const id of await caches.keys())if(id.startsWith('puddlekin-')&&id!==key)await caches.delete(id)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(self.location.hostname==='127.0.0.1'||self.location.hostname==='localhost')return
 const req=e.request,url=new URL(req.url)
 if(req.method!=='GET'||url.origin!==self.location.origin)return
 e.respondWith((async()=>{
 const c=await caches.open(key)
 const hit=await c.match(req,{ignoreSearch:true})||req.mode==='navigate'&&await c.match('./')
 if(!hit)return fetch(req)
 const range=req.headers.get('Range')
 if(!range)return hit
 const m=/bytes=(\d+)-(\d*)/.exec(range)
 if(!m)return hit
 const body=await hit.arrayBuffer(),size=body.byteLength,a=Number(m[1]),b=m[2]?Math.min(size-1,Number(m[2])):size-1
 if(a>b)return new Response(null,{status:416})
 return new Response(body.slice(a,b+1),{status:206,headers:{'Content-Range':'bytes '+a+'-'+b+'/'+size,'Content-Type':hit.headers.get('Content-Type')||'audio/mpeg','Content-Length':String(b-a+1),'Accept-Ranges':'bytes'}})
 })())
})
