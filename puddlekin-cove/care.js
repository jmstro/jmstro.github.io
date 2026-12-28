import * as T from './three.module.min.js'
export const foods = ['Apple','Fruit bowl','Carrot','Fish','Cupcake','Blueberries','Watermelon','Sandwich','Peach','Strawberry','Pancakes','Cheese','Banana','Muffin','Honey']
import {treat,tool} from './food.js'
const tasks=[
 ['Feed','apple',0,'Snack time','#ffe2c9'],
 ['Cuddle','heart',4,'A little love','#ffd6e3'],
 ['Bubble bath','bath',3,'Get clean','#cbeeff'],
 ['Brush','brush',3,'Fluff up','#e2deff'],
 ['Fetch','volleyball',1,'Have fun','#c9f3e5'],
 ['Nap','moon',2,'Rest up','#dbe1ff'],
 ['High five','hand',5,'Grow closer','#ffedab']
]
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const {PI,cos,sin}=Math
const style=document.createElement('style')
style.textContent=`
.pkc-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(146px,43%),1fr));gap:12px}
.pkc-list .card{padding:12px 6px;gap:5px;white-space:normal}
.pkc-list .card>span{border-radius:20px;width:65px;height:57px;display:grid;place-items:center;background:var(--tint);font-size:24px}
.pkc-track{display:block;background:#e9dbc2;border-radius:20px;overflow:hidden;height:9px;width:80%;max-width:155px}
.pkc-track i{height:100%;display:block;border-radius:20px;background:linear-gradient(180deg,#57ddc3,#09a388);transition:width .12s}
.pkc-list .card>span.pkc-fruit{background:radial-gradient(ellipse at 50% 80%,#e0b57688,transparent 43%),linear-gradient(#fff6d7,#ffe9ad);width:100%;height:82px;box-shadow:inset 0 -3px #f6d591}
.pkc-fruit img{object-fit:contain;height:77px;max-height:100%;filter:drop-shadow(0 3px 1px #96562433)}
.pkc-list button.pkc-favorite{background:#fff0eb;border-color:#ffbaa9}
.pkc-list button.pkc-favorite small{color:#bd325d}
.pkc-head{position:absolute;top:max(var(--gap),env(safe-area-inset-top));left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 150px);text-align:center;color:#164c57;background:#fffcefef;box-shadow:0 4px 0 #cdb48288;padding:10px 20px;border-radius:24px;font:800 clamp(17px,3vmin,27px)/1.05 var(--round)}
.pkc-head .pkc-track{margin:8px auto 0;max-width:none}
.pkc-foot{white-space:nowrap;display:flex;gap:8px;align-items:center;justify-content:center;max-width:95%;bottom:max(14px,env(safe-area-inset-bottom));left:50%;position:absolute;transform:translateX(-50%);padding:6px}
.pkc-foot button{white-space:normal;flex-shrink:1}
.pkc-big{font-size:29px}
.pkc-bubble{pointer-events:none;position:fixed;border-radius:50%;background:radial-gradient(ellipse at 34% 24%,white 1%,#fff9 14%,transparent 22%),radial-gradient(circle,#c6f5fa55 19%,#affff58e 74%,#ffcff9 90%);border:2px solid #fff9;box-shadow:inset -2px -4px #b2d3ff88}
@media (max-height:510px){.pkc-head{padding:7px 13px}.pkc-foot button{min-height:43px;font-size:16px}.pkc-foot{bottom:3px}}
@media (max-width:560px){.pkc-head{padding:9px;max-width:calc(100% - 120px)}.pkc-foot button{font-size:16px;padding:7px 12px 10px}}
`
document.head.append(style)

export function care(g){
 const p=g.pet(),need=p.needs.indexOf(Math.min(...p.needs))
 const choices=tasks.map(([title,icon,idx,sub,tint],i)=>`<button class="card" ${g.click(()=>i?activity(g,i):feed(g))}><span style="--tint:${tint}">${g.icon(icon)}</span>${title}<small>${sub}</small><div class="pkc-track" role="meter" aria-label="${sub}" aria-valuenow="${p.needs[idx]}"><i style="width:${p.needs[idx]}%"></i></div></button>`).join('')
 g.dialog('Care for '+p.name,`<div class="stack"><p>${g.esc(['A snack sounds good!','Let’s play fetch!','Time for a cozy nap.','Bubble bath time!','A cuddle would feel nice.','Let’s practice high fives!'][need])}</p><div class="pkc-list wide">${choices}<button class="card" ${g.click(()=>g.startGame(10))}><span style="--tint:#ffdabd">${g.icon('paw-print')}</span>Tricks<small>Learn a new move</small></button></div></div>`)
}
export function feed(g){
 const food=g.state.food
 if(!(food[0]>0)){food[0]=3;g.save()}
 const p=g.pet(),fav=p.favoriteSnack
 const d=g.dialog('Pick a snack',`<div class="stack"><small>Apples refill for free. Find more treats in the shop.</small><div class="pkc-list wide">${foods.map((v,i)=>`<button class="card ${fav===i?'pkc-favorite':''}" ${food[i]>0?g.click(()=>activity(g,0,i)):'disabled'}><span class="pkc-fruit" aria-hidden="true"><img alt="" data-treat="${i}"></span>${v}<small>${fav===i?'♥ Favorite · ':''}${food[i]||0} left</small></button>`).join('')}</div></div>`,'',()=>care(g))
 for(const img of d.querySelectorAll('[data-treat]'))g.view.thumb(img,p.style,0,'',-2-Number(img.dataset.treat))
}
export function activity(g,i,snack=0){
 let stopped=false,done=false,playing=false,progress=0,stage=i===2?'wash':i===3?'brush':'',prev=null,last=0,elapsed=0,clock=0,busy=false
 g.enter('care',()=>{stopped=true})
 const p=g.pet(),v=g.view,{hud,btn,state}=g
 const [name,,idx]=tasks[i]
 v.setMode('care');v.setZone([2,3,5].includes(i)?10:state.zone,i===5||state.night)
 g.showPet();v.turn(0)
 const home=()=>{g.home();care(g)}
 const words=['Tap your pet to share the '+foods[snack].toLowerCase(),'Stroke your pet','Rub the bubbles into the fur','Brush from ears to paws','Tap where to throw','Tap the bed to tuck in','Tap the raised paw']
 hud.innerHTML=`<div class="tleft">${g.circle('x','Back to care',home)}</div><div class="pkc-head pass"><span id="pkc-tip">${g.esc(words[i])}</span><div class="pkc-track"><i style="width:0%"></i></div></div><div class="tright">${g.circle('camera','Take a photo',g.takePhoto)}</div><div class="pkc-foot"></div>`
 const bottom=hud.querySelector('.pkc-foot'),tip=hud.querySelector('#pkc-tip'),bar=hud.querySelector('.pkc-track i')
 function fill(v){progress=clamp(v,0,1);bar.style.width=(progress*100)+'%'}
 function finish(message,anim='happy'){
  if(done||stopped)return
  done=true;g.input({});v.setFrame(null);v.remove('tool');v.remove('blanket');v.remove('snack');v.act(anim,2.3)
  fill(1);tip.textContent=message
  const key='care'+i,first=!p.likes[key]
  p.likes[key]=(p.likes[key]||0)+1
  p.needs[idx]=i===5?100:Math.min(100,p.needs[idx]+(i===0?33:i===2?55:23))
  p.needs[5]=Math.min(100,p.needs[5]+5)
  if(i===1)state.greeted=true
  if(i===0){
   state.food[snack]--;const key='snack'+snack
   p.likes[key]=(p.likes[key]||0)+1
   if(p.likes[key]>=2&&p.favoriteSnack!==snack&&p.likes[key]>(p.likes['snack'+p.favoriteSnack]||0)){
    p.favoriteSnack=snack;tip.textContent='New favorite! '+foods[snack]
    g.remember(p.name+' loves '+foods[snack].toLowerCase()+'!')
   }
   if(p.favoriteSnack===snack)p.needs[1]=Math.min(100,p.needs[1]+15)
  }
  if(first)g.remember(p.name+' tried '+name.toLowerCase()+' for the first time.')
  if(first||p.likes[key]%3===0)state.stars++
  g.earn(first?12:4,first?10:4,first?'First '+name.toLowerCase()+'!':'Great care!')
  g.fx(innerWidth/2,innerHeight*.42,i===2||i===3?'✦':'♥');g.sound('voice')
  bottom.innerHTML=btn('Again','rotate-ccw',()=>i?activity(g,i):feed(g),'green')+btn('Care','heart',home,'yellow')+btn('Done','check',g.home)
 }
 function bubble(x,y){
  const b=document.createElement('i');b.className='pkc-bubble'
  const size=13+Math.random()*31
  b.style.cssText='left:'+(x-size/2)+'px;top:'+(y-size/2)+'px;width:'+size+'px;height:'+size+'px;pointer-events:none'
  hud.append(b)
  b.animate([{transform:'scale(.55)'},{transform:'translate('+((Math.random()-.5)*100)+'px,-120px) scale(1.17)',opacity:0}],{duration:1250,easing:'ease-out'}).onfinish=()=>b.remove()
 }
 const head=()=>v.hero.node.userData.head.position.y*v.hero.root.scale.x
 const top=()=>head()+v.hero.node.position.y
 const nozzle=(x,y)=>{
  const a=v.project(0,0,1.08),b=v.project(1,0,1.08),c=v.project(0,1,1.08),o=v.getProp('tool')
  o.position.set(clamp((x-a[0])/(b[0]-a[0]),-1.2,1.2),clamp((y-a[1])/(c[1]-a[1]),.14,2.72),1.08)
  o.rotation.z=.58+.24*sin(clock*13)
 }
 if(i===0){
  v.prop('bowl',tool('bowl'),0,.966)
  const m=v.prop('snack',treat(snack),0,1)
  m.position.y=.416
  const start=()=>{playing=true;v.act('eat',1.33);g.sound('pop');bottom.innerHTML=''}
  g.input({down:start})
  bottom.innerHTML=btn('Share '+foods[snack],'apple',start,'yellow')
  v.setFrame((t,dt)=>{
   if(!playing){m.position.y=.416+.055*sin(t*3);m.rotation.y=.45*sin(t*1.6);return}
   elapsed+=dt;fill(elapsed/1.32)
   m.position.y=.416+(head()-.636)*Math.min(1,progress*2)+.053*sin(t*11)
   m.position.z=1-progress*.28;m.scale.setScalar(1-Math.max(0,progress-.36)*1.5)
   if(progress===1)finish(p.favoriteSnack===snack?'My favorite!':'Yum!')
  })
 }else if([1,2,3].includes(i)){
  if(i===2){v.prop('bath',18,0,.06).scale.set(1.55,1.17,1.7);v.hold(.395)}
  if(i===2)v.prop('duck',tool('duck'),.69,.41).position.y=.843
  if(stage)v.prop('tool',tool(stage),.63,1.02).position.y=1.02
  function rub(e,start){
   if(done||busy)return
   const x=e.clientX,y=e.clientY,[cx,cy]=v.project(0,top()-.25,.49),unit=Math.abs(v.project(1,1,.49)[0]-cx)
   if(Math.abs(x-cx)>unit*1.18||Math.abs(y-cy)>unit*1.26)return
   const dist=prev?Math.hypot(x-prev[0],y-prev[1]):0
   if(!start&&dist<3)return
   prev=[x,y]
   if(stage)nozzle(x,y)
   const act=stage==='wash'?'bath':stage==='dry'?'dry':stage==='brush'?'brush':'cuddle'
   v.act(act,.75);v.turn(clamp((x-cx)/unit,-.34,.34))
   if(clock-last>.18||start){last=clock;if(stage==='wash'){for(let j=0;j<4;j++)bubble(x+j*9,y);g.sound('pop')}else g.fx(x,y,stage?'✦':'♥')}
   fill(progress+(start?.16:Math.min(.083,dist/(unit*3.8))))
   if(progress>=1){
    if(stage==='wash'){
     stage='dry';tip.textContent='Now blow-dry the fur';fill(0);g.sound('splash');busy=true
     v.prop('tool',tool(stage),.62,1.07).position.y=1
     elapsed=0
    }else finish(i===1?'Best hugs!':'Fluffy and fresh!',i===1?'cuddle':'shake')
   }
  }
  g.input({down:e=>rub(e,true),move:e=>rub(e,false),up:()=>{prev=null;v.turn(0)}})
  v.setFrame((t,dt)=>{clock=t;elapsed+=dt
    if(i===2){
     const duck=v.getProp('duck')
     duck.position.y=.849+.021*sin(t*3.3);duck.position.x=.68+.04*sin(t*1.8)
     duck.rotation.z=.092*cos(t*2.8);duck.rotation.y=.25*cos(t*1.38)
    }
    if(busy&&elapsed>.34)busy=false})
 }else if(i===4){
  const ball=v.prop('ball',0,.34,.92);ball.scale.setScalar(.65)
  let dest=0
  function toss(e){
   if(playing)return
   playing=true;elapsed=0
   const limit=clamp(innerWidth/innerHeight*1.95-.28,.48,2.64)
   dest=clamp(e.clientX/innerWidth*2-1,-1,1)*limit
   if(Math.abs(dest)<.34)dest=limit*.75
   tip.textContent='Go get it!';g.sound('pop')
  }
  g.input({down:toss})
  v.setFrame((t,dt)=>{
   if(!playing)return
   elapsed+=dt;fill(elapsed/3.1)
   const k=Math.min(1,elapsed/1.08)
   if(elapsed<1.55){
    ball.position.set(.34+(dest-.34)*k,1.2*Math.abs(sin(PI*1.5*k))*(1-k),.92-2.16*k);ball.rotation.z=-k*10
    if(elapsed>.34){v.move(dest,-1.01);v.turn(Math.sign(dest)*2.38)}
   }else if(elapsed<2.78){
    v.turn(-.13);v.move(0,0);v.act('race',.24)
    const pt=v.hero.root.position
    ball.position.set(pt.x+.16,head()-.56,pt.z+.71)
   }else{
    ball.position.set(.16+.18*(elapsed-2.78)*3,Math.max(0,(head()-.56)*(1-(elapsed-2.78)*3.2)),.91)
    if(progress===1)finish('Great catch!')
   }
  })
 }else if(i===5){
  v.prop('bed',1,0,-.06).scale.set(1.56,1.06,1.63);v.hold(.55)
  const blanket=v.prop('blanket',tool('blanket'),0,.401);blanket.scale.setScalar(.01)
  function rest(){if(playing)return;playing=true;v.act('sleep',4.35);tip.textContent='Sweet dreams';bottom.innerHTML=''}
  bottom.innerHTML=btn('Tuck in','moon',rest,'blue')
  g.input({down:rest})
  v.setFrame((t,dt)=>{
   if(!playing)return
   elapsed+=dt;fill(elapsed/4)
   const cover=Math.min(1,elapsed/.66,(4-elapsed)*1.78)
   blanket.scale.setScalar(Math.max(.001,cover))
   blanket.position.y=.825+.064*Math.sin(cover*PI)+.012*cos(t*4)
   blanket.position.z=.492+.105*(1-cover)
   if(elapsed-last>.85){last=elapsed;const [x,y]=v.project(.4,head()+.9,.2);g.fx(x,y,'z')}
   if(progress===1)finish('Good morning!','stretch')
  })
 }else{
  let count=0
  v.act('wave',120)
  g.input({down:e=>{
   if(busy)return
   const [x,y]=v.project(0,head(),.41),r=Math.abs(v.project(1.34,head(),.41)[0]-x)
   if(Math.hypot(x-e.clientX,y-e.clientY)>r)return
   count++;g.fx(e.clientX,e.clientY,'✦');g.sound('pop');fill(count/3)
   if(count===3){
    finish('Paw pals!','dance')
    const medal=v.prop('medal',tool('prize'),0,.79)
    medal.position.y=.601
    medal.userData.animate=t=>{medal.position.y=.587+.052*sin(t*3.2);medal.rotation.z=.14*cos(t*2.4)}
   }
   else{tip.textContent=count===1?'Two more!':'Last one!';busy=true;elapsed=0;v.act('hop',.46)}
  }})
  v.setFrame((t,dt)=>{elapsed+=dt;if(busy&&elapsed>.46){busy=false;v.act('wave',120)}})
 }
}
