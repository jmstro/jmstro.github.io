// Starlight on a table of mirrors. Tap mirrors so the beam lights every crystal and ends in the telescope.
import {rng,css,ui,defs} from '../kit.js'
const W=6,H=5,DX=[1,0,-1,0],DY=[0,1,0,-1],bend=(d,m)=>m?d^1:3-d  // m 0 leans like /, 1 leans like \
const id=(x,y)=>y*W+x
// follow the light. set[cell] = 0/1 mirror, blocks stop it
function trace(p,set){
 let x=0,y=p.from,d=0;const pts=[[-1,p.from]],lit=new Set()
 for(let n=0;n<120;n++){
  if(x<0||y<0||x>=W||y>=H){pts.push([x,y]);return {pts,lit,home:x===W&&y===p.to}}
  const c=id(x,y)
  if(p.blocks.includes(c)){pts.push([x-DX[d]*.42,y-DY[d]*.42]);return {pts,lit,home:false,hit:true}}
  if(p.gems.includes(c))lit.add(c)
  if(c in set){pts.push([x,y]);d=bend(d,set[c])}
  x+=DX[d];y+=DY[d]
 }
 return {pts,lit,home:false}
}
// every different way the light could travel, counted: full answers and false endings
function count(p,mirrors){
 let full=0,half=0,steps=0
 const go=(x,y,d,set,lit)=>{
  for(;;){
   if(++steps>6000)return
   if(x<0||y<0||x>=W||y>=H){if(x===W&&y===p.to)lit.size===p.gems.length?full++:half++;return}
   const c=id(x,y);if(p.blocks.includes(c))return
   if(p.gems.includes(c)&&!lit.has(c))lit=new Set(lit).add(c)
   if(mirrors.has(c)){
    if(!(c in set)){for(const m of [0,1]){const e=bend(d,m);go(x+DX[e],y+DY[e],e,{...set,[c]:m},lit)}return}
    d=bend(d,set[c])
   }
   x+=DX[d];y+=DY[d]
  }
 }
 go(0,p.from,0,{},new Set());return {full,half,steps}
}
function plan(seed){
 const r=rng(seed*53+29);let spare=null
 for(let tries=0;tries<4000;tries++){
  const from=r.int(H),need=7+r.int(2),goal={},pass={};let x=-1,y=from,d=0,seg=0,ok=true
  for(let k=0;k<need&&ok;k++){
   const spots=[];let a=x,b=y
   for(;;){a+=DX[d];b+=DY[d];if(a<0||b<0||a>=W||b>=H)break;const c=id(a,b);if(c in goal||pass[c]?.some(q=>(q.d&1)===(d&1)))break;if(!pass[c])spots.push([a,b])}
   if(!spots.length){ok=false;break}
   const [tx,ty]=r.pick(spots);while(x+DX[d]!==tx||y+DY[d]!==ty){x+=DX[d];y+=DY[d];(pass[id(x,y)]??=[]).push({d,seg})}
   x=tx;y=ty;const m=r.int(2);goal[id(x,y)]=m;d=bend(d,m);seg++
  }
  if(!ok||d!==0)continue
  for(;;){x++;if(x>=W)break;const c=id(x,y);if(c in goal||pass[c]?.some(q=>!(q.d&1))){ok=false;break}(pass[c]??=[]).push({d,seg})}
  if(!ok)continue
  const single=r.shuffle(Object.keys(pass).map(Number).filter(c=>pass[c].length===1&&pass[c][0].seg>0)),gems=[],used=new Set()
  for(const c of single)if(gems.length<4&&!used.has(pass[c][0].seg)){gems.push(c);used.add(pass[c][0].seg)}
  if(gems.length<3)continue
  const p={from,to:y,gems:gems.sort((a,b)=>a-b),blocks:[]},free=r.shuffle(Array.from({length:W*H},(_,i)=>i).filter(c=>!(c in goal)&&!pass[c]))
  const extra=free.slice(0,4);p.blocks=free.slice(4,5+r.int(2))
  const mirrors=new Set([...Object.keys(goal).map(Number),...extra]),n=count(p,mirrors)
  if(n.full!==1)continue
  p.goal=goal;p.start={};for(const c of [...mirrors].sort((a,b)=>a-b))p.start[c]=r.int(2)
  const off=Object.keys(goal).filter(c=>p.start[c]!==goal[c]).length,t=trace(p,p.start)
  if(off<4||t.home||t.lit.size>1)continue
  p.half=n.half;if(n.half)return p;spare??=p
  if(tries>900)return spare
 }
 return spare
}
const cache={};const deal=seed=>cache[seed]??=plan(seed)
export const answer=seed=>deal(seed).goal
export const start=seed=>deal(seed)
const where=c=>'row '+(Math.floor(c/W)+1)+', column '+(c%W+1),lean=m=>m?'left, like this \\':'right, like this /'
export function hints(seed){
 const p=deal(seed),t=trace(p,p.goal),turns=t.pts.slice(1,-1).map(([x,y])=>id(x,y)),last=turns[turns.length-1],flip=[...new Set(turns)].filter(c=>p.goal[c]!==p.start[c])
 return ['Follow the light from the star lantern on the left. A mirror can only lean two ways, and you may not need every mirror.',
  'Work backwards too. The last mirror before the telescope is in '+where(last)+'. It must lean to the '+lean(p.goal[last])+'. The one before it, in '+where(turns[turns.length-2])+', must lean to the '+lean(p.goal[turns[turns.length-2]])+'.',
  'Reset first. Then tap these mirrors once each. '+flip.map(c=>where(c)).join('. ').replace(/(^|\. )r/g,'$1R')+'. Rows count from the top, columns from the left.']
}
const cx=x=>x*100+50
const hueOf=['#ffd257','#ff8fb0','#74f0ff','#b89bff']
const cut=['M0-34 25-14V14L0 34-25 14V-14Z','M0-36 27 0 0 36-27 0Z','M0-34 32 22H-32Z','M0-36 10-11 35-11 15 5 22 31 0 15-22 31-15 5-35-11-10-11Z']
const face=['M0-34V34M-25-14 25 14M25-14-25 14','M-27 0H27M0-36-10 0 0 36 10 0Z','M0-34 0 22M-32 22 0 2 32 22','M0-36 0 15M35-11 0 0-35-11M22 31 0 0-22 31']
const gemArt=(c,i)=>`<g class="mr-gem" data-gem="${c}" transform="translate(${cx(c%W)} ${cx(Math.floor(c/W))})" style="--h:${hueOf[i]}"><circle r="47" fill="url(#mrteal)" class="mr-aura"/><ellipse cy="36" rx="26" ry="7" fill="#000" opacity=".35"/><path d="${cut[i]}" fill="#30506e" stroke="#9fc3da" stroke-width="3" stroke-linejoin="round"/><path class="mr-core" d="${cut[i]}" transform="scale(.84)" fill="var(--h)"/><path d="${face[i]}" stroke="#fff" stroke-width="1.8" opacity=".5" fill="none" stroke-linejoin="round"/><path d="${cut[i]}" fill="none" stroke="#fff" stroke-width="1.4" opacity=".6" transform="scale(.9)" stroke-linejoin="round"/></g>`
const mirrorArt=c=>`<g transform="translate(${cx(c%W)} ${cx(Math.floor(c/W))})"><circle r="40" cy="4" fill="#000" opacity=".4"/><circle r="39" fill="url(#mrbrass)" stroke="#53300f" stroke-width="2"/><circle r="31" fill="#0a2438" stroke="#6e431a" stroke-width="2.5"/><circle r="31" fill="none" stroke="#ffe9ad" stroke-width="1" opacity=".5"/>${[0,90,180,270].map(a=>`<circle r="2.6" cx="35" transform="rotate(${a})" fill="#6b3f17" stroke="#ffe9ad" stroke-width=".8"/>`).join('')}
 <g class="mr-turn" data-m="${c}"><rect x="-41" y="-8.5" width="82" height="19" rx="6" fill="#02090f" opacity=".5"/><rect x="-41" y="-10" width="82" height="18" rx="5" fill="url(#mrsteel)" stroke="#35495a" stroke-width="1.6"/><rect x="-37" y="-7" width="74" height="4.6" rx="2" fill="#fff" opacity=".92"/><path d="M-20 4H26M-31 4h5" stroke="#dff7ff" stroke-width="1.8" opacity=".7"/><rect x="-44" y="-12" width="11" height="22" rx="4" fill="url(#mrbrass)" stroke="#53300f" stroke-width="1.6"/><rect x="33" y="-12" width="11" height="22" rx="4" fill="url(#mrbrass)" stroke="#53300f" stroke-width="1.6"/><circle r="7" fill="url(#mrbrass)" stroke="#53300f" stroke-width="1.6"/><circle r="2.2" cx="-1.4" cy="-1.8" fill="#fff8d8"/></g></g>`
const iceArt=c=>`<g transform="translate(${cx(c%W)} ${cx(Math.floor(c/W))})"><path d="M-38-20-6-40 38-26 36 22 4 40-37 24Z" fill="#02101c" opacity=".45" transform="translate(3 6)"/><path d="M-38-20-6-40 38-26 5-6Z" fill="#eafaff"/><path d="M-38-20 5-6 4 40-37 24Z" fill="url(#mrice)"/><path d="M38-26 5-6 4 40 36 22Z" fill="#5fa9d2"/><path d="M-38-20 5-6 38-26M5-6 4 40" stroke="#fff" stroke-width="2.4" fill="none" opacity=".85"/><path d="M-28-4-18 8-24 18M16 10 25-2 23-12M-8 24 -2 16" stroke="#fff" stroke-width="2" fill="none" opacity=".55"/></g>`
const lampArt=y=>`<g transform="translate(-48 ${cx(y)})"><circle r="46" fill="url(#mrglow)" opacity=".75"/><path d="M-30-24H12L28-15V15L12 24H-30Z" fill="url(#mrbrass)" stroke="#53300f" stroke-width="2.4" stroke-linejoin="round"/><path d="M12-24V24M-18-24V24" stroke="#6b3f17" stroke-width="2"/><rect x="26" y="-17" width="10" height="34" rx="3" fill="url(#mrcopper)" stroke="#53300f" stroke-width="2"/><path d="M-3-17 1.4-5 14-4.6 4 3 7.6 15-3 8-13.6 15-10 3-20-4.6-7.4-5Z" fill="#fffbe2" stroke="#e59b2f" stroke-width="1.6"/></g>`
const scopeArt=y=>`<g transform="translate(648 ${cx(y)})" class="mr-scope"><circle r="50" fill="url(#mrteal)" class="mr-aura"/><path d="M4 18-10 46M10 18 26 46M7 18V44" stroke="#6b3f17" stroke-width="6" stroke-linecap="round"/><path d="M-40-25H-22V25H-40Z" fill="url(#mrbrass)" stroke="#53300f" stroke-width="2.4"/><path d="M-22-20H14V20H-22Z" fill="url(#mrsea)" stroke="#0a3a44" stroke-width="2.4"/><path d="M14-14H34V14H14Z" fill="url(#mrbrass)" stroke="#53300f" stroke-width="2.4"/><rect x="33" y="-9" width="11" height="18" rx="3" fill="url(#mrcopper)" stroke="#53300f" stroke-width="2"/><path d="M-22-13H14M-38-17H-24M16-8H32" stroke="#fff" stroke-width="3" opacity=".55"/><ellipse cx="-40" rx="6" ry="21" fill="#0a2438" stroke="#ffe9ad" stroke-width="2"/><ellipse class="mr-core" cx="-40" rx="5" ry="18" fill="#d9fff4"/></g>`
export function mount(root,api){
 const p=deal(api.seed);let now={...p.start},spin={},done=false,timer
 const reset=()=>{now={...p.start};for(const c in now)spin[c]=now[c]?45:-45};reset()
 root.innerHTML=`<style>${css}
 .mr-board{position:relative;flex:none;width:min(56vw,calc((100dvh - 250px)*1.5),500px)}
 .mr-board svg{display:block;width:100%}
 .mr-spots{position:absolute;inset:10px}
 .mr-spots button{position:absolute;width:${100/7.9}%;height:${100/5.24}%;border-radius:50%;background:none;border:0;padding:0}
 .mr-spots button:focus-visible{outline:3px solid #74fffc}
 .mr-turn{transition:transform .26s cubic-bezier(.3,.8,.4,1.2)}
 .mr-aura{opacity:0;transition:opacity .3s}.mr-core{opacity:.12;transition:opacity .3s}.mr-on .mr-aura{opacity:.9}.mr-on .mr-core{opacity:1}
 .mr-flow{stroke-dasharray:14 26;animation:mrFlow .8s linear infinite}@keyframes mrFlow{to{stroke-dashoffset:-40}}
 .mr-beam{animation:mrIn .32s}@keyframes mrIn{from{opacity:0}}
 .mr-lamps{display:flex;gap:7px;justify-content:center}.mr-lamps svg{width:34px;height:34px}
 .mr-won{box-shadow:0 0 0 3px #62ebda,0 0 34px #4dffc088,0 6px 14px #010d18b0}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.mr-board{width:min(100%,68vh,640px);padding:7px}.mr-spots{inset:7px}}
 @media(max-height:520px) and (orientation:landscape){.mr-board{width:min(58vw,calc((100dvh - 116px)*1.5));padding:6px}.mr-spots{inset:6px}.mr-side{max-width:min(31vw,220px)}}
 @media(prefers-reduced-motion:reduce){.mr-flow,.mr-beam{animation:none}.mr-turn{transition:none}}
 </style><div class="kt-wrap"><div class="kt-panel mr-board"><div class="kt-well"><svg viewBox="-95 -12 790 524" aria-hidden="true">${defs('mr')}
 <radialGradient id="mrsky" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#1d4c7c"/><stop offset=".7" stop-color="#0d2547"/><stop offset="1" stop-color="#081630"/></radialGradient>
 <rect x="-95" y="-12" width="790" height="524" fill="#0a1a30"/><rect width="600" height="500" rx="16" fill="url(#mrsky)" stroke="#d3a254" stroke-width="3"/>
 <g fill="none" stroke="#e9c27a" opacity=".2" stroke-width="1.6"><circle cx="300" cy="250" r="232"/><circle cx="300" cy="250" r="150"/><path d="M300 0 336 214 600 250 336 286 300 500 264 286 0 250 264 214Z"/></g>
 <path d="${Array.from({length:W-1},(_,i)=>`M${i*100+100} 8V492`).join('')}${Array.from({length:H-1},(_,i)=>`M8 ${i*100+100}H592`).join('')}" stroke="#7fb1d8" stroke-width="1.6" stroke-dasharray="2 8" opacity=".6" stroke-linecap="round"/>
 ${Array.from({length:26},(_,i)=>`<circle cx="${(i*173+31)%590+5}" cy="${(i*97+53)%490+5}" r="${1+i%3*.6}" fill="#dcefff" opacity=".6"/>`).join('')}
 ${p.gems.map(gemArt).join('')}${p.blocks.map(iceArt).join('')}${lampArt(p.from)}${scopeArt(p.to)}
 <g class="mr-light"></g>${Object.keys(p.start).map(c=>mirrorArt(+c)).join('')}<g class="mr-top"></g></svg></div>
 <div class="mr-spots">${Object.keys(p.start).map(c=>`<button data-c="${c}" style="left:${(c%W*100+95)/7.9}%;top:${(Math.floor(c/W)*100+12)/5.24}%"></button>`).join('')}</div></div>
 <div class="kt-side mr-side"><p>Tap the mirrors to bend the <strong>starlight</strong>. Light every crystal and end in the <b>telescope</b>.</p><div class="mr-lamps">${p.gems.map((c,i)=>`<svg viewBox="-40 -40 80 80" class="mr-tag" data-tag="${c}" style="--h:${hueOf[i]}" aria-hidden="true"><path d="${cut[i]}" fill="#30506e" stroke="#9fc3da" stroke-width="4" stroke-linejoin="round"/><path class="mr-core" d="${cut[i]}" fill="var(--h)" transform="scale(.86)"/></svg>`).join('')}</div><span class="kt-say" role="status"></span><button class="kt-btn" data-c="reset">${ui.reset}Reset</button></div></div>`
 const beam=root.querySelector('.mr-light'),top=root.querySelector('.mr-top'),say=root.querySelector('.kt-say'),board=root.querySelector('.mr-board'),spots=[...root.querySelectorAll('.mr-spots button')]
 let seen=0
 function paint(quiet){
  const t=trace(p,now),q=t.pts.map(([x,y],i)=>i?[Math.max(0,Math.min(600,cx(x))),Math.max(0,Math.min(500,cx(y)))]:[-14,cx(y)]);if(t.home)q[q.length-1]=[606,cx(p.to)]
  const d='M'+q.map(a=>a.join(' ')).join('L'),[ex,ey]=q[q.length-1]
  beam.innerHTML=`<g class="mr-beam" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="${d}" stroke="#58ffd8" stroke-width="20" opacity=".22"/><path d="${d}" stroke="#a5fff0" stroke-width="9" opacity=".75"/><path d="${d}" stroke="#fff" stroke-width="4"/>${t.home?'':`<circle cx="${ex}" cy="${ey}" r="15" fill="url(#mrteal)" stroke="none"/>`}</g>`
  top.innerHTML=`<path class="mr-flow" d="${d}" fill="none" stroke="#fffdf0" stroke-width="5" stroke-linecap="round" opacity=".8"/>`
  for(const c in now)root.querySelector(`[data-m="${c}"]`).style.transform=`rotate(${spin[c]}deg)`
  spots.forEach(b=>b.setAttribute('aria-label','Mirror in '+where(+b.dataset.c)+', leaning '+(now[b.dataset.c]?'left':'right')))
  root.querySelectorAll('[data-gem]').forEach(e=>e.classList.toggle('mr-on',t.lit.has(+e.dataset.gem)));root.querySelectorAll('[data-tag]').forEach(e=>e.classList.toggle('mr-on',t.lit.has(+e.dataset.tag)))
  root.querySelector('.mr-scope').classList.toggle('mr-on',t.home)
  const n=t.lit.size,all=p.gems.length;if(!quiet)api.fx(n>seen?'spark':'clink');seen=n
  say.textContent=n===all&&t.home?'The telescope drinks the light!':t.home?'The telescope is lit, but '+(all-n)+(all-n===1?' crystal is':' crystals are')+' dark.':n===all?'All crystals glow. Now reach the telescope.':n+' of '+all+' crystals glow.'
  if(n===all&&t.home&&!done){done=true;board.classList.add('mr-won');timer=setTimeout(()=>api.solve(),380)}
 }
 const press=e=>{
  const b=e.target.closest('[data-c]');if(!b||done)return
  if(b.dataset.c==='reset'){reset();api.fx('gear');paint(true);return}
  const c=b.dataset.c;now[c]^=1;spin[c]+=90;paint()
 }
 root.addEventListener('click',press);paint(true)
 return ()=>{clearTimeout(timer);root.removeEventListener('click',press)}
}
