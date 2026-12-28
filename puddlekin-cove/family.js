// Puddlekin Cove family play. Room state is temporary. Only numeric style, position,
// room and action data are exchanged — never profile names, photos or saved games.
import {zones} from './adventure.js'
import {partyStar} from './events.js'
import {craft,clothes,furniture as decor} from './items.js'
import * as T from './three.module.min.js'
import {askRoom} from './radio.js'
const unlock=[0,0,2,4,7,10,13,16,19,22]
const islandIcons=['house','trees','shell','gem','snowflake','flame','cloud','cake-slice','moon','orbit']
const toyTypes=[0,2,3,4,10,11,15,16]
// Each track combines one painted floor, a single mesh of garden props,
// and an instanced set of animated glints for the water.
function track(wet){
 const group=new T.Group(),q=craft(group),{dot,box,cyl,sparkle,ring}=q
 const h=wet?.28:.004,cream='#fff5db',red='#fd635a',gold='#ffcc43',ink='#225076'
 const canvas=document.createElement('canvas')
 canvas.width=1024;canvas.height=672
 const c=canvas.getContext('2d')
 const blue=c.createLinearGradient(0,0,160,672)
 blue.addColorStop(0,'#19afd5');blue.addColorStop(.55,'#22dcd5');blue.addColorStop(1,'#3bc3f8')
 c.fillStyle=wet?blue:'#ffb982';c.fillRect(0,0,1024,672)
 const ypos=z=>(z/4.68+.5)*672
 const xpos=x=>(x/7.12+.5)*1024
 let seed=1151
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 if(wet){
  for(let i=0;i<64;i++){
   const x=random()*1024,y=random()*672,w=20+random()*65
   c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+w*.3,y-10,x+w*.65,y)
   c.quadraticCurveTo(x+w,y+10,x+w*1.35,y);c.lineWidth=2+random()*5
   c.strokeStyle=i%2?'#c5ffff45':'#078bc82f';c.lineCap='round';c.stroke()
  }
 }else{
  for(let i=0;i<4;i++){
   const y=ypos(-1.75+i*1.12)
   c.fillStyle=['#f39277','#e77c68','#f3937c','#e17a66'][i]
   c.fillRect(0,y-80,1024,160)
   c.fillStyle=cream;c.fillRect(0,y-82,1024,5)
   for(let x=250;x<850;x+=227)for(let j=0;j<2;j++){
    c.beginPath();c.moveTo(x+j*20,y-22);c.lineTo(x+j*20+21,y);c.lineTo(x+j*20,y+22)
    c.lineWidth=9;c.lineJoin='round';c.lineCap='round';c.strokeStyle='#ffd7aa97';c.stroke()
   }
  }
  for(let i=0;i<2500;i++){
   c.fillStyle=i%2?'#791c1d1f':'#ffedc743';c.fillRect(1024*random(),672*random(),1+random()*3,1+random()*2)
  }
 }
 c.fillStyle='#fffff3';c.fillRect(xpos(-2.8)-4,0,8,672)
 for(let i=0;i<32;i++)for(let j=0;j<2;j++){
  c.fillStyle=(i+j)%2?ink:'#fffef3';c.fillRect(xpos(2.8)-21+j*21,i*21,21,21)
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 const mat=new T.MeshLambertMaterial({map})
 const base=new T.Mesh(new T.PlaneGeometry(7.12,4.68),mat)
 base.rotation.x=-Math.PI/2;base.position.y=h;base.receiveShadow=true;group.add(base)
 for(let side of [-1,1]){
  const z=2.42*side
  if(wet){
   box('#178cce',3.59*side,.135,0,.193,.28,4.95)
   box('#178cce',0,.135,z,7.36,.28,.172)
   box(cream,3.59*side,.279,0,.193,.068,4.95)
   box(cream,0,.279,z,7.36,.068,.17)
   for(let k=-7;k<=7;k++)box(k%2?'#70ebe2':'#49c0ee',k*.44,.315,z,.425,.018,.109)
  }
  for(let x of [-2.8,2.8]){
   cyl(ink,x,h+.23,z,.024,.52)
   dot(gold,x,h+.491,z,.057)
   box(x<0?'#67df94':red,x+.18,h+.36,z,.317,.189,.029)
   sparkle(cream,x+.18,h+.37,z+.023,.059)
  }
  if(wet){
   const x=side*3.32
   ring(red,x,h+.064,-2.27*side,.219,.066)
   for(let j=0;j<4;j++)dot(cream,x+Math.cos(j*Math.PI/2)*.22,h+.068,-2.27*side+Math.sin(j*Math.PI/2)*.22,.071)
  }
 }
 if(wet){
  for(let i=0;i<3;i++)for(let j=0;j<22;j++)
   dot(j%2?cream:red,-.32*10.5+j*.32,.285,-1.19+i*1.12,.169,.045,.049)
  // Rubber duck keeps watch just behind the lane markers.
  dot(gold,-1.68,.407,-2.4,.223,.14,.15)
  dot(gold,-1.57,.57,-2.4,.129)
  dot('#ff7851',-1.511,.535,-2.285,.087,.035,.056)
  for(let d of [-1,1])dot(ink,-1.531+.051*d,.591,-2.295-.017*d,.017)
  dot('#ffad34',-1.725,.399,-2.274,.112,.065,.051,.11)
  const glints=new T.InstancedMesh(new T.SphereGeometry(1,10,5),new T.MeshBasicMaterial({color:0xd3ffff,transparent:true,opacity:.72,depthWrite:false}),42)
  const pos=new T.Object3D();glints.frustumCulled=false;group.add(glints)
  group.userData.animate=t=>{
   for(let i=0;i<glints.count;i++){
    pos.position.set(Math.cos(i*4.7)*3+.14*Math.sin(i+t*2),.288,Math.sin(i*2.4)*2.16)
    pos.scale.set(.09+.065*Math.sin(i+t*4),.005,.014);pos.updateMatrix()
    glints.setMatrixAt(i,pos.matrix)
   }
   glints.instanceMatrix.needsUpdate=true
  }
  group.userData.animate(0)
 }
 q.finish()
 group.userData.dispose=()=>{map.dispose();group.traverse(o=>{o.geometry?.dispose();o.material?.dispose();if(o.isInstancedMesh)o.dispose()})}
 return group
}
function lights(sleep){
 const root=new T.Group(),q=craft(root)
 const cream='#fff3b4',plum='#986285',gold='#ffd65d'
 for(let side of [-1,1]){
  q.cyl(plum,side*3.85,1.405,-2.2,.041,2.81)
  q.dot(gold,side*3.85,2.79,-2.2,.079)
  q.sparkle(cream,side*3.85,2.93,-2.2,.153)
 }
 const y=x=>2.19+.53*(x/3.85)**2
 q.cord(plum,.019,...Array.from({length:9},(_,i)=>[(i-4)*.9625,y((i-4)*.9625),-2.2]))
 for(let j=-7;j<=7;j++){
  const x=.491*j,h=y(x)
  q.dot(plum,x,h-.053,-2.2,.049,.056,.049)
  if(j%2===0)q.sparkle(sleep?cream:gold,x,h-.193,-2.2,.118,j*.09)
  else q.dot(sleep?'#fef6a9':['#fb7592','#72e1eb','#fdac7b','#ae8cfa'][(j+7)/2%4],x,h-.158,-2.2,.099,.129,.097)
 }
 q.finish();root.traverse(o=>{o.raycast=()=>{}})
 return root
}
const aliases=['Peach','Berry','Mint','Honey'], colors=['#ffd1a4','#ffc9dc','#a9f3e4','#ffe38c']
const actions=['idle','walk','pet','dance','jump','roll','spin','wave','happy','sleep','bath','eat','sit','shake','fly','cuddle','flip','swim','race','bow','stretch','yawn']
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
function appearance(g){
 const p=g.pet(), style={}
 for(const k of 'body ears eyes tail coat markings extras eyeColor color accent personality voice'.split(' '))style[k]=clamp(p.style[k]|0,0,14)
 return {style,wear:clamp(p.wear|0,0,75)}
}
const furniture=g=>(g.state.rooms?.[0]||[]).slice(0,24).map(v=>[v[0]|0,...v.slice(1,4).map(n=>Math.round(n*100)/100)])
const fail=(message,status=0)=>Object.assign(new Error(message),{status})
async function request(payload,leaving=false){
 try{
  const data=await askRoom(payload)
  if(data.error)throw fail(data.error,data.status||400)
  if(!leaving&&(!Array.isArray(data.players)||!data.players.some(p=>p.id===data.id)||!/^\d{6}$/.test(data.code)))throw fail('Please reconnect to the cove.')
  return data
 }catch(e){
  if(e.status)throw e
  throw fail('Family rooms need internet. Check your connection and try again.')
 }
}
function depart({code,token}){request({cmd:'leave',code,token},true).catch(()=>{})}
function install(){
 if(document.getElementById('familyStyle'))return
 const s=document.createElement('style')
 s.id='familyStyle'
 s.textContent=`
 #famCode{font:800 30px/1.05 var(--round);width:100%;letter-spacing:.18em;padding:9px}
 #famStarField{position:absolute;inset:0;pointer-events:none}
 .famStar{position:absolute;pointer-events:auto;animation:famFloat 2.7s ease-in-out infinite alternate;background:none;box-shadow:none;color:#c27413;padding:0;margin:-27px;width:54px;height:54px;isolation:isolate}
 .famStar svg{width:90%;height:90%;fill:#ffdf3a;stroke-width:1.55;filter:drop-shadow(0 0 4px #fff) drop-shadow(0 2px 0 #fff)}
 @media(prefers-reduced-motion:reduce){.famStar{animation:none}}
 @keyframes famFloat{from{translate:0 -4px;rotate:-9deg} to{translate:0 5px;rotate:8deg}}
 #famBar{width:max-content;max-width:96%;gap:7px;flex-wrap:wrap;padding:8px 10px}
 #famBar button{font-size:17px;padding:8px 12px 11px}
 #famBar .on{background:#0a907f;color:white}#famBar .paw{min-width:120px;min-height:63px;font-size:22px}
 #famBar .paw svg{transform:rotate(-15deg)}#famBar .paw:nth-of-type(2) svg{transform:rotate(15deg)}
 #famCodeBtn{letter-spacing:.08em;font-size:22px;padding-inline:13px}
 .famTop{position:absolute;top:max(var(--gap),env(safe-area-inset-top));left:var(--safe);right:var(--safe);justify-content:space-between;pointer-events:none}
 .famTop>div{pointer-events:auto;gap:7px}
 #famHint{position:absolute;font:800 clamp(15px,2.5vmin,20px)/1.1 var(--round);left:50%;transform:translateX(-50%);top:calc(max(var(--gap),env(safe-area-inset-top)) + 62px);padding:9px 16px;border-radius:20px;background:#104855e8;color:#fff;max-width:95%;width:max-content;text-align:center}
 .famPill{border-radius:20px;padding:7px 11px;color:#104855;box-shadow:0 2px 0 #10556026;font-size:16px}
 #famTag{position:absolute;background:#fff9df;border-radius:20px;padding:5px 11px;box-shadow:0 2px 0 #10556036;transform:translate(-50%,-50%);font:800 15px/1 var(--round);white-space:nowrap}
 @media(max-width:650px),(max-height:620px){
 .famTop>div,#famBar{gap:5px}
 #famBar{padding:5px;bottom:max(9px,env(safe-area-inset-bottom))}
 #famBar button{font-size:15px;padding:6px 9px 10px}
 #famBar button:not(.paw) svg{display:none}
 #famCodeBtn{font-size:18px;letter-spacing:.035em;padding-inline:9px}
 #famCodeBtn svg{display:none}
 #famHint{top:calc(max(var(--gap),env(safe-area-inset-top)) + 50px);padding:6px 12px}
 #famBar .paw{min-width:90px;min-height:47px;font-size:17px}
 .famPill{font-size:14px;padding:6px}
 }
 `
 document.head.appendChild(s)
}
export function family(g){
 install()
 let busy=false,cancelled=false
 const d=g.dialog('Family room',`<div class="stack">
 <p>Play together on up to four devices. One player makes a room and shares its code with family.</p>
 ${g.btn('Make a room','users',()=>start(true),'green wide big')}
 <small>Already have a code?</small>
 <input id="famCode" aria-label="Six-digit family room code" type="text" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="000000">
 ${g.btn('Join room','paw-print',()=>start(false),'yellow wide')}
 <p id="famNotice" role="status">Keep the code in your family. Anyone with it can join.</p>
 <small>Online play uses pet designs, room nicknames and your first room’s decor. Your pet’s name and photos stay on this device.</small>
 </div>`,'compact',()=>{cancelled=true})
 const field=d.querySelector('#famCode'),notice=d.querySelector('#famNotice')
 field.addEventListener('input',()=>{field.value=field.value.replace(/\D/g,'').slice(0,6)})
 field.addEventListener('keydown',e=>{if(e.key==='Enter')start(false)})
 async function start(host){
  if(busy)return
  if(!host&&!/^[1-9]\d{5}$/.test(field.value)){notice.textContent='Enter the six numbers from the other screen.';field.focus();return}
  busy=true;notice.textContent=host?'Making a room…':'Joining the room…'
  let room
  try{room=await request({...appearance(g),cmd:host?'create':'join',code:field.value,x:host?-1.6:1.6,z:0,zone:0,home:host?furniture(g):undefined})}
  catch(e){busy=false;notice.textContent=e.message;return}
  if(cancelled||!d.isConnected){depart(room);return}
  play(g,room)
 }
}

function play(g,initial){
 const v=g.view, hud=g.hud, id=initial.id,auth={code:initial.code,token:initial.token},me=appearance(g)
 let room=initial, alive=true, busy=false,timer,failures=0,next=[],dirty=false,lastGift=-Infinity,lastStep=0
 let sentHome=false,loc=-1,host=-1,inside=[],stars=[],touched=new Set(),given=0,round=initial.round,renderKey='',raceId=0,running=false,points=0,left=true,elapsed=0
 let offset=room.now-performance.now(),lastHint='',zone=initial.players[0].zone||0
 let activity=initial.players[0].activity||0,placing=-1,sleeping=false,pose=0,lastCheer=-Infinity
 const cheers=new Map(),roomItems=new Map(),greeted=new Set()
 const swimming=()=>running&&room.race?.water
 const choose=(z,a=0)=>{if(!own()||running)return;g.close();zone=z;activity=a;placing=-1;refresh();nudge()}
 let x=[-1.45,1.45,-2.55,2.55][id],z=id>=2?-.48:.25
 const score=p=>p.id===id?points:(room.race?.scores?.[p.id]||0)
 const raceX=p=>-2.8+score(p)*.056
 const lane=p=>-1.75+p.id*1.12
 const own=()=>room.host===id
 const nick=p=>aliases[p.id]||'Pet'
 const costar=()=>room.players.find(p=>p.id===id)
 const alias=aliases[id]
 const time=()=>performance.now()+offset
 const say=text=>{if(lastHint!==text){hint.textContent=text;lastHint=text}}
 function cleanup(){
  if(!alive)return
  alive=false;clearTimeout(timer);window.removeEventListener('pagehide',hide);document.removeEventListener('visibilitychange',resume)
  depart(auth)
 }
 function hide(e){if(!e.persisted)cleanup()}
 function resume(){if(!document.hidden)nudge()}
 g.enter('family',cleanup)
 window.addEventListener('pagehide',hide);document.addEventListener('visibilitychange',resume)
 v.setMode('wide');v.setPet(me.style,me.wear,.86);v.turn(0);v.move(x,z)
 hud.innerHTML=`<div class="famTop row pass"><div class="row">${g.circle('x','Leave room',()=>g.home())}
 <button id="famCodeBtn" aria-label="Room code ${auth.code}. Invite family" ${g.click(invite)}>${g.icon('users')} ${auth.code}</button></div>
 <div class="row">${g.circle('camera','Group photo',()=>g.takePhoto())}<button id="famPals" aria-label="Friends and gifts" ${g.click(pals)}>${g.icon('gift')} <span></span></button></div></div>
 <div id="famHint" class="pass" aria-live="polite"></div>
 <div id="famStarField" class="pass"></div><div id="famTag" class="pass" style="background:${colors[id]}">You · ${alias}</div>
 <div class="floatbar row" id="famBar"></div>`
 const $=selector=>hud.querySelector(selector), hint=$('#famHint'),tag=$('#famTag'),bar=$('#famBar'),field=$('#famStarField')
 function invite(){
  g.dialog('Share this code',`<div class="stack"><h1 style="letter-spacing:.15em">${auth.code}</h1><p>On the other iPad, open the family room, enter this code and tap Join room.</p><p>Stay in the room to keep it open. Share only with family.</p>${g.btn('Got it','check',()=>g.close(),'green')}</div>`,'compact')
 }
 function pals(){
  const cards=room.players.map(p=>`<div class="between wide famPill" style="background:${colors[p.id]}"><b>${nick(p)}${room.host===p.id?' ★':''}</b>${p.id===id?'You':g.btn('Gift','gift',()=>gift(p.id),'')}</div>`).join('')
  g.dialog('Friends & gifts',`<div class="stack">${cards}<p>Send a free snack to a friend.</p><small>The star marks the host. The host picks the setting and can start races.</small>${room.players.length<4?g.btn('Invite family','users',invite,'green'):''}</div>`,'compact')
 }
 function areas(){
  const maps=zones.map((name,i)=>g.state.stars>=unlock[i]?g.btn(name,islandIcons[i],()=>choose(i),zone===i&&!activity?'green':''):g.btn(unlock[i]+' ★ · '+name,'lock-keyhole',()=>g.toast('Collect '+unlock[i]+' stars to lead this trip.'))).join('')
  g.dialog('Where to?',`<div class="stack"><p>Take everyone to one of your islands.</p><div class="wrap">${maps}</div>
   <h2>Play together</h2><div class="wrap">
   ${g.btn('Visit home','house',()=>choose(10),'yellow')}
   ${g.btn('Sleepover','moon',()=>choose(10,3),'blue')}
   ${g.btn('Fashion show','shirt',()=>choose(zone===10?0:zone,2),'rose')}
   ${g.btn('Playground','hammer',()=>choose(zone===10?0:zone,1),'green')}
   </div><small>These are room activities. Your own home and purchases stay as you left them.</small></div>`)
 }
 function outfit(){
  const all=[...new Set([g.pet().wear,...(g.state.owned||[]),5,6,10,14,19,23,32,41,57,68,74,0])]
  const cards=all.map(n=>`<button class="card ${me.wear===n?'selected':''}" ${g.click(()=>{
   if(activity!==2||running)return g.close()
   me.wear=n;v.setPet(me.style,n,.86);v.move(x,z);g.close();emote('spin')
  })}><img data-fashion="${n}" alt="">${g.esc(clothes[n]?.name||'My fur')}</button>`).join('')
  const d=g.dialog('Dressing room',`<p style="text-align:center;margin-bottom:12px">Borrow a look for the show!</p><div class="grid">${cards}</div>`)
  d.querySelectorAll('[data-fashion]').forEach(el=>v.thumb(el,me.style,+el.dataset.fashion))
 }
 function cheer(){
  if(performance.now()-lastCheer<1450)return
  lastCheer=performance.now();g.sound('yay');v.act('happy',1.4);nudge({cheer:true})
 }
 function toys(){
  const mine=costar().toys||[]
  const cards=toyTypes.map(k=>{const i=k+20*id
   return `<button class="card" ${g.click(()=>{if(activity!==1||running)return g.close();placing=i;g.close();refresh()})}><img data-toy="${i}" alt="">${g.esc(decor[i].name)}</button>`}).join('')
  const d=g.dialog('Build together',`<div class="stack"><p>Place up to three toys each. Tap any toy to play.</p>
   ${mine.length?'<div class="wrap">'+mine.map(([n],i)=>g.btn('Remove '+decor[n].name,'trash-2',()=>{g.close();nudge({removeToy:i})})).join('')+g.btn('Clear mine','trash-2',()=>{g.close();nudge({clearToys:true})},'rose')+'</div>':''}
   ${mine.length<3?'<div class="grid wide">'+cards+'</div>':'<p>Pick up one of your toys to add another.</p>'}
   <small>These toys are borrowed for this room.</small></div>`)
  d.querySelectorAll('[data-toy]').forEach(el=>v.thumb(el,me.style,0,'',+el.dataset.toy))
 }
 function raceMenu(){
  if(room.race&&time()-room.race.start<23500)return g.toast('The racetrack is resetting.')
  const go=water=>{g.close();nudge({race:'start',water})}
  g.dialog('Pick the race',`<div class="stack"><p>Everyone taps left and right to reach the finish together.</p>${g.btn('Island sprint','footprints',()=>go(false),'green wide')}${g.btn('Pool splash','waves',()=>go(true),'blue wide')}</div>`,'compact')
 }
 function rest(){
  sleeping=!sleeping
  if(sleeping){x=(id-1.5)*1.82;z=.13;v.move(x,z);v.act('sleep',86400);g.pet().needs[2]=Math.min(100,g.pet().needs[2]+12);g.save()}
  else v.act('stretch',1.6)
  refresh();nudge()
 }
 function gift(to){
  if(!room.players.some(p=>p.id===to))return g.toast('That friend just left.')
  if(performance.now()-lastGift<5500)return g.toast('Your gift basket is filling up!')
  lastGift=performance.now();g.close();emote('wave');nudge({gift:to})
 }
 function emote(a){if(running)return;if(sleeping){sleeping=false;refresh()}v.act(a,2.1);g.sound('voice');nudge()}
 function nudge(command){
  if(!alive)return
  if(command)next.push(command)
  if(busy){dirty=true;return}
  clearTimeout(timer);timer=setTimeout(sync,25)
 }
 async function sync(){
  if(!alive||busy)return
  busy=true;dirty=false
  const op=next.shift()||{}
  if(own()&&!sentHome)op.home=furniture(g)
  const data={...auth,...me,cmd:'update',x,z,zone,activity,act:actions.includes(v.action)?v.action:'idle',...op}
  if(running&&elapsed>=0&&elapsed<18000)Object.assign(data,{race:'run',score:points})
  try{
   const response=await request(data)
   if(!alive)return
   if(op.home)sentHome=true
   if(op.addToy&&!response.players.find(p=>p.id===id).toys.some(t=>t[0]===op.addToy[0]&&Math.hypot(t[1]-op.addToy[1],t[2]-op.addToy[2])<.025))g.toast('Try an open spot for your toy.')
   if(op.gift!==undefined)g.toast('A snack for '+aliases[op.gift]+'!')
   if(op.star!==undefined)touched.delete(op.star)
   offset=response.now-performance.now()
   failures=0;room=response
  }catch(e){
   if(!alive)return
   if([403,404].includes(e.status)){g.home();g.toast(e.message);return}
   failures++;say('Reconnecting…')
   if(op.star!==undefined)touched.delete(op.star)
   if(failures>8){g.home();g.toast('Room disconnected. Try joining again.');return}
  }finally{busy=false}
  if(!alive)return
  if(!failures)receive()
  const delay=failures?Math.min(4000,900*failures):next.length||dirty?55:document.hidden?10000:running?450:room.players.length>1?810:1380
  timer=setTimeout(sync,delay)
 }
 function receive(){
  const self=costar()
  if(self.gifts>given){
   const amount=self.gifts-given;given=self.gifts
   g.state.food[0]=(g.state.food[0]||0)+amount
   g.pet().needs[5]=Math.min(100,g.pet().needs[5]+8*amount)
   g.save();g.toast('A friend sent a snack!');g.sound('pop');g.fx(innerWidth/2,innerHeight/2,'♥')
  }
  if(room.round!==round){
   touched.clear();round=room.round
   g.pet().needs[5]=Math.min(100,g.pet().needs[5]+10)
   g.state.stars=(g.state.stars||0)+1
   g.earn(36,14,'All eight stars!');g.sound('yay')
  }
  if(!own()){
   const leader=room.players[0]
   if(zone!==leader.zone||activity!==leader.activity){placing=-1;g.close()}
   zone=leader.zone||0;activity=leader.activity||0
  }
  for(const p of room.players){
   if(p.id!==id&&!greeted.has(p.id)){
    greeted.add(p.id)
    const friends=g.pet().friends??=[],pattern=Object.values(p.style).join('.')
    const known=friends.includes(pattern)
    if(!known){friends.push(pattern);if(friends.length>32)friends.shift()}
    g.pet().needs[5]=Math.min(100,g.pet().needs[5]+(known?5:2));g.save()
    if(!running){v.act(known?'happy':'wave',1.7);if(known)g.toast(g.pet().name+' spots a familiar friend!')}
   }
   if(cheers.has(p.id)&&p.cheers>cheers.get(p.id)){
    const [px,py]=v.project(p.x,1.95,p.z)
    g.fx(px,py,'♥');if(p.id!==id){g.sound('pop');g.toast(nick(p)+' cheers for everyone!')}
   }
   cheers.set(p.id,p.cheers||0)
  }
  if(host!==room.host){host=room.host;if(own()&&initial.host!==id){sentHome=false;g.toast('You’re the host now!')}}
  if(room.race&&room.race.start!==raceId&&time()-room.race.start<18000){
   raceId=room.race.start;running=true;points=0;left=true;lastStep=0;elapsed=time()-raceId
   placing=-1;sleeping=false;v.act('idle',0);g.close();g.sound('yay')
  }
  $('#famPals span').textContent=room.players.length+'/4'
  refresh()
 }
 function refresh(){
  const location=running?(room.race.zone||0):zone
  const layout=running?[]:activity===1?room.players.flatMap(p=>p.toys||[]):activity===3?
   room.players.map(p=>[1+p.id*20,(p.id-1.5)*1.82,-.29,0]):activity===2?[[9,-3.52,-1.4,0],[49,3.52,-1.4,0]]:location===10?(own()?furniture(g):room.players[0].home||[]):[]
  if(activity!==3&&sleeping){sleeping=false;v.act('stretch',1.6)}
  if(activity!==2&&me.wear!==g.pet().wear){me.wear=g.pet().wear;v.setPet(me.style,me.wear,.86);v.move(x,z)}
  const key=JSON.stringify([layout,activity,running,swimming()])
  if(location!==loc||inside.key!==key){
   inside.forEach(i=>v.remove(i));inside=[];inside.key=key;loc=location;v.setZone(loc,activity===3&&!running)
   roomItems.clear()
   if(running){inside.push('track');v.prop('track',track(swimming()),0,0)}
   else if(activity===2||activity===3){inside.push('party');v.prop('party',lights(activity===3),0,0)}
   for(const [i,entry] of layout.entries()){
    const [n,px,pz,a]=entry
    if(n<0||n>=100)continue
    inside.push('room'+i);roomItems.set('room'+i,entry)
    const item=v.prop('room'+i,n,px,pz,a)
    if(activity===1||activity===3)item?.scale.setScalar(.73)
   }
  }
  const scale=running?.57:.86
  v.hero.root.scale.setScalar(scale)
  v.others(room.players.filter(p=>p.id!==id).map(p=>({
   ...p,scale,wear:clamp(p.wear,0,75),x:running?raceX(p):p.x,z:running?lane(p):p.z,
   angle:running?1.3:0,act:running?(elapsed>=0&&elapsed<18000&&score(p)<100?(swimming()?'swim':'race'):'idle'):p.act
  })))
  if(running){v.turn(1.3);v.move(raceX(costar()),lane(costar()))}
  const mode=running?'run':[zone,activity,own(),placing,sleeping].join(':')
  if(renderKey!==mode){
   renderKey=mode
   if(running){
    bar.innerHTML=g.btn('Left','paw-print',()=>step(true),'paw green')+'<b id="famTime">Ready</b>'+g.btn('Right','paw-print',()=>step(false),'paw yellow')
   }else{
    const hostMenu=own()?g.btn('Places','map',areas)+g.btn('Race','flag',raceMenu,'rose'):''
    const dance=g.btn('Dance','music',()=>emote('dance'),'yellow'),wave=g.btn('Wave','hand',()=>emote('wave'),'green')
    const jump=g.btn('Jump','sparkles',()=>emote('jump'),'blue')
    const cheerBtn=g.btn('Cheer','heart',cheer,'yellow')
    const choices=[
     wave+dance+jump,
     g.btn('Toys','hammer',toys,'green')+jump+cheerBtn,
     g.btn('Dress up','shirt',outfit,'green')+g.btn('Pose','camera',()=>emote(['bow','dance','spin','wave','jump'][pose++%5]),'blue')+cheerBtn,
     g.btn(sleeping?'Wake up':'Sleep','moon',rest,'blue')+g.btn('Yawn','bed',()=>emote('yawn'),'yellow')+wave
    ]
    bar.innerHTML=placing>=0?g.btn('Cancel','x',()=>{placing=-1;refresh()},'yellow'):choices[activity]+hostMenu
   }
  }
  if(!running){
   const count=room.stars.length
   say(placing>=0?'Tap an empty spot for your '+decor[placing].name:
    activity===1?'Build together · Add toys or tap one to play':
    activity===2?'Fashion show · Dress up and cheer for friends':
    activity===3?'Sleepover · Tap Sleep to find your bed':
    zone===10?'Home visit · Tap to walk around':zone?zones[zone]+' · Star hunt '+count+'/8':room.players.length===1?'Share your code or tap the stars · '+count+'/8':'Find the stars together · '+count+'/8')
  }
  field.hidden=running||zone===10||activity!==0
  stars.forEach((el,i)=>el.hidden=room.stars.includes(i)||touched.has(i))
 }
 function walk(px,pz){
  if(running)return
  if(sleeping){sleeping=false;refresh()}
  x=clamp(px,-3.1,3.1);z=clamp(pz,-1.85,1.65)
  v.act('idle',0);v.turn(0);v.move(x,z);nudge()
 }
 g.input({down(event,hit){
  if(running)return
  if(placing>=0&&activity===1){
   const toy=[placing,clamp(hit.x,-3.3,3.3),clamp(hit.z,-1.85,1.55)]
   if([...roomItems.values()].some(t=>Math.hypot(toy[1]-t[1],toy[2]-t[2])<1.08))return g.toast('Find an open spot.')
   placing=-1;refresh();nudge({addToy:toy});return
  }
  if(roomItems.has(hit.id)&&activity===1){
   const [n,px,pz]=roomItems.get(hit.id)
   walk(px+(px>0?-.67:.67),pz+.2);emote(decor[n].act);g.fx(event.clientX,event.clientY,'★');return
  }
  if(hit.id==='pet'){emote('spin');return}
  walk(hit.x,hit.z)
 }})
 function collect(i){
  if(activity!==0||zone===10||running||room.stars.includes(i)||touched.has(i))return
  const rect=stars[i].getBoundingClientRect(),px=rect.x+rect.width/2,py=rect.y+rect.height/2,hit=v.pick(px,py)
  touched.add(i);stars[i].hidden=true
  walk(hit.x,hit.z);v.act('jump',.85);g.sound('pop');g.fx(px,py,'★')
  nudge({star:i,round})
 }
 stars=[[11,38],[35,29],[62,31],[87,41],[21,58],[40,70],[64,67],[82,59]].map(([px,py],i)=>{
  const b=document.createElement('button');b.className='famStar';b.style.cssText='left:'+px+'%;top:'+py+'%;animation-delay:-'+i*.48+'s'
  b.innerHTML=partyStar(i);b.setAttribute('aria-label','Catch star '+(i+1));b.addEventListener('click',()=>collect(i))
  field.append(b);return b
 })
 function step(side){
  if(!running||elapsed<0||elapsed>=17200||points===100||performance.now()-lastStep<70)return
  if(side!==left){g.toast(left?'Tap the left paw!':'Tap the right paw!');return}
  left=!left;lastStep=performance.now();points=Math.min(100,points+4)
  v.move(raceX(costar()),lane(costar()));v.act(points===100?'happy':swimming()?'swim':'race',.65);if(swimming()&&points%20===0)g.sound('splash')
  if(points===100){g.sound('yay');g.fx(innerWidth*.76,innerHeight/2,'★');nudge()}
  else if(points%20===0)nudge()
 }
 function finish(){
  running=false;v.turn(0);v.move(x,z);v.act('happy',1.1)
  const rankings=room.players.slice().sort((a,b)=>score(b)-score(a))
  const board=rankings.map(p=>`<div class="between famPill wide" style="background:${colors[p.id]}"><b>${nick(p)}${p.id===id?' · You':''}</b><b>${score(p)}%</b></div>`).join('')
  refresh()
  if(points){g.earn(points===100?40:15,10,'Race reward');g.sound('yay')}
  g.dialog('Race results',`<div class="stack">${board}<p>Everyone who reaches 100% wins!</p>${g.btn('Back to play','check',()=>g.close(),'green')}</div>`,'compact')
 }
 v.setFrame(()=>{
  if(!alive)return
  const pos=v.hero.root.position,[px,py]=v.project(pos.x,.07,pos.z)
  tag.style.left=clamp(px,57,innerWidth-57)+'px';tag.style.top=(py+12)+'px'
  if(!running)return
  elapsed=time()-raceId
  if(elapsed>=19000){finish();return}
  const timeText=elapsed<0?Math.ceil(-elapsed/1000):elapsed>=17200?'Done':Math.ceil((17200-elapsed)/1000)+'s'
  if(!failures)say(elapsed<0?(swimming()?'Pool splash':'Island sprint')+' · Tap left, then right!':points===100?'Finish! Cheer on your friends.':elapsed>=17200?'Everyone finished!':'Alternate paws · '+points+'%')
  const badge=$('#famTime')
  if(!badge)return
  if(badge.textContent!==String(timeText))badge.textContent=timeText
  for(const [i,b] of bar.querySelectorAll('button').entries())b.style.opacity=elapsed<0||elapsed>=17200||points===100?'.58':(i===0)===left?'1':'.55'
 })
 receive();nudge()
}
