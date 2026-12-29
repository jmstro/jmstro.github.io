// A hidden seal travels with the reverse face of the instrument. Both the
// Blender viewer and its low-power alternative use this same angular model.
const pi = Math.PI, step = pi/6
const wrap = x => Math.atan2(Math.sin(x),Math.cos(x))
// The first three treasures have views of their own. Every other one shares the standard frame.
const own={compass:['compass',2.62,.268,-.09,27,5],fish:['clockwork fish',2.91,.33,.16,29,5],beacon:['lighthouse lens',3.87,.26,.025,21,1.5]}
const specs=r=>{const o=own[r.item];return o?{item:r.item,label:o[0],half:o[1],lift:o[2],tip:o[3],sx:o[4],sy:o[5],i:Object.keys(own).indexOf(r.item)}:{item:r.item,label:r.relicLabel||r.target.toLowerCase(),half:r.half||2.7,lift:r.lift||0,tip:.04,sx:24,sy:3,i:-1}}

const css = `
.twRelic{position:relative;width:100%;height:100%;aspect-ratio:1;isolation:isolate;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;outline:none;background:radial-gradient(closest-side,#14958b52,#0b5d7725 74%,transparent)}
.twRelic:focus-visible{outline:2px solid #f6cf90;border-radius:12%}
.twRelic:active{cursor:grabbing}
.twRelic>img,.twRelic>canvas,.twRelic>svg{width:100%;height:100%;position:absolute;inset:0;pointer-events:none;object-fit:contain}
.twRelic>img{width:88%;height:88%;inset:6%;filter:drop-shadow(0 5px 4px #02101dee)}
.twRelic .twOrb{opacity:.79}
.twRelic .twSeal{position:absolute;left:50%;top:50%;width:28%;aspect-ratio:1;pointer-events:none;opacity:0;filter:drop-shadow(0 0 8px #4fffd7) drop-shadow(0 0 17px #1aecd5)}
.twRelic .twSeal svg{width:100%;height:100%}
.twRelic .twLamp{background:radial-gradient(closest-side,#fff7bc, #3affeb5c 35%, transparent 92%);inset:0;position:absolute;pointer-events:none;opacity:0}
.twRelic.twFound .twLamp{animation:twFlash .86s ease-out both}
.twRelic.twFound .twSeal svg{animation:twLight .6s ease-out both}
.twRelic.twFound .twOrb{filter:drop-shadow(0 0 4px #70ffe5)}
.twRelic button.twTurn{position:absolute;bottom:1%;left:0;height:clamp(43px,19%,56px);aspect-ratio:1;padding:0;display:grid;place-items:center;background:radial-gradient(ellipse at 49% 0,#236075,#09273b 70%);color:#ffdf9e;border:1px solid #dfb971;border-radius:50%;box-shadow:inset 0 0 0 3px #092032,inset 0 0 0 4px #dbb06b5a,0 3px 8px #0006;touch-action:manipulation;cursor:pointer}
.twRelic button.twTurn.twRight{left:auto;right:0}
.twRelic button.twTurn:focus-visible{outline:2px solid #60ffec;outline-offset:2px}
.twRelic .twTurn svg{width:47%;height:47%}
.twRelic button.twTurn:active{background:#326979;transform:scale(.94)}
.twRelic.twFound button.twTurn{opacity:.3}
@keyframes twLight{0%{transform:scale(.85)}38%{transform:scale(1.28)}100%{transform:scale(1.06)}}
@keyframes twFlash{0%{opacity:0;transform:scale(.1)}46%{opacity:.82}100%{opacity:0;transform:scale(1.22)}}
@media(prefers-reduced-motion:reduce){.twRelic.twFound .twLamp,.twRelic.twFound .twSeal svg{animation:none}}
`

function markup(it){
 const button = (side,right)=>`<button type="button" class="twTurn ${right?'twRight':''}" aria-label="Turn ${it.label} ${side}"><svg viewBox="0 0 28 28" fill="none" aria-hidden="true" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"><path d="M18 4L8 14l10 10" transform="rotate(${right?180:0} 14 14)"/></svg></button>`
 return `<style>${css}</style>
 <div role="group" class="twRelic" tabindex="0" aria-label="Turn the ${it.label} to find the star. Drag sideways or press the arrow keys.">
 <svg class="twOrb" viewBox="-50 -50 100 100" fill="none" aria-hidden="true">
 <g stroke="#e6bd7a" stroke-width=".25"><circle r="49.1" opacity=".4"/><circle r="45.5" opacity=".26"/>
 <circle r="47" stroke-width="1.1" stroke-dasharray=".3 2.161" opacity=".47"/>
 <circle r="47" stroke-width="2.65" stroke-dasharray=".35 11.955"/>
 </g><g fill="#ffdf9b">${[0,90,180,270].map(n=>`<path d="M0-49.8l1.4 2.4L0-44l-1.4-3.4Z" transform="rotate(${n})"/>`).join('')}</g></svg>
 <img draggable="false" src="art/${it.item}.webp" alt="" />
 <canvas hidden aria-hidden="true"></canvas><div class="twLamp"></div>
 <div class="twSeal"><svg viewBox="-50 -50 100 100" aria-hidden="true">
 <circle r="39" fill="#043849" stroke="#ffde8e" stroke-width="2"/>
 <circle r="34" fill="none" stroke="#80ffe0" stroke-width="3" stroke-dasharray="1.75 3.59"/>
 <path d="M0-48L6-14L23-23L14-6L48 0L14 6L23 23L6 14L0 48L-6 14L-23 23L-14 6L-48 0L-14-6L-23-23L-6-14Z" fill="#fff5b4" stroke="#ffb539" stroke-width="2" stroke-linejoin="round"/>
 <path d="M0-13L10 0L0 13L-10 0Z" fill="#006f77"/><circle r="5" fill="#4bfff0"/></svg></div>
 ${button('left',false)}${button('right',true)}</div>`
}

function materials(scene){
 const used=new Set()
 scene.traverse(o=>{if(o.isMesh){used.add(o.geometry);used.add(o.material)}})
 return ()=>used.forEach(o=>o.dispose())
}

async function modelView(canvas,it,signal){
 const i=it.i
 const [T,buf]=await Promise.all([import('./three.js'),fetch('art/'+it.item+'.glb',{signal}).then(r=>{if(!r.ok)throw Error('Missing model');return r.arrayBuffer()})])
 if(signal.aborted)return
 const model=(await new T.GLTFLoader().parseAsync(buf,'')).scene
 const release=materials(model)
 let renderer,env,gl
 const dispose=()=>{release();env?.dispose();renderer?.dispose();renderer?.forceContextLoss()}
 try{
  if(signal.aborted){release();return}
  gl=canvas.getContext('webgl2',{antialias:true,alpha:true,failIfMajorPerformanceCaveat:true})
  if(!gl){release();return}
  renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
  const scene=new T.Scene()
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=1.13
  // A tiny reflection capture supplies broad highlights on beveled brass.
  if(gl.getExtension('EXT_color_buffer_float')){
   const room=new T.RoomEnvironment(),gen=new T.PMREMGenerator(renderer)
   const cube=new T.WebGLCubeRenderTarget(64,{type:T.HalfFloatType})
   try{
    new T.CubeCamera(.1,90,cube).update(renderer,room)
    env=gen.fromCubemap(cube.texture)
    scene.environment=env.texture;scene.environmentIntensity=.8
   }finally{room.dispose();cube.dispose();gen.dispose()}
  }
  const half=it.half,cam=new T.OrthographicCamera(-half,half,half,-half,.1,26)
  cam.position.z=12
  scene.add(new T.HemisphereLight(0xfff6ec,0x73583e,env?1.04:1.97))
  const light=(color,power,x,y,z)=>{
    const l=new T.DirectionalLight(color,power);l.position.set(x,y,z);scene.add(l);return l
  }
  light(0xffe1ad,2.2,-3,6,5);light(0xbdf9ff,1.25,4,1,3);light(0x6af1ff,2.4,1,3,-5)
  const glow=light(0x79ffe5,.25,-2,-2,4)
  const pivot=new T.Group()
  model.position.y=-it.lift
  pivot.add(model);scene.add(pivot)
  const get=name=>model.getObjectByName(name)
  const key=get('PipKey'),tail=get('PipTail'),orb=get('Heart'),ecliptic=get('Ecliptic'),meridian=get('Meridian')
  const spin=[],sway=[]
  if(i<0)model.traverse(o=>{if(/^Spin/.test(o.name))spin.push([o,o.quaternion.clone()]);if(/^Sway/.test(o.name))sway.push([o,o.quaternion.clone()])})
  const axis=new T.Vector3(0,0,1),up=new T.Vector3(0,1,0),turned=new T.Quaternion()
  let size=0
  return {dispose,draw(a,tilt,t,shine,width){
    if(gl.isContextLost())throw Error('Renderer lost')
    const next=Math.max(160,Math.min(720,Math.round(width*Math.min(devicePixelRatio,2))))
    if(size!==next){renderer.setSize(next,next,false);size=next}
    pivot.rotation.order='XYZ'
    pivot.rotation.set(it.tip+tilt,a+(i===1?.51:0),0)
    pivot.position.y=half*.015*Math.sin(t*2.1)
    glow.intensity=.24+shine*1.35
    if(key)key.rotation.y=t*.85
    if(tail)tail.rotation.y=.25*Math.sin(t*3.8)
    if(orb)orb.rotation.y=t*.82
    if(ecliptic)ecliptic.rotation.y=t*.29
    if(meridian)meridian.rotation.y=.23*Math.sin(t)
    // Spin... turns about its own upright axis, SpinFace... like a wheel facing you.
    for(const [o,q] of spin)o.quaternion.copy(q).multiply(turned.setFromAxisAngle(/^SpinFace/.test(o.name)?axis:up,t*.6))
    for(const [o,q] of sway)o.quaternion.copy(q).multiply(turned.setFromAxisAngle(axis,.14*Math.sin(t*1.7)))
    renderer.render(scene,cam)
  }}
 }catch(e){dispose();return}
}

export function mountRelic(root,room,index,seed,onAligned){
 const i=Number(index),it=specs(room),goal=step*(5+((seed+i*17)%3))
 const controller=new AbortController(),{signal}=controller
 const reduced=window.matchMedia?.('(prefers-reduced-motion:reduce)').matches
 root.innerHTML=markup(it)
 const el=root.querySelector('.twRelic'),image=el.querySelector('img'),canvas=el.querySelector('canvas'),seal=el.querySelector('.twSeal')
 let view,raf,grab=null,target=0,angle=0,speed=0,tilt=0,lean=0,found=false,slow=0,last=0,lastDraw=0,live=true
 const buttons=el.querySelectorAll('button')
 const listen=(target,type,fn)=>target.addEventListener(type,fn,{signal})
 const turn=dir=>{if(!found){target+=dir*step;speed=0;lean=dir*.05}}
 buttons.forEach((b,k)=>listen(b,'click',()=>turn(k===0?-1:1)))
 listen(el,'keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();e.stopPropagation();turn(e.key==='ArrowLeft'?-1:1)
  }
 })
 listen(el,'pointerdown',e=>{
  if(found||grab||e.target.closest('button')||e.button!==0)return
  el.focus({preventScroll:true})
  grab={id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp}
  speed=0;target=angle;el.setPointerCapture?.(e.pointerId)
 })
 listen(el,'pointermove',e=>{
  if(found||!grab||e.pointerId!==grab.id)return
  const w=Math.max(80,el.getBoundingClientRect().width),delta=(e.clientX-grab.x)*5.2/w
  const dt=Math.max(12,e.timeStamp-grab.time)
  speed=Math.max(-5,Math.min(5,speed*.4+.6*delta*1000/dt))
  target+=delta;lean=Math.max(-.26,Math.min(.26,(e.clientY-grab.y)*1.22/w))
  grab.x=e.clientX;grab.time=e.timeStamp
 })
 const end=e=>{
  if(e.pointerId!==grab?.id)return
  if(e.timeStamp-grab.time>90||reduced)speed=0
  lean=0;grab=null
 }
 for(const action of ['pointerup','pointercancel','lostpointercapture'])listen(el,action,end)
 function reveal(){
  found=true;target=angle+wrap(goal-angle);speed=lean=0
  el.classList.add('twFound');buttons.forEach(b=>b.disabled=true)
  onAligned()
 }
 function fallback(){
  if(!view)return
  view.dispose();view=null;canvas.hidden=true;image.hidden=false
 }
 function animate(ms){
  if(!live)return
  raf=requestAnimationFrame(animate)
  if(document.hidden||!el.isConnected||!el.clientWidth){last=ms;return}
  const dt=Math.min(.075,(ms-(last||ms))/1000),t=reduced?0:ms/1000
  last=ms
  if(!grab){target+=speed*dt;speed*=Math.exp(-7*dt);lean*=Math.exp(-5*dt)}
  const before=angle,delta=target-angle
  angle+=Math.sign(delta)*Math.min(.33,Math.abs(delta)*(1-Math.exp(-dt*(grab?30:16))))
  tilt+=(lean-tilt)*(1-Math.exp(-13*dt))
  const d=wrap(angle-goal),shine=Math.max(0,Math.cos(d))
  if(!found&&Math.abs(d)<.225)reveal()
  if(found&&Math.abs(d)<.002)angle=target
  const x=50+it.sx*Math.sin(d),y=50+it.sy-tilt*20
  seal.style.left=x+'%';seal.style.top=y+'%'
  seal.style.opacity=String(Math.min(1,shine*1.6))
  seal.style.transform='translate(-50%,-50%) scale('+Math.max(.05,shine)+','+(1+.04*Math.sin(t*4))+')'
  if(!view){
   // The fallback gives the same direct manipulation and angular travel.
   const projected=Math.cos(angle)
   image.style.transform='scale('+Math.sign(projected||1)*Math.max(.16,Math.abs(projected))+',1) rotate('+(tilt*.55)+'rad)'
   image.style.opacity=String(.58+.42*Math.abs(projected))
  }else if(ms-lastDraw>30||Math.abs(before-angle)>.003){
   if(lastDraw&&ms-lastDraw>130)slow++;else slow=Math.max(0,slow-1)
   if(slow>=3){fallback();return}
   lastDraw=ms
   try{
    view.draw(angle,tilt+(reduced?0:.022*Math.sin(t)),t,shine,el.clientWidth)
    image.hidden=true;canvas.hidden=false
   }catch{fallback()}
  }
 }
 modelView(canvas,it,signal).then(v=>{if(!live)v?.dispose();else view=v}).catch(()=>{})
 raf=requestAnimationFrame(animate)
 return ()=>{
  live=false;controller.abort();cancelAnimationFrame(raf)
  view?.dispose();el.remove()
  root.replaceChildren()
 }
}
