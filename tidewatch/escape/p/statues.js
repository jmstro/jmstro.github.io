// Four stone mermaids around an altar. Each turn also turns her partners. Make all four look at the altar.
import {rng,css,ui,defs} from '../kit.js'
import {sign} from './glyphs.js'
const who=['fish','shell','star','moon'],spots=['at the top','on the right','at the bottom','on the left']
// Facing: 0 up, 1 right, 2 down, 3 left. The altar is down from the top statue, left from the right one, and so on.
const goal=[2,3,0,1]
const det=m=>{if(m.length===1)return m[0][0];return m[0].reduce((s,v,i)=>s+(i%2?-1:1)*v*det(m.slice(1).map(r=>r.filter((_,j)=>j!==i))),0)}
const memo=new Map()
export function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*29+77);let turns,push,start
 for(;;){
  turns=[0,1,2,3].map(i=>[i,...r.shuffle([0,1,2,3].filter(j=>j!==i)).slice(0,r.next()<.62?1:2)].sort())
  const m=[0,1,2,3].map(i=>[0,1,2,3].map(j=>turns[j].includes(i)?1:0));if(Math.abs(det(m))%2!==1)continue
  if([0,1,2,3].some(j=>turns.filter(t=>t.includes(j)).length<2))continue // nobody turns alone
  push=[0,1,2,3].map(()=>r.int(4));const n=push.reduce((a,b)=>a+b);if(n<5||n>8||push.filter(v=>v).length<3)continue
  start=goal.map((g,i)=>(g-turns.reduce((s,t,j)=>s+(t.includes(i)?push[j]:0),0)%4+8)%4);if(start.filter((v,i)=>v===goal[i]).length<2)break
 }
 const out={turns,push,start};memo.set(seed,out);if(memo.size>40)memo.delete(memo.keys().next().value);return out
}
export const check=({turns,push,start})=>{ // exactly one set of pushes works
 let n=0;for(let c=0;c<256;c++){const p=[c&3,c>>2&3,c>>4&3,c>>6&3];if(start.every((v,i)=>(v+turns.reduce((s,t,j)=>s+(t.includes(i)?p[j]:0),0))%4===goal[i]))n++}
 if(n!==1)throw Error('solutions '+n);return push.reduce((a,b)=>a+b)}
export const answer=seed=>plan(seed).push
const times=n=>n===1?'once':n===2?'twice':'three times',list=a=>a.length>1?a.slice(0,-1).join(', ')+' and '+a[a.length-1]:a[0]
export function hints(seed){
 const {turns,push}=plan(seed),i=[0,1,2,3].find(j=>push[j]),no=push.indexOf(0)
 return ['The little table shows who turns together. When you tap a mermaid, every sign in her row makes a quarter turn. Four quarter turns bring a mermaid back to where she was.',
  'From the start, the '+who[i]+' mermaid '+spots[i]+' needs '+(push[i]===1?'one tap':push[i]+' taps')+'.'+(no>=0?' The '+who[no]+' mermaid '+spots[no]+' needs none.':' She also turns the '+list(turns[i].filter(j=>j!==i).map(j=>who[j]))+' mermaid.'),
  'Reset first. Then tap the '+list(push.map((n,j)=>n?who[j]+' mermaid '+times(n):'').filter(Boolean))+'. The order does not matter.']
}
// ---- one mermaid, seen from the front (2), the back (0) and the side (1, mirrored for 3). Feet at 0,0; about 88 tall.
const S='stroke="#4c6a63" stroke-width="1.500" stroke-linejoin="round" stroke-linecap="round"'
const tail=side=>side?`<path d="M-7-40C-13-28-12-15-2-9C10-3 20-8 19-17C24-13 32-14 33-23C28-24 24-23 21-20C20-27 13-31 8-27C12-23 13-17 8-16C2-16 3-28 8-40Z" transform="scale(-1 1)" fill="url(#stbody)" ${S}/><path d="M9-30Q3-27-3-30M11-22Q6-18-1-21" fill="none" stroke="#6d8f86" stroke-width="1.400"/>`
 :`<path d="M-9-42C-13-30-15-18-9-10C-4-4 12-3 18-10C21-14 19-20 14-20C15-25 21-27 24-34C15-35 9-30 9-23C5-17 6-32 9-42Z" fill="url(#stbody)" ${S}/><path d="M-10-34Q-1-29 7-33M-11-27Q-3-22 5-25M-11-19Q-4-14 6-16" fill="none" stroke="#6d8f86" stroke-width="1.400"/>`
const pearl=(x,y)=>`<circle class="st-glow" cx="${x}" cy="${y}" r="15" fill="url(#stteal)"/><circle cx="${x}" cy="${y}" r="6" fill="url(#stpearl)" stroke="#a98a5a" stroke-width="1"/>`
const belt='<path d="M-9-43Q0-39 9-43" fill="none" stroke="url(#stbrass)" stroke-width="3.500"/>'
const views={
 front:`${tail(0)}<path d="M-13-79C-19-64-17-52-14-46L14-46C17-52 19-64 13-79Z" fill="url(#sthair)" ${S}/><path d="M-9-42C-11-49-8-54-10-61Q0-66 10-61C8-54 11-49 9-42Z" fill="url(#stbody)" ${S}/>${belt}<path d="M-9-55q4 4 8 0M1-55q4 4 8 0" fill="none" stroke="#c9953f" stroke-width="2.600"/><path d="M-10-60C-17-54-14-45-3-45M10-60C17-54 14-45 3-45" fill="none" stroke="#4c6a63" stroke-width="6.500" stroke-linecap="round"/><path d="M-10-60C-17-54-14-45-3-45M10-60C17-54 14-45 3-45" fill="none" stroke="#e6d9b9" stroke-width="4" stroke-linecap="round"/><path d="M-3-68h6v7h-6z" fill="#cfc3a2"/><ellipse cy="-75" rx="9" ry="10" fill="url(#stbody)" ${S}/><path d="M-10-74C-11-88 11-88 10-74C6-82-5-83-10-74Z" fill="url(#sthair)" ${S}/><path d="M-6-74q2-2.600 4 0M2-74q2-2.600 4 0" fill="none" stroke="#37524c" stroke-width="1.500" stroke-linecap="round"/><path d="M0-74v3" stroke="#a9a184" stroke-width="1.200" stroke-linecap="round"/><circle cx="-6" cy="-70.500" r="1.600" fill="#e0a894" opacity=".7"/><circle cx="6" cy="-70.500" r="1.600" fill="#e0a894" opacity=".7"/><path d="M-2.500-69.500Q0-68 2.500-69.500" fill="none" stroke="#a5635a" stroke-width="1.700" stroke-linecap="round"/><path d="M-7-84-8-91-3-87 0-93 3-87 8-91 7-84Z" fill="url(#stbrass)" stroke="#7b4a1d"/>${pearl(0,-47)}`,
 back:`${tail(0)}<path d="M-9-42C-11-49-8-54-10-61Q0-66 10-61C8-54 11-49 9-42Z" fill="url(#stbody)" ${S}/>${belt}<path d="M-10-60C-17-55-15-48-9-46M10-60C17-55 15-48 9-46" fill="none" stroke="#4c6a63" stroke-width="6.500" stroke-linecap="round"/><path d="M-10-60C-17-55-15-48-9-46M10-60C17-55 15-48 9-46" fill="none" stroke="#e6d9b9" stroke-width="4" stroke-linecap="round"/><path d="M-10-76C-11-88 11-88 10-76C16-62 14-54 11-47Q7-41 4-47Q0-39-4-47Q-7-41-11-47C-14-54-16-62-10-76Z" fill="url(#sthair)" ${S}/><path d="M-4-82Q-9-66-6-50M0-83V-49M4-82Q9-66 6-50" fill="none" stroke="#7da79b" stroke-width="1.500"/><path d="M-7-84-8-91-3-87 0-93 3-87 8-91 7-84Z" fill="url(#stbrass)" stroke="#7b4a1d"/>`,
 side:`${tail(1)}<path d="M-4-84C-16-82-17-66-15-58C-19-54-17-46-12-44C-8-46-7-52-5-58Z" fill="url(#sthair)" ${S}/><path d="M-7-40C-9-48-6-54-6-61Q0-65 5-60C8-55 5-48 7-40Z" fill="url(#stbody)" ${S}/><path d="M-7-42Q0-38 7-41" fill="none" stroke="url(#stbrass)" stroke-width="3.500"/><path d="M-3-68h6v7h-6z" fill="#cfc3a2"/><path d="M-8-76C-8-87 7-88 8-78L11.500-73 8.500-71.500C8.500-66 4-64.500-1-65.500C-6-67-8-71-8-76Z" fill="url(#stbody)" ${S}/><path d="M-9-72C-12-88 7-91 8-80C2-82-2-78-3-70C-5-66-8-67-9-72Z" fill="url(#sthair)" ${S}/><circle cx="5" cy="-76" r="1.500" fill="#37524c"/><path d="M5-69.500h3" stroke="#a5635a" stroke-width="1.700" stroke-linecap="round"/><path d="M-6-85-6-92-1-87 3-92 4-87 9-89 7-82Z" fill="url(#stbrass)" stroke="#7b4a1d"/><path d="M-1-58C2-50 8-48 17-51" fill="none" stroke="#4c6a63" stroke-width="7" stroke-linecap="round"/><path d="M-1-58C2-50 8-48 17-51" fill="none" stroke="#eadfc2" stroke-width="4.500" stroke-linecap="round"/>${pearl(23,-54)}`
}
const pos=[[210,94],[352,178],[210,275],[68,178]],dirs=[[0,-1],[1,0],[0,1],[-1,0]]
export function mount(root,api){
 const {turns,start}=plan(api.seed);let face=[...start],done=false,taps=0,timers=[]
 const beam=(i,f)=>{const [x,y]=pos[i],[u,v]=dirs[f],L=v?[52,46][v>0?0:1]:92,a=u?[[x+u*24,y-4],[x+u*L,y-17],[x+u*L,y+9]]:[[x,y+v*16-2],[x-20,y+v*L-2],[x+20,y+v*L-2]];if(i===2)a.splice(0,3,[x,y-62],[x-20,166],[x+20,166]);return 'M'+a.map(p=>p.join(' ')).join('L')+'Z'}
 root.innerHTML=`<style>${css}
 .st-board{flex:none;width:min(47vw,calc((100dvh - 210px)*1.42),560px);filter:drop-shadow(0 8px 14px #010d18b0)}.st-board svg{display:block;width:100%;height:auto;overflow:visible;touch-action:manipulation}
 .st-one{cursor:pointer;outline:none}.st-fig{transition:transform .15s ease-in}.st-one.st-spin .st-fig{transform:scaleX(.12)}.st-one:active .st-base{filter:brightness(1.2)}.st-one:focus-visible .st-rim{stroke:#74fffc;stroke-width:4}
 .st-glow{opacity:.35;transition:opacity .4s}.st-ok .st-glow{opacity:1}.st-ok .st-rim{stroke:#7dffe9}.st-ok .st-arrow{fill:#7dffe9}.st-with .st-base{filter:brightness(1.35)}
 .st-beam{fill:url(#stray);opacity:0;transition:opacity .4s}.st-beam.on{opacity:.9}
 .st-star{transform-box:fill-box;transform-origin:50% 50%;opacity:.35;transition:opacity .6s}.st-win .st-star{opacity:1;animation:stTurn 9s linear infinite}.st-win .st-halo{opacity:1}.st-halo{opacity:0;transition:opacity .8s}@keyframes stTurn{to{rotate:360deg}}
 .st-rule{display:grid;grid-template-columns:auto;gap:6px 12px;justify-content:center}.st-rule div{display:flex;align-items:center;gap:3px;padding:3px 9px 3px 5px;border-radius:19px;background:#04202ce0;border:1.500px solid #a77b47;transition:background .2s,border-color .2s}.st-rule div.on{background:#176a6c;border-color:#7dffe9}
 .st-rule svg{width:29px;height:29px;color:#f6d38a}.st-rule svg.st-to{width:17px;color:#8feede}.st-rule .st-me{border-radius:50%;background:radial-gradient(circle at 40% 30%,#efe3c2,#a5a78e);color:#174a50;padding:3px}
 @media(orientation:portrait),(max-width:700px) and (min-height:521px){.st-board{width:min(100%,640px)}.st-rule{grid-template-columns:auto auto}.st-rule svg{width:32px;height:32px}}
 @media(max-height:520px) and (orientation:landscape){.st-board{width:min(51vw,calc((100dvh - 112px)*1.42))}.st-rule{grid-template-columns:auto auto;gap:5px 7px}.st-rule div{padding:2px 5px 2px 3px;gap:1px}.st-rule svg{width:24px;height:24px}.st-rule svg.st-to{width:14px}}
 @media(prefers-reduced-motion:reduce){.st-win .st-star{animation:none}.st-fig{transition:none}}
 </style><div class="kt-wrap"><div class="st-board"><svg viewBox="0 0 420 297">${defs('st')}<defs>
 <linearGradient id="stbody" x1="0" x2="1" y2=".3"><stop offset="0" stop-color="#fff8e4"/><stop offset=".5" stop-color="#e2d6b6"/><stop offset="1" stop-color="#8fae9f"/></linearGradient><linearGradient id="sthair" x1="0" x2="1" y2=".4"><stop offset="0" stop-color="#cfe3d2"/><stop offset=".6" stop-color="#8fb9aa"/><stop offset="1" stop-color="#5b8a7f"/></linearGradient>
 <radialGradient id="stpearl" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#fbeaf0"/><stop offset="1" stop-color="#b9a5c4"/></radialGradient><radialGradient id="stfloor" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#3d9d9d"/><stop offset=".55" stop-color="#1a6170"/><stop offset="1" stop-color="#08303f"/></radialGradient>
 <linearGradient id="stmarble" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff5dc"/><stop offset=".5" stop-color="#d8caa6"/><stop offset="1" stop-color="#8b9480"/></linearGradient><radialGradient id="stray" gradientUnits="userSpaceOnUse" cx="210" cy="165" r="160"><stop offset="0" stop-color="#eafffb"/><stop offset=".5" stop-color="#7df6e2" stop-opacity=".75"/><stop offset="1" stop-color="#3fd8c8" stop-opacity=".25"/></radialGradient></defs>
 <rect x="2" y="2" width="416" height="293" rx="18" fill="url(#stfloor)" stroke="url(#stbrass)" stroke-width="5"/>
 ${[0,1,2].map(i=>`<path d="M${60+i*130} 5l34 0-${50} 282h-60Z" fill="#cffff20f"/>`).join('')}
 <g fill="none"><ellipse cx="210" cy="165" rx="186" ry="112" stroke="#e8c477" stroke-width="2" opacity=".55"/><ellipse cx="210" cy="165" rx="176" ry="105" stroke="#0b3b4a" stroke-width="9" opacity=".55"/><ellipse cx="210" cy="165" rx="176" ry="105" stroke="#f2ddb0" stroke-width="4" stroke-dasharray="3 13" opacity=".8"/><path d="M210 60V272M34 165H386" stroke="#e8c477" stroke-width="2" opacity=".4"/></g>
 ${[[28,30,.9,'#ff8a70'],[392,34,.8,'#ffb0d0'],[30,266,.9,'#ffc861'],[392,264,1,'#ff8a70']].map(([x,y,k,c],i)=>`<g transform="translate(${x} ${y}) scale(${k*(i%2?-1:1)} ${k})" fill="none" stroke="${c}" stroke-width="4.500" stroke-linecap="round"><path d="M0 16V-6M0 4-10-8M0 0 10-14M-10-8V-15M10-14 6-20M-10-8-16-10"/></g>`).join('')}
 ${face.map((f,i)=>`<path class="st-beam" data-b="${i}" d="${beam(i,goal[i])}"/>`).join('')}
 <g transform="translate(210 161)"><ellipse class="st-halo" rx="74" ry="50" fill="url(#stglow)"/><ellipse cy="12" rx="44" ry="17" fill="#04202c" opacity=".55"/><ellipse cy="8" rx="42" ry="16" fill="url(#stmarble)" stroke="#6c7462"/><path d="M-30-1V8a30 11 0 0 0 60 0V-1Z" fill="url(#stmarble)" stroke="#6c7462"/><path d="M-18 6v9M0 9v9M18 6v9" stroke="#b28a45" stroke-width="2.500"/><ellipse cy="-2" rx="33" ry="13" fill="#f6ecd0" stroke="#b28045" stroke-width="2.500"/><ellipse cy="-2" rx="25" ry="9" fill="#145a66"/><g transform="translate(0 -2) scale(1 .4)"><path class="st-star" d="M0-26 5-6 24-8 9 5 15 23 0 12-15 23-9 5-24-8-5-6Z" fill="#ffe9ac"/></g><circle cy="-10" r="9" fill="url(#stpearl)" stroke="#a98a5a"/></g>
 ${[0,3,1,2].map(i=>{const [x,y]=pos[i];return `<g class="st-one" data-tap data-i="${i}" role="button" tabindex="0"><rect x="${x-36}" y="${y-92}" width="72" height="${i===2?112:116}" fill="#0000"/><g class="st-base"><ellipse cx="${x}" cy="${y+9}" rx="34" ry="13" fill="#04202c" opacity=".6"/><path d="M${x-31} ${y-2}v9a31 12 0 0 0 62 0v-9Z" fill="url(#stmarble)" stroke="#6c7462"/><ellipse class="st-rim" cx="${x}" cy="${y-2}" rx="31" ry="12" fill="#efe4c6" stroke="#b28045" stroke-width="2.500"/></g><path class="st-arrow" fill="#c98a35"/><g transform="translate(${x} ${y-4}) scale(.93)"><g class="st-fig"></g></g><g transform="translate(${x} ${y+11})"><circle r="11" fill="#0f4450" stroke="url(#stbrass)" stroke-width="2.200"/><g transform="scale(.4)" color="#ffe3a0">${sign(who[i])}</g></g></g>`}).join('')}
 </svg></div>
 <div class="kt-side"><p>Tap a mermaid to turn her. Her <strong>partners</strong> turn too. Make all four look at the <b>altar</b>.</p>
 <div class="st-rule">${turns.map((t,i)=>`<div data-r="${i}"><svg class="st-me" viewBox="-22 -22 44 44">${sign(who[i])}</svg><svg class="st-to" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h17m-6-6 6 6-6 6"/></svg>${t.map(j=>`<svg viewBox="-24 -24 48 48">${sign(who[j])}</svg>`).join('')}</div>`).join('')}</div>
 <div class="kt-row"><button class="kt-btn" data-reset>${ui.reset} Reset</button></div><span class="kt-say" role="status"></span></div></div>`
 const q=s=>root.querySelector(s),svg=q('.st-board svg'),say=q('.kt-say'),ones=[0,1,2,3].map(i=>q(`.st-one[data-i="${i}"]`)),facing=['away from you','to the right','toward you','to the left']
 const show=i=>{
  const f=face[i],o=ones[i],[x,y]=pos[i],ok=f===goal[i];o.querySelector('.st-fig').innerHTML=f===2?views.front:f===0?views.back:`<g transform="scale(${f===1?1:-1} 1)">${views.side}</g>`
  const a=[`M${x-6} ${y-11}h12l-6-6Z`,`M${x+22} ${y-6}v9l9-4.500Z`,`M${x-7} ${y+5}h14l-7 7Z`,`M${x-22} ${y-6}v9l-9-4.500Z`][f];o.querySelector('.st-arrow').setAttribute('d',a)
  o.classList.toggle('st-ok',ok);q(`[data-b="${i}"]`).classList.toggle('on',ok);o.setAttribute('aria-label',`The ${who[i]} mermaid ${spots[i]}, looking ${facing[f]}${ok?', at the altar':''}`)
 }
 const count=()=>{const n=face.filter((f,i)=>f===goal[i]).length;return n+' of 4 look at the altar.'}
 const push=i=>{
  if(done)return
  const t=turns[i];t.forEach(j=>{face[j]=(face[j]+1)%4;ones[j].classList.add('st-spin','st-with')});q(`[data-r="${i}"]`).classList.add('on');taps++;api.fx('gear');api.tone(i)
  timers.push(setTimeout(()=>t.forEach(j=>{show(j);ones[j].classList.remove('st-spin')}),150),setTimeout(()=>{t.forEach(j=>ones[j].classList.remove('st-with'));q(`[data-r="${i}"]`).classList.remove('on')},480))
  say.textContent=count()
  if(face.every((f,j)=>f===goal[j])){done=true;timers.push(setTimeout(()=>svg.classList.add('st-win'),200));say.textContent='The altar wakes up!';api.fx('spark');api.solve()}
 }
 const click=e=>{const o=e.target.closest('.st-one');if(o){push(+o.dataset.i);return}if(e.target.closest('[data-reset]')&&!done){face=[...start];timers.forEach(clearTimeout);timers=[];ones.forEach((o,i)=>{o.classList.remove('st-spin','st-with');show(i)});root.querySelectorAll('.st-rule .on').forEach(d=>d.classList.remove('on'));api.fx('tap');say.textContent=count()}}
 const key=e=>{if(e.key!=='Enter'&&e.key!==' ')return;const o=e.target.closest('.st-one');if(o){e.preventDefault();push(+o.dataset.i)}}
 root.addEventListener('click',click);root.addEventListener('keydown',key);[0,1,2,3].forEach(show);say.textContent=count()
 return ()=>{timers.forEach(clearTimeout);root.removeEventListener('click',click);root.removeEventListener('keydown',key)}
}
