// Three carved rings of a millstone. One ring drags another along; line up the picture from the lintel.
import {rng,drag,css,defs,ui} from '../kit.js'
// carved signs, drawn around 0,0 about 24 units wide. fill = f, line = l
const f='class="mi-f"',l='class="mi-l"'
const sky=[
 ['sun',`<g ${l}>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M0-9V-13" transform="rotate(${a})"/>`).join('')}</g><circle r="6.5" ${f}/>`],
 ['moon',`<path d="M6-10A12 12 0 1 0 6 10 10.5 10.5 0 0 1 6-10Z" ${f}/>`],
 ['star',`<path d="M0-12L3.4-4 12-3.4 5.4 2.2 7.6 10.8 0 6-7.6 10.8-5.4 2.2-12-3.4-3.4-4Z" ${f}/>`],
 ['cloud',`<path d="M-7 7A5.5 5.5 0 0 1-7-4 7 7 0 0 1 5-6 6.5 6.5 0 0 1 7 7Z" ${f}/>`],
 ['raindrop',`<path d="M0-12C5-4 8 0 8 4A8 8 0 0 1-8 4C-8 0-5-4 0-12Z" ${f}/>`],
 ['bird',`<path d="M-13-4Q-6-9 0 1 6-9 13-4 6-4 0 7-6-4-13-4Z" ${f}/>`],
 ['rainbow',`<g ${l}><path d="M-12 8A12 12 0 0 1 12 8M-7 8A7 7 0 0 1 7 8M-2.5 8A2.5 2.5 0 0 1 2.5 8"/></g>`],
 ['snowflake',`<g ${l}>${[0,60,120].map(a=>`<path d="M0-12V12M-3.5-9L0-6 3.5-9M-3.5 9L0 6 3.5 9" transform="rotate(${a})"/>`).join('')}</g>`]
]
const land=[
 ['mill',`<path d="M-4 0L-6 12H6L4 0Z" ${f}/><g ${l}><path d="M-9-12L9 6M9-12L-9 6"/></g>`],
 ['house',`<path d="M-12-1L0-12 12-1H8V11H-8V-1Z" ${f}/><path d="M-2.5 11V4H2.5V11Z" class="mi-h"/>`],
 ['tree',`<path d="M-2 12V5H2V12Z" ${f}/><path d="M0-13L9 6H-9Z" ${f}/>`],
 ['boat',`<path d="M-12 4H12L7 11H-7Z" ${f}/><path d="M1-12V2H10Z" ${f}/><path d="M-2-8V2H-9Z" ${f}/>`],
 ['tower',`<path d="M-5 12L-3-5H3L5 12Z" ${f}/><path d="M-5-5V-9L0-13 5-9V-5Z" ${f}/><g ${l}><path d="M-8-7L-13-9M8-7L13-9"/></g>`],
 ['bridge',`<path d="M-13-4H13V10H8A8 8 0 0 0-8 10H-13Z" ${f}/>`],
 ['hill',`<path d="M-13 9L-4-9 1 0 5-5 13 9Z" ${f}/>`],
 ['well',`<path d="M-8 2H8V11H-8Z" ${f}/><path d="M-11-5L0-12 11-5Z" ${f}/><g ${l}><path d="M-6-5V2M6-5V2"/></g>`]
]
const crop=[
 ['wheat',`<g ${l}><path d="M0 13V-2"/></g><g ${f}><ellipse cy="-9" rx="2.6" ry="4.5"/>${[-3,2.5].map(y=>`<ellipse cx="-4" cy="${y}" rx="2.4" ry="4.2" transform="rotate(-35 -4 ${y})"/><ellipse cx="4" cy="${y}" rx="2.4" ry="4.2" transform="rotate(35 4 ${y})"/>`).join('')}</g>`],
 ['apple',`<path d="M0-5C5-10 12-6 11 1 10 9 4 12 0 10-4 12-10 9-11 1-12-6-5-10 0-5Z" ${f}/><g ${l}><path d="M0-5Q0-10 4-12"/></g>`],
 ['carrot',`<path d="M-7-3Q0-8 7-3L0 13Z" ${f}/><g ${l}><path d="M0-5V-12M-2-5L-6-11M2-5L6-11"/></g>`],
 ['pumpkin',`<ellipse cy="2" rx="12" ry="9" ${f}/><path d="M0-7V11M-5-5Q-8 2-5 9M5-5Q8 2 5 9" class="mi-c"/><g ${l}><path d="M0-7Q0-11 4-12"/></g>`],
 ['grapes',`<g ${f}><circle cx="-6" cy="-4" r="3.9"/><circle cx="0" cy="-4" r="3.9"/><circle cx="6" cy="-4" r="3.9"/><circle cx="-3" cy="2" r="3.9"/><circle cx="3" cy="2" r="3.9"/><circle cy="8" r="3.9"/></g><g ${l}><path d="M0-8V-13"/></g>`],
 ['cherries',`<g ${f}><circle cx="-6" cy="6" r="5.5"/><circle cx="6" cy="7" r="5.5"/></g><g ${l}><path d="M-6 1Q-4-8 4-12 6-6 6 2"/></g>`],
 ['pear',`<path d="M0-9C4-9 4-4 5-1 12 5 8 12 0 12S-12 5-5-1C-4-4-4-9 0-9Z" ${f}/><g ${l}><path d="M0-9L3-13"/></g>`],
 ['mushroom',`<path d="M-12 0A12 11 0 0 1 12 0Z" ${f}/><path d="M-4 1H4L5 11H-5Z" ${f}/>`]
]
const sets=[sky,land,crop],ringName=['outer','middle','inner'],R=[158,111,66],scale=[1.85,1.5,1.12]
const mod8=n=>((n%8)+8)%8,near=n=>{const m=mod8(n);return m>4?m-8:m}
function plan(seed){
 const r=rng(seed*37+13),rings=sets.map(()=>r.shuffle([0,1,2,3,4,5,6,7])),target=rings.map(()=>r.int(8)) // target = place on the ring
 const chain=r.shuffle([0,1,2]),pull=[r.pick([1,-1,2,-2]),r.pick([1,-1])] // chain[0] drags chain[1], chain[1] drags chain[2]
 for(;;){
  const start=[r.int(8),r.int(8),r.int(8)],need=start.map((p,i)=>near(-target[i]-p)),moves=[near(need[chain[0]])]
  moves.push(near(need[chain[1]]-pull[0]*moves[0]));moves.push(near(need[chain[2]]-pull[1]*moves[1]))
  if(need.some(n=>!n)||moves.some(n=>!n)||Math.abs(moves[0])+Math.abs(moves[1])+Math.abs(moves[2])<5)continue
  return {rings,target,chain,pull,start,moves,want:target.map((t,i)=>sets[i][rings[i][t]])}
 }
}
export const answer=seed=>{const {chain,moves}=plan(seed);return chain.map((k,i)=>[k,moves[i]])}
export function hints(seed){
 const {chain,moves,want}=plan(seed),times=n=>`${Math.abs(n)} ${Math.abs(n)===1?'time':'times'}`,arrow=n=>n>0?'right':'left'
 return ['The carved lintel over the bread oven shows which three signs belong together. Turn one ring at a time and watch which other ring moves along with it.',
 `You need the ${want[0][0]}, the ${want[1][0]} and the ${want[2][0]} under the red pointer. Nothing drags the ${ringName[chain[0]]} ring, so set it first. The ${ringName[chain[2]]} ring drags nothing, so set it last.`,
 `Press Reset first. ${chain.map((k,i)=>`${i===1?'Next, press':i===2?'Last, press':'Press'} the ${arrow(moves[i])} arrow of the ${ringName[k]} ring ${times(moves[i])}.`).join(' ')}`]
}
const look=`.mi-f{fill:var(--g,#e9b64a);stroke:#3a2412;stroke-width:1.3;stroke-linejoin:round}.mi-l{fill:none;stroke:var(--g,#e9b64a);stroke-width:3;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 .8px #3a2412)}.mi-h{fill:#3a2412}.mi-c{fill:none;stroke:#3a2412;stroke-width:1.2;opacity:.6}`
const grain=(r0,r1,n,k)=>Array.from({length:n},(_,i)=>{const a=(i*137.5+k*40)*Math.PI/180,q=r0+(r1-r0)*((i*.618)%1);return `<circle cx="${(q*Math.cos(a)).toFixed(1)}" cy="${(q*Math.sin(a)).toFixed(1)}" r="${(.7+(i%4)*.5).toFixed(1)}" fill="${i%3?'#0003':'#fff5'}"/>`}).join('')
export function clue(seed){
 const {want}=plan(seed)
 return `<style>${look}</style><svg viewBox="0 0 530 262" width="100%" style="display:block;max-height:min(56vh,300px)" role="img" aria-label="A carved lintel: ${want.map(w=>w[0]).join(', ')}">${defs('miq')}
 <path d="M14 24Q265-6 516 24V206Q265 236 14 206Z" fill="url(#miqwood)" stroke="#2c150a" stroke-width="3"/><path d="M26 34Q265 6 504 34V196Q265 224 26 196Z" fill="none" stroke="url(#miqbrass)" stroke-width="5"/><g stroke="#2c150a" stroke-width="1.6" opacity=".35" fill="none"><path d="M30 70Q160 54 210 64T500 66M30 158Q140 170 260 160T500 164M30 112Q90 104 130 112M400 112Q450 106 500 114"/></g>
 <g fill="#e9b64a" stroke="#3a2412" stroke-width="1"><path d="M60 176Q46 140 62 92M470 176Q484 140 468 92" fill="none" stroke="#e9b64a" stroke-width="4" stroke-linecap="round"/>${[0,1,2,3].flatMap(i=>[[62-i*2,96+i*19,-32],[62-i*2+4,96+i*19,32],[468+i*2,96+i*19,32],[468+i*2-4,96+i*19,-32]]).map(([x,y,a])=>`<ellipse cx="${x+(a>0?8:-8)}" cy="${y}" rx="5" ry="10" transform="rotate(${a} ${x+(a>0?8:-8)} ${y})"/>`).join('')}</g>
 ${want.map((w,i)=>`<g transform="translate(${140+i*125} 104)"><circle r="50" fill="#2a1710" stroke="url(#miqbrass)" stroke-width="5"/><circle r="43" fill="#58341f"/><g transform="scale(2.5)" style="--g:#ffd277">${w[1]}</g></g>`).join('')}
 <g font-family="Lora,serif" font-weight="700" font-size="18" fill="#ffe6ae" text-anchor="middle"><text x="140" y="184">outer ring</text><text x="265" y="190">middle ring</text><text x="390" y="184">inner ring</text></g>
 <text x="265" y="252" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="20" fill="#fff2cf">When these three stand in one line, the mill will grind.</text></svg>`
}
export function mount(root,api){
 const {rings,target,chain,pull,start}=plan(api.seed)
 let pos=[...start],done=false,pick=-1,live=null
 const drags=k=>{const i=chain.indexOf(k);return i<2?[chain[i+1],pull[i]]:null}
 const stone=(i)=>{const r=R[i],w=[50,44,46][i],a=r+w/2,b=r-w/2;return `<g class="mi-ring" data-ring="${i}"><circle r="${r}" fill="none" stroke="url(#miS${i})" stroke-width="${w-3}"/><circle r="${a-2}" fill="none" stroke="#fff" stroke-width="2" opacity=".35"/><circle r="${b+2}" fill="none" stroke="#0006" stroke-width="2.5"/>${grain(b+4,a-4,[90,60,36][i],i)}${Array.from({length:8},(_,j)=>`<g transform="rotate(${j*45+22.5})"><path d="M0-${b+4}V-${a-4}" stroke="#0005" stroke-width="3"/><path d="M1.8-${b+4}V-${a-4}" stroke="#fff6" stroke-width="1.2"/></g>`).join('')}${rings[i].map((s,j)=>`<g transform="rotate(${j*45}) translate(0 -${r}) scale(${scale[i]})" class="mi-sign" data-place="${j}">${sets[i][s][1]}</g>`).join('')}</g>`}
 root.innerHTML=`<style>${css}${look}
 .mi-board{position:relative;touch-action:none;cursor:grab}
 .mi-board svg{display:block;width:100%;height:100%;overflow:visible}
 .mi-ring{transition:transform .3s cubic-bezier(.3,1.2,.5,1)}
 .mi-live .mi-ring{transition:none}
 .mi-ring circle:first-child{transition:filter .2s}
 .mi-ring.pick>circle:first-child{filter:brightness(1.2)}.mi-ring.along>circle:first-child{filter:brightness(1.1)}
 .mi-ring[data-ring="0"]{--g:#f2c14e}.mi-ring[data-ring="1"]{--g:#ffe3b0}.mi-ring[data-ring="2"]{--g:#f0a35a}
 .mi-rows{display:grid;gap:8px}
 .mi-row{display:grid;grid-template-columns:48px 92px 48px;align-items:center;gap:8px;justify-content:center}
 .mi-row span{font-size:16px;color:#ffe3ae;text-transform:capitalize;display:flex;align-items:center;justify-content:center;gap:7px}
 .mi-beam{opacity:0;transition:opacity .5s}.mi-lit .mi-beam{opacity:1}
 .mi-lit{filter:drop-shadow(0 0 18px #ffd98a99)}
 @media(max-height:520px) and (orientation:landscape){.mi-wrap .kt-side{gap:6px}.mi-rows{gap:4px}.mi-row{grid-template-columns:46px 84px 46px}.mi-row .kt-key{min-height:39px;height:39px}.mi-row span{font-size:15px}}
 @media(prefers-reduced-motion:reduce){.mi-ring{transition:none}}
 </style><div class="kt-wrap mi-wrap"><div class="kt-square mi-board" data-board><svg viewBox="-200 -200 400 400" aria-hidden="true">${defs('mi')}<defs>
 <radialGradient id="miS0" gradientUnits="userSpaceOnUse" cx="-60" cy="-90" r="300"><stop stop-color="#d6cbb4"/><stop offset=".6" stop-color="#a3967e"/><stop offset="1" stop-color="#7b6d58"/></radialGradient><radialGradient id="miS1" gradientUnits="userSpaceOnUse" cx="-50" cy="-70" r="230"><stop stop-color="#8f9aa6"/><stop offset=".7" stop-color="#5f6a78"/><stop offset="1" stop-color="#434c5a"/></radialGradient><radialGradient id="miS2" gradientUnits="userSpaceOnUse" cx="-30" cy="-40" r="150"><stop stop-color="#c08a63"/><stop offset=".7" stop-color="#8a5a3c"/><stop offset="1" stop-color="#63402a"/></radialGradient>
 <linearGradient id="miBeam" x1="0" y1="1" x2="0" y2="0"><stop stop-color="#fff3b0" stop-opacity=".95"/><stop offset="1" stop-color="#ffd257" stop-opacity=".35"/></linearGradient></defs>
 <circle r="197" fill="#0007" cy="4"/><circle r="194" fill="url(#miwood)" stroke="#2c150a" stroke-width="2"/><circle r="188" fill="url(#mibrass)"/><circle r="184" fill="#1a1210"/>
 ${[0,1,2].map(stone).join('')}
 <path class="mi-beam" d="M-10-40L-33-184A187 187 0 0 1 33-184L10-40Z" fill="url(#miBeam)" style="mix-blend-mode:screen"/>
 <circle r="41" fill="url(#mibrass)" stroke="#3a2412" stroke-width="2"/><circle r="32" fill="#2a1710"/><path d="M0-30L6-6 30 0 6 6 0 30-6 6-30 0-6-6Z" fill="url(#mibrass)" stroke="#3a2412" stroke-width="1.5"/><circle r="6" fill="url(#mired)" stroke="#3a2412"/>
 <path d="M-30-181L-13-41H13L30-181" fill="none" stroke="#3a2412" stroke-width="7" stroke-linejoin="round"/><path d="M-30-181L-13-41H13L30-181" fill="none" stroke="url(#mibrass)" stroke-width="4.5" stroke-linejoin="round"/><path d="M-19-199H19L0-176Z" fill="url(#mired)" stroke="#fff0c4" stroke-width="2.2" stroke-linejoin="round"/></svg></div>
 <div class="kt-side"><p>Line up three signs under the <b>red pointer</b>. The <strong>carved lintel</strong> shows which. One ring can drag another.</p>
 <div class="mi-rows">${[0,1,2].map(i=>`<div class="mi-row"><button class="kt-key" data-turn="${i}" data-by="-1" aria-label="Turn the ${ringName[i]} ring left">${ui.left}</button><span>${ringName[i]}</span><button class="kt-key" data-turn="${i}" data-by="1" aria-label="Turn the ${ringName[i]} ring right">${ui.right}</button></div>`).join('')}</div>
 <div class="kt-row"><button class="kt-btn" data-reset>${ui.reset}Reset</button></div><span class="kt-say" role="status"></span></div></div>`
 const board=root.querySelector('[data-board]'),els=[...root.querySelectorAll('.mi-ring')],say=root.querySelector('.kt-say')
 const paint=(p=pos)=>els.forEach((g,i)=>{g.style.transform=`rotate(${p[i]*45}deg)`;g.dataset.pos=mod8(Math.round(p[i]));g.classList.toggle('pick',pick===i);g.classList.toggle('along',pick>=0&&drags(pick)?.[0]===i)})
 const moved=(k,by)=>{const p=[...pos];p[k]+=by;const d=drags(k);if(d)p[d[0]]+=by*d[1];return p}
 let calmDown
 function settle(k,by){
  if(by){pos=moved(k,by);api.fx('gear');const d=drags(k);say.textContent=d?`The ${ringName[d[0]]} ring moves along.`:`Only the ${ringName[k]} ring moves.`}
  pick=by?k:-1;paint();clearTimeout(calmDown);calmDown=setTimeout(()=>{pick=-1;paint()},700)
  if(pos.every((p,i)=>mod8(-p)===target[i])){done=true;board.classList.add('mi-lit');say.textContent='The great stone begins to grind!';api.fx('spark');api.solve()}
 }
 const angle=(x,y)=>{const r=board.getBoundingClientRect();return Math.atan2(y-r.height/2,x-r.width/2)*180/Math.PI}
 const off=drag(board,{
  start(x,y){if(done)return false;const r=board.getBoundingClientRect(),q=Math.hypot(x-r.width/2,y-r.height/2)/r.width*400,k=q>183||q<42?-1:q>133?0:q>89?1:2;if(k<0)return false;live={k,a:angle(x,y),sum:0};pick=k;board.classList.add('mi-live');paint()},
  move(x,y){const a=angle(x,y);let d=a-live.a;if(d>180)d-=360;if(d<-180)d+=360;live.a=a;live.sum+=d;paint(moved(live.k,live.sum/45))},
  end(){const {k,sum}=live;live=null;board.classList.remove('mi-live');void board.offsetWidth;settle(k,Math.round(sum/45))}
 })
 const press=e=>{
  const b=e.target.closest('button');if(!b||done||live)return
  if(b.dataset.turn!==undefined)settle(+b.dataset.turn,+b.dataset.by)
  else if(b.dataset.reset!==undefined){pos=[...start];pick=-1;say.textContent='';api.fx('click');paint()}
 }
 paint();root.addEventListener('click',press)
 return ()=>{clearTimeout(calmDown);off();root.removeEventListener('click',press)}
}
