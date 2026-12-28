// Cardinal sailing on a five-by-five chart. Each leg must be reachable
// without passing a later stop, including the lighthouse.
const dirs=[-5,1,5,-1],words=['Up','Right','Down','Left'],arrows=['↑','→','↓','←']
const deck=Array.from({length:25},(_,i)=>i)
const col=i=>i%5,row=i=>Math.floor(i/5)
function next(i,d){
 const n=i+dirs[d]
 return n<0||n>24||Math.abs(col(i)-col(n))>1?-1:n
}
function path(a,b,land){
 const q=[[a,[]]],seen=new Set([a,...land])
 for(const [p,trail] of q){
  if(p===b)return trail
  for(let d=0;d<4;d++){
   const t=next(p,d)
   if(t>=0&&!seen.has(t)){seen.add(t);q.push([t,[...trail,d]])}
  }
 }
}
function chart(seed){
 let s=(seed+4191)>>>0
 const random=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296)
 for(let tries=0;;tries++){
  const tiles=deck.slice()
  for(let i=24;i>0;i--){let j=Math.floor(random()*(i+1));[tiles[i],tiles[j]]=[tiles[j],tiles[i]]}
  const [start,...stops]=tries>96?[20,0,24,4]:tiles.slice(0,4)
  const land=tries>96?[6,7,8,16,17,18]:tiles.slice(4,11)
  const route=stops.map((b,i)=>path(i?stops[i-1]:start,b,land.concat(stops.slice(i+1))))
  if(route.every(r=>r&&r.length>=3)&&route.flat().length<=18)return {start,land,stops,route}
 }
}
export function hints(seed){
 const legs=chart(seed).route.map(leg=>leg.map(d=>arrows[d]).join(' '))
 return ['Find the tiny ship with the red sail. The numbered discs show where to stop, in order.','Tap a sea square beside your ship to move. You can cross your own trail. Go around the rocky islands.', 'Tap Reset. Sail to the pearl '+legs[0]+'. Then the key '+legs[1]+'. Then the light '+legs[2]+'.']
}
const center=i=>[col(i)*100+70,row(i)*100+70]
const iconShapes=[
 '<path d="M-33 10Q-50 -29 -18 -29Q-8 -42 2 -33Q15 -41 22 -23Q43 -22 35 9L4 27Z" fill="#bf6059"/><path d="M-22 -23L0 23L4 -28M28 -15L0 23" fill="none" stroke="#fcb48c"/><circle cy="0" r="21" fill="url(#tc-lustre)"/><circle cx="-6" cy="-7" r="6" fill="white" stroke="none"/><path d="M-39 8Q0 26 39 8Q20 43 0 33Q-23 42 -39 8Z" fill="#e98464"/>',
 '<g transform="rotate(41)"><path d="M-7 -3V39H15V30H6V22H14V13H6V-3A22 22 0 1 0 -7 -3Z" fill="url(#tc-brass)"/><circle cy="-24" r="8" fill="#0b7277"/><path d="M-3 3V33" stroke="#fff7bd" stroke-width="3"/></g>',
 '<path d="M-37 35L-19 20H20L40 35Z" fill="#534632"/><path d="M-12 -20L-21 31H20L11 -20Z" fill="#fff2c5"/><path d="M-14 -10L13 -19L15 -6L-16 5ZM-18 14L16 5L18 18L-20 28Z" fill="#c34228" stroke="none"/><path d="M-14 -32H14V-16H-14Z" fill="#fff197"/><path d="M-20 -32L0 -45L20 -32ZM-19 -16H19" fill="#ac3922"/><path d="M-22 -26L-32 -29M23 -26L33 -29" stroke="#ffed93"/>'
]
const vessel='<g fill="none" stroke="#2c4843" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M-36 16L40 12L24 31H-20Z" fill="#913327"/><path d="M-31 21L27 19" stroke="#ffcc6b"/><path d="M1 -37V16"/><path d="M-4 -27Q-25 -21 -32 8H-4Z" fill="#f9e7b0"/><path d="M7 -26L34 5L7 9Z" fill="#e54a2f"/><path d="M2 -37L17 -31L2 -27" fill="#df3725"/><path stroke="#fff3cf" stroke-width="3" d="M-34 32Q-25 26 -17 32T0 32T17 32T34 32"/></g>'
function island(i){
 return `<g stroke-linecap="round" stroke-linejoin="round">
 <ellipse cy="15" rx="44" ry="25" fill="none" stroke="#e5f1c4" stroke-width="3" stroke-dasharray="22 12"/>
 <path d="M-39 18L-27 2L-7 2L0 -4L20 0L36 16L31 23L9 34L-11 31L-34 26Z" fill="#e5bf7c" stroke="#395650" stroke-width="3"/>
 <path d="M-29 19L-24 5L-11 4L-1 -2L24 6L31 17L10 24L-11 20Z" fill="#738348"/>
 <g transform="scale(${i%2?-1:1},1)" stroke="#37433b" stroke-width="2.8">
 <path d="M-33 13L-22 -13L-12 -8L-4 -32L7 -17L14 -2L23 -9L31 13L10 20L-5 11L-15 19Z" fill="#71756b"/>
 <path d="M-33 13L-22 -13L-12 -8L-19 -4L-15 12ZM-12 -7L-4 -32L-2 -5L-7 -1L-5 11L-21 13ZM15 9L23 -9L21 6L27 13L10 18Z" fill="#d2c096" stroke="none"/>
 <path d="M-17 13L-7 1L-4 -24M2 -14L8 3L15 11" fill="none"/>
 ${i%3?'<path d="M9 11L13 -9M17 16L26 3"/><path d="M2 -4L5 -16L2 -14L11 -33L21 -16L16 -17L24 -6Z" fill="#315b4c"/>':''}
 </g></g>`
}
function mapArt(data,seed){
 const marks=Array.from({length:41},(_,i)=>'<path d="M'+(20+12.5*i)+' 9v'+(i%8?5:10)+'"/>').join('')
 return `<svg class="tc-art" viewBox="0 0 540 540" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
 <defs>
 <radialGradient id="tc-sea" cy=".4" r=".75"><stop stop-color="#aedbc0"/><stop offset=".58" stop-color="#78b9ac"/><stop offset="1" stop-color="#40808a"/></radialGradient>
 <radialGradient id="tc-lustre" cx=".32" cy=".24" r=".78"><stop stop-color="#fff"/><stop offset=".48" stop-color="#fde5ed"/><stop offset=".82" stop-color="#9e9aba"/><stop offset="1" stop-color="#ffefc5"/></radialGradient>
 <linearGradient id="tc-brass" x2=".56" y2=".96"><stop stop-color="#ffdf72"/><stop offset=".25" stop-color="#fff9b9"/><stop offset=".67" stop-color="#f8a528"/><stop offset="1" stop-color="#d58212"/></linearGradient>
 <radialGradient id="tc-trim"><stop stop-color="#ffefc5"/><stop offset=".88" stop-color="#e1b572"/><stop offset="1" stop-color="#996337"/></radialGradient>
 <pattern id="tc-current" patternUnits="userSpaceOnUse" width="88" height="62"><path d="M2 18Q11 21 15 15Q21 20 27 16M11 23h13M49 53Q56 57 61 49Q66 55 74 53" stroke="#e4f2cd" stroke-width="2.8" fill="none" opacity=".6"/></pattern>
 </defs><rect width="540" height="540" fill="url(#tc-trim)"/>
 <rect x="5" y="5" width="530" height="530" stroke="#593b24" stroke-width="3" fill="none"/>
 <rect x="20" y="20" width="500" height="500" fill="url(#tc-sea)" stroke="#452b21" stroke-width="4"/>
 <rect x="20" y="20" width="500" height="500" fill="url(#tc-current)"/>
 <g stroke="#6e4223" stroke-width="2">${[0,90,180,270].map(r=>'<g transform="rotate('+r+' 270 270)">'+marks+'<circle cx="13" cy="13" r="6" fill="#f3cb80"/></g>').join('')}</g>
 <g stroke="#185166" opacity=".72" stroke-width="2" fill="none">${[120,220,320,420].map(n=>'<path d="M20 '+n+'h500M'+n+' 20v500"/>').join('')}</g>
 <g opacity=".14" fill="#1d534b" stroke="#1d534b" transform="translate(270 270) rotate(25)">
 <circle r="158" stroke-width="5" fill="none"/><circle r="169" stroke-width="3" stroke-dasharray="3 10" fill="none"/>
 ${Array.from({length:8},(_,d)=>'<g transform="rotate('+d*45+')"><path d="M0 -180L18 -18L0 0Z"/><path d="M0 -180L-18 -18L0 0Z" fill="none" stroke-width="2"/></g>').join('')}</g>
 ${data.land.map(i=>'<g transform="translate('+center(i)+')">'+island(i+seed)+'</g>').join('')}
 <polyline class="tc-wake" fill="none" stroke="#74452b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 15"/>
 ${data.stops.map((p,i)=>`<g class="tc-stop" transform="translate(${center(p)})"><circle r="43" fill="#fff3b0" opacity=".34"/><g stroke="#533b21" stroke-width="4" stroke-linejoin="round">${iconShapes[i]}</g>
 <circle cx="-32" cy="-30" r="17" fill="#182e43" stroke="#ffe492" stroke-width="3"/><text x="-32" y="-21" fill="#fff8d0" text-anchor="middle" font-size="26" font-weight="900">${i+1}</text></g>`).join('')}
 <g class="tc-boat"><circle r="43" fill="#13617b" stroke="#fff3ab" stroke-width="4"/>${vessel}</g></svg>`
}
const css=`
.tc-surface{display:flex;gap:clamp(12px,3.5%,28px);justify-content:center;align-items:center;flex-wrap:wrap;padding:4px 0;margin:auto;container-type:inline-size}
.tc-chart{width:min(58%,390px,54vh);aspect-ratio:1;position:relative;box-shadow:0 0 0 2px #68452e,0 0 0 3px #d0a967,0 7px 20px #0008;overflow:hidden;border-radius:5px;background:#e3c77d}
.tc-art{display:block;width:100%;height:100%}
.tc-boat{transition:transform .23s ease-out}
.tc-overlay{position:absolute;inset:3.7037%;display:grid;grid-template-columns:repeat(5,1fr);grid-template-rows:repeat(5,1fr)}
.tc-overlay button{padding:0;min-width:0;outline-offset:-3px}
.tc-overlay button.tc-near{box-shadow:inset 0 0 0 2px #fff9c8a8,inset 0 0 12px #fff6a18c;border-radius:3px}
.tc-overlay button.tc-near:active{background:#ffefac80}
.tc-side{width:min(232px,36%);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:10px;text-align:center}
.tc-side .tc-how{margin:0;color:#fff4dc;font:700 16px/1.4 var(--serif);text-wrap:balance}
.tc-say{color:#74eedb;font-size:16px;line-height:1.25;min-height:1.25em;font-weight:900}
.tc-say.tc-bad{color:#ffbe86}
.tc-rose{position:relative;display:grid;grid-template-columns:repeat(3,46px);grid-template-rows:repeat(3,46px);gap:3px;justify-content:center;align-items:center;isolation:isolate}
.tc-rose:before{position:absolute;content:'';inset:8%;border-radius:50%;background:radial-gradient(#0d453f 24%,#b99454 26%,#071923 29% 57%,#ae8344 58% 59%,transparent 61%),repeating-conic-gradient(#756139 0 1.5deg,transparent 2deg 6deg);border:2px solid #9c783f;z-index:-1}
.tc-rose button{display:grid;place-items:center;width:100%;height:100%;border:1px solid #efcb86;border-radius:13px;box-shadow:inset 0 2px 1px #ffffcf88,inset 0 -4px 0 #68422047,0 3px 0 #734b21,0 4px 7px #0007;background:linear-gradient(130deg,#af7031,#f9d999 40%,#d59c53 75%,#c2843b);color:#18323b;padding:0}
.tc-rose button:active{transform:translateY(3px);box-shadow:inset 0 0 5px #553424}
.tc-rose button svg{width:64%;height:64%}
.tc-back{display:flex;gap:7px;align-items:center;justify-content:center;min-height:40px;font-size:15px;color:#ffe4ac;padding:0 14px}
.tc-back svg{width:17px;height:17px}
@container (max-width:549px){
.tc-chart{width:min(100%,320px,46vh)}
.tc-side{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:5px 9px}
.tc-rose{grid-row:1/4;grid-column:2;grid-template-columns:repeat(3,42px);grid-template-rows:repeat(3,42px)}
.tc-side .tc-how,.tc-say{font-size:15px}
}
@media(max-height:520px) and (orientation:landscape){
.tc-chart{width:clamp(219px,63vh,284px)}
.tc-side{width:clamp(180px,40%,285px);display:flex;gap:4px}
.tc-rose{grid-template-columns:repeat(3,42px);grid-template-rows:repeat(3,42px)}
.tc-side .tc-how,.tc-say{font-size:15px;line-height:1.24}
}
@media(prefers-reduced-motion:reduce){.tc-boat{transition:none}}
`
export function mount(root,api){
 const data=chart(api.seed),labels=['pearl','key','lighthouse']
 const word=i=>data.land.includes(i)?'Island':data.stops.includes(i)?labels[data.stops.indexOf(i)]:'Sea'
 root.innerHTML=`<style>${css}</style><section class="tc-surface"><div class="tc-chart">${mapArt(data,api.seed)}
 <div class="tc-overlay">${deck.map(i=>`<button type="button" data-cell="${i}" aria-label="${word(i)}, row ${row(i)+1}, column ${col(i)+1}"></button>`).join('')}</div></div>
 <div class="tc-side"><p class="tc-how">Sail to the pearl, the key, then the lighthouse.</p>
 <div class="tc-say" role="status"></div>
 <div class="tc-rose">${words.map((w,d)=>`<button type="button" aria-label="Sail ${w.toLowerCase()}" data-sail="${d}" style="grid-area:${['1/2','2/3','3/2','2/1'][d]}"><svg viewBox="0 0 32 32" aria-hidden="true" style="transform:rotate(${d*90}deg)"><path d="M16 3L29 18H21V28H11V18H3Z" stroke-linejoin="round" fill="currentColor"/></svg></button>`).join('')}</div>
 <button type="button" class="tc-back"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/></svg>Reset</button>
 </div></section>`
 const one=s=>root.querySelector(s),boat=one('.tc-boat'),msg=one('.tc-say'),wake=one('.tc-wake'),cells=root.querySelectorAll('[data-cell]'),stops=root.querySelectorAll('.tc-stop')
 let pos=data.start,trail=[pos],got=0,done=false
 function draw(){
  const [x,y]=center(pos)
  boat.style.transform='translate('+x+'px,'+y+'px)'
  wake.setAttribute('points',trail.map(i=>center(i).join(',')).join(' '))
  stops.forEach((el,n)=>el.style.display=n<got?'none':'')
  cells.forEach((el,i)=>{
   const close=dirs.some((_,d)=>next(pos,d)===i)
   el.classList.toggle('tc-near',close&&!data.land.includes(i))
   el.tabIndex=close?0:-1
   if(pos===i)el.setAttribute('aria-current','location')
   else el.removeAttribute('aria-current')
  })
  msg.classList.remove('tc-bad')
  msg.textContent=got===3?'Safe harbor!':'Next · '+(got+1)+' '+labels[got]
 }
 function fail(text){msg.classList.add('tc-bad');msg.textContent=text;api.fx('error')}
 function move(d){
  if(done)return
  const n=next(pos,d)
  if(n<0)return fail('Edge of the chart!')
  if(data.land.includes(n))return fail('Sail around the rocks.')
  if(data.stops.indexOf(n)>got)return fail('Find the '+labels[got]+' first.')
  pos=n
  if(trail.length>1&&trail[trail.length-2]===n)trail.pop()
  else trail.push(n)
  if(trail.length>72)trail.shift()
  if(n===data.stops[got]){got++;api.fx('spark')}
  else api.fx('water')
  draw()
  if(got===3){done=true;api.solve()}
 }
 function tap(e){
  const b=e.target.closest('button')
  if(!b||done)return
  if(b.classList.contains('tc-back')){pos=data.start;got=0;trail=[pos];draw();api.fx('paper')}
  else if(b.dataset.sail!==undefined)move(+b.dataset.sail)
  else if(b.dataset.cell!==undefined){
   const d=dirs.findIndex((_,j)=>next(pos,j)===+b.dataset.cell)
   if(d<0)fail('Move one square at a time.')
   else move(d)
  }
 }
 function key(e){
  if(!root.contains(e.target)||e.altKey||e.metaKey||e.ctrlKey)return
  const d=words.findIndex(w=>e.key==='Arrow'+w)
  if(d>=0){e.preventDefault();move(d)}
 }
 draw();root.addEventListener('click',tap);root.addEventListener('keydown',key)
 return ()=>{done=true;root.removeEventListener('click',tap);root.removeEventListener('keydown',key)}
}
