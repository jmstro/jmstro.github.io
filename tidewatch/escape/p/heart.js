// The Heart of Light, the last puzzle of the voyage. Lead the light in, let it out through the rings, then wake the lamps in order.
import {rng,drag,css,ui,defs} from '../kit.js'
const N=8,RN=165,place=['top','top right','right','bottom right','bottom','bottom left','left','top left']
const gap=(a,b)=>{const d=Math.abs(a-b);return Math.min(d,N-d)}
const made=new Map()
function plan(seed){
 if(made.has(seed))return made.get(seed)
 const r=rng(seed*43+23);let path,edges,ends,link
 // act 1: one light path through all eight crystals and into the heart
 for(;;){
  path=[r.int(N)]
  while(path.length<N){const c=[...Array(N).keys()].filter(i=>!path.includes(i)&&gap(i,path.at(-1))<4);if(!c.length)break;path.push(r.pick(c))}
  if(path.length<N||path.slice(1).filter((v,i)=>gap(v,path[i])>1).length<4)continue
  edges=path.slice(1).map((v,i)=>[path[i],v]);const has=(a,b)=>edges.some(e=>e.includes(a)&&e.includes(b)),deg=i=>edges.filter(e=>e.includes(i)).length
  for(const [a,b] of r.shuffle([...Array(64).keys()].map(k=>[k>>3,k&7]).filter(([a,b])=>a<b&&gap(a,b)<4))){if(edges.length>=12)break;if(!has(a,b)&&deg(a)<4&&deg(b)<4)edges.push([a,b])}
  link=[...Array(N).keys()].map(i=>edges.filter(e=>e.includes(i)).map(e=>e[0]===i?e[1]:e[0]))
  ends=[path[7],r.pick(path.slice(2,6))]
  let ways=0;const walk=(i,seen,n)=>{if(n===N){if(ends.includes(i))ways++;return}for(const j of link[i])if(!(seen>>j&1))walk(j,seen|1<<j,n+1)};walk(path[0],1<<path[0],1)
  if(ways<=2)break
 }
 // act 2: three rings, five windows each, only four lamps in line with all of them
 let want,rings,taps
 for(;;){
  want=r.shuffle([0,1,2,3,4,5,6,7]).slice(0,4);const rest=[0,1,2,3,4,5,6,7].filter(i=>!want.includes(i)),extra=r.shuffle(rest)
  const goal=[0,1,2].map(k=>[...want,extra[k]])
  taps=[r.range(1,5),r.range(1,4),r.range(1,5)]
  const back=[taps[0],taps[0]+taps[1],taps[1]+taps[2]]
  rings=goal.map((g,k)=>g.map(d=>(d-back[k]+16)%8))
  const fits=k=>[0,1,2,3,4,5,6,7].filter(t=>want.every(w=>rings[k].some(d=>(d+t)%8===w))).length
  if([0,1,2].every(k=>fits(k)===1&&back[k]%8))break
 }
 // act 3: every lamp counts the linked lamps that must shine before it
 let order,num
 do{order=r.shuffle([0,1,2,3,4,5,6,7]);num=order.map((_,i)=>link[i].filter(j=>order.indexOf(j)<order.indexOf(i)).length)}while(num.filter(n=>!n).length>1||!num.some(n=>n>2))
 const p={path,edges,ends,link,want,rings,taps,order,num};if(made.size>40)made.clear();made.set(seed,p);return p
}
export const answer=seed=>{const {path,taps,order}=plan(seed);return {path,taps,order}}
const times=n=>n===1?'once':n===2?'twice':n+' times'
export function hints(seed){
 const {path,ends,taps,order}=plan(seed),say=a=>a.slice(0,-1).map(i=>place[i]).join(', ')+' and '+place[a.at(-1)]
 return ['There are three steps. First the light visits every crystal once. Then the rings let it out. Last, the lamps wake one after another.',
  'Step 1: only the '+place[ends[0]]+' and '+place[ends[1]]+' crystals have a tube to the heart, so finish at the '+place[path[7]]+' one. Step 2: set the inner ring first, then the middle, then the outer. Step 3: begin with the lamp marked 0 and count shining neighbors.',
  'Step 1: tap '+say(path.slice(1))+'. Step 2: press Inner '+times(taps[0])+', Middle '+times(taps[1])+' and Outer '+times(taps[2])+'. Step 3: wake '+say(order)+'.']
}
const glow=['#ff6b78','#ff9d4a','#ffd34d','#79dd6c','#46dccb','#4fb4ff','#8b8dff','#d883f5']
const xy=(q,i)=>{const a=i*Math.PI/4;return [q*Math.sin(a),-q*Math.cos(a)]},f=v=>v.toFixed(1),pt=(q,a)=>f(q*Math.sin(a))+' '+f(-q*Math.cos(a))
const sector=(a,b,p,q)=>`M${pt(p,a)}L${pt(q,a)}A${q} ${q} 0 0 1 ${pt(q,b)}L${pt(p,b)}A${p} ${p} 0 0 0 ${pt(p,a)}Z`
const heart='M0 38C-10 27 -40 10 -40 -13C-40 -29 -28 -37 -17 -36C-9 -35 -3 -30 0 -23C3 -30 9 -35 17 -36C28 -37 40 -29 40 -13C40 10 10 27 0 38Z'
const RS=[[57,82],[87,112],[117,142]],metal=['brass','steel','copper'],W=.19,E8=Math.PI/8
const ringArt=(k,open)=>{
 const [p,q]=RS[k];let o=''
 for(let d=0;d<8;d++){
  const a=d*Math.PI/4
  if(open.includes(d))o+=`<path d="${sector(a-E8,a-W,p,q)}${sector(a+W,a+E8,p,q)}" fill="url(#hlm${k})"/><path d="${sector(a-W,a+W,p,q)}" fill="#bff6ff" fill-opacity=".13" stroke="#3a2110" stroke-width="1.6"/><path d="M${pt(p+3,a-W+.03)}L${pt(q-4,a-W+.03)}" stroke="#fff" stroke-opacity=".6" stroke-width="1.6"/>`
  else{const [x,y]=xy((p+q)/2,d);o+=`<path d="${sector(a-E8,a+E8,p,q)}" fill="url(#hlm${k})"/><g transform="translate(${f(x)} ${f(y)}) rotate(${d*45})"><path d="M0 -7L1.8 -1.8L7 0L1.8 1.8L0 7L-1.8 1.8L-7 0L-1.8 -1.8Z" fill="#3a2110" opacity=".55"/></g>`}
 }
 return `<circle r="${(p+q)/2}" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="${q-p+5}"/>${o}<circle r="${p}" fill="none" stroke="#3a2110" stroke-width="2"/><circle r="${q}" fill="none" stroke="#3a2110" stroke-width="2"/><circle r="${q-2.4}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.3"/><circle r="${p+2.4}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.1"/>`
}
const gemArt=i=>`<path d="M0 -25L17 -12V11L0 26L-17 11V-12Z" class="hl-g" stroke="#ffe7b0" stroke-width="1.8" stroke-linejoin="round"/><path d="M0 -25L17 -12L6 -9L0 -25L-6 -9L-17 -12Z" fill="#fff" opacity=".42"/><path d="M-6 -9H6L8 9L0 26L-8 9Z" fill="#fff" opacity=".17"/><path d="M6 -9L17 -12V11L8 9Z" fill="#0a0f38" opacity=".22"/><path d="M-8 9L-17 11L0 26L17 11L8 9L0 26Z" fill="#0a0f38" opacity=".18"/>`
const act=[
 {t:'Lead the sunbeam through <b>every crystal</b>, once each, and then into the <strong>heart</strong>. Tap the next crystal.',s:'Follow the glass tubes.'},
 {t:'Turn the rings until light reaches all four <b>starred lamps</b>. Turning a ring also drags <strong>the next one out</strong>.',s:''},
 {t:'Wake all the lamps. A lamp wakes when <b>its number</b> is exactly how many <strong>linked lamps</strong> already shine.',s:'Zero needs no one.'}]
export function mount(root,api){
 const P=plan(api.seed),calm=matchMedia('(prefers-reduced-motion:reduce)').matches
 let stage=0,busy=false,done=false,trail=[P.path[0]],turn=[0,0,0],lit=[]
 const timers=new Set(),later=(g,t)=>{const k=setTimeout(()=>{timers.delete(k);g()},t);timers.add(k)}
 root.innerHTML=`<style>${css}
 .hl-w{flex:none;width:min(47vw,58vh,450px)}
 .hl-w svg{display:block;width:100%;overflow:visible;user-select:none;-webkit-user-select:none}
 .hl-n{cursor:pointer;outline:none}
 .hl-g{fill:#51618f;transition:fill .35s}
 .hl-n .hl-hal{opacity:0;transition:opacity .35s}
 .hl-n.lit .hl-g{fill:var(--c)}.hl-n.lit .hl-hal{opacity:.95}
 .hl-n:focus-visible .hl-foc{opacity:1}.hl-foc{opacity:0}
 .hl-n.next .hl-can{opacity:.9;animation:hlBeat 1.3s ease-in-out infinite}.hl-can{opacity:0}
 @keyframes hlBeat{50%{opacity:.25}}
 .hl-tube{transition:opacity .5s}
 .hl-rings,.hl-tubes,.hl-rays path,.hl-star,.hl-num{transition:opacity .5s}
 .hl-ring{transition:transform .42s cubic-bezier(.35,1.15,.5,1);cursor:pointer}
 .hl-num{font:900 25px Nunito,sans-serif;fill:#fff;stroke:#18103c;stroke-width:5px;paint-order:stroke;text-anchor:middle;dominant-baseline:central}
 .hl-heart{transition:filter .6s}.hl-heart path.hl-core{fill:#7c4a72;transition:fill .6s}
 .hl-awake .hl-heart path.hl-core{fill:url(#hlheart)}
 .hl-awake .hl-heart{filter:drop-shadow(0 0 13px #ff9fae);animation:hlPulse 1.5s ease-in-out infinite}
 @keyframes hlPulse{50%{transform:scale(1.07)}}
 .hl-flow{stroke-dasharray:10 14;animation:hlFlow .9s linear infinite}
 @keyframes hlFlow{to{stroke-dashoffset:-24}}
 .hl-steps{display:flex;gap:9px;align-items:center;justify-content:center}
 .hl-steps i{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font:900 16px Nunito,sans-serif;color:#d8c08c;border:2px solid #a07a45;background:#0b2736}
 .hl-steps i.now{color:#3b210d;border-color:#fff0bf;background:linear-gradient(#ffe9ad,#e6a548);box-shadow:0 0 13px #ffcf6a99}.hl-steps i.did{color:#06302c;background:#6fe8d2;border-color:#d6fff6}
 .hl-steps svg{width:17px;height:17px}
 .hl-keys{display:flex;gap:9px;justify-content:center;min-height:52px}
 .hl-keys .kt-key{padding:5px 8px 3px;min-width:70px;font:900 14px Nunito,sans-serif;justify-items:center;gap:1px}
 .hl-sun{opacity:0;transform:scale(.3);transition:opacity .9s,transform 1.5s cubic-bezier(.2,.8,.3,1)}
 .hl-won .hl-sun{opacity:1;transform:none}
 .hl-spin{animation:hlSpin 26s linear infinite}@keyframes hlSpin{to{transform:rotate(360deg)}}
 .hl-won .hl-n{animation:hlUp .9s ease both}@keyframes hlUp{40%{filter:brightness(1.6)}}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.hl-w{width:min(95%,50vh,560px)}}
 @media(max-height:520px) and (orientation:landscape){.hl-w{width:min(44vw,calc(100dvh - 110px))}.hl-side{gap:8px!important;max-width:min(38vw,290px)!important}.hl-steps i{width:26px;height:26px;font-size:15px}.hl-keys{min-height:48px}}
 @media(prefers-reduced-motion:reduce){.hl-n.next .hl-can,.hl-awake .hl-heart,.hl-flow,.hl-spin,.hl-won .hl-n{animation:none}.hl-ring,.hl-sun{transition:none}}
 </style><div class="kt-wrap"><div class="hl-w"><svg viewBox="-204 -204 408 408" role="group" aria-label="The Heart of Light">${defs('hl')}
 <defs><radialGradient id="hlsky" cy=".45"><stop offset="0" stop-color="#5a4a9c"/><stop offset=".45" stop-color="#2c2f7c"/><stop offset="1" stop-color="#0c1444"/></radialGradient><radialGradient id="hlheart" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff6d8"/><stop offset=".35" stop-color="#ffc07a"/><stop offset=".75" stop-color="#ff5f7d"/><stop offset="1" stop-color="#c22a5e"/></radialGradient><radialGradient id="hlray" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="205"><stop offset=".15" stop-color="#fffbe0"/><stop offset=".6" stop-color="#ffdf7a"/><stop offset="1" stop-color="#ffb64a"/></radialGradient><radialGradient id="hlday"><stop offset="0" stop-color="#fffbe4"/><stop offset=".35" stop-color="#ffe08a" stop-opacity=".95"/><stop offset=".7" stop-color="#ff9f6a" stop-opacity=".55"/><stop offset="1" stop-color="#ff7f8a" stop-opacity="0"/></radialGradient>${[['#ffeeb4','#e2a548','#a5692c','#f3c66d','#8a5220'],['#f6fcff','#a9bfd0','#5f7689','#d3e2ec','#4a5f73'],['#ffd9b8','#d97f48','#8c4224','#eda06a','#6a3018']].map((c,k)=>`<linearGradient id="hlm${k}" gradientUnits="userSpaceOnUse" x1="-${RS[k][1]*.7}" y1="-${RS[k][1]*.7}" x2="${RS[k][1]*.7}" y2="${RS[k][1]*.7}">${c.map((v,i)=>`<stop offset="${i/4}" stop-color="${v}"/>`).join('')}</linearGradient>`).join('')}${glow.map((c,i)=>`<radialGradient id="hlh${i}"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="${c}" stop-opacity=".75"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')}</defs>
 <circle r="203" fill="url(#hlbrass)" stroke="#5a3413" stroke-width="1.6"/><circle r="196" fill="#3b2110"/><circle r="194" fill="url(#hlsky)"/><circle r="190" fill="none" stroke="#e8b85e" stroke-width="1.4"/>
 ${Array.from({length:32},(_,i)=>`<circle cx="${pt(199.4,i*Math.PI/16+.098).split(' ')[0]}" cy="${pt(199.4,i*Math.PI/16+.098).split(' ')[1]}" r="2.1" fill="#fff0bf"/>`).join('')}
 <g fill="#dfe6ff" opacity=".75">${[[-70,-120,1.3],[96,-96,1],[-126,-52,1.1],[132,40,1.2],[60,132,1],[-88,104,1.3],[-28,-154,.9],[24,150,1.1],[118,-30,.8],[-140,30,.9],[70,-50,.8],[-60,60,.9],[-52,-66,1],[64,70,1]].map(([x,y,q])=>`<path d="M${x} ${y-4*q}L${x+q} ${y-q}L${x+4*q} ${y}L${x+q} ${y+q}L${x} ${y+4*q}L${x-q} ${y+q}L${x-4*q} ${y}L${x-q} ${y-q}Z"/>`).join('')}</g>
 <g class="hl-sun"><circle r="225" fill="url(#hlday)"/><g class="hl-spin" fill="#fff3bd" opacity=".5">${Array.from({length:16},(_,i)=>`<path d="M0 0L${pt(i%2?215:175,i*Math.PI/8-.045)}L${pt(i%2?215:175,i*Math.PI/8+.045)}Z"/>`).join('')}</g></g>
 <g class="hl-tubes"></g><g class="hl-rings">${[2,1,0].map(k=>`<g class="hl-ring" data-r="${k}">${ringArt(k,P.rings[k])}</g>`).join('')}</g><g class="hl-rays" pointer-events="none"></g>
 <g class="hl-heart"><circle r="50" fill="#14104a" stroke="url(#hlbrass)" stroke-width="5"/><path class="hl-core" d="${heart}" stroke="#ffe3b0" stroke-width="2.4" stroke-linejoin="round"/><path d="M0 -23L-17 -8L0 38L17 -8ZM-17 -8L-40 -13M17 -8L40 -13M-17 -8L-17 -36M17 -8L17 -36" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.5"/><path d="M-31 -17Q-29 -28 -18 -29" stroke="#fff" stroke-opacity=".8" stroke-width="4" stroke-linecap="round" fill="none"/></g>
 <g class="hl-nodes"></g></svg></div>
 <div class="kt-side hl-side"><div class="hl-steps" aria-hidden="true"><i>1</i><i>2</i><i>3</i></div><p></p><span class="kt-say" role="status"></span><div class="hl-keys"></div></div></div>`
 const g=s=>root.querySelector(s),svg=g('.hl-w svg'),tubes=g('.hl-tubes'),rays=g('.hl-rays'),ringsBox=g('.hl-rings'),nodes=g('.hl-nodes'),say=g('.kt-say'),wrap=g('.kt-wrap'),keys=g('.hl-keys'),rg=k=>g(`[data-r="${k}"]`)
 const [sx,sy]=xy(RN,P.path[0])
 nodes.innerHTML=`<g class="hl-in"><path d="M${pt(190,P.path[0]*Math.PI/4-.075)}L${pt(190,P.path[0]*Math.PI/4+.075)}L${f(sx)} ${f(sy)}Z" fill="#fff3b4" opacity=".95"/><g transform="translate(${xy(202,P.path[0]).map(f).join(' ')})"><circle r="27" fill="url(#hlglow)"/><path d="${Array.from({length:10},(_,i)=>`${i?'L':'M'}${pt(19,i*Math.PI/5)}L${pt(12.5,i*Math.PI/5+Math.PI/10)}`).join('')}Z" fill="#ffb93e" stroke="#8a4f12" stroke-width="1.3"/><circle r="10.5" fill="#ffe48a" stroke="#8a4f12" stroke-width="1.4"/></g></g>`+Array.from({length:N},(_,i)=>{const [x,y]=xy(RN,i);return `<g class="hl-n" data-n="${i}" data-tap tabindex="0" role="button" style="--c:${glow[i]}"><circle cx="${f(x)}" cy="${f(y)}" r="34" fill="#fff" opacity="0"/><g transform="translate(${f(x)} ${f(y)})"><circle class="hl-hal" r="42" fill="url(#hlh${i})"/><circle class="hl-can" r="31" fill="none" stroke="#fff6c8" stroke-width="3" stroke-dasharray="6 5"/><circle class="hl-foc" r="33" fill="none" stroke="#74fffc" stroke-width="4"/>${gemArt(i)}<path class="hl-star" d="M0 -15L4 -5.4L14.4 -4.6L6.4 2.2L8.9 12.3L0 6.8L-8.9 12.3L-6.4 2.2L-14.4 -4.6L-4 -5.4Z" fill="#ffe08a" stroke="#5b3410" stroke-width="1.8" stroke-linejoin="round" opacity="0"/><text class="hl-num" y="1" opacity="0">${P.num[i]}</text></g></g>`}).join('')
 const ns=[...nodes.querySelectorAll('.hl-n')]
 const tube=(a,b,on,flow)=>`<path d="M${a}L${b}" stroke="#0a0f3a" stroke-width="11" stroke-linecap="round"/><path d="M${a}L${b}" stroke="${on?'#ffb648':'#8fa9e8'}" stroke-opacity="${on?1:.6}" stroke-width="7.4" stroke-linecap="round"/><path d="M${a}L${b}" stroke="${on?'#fff7cf':'#dfe9ff'}" stroke-opacity="${on?1:.5}" stroke-width="${on?3.4:1.6}" ${flow?'class="hl-flow"':''}/>`
 const at=i=>xy(RN,i).map(f).join(' ')
 function lines(){
  const used=(a,b)=>stage===0?trail.some((v,i)=>i&&((v===a&&trail[i-1]===b)||(v===b&&trail[i-1]===a))):stage>1&&(lit.includes(a)||lit.includes(b))
  const bits=P.edges.map(([a,b])=>{const on=used(a,b),flip=stage===0?trail.indexOf(a)>trail.indexOf(b):!lit.includes(a);return [on,tube(at(flip?b:a),at(flip?a:b),on,on&&!calm)]})
  if(stage===0)P.ends.forEach(e=>{const on=busy&&trail.at(-1)===e;bits.push([on,tube(at(e),xy(46,e).map(f).join(' '),on,on&&!calm)])})
  tubes.innerHTML=bits.sort((a,b)=>a[0]-b[0]).map(b=>b[1]).join('')
 }
 function show(){
  root.querySelectorAll('.hl-steps i').forEach((e,k)=>{e.className=k<stage||done?'did':k===stage?'now':'';if(k<stage||done)e.innerHTML=ui.check})
  svg.dataset.stage=stage;svg.dataset.busy=busy?1:0;svg.dataset.turn=turn.join();svg.dataset.lit=(stage?lit:trail).join()
  ringsBox.style.opacity=stage===1?1:0;ringsBox.style.pointerEvents=stage===1?'':'none';tubes.style.opacity=stage===1?0:1
  g('.hl-in').style.opacity=stage?0:1
  lines()
  if(stage===1){
   turn.forEach((t,k)=>rg(k).style.transform=`rotate(${t*45}deg)`)
   const free=(k,d)=>P.rings[k].some(o=>(o+turn[k])%8===d);lit=[]
   rays.innerHTML=Array.from({length:8},(_,d)=>{const n=!free(0,d)?0:!free(1,d)?1:!free(2,d)?2:3;if(n===3)lit.push(d);const q=[60,90,120,RN][n],a=d*Math.PI/4;return `<path d="M${pt(46,a-.15)}L${pt(q,a-.13)}L${pt(q,a+.13)}L${pt(46,a+.15)}Z" fill="url(#hlray)" opacity="${n===3?1:.8}"/>`}).join('')
   svg.dataset.lit=lit.join()
  }else rays.innerHTML=''
  const end=trail.at(-1)
  ns.forEach((e,i)=>{
   const on=stage===0?trail.includes(i):lit.includes(i)
   e.classList.toggle('lit',on);e.classList.toggle('next',stage===0&&!busy&&!on&&P.link[end].includes(i))
   e.querySelector('.hl-star').setAttribute('opacity',stage===1&&P.want.includes(i)?1:0);e.querySelector('.hl-num').setAttribute('opacity',stage===2?1:0)
   e.style.opacity=stage===1&&!P.want.includes(i)&&!on?.5:1
   e.setAttribute('aria-label',place[i]+(stage===2?' lamp, number '+P.num[i]:stage===1&&P.want.includes(i)?' lamp, starred':' crystal')+(on?', shining':''))
  })
 }
 function open(k){
  stage=k;busy=false;lit=[];g('.hl-side p').innerHTML=act[k].t;say.textContent=act[k].s
  keys.innerHTML=k===0?`<button class="kt-btn" data-b="back">${ui.undo}Step back</button>`:k===1?['Inner','Middle','Outer'].map((n,i)=>`<button class="kt-key" data-t="${i}" aria-label="Turn the ${n.toLowerCase()} ring">${ui.turn}${n}</button>`).join(''):''
  show()
 }
 function next(word){
  busy=true;show();say.textContent=word;api.fx('magic');wrap.classList.add('hl-awake')
  later(()=>open(stage+1),calm?500:1300)
 }
 function crystal(i){
  if(busy||done)return
  if(stage===0){
   const k=trail.indexOf(i),end=trail.at(-1)
   if(k>=0){if(k<trail.length-1){trail=trail.slice(0,k+1);api.fx('paper');say.textContent='Back to the '+place[i]+' crystal.';show()}return}
   if(!P.link[end].includes(i)){api.fx('tap');say.textContent='No tube leads there from the shining end.';return}
   trail.push(i);api.tone(Math.min(5,trail.length-2))
   if(trail.length===N&&P.ends.includes(i)){next('The heart wakes!');return}
   say.textContent=trail.length===N?'All shine, but no tube leads to the heart here. Step back.':P.link[i].every(j=>trail.includes(j))?'A dead end. Tap an earlier crystal.':trail.length+' of 8 crystals shine.'
   show()
  }else if(stage===2){
   if(lit.includes(i)){api.fx('tap');return}
   const n=P.link[i].filter(j=>lit.includes(j)).length
   if(n!==P.num[i]){api.fx('clink');say.textContent='This lamp needs '+P.num[i]+'. Now '+(n===1?'1 linked lamp shines.':n+' linked lamps shine.');if(!calm)ns[i].lastElementChild.firstElementChild.parentNode.animate?.([{translate:'0'},{translate:'-5px'},{translate:'5px'},{translate:'0'}],{duration:260});return}
   lit.push(i);api.tone(Math.min(5,Math.floor((lit.length-1)*.75)));say.textContent=lit.length===N?'':lit.length+' of 8 lamps shine.';show()
   if(lit.length===N)finale()
  }
 }
 function spin(k){
  if(busy||done||stage!==1)return
  turn[k]++;if(k<2)turn[k+1]++
  api.fx('gear');say.textContent='';show()
  const n=P.want.filter(w=>lit.includes(w)).length
  if(n===4)next('The light is free!');else say.textContent=n+' of 4 starred lamps in the light.'
 }
 function finale(){
  done=busy=true;show();wrap.classList.add('hl-won');say.textContent='The First Light is burning!';g('.hl-side p').innerHTML='<b>Every lamp on the coast</b> can see it now.';keys.innerHTML=''
  api.fx('spark');if(!calm){ns.forEach((e,i)=>e.style.animationDelay=i*.09+'s');[0,1,2,3,4,5].forEach(k=>later(()=>api.tone(k),180+k*150))}
  later(()=>api.fx('magic'),calm?100:1150);later(()=>api.solve(),calm?500:2300)
 }
 let sweep=false,moved=false
 const hit=e=>{const n=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.hl-n');return n&&nodes.contains(n)?+n.dataset.n:-1}
 const off=drag(svg,{
  start(x,y,e){
   if(busy||done)return false
   const i=hit(e);moved=false
   if(i<0){const r=e.target.closest('[data-r]');if(r&&stage===1)spin(+r.dataset.r);return false}
   sweep=stage===0;if(!(stage===0&&i===trail.at(-1)))crystal(i)
  },
  move(x,y,e){if(sweep)(e.getCoalescedEvents?.().concat(e)||[e]).forEach(sweepTo)},
  end(){sweep=false}
 })
 function sweepTo(e){if(busy||stage!==0)return;const i=hit(e);if(i>=0&&!trail.includes(i)&&P.link[trail.at(-1)].includes(i))crystal(i);else if(i>=0&&i===trail.at(-2)&&!moved){moved=true;crystal(i)}else if(i<0)moved=false}
 const click=e=>{
  const t=e.target.closest('[data-t]');if(t){spin(+t.dataset.t);return}
  if(e.target.closest('[data-b=back]')&&!busy&&stage===0&&trail.length>1){trail.pop();api.fx('paper');say.textContent=act[0].s;show()}
 }
 const key=e=>{const n=e.target.closest('.hl-n');if(n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();crystal(+n.dataset.n)}}
 root.addEventListener('click',click);root.addEventListener('keydown',key);open(0)
 return ()=>{off();timers.forEach(clearTimeout);root.removeEventListener('click',click);root.removeEventListener('keydown',key)}
}
