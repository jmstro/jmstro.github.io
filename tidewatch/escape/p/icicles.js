// Icicle Chimes. Six icicles look alike. Strike two, compare their sound rings, and hang them from low to high.
import {rng,css,ui,defs,drag} from '../kit.js'
const N=6,VW=520,VH=330,X=i=>78+i*73,TOP=74
const words=['first','second','third','fourth','fifth','sixth']
// fewest swaps that put a row in order
const need=a=>{const s=new Set();let c=0;for(let i=0;i<N;i++)if(!s.has(i)){c++;for(let j=i;!s.has(j);j=a[j])s.add(j)}return N-c}
function plan(seed){
 const r=rng(seed*43+9);let row
 do row=r.shuffle([0,1,2,3,4,5]);while(need(row)<4||row.some((v,i)=>v===i))
 // lengths are nearly equal and give nothing away
 const long=r.shuffle([0,1,2,3,4,5]).map(k=>150+k*7),twist=r.shuffle([0,1,2,3,4,5])
 return {row,long,twist,swaps:need(row)+1}
}
export function answer(seed){const a=[...plan(seed).row],out=[];for(let i=0;i<N;i++)if(a[i]!==i){const j=a.indexOf(i);out.push([i,j]);[a[i],a[j]]=[a[j],a[i]]}return out}
export function hints(seed){
 const {row}=plan(seed),s=answer(seed)
 return ['Strike an icicle and count its sound rings. One ring is the lowest note, six rings is the highest. The last two you strike keep their rings showing, so you can compare.',
 'Fill the hooks from the left and never move one that is already right. At the start, the lowest chime hangs on the '+words[row.indexOf(0)]+' hook. It belongs on the first.',
 'Tap the round arrow to start over. Then swap these hooks, counting from the left: '+s.map(([a,b])=>(a+1)+' and '+(b+1)).join(', then ')+'.']
}
const ice=(l,t)=>{const w=17,q=[...Array(7)].map((_,i)=>{const k=i/6;return [w*(1-k)**.78*(1+.09*Math.sin(i*2.5+t)),k*l]}),L=q.map(([a,b])=>`${-a} ${b}`),R=[...q].reverse().map(([a,b])=>`${a} ${b}`)
 return `<path d="M${L.join('L')}L${R.join('L')}Z" fill="url(#icice)" stroke="#1c5f94" stroke-width="1.800" stroke-linejoin="round"/><path d="M-8 6Q-9 ${l*.4} -2 ${l*.86}" stroke="#fff" stroke-width="4.500" stroke-opacity=".75" fill="none" stroke-linecap="round"/><path d="M9 8Q8 ${l*.35} 3 ${l*.7}" stroke="#2f7fb6" stroke-width="3" stroke-opacity=".5" fill="none" stroke-linecap="round"/>${[0,1,2,3].map(i=>{const y=26+i*l*.16+t*2,a=13-i*2.600;return `<path d="M${-a} ${y}Q0 ${y+9} ${a} ${y-3}" stroke="#fff" stroke-opacity=".55" stroke-width="1.800" fill="none"/>`}).join('')}<circle cy="${l*.93}" r="2" fill="#fff"/>`}
const rings=n=>['#07304f','#ffe08a'].map((c,k)=>`<g stroke="${c}" stroke-width="${k?4.600:9}">${Array.from({length:n},(_,i)=>`<path d="M${-(14+i*2.600)} ${i*14.500-3}Q0 ${i*14.500+11} ${14+i*2.600} ${i*14.500-3}" style="--d:${i*70}ms"/>`).join('')}</g>`).join('')
export function mount(root,api){
 const p=plan(api.seed),calm=matchMedia('(prefers-reduced-motion: reduce)').matches
 let row=[...p.row],left=p.swaps,hit=[],busy=false,done=false,timers=[]
 const later=(f,ms)=>timers.push(setTimeout(f,ms))
 root.innerHTML=`<style>${css}
 .ic-board{position:relative;flex:none;width:min(56vw,78vh,600px);aspect-ratio:${VW}/${VH};filter:drop-shadow(0 6px 10px #010d18b0)}
 .ic-board>svg{display:block;width:100%;height:100%}
 .ic-hang{transition:transform .42s cubic-bezier(.4,0,.3,1)}
 .ic-sway{transform-origin:0 0}.ic-ring .ic-sway{animation:icSway .8s ease-out}
 @keyframes icSway{0%{transform:rotate(0)}15%{transform:rotate(5deg)}35%{transform:rotate(-4deg)}55%{transform:rotate(2.500deg)}75%{transform:rotate(-1.200deg)}100%{transform:rotate(0)}}
 .ic-glow{opacity:0;transition:opacity .25s}.ic-sel .ic-glow{opacity:.85}
 .ic-waves{fill:none;stroke-linecap:round;opacity:0;transition:opacity .25s}.ic-sel .ic-waves{opacity:1}.ic-ring .ic-waves path{animation:icWave .4s both;animation-delay:var(--d)}
 @keyframes icWave{0%{opacity:0;transform:translateY(-9px)}100%{opacity:1;transform:none}}
 .ic-won .ic-waves{opacity:1}.ic-won .ic-glow{opacity:.9}.ic-won .ic-cave{filter:brightness(1.35)}.ic-cave{transition:filter .5s}
 .ic-hits{position:absolute;inset:0}.ic-hits button{position:absolute;top:17%;height:80%;width:${(73/VW*100).toFixed(2)}%;transform:translateX(-50%);background:none;border:0;padding:0;border-radius:14px;touch-action:none}
 .ic-hits button:focus-visible{outline:3px solid #74fffc}
 .ic-left{display:flex;gap:7px;align-items:center;justify-content:center;font-size:15px;color:#cdebf3}.ic-left i{width:15px;height:15px;transform:rotate(45deg);border-radius:3px;background:linear-gradient(135deg,#f2fdff,#4597c9);border:1px solid #e6fbff}.ic-left i.off{background:#0b2433;border-color:#3f6478}
 @media(max-height:520px) and (orientation:landscape){.ic-board{width:min(54vw,calc((100dvh - 112px)*${(VW/VH).toFixed(3)}))}}
 @media(orientation:portrait){.ic-board{width:min(100%,620px)}}
 @media(prefers-reduced-motion:reduce){.ic-hang{transition:none}.ic-ring .ic-sway,.ic-ring .ic-waves path{animation:none}}
 </style><div class="kt-wrap ic-wrap"><div class="ic-board"><svg viewBox="0 0 ${VW} ${VH}" aria-hidden="true">${defs('ic')}<defs><linearGradient id="icice" x1="0" y1="0" x2="1" y2=".25"><stop offset="0" stop-color="#f4feff"/><stop offset=".45" stop-color="#a5e0f8"/><stop offset="1" stop-color="#3f93c8"/></linearGradient><linearGradient id="iccave" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f3f6e"/><stop offset=".6" stop-color="#1a6293"/><stop offset="1" stop-color="#0c3154"/></linearGradient><linearGradient id="icred" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5b1a15"/><stop offset=".35" stop-color="#b5493a"/><stop offset=".6" stop-color="#8d2f26"/><stop offset="1" stop-color="#451210"/></linearGradient></defs>
 <g class="ic-cave"><rect x="10" y="22" width="${VW-20}" height="${VH-28}" rx="16" fill="url(#iccave)"/><path d="M10 60 60 30 90 96 130 40 175 120 215 50 262 132 300 46 342 110 392 42 420 98 470 36 510 70V38Q510 22 494 22H26Q10 22 10 38ZM10 250 66 198 104 262 160 220 208 286 268 232 330 290 380 226 430 276 510 214V308Q510 324 494 324H26Q10 324 10 308Z" fill="#7fd0f2" opacity=".13"/><path d="M60 30 90 96 72 170M175 120 160 220M262 132 268 232M342 110 330 290M420 98 430 276" stroke="#c9f1ff" stroke-opacity=".18" stroke-width="2" fill="none"/>
 <path d="M16 306Q70 282 130 300T262 296 390 302 504 292V312Q504 324 492 324H28Q16 324 16 312Z" fill="#eaf8ff"/><path d="M16 316Q90 300 180 312T360 310 504 306V312Q504 324 492 324H28Q16 324 16 312Z" fill="#a8d6f1"/></g>
 ${[22,VW-22].map(x=>`<rect x="${x-13}" y="46" width="26" height="268" rx="5" fill="url(#icred)" stroke="#2c0b09" stroke-width="2"/><path d="M${x-13} 104h26M${x-13} 252h26" stroke="url(#icbrass)" stroke-width="8"/><path d="M${x-17} 306h34v12h-34z" fill="url(#icbrass)" stroke="#5a3110"/>`).join('')}
 <path d="M4 24H${VW-4}L${VW-14} 58H14Z" fill="url(#icred)" stroke="#2c0b09" stroke-width="2"/><rect x="14" y="52" width="${VW-28}" height="10" rx="4" fill="url(#icbrass)" stroke="#5a3110"/>
 <path d="M2 26Q40 4 96 13T220 9 340 12 440 8 ${VW-2} 26Q470 31 440 25T330 30 210 26 90 31 2 26Z" fill="#f6fcff"/><path d="M2 26Q90 22 210 21T440 19 ${VW-2} 26Q470 31 440 25T330 30 210 26 90 31 2 26Z" fill="#a9d8f4"/>
 ${row.map((_,i)=>`<g transform="translate(${X(i)} 42)"><circle r="8.500" fill="url(#icbrass)" stroke="#54300f" stroke-width="1.500"/><circle cx="-2" cy="-2.500" r="2.500" fill="#fff6d0"/></g>`).join('')}
 <g>${[0,1,2,3,4,5].map(v=>`<g class="ic-hang" data-v="${v}"><g class="ic-sway"><path d="M0-24V6" stroke="#c9a262" stroke-width="3"/><ellipse class="ic-glow" cy="${p.long[v]*.45}" rx="35" ry="${p.long[v]*.62}" fill="url(#icteal)"/>${`<g transform="translate(0 16)">${ice(p.long[v],p.twist[v])}</g>`}<path d="M-20 4H20L17 21H-17Z" fill="url(#icbrass)" stroke="#54300f" stroke-width="1.600"/><path d="M-17 9H17" stroke="#fff3c0" stroke-width="2"/><g class="ic-waves" transform="translate(0 ${p.long[v]*.24+8})">${rings(v+1)}</g></g></g>`).join('')}</g>
 </svg><div class="ic-hits">${row.map((_,i)=>`<button type="button" data-hook="${i}" style="left:${(X(i)/VW*100).toFixed(2)}%"></button>`).join('')}</div></div>
 <div class="kt-side"><p>Hang the chimes from <strong>low to high</strong>, left to right. <b>More rings, higher note.</b></p>
 <div class="ic-left" role="img"></div>
 <button class="kt-btn gold" data-do="swap">Swap these two</button>
 <div class="kt-row"><button class="kt-btn" data-do="play">${ui.play}Play</button><button class="kt-btn" data-do="reset" aria-label="Start over">${ui.reset}</button></div>
 <span class="kt-say" role="status">Strike two chimes to compare them.</span></div></div>`
 const wrap=root.querySelector('.ic-wrap'),say=root.querySelector('.kt-say'),hang=[...root.querySelectorAll('.ic-hang')],hooks=[...root.querySelectorAll('[data-hook]')],swapB=root.querySelector('[data-do=swap]'),bar=root.querySelector('.ic-left'),layer=root.querySelector('.ic-hits')
 function paint(){
  row.forEach((v,i)=>{hang[v].style.transform=`translate(${X(i)}px,${TOP}px)`;hang[v].classList.toggle('ic-sel',hit.includes(i));hooks[i].setAttribute('aria-label','Chime on hook '+(i+1)+(hit.includes(i)?', '+(v+1)+(v?' rings':' ring'):''))})
  swapB.disabled=busy||done||hit.length<2
  bar.innerHTML=Array.from({length:p.swaps},(_,i)=>`<i class="${i<left?'':'off'}"></i>`).join('')+`<span>${left} ${left===1?'swap':'swaps'} left</span>`;bar.setAttribute('aria-label',left+' swaps left')
 }
 const ring=i=>{const g=hang[row[i]];g.classList.remove('ic-ring');void g.getBoundingClientRect();g.classList.add('ic-ring');api.tone(row[i])}
 function strike(i){if(busy||done)return;hit=[...hit.filter(q=>q!==i),i].slice(-2);paint();ring(i)
  if(hit.length===2){const [a,b]=hit,[l,r]=a<b?[a,b]:[b,a];say.textContent=row[l]<row[r]?'The left one is lower.':'The left one is higher.'}else say.textContent=row[i]+1+(row[i]?' rings.':' ring. That is the lowest.')}
 function scale(end){busy=true;hit=[];paint();const gap=calm?260:330;row.forEach((v,i)=>later(()=>{hit=[i];paint();ring(i);if(i&&row[i-1]>v&&!end)say.textContent='It drops at hook '+(i+1)+'.'},i*gap));later(()=>{busy=false;hit=[];paint();end?.()},N*gap+350)}
 function swap(a,b){
  if(busy||done||a===b)return;[row[a],row[b]]=[row[b],row[a]];left--;hit=[a,b];api.fx('ping');say.textContent='';paint()
  if(row.every((v,i)=>v===i)){busy=true;paint();say.textContent='Listen!';later(()=>scale(()=>{done=true;wrap.classList.add('ic-won');say.textContent='A perfect scale!';paint();api.fx('magic');api.solve()}),500)}
  else if(!left){busy=true;paint();say.textContent='Out of swaps. The chimes swing back to where they were.';later(()=>{api.fx('whoosh');row=[...p.row];left=p.swaps;hit=[];busy=false;paint()},1500)}
 }
 const press=e=>{const b=e.target.closest('[data-do]');if(!b||busy||done)return
  if(b.dataset.do==='swap'){if(hit.length===2)swap(...hit)}
  else if(b.dataset.do==='play'){say.textContent='';scale()}
  else{row=[...p.row];left=p.swaps;hit=[];say.textContent='Strike two chimes to compare them.';api.fx('paper');paint()}}
 // tap to strike, drag one chime onto another to swap
 let from=null,x0=0,moved=false
 const spot=x=>{const k=layer.clientWidth/VW;return Math.max(0,Math.min(N-1,Math.round((x/k-X(0))/73)))}
 const off=drag(layer,{start:(x,y)=>{if(busy||done||y<layer.clientHeight*.12)return false;from=spot(x);x0=x;moved=false},
  move:x=>{const k=layer.clientWidth/VW;if(Math.abs(x-x0)>10)moved=true;if(moved){const g=hang[row[from]];g.style.transition='none';g.style.transform=`translate(${X(from)+(x-x0)/k}px,${TOP+6}px)`}},
  end:x=>{const i=from;from=null;hang[row[i]].style.transition='';if(!moved)strike(i);else{const j=spot(x);if(j!==i)swap(i,j);else paint()}}})
 const key=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset?.hook){e.preventDefault();strike(+e.target.dataset.hook)}}
 root.addEventListener('click',press);root.addEventListener('keydown',key);paint()
 return ()=>{timers.forEach(clearTimeout);off();root.removeEventListener('click',press);root.removeEventListener('keydown',key)}
}
