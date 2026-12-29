// The moon calendar. The ship's log gives three facts about each of three nights; the almanac page tells what the sky and wind did that month.
import {rng,css,ui,defs} from '../kit.js'
const DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],WIND=['north','south','west','calm']
const kind=a=>a===0?0:a<7?1:a===7?2:a<14?3:a===14?4:a<21?5:a===21?6:7
const looks=['new moon','thin moon, growing','half moon, growing','fat moon, growing','full moon','fat moon, shrinking','half moon, shrinking','thin moon, shrinking']
const all=Array.from({length:28},(_,i)=>i+1),bits=n=>{let c=0;while(n){n&=n-1;c++}return c},mask=f=>all.reduce((m,d)=>f(d)?m|1<<d-1:m,0),list=m=>all.filter(d=>m>>d-1&1)
const sky=(seed,r)=>{
 const every=r.range(3,5),first=r.range(1,every),fresh=r.range(1,28),w=r.shuffle([1,2,3,4,5,6]),wind=[3,0,0,0,0,0,0];w.forEach((d,i)=>wind[d]=i>>1)
 return {every,first,fresh,wind,age:d=>(d-fresh+28)%28,glow:d=>d>=first&&(d-first)%every===0}
}
function facts(s,d,last){
 const a=s.age(d),k=kind(a),day=(d-1)%7,sum=d>9?Math.floor(d/10)+d%10:d,F=[]
 const add=(t,text,f,extra)=>F.push({t,text,m:mask(f),...extra})
 if(k%2)add('moon','The moon looked like this.',x=>kind(s.age(x))===k,{moon:[0,4,0,10,0,18,0,24][k]})
 if(k%4)add('side',k<4?'Each night the moon was growing.':'Each night the moon was shrinking.',x=>k<4?s.age(x)>0&&s.age(x)<14:s.age(x)>14)
 add('lights',s.glow(d)?'The northern lights were dancing.':'There were no northern lights.',x=>s.glow(x)===s.glow(d))
 add('wind',s.wind[day]===3?'The air was calm. No wind at all.':'The '+WIND[s.wind[day]]+' wind filled the sails.',x=>s.wind[(x-1)%7]===s.wind[day])
 add('day',day===0||day===6?'It was a Saturday or a Sunday.':'It was a '+DAYS[day]+'.',x=>day===0||day===6?(x-1)%7===0||(x-1)%7===6:(x-1)%7===day)
 if(d>9)add('sum','The two digits of the night add up to '+sum+'.',x=>x>9&&Math.floor(x/10)+x%10===sum)
 add('odd','The number of the night is '+(d%2?'odd.':'even.'),x=>x%2===d%2)
 if(last){const g=d-last;if(g<=7)add('gap','Not more than a week had passed.',x=>x-last<=7);if(g>7)add('gap','More than a week had passed.',x=>x-last>7)}
 return F
}
function plan(seed){
 const r=rng(seed*71+3)
 for(;;){
  const s=sky(seed,r),nights=[r.range(2,9),r.range(10,18),r.range(19,28)],used={},entries=[]
  nights.forEach((d,i)=>{
   const last=i?nights[i-1]:0,F=facts(s,d,last),after=mask(x=>x>last),good=[]
   for(let a=0;a<F.length;a++)for(let b=a+1;b<F.length;b++)for(let c=b+1;c<F.length;c++){
    const T=[F[a],F[b],F[c]],t=T.map(f=>f.t),m=T.map(f=>f.m&after)
    if(bits(m[0]&m[1]&m[2])!==1||bits(m[0]&m[1])<2||bits(m[0]&m[2])<2||bits(m[1]&m[2])<2)continue
    if(t.includes('moon')&&t.includes('side')||t.includes('sum')&&t.includes('odd'))continue
    const sun=t.filter(q=>['moon','side','lights','wind'].includes(q)).length;if(sun<2)continue
    good.push([T,sun*2+(t.includes('moon')?3:0)-t.reduce((n,q)=>n+(used[q]||0)*1.5,0)+r.next()*2])
   }
   if(!good.length)return
   const T=r.shuffle(good.sort((a,b)=>b[1]-a[1])[0][0]);T.forEach(f=>used[f.t]=(used[f.t]||0)+1);entries.push({d,last,facts:T})
  })
  if(entries.length===3&&used.moon&&used.lights&&used.wind)return {s,nights,entries}
 }
}
const cache={};const deal=seed=>cache[seed]??=plan(seed)
export const answer=seed=>deal(seed).nights
export function hints(seed){
 const {entries,nights}=deal(seed),e=entries[0],best=[...e.facts].sort((a,b)=>bits(a.m)-bits(b.m)),t=f=>f.t==='moon'?'the picture of the moon':'“'+f.text.replace(/\.$/,'')+'”'
 return ['The almanac page tells what the moon, the northern lights and the wind did this month. Open it with the book button, then check one line of the log at a time.',
  'Start with the line that leaves the fewest nights. For the first night that is '+t(best[0])+'. It leaves only the nights '+list(best[0].m).join(', ')+'. Now test those with '+t(best[1])+'.',
  'Tap night '+nights[0]+' and press Stamp it. Then do the same with night '+nights[1]+', and last with night '+nights[2]+'.']
}
// moon of a given age (0 new, 14 full), light on the right while it grows
let uid=0
export function moonArt(age,size=30,cls=''){
 const c=Math.cos(age/28*2*Math.PI),rx=Math.abs(c)*20,grow=age<=14,i='mnm'+(uid++),d=age===0?'':`M0-20A20 20 0 0 ${grow?1:0} 0 20A${rx} 20 0 0 ${(grow?c>0:c>0)?(grow?0:1):(grow?1:0)} 0-20Z`
 return `<svg viewBox="-24 -24 48 48" width="${size}" height="${size}" class="${cls}" aria-hidden="true"><defs><radialGradient id="${i}" cx=".4" cy=".35"><stop offset="0" stop-color="#fffbe6"/><stop offset=".7" stop-color="#f3dfa4"/><stop offset="1" stop-color="#cfae66"/></radialGradient></defs><circle r="22" fill="#c99b56"/><circle r="20.6" fill="#16294d"/><path d="M-9-6a4 4 0 1 0 .1 0M6 5a3 3 0 1 0 .1 0" fill="#22396a"/><path d="${d}" fill="url(#${i})"/><g fill="#b8934a" opacity="${age>7&&age<21?.4:0}"><circle cx="-3" cy="-7" r="3.4"/><circle cx="4" cy="6" r="4.2"/><circle cx="-1" cy="11" r="2"/></g></svg>`
}
const tiny={lights:'<path d="M2 17c3-9 6-9 9-3s6 6 11-6" stroke="#138a63" stroke-width="2.6" fill="none"/><path d="M4 9V4M8 7V2M13 11V5M18 10V4" stroke="#7a4fc0" stroke-width="2"/>',wind:'<path d="M2 9h12a3 3 0 1 0-3-3M2 14h16a3 3 0 1 1-3 3" stroke="#2f6f9a" stroke-width="2.4" fill="none"/>',day:'<rect x="3" y="4" width="18" height="17" rx="3" fill="#fff8e3" stroke="#a33b2c" stroke-width="2"/><path d="M3 10h18M8 2v4M16 2v4" stroke="#a33b2c" stroke-width="2"/>',sum:'<path d="M4 8h7M7.5 4.5v7M14 8h7M4 17h16" stroke="#7a4b1c" stroke-width="2.4"/>',odd:'<circle cx="7" cy="8" r="3" fill="#7a4b1c"/><circle cx="16" cy="8" r="3" fill="#7a4b1c"/><circle cx="11.5" cy="17" r="3" fill="none" stroke="#7a4b1c" stroke-width="2"/>',gap:'<path d="M3 12h17M15 6l6 6-6 6" stroke="#7a4b1c" stroke-width="2.6" fill="none"/>',side:'<path d="M12 3a9 9 0 1 0 0 18 7 9 0 0 1 0-18Z" fill="#7a4b1c"/>'}
const mark=f=>f.t==='moon'?moonArt(f.moon,30):`<svg viewBox="0 0 24 24" width="26" height="26" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${tiny[f.t]}</svg>`
export function clue(seed){
 const {s}=deal(seed),key=[[0,'New moon'],[7,'Half, growing'],[14,'Full moon'],[21,'Half, shrinking']].map(([a,n])=>[(s.fresh+a-1)%28+1,a,n]).sort((a,b)=>a[0]-b[0])
 const between=a=>moonArt((a+4)%28,22),days=k=>DAYS.filter((_,i)=>s.wind[i]===k).join(', ')
 return `<div style="background:linear-gradient(120deg,#f6e7c1,#dcc088);color:#3b2413;border-radius:12px;padding:10px 14px;font:700 15px/1.32 Nunito,sans-serif;text-align:left;box-shadow:inset 0 0 26px #a4752f66">
 <div style="font:700 1.12rem Lora,serif;text-align:center;margin-bottom:5px;border-bottom:1.5px solid #a4752f88;padding-bottom:3px">The sky this month</div>
 <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:2px;text-align:center;margin-bottom:5px">${key.map(([d,a,n],i)=>`<div style="flex:1.3;line-height:1.15;font-size:13.5px">${moonArt(a,38)}<br><b style="color:#a02b1f;font-size:15px">Night ${d}</b><br>${n}</div>${i<3?`<div style="flex:.5;padding-top:8px">${between(a)}</div>`:''}`).join('')}</div>
 <div style="display:grid;grid-template-columns:24px 1fr;gap:4px 8px;align-items:center"><span style="line-height:0">${moonArt(4,24)}</span><span>Light on the right: the moon grows. Light on the left: it shrinks.</span>
 ${mark({t:'lights'})}<span>Northern lights: first on night <b style="color:#a02b1f">${s.first}</b>, then every <b style="color:#a02b1f">${s.every}</b> nights.</span>
 ${mark({t:'wind'})}<span>North wind: ${days(0)}. South wind: ${days(1)}. West wind: ${days(2)}. Calm: Sunday.</span></div></div>`
}
const intro=['The Marigold set sail.','Later, she met the first ice.','Last of all, she came home.']
const boat='<svg viewBox="0 0 30 30" width="22" height="22" aria-hidden="true"><path d="M14 3V21M15.5 5Q25 11 24 18H15.5ZM12.5 8Q7 13 6 18H12.5Z" fill="#fff6d8" stroke="#5a3413" stroke-width="1.3" stroke-linejoin="round"/><path d="M3 20H27Q25 27 20 27H10Q5 27 3 20Z" fill="#a8432f" stroke="#5a1d14" stroke-width="1.3"/></svg>'
export function mount(root,api){
 const {s,nights,entries}=deal(api.seed);let step=0,pick=0,crossed=new Set(),done=false,timer
 root.innerHTML=`<style>${css}
 .mn-dial{position:relative;flex:none;width:min(54vw,calc((100dvh - 250px)*1.42),470px);padding:10px}
 .mn-face{padding:7px 9px 9px;background:radial-gradient(ellipse at 50% 0,#28508c,#0f2350 70%);border-radius:10px;box-shadow:inset 0 0 0 2px #e2b36a,inset 0 0 0 4px #0b1a3c,inset 0 0 26px #0008}
 .mn-row{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}
 .mn-row small{font:800 13.5px Nunito,sans-serif;color:#ffdf9e;text-align:center;padding-bottom:3px}
 .mn-row button{position:relative;aspect-ratio:1;padding:0;min-width:0;border-radius:50%;border:2px solid #b98a48;background:radial-gradient(circle at 38% 30%,#3a62a4,#152a5a 72%);color:#fdf3d6;font:800 clamp(16px,2.2vw,21px) Lora,serif;box-shadow:0 2px 4px #0008,inset 0 1px 2px #fff4;display:grid;place-items:center;transition:transform .15s,background .3s,opacity .2s}
 .mn-row button:focus-visible{outline:3px solid #74fffc;z-index:2}
 .mn-row .pick{background:radial-gradient(circle at 38% 30%,#fff6d2,#f0b84e 75%);color:#4a2a0c;border-color:#fff3c4;transform:scale(1.1);box-shadow:0 0 14px #ffc95e}
 .mn-row .out{opacity:.5}.mn-row .out:after{content:'';position:absolute;inset:14%;background:linear-gradient(45deg,#0000 46%,#ff9a86 46% 54%,#0000 54%),linear-gradient(-45deg,#0000 46%,#ff9a86 46% 54%,#0000 54%)}
 .mn-row .won{border-color:#8dfce4;box-shadow:0 0 12px #58f3d8;opacity:1}.mn-row .won svg:first-child{width:100%;height:100%;position:absolute;inset:0}.mn-row .won svg:last-child{position:absolute;right:-7px;bottom:-6px;filter:drop-shadow(0 1px 2px #000a)}
 .mn-row .sky svg{width:100%;height:100%;position:absolute;inset:0}
 .mn-log{width:100%;background:linear-gradient(110deg,#f8eac6,#e0c48d);color:#3b2413;border-radius:9px;padding:8px 12px 9px;text-align:left;box-shadow:0 4px 10px #0007,inset 0 0 18px #a4752f55}
 .mn-log h3{margin:0 0 5px;font:700 17px Lora,serif;color:#8c2a1e;display:flex;align-items:center;gap:7px}
 .mn-log div{display:grid;grid-template-columns:32px 1fr;gap:8px;align-items:center;min-height:32px;font:700 15.5px/1.22 Nunito,sans-serif;border-radius:6px;transition:background .3s}
 .mn-log div>:first-child{justify-self:center}.mn-log .no{background:#d4422e3d;box-shadow:inset 3px 0 #c0392b}
 .mn-side{max-width:320px}.mn-side p{font-size:clamp(15.5px,1.9vw,18.5px)}
 .mn-dots{display:flex;gap:6px;margin-left:auto}.mn-dots i{width:9px;height:9px;border-radius:50%;border:1.5px solid #8c2a1e}.mn-dots .on{background:#8c2a1e}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.mn-dial{width:min(100%,54vh,600px)}.mn-side{max-width:420px;width:100%}}
 @media(max-height:520px) and (orientation:landscape){.mn-dial{width:min(50vw,calc((100dvh - 122px)*1.44),390px);padding:6px}.mn-face{padding:4px 7px 7px}.mn-row{gap:3px}.mn-side{gap:6px;max-width:min(41vw,310px)}.mn-side p{font-size:14.5px;line-height:1.2}.mn-log{padding:5px 9px 6px}.mn-log h3{font-size:15.5px;margin-bottom:2px}.mn-log div{font-size:14.5px;min-height:31px}.mn-side .kt-say{min-height:0}.mn-foot{gap:8px;flex-wrap:nowrap;align-items:center}}
 @media(max-width:700px) and (max-height:520px) and (orientation:landscape){.mn-dial{width:min(54vw,calc((100dvh - 118px)*1.44))}.mn-side{max-width:270px}}
 .mn-foot{align-items:center}
 .mn-won{box-shadow:0 0 0 3px #62ebda,0 0 34px #4dffc088,0 6px 14px #010d18b0}
 @media(prefers-reduced-motion:reduce){.mn-row button{transition:none}}
 </style><div class="kt-wrap"><div class="kt-panel mn-dial"><div class="mn-face"><div class="mn-row">${DAYS.map(d=>`<small>${d.slice(0,3)}</small>`).join('')}${all.map(d=>`<button data-n="${d}">${d}</button>`).join('')}</div></div></div>
 <div class="kt-side mn-side"><p>Which night was it? Check the log against the <strong>almanac page</strong>. Tap a night to choose it. Tap again to cross it out.</p><div class="mn-log"></div><div class="kt-row mn-foot"><button class="kt-btn gold" data-n="go">${ui.check}Stamp it</button><span class="kt-say" role="status"></span></div></div></div>`
 const log=root.querySelector('.mn-log'),say=root.querySelector('.kt-say'),cells=[...root.querySelectorAll('.mn-row button')],go=root.querySelector('[data-n=go]'),dial=root.querySelector('.mn-dial')
 const write=()=>{const e=entries[Math.min(step,2)];log.innerHTML=`<h3>${intro[Math.min(step,2)]}<span class="mn-dots">${[0,1,2].map(i=>`<i class="${i<step?'on':''}"></i>`).join('')}</span></h3>`+e.facts.map(f=>`<div>${mark(f)}<span>${f.text}</span></div>`).join('')}
 const paint=()=>{cells.forEach((b,i)=>{const d=i+1,w=nights.indexOf(d),won=w>=0&&w<step;b.className=won?'won':done?'sky':d===pick?'pick':crossed.has(d)?'out':'';if(won||done)b.innerHTML=moonArt(s.age(d),40)+(won?boat:'');else if(b.textContent!==String(d))b.textContent=d;b.setAttribute('aria-label','Night '+d+(won?', stamped':d===pick?', chosen':crossed.has(d)?', crossed out':''));b.setAttribute('aria-pressed',d===pick)});go.disabled=!pick||done}
 const press=e=>{
  const b=e.target.closest('[data-n]');if(!b||done)return
  if(b.dataset.n!=='go'){
   const d=+b.dataset.n;if(nights.indexOf(d)>=0&&nights.indexOf(d)<step)return
   if(d===pick){pick=0;crossed.add(d);api.fx('paper')}else if(crossed.has(d)){crossed.delete(d);api.fx('paper')}else{pick=d;api.fx('tap')}
   say.textContent='';log.querySelectorAll('.no').forEach(q=>q.classList.remove('no'));paint();return
  }
  if(!pick)return
  const en=entries[step],bad=en.facts.findIndex(f=>!(f.m>>pick-1&1)),late=pick>en.last
  if(bad<0&&late){
   step++;pick=0;crossed.clear();api.fx(step<3?'bell':'spark')
   if(step===3){done=true;say.textContent='Every night is found!';dial.classList.add('mn-won');write();paint();timer=setTimeout(()=>api.solve(),500);return}
   say.textContent='Yes! That was the night.';write();paint();return
  }
  api.fx('error');say.textContent=bad<0?'That was before the last stamp.':'Night '+pick+' does not fit this line.';if(bad>=0)log.querySelectorAll('div')[bad].classList.add('no')
  dial.classList.remove('kt-shake');void dial.offsetWidth;dial.classList.add('kt-shake')
 }
 root.addEventListener('click',press);write();paint()
 return ()=>{clearTimeout(timer);root.removeEventListener('click',press)}
}
