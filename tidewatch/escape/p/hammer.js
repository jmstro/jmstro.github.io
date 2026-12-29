// The forge line. Five machines work on a hot plate one after the other. The order decides what comes out.
import {rng,css,ui,defs} from '../kit.js'
// kinds: 0 turn (a quarter turn to the right), 1 flip (left and right change places), 2 cut (top right corner), 3 stamp (star in the top left corner)
const names=['Turn','Flip','Cut','Stamp'],kits=[[0,0,1,2,3],[0,1,2,2,3],[0,0,2,3,3],[0,1,2,3,3],[0,0,2,2,3],[0,1,1,2,3],[1,2,2,3,0],[0,0,1,3,2]]
// corners run top left, top right, bottom right, bottom left: 0 plain, 1 star, 2 cut. m is how the bolt lies.
const raw=k=>({c:[0,0,0,0],m:[[1,0,0,1],[0,-1,1,0],[-1,0,0,-1],[0,1,-1,0]][k]})
function work({c,m},kind){
 if(kind===0)return {c:[c[3],c[0],c[1],c[2]],m:[-m[2],-m[3],m[0],m[1]]}
 if(kind===1)return {c:[c[1],c[0],c[3],c[2]],m:[-m[0],-m[1],m[2],m[3]]}
 if(kind===2)return {c:[c[0],2,c[2],c[3]],m}
 return {c:[c[0]===2?2:1,c[1],c[2],c[3]],m}
}
const code=s=>s.c.join('')+s.m.map(v=>v+0).join(',')
const run=(s,list)=>list.reduce(work,s)
function orders(kit){
 const out=[];const go=(left,p)=>{if(!left.length){out.push(p);return}[...new Set(left)].forEach(k=>{const l=[...left];l.splice(l.indexOf(k),1);go(l,[...p,k])})};go(kit,[]);return out
}
function plan(seed){
 const r=rng(seed*41+7)
 for(;;){
  const kit=r.pick(kits),from=raw(r.int(4)),by=new Map()
  for(const o of orders(kit)){const e=run(from,o),k=code(e);if(!by.has(k))by.set(k,{end:e,ways:[]});by.get(k).ways.push(o)}
  const good=[...by.values()].filter(({end,ways})=>ways.length<3&&end.c.includes(1)&&end.c.includes(2)&&!ways.some(w=>w.some((k,i)=>k&&w[i+1]===k)))
  if(!good.length)continue
  const {end,ways}=r.pick(good);return {kit:r.shuffle(kit),from,goal:end,way:ways[0],ways}
 }
}
export const answer=seed=>plan(seed).way
export const check=seed=>{const p=plan(seed);if(code(run(p.from,p.way))!==code(p.goal))throw Error('wrong way')}
export function hints(seed){
 const {way}=plan(seed)
 return ['Cut always takes the top right corner and Stamp always marks the top left corner. Turn and Flip move those corners somewhere else.','The first machine is '+names[way[0]]+' and the last machine is '+names[way[4]]+'. Watch the plate change under every machine.','Empty the line first by tapping its machines. Then tap these in order: '+way.map(k=>names[k]).join(', ')+'.']
}
const star=r=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;d+=(i?'L':'M')+(q*Math.cos(a)).toFixed(1)+' '+(q*Math.sin(a)).toFixed(1)}return d+'Z'}
const bolt='M4-16H-9L-14 3H-4L-9 17 13-5H2Z'
function plate({c,m},hot){
 const h=30,q=17,p=[]
 const at=[[-1,-1],[1,-1],[1,1],[-1,1]]
 at.forEach(([x,y],i)=>{const a=c[i]===2?q:5,first=i%2===0?[x*h,y*(h-a)]:[x*(h-a),y*h],last=i%2===0?[x*(h-a),y*h]:[x*h,y*(h-a)];p.push((i?'L':'M')+first+(c[i]===2?'L':'Q'+[x*h,y*h]+' ')+last)})
 const d=p.join('')+'Z'
 return `<path d="${d}" transform="translate(2 5)" fill="#020812" opacity=".5"/><path d="${d}" transform="translate(0 3.500)" fill="#7a2c0c"/><path d="${d}" fill="url(#hm${hot?'hot':'gold'})" stroke="#4a1c08" stroke-width="1.600"/><path d="${d}" transform="scale(.86)" fill="none" stroke="#fff3c0" stroke-opacity=".55" stroke-width="1.500"/>
 <g transform="matrix(${m[0]} ${m[2]} ${m[1]} ${m[3]} 0 0) scale(.78)"><path d="${bolt}" fill="#5a1f0c" transform="translate(0 1.500)"/><path d="${bolt}" fill="#1f5fa8" stroke="#0b2144" stroke-width="2.200" stroke-linejoin="round"/><path d="M2-13H-7L-10-2" fill="none" stroke="#a9e0ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>
 ${at.map(([x,y],i)=>c[i]===1?`<g transform="translate(${x*19} ${y*19})"><path d="${star(8.800)}" fill="#1a0c10" stroke="#fff0b4" stroke-width="1.300" stroke-linejoin="round"/></g>`:'').join('')}`}
const body=['#1f8f8b','#7a52b8','#b8362f','#2f68ae'],deep=['#0c4448','#3a2264','#5e1418','#143566']
const mini='<path d="M-13-13H13V13H-13Z" fill="#ffe9b8" stroke="#3b1f0c" stroke-width="2"/>'
const pict=[`<g>${mini}<path d="M-6.500 4A7.500 7.500 0 1 1 5 5.500" fill="none" stroke="#0c6f6c" stroke-width="3.600" stroke-linecap="round"/><path d="M9.500 1.500L4.500 10-1 3.500Z" fill="#0c6f6c"/></g>`,
 `<g>${mini}<path d="M0-16V16" stroke="#57349a" stroke-width="2.400" stroke-dasharray="3 3"/><path d="M-3-5V5H-10ZM3-5V5H10Z" fill="#57349a"/></g>`,
 `<g><path d="M-13-13H1L13-1V13H-13Z" fill="#ffe9b8" stroke="#3b1f0c" stroke-width="2"/><path d="M4-14H14V-4Z" fill="#ff8a6a" stroke="#8c1f1c" stroke-width="1.600" stroke-linejoin="round" transform="translate(2.500 -2.500)"/></g>`,
 `<g>${mini}<path d="${star(7.500)}" transform="translate(-5 -5)" fill="#1d4f94" stroke="#0b2144"/></g>`]
const tool=['<g><path d="M-19 0H19V8H-19Z" fill="url(#hmsteel)" stroke="#1b2733"/><path d="M-15 8l3 6 3-6 3 6 3-6 3 6 3-6 3 6 3-6 3 6 3-6" fill="url(#hmbrass)" stroke="#4e2d10"/></g>',
 '<g><path d="M-22 0V13H-13V6H13V13H22V0Z" fill="url(#hmsteel)" stroke="#1b2733"/><circle cy="4" r="5" fill="url(#hmbrass)" stroke="#4e2d10"/></g>',
 '<g><path d="M4 0H26V6L26 18 4 8Z" fill="url(#hmsteel)" stroke="#1b2733"/><path d="M5 8L25 17.500" stroke="#fff" stroke-width="1.500"/></g>',
 '<g><path d="M-22 0H-10V8H-22Z" fill="url(#hmsteel)" stroke="#1b2733"/><path d="M-26 8H-6V14H-26Z" fill="url(#hmbrass)" stroke="#4e2d10"/><path d="M-20 14l4 5 4-5Z" fill="#1d4f94"/></g>']
const machine=(k,tall)=>`<g><path d="M-35-50Q-35-56-29-56H29Q35-56 35-50V${tall?62:14}H26V-4H-26V${tall?62:14}H-35Z" fill="${deep[k]}" stroke="#120a10" stroke-width="1.500"/><path d="M-35-50Q-35-56-29-56H29Q35-56 35-50V-2H-35Z" fill="${body[k]}" stroke="#120a10" stroke-width="1.500"/><path d="M-32-49Q-32-53-28-53H28Q32-53 32-49V-44H-32Z" fill="#fff" opacity=".22"/><path d="M-37-5H37V2H-37Z" fill="url(#hmbrass)" stroke="#4e2d10"/>${[-29,29].map(x=>`<circle cx="${x}" cy="-48" r="2.300" fill="#ffe3a0"/><circle cx="${x}" cy="-12" r="2.300" fill="#ffe3a0"/>`).join('')}<circle cy="-29" r="21" fill="#fff" opacity=".12"/><g transform="translate(0 -29)">${pict[k]}</g><g class="hm-tool" transform="translate(0 2)">${tool[k]}</g></g>`
const X=i=>124+i*82
export function mount(root,api){
 const {kit,from,goal}=plan(api.seed)
 let line=[null,null,null,null,null],done=false,timer
 root.innerHTML=`<style>${css}
 .hm-wrap{gap:22px}.hm-board{width:min(56vw,452px)}.hm-wrap .kt-side{max-width:316px}.hm-board svg{display:block;width:100%}
 .hm-slot{cursor:pointer}.hm-slot:focus{outline:none}.hm-slot:focus-visible .hm-hole{stroke:#74fffc;stroke-width:4}
 .hm-put{transition:transform .28s cubic-bezier(.3,.9,.4,1.3),opacity .2s}.hm-put.away{opacity:0;transform:translateY(-34px)}
 .hm-plate{transition:opacity .3s}.hm-new{animation:hmNew .38s ease-out}@keyframes hmNew{0%{transform:scale(1.25,.6);filter:brightness(2)}60%{transform:scale(.95,1.06)}100%{transform:none}}
 .hm-new,.hm-plate g{transform-box:fill-box;transform-origin:50% 50%}
 .hm-tray{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
 .hm-tray button{width:58px;padding:5px 0 4px;border-radius:11px;border:2px solid #c99b56;color:#ffe9b8;background:radial-gradient(ellipse at 50% 0,#2b4d73,#0d2038 75%);box-shadow:inset 0 1px #fff3,0 3px #04141d;font:800 14px/1.1 Nunito,sans-serif;display:grid;justify-items:center;gap:2px;transition:opacity .2s,transform .2s}
 .hm-tray button svg{width:50px;height:50px}.hm-tray button:disabled{opacity:.26;transform:scale(.93)}.hm-tray button:focus-visible{outline:3px solid #74fffc}
 .hm-goalglow{opacity:0;transition:opacity .6s}.hm-won .hm-goalglow{opacity:1}.hm-spark{opacity:0}.hm-won .hm-spark{animation:hmSpark 1s ease-out .1s 2}@keyframes hmSpark{0%{opacity:0;transform:scale(.3)}30%{opacity:1}100%{opacity:0;transform:scale(1.5)}}.hm-spark{transform-box:fill-box;transform-origin:50% 50%}
 @media(max-height:520px) and (orientation:landscape){.hm-wrap{gap:13px}.hm-board{width:min(54vw,470px,calc((100dvh - 112px)*1.95))}.hm-wrap .kt-side{max-width:min(34vw,270px);gap:7px}.hm-tray{grid-template-columns:repeat(5,1fr);gap:4px}.hm-tray button{width:min(52px,6.400vw);font-size:13px;letter-spacing:-.3px}.hm-tray button svg{width:40px;height:40px}}
 @media(orientation:portrait){.hm-board{width:min(100%,620px)}.hm-wrap .kt-side{max-width:400px}}@media(orientation:portrait) and (max-width:500px){.hm-tray button{width:60px}}
 @media(prefers-reduced-motion:reduce){.hm-put{transition:none}.hm-new,.hm-won .hm-spark{animation:none}}
 </style><div class="kt-wrap hm-wrap"><div class="kt-panel kt-wide hm-board"><div class="kt-well"><svg viewBox="0 0 616 288" role="group" aria-label="Forge line">${defs('hm')}
 <defs><linearGradient id="hmwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1f4a"/><stop offset=".62" stop-color="#3b2f5e"/><stop offset="1" stop-color="#6a3230"/></linearGradient><linearGradient id="hmgold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffedaa"/><stop offset=".45" stop-color="#f5b945"/><stop offset="1" stop-color="#c77a22"/></linearGradient><linearGradient id="hmhot" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6bd"/><stop offset=".4" stop-color="#ffc04a"/><stop offset="1" stop-color="#ff7a24"/></linearGradient><radialGradient id="hmfire"><stop offset="0" stop-color="#ffb04a" stop-opacity=".75"/><stop offset="1" stop-color="#ff7a24" stop-opacity="0"/></radialGradient></defs>
 <rect width="616" height="288" fill="url(#hmwall)"/><g stroke="#0c0d26" stroke-opacity=".5" stroke-width="2" fill="none"><path d="M0 34H616M0 74H616M0 114H616M0 154H616M60 0V34M190 0V34M320 0V34M450 0V34M580 0V34M20 34V74M130 34V74M250 34V74M390 34V74M510 34V74M70 74V114M200 74V114M330 74V114M460 74V114M590 74V114M20 114V154M140 114V154M270 114V154M400 114V154M530 114V154"/></g>
 <ellipse cx="300" cy="232" rx="330" ry="96" fill="url(#hmfire)"/>
 <path d="M0 14H616" stroke="#2c1408" stroke-width="13"/><path d="M0 14H616" stroke="url(#hmcopper)" stroke-width="9"/><path d="M0 11H616" stroke="#ffd9b4" stroke-width="1.500"/>
 <g><rect x="0" y="232" width="616" height="18" fill="#171b2c"/><path d="M0 232H616" stroke="#59627e" stroke-width="3"/>${[...Array(26)].map((_,i)=>`<circle cx="${12+i*24}" cy="242" r="8.500" fill="url(#hmsteel)" stroke="#0c101c" stroke-width="1.500"/><circle cx="${12+i*24}" cy="242" r="2.500" fill="#26303f"/>`).join('')}<path d="M0 254H616V288H0Z" fill="url(#hmwood)"/><path d="M0 254H616" stroke="url(#hmbrass)" stroke-width="7"/>${[...Array(13)].map((_,i)=>`<circle cx="${24+i*47.500}" cy="254" r="2.600" fill="#5b3413"/>`).join('')}</g>
 <g transform="translate(42 196)"><rect x="-38" y="-38" width="76" height="76" rx="8" fill="#0b1226" opacity=".55"/><g class="hm-raw">${plate(from,true)}</g></g><text x="42" y="146" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="22" fill="#ffe7ae">Start</text>
 ${line.map((_,i)=>`<g class="hm-slot" data-slot="${i}" data-tap role="button" tabindex="0" transform="translate(${X(i)} 86)"><rect x="-39" y="-62" width="78" height="120" fill="#fff" fill-opacity="0"/><rect class="hm-hole" x="-34" y="-55" width="68" height="70" rx="9" fill="#090e20" fill-opacity=".62" stroke="#c99b56" stroke-width="2.200" stroke-dasharray="6 5"/><text y="-11" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="30" fill="#e8c486" opacity=".7">${i+1}</text><g class="hm-put away"></g></g><g transform="translate(${X(i)} 196)"><rect x="-27" y="-27" width="54" height="54" rx="7" fill="#0b1226" fill-opacity=".34" stroke="#ffcf87" stroke-opacity=".42" stroke-width="2" stroke-dasharray="5 6"/><path d="M-41-3l7 7-7 7" transform="translate(0 -4)" fill="none" stroke="#ffcf87" stroke-opacity=".7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><g class="hm-plate" transform="translate(${X(i)} 196)"></g>`).join('')}
 <g transform="translate(572 196)"><circle class="hm-goalglow" r="84" fill="url(#hmglow)"/><rect x="-40" y="-42" width="80" height="84" rx="9" fill="url(#hmbrass)" stroke="#4e2d10" stroke-width="1.500"/><rect x="-34" y="-36" width="68" height="72" rx="5" fill="#0b1a30"/>${plate(goal)}<g class="hm-spark" stroke="#fff3b8" stroke-width="3.500" stroke-linecap="round">${[...Array(12)].map((_,i)=>`<path transform="rotate(${i*30})" d="M0-50V-68"/>`).join('')}</g></g><text x="572" y="140" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="22" fill="#8ff5e6">Goal</text>
 </svg></div></div>
 <div class="kt-side"><p>Put the machines in the right <strong>order</strong>, so that the start plate comes out just like the <b>goal</b>.</p>
 <div class="hm-tray">${kit.map((k,i)=>`<button type="button" data-m="${i}" aria-label="${names[k]} machine"><svg viewBox="-22 -22 44 44" aria-hidden="true"><circle r="21" fill="${body[k]}" stroke="#ffe3a0" stroke-width="1.300"/>${pict[k]}</svg>${names[k]}</button>`).join('')}</div>
 <span class="kt-say" role="status">Tap a machine to use it. Tap it on the line to take it back.</span></div></div>`
 const wrap=root.querySelector('.kt-wrap'),slots=[...root.querySelectorAll('.hm-slot')],plates=[...root.querySelectorAll('.hm-plate')],tray=[...root.querySelectorAll('.hm-tray button')],say=root.querySelector('.kt-say')
 let shown=Array(5).fill('')
 function paint(){
  let s=from,live=true
  slots.forEach((g,i)=>{
   const m=line[i],put=g.querySelector('.hm-put');if(m!==null){put.innerHTML=machine(kit[m],true);void put.getBoundingClientRect();put.classList.remove('away')}else put.classList.add('away')
   g.setAttribute('aria-label',m===null?'Empty place '+(i+1):names[kit[m]]+' machine in place '+(i+1));if(m===null)live=false
   if(live)s=work(s,kit[m])
   const now=live?code(s)+i+kit[m]:'';if(now!==shown[i]){plates[i].innerHTML=now?`<g class="hm-new">${plate(s,true)}</g>`:'';shown[i]=now}
  })
  tray.forEach((b,i)=>b.disabled=done||line.includes(i))
  return live&&s
 }
 function take(e){
  if(done)return
  const g=e.target.closest('[data-slot]'),b=e.target.closest('[data-m]')
  if(g){const i=+g.dataset.slot;if(line[i]===null){api.fx('tap');say.textContent='Choose a machine to stand here.';return}line[i]=null;api.fx('gear');say.textContent='';paint();return}
  if(!b||b.disabled)return
  line[line.indexOf(null)]=+b.dataset.m;const s=paint()
  if(!s){api.fx('clink');say.textContent='';return}
  if(code(s)===code(goal)){done=true;paint();wrap.classList.add('hm-won');say.textContent='A perfect plate!';api.fx('spark');api.solve();return}
  api.fx('error');const wrong=s.c.filter((v,i)=>v!==goal.c[i]).length;say.textContent=wrong?'Not yet. Compare the corners of the last plate with the goal.':'The corners are right, but the blue bolt lies the wrong way.'
 }
 const key=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest?.('[data-slot]')){e.preventDefault();take(e)}}
 paint();wrap.addEventListener('click',take);wrap.addEventListener('keydown',key)
 return ()=>{clearTimeout(timer);wrap.removeEventListener('click',take);wrap.removeEventListener('keydown',key)}
}
