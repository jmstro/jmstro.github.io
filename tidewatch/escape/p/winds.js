// Steer by wind cards. Each card blows the airship a fixed way. Collect every ring, then land at the tower.
import {rng,css,ui,defs} from '../kit.js'
const W=8,H=5
const key=(x,y)=>x+y*W
function routes(start,goal,rings,storm,cards,stop=9){
 const out=[],used=cards.map(()=>false),seq=[]
 const go=(x,y,got)=>{
  if(out.length>=stop)return
  if(x===goal[0]&&y===goal[1]&&got===rings.length){out.push([...seq]);return}
  cards.forEach(([dx,dy],i)=>{
   const a=x+dx,b=y+dy;if(used[i]||a<0||b<0||a>=W||b>=H||storm.has(key(a,b)))return
   used[i]=true;seq.push(i);go(a,b,got+(rings.some(r=>r[0]===a&&r[1]===b)&&!seq.slice(0,-1).some((_,n)=>{let p=start[0],q=start[1];for(let m=0;m<=n;m++){p+=cards[seq[m]][0];q+=cards[seq[m]][1]}return p===a&&q===b})?1:0));seq.pop();used[i]=false
  })
 }
 go(start[0],start[1],0);return out
}
const memo=new Map()
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*23+11);let best=null
 for(let n=0;n<400;n++){
  const start=[0,r.int(H)],goal=[7,r.int(H)],path=[start],cards=[]
  let ok=true
  for(let i=0;i<5&&ok;i++){
   let hit=null
   for(let t=0;t<30&&!hit;t++){
    const p=path[i],q=i===4?goal:[r.range(1,6),r.int(H)],d=[q[0]-p[0],q[1]-p[1]]
    if(Math.abs(d[0])>4||Math.abs(d[1])>3||d[0]<-3||Math.abs(d[0])+Math.abs(d[1])<2)continue
    if(path.some(c=>c[0]===q[0]&&c[1]===q[1])||cards.some(c=>c[0]===d[0]&&c[1]===d[1]))continue
    hit=[q,d]
   }
   if(hit){path.push(hit[0]);cards.push(hit[1])}else ok=false
  }
  if(!ok||!cards.some(c=>c[0]<0))continue
  const rings=r.shuffle([1,2,3,4]).slice(0,2).map(i=>path[i]),free=new Set(path.map(p=>key(...p)))
  for(let t=0;cards.length<7&&t<60;t++){const d=[r.range(-2,4),r.range(-3,3)];if(Math.abs(d[0])+Math.abs(d[1])>1&&!cards.some(c=>c[0]===d[0]&&c[1]===d[1]))cards.push(d)}
  const storm=new Set(r.shuffle([...Array(W*H).keys()].filter(k=>!free.has(k)&&k!==key(...start))).slice(0,6))
  const found=routes(start,goal,rings,storm,cards),order=r.shuffle([0,1,2,3,4,5,6]),mixed=order.map(i=>cards[i]),way=[0,1,2,3,4].map(i=>order.indexOf(i))
  const p={start,goal,rings,storm:[...storm],cards:mixed,way,count:found.length}
  if(found.some(f=>f.length<4)){p.short=true;if(!best)best=p;continue}
  if(!best||best.short||p.count<best.count)best=p
  if(p.count<=2)break
 }
 memo.set(seed,best);return best
}
export const answer=seed=>plan(seed).way
export const check=seed=>{const p=plan(seed);if(!routes(p.start,p.goal,p.rings,new Set(p.storm),p.cards).length)throw Error('no route')}
const words=([x,y])=>[x&&Math.abs(x)+(x>0?' right':' left'),y&&Math.abs(y)+(y>0?' down':' up')].filter(Boolean).join(', ')
export function hints(seed){
 const {cards,way}=plan(seed),two=cards.findIndex((c,i)=>!way.includes(i))
 return ['Count the squares on a card: its arrow shows how far the ship will move. Before you play a card, point to where the ship will land.','Your first card is the one that goes '+words(cards[way[0]])+'. Later you will need the card that goes '+words(cards[way[3]])+'. You can do without the card that goes '+words(cards[two])+'.',
  'Take back every card first. Then play these in order. '+way.map((i,n)=>'Card '+(n+1)+': '+words(cards[i])).join('. ')+'.']
}
const C=60,ox=20,oy=20,px=x=>ox+C*(x+.5),py=y=>oy+C*(y+.5)
const ship=`<g><path d="M-9 8L-7 14H8L10 8" fill="none" stroke="#5b3413" stroke-width="1.500"/><path d="M-10 13H12L9 21H-7Z" fill="url(#wnwood)" stroke="#2a140a" stroke-width="1.200"/><path d="M-26-15L-15-6-26 5Z" fill="#c43d36" stroke="#541317" stroke-width="1.200"/><ellipse cy="-5" rx="25" ry="14.500" fill="#c93a2f"/><path d="M-25-5Q0-19 25-5 0 9-25-5Z" fill="#ffeec7"/><path d="M-25-5Q0-10 25-5 0 0-25-5Z" fill="#c93a2f"/><ellipse cy="-5" rx="25" ry="14.500" fill="url(#wnround)" stroke="#401510" stroke-width="1.500"/><path d="M-13-17Q-17-5-13 7M12-17Q17-5 12 7" fill="none" stroke="#f3c672" stroke-width="2"/><circle cx="25" cy="-5" r="2.500" fill="#ffe3a0"/><path class="wn-prop" d="M-12 11V23" stroke="#ffe3a0" stroke-width="2.500" stroke-linecap="round"/></g>`
const storm=`<g><path d="M-23 10Q-29-4-15-6-12-20 1-16 13-22 18-8 28-5 22 9Q0 16-23 10Z" fill="#2a3157" stroke="#0e1430" stroke-width="1.500"/><path d="M-20 4Q-20-5-10-4-7-14 2-10 12-15 14-4 22-3 19 4Q0 9-20 4Z" fill="#535d94"/><path d="M4-3L-7 9H0L-5 23 10 5H2.500L8-3Z" fill="#ffd84e" stroke="#7a4c08" stroke-width="1.300" stroke-linejoin="round"/></g>`
const ring=`<g><circle r="20" fill="url(#wnglow)" opacity=".55"/><ellipse rx="14.500" ry="19" fill="none" stroke="#5e3a12" stroke-width="8.500"/><ellipse rx="14.500" ry="19" fill="none" stroke="url(#wnbrass)" stroke-width="6"/><path d="M-12.500-9Q-9-19 0-20" fill="none" stroke="#fffbe0" stroke-width="2" stroke-linecap="round"/><path d="M0-23l3.500-6h-7ZM0 23l3.500 6h-7Z" fill="#46d6c5" stroke="#0b4f51"/></g>`
const tower=`<g><path d="M-27 22Q-33 10-18 11-12 3 0 7 14 2 19 11 32 10 27 22Q0 30-27 22Z" fill="#fff"/><path d="M-9 14L-6.500-12H6.500L9 14Z" fill="#fff4dc" stroke="#6b4a2a" stroke-width="1.300"/><path d="M-8 3H8L8.700 10H-8.700ZM-7-8H7L7.500-3H-7.500Z" fill="#d2453a"/><rect x="-8.500" y="-15" width="17" height="4" rx="1.500" fill="url(#wnbrass)" stroke="#5e3a12"/><rect x="-5" y="-23" width="10" height="8" fill="#fff2ae" stroke="#5e3a12"/><path d="M-7-23L0-30 7-23Z" fill="#c43d36" stroke="#541317"/><circle class="wn-lamp" cy="-19" r="26" fill="url(#wnglow)"/></g>`
const card=([x,y])=>{const s=12.500,x0=-x*s/2,y0=-y*s/2,l=Math.hypot(x,y),ux=x/l,uy=y/l,ex=x0+x*s,ey=y0+y*s;let dots='';for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)dots+=`<circle cx="${(a+(x%2?.5:0))*s}" cy="${(b+(y%2?.5:0))*s}" r="1.250" fill="#6d4a22" opacity=".55"/>`
 return `<svg viewBox="-32 -30 64 60" aria-hidden="true"><g>${dots}</g><circle cx="${x0}" cy="${y0}" r="4.400" fill="#c43d36" stroke="#4e1714"/><path d="M${x0} ${y0}L${ex-ux*7} ${ey-uy*7}" stroke="#4e2a10" stroke-width="6" stroke-linecap="round"/><path d="M${x0} ${y0}L${ex-ux*7} ${ey-uy*7}" stroke="#1f8f8c" stroke-width="3.600" stroke-linecap="round"/><path d="M${ex+ux*3} ${ey+uy*3}L${ex-ux*9-uy*7.500} ${ey-uy*9+ux*7.500}L${ex-ux*9+uy*7.500} ${ey-uy*9-ux*7.500}Z" fill="#1f8f8c" stroke="#4e2a10" stroke-width="1.600" stroke-linejoin="round"/></svg><b>${x?Math.abs(x)+(x>0?'→':'←'):''}${x&&y?' ':''}${y?Math.abs(y)+(y>0?'↓':'↑'):''}</b>`}
export function mount(root,api){
 const {start,goal,rings,storm:bad,cards}=plan(api.seed),dark=new Set(bad)
 let played=[],done=false,shake
 root.innerHTML=`<style>${css}
 .wn-board{width:min(64vw,500px)}.wn-board svg{display:block;width:100%}
 .wn-ship{transition:transform .75s cubic-bezier(.45,.05,.35,1)}.wn-bob{animation:wnBob 3.4s ease-in-out infinite}@keyframes wnBob{50%{transform:translateY(-3px)}}
 .wn-ring{transition:opacity .4s,transform .4s;transform-box:fill-box;transform-origin:50% 50%}.wn-ring.got{opacity:.32;transform:scale(.72)}
 .wn-lamp{opacity:0;transition:opacity .8s}.wn-won .wn-lamp{opacity:1;transform-box:fill-box;transform-origin:50% 50%;transform:scale(1.7)}
 .wn-trail{transition:opacity .4s}
 .wn-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;justify-content:center}
 .wn-card{position:relative;padding:3px 2px 2px;width:66px;border-radius:9px;border:2px solid #b8853f;background:linear-gradient(150deg,#fbeecb,#dcbd80);color:#3b2413;box-shadow:0 3px 6px #0009,inset 0 0 0 2px #fff6;display:grid;justify-items:center;line-height:1;transition:transform .25s,opacity .25s}
 .wn-card svg{width:46px;height:43px;display:block}.wn-card b{font:900 15px Nunito,sans-serif;white-space:nowrap}
 .wn-card:disabled{opacity:.34;transform:translateY(3px) scale(.94)}.wn-card:focus-visible{outline:3px solid #74fffc}
 @media(max-height:520px) and (orientation:landscape){.wn-board{width:min(54vw,452px,calc((100dvh - 112px)*1.53))}.wn-cards{gap:5px}.wn-card{width:58px}.wn-card svg{width:39px;height:35px}.wn-wrap .kt-side p{font-size:14.500px}.wn-wrap .kt-side{gap:5px}}
 @media(orientation:portrait){.wn-board{width:min(100%,600px)}.wn-wrap .kt-side{max-width:560px}}@media(orientation:portrait) and (max-width:500px){.wn-cards{gap:7px}.wn-card{width:64px}}
 @media(orientation:portrait) and (min-width:501px){.wn-cards{grid-template-columns:repeat(8,1fr)}.wn-wrap .kt-side{max-width:640px}}
 @media(prefers-reduced-motion:reduce){.wn-ship{transition:none}.wn-bob{animation:none}}
 </style><div class="kt-wrap wn-wrap"><div class="kt-panel kt-wide wn-board"><div class="kt-well"><svg viewBox="0 0 520 340" role="img" aria-label="Sky chart">${defs('wn')}
 <defs><linearGradient id="wnsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b66b8"/><stop offset=".7" stop-color="#76c3ee"/><stop offset="1" stop-color="#d8eefa"/></linearGradient><radialGradient id="wnround" cx=".4" cy=".25" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1a0a18" stop-opacity=".55"/></radialGradient></defs>
 <rect width="520" height="340" fill="url(#wnsky)"/>
 <g fill="#fff" opacity=".28"><path d="M-10 330Q30 270 90 300 130 250 190 290 260 250 300 296 380 256 420 300 480 270 540 320V350H-10Z"/><path d="M60 90q10-24 34-12 14-22 40-6 28-6 26 18 0 12-20 12H76Q56 102 60 90ZM340 60q10-20 30-10 14-18 36-4 24-4 22 16 0 10-18 10H354Q336 72 340 60Z"/></g>
 <g stroke="#eaf8ff" stroke-opacity=".5" stroke-width="1.300" stroke-dasharray="2 5">${[...Array(W+1)].map((_,i)=>`<path d="M${ox+i*C} ${oy}V${oy+H*C}"/>`).join('')}${[...Array(H+1)].map((_,i)=>`<path d="M${ox} ${oy+i*C}H${ox+W*C}"/>`).join('')}</g>
 <g fill="#fff">${[...Array(W*H)].map((_,i)=>`<circle cx="${px(i%W)}" cy="${py(Math.floor(i/W))}" r="2" opacity=".7"/>`).join('')}</g>
 <g transform="translate(${px(start[0])} ${py(start[1])})"><circle r="24" fill="none" stroke="#fff6dc" stroke-width="2.500" stroke-dasharray="5 5"/></g>
 ${bad.map(k=>`<g transform="translate(${px(k%W)} ${py(Math.floor(k/W))}) scale(1.050)">${storm}</g>`).join('')}
 <g transform="translate(${px(goal[0])} ${py(goal[1])})">${tower}</g><path class="wn-trail" fill="none" stroke="#fff3c4" stroke-width="4" stroke-dasharray="3 8" stroke-linecap="round" stroke-linejoin="round"/>
 ${rings.map((r,i)=>`<g transform="translate(${px(r[0])} ${py(r[1])})"><g class="wn-ring" data-r="${i}">${ring}</g></g>`).join('')}
 <g class="wn-ship"><g class="wn-bob">${ship}</g></g></svg></div></div>
 <div class="kt-side"><p>Play wind cards to fly to <b>both gold rings</b>, then to the <strong>tower</strong>. Never land in a storm. You will not need every card.</p>
 <div class="wn-cards">${cards.map((c,i)=>`<button class="wn-card" type="button" data-card="${i}" aria-label="Wind card: ${words(c)}">${card(c)}</button>`).join('')}<button class="kt-key" type="button" data-do="undo" aria-label="Take back the last card" style="width:100%">${ui.undo}</button></div>
 <span class="kt-say" role="status"></span></div></div>`
 const wrap=root.querySelector('.kt-wrap'),el=root.querySelector('.wn-ship'),say=root.querySelector('.kt-say'),trail=root.querySelector('.wn-trail'),btn=[...root.querySelectorAll('.wn-card')],undo=root.querySelector('[data-do=undo]'),rg=[...root.querySelectorAll('.wn-ring')]
 const line=()=>{const p=[start];for(const i of played){const q=p[p.length-1];p.push([q[0]+cards[i][0],q[1]+cards[i][1]])}return p}
 function paint(){
  const p=line(),[x,y]=p[p.length-1];el.style.transform=`translate(${px(x)}px,${py(y)}px)`
  trail.setAttribute('d',p.map((q,i)=>(i?'L':'M')+px(q[0])+' '+py(q[1])).join(''))
  btn.forEach((b,i)=>b.disabled=done||played.includes(i));undo.disabled=done||!played.length
  const got=rings.map(r=>p.some(q=>q[0]===r[0]&&q[1]===r[1]));rg.forEach((g,i)=>g.classList.toggle('got',got[i]))
  return {x,y,got:got.filter(Boolean).length}
 }
 const refuse=t=>{api.fx('error');say.textContent=t;wrap.querySelector('.wn-board').classList.add('kt-shake');clearTimeout(shake);shake=setTimeout(()=>wrap.querySelector('.wn-board').classList.remove('kt-shake'),520)}
 const press=e=>{
  const b=e.target.closest('button');if(!b||done||b.disabled)return
  if(b.dataset.do){played.pop();api.fx('paper');paint();say.textContent='';return}
  const i=+b.dataset.card,before=paint(),x=before.x+cards[i][0],y=before.y+cards[i][1]
  if(x<0||y<0||x>=W||y>=H)return refuse('That wind would blow us off the chart.')
  if(dark.has(key(x,y)))return refuse('That wind ends in a storm. Not that way!')
  played.push(i);const now=paint(),home=x===goal[0]&&y===goal[1]
  if(home&&now.got===rings.length){done=true;paint();wrap.classList.add('wn-won');say.textContent='A perfect landing!';api.fx('bell');api.solve();return}
  api.fx(now.got>before.got?'magic':'whoosh')
  say.textContent=home?'The tower! But a ring is still waiting. Take a card back.':now.got>before.got?(now.got===rings.length?'Both rings! Now find the tower.':'One ring! One more to find.'):played.length===cards.length?'No cards left. Take some back and try another way.':''
 }
 paint();wrap.addEventListener('click',press)
 return ()=>{clearTimeout(shake);wrap.removeEventListener('click',press)}
}
