// Paper snowflakes. First find the folded paper that opens into the snowflake in the window, then fold and cut two yourself.
import {rng,css,ui,defs} from '../kit.js'
const N=4,S=22,HT=S*Math.sqrt(3)/2
// a slice of the paper: N rows of triangles, tip at 0,0, growing upward. Mirrored triangles share one id.
const at=(j,i)=>[(i-j/2)*S,-j*HT]
const cells=[];for(let k=1;k<=N;k++)for(let t=0;t<2*k-1;t++){const i=t>>1,P=t%2?[at(k-1,i),at(k-1,i+1),at(k,i+1)]:[at(k,i),at(k,i+1),at(k-1,i)];cells.push({k,t,c:(k-1)*10+Math.min(t,2*k-2-t),P,d:'M'+P.map(p=>p.map(v=>v.toFixed(2)).join(' ')).join('L')+'Z'})}
const classes=[...new Set(cells.map(c=>c.c))]
// the whole sheet, to be sure that the paper stays in one piece
const sheet=(()=>{
 const all=[];for(let q=0;q<6;q++){const a=q*Math.PI/3,c=Math.cos(a),s=Math.sin(a);for(const z of cells)all.push({c:z.c,v:z.P.map(([x,y])=>Math.round((x*c-y*s)*10)+','+Math.round((x*s+y*c)*10))})}
 const edge={};all.forEach((z,i)=>[[0,1],[1,2],[0,2]].forEach(([a,b])=>(edge[[z.v[a],z.v[b]].sort().join('|')]??=[]).push(i)))
 const near=all.map(()=>[]);for(const e of Object.values(edge))if(e.length===2){near[e[0]].push(e[1]);near[e[1]].push(e[0])}
 return {all,near}
})()
function whole(cut){
 const ok=i=>!cut.has(sheet.all[i].c),from=sheet.all.findIndex((_,i)=>ok(i));if(from<0)return false
 const seen=new Set([from]),q=[from];while(q.length)for(const n of sheet.near[q.pop()])if(ok(n)&&!seen.has(n)){seen.add(n);q.push(n)}
 return seen.size===sheet.all.filter((_,i)=>ok(i)).length
}
const key=s=>[...s].sort((a,b)=>a-b).join()
function design(r){
 // two or three cuts in the outer row make points, the rest make holes
 for(;;){
  const rim=r.shuffle([30,31,32,33]).slice(0,r.range(2,3)),cut=new Set([...rim,...r.shuffle(classes.filter(c=>c<30)).slice(0,r.range(2,3))])
  if(![20,21,22].some(c=>cut.has(c))||cut.has(0)&&cut.has(11)||cut.has(10)&&cut.has(11)||!whole(cut))continue
  return cut
 }
}
function plan(seed){
 const r=rng(seed*43+17),goals=[],seen=new Set()
 while(goals.length<3){const g=design(r);if(!seen.has(key(g))){seen.add(key(g));goals.push(g)}}
 const opts=[goals[0]],K=new Set([key(goals[0])])
 while(opts.length<4){const o=new Set(goals[0]);for(const c of r.shuffle(classes).slice(0,r.range(1,2)))o.has(c)?o.delete(c):o.add(c);if(o.size<3||K.has(key(o))||!whole(o))continue;K.add(key(o));opts.push(o)}
 const order=r.shuffle([0,1,2,3])
 return {goals,opts:order.map(i=>opts[i]),pick:order.indexOf(0),lean:[0,0,r.pick([90,-90])]}
}
export const answer=seed=>{const p=plan(seed);return {pick:p.pick,cuts:p.goals.map(g=>[...g])}}
const corner=['top left','top right','bottom left','bottom right']
const words=c=>{const k=Math.floor(c/10)+1,m=c%10;return k===1?'the tip':'row '+k+(m===k-1?' the middle one':m===0?' the two at the ends':m===1&&k===4?' the two next to the ends':' the two next to the middle')}
export function hints(seed){
 const p=plan(seed),say=g=>[...g].sort((a,b)=>a-b).map(words).join(', '),g=[...p.goals[1]].sort((a,b)=>a-b)
 return ['Look at just one slice of the snowflake, from the middle out to the edge. All six slices are the same, and the folded paper is one slice.',
  'The first answer is the paper at the '+corner[p.pick]+'. In the second snowflake, one of the cuts is '+words(g[g.length-1])+'. Rows count from the tip, and the tip is row 1.',
  'First choose the paper at the '+corner[p.pick]+'. For the next ones take new paper and count rows from the tip. Second paper, cut: '+say(p.goals[1])+'. Third paper, cut: '+say(p.goals[2])+'. Unfold after each one.']
}
const slice=(cut,cls='')=>cells.filter(z=>!cut.has(z.c)).map(z=>`<path d="${z.d}" fill="${z.t<z.k-.5?'url(#snlit)':'url(#snshade)'}" stroke="#f3f8ff" stroke-width=".5" class="${cls}"/>`).join('')
const flake=cut=>Array.from({length:6},(_,i)=>`<g transform="rotate(${i*60})">${slice(cut)}</g>`).join('')
const paints=`<linearGradient id="snlit" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#eef5ff"/></linearGradient><linearGradient id="snshade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eaf2ff"/><stop offset="1" stop-color="#d3e2f6"/></linearGradient><radialGradient id="snnight" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#2a6a94"/><stop offset=".55" stop-color="#143a66"/><stop offset="1" stop-color="#0a1c3c"/></radialGradient><pattern id="snmat" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#1f7a70"/><path d="M10 0H0V10" fill="none" stroke="#8fe6cf" stroke-width=".35" opacity=".55"/></pattern>`
const talk=['One of these folded papers opens into the <b>snowflake in the window</b>. Which one?','Now cut one yourself. Tap the paper to <strong>snip</strong>. It is folded, so both sides are cut at once.','The last paper lies on its side. Cut it to match, then unfold.']
export function mount(root,api){
 const p=plan(api.seed);let round=0,cut=new Set(),busy=false,done=false,timers=[]
 const later=(f,ms)=>timers.push(setTimeout(f,ms))
 root.innerHTML=`<style>${css}
 .sn-wrap{gap:clamp(12px,2vw,24px)}
 .sn-window{flex:none;width:min(28vw,34vh,235px)}.sn-window svg,.sn-table svg{display:block;width:100%;overflow:hidden}
 .sn-table{position:relative;flex:none;width:min(35vw,42vh,285px);padding:9px}.sn-table .kt-well{border-radius:9px}
 .sn-hit{fill:#fff0;stroke:#6f93bd;stroke-width:.5;stroke-dasharray:1.6 1.4;cursor:pointer}.sn-hit.off{fill:#0a3a3a30;stroke:#c9fff0;opacity:.85}
 .sn-hit:focus{outline:none!important}.sn-hit:focus-visible{stroke:#0bb;stroke-width:1.6;stroke-dasharray:none}
 .sn-cut{transition:transform .5s ease-in,opacity .5s;transform-box:fill-box;transform-origin:50% 50%}.sn-cut.gone{transform:translateY(16px) rotate(50deg) scale(.7);opacity:0}
 .sn-open g{transition:transform 1s cubic-bezier(.4,.1,.3,1)}
 .sn-pick{position:absolute;inset:9px;display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:6px}
 .sn-pick button{border-radius:9px;border:1.5px solid #c9fff066;background:#0b3f3c55;padding:3px;min-width:0;min-height:0;display:grid;place-items:center;transition:background .2s,opacity .3s}.sn-pick button:active{background:#0b3f3c}
 .sn-pick svg{width:100%;height:100%;filter:drop-shadow(0 2px 2px #0007)}.sn-pick .bad{opacity:.35}
 .sn-pick[hidden]{display:none}
 .sn-dots{display:flex;gap:7px;justify-content:center}.sn-dots svg{width:24px;height:24px;opacity:.28;transition:opacity .4s}.sn-dots .on{opacity:1;filter:drop-shadow(0 0 5px #a8e6ff)}
 .sn-won .sn-window .kt-panel,.sn-won .sn-table{box-shadow:0 0 0 3px #62ebda,0 0 34px #4dffc088,0 6px 14px #010d18b0}
 .sn-side{max-width:270px}.sn-side .kt-say{min-height:2.6em;display:grid;place-items:center}
 .sn-glint{animation:snGlint 1.2s}@keyframes snGlint{40%{filter:brightness(1.35) drop-shadow(0 0 5px #bff)}}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.sn-wrap{flex-flow:row wrap}.sn-window{width:min(39%,250px)}.sn-table{width:min(56%,340px)}.sn-side{max-width:420px;flex:1 1 100%}.sn-wrap{gap:12px}}
 @media(max-height:520px) and (orientation:landscape){.sn-window{width:min(25vw,calc(100dvh - 170px))}.sn-table{width:min(30.5vw,calc(100dvh - 122px));padding:6px}.sn-pick{inset:6px;gap:4px;padding:4px}.sn-side{max-width:min(32vw,250px);gap:7px}.sn-side .kt-row{gap:7px}.sn-side .kt-btn{padding:6px 12px}}
 @media(prefers-reduced-motion:reduce){.sn-open g,.sn-cut{transition:none}.sn-glint{animation:none}}
 </style><div class="kt-wrap sn-wrap" data-round="0"><div class="sn-window"><div class="kt-panel" style="border-radius:50%;padding:6%"><div class="kt-well" style="border-radius:50%"><svg viewBox="-50 -50 100 100" role="img" aria-label="The snowflake to match">${defs('sn')}<defs>${paints}</defs><rect x="-50" y="-50" width="100" height="100" fill="url(#snnight)"/><path d="M-50 12Q-30-16-12 2T22-10 50 4V-24Q30-34 12-20T-24-22-50-14Z" fill="#4dffb0" opacity=".16"/>${Array.from({length:22},(_,i)=>`<circle cx="${(i*37)%96-48}" cy="${(i*61)%92-46}" r="${.5+i%3*.3}" fill="#e6f6ff" opacity=".7"/>`).join('')}<g class="sn-goal"></g></svg></div></div></div>
 <div class="kt-panel sn-table"><div class="kt-well"><svg viewBox="-50 -50 100 100"><rect x="-50" y="-50" width="100" height="100" fill="url(#snmat)"/><rect x="-50" y="-50" width="100" height="100" fill="url(#snvig)"/><defs><radialGradient id="snvig"><stop offset=".6" stop-color="#04201f" stop-opacity="0"/><stop offset="1" stop-color="#04201f" stop-opacity=".6"/></radialGradient></defs><g class="sn-work"></g></svg></div><div class="sn-pick"></div></div>
 <div class="kt-side sn-side"><p></p><div class="sn-dots">${[0,1,2].map(()=>`<svg viewBox="-12 -12 24 24" fill="none" stroke="#dff4ff" stroke-width="2" stroke-linecap="round" aria-hidden="true">${[0,60,120].map(a=>`<path transform="rotate(${a})" d="M0-10V10M-3-8 0-5 3-8M-3 8 0 5 3 8"/>`).join('')}</svg>`).join('')}</div><span class="kt-say" role="status"></span><div class="kt-row sn-tools"><button class="kt-btn" data-b="new">${ui.reset}New paper</button><button class="kt-btn gold" data-b="open">Unfold</button></div></div></div>`
 const $=q=>root.querySelector(q),wrap=$('.sn-wrap'),goal=$('.sn-goal'),work=$('.sn-work'),pick=$('.sn-pick'),say=$('.kt-say'),tools=$('.sn-tools'),dots=[...root.querySelectorAll('.sn-dots svg')]
 function folded(){
  const a=p.lean[round]
  work.innerHTML=`<g transform="rotate(${a}) translate(0 38)"><g class="sn-under" transform="translate(1.6 2)" opacity=".35">${cells.filter(z=>!cut.has(z.c)).map(z=>`<path d="${z.d}" fill="#021a1a"/>`).join('')}</g>
  <g class="sn-paper">${cells.map(z=>`<path class="sn-cut${cut.has(z.c)?' gone':''}" data-c="${z.c}" d="${z.d}" fill="${z.t<z.k-.5?'url(#snlit)':'url(#snshade)'}" stroke="#f3f8ff" stroke-width=".5"/>`).join('')}</g><path d="M0 0V-${(N*HT).toFixed(1)}" stroke="#5b86b8" stroke-width=".9" stroke-dasharray="3 1.6" pointer-events="none"/>
  ${cells.map(z=>`<path class="sn-hit${cut.has(z.c)?' off':''}" data-tap data-t="${z.k}-${z.t}" data-c="${z.c}" d="${z.d}" role="button" tabindex="0" aria-label="Row ${z.k}, triangle ${z.t+1}${cut.has(z.c)?', cut away':''}"/>`).join('')}</g>`
 }
 function show(){
  wrap.dataset.round=round;$('p').innerHTML=done?'A window full of <b>snow</b>!':talk[round];goal.innerHTML=`<g transform="scale(.52)"><g opacity=".4" transform="translate(2 3)" style="filter:brightness(0)">${flake(p.goals[Math.min(round,2)])}</g>${flake(p.goals[Math.min(round,2)])}</g>`;dots.forEach((d,i)=>d.classList.toggle('on',i<round||done));tools.hidden=!round;tools.style.display=round?'':'none'
  pick.hidden=round>0
  if(!round){work.innerHTML='';pick.innerHTML=p.opts.map((o,i)=>`<button data-o="${i}" aria-label="Folded paper, ${corner[i]}"><svg viewBox="-46 -80 92 84">${slice(o)}<path d="M0 0V-76" stroke="#5b86b8" stroke-width=".9" stroke-dasharray="3 1.6"/></svg></button>`).join('')}
  else folded()
 }
 // the paper opens slice by slice
 function unfold(set,after){
  busy=true;wrap.dataset.busy=1;const a=p.lean[round];api.fx('paper');pick.hidden=true
  work.innerHTML=`<g class="sn-open"><g style="transform:rotate(${a}deg) translate(0,38px) scale(1)">${Array.from({length:6},()=>`<g style="transform:rotate(0deg)">${slice(set)}</g>`).join('')}</g></g>`
  const o=$('.sn-open>g');void o.getBoundingClientRect();requestAnimationFrame(()=>{o.style.transform='rotate(0deg) translate(0,0) scale(.5)';[...o.children].forEach((g,i)=>g.style.transform=`rotate(${i*60}deg)`)})
  later(after,1150)
 }
 const free=()=>{busy=false;delete wrap.dataset.busy}
 function good(){
  api.fx('spark');$('.sn-open').classList.add('sn-glint');dots[round].classList.add('on')
  if(round===2){done=true;wrap.classList.add('sn-won');$('p').innerHTML='A window full of <b>snow</b>!';say.textContent='All three match!';api.solve();return}
  say.textContent='It matches!';later(()=>{round++;cut=new Set();free();say.textContent='';api.fx('magic');show()},1500)
 }
 const press=e=>{
  const b=e.target.closest('[data-o],[data-t],[data-b]');if(!b||busy||done)return
  if(b.dataset.o){const i=+b.dataset.o;unfold(p.opts[i],()=>{if(i===p.pick)good();else{api.fx('error');say.textContent='Not the same. Compare one slice with the window.';later(()=>{free();show();},1700)}});return}
  if(b.dataset.t){const c=+b.dataset.c;if(cut.has(c)){cut.delete(c);api.fx('paper')}else{cut.add(c);api.fx('clink')}say.textContent='';root.querySelectorAll('.sn-cut').forEach(q=>q.classList.toggle('gone',cut.has(+q.dataset.c)));root.querySelectorAll('.sn-hit').forEach(q=>q.classList.toggle('off',cut.has(+q.dataset.c)));const sh=work.querySelector(".sn-under");sh.innerHTML=cells.filter(z=>!cut.has(z.c)).map(z=>`<path d="${z.d}" fill="#021a1a"/>`).join('');return}
  if(b.dataset.b==='new'){cut=new Set();api.fx('paper');say.textContent='';folded();return}
  unfold(cut,()=>{
   const g=p.goals[round],n=classes.filter(c=>g.has(c)!==cut.has(c)).length;if(!n)return good()
   api.fx('error');say.textContent=n===1?'So close! One cut is different.':n+' cuts are different. Fold it and look again.';later(()=>{free();folded()},2100)
  })
 }
 const keyed=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset?.t){e.preventDefault();press(e)}}
 root.addEventListener('click',press);root.addEventListener('keydown',keyed);show()
 return ()=>{timers.forEach(clearTimeout);root.removeEventListener('click',press);root.removeEventListener('keydown',keyed)}
}
