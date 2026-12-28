// Each brass key drives one wheel and the wheel just beyond it.
// Reverse a known path, avoiding pre-aligned planets and long tap sequences.
function deal(seed){
 let n=(seed^0xb737cab1)>>>0
 const roll=()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return 1+(n>>>8)%5}
 const a=roll(),b=roll(),c=roll()
 const taps=[a,a+b===8?b-1:b,c]
 if(taps[1]+c===8)taps[2]--
 if(taps[0]+taps[1]+taps[2]>12)taps[2]=1
 return {taps,angles:[8-a,(16-a-taps[1])%8,(16-taps[1]-taps[2])%8]}
}
export function hints(seed){
 const {taps:[a,b,c]}=deal(seed)
 const t=n=>n===1?'once':n+' times'
 return [
  'The three little circles in the light are empty sockets. A planet clicks into its socket when it reaches the top.',
  'Use key I until the inner planet is in the light. Then leave I alone. Use II for the middle planet and III for the outer planet.',
  'Tap Reset, then tap I '+t(a)+', II '+t(b)+' and III '+t(c)+'.'
 ]
}

const gold=['#653512','#da9034','#fff1b6','#bf7928','#70421a','#ffd584','#936027']
const stones=[['#d2fff7','#4ee2df','#0e7798','#042348'],['#ffe8b5','#ff996a','#db4438','#651433'],['#fffec2','#ffd676','#c78739','#572e38']]
const kinds=['Inner','Middle','Outer']
const radii=[78,133,189]
const repeat=(len,fn)=>Array.from({length:len},(_,i)=>fn(i)).join('')
const circle=(r,more='')=>'<circle r="'+r+'" '+more+'/>'
const grad=(name,colors,radial=false)=>{
 const tag=radial?'radialGradient':'linearGradient'
 return '<'+tag+' id="twSky'+name+'" '+(radial?'fx=".3" fy=".23" r=".63"':'x1="0" y1="0" x2=".72" y2="1"')+'>'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</'+tag+'>'
}
const sparkle='<path d="M0 -8 Q.7 -1 6 0 Q.7 1 0 8Q-.7 1 -6 0Q-.7 -1 0 -8"/>'
function globe(i){
 const patterns=[
 '<path d="M-15 -5Q-10 -14 -5 -14L-3 -8 -7 -4 -4 0 -11 -2ZM2 -8L6 -12 16 -4 8 -2 5 4 1 3 -4 -4ZM-10 4L-5 3 1 8 -3 16 -7 12Z" fill="#baffb4" opacity=".65"/>',
 '<path d="M-16 -8Q-7 1 16 -9M-17 2Q2 11 17 1M-11 10Q-8 14 12 10" fill="none" stroke="#ffdfa8" stroke-width="3" opacity=".55"/><ellipse cx="6" cy="2" rx="5" ry="2.8" fill="#c03635"/>',
 '<path d="M-16 -8Q-5 -1 16 -8M-15 10Q-6 13 13 8" stroke="#904423" fill="none" stroke-width="2.4" opacity=".5"/><path transform="rotate(-22)" d="M-16 -4C-48 -3 -14 11 16 5 Q39 0 16 -4Q47 9 -16 4Q-34 1 -16 -4Z" fill="#ffdc94" stroke="#ffedba" stroke-width="1.4"/>'
 ]
 return '<g transform="rotate('+(i===2?0:-13)+')">'+circle(21,'fill="#000a" cy="3"')+circle(20,'fill="url(#twSkyBrass)"')+circle(17.9,'fill="url(#twSkyP'+i+')" stroke="#50280c" stroke-width="1.2"')+patterns[i]+'<ellipse cx="-7" cy="-10" rx="6" ry="2.7" fill="white" opacity=".58" transform="rotate(-18 -7 -10)"/></g>'
}
function device(){
 return `<svg class="twSkyDial" viewBox="-242 -242 484 484" role="img" aria-label="Three planets on brass rings around the sun. The beam points straight up.">
 <defs>${grad('Brass',gold)}${grad('Sea',['#194669','#082a44','#030c21'],true)}${grad('Sun',['#ffffdc','#ffe675','#fca839','#9c460f'],true)}${stones.map((s,i)=>grad('P'+i,s,true)).join('')}
 <linearGradient id="twSkyLight" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d8fff9" stop-opacity=".7"/><stop offset=".55" stop-color="#61f4ea" stop-opacity=".39"/><stop offset="1" stop-color="#52feef" stop-opacity=".82"/></linearGradient>
 </defs>
 ${circle(237,'fill="#010c17"')}${circle(232,'fill="url(#twSkyBrass)" stroke="#401b0a" stroke-width="2"')}${circle(224,'fill="#071d2c" stroke="#452914" stroke-width="4"')}
 <g fill="none" stroke="#f0c271">${repeat(120,i=>'<path transform="rotate('+i*3+')" stroke-width="'+(i%5?1.1:2.3)+'" d="M0 -221v'+(i%5?4:9)+'"/>')}${circle(208)}</g>
 ${circle(204,'fill="url(#twSkySea)" stroke="url(#twSkyBrass)" stroke-width="4"')}
 <g fill="#fcf3c9">${repeat(114,i=>{
  const a=i*2.608,r=34+(i*221.631)%163
  return '<g opacity="'+(.35+i%5*.12)+'" transform="translate('+(r*Math.cos(a)).toFixed(2)+' '+(r*Math.sin(a)).toFixed(2)+') scale('+(i%8?.36:.84)+')">'+(i%8?circle(2.5):sparkle)+'</g>'
 })}</g>
 ${repeat(8,i=>'<g transform="rotate('+i*45+')"><path d="M0 -204V-44" stroke="#7fb1bc" stroke-width="1.2" stroke-dasharray="5 7" opacity=".4"/><circle cy="-219" r="7" fill="url(#twSkyBrass)" stroke="#48250d" stroke-width="1.5"/><path d="M-3 -219h6" stroke="#77411e" stroke-width="1.8"/></g>')}
 <g fill="none">${radii.map(r=>circle(r,'stroke="#031124" stroke-width="10"')+circle(r,'stroke="url(#twSkyBrass)" stroke-width="5"')+circle(r-5,'stroke="#d0ad67" opacity=".42"')+repeat(8,j=>'<circle transform="rotate('+j*45+')" cy="-'+r+'" r="4.2" fill="#120f23" stroke="#d3a960" stroke-width="2"/>')).join('')}</g>
 <path d="M-26 -205L-9 0H9L26 -205Z" fill="url(#twSkyLight)"/>
 <path d="M-14 -229H14L0 -210Z" fill="#adfff7" stroke="#0b514b" stroke-width="2"/>
 ${radii.map(r=>'<g transform="translate(0,-'+r+')"><circle r="23" stroke="#fff3be" fill="#127d80" stroke-dasharray="4 4" stroke-width="2.4"/><g fill="#b9fff8" transform="scale(1.9)">'+sparkle+'</g></g>').join('')}
 ${radii.map((r,i)=>'<g data-sky-wheel="'+i+'" class="twSkyWheel"><rect x="-230" y="-230" width="460" height="460" fill="none"/><path d="M0 0V-'+r+'" stroke="#020f22" stroke-width="12" opacity=".45"/><path d="M0 0V-'+r+'" stroke="url(#twSkyBrass)" stroke-width="6"/><path d="M-1 0V-'+r+'" stroke="#ffcf83" stroke-width="1.5"/></g>').reverse().join('')}
 <g fill="url(#twSkyBrass)">${repeat(18,i=>'<path transform="rotate('+i*20+')" d="M-6 -27L0 -'+(i%2?43:54)+'L6 -27Z"/>')}${circle(35)}${circle(29,'fill="url(#twSkySun)" stroke="#78421b" stroke-width="2"')}</g>
 <g transform="scale(2.8)" fill="#fffeda">${sparkle}</g>
 ${radii.map((r,i)=>'<g data-sky-planet="'+i+'" class="twSkyWheel"><rect x="-230" y="-230" width="460" height="460" fill="none"/><g transform="translate(0,-'+r+')"><circle class="twSkyHalo" r="24" fill="#76ffe3" stroke="#e9fff9" stroke-width="2"/>'+globe(i)+'</g></g>').join('')}
 </svg>`
}
const style=`<style>
.twSky{display:flex;align-items:center;justify-content:center;gap:clamp(12px,3vw,28px);text-align:center}
.twSkyDial{display:block;width:min(59%,442px,60vh);height:auto;flex:none;overflow:visible;filter:drop-shadow(0 6px 8px #0006)}
.twSkyWheel{transform-origin:50% 50%;transform-box:fill-box}
.twSky.ready .twSkyWheel{transition:transform .39s cubic-bezier(.2,.8,.2,1.1)}
.twSkyHalo{opacity:0;transition:opacity .3s ease .2s}
.twSkyLit .twSkyHalo{opacity:1;filter:drop-shadow(0 0 6px #61eadf)}
.twSkySide{flex:0 1 264px;display:grid;gap:12px;justify-items:stretch}
.twSkySide p{margin:0;font-family:var(--serif);font-weight:700;font-size:1.18rem;line-height:1.35;text-wrap:balance}
.twSkyStatus{color:#88f9e6;letter-spacing:.02em;font-size:.96rem}
.twSkyKeys{display:grid;gap:10px}
.twSkyKeys button{position:relative;isolation:isolate;display:flex;align-items:center;justify-content:flex-start;gap:11px;min-height:53px;padding:4px 10px 6px 12px;border:1px solid #ffdb94;background:linear-gradient(165deg,#fff0bf,#d99a43 50%,#facd7e);border-radius:11px;color:#462c12;font:900 1rem Nunito,sans-serif;box-shadow:inset 0 0 0 3px #c38027a1,inset 0 -4px #975811,0 3px 0 #4b2e16,0 6px 10px #0005}
.twSkyKeys button:active{transform:translateY(3px);box-shadow:inset 0 0 0 3px #a86827}
.twSkyKeys button b{display:grid;place-items:center;border:1px solid #503214;border-radius:50%;background:linear-gradient(#153c48,#071725);width:33px;height:33px;color:#ffdf99;font:700 1rem var(--title);box-shadow:inset 0 0 0 2px #0a1627,0 1px #ffedad}
.twSkyPins{display:flex;margin-left:auto;gap:3px}
.twSkyPins i{display:block;width:15px;height:15px;background:radial-gradient(circle at 35% 26%,#fff7d6,var(--hue),#153248);border-radius:100%;box-shadow:0 0 0 1.5px #76470d}
.twSkyReset{min-height:40px;color:var(--gold);font-weight:900;font-size:1rem;display:flex;align-items:center;justify-content:center;gap:8px}
@media (max-width:650px) and (orientation:portrait),(max-width:545px){
.twSky{flex-direction:column;gap:7px}.twSkyDial{width:min(90%,33vh)}.twSkySide{width:100%;flex:auto;gap:5px}.twSkyKeys{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.twSkyKeys button{font-size:.83rem;line-height:1.15;flex-direction:column;gap:4px;padding:7px 4px 10px;height:93px}.twSkyKeys button b{width:26px;height:26px}.twSkyPins{margin:0 auto}.twSkyPins i{width:10px;height:10px}.twSkySide p{font-size:1rem}
}
@media(max-height:520px) and (orientation:landscape){
.twSky{gap:14px;flex-direction:row}.twSkyDial{width:min(46%,65vh,274px)}.twSkySide{gap:4px;flex:0 1 255px}.twSkySide p{font-size:1rem;line-height:1.2}.twSkyStatus{font-size:.88rem}.twSkyKeys{gap:6px;grid-template-columns:1fr}.twSkyKeys button{padding:4px 10px 6px;min-height:40px;height:42px;flex-direction:row;gap:7px;font-size:.93rem}.twSkyKeys button b{height:26px;width:26px;font-size:.9rem}.twSkyPins{margin-left:auto}.twSkyPins i{width:12px;height:12px}
}
@media(prefers-reduced-motion:reduce){.twSky.ready .twSkyWheel{transition:none}}
</style>`
export function mount(root,api){
 const {angles:start}=deal(api.seed)
 let angles=start.slice(),done=false
 root.innerHTML=style+`<div class="twSky">${device()}<div class="twSkySide">
 <p>Turn the keys. Line up all three planets in the beam.</p>
 <div class="twSkyStatus" role="status"></div>
 <div class="twSkyKeys">${kinds.map((k,i)=>'<button type="button" data-sky-key="'+i+'"><b>'+['I','II','III'][i]+'</b><span>'+k+(i<2?' + '+kinds[i+1].toLowerCase():' only')+'</span><span class="twSkyPins">'+stones.slice(i,i+2).map(v=>'<i style="--hue:'+v[1]+'"></i>').join('')+'</span></button>').join('')}</div>
 <button type="button" class="twSkyReset" data-sky-key="3"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/></svg>Reset</button>
 </div></div>`
 const board=root.querySelector('.twSky')
 const count=()=>angles.filter(a=>a%8===0).length
 function paint(){
  angles.forEach((a,i)=>{
   const v='rotate('+(a*45)+'deg)',planet=board.querySelector('[data-sky-planet="'+i+'"]')
   planet.style.transform=v
   board.querySelector('[data-sky-wheel="'+i+'"]').style.transform=v
   planet.classList.toggle('twSkyLit',a%8===0)
  })
  board.querySelector('.twSkyStatus').textContent=count()===3?'The sky is aligned!':count()+' of 3 aligned'
 }
 function tap(e){
  const b=e.target.closest('[data-sky-key]')
  if(!b||done)return
  const i=+b.dataset.skyKey,old=count()
  if(i===3)angles=start.slice()
  else{angles[i]++;if(i<2)angles[i+1]++}
  board.classList.add('ready')
  paint()
  api.fx(count()>old?'clink':i===3?'click':'gear')
  if(count()===3){
   done=true
   api.solve()
  }
 }
 paint()
 board.addEventListener('click',tap)
 return ()=>{board.removeEventListener('click',tap)}
}
