// The Great Clock. Three hands, and four linked lines on the sundial that fit only one hour.
import {rng,drag,css,ui,defs} from '../kit.js'
const who=['Sun','Moon','Star'],small=['one','two','three','four','five']
const made=new Map()
function plan(seed){
 if(made.has(seed))return made.get(seed)
 const r=rng(seed*37+3),list=[]
 const add=(k,test,t)=>list.push({k,test,t})
 for(let a=0;a<3;a++){
  add('odd',v=>v[a]%2===1,`The ${who[a]} points to an odd number.`);add('odd',v=>v[a]%2===0,`The ${who[a]} points to an even number.`)
  add('most',v=>v[a]>v[(a+1)%3]&&v[a]>v[(a+2)%3],`The ${who[a]} has the biggest number.`);add('most',v=>v[a]<v[(a+1)%3]&&v[a]<v[(a+2)%3],`The ${who[a]} has the smallest number.`)
  add('mid',v=>v[a]*2===v[(a+1)%3]+v[(a+2)%3],`The ${who[a]}’s number is exactly halfway between the other two numbers.`)
  for(let b=0;b<3;b++){
   if(a===b)continue
   add('times',v=>v[a]===2*v[b],`The ${who[a]}’s number is double the ${who[b]}’s.`);add('times',v=>v[a]===3*v[b],`The ${who[a]}’s number is three times the ${who[b]}’s.`)
   for(let n=2;n<6;n++){add('more',v=>v[a]===v[b]+n,`The ${who[a]}’s number is ${small[n-1]} more than the ${who[b]}’s.`);add('step',v=>(v[a]-v[b]+12)%12===n,`Go ${small[n-1]} hours clockwise from the ${who[b]} and you find the ${who[a]}.`)}
   if(a<b){
    add('across',v=>Math.abs(v[a]-v[b])===6,`The ${who[a]} and the ${who[b]} stand straight across from each other.`)
    for(let n=6;n<22;n++)add('sum',v=>v[a]+v[b]===n,`The ${who[a]} and the ${who[b]} add up to ${n}.`)
   }
  }
 }
 for(let n=10;n<32;n++)add('all',v=>v[0]+v[1]+v[2]===n,`All three numbers add up to ${n}.`)
 let p
 for(;;){
  const v=r.shuffle([1,2,3,4,5,6,7,8,9,10,11,12]).slice(0,3);if(v.join()==='12,4,8')continue
  const pool=r.shuffle(list.filter(c=>c.test(v))),set=[]
  for(const c of pool){if(set.length<4&&!set.some(s=>s.k===c.k))set.push(c)}
  const kinds=set.map(c=>c.k);if(set.length<4||(kinds.includes('sum')&&kinds.includes('more'))||!['times','across','step','mid','all'].some(k=>kinds.includes(k)))continue
  const n=[0,0,0,0,0]
  for(let i=0;i<1728;i++){
   const q=[1+i%12,1+Math.floor(i/12)%12,1+Math.floor(i/144)],bad=set.reduce((m,c,j)=>c.test(q)?m:m<0?j:9,-1)
   if(bad<0)n[4]++;else if(bad<9)n[bad]++
  }
  // one hour fits all four lines, and no line can be left out
  if(n[4]===1&&n.slice(0,4).every(k=>k>0)){p={v,set};break}
 }
 if(made.size>40)made.clear();made.set(seed,p);return p
}
export const answer=seed=>plan(seed).v
export function hints(seed){
 const {v,set}=plan(seed),easy=set.findIndex(c=>['sum','times','across','more','step'].includes(c.k))
 return ['The four lines are carved on the sundial. Open it with the clue button. Every line is about the numbers the hands point to.',
  'Begin with line '+(easy+1)+' and write down every pair that fits. Then cross out pairs with the other lines. One more step: the Moon belongs on '+v[1]+'.',
  'Set the Sun hand to '+v[0]+', the Moon hand to '+v[1]+' and the Star hand to '+v[2]+'. Then press Ring.']
}
const sign=[
 (s=1)=>`<g transform="scale(${s})"><path d="${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4,f=(q,b)=>(q*Math.sin(b)).toFixed(1)+' '+(-q*Math.cos(b)).toFixed(1);return `M${f(8.5,a-.24)}L${f(15,a)}L${f(8.5,a+.24)}`}).join('')}" fill="#ffc64a" stroke="#8a5216" stroke-width="1"/><circle r="8.6" fill="#ffdf7d" stroke="#8a5216" stroke-width="1.4"/><path d="M-5 -2A5.5 5.5 0 0 1 0 -5.6" stroke="#fffbe6" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>`,
 (s=1)=>`<g transform="scale(${s})"><path d="M5 -12.5A13 13 0 1 0 12 7.5A10.5 10.5 0 0 1 5 -12.5Z" fill="#eef6ff" stroke="#5a708e" stroke-width="1.4" stroke-linejoin="round"/><path d="M-8.6 -3A9.6 9.6 0 0 0 -3 8.4" stroke="#b6cbe4" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>`,
 (s=1)=>`<g transform="scale(${s})"><path d="M0 -14L3.4 -4.4L13.4 -4.4L5.4 1.8L8.4 11.6L0 5.8L-8.4 11.6L-5.4 1.8L-13.4 -4.4L-3.4 -4.4Z" fill="#6ff3e2" stroke="#0f6a6c" stroke-width="1.5" stroke-linejoin="round"/><path d="M0 -9.5L2 -3" stroke="#e8fffb" stroke-width="1.8" stroke-linecap="round"/></g>`]
const icon=(k,w)=>`<svg viewBox="-16 -16 32 32" width="${w}" height="${w}" aria-hidden="true">${sign[k]()}</svg>`
export function clue(seed){
 const {set}=plan(seed)
 const rich=t=>t.replace(/Sun|Moon|Star/g,m=>`<span style="white-space:nowrap"><b style="color:#6d2f0c">${m}</b><span style="display:inline-block;vertical-align:-.22em;margin-left:.12em">${icon(who.indexOf(m),20)}</span></span>`)
 return `<div style="padding:11px 16px 12px;border-radius:20px;background:radial-gradient(ellipse at 50% -30%,#ffe9b4,#d99f4e 62%,#a56a2c);box-shadow:inset 0 0 0 3px #7a4a1c,inset 0 0 0 6px #f3cd84;color:#3a2009;text-align:left"><div style="text-align:center;font:700 1.12rem Lora,serif;margin-bottom:6px">Where the three hands met the First Light</div><ol style="list-style:none;margin:0;padding:0;display:grid;gap:5px">${set.map((c,i)=>`<li style="display:flex;gap:9px;align-items:center;font:800 1rem/1.24 Nunito,sans-serif;background:#fff3d180;border-radius:10px;padding:5px 9px"><span style="flex:none;width:23px;height:23px;border-radius:50%;background:#7a4518;color:#ffe9b8;display:grid;place-items:center;font-size:.92rem">${i+1}</span><span>${rich(c.t)}</span></li>`).join('')}</ol></div>`
}
const pol=(r,a)=>[(r*Math.sin(a)).toFixed(1),(-r*Math.cos(a)).toFixed(1)].join(' '),T=Math.PI/6
const hands=[
 `<path d="M-6 22L-4.2 -66L0 -78L4.2 -66L6 22Q0 30 -6 22Z" fill="url(#gcgold)" stroke="#6d4012" stroke-width="1.5"/><path d="M-1.6 14L-1.2 -62" stroke="#fff6cc" stroke-width="1.5"/><g transform="translate(0 -75)">${sign[0](1.12)}</g>`,
 `<path d="M-6 20L-4.4 -44L0 -54L4.4 -44L6 20Q0 28 -6 20Z" fill="url(#gcsteel)" stroke="#3c5068" stroke-width="1.5"/><path d="M-1.6 12L-1.3 -42" stroke="#fff" stroke-width="1.5"/><g transform="translate(0 -55)">${sign[1](1.02)}</g>`,
 `<path d="M-6 18L-4.6 -24L0 -32L4.6 -24L6 18Q0 26 -6 18Z" fill="url(#gcsea)" stroke="#0b4f58" stroke-width="1.5"/><path d="M-1.6 10L-1.3 -22" stroke="#e9fffb" stroke-width="1.5"/><g transform="translate(0 -35)">${sign[2](1)}</g>`]
export function mount(root,api){
 const {v,set}=plan(api.seed),calm=matchMedia('(prefers-reduced-motion:reduce)').matches
 let now=[12,4,8],turn=[0,120,240],sel=0,done=false,wait
 root.innerHTML=`<style>${css}
 .gc-w{flex:none;width:min(46vw,58vh,430px)}
 .gc-w svg{display:block;width:100%;overflow:visible;cursor:pointer;user-select:none;-webkit-user-select:none;filter:drop-shadow(0 8px 14px #010d18b0)}
 .gc-h{transition:transform .32s cubic-bezier(.3,1.25,.5,1);opacity:.93}
 .gc-h .gc-halo{opacity:0;transition:opacity .2s}.gc-h.on .gc-halo{opacity:.95}
 .gc-n{font:700 21px Lora,Georgia,serif;fill:#ffe7ae;text-anchor:middle;dominant-baseline:central}
 .gc-chips{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
 .gc-chips .kt-key{display:grid;justify-items:center;gap:0;padding:6px 8px 4px;min-width:72px;font:900 14px Nunito,sans-serif}
 .gc-chips .kt-key b{font:700 25px/1.1 Lora,serif;color:#fff3cf}
 .gc-chips .kt-key.on{border-color:#7ff6ea;background:radial-gradient(ellipse at 50% 0,#3b8b95,#103c4c 80%);box-shadow:0 0 12px #5ff0dc88,inset 0 1px #fff5}
 .gc-face{transition:filter .6s}.gc-rays{opacity:0;transition:opacity .8s}
 .gc-won .gc-rays{opacity:1}.gc-won .gc-face{filter:brightness(1.35)}.gc-won .gc-h{transition:transform 1.1s cubic-bezier(.35,.1,.3,1)}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.gc-w{width:min(94%,48vh,520px)}}
 @media(max-height:520px) and (orientation:landscape){.gc-w{width:min(44vw,calc(100dvh - 112px))}.gc-chips .kt-key{padding:4px 6px 3px;min-width:70px}.gc-side{gap:9px!important}}
 @media(prefers-reduced-motion:reduce){.gc-h,.gc-won .gc-h{transition:none}}
 </style><div class="kt-wrap"><div class="gc-w"><svg viewBox="-150 -150 300 300" role="group" aria-label="The great clock">${defs('gc')}
 <defs><linearGradient id="gcgold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe9a4"/><stop offset=".5" stop-color="#f0b03c"/><stop offset="1" stop-color="#a8681c"/></linearGradient><radialGradient id="gcblue" cy=".42"><stop offset="0" stop-color="#3f78d8"/><stop offset=".5" stop-color="#1f489f"/><stop offset="1" stop-color="#0c1d58"/></radialGradient><radialGradient id="gcray"><stop offset="0" stop-color="#fff6cf"/><stop offset=".55" stop-color="#ffd76a" stop-opacity=".75"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient></defs>
 <g class="gc-rays"><circle r="190" fill="url(#gcray)"/></g>
 <path d="${Array.from({length:36},(_,i)=>{const a=i*Math.PI/18;return `${i?'L':'M'}${pol(139,a-.052)}L${pol(148,a-.035)}L${pol(148,a+.035)}L${pol(139,a+.052)}`}).join('')}Z" fill="#a8692b" stroke="#4d2c10" stroke-width="1.4"/>
 <circle r="140" fill="url(#gcbrass)" stroke="#5a3413" stroke-width="1.6"/><circle r="133" fill="none" stroke="#7a4b1d" stroke-width="1.5"/><circle r="126" fill="#3b2110"/>${Array.from({length:24},(_,i)=>`<circle cx="${pol(136.6,i*Math.PI/12+.13).split(' ')[0]}" cy="${pol(136.6,i*Math.PI/12+.13).split(' ')[1]}" r="2.3" fill="#fff0bf" stroke="#7a4b1d" stroke-width=".8"/>`).join('')}
 <g class="gc-face"><circle r="124" fill="url(#gcblue)"/><g stroke="#7fa8f0" stroke-opacity=".28" stroke-width="1">${Array.from({length:24},(_,i)=>`<path d="M${pol(34,i*Math.PI/12)}L${pol(i%2?82:90,i*Math.PI/12)}"/>`).join('')}</g><circle r="90" fill="none" stroke="#e8b85e" stroke-width="1.4"/><circle r="93.5" fill="none" stroke="#e8b85e" stroke-width=".7"/><circle r="121" fill="none" stroke="#e8b85e" stroke-width="2"/>
 ${Array.from({length:60},(_,i)=>`<path d="M${pol(i%5?117:114,i*Math.PI/30)}L${pol(121,i*Math.PI/30)}" stroke="#f3cd7c" stroke-width="${i%5?1:2.4}"/>`).join('')}
 ${[[-52,-44,1.6],[-34,-62,1],[-60,-16,1.1],[48,-50,1.2],[64,-22,1.7],[30,-68,.9],[-58,36,1.3],[-30,60,1.6],[24,64,1.1],[60,40,1.4],[44,58,.9],[-70,10,.9]].map(([x,y,q])=>`<path d="M${x} ${y-3.4*q}L${x+q} ${y-q}L${x+3.4*q} ${y}L${x+q} ${y+q}L${x} ${y+3.4*q}L${x-q} ${y+q}L${x-3.4*q} ${y}L${x-q} ${y-q}Z" fill="#dcebff" opacity=".8"/>`).join('')}
 <path d="${Array.from({length:12},(_,i)=>`${i?'L':'M'}${pol(33,i*T)}L${pol(18,i*T+T/2)}`).join('')}Z" fill="url(#gcbrass)" stroke="#6d4012" stroke-width="1"/>
 ${Array.from({length:12},(_,i)=>{const [x,y]=pol(105.5,(i+1)*T).split(' ');return `<circle cx="${x}" cy="${y}" r="14.4" fill="#0b1b52" stroke="#d6a04a" stroke-width="1.3" data-n="${i+1}"/><text class="gc-n" x="${x}" y="${+y+1}" pointer-events="none">${i+1}</text>`}).join('')}</g>
 ${hands.map((h,k)=>`<g class="gc-h" data-h="${k}"><g class="gc-halo" fill="none" stroke="#fffce0" stroke-width="5" stroke-linejoin="round" stroke-opacity=".6"><path d="M-6 20L-4.4 ${[-62,-42,-22][k]}M6 20L4.4 ${[-62,-42,-22][k]}"/><circle cy="${[-75,-55,-35][k]}" r="18"/></g>${h}</g>`).join('')}
 <circle r="10" fill="url(#gcbrass)" stroke="#5a3413" stroke-width="1.5"/><circle r="4.4" fill="#fff4c9"/></svg></div>
 <div class="kt-side gc-side"><p>Set the <b>three hands</b> the way the <strong>sundial</strong> tells you. Then ring the clock.</p>
 <div class="gc-chips" role="group" aria-label="Choose a hand">${who.map((w,k)=>`<button class="kt-key" data-k="${k}">${icon(k,26)}<b></b>${w}</button>`).join('')}</div>
 <div class="kt-row"><button class="kt-key" data-d="-1" aria-label="One hour back">${ui.left}</button><button class="kt-btn gold" data-ring>Ring</button><button class="kt-key" data-d="1" aria-label="One hour on">${ui.right}</button></div><span class="kt-say" role="status"></span></div></div>`
 const g=s=>root.querySelector(s),svg=g('.gc-w svg'),say=g('.kt-say'),chips=[...root.querySelectorAll('[data-k]')],hs=[...root.querySelectorAll('.gc-h')]
 const draw=()=>{hs.forEach((h,k)=>{h.style.transform=`rotate(${turn[k]}deg)`;h.classList.toggle('on',k===sel&&!done)});chips.forEach((c,k)=>{c.classList.toggle('on',k===sel);c.setAttribute('aria-pressed',k===sel);c.querySelector('b').textContent=now[k];c.setAttribute('aria-label',who[k]+' hand, at '+now[k])})}
 const set1=n=>{if(n===now[sel])return;let d=(n-now[sel]+12)%12;if(d>6)d-=12;turn[sel]+=d*30;now[sel]=n;say.textContent='';api.fx('gear');draw()}
 const at=(x,y)=>{const b=svg.getBoundingClientRect(),k=300/b.width;return [x*k-150,y*k-150]}
 const aim=(x,y)=>{if(Math.hypot(x,y)<14)return;const n=Math.round(Math.atan2(x,-y)/T);set1((n+11)%12+1)}
 let grab=false
 const off=drag(svg,{
  start(x,y){
   if(done)return false
   const [a,b]=at(x,y);let hit=-1,m=20
   hs.forEach((h,k)=>{const t=turn[k]*Math.PI/180,l=[75,55,35][k],d=Math.hypot(a-l*Math.sin(t),b+l*Math.cos(t));if(d<m){m=d;hit=k}})
   grab=hit>=0;if(grab){if(sel!==hit){sel=hit;api.fx('tap');draw()}}else aim(a,b)
  },
  move(x,y){if(!done)aim(...at(x,y))}
 })
 const click=e=>{
  if(done)return
  const k=e.target.closest('[data-k]'),d=e.target.closest('[data-d]')
  if(k){sel=+k.dataset.k;api.fx('tap');draw()}
  else if(d)set1((now[sel]+ +d.dataset.d+11)%12+1)
  else if(e.target.closest('[data-ring]')){
   if(now.every((n,i)=>n===v[i])){
    done=true;g('.kt-wrap').classList.add('gc-won');turn=turn.map((t,i)=>t+360*(i===1?-1:1));draw();say.textContent='The great clock strikes!';api.fx('bell');wait=setTimeout(()=>api.solve(),calm?300:1250)
   }else{
    const n=set.filter(c=>c.test(now)).length;api.fx('error');say.textContent=(n?n+' of the 4 lines '+(n>1?'come':'comes')+' true.':'No line comes true yet.');const w=g('.gc-w');w.classList.remove('kt-shake');void w.offsetWidth;w.classList.add('kt-shake')
   }
  }
 }
 root.addEventListener('click',click);draw()
 return ()=>{off();clearTimeout(wait);root.removeEventListener('click',click)}
}
