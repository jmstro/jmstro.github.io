// Shape the aurora. Three wheels change the height, width and shift of a wave of light. From the second curtain on, chains make wheels drag each other.
import {rng,drag,css,ui,defs} from '../kit.js'
const KEYS=['h','w','s'],SIZE={h:5,w:5,s:8},NAME={h:'Height',w:'Width',s:'Shift'},LOW={h:'height',w:'width',s:'shift'}
const waves=[1,1.5,2,2.75,3.5]
function plan(seed){
 const r=rng(seed*37+11),start={h:r.int(5),w:r.int(5),s:r.int(8)}
 let at=start
 const chains=[[],r.pick([['s','w'],['w','h'],['h','w'],['s','h'],['w','s']]),r.shuffle(KEYS)]
 const rounds=chains.map(chain=>{
  const goal={}
  for(const k of KEYS){do goal[k]=r.int(SIZE[k]);while(goal[k]===at[k]||(k==='s'&&(goal[k]-at[k]+8)%8<2))}
  // a chained round must really need the right order: the last wheel may not come out right by itself
  at=goal
  return {chain,goal,order:[...chain,...KEYS.filter(k=>!chain.includes(k))]}
 })
 return {start,rounds}
}
export const answer=seed=>plan(seed).rounds
export function hints(seed){
 const R=plan(seed).rounds,set=(k,g)=>LOW[k]+' '+(g[k]+1),list=a=>a[0]+', then '+a[1]+', then '+a[2]
 return ['Match one thing at a time. Count the hills for the width, look at how tall they are for the height, then slide them with the shift.',
  'A chain only pulls one way. Start with the wheel that drags the others, because its friends move with it. For the third curtain that is the '+LOW[R[2].chain[0]]+' wheel.',
  'Turn the wheels to these numbers, in this order. First curtain: '+list(R[0].order.map(k=>set(k,R[0].goal)))+'. Second curtain: '+list(R[1].order.map(k=>set(k,R[1].goal)))+'. Third curtain: '+list(R[2].order.map(k=>set(k,R[2].goal)))+'.']
}
const X={h:50,w:150,s:250},hue={h:['#ff9d8c','#c93d3a','#6d1620'],w:['#ffe9a8','#dc9a3c','#6f4218'],s:['#9ff5e6','#22a093','#0a4a50']}
const sign={h:'M0-9V9M-5-5 0-10 5-5M-5 5 0 10 5 5',w:'M-10 0H10M-6-5-11 0-6 5M6-5 11 0 6 5',s:'M-10-4H7M3-8 8-4 3 0M10 5H-7M-3 1-8 5-3 9'}
const wheel=k=>`<g transform="translate(${X[k]} 56)"><circle r="41" fill="#04121c" opacity=".55" cy="3"/><g class="au-spin" data-w="${k}">
 ${Array.from({length:SIZE[k]===8?8:10},(_,i)=>`<g transform="rotate(${i*360/(SIZE[k]===8?8:10)})"><path d="M-3.4-24 -2.4-41H2.4L3.4-24Z" fill="url(#aubrass)" stroke="#5a3413" stroke-width=".8"/><circle cy="-43" r="4.6" fill="${hue[k][1]}" stroke="${hue[k][2]}" stroke-width="1.2"/><circle cx="-1.4" cy="-44.4" r="1.5" fill="#fff" opacity=".7"/></g>`).join('')}
 <circle r="34" fill="none" stroke="#4b2b11" stroke-width="8.4"/><circle r="34" fill="none" stroke="url(#aubrass)" stroke-width="6.6"/><circle r="36" fill="none" stroke="#fff3c4" stroke-width=".9" opacity=".7"/>
 <path d="M0-37.5 3.4-31H-3.4Z" fill="#fff6cf" stroke="#7a4b1c" stroke-width=".7"/></g>
 <circle r="21" fill="${hue[k][2]}" stroke="url(#aubrass)" stroke-width="3"/><circle r="18" fill="${hue[k][1]}" opacity=".35"/><path d="M-13-10A17 17 0 0 1 13-10" stroke="#fff" stroke-width="2" opacity=".35" fill="none" stroke-linecap="round"/></g>`
const chainArt=c=>c.slice(1).map((b,i)=>{
 // from the top of the pulling wheel to the top of the wheel that follows
 const d=Math.sign(X[b]-X[c[i]]),far=Math.abs(X[b]-X[c[i]])>120,o=far?5:22,x0=X[c[i]]+d*o,x1=X[b]-d*o,y=far?13:18,cx=(x0+x1)/2,cy=far?-36:-12,turn=Math.atan2(y-cy,x1-cx)*180/Math.PI,p=`M${x0} ${y}Q${cx} ${cy} ${x1} ${y}`
 return `<g class="au-chain"><path d="${p}" fill="none" stroke="#1d0e04" stroke-width="9.5" stroke-linecap="round"/><path d="${p}" fill="none" stroke="url(#austeel)" stroke-width="6.4" stroke-dasharray="7 3.4" stroke-linecap="round"/><path class="au-pull" d="${p}" fill="none" stroke="#8ffff0" stroke-width="2.4" stroke-dasharray="3 7.4"/><circle cx="${x0}" cy="${y}" r="5.5" fill="url(#aubrass)" stroke="#3a1e08" stroke-width="1.6"/><path transform="translate(${x1} ${y}) rotate(${turn})" d="M-11-9.5 9 0-11 9.5-7 0Z" fill="#8ffff0" stroke="#052a30" stroke-width="2.2" stroke-linejoin="round"/></g>`
}).join('')
const crystal=i=>`<svg viewBox="0 0 26 30" width="24" height="28" class="au-gem" data-g="${i}" aria-hidden="true"><path d="M13 1 24 10 20 27H6L2 10Z" fill="#17374a" stroke="#c99b56" stroke-width="1.8" stroke-linejoin="round"/><path class="au-in" d="M13 4 21 11 18 24H8L5 11Z" fill="#5dffc0"/><path d="M13 4 9 12 13 24 17 12ZM5 11H21" stroke="#fff" stroke-width=".8" opacity=".5" fill="none"/></svg>`
const say=['Turn the wheels until your <strong>bright wave</strong> lies on the <b>pale one</b>.','A <b>chain</b> joins two wheels now. Turn the first and the next one follows.','All three wheels are chained. Which one should you set <strong>first</strong>?']
export function mount(root,api){
 const {start,rounds}=plan(api.seed),calm=matchMedia('(prefers-reduced-motion:reduce)').matches
 let at={...start},shown={...start},spin={h:0,w:0,s:0},round=0,done=false,busy=false,timer,raf=0,glow=0,last=0
 root.innerHTML=`<style>${css}
 .au-panel{flex:none;width:min(54vw,calc((100dvh - 235px)*1.5),415px)}
 .au-sky{aspect-ratio:1.5}.au-sky canvas{display:block;width:100%;height:100%}
 .au-panel:after{content:'';position:absolute;inset:5px;border-radius:12px;border:1px dashed #7a4b1c88;pointer-events:none}.au-panel{position:relative}
 .au-gems{display:flex;gap:8px;justify-content:center}.au-gem .au-in{opacity:.08;transition:opacity .5s}.au-gem.on .au-in{opacity:1}.au-gem.on{filter:drop-shadow(0 0 7px #4dffc0)}
 .au-wheels{position:relative;width:min(300px,100%)}
 .au-wheels>svg{display:block;width:100%;overflow:visible}
 .au-spin{transition:transform .28s cubic-bezier(.3,.8,.4,1.15)}
 .au-grab{position:absolute;top:0;bottom:0;width:32%;border-radius:50%;cursor:grab}
 .au-num{position:absolute;top:50%;transform:translate(-50%,-50%);font:900 20px Nunito,sans-serif;color:#fff8df;text-shadow:0 1px 2px #000a;pointer-events:none}
 .au-pads{display:grid;grid-template-columns:repeat(3,1fr);gap:0 10px;width:min(300px,100%)}
 .au-pads small{grid-row:1;font:800 14px Nunito,sans-serif;color:#ffdf9e;display:flex;align-items:center;justify-content:center;gap:4px}
 .au-pads div{display:flex;gap:4px;justify-content:center}
 .au-pull{animation:auPull 1s linear infinite}@keyframes auPull{to{stroke-dashoffset:-10.4}}
 .au-side{max-width:320px}.au-side p{min-height:2.7em}
 .au-won .kt-panel{box-shadow:0 0 0 3px #62ebda,0 0 34px #4dffc088,0 6px 14px #010d18b0}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.au-panel{width:min(100%,58vh,620px)}.au-side{max-width:360px}.au-wheels,.au-pads{width:min(330px,100%)}}
 @media(min-width:760px) and (min-height:700px){.au-side{max-width:340px}.au-wheels,.au-pads{width:330px}}
 @media(max-height:520px) and (orientation:landscape){.au-panel{width:min(52vw,calc((100dvh - 136px)*1.5),calc(100vw - 378px));padding:7px}.au-side{gap:5px;max-width:300px}.au-side p{font-size:15px;min-height:2.55em}.au-wheels{width:min(238px,100%)}.au-pads{width:min(290px,100%);gap:0 8px}.au-gems{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);z-index:2}.au-gem{width:20px;height:23px}}
 @media(prefers-reduced-motion:reduce){.au-pull{animation:none}.au-spin{transition:none}}
 </style><div class="kt-wrap au-wrap" data-round="0"><div class="kt-panel au-panel"><div class="kt-well au-sky"><canvas role="img" aria-label="Your bright wave and the pale wave to match"></canvas></div><div class="au-gems au-g1"></div></div>
 <div class="kt-side au-side"><p role="status"></p>
 <div class="au-wheels"><svg viewBox="0 -20 300 124" aria-hidden="true">${defs('au')}${KEYS.map(wheel).join('')}<g class="au-links"></g></svg>${KEYS.map(k=>`<div class="au-grab" data-tap data-turn="${k}" style="left:${(X[k]-48)/3}%"></div><b class="au-num" data-n="${k}" style="left:${X[k]/3}%;top:${76/1.24}%"></b>`).join('')}</div>
 <div class="au-pads">${KEYS.map(k=>`<small><svg width="20" height="18" viewBox="-13 -12 26 24" fill="none" stroke="#8ffff0" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${sign[k]}"/></svg>${NAME[k]}</small>`).join('')}${KEYS.map(k=>`<div><button class="kt-key" data-k="${k}" data-d="-1" aria-label="${NAME[k]} down">${ui.left}</button><button class="kt-key" data-k="${k}" data-d="1" aria-label="${NAME[k]} up">${ui.right}</button></div>`).join('')}</div></div></div>`
 const wrap=root.querySelector('.au-wrap'),cv=root.querySelector('canvas'),g=cv.getContext('2d'),talk=root.querySelector('p'),links=root.querySelector('.au-links')
 root.querySelector('.au-g1').innerHTML=[0,1,2].map(crystal).join('')
 const gems=[...root.querySelectorAll('.au-gem')],nums=[...root.querySelectorAll('.au-num')],turns=[...root.querySelectorAll('.au-spin')]
 // one strip of light, stretched for every ray of the curtain
 const strip=(...c)=>{const s=document.createElement('canvas');s.width=2;s.height=96;const q=s.getContext('2d'),l=q.createLinearGradient(0,0,0,96);c.forEach(([o,k])=>l.addColorStop(o,k));q.fillStyle=l;q.fillRect(0,0,2,96);return s}
 const light=strip([0,'#7a3cff00'],[.3,'#8a55ff66'],[.62,'#39c9d0aa'],[.93,'#4dffa8f0'],[1,'#e8fff400']),pale=strip([0,'#dff0ff00'],[1,'#dff0ff55'])
 const stars=(()=>{const r=rng(99);return Array.from({length:60},()=>[r.next(),r.next()*.8,.5+r.next()*1.3,r.next()*6])})()
 let W=0,H=0
 const fit=()=>{const d=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(!w)return;W=w;H=h;cv.width=w*d;cv.height=h*d;g.setTransform(d,0,0,d,0,0);draw(last)}
 const wave=(v,x)=>{const lo=Math.floor(v.w),c=lo>=4?waves[4]:waves[Math.max(0,lo)]+(waves[Math.max(0,lo)+1]-waves[Math.max(0,lo)])*(v.w-lo);return H*.565-H*.058*(v.h+1)*Math.sin(2*Math.PI*(c*x-v.s/8))}
 function draw(t){
  if(!W)return
  const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#0a1238');sky.addColorStop(.6,'#0f3a5c');sky.addColorStop(1,'#1c6072');g.globalAlpha=1;g.fillStyle=sky;g.fillRect(0,0,W,H)
  for(const [x,y,s,p] of stars){g.globalAlpha=.35+.35*Math.sin(t/900+p);g.fillStyle='#eaf6ff';g.beginPath();g.arc(x*W,y*H,s*.75,0,7);g.fill()}
  const goal=rounds[Math.min(round,2)].goal,step=3
  // the pale curtain to match
  g.globalAlpha=.8;for(let x=0;x<W;x+=step)g.drawImage(pale,x,wave(goal,x/W)-H*.13,step,H*.13)
  // your own light
  g.globalCompositeOperation='lighter'
  for(let x=0;x<W;x+=step){const n=.5+.22*Math.sin(x*.21+t/1300)+.18*Math.sin(x*.083-t/1900)+.14*Math.sin(x*.47+t/800),y=wave(shown,x/W),h=H*(.34+.12*n);g.globalAlpha=Math.min(1,.34+.6*n+glow*.4);g.drawImage(light,x,y-h,step,h)}
  g.globalCompositeOperation='source-over'
  const trace=v=>{g.beginPath();for(let x=0;x<=W;x+=3)g.lineTo(x,wave(v,x/W))}
  g.lineJoin='round';g.globalAlpha=.3;g.strokeStyle='#4dffb0';g.lineWidth=11;trace(shown);g.stroke();g.globalAlpha=1;g.strokeStyle='#b9ffe0';g.lineWidth=4;g.stroke()
  g.setLineDash([9,7]);g.strokeStyle='#04121caa';g.lineWidth=5.5;trace(goal);g.stroke();g.strokeStyle=glow>.05?'#ffe59a':'#ffffff';g.lineWidth=3;g.stroke();g.setLineDash([])
  // snowy hills in front
  for(const [y,a,f,c] of [[.935,.028,2.1,'#5f93bd'],[.972,.02,3.3,'#d9ecf8']]){g.fillStyle=c;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=8)g.lineTo(x,H*(y+a*Math.sin(x/W*6.3*f*.5+y*30)));g.lineTo(W,H);g.fill()}
  if(glow>.02){g.globalAlpha=glow*.28;g.fillStyle='#8dffd0';g.fillRect(0,0,W,H);g.globalAlpha=1}
 }
 function frame(t){
  raf=requestAnimationFrame(frame);if(t-last<30)return
  const k=calm?1:Math.min(1,(t-last)/90);last=t;let move=glow>0
  for(const q of KEYS){let d=at[q]-shown[q];if(q==='s'){d=((d%8)+12)%8-4}if(Math.abs(d)>.004){shown[q]+=d*k;move=true}else shown[q]=at[q]}
  if(!busy&&glow>0)glow=Math.max(0,glow-.05)
  if(!calm||move)draw(calm?0:t)
 }
 function paint(){
  KEYS.forEach((k,i)=>{nums[i].textContent=at[k]+1;turns[i].style.transform=`rotate(${spin[k]*36}deg)`})
  wrap.dataset.round=round;links.innerHTML=chainArt(rounds[Math.min(round,2)].chain);talk.innerHTML=done?'The sky dances for you!':say[round];gems.forEach((e,i)=>e.classList.toggle('on',i<round||done))
 }
 function turn(k,d){
  if(done||busy)return
  const chain=rounds[round].chain,i=chain.indexOf(k),move=i<0?[k]:chain.slice(i)
  for(const q of move){at[q]=(at[q]+d+SIZE[q])%SIZE[q];spin[q]+=d}
  api.fx(move.length>1?'gear':'clink')
  KEYS.forEach((q,n)=>{nums[n].textContent=at[q]+1;turns[n].style.transform=`rotate(${spin[q]*36}deg)`})
  if(KEYS.every(q=>at[q]===rounds[round].goal[q])){
   busy=true;glow=1;wrap.dataset.busy=1;gems[round].classList.add('on');api.fx('spark')
   if(round===2){done=true;wrap.classList.add('au-won');talk.innerHTML='The sky dances for you!';timer=setTimeout(()=>{busy=false;delete wrap.dataset.busy;api.solve()},420)}
   else{talk.innerHTML='A perfect match! Here comes the next curtain.';timer=setTimeout(()=>{round++;busy=false;delete wrap.dataset.busy;api.fx('magic');paint()},1300)}
  }
 }
 const press=e=>{const b=e.target.closest('[data-k]');if(b)turn(b.dataset.k,+b.dataset.d)}
 const offs=[...root.querySelectorAll('[data-turn]')].map(el=>{
  let a0=0,moved=false;const ang=(x,y)=>Math.atan2(y-el.clientHeight*.613,x-el.clientWidth/2)*180/Math.PI
  return drag(el,{start(x,y){a0=ang(x,y);moved=false},move(x,y){let d=ang(x,y)-a0;d=(d+540)%360-180;if(Math.abs(d)>34){moved=true;a0+=Math.sign(d)*34;turn(el.dataset.turn,Math.sign(d))}},end(){if(!moved)turn(el.dataset.turn,1)}})
 })
 root.addEventListener('click',press);paint()
 const eye=new ResizeObserver(fit);eye.observe(cv);fit();raf=requestAnimationFrame(frame)
 return ()=>{clearTimeout(timer);cancelAnimationFrame(raf);eye.disconnect();offs.forEach(f=>f());root.removeEventListener('click',press)}
}
