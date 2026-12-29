// Three pearl necklaces with gaps. Each keeps its own rule of size, mark and count.
import {rng,css,defs} from '../kit.js'
const sizes=['small','medium','big'],marks=['heart','star','drop'],num=['','one','two','three']
const key=p=>p.s+''+p.m+p.n,P=(s,m,n=1)=>({s,m,n})
const cap=t=>t[0].toUpperCase()+t.slice(1),list=a=>a.length>1?a.slice(0,-1).join(', ')+' and '+a[a.length-1]:a[0]
const words=p=>`${sizes[p.s]} pearl with ${num[p.n]} ${marks[p.m]}${p.n>1?'s':''}`
// 1: size and mark go round, each in its own time
function rounds(r){
 const long=r.next()<.5,m=r.shuffle([0,1,2]),S=long?r.pick([[2,0,1],[0,1,2],[2,1,0]]):[2,0],M=long?m.slice(0,2):m
 const row=Array.from({length:11},(_,i)=>P(S[i%S.length],M[i%M.length]))
 return {row,gaps:pickGaps(r,[5,6,7,8,9,10],3),rule:`The size goes ${S.map(x=>sizes[x]).join(', ')} and starts again. The marks go ${M.map(x=>marks[x]).join(', ')} and start again.`}
}
// 2: a big pearl counts the small ones behind it and gives them its mark
function counts(r){
 const g=r.pick([[1,2,3],[2,1,3],[3,1,2],[1,3,2],[2,3,1]]).concat(r.pick([1,2])),m=r.shuffle([0,1,2]),row=[],big=[],small=[]
 g.forEach((n,i)=>{const k=m[i%3];big.push(row.length);row.push(P(2,k,n));for(let j=0;j<n;j++){small.push(row.length);row.push(P(0,k,1))}})
 const b=r.pick([1,2]),gaps=[big[b]];const free=small.filter(i=>!gaps.includes(i-1)&&!gaps.includes(i+1)&&i>big[1]);gaps.push(r.pick(free));const more=[big[b===1?2:1],...small].filter(i=>gaps.every(x=>Math.abs(x-i)>1)&&row[i].m!==row[gaps[1]].m);if(more.length)gaps.push(more[0])
 return {row,gaps:gaps.sort((a,b)=>a-b),rule:'The marks on a big pearl count the small pearls that follow it. The small ones wear the same mark.'}
}
// 3: fold it in the middle: partners share size and mark, and together they have four marks
function pairs(r){
 const half=[],n=r.shuffle([1,3,2,r.pick([1,3]),r.pick([1,3])]);n.forEach((c,i)=>{let p;do p=P(r.int(3),r.int(3),c);while(half.some(h=>h.s===p.s&&h.m===p.m));half.push(p)})
 const row=[...half,P(2,r.int(3),2),...[...half].reverse().map(p=>P(p.s,p.m,4-p.n))]
 const odd=[0,1,2,3,4].filter(i=>half[i].n!==2),g=r.shuffle(odd).slice(0,2);if(r.next()<.5)g[0]=10-g[0];else g[1]=10-g[1]
 return {row,gaps:g.sort((a,b)=>a-b),rule:'Fold it in the middle. Partners on the left and right have the same size and the same mark, and together they always have four marks.'}
}
function pickGaps(r,from,n){for(;;){const g=r.shuffle(from).slice(0,n).sort((a,b)=>a-b);if(g.every((v,i)=>!i||v-g[i-1]>1))return g}}
const memo=new Map()
export function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*43+619)
 const out=[rounds,counts,pairs].map(f=>{
  const q=f(r),need=[...new Map(q.gaps.map(i=>[key(q.row[i]),q.row[i]])).values()],tray=[...need]
  const add=p=>{if(tray.length<6&&!tray.some(t=>key(t)===key(p)))tray.push(p)}
  for(let i=0;tray.length<6&&i<200;i++){const p={...r.pick(need)},w=r.int(f===rounds?2:3);if(w===0)p.s=f===counts?2-p.s:(p.s+1+r.int(2))%3;else if(w===1)p.m=(p.m+1+r.int(2))%3;else p.n=(p.n+r.int(2))%3+1;add(p)}
  return {...q,tray:r.shuffle(tray)}
 })
 memo.set(seed,out);if(memo.size>40)memo.delete(memo.keys().next().value);return out
}
export const check=p=>{p.forEach((q,i)=>{if(q.gaps.length<2||q.tray.length<6||q.row.length>13)throw Error('stage '+i+' '+q.gaps.length+' '+q.tray.length);for(const g of q.gaps)if(!q.row[g])throw Error('gap')
  if(i===0){for(const at of ['s','m'])for(let k=0;k<3;k++)if(q.gaps.includes(k))throw Error('early')}
 });return p.map(q=>q.row.length+'/'+q.gaps.length).join(' ')}
export const answer=seed=>plan(seed).map(q=>q.gaps.map(g=>key(q.row[g])))
export function hints(seed){
 const p=plan(seed),nth=['First','Second','Third']
 return ['Look at one thing at a time: only the sizes, then only the marks, then how many marks. Tap an empty place and then a pearl from the tray.',
  p.map((q,i)=>`${nth[i]} necklace: ${q.rule}`).join(' '),
  p.map((q,i)=>`${nth[i]} necklace, gaps from left to right: ${list(q.gaps.map(g=>words(q.row[g])))}.`).join(' ')]
}
const inks=['#d8325f','#d98a14','#1f7fd0'],edge=['#7d1233','#7a4508','#0c3f78']
const shapes=['M0 8.500C-10 1-9.500-7.500-4.500-7.500Q-1.200-7.500 0-3.800Q1.200-7.500 4.500-7.500C9.500-7.500 10 1 0 8.500Z','M0-9.500 2.700-3.300 9.300-2.900 4.200 1.500 5.900 8 0 4.400-5.900 8-4.200 1.500-9.300-2.900-2.700-3.300Z','M0-10C4.500-3.500 7 0 7 3.200A7 6.400 0 0 1-7 3.200C-7 0-4.500-3.500 0-10Z']
const R=[15,19.5,24.5]
const pearl=p=>{const r=R[p.s],spots=p.n===1?[[0,0,.62]]:p.n===2?[[-.43,.05,.42],[.43,.05,.42]]:[[0,-.42,.4],[-.44,.32,.4],[.44,.32,.4]]
 return `<circle cy="2.500" r="${r}" fill="#0b0320" opacity=".45"/><circle r="${r}" fill="url(#nepearl)" stroke="#8a6fae" stroke-width="1"/>${spots.map(([x,y,k])=>`<path d="${shapes[p.m]}" transform="translate(${x*r} ${y*r+.5}) scale(${k*r/9.5})" fill="${inks[p.m]}" stroke="${edge[p.m]}" stroke-width="1.300" stroke-linejoin="round"/>`).join('')}<ellipse cx="${-r*.42}" cy="${-r*.58}" rx="${r*.24}" ry="${r*.14}" fill="#fff" opacity=".95" transform="rotate(-35 ${-r*.42} ${-r*.58})"/>`}
const VW=460,VH=286
function along(n){ // n places at even steps on the hanging curve
 const pt=t=>[VW/2-198*Math.cos(Math.PI*t),46+Math.pow(Math.sin(Math.PI*t),.82)*192],pts=Array.from({length:401},(_,i)=>pt(i/400)),len=[0];for(let i=1;i<=400;i++)len.push(len[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]))
 const out=[];for(let k=0;k<n;k++){const want=len[400]*(k+.55)/(n+.1);out.push(pts[len.findIndex(v=>v>=want)])}
 return {out,path:'M'+pts.filter((_,i)=>i%8===0).map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')}
}
export function mount(root,api){
 const all=plan(api.seed);let k=0,put={},pick=null,busy=false,done=false,timers=[]
 root.innerHTML=`<style>${css}
 .ne-board{flex:none;width:min(45vw,calc((100dvh - 210px)*1.6),540px);filter:drop-shadow(0 9px 16px #010d18b8)}.ne-board svg{display:block;width:100%;height:auto;overflow:visible;touch-action:manipulation}
 .ne-gap{cursor:pointer;outline:none}.ne-gap .ne-hole{fill:#160a38;stroke:#ffd98a;stroke-width:2.500;stroke-dasharray:5 5}.ne-gap.on .ne-hole{stroke:#7dffe9;stroke-width:3.500;stroke-dasharray:none;filter:drop-shadow(0 0 6px #5ff0dc)}.ne-gap:focus-visible .ne-hole{stroke:#fff}.ne-gap.full .ne-hole{fill:none;opacity:.9}.ne-gap .ne-in{animation:neIn .28s cubic-bezier(.3,1.500,.5,1)}@keyframes neIn{from{transform:scale(.2)}}
 .ne-set{transition:opacity .35s,transform .45s}.ne-set.out{opacity:0;transform:translateY(26px)}.ne-glow{opacity:0;transition:opacity .4s}.ne-lit .ne-glow{opacity:1}.ne-lit .ne-hole{opacity:0}
 .ne-tray{display:grid;grid-template-columns:repeat(3,58px);gap:8px;justify-content:center;padding:9px;border-radius:14px;background:radial-gradient(ellipse at 50% 0,#7e2140,#3e0c22);box-shadow:inset 0 3px 10px #000b,0 0 0 2px #d9a552,0 3px 8px #0009}
 .ne-tray button{height:58px;padding:0;border:0;border-radius:50%;background:radial-gradient(circle at 50% 60%,#26081a,#5a1630 72%);box-shadow:inset 0 3px 7px #000c,0 1px #ffffff2e;display:grid;place-items:center;transition:transform .15s}.ne-tray button:active{transform:scale(1.100)}.ne-tray button:focus-visible{outline:3px solid #74fffc}.ne-tray svg{width:54px;height:54px;overflow:visible}
 .ne-three{display:flex;gap:9px;align-items:center;justify-content:center}.ne-three i{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font:900 14px/1 Nunito,sans-serif;font-style:normal;color:#e9d5ff;background:#2a1b5c;border:2px solid #8b6cc8}.ne-three i.now{border-color:#7dffe9;color:#fff}.ne-three i.ok{background:radial-gradient(circle at 35% 30%,#fff,#f3dfee 55%,#a88fc4);color:#4a2470;border-color:#ffd98a}
 @media(orientation:portrait),(max-width:700px) and (min-height:521px){.ne-board{width:min(100%,calc(46vh*1.6),620px)}.ne-tray{grid-template-columns:repeat(6,minmax(44px,58px));gap:4px}.ne-tray button{height:auto;aspect-ratio:1}.ne-tray svg{width:94%;height:94%}}
 @media(max-height:520px) and (orientation:landscape){.ne-board{width:min(53vw,calc((100dvh - 110px)*1.6))}.ne-tray{grid-template-columns:repeat(3,52px);gap:6px 9px;padding:6px 8px}.ne-tray button{height:50px}.ne-tray svg{width:47px;height:47px}}
 @media(max-height:520px) and (orientation:landscape){.ne-board~.kt-side{gap:6px}}
 @media(prefers-reduced-motion:reduce){.ne-gap .ne-in{animation:none}.ne-set{transition:none}}
 </style><div class="kt-wrap"><div class="ne-board"><svg viewBox="0 0 ${VW} ${VH}">${defs('ne')}<defs>
 <radialGradient id="nepearl" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".42" stop-color="#fff3ee"/><stop offset=".74" stop-color="#ecd3e6"/><stop offset="1" stop-color="#9a80c0"/></radialGradient><radialGradient id="nevel" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#7a52c8"/><stop offset=".55" stop-color="#43298a"/><stop offset="1" stop-color="#1c0f48"/></radialGradient>
 <pattern id="nequilt" width="46" height="46" patternUnits="userSpaceOnUse"><path d="M0 23 23 0 46 23 23 46Z" fill="none" stroke="#a884ea" stroke-width="1.500" opacity=".22"/><circle cx="23" cy="0" r="2" fill="#ffd98a" opacity=".5"/><circle cx="0" cy="23" r="2" fill="#ffd98a" opacity=".5"/><circle cx="46" cy="23" r="2" fill="#ffd98a" opacity=".5"/><circle cx="23" cy="46" r="2" fill="#ffd98a" opacity=".5"/></pattern></defs>
 <rect x="2" y="2" width="${VW-4}" height="${VH-4}" rx="24" fill="url(#nebrass)"/><rect x="9" y="9" width="${VW-18}" height="${VH-18}" rx="18" fill="url(#nevel)" stroke="#5a3312" stroke-width="2"/><rect x="9" y="9" width="${VW-18}" height="${VH-18}" rx="18" fill="url(#nequilt)"/><path d="M26 15H${VW-26}" stroke="#0b0320" stroke-width="8" opacity=".35" stroke-linecap="round"/>
 ${[[14,14],[VW-14,14],[14,VH-14],[VW-14,VH-14]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8" fill="url(#nebrass)" stroke="#5a3312"/><circle cx="${x}" cy="${y}" r="3.500" fill="#c43d66" stroke="#5a1228"/>`).join('')}
 <g class="ne-set"></g></svg></div>
 <div class="kt-side"><p>Each necklace keeps its own <strong>rule</strong>. Watch the size, the marks and how many. Fill the gaps.</p><div class="ne-three"></div><div class="ne-tray"></div><span class="kt-say" role="status">Tap a pearl for the glowing place.</span></div></div>`
 const q=s=>root.querySelector(s),svg=q('.ne-board svg'),set=q('.ne-set'),tray=q('.ne-tray'),say=q('.kt-say'),three=q('.ne-three')
 const deal=()=>{
  const {row,gaps,tray:t}=all[k],{out,path}=along(row.length);put={};pick=gaps[0]
  set.innerHTML=`<path class="ne-glow" d="${path}" fill="none" stroke="#8affea" stroke-width="34" opacity=".0"/><path d="${path}" fill="none" stroke="#0b0320" stroke-width="5" opacity=".5" transform="translate(0 3)"/><path d="${path}" fill="none" stroke="url(#nebrass)" stroke-width="3.500"/>
  ${[[out[0],-1],[out[out.length-1],1]].map(([[x,y],s])=>`<g transform="translate(${VW/2+s*198} 38)"><circle r="8" fill="none" stroke="url(#nebrass)" stroke-width="4"/><circle cy="-1" r="3" fill="#ffe9ac"/></g>`).join('')}
  <g transform="translate(${VW/2} 112)"><circle class="ne-glow" r="86" fill="url(#neteal)"/><path d="M0 36Q-12 36-14 24C-34 16-44-4-34-18Q-28-18-26-28Q-16-26-12-36Q-4-30 0-38Q4-30 12-36Q16-26 26-28Q28-18 34-18C44-4 34 16 14 24Q12 36 0 36Z" fill="url(#nebrass)" stroke="#5a3312" stroke-width="2"/><path d="M0 24V-24M-8 22-18-18M8 22 18-18M-14 18-28-6M14 18 28-6" stroke="#7b4a1d" stroke-width="2.500" stroke-linecap="round" opacity=".7"/><circle cy="24" r="9" fill="url(#nepearl)" stroke="#8a6fae"/></g>
  ${row.map((p,i)=>{const [x,y]=out[i],g=gaps.indexOf(i);return g<0?`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${pearl(p)}</g>`:`<g class="ne-gap" data-tap data-g="${i}" role="button" tabindex="0" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="25" fill="#0000"/><circle class="ne-hole" r="20"/><g class="ne-pearl"></g></g>`}).join('')}`
  tray.innerHTML=t.map((p,i)=>`<button data-t="${i}" aria-label="${cap(words(p))}"><svg viewBox="-27 -27 54 54">${pearl(p)}</svg></button>`).join('')
  three.innerHTML=[0,1,2].map(i=>`<i class="${i<k?'ok':i===k?'now':''}">${i+1}</i>`).join('');mark()
 }
 const mark=()=>set.querySelectorAll('.ne-gap').forEach(g=>{const i=+g.dataset.g,p=put[i];g.classList.toggle('on',i===pick);g.classList.toggle('full',!!p);g.querySelector('.ne-hole').setAttribute('r',p?R[p.s]+3:20);g.setAttribute('aria-label','Place '+(i+1)+(p?', '+words(p):', empty'))})
 const lay=t=>{
  if(busy||done)return
  const {row,gaps,tray:T}=all[k];if(pick===null){say.textContent='Tap an empty place first.';api.fx('tap');return}
  const p=T[t];put[pick]=p;const g=set.querySelector(`[data-g="${pick}"] .ne-pearl`);g.innerHTML=`<g class="ne-in">${pearl(p)}</g>`;api.fx('clink');say.textContent='';const at=gaps.indexOf(pick);pick=[...gaps.slice(at+1),...gaps.slice(0,at)].find(i=>!put[i])??null;mark()
  if(gaps.some(i=>!put[i]))return
  const bad=gaps.filter(i=>key(put[i])!==key(row[i])).length
  if(bad){api.fx('error');say.textContent=bad===1?'One pearl breaks the rule. Tap it to change it.':'Something breaks the rule. Tap a pearl to change it.';svg.classList.add('kt-shake');timers.push(setTimeout(()=>svg.classList.remove('kt-shake'),520));return}
  busy=true;svg.classList.add('ne-lit');three.children[k].className='ok'
  if(k===2){done=true;say.textContent='All three necklaces shine!';api.fx('spark');api.solve();return}
  api.fx('bell');say.textContent=['One necklace done!','Two done, one to go!'][k]
  timers.push(setTimeout(()=>set.classList.add('out'),750),setTimeout(()=>{k++;svg.classList.remove('ne-lit');deal();set.classList.remove('out');busy=false;say.textContent='This one has a new rule.'},1150))
 }
 const choose=i=>{if(busy||done)return;pick=i;api.fx('tap');say.textContent='';mark()}
 const click=e=>{const g=e.target.closest('.ne-gap'),t=e.target.closest('[data-t]');if(g)choose(+g.dataset.g);else if(t)lay(+t.dataset.t)}
 const press=e=>{if(e.key!=='Enter'&&e.key!==' ')return;const g=e.target.closest('.ne-gap');if(g){e.preventDefault();choose(+g.dataset.g)}}
 root.addEventListener('click',click);root.addEventListener('keydown',press);deal()
 return ()=>{timers.forEach(clearTimeout);root.removeEventListener('click',click);root.removeEventListener('keydown',press)}
}
