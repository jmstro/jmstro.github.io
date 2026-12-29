// The unfinished quilt. Six cloth pieces fill every open square. Tap to turn, drag to place.
import {rng,css,ui,defs,drag} from '../kit.js'
const W=6,H=5
export const turn=(cells,r)=>{let c=cells;for(let i=0;i<(r%4+4)%4;i++)c=c.map(([x,y])=>[-y,x]);const a=Math.min(...c.map(p=>p[0])),b=Math.min(...c.map(p=>p[1]));return c.map(([x,y])=>[x-a,y-b])}
const size=c=>[Math.max(...c.map(p=>p[0]))+1,Math.max(...c.map(p=>p[1]))+1]
const sig=c=>[0,1,2,3].map(r=>turn(c,r).map(p=>p.join('')).sort().join()).sort()[0]
function split(r){
 for(;;){
  const sewn=r.pick([3,4]),grid=Array(W*H).fill(-1),spots=r.shuffle(Array.from({length:W*H},(_,i)=>i)).slice(0,sewn)
  // sewn squares never touch each other, so they do not wall off a corner
  if(spots.some((a,i)=>spots.some((b,j)=>i<j&&Math.abs(a%W-b%W)<2&&Math.abs((a/W|0)-(b/W|0))<2)))continue
  spots.forEach(i=>grid[i]=9)
  const near=i=>[i%W?i-1:-1,i%W<W-1?i+1:-1,i-W,i+W].filter(q=>q>=0&&q<W*H),open=i=>near(i).filter(q=>grid[q]<0).length
  const sizes=r.shuffle(sewn===4?[5,5,4,4,4,4]:[5,5,5,4,4,4]),pieces=[],seen={};let ok=true
  for(let k=0;k<6&&ok;k++){
   const free=grid.map((v,i)=>v<0?i:-1).filter(i=>i>=0),low=Math.min(...free.map(open)),first=r.pick(free.filter(i=>open(i)===low)),mine=[first];grid[first]=k
   while(mine.length<sizes[k]){
    const edge=[...new Set(mine.flatMap(near))].filter(q=>grid[q]<0);if(!edge.length){ok=false;break}
    const best=r.next()<.6?edge.filter(q=>open(q)===Math.min(...edge.map(open))):edge,q=r.pick(best);grid[q]=k;mine.push(q)
   }
   if(!ok)break
   const c=mine.map(i=>[i%W,i/W|0]),x=Math.min(...c.map(p=>p[0])),y=Math.min(...c.map(p=>p[1])),shape=c.map(p=>[p[0]-x,p[1]-y]),[w,h]=size(shape),s=sig(shape)
   if(w>3||h>3||w<2||h<2||(seen[s]=(seen[s]||0)+1)>2){ok=false;break}
   pieces.push({x,y,shape})
  }
  if(ok)return {spots,pieces}
 }
}
function plan(seed){
 const r=rng(seed*83+41),{spots,pieces}=split(r)
 return {spots,pieces:r.shuffle(pieces).map(p=>{const off=r.int(4);return {...p,need:(4-off)%4,base:turn(p.shape,off)}})}
}
const cache={};const deal=seed=>cache[seed]??=plan(seed)
export const answer=seed=>deal(seed).pieces
const CLOTH=[
 {n:'Red with dots',a:'#e0564a',b:'#a92b2f',p:'<circle cx="17" cy="17" r="6.5" fill="#fff0d2"/><circle cx="42" cy="42" r="6.5" fill="#fff0d2"/>'},
 {n:'Blue with stars',a:'#4076c2',b:'#1f4485',p:'<path d="M25 6 29.5 19.5 43 24 29.5 28.5 25 42 20.5 28.5 7 24 20.5 19.500Z" fill="#ffe39a"/>'},
 {n:'Yellow plaid',a:'#f7c95a',b:'#d9952f',p:'<path d="M12 0V50M37 0V50M0 12H50M0 37H50" stroke="#b3541e" stroke-width="7" opacity=".5"/><path d="M12 0V50M0 37H50" stroke="#fff6da" stroke-width="2"/>'},
 {n:'Green with snowflakes',a:'#4fa878',b:'#256b4a',p:'<path d="M25 7V43M9 16 41 34M9 34 41 16M20 11 25 16 30 11M20 39 25 34 30 39" stroke="#f3fff4" stroke-width="3" fill="none" stroke-linecap="round"/>'},
 {n:'Purple with stripes',a:'#a06cc9',b:'#653b91',p:'<path d="M-6 31 31-6M-6 56 56-6M19 56 56 19" stroke="#f3dcff" stroke-width="6.5"/>'},
 {n:'Pink with hearts',a:'#f3a1ae',b:'#cf6079',p:'<path d="M25 39C2 24 11 9 25 19 39 9 48 24 25 39Z" fill="#fff4ee"/>'}]
export function hints(seed){
 const {pieces}=deal(seed),tell=(p,i)=>{const rows={};p.shape.forEach(([x,y])=>(rows[p.y+y+1]??=[]).push(p.x+x+1));const list=a=>a.sort().join(', ');return CLOTH[i].n+': '+(p.need?p.need+(p.need===1?' tap':' taps'):'no taps')+'. '+Object.entries(rows).map(([y,a])=>'Row '+y+(a.length>1?' squares ':' square ')+list(a)).join(', ')}
 const c=pieces.map((p,i)=>[p.shape.reduce((n,[x,y])=>n+(p.x+x===0||p.x+x===W-1)+(p.y+y===0||p.y+y===H-1),0),i]).sort((a,b)=>b[0]-a[0])[0][1]
 return ['Start in a corner or beside a square that is already sewn. Few pieces fit there. Leave no single square alone.',
  'One piece to start with, from a fresh reset. '+tell(pieces[c],c)+'. Rows count from the top, squares from the left.',
  'Reset first. Tap each piece to turn it, then drag it to these squares. Rows count from the top, squares from the left. '+pieces.map(tell).join('. ')+'.']
}
// outline of a patch, set in by m, with round corners
function outline(cells,m,rad){
 const has=(x,y)=>cells.some(c=>c[0]===x&&c[1]===y),next={}
 for(const [x,y] of cells){if(!has(x,y-1))next[x+','+y+',1,0']=[x+1,y,1,0];if(!has(x+1,y))next[(x+1)+','+y+',0,1']=[x+1,y+1,0,1];if(!has(x,y+1))next[(x+1)+','+(y+1)+',-1,0']=[x,y+1,-1,0];if(!has(x-1,y))next[x+','+(y+1)+',0,-1']=[x,y,0,-1]}
 const start=Object.keys(next)[0],V=[];let k=start
 do{const [x,y,dx,dy]=next[k];let q=null;for(const [a,b] of [[-dy,dx],[dx,dy],[dy,-dx]]){const t=x+','+y+','+a+','+b;if(next[t]){q=t;if(a!==dx||b!==dy)V.push([x*100+m*(-dy-b),y*100+m*(dx+a),dx,dy,a,b]);break}}k=q}while(k!==start)
 return V.map(([x,y,dx,dy,a,b],i)=>`${i?'L':'M'}${x-dx*rad} ${y-dy*rad}Q${x} ${y} ${x+a*rad} ${y+b*rad}`).join('')+'Z'
}
const cloth=(p,i)=>{
 const [w,h]=size(p.base),o=outline(p.base,3,13),has=(x,y)=>p.base.some(c=>c[0]===x&&c[1]===y)
 const seams=p.base.map(([x,y])=>(has(x+1,y)?`M${x*100+100} ${y*100+10}v80`:'')+(has(x,y+1)?`M${x*100+10} ${y*100+100}h80`:'')).join('')
 return `<svg viewBox="0 0 ${w*100} ${h*100}" aria-hidden="true"><path d="${o}" fill="#1b0d08" opacity=".4" transform="translate(3 7)"/><g class="qu-cloth"><path class="qu-hit" d="${o}" fill="url(#qu${i})"/><path d="${o}" fill="url(#qp${i})"/><path d="${seams}" stroke="#000" stroke-width="7" opacity=".13" stroke-linecap="round"/><path d="${seams}" stroke="#fff" stroke-width="2" opacity=".4" stroke-dasharray="7 7"/>
 <path d="${o}" fill="none" stroke="${CLOTH[i].b}" stroke-width="4"/><path d="${outline(p.base,8,10)}" fill="none" stroke="#fff" stroke-width="3" opacity=".3"/><path d="${outline(p.base,14,8)}" fill="none" stroke="#fffbe8" stroke-width="3.4" stroke-dasharray="11 8" stroke-linecap="round"/></g></svg>`
}
export function mount(root,api){
 const {spots,pieces}=deal(api.seed),n=pieces.length
 let rot=Array(n).fill(0),pos=Array(n).fill(null),held=-1,done=false,timer,u=40,lift=null
 root.innerHTML=`<style>${css}
 .qu-stage{position:relative}
 .qu-frame{flex:none;width:min(50vw,calc((100dvh - 250px)*1.2),440px);padding:12px;background:linear-gradient(120deg,#a9683a,#6b3a1e 30%,#b87a45 55%,#5b2f17 80%,#9c6034)}
 .qu-frame:before,.qu-frame:after{content:'';position:absolute;width:15px;height:15px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff1bd,#b47631 60%,#5a3413);top:-4px;box-shadow:0 2px 3px #0008}.qu-frame:before{left:-4px}.qu-frame:after{right:-4px}.qu-frame{position:relative}
 .qu-board{position:relative;aspect-ratio:6/5;border-radius:5px;background:#f6ead0;box-shadow:inset 0 2px 10px #7a4b1c99;touch-action:none}
 .qu-board>svg{position:absolute;inset:0;width:100%;height:100%}
 .qu-glow rect{opacity:0;transition:opacity .12s}.qu-glow .on{opacity:.75}
 .qu-tray{display:grid;grid-template-columns:repeat(3,var(--slot));gap:6px;padding:9px;border-radius:14px;background:repeating-linear-gradient(90deg,#b98348 0 9px,#a06c37 9px 18px);box-shadow:inset 0 0 0 3px #6b3a1e,inset 0 3px 16px #2a1206cc,0 3px 7px #0007}
 .qu-tray div{width:var(--slot);height:var(--slot);border-radius:10px;background:#2a120655;box-shadow:inset 0 2px 6px #1a0a0399}
 .qu-stage{--slot:min(98px,12vh)}
 .qu-piece{position:absolute;pointer-events:none;z-index:2;transition:left .2s,top .2s,width .2s,height .2s;outline:none}
 .qu-piece svg{position:absolute;left:50%;top:50%;overflow:visible;transition:transform .22s cubic-bezier(.3,.8,.4,1.15),width .2s,height .2s}
 .qu-piece .qu-hit{pointer-events:auto;cursor:grab}
 .qu-piece.lift{transition:none;z-index:9;filter:drop-shadow(0 12px 9px #0008)}.qu-piece.lift svg{transition:none}
 .qu-piece.held svg,.qu-piece:focus-visible svg{filter:drop-shadow(0 0 5px #7dfff0) drop-shadow(0 0 2px #fff)}
 .qu-side{max-width:345px}
 .qu-won .qu-frame{box-shadow:0 0 0 3px #62ebda,0 0 34px #4dffc088}.qu-won .qu-cloth{animation:quShine .9s}@keyframes quShine{40%{filter:brightness(1.4)}}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.qu-frame{width:min(100%,46vh,560px)}.qu-stage{--slot:min(27vw,13.5vh,150px)}.qu-side{max-width:520px}.qu-stage{gap:12px}}
 @media(max-height:520px) and (orientation:landscape){.qu-frame{width:min(47vw,calc((100dvh - 124px)*1.2));padding:8px}.qu-stage{--slot:min(83px,calc((100dvh - 226px)/2));gap:18px}.qu-tray{gap:5px;padding:6px}.qu-side{gap:7px;max-width:min(43vw,310px)}.qu-side p{font-size:15px}.qu-foot{flex-wrap:nowrap;align-items:center}.qu-side .kt-say{min-height:0}.qu-side .kt-btn{min-height:38px}}
 @media(prefers-reduced-motion:reduce){.qu-piece,.qu-piece svg{transition:none}.qu-won .qu-cloth{animation:none}}
 </style><div class="kt-wrap qu-stage"><svg width="0" height="0" style="position:absolute" aria-hidden="true">${defs('qk')}<defs>${CLOTH.map((c,i)=>`<linearGradient id="qu${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.a}"/><stop offset="1" stop-color="${c.b}"/></linearGradient><pattern id="qp${i}" width="50" height="50" patternUnits="userSpaceOnUse">${c.p}</pattern>`).join('')}<radialGradient id="qupuff" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e3cda2"/></radialGradient></defs></svg>
 <div class="kt-panel qu-frame"><div class="qu-board"><svg viewBox="0 0 600 500" aria-hidden="true">${Array.from({length:30},(_,i)=>`<rect x="${i%W*100+3}" y="${(i/W|0)*100+3}" width="94" height="94" rx="13" fill="url(#qupuff)"/>`).join('')}<path d="${Array.from({length:5},(_,i)=>`M${i*100+100} 4V496`).join('')}${Array.from({length:4},(_,i)=>`M4 ${i*100+100}H596`).join('')}" stroke="#a88350" stroke-width="3" stroke-dasharray="9 8" stroke-linecap="round"/>
 ${spots.map(i=>`<g transform="translate(${i%W*100+50} ${(i/W|0)*100+50})"><rect x="-47" y="-47" width="94" height="94" rx="9" fill="#2a8f8a" stroke="#11575a" stroke-width="4"/><path d="M-47-47H0V0H-47ZM0 0H47V47H0Z" fill="#fff" opacity=".13"/><path d="M0-36 9-9 36 0 9 9 0 36-9 9-36 0-9-9Z" fill="#fff3d2" stroke="#d9a848" stroke-width="3" stroke-linejoin="round"/><path d="M0-36V36M-36 0H36" stroke="#d9a848" stroke-width="2"/><circle r="8" fill="#d8504a" stroke="#fff3d2" stroke-width="2.5"/><rect x="-39" y="-39" width="78" height="78" rx="5" fill="none" stroke="#fffbe8" stroke-width="3" stroke-dasharray="9 7" stroke-linecap="round"/></g>`).join('')}
 <g class="qu-glow">${Array.from({length:30},(_,i)=>`<rect x="${i%W*100+6}" y="${(i/W|0)*100+6}" width="88" height="88" rx="12" fill="#7dfff0" stroke="#fff" stroke-width="5"/>`).join('')}</g></svg></div></div>
 <div class="kt-side qu-side"><p>Fill every open square of the <strong>quilt</strong>. <b>Tap</b> a piece to turn it. <b>Drag</b> it into place.</p><div class="qu-tray">${pieces.map(()=>'<div></div>').join('')}</div><div class="kt-row qu-foot"><button class="kt-btn" data-reset="1">${ui.reset}Reset</button><span class="kt-say" role="status"></span></div></div>
 ${pieces.map((p,i)=>`<div class="qu-piece" role="button" tabindex="0" data-tap data-i="${i}" aria-label="${CLOTH[i].n}">${cloth(p,i)}</div>`).join('')}</div>`
 const stage=root.querySelector('.qu-stage'),board=root.querySelector('.qu-board'),slots=[...root.querySelectorAll('.qu-tray div')],els=[...root.querySelectorAll('.qu-piece')],glow=[...root.querySelectorAll('.qu-glow rect')],say=root.querySelector('.kt-say')
 const now=i=>turn(pieces[i].base,rot[i])
 // measured without the panel's opening zoom
 const box=e=>{let x=0,y=0;for(let q=e;q&&q!==stage;q=q.offsetParent){x+=q.offsetLeft+(q===e?0:q.clientLeft);y+=q.offsetTop+(q===e?0:q.clientTop)}return [x,y,e.offsetWidth,e.offsetHeight]}
 const shape=(i,k,x,y)=>{const e=els[i],[w,h]=size(now(i)),[bw,bh]=size(pieces[i].base),s=e.firstElementChild;e.style.width=w*k+'px';e.style.height=h*k+'px';e.style.left=x+'px';e.style.top=y+'px';s.style.width=bw*k+'px';s.style.height=bh*k+'px';s.style.transform=`translate(-50%,-50%) rotate(${rot[i]*90}deg)`}
 function lay(){
  const B=box(board);u=B[2]/W
  els.forEach((e,i)=>{
   if(lift&&lift.i===i)return
   if(pos[i])shape(i,u,B[0]+pos[i][0]*u,B[1]+pos[i][1]*u)
   else{const S=box(slots[i]),k=S[2]/3.2,[w,h]=size(now(i));shape(i,k,S[0]+(S[2]-w*k)/2,S[1]+(S[3]-h*k)/2)}
   e.dataset.r=(rot[i]%4+4)%4;e.dataset.on=pos[i]?1:0;e.classList.toggle('held',held===i);e.setAttribute('aria-label',CLOTH[i].n+(pos[i]?', on the quilt':', in the basket'))
  })
 }
 const taken=skip=>{const t=new Set(spots);pos.forEach((p,i)=>{if(p&&i!==skip)now(i).forEach(([x,y])=>t.add((p[1]+y)*W+p[0]+x))});return t}
 const fits=(i,x,y,t)=>now(i).every(([a,b])=>x+a>=0&&y+b>=0&&x+a<W&&y+b<H&&!t.has((y+b)*W+x+a))
 // nearest place where the piece fits, at most about one square away
 function near(i,fx,fy){const t=taken(i);let best=null,low=.95;for(let y=Math.floor(fy)-1;y<=fy+2;y++)for(let x=Math.floor(fx)-1;x<=fx+2;x++){const d=Math.hypot(x-fx,y-fy);if(d<low&&fits(i,x,y,t)){low=d;best=[x,y]}}return best}
 const shine=(i,p)=>{const s=new Set(p?now(i).map(([a,b])=>(p[1]+b)*W+p[0]+a):[]);glow.forEach((g,k)=>g.classList.toggle('on',s.has(k)))}
 function settle(i,p){
  pos[i]=p;held=-1;api.fx(p?'clink':'paper');lay()
  const t=taken(-1),miss=W*H-t.size;say.textContent=pos.every(q=>q)?'':miss<W*H-spots.length?miss+' squares to go.':''
  if(!miss&&!done){done=true;stage.classList.add('qu-won');say.textContent='Warm and finished!';api.fx('spark');timer=setTimeout(()=>api.solve(),500)}
 }
 const spin=i=>{if(pos[i]){settle(i,null);return}rot[i]++;held=i;api.fx('paper');lay()}
 const offs=els.map((e,i)=>drag(e,{
  start(x,y,ev){if(done)return false;const r=e.getBoundingClientRect(),k=r.width/size(now(i))[0];lift={i,sx:ev.clientX,sy:ev.clientY,gx:(ev.clientX-r.left)/k,gy:(ev.clientY-r.top)/k,up:ev.pointerType==='touch'?34:0,moved:false,from:pos[i]}},
  move(x,y,ev){
   const L=lift;if(!L||!L.moved&&Math.hypot(ev.clientX-L.sx,ev.clientY-L.sy)<8)return
   if(!L.moved){L.moved=true;pos[i]=null;held=-1;e.classList.add('lift');api.fx('tap')}
   const S=stage.getBoundingClientRect(),B=box(board),px=ev.clientX-S.left-L.gx*u,py=ev.clientY-S.top-L.gy*u-L.up;shape(i,u,px,py);L.to=near(i,(px-B[0])/u,(py-B[1])/u);shine(i,L.to)
  },
  end(){const L=lift;lift=null;if(!L)return;e.classList.remove('lift');shine(i,null);if(!L.moved)spin(i);else settle(i,L.to||null)}
 }))
 const press=e=>{
  if(done)return
  if(e.target.closest('[data-reset]')){rot=Array(n).fill(0);pos=Array(n).fill(null);held=-1;say.textContent='';api.fx('gear');lay();return}
  // a chosen piece can also be placed by tapping a square
  if(held>=0&&e.target.closest('.qu-board')){const r=board.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/u),y=Math.floor((e.clientY-r.top)/u),t=taken(held);for(const [a,b] of now(held))if(fits(held,x-a,y-b,t)){settle(held,[x-a,y-b]);return}api.fx('error');say.textContent='It does not fit there.'}
 }
 const keyed=e=>{const i=e.target.dataset?.i;if(i!==undefined&&!done&&(e.key==='Enter'||e.key===' ')){e.preventDefault();spin(+i)}}
 root.addEventListener('click',press);root.addEventListener('keydown',keyed)
 const eye=new ResizeObserver(lay);eye.observe(stage);eye.observe(board);lay()
 return ()=>{clearTimeout(timer);eye.disconnect();offs.forEach(f=>f());root.removeEventListener('click',press);root.removeEventListener('keydown',keyed)}
}
