// Paths run from the inlet west of cell zero to the lamp east of cell 15.
// Pipe mouths are N E S W. A straight is indexed 0/2, a bend 0/1.
const routes=[
 [0,1,5,9,10,6,7,11,15],
 [0,4,5,6,2,3,7,11,15],
 [0,1,2,6,5,4,8,12,13,14,15],
 [0,4,8,9,5,6,10,14,15],
 [0,4,5,1,2,6,7,11,10,14,15],
 [0,1,5,4,8,9,10,6,7,11,15],
 [0,4,8,12,13,9,10,6,7,11,15],
 [0,1,2,3,7,6,5,9,13,14,15],
 [0,1,5,6,10,9,8,12,13,14,15],
 [0,4,5,9,13,14,10,6,7,11,15]
]
const direction=(a,b)=>[-4,1,4,-1].indexOf(b-a)
const names=['top','right','bottom','left']
const arrows=['↑','→','↓','←']
const directions=['up','right','down','left']
function plan(seed){
 const path=routes[seed%routes.length]
 let n=seed*7919>>>0
 const rnd=k=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return Math.floor(k*n/4294967296)}
 const cells=Array.from({length:16},()=>({step:rnd(2)+1,r:rnd(4)}))
 path.forEach((v,i)=>{
  const a=i?direction(v,path[i-1]):3
  const b=i===path.length-1?1:direction(v,path[i+1])
  const step=(a+2)%4===b?2:1,goal=(a+step)%4===b?a:b
  const offset=i===0?0:i===1||i===path.length-1?1:rnd(step===2?2:4)
  cells[v]={step,r:(goal+offset)%4}
 })
 return {path,cells}
}
function trace(cells){
 let at=0,side=3
 const wet=new Map()
 while(at>=0&&at<16&&!wet.has(at)){
  const {step,r}=cells[at],p=r%4,q=(r+step)%4
  if(side!==p&&side!==q)break
  wet.set(at,side===p)
  const forward=side===p?q:p
  if(forward===1&&at%4===3)return {wet,won:at===15}
  if(forward===3&&at%4===0)break
  at+=[-4,1,4,-1][forward]
  side=(forward+2)%4
 }
 return {wet,won:false}
}
export function hints(seed){
 const {path}=plan(seed)
 const turns=path.slice(1).map((v,i)=>direction(path[i],v))
 return ['The water enters at the top left. Follow the blue glow to see where the flow stops.',
 'The first tile already fits. The next one must connect back to it and lead '+directions[turns[1]]+'. Leave unused pipes alone.',
 'Reset first. Starting in the top left square, turn each pipe so water goes one square per arrow. '+turns.map(d=>arrows[d]).join(' ')+' Then point the last pipe right, into the sun.']
}
const bolt=(x,y)=>`<g transform="translate(${x} ${y})"><circle r="5.35" fill="#06161c"/><circle cy="-.75" r="3.85" fill="#b28045" stroke="#794b2b"/><path d="M-3 0q.7 -4.5 5.6 -2" stroke="#ffdd97" stroke-width="1.45" fill="none"/><path d="M-1.7 1.15 1.7 -2.4" stroke="#4e3225" stroke-width="1.5"/></g>`
function art(step,i){
 const id='wdJoint'+i
 const d=step===1?'M50 -1V19Q50 50 81 50H101':'M50 -1V101'
 const outline=(width,color,add='')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" ${add}/>`
 const cap=rot=>`<g transform="rotate(${rot} 50 50)">
  <rect x="24" y="1" width="52" height="17" rx="4" fill="#4e2312" stroke="#321d0c" stroke-width="2"/>
  <rect x="24" y="2" width="52" height="13" rx="3" fill="url(#${id})"/>
  <path d="M26 4H74" stroke="#ffeba6" stroke-width="2"/>
  <path d="M25 12H75" stroke="#70411d" stroke-width="1.7"/>
  <path d="M30 13H70" stroke="#eea950" stroke-width="1.1"/>
 </g>`
 return `<svg viewBox="0 0 100 100" aria-hidden="true" width="100%" height="100%">
  <defs>
   <linearGradient id="${id}">
    <stop stop-color="#8c431b"/><stop offset=".11" stop-color="#ebb666"/><stop offset=".26" stop-color="#fff4bd"/><stop offset=".39" stop-color="#f3b45a"/><stop offset=".61" stop-color="#b26a2e"/><stop offset=".78" stop-color="#86501e"/><stop offset=".96" stop-color="#e5ad59"/><stop offset="1" stop-color="#573119"/>
   </linearGradient>
  </defs>
  <path d="M7 65V34L34 7H66L93 34V66L66 93H34Z" fill="#021724" stroke="#a77b47" stroke-opacity=".47" stroke-width="1.9"/>
  <circle cx="50" cy="50" r="36" stroke="#4f7e85" stroke-opacity=".42" stroke-dasharray="1.9 6.18" stroke-width="4" fill="none"/>
  ${bolt(11,11)}${bolt(89,11)}${bolt(11,89)}${bolt(89,89)}
  <g class="wd-joint">
   ${outline(51,'#010d18','transform="translate(2 4)"')}${outline(46,'#522b15')}${outline(42,'#eb9950')}${outline(38,'#9f5225')}${outline(31,'#f8b467','transform="translate(-2 0)"')}${outline(29,'#ffdd87')}${outline(23,'#733517')}${outline(20,'#041722')}${outline(15,'#2d4a4d')}
   ${cap(0)}${cap(step*90)}
   ${outline(17,'#03212b')}${outline(12,'#43514b')}${outline(2,'#9fafa1','transform="translate(-3 1)"')}
   ${outline(20,'#17ffef','class="wd-glow"')}${outline(13,'#1fddd9','class="wd-rill"')}${outline(5,'#d8fffa','class="wd-flux" stroke-linecap="round" stroke-dasharray="11 19"')}
  </g>
 </svg>`
}
const start=`<svg viewBox="0 0 55 100" aria-hidden="true"><path d="M25 38H55V62H25" fill="#0e617d" stroke="#daaf70" stroke-width="4"/><path d="M27 50H55" stroke="#62ffff" stroke-width="9"/><path d="M27 16C24 28 3 44 3 56a23 23 0 1 0 46 0C49 43 30 28 27 16Z" fill="#0da4be" stroke="#aeffef" stroke-width="4"/><path d="M20 44q-11 13 -5 18" fill="none" stroke="#dffff6" stroke-linecap="round" stroke-width="5"/></svg>`
const end=`<svg viewBox="0 0 55 100" aria-hidden="true"><path d="M0 38H25V62H0" fill="#12303a" stroke="#be8741" stroke-width="4"/><circle cx="28" cy="50" r="21" fill="#774721" stroke="#ffd27b" stroke-width="4"/><circle cx="28" cy="50" r="14" fill="#ffe2a3"/><path d="M28 18v9m0 46v9m22-54 -6 6M12 66l-6 6M6 28l6 6M44 66l6 6" stroke="#ffde89" stroke-width="4" stroke-linecap="round"/></svg>`
const style=`<style>
.wd-wrap{display:flex;align-items:center;justify-content:center;gap:clamp(14px,3vw,32px);width:100%;margin:0 auto;padding:4px 0 9px}
.wd-board{flex:none;position:relative;width:min(47vw,56vh,400px);padding:5px;margin-inline:min(6.4vw,7.2vh,52px);border-radius:13px;background:linear-gradient(135deg,#60341c,#edc97a 6%,#94582a 26%,#ecc67f 50%,#715025 80%,#efbc6b);box-shadow:0 2px #583317,0 5px 12px #010d18b0,inset 0 0 0 1px #fff0ba}
.wd-grid{display:grid;grid-template-columns:repeat(4,1fr);width:100%;aspect-ratio:1;background:#030f18;border-radius:9px;overflow:hidden;isolation:isolate}
.wd-grid button{padding:0;margin:0;position:relative;background:radial-gradient(ellipse at 8% 0,#47747b,#1d414a 51%,#0a2330);border:1px solid #041923;border-radius:9%;box-shadow:inset 0 2px 0 #ffffff4f,inset 0 -3px 0 #02091480;display:block;overflow:hidden;line-height:0;width:100%;aspect-ratio:1;min-width:0}
.wd-grid button.wd-filled{background:radial-gradient(ellipse at 50% 48%,#138889,#11424a);box-shadow:inset 0 0 8px #66eadb77}
.wd-grid button:focus-visible{outline:3px solid #ffe1a1;outline-offset:-4px;z-index:2}
.wd-grid button:active{filter:brightness(1.35)}
.wd-grid svg{display:block;position:absolute;inset:0}
.wd-joint{transform-origin:50% 50%;transition:transform .235s cubic-bezier(.27,.78,.43,1.18)}
.wd-glow,.wd-rill,.wd-flux{opacity:0;transition:opacity .18s}
.wd-filled .wd-glow{opacity:.36;filter:blur(3px)}
.wd-filled .wd-rill,.wd-filled .wd-flux{opacity:1}
.wd-filled .wd-flux{animation:wdFlow .83s linear infinite}
.wd-reverse .wd-flux{animation-direction:reverse}
@keyframes wdFlow{to{stroke-dashoffset:-30}}
.wd-port{position:absolute;width:13.5%;height:24%;display:grid;place-items:center;filter:drop-shadow(0 0 6px #29ddd854)}
.wd-port svg{width:100%;height:100%;overflow:visible}
.wd-source{top:1%;right:99.7%}.wd-goal{bottom:1%;left:99.7%}
.wd-lit .wd-goal{filter:drop-shadow(0 0 12px #85ffe2) brightness(1.7)}
.wd-lit .wd-grid{outline:3px solid #62ebda}
.wd-desc{display:flex;align-items:center;flex-direction:column;gap:14px;text-align:center;max-width:219px}
.wd-desc p{margin:0;font-weight:700;line-height:1.36;font-size:clamp(16px,2.05vw,20px);color:#fff2cf;text-wrap:balance}
.wd-desc p strong{color:#64f0ea}
.wd-desc p b{color:#ffce76}
.wd-desc span{font-size:15px;color:#abd4dc;font-weight:700}
.wd-desc button{border:1px solid #be9c65;font-size:16px;color:#f7dcab;background:linear-gradient(#25485c,#112938);padding:8px 18px;border-radius:24px;min-height:42px;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:inset 0 1px #fff2,0 3px #03131b}
.wd-desc button:active{transform:translateY(2px)}
@media(max-width:700px) and (min-height:521px),(orientation:portrait){
 .wd-wrap{flex-direction:column;gap:15px}
 .wd-board{width:min(75%,44vh,345px);margin-inline:0}
 .wd-desc{gap:10px;max-width:380px}.wd-desc p{font-size:17px}
}
@media(max-height:520px) and (orientation:landscape){
 .wd-wrap{gap:14px;padding:2px 0 6px}
 .wd-board{width:min(41vw,calc(100dvh - 143px),285px);min-width:165px}
 .wd-desc{gap:10px;max-width:min(31vw,211px)}.wd-desc p{font-size:16px}.wd-desc span{font-size:14px}
}
@media(prefers-reduced-motion:reduce){.wd-filled .wd-flux{animation:none}.wd-joint{transition:none}}
</style>`
export function mount(root,api){
 const startCells=plan(api.seed).cells
 let cells=startCells.map(p=>({...p})),done=false,count=0
 root.innerHTML=style+`<div class="wd-wrap"><div class="wd-board">
  <div class="wd-port wd-source">${start}</div>
  <div class="wd-grid" role="group" aria-label="Water pipes">${cells.map((p,i)=>`<button type="button" data-idx="${i}">${art(p.step,i)}</button>`).join('')}</div>
  <div class="wd-port wd-goal">${end}</div>
 </div><div class="wd-desc">
 <p>Tap pipes to guide the <strong>water</strong> from the top left to the <b>golden sun</b>.</p>
 <span role="status" aria-live="polite"></span>
 <button type="button" data-idx="reset"><svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6" fill="none"><path d="M3 11a9 9 0 1 1 1 5M3 4V11H10"/></svg>Reset</button></div></div>`
 const el=root.querySelector('.wd-wrap'),tiles=Array.from(el.querySelectorAll('.wd-grid button')),status=el.querySelector('.wd-desc span')
 function refresh(quiet=false){
  const {wet,won}=trace(cells)
  tiles.forEach((button,i)=>{
   const {r,step}=cells[i],p=r%4,q=(r+step)%4
   button.classList.toggle('wd-filled',wet.has(i))
   button.classList.toggle('wd-reverse',wet.has(i)&&!wet.get(i))
   button.querySelector('.wd-joint').style.transform='rotate('+(r*90)+'deg)'
   button.setAttribute('aria-label','Row '+(1+Math.floor(i/4))+', column '+(1+i%4)+'. '+names[p]+' to '+names[q]+(wet.has(i)?', flowing':''))
  })
  status.textContent=won?'The sun is glowing!':wet.size?'Water flows through '+wet.size+(wet.size===1?' pipe.':' pipes.'):'Connect the first pipe to the drop.'
  if(!quiet)api.fx(wet.size>count?'water':'clink')
  count=wet.size
  if(won){
   done=true;el.classList.add('wd-lit')
   api.solve()
  }
 }
 function play(e){
  const b=e.target.closest('button[data-idx]')
  if(!b||done)return
  if(b.dataset.idx==='reset'){cells=startCells.map(p=>({...p}));api.fx('gear');refresh(true)}
  else{cells[Number(b.dataset.idx)].r++;refresh()}
 }
 refresh(true);el.addEventListener('click',play)
 return ()=>{el.removeEventListener('click',play)}
}
