// The same seed always yields the same night sky, even on a second device.
const symbols=['stars','gulls','boats']
function counts(seed){
 let n=(Math.imul(seed,1664525)+1013904223)>>>0
 n=(n^(n>>>16))>>>0
 return [3+n%5,2+Math.floor(n/5)%4,1+Math.floor(n/20)%4]
}
const star='<path d="M0-11 3-3.6 11-3.5 4.7 1.5 6.6 9.2 0 4.9-6.6 9.2-4.7 1.5-11-3.5-3-3.6Z" fill="currentColor"/>'
const gull='<path d="M-16-5Q-6-7 0 .7Q7-7 16-5Q5-2 0 6Q-6-2-16-5Z" fill="currentColor" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>'
const boat='<path d="M-14 6H14L8 12H-8Z M-2-13V3H-13Z M1-9V3H11Z" fill="currentColor"/>'
const icons=[star,gull,boat]
const palette=['#ffdd73','#fffdf1','#ffe4b4']
const glyph=(i)=>'<svg viewBox="-18 -16 36 32" width="36" height="32" aria-hidden="true" style="color:'+palette[i]+'">'+icons[i]+'</svg>'
let sequence=0
export function clue(seed){
 const uid='twScope'+(++sequence)
 const [stars,gulls,boats]=counts(seed)
 const starsAt=[[113,87],[208,53],[93,124],[166,67],[182,119],[138,111],[215,100]]
 const birdsAt=[[69,161,-11],[278,147,12],[150,155,14],[211,172,-8],[107,181,-3]]
 const shade=(name,stops)=>'<linearGradient id="'+uid+name+'" '+(name==='brass'?'x1="0" y1="0" x2=".6" y2="1"':'x1="0" y1="0" x2="0" y2="1"')+'>'+stops.map((v,i)=>'<stop offset="'+i/(stops.length-1)+'" stop-color="'+v+'"/>').join('')+'</linearGradient>'
 const url=k=>'url(#'+uid+k+')'
 const water=Array.from({length:20},(_,i)=>{
  const y=211+i*5.37
  return '<path d="M-14 '+y+' '+Array.from({length:12},(_,j)=>'q8 '+(-1.3-(i*j%5))+' 16 0t16 0').join(' ')+'" fill="none" stroke="'+(i%2?'#8df5ec':'#174460')+'" stroke-opacity="'+(.1+i%4*.05)+'" stroke-width="'+(i%3+1)+'"/>'
 }).join('')
 const shipPos=[[[174,248]],[[99,233],[235,255]],[[81,232],[183,272],[250,236]],[[76,231],[149,262],[206,224],[261,256]]][boats-1]
 const skyObjects=starsAt.slice(0,stars).map(([x,y])=>'<g data-kind="star" transform="translate('+x+' '+y+')" color="'+palette[0]+'"><circle r="15" fill="#ffd355" opacity=".105"/>'+star+'</g>').join('')
 const birds=birdsAt.slice(0,gulls).map(([x,y,a])=>'<g data-kind="gull" transform="translate('+x+' '+y+') rotate('+a+')" color="'+palette[1]+'">'+gull+'</g>').join('')
 const sails=shipPos.map(([x,y])=>'<g data-kind="boat" transform="translate('+x+' '+y+')" stroke-linejoin="round"><ellipse cy="17" rx="26" ry="4" fill="#9effed" opacity=".55"/><path d="M-24 6H24L14 17H-15Z" fill="#451f22" stroke="#ffbb61" stroke-width="2"/><path d="M-2 6V-24" stroke="#462b27" stroke-width="2.5"/><path d="M-4-22L-21 2H-4ZM1-16V2H17Z" fill="#fff3cd" stroke="#d6a354" stroke-linejoin="round"/><path d="M-2-24L10-21-2-18Z" fill="#ff775d"/><path d="M-17 10H18" stroke="#ffb14d" stroke-width="2"/><path d="M-11 22L10 22M-7 26L5 26" stroke="#85fff4" opacity=".65"/></g>').join('')
 return `<div style="text-align:center;color:#fff0c9;font:700 1rem/1.35 var(--serif)"><svg style="display:block;margin:0 auto 8px;width:min(100%,40vh,370px);height:auto;min-width:min(100%,217px)" role="img" aria-label="Moonlit bay with ${stars} gold stars, ${gulls} white gulls and ${boats} sailboats" viewBox="0 0 360 360">
 <defs><clipPath id="${uid}crop"><circle cx="180" cy="180" r="154"/></clipPath>
 ${shade('sky',['#051128','#13306a','#3d638b','#ffbb79'])}
 ${shade('water',['#0d3750','#12758b','#114764','#06192e'])}
 ${shade('brass',['#d19544','#fff1a9','#a36835','#491e10','#d59847','#ffeab1','#75421b'])}
 <radialGradient id="${uid}fade"><stop offset=".69" stop-opacity="0"/><stop offset="1" stop-opacity=".48"/></radialGradient></defs>
 <circle cx="180" cy="180" r="176" fill="${url('brass')}" stroke="#ffdf9e" stroke-width="2"/>
 <circle cx="180" cy="180" r="165" fill="#061822" stroke="#613d20" stroke-width="4"/>
 <circle cx="180" cy="180" r="158" fill="none" stroke="#cfa158" stroke-width="4" stroke-dasharray="1 8.93"/>
 <g clip-path="${url('crop')}"><path d="M20 20H340V211H20Z" fill="${url('sky')}"/>
 <circle cx="253" cy="98" r="40" fill="#fbefbc" opacity=".08"/><circle cx="253" cy="98" r="31" fill="#ffdb99" opacity=".15"/>
 <path d="M260 77A24 24 0 1 0 276 111A22 22 0 0 1 260 77" fill="#ffefb6"/>
 <path d="M15 139Q33 118 48 131T88 137Q81 146 15 141M280 115Q305 104 324 111T356 124L326 131Z" fill="#a7d6f5" opacity=".16"/>
 <path d="M12 193L72 182L86 192L122 195L166 207L226 197L240 200L279 184L313 182L349 166V215H12Z" fill="#2f4466"/>
 <path d="M17 163L51 185L75 199L90 200L112 210H8ZM335 168L310 191L295 194L273 204L254 210H344Z" fill="#132b40"/>
 <path d="M18 208H342V345H18Z" fill="${url('water')}"/>
 ${water}
 ${Array.from({length:13},(_,i)=>'<rect x="'+(236-i%4*4)+'" y="'+(210+i*6)+'" width="'+(35+i%3*4)+'" height="2.4" rx="1" fill="#ffdc91" opacity="'+(.8-i*.05)+'"/>').join('')}
 <circle cx="180" cy="180" r="154" fill="${url('fade')}"/>
 ${skyObjects}${birds}${sails}
 </g><circle cx="180" cy="180" r="154" fill="none" stroke="#e2b260" stroke-width="2"/>
 ${Array.from({length:8},(_,i)=>'<g transform="rotate('+i*45+' 180 180)"><circle cx="180" cy="9" r="3.7" stroke="#784c21" fill="#f4ce81"/><path d="M178 11L182 7" stroke="#572a16" stroke-width="1.5"/></g>').join('')}
 </svg>Count the gold stars, white gulls and boats.</div>`
}
export function hints(seed){
 const [a,b,c]=counts(seed)
 return ['The telescope by the window has a view of the bay. What can you count there?',
 'Count five-pointed stars for the first wheel, gulls for the second, and whole boats for the last. Each boat has two sails.',
 'Turn the wheels to '+a+' · '+b+' · '+c+' from left to right, then tap Open.']
}
const css=`
.tw-lock{--shine:linear-gradient(155deg,#603014,#d8994a 17%,#ffe19a 30%,#95511f 50%,#a5682d 63%,#ffd77b 82%,#693514);display:grid;justify-items:center;gap:15px;text-align:center}
.tw-lock .tw-tip{font:700 1.05rem/1.3 var(--serif);color:#fff4dc;}
.tw-lock .tw-safe{position:relative;width:min(100%,500px);padding:22px 8%;border-radius:40px 40px 15px 15px;background:repeating-linear-gradient(to bottom,#160e0b80 0,#290f09 2px,#f9b75673 4px,transparent 6px,transparent 53px),repeating-linear-gradient(177deg,#3e130100 0,#e3a26b15 4px,#1d0c082d 5px,#5e342511 7px),linear-gradient(107deg,#311209,#81401e 17%,#99542d 36%,#471911 69%,#73351e);border:2px solid #bd8741;box-shadow:0 9px 16px #030e18a0,inset 0 4px 2px #ed9b4d80,inset 0 -10px 20px #170905d9;isolation:isolate}
.tw-safe .tw-band{position:absolute;z-index:-1;width:7.1%;top:0;bottom:0;left:4%;background:var(--shine);border:2px solid #6e3919;box-shadow:0 2px 4px #170f07,inset 1px 0 0 #ffe4a1,inset -1px 0 0 #ffe4a1;border-radius:18px 0 0 4px}
.tw-safe .tw-band+.tw-band{left:auto;right:4%;transform:scaleX(-1)}
.tw-safe .tw-band:after{content:"";display:block;height:100%;background:radial-gradient(circle at 50% 50%,#ffe3ac 0,#b27530 3px,#40240d 4px,transparent 5px) center /100% 25% repeat-y}
.tw-lock .tw-lockplate{display:flex;justify-content:center;gap:6%;width:100%;padding:14px 5%;background:radial-gradient(ellipse at 50% 0,#28515b,#071d26 69%);border:5px solid #c3924f;border-radius:28px 28px 16px 16px;box-shadow:0 0 0 2px #45200d,inset 0 0 0 2px #593012,inset 0 0 0 3px #e4ba74,0 5px 6px #180a04d9;outline:1px solid #ffe2ab}
.tw-lock .tw-cog{display:grid;grid-template-rows:32px 41px 48px 41px;justify-items:stretch;align-items:stretch;width:27%;max-width:80px}
.tw-lock .tw-cog svg{display:block;margin:auto;filter:drop-shadow(0 2px 1px #031419)}
.tw-lock .tw-cog button,.tw-lock .tw-open{padding:0;display:grid;align-items:center;justify-content:center;min-width:0;font:700 1em var(--serif);color:#fff3d0;transition:filter .1s}
.tw-lock .tw-turn{background:linear-gradient(#433321,#966337 30%,#624329 67%,#31241e);border:1px solid #cf9c57;border-radius:10px 10px 2px 2px}
.tw-lock .tw-turn:last-child{transform:rotate(180deg)}
.tw-lock .tw-tumbler{background:linear-gradient(#492817,#a57237 11%,#ffe2a1 39%,#fff0bf 49%,#e0b665 70%,#895124 90%,#321c0e);border-inline:2px solid #c99956;box-shadow:0 4px 8px #030807,0 -3px 5px #120901;overflow:hidden;position:relative;z-index:1}
.tw-lock .tw-tumbler b{font:700 2rem/1 var(--serif);color:#28160f;text-shadow:0 1px 0 #fff4cc}
.tw-lock .tw-cog button:active,.tw-lock .tw-open:active{filter:brightness(1.35)}
.tw-lock .tw-open{background:linear-gradient(#ffe2a1,#d5a258);color:#302015;min-height:45px;padding:5px 35px;border:2px solid #ffe8ac;border-radius:12px;box-shadow:0 3px 0 #825020;font:700 1.06rem var(--title);letter-spacing:.055em}
.tw-lock [role=status]{font-weight:900;color:#ffdaa0;line-height:1.2;font-size:1rem;min-height:1.3em}
.tw-lock .tw-action{display:grid;justify-items:center;gap:10px}
@media(max-height:520px) and (orientation:landscape){.tw-lock{grid-template-columns:minmax(270px,1.55fr) minmax(150px,1fr);gap:9px 16px;align-content:center;align-items:end}.tw-lock .tw-safe{grid-column:1;grid-row:1/3;padding:10px 12%;align-self:center}.tw-lock .tw-lockplate{padding:7px 6%}.tw-lock .tw-cog{grid-template-rows:29px 41px 44px 41px}.tw-lock .tw-action{align-self:start}.tw-lock .tw-tip{font-size:1rem}}
@media(max-width:390px){.tw-lock .tw-safe{padding:15px 12%}.tw-lock .tw-cog{width:28%}.tw-lock .tw-lockplate{gap:5%;padding-inline:5%}}
`
const arrow='<svg width="28" height="20" viewBox="0 0 28 20" aria-hidden="true"><path d="M5 14L14 6L23 14" fill="none" stroke="#ffecb9" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/></svg>'
export function mount(root,api){
 const answer=counts(api.seed),v=[0,0,0]
 let finished=false
 root.innerHTML='<style>'+css+'</style><div class="tw-lock"><div class="tw-tip">Match each wheel to what you count through the telescope.</div><div class="tw-safe"><i class="tw-band"></i><i class="tw-band"></i><div class="tw-lockplate">'+symbols.map((k,i)=>'<div class="tw-cog">'+glyph(i)+'<button class="tw-turn" data-wheel="'+i+'" data-turn="1" aria-label="More '+k+'">'+arrow+'</button><button class="tw-tumbler" data-wheel="'+i+'" data-turn="1" aria-label="0 '+k+', tap to increase"><b>0</b></button><button class="tw-turn" data-wheel="'+i+'" data-turn="-1" aria-label="Fewer '+k+'">'+arrow+'</button></div>').join('')+'</div></div><div class="tw-action"><button class="tw-open">Open</button><div role="status" aria-live="polite"></div></div></div>'
 const dials=root.querySelectorAll('.tw-tumbler'),status=root.querySelector('[role=status]')
 function use(e){
  if(finished)return
  const target=e.target.closest('button')
  if(!target)return
  if(target.classList.contains('tw-open')){
   if(v.every((n,i)=>n===answer[i])){finished=true;api.solve();return}
   api.fx('error');status.textContent='Still locked. Check the bay again.'
   root.querySelector('.tw-safe').animate?.([{transform:'translateX(-3px)'},{transform:'translateX(3px)'},{transform:'translateX(0)'}],{duration:160,iterations:2})
   return
  }
  const i=Number(target.dataset.wheel),d=Number(target.dataset.turn)
  if(!Number.isInteger(i)||!d)return
  v[i]=(v[i]+d+10)%10
  const digit=dials[i].querySelector('b')
  digit.textContent=String(v[i])
  digit.animate?.([{transform:'translateY('+d*70+'%)',opacity:.4},{transform:'translateY(0)',opacity:1}],145)
  dials[i].setAttribute('aria-label',v[i]+' '+symbols[i]+', tap to increase')
  api.fx('clink');status.textContent=''
 }
 root.addEventListener('click',use)
 return ()=>root.removeEventListener('click',use)
}
