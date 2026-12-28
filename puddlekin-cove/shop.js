import {furniture,clothes} from './items.js'
import {eggShop} from './adventure.js'
import * as T from './three.module.min.js'

const snacks=['Apple','Fruit bowl','Carrot','Fish','Cupcake','Blueberries','Watermelon','Sandwich','Peach','Strawberry','Pancakes','Cheese','Banana','Muffin','Honey']
const prices=[5,15,5,18,25,12,14,22,10,9,24,12,7,17,10]
const themes=['Berry','Lagoon','Sunset','Lilac','Clover'],tints=['#f46483','#11bbbb','#ff9854','#a483f0','#6ec670']
const hues=['#ffe2ac','#ffcedc','#ffa992','#ffdf84','#fdf5b8','#bddf99','#a6e8c3','#8cdccc','#8fddec','#b7ddff','#bbb7f9','#dac4fd','#f5c8fa','#fcf9ed','#cca285']
const buildings=[['Living room',0,10,1],['Bedroom',350,10,7],['Kitchen',475,10,8],['Nursery',550,10,11],['Garden',620,1,9],['Bathroom',700,10,18],['Playroom',850,10,2],['Beach pool',1200,2,4],['Treehouse',1500,10,16],['Aquarium',1800,10,14],['Training yard',2000,6,3],['Moon garden',2400,8,19]]
const finishes=[[],[10,13],[5,14],[1,4],[],[8,13],[3,9],[],[6,14],[9,8],[],[]]
const bank=g=>'<span class="chip">'+g.icon('coins')+' <span data-coins>'+g.state.coins.toLocaleString()+'</span></span>'
const cash=(g,amount)=>g.icon('coins')+' '+amount.toLocaleString()
const picture=(id,wear=false)=>'<img alt="" data-model="'+id+'" data-wear="'+Number(wear)+'">'
function images(g,d){
 for(const img of d.querySelectorAll('[data-model]')){
  const id=+img.dataset.model
  if(+img.dataset.wear)g.view.thumb(img,g.pet().style,id)
  else g.view.thumb(img,g.pet().style,0,'',id)
 }
}
function card(g,label,img,info,fn,selected=false){
 return '<button class="card"'+(selected?' style="background:#d7faeb;border-color:#16ae91"':'')+' '+g.click(fn)+'>'+img+g.esc(label)+'<small>'+info+'</small></button>'
}
const mix=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const roomFor=(s,id)=>s.rooms.findIndex(r=>r?.some(a=>a[0]===id))
function purchased(g,label){
 g.save();g.sound('yay');g.toast(label)
}
export function shop(g){
 const cats=[
 ['The Toy Box',picture(3),'Toys and games',()=>catalog(g,'Toys')],
 ['Fluffy Fashion',picture(5,true),'Outfits and accessories',()=>catalog(g,'Fashion')],
 ['Cozy Corner',picture(6),'Home furnishings',()=>catalog(g,'Home')],
 ['Paws & Pantry',picture(-2),'Snacks and treats',()=>pantry(g)],
 ['Garden Center',picture(29),'Garden and pool',()=>catalog(g,'Garden')],
 ['Egg Emporium',g.icon('egg'),'Discover new pets',()=>eggShop(g)],
 ['Building Depot',picture(16),'Add a room',()=>rooms(g,()=>shop(g))],
 ['The Closet',picture(g.pet().wear||1,true),'Put on your finds',()=>wardrobe(g)],
 ['Bubble Boutique',picture(18),'Free grooming session',()=>g.startGame(7)],
 ['Adventure Outfitters',picture(11,true),'Earn explorer outfits on a hunt',()=>g.trail(g)]]
 const d=g.dialog('Village shops','<div class="between" style="margin-bottom:12px">'+bank(g)+g.btn('Decorate','house',()=>decorate(g),'green')+'</div><div class="grid">'+cats.map(c=>card(g,...c)).join('')+'</div>')
 images(g,d)
}
function pantry(g,top=0){
 const s=g.state,items=snacks.map((name,id)=>{
  const price=prices[id]
  const buy=()=>{if(!g.spend(price))return;s.food[id]=(s.food[id]||0)+1;purchased(g,name+' added to snacks');pantry(g,d.querySelector('.scroll').scrollTop)}
  return card(g,name,picture(-2-id),cash(g,price)+' · '+s.food[id]+' owned',buy)
 })
 const d=g.dialog('Paws & Pantry','<div class="between">'+g.btn('Shops','store',()=>shop(g))+bank(g)+'</div><p style="margin:12px auto;text-align:center">Tap a snack to buy one. Serve it in Care.</p><div class="grid">'+items.join('')+'</div>','',()=>shop(g))
 images(g,d)
 d.querySelector('.scroll').scrollTop=top
}
function swatches(g,colors,names,value,select){
 return '<div class="wrap" style="gap:6px">'+colors.map((c,i)=>'<button aria-label="'+names[i]+'" aria-pressed="'+(value===i)+'" '+g.click(()=>select(i))+' style="padding:3px;width:44px;height:44px;min-height:44px;background:'+c+';border-radius:50%;border:3px solid '+(value===i?'#13545b':'#fff')+';box-shadow:inset 0 -5px #43260122,0 1px 3px #22331138;color:#123e4b">'+(i===value?g.icon('check'):'')+'</button>').join('')+'</div>'
}
function catalog(g,tab,theme=0,top=0){
 const s=g.state,wear=tab==='Fashion',data=wear?clothes:furniture,owns=wear?s.owned:s.inventory
 const filter=['Toys','Fashion','Home','Garden'].map(t=>g.btn(t,'',()=>catalog(g,t,theme),tab===t?'on':'')).join('')
 const grid=data.map((it,id)=>{
  if(!it||it.theme!==theme||(!wear&&it.category!==tab))return ''
  const text=owns.includes(id)?wear&&g.pet().wear===id?'Wearing':'Owned':cash(g,it.price)
  return card(g,it.name.slice(themes[theme].length+1),picture(id,wear),text,()=>product(id),owns.includes(id))
 }).join('')
 const d=g.dialog(tab+' · '+themes[theme],'<div class="stack" style="margin-bottom:16px"><div class="between wide">'+g.btn('Shops','store',()=>shop(g))+bank(g)+'</div><div class="wrap">'+filter+'</div>'+swatches(g,tints,themes,theme,i=>catalog(g,tab,i))+'</div><div class="grid">'+grid+'</div>','',()=>shop(g))
 d.querySelector('.scroll').scrollTop=top
 images(g,d)
 function product(id){
  const y=d.querySelector('.scroll').scrollTop,it=data[id],owned=owns.includes(id),room=wear?-1:roomFor(s,id)
  const back=()=>catalog(g,tab,theme,y)
  const act=()=>{
   if(!owned){if(!g.spend(it.price))return;owns.push(id)}
   if(wear){
    g.pet().wear=id;g.showPet();g.view.act('wave');purchased(g,'Wearing '+it.name);g.close()
   }else{
    purchased(g,owned?'Ready to decorate!':it.name+' is yours!')
    if(room>=0){s.room=room;g.save()}
    decorate(g,id)
   }
  }
  const verb=wear?'wear':room>=0?'find':'place'
  const caption=owned?(wear?'Wear it':room>=0?'Visit '+buildings[room][0]:'Place at home'):'Buy & '+verb+' · '+it.price
  const detail=g.dialog(it.name,'<div class="stack"><div class="shopPreview">'+picture(id,wear)+'</div>'+bank(g)+g.btn(caption,owned?'check':'coins',act,'yellow wide')+g.btn('Keep looking','store',back,'wide')+'</div>','compact',back)
  const img=detail.querySelector('.shopPreview img');img.style.cssText='display:block;max-width:100%;width:240px;height:min(30vh,238px);object-fit:contain'
  images(g,detail)
 }
}
export function wardrobe(g){
 const p=g.pet()
 function put(id){
  p.wear=id;g.save();g.showPet();g.close();g.view.act('spin',1.1)
  g.toast(id?'Wearing '+clothes[id].name:'All natural!')
 }
 const list=[0,...g.state.owned].map(id=>card(g,id?clothes[id].name:'No accessory',picture(id,true),p.wear===id?'Wearing':'Try on',()=>put(id),p.wear===id))
 const d=g.dialog('The Closet','<div class="between" style="margin-bottom:14px">'+bank(g)+g.btn('Fashion','shirt',()=>catalog(g,'Fashion'),'green')+'</div><div class="grid">'+list.join('')+'</div>')
 images(g,d)
}
function rooms(g,back){
 const s=g.state
 function visit(i){s.room=i;g.save();decorate(g)}
 const d=g.dialog('My rooms','<div class="between" style="margin-bottom:14px">'+bank(g)+'<small>Each new room comes with a gift.</small></div><div class="grid">'+buildings.map(([name,price,zone,gift],i)=>{
  const built=s.rooms[i]!=null,model=gift+20*(i%5)
  return card(g,name,picture(model),built?(s.room===i?'Here now':'Visit'):cash(g,price),()=>{
   if(built)return visit(i)
   const go=()=>{
    if(!g.spend(price))return
    let bonus=model
    for(let j=0;j<5&&roomFor(s,bonus)>=0;j++)bonus=(bonus+20)%100
    s.rooms[i]=[];if(zone===10)(s.paint??={})[i]=finishes[i].slice()
    if(roomFor(s,bonus)<0){
     if(!s.inventory.includes(bonus))s.inventory.push(bonus)
     s.rooms[i].push([bonus,-1.7,-.8,0])
    }else s.coins+=furniture[model].price
    g.remember('Opened the '+name.toLowerCase()+'!');visit(i);g.sound('yay')
   }
   const panel=g.dialog(name,'<div class="stack"><div class="card">'+picture(model)+'<small>Includes a '+furniture[model].name+'</small></div>'+bank(g)+g.btn('Build · '+price,'hammer',go,'yellow wide')+'</div>','compact',()=>rooms(g,back))
   images(g,panel)
  },i===s.room)
 }).join('')+'</div>','',back)
 images(g,d)
}
// Preserve the Blender vertex shading when tinting the painted walls and floorboards.
function paintRoom(g,idx,reset=false){
 const root=g.view.hero.root.parent?.children.find(o=>o.name==='Island 10')
 if(!root)return
 const prefs=g.state.paint?.[idx]||[]
 root.traverse(m=>{
  const geo=m.geometry,pos=geo?.getAttribute('position'),col=geo?.getAttribute('color')
  if(!pos||!col||!m.isInstancedMesh)return
  const orig=geo.userData.originalColors??=col.array.slice()
  col.array.set(orig)
  if(!reset){
   const wall=prefs[0]!=null?new T.Color(hues[prefs[0]]):null,floor=prefs[1]!=null?new T.Color(hues[prefs[1]]):null
   for(let j=0;j<pos.count;j++){
    const isFloor=pos.getY(j)<.003
    const tint=isFloor?floor:pos.getZ(j)<-3.936?wall:null
    if(!tint)continue
    const shade=orig[3*j]*(isFloor?1:pos.getZ(j)>-3.961?1.06:.93)
    col.setXYZ(j,tint.r*shade,tint.g*shade,tint.b*shade)
   }
  }
  col.needsUpdate=true
 })
}
function repaint(g,i){
 const prefs=(g.state.paint??={})[i]??=[]
 function render(){
  const labels=['Vanilla','Peach','Melon','Honey','Lemon','Fern','Mint','Lagoon','Pool','Sky','Bluebell','Lilac','Candy','Ivory','Cocoa']
  const panel=key=>swatches(g,hues,labels,prefs[key],n=>{prefs[key]=n;apply()})
  const apply=()=>{paintRoom(g,i);g.save();render()}
  g.dialog('Paint studio','<div class="stack"><h2>Walls</h2>'+panel(0)+'<h2>Floor</h2>'+panel(1)+'<div class="wrap">'+g.btn('Original','rotate-ccw',()=>{prefs.length=0;apply()})+g.btn('Done','check',g.close,'green')+'</div></div>','compact')
 }
 render()
}
const radius=id=>[.375,.766,.759,.735,.812,.675,.734,.628,.682,.409,.692,.445,.638,.396,.684,.671,.779,.502,.718,.473][id%20]
const propKey=id=>'f'+id
const toId=key=>typeof key==='string'&&/^f\d+$/.test(key)?+key.slice(1):-1
const living=(room,id)=>room.find(a=>a[0]===id)
function fits(room,id,x,z){
 return !room.some(([n,u,v])=>n!==id&&Math.hypot(x-u,z-v)<radius(id)+radius(n)+.015)
}
function freeSpot(room,id){
 if(room.length>=20)return
 const candidates=[]
 for(let z=-1.94;z<=1.98;z+=.22)for(let x=-3.38;x<=3.4;x+=.22){
  if(!fits(room,id,x,z))continue
  const score=Math.abs(Math.hypot(x,z)-2.15)+Math.abs(z+.15)*.18
  candidates.push([x,z,score])
 }
 return candidates.sort((a,b)=>a[2]-b[2])[0]
}
// Snap a tap near a toy to the closest unoccupied floor, even in a crowded room.
function restingSpot(room,tx=0,tz=0){
 let score=Infinity,answer=[tx,tz]
 for(let iz=-8;iz<=8;iz++)for(let ix=-13;ix<=13;ix++){
  const x=ix*.25,z=iz*.25,d=(x-tx)**2+(z-tz)**2
  if(d>=score)continue
  let loss=d
  for(const [id,u,v] of room){
   const intrusion=radius(id)+.59-Math.hypot(x-u,z-v)
   if(intrusion>0)loss+=120*intrusion
  }
  if(loss<score){score=loss;answer=[x,z]}
 }
 return answer
}
function setupStyles(){
 if(document.getElementById('shopLook'))return
 const tag=document.createElement('style');tag.id='shopLook'
 tag.textContent='.pcbar{max-width:96%;width:max-content;padding:7px 10px}.pcbar button{padding:9px 14px 12px;font-size:17px}.pcpin{position:absolute;translate:-50% -112%;background:#fff9e6;border:3px solid #05a58c;color:#13545b;padding:4px 12px;border-radius:18px;box-shadow:0 4px 0 #345d5644;font:800 16px var(--round);white-space:nowrap}.pcpin:after{position:absolute;content:"";width:0;height:0;border:8px solid transparent;border-top-color:#05a58c;top:100%;left:calc(50% - 8px)}@media(max-width:620px),(max-height:540px){.pcbar{padding:6px;gap:5px}.pcbar button{font-size:15px;flex-direction:column;gap:3px;padding:6px 8px 8px;min-width:54px}.pcbar button svg,.pcbar button .ic{width:19px;height:19px}.pchouse{gap:5px}.pchouse button{padding:6px 7px 9px;font-size:15px}.pchouse button.circle{width:42px;height:42px}}'
 document.head.append(tag)
}
export function decorate(g,placeId=-1){
 setupStyles()
 const {view:v,state:s}=g,index=s.room,room=s.rooms[index],p=g.pet()
 const [name,,zone]=buildings[index],inside=zone===10
 let selected=-1,edit=placeId!==-1,drag=null,play=null,auto=performance.now()/1000+12
 g.enter('decorate',()=>{if(inside)paintRoom(g,index,true)})
 v.setMode('wide');v.setZone(zone,s.night);g.showPet()
 if(inside)paintRoom(g,index)
 for(const a of room)v.prop(propKey(a[0]),...a)
 v.move(...restingSpot(room))
 const freeze=()=>{
  if(play){
   const [id,x,z,angle]=play.obj
   const target=v.getProp(propKey(id))
   if(target){target.position.set(x,0,z);target.rotation.set(0,angle,0)}
   play=null;v.act('idle',.1);v.turn(-.12);v.hold(0)
  }
  auto=performance.now()/1000+16
 }
 function place(id){
  freeze()
  if(!s.inventory.includes(id))return
  if(!living(room,id)){
   const spot=freeSpot(room,id)
   if(!spot){g.toast('Make space by storing a toy first.');return}
   const here=roomFor(s,id)
   if(here>=0)s.rooms[here]=s.rooms[here].filter(a=>a[0]!==id)
   const a=[id,spot[0],spot[1],0];room.push(a)
   v.prop(propKey(id),...a);g.save();g.sound('pop')
  }
  selected=id;edit=true;g.close();paintHud()
 }
 function stash(){
  const list=s.inventory.map(id=>{
   const ri=roomFor(s,id),info=ri===index?'Select':ri<0?'Place here':'Move from '+buildings[ri][0]
   return card(g,furniture[id].name,picture(id),info,()=>place(id),ri===index)
  })
  const d=g.dialog('My furniture','<div class="between" style="margin-bottom:14px">'+bank(g)+g.btn('Shop','shopping-bag',()=>shop(g),'yellow')+'</div><div class="grid">'+list.join('')+'</div>')
  images(g,d)
 }
 function rotate(){
  const obj=living(room,selected)
  if(!obj)return
  obj[3]=(obj[3]+Math.PI*.25)%(Math.PI*2);v.getProp(propKey(selected)).rotation.y=obj[3];g.save()
 }
 function remove(){
  const i=room.findIndex(a=>a[0]===selected)
  if(i<0)return
  room.splice(i,1);v.remove(propKey(selected));selected=-1;g.save();paintHud();g.toast('Stored in My furniture.')
 }
 function paintHud(){
  const has=selected>=0
  const opts=edit?
   (has?g.btn('Turn','rotate-cw',rotate)+g.btn('Store','package',remove):inside?g.btn('Paint','paintbrush',()=>repaint(g,index)):'')+
   g.btn('Add','plus',stash,'yellow')+
   g.btn('Done','check',()=>{edit=false;selected=-1;paintHud();v.move(...restingSpot(room));g.toast('Tap your toys to play!')},'green'):
   g.btn('Edit','hammer',()=>{freeze();v.move(...restingSpot(room,0,1.6));edit=true;paintHud();g.toast('Drag a toy or tap Add.')},'green')+
   g.btn('Play','paw-print',()=>{if(room.length)use(room[Math.floor(Math.random()*room.length)]);else stash()},'yellow')+
   g.btn('Shop','shopping-bag',()=>shop(g))
  g.hud.innerHTML='<div class="tleft row pchouse">'+g.circle('x','Leave home',g.home)+g.btn(name,'house',()=>rooms(g))+'</div><div class="tright row pchouse">'+g.circle('camera','Take a picture',g.takePhoto)+'</div><div class="floatbar row pcbar">'+opts+'</div>'+(has?'<div class="pcpin pass" hidden>'+furniture[selected].name+'</div>':'')
 }
 function use(a,spontaneous=false){
  freeze()
  const [id,x,z,angle]=a,it=furniture[id],typ=it.type,k='toy'+id
  const pool=typ===2?room.find(b=>b[0]%20===4&&Math.hypot(b[1]-x,b[2]-z)<2.9):null
  const atop=[1,2,3,4,6,7,15,18].includes(typ)
  play={obj:a,start:performance.now()/1000,pool,spontaneous,duration:typ===1?6.2:4.6}
  if(atop){v.move(x,z);v.turn(angle)}
  else{
   const dir=x>.1?-1:1
   v.move(x+dir*(radius(id)+.64),z+.05);v.turn(-dir*.82)
  }
  if(!spontaneous){
   p.likes[k]=(p.likes[k]||0)+1
   const need=({1:2,8:0,11:4,17:0,18:3})[typ]??1
   p.needs[need]=Math.min(100,p.needs[need]+18)
   if(p.likes[k]===1){g.remember(p.name+' tried the '+it.name+'!');g.earn(6,4,'First play!')}
   if(pool&&!p.tricks.includes('flip')){
    p.tricks.push('flip');g.remember(p.name+' learned a pool flip on the slide!');g.toast('New trick! A pool flip!')
   }
   if(p.likes[k]===3)g.toast(p.name+' loves the '+it.name+'!')
   g.save()
  }
  g.sound(typ===4||typ===18?'splash':'voice')
  const [u,y]=v.project(x,1,z);g.fx(u,y,'♥')
 }
 function animate(t){
  if(!play)return
  const {obj,start,pool,duration}=play,[id,x,z,angle]=obj,o=v.getProp(propKey(id))
  const age=t-start,typ=id%20
  if(age>duration){
   freeze();v.move(...restingSpot(room));v.act('happy',.86);return
  }
  if(age<.45)return
  const ease=clamp((age-.45)/.5,0,1),jump=Math.sin(Math.PI*ease)
  let lift=({1:.54,2:1.07,3:.4,4:.15,6:.46,7:.48,15:.79,18:.38})[typ]||0
  if(lift)lift=lift*ease+jump*.45
  if(!play.started){play.started=true;v.act(furniture[id].act,duration-.5)}
  if(typ===0){
   const phase=Math.sin((age-.45)/(duration-.45)*Math.PI*2),tx=clamp(x-phase*1.3,-3.4,3.4)
   o.position.set(tx,Math.abs(Math.sin((age-.45)*4))*.46,z);o.rotation.z=-phase*3
   v.move(clamp(tx+(x>.1?-1:1)*.9,-3.4,3.4),z+.13)
  }
  if(typ===2){
   const q=clamp((age-1.1)/1.45,0,1),d=mix(-.52,.73,q)
   let dx=x+Math.cos(angle)*d,dz=z-Math.sin(angle)*d
   lift-=q*.89
   if(pool&&q===1){
    const jump=clamp((age-2.55)/1.24,0,1)
    dx=mix(dx,pool[1],jump);dz=mix(dz,pool[2],jump);lift+=Math.sin(jump*Math.PI)*1.1
    if(jump>.85&&!play.splash){play.splash=true;g.sound('splash');v.act('swim',1);g.fx(...v.project(dx,1,dz),'✦')}
   }
   v.move(dx,dz)
  }
  if(typ===3)lift+=Math.max(0,Math.sin((age-.45)*4.6))*.5
  if(typ===15){o.rotation.z=Math.sin(age*3)*.12;o.position.y=Math.abs(o.rotation.z)*.2;lift+=o.position.y}
  v.hold(Math.max(lift,0))
 }
 v.setFrame(t=>{
  if(edit){
   const obj=living(room,selected),pin=g.hud.querySelector('.pcpin')
   if(obj&&pin){
    const [x,y]=v.project(obj[1],1.1,obj[2]);pin.hidden=false;pin.style.left=clamp(x,88,innerWidth-88)+'px';pin.style.top=y+'px'
   }
  }else if(!play&&t>auto&&room.length&&!document.querySelector('#overlay .shade')){
   const favorite=[...room].sort((a,b)=>(p.likes['toy'+b[0]]||0)-(p.likes['toy'+a[0]]||0))[0]
   use(favorite,true)
  }
  animate(t)
 })
 g.input({
  down(e,hit){
   freeze();const id=toId(hit.id),a=living(room,id)
   if(edit){
    selected=a?id:-1
    drag=a?{a,dx:a[1]-hit.x,dz:a[2]-hit.z}:null
    if(!a&&hit.id==='pet')v.move(0,v.pos[1]>0?-1.8:1.8)
    paintHud()
   }else if(a)use(a)
   else if(hit.id==='pet'){v.act('cuddle');g.fx(e.clientX,e.clientY)}
   else v.move(...restingSpot(room,clamp(hit.x,-3.4,3.4),clamp(hit.z,-2,2)))
  },
  move(e){
   if(!drag)return
   const {a,dx,dz}=drag,h=v.pick(e.clientX,e.clientY),x=clamp(h.x+dx,-3.38,3.38),z=clamp(h.z+dz,-1.97,1.97)
   drag.blocked=!fits(room,a[0],x,z)
   if(!drag.blocked){a[1]=x;a[2]=z;v.getProp(propKey(a[0])).position.set(x,0,z)}
  },
  up(){if(drag){if(drag.blocked)g.toast('Give each toy a little space.');g.save();drag=null}}
 })
 paintHud()
 if(placeId!==-1){v.move(...restingSpot(room,0,1.6));place(placeId)}
 else g.toast('Tap a toy to play or choose Edit.')
}
