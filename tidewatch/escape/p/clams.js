// Pearl jumping: a pearl hops over its neighbour into an empty clam. Leave one pearl, in the middle.
import {rng,css,ui,defs} from '../kit.js'
const N=5,hole=i=>i<0||i>24||[0,4,20,24].includes(i),cells=Array.from({length:25},(_,i)=>i).filter(i=>!hole(i)),MID=12
const hops=[];for(const a of cells){const x=a%N,y=a/N|0;for(const [u,v,w] of [[0,-1,'up'],[1,0,'right'],[0,1,'down'],[-1,0,'left']]){const X=x+2*u,Y=y+2*v,b=Y*N+X;if(X<0||X>4||Y<0||Y>4||hole(b))continue;hops.push([a,(y+v)*N+x+u,b,w])}}
const moves=s=>hops.filter(([a,o,b])=>s>>a&1&&s>>o&1&&!(s>>b&1)),jump=(s,[a,o,b])=>s^(1<<a)^(1<<o)^(1<<b)
function study(start){ // the way home, and how many first and second steps go wrong
 const best=new Map(),run=s=>{if(best.has(s))return best.get(s);let w=s===1<<MID?0:null;if(w===null)for(const m of moves(s)){const r=run(jump(s,m));if(r!==null){w=[m,r];break}}best.set(s,w);return w}
 const way=[],w0=run(start);if(w0===null)return null
 let s=start,traps=0;for(let w=w0;w;){const o=moves(s);traps+=o.filter(m=>run(jump(s,m))===null).length;const m=w[0];way.push(m);s=jump(s,m);w=w[1]}
 return {way,traps}
}
const memo=new Map()
export function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*37+11),want=r.range(7,9);let best=null
 for(let n=0;n<60;n++){
  let s=1<<MID,ok=true // play backwards from the last pearl
  for(let k=1;k<want;k++){const o=hops.filter(([a,j,b])=>s>>b&1&&!(s>>j&1)&&!(s>>a&1));if(!o.length){ok=false;break}const m=r.pick(o);s=jump(s,m)}
  if(!ok)continue
  const q=study(s);if(!q)continue;const straight=q.way.filter((m,i)=>i&&m[0]===q.way[i-1][2]).length,score=q.traps*2-straight*2+new Set(q.way.map(m=>m[3])).size+(s>>MID&1?0:1)
  if(!best||score>best.score)best={start:s,way:q.way,score,want};if(best.score>=want+9)break
 }
 memo.set(seed,best);if(memo.size>40)memo.delete(memo.keys().next().value);return best
}
export const check=p=>{let s=p.start,n=0;for(let i=s;i;i&=i-1)n++;if(n!==p.want||p.way.length!==n-1)throw Error('count');for(const m of p.way){if(!moves(s).some(o=>o.join()===m.join()))throw Error('illegal');s=jump(s,m)}if(s!==1<<MID)throw Error('end');return n}
export const answer=seed=>plan(seed).way
const spot=i=>'ABCDE'[i/N|0]+(i%N+1)
export function hints(seed){
 const {way}=plan(seed)
 return ['A pearl jumps in a straight line over one pearl into an empty clam, and the pearl it jumped is collected. Bring pearls from the edge toward the middle first.',
  'Letters name the rows and numbers name the columns. From the start, jump '+spot(way[0][0])+' '+way[0][3]+', then '+spot(way[1][0])+' '+way[1][3]+'.',
  'Start over first. Then jump: '+way.map(m=>spot(m[0])+' '+m[3]).join(', ')+'.']
}
export function mount(root,api){
 const {start}=plan(api.seed),S=64,X0=30,Y0=26,V=X0+5*S+12,VY=Y0+5*S+10
 let s=start,past=[],pick=null,done=false,timers=[],drag=null
 const at=i=>[X0+(i%N+.5)*S,Y0+((i/N|0)+.5)*S],count=()=>{let n=0;for(let i=s;i;i&=i-1)n++;return n}
 const shell=`<ellipse cy="19" rx="26" ry="9" fill="#120a2c" opacity=".55"/><path d="M-10 14C-27 10-31-7-25-15C-22-20-17-19-15-23C-11-28-6-25 0-29C6-25 11-28 15-23C17-19 22-20 25-15C31-7 27 10 10 14Z" fill="url(#clshell)" stroke="#5a3a78" stroke-width="1.600"/><path d="M0 12V-26M-4 12-12-23M4 12 12-23M-7 11-22-14M7 11 22-14" stroke="#7a5298" stroke-width="1.700" stroke-linecap="round" opacity=".6"/><path d="M-22-6C-20-18-8-22 0-22C8-22 20-18 22-6C20 4 10 9 0 9C-10 9-20 4-22-6Z" fill="url(#clnacre)"/><path d="M-26 6C-31 14-25 23-14 25C-5 28 5 28 14 25C25 23 31 14 26 6C24 12 18 9 14 13C9 9 5 15 0 12C-5 15-9 9-14 13C-18 9-24 12-26 6Z" fill="url(#cllip)" stroke="#5b1d6e" stroke-width="1.500" stroke-linejoin="round"/><path d="M-24 15C-22 27-10 29 0 29C10 29 22 27 24 15C18 24 8 24 0 24C-8 24-18 24-24 15Z" fill="url(#clshell)" stroke="#5a3a78" stroke-width="1.400"/><path d="M-14 23l-2 4M-5 25v4M5 25v4M14 23l2 4" stroke="#7a5298" stroke-width="1.500"/>`
 root.innerHTML=`<style>${css}
 .cl-board{flex:none;width:min(47vw,calc((100dvh - 210px)*1.01),480px);filter:drop-shadow(0 9px 16px #010d18b8)}.cl-board svg{display:block;width:100%;height:auto;overflow:visible;touch-action:none}
 .cl-cell{cursor:pointer;outline:none}.cl-cell:focus-visible .cl-seat{stroke:#74fffc;stroke-width:4}.cl-seat{transition:stroke .2s}
 .cl-to .cl-seat{stroke:#7dffe9;stroke-width:3.500;filter:drop-shadow(0 0 5px #5ff0dc)}.cl-to .cl-ring{opacity:1;animation:clPulse 1.100s ease-in-out infinite}.cl-ring{opacity:0;transform-box:fill-box;transform-origin:50% 50%}@keyframes clPulse{50%{transform:scale(1.250);opacity:.55}}
 .cl-pearl{pointer-events:none;transition:transform .28s cubic-bezier(.3,.7,.4,1),opacity .3s}.cl-pearl.cl-held{transition:none}.cl-pearl .cl-aura{opacity:0;transition:opacity .2s}.cl-up .cl-aura{opacity:1}.cl-pearl>g{transition:transform .2s;transform-box:fill-box;transform-origin:50% 50%}.cl-up>g{transform:translateY(-5px) scale(1.120)}
 .cl-gone{opacity:0}.cl-can .cl-dot{opacity:.9}.cl-dot{opacity:0;transition:opacity .2s}
 .cl-win .cl-aura{opacity:1}.cl-win .cl-rays{opacity:1;animation:clTurn 12s linear infinite}.cl-rays{opacity:0;transition:opacity .5s;transform-box:fill-box;transform-origin:50% 50%}@keyframes clTurn{to{rotate:360deg}}
 .cl-tally{display:flex;gap:5px;flex-wrap:wrap;justify-content:center;min-height:22px}.cl-tally i{width:19px;height:19px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#f5e3ee 50%,#a88fc4);box-shadow:0 1px 3px #000a;transition:opacity .3s,transform .3s}.cl-tally i.off{opacity:.2;transform:scale(.7)}
 @media(orientation:portrait),(max-width:700px) and (min-height:521px){.cl-board{width:min(100%,50vh,520px)}}
 @media(max-height:520px) and (orientation:landscape){.cl-board{width:min(47vw,calc((100dvh - 110px)*1.01))}.cl-tally i{width:16px;height:16px}}
 @media(prefers-reduced-motion:reduce){.cl-to .cl-ring,.cl-win .cl-rays{animation:none}.cl-pearl{transition:none}}
 </style><div class="kt-wrap"><div class="cl-board"><svg viewBox="0 0 ${V} ${VY}">${defs('cl')}<defs>
 <radialGradient id="clbed" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#6a4bb8"/><stop offset=".6" stop-color="#36246f"/><stop offset="1" stop-color="#170d3a"/></radialGradient><linearGradient id="clshell" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#e2bfd2"/><stop offset=".5" stop-color="#b08cc0"/><stop offset="1" stop-color="#6b4a92"/></linearGradient>
 <radialGradient id="clnacre" cx=".5" cy=".4"><stop offset="0" stop-color="#2c1658"/><stop offset=".62" stop-color="#4a2c80"/><stop offset="1" stop-color="#a880c8"/></radialGradient><linearGradient id="cllip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9be8"/><stop offset=".5" stop-color="#c14fd0"/><stop offset="1" stop-color="#6e2a96"/></linearGradient>
 <radialGradient id="clpearl" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#fff4ee"/><stop offset=".7" stop-color="#ecd2ea"/><stop offset="1" stop-color="#9b84c4"/></radialGradient></defs>
 <rect x="2" y="2" width="${V-4}" height="${VY-4}" rx="22" fill="url(#clbed)" stroke="url(#clbrass)" stroke-width="6"/><rect x="8" y="8" width="${V-16}" height="${VY-16}" rx="17" fill="none" stroke="#ffe9b0" stroke-width="1.200" opacity=".6"/>
 ${[0,4,20,24].map((i,k)=>{const [x,y]=at(i);return `<g transform="translate(${x} ${y})"><circle cx="-10" cy="8" r="9" fill="url(#clbrass)"/><circle cx="8" cy="10" r="9" fill="url(#clbrass)"/><circle cx="-1" cy="-3" r="9.500" fill="url(#clbrass)" stroke="#7b4a1d"/><path d="M-1-9 1-5 5-5 2-2 3 2-1 0-5 2-4-2-7-5-3-5Z" fill="#8a5620"/><circle cx="${k%2?14:-15}" cy="-8" r="5" fill="url(#clpearl)"/></g>`}).join('')}
 <g font-family="Lora,serif" font-weight="700" font-size="15" fill="#ffdf9c" text-anchor="middle">${[0,1,2,3,4].map(k=>`<text x="${X0+(k+.5)*S}" y="${Y0-4}">${k+1}</text><text x="${X0-11}" y="${Y0+(k+.5)*S+5}">${'ABCDE'[k]}</text>`).join('')}</g>
 ${cells.map(i=>{const [x,y]=at(i);return `<g class="cl-cell" data-tap data-i="${i}" role="button" tabindex="0"><rect x="${x-S/2}" y="${y-S/2}" width="${S}" height="${S}" fill="#0000"/><circle class="cl-seat" cx="${x}" cy="${y}" r="30" fill="#1b1145" fill-opacity=".55" stroke="${i===MID?'#ffd37a':'#7a5cc4'}" stroke-width="${i===MID?3:1.500}"/>${i===MID?`<path d="M${x} ${y-31}l3 5-3 4-3-4ZM${x+31} ${y}l-5 3-4-3 4-3ZM${x-31} ${y}l5 3 4-3-4-3Z" fill="#ffd37a"/>`:''}<g transform="translate(${x} ${y+1}) scale(.9)">${shell}</g><circle class="cl-ring" cx="${x}" cy="${y-6}" r="11" fill="none" stroke="#7dffe9" stroke-width="3"/></g>`}).join('')}
 <g class="cl-rays" transform="translate(${at(MID).join(' ')})" pointer-events="none">${[0,1,2,3,4,5,6,7].map(k=>`<path d="M-5-30 0-58 5-30Z" fill="#ffe9ac" transform="rotate(${k*45})"/>`).join('')}</g>
 ${cells.map(i=>`<g class="cl-pearl" data-p="${i}"><g><circle class="cl-aura" r="25" fill="url(#clteal)"/><circle r="17" cy="2" fill="#1a0f38" opacity=".5"/><circle r="15.500" fill="url(#clpearl)" stroke="#6b5496" stroke-width="1"/><ellipse cx="-5.500" cy="-6.500" rx="5" ry="3.300" fill="#fff" transform="rotate(-35 -5 -6)"/></g></g>`).join('')}
 </svg></div>
 <div class="kt-side"><p>Jump a pearl over its neighbor into an empty clam. The jumped pearl is collected. Leave <b>one pearl</b> in the <strong>middle clam</strong>.</p><div class="cl-tally" aria-hidden="true"></div><div class="kt-row"><button class="kt-btn" data-undo>${ui.undo} Undo</button><button class="kt-btn" data-reset>${ui.reset} Start over</button></div><span class="kt-say" role="status">Tap a pearl.</span></div></div>`
 const q=k=>root.querySelector(k),svg=q('.cl-board svg'),say=q('.kt-say'),tally=q('.cl-tally'),cellEl=Object.fromEntries(cells.map(i=>[i,q(`.cl-cell[data-i="${i}"]`)])),total=count()
 let pearls={} // clam -> pearl element
 const pool=[...root.querySelectorAll('.cl-pearl')]
 const sit=(el,i,dx=0,dy=0)=>{const [x,y]=at(i);el.style.transform=`translate(${x+dx}px,${y-5+dy}px)`}
 const deal=()=>{pearls={};let k=0;pool.forEach(p=>{p.classList.add('cl-gone');p.classList.remove('cl-up')});for(const i of cells)if(s>>i&1){const p=pool[k++];pearls[i]=p;p.classList.remove('cl-gone');sit(p,i)}}
 const paint=()=>{
  const can=moves(s),to=pick===null?[]:can.filter(m=>m[0]===pick).map(m=>m[2])
  for(const i of cells){cellEl[i].classList.toggle('cl-to',to.includes(i));cellEl[i].setAttribute('aria-label',`${spot(i)}, ${s>>i&1?'pearl':'empty clam'}${to.includes(i)?', jump here':''}${i===MID?', the middle':''}`);pearls[i]?.classList.toggle('cl-up',i===pick)}
  tally.innerHTML=Array.from({length:total},(_,k)=>`<i class="${k<count()?'':'off'}"></i>`).join('');q('[data-undo]').disabled=!past.length||done;q('[data-reset]').disabled=!past.length||done
 }
 const hop=m=>{
  past.push(s);s=jump(s,m);const p=pearls[m[0]],o=pearls[m[1]];delete pearls[m[0]];delete pearls[m[1]];pearls[m[2]]=p;p.classList.remove('cl-up','cl-held');svg.append(p);sit(p,m[2]);o.classList.add('cl-gone');pick=null;api.fx('water');api.tone(total-count()-1>5?5:total-count()-1)
  const n=count()
  if(n===1&&s===1<<MID){done=true;say.textContent='One perfect pearl!';api.fx('spark');svg.classList.add('cl-win')}
  else if(!moves(s).length)say.textContent=n===1?'One pearl, but not in the middle. Try Undo.':'No more jumps. Undo a few steps.'
  else say.textContent=n+' pearls left.'
  paint();if(done)api.solve()
 }
 const choose=i=>{
  if(done)return
  if(pick!==null){const m=moves(s).find(m=>m[0]===pick&&m[2]===i);if(m){hop(m);return}}
  if(s>>i&1){if(pick===i){pick=null;api.fx('tap');say.textContent='Tap a pearl.';paint();return}pick=i;api.fx('clink');say.textContent=moves(s).some(m=>m[0]===i)?'Now tap a glowing clam.':'This pearl cannot jump right now.';paint()}
  else{api.fx('tap');say.textContent=pick===null?'That clam is empty. Tap a pearl.':'Too far. Jump over one pearl into a glowing clam.'}
 }
 const pt=e=>{const r=svg.getBoundingClientRect();return [(e.clientX-r.left)*V/r.width,(e.clientY-r.top)*VY/r.height]},cellAt=([x,y])=>{const c=Math.floor((x-X0)/S),w=Math.floor((y-Y0)/S),i=w*N+c;return c<0||c>4||w<0||w>4||hole(i)?null:i}
 const down=e=>{if(drag||done)return;const i=cellAt(pt(e));if(i===null)return;e.preventDefault();drag={i,id:e.pointerId,p0:pt(e),far:false,was:pick};try{svg.setPointerCapture(e.pointerId)}catch{}}
 const move=e=>{if(!drag||drag.id!==e.pointerId||!(s>>drag.i&1))return;const [x,y]=pt(e),dx=x-drag.p0[0],dy=y-drag.p0[1];if(!drag.far&&Math.hypot(dx,dy)>12){drag.far=true;if(pick!==drag.i){pick=drag.i;api.fx('clink');paint()}const p=pearls[drag.i];p.classList.add('cl-held');svg.append(p)}if(drag.far)sit(pearls[drag.i],drag.i,dx,dy)}
 const up=e=>{if(!drag||drag.id!==e.pointerId)return;const d=drag;drag=null;if(!d.far){choose(d.i);return}const p=pearls[d.i];p.classList.remove('cl-held');const to=cellAt(pt(e)),m=moves(s).find(m=>m[0]===d.i&&m[2]===to);if(m){hop(m);return}sit(p,d.i);say.textContent=moves(s).some(m=>m[0]===d.i)?'Drop it on a glowing clam.':'This pearl cannot jump right now.';paint()}
 const cancel=()=>{if(drag){const p=pearls[drag.i];p?.classList.remove('cl-held');if(p)sit(p,drag.i);drag=null}}
 const click=e=>{if(done)return;if(e.target.closest('[data-undo]')&&past.length){s=past.pop();pick=null;deal();paint();api.fx('tap');say.textContent=count()+' pearls left.'}else if(e.target.closest('[data-reset]')){s=start;past=[];pick=null;deal();paint();api.fx('tap');say.textContent='Tap a pearl.'}}
 const key=e=>{if(e.key!=='Enter'&&e.key!==' ')return;const c=e.target.closest('.cl-cell');if(c){e.preventDefault();choose(+c.dataset.i)}}
 svg.addEventListener('pointerdown',down);svg.addEventListener('pointermove',move);svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',cancel);root.addEventListener('click',click);root.addEventListener('keydown',key);deal();paint()
 return ()=>{timers.forEach(clearTimeout);svg.removeEventListener('pointerdown',down);svg.removeEventListener('pointermove',move);svg.removeEventListener('pointerup',up);svg.removeEventListener('pointercancel',cancel);root.removeEventListener('click',click);root.removeEventListener('keydown',key)}
}
