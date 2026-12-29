// The Switchyard. Four carts roll one after another and every switch flips behind them. Set the switches so each finds its tunnel.
import {rng,css,ui,defs} from '../kit.js'
const VW=620,VH=360,TX=572,TY=[48,136,224,312],EX=112
const T=i=>~i // tunnels are written as ~0 to ~3
const yards=[
 {at:[[222,180],[318,100],[318,260],[424,58],[424,180],[424,302]],out:[[1,2],[3,4],[4,5],[T(0),T(1)],[T(1),T(2)],[T(2),T(3)]]},
 {at:[[222,180],[314,104],[314,262],[406,166],[406,304],[492,236]],out:[[1,2],[T(0),3],[3,4],[T(1),5],[5,T(3)],[T(2),T(3)]]},
 {at:[[222,180],[314,98],[314,256],[406,56],[406,194],[492,124]],out:[[1,2],[3,4],[4,T(3)],[T(0),5],[5,T(2)],[T(0),T(1)]]}
]
const marks=[['star','#ffc93d','M0-11 3-4 10.500-3.500 5 1.500 7 9 0 5-7 9-5 1.500-10.500-3.500-3-4Z'],['moon','#e9f1ff','M4-10A10.500 10.500 0 1 0 9.500 6 8.500 8.500 0 0 1 4-10Z'],['leaf','#57e08a','M-8 9Q-11-8 9-10 11 8-6 7L3-3'],['drop','#4fd6ff','M0-11Q9 0 7 5A7.500 7.500 0 0 1-7 5Q-9 0 0-11Z']]
const words=['first','second','third','fourth']
function run(y,state){
 const s=[...state],trips=[]
 for(let k=0;k<4;k++){let n=0;const path=[];while(n>=0){const d=s[n];path.push([n,d]);s[n]^=1;n=y.out[n][d]}trips.push({path,end:~n})}
 return trips
}
const memo=new Map()
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*61+3),yard=yards[r.int(3)],bits=n=>[0,1,2,3,4,5].map(i=>n>>i&1)
 const all=[...Array(64).keys()].map(n=>({n,ends:run(yard,bits(n)).map(t=>t.end)})),fair=all.filter(a=>new Set(a.ends).size===4),goal=r.pick(fair),key=goal.ends.join()
 const wins=all.filter(a=>a.ends.join()===key),order=r.shuffle([0,1,2,3]),sign=[];goal.ends.forEach((e,k)=>{sign[e]=order[k]})
 const far=all.filter(a=>wins.every(w=>bits(w.n^a.n).reduce((x,b)=>x+b,0)>=2)&&a.ends.filter((e,k)=>e===goal.ends[k]).length<2),start=bits(r.pick(far.length?far:all.filter(a=>a.ends.join()!==key)).n)
 const v={yard,order,sign,start,win:bits(goal.n),wins:wins.length};memo.set(seed,v);return v
}
export const answer=seed=>plan(seed).win
export const stat=seed=>plan(seed).wins
export function hints(seed){
 const {win,order,yard}=plan(seed),ud=b=>b?'lower':'upper',m=k=>marks[order[k]][0]
 return ['A golden rail shows where each switch points now. After a cart rolls over it, the switch flips. So the carts take turns at every switch.',
 'At the very first switch, the first and third carts go one way, the second and fourth go the other. Point it to the '+ud(win[0])+' track, so the '+m(0)+' cart and the '+m(2)+' cart go '+(win[0]?'down':'up')+'. Then trace one cart at a time.',
 'Count the switches from left to right, the upper one first when two share a column. '+win.map((b,i)=>'Switch '+(i+1)+': '+ud(b)+' track').join('. ')+'. Then send the carts.']
}
const ease=t=>t*t*(3-2*t)
// a track leans gently from one switch to the next; y follows x, so carts can never overtake
const curve=(a,b)=>x=>a[1]+(b[1]-a[1])*ease(Math.max(0,Math.min(1,(x-a[0])/(b[0]-a[0]))))
const trace=(a,b)=>{const f=curve(a,b);return 'M'+Array.from({length:17},(_,i)=>{const x=a[0]+(b[0]-a[0])*i/16;return x.toFixed(1)+' '+f(x).toFixed(1)}).join('L')}
const mark=(m,s=1)=>`<path d="${marks[m][2]}" transform="scale(${s})" fill="${marks[m][1]}" stroke="#1b1022" stroke-width="1.800" stroke-linejoin="round"/>`
const cart=(m,k)=>`<g class="mc-cart" data-k="${k}"><g class="mc-tilt"><ellipse cy="17" rx="22" ry="4" fill="#0b0510" opacity=".5"/><path d="M-15-11-12-24-6-13-2-28 5-14 10-23 15-11Z" fill="${marks[m][1]}" stroke="#1b1022" stroke-width="1.600" stroke-linejoin="round"/><path d="M-12-24-9-12M-2-28 0-12M10-23 9-12" stroke="#fff" stroke-width="1.500" opacity=".8"/>
 <path d="M-21-12H21L16 11H-16Z" fill="url(#mctub)" stroke="#0c2527" stroke-width="2" stroke-linejoin="round"/><path d="M-22-12H22" stroke="url(#mcbrass)" stroke-width="5" stroke-linecap="round"/><path d="M-16 9H16" stroke="#d99a48" stroke-width="2"/><circle cx="-11" cy="13" r="6" fill="#20232c" stroke="url(#mcsteel)" stroke-width="2.500"/><circle cx="11" cy="13" r="6" fill="#20232c" stroke="url(#mcsteel)" stroke-width="2.500"/><circle cy="-1" r="11" fill="#24142c" stroke="url(#mcbrass)" stroke-width="2"/>${`<g transform="translate(0 -1)">${mark(m,.8)}</g>`}</g></g>`
const gem=(x,y,s,c,d)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 0-18-22-9-36-3-20 0-46 9-58 16-42 14-20 22-30 28-18 22 0Z" fill="${c}" stroke="${d}" stroke-width="2.500" stroke-linejoin="round"/><path d="M-9-36-8 0M9-58 7 0M22-30 18 0M-18-22-12-14M0-46 7-38 16-42" stroke="#fff" stroke-opacity=".6" stroke-width="2" fill="none"/></g>`
export function mount(root,api){
 const p=plan(api.seed),{yard}=p,calm=matchMedia('(prefers-reduced-motion: reduce)').matches
 let set=[...p.start],busy=false,done=false,raf=0,timer=0,rolls=0
 const pos=n=>n>=0?yard.at[n]:[TX,TY[~n]],legs=yard.out.flatMap((o,n)=>o.map((t,d)=>({n,d,path:trace(yard.at[n],pos(t))}))),entry='M-10 180H222',all=[entry,...legs.map(l=>l.path)]
 const line=(w,c,extra='')=>all.map(d=>`<path d="${d}" stroke="${c}" stroke-width="${w}" ${extra}/>`).join('')
 const slope=(n,d)=>{const a=yard.at[n],f=curve(a,pos(yard.out[n][d]));return Math.atan2(f(a[0]+44)-a[1],36)*180/Math.PI}
 root.innerHTML=`<style>${css}
 .mc-board{position:relative;flex:none;width:min(50vw,84vh,560px);aspect-ratio:${VW}/${VH};border-radius:14px;box-shadow:0 0 0 4px #4a2612,0 0 0 7px #c98f45,0 0 0 9px #3a1d0d,0 9px 18px #010d18c0;margin:9px}
 .mc-board>svg{display:block;width:100%;height:100%;border-radius:14px}
 .mc-board button{position:absolute;width:13%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:none;border:0;padding:0;min-width:42px;touch-action:manipulation}
 .mc-board button:focus-visible{outline:3px solid #74fffc}
 .mc-gold{fill:none;stroke:#ffcf5c;stroke-width:4.500;stroke-linecap:round;opacity:0;transition:opacity .22s;filter:drop-shadow(0 0 4px #ffb13b)}.mc-gold.on{opacity:1}
 .mc-arm{transition:transform .26s cubic-bezier(.3,.9,.4,1.3)}.mc-flash .mc-disk{filter:brightness(1.7)}.mc-disk{transition:filter .25s}
 .mc-lamp{transition:fill .25s;fill:#3a2b36}.mc-good .mc-lamp{fill:#7dffa4}.mc-bad .mc-lamp{fill:#ff6b57}.mc-lit{opacity:0;transition:opacity .3s}.mc-good .mc-lit{opacity:.9}
 .mc-won .mc-rock{filter:brightness(1.3) saturate(1.15)}.mc-rock{transition:filter .5s}
 .mc-came path{stroke-width:2.400}
 @media(max-height:520px) and (orientation:landscape){.mc-board{width:min(55vw,calc((100dvh - 128px)*${(VW/VH).toFixed(3)}))}}
 @media(orientation:portrait){.mc-board{width:calc(100% - 18px);max-width:660px}}
 @media(prefers-reduced-motion:reduce){.mc-arm,.mc-gold{transition:none}}
 </style><div class="kt-wrap mc-wrap"><div class="mc-board"><svg viewBox="0 0 ${VW} ${VH}" aria-hidden="true">${defs('mc')}<defs><radialGradient id="mcrock" cx=".4" cy=".45" r=".8"><stop offset="0" stop-color="#7a5768"/><stop offset=".55" stop-color="#523749"/><stop offset="1" stop-color="#2a1829"/></radialGradient><linearGradient id="mctub" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fb3ab"/><stop offset=".5" stop-color="#1d7c7c"/><stop offset="1" stop-color="#0d484d"/></linearGradient></defs>
 <g class="mc-rock"><rect width="${VW}" height="${VH}" fill="url(#mcrock)"/><path d="M0 70 60 40 130 66 190 20 250 0H0ZM0 290 70 312 150 290 214 330 290 360H0ZM330 0 392 22 470 0ZM336 360 380 338 450 360Z" fill="#26152a" opacity=".75"/><path d="M0 70 60 40 130 66 190 20 250 0M0 290 70 312 150 290 214 330 290 360" stroke="#a67d8d" stroke-opacity=".5" stroke-width="2.500" fill="none"/>${[[40,120,16,9],[150,246,13,8],[268,190,12,8],[360,20,13,7],[372,120,11,7],[364,236,12,7],[470,108,10,6],[500,340,13,7],[252,316,14,8],[96,276,10,6]].map(([x,y,a,b])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#3a2436"/><ellipse cx="${x-2}" cy="${y-3}" rx="${a*.8}" ry="${b*.6}" fill="#8b6677"/>`).join('')}
 ${gem(48,50,.95,'#8f4dff','#30125e')}${gem(104,40,.62,'#ff5aa8','#5e1238')}${gem(46,352,.9,'#22c8ff','#0a3f5e')}${gem(112,356,.68,'#ffae35','#6b3206')}${gem(178,352,.5,'#2fe08a','#0c4a2c')}${gem(226,46,.5,'#ffae35','#6b3206')}${gem(520,352,.42,'#ff5aa8','#5e1238')}</g>
 <g fill="none" stroke-linecap="butt">${line(34,'#1d0f1e','opacity=".45"')}${line(29,'#7b4a28','stroke-dasharray="7 10"')}${line(29,'#a66d3f','stroke-dasharray="2.500 14.500" stroke-dashoffset="-1"')}${line(17.500,'#20222b')}${line(15,'#b9c6d1')}${line(10,'#4b3341')}${line(10,'#5f3b26','stroke-dasharray="7 10"')}</g>
 <g>${legs.map(l=>`<path class="mc-gold" data-leg="${l.n}-${l.d}" d="${l.path}"/>`).join('')}<path class="mc-gold on" d="M184 180H222"/></g>
 ${TY.map((y,i)=>`<g class="mc-tunnel" data-end="${i}" transform="translate(${TX} ${y})"><circle class="mc-lit" r="58" fill="url(#mcglow)"/><path d="M-26 32V-10Q-26-36 6-36H60V32Z" fill="#160b18"/><path d="M-26 32V-8Q-26-37 8-37H60" fill="none" stroke="#2c140a" stroke-width="13"/><path d="M-26 32V-8Q-26-37 8-37H60" fill="none" stroke="url(#mcwood)" stroke-width="9.500"/><path d="M-29 30V-8Q-29-40 8-40H60" fill="none" stroke="#d09a63" stroke-opacity=".6" stroke-width="1.600"/><g transform="translate(20 -2)"><circle r="20" fill="#3a2230" stroke="url(#mcbrass)" stroke-width="4"/>${mark(p.sign[i],1.25)}</g><circle class="mc-lamp" cx="-26" cy="-29" r="6.500" stroke="url(#mcbrass)" stroke-width="2.500"/><g class="mc-came"></g></g>`).join('')}
 ${yard.at.map(([x,y],n)=>`<g class="mc-switch" data-n="${n}" transform="translate(${x} ${y})"><circle r="27" fill="#12070f" opacity=".5" cy="3"/><circle class="mc-disk" r="24" fill="url(#mcbrass)" stroke="#4a260d" stroke-width="2"/><circle r="17.500" fill="#2f1a2a" stroke="#6d4018" stroke-width="1.500"/>${[45,135,225,315].map(a=>`<circle cx="${(21*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(21*Math.sin(a*Math.PI/180)).toFixed(1)}" r="1.900" fill="#5a3110"/>`).join('')}<g class="mc-arm"><path d="M-14-4.500H3V-11L18 0 3 11V4.500H-14Z" fill="#ffe08a" stroke="#6b3a0c" stroke-width="1.800" stroke-linejoin="round"/></g></g>`).join('')}
 <g class="mc-train">${[3,2,1,0].map(k=>cart(p.order[k],k)).join('')}</g></svg>
 ${yard.at.map(([x,y],n)=>`<button type="button" data-n="${n}" style="left:${x/VW*100}%;top:${y/VH*100}%"></button>`).join('')}</div>
 <div class="kt-side"><p>Bring each cart to the tunnel with <strong>its own mark</strong>. <b>A switch flips each time a cart rolls over it.</b></p>
 <div class="kt-row"><button class="kt-btn gold" data-do="go">${ui.play}Send the carts</button><button class="kt-btn" data-do="reset" aria-label="Start over">${ui.reset}</button></div>
 <span class="kt-say" role="status">Tap the round switches first.</span></div></div>`
 const wrap=root.querySelector('.mc-wrap'),say=root.querySelector('.kt-say'),carts=[0,1,2,3].map(k=>root.querySelector(`.mc-cart[data-k="${k}"]`)),sw=[...root.querySelectorAll('.mc-switch')],hit=[...root.querySelectorAll('.mc-board button')],tun=[...root.querySelectorAll('.mc-tunnel')],btn=[...root.querySelectorAll('[data-do]')]
 const home=k=>170-k*47
 const put=(k,x,y,a=0)=>{carts[k].setAttribute('transform',`translate(${x.toFixed(1)} ${(y-15).toFixed(1)}) rotate(${a.toFixed(1)})`)}
 const show=s=>{s.forEach((d,n)=>{sw[n].querySelector('.mc-arm').style.transform=`rotate(${slope(n,d)}deg)`;for(const q of [0,1])root.querySelector(`[data-leg="${n}-${q}"]`).classList.toggle('on',q===d);hit[n].setAttribute('aria-label','Switch '+(n+1)+', points to the '+(d?'lower':'upper')+' track')})}
 const wipe=()=>tun.forEach(t=>{t.classList.remove('mc-good','mc-bad');t.querySelector('.mc-came').innerHTML=''})
 const park=()=>carts.forEach((c,k)=>{c.style.opacity=1;put(k,home(k),180)})
 function finish(trips){
  busy=false;btn.forEach(b=>b.disabled=false);const good=trips.filter((t,k)=>p.sign[t.end]===p.order[k]).length
  if(good===4){done=true;wrap.classList.add('mc-won');say.textContent='All four carts are home!';api.fx('spark');timer=setTimeout(()=>api.solve(),500);return}
  api.fx('clink');say.textContent=good?good+(good===1?' cart':' carts')+' found the right tunnel. Try another setting.':'No cart found its tunnel. Try another setting.';show(set);park()
 }
 function go(){
  const trips=run(yard,set),now=[...set],gap=calm?120:760,speed=calm?1.6:.235;busy=true;rolls++;btn.forEach(b=>b.disabled=true);wipe();api.fx('gear');say.textContent='Here they go!'
  const pass=trips.map(()=>0),off=trips.map(()=>false);let t0=0
  const legsOf=trips.map(t=>[...t.path.map(([n,d])=>[yard.at[n],pos(yard.out[n][d])])])
  const tick=t=>{
   t0||=t;const dt=t-t0;let moving=false
   trips.forEach((tr,k)=>{
    // the ones still waiting roll up to the front as places free up
    const lead=Math.max(0,dt-k*gap),wait=Math.min(dt,k*gap),x=lead>0?home(0)+lead*speed:Math.min(home(0),home(k)+47*wait/gap)
    if(off[k])return
    moving=true
    while(pass[k]<tr.path.length&&x>=yard.at[tr.path[pass[k]][0]][0]+16){const n=tr.path[pass[k]][0];now[n]^=1;pass[k]++;show(now);api.fx('click');sw[n].classList.add('mc-flash');setTimeout(()=>sw[n].classList.remove('mc-flash'),200)}
    const leg=[...legsOf[k]].reverse().find(l=>x>=l[0][0]);let y=180,a=0;if(leg){const f=curve(...leg);y=f(x);a=Math.atan2(f(x+5)-f(x-5),10)*180/Math.PI*.7}
    put(k,Math.min(x,TX+8),y,a)
    if(x>=TX+4){off[k]=true;carts[k].style.opacity=0;const g=tun[tr.end],ok=p.sign[tr.end]===p.order[k],c=g.querySelector('.mc-came'),n=c.children.length;if(!g.classList.contains('mc-bad'))g.classList.add(ok?'mc-good':'mc-bad');if(!ok)g.classList.remove('mc-good')
     c.insertAdjacentHTML('beforeend',`<g transform="translate(${-13+n*17} 27)"><circle r="9" fill="${ok?'#1d6b3c':'#7d2620'}" stroke="#ffe9b8" stroke-width="1.300"/>${mark(p.order[k],.55)}</g>`);api.fx(ok?'ping':'tap')}
   })
   if(moving)raf=requestAnimationFrame(tick);else timer=setTimeout(()=>finish(trips),calm?60:500)
  }
  raf=requestAnimationFrame(tick)
 }
 const press=e=>{const b=e.target.closest('button');if(!b||busy||done)return
  if(b.dataset.n){const n=+b.dataset.n;set[n]^=1;api.fx('clink');wipe();show(set);if(!rolls)say.textContent='The golden rails show each switch.';else say.textContent=''}
  else if(b.dataset.do==='go')go()
  else{set=[...p.start];wipe();show(set);park();say.textContent='Tap the round switches first.';api.fx('paper')}}
 root.addEventListener('click',press);show(set);park()
 return ()=>{cancelAnimationFrame(raf);clearTimeout(timer);root.removeEventListener('click',press)}
}
