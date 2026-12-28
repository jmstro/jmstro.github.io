import {species} from './adventure.js'
import {makeEgg} from './shell.js'
import {makeClearing} from './clearing.js'
import {decorateRoom} from './room.js'
import {treat} from './food.js'
import {dressMaterial} from './finish.js'
import * as T from './three.module.min.js'
import {makeWorld,loadWorld} from './world.js'
import {makePet,loadPets} from './pet.js'
import {wear,object} from './items.js'
const canvas=document.querySelector('#world')
const backdrop=document.createElement('canvas')
backdrop.setAttribute('aria-hidden','true');backdrop.className='vista';backdrop.hidden=true
canvas.before(backdrop)
let rebuildVista=true
// Our cameras hold their position during play. Keep the static set in a separate
// surface and draw motion (pets, the windmill, butterflies and weather) on top.
// The inexpensive ground catcher gets only the moving silhouettes.
const receiver=new T.Mesh(new T.PlaneGeometry(10.2,5.65).rotateX(-Math.PI/2),new T.ShadowMaterial({opacity:.31,color:'#483133',depthWrite:false}))
receiver.position.set(0,.001,.31);receiver.receiveShadow=true;receiver.visible=false
function frameSet(){
 if(!rebuildVista||!land)return
 rebuildVista=false
 for(const child of land.children)child.visible=true
 const lens=key.shadow.camera
 const crop=r=>{Object.assign(lens,{left:-r,right:r,top:r,bottom:-r});lens.updateProjectionMatrix()}
 crop(6.5);key.shadow.normalBias=.019;receiver.visible=false
 if(!gl.isWebGLRenderer){
   backdrop.hidden=true
   return
 }
 const moves=land.children.filter(o=>o.frustumCulled===false&&o.isInstancedMesh||o.userData.liveSet)
 const mobile=scene.children.filter(o=>o.visible&&!o.isLight&&o!==land)
 for(const o of [...moves,...mobile])o.visible=false
 try{
   gl.render(scene,cam)
   const ratio=Math.min(gl.getPixelRatio(),mode==='create'?1:1.48)
   backdrop.width=Math.round(w*ratio);backdrop.height=Math.round(h*ratio)
   const ctx=backdrop.getContext('2d')
   ctx.drawImage(canvas,0,0,backdrop.width,backdrop.height)
   backdrop.hidden=false
   backdrop.classList.toggle('portrait-set',mode==='create'||mode==='egg')
   for(const child of land.children)child.visible=false
   if(mode!=='wide'){crop(mode==='create'?2.87:4.2);key.shadow.normalBias=.011}
   receiver.visible=mode!=='create'
 }catch{backdrop.hidden=true}
 finally{
   for(const o of [...moves,...mobile])o.visible=true
 }
}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
let clearing,gl,land,hero,mode='create',zone=-1,rotation=-.16,w,h,anim='idle',until=0,dusk=false
const scene=new T.Scene(),portraitScene=new T.Scene(),cam=new T.PerspectiveCamera(34,1,.07,85),thumbCam=new T.OrthographicCamera(-1,1,1,-1,.1,50)
function light(root){
 const key=new T.DirectionalLight('#fff0db',2.02);key.position.set(-5.5,8.2,5.7)
 const rim=new T.DirectionalLight('#fff8da',1.94);rim.position.set(4.6,3.2,-5.9)
 const ambient=new T.HemisphereLight('#fff9ff','#ffe0d7',1.46)
 root.add(key,rim,ambient)
 return [key,rim,ambient]
}
const [key,rim,ambient]=light(scene);light(portraitScene);scene.add(receiver)
key.castShadow=true
key.shadow.mapSize.set(1024,1024)
Object.assign(key.shadow.camera,{left:-6.5,right:6.5,top:6.5,bottom:-6.5,near:.9,far:24})
key.shadow.camera.updateProjectionMatrix()
key.shadow.bias=-.00034;key.shadow.normalBias=.019;key.shadow.intensity=.77;key.shadow.radius=2.3
// Ground each paw in the frame where it touches down.
function footpads(root){
 const dots=(root.userData.feet||[]).map(foot=>{
   const pad=shadow();pad.scale.set(.35,.47,1);pad.material.opacity=.78
   return {foot,pad}
 })
 return dots
}
const localPad=new T.Vector3()
function groundActor(a){
 if(!a.pads.length)return
 a.root.updateWorldMatrix(true,true)
 for(const {foot,pad} of a.pads){
  localPad.set(0,-.11,.155);foot.localToWorld(localPad);a.root.worldToLocal(localPad)
  pad.position.set(localPad.x,.018,localPad.z)
  pad.material.opacity=clamp(.91-localPad.y*2.2,0,.85)
 }
}

const heroes=new Map(),props=new Map(),shades=new Map(),todo=[],images=new Map(),ray=new T.Raycaster(),floor=new T.Plane(new T.Vector3(0,1,0),0)
const clock=()=>performance.now()/1000
let ratioLimit=1.65,slowFrames=0
let touchTime=0,held=0,pause=false,active=true,onFrame
const v3=(...xyz)=>new T.Vector3(...xyz)
function cleanup(root){
 if(!root)return
 root.parent?.remove(root)
 if(root.userData.dispose){root.userData.dispose();return}
 root.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})
}
function paintSky(){
 rebuildVista=true
 const night=dusk||zone===8||zone===9
 document.body.style.setProperty('--sky',night?'#393785':zone===7?'#d0acfc':'#63cafa')
 document.body.style.setProperty('--horizon',night?'#ffa580':zone===4?'#e3f9ff':'#fff6cf')
 const depth=mode==='wide'?Math.max(0,cam.position.length()-10.5):mode==='create'?Math.max(0,cam.position.length()-7.2):0
 scene.fog=new T.Fog(night?'#7b85bc':'#bde9f8',7.85+depth,26+depth)
 key.color.set(night?'#ffdecc':'#fff0db');key.intensity=night?1.39:2.42
 rim.color.set(night?'#7df9ff':'#fff1cf');ambient.color.set(night?'#c5c6ff':'#fff9ff')
}
function resize(){
 if(!gl)return
 w=innerWidth;h=innerHeight
 gl.setPixelRatio(Math.min(ratioLimit,devicePixelRatio||1,Math.sqrt((mode==='create'?2100000:1690000)/(w*h))))
 gl.setSize(w,h,false)
 cam.clearViewOffset();cam.aspect=w/h
 let dx=0,dy=0,d=6.65,y=2.45,look=1.19
 const portrait=w<=h
 if(mode==='create'){
 const b=document.querySelector('.board')?.getBoundingClientRect()
 if(portrait){const top=b?.top||h*.51;dy=(h-top)*.5-top*.023;d=7.18*h/top;y=1.27+.18*d;look=1.23}
 else {dx=(w-(b?.left||w*.56))*.5;dy=-.027*h;d=Math.max(6.9,h*4.1/(w-2*dx));y=1.22+d*.18;look=1.21}
 }else if(mode==='wide'){
 d=Math.max(9.6,13.7*h/w);y=d*.59;look=.4;dy=-.012*h
 }else if(mode==='egg'){d=6.25;y=2.8;look=1.07}
 else if(mode==='care'){look=.99;d=7.35;y=2.6}
 else if(mode==='friends'){look=.77;d=Math.max(8.45,9.3*h/w);y=3.4}
 else{d=Math.max(7.55,5.15*h/w);y=2.77;look=1.14}
 cam.setViewOffset(w,h,dx,dy,w,h);cam.position.set(0,y,d);cam.lookAt(0,look,0);cam.updateProjectionMatrix();cam.updateMatrixWorld();paintSky()
}
function shadow(){
 const c=document.createElement('canvas');c.width=c.height=96;const a=c.getContext('2d'),g=a.createRadialGradient(48,48,0,48,48,48);g.addColorStop(0,'rgba(54,37,34,.62)');g.addColorStop(.55,'rgba(63,48,28,.31)');g.addColorStop(1,'rgba(52,48,29,0)');a.fillStyle=g;a.fillRect(0,0,96,96)
 const m=new T.Mesh(new T.PlaneGeometry(2.4,1.6),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.014;m.userData.dispose=()=>{m.material.map.dispose();m.material.dispose();m.geometry.dispose()};return m
}
function buildAnimal(s,wearId,egg=false,main=false){
 const node=egg?makeEgg(s,zone):makePet(s)
 if(!egg)dressMaterial(node,s,main)
 if(wearId&&!egg)wear(node,wearId)
 return node
}
function actor(s,wearId,egg,main=false){
 const root=new T.Group(),node=buildAnimal(s,wearId,egg,main),shade=shadow(),pads=footpads(node)
 for(const {pad}of pads)root.add(pad)
 root.add(node,shade);scene.add(root)
 return {root,node,shade,pads,x:0,z:0,angle:0,act:'idle',dispose(){cleanup(node);cleanup(shade);for(const {pad}of pads)cleanup(pad);root.removeFromParent()}}
}
// Each square is rendered from the actual item, with live rendering for a
// customized pet. Share two decoded sheets across the book, shop and pantry.
const album=new Map()
function albumThumbnail(asset,i,job){
 if(!album.has(asset)){
   const atlas=new Image()
   atlas.src='./assets/'+asset+'.webp'
   album.set(asset,atlas.decode().then(()=>atlas))
 }
 album.get(asset).then(atlas=>{
   if(!job.img.isConnected)return
   const step=atlas.naturalWidth/10
   if(!step)throw Error('No sheet')
   const c=document.createElement('canvas');c.width=c.height=step
   c.getContext('2d').drawImage(atlas,(i%10)*step,Math.floor(i/10)*step,step,step,0,0,step,step)
   const url=c.toDataURL();images.set(job.id,url)
   if(images.size>144)images.delete(images.keys().next().value)
   job.img.src=url
 }).catch(()=>{if(job.img.isConnected)todo.push(job)})
}
function drawThumbnail({id,img,make,turn,focus,size}){
 let url=images.get(id)
 if(!url){
 const o=make();portraitScene.add(o)
 o.rotation.y=turn;o.userData.animate?.(0,'idle');o.updateMatrixWorld(true)
 const box=new T.Box3().setFromObject(o,true),center=box.getCenter(v3()),dim=box.getSize(v3())
 let r=Math.max(dim.x,dim.y,dim.z*.6)*.54||1
 if(focus&&o.userData.head){center.copy(o.userData.head.getWorldPosition(v3()));r=focus==='eyes'?.96:Math.max(1.26,box.max.y-center.y-.12);center.y+=focus==='eyes'?0:.18}
 thumbCam.left=thumbCam.bottom=-r;thumbCam.right=thumbCam.top=r;thumbCam.position.copy(center).add(v3(0,focus?.38:1.45,9));thumbCam.lookAt(center);thumbCam.updateProjectionMatrix()
 const p=Math.round(Math.min(256*size,gl.domElement.height,gl.domElement.width)),s=p/gl.getPixelRatio()
 gl.setViewport(0,0,s,s);gl.setScissor(0,0,s,s);gl.setScissorTest(true)
 gl.render(portraitScene,thumbCam)
 const c=document.createElement('canvas');c.width=c.height=p
 c.getContext('2d').drawImage(canvas,0,canvas.height-p,p,p,0,0,p,p)
 url=c.toDataURL();images.set(id,url);if(images.size>144)images.delete(images.keys().next().value)
 gl.setScissorTest(false);gl.setViewport(0,0,w,h);cleanup(o)
 }
 img.src=url
}
function frame(){
 requestAnimationFrame(frame)
 if(!active||pause||!hero)return
 const t=clock(),interval=t-touchTime,dt=Math.min(.09,interval)
 const menu=!!document.querySelector('#overlay .dialog')
 if(menu&&!todo.length&&!rebuildVista&&interval<.5)return
 // A static menu should not compete with input or portrait loading. Watch active
 // animation only, excluding first paint, tab recovery and menu transitions.
 if(!menu&&!todo.length&&!rebuildVista&&touchTime&&interval<4){
   slowFrames=interval>.055?slowFrames+1:Math.max(0,slowFrames-2)
   if(slowFrames>9&&ratioLimit>.63){
     ratioLimit=interval>.18?.62:Math.max(.62,Math.min(ratioLimit,gl.getPixelRatio())*.79)
     gl.setPixelRatio(ratioLimit);gl.setSize(w,h,false)
     if(gl.shadowMap&&ratioLimit<.78)gl.shadowMap.enabled=false
     slowFrames=0
   }
 }else slowFrames=0
 touchTime=t
 let count=0
 while(todo.length&&count<4&&(count===0||clock()-t<.011)){let j=todo.shift();if(j.img.isConnected){drawThumbnail(j);count++}}
 onFrame?.(t,dt)
 land?.userData.animate?.(t)
 frameSet()
 for(let a of [hero,...heroes.values()]){
 const p=a.root.position,dist=Math.hypot(a.x-p.x,a.z-p.z),lerp=Math.min(1,dt*6.5),mine=a===hero
 p.x+=(a.x-p.x)*lerp;p.z+=(a.z-p.z)*lerp
 const angle=mine?rotation:a.angle
 a.node.rotation.y+=Math.atan2(Math.sin(angle-a.node.rotation.y),Math.cos(angle-a.node.rotation.y))*Math.min(1,dt*9)
 a.node.position.y=mine?held:0
 a.node.userData.animate?.(t,mine&&until>t?anim:dist>.075?'walk':a.act)
 groundActor(a)
 }
 for(const p of props.values()){p.userData.animate?.(t);const shade=shades.get(p);if(shade){shade.position.set(p.position.x,.009,p.position.z);shade.rotation.z=p.rotation.y}}
 gl.render(scene,cam)
}
export const view={
 async init(){
 try{gl=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:false})}
 catch{throw Error('This device needs WebGL 2. Try reopening the game in Safari.')}
 if(gl.shadowMap){gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap}
 gl.setClearColor(0,0);await Promise.all([loadPets(),loadWorld()]);resize()
 addEventListener('resize',resize);document.addEventListener('visibilitychange',()=>active=!document.hidden)
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();pause=true});canvas.addEventListener('webglcontextrestored',()=>{rebuildVista=true;pause=false})
 requestAnimationFrame(frame)
 },
 setFrame(f){onFrame=f},
 setMode(m){mode=m;if(m==='create'&&!clearing){clearing=makeClearing();clearing.scale.z=.88;scene.add(clearing)}if(clearing)clearing.visible=m==='create';resize()},
 get mode(){return mode},
 setZone(i,night=false){dusk=night;if(i!==zone){cleanup(land);land=makeWorld(i);if(i===10)decorateRoom(land);land.traverse(m=>{if(m.material?.isMeshLambertMaterial){m.receiveShadow=true;if(['shrub','daisy','room','plant','blossom','geode','treehouse','mill','igloo','observatory','parasol','cupcake'].includes(m.name))m.castShadow=true}});scene.add(land);zone=i}paintSky()},
 get zone(){return zone},
 setPet(style,wearId=0,scale=1,egg=false){hero?.dispose();hero=actor(style,wearId,egg,true);hero.root.scale.setScalar(scale);hero.node.rotation.y=rotation;until=0;held=0
 if(mode==='create'){
 hero.root.position.y=.142
 const bounds=new T.Box3().setFromObject(hero.node,true)
 hero.root.scale.setScalar(Math.min(1,2.38/bounds.max.y,1.52/Math.max(bounds.max.x,-bounds.min.x)))
 }},
 act(a='happy',seconds=1.4){anim=a;until=clock()+seconds},
 get action(){return until>clock()?anim:hero?.act||'idle'},
 turn(a){rotation=a},
 get angle(){return rotation},
 get hero(){return hero},
 hold(v){held=v},
 move(x,z){if(hero){hero.x=x;hero.z=z}},
 get pos(){return [hero.x,hero.z]},
 others(list){
 const ids=list.map(p=>p.id)
 for(let [id,a] of heroes)if(!ids.includes(id)){a.dispose();heroes.delete(id)}
 for(let p of list){
 let a=heroes.get(p.id);const key=JSON.stringify(p.style)+p.wear
 if(!a||key!==a.key){a?.dispose();a=actor(p.style,p.wear||0);heroes.set(p.id,a);a.key=key;a.root.position.set(p.x,0,p.z)}
 a.root.scale.setScalar(p.scale||.88);a.x=p.x;a.z=p.z;a.act=p.act||'idle';a.angle=p.angle||0
 }
 },
 prop(id,item,x,z,angle=0){this.remove(id);const o=typeof item==='number'?object(item):item;if(typeof item==='number')o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});o.position.set(x,0,z);o.rotation.y=angle;props.set(id,o);scene.add(o)
 if(typeof item==='number'){
 const shade=shadow(),dim=new T.Box3().setFromObject(o,true).getSize(v3())
 shade.material.opacity=.59;shade.scale.set(Math.max(.4,dim.x*.78),Math.max(.5,dim.z*.98),1)
 shade.position.set(x,.009,z);scene.add(shade);shades.set(o,shade)
 }
 return o},
 getProp(id){return props.get(id)},
 remove(id){const o=props.get(id);cleanup(shades.get(o));shades.delete(o);cleanup(o);props.delete(id)},
 clear(){for(let k of props.keys())this.remove(k);this.others([]);onFrame=null},
 project(x,y,z){const p=v3(x,y,z).project(cam);return [(p.x+1)*w/2,(1-p.y)*h/2]},
 pick(x,y){
 ray.setFromCamera(new T.Vector2(x*2/w-1,1-y*2/h),cam)
 const point=ray.ray.intersectPlane(floor,v3()),hits=ray.intersectObjects([hero.node,...props.values()],true)
 let id=null
 if(hits.length){let o=hits[0].object;while(o.parent&&o.parent!==scene)o=o.parent
 if(o===hero.root)id='pet';else for(let[k,v]of props)if(o===v)id=k}
 return {id,x:point?.x||0,z:point?.z||0}
 },
 thumb(img,style,wearId=0,focus='',item=-1,now=false){
 const turn=focus==='tail'?-1.98:focus==='body'?-.46:focus||wearId?-.12:-.23
 const id=item!==-1?'f'+item:JSON.stringify(style)+'/'+wearId+'/'+focus
 const j={id,img,make:()=>item>=0?object(item):item<-1?treat(-item-2):buildAnimal(style,wearId),turn,focus:['eyes','markings','ears','extras'].includes(focus)?focus:'',size:now?1:.68}
 if(images.has(id)){img.src=images.get(id);return}
 if(now){drawThumbnail(j);gl.render(scene,cam);return}
 if(item!==-1)return albumThumbnail('stockroom',item>=0?item:98-item,j)
 if(!focus&&!wearId){
   const original=species.find(p=>p.style===style)
   if(original)return albumThumbnail('islanders',original.id,j)
 }
 todo.push(j)
 },
 async portrait(s,wearId=0){const img=new Image();this.thumb(img,s,wearId,'',-1,true);await img.decode();return img},
 pause(v){pause=v},
 photo(){frameSet();gl.render(scene,cam);const c=document.createElement('canvas');c.width=720;c.height=Math.round(canvas.height*720/canvas.width);const a=c.getContext('2d'),grad=a.createLinearGradient(0,0,0,c.height*.6);grad.addColorStop(0,getComputedStyle(document.body).getPropertyValue('--sky').trim());grad.addColorStop(1,'#fff3cb');a.fillStyle=grad;a.fillRect(0,0,c.width,c.height);if(!backdrop.hidden)a.drawImage(backdrop,0,0,c.width,c.height);a.drawImage(canvas,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.78)}
}
