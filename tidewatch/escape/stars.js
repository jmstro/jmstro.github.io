// Paths are stored as verified Euler walks. The player can take any valid walk.
const atlas=[
 ['Silverfin', [[56,208],[144,125],[217,64],[239,146],[277,212],[327,138],[323,282],[166,289]], [1,2,3,4,5,6,4,7,0,1,3]],
 ['The Night Sail', [[66,250],[121,315],[271,315],[334,250],[193,250],[193,66],[85,175],[310,172]], [5,6,4,0,1,2,3,4,7,5,4]],
 ['The Moon Moth', [[200,142],[98,99],[65,221],[120,306],[200,253],[280,306],[335,221],[302,99]], [0,1,2,3,4,5,6,7,0,2,4,6,0,4]]
]
function chart(seed){
 let a=seed>>>0
 const rand=n=>{ a=(Math.imul(a,1664525)+1013904223)>>>0;return Math.floor(a/4294967296*n) }
 const [name,points,route]=atlas[seed%atlas.length]
 const labels='ABCDEFGH'.split('')
 for(let i=7;i>0;i--){const j=rand(i+1);[labels[i],labels[j]]=[labels[j],labels[i]]}
 const mirror=rand(2)
 return {name,points:points.map(([x,y])=>[mirror?400-x:x,y]),route,labels}
}
export function hints(seed){
 const {route,labels}=chart(seed)
 const walk=route.map(i=>labels[i])
 return ['You can visit a star more than once. Only the lines must all be different.', 'Start on '+walk[0]+' and end on '+walk[walk.length-1]+'. Finish a loop before moving on.', 'Tap Reset. Then follow these stars in order. '+walk.join(' → ')+'.']
}
const range=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
function dial(){
 const sparkle='<path d="M0 -5L.95 -.85 4 0 .95 .85 0 5 -.95 .85 -4 0 -.95 -.85Z"/>'
 return `<defs>
  <radialGradient id="tsaNight" cx=".32" cy=".34" r=".79"><stop stop-color="#305a85"/><stop offset=".43" stop-color="#163363"/><stop offset=".72" stop-color="#191c4a"/><stop offset="1" stop-color="#030c25"/></radialGradient>
  <linearGradient id="tsaMetal" x2=".72" y2="1"><stop stop-color="#854414"/><stop offset=".17" stop-color="#fff2ad"/><stop offset=".37" stop-color="#c68134"/><stop offset=".50" stop-color="#faca73"/><stop offset=".72" stop-color="#794625"/><stop offset=".90" stop-color="#f0bc63"/><stop offset="1" stop-color="#814512"/></linearGradient>
  <radialGradient id="tsaVeil"><stop stop-color="#78c8ff" stop-opacity=".26"/><stop offset="1" stop-color="#4596e3" stop-opacity="0"/></radialGradient>
  <clipPath id="tsaCircle"><circle cx="200" cy="200" r="167"/></clipPath>
 </defs>
 <circle cx="200" cy="200" r="198" fill="url(#tsaMetal)" stroke="#ffd482"/>
 <circle cx="200" cy="200" r="192" fill="#0b262d" stroke="#5c3218" stroke-width="2"/>
 <circle cx="200" cy="200" r="169" fill="url(#tsaNight)" stroke="url(#tsaMetal)" stroke-width="5"/>
 <circle cx="200" cy="200" r="164" fill="none" stroke="#c29651" opacity=".75"/>
 <g transform="translate(200 200)">
 ${range(120,i=>'<path transform="rotate('+i*3+')" d="M0-189v'+(i%5?6:13)+'" stroke="'+(i%5?'#b4844e':'#ffde91')+'" stroke-width="'+(i%5?1.2:2.2)+'"/>')}
 ${range(12,i=>'<g transform="rotate('+i*30+') translate(0 -182)"><path d="M0 -12 7 0 0 13 -7 0Z" fill="url(#tsaMetal)" stroke="#fcd589"/><circle r="4" fill="#137880" stroke="#422425"/><circle cx="-1" cy="-1.4" r="1.6" fill="#bcffe5"/></g>')}
 </g>
 <g clip-path="url(#tsaCircle)">
 <ellipse cx="204" cy="191" rx="223" ry="58" transform="rotate(-43 204 191)" fill="url(#tsaVeil)"/>
 <g fill="none" stroke="#bfdcf8" stroke-width=".75" opacity=".24">
 ${range(7,i=>'<ellipse cx="200" cy="200" rx="'+(i*22+4)+'" ry="166" transform="rotate(-29 200 200)"/>')}
 ${range(5,i=>'<ellipse cx="200" cy="'+(62+69*i)+'" rx="185" ry="36" transform="rotate(-29 200 200)"/>')}
 <circle cx="200" cy="200" r="119" stroke-dasharray="2 5"/>
 </g>
 ${range(193,i=>{const a=i*2.39996,r=11.8*Math.sqrt(i);return '<circle cx="'+(200+Math.sin(a)*r).toFixed(1)+'" cy="'+(200+Math.cos(a)*r).toFixed(1)+'" r="'+(.53+.34*(i%4))+'" fill="'+(i%5?'#dbefff':'#ffc873')+'" opacity="'+(.33+i%7*.09)+'"/>'})}
 ${range(17,i=>'<g class="tsaFlick" style="animation-delay:-'+i*.29+'s" transform="translate('+(200+Math.cos(i*2.48)*(158-i*5))+' '+(200+Math.sin(i*2.48)*(158-i*5))+')" fill="#e2fbff">'+sparkle+'</g>')}
 </g>`
}
const style=`<style>
.tsaGrid{display:flex;align-items:center;justify-content:center;gap:clamp(16px,3vw,34px);text-align:center}
.tsaDial{position:relative;flex:none;aspect-ratio:1;width:min(56%,440px,58vh);border-radius:50%;background:#041427;box-shadow:0 6px 7px #0009,0 0 35px #369bd338}
.tsaDial svg{display:block;width:100%;height:100%}
.tsaDial .tsaDot{position:absolute;transform:translate(-50%,-50%);display:grid;place-items:center;width:max(16%,40px);aspect-ratio:1;border-radius:50%;font:900 clamp(14px,2.65vmin,22px) Nunito}
.tsaDot span{position:absolute;inset:15%;display:grid;place-items:center;background:radial-gradient(ellipse at 35% 25%,#fffde9,#ffd992 56%,#b67128 81%,#ffe49a);border-radius:50%;outline:1px solid #fdebab;box-shadow:0 0 0 3px #603511,0 0 0 4px #dfb053,0 0 18px #ffdb76af;color:#152743;text-shadow:0 1px #fff7;transition:.15s}
.tsaDot[data-done] span{background:#1c6973;color:#ddfffc;box-shadow:0 0 0 3px #092134,0 0 0 4px #6bf7ea;outline-color:#90eada}
.tsaDot[data-current] span{background:radial-gradient(circle at 37% 30%,#f2fff0,#6ff7de 55%,#189582);outline:2px solid #f5ffff;color:#05223b;box-shadow:0 0 0 4px #19aeb8,0 0 20px #49eafa;transform:scale(1.13)}
.tsaDot[data-current]:after{content:'';position:absolute;inset:0;border:1px solid #93fff4;border-radius:50%;animation:tsaGlow 1.8s ease-in-out infinite}
.tsaDot[data-next]:after{content:'';position:absolute;inset:1%;border:2px dashed #ffedba;border-radius:50%}
.tsaFlick{animation:tsaGlow 3.2s ease-in-out infinite}
@keyframes tsaGlow{0%,100%{opacity:.22}48%{opacity:1}}
.tsaHelp{font-size:1.03rem;max-width:255px;min-width:0;line-height:1.4}
.tsaHelp strong{display:block;font:700 clamp(17px,2.5vw,24px) var(--serif);color:#ffdc93}
.tsaHelp p{font:700 1rem/1.35 Nunito;margin:9px 0;color:#f4f3e8}
.tsaHelp output{display:block;font:900 1rem/1.25 Nunito;color:var(--teal);margin:8px 0;min-height:2.5em}
.tsaHelp output[data-warn]{color:#ffbc96}
.tsaProgress{display:flex;justify-content:center;gap:4px;margin:17px auto}
.tsaProgress i{width:11px;height:11px;background:#102638;border:1px solid #ae8652;transform:rotate(45deg) scale(.8)}
.tsaProgress i.on{background:#76ffeb;border-color:white;box-shadow:0 0 8px #53ead8}
.tsaControls{display:flex;gap:9px;justify-content:center}
.tsaControls button{display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;min-width:92px;padding:8px 10px;background:linear-gradient(#205061,#0c283b);border:1px solid #ad8a55;box-shadow:0 2px #021620,inset 0 1px #fff2;border-radius:10px;color:#ffe8bd;font-weight:900}
@media(max-width:590px) and (orientation:portrait){.tsaGrid{flex-direction:column;gap:14px}.tsaDial{width:min(96%,41vh)}.tsaHelp{max-width:310px}.tsaProgress{margin:9px 0}.tsaHelp output{min-height:1.25em}}
@media(max-height:520px) and (orientation:landscape){.tsaDial{width:min(46%,66vh,278px);min-width:225px}.tsaHelp p{margin:6px auto}.tsaProgress{margin:10px auto}.tsaHelp output{font-size:15px}.tsaHelp strong{font-size:18px}.tsaDot span{inset:17%}}
@media(prefers-reduced-motion:reduce){.tsaFlick,.tsaDot[data-current]:after{animation:none}}
</style>`
export function mount(root,api){
 const {points,labels,name,route}=chart(api.seed)
 const lines=route.slice(1).map((n,i)=>[route[i],n])
 const path=[],used=[]
 let done=false
 const segment=([a,b])=>'M'+points[a].join(' ')+'L'+points[b].join(' ')
 root.innerHTML=style+`<div class="tsaGrid"><div class="tsaDial">
 <svg aria-hidden="true" viewBox="0 0 400 400">${dial()}
 <g stroke-linecap="round" fill="none">
 ${lines.map(v=>'<path d="'+segment(v)+'" stroke="#091a3a" stroke-width="6"/><path d="'+segment(v)+'" stroke="#ffe5ac" stroke-width="3" stroke-dasharray="6 7"/>').join('')}
 <path class="tsaUnder" stroke="#00ffde" opacity=".35" stroke-width="12"/>
 <path class="tsaLit" stroke="#80fff1" stroke-width="5"/>
 <path class="tsaCore" stroke="#efffff" stroke-width="1.6"/>
 </g></svg>
 ${points.map(([x,y],i)=>'<button type="button" class="tsaDot" style="left:'+x/4+'%;top:'+y/4+'%" aria-label="Star '+labels[i]+'"><span>'+labels[i]+'</span></button>').join('')}
 </div><div class="tsaHelp"><strong>${name}</strong>
 <p>Tap the stars to light every dotted line in one trail. Use each line only once.</p>
 <div class="tsaProgress" aria-hidden="true">${range(lines.length,()=>'<i></i>')}</div>
 <output aria-live="polite"></output>
 <div class="tsaControls"><button type="button"><svg width="19" height="19" viewBox="0 0 20 20" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3L2 8l5 5 M3 8h9q7 0 5 9"/></svg>Undo</button><button type="button"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 8A7.5 7.5 0 1 1 4 15M2 3v6h6"/></svg>Reset</button></div></div></div>`
 const dots=[...root.querySelectorAll('.tsaDot')],progress=[...root.querySelectorAll('.tsaProgress i')]
 const out=root.querySelector('.tsaHelp output'),[undo,reset]=root.querySelectorAll('.tsaControls button')
 const current=()=>path[path.length-1]
 const edge=n=>lines.findIndex((l,i)=>!used.includes(i)&&l.includes(current())&&l.includes(n)&&n!==current())
 function paint(){
  const d=used.map(i=>segment(lines[i])).join('')
  root.querySelectorAll('.tsaUnder,.tsaLit,.tsaCore').forEach(e=>e.setAttribute('d',d))
  progress.forEach((e,i)=>e.classList.toggle('on',i<used.length))
  let open=false
  dots.forEach((b,i)=>{
   const next=edge(i)>=0
   if(next)open=true
   b.toggleAttribute('data-done',path.includes(i))
   b.toggleAttribute('data-current',current()===i)
   b.toggleAttribute('data-next',next)
   b.setAttribute('aria-label','Star '+labels[i]+(current()===i?', current':next?', connected':''))
  })
  reset.disabled=undo.disabled=done||!path.length
  out.removeAttribute('data-warn')
  out.textContent=done?'The stars shine as one!':!path.length?'Choose your first star.':open?used.length+' of '+lines.length+' lines lit.':'Dead end! Undo or reset.'
 }
 function tap(i){
  if(done)return
  if(path.length){
   const j=edge(i)
   if(j<0){
    api.fx('error')
    out.setAttribute('data-warn','')
    out.textContent=!dots.some(b=>b.hasAttribute('data-next'))?'Dead end! Undo or reset.':'Follow a dotted line from '+labels[current()]+'.'
    return
   }
   used.push(j)
  }
  path.push(i)
  done=lines.length===used.length
  paint()
  if(done)api.solve()
  else api.fx('spark')
 }
 dots.forEach((b,i)=>{b.onclick=()=>tap(i)})
 undo.onclick=()=>{if(done)return;path.pop();used.pop();api.fx('click');paint()}
 reset.onclick=()=>{if(done)return;used.length=path.length=0;api.fx('gear');paint()}
 paint()
 return ()=>{for(const el of [...dots,undo,reset])el.onclick=null}
}
