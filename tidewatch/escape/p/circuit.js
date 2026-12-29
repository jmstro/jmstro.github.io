// Light the angler fish. Five switches feed little thinking machines: BOTH, ANY and NOT. Exactly one setting reaches the lure.
import {rng,css,ui,defs} from '../kit.js'
// machines 0-3 stand over neighbouring switches, 4 and 5 over pairs of those, 6 on top
const feeds=[[0,1],[1,2],[2,3],[3,4]],ups=[[0,1],[2,3],[4,5]]
function run(c,m){
 const w=[],v=[];feeds.forEach(([a,b],g)=>{const p=(m>>a&1)^c.not[g*2],q=(m>>b&1)^c.not[g*2+1];w.push(p,q);v.push(c.both[g]?p&q:p|q)})
 ups.forEach(([a,b],k)=>{const g=k+4,p=v[a]^c.not[g*2],q=v[b]^c.not[g*2+1];w.push(p,q);v.push(c.both[g]?p&q:p|q)})
 return {w,v,lit:v[6]}
}
const memo=new Map(),bits=m=>m.toString(2).replace(/0/g,'').length
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*59+7)
 for(;;){
  const both=[...Array(4)].map(()=>r.int(2)).concat(r.int(2),r.int(2),1),not=Array(14).fill(0)
  for(const i of r.shuffle([0,1,2,3,4,5,6,7]).slice(0,r.range(2,3)))not[i]=1
  if(r.int(3))not[8+r.int(4)]=1;if(r.int(3)===0)not[12+r.int(2)]=1
  // something above the first row has to be worked out too, or it is only reading
  const high=not.slice(8).reduce((a,b)=>a+b)+2-both[4]-both[5];if(high<2)continue
  const n=both.slice(0,4).reduce((a,b)=>a+b);if(n<1||n>3||both[4]+both[5]===2&&!not[8]&&!not[9]&&!not[10]&&!not[11]&&n>2)continue
  const c={both,not},win=[];for(let m=0;m<32;m++)if(run(c,m).lit)win.push(m)
  if(win.length!==1||bits(win[0])<2||bits(win[0])>4)continue
  let from=r.int(32);while(bits(from^win[0])<3)from=r.int(32)
  const p={c,want:win[0],from};memo.set(seed,p);return p
 }
}
const on=(m,s)=>m>>s&1
export const answer=seed=>[0,1,2,3,4].map(s=>on(plan(seed).want,s))
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1)
export function hints(seed){
 const {c,want}=plan(seed),{v}=run(c,want),ons=[0,1,2,3,4].filter(s=>on(want,s)).map(s=>s+1),off=[0,1,2,3,4].filter(s=>!on(want,s)).map(s=>s+1),need=k=>v[k]?'must send a spark':'must stay dark'
 return ['Start at the lure and work down. The top machine says BOTH, so both of its wires must carry a spark. Remember that NOT swaps spark and no spark.',
  'In the row below the top, the left machine '+need(4)+' and the right one '+need(5)+'. Now look what each of them needs from below.',
  'Turn on '+(ons.length>1?'switches ':'switch ')+list(ons)+'. Turn off '+(off.length>1?'switches ':'switch ')+list(off)+'. Count from the left. Then press Send the spark.']
}
const SX=k=>43+k*86,G=[[86,214],[172,214],[258,214],[344,214],[129,142],[301,142],[215,74]]
export function mount(root,api){
 const {c,from}=plan(api.seed);let m=from,done=false,busy=false,timers=[]
 const wires=[]
 G.forEach(([x,y],g)=>{const src=g<4?feeds[g].map(s=>[SX(s),268]):ups[g-4].map(k=>[G[k][0],G[k][1]-21]);src.forEach(([a,b],i)=>{const tx=x+(i?15:-15),ty=y+19,h=(b+ty)/2;wires.push({d:`M${a+(g<4?(i?-5:5):0)} ${b}V${h+5}q0-5 ${tx>a?5:-5}-5H${tx+(tx>a?-5:5)}q${tx>a?5:-5} 0 ${tx>a?5:-5}-5V${ty}`,g,x:tx,y:ty,neg:c.not[g*2+i],h,a})})})
 const wire=(w,i)=>`<g class="cr-wire" data-w="${i}"><path d="${w.d}" stroke="#2a1408" stroke-width="7.500"/><path d="${w.d}" stroke="#a5602f" stroke-width="5"/><path d="${w.d}" stroke="#e7a66b" stroke-width="1.400"/><path class="cr-raw" d="${w.d}" stroke="#7dfff0" stroke-width="3.800"/></g>`
 const not=(w,i)=>w.neg?`<g transform="translate(${w.x} ${w.y+3.500})" data-not="${i}"><path class="cr-stub" d="M0 5V-7" stroke="#7dfff0" stroke-width="4"/><rect x="-16.500" y="-7.500" width="33" height="15.500" rx="7.700" fill="url(#crred)" stroke="#ffd58a" stroke-width="1.500"/><text y="4.600" text-anchor="middle" font-size="12.300" fill="#fff" stroke="#5a1212" stroke-width="2.600" paint-order="stroke">NOT</text></g>`:''
 const machine=([x,y],g)=>{const b=c.both[g];return `<g transform="translate(${x} ${y})" class="cr-gate" data-g="${g}"><circle class="cr-halo" r="42" fill="url(#crteal)"/><path d="${b?'M-33 17V-6Q-33-20-19-20H19Q33-20 33-6V17Q33 20 30 20H-30Q-33 20-33 17Z':'M-33 17Q-29 0-33-9-20-21 0-21T33-9Q29 0 33 17 33 20 30 20H-30Q-33 20-33 17Z'}" fill="url(#${b?'crbrass':'crsteel'})" stroke="#3a1f0e" stroke-width="1.800"/><path d="M-26-6Q-24-15-15-15.500H12" fill="none" stroke="#fff" stroke-width="2" opacity=".7" stroke-linecap="round"/>
  <rect x="-26" y="-7" width="52" height="21" rx="6" fill="#071d29" stroke="#5a3214"/><text y="8.600" text-anchor="middle" font-size="15.500" fill="#ffe9b8">${b?'BOTH':'ANY'}</text><circle cy="-14.500" r="4" class="cr-eye" fill="#2b4650" stroke="#3a1f0e" stroke-width="1.200"/>${[-29,29].map(a=>`<circle cx="${a}" cy="15.500" r="1.900" fill="#fff0b8" stroke="#3a1f0e" stroke-width=".6"/>`).join('')}</g>`}
 const fish=`<g class="cr-fish"><path d="M392 66l30-17q-6 18-3 27 4 12 4 22Z" fill="url(#crcopper)" stroke="#3a1a0c" stroke-width="1.500"/><path d="M322 44q6-22 28-26l-2 12 14-9 0 12 13-3-4 13Z" fill="url(#crcopper)" stroke="#3a1a0c" stroke-width="1.500"/><path d="M296 62Q306 34 344 32 386 32 402 70 388 106 346 106 306 106 294 84L312 78Z" fill="url(#crsea)" stroke="#06303a" stroke-width="2"/><path d="M296 62L312 78 294 84Q290 74 296 62Z" fill="#7a1f33"/><path d="M297 62l3 9 4-5 2 8 5 3M295 84l3-7 4 4 2-6" fill="#fff8e0" stroke="#d9c79a" stroke-width=".7"/>
  <path d="M366 36q10 32 0 66M344 32q12 36 0 74" stroke="#f1c06a" stroke-width="3" fill="none"/><circle cx="327" cy="56" r="11.500" fill="url(#crbrass)" stroke="#3a1f0e"/><circle cx="327" cy="56" r="8" fill="#fff6cf"/><circle cx="325" cy="57" r="4" fill="#10212b"/><circle cx="323.500" cy="55" r="1.300" fill="#fff"/><path d="M348 74q20-4 26 12-14 8-26-12Z" fill="url(#crcopper)" stroke="#3a1a0c" stroke-width="1.300"/><path d="M308 46Q322 37 342 37" stroke="#d6fff6" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>
  <path d="M322 41Q300-6 246 6 224 11 216 24" fill="none" stroke="#3a1f0e" stroke-width="6" stroke-linecap="round"/><path d="M322 41Q300-6 246 6 224 11 216 24" fill="none" stroke="#efbf6b" stroke-width="3.400" stroke-linecap="round"/></g>`
 root.innerHTML=`<style>${css}
 .cr-board{width:min(56vw,78vh,560px);flex:none;position:relative}
 .cr-board>svg{display:block;width:100%;height:auto;overflow:visible}.cr-board text{font-family:Nunito,sans-serif;font-weight:900}
 .cr-raw,.cr-stub{opacity:0}.cr-wire path{fill:none;stroke-linecap:round;stroke-linejoin:round}.cr-wire.on .cr-raw,.cr-stub.on{opacity:1;filter:drop-shadow(0 0 3px #5ffff0)}.cr-wire.on .cr-raw{stroke-dasharray:9 5;animation:crRun .45s linear infinite}@keyframes crRun{to{stroke-dashoffset:-14}}
 .cr-halo{opacity:0;transition:opacity .25s}.cr-gate.on .cr-halo{opacity:.75}.cr-gate.on .cr-eye{fill:#fffbd0}.cr-gate.off .cr-eye{fill:#ff7a5a}
 .cr-bulb{transition:.4s}.cr-shine{opacity:0;transition:opacity .6s}.cr-won .cr-shine{opacity:1}.cr-won .cr-bulb{fill:#fff6c0}
 .cr-fish{transform-origin:350px 70px;animation:crSwim 3.400s ease-in-out infinite alternate}@keyframes crSwim{from{transform:rotate(-.6deg)}to{transform:rotate(.6deg)}}
 .cr-keys{display:grid;grid-template-columns:repeat(5,1fr);width:100%;margin-top:-2px}
 .cr-keys button{position:relative;justify-self:center;width:min(92%,74px);height:58px;padding:0;border-radius:12px;border:2px solid #a97f42;background:radial-gradient(ellipse at 50% 0,#2b5d73,#0d2b3c 75%);box-shadow:inset 0 1px #fff3,0 3px #04141d;overflow:hidden}
 .cr-keys button svg{position:absolute;inset:0;width:100%;height:100%}.cr-keys button:focus-visible{outline:3px solid #74fffc;outline-offset:2px}
 .cr-arm{transition:transform .16s;transform-origin:37px 45px;transform:rotate(38deg)}.cr-keys .on .cr-arm{transform:rotate(-38deg)}.cr-keys .cr-led{opacity:.13;transition:opacity .15s}.cr-keys .on .cr-led{opacity:1}.cr-keys .on{border-color:#7dfff0;box-shadow:inset 0 1px #fff3,0 3px #04141d,0 0 12px #4ff0e088}
 .cr-rules{display:grid;gap:3px;text-align:left;font-size:15px;line-height:1.250}.cr-rules b{display:inline-block;min-width:50px;color:#ffce76}
 @media(max-height:520px) and (orientation:landscape){.cr-board{width:min(54vw,calc((100dvh - 160px)*1.660),430px)}.cr-keys button{height:46px}.cr-side p{font-size:15px}.cr-side{gap:7px}.cr-rules{font-size:14px}}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.cr-board{width:min(100%,560px)}}
 @media(prefers-reduced-motion:reduce){.cr-fish,.cr-wire.on .cr-raw{animation:none}}
 </style><div class="kt-wrap"><div class="cr-board"><svg viewBox="0 0 430 276" aria-hidden="true">${defs('cr')}<defs><radialGradient id="crlure"><stop offset="0" stop-color="#fffbe0"/><stop offset=".25" stop-color="#ffe27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffb13b" stop-opacity="0"/></radialGradient></defs>
 <path d="M215 53V40" stroke="#2a1408" stroke-width="7.500"/><path d="M215 53V40" stroke="#a5602f" stroke-width="5"/><path class="cr-stub" data-top d="M215 53V40" stroke="#7dfff0" stroke-width="4"/>
 <circle class="cr-shine" cx="215" cy="32" r="95" fill="url(#crlure)"/>${fish}
 <path d="M206 22h18l-3-6h-12Z" fill="url(#crbrass)" stroke="#3a1f0e"/><circle class="cr-bulb" cx="215" cy="32" r="11" fill="#3b5661" stroke="#ffe0a0" stroke-width="2"/><path d="M210 28q2-4 6-4" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>
 ${wires.map(wire).join('')}${G.map(machine).join('')}${wires.map(not).join('')}</svg>
 <div class="cr-keys">${[0,1,2,3,4].map(s=>`<button data-s="${s}" role="switch"><svg viewBox="0 0 74 58" aria-hidden="true"><circle class="cr-led" cx="37" cy="9" r="6" fill="#8dfff0"/><rect x="14" y="38" width="46" height="16" rx="7" fill="url(#crbrass)" stroke="#3a1f0e"/><g class="cr-arm"><path d="M34 45l1-27h4l1 27Z" fill="url(#crsteel)" stroke="#23343f"/><circle cx="37" cy="17" r="7.500" fill="url(#crred)" stroke="#4e1212"/><ellipse cx="35" cy="14.500" rx="2.600" ry="1.800" fill="#fff" opacity=".6"/></g><circle cx="37" cy="46" r="4.500" fill="#5a3214"/><text x="10" y="17" font-size="15" text-anchor="middle" fill="#e8bd72">${s+1}</text></svg></button>`).join('')}</div></div>
 <div class="kt-side cr-side"><p>Set the five switches so a spark reaches the <strong>angler’s lure</strong>.</p><div class="cr-rules"><span><b>BOTH</b> needs two sparks</span><span><b>ANY</b> needs one or two</span><span><b>NOT</b> swaps on and off</span></div><button class="kt-btn gold" data-send>Send the spark</button><span class="kt-say" role="status">Think it through from the top.</span></div></div>`
 const $=q=>root.querySelector(q),say=$('.kt-say'),board=$('.cr-board'),keys=[...root.querySelectorAll('[data-s]')],W=[...root.querySelectorAll('[data-w]')],M=[...root.querySelectorAll('[data-g]')],still=matchMedia('(prefers-reduced-motion:reduce)').matches
 const dark=()=>{W.forEach(w=>w.classList.remove('on'));M.forEach(g=>g.classList.remove('on','off'));root.querySelectorAll('.cr-stub').forEach(s=>s.classList.remove('on'))}
 const paint=()=>keys.forEach((b,s)=>{const v=on(m,s);b.classList.toggle('on',!!v);b.setAttribute('aria-checked',!!v);b.setAttribute('aria-label','Switch '+(s+1)+(v?', on':', off'))})
 const later=(f,t)=>timers.push(setTimeout(f,still?t/3:t))
 const send=()=>{
  busy=true;dark();api.fx('spark');say.textContent='Here it goes...'
  const {w,v,lit}=run(c,m)
  ;[[0,1,2,3],[4,5],[6]].forEach((row,k)=>{
   later(()=>row.forEach(g=>[0,1].forEach(i=>{const raw=w[g*2+i]^c.not[g*2+i];W[g*2+i].classList.toggle('on',!!raw)})),k*520+20)
   later(()=>{row.forEach(g=>{[0,1].forEach(i=>root.querySelector(`[data-not="${g*2+i}"] .cr-stub`)?.classList.toggle('on',!!w[g*2+i]));M[g].classList.add(v[g]?'on':'off')});if(row.some(g=>v[g]))api.tone(k*2)},k*520+290)
  })
  later(()=>{
   busy=false
   if(lit){done=true;$('[data-top]').classList.add('on');board.classList.add('cr-won');say.textContent='The lure is shining!';api.fx('magic');api.solve()}
   else{const t=[w[12],w[13]];api.fx('error');say.textContent=t[0]||t[1]?'So close. The top machine got only one spark.':'No spark reached the top machine.'}
  },1640)
 }
 const click=e=>{
  if(done||busy)return
  if(e.target.closest('[data-send]')){send();return}
  const b=e.target.closest('[data-s]');if(!b)return
  m^=1<<+b.dataset.s;dark();paint();api.fx('click');say.textContent='Ready when you are.'
 }
 paint();root.addEventListener('click',click)
 return ()=>{timers.forEach(clearTimeout);root.removeEventListener('click',click)}
}
