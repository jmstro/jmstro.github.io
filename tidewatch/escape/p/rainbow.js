// The Rainbow Window. Swap glass panes until the colors flow. Pearls carry the same order for eyes that see color differently.
import {rng,drag,css,ui,defs} from '../kit.js'
const COLS=7,ROWS=3,N=21,CX=280,CY=284,R0=88,RW=62
const bands=['inner','middle','outer']
const lin=v=>{v=Math.min(1,Math.max(0,v));return Math.round(255*(v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055))}
function paint(L,C,h){
 h*=Math.PI/180
 for(;;C-=.008){
  const a=C*Math.cos(h),b=C*Math.sin(h),l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3
  const q=[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s]
  if(C<=.02||q.every(v=>v>-.002&&v<1.002))return '#'+q.map(v=>lin(v).toString(16).padStart(2,'0')).join('')
 }
}
function plan(seed){
 const r=rng(seed*17+22),way=r.int(2)?1:-1,out=r.int(2)?1:-1,h0=r.pick([18,28,150,200,255,300]),span=r.range(215,280)
 const tiles=Array.from({length:N},(_,i)=>{
  const c=i%COLS,b=Math.floor(i/COLS),t=way>0?c:COLS-1-c
  return {color:paint([.87,.73,.575][b],[.095,.165,.19][b],h0+span*t/(COLS-1)),pearls:1+t+(out>0?b:ROWS-1-b)}
 })
 const pins=[0,6,14,20,r.pick([3,10,17])]
 const loose=r.shuffle([...Array(N).keys()].filter(i=>!pins.includes(i))).slice(0,12)
 let mix
 do mix=r.shuffle(loose);while(mix.some((v,i)=>v===loose[i]))
 const start=[...Array(N).keys()];loose.forEach((s,i)=>start[s]=mix[i])
 return {tiles,pins,start,way,out}
}
const spot=i=>bands[Math.floor(i/COLS)]+' '+(i%COLS+1)
function swaps(start){
 const a=[...start],o=[]
 for(let i=0;i<N;i++)if(a[i]!==i){const j=a.indexOf(i);[a[i],a[j]]=[a[j],a[i]];o.push([i,j])}
 return o
}
export const answer=seed=>swaps(plan(seed).start)
export function hints(seed){
 const {way,out,start}=plan(seed)
 return ['Begin at a pinned pane and look for the pane that is only a tiny bit different. Light glass, middle glass and deep glass each have their own band.',
  'Count the pearls. They grow by one with every step to the '+(way>0?'right':'left')+', and by one with every step '+(out>0?'outward':'inward')+'. So neighbors always differ by exactly one pearl.',
  'Reset first. Panes are counted from the left, 1 to 7, in the inner, middle and outer band. Swap '+swaps(start).map(([a,b])=>spot(a)+' with '+spot(b)).join(', then ')+'.']
}
const at=(r,a)=>(CX+r*Math.cos(a)).toFixed(1)+' '+(CY-r*Math.sin(a)).toFixed(1)
const angle=c=>Math.PI*(1-c/COLS)
function shape(i,inset){
 const c=i%COLS,b=Math.floor(i/COLS),r=R0+b*RW+inset,R=R0+(b+1)*RW-inset,a=angle(c),z=angle(c+1)
 return `M${at(r,a-inset/r)}L${at(R,a-inset/R)}A${R} ${R} 0 0 1 ${at(R,z+inset/R)}L${at(r,z+inset/r)}A${r} ${r} 0 0 0 ${at(r,a-inset/r)}Z`
}
const middle=i=>{const r=R0+(Math.floor(i/COLS)+.5)*RW,a=angle(i%COLS+.5);return [CX+r*Math.cos(a),CY-r*Math.sin(a),90-a*180/Math.PI]}
function pearls(i,n){
 const [x,y,t]=middle(i),rows=n>5?[Math.ceil(n/2),Math.floor(n/2)]:[n]
 return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${t.toFixed(1)})">${rows.map((k,j)=>Array.from({length:k},(_,q)=>`<circle cx="${((q-(k-1)/2)*8.8).toFixed(1)}" cy="${rows.length>1?j*10-5:0}" r="3.4" fill="url(#rbpearl)" stroke="#3b2a4a" stroke-opacity=".45" stroke-width=".9"/>`).join('')).join('')}</g>`
}
const pane=(i,t,pin)=>{
 const [x,y,r]=middle(i)
 return `<path d="${shape(i,2.6)}" fill="${t.color}" stroke="#fff" stroke-opacity=".55" stroke-width="1.6"/><path d="${shape(i,5)}" fill="url(#rbshine)"/><path d="${shape(i,6)}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2.4"/>${pearls(i,t.pearls)}${pin?`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) translate(0 -19)"><circle r="6.2" fill="url(#rbbrass)" stroke="#5a3413" stroke-width="1.3"/><path d="M-3 0H3" stroke="#5a3413" stroke-width="1.6"/></g>`:''}`
}
const sun=Array.from({length:12},(_,i)=>{const a=Math.PI*i/11;return `<path d="M${(CX+38*Math.cos(a-.09)).toFixed(1)} ${(CY-6-38*Math.sin(a-.09)).toFixed(1)}L${(CX+(i%2?62:74)*Math.cos(a)).toFixed(1)} ${(CY-6-(i%2?62:74)*Math.sin(a)).toFixed(1)}L${(CX+38*Math.cos(a+.09)).toFixed(1)} ${(CY-6-38*Math.sin(a+.09)).toFixed(1)}Z"/>`}).join('')
export function mount(root,api){
 const {tiles,pins,start}=plan(api.seed),calm=matchMedia('(prefers-reduced-motion:reduce)').matches
 let a=[...start],sel=-1,done=false,wait,hold=null
 const past=[]
 root.innerHTML=`<style>${css}
 .rb-w{flex:none;width:min(52vw,76vh,545px);filter:drop-shadow(0 8px 14px #010d18a0)}
 .rb-w svg{display:block;width:100%;overflow:visible;user-select:none;-webkit-user-select:none}
 .rb-p{cursor:pointer;outline:none}
 .rb-p.pin{cursor:default}
 .rb-p .rb-e{fill:none;stroke:#fffbe2;stroke-width:0;transition:stroke-width .15s}
 .rb-p.on .rb-e{stroke-width:6}
 .rb-p.up{filter:drop-shadow(0 7px 7px #0009);pointer-events:none}
 .rb-p:focus-visible .rb-e{stroke:#74fffc;stroke-width:5}
 .rb-core{transition:filter .5s}
 .rb-won .rb-core{filter:drop-shadow(0 0 14px #ffe48a) brightness(1.25)}
 .rb-won .rb-p{animation:rbGlow .75s ease both}
 .rb-ray{opacity:0;transition:opacity .7s}.rb-won .rb-ray{opacity:.85}
 @keyframes rbGlow{45%{filter:brightness(1.55) saturate(1.2)}100%{filter:brightness(1.13)}}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.rb-w{width:min(100%,640px)}}
 @media(max-height:520px) and (orientation:landscape){.rb-w{width:min(55vw,calc((100dvh - 112px)*1.86),500px)}}
 @media(prefers-reduced-motion:reduce){.rb-won .rb-p{animation:none}}
 </style><div class="kt-wrap"><div class="rb-w"><svg viewBox="0 0 560 306" role="group" aria-label="Rainbow window">${defs('rb')}
 <defs><radialGradient id="rbpearl" cx=".36" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff4ea"/><stop offset="1" stop-color="#c9b4cf"/></radialGradient><linearGradient id="rbshine" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".42" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#1c0b3a" stop-opacity=".2"/></linearGradient><linearGradient id="rbmarb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf4"/><stop offset=".5" stop-color="#e6d6dc"/><stop offset="1" stop-color="#b9a5b9"/></linearGradient><radialGradient id="rbday" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#fff3c9"/><stop offset=".5" stop-color="#ffb9b5"/><stop offset="1" stop-color="#6f7fc4"/></radialGradient></defs>
 <path d="M0 292A280 288 0 0 1 560 292V306H0Z" fill="url(#rbmarb)"/><path d="M4 291A276 283 0 0 1 556 291" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M60 196q18 -30 9 -52M150 70q26 4 40 -16M470 150q-6 30 20 52M392 58q20 10 22 -8" fill="none" stroke="#a48fae" stroke-opacity=".45" stroke-width="1.6"/>
 <path d="M${CX-277} ${CY+8}V${CY}A277 277 0 0 1 ${CX+277} ${CY}V${CY+8}Z" fill="url(#rbbrass)" stroke="#6a4018" stroke-width="1.5"/><path d="M${CX-273.5} ${CY+4}V${CY}A273.5 273.5 0 0 1 ${CX+273.5} ${CY}V${CY+4}Z" fill="#2b1a3c"/>
 <g class="rb-ray" stroke="#fff6c8" stroke-width="5" stroke-linecap="round" stroke-opacity=".5">${Array.from({length:COLS},(_,c)=>{const t=angle(c+.5);return `<path d="M${at(96,t)}L${at(270,t)}"/>`}).join('')}</g>
 <g class="rb-core"><path d="M${CX-85} ${CY}A85 85 0 0 1 ${CX+85} ${CY}Z" fill="url(#rbday)" stroke="url(#rbbrass)" stroke-width="5"/><g fill="url(#rbbrass)" stroke="#7a4b1a" stroke-width=".8">${sun}</g><path d="M${CX-34} ${CY-4}A34 34 0 0 1 ${CX+34} ${CY-4}Z" fill="#ffe08a" stroke="#8a561d" stroke-width="2"/><path d="M${CX-25} ${CY-10}A27 27 0 0 1 ${CX-4} ${CY-31}" stroke="#fffbe4" stroke-width="4" stroke-linecap="round" fill="none"/></g>
 <g class="rb-all"></g><rect x="0" y="${CY+4}" width="560" height="18" rx="5" fill="url(#rbbrass)" stroke="#6a4018"/>${[24,152,280,408,536].map(x=>`<circle cx="${x}" cy="${CY+13}" r="4.2" fill="#fff0bf" stroke="#6a4018"/>`).join('')}</svg></div>
 <div class="kt-side"><p>Swap the glass until every color <strong>melts into its neighbors</strong>. The <b>pinned panes</b> are already right.</p><span class="kt-say" role="status"></span><div class="kt-row"><button class="kt-btn" data-b="undo" aria-label="Undo">${ui.undo}</button><button class="kt-btn" data-b="reset">${ui.reset}Reset</button></div></div></div>`
 const svg=root.querySelector('svg'),all=root.querySelector('.rb-all'),say=root.querySelector('.kt-say'),wrap=root.querySelector('.kt-wrap')
 const slot=i=>all.querySelector(`[data-i="${i}"]`)
 function draw(){
  all.innerHTML=a.map((t,i)=>{const pin=pins.includes(i);return `<g class="rb-p${pin?' pin':''}${i===sel?' on':''}" data-i="${i}" data-is="${t}" ${pin?'':'data-tap tabindex="0" role="button"'} aria-label="${spot(i)}, ${tiles[t].pearls} pearls${pin?', pinned':''}">${pane(i,tiles[t],pin)}<path class="rb-e" d="${shape(i,3)}"/></g>`}).join('')
  const n=a.filter((t,i)=>t===i).length
  say.textContent=done?'The rainbow flows!':n+' of '+N+' panes sit right.'
 }
 const mark=i=>{sel=i;all.querySelectorAll('.rb-p').forEach(g=>g.classList.toggle('on',+g.dataset.i===i));if(i>=0)all.append(slot(i))}
 function fly(i,from){const [x,y]=middle(i),[X,Y]=from;if(!calm)slot(i).animate?.([{transform:`translate(${X-x}px,${Y-y}px)`},{transform:'none'}],{duration:230,easing:'cubic-bezier(.3,.8,.4,1)'})}
 function swap(i,j,drop){
  past.push([i,j]);[a[i],a[j]]=[a[j],a[i]];sel=-1
  const won=a.every((t,k)=>t===k);if(won)done=true
  draw();if(drop)fly(j,drop);else fly(j,middle(i));fly(i,middle(j))
  api.fx(won?'magic':'clink')
  if(won){wrap.classList.add('rb-won');all.querySelectorAll('.rb-p').forEach(g=>g.style.animationDelay=(+g.dataset.i%COLS)*.08+'s');wait=setTimeout(()=>api.solve(),calm?300:1150)}
 }
 function tap(i){
  if(done)return
  if(i<0||pins.includes(i)){if(i>=0){api.fx('tap');say.textContent='That pane is pinned. It is already right.'}mark(-1);return}
  if(sel<0){mark(i);api.fx('tap')}else if(sel===i){mark(-1);api.fx('tap')}else swap(sel,i)
 }
 const place=(x,y)=>{const e=document.elementFromPoint(x,y)?.closest?.('.rb-p');return e&&all.contains(e)?+e.dataset.i:-1}
 const off=drag(svg,{
  start(x,y,e){const i=place(e.clientX,e.clientY);if(done||i<0)return false;hold={i,x:e.clientX,y:e.clientY,g:null,k:560/svg.getBoundingClientRect().width}},
  move(x,y,e){
   if(!hold||pins.includes(hold.i))return
   const dx=e.clientX-hold.x,dy=e.clientY-hold.y
   if(!hold.g&&Math.hypot(dx,dy)<9)return
   if(!hold.g){mark(-1);hold.g=slot(hold.i);all.append(hold.g);hold.g.classList.add('up')}
   hold.g.setAttribute('transform',`translate(${dx*hold.k} ${dy*hold.k})`)
  },
  end(x,y,e){
   const h=hold;hold=null;if(!h)return
   if(!h.g){tap(h.i);return}
   const j=place(e.clientX,e.clientY),[mx,my]=middle(h.i),drop=[mx+(e.clientX-h.x)*h.k,my+(e.clientY-h.y)*h.k]
   h.g.removeAttribute('transform');h.g.classList.remove('up')
   if(j>=0&&j!==h.i&&!pins.includes(j)&&e.type!=='pointercancel')swap(h.i,j,drop);else fly(h.i,drop)
  }
 })
 const click=e=>{
  const b=e.target.closest('[data-b]')?.dataset.b;if(!b||done)return
  if(b==='reset'){a=[...start];past.length=0;api.fx('gear')}
  else{const p=past.pop();if(!p)return;[a[p[0]],a[p[1]]]=[a[p[1]],a[p[0]]];api.fx('paper')}
  sel=-1;draw()
 }
 const key=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('.rb-p')){e.preventDefault();const i=+e.target.closest('.rb-p').dataset.i;tap(i);slot(i)?.focus()}}
 root.addEventListener('click',click);root.addEventListener('keydown',key);draw()
 return ()=>{off();clearTimeout(wait);root.removeEventListener('click',click);root.removeEventListener('keydown',key)}
}
