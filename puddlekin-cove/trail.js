import * as T from './three.module.min.js'
import {zones} from './adventure.js'
import {clothes} from './items.js'

const treasures=[
 ['apples','apple','#ff6b59',8],['acorns','leaf','#bf733b',18],
 ['pink shells','shell','#ff9eb5',24],['blue gems','gem','#58dfff',49],
 ['ice stars','snowflake','#68c4ff',33],['fossils','paw-print','#ffe099',15],
 ['feathers','feather','#fff599',50],['sweets','candy','#fc666c',37],
 ['pearls','moon','#f7f2ff',64],['gold stars','star','#ffd84b',56]
]
const {sin,cos,PI,hypot,max,min}=Math
const clamp=(n,a,b)=>max(a,min(b,n))
// A tiny mesh collection for each trail. Bake its pieces once and instance by cloning the mesh.
function model(z){
 const positions=[],colors=[],normal=[],indices=[],c=new T.Color(),v=new T.Vector3()
 function add(geo,tint,x,y,d,w,h,l,angle=0){
  geo.scale(w,h,l).rotateZ(angle).translate(x,y,d)
  const off=positions.length/3,p=geo.attributes.position,n=geo.attributes.normal
  c.set(tint)
  for(let i=0;i<p.count;i++){
   positions.push(...v.fromBufferAttribute(p,i).toArray())
   normal.push(...v.fromBufferAttribute(n,i).toArray())
   colors.push(c.r,c.g,c.b)
  }
  if(geo.index)for(let k of geo.index.array)indices.push(k+off)
  else for(let i=0;i<p.count;i++)indices.push(i+off)
  geo.dispose()
 }
 const dot=(color,x=0,y=0,d=0,w=.1,h=w,l=w,a=0)=>add(new T.SphereGeometry(1,12,8),color,x,y,d,w,h,l,a)
 const [, ,main]=treasures[z],white='#fffdf0'
 if(z===0){
  for(let side of [-1,1])dot(main,side*.082,0,0,.222,.246,.252,-side*.25)
  dot('#78432c',.008,.278,0,.033,.127,.033,-.21);dot('#2bba66',.129,.316,.03,.139,.075,.074,.48)
  dot(white,-.139,.124,.21,.033,.049,.02,-.32)
 }else if(z===1){
  dot('#feb44d',0,-.047,0,.244,.294,.232)
  dot(main,0,.139,0,.298,.158,.295)
  for(let i=-3;i<=3;i++)dot('#8d4522',.077*i,.107,.277*cos(i*.32),.047,.027,.035)
  dot('#78432c',0,.304,0,.045,.108,.048,-.29)
  dot('#85ce54',-.098,.334,0,.133,.055,.05,-.24)
 }else if(z===2){
  for(let i=-3;i<=3;i++){
   const a=i*.315
   dot(i%2?main:'#fff4e8',sin(a)*.276,cos(a)*.276-.187,-.027*Math.abs(i),.103,.35,.107,-a)
  }
  dot('#ed6882',0,-.187,-.068,.197,.102,.108)
  dot(white,0,-.116,.103,.081)
 }else if(z===3){
  add(new T.OctahedronGeometry(1),main,0,.045,0,.237,.421,.208)
  for(let side of [-1,1])add(new T.OctahedronGeometry(1),side>0?'#fff4ff':'#c8a3ff',.203*side,-.055,0,.139,.27,.138,-side*.44)
 }else if(z===4){
  for(let i=0;i<6;i++){
   const a=PI*i/3
   dot(main,.179*sin(a),.179*cos(a),0,.047,.241,.047,-a)
   for(let s of [-1,1])dot(white,.249*sin(a)+s*.047*cos(a),.249*cos(a)-s*.047*sin(a),0,.032,.112,.032,-a-s*.83)
  }
  dot(white,0,0,.01,.119)
 }else if(z===5){
  dot('#6e525a',0,0,-.04,.371,.349,.126,.39)
  for(let i=0;i<22;i++){
   const a=i*.411,r=.272-i*.011
   dot(main,r*cos(a),r*sin(a),.078,.063,.048,.048,a)
  }
 }else if(z===6){
  dot('#dd8e3b',0,-.053,0,.036,.474,.025,-.514)
  for(let i=0;i<6;i++)for(let sign of [-1,1]){
   const y=i*.083-.2,r=.208-Math.abs(i-2.8)*.028
   dot(i%2?white:main,y*.566+sign*.082,y,.018,.053,r,.046,-sign*.645-.514)
  }
 }else if(z===7){
  for(let i=-1;i<2;i++)dot(i?main:white,i*.11,0,0,.145,i?.204:.259,.235)
  for(let s of [-1,1])add(new T.ConeGeometry(1,1,6),'#fff38b',.32*s,0,0,.155,.237,.171,s*PI/2)
 }else if(z===8){
  dot('#b988fc',0,-.159,-.011,.37,.137,.293)
  dot(main,0,.067,.03,.254);dot('#65e7fb',-.084,.134,.247,.069);dot(white,-.071,.154,.304,.038)
 }else{
  const shape=new T.Shape()
  for(let i=0;i<10;i++){const a=PI*i/5,r=i%2?.191:.364;shape[i?'lineTo':'moveTo'](r*sin(a),r*cos(a))}
  shape.closePath()
  add(new T.ExtrudeGeometry(shape,{depth:.093,bevelThickness:.029,bevelSize:.029,bevelSegments:2}),main,0,0,-.045,1,1,1)
  for(let s of [-1,1])dot('#754953',s*.081,.002,.077,.022,.042,.018)
 }
 // Tiny enamel details on the face of each collectible. Fold into the same geometry.
 const bead=(k,x,y,d,r)=>add(new T.SphereGeometry(1,7,5),k,x,y,d,r,r,r*.68)
 const gleam=(x,y,d,r,k=white)=>{
  dot(k,x,y,d,r*.23,r,r*.16,.24)
  dot(k,x,y,d,r*.72,r*.18,r*.16,.24)
 }
 if(z===0){
  for(let i=0;i<4;i++)bead('#ffb585',.135+.042*sin(i*2),-.071+.039*cos(i*2),.24-.008*sin(i*2),.013)
  dot('#b0f67a',.135,.315,.1,.11,.009,.012,.45)
  gleam(-.154,.106,.248,.054)
 }else if(z===1){
  dot('#fff9bc',-.15,-.06,.18,.022,.072,.017,-.27)
  for(let row=0;row<2;row++)for(let i=-2;i<=2;i++){
   let a=(i+row*.45)*.374
   dot(row?'#cd8948':'#dfa453',sin(a)*(.251-row*.082),.187+.069*row,cos(a)*(.261-row*.082),.042,.027,.032,.29)
  }
 }else if(z===2){
  for(let i=-3;i<=3;i++){
   const a=i*.315
   bead('#fff9cc',.529*sin(a),.529*cos(a)-.187,.068-.026*Math.abs(i),.027)
  }
  bead('#fffbe8',0,-.113,.166,.051)
  bead('#ffc494',.02,-.145,.194,.014)
 }else if(z===3){
  add(new T.OctahedronGeometry(), '#83fff4',-.108,-.119,.156,.084,.167,.058,.29)
  add(new T.OctahedronGeometry(), '#2b8bed',.108,-.137,.142,.077,.152,.084,-.32)
  gleam(-.023,.127,.172,.079)
 }else if(z===4){
  bead('#9ff7ff',0,0,.092,.081)
  gleam(-.017,.017,.155,.049)
  for(let j=0;j<6;j++)bead(white,.403*sin(j*PI/3),.403*cos(j*PI/3),0,.032)
 }else if(z===5){
  for(let j=0;j<17;j++){
   const a=j*.411,r=.275-j*.011
   bead('#fff7c7',r*cos(a),r*sin(a),.12,.021)
  }
  for(let j=0;j<5;j++)bead('#c49c84',.303*sin(j*1.257),.306*cos(j*1.257),.024,.022)
 }else if(z===6){
  dot('#ffb648',0,-.053,.068,.017,.409,.019,-.514)
  for(let j=-2;j<=2;j++)bead('#fffadf',j*.043,j*.078,.079,.021)
 }else if(z===7){
  for(let side of [-1,1]){
   dot('#e43d66',side*.245,0,0,.032,.094,.109)
   for(let j=-1;j<=1;j++)dot('#ff9767',.362*side,j*.074,.064,.078,.022,.031,side*j*.365)
  }
  gleam(-.065,.069,.245,.056)
 }else if(z===8){
  for(let j=-3;j<=3;j++)bead(j%2?'#ff85b9':'#ffce99',.315*sin(j*.431),-.128,.267*cos(j*.431),.053)
  dot('#ffcfed',.106,.026,.251,.086,.021,.019,.52)
  gleam(-.088,.157,.289,.072)
 }else{
  for(const sign of [-1,1]){
   dot('#ff8b6b',.129*sign,-.045,.078,.045,.027,.012)
   bead(white,sign*.081-.006,.016,.093,.011)
  }
  for(let j=-3;j<=3;j++)bead('#754953',j*.012,-.061+.003*j*j,.082,.011)
  gleam(-.061,.147,.079,.061)
 }
 const geo=new T.BufferGeometry()
 for(const [key,data]of [['position',positions],['color',colors],['normal',normal]])geo.setAttribute(key,new T.Float32BufferAttribute(data,3))
 geo.setIndex(indices)
 return new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.34,emissive:0x140b0e}))
}

const shuffle=list=>list.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])
export function trail(g){
 const {view:v,state:s,hud}=g,pet=g.pet(),zone=zones[s.zone]?s.zone:0
 const record=s.trails??=Array(10).fill(0),rank=record[zone],goal=4+min(rank,2)
 const [name,icon,tint,prize]=treasures[zone]
 const items=new Map(),base=model(zone)
 const shade=new T.Mesh(new T.CircleGeometry(.344,16),new T.MeshBasicMaterial({color:'#362341',transparent:true,opacity:.22,depthWrite:false}))
 shade.rotation.x=-PI/2;shade.position.y=.016
 let complete=false,selected=null,progress=0,found=0,optional=null,hintTime=0,elapsed=0
 let tx=0,tz=0,x=0,z=0,travel=false
 g.enter('trail',()=>{
  complete=true
  for(const obj of [base,shade]){obj.geometry.dispose();obj.material.dispose()}
 })
 v.setMode('wide');v.setZone(zone,s.night);v.setPet(pet.style,pet.wear,.72)
 // Three rows stay on the flat part of every island, away from the bridge and cottages.
 const spots=shuffle([[-3.67,-.24],[-2.39,-1.49],[-1.43,-.25],[1.79,-.24],[2.14,-1.39],[3.68,-.24],[-3.45,1.19],[3.45,1.19],[-1.78,1.81],[1.78,1.81],[0,1.78],[-1.16,-1.8]])
 for(let i=0;i<goal;i++){
  const [a,b]=spots[i],px=a+Math.random()*.18-.09,pz=b+Math.random()*.18-.09,id='find'+i
  const root=new T.Group(),gem=base.clone()
  root.add(gem,shade.clone());root.userData.dispose=()=>{} // session owns shared materials
  gem.rotation.x=-.39;gem.position.y=.317;gem.scale.setScalar(.85)
  items.set(id,{id,x:px,z:pz,gem,i})
  v.prop(id,root,px,pz)
 }
 hud.innerHTML=`<div class="tleft">${g.circle('x','Leave treasure hunt',g.home)}</div>
 <div class="pass chip" style="position:absolute;left:50%;top:max(16px,env(safe-area-inset-top));max-width:calc(100% - 134px);transform:translateX(-50%);padding:9px 14px 13px;font-size:clamp(16px,2.6vmin,23px)"><span style="color:#20596b;background:${tint};padding:5px;border-radius:12px">${g.icon(icon)}</span> Find ${name} <b data-tally>0/${goal}</b></div>
 <div class="floatbar row" style="width:max-content;max-width:97%;padding:6px 9px"><span data-clue aria-live="polite">Tap a treasure to fetch it.</span>${g.btn('Sniff','paw-print',sniff,'green')}</div>
 <div data-scent class="pass chip" style="position:absolute;display:none;transform:translate(-50%,-100%);min-height:35px;padding:6px 8px 8px;color:#08776b">${g.icon('paw-print')}</div>`
 const clue=hud.querySelector('[data-clue]'),marker=hud.querySelector('[data-scent]'),tally=hud.querySelector('[data-tally]')
 function nearby(){return [...items.values()].sort((a,b)=>hypot(x-a.x,z-a.z)-hypot(x-b.x,z-b.z))[0]}
 function sniff(){
  if(complete||selected)return
  optional=nearby();hintTime=elapsed+3
  g.sound('voice');v.act('sniff',1)
  clue.textContent='Tap the treasure under the paw!'
 }
 function moveTo(px,pz){
  tx=clamp(px,-3.83,3.83);tz=clamp(pz,-1.94,1.94)
  v.turn(Math.atan2(tx-x,tz-z));travel=true
 }
 function seek(item){
  selected=item;optional=null;progress=0;clue.textContent='Here I come!'
  moveTo(item.x+(item.x>0?-.66:.66),item.z-.11)
  g.sound('pop')
 }
 g.input({down(e,hit){
  if(complete||selected)return
  let target=items.get(hit.id),best=max(26,min(48,innerWidth*.046))
  if(!target)for(const item of items.values()){
   const [u,w]=v.project(item.x,item.gem.position.y,item.z),d=hypot(e.clientX-u,e.clientY-w)
   if(d<best){best=d;target=item}
  }
  if(target)return seek(target)
  if(hit.id==='pet')return sniff()
  optional=null
  moveTo(hit.x,hit.z)
 }})
 function win(){
  complete=true
  s.stars++;record[zone]++
  const coins=25+goal*4+(rank===0?15:0),xp=goal*2
  const unlocked=rank===2&&!s.owned.includes(prize)
  if(unlocked)s.owned.push(prize)
  pet.needs[1]=min(100,pet.needs[1]+16);pet.needs[5]=min(100,pet.needs[5]+9)
  if(rank===0||rank===2)g.remember?.(pet.name+' found all the '+name+' in '+zones[zone]+'!')
  g.earn(coins,xp);g.sound('yay');v.act('dance',2)
  const message=unlocked?'New outfit · '+clothes[prize].name:rank<2&&!s.owned.includes(prize)?'Hunt here '+(rank===0?'twice':'once')+' more to earn '+clothes[prize].name+'.':'You have explored '+record.filter(Boolean).length+' of 10 trails.'
  g.dialog('Treasure found!',`<div class="stack"><h2>${g.icon(icon)} ${goal} ${name}</h2><p>+1 star · +${coins} coins · +${xp} XP</p><p>${message}</p>${g.btn('Search again','rotate-ccw',()=>trail(g),'yellow wide')}${g.btn('Back to the island','house',g.home,'green wide')}</div>`,'compact',g.home)
 }
 v.setFrame((t,dt)=>{
  if(complete)return
  elapsed+=dt
  if(elapsed>hintTime)optional=null
  marker.style.display=optional?'flex':'none'
  if(optional){
   const [u,w]=v.project(optional.x,1.05,optional.z)
   marker.style.left=u+'px';marker.style.top=w+5*sin(t*5)+'px'
  }
  for(const p of items.values()){
   p.gem.position.y=.313+.046*sin(t*2.8+p.i)+.086*max(0,sin(t*1.35+p.i*3))**10
   p.gem.rotation.y=.27*sin(t*2+p.i)
   p.gem.rotation.z=.145*cos(t*1.8+p.i)
   p.gem.scale.setScalar(p===optional?1.17:.86)
  }
  if(travel){
   const dist=hypot(tx-x,tz-z),factor=min(1,dt*5.8/max(.01,dist))
   x+=(tx-x)*factor;z+=(tz-z)*factor;v.move(x,z);v.act('walk',.075)
   if(dist<.085){
    travel=false
    if(selected){v.turn(selected.x>x?1.12:-1.12);v.act('dig',.56)}
    else{
     v.turn(-.05);v.act('sniff',.82)
     const p=nearby(),d=hypot(p.x-x,p.z-z)
     if(d<1.14)seek(p)
     else clue.textContent=d<1.76?'Getting warmer!':'Try the other side.'
    }
   }
  }else if(selected){
   progress+=dt
   const a=clamp((progress-.33)/.59,0,1)
   selected.gem.position.y+=1.33*sin(a*PI*.65)
   selected.gem.scale.setScalar(.86+.29*sin(a*PI)-.84*a**4)
   selected.gem.rotation.y+=a*PI*2
   if(progress>.94){
    const item=selected
    v.remove(item.id);items.delete(item.id);selected=null
    v.turn(-.13);v.act('happy',.61);g.sound('yay')
    const [u,w]=v.project(item.x,1,item.z);g.fx(u,w,'✦')
    tally.textContent=++found+'/'+goal
    clue.textContent=found===goal-1?'Just one more!':'Keep looking!'
    if(!items.size)win()
   }
  }
 })
}
