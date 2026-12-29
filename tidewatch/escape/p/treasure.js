// The pirate's map. The carved board says where to walk; the compass says which way is north on this map.
import {rng,css,ui} from '../kit.js'
const N=6,C=88,M=30,S=N*C+M*2
const compass=['north','east','south','west']
const step=[[0,-1],[1,0],[0,1],[-1,0]]
const screen=['up','right','down','left']
const names={palm:'palm tree',well:'well',hut:'hut',boat:'rowboat',cave:'cave',crab:'crab',mill:'windmill',rock:'tall rock',bones:'whale bones'}
const others=['well','hut','boat','cave','crab','mill','rock','bones']
const at=(x,y)=>y*N+x,inside=(x,y)=>x>=0&&y>=0&&x<N&&y<N
function plan(seed){
 const r=rng(seed*17+3)
 for(let tries=0;tries<4000;tries++){
  const rot=1+r.int(3),kinds=r.shuffle(others),turn=d=>step[(d+rot)%4]
  const land={},walked=new Set(),steps=[]
  let x=r.int(N),y=r.int(N);const start=at(x,y);land[start]='palm';walked.add(start)
  const go=(d,n)=>{const [a,b]=turn(d);for(let i=0;i<n;i++){x+=a;y+=b;if(!inside(x,y)||walked.has(at(x,y)))return false;walked.add(at(x,y))}steps.push([d,n]);return true}
  let d=r.int(4)
  if(!go(d,1+r.int(3)))continue
  d=(d+(r.int(2)?1:3))%4;if(!go(d,2+r.int(3)))continue
  land[at(x,y)]=kinds[0]
  d=(d+(r.int(2)?1:3))%4;if(!go(d,1+r.int(3)))continue
  d=(d+(r.int(2)?1:3))%4;if(!go(d,1+r.int(2)))continue
  const goal=at(x,y)
  // the first palm stands next to a second landmark; the other palm does not
  const beside=r.shuffle([0,1,2,3]).map(k=>[start%N+step[k][0],(start/N|0)+step[k][1]]).filter(([a,b])=>inside(a,b)&&!walked.has(at(a,b)))
  if(!beside.length)continue
  const mate=at(...beside[0]);land[mate]=kinds[1]
  const near=(a,b)=>Math.abs(a%N-b%N)+Math.abs((a/N|0)-(b/N|0))
  const free=r.shuffle([...Array(N*N).keys()].filter(i=>!walked.has(i)&&!(i in land)))
  const twin=free.find(i=>near(i,mate)>1&&near(i,start)>1);if(twin===undefined)continue
  land[twin]='palm'
  free.filter(i=>i!==twin&&near(i,goal)>0).slice(0,3).forEach((i,k)=>land[i]=kinds[2+k])
  // reading the map as if north were up must not lead to the same place
  let a=start%N,b=start/N|0;steps.forEach(([k,n])=>{a+=step[k][0]*n;b+=step[k][1]*n});if(inside(a,b)&&at(a,b)===goal)continue
  return {rot,land,steps,start,goal,mate:kinds[1],meet:kinds[0]}
 }
}
export const answer=seed=>plan(seed).goal
const count=n=>n+(n===1?' step':' steps')
function lines(seed){
 const {steps,mate,meet}=plan(seed),[a,b,c,d]=steps,sunny=['north','the sunrise','south','the sunset'][c[0]]
 return [`Start at the palm tree that stands beside the ${names[mate]}.`,`Walk ${count(a[1])} ${compass[a[0]]}.`,`Go ${compass[b[0]]} until you reach the ${names[meet]}.`,
  c[0]%2?`Take ${count(c[1])} toward ${sunny}.`:`Take ${count(c[1])} ${compass[c[0]]}.`,`Walk ${count(d[1])} ${compass[d[0]]} and dig!`]
}
export function hints(seed){
 const {rot,steps,mate,goal}=plan(seed),s=([d,n])=>`${n} ${screen[(d+rot)%4]}`
 return ['Open the carved board with the book button. Then look at the compass: north is not at the top of this map.',
  `On this map north points ${screen[rot]}. Start at the palm tree beside the ${names[mate]}. The sun rises in the east and sets in the west.`,
  `From that palm tree go ${s(steps[0])}, then ${s(steps[1])}, then ${s(steps[2])}, then ${s(steps[3])}. That is row ${(goal/N|0)+1} from the top, square ${goal%N+1} from the left. Tap it and press Dig.`]
}
export function clue(seed){
 const nail=(x,y)=>`<circle cx="${x}" cy="${y}" r="5" fill="#2f3137"/><circle cx="${x-1.5}" cy="${y-1.5}" r="1.8" fill="#aab4bd"/>`
 return `<div style="position:relative;padding:16px 26px 14px;border-radius:14px;text-align:left;color:#fbe3b0;font:700 clamp(1.02rem,2.6vw,1.2rem)/1.42 Lora,serif;text-shadow:0 -1px 0 #2a1206,0 1px 0 #d59a5a66;background:repeating-linear-gradient(1deg,#8a5529 0 5px,#7d4a23 5px 11px,#935d30 11px 16px);box-shadow:inset 0 2px #d9a468,inset 0 -5px 10px #3c1d0c,0 5px 12px #0009">
 <svg viewBox="0 0 500 230" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none" aria-hidden="true"><path d="M0 74Q160 66 300 78T500 70M0 150Q190 160 330 148T500 156" stroke="#4b260f" stroke-width="3" fill="none" opacity=".55"/>${nail(12,14)}${nail(488,14)}${nail(12,216)}${nail(488,216)}</svg>
 <ol style="position:relative;margin:0;padding-left:1.5em;display:grid;gap:3px">${lines(seed).map(t=>`<li>${t}</li>`).join('')}</ol>
 <p style="position:relative;margin:9px 0 0;font-size:.92em;color:#ffd58a;text-align:center">Trust the compass on the map, not the top of the paper.</p></div>`
}
const art={
 palm:'<ellipse cx="4" cy="33" rx="24" ry="6" fill="#0002"/><path d="M4 33Q10 8-1-10" stroke="#5e3819" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M3 32Q9 8-2-9" stroke="#b27a42" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="5 3"/><g fill="#3f8b3c" stroke="#1f5426" stroke-width="2" stroke-linejoin="round"><path d="M-1-11Q-22-26-35-8-20-14-1-9ZM-1-11Q22-28 35-9 18-16-1-9ZM-1-11Q-20-6-26 13-12 0 0-9ZM-1-11Q20-6 26 11 12 0 0-9Z"/><path d="M-1-11Q-14-34 2-40 4-24 1-10Z" fill="#6fb74a"/></g><circle cx="-4" cy="-7" r="4.5" fill="#8a5127" stroke="#4b2a12"/><circle cx="5" cy="-5" r="4.5" fill="#a5652f" stroke="#4b2a12"/>',
 well:'<ellipse cy="31" rx="29" ry="7" fill="#0002"/><path d="M-22 6V28Q0 38 22 28V6Z" fill="#9aa0a8" stroke="#4b5058" stroke-width="2.5"/><path d="M-22 17Q0 27 22 17M-10 9V19M8 9V20M-3 22V32M14 20V30M-16 19V28" stroke="#5e646d" stroke-width="2" fill="none"/><ellipse cy="6" rx="22" ry="7" fill="#c4c9cf" stroke="#4b5058" stroke-width="2.5"/><ellipse cy="6" rx="15" ry="4" fill="#0d5b78"/><path d="M-18 4V-19M18 4V-19" stroke="#7a4a25" stroke-width="5"/><path d="M-28-17 0-37 28-17Z" fill="#c9482f" stroke="#6b1f14" stroke-width="2.5" stroke-linejoin="round"/><path d="M0-17V-4" stroke="#3a2a1a" stroke-width="2"/><path d="M-5-5H5L4 3H-4Z" fill="#b57a3a" stroke="#4b2a12" stroke-width="1.5"/>',
 hut:'<ellipse cy="31" rx="32" ry="6" fill="#0002"/><path d="M-23-4H23V30H-23Z" fill="#e8c78d" stroke="#6b4522" stroke-width="2.5"/><path d="M-14-4V30M14-4V30M-23 8H-14M14 8H23" stroke="#b98a4e" stroke-width="2"/><path d="M-34-2Q-18-34 0-38 18-34 34-2 17-8 0-5-17-8-34-2Z" fill="#d9a441" stroke="#7a4f17" stroke-width="2.5" stroke-linejoin="round"/><path d="M-20-9-8-30M-7-7-2-33M7-7 3-33M20-9 9-30" stroke="#9c6b1f" stroke-width="2"/><path d="M-8 30V12Q0 3 8 12V30Z" fill="#5b3418" stroke="#33190a" stroke-width="2"/><circle cx="4" cy="21" r="1.6" fill="#ffd77a"/>',
 boat:'<path d="M-34 22Q-26 16-18 22T-2 22 14 22 34 21" stroke="#2f93a5" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-35-8Q0 6 35-8 29 17 0 18-29 17-35-8Z" fill="#b4512f" stroke="#54200f" stroke-width="2.5" stroke-linejoin="round"/><path d="M-32 1Q0 13 32 1" stroke="#f3c66d" stroke-width="3.5" fill="none"/><ellipse cy="-6" rx="31" ry="6" fill="#6b3a1c" stroke="#54200f" stroke-width="2"/><path d="M-14-9V-3M12-9V-3" stroke="#d9a25c" stroke-width="5"/><path d="M-26-26 22 14" stroke="#7a4a25" stroke-width="4" stroke-linecap="round"/><path d="M-33-33Q-22-32-20-22L-26-21Z" fill="#d9a25c" stroke="#54200f" stroke-width="2"/>',
 cave:'<path d="M-37 30Q-38-4-20-20-8-36 8-31 30-26 34-2 40 12 37 30Z" fill="#8d8a93" stroke="#403f4a" stroke-width="2.5" stroke-linejoin="round"/><path d="M-20-20-12-6M8-31 14-15 27-10M-33 8-24 12" stroke="#5d5b68" stroke-width="2.5" fill="none"/><path d="M-20 30Q-22 0-1-6 20-2 20 30Z" fill="#1b1a26"/><path d="M-13 30Q-14 10-1 4 12 8 13 30Z" fill="#0a0a12"/><circle cx="-5" cy="17" r="2.6" fill="#ffe27a"/><circle cx="5" cy="17" r="2.6" fill="#ffe27a"/><path d="M-30 30q3-9 6 0m46 0q3-9 6 0" stroke="#4c9a45" stroke-width="3" fill="none"/>',
 crab:'<ellipse cy="26" rx="28" ry="5" fill="#0002"/><g stroke="#84201a" stroke-width="4" fill="none" stroke-linecap="round"><path d="M-18 10-33 14-34 24M-16 16-27 22-26 29M18 10 33 14 34 24M16 16 27 22 26 29M-18 0-28-9M18 0 28-9"/></g><ellipse cy="8" rx="22" ry="15" fill="#e4553b" stroke="#84201a" stroke-width="2.5"/><path d="M-14 1Q0-6 14 1" stroke="#ffab8d" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M-28-8Q-41-15-34-29L-29-20-22-28Q-17-15-28-8ZM28-8Q41-15 34-29L29-20 22-28Q17-15 28-8Z" fill="#e4553b" stroke="#84201a" stroke-width="2.5" stroke-linejoin="round"/><path d="M-7-6V-15M7-6V-15" stroke="#84201a" stroke-width="3"/><circle cx="-7" cy="-17" r="5" fill="#fff" stroke="#333"/><circle cx="7" cy="-17" r="5" fill="#fff" stroke="#333"/><circle cx="-6" cy="-16" r="2.3"/><circle cx="6" cy="-16" r="2.3"/><path d="M-6 13Q0 18 6 13" stroke="#84201a" stroke-width="2.5" fill="none"/>',
 mill:'<ellipse cy="33" rx="22" ry="5" fill="#0002"/><path d="M-15 32-9-8H9L15 32Z" fill="#fbf0d8" stroke="#7a6748" stroke-width="2.5"/><path d="M-12-7Q0-26 12-7Z" fill="#cf4a30" stroke="#6b1f14" stroke-width="2.5"/><path d="M-5 32V21Q0 15 5 21V32Z" fill="#2c7b79"/><circle cy="5" r="4" fill="#2c7b79"/><g transform="translate(0 -9) rotate(24)"><g fill="#f7e2b0" stroke="#7a4a25" stroke-width="2"><path d="M0 0V-29H10V-7ZM0 0H29V10H7ZM0 0V29H-10V7ZM0 0H-29V-10H-7Z"/></g><circle r="4" fill="#d9a040" stroke="#5e3819" stroke-width="1.5"/></g>',
 rock:'<ellipse cx="2" cy="31" rx="27" ry="6" fill="#0002"/><path d="M-19 31-15-4-7-31 7-37 16-18 19 9 24 31Z" fill="#a08a78" stroke="#4d3c33" stroke-width="2.5" stroke-linejoin="round"/><path d="M-7-31-3-8-9 31M7-37 5-10 13 7 11 31M-3-8 5-10" stroke="#6b574a" stroke-width="2.5" fill="none"/><path d="M-5-29 6-34 4-12-3-10Z" fill="#c9b39d"/><path d="M-22 31q3-10 6 0m36 1q3-9 6 0" stroke="#4c9a45" stroke-width="3" fill="none"/>',
 bones:'<ellipse cy="29" rx="34" ry="6" fill="#0002"/><path d="M-34 27Q0 15 34 26" stroke="#8d7a5c" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="none" stroke="#8d7a5c" stroke-width="7.5" stroke-linecap="round"><path d="M-24 23Q-34-12-18-21M-9 20Q-16-22 0-30M8 20Q4-18 18-25M23 22Q22-6 31-12"/></g><path d="M-34 27Q0 15 34 26" stroke="#fff3d8" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="none" stroke="#fff3d8" stroke-width="4.5" stroke-linecap="round"><path d="M-24 23Q-34-12-18-21M-9 20Q-16-22 0-30M8 20Q4-18 18-25M23 22Q22-6 31-12"/></g>'
}
const mid=i=>[M+C*(i%N)+C/2,M+C*(i/N|0)+C/2]
function map(land,seed){
 const r=rng(seed+91),coast=[...Array(40)].map((_,i)=>{const t=i/40*4,k=t|0,f=t-k,a=12+r.int(11),p=[[f*S,a],[S-a,f*S],[S-f*S,S-a],[a,S-f*S]][k];return p.map(v=>Math.max(9,Math.min(S-9,v)).toFixed(0)).join(' ')})
 const dots=[...Array(70)].map(()=>`<circle cx="${40+r.int(S-80)}" cy="${40+r.int(S-80)}" r="${1+r.next()*1.6}" fill="#8a5f2a" opacity=".3"/>`).join('')
 const patch=[...Array(5)].map(()=>`<ellipse cx="${90+r.int(S-180)}" cy="${90+r.int(S-180)}" rx="${70+r.int(60)}" ry="${45+r.int(45)}" fill="#8fb45a" opacity=".32"/>`).join('')
 const wave=[...Array(9)].map(()=>{const x=70+r.int(S-160),y=70+r.int(S-150);return `<g transform="translate(${x} ${y})" opacity=".5"><path d="M-30 9Q-14-13 2 0 16-12 32 9" fill="#e4bd76" stroke="#a87638" stroke-width="2.2" stroke-linecap="round"/><path d="M-16-2l-5 9m12-10-3 8m22-7 6 9" stroke="#a87638" stroke-width="1.8"/></g>`}).join('')
 const ry=120+r.int(300),river=`<path d="M12 ${ry}Q110 ${ry-60} 190 ${ry+10}T370 ${ry+20} ${S-12} ${ry-30}" stroke="#a87638" stroke-width="17" fill="none" opacity=".35"/><path d="M12 ${ry}Q110 ${ry-60} 190 ${ry+10}T370 ${ry+20} ${S-12} ${ry-30}" stroke="#7fd0c8" stroke-width="12" fill="none" opacity=".8"/><path d="M40 ${ry-20}Q110 ${ry-56} 190 ${ry+10}T370 ${ry+20}" stroke="#e6fff6" stroke-width="2" stroke-dasharray="16 22" fill="none"/>`
 const tuft=[...Array(16)].map(()=>`<path d="M${44+r.int(S-90)} ${50+r.int(S-90)}q2-9 5-11m-5 11q5-7 10-8m-10 8q-1-6-4-9" stroke="#5f8a3c" stroke-width="2" fill="none" opacity=".6"/>`).join('')
 let g='';for(let k=0;k<=N;k++)g+=`<path d="M${M+k*C} ${M}V${S-M}M${M} ${M+k*C}H${S-M}"/>`
 return `<defs><radialGradient id="trland" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#fbe8b8"/><stop offset=".7" stop-color="#eecf90"/><stop offset="1" stop-color="#d7ab63"/></radialGradient></defs>
 <rect width="${S}" height="${S}" rx="12" fill="#55bcb5"/><path d="M${coast.join('L')}Z" fill="#d6f3de" stroke="#e9fbec" stroke-width="13" stroke-linejoin="round"/><path d="M${coast.join('L')}Z" fill="url(#trland)" stroke="#b98a4a" stroke-width="3" stroke-linejoin="round"/>${patch}${river}${wave}${dots}${tuft}
 <g stroke="#8b5a2b" stroke-width="2.4" stroke-dasharray="7 7" opacity=".62">${g}</g><path class="tr-walk" fill="none" stroke="#b02a20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 17"/><g class="tr-holes"></g>${Object.entries(land).map(([i,k])=>{const [x,y]=mid(i);return `<g transform="translate(${x} ${y}) scale(1.12)">${art[k]}</g>`}).join('')}`
}
const spade='<ellipse cx="2" cy="3" rx="17" ry="6" fill="#0004"/><g transform="rotate(16)"><path d="M0-58V-14" stroke="#54301a" stroke-width="8" stroke-linecap="round"/><path d="M0-57V-14" stroke="#c98a4b" stroke-width="4.5" stroke-linecap="round"/><path d="M-11-60H11" stroke="#54301a" stroke-width="9" stroke-linecap="round"/><path d="M-11-61H11" stroke="#d9a25c" stroke-width="5" stroke-linecap="round"/><path d="M-13-22H13L12-6Q6 6 0 10-6 6-12-6Z" fill="#cfdbe4" stroke="#3f4f5c" stroke-width="3" stroke-linejoin="round"/><path d="M-7-18-6-6-1 3" stroke="#fff" stroke-width="3" fill="none"/></g>'
const chest='<ellipse cy="26" rx="42" ry="10" fill="#7a4f24"/><path d="M-32-4H32V24H-32Z" fill="#8a3f22" stroke="#431a0c" stroke-width="3"/><path d="M-32-6Q-34-34 0-36 34-34 32-6Z" fill="#5d2613" stroke="#431a0c" stroke-width="3"/><path d="M-29-6Q-20-22 0-20 20-22 29-6Z" fill="#ffd45c" stroke="#a86a16" stroke-width="2"/><circle cx="-10" cy="-12" r="5" fill="#fff0a8"/><circle cx="8" cy="-14" r="5" fill="#fff0a8"/><circle cx="17" cy="-9" r="4" fill="#7ff0e0"/><path d="M-20-4V24M20-4V24" stroke="#e9b04e" stroke-width="6"/><rect x="-7" y="-6" width="14" height="15" rx="3" fill="#ffd76f" stroke="#8a5614" stroke-width="2"/>'
function rose(rot){
 const put=(d,t)=>{const [x,y]=step[(d+rot)%4];return `<g transform="translate(${100+x*61} ${100+y*61})">${t}</g>`},L=(c,k='#3b2110')=>`<text text-anchor="middle" dy=".36em" font-family="Lora,serif" font-weight="700" font-size="29" fill="${k}">${c}</text>`
 return `<svg viewBox="0 0 200 200" width="100%" role="img" aria-label="Compass. North points ${screen[rot]} on this map."><defs><linearGradient id="trbr" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff1bd"/><stop offset=".35" stop-color="#e3a84e"/><stop offset=".65" stop-color="#8f5a22"/><stop offset="1" stop-color="#f0c873"/></linearGradient><radialGradient id="trfc"><stop stop-color="#fffaf0"/><stop offset="1" stop-color="#efd9ab"/></radialGradient></defs>
 <circle cx="100" cy="103" r="96" fill="#0006"/><circle cx="100" cy="100" r="96" fill="url(#trbr)" stroke="#5e3513" stroke-width="2"/><circle cx="100" cy="100" r="82" fill="url(#trfc)" stroke="#6b3f18" stroke-width="3"/>${[...Array(32)].map((_,i)=>`<path d="M100 21v${i%8?i%4?5:8:0}" stroke="#7a4b20" stroke-width="2" transform="rotate(${i*11.25} 100 100)"/>`).join('')}
 <g transform="rotate(${rot*90} 100 100)">${[45,135,225,315].map(a=>`<path d="M100 100 92 78 100 58 108 78Z" fill="#cda15a" transform="rotate(${a} 100 100)"/>`).join('')}${[90,180,270].map(a=>`<g transform="rotate(${a} 100 100)"><path d="M100 100 88 88 100 56Z" fill="#8c6a45"/><path d="M100 100 112 88 100 56Z" fill="#5a3f27"/></g>`).join('')}<path d="M100 100 86 86 100 50Z" fill="#e2503c"/><path d="M100 100 114 86 100 50Z" fill="#a3241c"/></g><circle cx="100" cy="100" r="7" fill="url(#trbr)" stroke="#5e3513" stroke-width="2"/>
 ${put(0,L('N','#b3261d'))}${put(1,L('E'))}${put(2,L('S'))}${put(3,L('W'))}</svg>`
}
export function mount(root,api){
 const {land,goal,rot}=plan(api.seed)
 let trail=[],done=false,wait,misses=new Set()
 root.innerHTML=`<style>${css}
 .tr-board{position:relative;padding:7px}
 .tr-board svg{display:block;width:100%;height:auto;border-radius:9px}
 .tr-grid{position:absolute;inset:calc(7px + (100% - 14px)*${M/S});display:grid;grid-template-columns:repeat(${N},1fr);grid-template-rows:repeat(${N},1fr)}
 .tr-grid button{all:unset;cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent;transition:background .15s}
 .tr-grid button:active{background:#fff6}.tr-grid button:focus-visible{outline:3px solid #0d8f8a;outline-offset:-3px}
 @media(hover:hover){.tr-grid button:hover{background:#fff4}}
 .tr-pin{transition:transform .28s cubic-bezier(.3,1.3,.5,1);opacity:0}.tr-pin.on{opacity:1}
 .tr-rose{width:clamp(104px,17vh,168px);filter:drop-shadow(0 5px 7px #0007)}
 .tr-chest{transform-origin:0 26px;animation:trUp .7s cubic-bezier(.3,1.5,.5,1) both}@keyframes trUp{from{transform:translateY(20px) scale(.2)}}
 .tr-ray{transform-origin:0 0;animation:trRay 9s linear infinite}@keyframes trRay{to{transform:rotate(360deg)}}
 .tr-board.won{box-shadow:0 0 0 3px #ffe9a0,0 0 34px #ffc85a}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.tr-side{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:8px 16px}.tr-side p{text-align:left}.tr-side .kt-say,.tr-side .kt-row{grid-column:1/-1;justify-self:center}.tr-rose{width:112px}}
 @media(prefers-reduced-motion:reduce){.tr-pin{transition:none}.tr-chest,.tr-ray{animation:none}}
 </style><div class="kt-wrap"><div class="tr-board kt-panel kt-square"><svg viewBox="0 0 ${S} ${S}" aria-hidden="true">${map(land,api.seed)}<g class="tr-find"></g><g class="tr-pin">${spade}</g></svg>
 <div class="tr-grid" role="group" aria-label="Treasure map">${[...Array(N*N)].map((_,i)=>`<button data-i="${i}" aria-label="Row ${(i/N|0)+1}, square ${i%N+1}${land[i]?', '+names[land[i]]:''}"></button>`).join('')}</div></div>
 <div class="kt-side tr-side"><div class="tr-rose">${rose(rot)}</div><p>Follow the words on the <strong>carved board</strong>. Tap squares to walk, then dig.</p><span class="kt-say" role="status"></span><div class="kt-row"><button class="kt-btn" data-undo aria-label="Step back">${ui.undo}</button><button class="kt-btn gold tr-dig">Dig here</button></div></div></div>`
 const $=q=>root.querySelector(q),say=$('.kt-say'),pin=$('.tr-pin'),board=$('.tr-board')
 const paint=()=>{
  const p=trail.map(mid);$('.tr-walk').setAttribute('d',p.length>1?'M'+p.map(q=>q.join(' ')).join('L'):'');pin.classList.toggle('on',p.length>0&&!done);if(p.length)pin.style.transform=`translate(${p.at(-1)[0]}px,${p.at(-1)[1]+14}px)`
  $('.tr-dig').disabled=!p.length||done;$('[data-undo]').disabled=!p.length||done
  $('.tr-holes').innerHTML=[...misses].map(i=>{const [x,y]=mid(i);return `<g transform="translate(${x} ${y+6})"><ellipse rx="27" ry="14" fill="#c08f4c"/><ellipse cy="-1" rx="20" ry="9" fill="#6f4723"/><ellipse cx="25" cy="-9" rx="12" ry="7" fill="#e2b874" stroke="#a87638" stroke-width="2"/></g>`}).join('')
 }
 const click=e=>{
  const b=e.target.closest('button');if(!b||done||wait)return
  if(b.dataset.i!==undefined){const i=+b.dataset.i;if(trail.at(-1)===i)return;trail.push(i);api.fx('tap');say.textContent='';paint();return}
  if('undo' in b.dataset){trail.pop();api.fx('paper');say.textContent='';paint();return}
  const i=trail.at(-1)
  if(i===goal){
   done=true;paint();const [x,y]=mid(i);$('.tr-find').innerHTML=`<g transform="translate(${x} ${y})"><g class="tr-ray" opacity=".8">${[...Array(12)].map((_,k)=>`<path d="M-9 0 0-92 9 0Z" fill="#ffe58a" opacity=".55" transform="rotate(${k*30})"/>`).join('')}</g><g class="tr-chest">${chest}</g></g>`
   board.classList.add('won');say.textContent='Clunk! A treasure chest!';api.fx('unlock');wait=setTimeout(()=>api.fx('spark'),350);api.solve()
  }else if(land[i]){api.fx('error');say.textContent=`You cannot dig up the ${names[land[i]]}!`}
  else{misses.add(i);api.fx('error');say.textContent='Only sand here. Read the board once more.';paint();board.classList.add('kt-shake');wait=setTimeout(()=>{wait=0;board.classList.remove('kt-shake')},550)}
 }
 paint();root.addEventListener('click',click)
 return ()=>{clearTimeout(wait);root.removeEventListener('click',click)}
}
