// The bosun's board: move the pegs until no rope crosses another. Any tidy board counts.
import {rng,drag,defs,css,ui} from '../kit.js'
const COLS=6,ROWS=4,PEGS=8
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
const inside=(a,b,p)=>Math.min(a[0],b[0])-1e-6<=p[0]&&p[0]<=Math.max(a[0],b[0])+1e-6&&Math.min(a[1],b[1])-1e-6<=p[1]&&p[1]<=Math.max(a[1],b[1])+1e-6
// do two ropes touch anywhere except at a peg they share?
function clash(at,[a,b],[c,d]){
 const A=at[a],B=at[b],C=at[c],D=at[d]
 if(a===c||a===d||b===c||b===d){const s=a===c||a===d?a:b,p=a===s?b:a,q=c===s?d:c;return Math.abs(cross(at[s],at[p],at[q]))<1e-6&&(at[p][0]-at[s][0])*(at[q][0]-at[s][0])+(at[p][1]-at[s][1])*(at[q][1]-at[s][1])>0}
 const s=cross(A,B,C),t=cross(A,B,D),u=cross(C,D,A),v=cross(C,D,B)
 if((s>0)!==(t>0)&&(u>0)!==(v>0)&&s&&t&&u&&v)return true
 return !s&&inside(A,B,C)||!t&&inside(A,B,D)||!u&&inside(C,D,A)||!v&&inside(C,D,B)
}
const tangle=(at,ropes)=>{const out=[];ropes.forEach((p,i)=>ropes.forEach((q,j)=>{if(j>i&&clash(at,p,q))out.push([i,j])}));return out}
// pegs that some other rope runs across
const sat=(at,ropes)=>at.map((_,k)=>k).filter(k=>ropes.some(([a,b])=>a!==k&&b!==k&&Math.abs(cross(at[a],at[b],at[k]))<1e-6&&inside(at[a],at[b],at[k])))
const hole=([c,r])=>'ABCDEF'[c]+(r+1)
const memo=new Map()
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*41+9),all=Array.from({length:COLS*ROWS},(_,i)=>[i%COLS,Math.floor(i/COLS)])
 for(;;){
  // a tidy board first, so an answer always exists
  const goal=r.shuffle(all).slice(0,PEGS),pairs=[];for(let a=0;a<PEGS;a++)for(let b=a+1;b<PEGS;b++)pairs.push([a,b])
  const ropes=[],deg=Array(PEGS).fill(0),far=([a,b])=>Math.hypot(goal[a][0]-goal[b][0],goal[a][1]-goal[b][1])
  for(const p of r.shuffle(pairs)){if(ropes.length>10)break;if(far(p)>3.7||deg[p[0]]>3||deg[p[1]]>3||goal.some((g,k)=>k!==p[0]&&k!==p[1]&&!cross(goal[p[0]],goal[p[1]],g)&&inside(goal[p[0]],goal[p[1]],g))||ropes.some(q=>clash(goal,p,q)))continue;ropes.push(p);deg[p[0]]++;deg[p[1]]++}
  if(ropes.length<10||Math.min(...deg)<2)continue
  const seen=new Set([0]);for(let k=0;k<PEGS;k++)for(const [a,b] of ropes)if(seen.has(a)||seen.has(b)){seen.add(a);seen.add(b)}
  if(seen.size<PEGS)continue
  // then the messiest of some shuffled ones, always far from tidy
  let best=null,most=0
  for(let t=0;t<60&&most<11;t++){const at=r.shuffle(r.shuffle(all).slice(0,PEGS));if(sat(at,ropes).length||at.some((p,i)=>hole(p)===hole(goal[i])))continue;const n=tangle(at,ropes).length;if(n>most&&n<14){most=n;best=at}}
  if(most<8)continue
  const p={goal,ropes,at:best};memo.set(seed,p);return p
 }
}
export const answer=seed=>plan(seed).goal
// putting a peg in a taken hole swaps the two
const put=(at,i,to)=>{const k=at.findIndex(p=>p[0]===to[0]&&p[1]===to[1]),n=at.map(p=>[...p]);if(k>=0&&k!==i)n[k]=[...at[i]];n[i]=[...to];return n}
function way(seed){const {goal,at}=plan(seed);let now=at;const out=[];goal.forEach((g,i)=>{if(hole(now[i])!==hole(g)){now=put(now,i,g);out.push([i,g])}});return out}
export function hints(seed){
 const {ropes}=plan(seed),n=Array(PEGS).fill(0);ropes.forEach(([a,b])=>{n[a]++;n[b]++});const few=n.map((v,i)=>v===2?i+1:0).filter(Boolean),w=way(seed),say=([i,g])=>'peg '+(i+1)+' to '+hole(g)
 return ['Look for a peg with only two ropes'+(few.length?', like peg '+few[0]:'')+'. Move it close to the pegs it is tied to. Red ropes with a cross on them still tangle.',
 'One tidy board has '+w.slice(0,3).map(([i,g])=>'peg '+(i+1)+' at '+hole(g)).join(', ')+'. The letters run along the top and the numbers down the side.',
 'Reset first. Then move, in this order: '+w.map(say).join(', ')+'. If a hole is taken, the two pegs trade places.']
}
const W=600,H=412,X=c=>76+c*96,Y=r=>78+r*92,dyes=['#e9c27c','#f4ead0','#8fd6c8','#f0a860','#a9c8f0']
const board=`${defs('kn')}<defs><linearGradient id="knboard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d5f86"/><stop offset="1" stop-color="#173a5c"/></linearGradient><radialGradient id="knpeg" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fff6d0"/><stop offset=".35" stop-color="#f0bd62"/><stop offset=".75" stop-color="#a8692a"/><stop offset="1" stop-color="#5f3414"/></radialGradient></defs>
 <rect width="600" height="412" fill="url(#knboard)"/>${[0,1,2,3,4,5].map(i=>`<path d="M0 ${i*69+34}h600" stroke="#0c2239" stroke-width="3"/><path d="M0 ${i*69+37}h600" stroke="#7fb2d8" stroke-width="1.2" opacity=".28"/><path d="M${40+i*80} ${i*69+16}q80 9 160 0M${380-i*50} ${i*69+56}q60-6 120 1" stroke="#0c2239" stroke-width="2" opacity=".4" fill="none"/>`).join('')}
 <g font-family="Lora,serif" font-weight="700" font-size="22" fill="#ffe7ae" text-anchor="middle">${[...'ABCDEF'].map((t,c)=>`<text x="${X(c)}" y="27">${t}</text>`).join('')}${[1,2,3,4].map((t,r)=>`<text x="20" y="${Y(r)+8}">${t}</text>`).join('')}</g>
 ${Array.from({length:COLS*ROWS},(_,i)=>`<g transform="translate(${X(i%COLS)} ${Y(Math.floor(i/COLS))})"><circle r="11" fill="#0a1b2d"/><circle r="11" fill="none" stroke="#c69a57" stroke-width="3"/><path d="M-8-6a10 10 0 0 1 14-2" stroke="#fff0c0" stroke-width="2" fill="none"/></g>`).join('')}<g class="kn-ropes"></g><g class="kn-marks"></g>`
const style=`<style>${css}
.kt-wide.kn-frame{padding:8px}
@media(max-height:520px) and (orientation:landscape){.kt-wide.kn-frame{width:min(54vw,calc((100dvh - 92px)*1.42),430px)}}
.kn-board{position:relative;aspect-ratio:${W}/${H};border-radius:10px;overflow:hidden;user-select:none}
.kn-board>svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.kn-hole,.kn-peg{position:absolute;padding:0;border:0;background:none;min-width:0;transform:translate(-50%,-50%);border-radius:50%}
.kn-hole{width:${84/W*100}%;aspect-ratio:1}
.kn-peg{width:${66/W*100}%;aspect-ratio:1;z-index:2;transition:left .2s,top .2s;cursor:grab;filter:drop-shadow(0 4px 3px #000a)}
.kn-peg svg{width:100%;height:100%;display:block;overflow:visible}
.kn-peg:focus-visible,.kn-hole:focus-visible{outline:3px solid #74fffc}
.kn-peg.kn-on{z-index:4;filter:drop-shadow(0 0 7px #7ffcf0) drop-shadow(0 7px 5px #000b)}
.kn-peg.kn-drag{transition:none}
.kn-aim .kn-hole:not(.kn-full):after{content:'';position:absolute;inset:26%;border-radius:50%;box-shadow:0 0 0 3px #8ffff0aa}
.kn-frame.kn-won{box-shadow:0 0 0 3px #ffe08a,0 0 34px #ffc557}
.kn-bad{animation:knBad 1.2s ease-in-out infinite alternate}@keyframes knBad{to{opacity:.55}}
.kn-left{font:700 17px var(--serif);color:#ffe7ae}
@media(prefers-reduced-motion:reduce){.kn-peg{transition:none}.kn-bad{animation:none}}
</style>`
export function mount(root,api){
 const {ropes,at:first}=plan(api.seed)
 let at=first,past=[],pick=-1,done=false,held=null,live=null,spin=0
 root.innerHTML=style+`<div class="kt-wrap"><div class="kt-panel kt-wide kn-frame"><div class="kn-board"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${board}</svg>
 ${Array.from({length:COLS*ROWS},(_,i)=>`<button type="button" tabindex="-1" class="kn-hole" data-h="${i}" style="left:${X(i%COLS)/W*100}%;top:${Y(Math.floor(i/COLS))/H*100}%"></button>`).join('')}
 ${first.map((_,i)=>`<button type="button" class="kn-peg" data-i="${i}"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45" fill="url(#knbrass)" stroke="#40200c" stroke-width="4"/><circle cx="50" cy="50" r="33" fill="url(#knpeg)" stroke="#6b3a14" stroke-width="2.5"/><path d="M24 36q10-18 30-17" stroke="#fffbe0" stroke-width="5" stroke-linecap="round" fill="none" opacity=".9"/><text x="50" y="66" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="46" fill="#3b1f0a">${i+1}</text></svg></button>`).join('')}</div></div>
 <div class="kt-side"><p>Move the pegs until <b>no rope crosses</b> another. Tangled ropes turn <strong>red</strong> and show a cross.</p><span class="kn-left" role="status"></span><div class="kt-row"><button class="kt-btn" data-do="undo">${ui.undo}Undo</button><button class="kt-btn" data-do="reset">${ui.reset}Reset</button></div></div></div>`
 const box=root.querySelector('.kn-board'),pegs=[...root.querySelectorAll('.kn-peg')],holes=[...root.querySelectorAll('.kn-hole')],lines=root.querySelector('.kn-ropes'),marks=root.querySelector('.kn-marks'),left=root.querySelector('.kn-left'),undo=root.querySelector('[data-do=undo]')
 // draws ropes at grid places p; during a drag one peg may be between holes
 function strings(p){
  const bad=tangle(p,ropes),hot=new Set(bad.flat())
  lines.innerHTML=ropes.map(([a,b],i)=>{const d=`M${X(p[a][0])} ${Y(p[a][1])}L${X(p[b][0])} ${Y(p[b][1])}`,h=hot.has(i),c=h?'#ff7a68':done?'#fff0b0':dyes[i%5];return `<g><path d="${d}" stroke="#04101c" stroke-width="15" opacity=".45" transform="translate(2 5)"/><path d="${d}" stroke="${h?'#7b1717':'#4a2f14'}" stroke-width="13" stroke-linecap="round"/><path d="${d}" stroke="${c}" stroke-width="9" stroke-linecap="round"/><path d="${d}" stroke="${h?'#7b1717':'#6b4a22'}" stroke-width="9" stroke-dasharray="2.5 8" opacity=".6"/><path d="${d}" stroke="#fff" stroke-width="2" opacity=".35" transform="translate(-1.5 -2)"/></g>`}).join('')
  marks.innerHTML=bad.map(([i,j])=>{
   const [a,b]=ropes[i].map(k=>p[k]),[c,d]=ropes[j].map(k=>p[k]),u=(b[0]-a[0])*(d[1]-c[1])-(b[1]-a[1])*(d[0]-c[0]);if(Math.abs(u)<1e-6)return ''
   const t=((c[0]-a[0])*(d[1]-c[1])-(c[1]-a[1])*(d[0]-c[0]))/u;return `<g class="kn-bad" transform="translate(${X(a[0]+(b[0]-a[0])*t)} ${Y(a[1]+(b[1]-a[1])*t)})"><circle r="10" fill="#3d0a0d" stroke="#ffb3a6" stroke-width="2"/><path d="M-4-4l8 8M4-4l-8 8" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`}).join('')+sat(p,ropes).map(k=>`<g transform="translate(${X(p[k][0])} ${Y(p[k][1])})"><circle class="kn-bad" r="39" fill="none" stroke="#ff7a68" stroke-width="6" stroke-dasharray="9 6"/></g>`).join('')
  return bad.length
 }
 const seat=(i,[c,r])=>{pegs[i].style.left=X(c)/W*100+'%';pegs[i].style.top=Y(r)/H*100+'%'}
 function paint(){
  const n=strings(at);at.forEach((p,i)=>{if(held?.i!==i)seat(i,p);pegs[i].classList.toggle('kn-on',pick===i);pegs[i].setAttribute('aria-label','Peg '+(i+1)+' at '+hole(p))})
  holes.forEach((h,k)=>{const q=[k%COLS,Math.floor(k/COLS)],f=at.some(p=>hole(p)===hole(q));h.classList.toggle('kn-full',f);h.tabIndex=pick>=0&&!f?0:-1;h.setAttribute('aria-label','Hole '+hole(q)+(f?', taken':''))})
  box.classList.toggle('kn-aim',pick>=0);box.dataset.at=at.map(hole).join(' ');undo.disabled=done||!past.length
  left.textContent=done?'Not a tangle left!':pick>=0?'Now tap a hole for peg '+(pick+1)+'.':n+(n===1?' crossing left':' crossings left')
  return n
 }
 function go(i,to){
  pick=-1;if(hole(at[i])===hole(to)){paint();return}
  const was=tangle(at,ropes).length;past.push(at);at=put(at,i,to);const n=tangle(at,ropes).length;if(!n)done=true
  paint();api.fx(n<was?'clink':'tap')
  if(done){root.querySelector('.kn-frame').classList.add('kn-won');api.fx('spark');api.solve()}
 }
 const near=(x,y)=>[Math.max(0,Math.min(COLS-1,Math.round((x/box.clientWidth*W-76)/96))),Math.max(0,Math.min(ROWS-1,Math.round((y/box.clientHeight*H-78)/92)))]
 const off=drag(box,{
  start(x,y,e){
   if(done)return false
   const b=e.target.closest('[data-i]')
   if(!b){if(pick>=0)go(pick,near(x,y));return false}
   held={i:+b.dataset.i,x,y,far:0}
  },
  move(x,y){
   if(!held)return;held.far=Math.max(held.far,Math.hypot(x-held.x,y-held.y));if(held.far<7)return
   const {i}=held,c=(Math.max(26,Math.min(W-26,x/box.clientWidth*W))-76)/96,r=(Math.max(26,Math.min(H-26,y/box.clientHeight*H))-78)/92;pick=-1
   pegs[i].classList.add('kn-drag','kn-on');box.classList.add('kn-aim');live=at.map((p,k)=>k===i?[c+1e-4,r+1e-4]:p);seat(i,live[i]);if(!spin)spin=requestAnimationFrame(()=>{spin=0;if(live)strings(live)})
  },
  end(x,y){
   if(!held)return;const {i,far}=held;held=null;live=null;pegs[i].classList.remove('kn-drag','kn-on')
   if(far>=7)go(i,near(x,y));else if(pick>=0&&pick!==i)go(pick,at[i]);else{pick=pick===i?-1:i;api.fx('click');paint()}
  }
 })
 function press(e){
  const b=e.target.closest('button');if(!b||done)return
  if(b.dataset.do==='undo'&&past.length){at=past.pop();pick=-1;api.fx('paper');paint()}
  else if(b.dataset.do==='reset'){at=first;past=[];pick=-1;api.fx('gear');paint()}
  else if(e.detail===0){if(b.dataset.i){const i=+b.dataset.i;if(pick>=0&&pick!==i)go(pick,at[i]);else{pick=pick===i?-1:i;paint()}}else if(b.dataset.h&&pick>=0)go(pick,[b.dataset.h%COLS,Math.floor(b.dataset.h/COLS)])}
 }
 paint();root.addEventListener('click',press)
 return ()=>{cancelAnimationFrame(spin);live=null;off();root.removeEventListener('click',press)}
}
