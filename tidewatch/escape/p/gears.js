// A real gear train. Gears mesh when their edges touch, each touch turns the next one the other way round.
import {rng,drag,defs,css,ui} from '../kit.js'
const BW=30,BH=17,R=[2,3,4],D={x:3.7,y:8.5,r:3},P={x:25.6,y:8.5,r:2.5},NEAR=.1,TOUCH=.13
const size=['small','medium','large'],still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),clear=(a,b)=>dist(a,b)>a.r+b.r-TOUCH,mesh=(a,b)=>Math.abs(dist(a,b)-a.r-b.r)<TOUCH
const inside=g=>g.x-g.r>.35&&g.x+g.r<BW-.35&&g.y-g.r>.35&&g.y+g.r<BH-.35
// Every way to join the drive to the propeller with the gears in the box: [[peg,size],...] from drive to propeller.
function chains(pegs,bag){
 const out=[],left=[0,0,0];bag.forEach(s=>left[s]++)
 const walk=(last,path,on)=>{
  if(mesh(last,P)){out.push(path);return}
  if(out.length>40)return
  for(let i=0;i<pegs.length;i++){
   if(path.some(p=>p[0]===i))continue
   for(let s=0;s<3;s++){
    if(!left[s])continue
    const g={x:pegs[i].x,y:pegs[i].y,r:R[s]};if(!mesh(last,g)||!inside(g)||!on.every(o=>clear(o,g)))continue
    if(on.some(o=>o!==last&&o!==P&&mesh(o,g)))continue
    left[s]--;walk(g,[...path,[i,s]],[...on,g]);left[s]++
   }}
 }
 walk(D,[],[D,P]);return out
}
const memo=new Map()
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*29+11)
 // one train of n gears from D to P; the last peg is where two circles cross
 const train=(n,pegs)=>{
  for(let t=0;t<14;t++){
   const g=[];let last=D,ok=true
   for(let i=0;i<n-1&&ok;i++){
    ok=false
    for(let k=0;k<7&&!ok;k++){const s=r.int(3),a=(r.next()-.5)*2.5+(i?Math.atan2(P.y-last.y,P.x-last.x):0),q={x:last.x+Math.cos(a)*(last.r+R[s]),y:last.y+Math.sin(a)*(last.r+R[s]),r:R[s],s};if(inside(q)&&[D,P,...g].every(o=>o===last||dist(o,q)>o.r+q.r+.7)&&room(q,[...pegs,...g])){g.push(q);last=q;ok=true}}
   }
   if(!ok)continue
   for(const s of r.shuffle([0,1,2])){
    const a=last.r+R[s],b=P.r+R[s],d=dist(last,P);if(d>a+b||d<Math.abs(a-b)||d<.1)continue
    const u=(a*a-b*b+d*d)/(2*d),h=Math.sqrt(Math.max(0,a*a-u*u)),sg=r.int(2)?1:-1,ex=(P.x-last.x)/d,ey=(P.y-last.y)/d
    const q={x:last.x+ex*u-ey*h*sg,y:last.y+ey*u+ex*h*sg,r:R[s],s};if(!inside(q)||!g.slice(0,-1).concat(D).every(o=>dist(o,q)>o.r+q.r+.7)||!room(q,[...pegs,...g]))continue
    return [...g,q]
   }
  }
  return null
 }
 // pegs stay a finger apart, and no pair is "almost" touching: that would only be unfair
 const room=(q,pegs)=>pegs.every(p=>dist(p,q)>3.7)&&dist(q,D)>4.7&&dist(q,P)>4.2&&pegs.every(p=>{const d=dist(p,q);if(d>8.7)return true;const f=d-Math.floor(d);return f<NEAR||f>.42})
 for(let go=0;;go++){
  const n=go>400?3:3+r.int(2)+(r.int(3)?1:0),good=train(Math.min(n,5),[]);if(!good)continue
  const bad=train(good.length%2?r.pick([2,4]):r.pick([3,3,5]),good);if(!bad&&go<300)continue
  const pegs=[...good,...(bad||[])].map(({x,y})=>({x,y}))
  for(let t=0;t<24&&pegs.length<8;t++){const q={x:5+r.next()*18,y:2.4+r.next()*12.2,r:2};if(room(q,pegs))pegs.push({x:q.x,y:q.y})}
  if(pegs.length<6)continue
  const need=[0,0,0],alt=[0,0,0];good.forEach(g=>need[g.s]++);(bad||[]).forEach(g=>alt[g.s]++)
  const bag=[];[0,1,2].forEach(s=>{for(let i=0;i<Math.max(need[s],alt[s]);i++)bag.push(s)});if(bag.length>6)continue
  // letters run from left to right, like reading
  pegs.sort((a,b)=>a.x-b.x);const every=chains(pegs,bag),want=good.length%2,right=every.filter(c=>c.length%2===want),wrong=every.filter(c=>c.length%2!==want)
  if(!right.length||right.length>3||(go<300&&!wrong.length))continue
  right.sort((a,b)=>a.length-b.length);if(right[0].length<3&&go<300)continue
  const p={pegs,bag,want,sol:right[0],n:[right.length,wrong.length,go]};memo.set(seed,p);if(memo.size>30)memo.delete(memo.keys().next().value);return p
 }
}
const L=i=>'ABCDEFGHIJ'[i]
export const answer=seed=>plan(seed).sol
export const stats=seed=>{const p=plan(seed);return [p.pegs.length,p.bag.length,p.sol.length,...p.n]}
export function hints(seed){
 const {sol,want}=plan(seed)
 return ['Gears that touch turn opposite ways. The drive wheel turns right, so count the gears. An '+(want?'odd number of gears turns the propeller right too.':'even number of gears turns the propeller left.'),
  'You need '+sol.length+' gears in the line. The first one is a '+size[sol[0][1]]+' gear on peg '+L(sol[0][0])+'.',
  'Reset first. '+sol.map(([p,s])=>'Put a '+size[s]+' gear on peg '+L(p)+'.').join(' ')]
}
const f=v=>+v.toFixed(3)
// tooth outline: 4 teeth for every unit of radius, so every gear shares the same teeth
function teeth(r){
 const n=Math.round(r*4),o=r+.25,q=r-.3,p=2*Math.PI/n;let d=''
 for(let i=0;i<n;i++){const a=i*p,c=(t,k)=>f(k*Math.cos(a+t*p))+' '+f(k*Math.sin(a+t*p));d+=(i?'L':'M')+c(-.3,q)+'L'+c(-.13,o)+'L'+c(.13,o)+'L'+c(.3,q)}
 return d+'Z'
}
function wheel(r,metal,id='gr'){
 const n=r>3.5?6:r>2.4?5:4,hole=Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n+.27,b=(i+1)*2*Math.PI/n-.27,u=r*.72,v=r*.34,p=(t,k)=>f(k*Math.cos(t))+' '+f(k*Math.sin(t));return `<path d="M${p(a,u)}A${f(u)} ${f(u)} 0 0 1 ${p(b,u)}L${p(b-.1,v)}A${f(v)} ${f(v)} 0 0 0 ${p(a+.1,v)}Z"/>`}).join('')
 return `<path d="${teeth(r)}" fill="#02090d" opacity=".55" transform="translate(.12 .22)"/><path d="${teeth(r)}" fill="url(#${id}${metal})" stroke="#2a1408" stroke-width=".1" stroke-linejoin="round"/><circle r="${f(r*.83)}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".07"/><circle r="${f(r*.78)}" fill="none" stroke="#2a1408" stroke-opacity=".6" stroke-width=".08"/><g fill="#0b2027" stroke="#2a1408" stroke-width=".08">${hole}</g><circle r="${f(Math.max(.62,r*.25))}" fill="url(#${id}${metal})" stroke="#2a1408" stroke-width=".09"/>${Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n;return `<circle cx="${f(r*.86*Math.cos(a))}" cy="${f(r*.86*Math.sin(a))}" r=".1" fill="#2a1408"/>`}).join('')}<circle r=".3" fill="#17303a" stroke="#f7dfa2" stroke-width=".1"/>`
}
const metals=['copper','brass','steel']
const curl=(cw,r,c,w=.3)=>{const s=cw?1:-1,a=2.5,x=Math.sin(a)*r*s,y=-Math.cos(a)*r;return `<path d="M${f(-Math.sin(1.1)*r*s)} ${f(-Math.cos(1.1)*r)}A${r} ${r} 0 1 ${cw?1:0} ${f(x)} ${f(y)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M0-.62L.62.5-.62.5Z" fill="${c}" transform="translate(${f(x)} ${f(y)}) rotate(${f((cw?1:-1)*(a*180/Math.PI+90))})"/>`}
export function mount(root,api){
 const {pegs,bag,want}=plan(api.seed),pick=[...bag].sort(),place=pick.map(()=>-1)
 let sel=-1,held=null,done=false,raf=0,power=[],speed=.55,seenJam=false,seenWrong=false
 root.innerHTML=`<style>${css}
 .gr-case{position:relative;flex:none;width:min(54vw,82vh,560px);touch-action:none;filter:drop-shadow(0 8px 9px #0008)}
 .gr-case>svg{display:block;width:100%;height:auto;overflow:visible}
 .gr-tray{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:4px 8px;min-height:60px;touch-action:none}
 .gr-tray button{width:58px;height:58px;padding:0;border-radius:14px;display:grid;place-items:center;touch-action:none;cursor:grab}
 .gr-tray button svg{overflow:visible}.gr-tray button.on{background:#ffd77a30;box-shadow:0 0 0 2.5px #ffd77a}
 .gr-tray button.out{opacity:.16}.gr-tray button:focus-visible{outline:3px solid #74fffc}
 .gr-ghost{position:absolute;pointer-events:none;z-index:20;filter:drop-shadow(0 8px 7px #000b)}
 .gr-peg{cursor:pointer}.gr-peg .ho{opacity:0}.gr-case.pick .gr-peg .ho{opacity:1;animation:grBeat 1.3s infinite}
 @keyframes grBeat{50%{opacity:.35}}
 .gr-win{opacity:0;transition:opacity .5s}.done .gr-win{opacity:1}
 .gr-bub{opacity:0}.done .gr-bub{animation:grBub 1.5s infinite}
 @keyframes grBub{0%{opacity:0;transform:translate(0,0)}30%{opacity:.9}100%{opacity:0;transform:translate(1.6px,-3px)}}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.gr-case{width:min(100%,600px)}.gr-tray button{width:62px;height:62px}}
 @media(max-height:520px) and (orientation:landscape){.gr-case{width:min(56vw,calc((100dvh - 106px)*1.7))}.gr-tray{gap:2px 5px;min-height:50px}.gr-tray button{width:50px;height:50px;border-radius:11px}}
 @media(prefers-reduced-motion:reduce){.gr-case.pick .gr-peg .ho,.done .gr-bub{animation:none}}
 </style><div class="kt-wrap"><div class="gr-case"><svg viewBox="-.9 -.9 31.800 18.800" role="group" aria-label="Gear case">${defs('gr')}<defs><radialGradient id="grback" cx=".5" cy=".3" r=".9"><stop stop-color="#1c5660"/><stop offset=".6" stop-color="#0d303a"/><stop offset="1" stop-color="#061a22"/></radialGradient><pattern id="grline" width="1.500" height="1.500" patternUnits="userSpaceOnUse"><path d="M0 0H1.500M0 0V1.500" stroke="#6fd0cf" stroke-opacity=".09" stroke-width=".06"/></pattern><radialGradient id="grsea"><stop stop-color="#6fe6da"/><stop offset=".55" stop-color="#157f8d"/><stop offset="1" stop-color="#073848"/></radialGradient></defs>
  <rect x="-.9" y="-.9" width="31.800" height="18.800" rx="1.400" fill="url(#grbrass)" stroke="#4a2810" stroke-width=".14"/><rect x="-.55" y="-.55" width="31.100" height="18.100" rx="1.100" fill="none" stroke="#fff2c0" stroke-opacity=".7" stroke-width=".08"/><rect width="${BW}" height="${BH}" rx=".8" fill="url(#grback)" stroke="#2a1408" stroke-width=".16"/><rect width="${BW}" height="${BH}" rx=".8" fill="url(#grline)"/>
  ${[0,1,2,3,4,5,6,7,8,9].map(i=>`<g fill="#7a4a1c" stroke="#3b1d0c" stroke-width=".05"><circle cx="${1+i*3.110}" cy="-.45" r=".2"/><circle cx="${1+i*3.110}" cy="17.450" r=".2"/></g>`).join('')}
  <circle cx="${P.x}" cy="${P.y}" r="3.720" fill="url(#grsteel)" stroke="#2a1408" stroke-width=".12"/><circle cx="${P.x}" cy="${P.y}" r="3.480" fill="url(#grsea)" stroke="#2a1408" stroke-width=".1"/><circle class="gr-win" cx="${P.x}" cy="${P.y}" r="6.400" fill="url(#grteal)" opacity=".6"/><g fill="none" stroke="#d9fff8" stroke-width=".1" opacity=".55"><path d="M22.600 10.300q1-.7 2 0t2 0 2 0M22.900 6.700q1-.6 1.800 0t1.900 0 1.700 0"/></g>
  <g class="gr-pegs"></g><g class="gr-gears"></g><g class="gr-marks" pointer-events="none"></g><g class="gr-want" pointer-events="none" transform="translate(${P.x} ${P.y})">${curl(!!want,3.120,'#4a2205',.8)+curl(!!want,3.120,'#ffd257',.46)}</g>
  <g pointer-events="none">${[0,1,2,3,4,5].map(i=>`<circle class="gr-bub" style="animation-delay:${i*.23}s" cx="${P.x-2.500+i}" cy="${P.y+1.500-(i%3)}" r="${.18+i%3*.09}" fill="none" stroke="#eafffb" stroke-width=".1"/>`).join('')}</g></svg></div>
 <div class="kt-side"><p>Fit gears on the pegs. Join the drive wheel to the propeller and turn it the way the <b>gold arrow</b> shows.</p><div class="gr-tray" role="group" aria-label="Gear box"></div><button class="kt-btn" data-reset>${ui.reset}Reset</button><span class="kt-say" role="status"></span></div></div>`
 const wrap=root.querySelector('.kt-wrap'),box=root.querySelector('.gr-case'),svg=box.querySelector('svg'),pegG=root.querySelector('.gr-pegs'),gearG=root.querySelector('.gr-gears'),markG=root.querySelector('.gr-marks'),tray=root.querySelector('.gr-tray'),say=root.querySelector('.kt-say')
 const wheelAt=(o,html,extra='')=>`<g transform="translate(${f(o.x)} ${f(o.y)})" ${extra}><g class="gr-spin">${html}</g></g>`
 const blades=`<g><path d="${teeth(P.r)}" fill="url(#grsteel)" stroke="#2a1408" stroke-width=".1"/><circle r="2" fill="#0b3b48" stroke="#2a1408" stroke-width=".1"/>${[0,1,2,3].map(i=>`<g transform="rotate(${i*90})"><path d="M-.25-.3C-1.200-1-1.050-2.100-.1-2.150 .9-2.100 .9-1.100 .3-.3Z" fill="url(#grbrass)" stroke="#4a2810" stroke-width=".09"/><path d="M-.5-1.100Q-.55-1.750 0-1.900" fill="none" stroke="#fff7d0" stroke-width=".12" stroke-linecap="round"/></g>`).join('')}<circle r=".5" fill="url(#grcopper)" stroke="#2a1408" stroke-width=".09"/></g>`
 const handle=`${wheel(D.r,'red')}<path d="M0 0L1.900 0" stroke="#2a1408" stroke-width=".55" stroke-linecap="round"/><path d="M0 0L1.900 0" stroke="#ffd98a" stroke-width=".3" stroke-linecap="round"/><circle cx="1.900" r=".42" fill="url(#grbrass)" stroke="#2a1408" stroke-width=".09"/>`
 pegG.innerHTML=pegs.map((p,i)=>`<g class="gr-peg" data-tap data-peg="${i}" transform="translate(${f(p.x)} ${f(p.y)})" tabindex="0" role="button" aria-label="Peg ${L(i)}"><circle r="1.850" fill="#fff" fill-opacity="0"/><circle class="ho" r="1.350" fill="none" stroke="#74fffc" stroke-width=".17" stroke-dasharray=".5 .36"/><circle r=".95" fill="#04151c" opacity=".7"/><circle r=".78" fill="url(#grbrass)" stroke="#2a1408" stroke-width=".1"/><text y=".33" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size=".98" fill="#3b1d0c">${L(i)}</text></g>`).join('')
 tray.innerHTML=pick.map((s,i)=>{const w=[31,43,55][s];return `<button type="button" data-g="${i}" aria-label="${size[s]} gear" aria-pressed="false"><svg viewBox="${-R[s]-.3} ${-R[s]-.3} ${R[s]*2+.6} ${R[s]*2+.6}" width="${w}" height="${w}" aria-hidden="true">${wheel(R[s],metals[s])}</svg></button>`}).join('')
 const bits=[...tray.children]
 let nodes=[]
 // who turns, which way, and is anything stuck?
 function flow(){
  const all=[{...D,id:'d'},{...P,id:'p'},...place.flatMap((p,i)=>p<0?[]:[{...pegs[p],r:R[pick[i]],id:i}])],seen=new Map([['d',{dir:1,from:null}]]),q=[all[0]];let jam=false
  while(q.length){const a=q.shift(),da=seen.get(a.id);for(const b of all){if(a===b||!mesh(a,b))continue;const s=seen.get(b.id);if(!s){seen.set(b.id,{dir:-da.dir,from:a});q.push(b)}else if(s.dir===da.dir)jam=true}}
  return {all,seen,jam}
 }
 function paint(){
  const {all,seen,jam}=power=flow()
  gearG.innerHTML=wheelAt(D,handle,'data-node="d"')+wheelAt(P,blades,'data-node="p"')+place.map((p,i)=>p<0?'':wheelAt(pegs[p],wheel(R[pick[i]],metals[pick[i]]),`data-node="${i}" data-on="${i}" style="cursor:grab"${held?.g===i?' opacity=".25"':''}`)).join('')
  nodes=[...gearG.children].map(g=>[g.dataset.node,g.firstChild])
  markG.innerHTML=all.map(g=>{const s=seen.get(g.id);return s&&g.id!=='p'&&!jam?`<g transform="translate(${f(g.x)} ${f(g.y)})">${curl(s.dir>0,g.id==='d'?1.250:Math.max(.95,g.r*.36),'#0a1d24',.36)+curl(s.dir>0,g.id==='d'?1.250:Math.max(.95,g.r*.36),'#a9fff0',.17)}</g>`:''}).join('')+(jam?all.filter(g=>seen.has(g.id)&&g.id!=='p').map(g=>`<path transform="translate(${f(g.x)} ${f(g.y)})" d="M-.6-.6L.6.6M.6-.6L-.6.6" stroke="#ff6a55" stroke-width=".34" stroke-linecap="round"/>`).join(''):'')
  bits.forEach((b,i)=>{b.classList.toggle('out',place[i]>=0||held?.g===i);b.classList.toggle('on',sel===i);b.setAttribute('aria-pressed',String(sel===i))})
  box.classList.toggle('pick',sel>=0||!!held);turnAll(0)
 }
 let base=0
 function turnAll(dt){
  const {all,seen,jam}=power;if(!all)return
  if(!jam)base+=dt*speed
  const ang=new Map([['d',base]])
  for(const [id,{from}] of seen){if(!from)continue;const b=all.find(g=>g.id===id),na=from.r*4,nb=b.r*4,t=Math.atan2(b.y-from.y,b.x-from.x),a=ang.get(from.id);ang.set(id,t+Math.PI+2*Math.PI/nb*(.5-(a-t)*na/(2*Math.PI)))}
  for(const [id,el] of nodes){const a=ang.get(id==='d'||id==='p'?id:+id);el.setAttribute('transform',`rotate(${f((a??.2)*180/Math.PI)})`)}
 }
 let then=0
 const tick=t=>{raf=requestAnimationFrame(tick);const dt=Math.min(.05,(t-then)/1000||0);then=t;if(!still())turnAll(dt)}
 function judge(){
  const {seen,jam}=power,p=seen.get('p');say.style.color=''
  if(jam){say.textContent='Stuck! Three gears in a ring cannot turn.';if(!seenJam)api.fx('error');seenJam=true;return}
  seenJam=false
  if(!p){say.textContent=seen.size>1?'The motion stops at the last gear.':'';seenWrong=false;return}
  const cw=p.dir>0;if(cw===!!want){done=true;sel=-1;say.textContent='Full speed!';wrap.classList.add('done');speed=1.9;paint();api.fx('gear');api.fx('magic');api.solve()}
  else{say.textContent='It turns, but the wrong way round!';if(!seenWrong)api.fx('error');seenWrong=true}
 }
 function put(g,p){
  const o={...pegs[p],r:R[pick[g]]},others=[D,{...P,r:P.r},...place.flatMap((q,i)=>q<0||i===g||q===p?[]:[{...pegs[q],r:R[pick[i]]}])]
  const busy=place.findIndex((q,i)=>q===p&&i!==g)
  if(!inside(o)||!others.every(k=>clear(k,o))){api.fx('error');say.textContent='No room there. The '+size[pick[g]]+' gear would bump.';paint();return false}
  if(busy>=0)place[busy]=-1
  place[g]=p;sel=-1;api.fx('gear');paint();judge();return true
 }
 const off_=g=>{place[g]=-1;api.fx('clink');paint();say.textContent='';judge()}
 const at=e=>{const r=svg.getBoundingClientRect(),k=31.8/r.width;return {x:(e.clientX-r.left)*k-.9,y:(e.clientY-r.top)*k-.9}}
 const pegNear=(q,lim)=>{let b=-1,m=lim;pegs.forEach((p,i)=>{const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<m){m=d;b=i}});return b}
 const gearNear=q=>place.findIndex((p,i)=>p>=0&&Math.hypot(pegs[p].x-q.x,pegs[p].y-q.y)<R[pick[i]])
 function ghost(e){
  const r=root.getBoundingClientRect(),u=svg.getBoundingClientRect().width/31.8,s=R[pick[held.g]],w=(s*2+.6)*u
  if(!held.el){held.el=document.createElement('div');held.el.className='gr-ghost';held.el.innerHTML=`<svg viewBox="${-s-.3} ${-s-.3} ${s*2+.6} ${s*2+.6}" width="${w}" height="${w}" style="display:block;overflow:visible">${wheel(s,metals[pick[held.g]])}</svg>`;root.append(held.el)}
  held.el.style.left=e.clientX-r.left-w/2+'px';held.el.style.top=e.clientY-r.top-w/2+'px'
 }
 const off=drag(wrap,{
  start(x,y,e){
   if(done)return false
   const b=e.target.closest('[data-g]');if(b){const g=+b.dataset.g;if(place[g]>=0){off_(g);return false}held={g,x,y,from:'tray'};return}
   if(!box.contains(e.target))return false
   const q=at(e),g=gearNear(q);if(g>=0&&!(sel>=0&&pegNear(q,.9)>=0&&place[g]!==pegNear(q,.9))){held={g,x,y,from:'peg',q};return}
   const p=pegNear(q,1.9);if(p>=0){held={g:-1,p,x,y,from:'spot'};return}
   return false
  },
  move(x,y,e){if(!held||held.g<0)return;if(!held.moved){if(Math.hypot(x-held.x,y-held.y)<8)return;held.moved=true;sel=-1;api.fx('tap');if(held.from==='peg'){held.back=place[held.g];place[held.g]=-1}say.textContent='';paint()}ghost(e)},
  end(x,y,e){
   if(!held)return;const h=held;held=null;h.el?.remove()
   if(h.from==='spot'){if(sel>=0)put(sel,h.p);else{say.textContent='Pick a gear first.';api.fx('tap')}return}
   if(!h.moved){if(h.from==='peg')off_(h.g);else{sel=sel===h.g?-1:h.g;api.fx('tap');say.textContent=sel>=0?'Now tap a peg.':'';paint()}return}
   const p=pegNear(at(e),2.3);if(p>=0){if(!put(h.g,p)&&h.back>=0){place[h.g]=h.back;const t=say.textContent;paint();judge();say.textContent=t}}else{paint();api.fx('clink');judge()}
  }
 })
 const press=e=>{if(e.target.closest('[data-reset]')&&!done){place.fill(-1);sel=-1;say.textContent='';api.fx('whoosh');paint()}}
 const key=e=>{
  if(done||(e.key!=='Enter'&&e.key!==' '))return
  const b=e.target.closest?.('[data-g]'),p=e.target.closest?.('[data-peg]');if(!b&&!p)return;e.preventDefault()
  if(b){const g=+b.dataset.g;if(place[g]>=0)off_(g);else{sel=sel===g?-1:g;api.fx('tap');paint()}}
  else{const k=+p.dataset.peg,g=place.indexOf(k);if(sel>=0)put(sel,k);else if(g>=0)off_(g)}
 }
 root.addEventListener('click',press);root.addEventListener('keydown',key);paint();raf=requestAnimationFrame(tick)
 return ()=>{cancelAnimationFrame(raf);off();root.removeEventListener('click',press);root.removeEventListener('keydown',key);held?.el?.remove()}
}
