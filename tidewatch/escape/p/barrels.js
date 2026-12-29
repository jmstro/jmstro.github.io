// The smugglers' crane: move the whole stack to the flag, a bigger barrel never on a smaller one.
import {rng,drag,defs,css,ui} from '../kit.js'
// at[i] is the platform of barrel i, 0 the smallest. Every arrangement is one of 81.
const top=(at,p)=>at.indexOf(p)
const can=(at,a,b)=>{const i=top(at,a),j=top(at,b);return i>=0&&a!==b&&(j<0||j>i)}
function way(from,goal){
 const key=a=>a.join(''),seen=new Map([[key(from),null]]),line=[from]
 for(const at of line){
  if(at.every(p=>p===goal)){const out=[];let k=key(at);while(seen.get(k)){const [prev,a,b]=seen.get(k);out.unshift([a,b]);k=prev}return out}
  for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(can(at,a,b)){const n=[...at];n[top(at,a)]=b;if(!seen.has(key(n))){seen.set(key(n),[key(at),a,b]);line.push(n)}}
 }
}
const memo=new Map()
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*29+11),goal=r.int(3)
 for(;;){
  const at=[r.int(3),r.int(3),r.int(3),r.int(3)]
  if(at[3]===goal||at[2]===goal)continue
  const moves=way(at,goal)
  if(moves.length>8&&moves.length<16){const p={goal,at,moves};memo.set(seed,p);return p}
 }
}
export const answer=seed=>plan(seed).moves
export function hints(seed){
 const {goal,moves}=plan(seed)
 return ['Barrel 4 is the biggest, so it has to land on platform '+(goal+1)+' first. For that, platform '+(goal+1)+' must be empty and barrel 4 must be free.',
 'From the start, begin like this: '+moves.slice(0,4).map(([a,b])=>(a+1)+' to '+(b+1)).join(', then ')+'. The whole job takes '+moves.length+' lifts.',
 'Reset first. Each step is a lift from one platform to another: '+moves.map(([a,b])=>(a+1)+' to '+(b+1)).join(', ')+'.']
}
const W=600,H=372,X=[112,300,488],FLOOR=318,HANG=92
const size=[[92,46],[118,52],[146,58],[172,64]],paint_=[['#fff3d6','#cdb98f','#7b2430'],['#35c2b4','#127a78','#fff3d6'],['#ffd05a','#cf8b22','#5a2a12'],['#e8564a','#8f1f24','#fff3d6']]
function cask(i){
 const [w,h]=size[i],a=w/2,b=h/2,[c1,c2,ink]=paint_[i],k=a*.86
 return `<g class="ba-cask" data-cask="${i}"><path d="M${-k} ${-b}Q${-a*1.12} 0 ${-k} ${b}H${k}Q${a*1.12} 0 ${k} ${-b}Z" fill="url(#bastave)" stroke="#2a130a" stroke-width="2"/>
 ${[-.62,-.3,.02,.34,.66].map(t=>`<path d="M${t*k} ${-b}Q${t*a*1.12} 0 ${t*k} ${b}" stroke="#3a1c0e" stroke-width="1.5" fill="none" opacity=".75"/>`).join('')}
 <path d="M${-a*.975} ${-h*.2}Q${-a*1.02} 0 ${-a*.975} ${h*.2}H${a*.975}Q${a*1.02} 0 ${a*.975} ${-h*.2}Z" fill="${c1}"/><path d="M${-a*.985} ${h*.02}Q${-a*.99} ${h*.1} ${-a*.975} ${h*.2}H${a*.975}Q${a*.99} ${h*.1} ${a*.985} ${h*.02}Z" fill="${c2}" opacity=".55"/>
 ${[-.36,.36].map(t=>`<rect x="${-a*.955}" y="${t*h-h*.065}" width="${a*1.91}" height="${h*.13}" rx="2" fill="url(#basteel)" stroke="#1d2731" stroke-width="1.2"/>${[-.8,-.3,.3,.8].map(q=>`<circle cx="${q*a}" cy="${t*h}" r="1.6" fill="#24313c"/>`).join('')}`).join('')}
 <path d="M${-k*.78} ${-b+3}Q${-a*.9} 0 ${-k*.78} ${b-3}" stroke="#fff" stroke-width="5" opacity=".22" fill="none" stroke-linecap="round"/>
 <circle r="${h*.27}" fill="${c1}" stroke="${ink}" stroke-width="2"/><text y="${h*.17}" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="${h*.46}" fill="${ink}">${i+1}</text></g>`
}
const stage=(p,goal)=>`<g transform="translate(${X[p]} ${FLOOR})"><ellipse cx="0" cy="44" rx="98" ry="9" fill="#02121c" opacity=".6"/>${p===goal?`<g><path d="M82 4V-92" stroke="#e0b872" stroke-width="5" stroke-linecap="round"/><circle cx="82" cy="-95" r="5" fill="url(#babrass)"/><path class="ba-flag" d="M80-90q-17-7-31 0t-15 2v30q8 4 15-2t31 0z" fill="url(#bared)" stroke="#4c1013" stroke-width="1.5"/><path d="M57-84l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#ffe7a8"/></g>`:''}
 <path d="M-90 8h180l-7 30q-83 12-166 0z" fill="url(#bastone)" stroke="#1a2033" stroke-width="2"/><path d="M-84 22h168M-40 10v12M30 10v12M-62 22l-2 17M0 22v21M58 22l3 18" stroke="#252c42" stroke-width="1.6" opacity=".8"/>
 <rect x="-95" y="0" width="190" height="11" rx="3" fill="url(#bawood)" stroke="#2a130a" stroke-width="1.6"/><path d="M-90 3H90" stroke="#e0a566" stroke-width="1.4" opacity=".7"/>
 <circle cy="28" r="13" fill="${p===goal?'url(#babrass)':'#16243a'}" stroke="${p===goal?'#5a3413':'#b98f55'}" stroke-width="2"/><text y="34" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="18" fill="${p===goal?'#3b210d':'#ffe7ae'}">${p+1}</text></g>`
const scene=goal=>`${defs('ba')}<defs><linearGradient id="bastave" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#4a2411"/><stop offset=".22" stop-color="#b87843"/><stop offset=".4" stop-color="#d99a5c"/><stop offset=".72" stop-color="#8d5129"/><stop offset="1" stop-color="#3d1c0d"/></linearGradient><linearGradient id="baair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b3f7d"/><stop offset=".6" stop-color="#4f97cc"/><stop offset="1" stop-color="#8fd0dc"/></linearGradient><linearGradient id="basky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101238"/><stop offset=".55" stop-color="#1c4178"/><stop offset="1" stop-color="#137b82"/></linearGradient></defs>
 <rect width="600" height="372" fill="url(#basky)"/><path d="M150 300l14-62-10-46 26-44 40-34 52-22 56 4 50 16 44 40 12 50 24 40-8 58z" fill="#0b1236"/><path d="M168 300l10-58-8-46 24-40 38-30 48-18 50 4 46 16 38 34 12 48 18 38-6 52z" fill="url(#baair)"/><path d="M196 188q24-14 50-4 22-16 46-2 20-6 30 6-60 12-126 0zM330 212q18-10 38-3 20-9 40 1l8 4q-44 9-86-2z" fill="#cfe6f7" opacity=".45"/><path d="M168 300l10-58h258l8 58z" fill="#17858f"/><path d="M178 242h258" stroke="#bff5ee" stroke-width="2" opacity=".7"/><circle cx="356" cy="164" r="34" fill="#dff3ff" opacity=".25"/><circle cx="356" cy="164" r="20" fill="#fff8df"/><circle cx="350" cy="160" r="4" fill="#e6d9b4"/><circle cx="362" cy="169" r="3" fill="#e6d9b4"/><path d="M322 248h66m-56 9h46m-40 9h34m-28 9h20" stroke="#f2fff6" stroke-width="3" opacity=".75" stroke-linecap="round"/><path d="M236 240h40l-6 9h-28zM254 240v-26l16 22h-14M252 238l-12 0 12-20z" fill="#16264e"/>
 <path d="M0 0h600v60l-40 24-26-20-34 34-36-24-42 16-32-26-40 14-44-20-48 18-36-16-46 30-30-22-42 26-34-26-34 22-36-30z" fill="#1a1c4a"/><path d="M0 0h600v44l-52 18-40-18-60 24-58-20-70 12-68-16-66 18-58-20-64 22-64-28z" fill="#0c0e2c"/>
 <path d="M0 372V290q40-22 90-8t104 0 98 6 110-8 104 4 94-2v90z" fill="#263052"/><path d="M0 372v-46q90-16 190-4t210 0 200 0v50z" fill="#101a35"/><g fill="#76f2e4" opacity=".55"><path d="M8 306l8-40 11 41zM28 308l6-24 8 25zM574 306l8-46 12 47zM562 308l5-22 7 23z"/></g>
 <g><rect x="16" y="26" width="568" height="19" rx="4" fill="url(#bawood)" stroke="#2a130a" stroke-width="2"/><path d="M20 31h560" stroke="#dba067" stroke-width="1.6" opacity=".6"/>${[30,205,395,570].map(x=>`<rect x="${x-9}" y="22" width="18" height="27" rx="3" fill="url(#basteel)" stroke="#202b36" stroke-width="1.5"/><circle cx="${x}" cy="29" r="2" fill="#28343f"/><circle cx="${x}" cy="42" r="2" fill="#28343f"/>`).join('')}</g>
 ${[0,1,2].map(p=>stage(p,goal)).join('')}
 <g class="ba-trolley"><rect x="-30" y="19" width="60" height="16" rx="6" fill="url(#bared)" stroke="#3c0d10" stroke-width="2"/>${[-17,17].map(x=>`<circle cx="${x}" cy="21" r="9" fill="url(#babrass)" stroke="#40200c" stroke-width="1.6"/><circle cx="${x}" cy="21" r="3" fill="#40200c"/>`).join('')}<path d="M-9 35h18l-4 11h-10z" fill="url(#basteel)" stroke="#202b36" stroke-width="1.4"/></g>
 <g class="ba-hook"><path class="ba-rope" d="M0-240V0" stroke="#3f2a16" stroke-width="7"/><path d="M0-240V0" stroke="#d9b170" stroke-width="4.4" stroke-dasharray="6 3"/><path d="M-9-4h18l-3 12h-12z" fill="url(#babrass)" stroke="#40200c" stroke-width="1.5"/><path d="M0 8v5a8 8 0 1 1-8 8" fill="none" stroke="#24313c" stroke-width="7" stroke-linecap="round"/><path d="M0 8v5a8 8 0 1 1-8 8" fill="none" stroke="url(#basteel)" stroke-width="4" stroke-linecap="round"/></g>
 <g class="ba-slings"></g>${[3,2,1,0].map(cask).join('')}`
const style=`<style>${css}
.ba-board{position:relative;aspect-ratio:600/372;border-radius:10px;overflow:hidden}
.kt-wide.ba-frame{padding:8px}
.ba-board>svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.ba-cols{position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);pointer-events:none}
.ba-cols button{background:none;border:0;border-radius:12px;min-width:0}.ba-cols button:focus-visible{outline:3px solid #74fffc;outline-offset:-5px}
.ba-cask,.ba-trolley,.ba-hook{transition:transform .22s ease-in-out}.ba-now .ba-cask,.ba-now .ba-trolley,.ba-now .ba-hook{transition:none}
.ba-up{filter:drop-shadow(0 7px 5px #0009)}
.ba-frame.ba-won{box-shadow:0 0 0 3px #ffe08a,0 0 34px #ffc557}.ba-won .ba-cask{filter:drop-shadow(0 0 7px #ffd777)}
.ba-flag{transform-origin:80px -75px;animation:baFlag 2.4s ease-in-out infinite alternate}@keyframes baFlag{to{transform:skewY(5deg) scaleX(.94)}}
.ba-n{font:700 16px var(--serif);color:#ffe7ae}
@media(prefers-reduced-motion:reduce){.ba-flag{animation:none}.ba-cask,.ba-trolley,.ba-hook{transition:none}}
</style>`
export function mount(root,api){
 const {goal,at:first}=plan(api.seed)
 let at=[...first],past=[],held=-1,x=X[1],done=false,late=[],fresh=false
 root.innerHTML=style+`<div class="kt-wrap"><div class="kt-panel kt-wide ba-frame"><div class="ba-board"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${scene(goal)}</svg><div class="ba-cols">${X.map((_,p)=>`<button type="button" data-p="${p}"></button>`).join('')}</div></div></div>
 <div class="kt-side"><p>Move all four barrels to the <b>flag</b>, one at a time. A bigger barrel may <strong>never sit on a smaller one</strong>.</p><span class="kt-say" role="status"></span><div class="kt-row"><button class="kt-btn" data-do="undo">${ui.undo}Undo</button><button class="kt-btn" data-do="reset">${ui.reset}Reset</button></div></div></div>`
 const board=root.querySelector('.ba-board'),frame=root.querySelector('.ba-frame'),svg=board.querySelector('svg'),casks=[0,1,2,3].map(i=>svg.querySelector(`[data-cask="${i}"]`)),cols=[...root.querySelectorAll('.ba-cols button')],say=root.querySelector('.kt-say'),tip='Tap a platform to lift its top barrel.',trolley=svg.querySelector('.ba-trolley'),hook=svg.querySelector('.ba-hook'),undo=root.querySelector('[data-do=undo]')
 const rest=i=>{let y=FLOOR;for(let k=3;k>i;k--)if(at[k]===at[i]&&k!==held)y-=size[k][1];return y-size[i][1]/2}
 const put=(el,a,b)=>el.style.transform=`translate(${a}px,${b}px)`
 const later=(f,ms)=>late.push(setTimeout(f,ms))
 function paint(){
  casks.forEach((el,i)=>{el.classList.toggle('ba-up',i===held);i===held?put(el,x,HANG+size[i][1]/2):put(el,X[at[i]],rest(i))})
  put(trolley,x,0);put(hook,x,held<0?66:HANG-22)
  board.dataset.at=at.join('');board.dataset.held=held;undo.disabled=done||!past.length&&held<0
  cols.forEach((b,p)=>{const on=[3,2,1,0].filter(i=>at[i]===p&&i!==held).map(i=>i+1);b.setAttribute('aria-label','Platform '+(p+1)+(p===goal?', the flag':'')+'. '+(on.length?'Barrels '+on.join(', ')+' from the bottom':'Empty')+(held>=0?'. Lower barrel '+(held+1)+' here':'. Lift the top barrel'))})
 }
 function lift(p){
  const i=top(at,p);if(i<0){api.fx('tap');say.textContent='That platform is empty.';return false}
  held=i;x=X[p];api.fx('gear');say.textContent='Barrel '+(i+1)+' is on the hook. Where to?';paint();return true
 }
 function lower(p){
  const i=held,from=at[i]
  if(p!==from&&!can(at,from,p)){api.fx('error');say.textContent='Barrel '+(i+1)+' is bigger than the one there. It would crush it!';x=X[from];frame.classList.remove('kt-shake');void frame.offsetWidth;frame.classList.add('kt-shake');paint();return}
  x=X[p];paint();held=-1
  if(p!==from){past.push([...at]);at[i]=p}
  const won=at.every(v=>v===goal);if(won)done=true
  later(()=>{paint();api.fx(p===from?'tap':'clink')},matchMedia('(prefers-reduced-motion:reduce)').matches?0:170)
  say.textContent=won?'Safe and stacked!':past.length+(past.length===1?' lift so far.':' lifts so far.')
  board.dataset.at=at.join('');board.dataset.held=-1
  if(won){frame.classList.add('ba-won');api.solve()}
 }
 const spot=v=>Math.max(0,Math.min(2,Math.floor(v/board.clientWidth*3)))
 const off=drag(board,{
  start(a){if(done)return false;fresh=held<0;if(fresh&&!lift(spot(a)))return false},
  move(a){if(held<0)return;if(!board.classList.contains('ba-now'))board.classList.add('ba-now');x=Math.max(70,Math.min(W-70,a/board.clientWidth*W));put(casks[held],x,HANG+size[held][1]/2);put(trolley,x,0);put(hook,x,HANG-22)},
  end(a){board.classList.remove('ba-now');if(held<0)return;const p=spot(a);if(fresh&&p===at[held]){x=X[p];paint();return}lower(p)}
 })
 function press(e){
  const b=e.target.closest('button');if(!b||done)return
  if(b.dataset.p&&e.detail===0){held<0?lift(+b.dataset.p):lower(+b.dataset.p)}
  if(b.dataset.do==='undo'){if(held>=0){x=X[at[held]];held=-1}else if(past.length)at=past.pop();api.fx('paper');say.textContent=tip;paint()}
  if(b.dataset.do==='reset'){at=[...first];past=[];held=-1;x=X[1];api.fx('gear');say.textContent=tip;paint()}
 }
 say.textContent=tip;paint();root.addEventListener('click',press)
 return ()=>{late.forEach(clearTimeout);off();root.removeEventListener('click',press)}
}
