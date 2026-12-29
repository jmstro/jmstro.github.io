// Seven seals, one for each part of the voyage. Neighbor rules leave exactly one ring.
import {rng,drag,css,ui,defs} from '../kit.js'
const names=['Lighthouse','Anchor','Windmill','Shell','Snowflake','Cloud','Star']
const perms=(()=>{const o=[],go=(a,l)=>{if(!l.length)o.push(a);l.forEach((v,i)=>go([...a,v],l.filter((_,j)=>j!==i)))};go([0],[1,2,3,4,5,6]);return o})()   // perm[seal]=place, the lighthouse stays at 0
const far=(a,b)=>{const d=Math.abs(a-b);return Math.min(d,7-d)}
const rule={
 near:[(p,a,b)=>far(p[a],p[b])===1,(a,b)=>`${a} and ${b} are neighbors.`],
 apart:[(p,a,b)=>far(p[a],p[b])>1,(a,b)=>`${a} and ${b} are not neighbors.`],
 after:[(p,a,b)=>(p[a]-p[b]+7)%7===1,(a,b)=>`${a} comes right after ${b}, going clockwise.`],
 one:[(p,a,b)=>far(p[a],p[b])===2,(a,b)=>`Just one seal sits between ${a} and ${b}.`],
 wide:[(p,a,b)=>far(p[a],p[b])===3,(a,b)=>`${a} and ${b} are as far apart as they can be.`],
 mid:[(p,a,b,c)=>far(p[a],p[b])===1&&far(p[a],p[c])===1,(a,b,c)=>`${a} touches both ${b} and ${c}.`]
}
const every=(()=>{
 const o=[],put=(k,...b)=>{const ok=new Uint8Array(720);perms.forEach((p,i)=>ok[i]=rule[k][0](p,...b)?1:0);o.push({k,b,ok})}
 for(let a=0;a<7;a++)for(let b=0;b<7;b++){
  if(a===b)continue
  put('after',a,b)
  if(a<b){['near','apart','one','wide'].forEach(k=>put(k,a,b));for(let m=0;m<7;m++)if(m!==a&&m!==b)put('mid',m,a,b)}
 }
 return o
})()
const made=new Map()
function plan(seed){
 if(made.has(seed))return made.get(seed)
 const r=rng(seed*41+19),win=r.int(720),pos=perms[win],pool=every.filter(f=>f.ok[win])
 let set
 for(let t=0;;t++){
  const want=t<700?5:6,n={};set=[]
  for(const f of r.shuffle(pool)){if(set.length===want)break;if((n[f.k]||0)>=(f.k==='mid'||f.k==='after'||f.k==='wide'?1:2))continue;n[f.k]=(n[f.k]||0)+1;set.push(f)}
  if(!n.apart||new Set(set.flatMap(f=>f.b)).size<7)continue
  const c=Array(want+1).fill(0)
  for(let i=0;i<720;i++){let bad=-1;for(let j=0;j<want&&bad<want;j++)if(!set[j].ok[i])bad=bad<0?j:want+1;if(bad<0)c[want]++;else if(bad<want)c[bad]++}
  if(c[want]===1&&c.slice(0,want).every(k=>k>0))break
 }
 const ring=[0,0,0,0,0,0,0];pos.forEach((p,s)=>ring[p]=s)
 let start
 do start=[0,...r.shuffle([1,2,3,4,5,6])];while(start.filter((s,i)=>i&&s===ring[i]).length>1)
 const facts=set.map(f=>{const b=f.k==='near'||f.k==='apart'||f.k==='one'||f.k==='wide'?r.shuffle(f.b):f.b;return {t:rule[f.k][1](...b.map(x=>'the '+names[x])),b,test:p=>rule[f.k][0](p,...f.b)}})
 facts.forEach(f=>f.t=f.t[0].toUpperCase()+f.t.slice(1))
 const p={ring,start,facts};if(made.size>40)made.clear();made.set(seed,p);return p
}
export const answer=seed=>plan(seed).ring
export function hints(seed){
 const {ring}=plan(seed)
 return ['The Lighthouse never moves, so start with rules that name it. Then look for seals that must sit together and move them as a pair.',
  'Clockwise from the Lighthouse, the first seal is the '+names[ring[1]]+' and the last one, on its other side, is the '+names[ring[6]]+'.',
  'Starting at the Lighthouse on top and going clockwise, the ring reads '+ring.slice(1,6).map(s=>names[s]).join(', ')+' and '+names[ring[6]]+'. Swap two seals at a time until it does.']
}
const dye=[['#ff9a7a','#cf4529','#6e1a10'],['#8fbcff','#2d62c4','#112f70'],['#a6e59a','#35913f','#12491f'],['#8ff0e6','#17949a','#084a55'],['#d5f2ff','#4aa7de','#14588f'],['#dcb8ff','#8248c9','#3b1a72'],['#ffe69a','#e6952a','#7d4410']]
const G='fill="#fff1c6" stroke="#5b3410" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"'
const art=[
 `<path d="M-6 17L-4 -7H4L6 17Z" ${G}/><path d="M-5.4 9L5.6 5M-4.7 1L4.9 -3" stroke="#cf4529" stroke-width="3.4"/><path d="M-6.5 -7H6.5V-10.4H-6.5ZM-4 -10.4V-16L0 -20L4 -16V-10.4Z" ${G}/><circle cy="-13" r="2" fill="#ffb52e"/><path d="M-9 -14L-17 -17M-9 -11L-17 -9M9 -14L17 -17M9 -11L17 -9" stroke="#ffe9a4" stroke-width="2.4" stroke-linecap="round"/>`,
 `<circle cy="-14" r="4" fill="none" stroke="#5b3410" stroke-width="5"/><path d="M0 -10V15M-8 -6H8M-15 3Q-13 15 0 16Q13 15 15 3" fill="none" stroke="#5b3410" stroke-width="6.4" stroke-linecap="round"/><path d="M-19 6L-15 -2L-10 6ZM19 6L15 -2L10 6Z" ${G}/><circle cy="-14" r="4" fill="none" stroke="#fff1c6" stroke-width="2.8"/><path d="M0 -10V15M-8 -6H8M-15 3Q-13 15 0 16Q13 15 15 3" fill="none" stroke="#fff1c6" stroke-width="3.8" stroke-linecap="round"/>`,
 `<path d="M-8 18L-5 -4Q0 -10 5 -4L8 18Z" ${G}/><path d="M-2.6 18V11Q0 8 2.6 11V18Z" fill="#7a4a1c"/>${[28,118,208,298].map(a=>`<g transform="translate(0 -4) rotate(${a})"><path d="M0 0V-17" stroke="#5b3410" stroke-width="2"/><path d="M0.6 -4H7.4V-17H.6Z" ${G}/><path d="M.8 -8.4H7M.8 -12.6H7M4 -4V-17" stroke="#b07a34" stroke-width=".9"/></g>`).join('')}<circle cy="-4" r="2.7" fill="#ffb52e" stroke="#5b3410"/>`,
 `<path d="M0 16Q-6 16 -7 11Q-20 4 -17 -5Q-15 -10 -11 -9Q-10 -16 -4 -14Q0 -19 4 -14Q10 -16 11 -9Q15 -10 17 -5Q20 4 7 11Q6 16 0 16Z" ${G}/><path d="M0 12V-14M-3 11Q-7 0 -6 -12M3 11Q7 0 6 -12M-5 10Q-13 2 -13 -7M5 10Q13 2 13 -7" fill="none" stroke="#c08a4a" stroke-width="1.5" stroke-linecap="round"/>`,
 `${[0,60,120].map(a=>`<g transform="rotate(${a})"><path d="M0 -18V18M-5 -15L0 -9.5L5 -15M-5 15L0 9.5L5 15" fill="none" stroke="#0d4270" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('')}${[0,60,120].map(a=>`<g transform="rotate(${a})"><path d="M0 -18V18M-5 -15L0 -9.5L5 -15M-5 15L0 9.5L5 15" fill="none" stroke="#fff" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('')}`,
 `<path d="M-14 9Q-21 8 -19 1Q-18 -4 -12 -4Q-11 -13 -2 -12Q3 -16 8 -10Q17 -11 17 -2Q21 2 18 7Q16 10 12 9Z" ${G}/><path d="M-13 4Q-13 -1 -8 -1M-5 -7Q-1 -10 3 -6M9 -5Q13 -5 13 0" fill="none" stroke="#c7a2e6" stroke-width="1.9" stroke-linecap="round"/><path d="M-10 13L-12 17M-1 13L-3 17M8 13L6 17" stroke="#dff4ff" stroke-width="2.6" stroke-linecap="round"/>`,
 `<path d="M0 -19L4 -9.6L13 -13L9.6 -4L19 0L9.6 4L13 13L4 9.6L0 19L-4 9.6L-13 13L-9.6 4L-19 0L-9.6 -4L-13 -13L-4 -9.6Z" ${G}/><path d="M0 -19L0 0L4 -9.6ZM19 0L0 0L9.6 4ZM0 19L0 0L-4 9.6ZM-19 0L0 0L-9.6 -4Z" fill="#e39a2c"/><circle r="3.6" fill="#ffd35a" stroke="#5b3410"/>`]
const seal=(s,pre)=>`<circle r="31" fill="#1a0f22" opacity=".5" cy="3"/><circle r="31" fill="url(#${pre}brass)" stroke="#5a3413" stroke-width="1.4"/><circle r="26.4" fill="${dye[s][2]}"/><circle r="25" fill="url(#${pre}s${s})"/><circle r="25" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.2"/><g>${art[s]}</g><path d="M-20 -13A24 24 0 0 1 8 -22.6" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round" fill="none"/>`
const grads=pre=>dye.map((d,i)=>`<radialGradient id="${pre}s${i}" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="${d[0]}"/><stop offset=".6" stop-color="${d[1]}"/><stop offset="1" stop-color="${d[2]}"/></radialGradient>`).join('')
const RR=103,spot=i=>[RR*Math.sin(i*Math.PI*2/7),-RR*Math.cos(i*Math.PI*2/7)]
export function mount(root,api){
 const {start,facts}=plan(api.seed),calm=matchMedia('(prefers-reduced-motion:reduce)').matches
 let ring=[...start],sel=-1,done=false,hold=null,wait
 const past=[]
 const words=f=>f.t.replace(/Lighthouse|Anchor|Windmill|Shell|Snowflake|Cloud|Star/g,m=>`<span class="se-k"><b>${m}</b><svg viewBox="-32 -32 64 64" aria-hidden="true">${seal(names.indexOf(m),'se')}</svg></span>`)
 root.innerHTML=`<style>${css}
 .se-left{flex:none;width:min(42vw,calc(56vh - 40px),420px)}
 .se-left>svg{display:block;width:100%;overflow:visible;user-select:none;-webkit-user-select:none}
 .se-row{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:10px}
 .se-p{cursor:pointer;outline:none}.se-p.pin{cursor:default}
 .se-p .se-e{opacity:0;transition:opacity .15s}.se-p.on .se-e,.se-p:focus-visible .se-e{opacity:1}
 .se-p.up{pointer-events:none;filter:drop-shadow(0 8px 8px #000a)}
 .se-side{max-width:350px!important;gap:10px!important}
 .se-f{list-style:none;margin:0;padding:0;display:grid;gap:6px;text-align:left}
 .se-f li{position:relative;padding:5px 10px 5px 37px;border-radius:10px;background:linear-gradient(100deg,#f8e9c4,#e6cd9b);color:#3a2110;font-weight:800;font-size:clamp(14.5px,1.6vw,17px);line-height:1.3;box-shadow:0 2px 4px #0007;transition:background .3s}
 .se-f li>i{position:absolute;left:7px;top:50%;transform:translateY(-50%);width:23px;height:23px;border-radius:50%;background:#7a4518;color:#fff3da;font:900 14px/23px Nunito,sans-serif;text-align:center;display:grid;place-items:center}
 .se-f li>i svg{width:15px;height:15px}
 .se-f li.yes{background:linear-gradient(100deg,#dcffe6,#a3e6c4)}.se-f li.yes>i{background:#177a55}
 .se-f li.no>i{background:#b3392e}
 .se-k{white-space:nowrap}.se-k svg{width:21px;height:21px;vertical-align:-5px;margin-left:3px}
 .se-core,.se-turn{transition:transform 1.2s cubic-bezier(.4,.1,.3,1),filter .8s}
 .se-ray{opacity:0;transition:opacity .8s}
 .se-won .se-ray{opacity:1}.se-won .se-turn{transform:rotate(360deg)}.se-won .se-core{filter:brightness(1.35) drop-shadow(0 0 12px #ffe48a)}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.se-left{width:min(88%,calc(47vh - 60px),480px)}.se-side{max-width:470px!important}}
 @media(max-height:520px) and (orientation:landscape){.se-left{width:min(40vw,calc(100dvh - 156px))}.se-row{margin-top:6px}.se-row .kt-btn{min-height:36px;padding:3px 13px;font-size:14.5px}.se-side{max-width:min(48vw,390px)!important;gap:6px!important}.se-side>p{font-size:14.5px}.se-f{gap:4px}.se-f li{font-size:14px;line-height:1.24;padding:3px 7px 3px 32px}.se-f li>i{left:5px}.se-k svg{width:18px;height:18px;vertical-align:-4px}}
 @media(prefers-reduced-motion:reduce){.se-core,.se-turn{transition:none}.se-won .se-turn{transform:none}}
 </style><div class="kt-wrap"><div class="se-left"><svg viewBox="-150 -150 300 300" role="group" aria-label="Ring of seven seals">${defs('se')}
 <defs>${grads('se')}<radialGradient id="seblue" cy=".4"><stop offset="0" stop-color="#3a68c4"/><stop offset=".6" stop-color="#1b3b8e"/><stop offset="1" stop-color="#0a1a50"/></radialGradient><radialGradient id="serayg"><stop offset=".2" stop-color="#fff6cf"/><stop offset=".6" stop-color="#ffd76a" stop-opacity=".7"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient></defs>
 <circle class="se-ray" r="195" fill="url(#serayg)"/><circle r="147" fill="url(#sebrass)" stroke="#5a3413" stroke-width="1.6"/><circle r="140" fill="#3b2110"/><circle r="138" fill="url(#seblue)"/><circle r="133.5" fill="none" stroke="#e8b85e" stroke-width="1.3"/>
 ${Array.from({length:28},(_,i)=>{const a=i*Math.PI/14+.11;return `<circle cx="${(143.6*Math.sin(a)).toFixed(1)}" cy="${(-143.6*Math.cos(a)).toFixed(1)}" r="2.1" fill="#fff0bf"/>`}).join('')}
 <circle r="${RR}" fill="none" stroke="#e8b85e" stroke-width="9" opacity=".9"/><circle r="${RR}" fill="none" stroke="#6d4012" stroke-width="5.6"/><circle r="${RR}" fill="none" stroke="#ffe7a6" stroke-width="1.4" stroke-dasharray="3 6"/>
 <path d="M-46 -36A58 58 0 0 1 43 -39" fill="none" stroke="#ffe7a6" stroke-width="3.4" stroke-linecap="round"/><path d="M47 -34L31 -39L44 -51Z" fill="#ffe7a6"/>
 <g class="se-core"><path d="${Array.from({length:14},(_,i)=>{const f=(q,b)=>(q*Math.sin(b)).toFixed(1)+' '+(-q*Math.cos(b)).toFixed(1),a=i*Math.PI/7;return `${i?'L':'M'}${f(i%2?33:43,a)}L${f(23,a+Math.PI/14)}`}).join('')}Z" fill="url(#sebrass)" stroke="#6d4012" stroke-width="1.3"/><circle r="22" fill="#ffd566" stroke="#8a5216" stroke-width="1.8"/><circle cx="-6" cy="-3" r="2.5" fill="#6d3b0e"/><circle cx="6" cy="-3" r="2.5" fill="#6d3b0e"/><path d="M-7 5Q0 12 7 5" stroke="#6d3b0e" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-14 -8A16 16 0 0 1 -3 -16" stroke="#fffbe4" stroke-width="3" fill="none" stroke-linecap="round"/></g>
 <g class="se-turn"></g></svg><div class="se-row"><button class="kt-btn" data-b="undo" aria-label="Undo">${ui.undo}</button><button class="kt-btn gold" data-b="check">${ui.check}Check rules</button></div></div>
 <div class="kt-side se-side"><p>Swap the seals until <strong>every rule</strong> is true. The <b>Lighthouse</b> stays on top.</p><ol class="se-f">${facts.map((f,i)=>`<li><i>${i+1}</i>${words(f)}</li>`).join('')}</ol></div></div>`
 const svg=root.querySelector('.se-left>svg'),all=root.querySelector('.se-turn'),rows=[...root.querySelectorAll('.se-f li')],slot=i=>all.querySelector(`[data-i="${i}"]`)
 const plain=()=>rows.forEach((l,i)=>{l.className='';l.firstElementChild.textContent=i+1})
 const pos=()=>{const p=[];ring.forEach((s,i)=>p[s]=i);return p}
 function draw(){
  all.innerHTML=ring.map((s,i)=>{const [x,y]=spot(i);return `<g class="se-p${i?'':' pin'}${i===sel?' on':''}" data-i="${i}" data-is="${s}" ${i?'data-tap tabindex="0" role="button"':''} aria-label="${names[s]}, place ${i+1}${i?'':', fixed'}"><g class="se-m" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="se-a"><circle class="se-e" r="36" fill="none" stroke="#fffbe0" stroke-width="6"/>${seal(s,'se')}${i?'':`<path d="M-7 -39L0 -31L7 -39Z" fill="#ffe08a" stroke="#6d4012" stroke-width="1.3"/>`}</g></g></g>`}).join('')
 }
 const mark=i=>{sel=i;all.querySelectorAll('.se-p').forEach(g=>g.classList.toggle('on',+g.dataset.i===i));if(i>=0)all.append(slot(i))}
 const fly=(i,[X,Y])=>{const [x,y]=spot(i);if(!calm)slot(i).querySelector('.se-a').animate?.([{transform:`translate(${X-x}px,${Y-y}px)`},{transform:'none'}],{duration:270,easing:'cubic-bezier(.3,.8,.4,1)'})}
 function swap(i,j,from){
  past.push([...ring]);[ring[i],ring[j]]=[ring[j],ring[i]];sel=-1;plain();draw();fly(j,from||spot(i));fly(i,spot(j))
  const p=pos()
  if(facts.every(f=>f.test(p))){done=true;api.fx('magic');report();root.querySelector('.kt-wrap').classList.add('se-won');wait=setTimeout(()=>api.solve(),calm?300:1350)}else api.fx('clink')
 }
 function report(){const p=pos();rows.forEach((l,i)=>{const ok=facts[i].test(p);l.className=ok?'yes':'no';l.firstElementChild.innerHTML=ok?ui.check:ui.back.replace(/<path.*<\/svg>/,'<path d="M6 6l12 12M18 6L6 18"/></svg>')})}
 function tap(i){if(done)return;if(i<1){mark(-1);if(i===0)api.fx('tap');return}if(sel<0){mark(i);api.fx('tap')}else if(sel===i){mark(-1);api.fx('tap')}else swap(sel,i)}
 const place=(x,y)=>{const e=document.elementFromPoint(x,y)?.closest?.('.se-p');return e&&all.contains(e)?+e.dataset.i:-1}
 const off=drag(svg,{
  start(x,y,e){const i=place(e.clientX,e.clientY);if(done||i<0)return false;hold={i,x:e.clientX,y:e.clientY,k:300/svg.getBoundingClientRect().width,g:null}},
  move(x,y,e){
   const h=hold;if(!h||!h.i)return
   const dx=(e.clientX-h.x)*h.k,dy=(e.clientY-h.y)*h.k
   if(!h.g){if(Math.hypot(dx,dy)<10)return;mark(-1);h.g=slot(h.i);all.append(h.g);h.g.classList.add('up')}
   h.g.setAttribute('transform',`translate(${dx} ${dy})`)
  },
  end(x,y,e){
   const h=hold;hold=null;if(!h)return
   if(!h.g){tap(h.i);return}
   const j=place(e.clientX,e.clientY),[a,b]=spot(h.i),from=[a+(e.clientX-h.x)*h.k,b+(e.clientY-h.y)*h.k];h.g.removeAttribute('transform');h.g.classList.remove('up')
   if(j>0&&j!==h.i&&e.type!=='pointercancel')swap(h.i,j,from);else fly(h.i,from)
  }
 })
 const click=e=>{
  const b=e.target.closest('[data-b]')?.dataset.b;if(!b||done)return
  if(b==='undo'){if(past.length){ring=past.pop();sel=-1;plain();draw();api.fx('paper')}}
  else{report();api.fx('bell')}
 }
 const key=e=>{const g=e.target.closest('.se-p');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const i=+g.dataset.i;tap(i);slot(i)?.focus()}}
 root.addEventListener('click',click);root.addEventListener('keydown',key);draw()
 return ()=>{off();clearTimeout(wait);root.removeEventListener('click',click);root.removeEventListener('keydown',key)}
}
