// The sack triangle: numbers 1 to 9, four sacks on every side, every side weighs the same.
import {rng,drag,css,defs,ui} from '../kit.js'
// places: 0 top, 1 2 left edge, 3 left corner, 4 5 right edge, 6 right corner, 7 8 bottom edge
const sides=[[0,1,2,3],[0,4,5,6],[3,7,8,6]],xy=[[210,56],[157,146],[263,146],[104,236],[316,236],[51,326],[369,326],[157,326],[263,326]]
const at=[0,1,3,5,2,4,6,7,8].map(i=>xy[i]),sideNames=['left','right','bottom']
function every(sum){
 const out=[],need=3*sum-45
 for(let a=1;a<10;a++)for(let b=1;b<10;b++){const c=need-a-b;if(b===a||c<1||c>9||c===a||c===b)continue
  const free=[1,2,3,4,5,6,7,8,9].filter(n=>n!==a&&n!==b&&n!==c),pairs=t=>{const o=[];for(const p of free)for(const q of free)if(p<q&&p+q===t)o.push([p,q]);return o}
  for(const l of pairs(sum-a-b))for(const r of pairs(sum-a-c)){if(r.some(n=>l.includes(n)))continue;const m=free.filter(n=>!l.includes(n)&&!r.includes(n));if(m[0]+m[1]===sum-b-c)out.push([a,...l,b,...r,c,...m])}}
 return out
}
const memo={}
function plan(seed){
 const r=rng(seed*23+11),sum=r.pick([19,20,20,21,21,23,17]),all=memo[sum]||=every(sum)
 for(;;){
  const s=[...r.pick(all)];for(const [i,j] of [[1,2],[4,5],[7,8]])if(r.int(2))[s[i],s[j]]=[s[j],s[i]]
  const open=r.pick([0,3,6]),fixed=[0,3,6].filter(i=>i!==open).concat(r.pick([1,2,4,5,7,8]))
  // how many ways are left, not counting two sacks that simply trade places on one side
  const fits=all.filter(t=>fixed.every(i=>[0,3,6].includes(i)?t[i]===s[i]:t[i]===s[i]||t[i%3===1?i+1:i-1]===s[i])).length
  if(fits===1)return {sum,s,fixed}
 }
}
export const answer=seed=>plan(seed).s
export function hints(seed){
 const {sum,s,fixed}=plan(seed),open=[0,3,6].find(i=>!fixed.includes(i)),a=fixed[0],b=fixed[1],k=sides.findIndex(q=>q.includes(a)&&q.includes(b))
 return [`Each side has four sacks. Corner sacks count for two sides. Start with the side between the two nailed corners: together those corners make ${s[a]+s[b]}, so the two sacks between them must make ${sum-s[a]-s[b]}.`,
 `The empty corner takes sack ${s[open]}. On the ${sideNames[k]} side the two middle sacks are ${s[sides[k][1]]} and ${s[sides[k][2]]}.`,
 `Down the left side from the top: ${sides[0].map(i=>s[i]).join(', ')}. Down the right side from the top: ${sides[1].map(i=>s[i]).join(', ')}. Along the bottom from the left: ${sides[2].map(i=>s[i]).join(', ')}.`]
}
const tie=['#d8432f','#2f78c4','#e6a92c','#3f9c58','#8d4fb8','#e06a24','#2b9c96','#b03a6a','#5b6f8a']
const sack=(n,nailed)=>`<svg viewBox="0 0 90 92" aria-hidden="true"><ellipse cx="45" cy="86" rx="33" ry="5" fill="#0006"/><path d="M35 20C22 30 6 46 7 68 8 84 18 88 45 88S82 84 83 68C84 46 68 30 55 20Z" fill="url(#sa${nailed?'Old':'Jute'})" stroke="#4a2f14" stroke-width="2"/><path d="M29 17Q33 4 38 9 44 1 50 8 58 3 61 17 53 22 45 22T29 17Z" fill="url(#sa${nailed?'Old':'Jute'})" stroke="#4a2f14" stroke-width="2"/><path d="M39 11L41 19M50 10L49 19M24 34Q15 46 14 60M66 34Q75 46 76 60" stroke="#6b4520" stroke-width="1.6" fill="none" opacity=".6" stroke-linecap="round"/><path d="M31 32Q18 44 16 62" stroke="#fff4d0" stroke-width="4" fill="none" opacity=".45" stroke-linecap="round"/>
<path d="M31 20Q45 26 59 20" stroke="${tie[n-1]}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M57 22Q66 24 66 33M56 23Q60 29 57 35" stroke="${tie[n-1]}" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="45" cy="59" r="20" fill="#fff6dc" stroke="${tie[n-1]}" stroke-width="3"/><text x="45" y="69.5" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="30" fill="#3a2412">${n}</text>${nailed?'<g fill="url(#sasteel)" stroke="#26343f" stroke-width="1"><circle cx="15" cy="76" r="5"/><circle cx="75" cy="76" r="5"/></g><path d="M12 76H18M72 76H78" stroke="#26343f" stroke-width="1.6"/>':''}</svg>`
export function mount(root,api){
 const {sum,s,fixed}=plan(api.seed),loose=[1,2,3,4,5,6,7,8,9].filter(n=>!fixed.some(i=>s[i]===n))
 const fresh=()=>s.map((n,i)=>fixed.includes(i)?n:0)
 let board=fresh(),held=null,done=false,ghost=null,from=null
 const spot=(i)=>`<button class="sa-spot" data-spot="${i}" style="left:${at[i][0]/4.2}%;top:${at[i][1]/3.8}%"></button>`
 root.innerHTML=`<style>${css}
 .sa-board{position:relative;width:min(47vw,60vh,440px);aspect-ratio:420/380;flex:none}
 .sa-board>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
 .sa-spot{position:absolute;width:21.4%;height:24.2%;transform:translate(-50%,-50%);padding:0;border:0;background:none;border-radius:14px}
 .sa-spot svg,.sa-bin svg,.sa-ghost svg{display:block;width:100%;height:100%;pointer-events:none}
 .sa-spot svg{filter:drop-shadow(0 2px 2px #0007);animation:saDrop .2s ease-out}
 .sa-spot:focus-visible,.sa-bin:focus-visible{outline:3px solid #74fffc}
 .sa-spot.aim:before{content:'';position:absolute;inset:4%;border-radius:50%;border:3px dashed #ffe08a;background:#ffe08a22}
 .held svg{filter:drop-shadow(0 0 7px #ffe58f) brightness(1.1)!important;transform:translateY(-5%)}
 .sa-tray{display:grid;grid-template-columns:repeat(3,62px);gap:6px;padding:8px;border-radius:14px;background:linear-gradient(#5e3820,#3a2012);box-shadow:inset 0 2px 8px #0009,0 0 0 2px #c99b56}
 .sa-bin{width:62px;height:62px;padding:2px;border:0;border-radius:10px;background:#0003}
 .sa-ghost{position:absolute;z-index:9;pointer-events:none;width:74px;height:76px;margin:-46px 0 0 -37px;filter:drop-shadow(0 8px 8px #0008)}
 .sa-wrap{position:relative}
 .sa-tag{transition:opacity .2s}.sa-tag .sa-ok{opacity:0;transition:opacity .25s}.sa-tag.good .sa-ok{opacity:1}
 .sa-sunny{opacity:0;transition:opacity .5s}.sa-lit .sa-sunny{opacity:1}
 .sa-lit .sa-spot svg{filter:drop-shadow(0 0 8px #ffdf80)}
 @keyframes saDrop{from{transform:translateY(-12%) scale(1.06)}}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.sa-board{width:min(100%,46vh,470px)}.sa-tray{grid-template-columns:repeat(6,minmax(0,62px))}}
 @media(max-width:480px) and (orientation:portrait){.sa-tray{grid-template-columns:repeat(6,46px);gap:5px;padding:7px}.sa-bin{width:46px;height:50px}}
 @media(max-height:520px) and (orientation:landscape){.sa-board{width:min(44vw,calc((100dvh - 108px)*1.105),340px)}.sa-tray{grid-template-columns:repeat(3,52px);gap:5px;padding:6px}.sa-bin{width:52px;height:50px}}
 @media(prefers-reduced-motion:reduce){.sa-spot svg{animation:none}}
 </style><div class="kt-wrap sa-wrap"><div class="sa-board"><svg viewBox="0 0 420 380" aria-hidden="true">${defs('sa')}<defs><radialGradient id="saJute" cx=".38" cy=".35" r=".8"><stop stop-color="#f6dfae"/><stop offset=".55" stop-color="#d8b074"/><stop offset="1" stop-color="#94683a"/></radialGradient><radialGradient id="saOld" cx=".38" cy=".35" r=".8"><stop stop-color="#d9c5a2"/><stop offset=".55" stop-color="#a88a62"/><stop offset="1" stop-color="#665036"/></radialGradient><linearGradient id="saDusk" x2="0" y2="1"><stop stop-color="#33467e"/><stop offset=".5" stop-color="#c46a6a"/><stop offset=".8" stop-color="#ffb469"/></linearGradient><radialGradient id="saSun" cy=".62" r=".62"><stop stop-color="#fff2b8" stop-opacity=".9"/><stop offset="1" stop-color="#ffc65f" stop-opacity="0"/></radialGradient></defs>
 <path d="M210 4L416 356Q420 372 402 372H18Q0 372 4 356Z" fill="url(#sawood)" stroke="#2c150a" stroke-width="3"/><path d="M210 18L402 352Q405 362 394 362H26Q15 362 18 352Z" fill="url(#sabrass)"/><path d="M210 30L392 350Q394 355 388 355H32Q26 355 28 350Z" fill="url(#saDusk)" stroke="#3a1c10" stroke-width="2"/>
 <path d="M96 232H324L390 352H30Z" fill="#8a7436"/><path d="M80 260Q150 238 210 262T340 258L390 352H30Z" fill="#c4963c"/><path d="M52 310Q150 286 230 306T372 312L390 352H30Z" fill="#e3b750"/><g stroke="#8a5d1c" stroke-width="1.6" opacity=".7">${Array.from({length:26},(_,i)=>`<path d="M${52+i*13} ${346-(i*7)%24}v-9m-3 3l3 3 3-3"/>`).join('')}</g><rect class="sa-sunny" x="30" y="30" width="360" height="325" fill="url(#saSun)" clip-path="polygon(50% 0,100% 100%,0 100%)"/>
 ${at.map(([x,y],i)=>`<ellipse cx="${x}" cy="${y+38}" rx="38" ry="10" fill="#2a130b" opacity=".75"/><ellipse cx="${x}" cy="${y+35}" rx="37" ry="9" fill="url(#sa${fixed.includes(i)?'steel':'copper'})" stroke="#4b2a10"/><ellipse cx="${x}" cy="${y+34}" rx="29" ry="6" fill="#4a2817"/>${fixed.includes(i)?'':`<path d="M${x-22} ${y+22}Q${x-26} ${y-10} ${x} ${y-28}Q${x+26} ${y-10} ${x+22} ${y+22}" fill="#fff4d011" stroke="#fff0c0" stroke-width="2.4" stroke-dasharray="5 5" opacity=".65"/>`}`).join('')}
 <g transform="translate(210 216)"><path d="M0-58V-38" stroke="#4b2a10" stroke-width="5"/><circle cy="-60" r="6" fill="url(#sabrass)" stroke="#4b2a10"/><circle r="40" fill="url(#sabrass)" stroke="#4b2a10" stroke-width="2"/><circle r="32" fill="#fff4d6" stroke="#8a5b22" stroke-width="1.5"/>${Array.from({length:12},(_,i)=>`<path d="M0-30V-26" stroke="#7a5426" stroke-width="2" transform="rotate(${i*30})"/>`).join('')}<text y="12" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="34" fill="#b3302c">${sum}</text></g>
 ${[[84,106,'M20 6L30 16 16 16Z'],[336,106,''],[210,277,'']].map(([x,y],i)=>`<g class="sa-tag" data-tag="${i}" transform="translate(${x} ${y})"><rect x="-27" y="-15" width="54" height="30" rx="8" fill="url(#sawood)" stroke="#f0c67a" stroke-width="2"/><rect class="sa-ok" x="-27" y="-15" width="54" height="30" rx="8" fill="#2f9a55" stroke="#fff4d2" stroke-width="2"/><text y="7.500" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="21" fill="#fff2cf"></text><path class="sa-ok" d="M17-17L22-11 32-23" stroke="#8effb0" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('')}
 </svg>${at.map((_,i)=>spot(i)).join('')}</div>
 <div class="kt-side"><p>Put every sack in the triangle. All three sides must add up to <strong>${sum}</strong>. Corner sacks count for <b>both sides</b>.</p><div class="sa-tray">${loose.map(n=>`<button class="sa-bin" data-bin="${n}"></button>`).join('')}</div><div class="kt-row"><button class="kt-btn" data-reset>${ui.reset}Reset</button></div><span class="kt-say" role="status"></span></div></div>`.replace('7.500','7.5')
 const wrap=root.querySelector('.sa-wrap'),frame=root.querySelector('.sa-board'),spots=[...root.querySelectorAll('.sa-spot')],bins=[...root.querySelectorAll('.sa-bin')],tags=[...root.querySelectorAll('.sa-tag')],say=root.querySelector('.kt-say')
 const paint=()=>{
  spots.forEach((b,i)=>{const n=board[i];if(b.dataset.n!==String(n)){b.dataset.n=n;b.innerHTML=n?sack(n,fixed.includes(i)):''}b.classList.toggle('held',held?.spot===i);b.classList.toggle('aim',held!==null&&!n&&!done);b.setAttribute('aria-label',`Place ${i+1}, ${n?'sack '+n+(fixed.includes(i)?', nailed down':''):'empty'}`)})
  bins.forEach(b=>{const n=+b.dataset.bin,here=!board.includes(n);if(b.dataset.on!==String(here)){b.dataset.on=here;b.innerHTML=here?sack(n):''}b.classList.toggle('held',held?.bin===n);b.setAttribute('aria-label',here?'Sack '+n:'Empty place for sack '+n)})
  tags.forEach((t,k)=>{const q=sides[k].map(i=>board[i]),v=q.reduce((a,b)=>a+b,0);t.querySelector('text').textContent=v;t.classList.toggle('good',v===sum&&!q.includes(0))})
 }
 const check=()=>{
  if(sides.every(q=>q.every(i=>board[i])&&q.reduce((a,i)=>a+board[i],0)===sum)){done=true;held=null;paint();frame.classList.add('sa-lit');say.textContent='Every side weighs the same!';api.fx('spark');api.solve()}
  else if(!board.includes(0))say.textContent='All sacks are up, but the sides do not match yet. Swap two sacks.'
 }
 // put what we hold on a place or back on the pile
 function put(to){
  const n=held.bin||board[held.spot]
  if(to==='bin'){if(held.spot!==undefined)board[held.spot]=0}
  else{const old=board[to];if(held.spot!==undefined)board[held.spot]=old;board[to]=n}
  held=null;api.fx('tap');say.textContent='';paint();check()
 }
 const read=el=>{const b=el?.closest?.('.sa-spot,.sa-bin');if(!b||!root.contains(b))return null;return b.dataset.spot!==undefined?{spot:+b.dataset.spot}:{bin:+b.dataset.bin}}
 const full=q=>q&&(q.spot!==undefined?board[q.spot]&&!fixed.includes(q.spot):!board.includes(q.bin))
 function tap(q){
  if(done||!q)return
  if(q.spot!==undefined&&fixed.includes(q.spot)){api.fx('clink');say.textContent='That sack is nailed down.';return}
  if(held){
   if(held.spot===q.spot&&held.bin===q.bin){if(q.spot!==undefined)put('bin');else{held=null;paint()}return}
   if(q.spot!==undefined){put(q.spot);return}
   if(held.spot!==undefined&&!full(q)){put('bin');return}
  }
  if(full(q)){held=q;api.fx('click');say.textContent='Now tap a place for it.';paint()}
 }
 const under=e=>read(document.elementFromPoint(e.clientX,e.clientY))
 const off=drag(wrap,{
  start(x,y,e){if(e.target.closest('[data-reset]'))return false;const q=read(e.target);if(!q||done)return false;from={q,x,y,moved:false}},
  move(x,y){
   if(!from.moved&&Math.hypot(x-from.x,y-from.y)>9&&full(from.q)){from.moved=true;held=from.q;const n=held.bin||board[held.spot];paint();ghost=document.createElement('div');ghost.className='sa-ghost';ghost.innerHTML=sack(n);wrap.append(ghost);const b=held.bin?bins.find(k=>+k.dataset.bin===n):spots[held.spot];b.firstChild.style.opacity=.25}
   if(ghost){ghost.style.left=x+'px';ghost.style.top=y+'px'}
  },
  end(x,y,e){
   const q=from.q;ghost?.remove();ghost=null
   if(!from.moved){tap(q);return}
   for(const b of [...spots,...bins])if(b.firstChild)b.firstChild.style.opacity=''
   const to=e.type==='pointercancel'?null:under(e)
   if(to?.spot!==undefined&&!fixed.includes(to.spot)&&to.spot!==held.spot)put(to.spot)
   else if(!to||to.bin)held.spot!==undefined?put('bin'):(held=null,paint())
   else{held=null;paint()}
  }
 })
 const press=e=>{if(e.target.closest('[data-reset]')){if(done)return;board=fresh();held=null;api.fx('paper');say.textContent='';paint()}else if(e.detail===0)tap(read(e.target))}
 paint();root.addEventListener('click',press)
 return ()=>{off();root.removeEventListener('click',press)}
}
