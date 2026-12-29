// The ship in the bottle has shaken to pieces. Swap and turn twelve picture tiles until she sails again.
import {rng,drag,defs,css,ui} from '../kit.js'
const W=4,H=3,N=12,still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches
const name=i=>'ABC'[Math.floor(i/W)]+(i%W+1)
function plan(seed){
 const r=rng(seed*17+3)
 let at
 do at=r.shuffle(Array.from({length:N},(_,i)=>i));while(at.filter((v,i)=>v===i).length>1)
 const turn=at.map(()=>r.int(4))
 const look={flip:r.int(2),night:r.int(2),sail:r.int(4),hull:r.int(3),flag:r.int(3)}
 return {at,turn,look}
}
// Which tiles to swap, in order, and how often to tap each square afterwards.
function recipe(seed){
 const {at,turn}=plan(seed),a=[...at],t=[...turn],swaps=[]
 for(let i=0;i<N;i++)if(a[i]!==i){const j=a.indexOf(i);swaps.push([i,j]);[a[i],a[j]]=[a[j],a[i]];[t[i],t[j]]=[t[j],t[i]]}
 return {swaps,taps:t.map(q=>(4-q)%4)}
}
export const answer=recipe
export function hints(seed){
 const {swaps,taps}=recipe(seed),many=['','once','twice','three times']
 return ['Sort the tiles first. The sea and the hull go along the bottom, the big sails go in the middle, and the sky and mast tops go along the top.',
  'Each gold pin lights up when the two tiles beside it fit. Square '+name(swaps[0][0])+' needs the tile that starts in square '+name(swaps[0][1])+'.',
  'Reset first. Swap '+swaps.map(([a,b])=>name(a)+' with '+name(b)).join(', then ')+'. Now turn. Tap '+taps.map((k,i)=>k?name(i)+' '+many[k]:'').filter(Boolean).join(', ')+'.']
}
const star=(x,y,r,o=1)=>`<path transform="translate(${x} ${y}) scale(${r/10})" d="M0-12L2-2 10 0 2 2 0 12-2 2-10 0-2-2Z" fill="#fff6cf" opacity="${o}"/>`
const gull=(x,y,s,a=0)=>`<path transform="translate(${x} ${y}) rotate(${a}) scale(${s})" d="M-15-5Q-8-12 0-1 8-12 15-5 8-7 1 4 0 5-1 4-8-7-15-5Z" fill="#fffaf0" stroke="#24435c" stroke-width="1.3"/>`
function scene({night,sail,hull,flag}){
 const sky=night?['#122c5e','#2c5f9c','#8fc3d6']:['#3f7fb8','#f2a27e','#ffe0a0'],cloth=['#f8ecd0','#f8ecd0','#e8604d','#ffd98a'][sail],stripe=['','#d9493f','#fbeed2',''][sail],wood=['#8c4a26','#7b2b2a','#24576b'][hull],fl=['#e8493f','#23a596','#f0b73a'][flag]
 // one billowing sail: corners a (top left), width, height
 const S=(x,y,w,h,k=8)=>`<path d="M${x} ${y}Q${x+w/2} ${y+5} ${x+w} ${y}Q${x+w+k} ${y+h*.55} ${x+w+3} ${y+h}Q${x+w/2} ${y+h-9} ${x-4} ${y+h}Q${x+k*.7} ${y+h*.5} ${x} ${y}Z" fill="${cloth}" stroke="#4a2c1c" stroke-width="2.2"/>${stripe?`<path d="M${x+w*.3} ${y+3}Q${x+w*.38} ${y+h*.5} ${x+w*.28} ${y+h-6}M${x+w*.68} ${y+3}Q${x+w*.78} ${y+h*.5} ${x+w*.7} ${y+h-6}" stroke="${stripe}" stroke-width="${w*.13}" fill="none"/>`:''}<path d="M${x+w*.72} ${y+4}Q${x+w+k*.4} ${y+h*.5} ${x+w-4} ${y+h-4}L${x+w+3} ${y+h}Q${x+w+k} ${y+h*.55} ${x+w} ${y}Z" fill="#5b3a4a" opacity=".2"/><path d="M${x-5} ${y}H${x+w+5}" stroke="#5b3319" stroke-width="4.5" stroke-linecap="round"/>`
 const mast=(x,y,b)=>`<path d="M${x} ${y}V${b}" stroke="#4a2814" stroke-width="7"/><path d="M${x-1.4} ${y}V${b}" stroke="#c98a4b" stroke-width="2"/>`
 const pen=(x,y,l)=>`<path d="M${x} ${y}q${-l*.3} -7 ${-l*.55} 0t${-l*.45} 2l5 6-5 6q${l*.3} 4 ${l*.5} -1t${l*.5} -2Z" fill="${fl}" stroke="#3a1c14" stroke-width="1.6"/>`
 return `<linearGradient id="btsky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset=".55" stop-color="${sky[1]}"/><stop offset=".8" stop-color="${sky[2]}"/></linearGradient><linearGradient id="btsea" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5fd6cf"/><stop offset=".45" stop-color="#1f8fa3"/><stop offset="1" stop-color="#0a3b5c"/></linearGradient><linearGradient id="bthull" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d89a55"/><stop offset=".22" stop-color="${wood}"/><stop offset="1" stop-color="#2d150f"/></linearGradient>
 <g id="btscene"><rect width="400" height="300" fill="url(#btsky)"/>
 ${night?`<circle cx="50" cy="46" r="27" fill="#fff3c9"/><circle cx="42" cy="40" r="5" fill="#e4cf9a"/><circle cx="58" cy="54" r="7" fill="#e8d5a4"/><circle cx="59" cy="35" r="3.4" fill="#e4cf9a"/><circle cx="50" cy="46" r="36" fill="none" stroke="#fff3c9" stroke-opacity=".35" stroke-width="5"/>${star(112,22,6)+star(20,96,5)+star(272,20,6)+star(345,26,8)+star(382,66,5)+star(312,58,4)+star(150,60,4)}`
 :`<circle cx="50" cy="48" r="25" fill="#fff0b0"/><g stroke="#ffe08a" stroke-width="5" stroke-linecap="round">${Array.from({length:12},(_,i)=>`<path transform="rotate(${i*30} 50 48)" d="M50 15V6"/>`).join('')}</g>${gull(118,24,.9,-8)+gull(272,24,.8,10)}`}
 <path d="M288 84q4-17 22-13 9-17 27-8 17-6 23 8 18 1 16 15H292q-6 0-4-2Z" fill="#fff" opacity="${night?.5:.86}"/><path d="M2 128q3-13 17-10 8-12 21-5 13-3 16 8 11 1 10 9H4Z" fill="#fff" opacity="${night?.4:.8}"/>
 <path d="M308 212q3-26 20-32l6-12 24-3 13 11q20 5 29 21v18Z" fill="${night?'#33506a':'#6d8a5a'}" stroke="#1d3140" stroke-width="2"/><path d="M322 190q10 4 16-4m20 2q8 6 20 1" stroke="#1d3140" stroke-width="2" fill="none" opacity=".6"/>
 <path d="M342 168l5-57h18l5 57Z" fill="#fff4e2" stroke="#3a2330" stroke-width="2"/><path d="M345 141l1.5-15h19l1.4 15Z" fill="#e0523f"/><path d="M342 111h28" stroke="#3a2330" stroke-width="4"/><rect x="348" y="95" width="16" height="15" fill="#ffe68c" stroke="#3a2330" stroke-width="2"/><path d="M345 95q11-17 22 0Z" fill="#e0523f" stroke="#3a2330" stroke-width="2"/><path d="M346 101L286 92V112ZM366 101L400 94V110Z" fill="#fff3a8" opacity=".5"/>
 <path d="M0 208H400V300H0Z" fill="url(#btsea)"/><path d="M0 209H400" stroke="#d8fff4" stroke-width="3" opacity=".7"/>
 <g fill="none" stroke="#2c1a12" stroke-width="1.7" opacity=".9"><path d="M108 78L56 212M108 78L176 200M190 34L122 212M190 34L262 212M262 74L204 212M262 74L338 178M190 34L262 74M108 78L190 34M56 196L108 100"/></g>
 ${mast(110,72,215)+mast(190,30,215)+mast(262,70,215)}<path d="M286 214L344 176" stroke="#5b3319" stroke-width="7" stroke-linecap="round"/>
 ${pen(110,72,34)+pen(190,28,42)+pen(262,68,34)}
 ${S(86,96,46,38)+S(80,142,58,52)+S(166,52,46,40)+S(160,98,58,44)+S(154,148,70,50)+S(240,94,42,36)+S(234,138,54,52)}
 <path d="M276 100Q314 132 338 178 306 190 288 200 296 146 276 100Z" fill="${cloth}" stroke="#4a2c1c" stroke-width="2"/>
 <path d="M42 196L78 199V212H270Q300 210 322 193 314 246 274 256H104Q56 254 42 196Z" fill="url(#bthull)" stroke="#2b140c" stroke-width="3"/><path d="M46 211Q58 226 86 227H280Q304 224 316 209" fill="none" stroke="#ffd98a" stroke-width="4"/><path d="M56 234Q74 242 98 242H278" fill="none" stroke="#1a0c0a" stroke-width="2" opacity=".6"/>
 <g fill="#ffe59a" stroke="#2b140c" stroke-width="2">${[112,146,180,214,248].map(x=>`<circle cx="${x}" cy="237" r="5.5"/>`).join('')}<rect x="50" y="201" width="11" height="9" rx="2"/><rect x="65" y="202" width="10" height="9" rx="2"/></g>
 <path d="M0 254Q18 240 36 252T72 253 110 250 150 254 190 249 230 254 270 249 306 253 342 247 376 252 400 246V300H0Z" fill="#127c94" opacity=".93"/><path d="M0 254Q18 240 36 252T72 253 110 250 150 254 190 249 230 254 270 249 306 253 342 247 376 252 400 246" fill="none" stroke="#dcfff6" stroke-width="4"/>
 <path d="M0 278q20-11 40-1t40 0 40 1 40-2 40 1 40-1 40 1 40-2 40 1 40-1" fill="none" stroke="#7fe6dc" stroke-width="3" opacity=".8"/>
 <g transform="translate(46 280)"><path d="M-22 2Q-6-13 16-2L26-11 25 11 15 4Q-6 15-22 2Z" fill="#ffb347" stroke="#7a3413" stroke-width="2"/><circle cx="-11" cy="0" r="2.4" fill="#2b140c"/><path d="M-3-7q5 7 0 14" stroke="#fff0c8" stroke-width="3" fill="none"/></g>
 <path d="M129 296q-2-17 5-22-14-2-19-11 14-2 22 7 8-9 22-7-5 9-19 11 7 5 5 22Z" fill="#23506e" stroke="#bff4ee" stroke-width="2"/>
 <g transform="translate(246 281)"><path d="M0-14L4-4 14-4 6 2 9 12 0 6-9 12-6 2-14-4-4-4Z" fill="#f2705e" stroke="#7a2420" stroke-width="2" stroke-linejoin="round"/></g>
 <g transform="translate(350 278)" fill="none" stroke="#c9fff2" stroke-width="2.4"><circle r="7"/><circle cx="17" cy="-9" r="4.5"/><circle cx="-16" cy="6" r="4"/><circle cx="30" cy="6" r="3"/></g>
 </g>`
}
export function mount(root,api){
 const first=plan(api.seed),flip=first.look.flip
 let at,turn,done=false,held=null,over=-1
 root.innerHTML=`<style>${css}
 .bt-frame{position:relative;width:min(56vw,60vh*1.5,600px);flex:none;aspect-ratio:556/372;filter:drop-shadow(0 8px 10px #0008)}
 .bt-glass{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
 .bt-front{z-index:6}
 .bt-board{position:absolute;left:8.273%;top:7.258%;width:71.942%;height:80.645%;border-radius:3%;overflow:hidden;background:#06202e;z-index:2}
 .bt-t{position:absolute;width:25%;height:33.3334%;padding:0;touch-action:none;transition:left .26s,top .26s;z-index:1;cursor:grab}
 .bt-t i{display:block;position:absolute;inset:0;overflow:hidden;transition:transform .24s,border-radius .3s;border-radius:5%}
 .bt-t svg{display:block;width:100%;height:100%}
 .bt-t i:after{content:'';position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1.5px #06151fd0,inset 1.5px 2.5px 1px #ffffff55,inset -1.5px -2.5px 2px #0007;transition:opacity .5s}
 .bt-t.held{z-index:5;transition:none;filter:drop-shadow(0 7px 7px #000a) brightness(1.08)}.bt-t.held i{border-radius:7%}
 .bt-t.over i{filter:brightness(1.35)}
 .bt-t:focus-visible{outline:none;z-index:4}.bt-t:focus-visible i{box-shadow:0 0 0 3px #74fffc}
 .bt-pin{transition:opacity .3s,transform .3s;opacity:0;transform-box:fill-box;transform-origin:center;transform:scale(.3)}.bt-pin.on{opacity:1;transform:none}
 .bt-frame.done .bt-pin{opacity:0}.bt-frame.done .bt-t i:after{opacity:0}.bt-frame.done .bt-t i{border-radius:0}
 .bt-frame.done .bt-board{animation:btSail 4.5s ease-in-out infinite;box-shadow:0 0 40px #ffe39a88}
 .bt-shine{opacity:0}.bt-frame.done .bt-shine{animation:btShine 1.8s .2s ease-out}
 @keyframes btSail{50%{transform:translateY(1.2%) rotate(-.7deg) scale(1.02)}}
 @keyframes btShine{0%{opacity:0;transform:translateX(-60px)}35%{opacity:.75}100%{opacity:0;transform:translateX(330px)}}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.bt-frame{width:min(100%,600px)}}
 @media(max-height:520px) and (orientation:landscape){.bt-frame{width:min(54vw,calc((100dvh - 112px)*1.494))}}
 @media(prefers-reduced-motion:reduce){.bt-frame.done .bt-board,.bt-frame.done .bt-shine{animation:none}.bt-t,.bt-t i{transition:none}}
 </style><svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${scene(first.look)}</defs></svg>
 <div class="kt-wrap"><div class="bt-frame">
 <svg class="bt-glass" viewBox="0 0 556 372" aria-hidden="true">${defs('bt')}
  <path d="M18 372V346Q18 336 30 336H92Q106 336 112 348L118 360H362L368 348Q374 336 388 336H450Q462 336 462 346V372Z" fill="url(#btwood)" stroke="#2a130a" stroke-width="2.5"/><path d="M24 344H94M386 344H456M122 364H358" stroke="#d9995a" stroke-width="2" opacity=".7"/><path d="M64 342l3 8 8 3-8 3-3 8-3-8-8-3 8-3ZM416 342l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#f4c56e"/>
  <path d="M64 6H424Q462 6 474 44 482 84 498 96H520V246H498Q482 258 474 300 462 344 424 344H64Q12 344 12 290V60Q12 6 64 6Z" fill="#1d5a6b" fill-opacity=".55" stroke="#b9f2ea" stroke-width="4"/>
  <path d="M514 100h26q10 0 10 9v124q0 9-10 9h-26Z" fill="url(#btwood)" stroke="#3b1d0e" stroke-width="2.5"/><path d="M522 112v118M533 108v126" stroke="#d9a46a" stroke-width="2.4" stroke-dasharray="5 7"/><rect x="497" y="91" width="21" height="160" rx="8" fill="url(#btbrass)" stroke="#4a2810" stroke-width="2"/>
  <g font-family="Lora,serif" font-weight="700" font-size="21" fill="#d6fff6" text-anchor="middle">${['A','B','C'].map((c,i)=>`<text x="29" y="${84+i*100}">${c}</text>`).join('')}${[1,2,3,4].map((c,i)=>`<text x="${96+i*100+(i-1.5)*0}" y="341" font-size="19">${c}</text>`).join('')}</g></svg>
 <div class="bt-board" role="group" aria-label="Ship tiles. Tap to turn, drag to swap"></div>
 <svg class="bt-glass bt-front" viewBox="0 0 556 372" aria-hidden="true"><rect x="46" y="27" width="400" height="300" rx="11" fill="none" stroke="#c79a55" stroke-width="3.5"/><rect x="46" y="27" width="400" height="300" rx="11" fill="none" stroke="#fff0bd" stroke-width="1" />
  <g class="bt-pins"></g><path class="bt-shine" d="M70 28l46 0-76 298h-1V120Z" fill="#fff" opacity="0"/>
  <path d="M66 15H410Q444 15 458 46" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/><path d="M22 70Q20 120 21 190" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45"/><path d="M462 306Q452 330 420 335" fill="none" stroke="#9ff5ea" stroke-width="4" stroke-linecap="round" opacity=".7"/></svg>
 </div><div class="kt-side"><p>The ship in the bottle shook to pieces. <b>Drag</b> a tile to swap it. <b>Tap</b> a tile to turn it.</p><button class="kt-btn" data-reset>${ui.reset}Reset</button><span class="kt-say" role="status"></span></div></div>`
 const board=root.querySelector('.bt-board'),frame=root.querySelector('.bt-frame'),say=root.querySelector('.kt-say'),pins=root.querySelector('.bt-pins')
 const tiles=Array.from({length:N},(_,k)=>{
  const b=document.createElement('button'),x=k%W*100,y=Math.floor(k/W)*100;b.type='button';b.className='bt-t';b.dataset.k=k
  b.innerHTML=`<i><svg viewBox="${x} ${y} 100 100" aria-hidden="true"><use href="#btscene"${flip?' transform="translate(400 0) scale(-1 1)"':''}/></svg></i>`;board.append(b);return b})
 const spin=Array(N).fill(0) // shown angle, so a turn never runs backwards
 const edges=[];for(let i=0;i<N;i++){if(i%W<W-1)edges.push([i,i+1,46+(i%W+1)*100,77+Math.floor(i/W)*100]);if(i<N-W)edges.push([i,i+W,96+i%W*100,27+(Math.floor(i/W)+1)*100])}
 pins.innerHTML=edges.map(([,,x,y])=>`<g transform="translate(${x} ${y})"><g class="bt-pin"><path d="M0-10L10 0 0 10-10 0Z" fill="#7a4a1c" stroke="#2a1408" stroke-width="1.5"/><path d="M0-7L7 0 0 7-7 0Z" fill="#ffe08a"/><path d="M0-4.500L4.500 0 0 1Z" fill="#fff"/></g></g>`).join('')
 const pinEls=[...pins.querySelectorAll('.bt-pin')]
 const fits=([i,j])=>at[j]-at[i]===j-i&&!turn[i]&&!turn[j]&&(j-i>1||Math.floor(at[i]/W)===Math.floor(at[j]/W))
 function paint(){
  at.forEach((k,i)=>{const b=tiles[k];b.style.left=i%W*25+'%';b.style.top=Math.floor(i/W)*33.3334+'%';b.firstChild.style.transform=`rotate(${spin[k]*90}deg)`;b.setAttribute('aria-label','Tile in square '+name(i)+(turn[i]?', turned':', upright'))})
  let n=0;edges.forEach((e,q)=>{const ok=fits(e);n+=ok;pinEls[q].classList.toggle('on',ok)})
  if(!done)say.textContent=n?n+' of '+edges.length+' seams fit':''
 }
 function begin(){({at,turn}=plan(api.seed));at=[...at];turn=[...turn];at.forEach((k,i)=>spin[k]=turn[i]);held=null;paint()}
 function check(){
  if(done||at.some((v,i)=>v!==i)||turn.some(Boolean))return
  done=true;say.textContent='She sails again!';frame.classList.add('done');api.fx('magic');api.solve()
 }
 const rotate=i=>{turn[i]=(turn[i]+1)%4;spin[at[i]]++;api.fx('click');paint();check()}
 const swap=(i,j)=>{[at[i],at[j]]=[at[j],at[i]];[turn[i],turn[j]]=[turn[j],turn[i]];api.fx('paper');paint();check()}
 const cell=(x,y)=>{const w=board.clientWidth/W,h=board.clientHeight/H,c=Math.floor(x/w),r=Math.floor(y/h);return c<0||r<0||c>=W||r>=H?-1:r*W+c}
 const mark=i=>{if(i===over)return;if(over>=0)tiles[at[over]].classList.remove('over');over=i;if(i>=0)tiles[at[i]].classList.add('over')}
 const off=drag(board,{
  start(x,y){if(done)return false;const i=cell(x,y);if(i<0)return false;held={i,x,y,moved:false}},
  move(x,y){if(!held)return;const dx=x-held.x,dy=y-held.y,b=tiles[at[held.i]];if(!held.moved&&Math.hypot(dx,dy)<9)return;if(!held.moved){held.moved=true;b.classList.add('held');api.fx('tap')}b.style.transform=`translate(${dx}px,${dy}px) scale(1.06)`;const j=cell(x,y);mark(j===held.i?-1:j)},
  end(x,y){if(!held)return;const {i,moved}=held,b=tiles[at[i]],j=cell(x,y);held=null;mark(-1);b.classList.remove('held');b.style.transform='';if(!moved)rotate(i);else if(j>=0&&j!==i)swap(i,j);else paint()}
 })
 const key=e=>{
  const b=e.target.closest?.('.bt-t');if(!b||done)return
  const i=at.indexOf(+b.dataset.k);if(e.key==='Enter'||e.key===' '){e.preventDefault();rotate(i);return}
  const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-W,ArrowDown:W}[e.key];if(!d)return;e.preventDefault()
  const j=i+d;if(j<0||j>=N||(Math.abs(d)===1&&Math.floor(j/W)!==Math.floor(i/W)))return;swap(i,j)
 }
 const reset=e=>{if(e.target.closest('[data-reset]')&&!done){api.fx('whoosh');begin()}}
 board.addEventListener('keydown',key);root.addEventListener('click',reset);begin()
 return ()=>{off();board.removeEventListener('keydown',key);root.removeEventListener('click',reset)}
}
