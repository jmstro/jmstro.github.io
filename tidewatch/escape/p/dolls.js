// Nesting dolls in a mixed row. A tap turns that doll and all dolls on its left round together.
import {rng,css,defs,ui} from '../kit.js'
const N=6,sorted='012345'
const flip=(s,k)=>[...s.slice(0,k+1)].reverse().join('')+s.slice(k+1)
let dist
function table(){
 if(dist)return dist
 dist=new Map([[sorted,0]]);let edge=[sorted]
 while(edge.length){const next=[];for(const s of edge)for(let k=1;k<N;k++){const t=flip(s,k);if(!dist.has(t)){dist.set(t,dist.get(s)+1);next.push(t)}}edge=next}
 return dist
}
function plan(seed){
 const d=table(),r=rng(seed*19+7);let s;do s=r.shuffle([0,1,2,3,4,5]).join('');while(d.get(s)<5||d.get(s)>6)
 const taps=[];let t=s;while(d.get(t)){for(let k=N-1;k>0;k--){const u=flip(t,k);if(d.get(u)<d.get(t)){taps.push(k);t=u;break}}}
 return {row:s,taps}
}
export const answer=seed=>plan(seed).taps
export function hints(seed){
 const {taps}=plan(seed)
 return ['A tap turns the doll you touch and every doll to its left. Dolls on the right stay where they are. So finish the right end first.',
 'A sure way: tap the biggest doll that is out of place, so it moves to the left end. Then tap the place where it belongs, and it lands there. Do the same with the next biggest.',
 `Press Reset first. Count the places from the left, 1 to 6. Tap the doll at place ${taps.map(k=>k+1).join(', then ')}.`]
}
const coat=[['#ffd66b','#d9921f','#8a4c10','#b3302c'],['#8fe0c4','#2b9c86','#0f5550','#f0b43c'],['#ff9d8a','#d8432f','#7e1a18','#f2c14e'],['#9cc9ff','#3a78cf','#173f82','#e2574a'],['#d7aaf5','#8d4fb8','#4a2270','#4fc0a8'],['#ffb27a','#e06a24','#84330d','#3f7fd0']]
const flowers=[[[50,120]],[[39,120],[61,120]],[[50,107],[38,127],[62,127]],[[39,108],[61,108],[39,131],[61,131]],[[50,120],[36,106],[64,106],[36,134],[64,134]],[[38,103],[62,103],[36,120],[64,120],[38,137],[62,137]]]
const bloom=(x,y,c)=>`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<circle cy="-4.6" r="3.9" fill="${c}" stroke="#0003" stroke-width=".6" transform="rotate(${a})"/>`).join('')}<circle r="3.2" fill="#ffd257" stroke="#8a4c10" stroke-width=".7"/></g>`
const shape='M50 4C73 4 83 21 82 41 81 55 76 60 79 70 89 82 95 101 93 123 92 141 87 152 80 156H20C13 152 8 141 7 123 5 101 11 82 21 70 24 60 19 55 18 41 17 21 27 4 50 4Z'
const doll=k=>{const [a,b,c,s]=coat[k];return `<svg viewBox="0 0 100 162" aria-hidden="true"><defs><linearGradient id="doB${k}"><stop stop-color="${c}"/><stop offset=".22" stop-color="${b}"/><stop offset=".42" stop-color="${a}"/><stop offset=".68" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient><clipPath id="doClip${k}"><path d="${shape}"/></clipPath></defs>
<ellipse cx="50" cy="156" rx="37" ry="5.5" fill="#0007"/><path d="${shape}" fill="url(#doB${k})" stroke="#20100c" stroke-width="2"/>
<g clip-path="url(#doClip${k})"><path d="M0 0H100V66Q76 78 50 78T0 66Z" fill="${s}"/><path d="M0 0H100V66Q76 78 50 78T0 66Z" fill="url(#doShade)"/><path d="M6 146H94V162H6Z" fill="url(#dobrass)"/><path d="M6 144.5H94" stroke="#fff3c4" stroke-width="1.5"/><g fill="#fff4d0">${[18,30,70,82].map((x,i)=>`<circle cx="${x}" cy="${[26,12,12,26][i]}" r="2.4"/>`).join('')}<circle cx="24" cy="58" r="2.2"/><circle cx="76" cy="58" r="2.2"/></g></g>
<path d="M50 78C40 70 30 74 27 84 36 88 45 86 50 78ZM50 78C60 70 70 74 73 84 64 88 55 86 50 78Z" fill="${s}" stroke="#0005" stroke-width="1.2"/><circle cx="50" cy="78" r="4.2" fill="url(#dobrass)" stroke="#5a3414" stroke-width=".8"/>
<ellipse cx="50" cy="42" rx="24" ry="25" fill="#fbdcb8" stroke="#0004" stroke-width="1.2"/><path d="M26.5 40C28 20 40 17 50 17S72 20 73.5 40C68 27 58 28 50 22 42 28 32 27 26.5 40Z" fill="#5c2f1a"/>
<circle cx="34.5" cy="50" r="5.2" fill="#f0806e" opacity=".75"/><circle cx="65.5" cy="50" r="5.2" fill="#f0806e" opacity=".75"/><g fill="#23150f"><ellipse cx="41" cy="42" rx="2.8" ry="3.5"/><ellipse cx="59" cy="42" rx="2.8" ry="3.5"/></g><circle cx="42" cy="40.8" r="1" fill="#fff"/><circle cx="60" cy="40.8" r="1" fill="#fff"/><path d="M36.5 36Q41 33.5 44.5 35.5M55.5 35.5Q59 33.5 63.5 36" stroke="#5c2f1a" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M44 53.5Q50 59 56 53.5" stroke="#c03a3a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<ellipse cx="50" cy="120" rx="31" ry="27" fill="#fdf0d0" stroke="url(#dobrass)" stroke-width="2.5"/>${flowers[k].map(([x,y])=>bloom(x,y,b)).join('')}
<path d="M25 18Q19 32 22 47M15 100Q11 118 16 136" stroke="#fff" stroke-width="4" opacity=".4" fill="none" stroke-linecap="round"/></svg>`}
// each doll takes as much room as she needs
const size=[.52,.61,.7,.8,.9,1],unit=95/size.reduce((a,b)=>a+b)
export function mount(root,api){
 const {row,taps}=plan(api.seed),par=taps.length+2,calm=matchMedia('(prefers-reduced-motion:reduce)').matches
 let state=row,past=[],done=false,busy=false,timers=[]
 root.innerHTML=`<style>${css}
 .do-stage{position:relative;width:100%;aspect-ratio:2/1.14;border-radius:10px;overflow:hidden;background:#3c0d14;isolation:isolate}
 .do-stage>svg{position:absolute;inset:0;width:100%;height:100%}
 .do-doll{position:absolute;bottom:13%;height:84%;padding:0;border:0;background:none;display:flex;align-items:flex-end;justify-content:center}
 .do-doll svg{display:block;width:100%;height:auto;filter:drop-shadow(0 3px 3px #0008);transition:filter .15s,transform .15s}
 .do-doll:focus-visible{outline:3px solid #74fffc;border-radius:12px}
 .do-doll.pick svg{filter:drop-shadow(0 0 7px #ffe08a) brightness(1.08);transform:translateY(-3%)}
 .do-home .do-doll svg{filter:drop-shadow(0 0 9px #ffd76d)}
 .do-count{font-size:15px;color:#e9d6ac}.do-count b{color:#ffce76;font-size:18px}
 .do-spot{opacity:0;transition:opacity .4s}.do-home .do-spot{opacity:1}
 </style><div class="kt-wrap"><div class="kt-wide kt-panel"><div class="do-stage"><svg viewBox="0 0 600 318" preserveAspectRatio="none" aria-hidden="true">${defs('do')}<defs><linearGradient id="doVel" x2="1"><stop stop-color="#4d0d17"/><stop offset=".3" stop-color="#a5202c"/><stop offset=".55" stop-color="#6e121c"/><stop offset=".8" stop-color="#b52a34"/><stop offset="1" stop-color="#4d0d17"/></linearGradient><linearGradient id="doShade"><stop stop-color="#000" stop-opacity=".4"/><stop offset=".35" stop-color="#fff" stop-opacity=".28"/><stop offset=".65" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></linearGradient><radialGradient id="doSky" cy=".7"><stop stop-color="#3f6fb8"/><stop offset="1" stop-color="#14264f"/></radialGradient><radialGradient id="doBeam" cy=".75" r=".7"><stop stop-color="#fff0b8" stop-opacity=".75"/><stop offset="1" stop-color="#ffcf6a" stop-opacity="0"/></radialGradient></defs>
 <rect width="600" height="318" fill="url(#doSky)"/><g fill="#ffe3a0">${[[70,96],[130,60],[196,104],[262,58],[338,92],[408,56],[470,104],[534,70],[300,130],[100,150],[500,150]].map(([x,y],i)=>`<path d="M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2Z" transform="translate(${x} ${y}) scale(${i%3?.8:1.2})" opacity="${i%2?.55:.9}"/>`).join('')}</g><rect class="do-spot" width="600" height="318" fill="url(#doBeam)"/>
 <path d="M0 0H48C46 120 40 190 14 262H0Z" fill="url(#doVel)"/><path d="M600 0H552C554 120 560 190 586 262H600Z" fill="url(#doVel)"/>
 ${[0,1,2,3,4,5].map(i=>`<path d="M${i*100} 0H${i*100+100}Q${i*100+92} 40 ${i*100+50} 44T${i*100} 0Z" fill="url(#doVel)" stroke="#3a0710"/><path d="M${i*100} 4Q${i*100+8} 41 ${i*100+50} 45T${i*100+100} 4" stroke="url(#dobrass)" stroke-width="5" fill="none"/><circle cx="${i*100+50}" cy="51" r="5" fill="url(#dobrass)"/>`).join('')}<rect width="600" height="10" fill="url(#dobrass)"/>
 <path d="M0 262H600V318H0Z" fill="url(#dowood)"/><path d="M0 262H600" stroke="#f3cd86" stroke-width="3"/><path d="M0 296H600V318H0Z" fill="#3a1c10"/><path d="M0 297H600" stroke="url(#dobrass)" stroke-width="5"/>
 <path d="M22 272Q300 258 578 272L586 284Q300 298 14 284Z" fill="#2a130b"/><path d="M26 270Q300 257 574 270L580 280Q300 292 20 280Z" fill="url(#dobrass)"/><path d="M36 271Q300 260 564 271L568 277Q300 287 32 277Z" fill="#8f2430"/>${[1,2,3,4,5,6,7].map(i=>`<path d="M${i*75-13} 303A13 13 0 0 1 ${i*75+13} 303Z" fill="url(#dobrass)" stroke="#4b2a10"/><circle cx="${i*75}" cy="300" r="4" fill="#fff0b8"/>`).join('')}</svg></div></div>
 <div class="kt-side"><p>Line up the dolls from <strong>smallest to biggest</strong>. Tap a doll, and it turns round together with all dolls <b>on its left</b>.</p><span class="do-count"></span><div class="kt-row"><button class="kt-btn" data-undo>${ui.undo}Undo</button><button class="kt-btn" data-reset>${ui.reset}Reset</button></div><span class="kt-say" role="status"></span></div></div>`
 const stage=root.querySelector('.do-stage'),say=root.querySelector('.kt-say'),count=root.querySelector('.do-count'),undo=root.querySelector('[data-undo]')
 const left=(row,i)=>2.5+[...row].slice(0,i).reduce((a,k)=>a+size[k]*unit,0)
 const dolls=[0,1,2,3,4,5].map(k=>{const b=document.createElement('button');b.className='do-doll';b.dataset.doll=k;b.innerHTML=doll(k);b.style.width=size[k]*unit+'%';stage.append(b);return b})
 const place=()=>{[...state].forEach((k,i)=>{const b=dolls[k];b.style.left=left(state,i)+'%';b.style.zIndex=1;b.setAttribute('aria-label',`Place ${i+1}, doll with ${+k+1} ${+k?'flowers':'flower'}`)});count.innerHTML=`Turns <b>${past.length}</b> · great with ${par} or fewer`;undo.disabled=done||!past.length}
 const pick=k=>dolls.forEach(b=>b.classList.toggle('pick',k>=0&&state.indexOf(b.dataset.doll)<=k))
 function go(next,k){
  const w=stage.clientWidth,was=state;state=next;place();pick(-1)
  if(calm||k<1)return finish()
  busy=true
  for(let i=0;i<=k;i++){
   const b=dolls[was[i]],j=k-i,dx=(left(was,i)-left(next,j))/100*w,front=i<=j
   b.style.zIndex=front?3:0
   b.animate([{transform:`translateX(${dx}px)`},{transform:`translate(${dx/2}px,${front?3:-6}%) scale(${front?1.08:.88})`,offset:.5},{transform:'none'}],{duration:460,easing:'ease-in-out'})
  }
  timers.push(setTimeout(()=>{busy=false;dolls.forEach(b=>b.style.zIndex=1);finish()},470))
 }
 function finish(){
  if(done||state!==sorted)return
  done=true;place();stage.classList.add('do-home');say.textContent=past.length<=par?'In order! Worthy of a master toymaker.':'In order, from small to big!'
  if(!calm)dolls.forEach((b,i)=>b.firstChild.animate([{transform:'none'},{transform:'translateY(-9%)'},{transform:'none'}],{duration:360,delay:i*80,easing:'ease-out'}))
  api.fx('spark');api.solve()
 }
 const press=e=>{
  const b=e.target.closest('button');if(!b||busy||done)return
  if(b.dataset.doll!==undefined){const k=state.indexOf(b.dataset.doll);if(!k){say.textContent='The first doll has nobody on its left. Tap another one.';api.fx('tap');return}say.textContent='';past.push(state);api.fx('gear');go(flip(state,k),k)}
  else if(b.dataset.undo!==undefined&&past.length){const t=past.pop();let k=N-1;while(state[k]===t[k])k--;api.fx('click');go(t,k)}
  else if(b.dataset.reset!==undefined){past=[];state=row;say.textContent='';api.fx('paper');place()}
 }
 const over=e=>{const b=e.target.closest('.do-doll');pick(b&&!busy&&!done?state.indexOf(b.dataset.doll):-1)},out=()=>pick(-1)
 place();root.addEventListener('click',press);stage.addEventListener('pointerover',over);stage.addEventListener('pointerdown',over);stage.addEventListener('pointerleave',out)
 return ()=>{timers.forEach(clearTimeout);root.removeEventListener('click',press);stage.removeEventListener('pointerover',over);stage.removeEventListener('pointerdown',over);stage.removeEventListener('pointerleave',out)}
}
