// Sort the glowing liquids. Pour the top colour onto the same colour or into an empty vial until each vial holds one kind.
import {rng,css,ui,defs} from '../kit.js'
const V=7,K=5,CAP=4
// name, glow, deep tone, mark
const inks=[['rose','#ff6fb1','#a81f66','<path d="M0 6.500C-9 0-6.500-7 0-3 6.500-7 9 0 0 6.500Z"/>'],['gold','#ffd04a','#b06f0c','<path d="M0-7.500L2.200-2.400 7.700-2 3.500 1.700 4.800 7 0 4.200-4.800 7-3.500 1.700-7.700-2-2.200-2.400Z"/>'],['sea','#3fe6d8','#0b7280','<path d="M-8 2q4-7 8 0t8 0M-8-3q4-7 8 0t8 0" fill="none" stroke-width="2.600"/>'],['violet','#a07bff','#4a24a8','<path d="M0-7L6.500 0 0 7-6.500 0Z"/>'],['leaf','#8be356','#2c7a24','<circle r="5" fill="none" stroke-width="3"/>']]
const topOf=v=>{const c=v.at(-1);let n=0;for(let i=v.length-1;i>=0&&v[i]===c;i--)n++;return [c,n]}
const fits=(s,a,b)=>a!==b&&s[a].length>0&&s[b].length<CAP&&(!s[b].length||s[b].at(-1)===s[a].at(-1))
const pour=(s,a,b)=>{const [,n]=topOf(s[a]),k=Math.min(n,CAP-s[b].length);return s.map((v,i)=>i===a?v.slice(0,v.length-k):i===b?[...v,...Array(k).fill(s[a].at(-1))]:v)}
const pure=v=>v.length===CAP&&v.every(c=>c===v[0]),won=s=>s.every(v=>!v.length||pure(v))
// every change of colour inside a vial costs at least one pour
const left=s=>s.reduce((n,v)=>{for(let i=1;i<v.length;i++)n+=v[i]!==v[i-1];return n},0)+s.reduce((m,v)=>{if(v.length)m[v[0]]=(m[v[0]]||0)+1;return m},[]).reduce((n,c)=>n+(c>1?c-1:0),0)
const key=s=>s.map(v=>v.join('')).sort().join('|')
function solveIt(start,limit){
 const lanes=[[[start,null,0]]],seen=new Set([key(start)]);let looked=0
 for(let f=0;f<lanes.length||f<60;f++){
  const lane=lanes[f];if(!lane)continue
  while(lane.length){
   const node=lane.pop(),[s,,g]=node;if(won(s)){const path=[];for(let n=node;n[1];n=n[1])path.push(n[3]);return path.reverse()}
   if(++looked>limit)return null
   for(let a=0;a<V;a++){
    if(!s[a].length||pure(s[a]))continue
    const one=topOf(s[a])[1]===s[a].length;let empty=false
    for(let b=0;b<V;b++){
     if(!fits(s,a,b))continue
     if(!s[b].length){if(one||empty)continue;empty=true}
     const t=pour(s,a,b),k=key(t);if(seen.has(k))continue;seen.add(k)
     const h=g+1+left(t)*2;(lanes[h]||(lanes[h]=[])).push([t,node,g+1,[a,b]]);if(h<f)f=h-1
    }
   }
   if(f<0||lanes[f]!==lane)break
  }
 }
 return null
}
const memo=new Map()
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*67+13)
 for(;;){
  const all=r.shuffle(Array.from({length:K*CAP},(_,i)=>i%K)),start=Array.from({length:V},(_,i)=>i<K?all.slice(i*CAP,i*CAP+CAP):[])
  if(start.some(pure)||left(start)<14)continue
  const path=solveIt(start,900);if(!path||path.length<11||path.length>17)continue
  const p={start,path,dye:r.shuffle([0,1,2,3,4])};memo.set(seed,p);return p
 }
}
export const answer=seed=>plan(seed).path
export function hints(seed){
 const {start,path,dye}=plan(seed),name=c=>inks[dye[c]][0],[a,b]=path[0]
 return ['Only the top liquid pours. It needs an empty vial or the same mark on top. Try to empty one vial early, because an empty vial helps the most.',
  'Start by pouring the '+name(start[a].at(-1))+' from vial '+(a+1)+' into vial '+(b+1)+'. Then look for more '+name(start[a].at(-1))+'.',
  'Reset first. Vials are numbered from the left. Pour '+path.map(([x,y])=>(x+1)+' into '+(y+1)).join(', ')+'.']
}
export function mount(root,api){
 const {start,dye}=plan(api.seed);let now=start.map(v=>[...v]),past=[],held=-1,done=false
 const mark=c=>{const [,,d,m]=inks[dye[c]];return `<svg viewBox="-10 -10 20 20" aria-hidden="true"><g fill="${d}" stroke="${d}" stroke-width="1.200" stroke-linejoin="round" stroke-linecap="round">${m}</g></svg>`}
 root.innerHTML=`<style>${css}
 .vl-board{position:relative;width:min(57vw,82vh,590px);flex:none;padding:0 1.500%}
 .vl-row{position:relative;display:grid;grid-template-columns:repeat(7,1fr);gap:2.200%;z-index:1;padding:26px 3.200% 0}
 .vl-row button{position:relative;min-width:0;height:min(40vh,300px);padding:0;border:0;background:none;cursor:pointer;transition:transform .22s cubic-bezier(.3,1.500,.5,1);border-radius:10px 10px 30px 30px}
 .vl-row button:focus-visible{outline:3px solid #74fffc;outline-offset:3px}
 .vl-row .up{transform:translateY(-15px)}.vl-row .up .vl-g{box-shadow:inset 7px 0 6px -4px #ffffff66,inset -6px 0 8px -4px #0007,0 0 16px #ffe08acc;border-color:#ffe6a0}
 .vl-g{position:absolute;inset:0;border:2.500px solid #cdf6f5;border-top:0;border-radius:4px 4px 28px 28px;overflow:hidden;background:linear-gradient(90deg,#0c3547d0,#0a2434a0 55%,#0f3d50d0);box-shadow:inset 7px 0 6px -4px #ffffff55,inset -6px 0 8px -4px #0007}
 .vl-g:after{content:'';position:absolute;left:14%;top:5%;bottom:12%;width:11%;border-radius:9px;background:linear-gradient(#ffffffb0,#ffffff30);pointer-events:none}
 .vl-lip{position:absolute;left:-7%;right:-7%;top:-6px;height:12px;border-radius:7px;background:linear-gradient(#ffffff,#bfeef0 40%,#7fb8c4);box-shadow:0 2px 4px #0008;opacity:.92;z-index:2}
 .vl-l{position:absolute;left:0;right:0;height:24%;display:grid;place-items:center;transition:bottom .28s,height .28s,opacity .28s;box-shadow:inset 0 3px 0 #ffffff70,inset 0 -9px 12px -5px #0005}
 .vl-l.same{box-shadow:inset 0 -9px 12px -5px #0003}
 .vl-l svg{width:min(56%,27px);opacity:.9}.vl-l.in{animation:vlIn .3s ease-out}@keyframes vlIn{from{transform:translateY(-22px);opacity:0}}
 .vl-cork{position:absolute;left:4%;right:4%;top:-20px;height:24px;border-radius:6px 6px 4px 4px;background:linear-gradient(90deg,#7a4a22,#d99f5c 40%,#a86a34 80%,#6b3f1c);box-shadow:inset 0 2px #ffe0a8a0,0 2px 4px #0009;opacity:0;transform:translateY(-16px);transition:.35s;z-index:3}
 .vl-row .pure .vl-cork{opacity:1;transform:none}.vl-row .pure .vl-g{box-shadow:inset 7px 0 6px -4px #ffffff66,0 0 18px var(--c)}
 .vl-no{position:absolute;left:0;right:0;bottom:-29px;text-align:center;font:900 16px/22px Nunito,sans-serif;color:#3b210d;z-index:4}
 .vl-rack{position:relative;height:34px;margin-top:-9px;border-radius:10px;background:linear-gradient(#fff1bd,#f0bd62 18%,#b47631 50%,#e2a950 78%,#7b4a1d);border:1.500px solid #4e2c12;box-shadow:0 5px 10px #000a;z-index:0}
 .vl-bar{position:absolute;left:0;right:0;top:calc(26px + min(17vh,128px));height:15px;border-radius:7px;background:linear-gradient(#fff1bd,#e8b257 25%,#a5692c 60%,#6b3f18);border:1.500px solid #4e2c12;z-index:2;pointer-events:none;opacity:.96}
 .vl-post{position:absolute;top:8px;bottom:12px;width:13px;border-radius:7px 7px 0 0;background:linear-gradient(90deg,#7b4a1d,#ffe9a8 35%,#c08238 70%,#5f3616);border:1px solid #4e2c12;z-index:0}.vl-post:before{content:'';position:absolute;left:-4px;top:-9px;width:19px;height:19px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fffbe0,#f0bd62 45%,#8a5422)}
 .vl-won .vl-g{animation:vlJoy 1s ease-in-out infinite alternate}@keyframes vlJoy{to{filter:brightness(1.350)}}
 @media(max-height:520px) and (orientation:landscape){.vl-board{width:min(56vw,460px)}.vl-row{padding-top:22px}.vl-row button{height:calc(100dvh - 186px)}.vl-bar{display:none}}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.vl-board{width:min(100%,590px)}.vl-row button{height:min(33vh,310px)}.vl-bar{top:calc(26px + min(14vh,130px))}}
 @media(prefers-reduced-motion:reduce){.vl-l.in,.vl-won .vl-g{animation:none}}
 </style><div class="kt-wrap"><div class="vl-board"><i class="vl-post" style="left:0"></i><i class="vl-post" style="right:0"></i><div class="vl-row">${now.map((_,i)=>`<button data-v="${i}"><i class="vl-lip"></i><i class="vl-cork"></i><span class="vl-g"></span><b class="vl-no">${i+1}</b></button>`).join('')}</div><div class="vl-rack"></div></div>
 <div class="kt-side"><p>Sort the glow so every vial holds <strong>one kind</strong>. Pour onto the same mark, or into an empty vial.</p><span class="kt-say" role="status"></span><div class="kt-row"><button class="kt-btn" data-undo>${ui.undo}Undo</button><button class="kt-btn" data-reset aria-label="Reset">${ui.reset}</button></div></div></div>`
 const $=q=>root.querySelector(q),say=$('.kt-say'),tubes=[...root.querySelectorAll('[data-v]')],undo=$('[data-undo]')
 const paint=(fresh=-1,n=0)=>{
  now.forEach((v,i)=>{
   const b=tubes[i],g=b.querySelector('.vl-g');b.classList.toggle('up',i===held);b.classList.toggle('pure',pure(v));if(pure(v))b.style.setProperty('--c',inks[dye[v[0]]][1])
   g.innerHTML=v.map((c,k)=>`<span class="vl-l${v[k+1]===c?' same':''}${i===fresh&&k>=v.length-n?' in':''}" style="bottom:${k*24}%;background:linear-gradient(90deg,${inks[dye[c]][2]}66,#0000 30%,#0000 70%,${inks[dye[c]][2]}77),${inks[dye[c]][1]}">${mark(c)}</span>`).join('')
   b.setAttribute('aria-label','Vial '+(i+1)+': '+(v.length?v.map(c=>inks[dye[c]][0]).reverse().join(', ')+' from the top':'empty'))
  })
  undo.disabled=!past.length||done
 }
 const talk=()=>{
  const any=now.some((v,a)=>!pure(v)&&now.some((w,b)=>fits(now,a,b)&&!(w.length===0&&topOf(v)[1]===v.length)))
  const n=now.filter(pure).length;say.textContent=done?'Every glow has a home!':held>=0?'Now tap where it should go.':!any?'No pour helps now. Undo a few steps.':n?n+' of '+K+' vials sorted':'Tap a vial to lift it.'
 }
 const click=e=>{
  if(done)return
  if(e.target.closest('[data-reset]')){now=start.map(v=>[...v]);past=[];held=-1;paint();talk();api.fx('paper');return}
  if(e.target.closest('[data-undo]')){if(past.length){now=past.pop();held=-1;paint();talk();api.fx('click')}return}
  const b=e.target.closest('[data-v]');if(!b)return
  const i=+b.dataset.v
  if(held<0){if(!now[i].length){say.textContent='That vial is empty.';return}if(pure(now[i])){say.textContent='That one is already sorted.';return}held=i;api.fx('clink');paint();talk();return}
  if(i===held){held=-1;paint();talk();api.fx('tap');return}
  if(!fits(now,held,i)){const full=now[i].length===CAP;if(now[i].length&&!pure(now[i])){held=i;api.fx('clink');paint();say.textContent=full?'That one was full. Lifted it instead.':'Those marks differ. Lifted this one instead.'}else{api.fx('error');say.textContent='That vial is full.'}return}
  const n=Math.min(topOf(now[held])[1],CAP-now[i].length);past.push(now);now=pour(now,held,i);held=-1;done=won(now);api.fx(done?'spark':'water');paint(i,n);talk()
  if(done){root.querySelector('.vl-board').classList.add('vl-won');api.solve()}
 }
 paint();talk();root.addEventListener('click',click)
 return ()=>root.removeEventListener('click',click)
}
