// The great dial: three numbers, each hidden in the words on an engraved coin.
import {rng,css,ui,defs} from '../kit.js'
import {sign} from './glyphs.js'
const TOP=30,signs=['fish','star','shell'],spin=360/TOP
// Each rule: words for the coin, a test that finds the number, and why (for the hints). a and b are the numbers of the first two coins.
const first=[
 n=>{const d=Math.floor(n/10)*10,s=n%10+d/10;return n%10&&d?{say:`I am between ${d} and ${d+10}. My two digits add up to ${s}.`,ok:v=>v>d&&v<d+10&&v%10+Math.floor(v/10)===s,why:`${d/10} plus ${n%10} makes ${s}`}:null},
 (n,r)=>{if(n%6)return null;const lo=n-r.range(2,5),hi=n+r.range(2,5);return {say:`I am even. I am more than ${lo} and less than ${hi}. Count by threes and you will say me.`,ok:v=>v%2===0&&v%3===0&&v>lo&&v<hi,why:'it is even and you say it when you count by threes'}},
 (n,r)=>{if(n%5||n%2===0)return null;const lo=n-r.range(3,8),hi=n+r.range(3,8);return lo<1?null:{say:`I am odd. I am more than ${lo} and less than ${hi}. Count by fives and you will say me.`,ok:v=>v%2===1&&v%5===0&&v>lo&&v<hi,why:'it is odd and you say it when you count by fives'}},
 (n,r)=>{const k=r.range(3,9);return {say:`Double me, then add ${k}. Now you have ${n*2+k}.`,ok:v=>v*2+k===n*2+k,why:`${n} and ${n} is ${n*2}, and ${k} more is ${n*2+k}`}}
]
const second=[
 (a,A,r)=>{if(a%2)return null;const k=r.range(1,6);return {n:a/2+k,say:`I am half of the ${A} number, and then ${k} more.`,ok:(v,a)=>v===a/2+k,why:`half of ${a} is ${a/2}, and ${k} more is ${a/2+k}`}},
 (a,A,r)=>{const n=r.range(3,a-2);if(n<3||n===a)return null;return {n,say:`I am smaller than the ${A} number. Together we make ${a+n}.`,ok:(v,a0)=>v<a0&&v+a0===a+n,why:`${a} and ${n} make ${a+n}`}},
 (a,A,r)=>{const d=r.range(4,9),n=a+d;return {n,say:`Start at the ${A} number and take ${d} steps up. There I am.`,ok:(v,a)=>v===a+d,why:`${a} plus ${d} is ${n}`}}
]
const third=[
 (a,b,A,B,r)=>{const n=r.range(3,29);return {n,say:`Add all three numbers. You get ${a+b+n}.`,ok:(v,a0,b0)=>v+a0+b0===a+b+n,why:`${a}, ${b} and ${n} make ${a+b+n}`}},
 (a,b,A,B)=>(a+b)%2||Math.abs(a-b)<4?null:{n:(a+b)/2,say:`I stand exactly halfway between the ${A} number and the ${B} number.`,ok:(v,a,b)=>v*2===a+b,why:`it is just as far from ${a} as from ${b}`},
 (a,b,A,B)=>a-b<3?null:{n:a-b,say:`The ${B} number and I together make the ${A} number.`,ok:(v,a,b)=>v+b===a,why:`${b} and ${a-b} make ${a}`},
 (a,b,A,B,r)=>{const k=r.range(1,5);return {n:b*2-k,say:`Take the ${B} number two times, then take away ${k}.`,ok:(v,a,b)=>v===b*2-k,why:`two times ${b} is ${b*2}, and ${k} less is ${b*2-k}`}}
]
const memo=new Map()
export function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*41+313)
 for(;;){
  const [A,B,C]=r.shuffle(signs),a=r.range(8,28),x=r.pick(first)(a,r);if(!x)continue
  const y=r.pick(second)(a,A,r);if(!y||y.n<3||y.n>TOP)continue
  const z=r.pick(third)(a,y.n,A,B,r);if(!z||z.n<3||z.n>TOP)continue
  if(new Set([a,y.n,z.n]).size<3||Math.min(Math.abs(a-y.n),Math.abs(a-z.n),Math.abs(y.n-z.n))<2)continue
  let c=0;for(let u=1;u<=TOP;u++)if(x.ok(u))for(let v=1;v<=TOP;v++)if(y.ok(v,u))for(let w=1;w<=TOP;w++)if(z.ok(w,u,v))c++
  if(c!==1)continue
  const out={coins:[{k:A,n:a,...x},{k:B,...y},{k:C,...z}],order:r.shuffle(signs),lay:r.shuffle([0,1,2])};out.code=out.order.map(k=>out.coins.find(q=>q.k===k).n)
  memo.set(seed,out);if(memo.size>40)memo.delete(memo.keys().next().value);return out
 }
}
export const check=p=>p.coins.length+(p.code.every(n=>n>1&&n<=TOP)?0:9)
export const answer=seed=>plan(seed).code
export function hints(seed){
 const {coins:[a,b,c],code,order}=plan(seed)
 return ['Three engraved coins stand on the little table in the middle of the vault. Each one tells you about one number, and its sign shows you the window for that number.',
  `Begin with the ${a.k} coin, because it needs no other number. The ${a.k} number is ${a.n}: ${a.why}. Use it to read the ${b.k} coin next.`,
  `The ${a.k} number is ${a.n}. The ${b.k} number is ${b.n}: ${b.why}. The ${c.k} number is ${c.n}: ${c.why}. From left to right, set the windows to ${code[0]} (${order[0]}), ${code[1]} (${order[1]}) and ${code[2]} (${order[2]}), then tap Open.`]
}
const coin=(k,id)=>`<svg viewBox="-50 -50 100 100" style="width:clamp(74px,15vw,104px)" aria-hidden="true">${defs(id)}<circle cy="3" r="46" fill="#5d3310"/><circle r="46" fill="url(#${id}brass)"/><circle r="38" fill="#d9983f" stroke="#7b4a1d" stroke-width="1.500"/><circle r="42" fill="none" stroke="#8a5620" stroke-width="3" stroke-dasharray="1 5.600" stroke-linecap="round"/><path d="M-31-22A38 38 0 0 1 14-35" fill="none" stroke="#fff6d2" stroke-width="3" stroke-linecap="round"/><g transform="scale(1.180)"><g transform="translate(0 1.500)" color="#ffe7ac">${sign(k)}</g><g color="#6b3b12">${sign(k)}</g></g></svg>`
export function clue(seed){
 const {coins,lay}=plan(seed)
 return `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:12px 10px;border-radius:14px;background:radial-gradient(ellipse at 50% 0,#8c2438,#4a0f22);box-shadow:inset 0 2px 12px #0009,inset 0 0 0 2px #d9a552">${lay.map(i=>`<div style="display:grid;justify-items:center;align-content:start;gap:7px">${coin(coins[i].k,'vc'+i)}<span style="font:700 clamp(15px,2.1vw,17px)/1.3 Lora,serif;color:#ffe9bd;text-align:center;text-wrap:balance">“${coins[i].say}”</span></div>`).join('')}</div><p style="margin:8px 0 0;text-align:center;font-weight:700">The sign on each coin matches a window beside the dial.</p>`
}
export function mount(root,api){
 const {code,order}=plan(api.seed);let val=[1,1,1],on=0,rot=0,done=false,grab=null,timer
 const at=(a,r)=>[(r*Math.sin(a*Math.PI/180)).toFixed(2),(-r*Math.cos(a*Math.PI/180)).toFixed(2)]
 root.innerHTML=`<style>${css}
 .vd-board{flex:none;width:min(47vw,calc(100dvh - 210px),480px);filter:drop-shadow(0 9px 16px #010d18b8);touch-action:none;cursor:grab}.vd-board:active{cursor:grabbing}.vd-board svg{display:block;width:100%;height:auto;overflow:visible}
 .vd-plate{transition:transform .22s cubic-bezier(.3,.8,.4,1)}.vd-live .vd-plate{transition:none}
 .vd-bolt{transition:transform .7s .25s cubic-bezier(.5,0,.3,1)}.vd-open .vd-bolt{transform:translateY(17px)}.vd-open .vd-halo{opacity:1}.vd-halo{opacity:0;transition:opacity .8s .3s}.vd-open .vd-knob{animation:vdSpin 1.300s .1s cubic-bezier(.5,0,.2,1)}@keyframes vdSpin{to{rotate:360deg}}
 .vd-wins{display:flex;gap:9px;justify-content:center}.vd-win{position:relative;display:grid;justify-items:center;gap:1px;width:72px;padding:5px 4px 6px;border-radius:13px;border:2px solid #a9793c;background:linear-gradient(#3b2a78,#1a1040);color:#ffe3a0;box-shadow:inset 0 1px #fff3,0 3px #0a0522}
 .vd-win svg{width:27px;height:27px}.vd-win b{display:block;width:88%;border-radius:7px;background:#0b0624;box-shadow:inset 0 2px 6px #000;font:700 25px/1.300 Lora,serif;color:#fff3cf}.vd-win.on{border-color:#7dffe9;box-shadow:0 0 12px #5ff0dc99,inset 0 1px #fff3}.vd-win.on:after{content:'';position:absolute;left:50%;bottom:-9px;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#7df6e2 60%,#1fa5a4)}.vd-win:focus-visible{outline:3px solid #74fffc;outline-offset:2px}
 .vd-row{display:flex;gap:10px;align-items:center;justify-content:center;margin-top:3px}.vd-row .kt-key{width:50px;height:46px}
 @media(orientation:portrait),(max-width:700px) and (min-height:521px){.vd-board{width:min(94%,47vh,500px)}}
 @media(max-height:520px) and (orientation:landscape){.vd-board{width:min(45vw,calc(100dvh - 110px))}.vd-win{width:66px;padding:3px 3px 5px}.vd-win svg{width:23px;height:23px}.vd-win b{font-size:22px}}
 @media(prefers-reduced-motion:reduce){.vd-plate,.vd-bolt{transition:none}.vd-open .vd-knob{animation:none}}
 </style><div class="kt-wrap"><div class="vd-board"><svg viewBox="-160 -160 320 320" role="slider" tabindex="0" aria-label="The dial" aria-valuemin="1" aria-valuemax="${TOP}">${defs('vd')}<defs>
 <radialGradient id="vddoor" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#8d79d8"/><stop offset=".5" stop-color="#4c3a98"/><stop offset="1" stop-color="#1d1350"/></radialGradient><radialGradient id="vdface" cx=".4" cy=".32" r=".8"><stop offset="0" stop-color="#fffaea"/><stop offset=".7" stop-color="#f1dfb6"/><stop offset="1" stop-color="#c9a86c"/></radialGradient><radialGradient id="vdpearl" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#fff2ee"/><stop offset=".75" stop-color="#e6cdea"/><stop offset="1" stop-color="#947cc0"/></radialGradient></defs>
 <circle class="vd-halo" r="196" fill="url(#vdglow)"/><circle cy="4" r="154" fill="#0a0522"/><circle r="154" fill="url(#vdbrass)"/><circle r="146" fill="url(#vddoor)" stroke="#6b3f18" stroke-width="2"/>
 ${Array.from({length:12},(_,i)=>{const [x,y]=at(i*30+15,137);return `<circle cx="${x}" cy="${y}" r="5.500" fill="url(#vd${i%2?'brass':'pearl'})" stroke="#4a2a14" stroke-width="1"/>`}).join('')}
 <circle r="126" fill="#120a35"/><g class="vd-plate"><circle r="123" fill="url(#vdbrass)"/><circle r="117" fill="url(#vdface)" stroke="#7b4a1d" stroke-width="1.500"/>
 ${Array.from({length:TOP},(_,i)=>{const n=i+1,a=i*spin,big=n%5===0,[x,y]=at(a,115),[u,v]=at(a,big?99:106),[p,q]=at(a,84);return `<path d="M${x} ${y}L${u} ${v}" stroke="#4a2a14" stroke-width="${big?3.500:2}" stroke-linecap="round"/>${big?`<text transform="translate(${p} ${q}) rotate(${a})" y="6.500" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="20" fill="#4a2208">${n}</text>`:''}`}).join('')}
 <circle r="66" fill="url(#vdbrass)" stroke="#6b3f18" stroke-width="1.500"/>${Array.from({length:18},(_,i)=>{const [x,y]=at(i*20,61);return `<circle cx="${x}" cy="${y}" r="3" fill="#ffe9ac" stroke="#8a5620" stroke-width=".8"/>`}).join('')}<circle r="55" fill="url(#vddoor)" stroke="#6b3f18" stroke-width="1.500"/></g>
 <g class="vd-knob" style="transform-origin:0 0"><g class="vd-plate">${[0,60,120,180,240,300].map(a=>`<g transform="rotate(${a})"><path d="M-5-20 -4-46H4L5-20Z" fill="url(#vdbrass)" stroke="#6b3f18"/><circle cy="-49" r="8" fill="url(#vdred)" stroke="#5a1218"/><circle cx="-2.500" cy="-51.500" r="2.300" fill="#fff" opacity=".7"/></g>`).join('')}<circle r="25" fill="url(#vdbrass)" stroke="#6b3f18" stroke-width="1.500"/></g><circle r="17" fill="url(#vdpearl)" stroke="#7a5c9c"/><ellipse cx="-6" cy="-7" rx="5" ry="3.200" fill="#fff" transform="rotate(-35 -6 -7)"/></g>
 <path d="M-86-86A122 122 0 0 1 86-86" fill="none" stroke="#fff" stroke-width="9" opacity=".12" stroke-linecap="round"/>
 <g class="vd-bolt"><path d="M-13-126H13L0-100Z" fill="url(#vdred)" stroke="#5a1218" stroke-width="1.500"/><rect x="-28" y="-159" width="56" height="37" rx="9" fill="url(#vdbrass)" stroke="#6b3f18" stroke-width="2"/><rect x="-22" y="-154" width="44" height="27" rx="6" fill="#0b0624"/><text class="vd-now" y="-133" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="23" fill="#a9fff0">1</text></g>
 </svg></div><div class="kt-side"><p>Three numbers open the vault. Work them out from the <strong>engraved coins</strong>. Pick a window, then turn the dial.</p>
 <div class="vd-wins">${order.map((k,i)=>`<button class="vd-win" data-w="${i}"><svg viewBox="-22 -22 44 44" aria-hidden="true">${sign(k)}</svg><b>1</b></button>`).join('')}</div>
 <div class="vd-row"><button class="kt-key" data-by="-1" aria-label="One less">${ui.minus}</button><button class="kt-btn gold" data-open>Open</button><button class="kt-key" data-by="1" aria-label="One more">${ui.plus}</button></div><span class="kt-say" role="status"></span></div></div>`
 const q=s=>root.querySelector(s),board=q('.vd-board'),svg=q('svg'),say=q('.kt-say'),plates=[...root.querySelectorAll('.vd-plate')],wins=[...root.querySelectorAll('.vd-win')]
 const wrap=n=>((n-1)%TOP+TOP)%TOP+1
 const paint=()=>{plates.forEach(p=>p.style.transform=`rotate(${rot}deg)`);wins.forEach((w,i)=>{w.classList.toggle('on',i===on&&!done);w.querySelector('b').textContent=val[i];w.setAttribute('aria-label',`${order[i]} window, ${val[i]}`);w.setAttribute('aria-pressed',i===on)});q('.vd-now').textContent=val[on];svg.setAttribute('aria-valuenow',val[on])}
 const face=n=>{let d=-(n-1)*spin-rot;d=((d+180)%360+360)%360-180;rot+=d} // shortest way round
 const set=(n,quiet)=>{n=wrap(n);if(n!==val[on]&&!quiet)api.fx('click');val[on]=n;say.textContent=''}
 const by=k=>{if(done)return;set(val[on]+k);face(val[on]);paint()}
 const angle=e=>{const r=svg.getBoundingClientRect();return [Math.atan2(e.clientX-r.left-r.width/2,-(e.clientY-r.top-r.height/2))*180/Math.PI,Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)/r.width*320]}
 const down=e=>{if(done||grab||e.button>0)return;const [a,d]=angle(e);if(d>158)return;e.preventDefault();grab={id:e.pointerId,a,a0:a,sum:0,d};try{svg.setPointerCapture(e.pointerId)}catch{}}
 const move=e=>{if(!grab||grab.id!==e.pointerId)return;const [a]=angle(e);let k=a-grab.a;k=((k+180)%360+360)%360-180;grab.a=a;grab.sum+=Math.abs(k);if(grab.sum<4)return;board.classList.add('vd-live');rot+=k;set(Math.round(-rot/spin)+1);paint()}
 const up=e=>{if(!grab||grab.id!==e.pointerId)return;const g=grab;grab=null;board.classList.remove('vd-live');if(g.sum<4&&g.d>50&&g.d<126)set(Math.round((g.a0-rot)/spin)+1);face(val[on]);paint()}
 const click=e=>{
  if(done)return;const w=e.target.closest('[data-w]'),b=e.target.closest('[data-by]')
  if(w){on=+w.dataset.w;face(val[on]);api.fx('tap');paint()}else if(b)by(+b.dataset.by)
  else if(e.target.closest('[data-open]')){
   const n=val.filter((v,i)=>v===code[i]).length
   if(n===3){done=true;paint();board.classList.add('vd-open');say.textContent='Clunk, clunk, clunk. It opens!';api.fx('spark');api.solve()}
   else{api.fx('error');say.textContent=n===0?'Not yet. None of the three is right.':n===1?'Not yet. One of the three is right.':'So close! Two of the three are right.';board.classList.add('kt-shake');clearTimeout(timer);timer=setTimeout(()=>board.classList.remove('kt-shake'),520)}
  }
 }
 const key=e=>{if(!e.target.closest('svg[role=slider]'))return;const k={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(k){e.preventDefault();by(k)}}
 svg.addEventListener('pointerdown',down);svg.addEventListener('pointermove',move);svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);root.addEventListener('click',click);root.addEventListener('keydown',key);paint();say.textContent='The dial goes from 1 to '+TOP+'.'
 return ()=>{clearTimeout(timer);svg.removeEventListener('pointerdown',down);svg.removeEventListener('pointermove',move);svg.removeEventListener('pointerup',up);svg.removeEventListener('pointercancel',up);root.removeEventListener('click',click);root.removeEventListener('keydown',key)}
}
