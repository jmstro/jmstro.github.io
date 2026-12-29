// Join the matching sockets. Wires never cross and every square carries a wire. Each board has exactly one answer.
import {rng,drag,defs,css,ui} from '../kit.js'
const N=6,C=N*N,near=Array.from({length:C},(_,i)=>{const x=i%N,y=Math.floor(i/N),a=[];if(y)a.push(i-N);if(x<N-1)a.push(i+1);if(y<N-1)a.push(i+N);if(x)a.push(i-1);return a})
const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches
const kinds=[
 ['red circle','#ef5146','#8a1a1c','<circle r="8.500"/>'],['blue cross','#4b9bf0','#174b8f','<path d="M-9.500-4.500L-4.500-9.500 0-5 4.500-9.500 9.500-4.500 5 0 9.500 4.500 4.500 9.500 0 5-4.500 9.500-9.500 4.500-5 0Z"/>'],['yellow star','#ffc845','#9a6310','<path d="M0-11.500L3.400-3.800 11.500-3.200 5.300 2.100 7.200 10 0 5.700-7.200 10-5.300 2.100-11.500-3.200-3.400-3.800Z"/>'],
 ['green square','#52c878','#17693a','<rect x="-8" y="-8" width="16" height="16" rx="1"/>'],['purple triangle','#c07bf0','#5d2a8a','<path d="M0-10.500L10.500 8H-10.500Z"/>'],['white diamond','#f4ecd8','#8d8068','<path d="M0-11.500L9.500 0 0 11.500-9.500 0Z"/>']]
// How many ways can these pairs fill the board? Stops at two.
function count(ends){
 const g=new Int8Array(C).fill(-1),n=ends.length;let found=0,work=0
 ends.forEach(([a,b],c)=>{g[a]=g[b]=c})
 // an empty square needs two ways in or out; only squares beside the last step can have lost one
 const alive=(c,head,spots)=>{for(const i of spots){if(g[i]>=0)continue;let k=0;for(const q of near[i])if(g[q]<0||q===head||q===ends[c][1]||(g[q]>c&&(ends[g[q]][0]===q||ends[g[q]][1]===q)))k++;if(k<2)return false}return true}
 const go=(c,head)=>{
  if(found>1||++work>3000)return
  for(const q of near[head]){
   if(q===ends[c][1]){if(c===n-1){if(!g.includes(-1))found++}else if(alive(c+1,ends[c+1][0],near[head])&&alive(c+1,ends[c+1][0],near[q]))go(c+1,ends[c+1][0])}
   else if(g[q]<0){g[q]=c;if(alive(c,q,near[head]))go(c,q);g[q]=-1}
  }}
 if(alive(0,ends[0][0],near.keys()))go(0,ends[0][0]);return work>3000?9:found
}
const memo=new Map()
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*23+17)
 let path=Array.from({length:C},(_,i)=>{const y=Math.floor(i/N),x=i%N;return y*N+(y%2?N-1-x:x)})
 for(let go=0;;go++){
  // shake a path that visits every square, then cut it into wires
  for(let k=0;k<(go?go%5?0:14:160);k++){if(r.int(2))path.reverse();const e=path[C-1],q=r.pick(near[e].filter(v=>v!==path[C-2])),i=path.indexOf(q);path=[...path.slice(0,i+1),...path.slice(i+1).reverse()]}
  const n=5+(r.int(3)?1:0),cut=[];let left=C
  for(let i=0;i<n;i++){const rest=n-1-i,l=rest?Math.min(left-rest*3,Math.max(3,r.range(4,9))):left;cut.push(l);left-=l}
  if(Math.max(...cut)>12)continue
  const wires=[];let at=0;for(const l of r.shuffle(cut)){wires.push(path.slice(at,at+l));at+=l}
  if(wires.some(w=>w.some((a,i)=>w.some((b,j)=>j>i+1&&near[a].includes(b)))))continue
  const ends=wires.map(w=>[w[0],w[w.length-1]]);if(count(ends)!==1)continue
  const look=r.shuffle([0,1,2,3,4,5]).slice(0,n),p={wires,look,go};memo.set(seed,p);if(memo.size>30)memo.delete(memo.keys().next().value);return p
 }
}
export const answer=seed=>plan(seed).wires
export const stats=seed=>plan(seed).go
const words={[-N]:'up',1:'right',[N]:'down',[-1]:'left'}
const spell=w=>{const o=[];for(let i=1;i<w.length;i++){const d=words[w[i]-w[i-1]];if(o.length&&o[o.length-1][0]===d)o[o.length-1][1]++;else o.push([d,1])}return o.map(([d,k])=>d+' '+k).join(', ')}
const spot=i=>'row '+(Math.floor(i/N)+1)+', place '+(i%N+1)
export function hints(seed){
 const {wires,look}=plan(seed),order=wires.map((w,i)=>i).sort((a,b)=>wires[a].length-wires[b].length),tell=i=>'The '+kinds[look[i]][0]+' wire starts at '+spot(wires[i][0])+' and goes '+spell(wires[i])+'.'
 return ['Look at the corners and edges first. A wire that must pass through a corner has only one way to go. No square may stay empty.',
  'Here is one whole wire. Rows count from the top, places from the left, and the numbers are steps. '+tell(order[order.length>5?1:0]),
  'Rows count from the top, places from the left, and the numbers are steps. '+order.map(tell).join(' ')]
}
export function mount(root,api){
 const {wires,look}=plan(api.seed),n=wires.length,ends=wires.map(w=>[w[0],w[w.length-1]]),S=60,B=N*S,mid=i=>[(i%N+.5)*S,(Math.floor(i/N)+.5)*S]
 const w=Array.from({length:n},()=>[]),socket=new Map(ends.flatMap(([a,b],c)=>[[a,c],[b,c]]))
 let on=-1,done=false,lit=new Set()
 root.innerHTML=`<style>${css}
 .fu-case{position:relative;touch-action:none;border-radius:15px;filter:drop-shadow(0 7px 9px #0009)}
 .fu-case.kt-square{width:min(50vw,60vh,460px)}
 .fu-case svg{display:block;width:100%;height:100%;overflow:visible}
 .fu-case:focus-visible{outline:3px solid #74fffc;outline-offset:3px}
 .fu-flow{stroke-dasharray:3 21;animation:fuGo .9s linear infinite}
 @keyframes fuGo{to{stroke-dashoffset:-24}}
 .fu-sock{transition:filter .3s}.fu-sock .gl{opacity:0;transition:opacity .3s}.fu-sock.on .gl{opacity:.9}
 .fu-hum .fu-sock .gl{opacity:1}.fu-hum .fu-back{fill:#1d4650}.fu-back{transition:fill .6s}
 .fu-lamps{display:flex;gap:7px;justify-content:center}.fu-lamps svg{width:38px;height:46px;overflow:visible}
 .fu-lamps .gl{opacity:0;transition:opacity .35s}.fu-lamps .on .gl{opacity:1}.fu-lamps .gb{fill:#22343d;transition:fill .3s}.fu-lamps .on .gb{fill:var(--c)}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.fu-case.kt-square{width:min(100%,50vh,520px)}}
 @media(max-height:520px) and (orientation:landscape){.fu-case.kt-square{width:min(43vw,calc(100dvh - 106px))}.fu-lamps{gap:3px}.fu-lamps svg{width:33px;height:40px}}
 @media(prefers-reduced-motion:reduce){.fu-flow{animation:none}}
 </style><div class="kt-wrap"><div class="fu-case kt-square" tabindex="0" role="application" aria-label="Fuse board, six by six. Space picks the next wire, arrow keys lead it."><svg viewBox="-17 -17 ${B+34} ${B+34}" aria-hidden="true">${defs('fu')}<defs>${kinds.map(([,a,b],i)=>`<radialGradient id="fug${i}" cx=".38" cy=".3" r=".8"><stop stop-color="#fff"/><stop offset=".28" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient><radialGradient id="fuh${i}"><stop stop-color="${a}" stop-opacity=".95"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></radialGradient>`).join('')}<linearGradient id="futile" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#33505c"/><stop offset="1" stop-color="#1a2e38"/></linearGradient></defs>
  <rect x="-17" y="-17" width="${B+34}" height="${B+34}" rx="19" fill="url(#fucopper)" stroke="#3d170b" stroke-width="2"/><rect x="-12.500" y="-12.500" width="${B+25}" height="${B+25}" rx="15" fill="none" stroke="#ffe2c4" stroke-opacity=".7" stroke-width="1.500"/><rect x="-6" y="-6" width="${B+12}" height="${B+12}" rx="10" class="fu-back" fill="#0c1a21" stroke="#2a1008" stroke-width="2"/>
  ${[[-9,-9],[B+9,-9],[-9,B+9],[B+9,B+9]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="url(#fubrass)" stroke="#3d170b"/><path d="M${x-3} ${y+2}l6-4" stroke="#3d170b" stroke-width="1.500"/>`).join('')}
  ${Array.from({length:C},(_,i)=>{const [x,y]=mid(i);return `<rect x="${x-28}" y="${y-28}" width="56" height="56" rx="8" fill="url(#futile)" stroke="#081218" stroke-width="1.500"/><path d="M${x-24} ${y-25.500}H${x+24}" stroke="#8fb6c2" stroke-opacity=".35" stroke-width="1.500"/><circle cx="${x}" cy="${y}" r="6" fill="#0a171d"/><circle cx="${x}" cy="${y}" r="3.200" fill="#b0653a"/>`}).join('')}
  <g class="fu-wires"></g><g>${ends.flatMap(([a,b],c)=>[a,b].map(i=>{const [x,y]=mid(i),k=look[c];return `<g class="fu-sock" data-c="${c}" transform="translate(${x} ${y})"><circle class="gl" r="40" fill="url(#fuh${k})"/><circle cy="2" r="24" fill="#04090c" opacity=".6"/><circle r="23" fill="url(#fubrass)" stroke="#3d1d0b" stroke-width="1.500"/><circle r="17.500" fill="url(#fug${k})" stroke="#2a1408" stroke-width="1.800"/><g fill="#101a20" stroke="#fff" stroke-opacity=".5" stroke-width="1" stroke-linejoin="round">${kinds[k][3]}</g><path d="M-12-9Q-6-15 2-14.500" stroke="#fff" stroke-width="2.400" fill="none" stroke-linecap="round" opacity=".85"/></g>`})).join('')}</g></svg></div>
 <div class="kt-side"><p>Lead a wire between <b>matching sockets</b>. Wires never cross, and every square needs a wire.</p><div class="fu-lamps" aria-hidden="true">${look.map((k,c)=>`<svg viewBox="-20 -24 40 50" style="--c:${kinds[k][1]}" data-lamp="${c}"><circle class="gl" r="24" fill="url(#fuh${k})"/><circle class="gb" r="14" stroke="#e9b765" stroke-width="2.500"/><g fill="#fff" opacity=".85" transform="scale(.72)">${kinds[k][3]}</g><path d="M-7-8Q-3-12 3-11" stroke="#fff" stroke-width="2" fill="none" opacity=".8" stroke-linecap="round"/><path d="M-8 13H8L6 24H-6Z" fill="#c98a42" stroke="#4a2810" stroke-width="1.500"/><path d="M-7 17H7M-6 21H6" stroke="#4a2810" stroke-width="1.400"/></svg>`).join('')}</div><button class="kt-btn" data-reset>${ui.reset}Reset</button><span class="kt-say" role="status"></span></div></div>`
 const box=root.querySelector('.fu-case'),layer=root.querySelector('.fu-wires'),say=root.querySelector('.kt-say'),socks=[...root.querySelectorAll('.fu-sock')],lamps=[...root.querySelectorAll('[data-lamp]')]
 const full=c=>w[c].length>1&&ends[c].includes(w[c][0])&&ends[c].includes(w[c][w[c].length-1])
 function paint(){
  layer.innerHTML=w.map((p,c)=>{
   if(p.length<1)return ''
   const k=look[c],d='M'+p.map(i=>mid(i).join(' ')).join('L')+(p.length<2?'h.1':''),a=kinds[k][1],b=kinds[k][2],s=(col,wd,x='')=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${wd}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`,[hx,hy]=mid(p[p.length-1])
   return s('#02080b',25,'opacity=".5" transform="translate(0 4)"')+s(b,21)+s(a,15)+s('#fff',3.5,'opacity=".5" transform="translate(-3 -4)"')+(full(c)||done?s('#fffbe0',5,'class="fu-flow"'):p.length>1?`<circle cx="${hx}" cy="${hy}" r="${c===on?15:11}" fill="${b}"/><circle cx="${hx}" cy="${hy}" r="${c===on?11:8}" fill="#ffe9b8"/>`:'')
  }).join('')
  socks.forEach(e=>e.classList.toggle('on',full(+e.dataset.c)||+e.dataset.c===on&&!done));lamps.forEach((e,c)=>e.classList.toggle('on',full(c)))
 }
 function judge(){
  for(let c=0;c<n;c++){if(full(c)&&!lit.has(c)){lit.add(c);api.fx('spark')}else if(!full(c))lit.delete(c)}
  const used=new Set(w.flat()),open=C-new Set([...used,...socket.keys()]).size
  if(lit.size===n&&!open){done=true;on=-1;paint();box.classList.add('fu-hum');say.textContent='The power is back!';api.fx('magic');api.solve()}
  else say.textContent=lit.size===n?(open===1?'One square still has no wire.':open+' squares still have no wire.'):''
 }
 // lead wire c into square q; true if it moved
 function lead(c,q){
  const p=w[c],own=p.indexOf(q);if(own>=0){if(own===p.length-1)return false;p.length=own+1;return true}
  if(full(c)||!p.length||!near[p[p.length-1]].includes(q))return false
  if(socket.has(q)&&socket.get(q)!==c)return false
  w.forEach((o,k)=>{const i=o.indexOf(q);if(k!==c&&i>=0){o.length=i;if(o.length<2)o.length=0}})
  p.push(q);return true
 }
 const cell=(x,y)=>{const k=box.clientWidth/(B+34),a=Math.floor((x/k-17)/S),b=Math.floor((y/k-17)/S);return a<0||b<0||a>=N||b>=N?-1:b*N+a}
 let last=-1
 const off=drag(box,{
  start(x,y){
   if(done)return false;const q=cell(x,y);if(q<0)return false;last=q
   if(socket.has(q)){const c=socket.get(q);if(!(on===c&&w[c].length&&near[w[c][w[c].length-1]].includes(q)&&w[c][0]!==q&&!full(c)))w[c]=[q];else lead(c,q);on=c;api.fx('tap')}
   else{const c=w.findIndex(p=>p.includes(q));if(c>=0&&!(on>=0&&on!==c&&w[on].length&&near[w[on][w[on].length-1]].includes(q)&&!full(on))){on=c;lead(c,q);api.fx('tap')}else if(on>=0&&lead(on,q))api.fx('tap');else return false}
   paint();judge()
  },
  move(x,y){
   if(done||on<0)return;const q=cell(x,y);if(q<0||q===last)return
   // a fast finger skips squares, so walk there one step at a time
   let moved=false;for(let g=0;g<10&&last!==q;g++){const dx=q%N-last%N,dy=Math.floor(q/N)-Math.floor(last/N),step=Math.abs(dx)>=Math.abs(dy)?Math.sign(dx):Math.sign(dy)*N,t=last+step;if(!lead(on,t)&&w[on][w[on].length-1]!==t){const p=w[on];last=p[p.length-1];break}last=t;moved=true}
   if(moved){paint();judge()}
  },
  end(){last=-1;if(!done){w.forEach((p,c)=>{if(p.length===1&&c!==on)p.length=0});paint()}}
 })
 const key=e=>{
  if(done)return
  if(e.key===' '||e.key==='Enter'){if(e.target!==box)return;e.preventDefault();on=(on+1)%n;if(!w[on].length)w[on]=[ends[on][0]];api.fx('tap');paint();return}
  const d={ArrowUp:-N,ArrowRight:1,ArrowDown:N,ArrowLeft:-1}[e.key];if(!d||on<0)return;e.preventDefault();const p=w[on],q=p[p.length-1]+d;if(near[p[p.length-1]].includes(q)&&lead(on,q)){paint();judge()}
 }
 const press=e=>{if(e.target.closest('[data-reset]')&&!done){w.forEach(p=>p.length=0);on=-1;lit.clear();say.textContent='';api.fx('whoosh');paint()}}
 root.addEventListener('keydown',key);root.addEventListener('click',press);paint()
 return ()=>{off();root.removeEventListener('keydown',key);root.removeEventListener('click',press)}
}
