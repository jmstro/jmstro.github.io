// The marble run: six levers, four marbles. A lever clicks over each time a marble rolls past it.
import {rng,css,defs,ui} from '../kit.js'
const marks=[
 {name:'star',c:['#ffb3a2','#e2473a','#7c1418'],d:'M0-10L2.9-3.4 10-2.8 4.6 1.9 6.3 9 0 5.1-6.3 9-4.6 1.9-10-2.8-2.9-3.4Z'},
 {name:'moon',c:['#b8dcff','#2f7fe0','#123a7c'],d:'M5-9A10.6 10.6 0 1 0 5 9 9.4 9.4 0 0 1 5-9Z'},
 {name:'heart',c:['#fff3b0','#f2b32c','#8a5206'],d:'M0 9.5C-13 1-10-8.5-4.8-8.5-2-8.5-.5-6.8 0-5 .5-6.8 2-8.5 4.8-8.5 10-8.5 13 1 0 9.5Z'},
 {name:'tree',c:['#cdf7b8','#3fae52','#12532a'],d:'M-1.3 10V4.5C-10 5-11-4 0-10.5 11-4 10 5 1.3 4.5V10Z'}
]
const spots=[[210,122],[160,204],[260,204],[110,286],[210,286],[310,286]],cupX=[60,160,260,360]
const row=[0,1,1,2,2,2]
// follow all marbles; levers: 0 left, 1 right
function roll(levers){
 const l=[...levers]
 return [0,1,2,3].map(()=>{const path=[];let r=0,c=0;while(r<3){const n=r*(r+1)/2+c;path.push(n);c+=l[n];l[n]^=1;r++}return {path,cup:c}})
}
function plan(seed){
 const r=rng(seed*13+29),all=[]
 for(let k=0;k<64;k++){const l=[0,1,2,3,4,5].map(i=>k>>i&1),cups=roll(l).map(m=>m.cup);if(new Set(cups).size===4)all.push({l,cups})}
 const goal=r.pick(all),order=r.shuffle([0,1,2,3]),signs=[];goal.cups.forEach((c,i)=>signs[c]=order[i])
 const right=l=>roll(l).filter((m,i)=>signs[m.cup]===order[i]).length
 let start;do start=[0,1,2,3,4,5].map(()=>r.int(2));while(right(start)>1||start.filter((v,i)=>v!==goal.l[i]).length<3)
 return {goal:goal.l,order,signs,start}
}
export const answer=seed=>plan(seed).goal
const side=v=>v?'right':'left',place=['first','second','third','last']
export function hints(seed){
 const {goal,order,signs}=plan(seed),first=marks[order[0]].name
 return ['An arrow shows where the next marble will go. After a marble rolls past, that arrow clicks to the other side. So the top lever sends the marbles left, right, left, right, or the other way round.',
 `Begin with the ${first} marble, because it rolls first. Its cup is the ${place[signs.indexOf(order[0])]} from the left. The top arrow must point ${side(goal[0])}.`,
 `Point the arrows like this. Top: ${side(goal[0])}. Middle row: ${side(goal[1])}, ${side(goal[2])}. Bottom row: ${side(goal[3])}, ${side(goal[4])}, ${side(goal[5])}. Then press Roll.`]
}
const marble=k=>`<g><circle r="16.5" fill="#050f1c" opacity=".35" cy="2"/><circle r="16" fill="url(#maM${k})" stroke="#1c1210" stroke-width="1"/><path d="${marks[k].d}" fill="#fffdf0" stroke="#0006" stroke-width=".8"/><ellipse cx="-5" cy="-9.5" rx="5.5" ry="2.8" fill="#fff" opacity=".8" transform="rotate(-28 -5 -9.5)"/></g>`
const kids=n=>{const [x,y]=spots[n],last=row[n]===2,dy=last?66:82;return [-1,1].map(s=>`M${x} ${y}C${x} ${y+34} ${x+s*50} ${y+dy-48} ${x+s*50} ${y+dy}`)}
const cup=(x,k,i)=>`<g transform="translate(${x} 352)" class="ma-cup" data-cup="${i}"><ellipse class="ma-halo" cy="22" rx="58" ry="52" fill="url(#maglow)"/><path d="M-36 0H36L29 50Q28 56 22 56H-22Q-28 56-29 50Z" fill="url(#maK${k})" stroke="#1c1210" stroke-width="2"/><path d="M-31 6L-25 49" stroke="#fff" stroke-width="5" opacity=".35" stroke-linecap="round"/><path d="M-34 14H34M-30 47H30" stroke="#0004" stroke-width="2"/><ellipse rx="37" ry="8" fill="url(#mabrass)" stroke="#5a3414" stroke-width="1.5"/><ellipse rx="29" ry="5" fill="#160d10"/><circle cy="31" r="18" fill="#fff4d2" stroke="#5a3414" stroke-width="1.5"/><path d="${marks[k].d}" transform="translate(0 31) scale(1.35)" fill="${marks[k].c[1]}" stroke="${marks[k].c[2]}" stroke-width="1"/></g>`
const queue=i=>[176-i*37,46-i*8]
export function mount(root,api){
 const {order,signs,start}=plan(api.seed),calm=matchMedia('(prefers-reduced-motion:reduce)').matches
 let levers=[...start],busy=false,done=false,frame=0,timers=[]
 const stars=[[36,120],[70,214],[34,262],[386,116],[352,196],[388,250],[314,92],[106,150],[330,40],[372,64],[262,122]]
 root.innerHTML=`<style>${css}
 .ma-board{position:relative}
 .ma-well{background:none;overflow:visible;box-shadow:none}
 .ma-well>svg{display:block;width:100%;height:auto}
 .ma-lev{position:absolute;width:16.5%;height:16.5%;transform:translate(-50%,-50%);border:0;border-radius:50%;background:none;padding:0}
 .ma-lev:focus-visible{outline:3px solid #74fffc}
 .ma-arm{transition:transform .22s cubic-bezier(.3,1.6,.5,1)}
 .ma-ball{transition:opacity .25s}
 .ma-halo{opacity:0;transition:opacity .3s}
 .ma-cup.good .ma-halo{opacity:.95}
 .ma-tag{opacity:0;transition:opacity .2s}
 .ma-tag.on{opacity:1}
 .ma-lit .ma-face{filter:brightness(1.18)}
 .ma-lit{filter:drop-shadow(0 0 18px #ffcf6a88)}
 @media(prefers-reduced-motion:reduce){.ma-arm,.ma-ball,.ma-halo{transition:none}}
 </style><div class="kt-wrap"><div class="kt-square ma-board"><div class="kt-well ma-well"><svg viewBox="0 0 420 420" aria-hidden="true">${defs('ma')}<defs>
 ${marks.map((m,i)=>`<radialGradient id="maM${i}" cx=".35" cy=".28" r=".8"><stop stop-color="${m.c[0]}"/><stop offset=".45" stop-color="${m.c[1]}"/><stop offset="1" stop-color="${m.c[2]}"/></radialGradient><linearGradient id="maK${i}"><stop stop-color="${m.c[2]}"/><stop offset=".25" stop-color="${m.c[1]}"/><stop offset=".45" stop-color="${m.c[0]}"/><stop offset=".7" stop-color="${m.c[1]}"/><stop offset="1" stop-color="${m.c[2]}"/></linearGradient>`).join('')}
 <linearGradient id="maBlue" x2="0" y2="1"><stop stop-color="#3c74bd"/><stop offset=".55" stop-color="#22508f"/><stop offset="1" stop-color="#143463"/></linearGradient></defs>
 <path d="M12 60Q12 8 64 8H356Q408 8 408 60V396Q408 412 392 412H28Q12 412 12 396Z" fill="url(#mared)" stroke="#3c0f0c" stroke-width="2"/><path d="M19 62Q19 15 66 15H354Q401 15 401 62V394Q401 405 390 405H30Q19 405 19 394Z" fill="url(#mabrass)"/>
 <path class="ma-face" d="M26 64Q26 22 68 22H352Q394 22 394 64V390Q394 398 386 398H34Q26 398 26 390Z" fill="url(#maBlue)" stroke="#0b1f3d" stroke-width="2"/>
 <g fill="#ffdf94">${stars.map(([x,y],i)=>`<path d="M0-7L1.8-1.8 7 0 1.8 1.8 0 7-1.8 1.8-7 0-1.8-1.8Z" transform="translate(${x} ${y}) scale(${i%3?.7:1.1})" opacity="${i%2?.7:.95}"/>`).join('')}</g>
 <g fill="none" stroke-linecap="round">${['#0a1a33 44','#a8692f 39','#f0d9a6 32','#b98c50 23','#dcbc80 17'].map(q=>{const [c,w]=q.split(' ');return `<path stroke="${c}" stroke-width="${w}" d="M210 74V122${spots.flatMap((_,n)=>kids(n)).join('')}"/>`}).join('')}<path stroke="#a8692f" stroke-width="40" d="M52 20L190 50"/><path stroke="#f0d9a6" stroke-width="33" d="M52 20L190 50"/><path stroke="#dcbc80" stroke-width="20" d="M52 20L190 50"/></g>
 <path d="M172 44H248L228 80H192Z" fill="url(#mabrass)" stroke="#5a3414" stroke-width="2"/><ellipse cx="210" cy="44" rx="38" ry="8" fill="url(#mabrass)" stroke="#5a3414" stroke-width="1.5"/><ellipse cx="210" cy="44" rx="30" ry="5" fill="#160d10"/>
 ${signs.map((k,i)=>cup(cupX[i],k,i)).join('')}
 <g class="ma-balls">${order.map((k,i)=>`<g class="ma-ball" transform="translate(${queue(i)})">${marble(k)}</g>`).join('')}</g>
 ${spots.map(([x,y],n)=>`<g transform="translate(${x} ${y})"><circle r="27" fill="#0a1a33" opacity=".5" cy="3"/><circle r="25.5" fill="url(#mabrass)" stroke="#4b2a10" stroke-width="1.5"/><circle r="21" fill="#3a1a14" stroke="#7b4a1d"/><g class="ma-arm" data-arm="${n}"><path d="M-6-17H6V2H15.5L0 21-15.5 2H-6Z" fill="url(#mared)" stroke="#fff0c4" stroke-width="2.2" stroke-linejoin="round"/><path d="M-2.5-13V4" stroke="#fff" stroke-width="2.5" opacity=".45" stroke-linecap="round"/></g></g>`).join('')}
 ${cupX.map((x,i)=>`<g class="ma-tag" data-tag="${i}" transform="translate(${x+27} 344)"></g>`).join('')}
 </svg>${spots.map(([x,y],n)=>`<button class="ma-lev" data-lever="${n}" style="left:${x/4.2}%;top:${y/4.2}%"></button>`).join('')}</div></div>
 <div class="kt-side"><p>Four marbles roll one by one. When a marble passes a <b>lever</b>, the arrow clicks to the other side. Set the arrows so each marble lands in <strong>its own cup</strong>.</p>
 <button class="kt-btn gold" data-roll>${ui.play}Roll</button><span class="kt-say" role="status">Tap an arrow to turn it.</span></div></div>`
 const say=root.querySelector('.kt-say'),go=root.querySelector('[data-roll]'),board=root.querySelector('.ma-board'),arms=[...root.querySelectorAll('.ma-arm')],balls=[...root.querySelectorAll('.ma-ball')],buttons=[...root.querySelectorAll('.ma-lev')],cups=[...root.querySelectorAll('.ma-cup')],tags=[...root.querySelectorAll('.ma-tag')]
 const later=(f,ms)=>timers.push(setTimeout(f,ms))
 const show=l=>arms.forEach((a,n)=>{a.style.transform=`rotate(${l[n]?-42:42}deg)`;a.dataset.v=l[n]})
 const label=()=>buttons.forEach((b,n)=>{b.setAttribute('aria-label',`Row ${row[n]+1}, lever ${n-row[n]*(row[n]+1)/2+1}, points ${side(levers[n])}`);b.disabled=busy||done})
 const rest=()=>{balls.forEach((b,i)=>{b.style.opacity=1;b.setAttribute('transform',`translate(${queue(i)})`)});cups.forEach(c=>c.classList.remove('good'));tags.forEach(t=>t.classList.remove('on'))}
 function run(){
  busy=true;go.disabled=true;label();say.textContent='Watch them roll.';api.fx('gear')
  const trips=roll(levers),l=[...levers],gap=calm?120:560,speed=calm?.9:.3
  const lines=trips.map((t,i)=>{
   const p=document.createElementNS('http://www.w3.org/2000/svg','path'),[qx,qy]=queue(i),c=t.path.map((n,j)=>kids(n)[j<2?(t.path[j+1]-n-(row[n]+1)):(t.cup-(n-3))].replace(/^M\S+ \S+?(?=C)/,'')).join('')
   p.setAttribute('d',`M${qx} ${qy}L190 38Q210 40 210 74V122${c}`)
   const q=document.createElementNS('http://www.w3.org/2000/svg','path');q.setAttribute('d',`M${qx} ${qy}L190 38Q210 40 210 74V122`)
   return {p,len:p.getTotalLength(),head:q.getTotalLength(),next:0}
  })
  let t0=0,landed=0
  const seg=(lines[0].len-lines[0].head-66*1.05)/2
  const step=now=>{
   t0||=now;let live=false
   lines.forEach((k,i)=>{
    const at=(now-t0-i*gap)*speed;if(at<0){live=true;return}
    const s=Math.min(k.len,at);if(!k.end){const o=k.p.getPointAtLength(s);balls[i].setAttribute('transform',`translate(${o.x.toFixed(1)} ${o.y.toFixed(1)})`)}
    while(k.next<3&&s>=k.head+k.next*seg+10){const n=trips[i].path[k.next++];l[n]^=1;show(l);api.fx('clink')}
    if(s>=k.len){if(!k.end){k.end=1;landed++;const c=trips[i].cup,ok=signs[c]===order[i];balls[i].style.opacity=0;if(ok){cups[c].classList.add('good');api.tone(landed);api.fx('ping')}else api.fx('tap')
      const here=trips.filter((q,j)=>lines[j].end&&q.cup===c).length;tags[c].innerHTML=ok&&here===1?'<circle r="13" fill="#2f9a55" stroke="#fff4d2" stroke-width="2"/><path d="M-6 0L-1.5 5 6-5" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/>':'<circle r="13" fill="#5b2430" stroke="#fff4d2" stroke-width="2"/><path d="M-5-5L5 5M5-5L-5 5" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>';tags[c].classList.add('on')}}
    else live=true
   })
   if(live){frame=requestAnimationFrame(step);return}
   const n=trips.filter((q,i)=>signs[q.cup]===order[i]).length
   if(n===4){done=true;board.classList.add('ma-lit');say.textContent='Every marble is home!';api.fx('spark');api.solve();return}
   say.textContent=n?`${n} of 4 found the right cup. Think and roll again.`:'No marble found its cup yet. Think and roll again.';api.fx('error')
   later(()=>{rest();show(levers);busy=false;go.disabled=false;label()},calm?500:1500)
  }
  frame=requestAnimationFrame(step)
 }
 const press=e=>{
  const b=e.target.closest('button');if(!b||busy||done)return
  if(b.dataset.lever!==undefined){levers[+b.dataset.lever]^=1;api.fx('click');show(levers);label();say.textContent=''}
  else if(b.dataset.roll!==undefined)run()
 }
 show(levers);label();root.addEventListener('click',press)
 return ()=>{cancelAnimationFrame(frame);timers.forEach(clearTimeout);root.removeEventListener('click',press)}
}
