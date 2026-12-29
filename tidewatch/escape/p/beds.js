// Plant five kinds of flowers: no row, column or stone-edged bed holds the same kind twice.
import {rng,css,ui} from '../kit.js'
const N=5,C=100,M=24,S=N*C+M*2
const layouts='0001100112333123344244422 0011201112033220344233444 0001100112333123442234442 0000102211222113334433444 0001100111223342334422344 0011100112033223344234442 0000101111223442234423334 0000102111222312443344433 0001100211322213324433444 0000102211222314433144433 0001100221322213334134444 0011100112033423344234422 0011200122011324433244433 0001100111222332443324443 0011100122031223332434444 0001101112033223342234444 0001101112034223344233442 0012200112011223334433444 0011100122031223342433444 0001100211222213344433344'.split(' ')
const names=['rose','daisy','tulip','bluebell','sunflower'],many=['roses','daisies','tulips','bluebells','sunflowers']
const cells=[...Array(N*N).keys()]
const units=bed=>[...Array(N).keys()].flatMap(k=>[cells.filter(i=>(i/N|0)===k),cells.filter(i=>i%N===k),cells.filter(i=>bed[i]===k)])
// plain logic only: a square with one flower left, or a flower with one square left
function reason(start,U){
 const v=[...start],steps=[],can=i=>{const s=new Set([0,1,2,3,4]);for(const u of U)if(u.includes(i))for(const j of u)s.delete(v[j]);return [...s]}
 for(;;){
  let hit=null
  for(const i of cells){if(v[i]>=0)continue;const c=can(i);if(!c.length)return null;if(c.length===1){hit=[i,c[0]];break}}
  if(!hit)for(const u of U){for(let f=0;f<N&&!hit;f++){if(u.some(i=>v[i]===f))continue;const o=u.filter(i=>v[i]<0&&can(i).includes(f));if(!o.length)return null;if(o.length===1)hit=[o[0],f]}if(hit)break}
  if(!hit)return v.every(x=>x>=0)?steps:null
  v[hit[0]]=hit[1];steps.push(hit)
 }
}
const memo=new Map()
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*29+17);let bed=[...r.pick(layouts)].map(Number)
 if(r.int(2))bed=cells.map(i=>bed[i%N*N+(i/N|0)]);if(r.int(2))bed=cells.map(i=>bed[(i/N|0)*N+N-1-i%N]);if(r.int(2))bed=cells.map(i=>bed[(N-1-(i/N|0))*N+i%N])
 const U=units(bed),full=Array(N*N).fill(-1),order=cells.map(()=>r.shuffle([0,1,2,3,4]))
 const fill=i=>{if(i===N*N)return true;for(const f of order[i]){if(U.some(u=>u.includes(i)&&u.some(j=>full[j]===f)))continue;full[i]=f;if(fill(i+1))return true;full[i]=-1}return false}
 fill(0)
 const given=[...full];let left=N*N
 for(const i of r.shuffle(cells)){if(left<=8)break;const k=given[i];given[i]=-1;if(reason(given,U))left--;else given[i]=k}
 const p={bed,full,given,steps:reason(given,U)};if(memo.size>20)memo.clear();memo.set(seed,p);return p
}
export const answer=seed=>plan(seed).full
const where=i=>`row ${(i/N|0)+1}, square ${i%N+1}`
export function hints(seed){
 const {full,steps}=plan(seed)
 return ['Look for a row, a column or a stone-edged bed that is nearly full. Which kind of flower is still missing there?',
  `These three are certain. Plant a ${names[steps[0][1]]} in ${where(steps[0][0])}, a ${names[steps[1][1]]} in ${where(steps[1][0])} and a ${names[steps[2][1]]} in ${where(steps[2][0])}. Count rows from the top and squares from the left.`,
  [...Array(N).keys()].map(y=>`Row ${y+1}: ${full.slice(y*N,y*N+N).map(f=>names[f]).join(', ')}.`).join(' ')]
}
const petals=(n,d,rest)=>[...Array(n)].map((_,i)=>`<path d="${d}" ${rest} transform="rotate(${i*360/n})"/>`).join('')
// five flowers in a 100 by 100 square around 0,0, each with its own outline
const art=[
 `<path d="M-32 14Q-46-2-30-12-14-6-14 10ZM32 14Q46-2 30-12 14-6 14 10Z" fill="#4f9f45" stroke="#215a28" stroke-width="2.4"/><circle r="27" fill="#d62c46" stroke="#7a0f24" stroke-width="2.8"/>${petals(5,'M0-10Q-18-14-16-27 0-37 16-27 18-14 0-10Z','fill="#ee4a5e" stroke="#7a0f24" stroke-width="2.4"')}<circle r="15" fill="#c2203c" stroke="#7a0f24" stroke-width="2.2"/><path d="M-8 2Q-8-9 2-9 11-8 9 2 6 9-1 7-6 3-1-1" stroke="#ffb0b8" stroke-width="3" fill="none" stroke-linecap="round"/>`,
 `${petals(12,'M0-10Q-8-24-5-38 0-43 5-38 8-24 0-10Z','fill="#ffffff" stroke="#8f9bb5" stroke-width="2"')}<circle r="13" fill="#ffc93c" stroke="#a8690f" stroke-width="2.6"/><g fill="#d78a14"><circle cx="-4" cy="-3" r="1.8"/><circle cx="4" cy="-4" r="1.8"/><circle cx="0" cy="3" r="1.8"/><circle cx="6" cy="3" r="1.8"/><circle cx="-6" cy="4" r="1.8"/></g>`,
 `<path d="M0 42V8" stroke="#2f7a35" stroke-width="6" stroke-linecap="round"/><path d="M0 40Q-30 32-29 4-10 12 0 36ZM0 40Q30 32 29 4 10 12 0 36Z" fill="#63b552" stroke="#215a28" stroke-width="2.4" stroke-linejoin="round"/><path d="M-25-34Q-13-32-9-22-6-36 0-42 6-36 9-22 13-32 25-34 32 4 0 13-32 4-25-34Z" fill="#ff9a2e" stroke="#9a4a08" stroke-width="2.8" stroke-linejoin="round"/><path d="M0-40Q-13-16 0 11 13-16 0-40Z" fill="#ffc45c" stroke="#9a4a08" stroke-width="2.2"/><path d="M-20-24Q-21-8-12 2" stroke="#ffe3a6" stroke-width="4" fill="none" stroke-linecap="round"/>`,
 `<path d="M-14 42Q-22-4 6-38" stroke="#2f7a35" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-15 40Q-40 26-38 0-20 10-15 40Z" fill="#63b552" stroke="#215a28" stroke-width="2.4"/>${[[-20,-14,20,.92],[8,-24,-8,1],[14,10,-22,1.02]].map(([x,y,a,s])=>`<path d="M${x} ${y-12}Q${x-4} ${y-22} ${x-7} ${y-20}" stroke="#2f7a35" stroke-width="3.4" fill="none"/><g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0-15Q-14-13-13 5L-20 16-10 14-5 21 0 14 5 21 10 14 20 16 13 5Q14-13 0-15Z" fill="#4f7df0" stroke="#1b3590" stroke-width="2.6" stroke-linejoin="round"/><path d="M-7-6Q-8 2-7 8" stroke="#cfe0ff" stroke-width="3.4" stroke-linecap="round" fill="none"/></g>`).join('')}`,
 `${petals(9,'M0-14Q-13-24 0-44 13-24 0-14Z','fill="#ffd43b" stroke="#9c6207" stroke-width="2.2" stroke-linejoin="round"')}<circle r="19" fill="#6b3a17" stroke="#3a1c08" stroke-width="2.8"/><g stroke="#c98d4b" stroke-width="2.2" fill="none"><circle r="12" stroke-dasharray="3 4"/><circle r="6" stroke-dasharray="3 3"/></g>`
]
const icon=f=>`<svg viewBox="-50 -50 100 100" aria-hidden="true">${art[f]}</svg>`
const soils=['#7b4b2b','#6a4636','#83562f','#6f4129','#775339']
function stones(bed){
 const r=rng(3),o=[];const put=(x,y,v)=>{for(let k=0;k<4;k++){const t=C*(k+.5)/4,a=9.5+r.next()*3,b=7.5+r.next()*2,X=x+(v?0:t),Y=y+(v?t:0),g=r.pick(['#e9e2d3','#d9d3c8','#f3ecdc','#cfcac4']);o.push(`<g transform="translate(${X.toFixed(1)} ${Y.toFixed(1)}) rotate(${(v?90:0)+r.int(16)-8})"><ellipse cy="2.5" rx="${a+2.6}" ry="${b+1.5}" fill="#2b170b" opacity=".55"/><ellipse rx="${a+1.8}" ry="${b}" fill="${g}" stroke="#7d7466" stroke-width="1.8"/><path d="M${-a*.6} ${-b*.35}Q0 ${-b*.9} ${a*.5} ${-b*.45}" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></g>`)}}
 for(const i of cells){const x=M+i%N*C,y=M+(i/N|0)*C;if(i%N===0)put(x,y,1);if(i<N)put(x,y,0);if(i%N===N-1||bed[i]!==bed[i+1])put(x+C,y,1);if(i>=N*(N-1)||bed[i]!==bed[i+N])put(x,y+C,0)}
 return o.join('')
}
export function mount(root,api){
 const {bed,given}=plan(api.seed),U=units(bed),v=[...given]
 let pick=0,done=false,last=-1;const r=rng(6)
 const crumbs=[...Array(150)].map(()=>`<circle cx="${M+r.int(N*C)}" cy="${M+r.int(N*C)}" r="${1+r.next()*2.4}" fill="${r.pick(['#4b2b16','#a5733f','#3b2010'])}" opacity=".55"/>`).join('')
 root.innerHTML=`<style>${css}
 .bd-board{position:relative;padding:7px;background:linear-gradient(135deg,#2f7a5c,#8fd0a0 9%,#2c6b52 32%,#7cc094 54%,#1f5a43 84%,#67ad83)}
 .bd-board>svg{display:block;width:100%;height:auto;border-radius:9px}
 .bd-grid{position:absolute;inset:calc(7px + (100% - 14px)*${M/S});display:grid;grid-template-columns:repeat(${N},1fr);grid-template-rows:repeat(${N},1fr)}
 .bd-grid button{all:unset;position:relative;display:grid;place-items:center;cursor:pointer;border-radius:16px;-webkit-tap-highlight-color:transparent}
 .bd-grid button:focus-visible{outline:3px solid #74fffc;outline-offset:-7px}
 .bd-grid button svg{width:80%;height:80%;overflow:visible;animation:bdUp .3s cubic-bezier(.3,1.7,.5,1);filter:drop-shadow(0 3px 2px #0007)}
 .bd-grid .set{cursor:default}.bd-grid .set:after{content:'';position:absolute;inset:9%;border-radius:22%;background:#ffe9b01f;box-shadow:inset 0 0 0 2.5px #ffdf9d99;z-index:-1}
 .bd-grid .bad:before{content:'!';position:absolute;right:8%;top:6%;width:20px;height:20px;border-radius:50%;background:#c8281f;color:#fff;font:900 15px/20px Nunito,sans-serif;text-align:center;z-index:2;box-shadow:0 0 0 2px #fff}
 .bd-grid .bad svg{animation:bdNo .45s}
 @media(hover:hover){.bd-grid button:not(.set):hover{background:#ffffff1c}}
 @keyframes bdUp{from{transform:translateY(12px) scale(.3)}}@keyframes bdNo{25%{transform:rotate(-12deg)}60%{transform:rotate(10deg)}}
 .bd-tray{display:grid;grid-template-columns:repeat(5,1fr);gap:7px;width:100%;max-width:310px}
 .bd-tray button{position:relative;aspect-ratio:1/1.12;min-width:0;padding:3px 3px 13px;border-radius:12px}
 .bd-tray svg{width:100%;height:100%}.bd-tray b{position:absolute;bottom:1px;left:0;right:0;font:900 13px/14px Nunito,sans-serif;color:#ffe9b8;text-align:center}
 .bd-tray button[aria-pressed=true]{border-color:#74fffc;background:radial-gradient(ellipse at 50% 0,#36a39b,#0f5358 80%);box-shadow:0 0 0 2px #74fffc66,inset 0 1px #fff5;transform:translateY(-3px)}
 .bd-tray .gone{opacity:.5}
 .bd-board.won{box-shadow:0 0 0 3px #ffe9a0,0 0 36px #ffc85a}.bd-board.won .bd-grid svg{animation:bdWin .6s cubic-bezier(.3,1.7,.5,1) both}@keyframes bdWin{40%{transform:scale(1.25)}}
 @media(max-height:520px) and (orientation:landscape){.bd-board{width:min(45vw,calc(100dvh - 96px),318px)}.bd-tray{gap:5px}}
 @media(prefers-reduced-motion:reduce){.bd-grid button svg,.bd-board.won .bd-grid svg{animation:none}}
 </style><div class="kt-wrap"><div class="bd-board kt-panel kt-square"><svg viewBox="0 0 ${S} ${S}" aria-hidden="true"><defs><linearGradient id="bdgr" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8fcb5c"/><stop offset="1" stop-color="#4c9440"/></linearGradient></defs><rect width="${S}" height="${S}" fill="url(#bdgr)"/>
 ${cells.map(i=>`<rect x="${M+i%N*C-.5}" y="${M+(i/N|0)*C-.5}" width="${C+1}" height="${C+1}" fill="${soils[bed[i]]}"/>`).join('')}${cells.map(i=>{const x=M+i%N*C,y=M+(i/N|0)*C;return `<rect x="${x+9}" y="${y+9}" width="${C-18}" height="${C-18}" rx="20" fill="#3d2212" opacity=".38"/><path d="M${x+24} ${y+84}Q${x+50} ${y+92} ${x+76} ${y+84}" stroke="#c08a52" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>`}).join('')}${crumbs}${stones(bed)}</svg>
 <div class="bd-grid" role="group" aria-label="Flower beds"></div></div>
 <div class="kt-side"><p>Fill every square. No row, no column and no <strong>stone-edged bed</strong> may hold the same flower twice.</p><div class="bd-tray" role="group" aria-label="Flowers">${names.map((n,f)=>`<button class="kt-key" data-f="${f}" aria-label="${n}">${icon(f)}<b></b></button>`).join('')}</div><span class="kt-say" role="status"></span><button class="kt-btn" data-reset aria-label="Start over">${ui.reset}</button></div></div>`
 const $=q=>root.querySelector(q),grid=$('.bd-grid'),say=$('.kt-say');grid.innerHTML=cells.map(i=>`<button data-i="${i}" class="${given[i]>=0?'set':''}"></button>`).join('')
 const seen=Array(N*N).fill(-1)
 const paint=()=>{
  const bad=new Set();let why='';U.forEach((u,k)=>{for(const i of u)for(const j of u)if(i<j&&v[i]>=0&&v[i]===v[j]){bad.add(i);bad.add(j);if(i===last||j===last)why=`Two ${many[v[i]]} in one ${['row','column','bed'][k%3]}.`}})
  cells.forEach(i=>{const b=grid.children[i];if(seen[i]!==v[i]){b.innerHTML=v[i]>=0?icon(v[i]):'';seen[i]=v[i]}b.classList.toggle('bad',bad.has(i));b.setAttribute('aria-label',`Row ${(i/N|0)+1}, square ${i%N+1}, ${v[i]>=0?names[v[i]]:'empty'}${given[i]>=0?', already planted':''}`)})
  root.querySelectorAll('[data-f]').forEach((b,f)=>{const n=N-v.filter(x=>x===f).length;b.setAttribute('aria-pressed',f===pick);b.querySelector('b').textContent=n>0?'×'+n:'✓';b.classList.toggle('gone',n<=0)})
  say.textContent=why
  if(!bad.size&&v.every(x=>x>=0)&&!done){done=true;$('.bd-board').classList.add('won');say.textContent='What a garden!';api.fx('magic');api.solve()}
  return bad.size
 }
 const click=e=>{
  const b=e.target.closest('button');if(!b||done)return
  if(b.dataset.f){pick=+b.dataset.f;api.fx('click');paint();return}
  if('reset' in b.dataset){given.forEach((g,i)=>v[i]=g);last=-1;api.fx('whoosh');paint();return}
  const i=+b.dataset.i;if(given[i]>=0){say.textContent='That flower was here first. It stays.';return}
  v[i]=v[i]===pick?-1:pick;last=i;const n=paint();if(!done)api.fx(n&&say.textContent?'error':v[i]<0?'paper':'tap')
 }
 paint();root.addEventListener('click',click)
 return ()=>root.removeEventListener('click',click)
}
