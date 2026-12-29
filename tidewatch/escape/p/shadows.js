// The Shadow Garden. Stack an exact number of cubes so that both shadows fill their golden outlines.
import {rng,css,ui,defs} from '../kit.js'
const COL=['A','B','C'],rowName=['Row 1','Row 2','Row 3']
// fewest cubes that throw both shadows, and every way to do it
function best(F,S,no){
 let min=99,ways=[]
 const h=Array(9).fill(0)
 const go=(i,sum)=>{
  if(sum>min)return
  if(i===9){
   for(let k=0;k<3;k++)if(Math.max(h[k],h[k+3],h[k+6])!==F[k]||Math.max(h[k*3],h[k*3+1],h[k*3+2])!==S[k])return
   if(sum<min){min=sum;ways=[]}
   ways.push([...h]);return
  }
  const top=no.includes(i)?0:Math.min(F[i%3],S[Math.floor(i/3)])
  for(let v=0;v<=top;v++){if(v&&v!==F[i%3]&&v!==S[Math.floor(i/3)])continue;h[i]=v;go(i+1,sum+v)}
  h[i]=0
 }
 go(0,0);return {min,ways}
}
const made=new Map()
function plan(seed){
 if(made.has(seed))return made.get(seed)
 const r=rng(seed*23+7);let p
 for(let t=0;;t++){
  const no=r.shuffle([0,1,2,3,4,5,6,7,8]).slice(0,t%3?2:3),h=Array.from({length:9},(_,i)=>no.includes(i)?0:r.pick([0,0,1,1,2,2,3,3]))
  const F=[0,1,2].map(k=>Math.max(h[k],h[k+3],h[k+6])),S=[0,1,2].map(k=>Math.max(h[k*3],h[k*3+1],h[k*3+2]))
  if([...F,...S].some(v=>!v)||new Set(F).size<2||new Set(S).size<2||Math.max(...F)<3)continue
  const {min,ways}=best(F,S,no);if(min<(t<50?8:7)||ways.length>(t<60?2:4))continue
  // building a stack at every matching crossing must cost at least two cubes too many
  let plain=0;for(let i=0;i<9;i++)if(!no.includes(i)&&F[i%3]===S[Math.floor(i/3)])plain+=F[i%3]
  if(plain===min&&t<60)continue
  p={no,F,S,n:min,sol:ways[0]};break
 }
 if(made.size>40)made.clear();made.set(seed,p);return p
}
export const answer=seed=>plan(seed).sol
export function hints(seed){
 const {F,S,sol,no}=plan(seed),big=sol.indexOf(3),say=v=>v?v===1?'1 cube':v+' cubes':'nothing'
 return ['A shadow only shows the tallest stack in each line. A short stack can hide behind a tall one. The letters and numbers under the shadows match the ones on the garden floor.',
  'Save cubes: one stack can fill a place in both shadows at once. A stack of 3 belongs where '+COL[big%3]+' meets row '+(1+Math.floor(big/3))+'.',
  'Clear first. '+rowName.map((n,j)=>n+': '+COL.map((c,i)=>no.includes(j*3+i)?c+' has the roses':c+' gets '+say(sol[j*3+i])).join(', ')).join('. ')+'.']
}
const W=39,H=21.5,Z=40,OX=266,OY=134
const spot=(c,r,z=0)=>[OX+(c-r)*W,OY+(c+r)*H-z*Z]
const P=a=>a.map(q=>q.map(v=>v.toFixed(1)).join(' ')).join('L')
const tones=[['#ffc7cf','#ef7f97','#c4536f'],['#b9f5ea','#4fc3b6','#25897f'],['#fff0b8','#f2b84a','#b97c24']]
function cube(c,r,z){
 const [x,y]=spot(c,r,z),[a,b,d]=tones[z],t=y-Z
 return `<g class="sh-cube"><path d="M${P([[x-W,y],[x,y+H],[x,t+H],[x-W,t]])}Z" fill="${b}"/><path d="M${P([[x+W,y],[x,y+H],[x,t+H],[x+W,t]])}Z" fill="${d}"/><path d="M${P([[x-W,t],[x,t-H],[x+W,t],[x,t+H]])}Z" fill="${a}"/><path d="M${P([[x-W+7,t],[x,t-H+4],[x+W-7,t],[x,t+H-4]])}Z" fill="#fff" opacity=".28"/><path d="M${P([[x-W+5,y-3],[x-5,y+H-8.5]])}M${P([[x-W+5,t+8],[x-W+5,y-4]])}" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" fill="none"/><path d="M${P([[x-W,y],[x,y+H],[x+W,y],[x+W,t],[x,t-H],[x-W,t]])}Z" fill="none" stroke="#4a2142" stroke-opacity=".75" stroke-width="1.5" stroke-linejoin="round"/><path d="M${P([[x-W,t],[x,t+H],[x+W,t]])}M${P([[x,t+H],[x,y+H]])}" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="1.7"/></g>`
}
const rose=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-17 2q-4 -13 9 -15q8 -8 17 0q12 2 8 15q-17 11 -34 0Z" fill="#3f8f4c" stroke="#1d4f33" stroke-width="1.4"/><path d="M-13 -1q4 -6 9 -3M4 -9q6 0 8 5" stroke="#8fd46f" stroke-width="2" fill="none"/>${[[-9,-5,5],[3,-10,5.6],[10,-1,5],[-1,1,5.2]].map(([a,b,q])=>`<circle cx="${a}" cy="${b}" r="${q}" fill="#ff6f93" stroke="#a82e58" stroke-width="1.1"/><path d="M${a-2.4} ${b}q2.4 -4 4.4 0q-1.6 2.6 -3 .6" stroke="#ffe0e8" stroke-width="1.2" fill="none"/>`).join('')}</g>`
const U=31
function screen(y,aim,names,label){
 const x0=17,base=y+U*3+13
 return `<g><rect x="3" y="${y-2}" width="121" height="${U*3+39}" rx="9" fill="url(#shbrass)" stroke="#6a4018" stroke-width="1.4"/><rect x="9" y="${y+4}" width="109" height="${U*3+13}" rx="5" fill="url(#shcloth)" stroke="#8a5a26"/>
 ${[1,2].map(k=>`<path d="M9 ${base-k*U}H118" stroke="#a98fb0" stroke-opacity=".28" stroke-width="1" stroke-dasharray="3 4"/>`).join('')}
 <g data-now="${label}"></g><path class="sh-aim" data-aim="${label}" d="M${x0} ${base}${aim.map((h,i)=>`V${base-h*U}H${x0+(i+1)*U}`).join('')}V${base}Z" fill="none" stroke-width="3.4" stroke-linejoin="round" stroke-dasharray="7 4"/>
 ${names.map((n,i)=>`<text x="${x0+(i+.5)*U}" y="${base+18}" class="sh-t">${n}</text>`).join('')}</g>`
}
export function mount(root,api){
 const {no,F,S,n}=plan(api.seed),calm=matchMedia('(prefers-reduced-motion:reduce)').matches
 let h=Array(9).fill(0),done=false,wait
 const past=[]
 root.innerHTML=`<style>${css}
 .sh-w{flex:none;width:min(50vw,calc(56vh*1.36),500px)}
 .sh-w svg{display:block;width:100%;overflow:visible;user-select:none;-webkit-user-select:none}
 .sh-t{font:900 16.5px Nunito,sans-serif;fill:#4d2a0f;text-anchor:middle}
 .sh-e{font:900 16.5px Nunito,sans-serif;fill:#5b2f63;text-anchor:middle}
 .sh-aim{stroke:#d08a1e;transition:stroke .3s}
 .sh-aim.ok{stroke:#12a594;stroke-dasharray:none}
 .sh-now{fill:#4b3686;opacity:.82}
 .sh-floor [data-c]{cursor:pointer}
 .sh-won .sh-cubes{animation:shWin 1s ease both}
 @keyframes shWin{40%{filter:brightness(1.35) drop-shadow(0 0 12px #fff2b0)}100%{filter:brightness(1.1) drop-shadow(0 0 7px #ffe9a0)}}
 .sh-plan{display:grid;grid-template-columns:18px repeat(3,50px);grid-auto-rows:50px;gap:5px;align-items:center;justify-items:center}
 .sh-plan .sh-top{grid-column:1/-1;display:grid;grid-template-columns:18px repeat(3,50px);gap:5px;height:18px;align-self:end}
 .sh-plan b{font:900 16px/18px Nunito,sans-serif;color:#ffe6ae;text-align:center}
 .sh-plan{grid-template-rows:18px}
 .sh-plan .kt-key{width:50px;height:50px;font:900 21px Nunito,sans-serif;position:relative;overflow:hidden}
 .sh-plan .kt-key[data-h="1"]{background:linear-gradient(145deg,#ffd3da,#e8748d);color:#4a1229}
 .sh-plan .kt-key[data-h="2"]{background:linear-gradient(145deg,#c4f8ee,#3fb3a6);color:#08352f}
 .sh-plan .kt-key[data-h="3"]{background:linear-gradient(145deg,#fff3c4,#eaa93a);color:#4a2c08}
 .sh-plan .sh-no{width:50px;height:50px;border-radius:11px;background:#123626;border:2px solid #4f8a53;display:grid;place-items:center}
 .sh-tools{display:flex;gap:16px;align-items:center;justify-content:center}
 .sh-tools .kt-row{flex-direction:column;align-items:center}
 .sh-n{font:900 15px/1.25 Nunito,sans-serif;color:#9ff3e2;text-align:center}.sh-n b{display:block;font:700 27px/1.05 var(--serif,serif);color:#ffe3a0;white-space:nowrap}.sh-n.over b{color:#ff9f8a}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.sh-w{width:min(100%,50vh,560px)}}
 @media(max-height:520px) and (orientation:landscape){.sh-w{width:min(47vw,calc((100dvh - 112px)*1.36))}.sh-plan,.sh-plan .sh-top{grid-template-columns:16px repeat(3,46px);gap:4px}.sh-plan{grid-auto-rows:46px}.sh-plan .kt-key,.sh-plan .sh-no{width:46px;height:46px}.sh-tools{gap:12px}.sh-side{max-width:min(39vw,290px)!important}}
 @media(prefers-reduced-motion:reduce){.sh-won .sh-cubes{animation:none}}
 </style><div class="kt-wrap"><div class="sh-w"><svg viewBox="0 0 402 296" role="img" aria-label="The cube garden and its two shadows">${defs('sh')}
 <defs><linearGradient id="shcloth" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset=".55" stop-color="#fdebdc"/><stop offset="1" stop-color="#e6c9d6"/></linearGradient><linearGradient id="shmarb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf6"/><stop offset="1" stop-color="#d9c5d3"/></linearGradient><linearGradient id="shsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#58b4dc"/><stop offset=".45" stop-color="#bfe4ec"/><stop offset=".78" stop-color="#ffd9d2"/><stop offset="1" stop-color="#f3a9c0"/></linearGradient><radialGradient id="shpool"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><clipPath id="shclip"><rect x="139" y="12" width="254" height="274" rx="9"/></clipPath><linearGradient id="shside" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdb4c6"/><stop offset="1" stop-color="#7d6488"/></linearGradient></defs>
 ${screen(8,F,COL,'F')}${screen(156,S,['1','2','3'],'S')}
 <rect x="133" y="6" width="266" height="286" rx="13" fill="url(#shbrass)" stroke="#6a4018" stroke-width="1.4"/><rect x="139" y="12" width="254" height="274" rx="9" fill="url(#shsky)"/>
 <g clip-path="url(#shclip)"><g fill="none" stroke-width="7" opacity=".62">${['#ff8a96','#ffb27a','#ffe08a','#9fe3a4','#8fd8f2','#9fb0f7','#cba4f2'].map((c,i)=>`<path d="M${150+i*7} 210A${118-i*7} ${118-i*7} 0 0 1 ${386-i*7} 210" stroke="${c}"/>`).join('')}</g>
 ${[[160,88,1],[362,66,.8],[372,168,1.15],[150,190,1.2]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-34 9q-9 -13 6 -17q3 -15 18 -11q11 -11 22 2q16 -1 15 13q10 6 3 13Z" fill="#fff" opacity=".92"/><path d="M-34 9h64q5 -4 1 -9q-9 7 -21 3q-13 7 -24 1q-11 5 -20 5Z" fill="#f3b6cd" opacity=".75"/></g>`).join('')}
 <circle cx="272" cy="262" r="150" fill="url(#shpool)"/></g>
 <g class="sh-floor">${(()=>{const q=[spot(-.72,-.72),spot(2.72,-.72),spot(2.72,2.72),spot(-.72,2.72)],d=q.map(([x,y])=>[x,y+16]);return `<path d="M${P([q[3],q[2],d[2],d[3]])}Z" fill="#a78fae"/><path d="M${P([q[1],q[2],d[2],d[1]])}Z" fill="url(#shside)"/><path d="M${P(q)}Z" fill="url(#shmarb)" stroke="#e8b85e" stroke-width="2.6"/><path d="M${P([d[3],d[2],d[1]])}" fill="none" stroke="#e8b85e" stroke-width="2.6"/>`})()}
 ${h.map((_,i)=>{const c=i%3,r=Math.floor(i/3),[x,y]=spot(c,r);return `<path data-c="${i}" d="M${P([[x-W+2,y],[x,y-H+1],[x+W-2,y],[x,y+H-1]])}Z" fill="${(c+r)%2?'#b9d8ea':'#f6dfe6'}" stroke="#a884a0" stroke-width="1.2"/>`}).join('')}
 ${COL.map((c,i)=>{const [x,y]=spot(i,2.98);return `<text class="sh-e" x="${x-3}" y="${y+16}">${c}</text>`}).join('')}${[1,2,3].map((c,i)=>{const [x,y]=spot(2.98,i);return `<text class="sh-e" x="${x+3}" y="${y+16}">${c}</text>`}).join('')}
 <g class="sh-cubes"></g></g></svg></div>
 <div class="kt-side sh-side"><p>Stack exactly <b>${n} cubes</b> so both <strong>shadows</strong> fill their golden outlines. No cubes on the roses.</p>
 <div class="sh-tools"><div class="sh-plan" role="group" aria-label="Garden floor from above"><div class="sh-top"><i></i>${COL.map(c=>`<b>${c}</b>`).join('')}</div>${[0,1,2].map(r=>`<b>${r+1}</b>`+COL.map((c,i)=>{const k=r*3+i;return no.includes(k)?`<span class="sh-no" role="img" aria-label="${c} ${r+1}, roses"><svg viewBox="-22 -19 44 30" width="40">${rose(0,0)}</svg></span>`:`<button class="kt-key" data-c="${k}" aria-label=""></button>`}).join('')).join('')}</div>
 <div class="kt-row"><div class="sh-n" role="status"></div><button class="kt-btn" data-b="undo" aria-label="Undo">${ui.undo}</button><button class="kt-btn" data-b="clear">Clear</button></div></div></div></div>`
 const g=s=>root.querySelector(s),cubes=g('.sh-cubes'),count=g('.sh-n'),wrap=g('.kt-wrap')
 function draw(drop=-1){
  cubes.innerHTML=[0,1,2,3,4].map(s=>h.map((v,i)=>{const c=i%3,r=Math.floor(i/3);if(c+r!==s)return '';const [x,y]=spot(c,r);return no.includes(i)?rose(x,y+2,1.25):`<g data-c="${i}">${Array.from({length:v},(_,z)=>cube(c,r,z)).join('')}</g>`}).join('')).join('')
  const now=[[0,1,2].map(k=>Math.max(h[k],h[k+3],h[k+6])),[0,1,2].map(k=>Math.max(h[k*3],h[k*3+1],h[k*3+2]))]
  ;['F','S'].forEach((l,q)=>{
   const y=(q?156:8)+U*3+13,want=q?S:F;g(`[data-now=${l}]`).innerHTML=now[q].map((v,i)=>v?`<rect class="sh-now" x="${17+i*U-.3}" y="${y-v*U}" width="${U+.6}" height="${v*U}"/>`:'').join('')
   g(`[data-aim=${l}]`).classList.toggle('ok',now[q].every((v,i)=>v===want[i]))
  })
  const sum=h.reduce((a,b)=>a+b);count.innerHTML=`<b>${sum} of ${n}</b>cubes`;count.classList.toggle('over',sum>n)
  root.querySelectorAll('.sh-plan [data-c]').forEach(b=>{const i=+b.dataset.c,v=h[i];b.dataset.h=v;b.textContent=v||'';b.setAttribute('aria-label',COL[i%3]+' '+(1+Math.floor(i/3))+', '+v+(v===1?' cube':' cubes'))})
  if(drop>=0&&!calm)cubes.querySelector(`[data-c="${drop}"]>g:last-child`)?.animate?.([{transform:'translateY(-26px)',opacity:.2},{transform:'none',opacity:1}],{duration:210,easing:'cubic-bezier(.4,0,.7,1)'})
  return sum===n&&now[0].every((v,i)=>v===F[i])&&now[1].every((v,i)=>v===S[i])
 }
 const click=e=>{
  if(done)return
  const b=e.target.closest('[data-b]'),c=e.target.closest('[data-c]')
  if(b){if(b.dataset.b==='undo'){if(!past.length)return;h=past.pop();api.fx('paper')}else{if(h.some(v=>v))past.push([...h]);h=Array(9).fill(0);api.fx('gear')}draw();return}
  if(!c)return
  const i=+c.dataset.c;if(no.includes(i)){api.fx('tap');return}
  past.push([...h]);h[i]=(h[i]+1)%4
  if(draw(h[i]?i:-1)){done=true;wrap.classList.add('sh-won');count.innerHTML='<b>Perfect!</b>';api.fx('magic');wait=setTimeout(()=>api.solve(),calm?250:900)}else api.fx(h[i]?'clink':'paper')
 }
 root.addEventListener('click',click);draw()
 return ()=>{clearTimeout(wait);root.removeEventListener('click',click)}
}
