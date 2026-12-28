// One continuous gilt engraving. Each spine shows a different 100-unit strip.
const leather=[
 ['Red','#b4483e','#6b1923','#330d18'],
 ['Blue','#386caa','#1e4080','#0b1d43'],
 ['Green','#419873','#126552','#08322e'],
 ['Purple','#9660a6','#643f79','#331e46'],
 ['Brown','#b37943','#874625','#3e1d13']
]
function deal(seed){
 let n=(seed*91987)>>>0
 const mix=()=>{n=(Math.imul(1664525,n)+1013904223)>>>0;return n/4294967296}
 const shuffle=()=>{const a=[0,1,2,3,4];for(let j=4;j;j--){const k=Math.floor(mix()*(j+1));[a[k],a[j]]=[a[j],a[k]]}return a}
 const colors=shuffle()
 let ids
 for(let attempt=0;attempt<80;attempt++){
  ids=shuffle()
  if(ids.every((v,i)=>v!==i&&(!i||v!==ids[i-1]+1)))return {colors,ids}
 }
 return {colors,ids:[2,4,0,1,3]}
}
export function hints(seed){
 return ['Look across all five covers. Follow the broken lines of the waves and sails.','The tallest mast goes in the middle. The ship points right. A glowing diamond marks each matching pair.', 'Place these colors from left to right. '+deal(seed).colors.map(i=>leather[i][0]).join(', ')+'.']
}
const star=(x,y,r)=>'<path transform="translate('+x+' '+y+') scale('+r/10+')" d="M0 -12L2 -2 10 0 2 2 0 12 -2 2 -10 0 -2 -2Z" fill="#fff2a8"/>'
function etching(id){
 const sail='url(#'+id+'cloth)'
 return `<g fill="none" stroke-linejoin="round" stroke-linecap="round">
  <g stroke="#ffd780" opacity=".6">
   <circle cx="250" cy="214" r="150" stroke-width="1.6" stroke-dasharray="1 6"/>
   <path d="M52 245C68 132 137 67 250 63S430 150 453 238" stroke-width="2"/>
   <path d="M64 245C80 143 149 79 250 75S418 161 441 238"/>
   ${Array.from({length:21},(_,i)=>'<path transform="rotate('+(i*8-80)+' 250 244)" d="M250 51v'+(i%5?6:13)+'" stroke-width="2"/>').join('')}
  </g>
  <circle cx="376" cy="141" r="24" fill="#f6bc60"/>
  <circle cx="376" cy="141" r="29" stroke="#f6b663" stroke-width="2"/>
  <g stroke="#ffe8a6" stroke-width="2">${Array.from({length:16},(_,i)=>'<path transform="rotate('+(i*22.5)+' 376 141)" d="M376 107v-5"/>').join('')}</g>
  ${[[29,112,7],[58,150,9],[94,89,6],[156,123,5],[222,83,5],[283,104,7],[339,68,5],[469,159,7],[441,103,10],[386,79,4],[48,288,5]].map(s=>star(...s)).join('')}
  <g stroke="#ffe6a0" stroke-width="3"><path d="M25 188Q35 183 48 195Q51 185 66 182M81 124Q88 121 97 129Q101 120 111 119M421 188Q431 183 439 191Q447 181 456 185"/></g>
  <g stroke="#ffd481" stroke-width="3">
   <path d="M63 225 160 111 247 80 326 129 446 226M159 109 248 189 323 135" stroke-width="1.6"/>
   <path d="M160 117V247M249 61V249M324 133V249" stroke-width="5"/>
   <path d="M248 62q-22 -15 -55 0l15 4 -15 9q29 -12 55 0zM157 112q-16 -12 -42 -2l13 4 -13 8q23 -7 42 0Z" fill="#f9bb52" stroke-width="1.5"/>
   <g fill="${sail}" stroke="#fff0bb" stroke-width="2">
    <path d="M151 132Q107 164 71 221Q106 208 149 217Q129 180 151 132Z"/>
    <path d="M164 128Q207 128 218 116Q200 149 219 170L166 173Q152 149 164 128Z"/>
    <path d="M161 181Q196 182 218 176Q202 204 222 224Q186 211 162 222Q147 201 161 181Z"/>
    <path d="M231 94Q274 105 314 105Q296 131 309 149Q267 141 232 148Q215 123 231 94Z"/>
    <path d="M230 155Q270 147 311 158Q292 184 315 222Q268 208 229 222Q206 184 230 155Z"/>
    <path d="M332 152Q350 185 417 222Q371 211 330 225Q348 194 332 152Z"/>
   </g>
   <g opacity=".38" stroke="#94541e" stroke-width="1.8"><path d="M183 131Q174 151 182 169M176 185Q166 202 179 214M253 103Q237 124 249 144M246 154Q232 185 249 214M135 151Q113 180 115 211M343 175Q361 196 376 211"/></g>
   <g transform="translate(266 183)" fill="#97571f" stroke="none"><path d="M0 -27L5 -6 23 0 5 5 0 27 -5 5 -23 0 -5 -6Z"/><circle r="5.5" fill="#fff5ca"/></g>
   <path d="M74 220L118 227L130 242Q285 261 420 227L449 211Q422 268 366 277H156Q121 272 99 245Z" fill="#492623" stroke-width="4"/>
   <path d="M98 237Q247 281 422 236M124 254Q276 289 411 247" stroke-width="2.6"/>
   <path d="M81 222H132V237H91Z" fill="#e3a542"/><path d="M365 237L466 199" stroke-width="4"/>
   <path d="M144 231H160V245H144ZM250 227H292V246H250Z" fill="#663817"/>
  </g>
  <g fill="#ffce69">${Array.from({length:10},(_,i)=>'<circle cx="'+(146+i*26)+'" cy="'+(251+12*Math.sin(i*.34))+'" r="3.4"/>').join('')}</g>
  <path d="M-6 276Q34 283 60 258Q32 252 26 267Q45 216 99 264T181 275Q166 271 161 284Q181 249 230 278Q263 307 322 269T415 272Q435 283 446 268Q440 264 436 269Q450 246 468 264T505 277" stroke="#ffd476" stroke-width="5"/>
  <path d="M-4 288Q46 271 86 288T169 297T229 291T331 282T414 288T504 283M59 300Q94 296 125 308M315 301Q365 282 388 294" stroke="#ffe5a4" stroke-width="2.4"/>
 </g>`
}
function spine(k,c){
 const [name,lit,mid,dark]=leather[c],id='twBk'+k
 const edge='url(#'+id+'edge)',metal='url(#'+id+'metal)'
 return `<svg aria-hidden="true" viewBox="0 0 100 350" preserveAspectRatio="none">
 <defs>
 <linearGradient id="${id}edge"><stop stop-color="${dark}"/><stop offset=".08" stop-color="${mid}"/><stop offset=".22" stop-color="${lit}"/><stop offset=".54" stop-color="${mid}"/><stop offset=".88" stop-color="${dark}"/><stop offset="1" stop-color="${mid}"/></linearGradient>
 <linearGradient id="${id}metal"><stop stop-color="#5a2e12"/><stop offset=".22" stop-color="#fdd279"/><stop offset=".31" stop-color="#fff1b6"/><stop offset=".73" stop-color="#b97b37"/><stop offset=".92" stop-color="#72441e"/><stop offset="1" stop-color="#f9d18a"/></linearGradient>
 <linearGradient id="${id}cloth" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff9ca"/><stop offset=".54" stop-color="#ffdf8e"/><stop offset="1" stop-color="#c0833b"/></linearGradient>
 <pattern id="${id}grain" width="9" height="13" patternUnits="userSpaceOnUse"><path d="M0 7l3 -3 5 1M2 9l3 3 4 -2M1 1h3" opacity=".08" fill="none" stroke="#ffe3a2"/></pattern>
 </defs>
 <rect x="1" width="98" height="350" rx="7" fill="${edge}"/>
 <rect x="1" width="98" height="350" rx="7" fill="url(#${id}grain)"/>
 <path d="M8 9V340M92 9V340" stroke="#ffd37a" stroke-width=".9" stroke-dasharray="2,3" opacity=".68"/>
 ${[5,34,314,339].map(y=>`<path d="M2 ${y+5}H98" stroke="#140d11" stroke-width="6" opacity=".65"/><rect x="2" y="${y}" width="96" height="5" rx="2" fill="${metal}"/>`).join('')}
 ${[22,331].map(y=>`<path d="M12 ${y}q9 -11 18 0t17 0m6 0q9 -11 18 0t17 0" stroke="${metal}" stroke-width="1.8" fill="none"/>${star(50,y,7)}`).join('')}
 <g transform="translate(${-k*100},0)">${etching(id)}</g>
 <rect x="3" y="3" width="94" height="344" rx="5" stroke="${name==='Brown'?'#edd3af':'#fff9cf'}" fill="none" opacity=".15" stroke-width="2"/>
 </svg>`
}
export function mount(root,api){
 const {colors,ids}=deal(api.seed)
 let selected=null,done=false
 root.innerHTML=`<style>
 .tw-books{text-align:center;color:#ffefcb;font-weight:700}
 .tw-books p{margin:0 0 10px;font-size:1rem;line-height:1.3}
 .tw-shelf{position:relative;width:min(100%,530px,66vh);margin:0 auto;background:linear-gradient(#09101d,#2f1e17);padding:19px 9px 7px;border:2px solid #805538;box-shadow:inset 0 2px 13px 3px #000b,0 7px 11px #02070f85;border-radius:12px 12px 4px 4px}
 .tw-shelf:after{content:'';position:absolute;bottom:-5px;left:-1%;width:102%;height:15px;background:linear-gradient(#eab67c,#6f3e27 30%,#965934 36%,#301d1b 83%,#cb8b52);border-radius:4px}
 .tw-volumes{display:grid;grid-template-columns:repeat(5,1fr);aspect-ratio:10/7;isolation:isolate}
 .tw-volumes button{position:relative;padding:0;margin:0;display:block;min-width:0;min-height:44px;overflow:visible;transition:transform .18s,filter .18s;border-radius:7px}
 .tw-volumes button svg{display:block;height:100%;width:100%;position:absolute;inset:0;border-radius:7px;overflow:hidden}
 .tw-volumes button[aria-pressed=true]{transform:translateY(-12px);z-index:3;box-shadow:0 0 0 2px #fff0bf,0 0 16px #ffc250;filter:brightness(1.25)}
 .tw-volumes button:focus-visible{outline:3px solid #74fffc;z-index:4}
 .tw-volumes .tw-bound:before{content:'';position:absolute;z-index:5;right:-5px;top:4%;width:10px;height:10px;background:#79f7d8;box-shadow:0 0 10px 3px #1be7da,0 0 0 2px #254435;transform:rotate(45deg)}
 .tw-books output{display:block;margin:0 auto 9px;min-height:1.4em;font-size:.94rem;color:#99f3df}
 @media(max-height:520px) and (orientation:landscape){.tw-books{display:flex;align-items:center;justify-content:center;gap:20px}.tw-books .tw-shelf{flex:none;width:min(55%,76vh);margin:0}.tw-books p{font-size:.98rem}.tw-book-guide{width:min(34%,200px)}.tw-volumes{aspect-ratio:10/6.6}}
 </style><div class="tw-books"><div class="tw-book-guide"><p>Tap two books to swap them. Make one sailing ship.</p></div><div class="tw-shelf"><div class="tw-volumes" role="group" aria-label="Ship engraving"></div></div></div>`
 const shelf=root.querySelector('.tw-volumes')
 const status=document.createElement('output')
 status.setAttribute('aria-live','polite')
 root.querySelector('.tw-book-guide').append(status)
 const buttons=colors.map((c,k)=>{
  const b=document.createElement('button');b.type='button';b.innerHTML=spine(k,c)
  b.addEventListener('click',()=>choose(k));return b
 })
 const count=()=>ids.filter((x,i)=>ids[i+1]===x+1).length
 function paint(){
  ids.forEach((k,i)=>{
   const b=buttons[k],match=ids[i+1]===k+1
   if(shelf.children[i]!==b)shelf.insertBefore(b,shelf.children[i]||null)
   b.classList.toggle('tw-bound',match)
   b.setAttribute('aria-label',leather[colors[k]][0]+' book, position '+(i+1)+(match?', matches the next book':''))
   b.setAttribute('aria-pressed',String(k===selected))
  })
  status.textContent=done?'The ship is whole!':selected!==null?'Pick another book.':count()+'/4 edges joined'
 }
 function choose(k){
  if(done)return
  if(selected===null||selected===k){selected=selected===k?null:k;api.fx('tap');paint();return}
  const a=ids.indexOf(selected),b=ids.indexOf(k),before=count()
  const first=buttons[selected],second=buttons[k]
  const dx=first.getBoundingClientRect().x-second.getBoundingClientRect().x
  ids[a]=k;ids[b]=selected;selected=null;done=count()===4
  paint()
  if(!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches){
   ;[first,second].forEach((btn,i)=>btn.animate?.([{transform:'translateX('+(i?-dx:dx)+'px)'},{transform:'translateX(0)'}],{duration:230,easing:'ease-out'}))
  }
  api.fx(count()>before?'spark':'paper')
  if(done)api.solve()
 }
 paint()
}
