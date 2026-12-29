// Three watering cans without marks for the amount you need: pour until one of them holds exactly what the plant drinks.
import {rng,drag,css,ui} from '../kit.js'
// [three sizes, cups wanted]; the first can starts full. All take 5 to 7 pours.
const sets=[[8,5,3,4],[7,4,3,5],[7,5,3,6],[8,5,2,7],[9,5,4,6],[9,5,4,2],[9,7,2,6],[10,6,5,3],[10,7,3,2],[10,7,4,5],[10,7,5,4],[9,7,4,8],[8,4,3,6],[10,4,3,5],[10,6,5,2],[9,6,4,8],[8,5,3,7],[8,5,4,2],[10,7,6,2],[10,7,4,8],[10,5,4,7],[8,5,4,6]]
const pour=(s,cap,f,t)=>{const n=[...s],m=Math.min(s[f],cap[t]-s[t]);n[f]-=m;n[t]+=m;return n}
function plan(seed){
 const set=rng(seed*41+7).pick(sets),cap=set.slice(0,3),goal=set[3],first=[cap[0],0,0],from=new Map([[first.join(),null]]),q=[first]
 for(let i=0;i<q.length;i++){
  const s=q[i];if(s.includes(goal)){const moves=[];let k=s.join();while(from.get(k)){const [p,m]=from.get(k);moves.unshift(m);k=p}return {cap,goal,moves,end:s.indexOf(goal)}}
  for(let f=0;f<3;f++)for(let t=0;t<3;t++)if(f!==t&&s[f]&&s[t]<cap[t]){const n=pour(s,cap,f,t),k=n.join();if(!from.has(k)){from.set(k,[s.join(),[f,t]]);q.push(n)}}
 }
}
export const answer=plan
const cups=n=>n+(n===1?' cup':' cups')
export function hints(seed){
 const {cap,goal,moves,end}=plan(seed),say=m=>m.map(([f,t])=>`${cap[f]} into ${cap[t]}`).join(', then ')
 return ['A pour stops when one can is empty or the other is full. When a can is filled to the brim, look at what is left in the other one.',
  `The cans are called by their size. Start over, then pour ${say(moves.slice(0,3))}.`,
  `Start over. Pour ${say(moves)}. Now the ${cap[end]} can holds exactly ${cups(goal)}. Tap that can, then tap the plant.`]
}
// ------------------------------------------------ drawing
const BY=322,BW=94,left=[34,196,356]
const metal=[['#ffd9a8','#d9803f','#7a3a1a'],['#bff5ea','#2f9d96','#0f4f55'],['#ffb9a8','#d2453a','#701a1c']]
const tip=(i,u,cap)=>[left[i]+BW+37,BY-cap*u-13]
function can(i,cap,u){
 const x=left[i],h=cap*u,y=BY-h,[a,b,c]=metal[i],m=`url(#cnm${i})`,ex=x+BW
 return `<defs><linearGradient id="cnm${i}" x1="0" x2="1" y1="0" y2="0"><stop stop-color="${c}"/><stop offset=".22" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient><clipPath id="cnc${i}"><path d="M${x+5} ${y-7}H${ex-5}V${BY-7}Q${x+BW/2} ${BY+3} ${x+5} ${BY-7}Z"/></clipPath></defs>
 <path d="M${x+8} ${y+Math.min(h*.72,90)}Q${x-30} ${y+h*.5} ${x-19} ${y+h*.12} ${x-10} ${y-14} ${x+8} ${y+2}" stroke="#0004" stroke-width="13" fill="none" transform="translate(2 4)"/><path d="M${x+8} ${y+Math.min(h*.72,90)}Q${x-30} ${y+h*.5} ${x-19} ${y+h*.12} ${x-10} ${y-14} ${x+8} ${y+2}" stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M${x+8} ${y+Math.min(h*.72,90)}Q${x-30} ${y+h*.5} ${x-19} ${y+h*.12} ${x-10} ${y-14} ${x+8} ${y+2}" stroke="${a}" stroke-width="5" fill="none" stroke-linecap="round"/>
 <path d="M${ex-6} ${BY-10}L${ex-6} ${BY-Math.min(h*.6,46)-10}L${ex+25} ${y-9}L${ex+37} ${y-3}Z" fill="${m}" stroke="${c}" stroke-width="2.5" stroke-linejoin="round"/><path d="M${ex+17} ${y-15}L${ex+46} ${y+2}L${ex+50} ${y-15}Q${ex+45} ${y-27} ${ex+31} ${y-25}Z" fill="${m}" stroke="${c}" stroke-width="2.5" stroke-linejoin="round"/><g fill="#2a1206"><circle cx="${ex+31}" cy="${y-17}" r="1.7"/><circle cx="${ex+38}" cy="${y-13}" r="1.7"/><circle cx="${ex+44}" cy="${y-8}" r="1.7"/><circle cx="${ex+41}" cy="${y-19}" r="1.7"/></g>
 <path d="M${x} ${y-9}H${ex}V${BY-6}Q${x+BW/2} ${BY+8} ${x} ${BY-6}Z" fill="#0c3340" fill-opacity=".62" stroke="${c}" stroke-width="2.5"/>
 <g clip-path="url(#cnc${i})"><g class="cn-water" style="transform-origin:0 ${BY}px"><rect x="${x}" y="${y}" width="${BW}" height="${h}" fill="url(#cnw)"/><rect x="${x}" y="${y}" width="${BW}" height="6" fill="#d9fffb"/></g><circle class="cn-bub" cx="${x+30}" cy="${BY-14}" r="4" fill="#d9fffb" opacity=".5"/><circle class="cn-bub" cx="${x+62}" cy="${BY-20}" r="3" fill="#d9fffb" opacity=".5"/></g>
 <g stroke="#fff3cf" stroke-width="2.6" stroke-linecap="round" opacity=".85">${[...Array(cap-1)].map((_,k)=>`<path d="M${x+7} ${BY-(k+1)*u}h${(k+1)%5?11:19}"/>`).join('')}</g><path d="M${ex-14} ${y+4}V${BY-14}" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".26"/>
 <path d="M${x-4} ${BY-13}Q${x+BW/2} ${BY+3} ${ex+4} ${BY-13}V${BY-2}Q${x+BW/2} ${BY+13} ${x-4} ${BY-2}Z" fill="${m}" stroke="${c}" stroke-width="2"/><rect x="${x-5}" y="${y-16}" width="${BW+10}" height="13" rx="6" fill="${m}" stroke="${c}" stroke-width="2"/>${[14,47,80].map(k=>`<circle cx="${x+k}" cy="${y-9.5}" r="2.6" fill="#fff2cf" stroke="${c}"/>`).join('')}`
}
const plant=up=>up?`<path d="M0 0Q-5-60 0-104" stroke="#2f7a35" stroke-width="9" fill="none" stroke-linecap="round"/><g fill="#6cc24e" stroke="#1f5c2a" stroke-width="2.5" stroke-linejoin="round"><path d="M-2-30Q-26-66-58-62-54-30-2-30ZM0-46Q26-84 58-78 52-44 0-46ZM0-14Q24-36 50-28 40-4 0-14ZM-1-12Q-24-28-44-18-32 0-1-12Z"/></g><path d="M-6-33Q-28-48-48-56M6-49Q30-60 48-71" stroke="#d6f7a8" stroke-width="2" fill="none"/><circle cy="-122" r="54" fill="url(#cnglow)"/><g transform="translate(0 -122)">${[0,45,90,135,180,225,270,315].map(a=>`<path d="M0 0Q-16-13-12-30 0-43 12-30 16-13 0 0Z" fill="#ff86b8" stroke="#a02c63" stroke-width="2.4" transform="rotate(${a})"/>`).join('')}<circle r="12" fill="#ffdc5e" stroke="#b97c1a" stroke-width="2.5"/></g>`
 :`<path d="M0 0Q-2-46 10-70 28-96 42-66" stroke="#7f8a3a" stroke-width="8" fill="none" stroke-linecap="round"/><g fill="#a9a84c" stroke="#5f6126" stroke-width="2.5" stroke-linejoin="round"><path d="M0-30Q-26-46-46-20-50 4-40 14-34-14 0-30ZM4-46Q-20-70-38-48-42-32-36-24-26-42 4-46ZM2-20Q26-34 40-10 42 8 36 16 30-10 2-20Z"/></g><g transform="translate(43 -58) rotate(158)"><path d="M0-26Q17-10 11 8 0 17-11 8-17-10 0-26Z" fill="#c78a9c" stroke="#7a3f55" stroke-width="2.5"/><path d="M0-24Q-3-6 0 12" stroke="#f0cdd8" stroke-width="2.4" fill="none"/></g>`
export function mount(root,api){
 const {cap,goal}=plan(api.seed),u=Math.min(27,232/cap[0]);let now=[cap[0],0,0],past=[],pick=-1,done=false,busy=false,timers=[],moved=null
 const later=(f,ms)=>timers.push(setTimeout(f,ms)),calm=matchMedia('(prefers-reduced-motion:reduce)').matches
 const pane=[...Array(6)].map((_,i)=>`<path d="M${i*100+50} 0V330" stroke="#f6f2e2" stroke-width="7"/><path d="M${i*100+53} 0V330" stroke="#7fa995" stroke-width="2"/>`).join('')
 root.innerHTML=`<style>${css}
 .cn-board{position:relative;padding:7px;background:linear-gradient(135deg,#f3ead2,#fffaf0 10%,#cdbf9c 32%,#fff6e0 55%,#b9a67e 84%,#efe2c2)}
 .cn-board svg{display:block;width:100%;height:auto;border-radius:9px;overflow:hidden}
 .cn-hit{position:absolute;inset:7px}.cn-hit button{all:unset;position:absolute;cursor:pointer;border-radius:14px;-webkit-tap-highlight-color:transparent}.cn-hit button:focus-visible{outline:3px solid #0d8f8a;outline-offset:-3px}
 .cn-can{transition:transform .32s cubic-bezier(.3,1.2,.5,1)}.cn-can.up{transform:translateY(-20px)}.cn-can.up .cn-ring{opacity:1}.cn-ring{opacity:0;transition:opacity .2s}
 .cn-water{transition:transform .55s ease-in-out .12s}
 .cn-tag{font:900 27px Nunito,sans-serif}.cn-size{font:900 20.5px Nunito,sans-serif}
 .cn-plate rect{transition:fill .25s,stroke .25s}.cn-plate.yes rect{fill:#1b8d85;stroke:#8ff5e4}.cn-plate.yes text{fill:#eafffb}
 .cn-stream{opacity:0}.cn-stream.on{opacity:1;stroke-dasharray:16 6;animation:cnRun .25s linear infinite}@keyframes cnRun{to{stroke-dashoffset:-22}}
 .cn-plant{transform-origin:0 0}.cn-plant.bloom{animation:cnUp .9s cubic-bezier(.3,1.5,.5,1) both}@keyframes cnUp{from{transform:scale(.6)}}
 .cn-count{font-size:15px;color:#cfe9ea}
 .cn-board.won{box-shadow:0 0 0 3px #ffe9a0,0 0 36px #ffc85a}
 @media(prefers-reduced-motion:reduce){.cn-can,.cn-water{transition:none}.cn-plant.bloom,.cn-stream.on{animation:none}}
 </style><div class="kt-wrap"><div class="cn-board kt-panel kt-wide"><svg viewBox="0 0 600 404" aria-hidden="true"><defs><linearGradient id="cnsky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8fdcee"/><stop offset=".7" stop-color="#d6f5d8"/><stop offset="1" stop-color="#9ad383"/></linearGradient><linearGradient id="cnw" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#7ff0ee"/><stop offset=".35" stop-color="#2cbbd6"/><stop offset="1" stop-color="#0f76ad"/></linearGradient><linearGradient id="cnbench" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#c98a50"/><stop offset=".3" stop-color="#9a5f30"/><stop offset="1" stop-color="#5a3015"/></linearGradient><linearGradient id="cnpot" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#f0a06a"/><stop offset=".45" stop-color="#d4703c"/><stop offset="1" stop-color="#8e3f1c"/></linearGradient><radialGradient id="cnglow"><stop stop-color="#fffbd8"/><stop offset=".5" stop-color="#ffe88a" stop-opacity=".7"/><stop offset="1" stop-color="#ffd75a" stop-opacity="0"/></radialGradient></defs>
 <rect width="600" height="404" fill="url(#cnsky)"/><g fill="#5fb35a" opacity=".55"><circle cx="60" cy="300" r="70"/><circle cx="190" cy="320" r="80"/><circle cx="330" cy="310" r="74"/><circle cx="470" cy="300" r="90"/><circle cx="590" cy="310" r="70"/></g><circle cx="500" cy="60" r="70" fill="url(#cnglow)"/>${pane}<path d="M0 112H600M0 226H600" stroke="#f6f2e2" stroke-width="7"/><path d="M0 116H600M0 230H600" stroke="#7fa995" stroke-width="2"/>
 <g fill="#3f9a48" stroke="#1f5c2a" stroke-width="2"><path d="M0 0Q60 8 74 60 20 58 0 24ZM-4 40Q40 52 44 100 6 92-4 70ZM600 0Q556 4 536 44 580 52 600 26ZM70-6Q120 6 128 44 84 40 60 6Z"/></g>
 <rect y="${BY-4}" width="600" height="${404-BY+4}" fill="url(#cnbench)"/><path d="M0 ${BY+1}H600" stroke="#eab27a" stroke-width="5"/><path d="M0 ${BY+27}Q200 ${BY+21} 600 ${BY+29}M0 ${BY+56}Q300 ${BY+64} 600 ${BY+54}" stroke="#4a2611" stroke-width="2.5" fill="none" opacity=".6"/>
 ${cap.map((c,i)=>`<ellipse cx="${left[i]+BW/2+8}" cy="${BY+4}" rx="62" ry="9" fill="#000" opacity=".3"/>`).join('')}
 <g transform="translate(528 262)"><g class="cn-plant">${plant(false)}</g></g><g transform="translate(528 262)"><ellipse cy="63" rx="46" ry="9" fill="#0004"/><path d="M-37 6H37L28 56Q0 66-28 56Z" fill="url(#cnpot)" stroke="#6b2c12" stroke-width="2.6"/><rect x="-44" y="-9" width="88" height="19" rx="7" fill="url(#cnpot)" stroke="#6b2c12" stroke-width="2.6"/></g>
 <g transform="translate(528 ${BY+42})"><path d="M-46-17Q0-22 46-17L45 18Q0 23-45 18Z" fill="#fbe8bd" stroke="#7a4a20" stroke-width="3"/><path d="M-26-9Q-36 3-26 9-16 3-26-9Z" fill="#2cbbd6" stroke="#0f5f86" stroke-width="2"/><text class="cn-tag" x="10" y="10" text-anchor="middle" fill="#4a260e">${goal}</text></g>
 ${cap.map((c,i)=>`<g class="cn-can" data-can="${i}"><ellipse class="cn-ring" cx="${left[i]+BW/2}" cy="${BY-c*u/2}" rx="${BW*.85}" ry="${c*u/2+36}" fill="url(#cnglow)"/>${can(i,c,u)}</g>`).join('')}
 <path class="cn-stream" stroke="#8ff2f4" stroke-width="8" fill="none" stroke-linecap="round"/>
 ${cap.map((c,i)=>`<g class="cn-plate" data-plate="${i}" transform="translate(${left[i]+BW/2} ${BY+42})"><rect x="-59" y="-19" width="118" height="38" rx="12" fill="#fbe8bd" stroke="#7a4a20" stroke-width="3"/><text x="0" y="9" text-anchor="middle" fill="#4a260e"><tspan class="cn-tag"></tspan><tspan class="cn-size" dx="3"> of ${c}</tspan></text></g>`).join('')}</svg>
 <div class="cn-hit">${cap.map((c,i)=>`<button data-c="${i}" style="left:${(left[i]-26)/6}%;width:${(BW+72)/6}%;top:0;height:100%"></button>`).join('')}<button data-c="3" style="left:${476/6}%;width:${122/6}%;top:0;height:100%" aria-label="The thirsty plant. It needs ${cups(goal)}."></button></div></div>
 <div class="kt-side"><p>The plant needs exactly <strong>${cups(goal)}</strong>. Tap a can, then tap where to pour it.</p><span class="cn-count"></span><span class="kt-say" role="status"></span><div class="kt-row"><button class="kt-btn" data-undo aria-label="Take back one pour">${ui.undo}</button><button class="kt-btn" data-reset>${ui.reset}<span>Start over</span></button></div></div></div>`
 const $=q=>root.querySelector(q),say=$('.kt-say'),cans=[...root.querySelectorAll('.cn-can')],hit=$('.cn-hit'),wrap=$('.kt-wrap')
 const paint=()=>{
  now.forEach((v,i)=>{cans[i].querySelector('.cn-water').style.transform=`scaleY(${v/cap[i]})`;cans[i].querySelectorAll('.cn-bub').forEach(b=>b.style.opacity=v?.5:0);const p=$(`[data-plate="${i}"]`);p.querySelector('.cn-tag').textContent=v;p.classList.toggle('yes',v===goal);hit.children[i].setAttribute('aria-label',`Can that holds ${cap[i]}. It has ${cups(v)} now.`)})
  cans.forEach((g,i)=>g.classList.toggle('up',i===pick&&!busy));$('.cn-count').textContent=past.length?`${past.length} ${past.length===1?'pour':'pours'} so far`:'Every line on a can is one cup.'
  $('[data-undo]').disabled=$('[data-reset]').disabled=!past.length||busy||done
 }
 // tip can f over a point, let it run, then set it down again
 const act=(f,x,y,y2,then)=>{
  busy=true;wrap.dataset.busy=1;const g=cans[f],[tx,ty]=tip(f,u,cap[f]),dir=x<tx-60?-1:1,s=$('.cn-stream');paint()
  g.parentNode.insertBefore(g,s);g.style.transformOrigin=`${tx}px ${ty}px`;g.style.transform=calm?'':`translate(${x-tx-dir*4}px,${y-ty}px) scaleX(${dir}) rotate(38deg)`
  later(()=>{s.setAttribute('d',`M${x} ${y+4}V${y2}`);s.classList.add('on');api.fx('water');then.start?.()},calm?20:300)
  later(()=>{s.classList.remove('on');g.style.transform=''},calm?200:1000)
  later(()=>{busy=false;delete wrap.dataset.busy;g.style.transformOrigin='';then.end?.();paint()},calm?260:1330)
 }
 const choose=i=>{
  if(done||busy)return
  if(i===3){
   if(pick<0){say.textContent='Tap a can first.';return}
   if(now[pick]!==goal){api.fx('error');say.textContent=now[pick]?`That can holds ${now[pick]}. She needs exactly ${goal}.`:'That can is empty.';return}
   const f=pick;pick=-1;done=true;act(f,528,150,250,{start(){now[f]=0;paint()},end(){const p=$('.cn-plant');p.innerHTML=plant(true);p.classList.add('bloom');$('.cn-board').classList.add('won');say.textContent='She stands up and blooms!';api.fx('magic');api.solve()}});return
  }
  if(pick<0){if(!now[i]){say.textContent='That can is empty.';api.fx('error');return}pick=i;api.fx('clink');say.textContent='';paint();return}
  if(pick===i){pick=-1;api.fx('tap');paint();return}
  if(now[i]===cap[i]){say.textContent='That can is already full.';api.fx('error');return}
  const f=pick,next=pour(now,cap,f,i);pick=-1;say.textContent='';past.push(now)
  act(f,left[i]+BW/2,BY-cap[i]*u-30,BY-6,{start(){now=next;paint()},end(){if(next.includes(goal)&&!done){say.textContent=`One can holds exactly ${goal}. Now water the plant.`;api.fx('bell')}}})
 }
 const at=(x,y)=>[...hit.children].findIndex(b=>{const r=b.getBoundingClientRect(),h=hit.getBoundingClientRect();return x+h.left>=r.left&&x+h.left<r.right})
 // tap a can and a target, or drag one onto the other
 const off=drag(hit,{start(x,y){moved=at(x,y);if(moved>=0)choose(moved);else return false},end(x,y){const i=at(x,y);if(i>=0&&i!==moved&&pick===moved)choose(i);moved=null}})
 const key=e=>{const b=e.target.closest('[data-c]');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();choose(+b.dataset.c)}}
 const click=e=>{const b=e.target.closest('.kt-btn');if(!b||done||busy)return;if('undo' in b.dataset)now=past.pop();else{now=[cap[0],0,0];past=[]}pick=-1;say.textContent='';api.fx('whoosh');paint()}
 paint();hit.addEventListener('keydown',key);root.addEventListener('click',click)
 return ()=>{off();timers.forEach(clearTimeout);hit.removeEventListener('keydown',key);root.removeEventListener('click',click)}
}
