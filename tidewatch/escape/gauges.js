// Three linked instruments. Match the level at the surface, not the fish.
const labels=['Shell','Star','Anchor']
const symbols=[
 '<path d="M-6 10L-15 0Q-17-6-12-7Q-12-12-6-11Q0-17 6-11Q12-12 12-7Q17-6 15 0L6 10Z M-6 10l-2 3H8l-2-3 M-12-7L-4 8M-6-11L-2 8M0-12V8M6-11L2 8M12-7L4 8"/>',
 '<path d="M0-15 4-4 15-4 6 3 10 14 0 7-10 14-6 3-15-4-4-4Z M0-7V0L7-2M0 0l5 6M0 0l-5 6M0 0l-7-2"/>',
 '<circle cy="-10" r="4"/><path d="M0-6V14M-7-3H7M-13 2Q-11 10 0 14Q11 10 13 2M-14 9L-13 2-7 6M14 9L13 2 7 6"/>'
]
let serial=0
const target=seed=>{
 let s=(Math.imul(seed,2654435761)>>>0)
 s=(s^(s>>>16))>>>0
 const choices=[1,2,3,4,5]
 return [0,1,2].map(()=>{const n=s%choices.length;s=Math.floor(s/choices.length);return choices.splice(n,1)[0]})
}
export function hints(seed){
 const t=target(seed)
 return ['The aquarium holds a clue for each of these three gauges.','Match each symbol to the same one on a tank. Read the number at the top of the water. Turn the wheels, then test the pressure.','Set '+labels.map((name,i)=>name.toLowerCase()+' to '+t[i]).join(', ')+'. Tap Test pressure.']
}
const each=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
const symbol=(i,x,y,size=1)=>'<g transform="translate('+x+' '+y+') scale('+size+')" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">'+symbols[i]+'</g>'
function metal(id){
 const g=(name,stops,attr='x2=".65" y2="1"')=>'<linearGradient id="'+id+name+'" '+attr+'>'+stops.map((c,i)=>'<stop offset="'+i/(stops.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>'
 return '<defs>'+
 g('rim',['#512209','#dc9d4d','#fff4bb','#cd8842','#754124','#a4621e','#f9c065','#fff4bf','#995123','#4e2309'])+
 g('dial',['#a67939','#edd9a2','#fff4d5','#f3dfac','#cea25f'],'x2=".2" y2="1"')+
 g('grip',['#ffc77c','#ff9350','#bc4020','#803421','#df5c2b','#8d3019','#f39646','#ffa965'])+
 g('blue',['#76ffea','#129caf','#087792','#034664'],'x2="0" y2="1"')+
 g('glass',['#bdf6ff66','#ebffff13','#effefc0e','#faffff55','#b8efea11'],'x2=".95" y2="0"')+
 '</defs>'
}
const svgStyle='display:block;width:100%;height:auto'
export function clue(seed){
 const id='tank'+(++serial),t=target(seed)
 const detail=[2,0,1].map((i,k)=>{
  const y=152-23*t[i]
  return `<g transform="translate(${61+k*117},0)">
  <rect x="-44" width="88" y="14" height="152" rx="16" fill="#001625" stroke="url(#${id}rim)" stroke-width="5"/>
  <rect x="-36" y="21" width="72" height="133" rx="7" fill="#0b3344"/>
  <path d="M-36 ${y}h72V152h-72Z" fill="url(#${id}blue)"/>
  <path d="M-36 ${y}h72" stroke="#c4fff8" stroke-width="3"/>
  <g fill="none" stroke="#b9ffff" opacity=".65">${each(4+2*t[i],n=>`<circle cx="${((n*19+11)%42)-11}" cy="${y+6+(n*17)%(23*t[i]-10)}" r="${1+n%3}"/>`)}</g>
  <g transform="translate(9 ${145-t[i]*9}) scale(.76)" fill="#ffc166" stroke="#905020" stroke-width="1">
  <path d="M-18 0Q-9-17 9-2L19-9V9L9 2Q-10 15-18 0Z"/><path d="M-4-7Q0 0-4 7" stroke="#fff0b7" stroke-width="4"/><circle cx="-11" cy="-1" r="1.8" fill="#172a36"/></g>
  <rect x="-36" y="22" width="72" height="130" rx="7" fill="url(#${id}glass)"/>
  <path d="M25 25V144" stroke="#f7faf8" opacity=".34" stroke-linecap="round" stroke-width="4"/>
  ${each(5,n=>`<g transform="translate(-31 ${129-23*n})"><path d="M8 0h9" stroke="#ffefcc" stroke-width="2"/><text fill="#fff1c6" stroke="#0b2433" stroke-width="4" paint-order="stroke" text-anchor="middle" y="6" font-size="18" font-weight="900">${n+1}</text></g>`)}
  <rect x="-47" y="6" width="94" height="16" rx="4" fill="url(#${id}rim)" stroke="#673615"/>
  <rect x="-47" y="154" width="94" height="15" rx="4" fill="url(#${id}rim)" stroke="#673615"/>
  <circle cy="175" r="20" fill="#09202e" stroke="url(#${id}rim)" stroke-width="3"/>
  ${symbol(i,0,175,.94)}
  <text text-anchor="middle" y="216" font-size="16" font-weight="900" fill="#ffdf9c">${labels[i]}</text></g>`
 }).join('')
 return `<div style="text-align:center;color:#ffdc8c"><svg viewBox="0 0 356 224" role="img" aria-label="${[2,0,1].map(i=>labels[i]+' tank water level '+t[i]).join(', ')}" style="${svgStyle};max-height:42vh">${metal(id)}${detail}</svg><div style="margin-top:6px;color:#fff4dc;font-size:16px">Use each waterline to set its matching gauge.</div></div>`
}
function instrument(id,i){
 const angles=n=>-120+48*n
 return `<button type="button" class="pw-valve" data-i="${i}" aria-label="Turn ${labels[i]} valve. Pressure 0">
 <svg style="${svgStyle}" aria-hidden="true" viewBox="-80 -3 160 282">
 ${metal(id)}
 <g fill="url(#${id}rim)" stroke="#49210e" stroke-width="1.5">
  <rect x="-12" y="120" width="24" height="80"/>
  <path d="M-16 139H16V150H-16Z M-16 157H16V165H-16Z"/>
  <ellipse cy="80" rx="76" ry="76" fill="#2e100b" opacity=".66"/>
  <circle cy="74" r="74"/>
  <circle cy="74" r="69" stroke="#ffdb8a" stroke-width="1"/>
  <circle cy="74" r="64" fill="#49200b"/>
  <circle cy="74" r="61" fill="url(#${id}dial)"/>
 </g>
 <g transform="translate(0 74)">
 ${each(26,n=>`<path transform="rotate(${angles(n/5)})" d="M0-57V${n%5?-53:-48}" stroke="#4d311c" stroke-width="${n%5?1.2:3.4}"/>`)}
 ${each(6,n=>`<text x="${Math.sin(angles(n)*Math.PI/180)*39}" y="${7.5-Math.cos(angles(n)*Math.PI/180)*39}" fill="#342012" font-weight="900" font-size="21" text-anchor="middle">${n}</text>`)}
 <g color="#764923">${symbol(i,0,38,.82)}</g>
 <g class="pw-needle" style="transform:rotate(-120deg)">
  <path d="M0-54L5 3L3 17H-3L-5 3Z" stroke="#5d1c14" fill="#c73a23"/><path d="M0-49V-4" stroke="#ffad6d" stroke-width="1.4"/>
 </g>
 <circle r="9" fill="url(#${id}rim)" stroke="#652e14"/><circle r="3" fill="#332017"/>
 <path d="M-57-11A58 58 0 0 1 50-30Q22-42-57-11" fill="#fff" opacity=".27"/>
 ${each(4,n=>`<g transform="rotate(${45+90*n}) translate(0 -68)"><circle r="3.5" fill="url(#${id}rim)" stroke="#663a1b"/><path d="M-2 0h4" stroke="#673616"/></g>`)}
 </g>
 <g transform="translate(0 212)">
 <circle cy="4" r="53" fill="#401009" opacity=".78"/>
 <circle r="47" fill="#501c13" stroke="#21170c" stroke-width="3"/>
 <circle r="33" fill="none" stroke="#cb9140" stroke-width="4" stroke-dasharray="2 4"/>
 <g class="pw-wheel">
 ${each(5,n=>`<g transform="rotate(${72*n})"><path d="M-6-8L-8-47Q0-57 8-47L6-8Z" fill="url(#${id}grip)" stroke="#451509" stroke-width="2"/></g>`)}
 <circle r="47" fill="none" stroke="#49180b" stroke-width="18"/>
 <circle r="47" fill="none" stroke="url(#${id}grip)" stroke-width="13"/>
 <circle r="51" fill="none" stroke="#ffc58e" stroke-width="1.7" opacity=".7"/>
 <circle r="43" fill="none" stroke="#6f1e0b" stroke-width="2"/>
 <circle cy="-47" r="7" fill="#ffe39a" stroke="#89431b" stroke-width="2"/>
 </g>
 <circle r="24" fill="url(#${id}rim)" stroke="#4d2c15" stroke-width="2"/>
 <circle r="19" fill="#082230"/>
 <text class="pw-read" y="9" text-anchor="middle" font-size="26" font-weight="900" fill="#fff0b3">0</text>
 </g></svg>
 <span>${labels[i]}</span></button>`
}
export function mount(root,api){
 const t=target(api.seed),turns=[0,0,0]
 let done=false
 root.innerHTML=`<style>
 .pw-wrap{display:grid;justify-items:center;gap:14px;text-align:center;font-weight:700}
 .pw-cab{width:min(100%,510px);position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:2%;background:repeating-linear-gradient(160deg,#fff1c406 0 1px,transparent 1px 4px),radial-gradient(ellipse at 40% 0,#ae4631,#742215 70%,#47100c);border:3px solid #c8904a;border-radius:20px;box-shadow:inset 0 0 0 2px #42200e,inset 0 1px 0 4px #fdd68e5c,0 4px 9px #0007;padding:10px 12px 12px}
 .pw-valve{min-width:0;display:flex;flex-direction:column;align-items:center;color:#ffe5ac;position:relative;text-shadow:0 2px 1px #240904;transition:filter .18s}
 .pw-valve span{font-weight:900;font-size:clamp(14px,3.8vw,17px);line-height:1.2}
 .pw-valve:active{filter:brightness(1.25)}
 .pw-needle,.pw-wheel{transform-origin:0 0;transition:transform .36s cubic-bezier(.27,1.2,.4,1.1)}
 .pw-wrap .pw-test{font-weight:900;font-size:17px;padding:10px 20px;border-radius:10px;background:linear-gradient(#fff0af,#d79c4c);box-shadow:inset 0 0 0 2px #fee2aa,0 3px #83532d;color:#211c18;min-height:43px}
 .pw-msg{font-size:16px;color:#fff1d5;margin:0;line-height:1.25}
 .pw-msg.pw-warn{color:#ffbc96}
 @media(max-height:610px) and (orientation:landscape){
 .pw-wrap{grid-template-columns:minmax(220px,1.25fr) minmax(149px,1fr);grid-template-rows:1fr 1fr;gap:10px 14px;align-items:center;margin:auto;max-width:600px}
 .pw-msg{align-self:end;max-width:230px}
 .pw-wrap .pw-cab{grid-column:1;grid-row:1/3;width:min(100%,88vh);padding:7px 9px}
 .pw-wrap .pw-test{align-self:start;padding:8px 15px}}
 </style>
 <div class="pw-wrap"><p class="pw-msg" role="status">Tap each wheel to match the aquarium water levels.</p>
 <div class="pw-cab">${each(3,i=>instrument('pwDial'+(++serial),i))}</div>
 <button type="button" class="pw-test">Test pressure</button></div>`
 const msg=root.querySelector('.pw-msg'),cab=root.querySelector('.pw-cab'),initial=msg.textContent
 function press(e){
  if(done)return
  const v=e.target.closest('.pw-valve')
  if(v){
   const i=Number(v.dataset.i),n=++turns[i],p=n%6
   api.fx('gear')
   msg.textContent=initial;msg.classList.remove('pw-warn')
   v.querySelector('.pw-needle').style.transform='rotate('+(-120+p*48)+'deg)'
   v.querySelector('.pw-wheel').style.transform='rotate('+n*60+'deg)'
   v.querySelector('.pw-read').textContent=p
   v.setAttribute('aria-label','Turn '+labels[i]+' valve. Pressure '+p)
   return
  }
  if(!e.target.closest('.pw-test'))return
  if(t.every((v,i)=>v===turns[i]%6)){
   done=true;msg.classList.remove('pw-warn');msg.textContent='Pressure steady!'
   api.fx('water');api.solve()
  }else{
   api.fx('error')
   msg.textContent='Check the water levels again. The tanks are in a different order.'
   msg.classList.add('pw-warn')
   cab.animate?.([{transform:'translateX(0)'},{transform:'translateX(4px)'},{transform:'translateX(-4px)'},{transform:'translateX(0)'}],230)
  }
 }
 root.addEventListener('click',press)
 return ()=>{root.removeEventListener('click',press)}
}
