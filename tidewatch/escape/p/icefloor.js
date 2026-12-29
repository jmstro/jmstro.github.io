// The Puffin Slide. On slick ice you keep going until something stops you. Reach the fishing hole.
import {rng,css,ui,defs,drag} from '../kit.js'
const W=8,H=6,Z=60,PAD=28,VW=W*Z+PAD*2,VH=H*Z+PAD*2
const D=[[0,-1],[1,0],[0,1],[-1,0]],names=['up','right','down','left']
function slide(rocks,hole,at,d){
 let x=at%W,y=at/W|0
 for(;;){
  const a=x+D[d][0],b=y+D[d][1]
  if(a<0||b<0||a>=W||b>=H||rocks.has(b*W+a))return y*W+x
  x=a;y=b
  if(y*W+x===hole)return hole
 }
}
function search(rocks,hole,start){
 const from=new Map([[start,null]]),q=[start]
 for(let i=0;i<q.length;i++){const p=q[i];if(p===hole)continue;for(let d=0;d<4;d++){const n=slide(rocks,hole,p,d);if(!from.has(n)){from.set(n,[p,d]);q.push(n)}}}
 if(!from.has(hole))return null
 const path=[];for(let p=hole;from.get(p);p=from.get(p)[0])path.unshift(from.get(p)[1])
 // every place you can slide to must still have a way home, so nobody gets stuck
 const back=new Map(q.map(p=>[p,[]]));for(const p of q)if(p!==hole)for(let d=0;d<4;d++)back.get(slide(rocks,hole,p,d)).push(p)
 const ok=new Set([hole]),w=[hole];while(w.length)for(const p of back.get(w.pop()))if(!ok.has(p)){ok.add(p);w.push(p)}
 return {path,places:q.length,safe:ok.size===q.length}
}
const memo=new Map()
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*37+11);let best=null,score=-1
 for(let t=0;t<900;t++){
  const n=r.range(9,13),cells=r.shuffle([...Array(W*H).keys()]),rocks=new Set(cells.slice(0,n)),[start,hole]=cells.slice(n,n+2)
  const s=search(rocks,hole,start);if(!s)continue
  const l=s.path.length,v=(l>10?20-l:l)+(s.safe?3:0)+Math.min(s.places,20)/20
  if(v>score){score=v;best={rocks:[...rocks].sort((a,b)=>a-b),start,hole,path:s.path}}
  if(l>=8&&l<=10&&s.safe&&s.places>=14)break
 }
 memo.set(seed,best);return best
}
export const answer=seed=>plan(seed).path
export function hints(seed){
 const {path,hole,rocks}=plan(seed),say=path.map(d=>names[d]),last=path.at(-1)
 return ['The puffin only stops at a snow boulder or at the wooden edge. Look at the hole first and ask which boulder or edge lets you line up with it.',
 'Work backward: the last slide into the hole goes '+names[last]+'. To begin, slide '+say.slice(0,3).join(', then ')+'.',
 'Tap the round arrow to start over. Then slide '+say.join(', ')+'.']
}
const rock=(k,x,y)=>`<g transform="translate(${x} ${y})"><ellipse cx="3" cy="20" rx="27" ry="8" fill="#052848" opacity=".45"/>${[
 '<path d="M-25 14L-23-7-9-21 11-20 24-5 25 13 12 23-13 23Z" fill="url(#ifberg)" stroke="#0e3f6d" stroke-width="2" stroke-linejoin="round"/><path d="M-9-21-5 0-23-7M-5 0 11-20M-5 0 3 23M-5 0 25 13" stroke="#fff" stroke-opacity=".38" stroke-width="1.6" fill="none"/><path d="M-24-7Q-15-9-9-4T4-6 15-3 24-5L11-22-9-23Z" fill="#fff"/><path d="M-24-7Q-15-9-9-4T4-6 15-3 24-5L22-8Q12-7 4-10T-10-8-22-10Z" fill="#a9d8f4"/>',
 '<path d="M-22 18-26 1-15-15 2-24 18-14 26 4 20 19 2 24Z" fill="url(#ifberg)" stroke="#0e3f6d" stroke-width="2" stroke-linejoin="round"/><path d="M2-24-3 3-26 1M-3 3 18-14M-3 3 20 19M-3 3-22 18" stroke="#fff" stroke-opacity=".38" stroke-width="1.6" fill="none"/><path d="M-20-9Q-12-6-6-9T8-6 21-9L18-15 2-26-15-17Z" fill="#fff"/><path d="M-20-9Q-12-6-6-9T8-6 21-9L20-12Q12-10 6-10T-8-13-18-12Z" fill="#a9d8f4"/>',
 '<path d="M-24 17-20-11-4-6 1-24 15-14 25 12 14 22-10 23Z" fill="url(#ifberg)" stroke="#0e3f6d" stroke-width="2" stroke-linejoin="round"/><path d="M-4-6 0 10-24 17M0 10 15-14M0 10 14 22" stroke="#fff" stroke-opacity=".4" stroke-width="1.6" fill="none"/><path d="M-21-6Q-14-7-9-1T6-7 18-8L15-15 1-26-4-10-20-13Z" fill="#fff"/><path d="M-21-6Q-14-7-9-1T6-7 18-8L16-11Q8-10 2-8T-9-6-20-9Z" fill="#a9d8f4"/>'][k]}</g>`
const puffin=`<g class="if-body"><g transform="translate(0 6) scale(.86)"><path d="M-9 20q-9 2-12 10 6 1 9-1 1 4 4 5 5-6 5-13ZM9 20q9 2 12 10-6 1-9-1-1 4-4 5-5-6-5-13Z" fill="#ff8b2c" stroke="#9c4310" stroke-width="1.3"/>
<path d="M-6 18 0 32 6 18Z" fill="#10161f"/><path class="if-wl" d="M-13-8Q-31 0-29 19-20 17-11 8Z" fill="url(#ifcoat)" stroke="#5b7796" stroke-width="1.2"/><path class="if-wr" d="M13-8Q31 0 29 19 20 17 11 8Z" fill="url(#ifcoat)" stroke="#5b7796" stroke-width="1.2"/>
<ellipse cy="3" rx="16.5" ry="21" fill="url(#ifcoat)" stroke="#5b7796" stroke-width="1.2"/><path d="M-8-9Q-12 5-6 18" stroke="#7d9dbd" stroke-opacity=".6" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M-6-30 0-49 6-30Z" fill="#ff7a21" stroke="#7a3210" stroke-width="1.3" stroke-linejoin="round"/><path d="M-6-30-3.6-37.600h7.200L6-30Z" fill="#3c5f8d"/><path d="M-3.900-36.700-3-39.600h6l.9 2.900Z" fill="#ffd34f"/>
<circle cy="-21" r="12.500" fill="#141b26"/><path d="M-3-33Q-15-30-13.500-17-11-10-5-12-3-22-3-33ZM3-33Q15-30 13.500-17 11-10 5-12 3-22 3-33Z" fill="#f8fbff"/><circle cx="-8" cy="-23" r="2.900" fill="#141b26"/><circle cx="8" cy="-23" r="2.900" fill="#141b26"/><circle cx="-8.800" cy="-24" r="1" fill="#fff"/><circle cx="7.200" cy="-24" r="1" fill="#fff"/></g></g>`
export function mount(root,api){
 const p=plan(api.seed),rocks=new Set(p.rocks),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,pr=rng(api.seed+77)
 let at=p.start,log=[],busy=false,done=false,next=null,timer=0,face=2
 const X=c=>PAD+(c%W+.5)*Z,Y=c=>PAD+((c/W|0)+.5)*Z,hx=X(p.hole),hy=Y(p.hole)
 const cracks=Array.from({length:9},()=>{let x=PAD+pr.next()*W*Z,y=PAD+pr.next()*H*Z,a=pr.next()*6.28,s=`M${x.toFixed(0)} ${y.toFixed(0)}`;for(let i=0;i<4;i++){a+=pr.next()*1.4-.7;x+=Math.cos(a)*22;y+=Math.sin(a)*22;s+=`L${x.toFixed(0)} ${y.toFixed(0)}`}return s}).join('')
 root.innerHTML=`<style>${css}
 .if-board{position:relative;flex:none;width:min(56vw,72vh,580px);aspect-ratio:${VW}/${VH};touch-action:none;cursor:pointer;filter:drop-shadow(0 6px 10px #010d18b0)}
 .if-board svg{display:block;width:100%;height:100%}
 .if-puff{transition:transform .3s cubic-bezier(.3,.1,.5,1)}.if-body{transition:transform .13s,opacity .3s}
 .if-wl,.if-wr{transition:transform .2s;transform-origin:0 0}.if-go .if-wl{transform:rotate(9deg)}.if-go .if-wr{transform:rotate(-9deg)}
 .if-trail path{stroke-dasharray:var(--l);stroke-dashoffset:var(--l);animation:ifTrail .45s forwards}
 @keyframes ifTrail{to{stroke-dashoffset:0}}
 .if-hole .if-ring{animation:ifRing 2.6s infinite ease-out;transform-origin:0 0}@keyframes ifRing{0%{transform:scale(.35);opacity:.9}100%{transform:scale(1);opacity:0}}
 .if-splash{opacity:0}.if-won .if-splash{animation:ifSplash 1s forwards}@keyframes ifSplash{0%{opacity:0;transform:scale(.3)}30%{opacity:1}100%{opacity:1;transform:scale(1)}}
 .if-won .if-ice{filter:brightness(1.22) saturate(1.1)}.if-ice{transition:filter .5s}
 .if-pad{display:grid;grid-template-columns:repeat(3,58px);gap:8px}.if-pad .kt-key{height:52px}
 .if-pad .if-q{border-color:#7fa9b8;color:#cdebf3}
 @media(max-height:520px) and (orientation:landscape){.if-board{width:min(54vw,calc((100dvh - 112px)*${(VW/VH).toFixed(3)}))}.if-pad .kt-key{height:47px}}
 @media(orientation:portrait){.if-board{width:min(100%,54vh,620px)}.if-pad{grid-template-columns:repeat(3,72px)}.if-pad .kt-key{height:56px}}
 @media(prefers-reduced-motion:reduce){.if-puff,.if-body,.if-wl,.if-wr{transition:none}.if-trail path,.if-hole .if-ring,.if-won .if-splash{animation-duration:.01s;animation-iteration-count:1}}
 </style><div class="kt-wrap if-wrap"><div class="if-board" role="img" aria-label="An icy pond with boulders, a puffin and a fishing hole"><svg viewBox="0 0 ${VW} ${VH}">${defs('if')}
 <defs><linearGradient id="ifberg" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#cdefff"/><stop offset=".42" stop-color="#5aa9dc"/><stop offset="1" stop-color="#174d88"/></linearGradient><linearGradient id="ifcoat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#44566e"/><stop offset=".5" stop-color="#1c2634"/><stop offset="1" stop-color="#0b1119"/></linearGradient>
 <radialGradient id="ifpond" cx=".42" cy=".3" r=".85"><stop offset="0" stop-color="#d3f3ff"/><stop offset=".45" stop-color="#86cdec"/><stop offset="1" stop-color="#3482bd"/></radialGradient><radialGradient id="ifdeep"><stop offset="0" stop-color="#25d5d9"/><stop offset=".55" stop-color="#0b6f8c"/><stop offset="1" stop-color="#042b45"/></radialGradient></defs>
 <rect x="2" y="2" width="${VW-4}" height="${VH-4}" rx="15" fill="url(#ifwood)" stroke="#2b1409" stroke-width="3"/><path d="M14 9H${VW-14}M14 17H${VW-60}M${VW-14} ${VH-9}H60M${VW-20} ${VH-17}H14" stroke="#c98a52" stroke-opacity=".45" stroke-width="1.500"/><rect x="${PAD-6}" y="${PAD-6}" width="${W*Z+12}" height="${H*Z+12}" rx="9" fill="none" stroke="url(#ifbrass)" stroke-width="4"/>
 <g class="if-ice"><rect x="${PAD-3}" y="${PAD-3}" width="${W*Z+6}" height="${H*Z+6}" rx="7" fill="url(#ifpond)"/>
 <path d="M${PAD+20} ${PAD+130}L${PAD+190} ${PAD}H${PAD+260}L${PAD} ${PAD+205}V${PAD+145}ZM${PAD+230} ${PAD+H*Z}L${PAD+W*Z} ${PAD+150}V${PAD+185}L${PAD+285} ${PAD+H*Z}Z" fill="#fff" opacity=".17"/>
 <path d="${Array.from({length:W-1},(_,i)=>`M${PAD+(i+1)*Z} ${PAD}V${PAD+H*Z}`).join('')}${Array.from({length:H-1},(_,i)=>`M${PAD} ${PAD+(i+1)*Z}H${PAD+W*Z}`).join('')}" stroke="#f2fcff" stroke-opacity=".42" stroke-width="1.700" stroke-dasharray="3 5"/>
 <clipPath id="ifclip"><rect x="${PAD}" y="${PAD}" width="${W*Z}" height="${H*Z}" rx="6"/></clipPath><path clip-path="url(#ifclip)" d="${cracks}" fill="none" stroke="#f4fdff" stroke-opacity=".55" stroke-width="1.300"/><rect x="${PAD-3}" y="${PAD-3}" width="${W*Z+6}" height="${H*Z+6}" rx="7" fill="none" stroke="#0a3d6c" stroke-opacity=".5" stroke-width="5"/></g>
 ${[[15,15],[VW-15,15],[15,VH-15],[VW-15,VH-15]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="10" fill="url(#ifbrass)" stroke="#4e2a10" stroke-width="1.500"/><path d="M-5 4 5-4" stroke="#5a3515" stroke-width="2.200"/></g>`).join('')}
 <g class="if-trail" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity=".5"></g>
 <g class="if-hole" transform="translate(${hx} ${hy})"><circle r="28" fill="#fff"/><path d="M-27 6Q-29-20-6-27 16-31 26-11 31 12 12 25-14 32-27 6Z" fill="#eaf8ff" stroke="#6fb4dd" stroke-width="2"/><circle r="20.500" fill="url(#ifdeep)" stroke="#0a4a72" stroke-width="2.500"/><circle class="if-ring" r="18" fill="none" stroke="#b5fff8" stroke-width="2"/><path d="M-9 1Q-2-7 7-1L13-6 12 5 7 2Q-1 8-9 1Z" fill="#ffd77c" stroke="#a5611c" stroke-width="1.200"/><circle cx="-4.500" cy=".2" r="1.300" fill="#3c2410"/></g>
 ${p.rocks.map((c,i)=>rock((c+i)%3,X(c),Y(c))).join('')}
 <g class="if-puff"><ellipse cx="3" cy="7" rx="25" ry="23" fill="#0b3f6c" opacity=".28"/>${puffin}</g>
 <g class="if-splash" style="transform-origin:${hx}px ${hy}px"><circle cx="${hx}" cy="${hy}" r="34" fill="none" stroke="#e9ffff" stroke-width="4"/><circle cx="${hx}" cy="${hy}" r="44" fill="none" stroke="#7ff4e4" stroke-width="3" opacity=".7"/>${[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4+.3;return `<path transform="translate(${hx+Math.cos(a)*42} ${hy+Math.sin(a)*42})" d="M0-8Q6 0 0 6-6 0 0-8Z" fill="#dffcff" stroke="#3aa8c9"/>`}).join('')}<g transform="translate(${hx} ${hy}) rotate(-28)"><path d="M-17 2Q-4-13 12-2L23-11 22 9 12 4Q-2 14-17 2Z" fill="url(#ifbrass)" stroke="#80420f" stroke-width="2"/><circle cx="-9" cy="0" r="2.300" fill="#2c1808"/></g></g>
 </svg></div>
 <div class="kt-side"><p>The puffin slides until a <strong>boulder</strong> or the <strong>edge</strong> stops it. Get it into the <b>fishing hole</b>.</p>
 <div class="if-pad"><button class="kt-key if-q" data-go="undo" aria-label="Go back one slide">${ui.undo}</button><button class="kt-key" data-go="0" aria-label="Slide up">${ui.up}</button><button class="kt-key if-q" data-go="reset" aria-label="Start over">${ui.reset}</button><button class="kt-key" data-go="3" aria-label="Slide left">${ui.left}</button><button class="kt-key" data-go="2" aria-label="Slide down">${ui.down}</button><button class="kt-key" data-go="1" aria-label="Slide right">${ui.right}</button></div>
 <span class="kt-say" role="status">Swipe the ice or use the arrows.</span></div></div>`
 const wrap=root.querySelector('.if-wrap'),board=root.querySelector('.if-board'),puff=root.querySelector('.if-puff'),body=root.querySelector('.if-body'),say=root.querySelector('.kt-say'),trail=root.querySelector('.if-trail')
 const place=(ms=0)=>{puff.style.transitionDuration=ms+'ms';puff.style.transform=`translate(${X(at)}px,${Y(at)}px)`;body.style.transform=`rotate(${face*90}deg)`}
 const count=()=>{say.textContent=log.length?log.length+(log.length===1?' slide':' slides'):'Swipe the ice or use the arrows.'}
 const draw=()=>{trail.innerHTML=log.slice(-14).map((q,i,a)=>{const e=i+1<a.length?a[i+1][0]:at,l=Math.abs(X(e)-X(q[0]))+Math.abs(Y(e)-Y(q[0]));return `<path d="M${X(q[0])} ${Y(q[0])}L${X(e)} ${Y(e)}" style="--l:${l+1};${i===a.length-1?'':'animation:none;stroke-dashoffset:0;'}opacity:${(.25+.75*(i+1)/a.length).toFixed(2)}"/>`}).join('')}
 function go(d){
  if(done)return
  if(busy){next=d;return}
  const to=slide(rocks,p.hole,at,d);
  // turn the short way round
  let turn=(d-face)%4;if(turn>2)turn-=4;if(turn<-2)turn+=4;face+=turn
  if(to===at){body.style.transform=`rotate(${face*90}deg)`;api.fx('click');say.textContent='Something blocks the way '+names[d]+'.';return}
  const n=Math.abs(to%W-at%W)+Math.abs((to/W|0)-(at/W|0)),ms=calm?0:150+n*62
  log.push([at,face]);at=to;busy=true;wrap.dataset.busy='1';puff.classList.add('if-go');place(ms);draw();count();api.fx('whoosh')
  timer=setTimeout(()=>{busy=false;delete wrap.dataset.busy;puff.classList.remove('if-go')
   if(at===p.hole){done=true;body.style.transform=`rotate(${face*90}deg) scale(.2)`;body.style.opacity=0;wrap.classList.add('if-won');say.textContent='Splash! Fish for everyone, in '+log.length+' slides.';api.fx('water');timer=setTimeout(()=>api.solve(),calm?50:420);return}
   api.fx('tap');if(next!==null){const q=next;next=null;go(q)}},ms+30)
 }
 const press=e=>{const b=e.target.closest('[data-go]');if(!b||done)return
  const k=b.dataset.go
  if(k==='undo'){if(busy||!log.length)return;[at,face]=log.pop();place(160);draw();count();api.fx('paper')}
  else if(k==='reset'){if(busy)return;at=p.start;log=[];face=2;place(220);draw();count();api.fx('paper')}
  else go(+k)}
 const keys=e=>{const d=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(e.key);if(d>=0){e.preventDefault();go(d)}}
 let s0=null
 const off=drag(board,{start:(x,y)=>{s0=[x,y]},end:(x,y)=>{
  let dx=x-s0[0],dy=y-s0[1]
  if(Math.hypot(dx,dy)<16){const k=board.clientWidth/VW;dx=x-X(at)*k;dy=y-Y(at)*k;if(Math.hypot(dx,dy)<Z*k*.5)return}
  go(Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0))}})
 root.addEventListener('click',press);window.addEventListener('keydown',keys);place()
 return ()=>{clearTimeout(timer);off();root.removeEventListener('click',press);window.removeEventListener('keydown',keys)}
}
