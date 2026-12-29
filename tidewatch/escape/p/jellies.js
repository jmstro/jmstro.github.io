// Mix glowing jellies. Every colour of light is made of red, green and blue; the right jars together fill all three tubes exactly.
import {rng,css,ui,defs} from '../kit.js'
const JARS=7
// name, the lights inside (red, green, blue), glow, dark edge
const kinds=[['red',[1,0,0],'#ff5a5f','#7c1420'],['green',[0,1,0],'#4fe07a','#0f5a30'],['blue',[0,0,1],'#5b8dff','#1a2f8a'],['yellow',[1,1,0],'#ffd84a','#8a5a08'],['pink',[1,0,1],'#ff7be3','#7d1f77'],['sea blue',[0,1,1],'#4fe8f0','#0c5c70'],['white',[1,1,1],'#f6fbff','#5a6f90']]
const memo=new Map()
const sum=(jars,m)=>jars.reduce((t,j,i)=>m>>i&1?t.map((v,c)=>v+kinds[j[0]][1][c]*j[1]):t,[0,0,0])
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*43+17)
 for(;;){
  const pick=[...r.shuffle([3,4,5]),...r.shuffle([0,1,2]).slice(0,2),...r.shuffle([0,1,2,3,4,5,6]).slice(0,2)]
  const jars=r.shuffle(pick).map(k=>[k,k===6?1:r.range(1,3)]);if(new Set(jars.map(String)).size<JARS)continue
  const all=Array.from({length:1<<JARS},(_,m)=>sum(jars,m)),same=new Map();all.forEach((t,m)=>{const k=t.join();same.set(k,(same.get(k)||[]).concat(m))})
  const bits=m=>m.toString(2).replace(/0/g,'').length
  const good=[...same.values()].filter(v=>v.length===1).map(v=>v[0]).filter(m=>{const t=all[m],b=bits(m),mixed=jars.filter((j,i)=>m>>i&1&&j[0]>2).length;return (b===3||b===4)&&mixed>=2&&Math.max(...t)<=7&&Math.min(...t)>=2&&new Set(t).size>1})
  if(!good.length)continue
  const pickOne=r.pick(good),p={jars,goal:all[pickOne],use:jars.map((_,i)=>i).filter(i=>pickOne>>i&1)};memo.set(seed,p);return p
 }
}
export const answer=seed=>plan(seed).use
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1)
export function hints(seed){
 const {jars,goal,use}=plan(seed),names=['red','green','blue'],marks=['triangle','square','circle'],out=jars.map((_,i)=>i).filter(i=>!use.includes(i))
 const big=out.find(i=>kinds[jars[i][0]][1].some((v,c)=>v*jars[i][1]>goal[c]))
 return ['The marks under a jar show the light inside it. A yellow jelly shines red and green, a pink one red and blue, a sea blue one green and blue. Compare the marks with the three tubes.',
  (big!==undefined?'Jar '+(big+1)+' alone is already too much for one tube, so leave it out. ':'Leave out jar '+(out[0]+1)+'. ')+'Jar '+(use[0]+1)+' belongs in the bowl.',
  'Reset first. Then pour in jars '+list(use.map(i=>i+1))+'. That makes '+list(names.map((n,c)=>goal[c]+' '+n+' ('+marks[c]+')'))+'.']
}
const shape=[(x,y,s,a='')=>`<path d="M${x} ${y-s}L${x+s*1.08} ${y+s*.82}H${x-s*1.08}Z" ${a}/>`,(x,y,s,a='')=>`<rect x="${x-s*.86}" y="${y-s*.86}" width="${s*1.72}" height="${s*1.72}" rx="1" ${a}/>`,(x,y,s,a='')=>`<circle cx="${x}" cy="${y}" r="${s}" ${a}/>`]
const tint=['#ff5a5f','#4fe07a','#5b8dff'],edge=['#7c1420','#0f5a30','#1a2f8a']
const jellyArt=(x,y,s,c,d,k=0)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="jl-bob" style="animation-delay:${-k*.7}s"><path d="M-9 1q-3 8 1 15M-3.500 2q3 8-1 17M3.500 2q-3 8 1 17M9 1q3 8-1 15" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" opacity=".85"/><path d="M-14 2C-14-9-8-14 0-14S14-9 14 2q-3.500 3-7 0-3.500 3-7 0-3.500 3-7 0-3.500 3-7 0Z" fill="${c}" stroke="${d}" stroke-width="1.300"/><path d="M-9-3q1.500-7 7-8" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" opacity=".85"/><circle cx="-4" cy="-2" r="1.500" fill="#14202e"/><circle cx="4" cy="-2" r="1.500" fill="#14202e"/><path d="M-2 .4q2 1.600 4 0" stroke="#14202e" stroke-width="1" fill="none" stroke-linecap="round"/></g></g>`
const spots={1:[[30,50,.95]],2:[[22,45,.74],[38,58,.74]],3:[[21,42,.62],[39,48,.62],[25,65,.62]]}
function jarArt([k,n],i){
 const [name,mix,c,d]=kinds[k],on=[0,1,2].filter(v=>mix[v]),W=60
 return `<svg viewBox="0 0 60 112" aria-hidden="true"><ellipse cx="30" cy="87" rx="25" ry="4" fill="#0007"/><path d="M9 30Q6 32 6 38V78q0 9 9 9H45q9 0 9-9V38q0-6-3-8Z" fill="#0a2b3d"/><path d="M9 36Q7 37 7 41V78q0 8 8 8H45q8 0 8-8V41q0-4-2-5Z" fill="${c}" opacity=".3"/><ellipse cx="30" cy="57" rx="22" ry="25" fill="url(#jlg${k})"/>${spots[n].map(([x,y,s],q)=>jellyArt(x,y,s,c,d,i+q*1.700)).join('')}
 <path d="M9 30Q6 32 6 38V78q0 9 9 9H45q9 0 9-9V38q0-6-3-8Z" fill="none" stroke="#c9f4f2" stroke-width="2" opacity=".8"/><path d="M12 40v34" stroke="#fff" stroke-width="3.500" stroke-linecap="round" opacity=".45"/>
 <rect x="7" y="15" width="46" height="16" rx="4" fill="url(#jlbrass)" stroke="#4e2c12" stroke-width="1.300"/><path d="M12 6h36q3 0 3 4v5H9v-5q0-4 3-4Z" fill="url(#jlbrass)" stroke="#4e2c12" stroke-width="1.300"/><text x="30" y="28" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="14.500" fill="#3b210d">${i+1}</text>
 <g transform="translate(0 100)"><rect x="1" y="-11" width="58" height="23" rx="6" fill="#071f2c" stroke="#8a6a3a" stroke-width="1.200"/>${on.map((v,q)=>{const x=30+(q-(on.length-1)/2)*(n>1?27:18);return shape[v](x-(n>1?6:0),.5,n>1?4.900:5.200,`fill="${tint[v]}" stroke="${edge[v]}" stroke-width=".8"`)+(n>1?`<text x="${x+6.300}" y="5.500" font-family="Nunito,sans-serif" font-weight="900" font-size="13.500" text-anchor="middle" fill="#fff3d2">${n}</text>`:'')}).join('')}</g></svg>`
}
export function mount(root,api){
 const {jars,goal}=plan(api.seed),MAX=9,inn=new Set();let done=false
 const tubeX=[34,71,108],y0=138,step=12.400
 const tube=c=>`<g><rect x="${tubeX[c]-12}" y="${y0-MAX*step-8}" width="24" height="${MAX*step+12}" rx="11" fill="#04161f" stroke="#c9f4f2" stroke-width="1.600" stroke-opacity=".7"/>${Array.from({length:MAX},(_,i)=>`<g data-pip="${c}-${i}" class="jl-pip">${shape[c](tubeX[c],y0-6-i*step,4.700,`fill="${tint[c]}" stroke="#fff" stroke-width=".8"`)}</g><g class="jl-hole" opacity=".55">${i<goal[c]?shape[c](tubeX[c],y0-6-i*step,4.300,`fill="none" stroke="${tint[c]}" stroke-width="1.300"`):''}</g>`).join('')}
  <path d="M${tubeX[c]-16} ${y0-goal[c]*step}h32" stroke="#4e2c12" stroke-width="5"/><path d="M${tubeX[c]-16.500} ${y0-goal[c]*step}h33" stroke="#ffcf63" stroke-width="2.600"/><rect x="${tubeX[c]-15}" y="${y0+1}" width="30" height="10" rx="4" fill="url(#jlbrass)" stroke="#4e2c12"/><path d="M${tubeX[c]-14} ${y0-MAX*step-6}q0-8 14-8t14 8z" fill="url(#jlbrass)" stroke="#4e2c12"/>
  <g transform="translate(${tubeX[c]} ${y0+23})"><text data-n="${c}" y="5" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="17" fill="#ffe9b8"></text></g></g>`
 root.innerHTML=`<style>${css}
 .jl-board{width:min(57vw,80vh,570px);flex:none}
 .jl-board>svg{display:block;width:100%;height:auto;overflow:visible}
 .jl-pip{opacity:0;transform-box:fill-box;transform-origin:50% 50%;transform:scale(.2);transition:.28s}.jl-pip.on{opacity:1;transform:none}.jl-pip.over{animation:jlOver .5s ease-in-out infinite alternate}@keyframes jlOver{to{opacity:.35}}
 .jl-jars{display:grid;grid-template-columns:repeat(7,1fr);gap:1.200%;margin-top:4px}
 .jl-jars button{position:relative;min-width:0;padding:0;border:0;background:none;border-radius:12px;line-height:0;cursor:pointer;transition:transform .25s,filter .25s}
 .jl-jars svg{width:100%;height:auto;overflow:visible}.jl-jars button:focus-visible{outline:3px solid #74fffc;outline-offset:1px}
 .jl-jars button.in{transform:translateY(-7px);filter:brightness(1.180) drop-shadow(0 0 7px #ffe49a)}.jl-jars button.in:after{content:'✓';position:absolute;right:0;top:0;width:21px;height:21px;border-radius:50%;background:#ffe08a;color:#3b210d;font:900 15px/21px Nunito,sans-serif;text-align:center;box-shadow:0 1px 4px #000a}
 .jl-bob{animation:jlBob 2.800s ease-in-out infinite alternate}@keyframes jlBob{to{transform:translateY(-3px)}}
 .jl-big path,.jl-big circle,.jl-glow,.jl-liq{transition:fill .5s,stroke .5s,opacity .5s}
 .jl-big{transform-origin:270px 78px;animation:jlSwim 3.600s ease-in-out infinite alternate}@keyframes jlSwim{from{transform:translateY(3px) rotate(-2deg)}to{transform:translateY(-4px) rotate(2deg)}}
 .jl-won .jl-big{animation:jlJoy .8s ease-in-out infinite alternate}@keyframes jlJoy{to{transform:translateY(-6px) scale(1.080)}}.jl-rays{opacity:0;transition:opacity .8s}.jl-won .jl-rays{opacity:1}
 @media(max-height:520px) and (orientation:landscape){.jl-board{width:min(55vw,calc((100dvh - 104px)*1.420),440px)}.jl-side p{font-size:15px}}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.jl-board{width:min(100%,56vh,560px)}.jl-jars{grid-template-columns:repeat(4,1fr);gap:8px 5%;width:92%;margin:10px auto 0}}
 @media(min-width:701px) and (min-height:521px) and (orientation:portrait){.jl-jars{grid-template-columns:repeat(7,1fr);width:100%;gap:1.200%}}
 @media(prefers-reduced-motion:reduce){.jl-bob,.jl-big,.jl-won .jl-big,.jl-pip.over{animation:none}}
 </style><div class="kt-wrap"><div class="jl-board"><svg viewBox="0 0 400 170" aria-hidden="true">${defs('jl')}<defs>${kinds.map(([, ,c],k)=>`<radialGradient id="jlg${k}"><stop offset="0" stop-color="${c}" stop-opacity=".75"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')}<radialGradient id="jlray"><stop offset="0" stop-color="#fffbe0" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient></defs>
 <path d="M8 2H134q8 0 8 8V152q0 14-14 14H16Q2 166 2 152V8Q2 2 8 2Z" fill="url(#jlbrass)" stroke="#4e2c12" stroke-width="1.500"/><path d="M11 8H131q5 0 5 5V150q0 10-10 10H18Q8 160 8 150V13Q8 8 11 8Z" fill="#0b2c3c" stroke="#6b3f18"/>${[0,1,2].map(tube).join('')}
 <rect x="138" y="126" width="62" height="16" fill="url(#jlcopper)" stroke="#4e2413" stroke-width="1.500"/><rect x="150" y="122" width="11" height="24" rx="3" fill="url(#jlbrass)" stroke="#4e2c12"/><rect x="180" y="122" width="11" height="24" rx="3" fill="url(#jlbrass)" stroke="#4e2c12"/>
 <circle class="jl-rays" cx="270" cy="78" r="125" fill="url(#jlray)"/><ellipse cx="270" cy="160" rx="84" ry="7" fill="#0008"/>
 <path d="M190 78C190 30 222 6 270 6S350 30 350 78 322 148 270 148 190 126 190 78Z" fill="#06222f"/><circle class="jl-glow" cx="270" cy="78" r="76" fill="#2a4a58" opacity=".5"/>
 <g class="jl-liq"><path d="M194 62q9.500-5 19 0t19 0 19 0 19 0 19 0 19 0 19 0 19 0C348 118 320 145 270 145S192 118 194 62Z" fill="#7fe8ef" opacity=".16"/><path d="M194 62q9.500-5 19 0t19 0 19 0 19 0 19 0 19 0 19 0 19 0" fill="none" stroke="#d8fff8" stroke-width="2" opacity=".6"/></g>
 <g class="jl-big"><g fill="none" stroke="#5f7f8e" stroke-width="4" stroke-linecap="round" data-t><path d="M243 86q-9 18 1 40M258 90q8 18-2 42M282 90q-8 18 2 42M297 86q9 18-1 40"/><path d="M270 90q7 20 0 44" stroke-width="7" opacity=".7"/></g><path data-b d="M226 88C226 50 244 32 270 32S314 50 314 88q-11 8-22 0-11 8-22 0-11 8-22 0-11 8-22 0Z" fill="#6f8f9c" stroke="#123040" stroke-width="2.500"/><path d="M238 70q5-22 24-28" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".75"/><circle cx="259" cy="70" r="4.500" fill="#14202e"/><circle cx="281" cy="70" r="4.500" fill="#14202e"/><circle cx="260.500" cy="68.500" r="1.500" fill="#fff"/><circle cx="282.500" cy="68.500" r="1.500" fill="#fff"/><path d="M264 78q6 5 12 0" fill="none" stroke="#14202e" stroke-width="2.500" stroke-linecap="round"/></g>
 <path d="M190 78C190 30 222 6 270 6S350 30 350 78 322 148 270 148 190 126 190 78Z" fill="none" stroke="#c9f4f2" stroke-width="3" opacity=".85"/><path d="M204 92Q198 44 234 22" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".35"/><path d="M338 60q3 26-8 46" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".3"/>
 <path d="M222 146h96l10 14q0 6-8 6H220q-8 0-8-6Z" fill="url(#jlbrass)" stroke="#4e2c12" stroke-width="1.500"/>${[232,251,270,289,308].map(x=>`<circle cx="${x}" cy="157" r="2.400" fill="#fff0b8" stroke="#6b3f18" stroke-width=".7"/>`).join('')}<path d="M250 0h40v9h-40z" fill="url(#jlbrass)" stroke="#4e2c12"/>
 <g font-family="Nunito,sans-serif" font-weight="900" text-anchor="middle"><g fill="#071f2c" stroke="#8a6a3a"></g></g></svg>
 <div class="jl-jars">${jars.map((j,i)=>`<button data-j="${i}" aria-pressed="false" aria-label="Jar ${i+1}: ${j[1]} ${kinds[j[0]][0]}">${jarArt(j,i)}</button>`).join('')}</div></div>
 <div class="kt-side jl-side"><p>Every jelly glows with the lights <strong>marked on its jar</strong>. Pour in jars until all three tubes stop at the <b>gold line</b>.</p><span class="kt-say" role="status"></span><div class="kt-row"><button class="kt-btn" data-reset>${ui.reset}Reset</button></div></div></div>`
 const $=q=>root.querySelector(q),say=$('.kt-say'),body=$('[data-b]'),legs=$('[data-t]'),glow=$('.jl-glow'),board=$('.jl-board')
 const paint=()=>{
  const now=sum(jars,[...inn].reduce((m,i)=>m|1<<i,0)),top=Math.max(...now)
  now.forEach((v,c)=>{for(let i=0;i<MAX;i++){const p=$(`[data-pip="${c}-${i}"]`);p.classList.toggle('on',i<v);p.classList.toggle('over',i<v&&i>=goal[c])}$(`[data-n="${c}"]`).textContent=v+'/'+goal[c]})
  const col=top?'rgb('+now.map(v=>Math.round(70+185*v/top)).join()+')':'#6f8f9c';body.setAttribute('fill',col);legs.setAttribute('stroke',top?col:'#5f7f8e');glow.setAttribute('fill',top?col:'#2a4a58');glow.setAttribute('opacity',top?.5:.4)
  root.querySelectorAll('[data-j]').forEach(b=>{const on=inn.has(+b.dataset.j);b.classList.toggle('in',on);b.setAttribute('aria-pressed',on)})
  const names=['red','green','blue'],over=names.filter((_,c)=>now[c]>goal[c]),need=names.filter((_,c)=>now[c]<goal[c])
  done=!over.length&&!need.length
  say.textContent=done?'What a glow!':!inn.size?'Tap a jar to pour it in. Tap again to take it out.':over.length?'Too much '+over.join(' and ')+'.':'It still needs '+need.join(' and ')+'.'
 }
 const click=e=>{
  if(done)return
  if(e.target.closest('[data-reset]')){inn.clear();paint();api.fx('paper');return}
  const b=e.target.closest('[data-j]');if(!b)return
  const i=+b.dataset.j;if(inn.has(i)){inn.delete(i);api.fx('tap')}else{inn.add(i);api.fx('water')}
  paint();if(done){board.classList.add('jl-won');api.fx('spark');api.solve()}
 }
 paint();root.addEventListener('click',click)
 return ()=>root.removeEventListener('click',click)
}
