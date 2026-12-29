// Two dials, three shovels. The brass plate tells what one shovel of each size adds to both dials.
import {rng,defs,css,ui} from '../kit.js'
const MAX=5,TOP=30,names=['small','medium','large'],Cap=s=>s[0].toUpperCase()+s.slice(1),dyes=['#f0bb3f','#27a59c','#e0453a']
const memo=new Map()
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*19+13)
 for(;;){
  const add=[[r.range(1,2),r.range(1,3)],[r.range(1,4),r.range(1,4)],[r.range(3,6),r.range(2,6)]],n=[r.range(1,4),r.range(1,4),r.range(1,3)]
  const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];if(!cross(add[0],add[1])||!cross(add[1],add[2])||!cross(add[0],add[2])||add[1][0]+add[1][1]<=add[0][0]+add[0][1]||add[2][0]+add[2][1]<=add[1][0]+add[1][1])continue
  // the shovels must pull in different directions, or there is nothing to weigh up
  const lean=add.map(([h,s])=>Math.sign(h-s));if(!lean.includes(1)||!lean.includes(-1))continue
  const sum=k=>n.reduce((t,c,i)=>t+c*add[i][k],0),goal=[sum(0),sum(1)],all=n[0]+n[1]+n[2];if(all<5||all>9||goal.some(g=>g<10||g>28)||goal[0]===goal[1])continue
  let hits=0;for(let a=0;a<=MAX;a++)for(let b=0;b<=MAX;b++)for(let c=0;c<=MAX;c++)if([0,1].every(k=>a*add[0][k]+b*add[1][k]+c*add[2][k]===goal[k]))hits++
  if(hits!==1)continue
  const p={add,n,goal};memo.set(seed,p);if(memo.size>40)memo.delete(memo.keys().next().value);return p
 }
}
export const answer=seed=>plan(seed).n
export function hints(seed){
 const {add,n,goal}=plan(seed),rest=[0,1].map(k=>goal[k]-n[2]*add[2][k])
 return ['The brass plate on the boiler shows what one shovel of coal adds to each dial. Open it with the book button.',
  'Use the large shovel '+(n[2]===1?'once':n[2]===2?'twice':n[2]+' times')+'. Then the other two still have to add '+rest[0]+' to Heat and '+rest[1]+' to Steam.',
  'Set the small shovel to '+n[0]+', the medium shovel to '+n[1]+' and the large shovel to '+n[2]+'. Then press Stoke the fire.']
}
// a coal shovel, blade down; k = 0 small, 1 medium, 2 large. Rings on the handle count the size as well.
const shovel=(k,coal=1)=>{const s=[.74,.88,1.04][k];return `<g transform="translate(30 58) scale(${s})"><path d="M-9-49H9" stroke="#2a1408" stroke-width="9" stroke-linecap="round"/><path d="M-9-49H9" stroke="${dyes[k]}" stroke-width="5.500" stroke-linecap="round"/><path d="M0-48V-14" stroke="#2a1408" stroke-width="8"/><path d="M0-48V-14" stroke="#c98a4b" stroke-width="4.600"/><path d="M-1.300-46V-16" stroke="#f3cf97" stroke-width="1.300"/>${Array.from({length:k+1},(_,i)=>`<path d="M-4.500 ${-40+i*7}H4.500" stroke="#2a1408" stroke-width="5.200"/><path d="M-4.500 ${-40+i*7}H4.500" stroke="${dyes[k]}" stroke-width="3.200"/>`).join('')}<path d="M-17-13Q0-20 17-13V2Q15 15 0 19-15 15-17 2Z" fill="url(#ststeel)" stroke="#2a1408" stroke-width="2.200" stroke-linejoin="round"/>${coal?`<path d="M-13-2l5-8 7 2 5-4 8 7 1 7-7 7-12 1-6-5Z" fill="#1b2025" stroke="#05080a" stroke-width="1.400"/><path d="M-8-8l5 4 5-6M4 6l6-5" stroke="#66757f" stroke-width="1.500" fill="none"/>`:''}</g>`}
const flame='<path d="M12 2q1 5 5 8t4 8q0 7-9 7T3 18q0-4 3-6 0 3 3 3-1-7 3-13Z" fill="#ff8a2a" stroke="#7a2a08" stroke-width="1.300"/><path d="M12 13q4 3 4 6 0 4-4 4t-4-4q0-3 4-6Z" fill="#ffe27a"/>',cloud='<path d="M6 20q-5-1-4-5.500 1-4 5-3.500 1-6 7-6t7 6q4 0 4 4.500T20 20Z" fill="#dff7fb" stroke="#235b6b" stroke-width="1.400"/><path d="M8 24q-2-1 0-2m6 3q-2-1.500 0-3m6 2q-2-1 0-2" stroke="#8fd3de" stroke-width="1.600" fill="none" stroke-linecap="round"/>'
const icon=k=>`<svg viewBox="0 0 26 27" width="27" height="28" aria-hidden="true">${k?cloud:flame}</svg>`
export function clue(seed){
 const {add}=plan(seed)
 return `<style>.stc{position:relative;padding:15px 16px 14px;border-radius:14px;color:#3b1d0c;background:linear-gradient(115deg,#a9692c,#f3cf84 18%,#d79a48 42%,#f7dc9a 62%,#b87a36 85%,#e6b465);box-shadow:inset 0 0 0 2px #fff0bd,inset 0 0 0 5px #7a4a1c,0 5px 12px #0008}.stc>b{position:absolute;width:11px;height:11px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3c4,#8a5320 70%);box-shadow:0 1px 2px #0009}.stc h4{margin:0 0 7px;font:700 1.16rem/1.2 Lora,serif;text-align:center;text-shadow:0 1px #fff4c8}.stc-r{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}.stc-c{display:grid;justify-items:center;gap:1px;padding:5px 4px 8px;border-radius:10px;background:#5b2f1030;box-shadow:inset 0 2px 5px #4a240c90,0 1px #fff2c4;font:800 1.02rem/1.15 Nunito,sans-serif}.stc-c>svg{width:58px;height:80px}.stc-c span{display:flex;align-items:center;gap:6px;white-space:nowrap}.stc-c em{font:700 1.02rem Lora,serif}.stc-c strong{font-size:1.18rem}@media(max-width:480px){.stc{padding:15px 9px 12px}.stc-r{gap:5px}.stc-c span{gap:3px;font-size:.95rem}.stc-c span svg{width:21px}}</style><div class="stc"><b style="left:9px;top:9px"></b><b style="right:9px;top:9px"></b><b style="left:9px;bottom:9px"></b><b style="right:9px;bottom:9px"></b><h4>What one shovel of coal adds</h4><div class="stc-r">${add.map((a,k)=>`<div class="stc-c"><svg viewBox="0 0 60 84" aria-hidden="true">${k?'':defs('st')}${shovel(k)}</svg><em>${Cap(names[k])}</em>${a.map((v,j)=>`<span>${icon(j)}${j?'Steam':'Heat'} <strong>+${v}</strong></span>`).join('')}</div>`).join('')}</div></div>`
}
const A=v=>-125+250*Math.max(0,Math.min(TOP+1.4,v))/TOP
const pt=(a,r)=>{const t=(a-90)*Math.PI/180;return [+(r*Math.cos(t)).toFixed(2),+(r*Math.sin(t)).toFixed(2)]}
function dial(k,goal,x){
 const ticks=Array.from({length:TOP+1},(_,i)=>{const a=A(i),p=pt(a,57),q=pt(a,i%5?52:47);return `<path d="M${p}L${q}" stroke="#33200f" stroke-width="${i%5?1.300:2.800}"/>`+(i%10?'':`<text x="${pt(a,36)[0]}" y="${pt(a,36)[1]+5}" font-size="14.500" font-weight="800">${i}</text>`)}).join(''),g=A(goal),[sx,sy]=pt(g,72)
 return `<g transform="translate(${x} 92)" class="st-dial" data-d="${k}"><circle cy="4" r="82" fill="#02090c" opacity=".5"/><circle r="81" fill="url(#stbrass)" stroke="#3b1d0c" stroke-width="2"/><circle r="74" fill="none" stroke="#fff3c4" stroke-opacity=".7" stroke-width="1.500"/><circle r="63" fill="#33200f"/><circle r="61" fill="url(#stface)"/>
 <path d="M${pt(A(0),59.500)}A59.500 59.500 0 0 1 ${pt(A(10),59.500)}" stroke="${k?'#8fd3de':'#ffd77a'}" stroke-width="3" fill="none"/><path d="M${pt(A(10),59.500)}A59.500 59.500 0 0 1 ${pt(A(20),59.500)}" stroke="${k?'#3fa9bd':'#f29a3a'}" stroke-width="3" fill="none"/><path d="M${pt(A(20),59.500)}A59.500 59.500 0 0 1 ${pt(A(30),59.500)}" stroke="${k?'#17667e':'#d6402e'}" stroke-width="3" fill="none"/>
 <g font-family="Nunito,sans-serif" fill="#33200f" text-anchor="middle">${ticks}</g><g transform="translate(-13 -31)">${k?cloud:flame}</g>
 <path class="st-hit" d="M0 0L${pt(g-3.6,58)}L${pt(g+3.6,58)}Z" fill="#19b58f" opacity=".38"/><path d="M${pt(g,46)}L${pt(g,64)}" stroke="#0d8f70" stroke-width="4.500"/><path transform="translate(${sx} ${sy}) rotate(${g})" d="M-9-8H9L0 9Z" fill="#7dffd8" stroke="#06352c" stroke-width="2.200" stroke-linejoin="round"/>
 <rect x="-20" y="27" width="40" height="23" rx="6" fill="#22140a" stroke="#c79a55" stroke-width="1.500"/><text class="st-num" y="44.500" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="18" fill="#ffe9b8">0</text>
 <g class="st-needle" style="transform:rotate(${A(0)}deg)"><path d="M-4.500 13L0-52 4.500 13Q0 18-4.500 13Z" fill="url(#stred)" stroke="#4a0f10" stroke-width="1.400"/></g><circle r="8" fill="url(#stbrass)" stroke="#3b1d0c" stroke-width="1.500"/><path d="M-46-34Q-28-56 2-56" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".4" fill="none"/>
 <g transform="translate(0 74)"><path d="M-52-10H52L58 2 52 14H-52L-58 2Z" fill="url(#stbrass)" stroke="#3b1d0c" stroke-width="1.600"/><text y="7.500" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="16.500" fill="#33180a">${k?'Steam':'Heat'} ${goal}</text></g></g>`
}
export function mount(root,api){
 const {add,goal}=plan(api.seed),n=[0,0,0]
 let done=false,busy=0,timers=[],raf=0,shown=[0,0]
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches
 root.innerHTML=`<style>${css}
 .st-boil{flex:none;width:min(52vw,80vh,505px);filter:drop-shadow(0 8px 9px #0009)}
 .st-boil svg{display:block;width:100%;height:auto;overflow:visible}
 .st-needle{transition:transform 1.05s cubic-bezier(.3,1.35,.5,1)}
 .st-hit{transition:opacity .4s}.st-dial.ok .st-hit{opacity:.95}
 .st-fire{transform-box:fill-box;transform-origin:50% 100%;transition:transform .7s cubic-bezier(.3,1.400,.6,1)}
 .st-fire g{transform-box:fill-box;transform-origin:50% 100%;animation:stLick 1.100s ease-in-out infinite alternate}.st-fire g:nth-child(2){animation-duration:.8s}.st-fire g:nth-child(3){animation-duration:.95s}
 @keyframes stLick{to{transform:scale(1.050,.9) skewX(2.500deg)}}
 .st-heat{transition:opacity .7s}.st-lump{transition:opacity .3s}
 .st-boil.done .st-steam{animation:stPuff 1.700s infinite}.st-steam{opacity:0;transform-box:fill-box;transform-origin:50% 100%}.st-steam:nth-child(2n){animation-delay:.5s!important}
 @keyframes stPuff{0%{opacity:0;transform:translateY(6px) scale(.4)}30%{opacity:.85}100%{opacity:0;transform:translateY(-34px) scale(1.500)}}
 .st-boil.shake{animation:ktShake .5s}
 .st-rows{display:grid;gap:7px}
 .st-row{display:grid;grid-template-columns:44px 80px 32px 44px;align-items:center;justify-items:center;gap:8px;padding:3px 7px;border-radius:14px;background:linear-gradient(#0a2430,#103543);box-shadow:inset 0 2px 5px #0009,0 1px #ffffff1c}
 .st-row svg.sh{width:80px;height:43px;overflow:visible}
 .st-row output{font:700 27px/1 Lora,serif;color:#ffe9b8}
 .st-row .kt-key{width:44px;height:44px}
 .st-go{padding-inline:22px}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.st-boil{width:min(100%,560px)}}
 @media(min-height:521px) and (min-width:701px) and (orientation:portrait){.st-rows{grid-template-columns:repeat(3,auto)}.kt-side.st-side{max-width:none}.st-side p{max-width:430px}}
 @media(max-height:520px) and (orientation:landscape){.st-boil{width:min(54vw,calc((100dvh - 106px)*1.6))}.st-side{gap:5px!important}.st-side p{font-size:14.500px!important;line-height:1.200!important}.st-rows{gap:4px}.st-row{padding:1px 6px;gap:6px;grid-template-columns:44px 74px 26px 44px}.st-row svg.sh{width:74px;height:39px}.st-row .kt-key{height:40px;min-height:40px}.st-row output{font-size:23px}.st-side .kt-say{min-height:1.150em}}
 @media(prefers-reduced-motion:reduce){.st-needle,.st-fire{transition:none}.st-fire g,.st-boil.done .st-steam,.st-boil.shake{animation:none}}
 </style><div class="kt-wrap"><div class="st-boil"><svg viewBox="0 0 440 275" role="img" aria-label="Boiler. Heat goal ${goal[0]}, steam goal ${goal[1]}">${defs('st')}<defs><radialGradient id="stface" cx=".5" cy=".35" r=".8"><stop stop-color="#fffaf0"/><stop offset=".75" stop-color="#f0dfb8"/><stop offset="1" stop-color="#c9a76a"/></radialGradient><linearGradient id="stiron" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2d6a72"/><stop offset=".55" stop-color="#17424b"/><stop offset="1" stop-color="#0c262d"/></linearGradient><radialGradient id="stmouth" cx=".5" cy="1" r=".95"><stop stop-color="#ffcf5a"/><stop offset=".4" stop-color="#f0641c"/><stop offset="1" stop-color="#3a0d06"/></radialGradient><radialGradient id="stglow"><stop stop-color="#ff9a3a" stop-opacity=".9"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient><clipPath id="stclip"><path d="M163 262V212Q163 160 220 160T277 212V262Z"/></clipPath></defs>
  <path d="M212 6h16v30h-16zM58-2h22v24H58zM360-2h22v24h-22z" fill="url(#stcopper)" stroke="#3d170b" stroke-width="1.600"/>
  <rect x="4" y="12" width="432" height="260" rx="34" fill="url(#stcopper)" stroke="#3d170b" stroke-width="2"/><rect x="14" y="22" width="412" height="240" rx="26" fill="url(#stiron)" stroke="#06161a" stroke-width="2"/><rect x="19" y="27" width="402" height="230" rx="22" fill="none" stroke="#8fd3d0" stroke-opacity=".28" stroke-width="1.500"/>
  ${[...Array.from({length:15},(_,i)=>[36+i*26.300,17]),...Array.from({length:15},(_,i)=>[36+i*26.300,267]),...Array.from({length:7},(_,i)=>[9,52+i*30]),...Array.from({length:7},(_,i)=>[431,52+i*30])].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.900" fill="url(#stbrass)" stroke="#3d170b" stroke-width=".8"/>`).join('')}
  <circle class="st-heat" cx="220" cy="225" r="130" fill="url(#stglow)" opacity=".28"/>
  <path d="M152 266V210Q152 149 220 149T288 210V266Z" fill="url(#stbrass)" stroke="#3b1d0c" stroke-width="2"/><path d="M163 262V212Q163 160 220 160T277 212V262Z" fill="#160604" stroke="#3b1d0c" stroke-width="2"/>
  <g clip-path="url(#stclip)"><rect class="st-heat" x="160" y="155" width="120" height="110" fill="url(#stmouth)" opacity=".35"/><g class="st-fire" style="transform:scale(.25)"><g><path d="M178 262Q170 226 188 204 188 220 197 224 196 190 220 166 222 196 236 210 243 204 243 192 266 224 262 262Z" fill="#ff7a1c"/></g><g><path d="M190 262Q186 236 201 220 202 234 210 236 211 210 224 194 226 218 236 228 241 224 242 216 254 238 250 262Z" fill="#ffb53a"/></g><g><path d="M203 262Q201 246 213 234 215 242 219 243 220 228 228 220 233 240 238 246 240 256 236 262Z" fill="#fff0a8"/></g></g>
  <g class="st-coal">${Array.from({length:15},(_,i)=>{const row=i<7?0:i<12?1:2,x=[172,188,204,220,236,252,268,180,199,220,241,260,196,220,244][i],y=258-row*11;return `<g class="st-lump" opacity="0" transform="translate(${x} ${y}) rotate(${i*47})"><path d="M-10-3L-4-9 6-8 11 0 6 8-6 8Z" fill="#1c1310" stroke="#ff8a2a" stroke-width="1.600"/><path d="M-5-4L2 0 6-5" stroke="#ff5a1a" stroke-width="1.400" fill="none"/></g>`}).join('')}</g></g>
  <path d="M170 262h100" stroke="#0a0504" stroke-width="7"/><path d="M178 253v12M192 253v12M206 253v12M220 253v12M234 253v12M248 253v12M262 253v12" stroke="#3b444a" stroke-width="4"/>
  ${dial(0,goal[0],100)}${dial(1,goal[1],340)}
  <g transform="translate(76 219)"><rect x="-44" y="-24" width="88" height="54" rx="7" fill="url(#stbrass)" stroke="#3b1d0c" stroke-width="1.500"/><path d="M-27-13h54M-32 0h64M-30 10h60M-22 19h44" stroke="#5b2f10" stroke-width="2.200" stroke-dasharray="9 4 14 5" opacity=".75"/></g><g transform="translate(362 222)"><circle r="26" fill="none" stroke="#5a1213" stroke-width="9"/><circle r="26" fill="none" stroke="#d6473d" stroke-width="6"/>${[0,60,120].map(a=>`<path transform="rotate(${a})" d="M-24 0H24" stroke="#a92a25" stroke-width="5"/>`).join('')}<circle r="8" fill="url(#stbrass)" stroke="#3b1d0c"/></g>
  <g fill="#f2fdff">${[70,220,370,200,95].map((x,i)=>`<path class="st-steam" transform="translate(${x-20} ${-10-i%2*6})" d="M4 20q-8-2-4-9 1-6 8-5 3-8 11-5 8-2 9 6 8 1 6 8-1 6-9 5Z"/>`).join('')}</g></svg></div>
 <div class="kt-side st-side"><p>Load coal to hit both <b>green marks</b> at once. The <strong>brass plate</strong> shows what each shovel adds.</p>
 <div class="st-rows">${names.map((s,k)=>`<div class="st-row"><button class="kt-key" data-k="${k}" data-v="-1" aria-label="One ${s} shovel less">${ui.minus}</button><svg class="sh" viewBox="-82 9 80 42" aria-hidden="true"><g transform="rotate(90)">${shovel(k)}</g></svg><output aria-label="${Cap(s)} shovels">0</output><button class="kt-key" data-k="${k}" data-v="1" aria-label="One ${s} shovel more">${ui.plus}</button></div>`).join('')}</div>
 <button class="kt-btn gold st-go" data-go>Stoke the fire</button><span class="kt-say" role="status"></span></div></div>`
 const boil=root.querySelector('.st-boil'),say=root.querySelector('.kt-say'),outs=[...root.querySelectorAll('output')],keys=[...root.querySelectorAll('[data-k]')],go=root.querySelector('[data-go]'),dials=[...root.querySelectorAll('.st-dial')],fire=root.querySelector('.st-fire'),heat=[...root.querySelectorAll('.st-heat')],lumps=[...root.querySelectorAll('.st-lump')]
 const total=()=>n[0]+n[1]+n[2]
 function paint(){outs.forEach((o,k)=>o.textContent=n[k]);keys.forEach(b=>{const k=+b.dataset.k;b.disabled=!!busy||done||(+b.dataset.v>0?n[k]>=MAX:n[k]<=0)});go.disabled=!!busy||done||!total();lumps.forEach((l,i)=>l.setAttribute('opacity',i<total()?1:0))}
 // numbers under the needles count along with them
 function roll(to){const from=[...shown],t0=performance.now();cancelAnimationFrame(raf);const f=t=>{const q=still?1:Math.min(1,(t-t0)/850);shown=from.map((v,k)=>v+(to[k]-v)*q);dials.forEach((d,k)=>d.querySelector('.st-num').textContent=Math.round(shown[k]));if(q<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
 function set(v){dials.forEach((d,k)=>d.querySelector('.st-needle').style.transform=`rotate(${A(v[k])}deg)`);fire.style.transform=`scale(${Math.min(1.120,.35+v[0]/34)})`;heat.forEach((h,i)=>h.setAttribute('opacity',Math.min(1,(i?.35:.28)+v[0]/30)));roll(v)}
 const tell=(v,k)=>{const d=v[k]-goal[k];return (k?'Steam':'Heat')+(d?' is '+Math.abs(d)+(d>0?' too high':' too low'):' is just right')}
 function stoke(){
  const v=[0,1].map(k=>n.reduce((t,c,i)=>t+c*add[i][k],0));busy=1;say.textContent='';paint();api.fx('gear');dials.forEach(d=>d.classList.remove('ok'));set(v)
  timers.push(setTimeout(()=>{
   busy=0;const ok=[0,1].map(k=>v[k]===goal[k]);dials.forEach((d,k)=>d.classList.toggle('ok',ok[k]))
   if(ok[0]&&ok[1]){done=true;boil.classList.add('done');say.textContent='Full steam!';paint();api.fx('whoosh');api.solve();return}
   say.textContent=tell(v,0)+'. '+tell(v,1)+'.';api.fx('error');boil.classList.add('shake');timers.push(setTimeout(()=>boil.classList.remove('shake'),520));paint()
  },still?60:1050))
 }
 const press=e=>{
  const b=e.target.closest('button');if(!b||b.disabled||busy||done)return
  if(b.dataset.k){const k=+b.dataset.k;n[k]=Math.max(0,Math.min(MAX,n[k]+ +b.dataset.v));api.fx(+b.dataset.v>0?'clink':'tap');say.textContent='';paint()}
  else if('go' in b.dataset)stoke()
 }
 root.addEventListener('click',press);paint()
 return ()=>{timers.forEach(clearTimeout);cancelAnimationFrame(raf);root.removeEventListener('click',press)}
}
