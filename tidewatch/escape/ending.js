import {badge, icon, mark} from './design.js'
import {badges} from './world.js'

const style = `
.back.victory img{object-position:46% 46%;object-fit:cover}
.back.victory:after{background:radial-gradient(ellipse 47% 47% at 50% 10%,#01192ee0,transparent 79%),linear-gradient(0deg,#001524 1%,#021e30af 19%,transparent 43%)}
.twDawn{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;overflow:auto;padding:var(--top) var(--right) var(--bottom) var(--left);isolation:isolate}
.twDawn .orb{position:absolute;right:var(--right);top:var(--top)}
.twDawnHead{margin:1.2vh auto 0;display:flex;flex-direction:column;align-items:center;animation:twHarbor .7s .15s ease both}
.twDawnHead .twMark{width:min(32vw,42vh);margin-bottom:1vh}
.twDawnHead h1{margin:0;color:#ffebad;font:700 clamp(36px,8vh,108px)/1.1 var(--title);letter-spacing:-.05em;text-shadow:0 .035em #84432e,0 .062em .03em #442719,0 .08em .15em #07152e}
.twDawnHead p{font-size:clamp(16px,2.3vh,24px);text-shadow:0 2px 4px #000,0 2px 14px #001423;margin:4px 0 10px;text-wrap:balance}
.twDawnFoot{display:grid;justify-items:center;gap:clamp(10px,1.55vh,21px);animation:twHarbor .8s .42s ease both;padding-bottom:1.2vh}
.twDawnFoot p{margin:0;font-weight:900;letter-spacing:.03em;color:#fff0ce;text-shadow:0 2px 7px #020f20}
.twDawnCrew{display:flex;gap:clamp(12px,2.8vh,36px)}
.twDawnCrew>div{display:grid;justify-items:center;gap:4px;font-size:1rem;text-shadow:0 2px 4px #020d1a,0 0 6px #020d1a;font-weight:900;animation:twHarbor .5s ease both;animation-delay:calc(.58s + var(--seat) * .11s)}
.twDawnCrew .twBadge{width:clamp(41px,6.3vh,66px);height:auto;aspect-ratio:1;box-shadow:0 1px 7px #001421,inset 0 0 0 2px #051829,0 0 20px #84fcff44}
.twDawnActions{display:flex;align-items:center;justify-content:center;gap:15px;flex-wrap:wrap}
.twDawn .twBtn,.twDawnModal .twBtn{min-width:172px}
.twDawnModal{display:grid;place-items:center;position:absolute;inset:0;padding:var(--top) var(--right) var(--bottom) var(--left);background:#011321e8;backdrop-filter:blur(7px);z-index:3}
.twDawnModal>div{display:flex;flex-direction:column;align-items:center;gap:16px;max-width:100%}
.twDawnModal img{display:block;width:min(60vh,90vw,730px);height:auto;max-height:72vh;object-fit:contain;-webkit-touch-callout:default;user-select:auto;-webkit-user-select:auto;border-radius:8px;box-shadow:0 7px 40px #0008}
.twDawnModal a{text-decoration:none}
.twDawnModal a:not([href]){opacity:.6;pointer-events:none}
.twDawnModal .twDawnActions{padding-bottom:6px}
.twDawnModal .twBtn{font-size:1rem;min-width:105px}
@keyframes twHarbor{0%{opacity:0;transform:translateY(10px) scale(.96)}100%{opacity:1;transform:translateY(0) scale(1)}}
@media(orientation:portrait){
 .back.victory img{height:min(55vh,79vw);object-position:48% 51%}
 .back.victory:after{background:linear-gradient(180deg,transparent min(32vh,51vw),#061828 min(55vh,79vw))}
 .twDawn{justify-content:end;gap:3vh;padding-bottom:calc(var(--bottom) + 3.5vh)}
 .twDawnHead p{font-size:clamp(1rem,3.7vw,1.28rem)}
 .twDawnHead h1{font-size:clamp(34px,10vw,75px)}
 .twDawnHead .twMark{width:min(65vw,34vh)}
 .twDawnFoot{gap:2vh}
 .twDawnCrew{gap:min(7vw,33px)}
 .twDawnCrew>div{font-size:.95rem}
 .twDawnActions{gap:10px}
 .twDawn .twBtn,.twDawnModal .twBtn{min-width:0;font-size:1rem;padding:12px 16px}
}
@media(max-height:540px) and (orientation:landscape){
 .twDawnHead{margin-top:0}.twDawnHead .twMark{display:none}
 .twDawnHead h1{font-size:clamp(28px,10vh,49px)}
 .twDawnHead p{margin:0 0 4px;font-size:15px}
 .twDawnFoot{gap:8px;padding-bottom:4px}
 .twDawnFoot p{font-size:14px}
 .twDawnCrew>div{display:flex;gap:7px;font-size:14px}
 .twDawnCrew .twBadge{width:35px}
 .twDawn .twBtn,.twDawnModal .twBtn{min-height:43px;padding:9px 17px;font-size:1rem}
 .twDawnModal>div{flex-direction:row;gap:24px}
 .twDawnModal .twDawnActions{flex-direction:column}
 .twDawnModal .twBtn{width:100%}
 .twDawnModal img{width:auto;height:85vh;max-height:none}
}
@media(max-width:374px){
 .twDawnCrew{gap:14px}
 .twDawn .twBtn,.twDawnModal .twBtn{font-size:.94rem;padding:10px 12px}
 .twDawnActions svg{display:none}
}
`

function elapsed(s){
 const total=Math.max(1,Math.round((s.ended-s.started)/1000))
 const fmt=n=>String(n).padStart(2,'0')
 return (total>=3600?Math.floor(total/3600)+'h ':'')+Math.floor(total/60)%60+'m '+fmt(total%60)+'s'
}

const art=name=>new Promise(resolve=>{
 const img=new Image()
 img.onload=()=>resolve(img)
 img.onerror=()=>resolve(null)
 img.src='art/'+name+'.webp'
})

// Render the souvenir locally. No game code, device ID or personal details are
// included in the image. The recipient is identified by their animal badge.
async function postcard(name,crew,clock,date,tally){
 const [sky,compass,fish,lens]=await Promise.all(['dawn','compass','fish','beacon'].map(art))
 await document.fonts?.ready
 const paper=document.createElement('canvas')
 paper.width=1200
 paper.height=1500
 const c=paper.getContext('2d')
 if(!c)throw new Error('Canvas unavailable')
 const color=(a,b,y1,y2)=>{
  const g=c.createLinearGradient(0,y1,0,y2)
  g.addColorStop(0,a);g.addColorStop(1,b)
  return g
 }
 const ink='#061b2d', gold='#efc989', ivory='#fff0c3', aqua='#8bf3df'
 const line=(x1,y1,x2,y2,stroke=gold,w=2)=>{
  c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle=stroke;c.lineWidth=w;c.stroke()
 }
 const star=(x,y,r,fill=gold)=>{
  c.beginPath()
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4,size=i%2?r*.28:r
   c.lineTo(x+size*Math.cos(a),y+size*Math.sin(a))
  }
  c.closePath();c.fillStyle=fill;c.fill()
 }
 const print=(text,y,size,fill=ivory,font='Nunito')=>{
  c.textAlign='center';c.fillStyle=fill
  c.font='700 '+size+'px '+font+', Georgia, serif'
  c.fillText(text,600,y,1010)
 }
 c.fillStyle=color('#12506a',ink,420,1390);c.fillRect(0,0,1200,1500)
 if(sky)c.drawImage(sky,0,0,1200,676)
 const fade=color('#0c385000','#0c3850',405,670)
 c.fillStyle=fade;c.fillRect(0,405,1200,280)
 c.fillStyle=color('#0c3850',ink,685,1050);c.fillRect(0,685,1200,815)
 const stars=[[203,732,13],[150,777,6],[179,837,8],[231,1218,6],[138,1183,13],[177,1064,7]]
 for(const [x,y,r] of stars){star(x,y,r);star(1200-x,y,r)}
 c.shadowColor='#082435';c.shadowBlur=14;c.shadowOffsetY=6
 print('Tidewatch',606,98,ivory,'Cinzel')
 c.shadowBlur=0;c.shadowOffsetY=0
 line(306,651,557,651);star(600,651,18,aqua);line(643,651,894,651)
 print('K E E P E R   O F   T H E   L I G H T',740,31,aqua)
 print(name,877,135,color('#fff4be','#f4bd69',779,885),'Lora')
 print('You lit every light and guided the ships home.',946,40,ivory,'Lora')
 for(const [i,obj] of [compass,fish,lens].entries()){
  const x=600+(i-1)*232,y=1096
  const glow=c.createRadialGradient(x,y,8,x,y,117)
  glow.addColorStop(0,'#208b90bb');glow.addColorStop(1,'#11537600')
  c.fillStyle=glow;c.fillRect(x-120,y-120,240,240)
  if(obj){
   const scale=(i===1?219:191)/Math.max(obj.width,obj.height)
   const w=obj.width*scale,h=obj.height*scale
   c.drawImage(obj,x-w/2,y-h/2,w,h)
  }else star(x,y,55,aqua)
 }
 print(tally+'   •   '+clock,1270,40,ivory)
 line(206,1314,994,1314,'#a07747')
 print(crew.join('   ·   '),1377,40,aqua,'Lora')
 print(date,1430,29,gold)
 c.strokeStyle=ink;c.lineWidth=35;c.strokeRect(0,0,1200,1500)
 for(const inset of [17,28]){
  c.lineWidth=inset===17?5:2;c.strokeStyle=gold;c.strokeRect(inset,inset,1200-2*inset,1500-2*inset)
 }
 for(const x of [28,1172])for(const y of [28,1472]){
  c.beginPath();c.arc(x,y,24,0,Math.PI*2);c.fillStyle=ink;c.fill();c.stroke();star(x,y,18,ivory)
 }
 return new Promise((resolve,reject)=>paper.toBlob(blob=>{
  if(blob)resolve(URL.createObjectURL(blob))
  else reject(new Error('PNG creation failed'))
 },'image/png'))
}

export function ending(root,s,meId,solo,onAgain,onExit,onMap){
 const count=s.chapter-(s.from||0),tally=count+' room'+(count===1?'':'s'),riddles=count*3+' puzzles'
 const host=solo||meId===s.host
 const crew=s.members.filter(Boolean).map(m=>m.badge)
 const names=crew.map(n=>badges[n][0])
 const mine=badges[s.members[meId]?.badge??0][0]
 const clock=elapsed(s)
 const date=new Date(s.ended).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})
 const wrap=document.createElement('section')
 wrap.className='twDawn'
 wrap.innerHTML=`<style>${style}</style>
  <button class="orb" aria-label="Back to title" title="Back to title" data-harbor="exit">${icon('Home')}</button>
  <div class="twDawnHead">${mark}<h1>Every light is lit!</h1><p>From the deep sea to the clouds, the whole coast shines again. Welcome home, keepers.</p></div>
  <div class="twDawnFoot">
   <div class="twDawnCrew">${crew.map((n,i)=>'<div style="--seat:'+i+'">'+badge(n,true)+names[i]+'</div>').join('')}</div>
   <p>${tally} &nbsp;·&nbsp; ${riddles} &nbsp;·&nbsp; ${clock}</p>
   <div class="twDawnActions">
    <button class="twBtn gold" data-harbor="card">${icon('Gem')} My keepsake</button>
    ${host?'<button class="twBtn" data-harbor="again">'+icon('RotateCcw')+' Play again</button><button class="twBtn" data-harbor="map">'+icon('Map')+' Voyage map</button>':''}
   </div>
  </div>`
 root.replaceChildren(wrap)
 const modal=document.createElement('div')
 modal.className='twDawnModal'
 modal.setAttribute('role','dialog')
 modal.setAttribute('aria-label','Keeper of the Light card')
 modal.setAttribute('aria-modal','true')
 modal.innerHTML=`<div>
  <span role="status">Drawing your card…</span>
  <img hidden alt="Keeper of the Light awarded to ${mine} for guiding the ship home with ${names.join(', ')} in ${clock}.">
  <div class="twDawnActions">
   <a class="twBtn gold" download="Tidewatch-${mine}.png"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M3 16v4h18v-4"/></svg>Save image</a>
   <button class="twBtn" data-harbor="close">Back</button>
  </div>
 </div>`
 const image=modal.querySelector('img'),save=modal.querySelector('a'),msg=modal.querySelector('[role=status]')
 const card=wrap.querySelector('[data-harbor=card]')
 let url='',dead=false,loading=false
 image.oncontextmenu=e=>e.stopPropagation()
 function close(){
  modal.remove();wrap.inert=false;card.focus()
 }
 async function show(){
  wrap.inert=true
  root.append(modal)
  modal.querySelector('button').focus()
  if(url||loading)return
  loading=true
  try{
   url=await postcard(mine,names,clock,date,tally+'   •   '+riddles)
   if(dead){URL.revokeObjectURL(url);return}
   image.src=save.href=url
   image.hidden=false;msg.hidden=true
  }catch{
   msg.textContent='Your card couldn’t load. Go back and try again.'
  }finally{loading=false}
 }
 modal.onclick=e=>{if(e.target===modal||e.target.closest('[data-harbor=close]'))close()}
 modal.onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();close()}}
 wrap.onclick=e=>{
  const action=e.target.closest('[data-harbor]')?.dataset.harbor
  if(action==='card')show()
  if(action==='again')onAgain()
  if(action==='exit')onExit()
  if(action==='map')onMap()
 }
 return ()=>{
  dead=true
  if(url)URL.revokeObjectURL(url)
  wrap.remove();modal.remove()
 }
}
