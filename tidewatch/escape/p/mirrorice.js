// The Frozen Mirror. Finish the frost pattern so that it folds onto itself left to right and top to bottom.
import {rng,css,ui,defs} from '../kit.js'
const N=6,names=['fern','wedge','spear','star','snow gem']
const corners=['top left','top right','bottom right','bottom left'],ways=['up','right','down','left']
const turns=t=>t<3
// how a piece turned r quarter turns looks in the mirror: side to side, and top to bottom
const across=(t,r)=>t<2?[1,0,3,2][r]:t===2?[0,3,2,1][r]:0
const below=(t,r)=>t<2?[3,2,1,0][r]:t===2?[2,1,0,3][r]:0
const memo=new Map()
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*53+21),kinds=r.shuffle([0,0,1,1,2,2,3,3,4]),gaps=r.shuffle([0,0,1,1,1,2,2,2,3]),full=Array(36),given=Array(36).fill(true)
 for(let b=0;b<3;b++)for(let a=0;a<3;a++){
  const t=kinds[b*3+a],q=turns(t)?r.int(4):0,o=[b*N+a,b*N+5-a,(5-b)*N+a,(5-b)*N+5-a]
  full[o[0]]=[t,q];full[o[1]]=[t,across(t,q)];full[o[2]]=[t,below(t,q)];full[o[3]]=[t,below(t,across(t,q))]
  r.shuffle(o).slice(0,gaps[b*3+a]).forEach(c=>{given[c]=false})
 }
 const stock=[0,0,0,0,0];full.forEach((p,i)=>{if(!given[i])stock[p[0]]++})
 const v={full,given,stock};memo.set(seed,v);return v
}
export const answer=seed=>{const {full,given}=plan(seed);return full.map((p,i)=>given[i]?null:p)}
const spot=i=>'row '+((i/N|0)+1)+' column '+(i%N+1)
const pose=([t,q])=>t<2?corners[q]+' corner':t===2?'pointing '+ways[q]:''
export function hints(seed){
 const a=answer(seed),i=a.findIndex(p=>p&&turns(p[0])),by=names.map((n,t)=>{const l=a.map((p,j)=>p&&p[0]===t?spot(j)+(turns(t)?', '+pose(p):''):0).filter(Boolean);return l.length?n[0].toUpperCase()+n.slice(1)+': '+l.join('; ')+'.':''}).filter(Boolean)
 return ['Pretend to fold the window along a golden line. Every piece must land on its twin. Pieces that point somewhere flip over like your hands do.',
 'Begin with one gap: '+spot(i)+' needs a '+names[a[i][0]]+', '+(a[i][0]<2?'starting in the '+pose(a[i]):pose(a[i]))+'. Compare it with its twins across both golden lines.',
 'Tap the round arrow first. Count rows from the top and columns from the left. '+by.join(' ')+' Tap a piece to turn it.']
}
const line=(d,c,w)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
const fern='M16 16 74 74M30 30V12M30 30H12M44 44V18M44 44H18M58 58V30M58 58H30M70 70V48M70 70H48'
const art=[
 line(fern,'#05424d',14)+line(fern,'#2fd3cf',8.500)+line(fern,'#dcfffb',2.600)+'<circle cx="16" cy="16" r="10" fill="#2fd3cf" stroke="#05424d" stroke-width="3"/><circle cx="14" cy="14" r="3.500" fill="#eafffd"/>',
 '<path d="M12 12H86L12 86Z" fill="url(#miviolet)" stroke="#2d1160" stroke-width="4" stroke-linejoin="round"/><path d="M12 12 36 36M86 12 36 36 12 86" stroke="#eadcff" stroke-width="2.600" fill="none"/><path d="M12 12H86L36 36Z" fill="#fff" opacity=".22"/><path d="M12 12V86L36 36Z" fill="#fff" opacity=".1"/>',
 '<path d="M50 8 76 46 62 46 62 88 38 88 38 46 24 46Z" fill="url(#miamber)" stroke="#6b3206" stroke-width="4" stroke-linejoin="round"/><path d="M50 8V88M24 46 50 34 76 46" stroke="#fff3c9" stroke-width="2.600" fill="none"/><path d="M50 8 24 46H38V88H50Z" fill="#fff" opacity=".24"/>',
 `<path d="${Array.from({length:16},(_,i)=>{const a=-Math.PI/2+i*Math.PI/8,q=i%2?17:i%4?31:42;return (i?'L':'M')+(50+q*Math.cos(a)).toFixed(1)+' '+(50+q*Math.sin(a)).toFixed(1)}).join('')}Z" fill="url(#miwhite)" stroke="#24608f" stroke-width="3.500" stroke-linejoin="round"/><circle cx="50" cy="50" r="9" fill="#fff" stroke="#5aa6d4" stroke-width="2.500"/>`,
 '<path d="M50 11 84 30.500V69.500L50 89 16 69.500V30.500Z" fill="url(#mipink)" stroke="#6b123b" stroke-width="4" stroke-linejoin="round"/><path d="M50 29 68 39.500V60.500L50 71 32 60.500V39.500ZM50 11V29M84 30.500 68 39.500M84 69.500 68 60.500M50 89V71M16 69.500 32 60.500M16 30.500 32 39.500" stroke="#ffe3ef" stroke-width="2.500" fill="none"/>'
]
const symbols=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${[['violet','#d8b8ff','#8a4df0','#43189a'],['amber','#ffe9a6','#ffae35','#c0640f'],['white','#ffffff','#cdeeff','#6db6de'],['pink','#ffc2da','#f45d96','#a01e56']].map(([n,a,b,c])=>`<linearGradient id="mi${n}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`).join('')}</defs>${art.map((a,i)=>`<symbol id="mi${i}" viewBox="0 0 100 100">${a}</symbol>`).join('')}</svg>`
const use=t=>`<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#mi${t}"/></svg>`
export function mount(root,api){
 const p=plan(api.seed)
 let own=Array(36).fill(null),spin=Array(36).fill(0),face=[0,0,0,0,0],tool=p.stock.findIndex(n=>n>0),done=false,timer=0
 root.innerHTML=`<style>${css}
 .mi-frame{position:relative;flex:none;width:min(47vw,64vh,470px);aspect-ratio:1;padding:clamp(12px,1.7vw,20px);border-radius:16px;background:linear-gradient(135deg,#f6fcff,#a9bfcd 18%,#5d7588 34%,#dbe9f1 52%,#7d95a6 72%,#eaf6fc 90%,#6d8596);box-shadow:0 2px #40586a,0 7px 16px #010d18c0,inset 0 0 0 2px #fff9}
 .mi-frame>svg{position:absolute;pointer-events:none}
 .mi-star{width:12%;height:12%;filter:drop-shadow(0 2px 2px #0007)}
 .mi-glass{position:relative;display:grid;grid-template-columns:repeat(6,1fr);width:100%;height:100%;border-radius:8px;overflow:hidden;background:#0c3153;box-shadow:inset 0 0 0 2px #17466d,inset 0 3px 14px #000a}
 .mi-glass:before,.mi-glass:after{content:'';position:absolute;background:linear-gradient(#ffe9a8,#d99a3f);box-shadow:0 0 9px #ffd777a0;z-index:2;pointer-events:none}
 .mi-glass:before{left:calc(50% - 2px);width:4px;top:0;bottom:0}.mi-glass:after{top:calc(50% - 2px);height:4px;left:0;right:0}
 .mi-glass button{position:relative;border:0;margin:1.500px;padding:0;border-radius:7px;background:radial-gradient(circle at 50% 35%,#1b5580,#0d3659);box-shadow:inset 0 2px 6px #0007;min-width:0;min-height:0;touch-action:manipulation}
 .mi-glass button.mi-set{background:linear-gradient(145deg,#eefaff,#a7d9f2 55%,#76b9df);box-shadow:inset 0 0 0 2px #f4fdff,inset 0 -3px 5px #2a78ab66}
 .mi-glass button.mi-own{background:linear-gradient(145deg,#2c7ba6,#1b567f);box-shadow:inset 0 0 0 2px #74e8ff,inset 0 2px 0 #ffffff50}
 .mi-glass button:focus-visible{outline:3px solid #ffe1a1;outline-offset:-3px;z-index:3}
 .mi-glass svg{position:absolute;inset:5%;width:90%;height:90%;transition:transform .22s cubic-bezier(.3,.8,.4,1.15);filter:drop-shadow(0 1.500px 1px #0006)}
 .mi-tray{display:grid;grid-template-columns:repeat(3,64px);gap:8px}
 .mi-tray button{position:relative;height:56px;touch-action:manipulation}.mi-tray svg{width:36px;height:36px;transition:transform .22s}.mi-tray button b{position:absolute;right:5px;bottom:2px;font:900 15px Nunito,sans-serif;color:#fff2cf;text-shadow:0 1px 2px #000,0 0 3px #000}
 .mi-tray button.on{border-color:#7ffcf0;box-shadow:0 0 0 2px #2fd3cf,inset 0 1px #fff3,0 3px #04141d;background:radial-gradient(ellipse at 50% 0,#39839c,#14445a 75%)}
 .mi-tray button.mi-none svg:not(.mi-hand){opacity:.3}.mi-tray .mi-hand{width:28px;height:28px}
 .mi-won .mi-glass button{animation:miLit .9s both;animation-delay:var(--d)}@keyframes miLit{40%{filter:brightness(1.9)}100%{filter:brightness(1.18)}}
 .mi-won .mi-frame{box-shadow:0 0 34px #8fefffb0,0 2px #40586a,inset 0 0 0 2px #fff}
 @media(max-height:520px) and (orientation:landscape){.mi-frame{width:min(43vw,calc(100dvh - 112px))}.mi-tray{grid-template-columns:repeat(3,58px);gap:6px}.mi-tray button{height:48px}}
 @media(orientation:portrait){.mi-frame{width:min(96%,52vh,560px)}.mi-tray{grid-template-columns:repeat(6,1fr);width:min(100%,430px);gap:6px}}
 @media(prefers-reduced-motion:reduce){.mi-glass svg,.mi-tray svg{transition:none}.mi-won .mi-glass button{animation:none}}
 </style>${symbols}<div class="kt-wrap mi-wrap"><div class="mi-frame"><div class="mi-glass">${p.full.map(([t,q],i)=>{const dx=i%6-2.5,dy=(i/6|0)-2.5;return `<button type="button" data-c="${i}" style="--d:${Math.round(Math.hypot(dx,dy)*110)}ms" class="${p.given[i]?'mi-set':''}">${p.given[i]?use(t).replace('<svg','<svg style="transform:rotate('+q*90+'deg)"'):''}</button>`}).join('')}</div>${[['-2.5%','-2.5%'],['90.5%','-2.5%'],['-2.5%','90.5%'],['90.5%','90.5%']].map(([x,y],i)=>`<svg class="mi-star" style="left:${x};top:${y}" viewBox="-20 -20 40 40">${i?'':defs('mi')}<path d="M0-18 4-7 15.600-9 8 0 15.600 9 4 7 0 18-4 7-15.600 9-8 0-15.600-9-4-7Z" fill="url(#mibrass)" stroke="#6b431a" stroke-width="1.500"/><circle r="4.500" fill="#9ff6ff" stroke="#6b431a"/></svg>`).join('')}</div>
 <div class="kt-side"><p>Finish the pattern so both <strong>golden lines</strong> work like mirrors. <b>Tap a piece to turn it.</b></p>
 <div class="mi-tray">${names.map((n,t)=>`<button type="button" class="kt-key" data-t="${t}">${use(t)}<b></b></button>`).join('')}<button type="button" class="kt-key" data-t="5" aria-label="Take a piece back"><svg class="mi-hand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 11V6.500a1.500 1.500 0 0 0-3 0V11m0-5.500V4.500a1.500 1.500 0 0 0-3 0V11m0-5.500a1.500 1.500 0 0 0-3 0V13m0-1.500L7.300 14a1.600 1.600 0 0 1-2.800 1.500c1.300 2.500 2.500 5.500 6 6h2.500a5 5 0 0 0 5-5V9"/></svg></button></div>
 <div class="kt-row" style="align-items:center;flex-wrap:nowrap"><span class="kt-say" role="status"></span><button class="kt-btn" data-t="reset" aria-label="Start over">${ui.reset}</button></div></div></div>`
 const wrap=root.querySelector('.mi-wrap'),cells=[...root.querySelectorAll('[data-c]')],tools=[...root.querySelectorAll('.mi-tray button')],say=root.querySelector('.kt-say')
 const at=i=>p.given[i]?p.full[i]:own[i],same=(a,b)=>a&&b&&a[0]===b[0]&&a[1]===b[1]
 const left=t=>p.stock[t]-own.filter(o=>o&&o[0]===t).length
 function paint(){
  cells.forEach((b,i)=>{const o=at(i);b.classList.toggle('mi-own',!p.given[i]&&!!o)
   if(!p.given[i]){const sv=b.querySelector('svg');if(!o)b.replaceChildren();else if(!sv||sv.dataset.k!=o[0]){b.innerHTML=use(o[0]);b.firstChild.dataset.k=o[0];b.firstChild.style.transform=`rotate(${spin[i]*90}deg)`}else sv.style.transform=`rotate(${spin[i]*90}deg)`}
   b.setAttribute('aria-label',spot(i)+', '+(o?names[o[0]]+(turns(o[0])?' '+pose(o):''):'empty')+(p.given[i]?', frozen':''))})
  tools.forEach((b,t)=>{b.classList.toggle('on',t===tool);b.setAttribute('aria-pressed',t===tool);if(t<5){const n=left(t);b.classList.toggle('mi-none',!n);b.querySelector('b').textContent=n;b.setAttribute('aria-label',names[t]+', '+n+' left');b.querySelector('svg').style.transform=`rotate(${face[t]*90}deg)`}})
 }
 function check(){
  if(cells.some((_,i)=>!at(i))){const n=cells.filter((_,i)=>!at(i)).length;say.textContent=n+(n===1?' gap left':' gaps left');return}
  let bad=0
  for(let i=0;i<36;i++){const y=i/N|0,x=i%N,o=at(i);if(!same(at(y*N+5-x),[o[0],across(...o)])||!same(at((5-y)*N+x),[o[0],below(...o)]))if(!p.given[i])bad++}
  if(bad){api.fx('error');say.textContent=(bad===1?'1 piece does':bad+' pieces do')+' not match yet.';return}
  done=true;say.textContent='A perfect mirror!';wrap.classList.add('mi-won');api.fx('magic');timer=setTimeout(()=>api.solve(),650)
 }
 const press=e=>{const b=e.target.closest('button');if(!b||done||!root.contains(b))return
  if(b.dataset.t==='reset'){own.fill(null);spin.fill(0);api.fx('paper');paint();check();return}
  if(b.dataset.t){const t=+b.dataset.t;if(t===tool&&turns(t)){face[t]++}tool=t;api.fx('tap');paint();return}
  const i=+b.dataset.c;if(p.given[i]){api.fx('click');say.textContent='That one is frozen in place.';return}
  if(own[i]){
   if(tool===5){own[i]=null;api.fx('paper')}
   else if(turns(own[i][0])){spin[i]++;own[i]=[own[i][0],spin[i]%4];face[own[i][0]]=spin[i];api.fx('gear')}
   else if(tool!==own[i][0]&&left(tool)>0)put(i)
   else{api.fx('click');say.textContent='It looks the same every way. Use the hand to take it back.';return}
  }else{
   if(tool===5){say.textContent='Pick a piece first.';return}
   if(!left(tool)){api.fx('click');say.textContent='No more of those. Pick another piece.';return}
   put(i)}
  paint();check()}
 const put=i=>{spin[i]=turns(tool)?face[tool]:0;own[i]=[tool,spin[i]%4];api.fx('clink')}
 root.addEventListener('click',press);paint();check()
 return ()=>{clearTimeout(timer);root.removeEventListener('click',press)}
}
