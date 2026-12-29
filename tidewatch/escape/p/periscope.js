// Turn the periscope and take the bearing of the three islands on the pilot's card.
// Ten islands stand 36 degrees apart. Outline, light and half of the compass together name just one of them.
import {rng,css,ui,defs,drag} from '../kit.js'
const N=10,at=i=>9+i*36,SIDES=['north','east','south','west']
const turn=d=>((d%360)+540)%360-180
const inHalf=(i,s)=>Math.abs(turn(at(i)-s*90))<90
const shapes=[
 {n:'one tall peak',d:'M-34 0Q-24-3-17-15L-3-40Q1-45 5-39L16-19Q24-5 34 0Z',top:[1,-41],hi:'M-3-40Q1-45 5-39L10-30 3-24-1-31-7-26Z'},
 {n:'two peaks',d:'M-34 0L-19-29Q-16-33-13-28L-3-13 11-36Q14-40 17-35L34 0Z',top:[14,-37],hi:'M11-36Q14-40 17-35L22-25 15-21 11-27 7-25ZM-19-29Q-16-33-13-28L-10-23-15-20-21-22Z'},
 {n:'a flat top',d:'M-34 0L-27-24Q-26-28-21-28H20Q25-28 26-24L34 0Z',top:[8,-27],hi:'M-27-24Q-26-28-21-28H20Q25-28 26-24L24-21 12-23 0-20-14-23-26-20Z'},
 {n:'an arch',d:'M-34 0L-28-26Q-22-37 0-37T28-26L34 0H18Q17-21 0-21T-18 0Z',top:[-2,-36],hi:'M-28-26Q-22-37 0-37T28-26L20-30 8-33-6-32-18-29Z'},
 {n:'a round hill',d:'M-34 0Q-32-33 0-33T34 0Z',top:[0,-32],hi:'M-27-18Q-20-33 0-33T27-18Q16-28 0-27T-27-18Z'},
 {n:'three sharp rocks',d:'M-34 0L-24-25-16-9-1-42 11-12 22-27 34 0Z',top:[-1,-39],hi:'M-1-42L5-28-1-24-7-29ZM-24-25L-20-17-25-15-28-17ZM22-27L26-19 21-16 18-20Z'}]
const lights=[['S','one short flash'],['SS','two short flashes'],['SSS','three short flashes'],['LS','one long flash, one short'],['SL','one short flash, one long'],['LL','two long flashes']]
const memo=new Map()
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*61+29),S=r.shuffle([0,1,2,3,4,5]).slice(0,4),L=r.shuffle([0,1,2,3,4,5]).slice(0,4);let isles,goals
 // each pair of facts must leave two islands or more, all three together just one
 const faults=()=>{let f=0;for(const [i,d] of goals){const [s,l]=isles[i];let all=0,sl=0,sd=0,ld=0;isles.forEach(([a,b],j)=>{const h=inHalf(j,d);if(a===s&&b===l){sl++;if(h)all++}if(a===s&&h)sd++;if(b===l&&h)ld++});f+=(all-1)*2+(sl<2)+(sd<2)+(ld<2)}return f}
 for(let ok=false;!ok;){
  const d=r.shuffle([0,1,2,3]),spots=r.shuffle([...Array(N).keys()]);goals=[];isles=Array.from({length:N},()=>[r.pick(S),r.pick(L)])
  for(const e of d.slice(0,3)){const i=spots.find(j=>inHalf(j,e)&&!goals.some(g=>g[0]===j));goals.push([i,e])}
  const gs=r.shuffle(S),gl=r.shuffle(L);goals.forEach(([i],k)=>{isles[i]=[gs[k],gl[k]]})
  const free=spots.filter(j=>!goals.some(g=>g[0]===j));let f=faults()
  for(let n=0;n<260&&f;n++){const j=r.pick(free),old=isles[j];isles[j]=[r.pick(S),r.pick(L)];const g=faults();if(g<=f)f=g;else isles[j]=old}
  ok=!f
 }
 let from=r.int(N);while(goals.some(([i])=>i===from))from=(from+1)%N
 const p={isles,goals,from};memo.set(seed,p);return p
}
export const answer=seed=>plan(seed).goals.map(([i])=>i)
export function hints(seed){
 const {isles,goals}=plan(seed),[i,d]=goals[0],[s,l]=isles[i]
 return ['The pilot’s card shows three islands. Each one has its own outline, its own light and its own half of the compass. All three facts must fit.',
  'Island 1 is '+shapes[s].n+' with '+lights[l][1]+'. Look '+SIDES[d]+'. The dial reads '+at(i)+' there.',
  'Reset first. Turn until the dial reads '+at(i)+' and press Take bearing. Do the same at '+at(goals[1][0])+', then at '+at(goals[2][0])+'.']
}
const beat=l=>[...lights[l][0]].map(c=>c==='S'?'<i class="s"></i>':'<i class="l"></i>').join('')
const tower=(s,ink)=>{const [x,y]=shapes[s].top;return `<path d="M${x-3} ${y+2}l1-11h4l1 11Z" fill="${ink}"/>`}
export function clue(seed){
 const {isles,goals}=plan(seed)
 const half=d=>`<svg viewBox="-32 -32 64 64" width="66" aria-hidden="true"><circle r="21" fill="#fff6dc" stroke="#6b4420" stroke-width="2"/><path d="M0-21A21 21 0 0 1 0 21Z" fill="#c4502f" transform="rotate(${d*90-90})"/><path d="M0-19L4 0 0 19-4 0Z" fill="#3b2413" transform="rotate(${d*90})"/><g font-family="Nunito,sans-serif" font-weight="900" font-size="11" text-anchor="middle" fill="#3b2413"><text y="-23">N</text><text x="27" y="4">E</text><text y="31.500">S</text><text x="-27" y="4">W</text></g></svg>`
 return `<style>.pr-card{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:10px;border-radius:12px;background:linear-gradient(120deg,#f6e7bf,#d9bd84);color:#3b2413;font-weight:800;box-shadow:inset 0 0 26px #a8743a66}
 .pr-card>div{display:grid;justify-items:center;align-content:start;gap:3px;padding:2px 3px;border-left:2px dashed #a8743a66;font-size:14.500px;line-height:1.2;text-align:center}.pr-card>div:first-child{border:0}
 .pr-card>div>b{display:grid;place-items:center;width:27px;height:27px;border-radius:50%;background:#7a2f1c;color:#ffeec6;font:700 16px Lora,serif}
 .pr-beat{display:inline-flex;gap:5px;align-items:center;height:18px}.pr-beat i{display:block;height:12px;border-radius:6px;background:#c4502f;border:1.500px solid #7a2f1c}.pr-beat .s{width:12px}.pr-beat .l{width:31px}</style>
 <div class="pr-card">${goals.map(([i,d],k)=>{const [s,l]=isles[i];return `<div><b>${k+1}</b><svg viewBox="-40 -56 80 62" width="100" aria-label="${shapes[s].n}"><path d="${shapes[s].d}" fill="#6e5a3c" stroke="#3b2413" stroke-width="2" stroke-linejoin="round"/>${tower(s,'#3b2413')}<circle cx="${shapes[s].top[0]}" cy="${shapes[s].top[1]-10}" r="3.500" fill="#c4502f"/><path d="M-40 2q5-4 10 0t10 0 10 0 10 0 10 0 10 0 10 0 10 0" fill="none" stroke="#2f7f8a" stroke-width="2.400"/></svg><span class="pr-beat" aria-label="${lights[l][1]}">${beat(l)}</span>${half(d)}<span>Look ${SIDES[d]}</span></div>`}).join('')}</div>`
}
export function mount(root,api){
 const {isles,goals,from}=plan(api.seed),K=2.7,still=matchMedia('(prefers-reduced-motion:reduce)').matches
 let idx=from,head=at(from),aim=at(from),slots=[null,null,null],cur=0,done=false,raf=0,tick=0,last=0
 const isle=(q,i)=>{const s=shapes[q[0]],[x,y]=s.top;return `<g data-isle="${i}"><path d="${s.d}" fill="url(#prrock)" stroke="#0b1c33" stroke-width="1.500" stroke-linejoin="round"/><path d="${s.hi}" fill="#9fc3d6" opacity=".55"/><path d="M-36 1q9-4 18 0t18 0 18 0 18 0" fill="none" stroke="#d6fbf6" stroke-width="1.700" opacity=".7"/><path d="M${x-3.200} ${y+2}l1-12h4.400l1 12Z" fill="#f4e6c8" stroke="#3a2a22" stroke-width=".8"/><path d="M${x-2.500} ${y-5}h5" stroke="#c4402f" stroke-width="2.500"/><path d="M${x-3.500} ${y-10}h7l-1.500-4h-4Z" fill="#8a3226"/><g class="pr-lit"><circle cx="${x}" cy="${y-11}" r="25" fill="url(#prglow)"/><path d="M${x-24} ${y-11}h48M${x} ${y-29}v36" stroke="#fff6d0" stroke-width="1.200" opacity=".8"/><circle cx="${x}" cy="${y-11}" r="4.500" fill="#fffbe6"/></g></g>`}
 const ticks=Array.from({length:24},(_,i)=>i*15)
 root.innerHTML=`<style>${css}
 .pr-board{position:relative;width:min(56vw,74vh,500px);flex:none}
 .pr-board>svg{display:block;width:100%;height:auto;overflow:visible}
 .pr-lens{position:absolute;left:19.700%;top:8.300%;width:60.600%;height:81%;border-radius:50%;cursor:grab;touch-action:none}
 .pr-hand{position:absolute;top:33%;width:17%;height:32%;min-width:44px;border:0;padding:0;border-radius:16px;color:#ffe9c4;display:grid;place-items:center;background:repeating-linear-gradient(0deg,#0002 0 2px,#0000 2px 7px),linear-gradient(90deg,#6d1519,#d2443c 38%,#e8695a 48%,#a82a2a 70%,#5c1014);border:2px solid #edc27a;box-shadow:inset 0 2px #ffffff40,0 5px 10px #000a}
 .pr-hand svg{width:30px;height:30px;filter:drop-shadow(0 2px 2px #0008)}.pr-hand:active{filter:brightness(1.25);transform:translateY(2px)}.pr-hand:focus-visible,.pr-slots button:focus-visible{outline:3px solid #74fffc;outline-offset:2px}
 .pr-l{left:0}.pr-r{right:0}
 .pr-lit{opacity:0;transition:opacity .09s}.pr-lit.on{opacity:1}
 .pr-read{display:flex;align-items:center;justify-content:center;gap:12px;min-width:200px;padding:5px 14px;border-radius:12px;border:2px solid #c99b56;background:linear-gradient(#04141f,#0b2a3a);box-shadow:inset 0 2px 8px #000a}
 .pr-read b{font:700 21px/1 var(--serif,Lora),serif;color:#ffe2a0;min-width:52px;font-variant-numeric:tabular-nums}
 .pr-beat{display:inline-flex;gap:6px;align-items:center;min-width:96px;justify-content:center;height:22px}.pr-beat i{display:block;height:14px;border-radius:7px;background:#16323d;border:2px solid #8a7340}.pr-beat .s{width:14px}.pr-beat .l{width:36px}.pr-beat .on{background:#fff3b8;border-color:#ffe07a;box-shadow:0 0 10px #ffd968}
 .pr-slots{display:flex;gap:9px;justify-content:center}
 .pr-slots button{position:relative;width:72px;height:54px;padding:0;border-radius:11px;border:2px solid #a97f42;background:radial-gradient(ellipse at 50% 0,#2b5d73,#0d2b3c 75%);box-shadow:inset 0 1px #fff3,0 3px #04141d;color:#ffe9b8;overflow:hidden}
 .pr-slots button em{position:absolute;left:3px;top:3px;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#e9bd6e;color:#3b210d;font:900 14px/1 Nunito,sans-serif}
 .pr-slots svg{position:absolute;left:17px;top:3px;width:52px;height:31px}.pr-slots span{position:absolute;left:0;right:0;bottom:3px;font:800 14px/1 Nunito,sans-serif}
 .pr-slots .cur{border-color:#74fff0;box-shadow:inset 0 1px #fff3,0 0 12px #52f0dc99}.pr-slots .good{border-color:#ffe07a;background:radial-gradient(ellipse at 50% 0,#3f8f7a,#12463f 75%)}
 .pr-won .pr-lit{opacity:1}.pr-dawn{opacity:0;transition:opacity 1.200s}.pr-won .pr-dawn{opacity:1}
 @media(max-height:520px) and (orientation:landscape){.pr-board{width:min(50vw,calc((100dvh - 104px)*1.300),400px)}.pr-slots button{width:66px;height:48px}.pr-slots svg{height:27px}.pr-read{padding:3px 12px}.pr-read b{font-size:19px}}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.pr-board{width:min(100%,60vh,560px)}}
 </style><div class="kt-wrap"><div class="pr-board"><svg viewBox="0 0 320 246" aria-hidden="true">${defs('pr')}<defs>
 <linearGradient id="prsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2566"/><stop offset=".55" stop-color="#5a4fa8"/><stop offset=".85" stop-color="#d98aa8"/><stop offset="1" stop-color="#ffc796"/></linearGradient><linearGradient id="prday" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fa9dd"/><stop offset=".7" stop-color="#ffd9a0"/><stop offset="1" stop-color="#fff2c4"/></linearGradient>
 <linearGradient id="prwave" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#58b9c4"/><stop offset=".25" stop-color="#1b7f98"/><stop offset="1" stop-color="#0a3a5c"/></linearGradient><linearGradient id="prrock" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b6f9a"/><stop offset=".6" stop-color="#2f3f68"/><stop offset="1" stop-color="#1b2748"/></linearGradient>
 <radialGradient id="prvig"><stop offset=".72" stop-color="#021018" stop-opacity="0"/><stop offset="1" stop-color="#021018" stop-opacity=".85"/></radialGradient><clipPath id="prclip"><circle cx="160" cy="120" r="97"/></clipPath></defs>
 <path d="M136-4h48v24h-48z" fill="url(#prbrass)" stroke="#4e2c12" stroke-width="2"/><path d="M130 4h60v8h-60z" fill="url(#prcopper)" stroke="#4e2c12" stroke-width="1.500"/><path d="M50 112h34v18H50zM236 112h34v18h-34z" fill="url(#prbrass)" stroke="#4e2c12" stroke-width="1.500"/>
 <circle cx="160" cy="123" r="115" fill="#020c12" opacity=".6"/><circle cx="160" cy="120" r="114" fill="url(#prbrass)" stroke="#4e2c12" stroke-width="2"/><circle cx="160" cy="120" r="106" fill="none" stroke="#7b4a1d" stroke-width="2"/><circle cx="160" cy="120" r="101" fill="#08161d" stroke="#ffe9ae" stroke-width="1.500"/>
 ${Array.from({length:20},(_,i)=>{const a=i*Math.PI/10+.157;return `<circle cx="${(160+110*Math.cos(a)).toFixed(1)}" cy="${(120+110*Math.sin(a)).toFixed(1)}" r="2.500" fill="#ffe7a6" stroke="#6b3f18" stroke-width=".8"/>`}).join('')}
 <g clip-path="url(#prclip)"><rect x="60" y="20" width="200" height="118" fill="url(#prsky)"/><rect class="pr-dawn" x="60" y="20" width="200" height="118" fill="url(#prday)"/><g class="pr-far"></g>
 <rect x="60" y="136" width="200" height="90" fill="url(#prwave)"/><g data-isles>${isles.map(isle).join('')}</g>
 <g class="pr-sea" fill="none" stroke="#c9fbf4" stroke-linecap="round">${[[146,.55,1.500],[158,.4,1.800],[172,.3,2.200]].map(([y,o,w],k)=>`<path data-sea="${k}" d="${Array.from({length:14},(_,i)=>`M${20+i*24+k*9} ${y+(i%3)*2}q6-4 12 0`).join('')}" opacity="${o}" stroke-width="${w}"/>`).join('')}</g>
 <circle cx="160" cy="120" r="97" fill="url(#prvig)"/><rect x="60" y="181" width="200" height="36" fill="#04161fcc"/><path d="M60 181h200" stroke="#e2b366" stroke-width="1.500"/><g data-tape font-family="Nunito,sans-serif" font-weight="900" text-anchor="middle">${ticks.map(d=>d%45?`<g data-deg="${d}"><path d="M0 184v7" stroke="#cfa965" stroke-width="1.500"/></g>`:`<g data-deg="${d}"><path d="M0 183v5" stroke="#ffe2a0" stroke-width="2"/><text y="203.500" font-size="${d%90?13:16}" fill="${d%90?'#d9c79c':'#ffe9ae'}">${['N','NE','E','SE','S','SW','W','NW'][d/45]}</text></g>`).join('')}</g>
</g>
 <g stroke="#ff8a6a" stroke-width="1.500" opacity=".9"><path d="M160 40v26M160 148v32M96 120h18M206 120h18"/><path d="M160 181l-6-8h12z" fill="#ff8a6a" stroke="none"/></g><path d="M92 74Q112 38 152 32" stroke="#fff" stroke-width="5" opacity=".16" fill="none" stroke-linecap="round"/>
 <g transform="translate(34 34)"><circle r="31" fill="url(#prbrass)" stroke="#4e2c12" stroke-width="1.500"/><circle r="25.500" fill="#f7ebca" stroke="#7b4a1d"/><g font-family="Nunito,sans-serif" font-weight="900" font-size="11" text-anchor="middle" fill="#3b2413"><text y="-14.500">N</text><text x="19" y="4">E</text><text y="22.500">S</text><text x="-18.500" y="4">W</text></g><g data-needle><path d="M0-14L4.500 1H-4.500Z" fill="#c4402f"/><path d="M0 11L4.500 1H-4.500Z" fill="#54697b"/><circle r="2.500" fill="#e9bd6e" stroke="#4e2c12"/></g></g></svg>
 <div class="pr-lens" data-tap role="img" aria-label="View through the periscope"></div><button class="pr-hand pr-l" aria-label="Turn left">${ui.left}</button><button class="pr-hand pr-r" aria-label="Turn right">${ui.right}</button></div>
 <div class="kt-side"><p>Find the three islands on the <strong>pilot’s card</strong>. Check outline, light and side.</p><div class="pr-read"><b data-deg-read></b><span class="pr-beat" data-beat></span></div>
 <div class="pr-slots">${[0,1,2].map(k=>`<button data-slot="${k}"></button>`).join('')}</div><span class="kt-say" role="status">Turn the scope with the red handles.</span><div class="kt-row"><button class="kt-btn gold" data-take>Take bearing</button><button class="kt-btn" data-reset aria-label="Reset">${ui.reset}</button></div></div></div>`
 const $=q=>root.querySelector(q),G=[...root.querySelectorAll('[data-isle]')],T=[...root.querySelectorAll('[data-deg]')],lit=[...root.querySelectorAll('.pr-lit')],sea=[...root.querySelectorAll('[data-sea]')],board=$('.pr-board'),say=$('.kt-say'),needle=$('[data-needle]'),read=$('[data-deg-read]'),beatBox=$('[data-beat]')
 const view=()=>{
  G.forEach((g,i)=>{const x=turn(at(i)-head)*K;g.style.display=Math.abs(x)>140?'none':'';g.setAttribute('transform',`translate(${(160+x).toFixed(1)} 142)`)})
  T.forEach(t=>{const x=turn(+t.dataset.deg-head)*K;t.style.display=Math.abs(x)>112?'none':'';t.setAttribute('transform',`translate(${(160+x).toFixed(1)} 0)`)})
  sea.forEach((s,k)=>s.setAttribute('transform',`translate(${(-(((head*(K+k*.6))%24)+24)%24).toFixed(1)} 0)`));needle.setAttribute('transform',`rotate(${head.toFixed(1)})`);read.textContent=(Math.round(head)%360+360)%360+'°'
 }
 const go=()=>{cancelAnimationFrame(raf);const d=turn(aim-head);if(still||Math.abs(d)<.25){head=aim;view();return}head+=d*.17;view();raf=requestAnimationFrame(go)}
 // the lights: short is one beat, long is three, then a rest
 const song=isles.map(([,l])=>{const s=[];[...lights[l][0]].forEach((c,k)=>{for(let i=0;i<(c==='S'?1:3);i++)s.push(k);s.push(-1)});s.push(-1,-1,-1);return s})
 const flash=()=>{if(done)return;lit.forEach((g,i)=>g.classList.toggle('on',song[i][tick%song[i].length]>=0));const k=song[idx][tick%song[idx].length];[...beatBox.children].forEach((e,i)=>e.classList.toggle('on',i===k));tick++}
 const face=()=>{const l=isles[idx][1];if(last!==l+1){last=l+1;beatBox.innerHTML=beat(l);beatBox.setAttribute('aria-label',lights[l][1])}}
 const plates=()=>root.querySelectorAll('[data-slot]').forEach((b,k)=>{const v=slots[k];b.className=done?'good':k===cur?'cur':'';b.setAttribute('aria-label','Island '+(k+1)+(v===null?', no bearing yet':', bearing '+at(v)));b.innerHTML=`<em>${k+1}</em>`+(v===null?'':`<svg viewBox="-38 -48 76 52" aria-hidden="true"><path d="${shapes[isles[v][0]].d}" fill="#cfe6ec" stroke="#0b1c33" stroke-width="2"/></svg><span>${at(v)}°</span>`)})
 const to=i=>{idx=(i+N)%N;aim=at(idx);face();go()}
 const take=()=>{
  if(done)return
  const old=slots.indexOf(idx);if(old>=0&&old!==cur)slots[old]=null
  slots[cur]=idx;const gap=slots.indexOf(null)
  if(gap>=0){cur=gap;api.fx('click');say.textContent='Bearing taken. Now find island '+(cur+1)+'.';plates();return}
  const right=slots.filter((v,k)=>v===goals[k][0]).length
  if(right===3){done=true;clearInterval(timer);board.classList.add('pr-won');plates();[...beatBox.children].forEach(e=>e.classList.add('on'));say.textContent='We know just where we are!';api.fx('spark');api.solve();return}
  api.fx('error');say.textContent=(right?right+' of 3 match':'None match')+' the card. Tap a plate to change it.';plates()
 }
 const click=e=>{
  if(done)return
  const s=e.target.closest('[data-slot]')
  if(e.target.closest('.pr-l')){to(idx-1);api.fx('gear')}else if(e.target.closest('.pr-r')){to(idx+1);api.fx('gear')}
  else if(e.target.closest('[data-take]'))take()
  else if(e.target.closest('[data-reset]')){slots=[null,null,null];cur=0;plates();say.textContent='Plates cleared.';api.fx('paper')}
  else if(s){cur=+s.dataset.slot;if(slots[cur]!==null)to(slots[cur]);plates();api.fx('tap')}
 }
 const key=e=>{if(done||!/^Arrow(Left|Right)$/.test(e.key))return;to(idx+(e.key==='ArrowLeft'?-1:1));api.fx('gear')}
 let x0,h0;const off=drag($('.pr-lens'),{start(x){if(done)return false;x0=x;h0=head;cancelAnimationFrame(raf)},move(x){head=h0-(x-x0)/($('.pr-lens').clientWidth/194*K);view()},end(){head=((head%360)+360)%360;let b=0;for(let i=1;i<N;i++)if(Math.abs(turn(at(i)-head))<Math.abs(turn(at(b)-head)))b=i;if(b!==idx)api.fx('gear');to(b)}})
 view();face();plates();const timer=setInterval(flash,360);flash()
 root.addEventListener('click',click);addEventListener('keydown',key)
 return ()=>{clearInterval(timer);cancelAnimationFrame(raf);off();root.removeEventListener('click',click);removeEventListener('keydown',key)}
}
