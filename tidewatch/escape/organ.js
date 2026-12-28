// The pipes always issue the same three calls for a crew's seed.
// Each chime has a second channel in the form of a glowing engraved seal.
const seals=[
 ['Sun','#ffbd46','<circle r="8"/><path d="M0-12v-6M0 12v6M12 0h6M-12 0h-6M9 9l4 4M-9-9l-4-4M9-9l4-4M-9 9l-4 4"/>'],
 ['Wave','#5ae4ee','<path d="M-17-8Q-13-13-8-8T1-8T10-8Q14-4 17-9M-17 0Q-13-5-8 0T1 0T10 0Q14 4 17-1M-17 8Q-13 3-8 8T1 8T10 8Q14 12 17 7"/>'],
 ['Star','#fa8c92','<path d="M0-17l5 11 12 1-9 9 2 12-10-6-10 6 2-12-9-9 12-1Z"/>'],
 ['Moon','#c8a5ff','<path d="M4-16A16 16 0 1 0 16 7 15 15 0 0 1 4-16Z"/>'],
 ['Anchor','#76ecac','<circle cy="-11" r="5"/><path d="M0-6v22M-7-3H7M-16 4Q-14 14 0 16Q14 14 16 4M-17 10l1-6 6 2M17 10l-1-6-6 2"/>']
]
function calls(seed){
 let s=(seed*6571)>>>0
 const rand=n=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return Math.floor(s/4294967296*n)}
 return [3,4,5].map(t=>{
  let a=[],all=[0,1,2,3,4]
  while(a.length<t){
   const pool=all.filter(i=>!a.includes(i)||a.length>2&&a[a.length-1]!==i)
   a.push(pool[rand(pool.length)])
  }
  return a
 })
}
export function hints(seed){
 return ['Watch the seals on the pipes. Each one glows when its chime rings, even with sound off.',
 'Wait for “Your turn”, then tap the glowing symbols from memory. Replay the call as often as you like.',
 calls(seed).map((a,i)=>'Round '+(i+1)+' · '+a.map(j=>seals[j][0]).join(' → ')).join('. ')+'.']
}
const css=`
.twSong{width:min(100%,545px);margin:auto;text-align:center;display:grid;justify-items:center;gap:14px;color:#ffedc8}
.twSong .tsCab{display:flex;width:100%;isolation:isolate;overflow:hidden;position:relative;align-items:flex-end;padding:0 5.3% 2.4%;aspect-ratio:1.87;
background:repeating-linear-gradient(90deg,transparent 0 24px,#0c080837 25px 26px,#ffcb8038 26px 27px),radial-gradient(ellipse at 50% 100%,#b85427,#532b1c 65%,#241613);
border-radius:55% 55% 12px 12px/38% 38% 12px 12px;border:2px solid #f1c379;box-shadow:0 4px 0 #6a3916,0 8px 16px #030c18ad,inset 0 0 0 3px #783710,inset 0 0 0 5px #e5a94c,inset 0 0 0 8px #462614,inset 0 0 30px 14px #100913b3}
.twSong .tsCab:before,.twSong .tsCab:after{content:'';position:absolute;z-index:-1;left:0;right:0;bottom:39%;height:6%;box-shadow:0 3px 3px #241009;background:linear-gradient(#ffe7a1,#784112 17%,#e2a449 25%,#925221 65%,#54270d 80%,#fda 95%,#60321a)}
.twSong .tsCab:after{bottom:2%;height:36%;border-top:4px solid #b77637;background:repeating-linear-gradient(135deg,#c67b2310 0 2px,transparent 2px 5px),linear-gradient(#0b222e,#17434a,#041220);box-shadow:inset 0 3px #663a1e,inset 0 7px 15px #000b,0 3px #c98f3c}
.twSong .tsKey{position:relative;width:20%;height:100%;display:grid;align-items:end;min-height:40px;border:0;background:none;padding:0;margin:0;box-shadow:none;touch-action:manipulation}
.twSong .tsKey:focus-visible{outline:0}.twSong .tsKey:focus-visible .tsSeal{stroke:white;stroke-width:4px}
.twSong .tsKey svg{display:block;overflow:visible;width:100%;height:auto;pointer-events:none}
.twSong .tsBtn{transform-origin:center 82%;transition:transform .13s}
.twSong .tsKey:active .tsBtn,.twSong .tsShine .tsBtn{transform:translateY(4px) scale(.95)}
.twSong .tsKey .tsGlyph{stroke:var(--gem);color:var(--gem)}
.twSong .tsShine .tsGlyph{stroke:#052338;stroke-width:4px}
.twSong .tsShine .tsSeal{fill:var(--gem);stroke:white;stroke-width:3px;filter:drop-shadow(0 0 9px var(--gem))}
.twSong .tsCore{fill:#111722;transition:fill .1s}
.twSong .tsShine .tsCore{fill:var(--gem);filter:drop-shadow(0 0 8px var(--gem))}
.twSong .tsGlint{opacity:0;transform-origin:center}
.twSong .tsShine .tsGlint{opacity:1}
.twSong .tsRound{font:700 15px var(--title);letter-spacing:.12em;color:var(--gold);display:block}
.twSong .tsMsg{font:700 1.1rem/1.35 var(--serif);display:block;margin-top:4px;min-height:1.4em}
.twSong .tsControls{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}
.twSong .tsSteps{display:flex;align-items:center;gap:8px;justify-content:center}
.twSong .tsDot{display:grid;place-items:center;background:#060e1c;box-shadow:inset 0 2px 6px #0009;border:1px solid #ac8149;width:36px;aspect-ratio:1;border-radius:50%;color:#dbc39b;font-weight:900}
.twSong .tsDot.active{border-color:#fff5cf;background:#21475a;box-shadow:0 0 10px #ffda8a66}
.twSong .tsDot svg{width:80%;height:80%}
.twSong .tsControls button{display:flex;align-items:center;justify-content:center;gap:8px;min-height:46px;width:162px;border:1px solid #e9bc73;background:linear-gradient(#1e5b6c,#123747);border-radius:28px;box-shadow:inset 0 0 0 3px #0e2939,inset 0 0 0 4px #e3b4626b,0 3px 5px #021423;font:900 16px Nunito;color:#fff0d4}
.twSong .tsAssist .tsKey.tsGuide .tsSeal{stroke:#fff5ae;stroke-width:5;filter:drop-shadow(0 0 8px var(--gem))}
@media(min-width:560px){.twSong .tsControls{flex-direction:row;justify-content:space-between}}
@media(max-height:520px) and (orientation:landscape){
.twSong{grid-template-columns:1.55fr 1fr;grid-template-rows:auto auto;align-items:center;gap:5px 10px;width:min(100%,675px)}
.twSong .tsCab{grid-row:1/3;grid-column:1}.twSong .tsControls{flex-direction:column;align-self:start}.twSong .tsLead{align-self:end}
.twSong .tsSteps{gap:5px}.twSong .tsDot{width:30px}.twSong .tsMsg{font-size:16px;max-width:225px;min-height:2.8em}
}
`
const icon=i=>'<svg width="30" height="30" viewBox="-21 -21 42 42" fill="none" stroke="'+seals[i][1]+'" stroke-linejoin="round" stroke-linecap="round" stroke-width="3">'+seals[i][2]+'</svg>'
function pipe(i){
 const [name,c,mark]=seals[i],y=[72,37,19,37,72][i],L=176-y
 const ring=(top,h=8)=>'<rect x="15" y="'+top+'" width="70" height="'+h+'" rx="3" fill="url(#tsMetal)" stroke="#492511" stroke-width="1.7"/><path d="M18 '+(top+2)+'h64" stroke="#ffe5a3" opacity=".7"/>'
 return `<button type="button" class="tsKey" aria-label="${name}" style="--gem:${c}"><svg viewBox="0 0 100 297" aria-hidden="true">
 <rect x="23" y="${y+8}" width="58" height="${L}" fill="#1e0907" opacity=".5" rx="7"/>
 <rect x="20" y="${y}" width="60" height="${L}" fill="url(#tsMetal)" stroke="#512a0e" stroke-width="2"/>
 <ellipse cx="50" cy="${y+4}" rx="34" ry="7" fill="#ffe6a4"/><ellipse cx="50" cy="${y+4}" rx="28" ry="5" fill="#2f1c11"/>
 ${ring(y+4,10)}${ring(y+16,5)}
 <path d="M29 ${y+26}v${L-44}M71 ${y+26}v${L-44}" stroke="#411b0e" opacity=".75"/>
 <rect x="34" y="${y+26}" width="32" height="${L-48}" rx="15" fill="#734018" stroke="#ffec9d" stroke-width="2"/>
 <rect x="37" y="${y+29}" width="26" height="${L-54}" rx="12" class="tsCore"/>
 <path d="M41 ${y+42}v${L-82}" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".23"/>
 <path d="M50 ${y+30}l10 10-10 10-10-10Z" stroke="#fde2a2" stroke-width="1.4" fill="${c}"/>
 <path d="M39 136q11-13 22 0M39 143q11-13 22 0" stroke="#e4bb78" fill="none" stroke-width="2.5"/>
 ${ring(156,10)}${ring(166,6)}
 <path d="M25 172L8 198V270L20 282H80L92 270V198L75 172Z" stroke="#442313" stroke-width="3" fill="url(#tsMetal)"/>
 <path d="M28 178H72L85 200V264L76 275H24L15 264V200Z" fill="#12343d" stroke="#ffdf90" stroke-width="2"/>
 <path d="M24 195L50 182 76 195M24 261l26 10 26-10" stroke="#dca95e" stroke-width="2" fill="none"/>
 ${[0,1].map(x=>[0,1].map(z=>'<circle cx="'+(20+x*60)+'" cy="'+(202+z*60)+'" r="3.4" stroke="#5a310d" fill="#f7cd7a"/>').join('')).join('')}
 <g class="tsBtn"><circle cx="50" cy="235" r="40" fill="#030914"/><circle cx="50" cy="228" r="41" stroke="#5e3d20" stroke-width="2" fill="url(#tsMetal)"/>
 <circle cx="50" cy="228" r="34.5" class="tsSeal" fill="url(#tsStone)" stroke="${c}" stroke-width="2"/>
 <path d="M24 218q18-28 50-5" fill="none" stroke="#fff7d3" stroke-width="2.5" opacity=".34"/>
 <g class="tsGlyph" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.1" transform="translate(50 228) scale(1.28)">${mark}</g></g>
 <path class="tsGlint" d="M5 138l3 12 7 2-7 2-3 12-2-12-7-2 7-2ZM89 91l3 9 7 2-7 2-3 9-2-9-7-2 7-2Z" fill="#fff9c9"/>
 </svg></button>`
}
export function mount(root,api){
 const patterns=calls(api.seed)
 let round=0,pos=0,misses=0,mode='watch',timers=[],destroyed=false
 root.innerHTML=`<style>${css}</style><div class="twSong"><div class="tsLead"><span class="tsRound"></span><span class="tsMsg" role="status"></span></div>
 <div class="tsCab">
 <svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
 <linearGradient id="tsMetal">${['#552609','#bb7428','#ffdc81','#ffd795','#a15822','#d08a32','#f9ce6d','#9c541d','#4a260e','#e5aa58'].map((v,j)=>'<stop offset="'+j/9+'" stop-color="'+v+'"/>').join('')}</linearGradient>
 <radialGradient id="tsStone" cx=".42" cy=".32" r=".7"><stop stop-color="#2a5260"/><stop offset=".7" stop-color="#072334"/><stop offset="1" stop-color="#040919"/></radialGradient>
 </defs></svg>
 ${seals.map((_,i)=>pipe(i)).join('')}</div>
 <div class="tsControls"><div class="tsSteps"></div><button type="button" class="tsAgain"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5v6h6M3.5 11a9 9 0 1 1 2 7"/></svg>Replay call</button></div></div>`
 const el=s=>root.querySelector('.ts'+s)
 const cab=el('Cab'),msg=el('Msg'),steps=el('Steps'),replay=el('Again')
 const keys=Array.from(root.querySelectorAll('.tsKey'))
 function after(ms,fn){timers.push(setTimeout(()=>{if(!destroyed)fn()},ms))}
 function clear(){timers.forEach(clearTimeout);timers=[];keys.forEach(k=>k.classList.remove('tsShine','tsGuide'))}
 function draw(index=-1){
  el('Round').textContent='Call '+(round+1)+' of 3'
  steps.innerHTML=patterns[round].map((k,i)=>{
   const show=i<pos||i===index
   return '<span class="tsDot'+(i===index?' active':'')+'" aria-label="'+(show?seals[k][0]:'Blank')+'">'+(show?icon(k):i+1)+'</span>'
  }).join('')
  cab.classList.toggle('tsAssist',misses>=2&&mode==='play')
  keys.forEach((k,i)=>k.classList.toggle('tsGuide',patterns[round][pos]===i))
 }
 function flash(i,duration){
  const key=keys[i]
  key.classList.add('tsShine')
  api.tone(i)
  after(duration,()=>key.classList.remove('tsShine'))
 }
 function play(){
  if(mode==='done'||mode==='between')return
  mode='watch';pos=0;clear();draw()
  msg.textContent='Watch the pipes light up.'
  const gap=misses?970:770
  function note(i){
   if(i===patterns[round].length){
    mode='play';msg.textContent=misses>=2?'Your turn! Follow the gold ring.':'Your turn! Repeat the call.'
    draw();return
   }
   const n=patterns[round][i]
   flash(n,gap-200);draw(i)
   after(gap,()=>note(i+1))
  }
  after(520,()=>note(0))
 }
 function press(i){
  if(mode!=='play')return
  if(patterns[round][pos]!==i){
   misses++;mode='retry';api.fx('error')
   msg.textContent=misses===1?'Listen again, a little slower.':'Watch again. I’ll show you how.'
   after(970,play);return
  }
  flash(i,290);pos++;draw()
  if(pos!==patterns[round].length)return
  mode=round===2?'done':'between'
  if(mode==='done'){
   msg.textContent='The pipes are singing!'
   api.solve()
  }else{
   msg.textContent='Perfect! Next call…'
   after(900,()=>{round++;misses=0;mode='watch';play()})
  }
 }
 keys.forEach((k,i)=>k.onclick=()=>press(i))
 replay.onclick=play
 play()
 return ()=>{destroyed=true;clear();keys.forEach(k=>k.onclick=null);replay.onclick=null}
}
