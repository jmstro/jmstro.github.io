// Two gondolas, six gas bags that double in size. Work out what the cargo weighs, then give each side exactly enough lift.
import {rng,css,ui,defs,drag} from '../kit.js'
const lift=[1,2,4,8,16,32],size=[18,20,22,26,30,35]
const silk=[['#f2bb42','#b9771b'],['#35ada4','#136468'],['#9a63c4','#532f78'],['#4a8bdc','#214b90'],['#58ab62','#27673a'],['#dc4f40','#8c2024']]
const kinds=['anchor','star','moon']
function plan(seed){
 const r=rng(seed*17+3),sets=[]
 for(let a=0;a<3;a++)for(let b=a;b<3;b++)for(let c=b;c<3;c++)sets.push([a,b,c])
 for(;;){
  const pool=r.shuffle([3,4,5,6,7,8,9,10,11,12,13]),w=pool.slice(0,3),ok=[]
  for(const f of sets)for(const b of sets){
   const F=f.reduce((s,k)=>s+w[k],0),B=b.reduce((s,k)=>s+w[k],0)
   if(F&B||F<11||B<11||!(F&(F-1))||!(B&(B-1)))continue
   if(new Set([...f,...b]).size<3||new Set(f).size<2||new Set(b).size<2)continue
   ok.push([f,b,F,B])
  }
  if(!ok.length)continue
  const [f,b,F,B]=r.pick(ok),o=r.shuffle([0,1,2]),[p,q,t]=o
  const notes=[[[p,p],2*w[p]],[[p,q],w[p]+w[q]],r.next()<.5?[[q,t],w[q]+w[t]]:[[q,t,t],w[q]+2*w[t]]]
  return {w,cargo:[r.shuffle(f),r.shuffle(b)],need:[F,B],notes,first:p}
 }
}
const bags=n=>lift.filter(v=>v&n)
export const answer=seed=>{const {need}=plan(seed);return lift.map(v=>v&need[0]?1:v&need[1]?2:0)}
export function hints(seed){
 const {w,need,notes,first}=plan(seed)
 return ['The three notes tell you what each kind of crate weighs. Start with the note that shows two crates of the same kind. Half of '+notes[0][1]+' is one '+kinds[first]+' crate.',
  'An anchor crate weighs '+w[0]+', a star crate '+w[1]+' and a moon crate '+w[2]+'. Now add up the three crates in each gondola. That is the lift it needs.',
  'The front needs '+need[0]+'. Give it the bags '+bags(need[0]).join(', ')+'. The back needs '+need[1]+'. Give it the bags '+bags(need[1]).join(', ')+'. Put every other bag back on the rail.']
}
const sign=['<path d="M0-9.5a2.8 2.8 0 1 1-.1 0M0-4V10M-6-1.500H6M-9 3Q-8 10 0 10.500 8 10 9 3" fill="none" stroke-width="2.700" stroke-linecap="round"/>','<path d="M0-11L3-3.600 11-3.200 4.800 1.900 6.900 9.700 0 5.200-6.900 9.700-4.800 1.900-11-3.200-3-3.600Z" stroke="none"/>','<path d="M4-10.500A10.500 10.500 0 1 0 9.500 5.500 8.600 8.600 0 0 1 4-10.500Z" stroke="none"/>']
const tint=['#8fd4ff','#ffd76a','#f2e8ff']
const crate=(k,x=0,y=0,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-17" y="-17" width="34" height="34" rx="3" fill="url(#gbwood)" stroke="#2a140a" stroke-width="1.500"/><path d="M-17-10.500H17M-17 10.500H17" stroke="#2d160b" stroke-opacity=".55" stroke-width="1.200"/><path d="M-15.500-15.500H15.500V15.500H-15.500Z" fill="none" stroke="#c98a4e" stroke-width="2.600"/><circle r="12.800" fill="#1b2438" stroke="#e2b568" stroke-width="1.300"/><g transform="scale(.86)" fill="${tint[k]}" stroke="${tint[k]}">${sign[k]}</g></g>`
const bag=i=>{const r=size[i],[a,b]=silk[i];return `<g class="gb-in"><path d="M${-r*.3} ${r*.92}L-5 ${r+13}H5L${r*.3} ${r*.92}" fill="${b}" stroke="#241208" stroke-width="1"/>
 <g><ellipse rx="${r}" ry="${r*1.06}" fill="${a}"/><ellipse rx="${r*.76}" ry="${r*1.06}" fill="#fbeccb"/><ellipse rx="${r*.45}" ry="${r*1.06}" fill="${a}"/><ellipse rx="${r}" ry="${r*1.06}" fill="url(#gbshade)" stroke="#241208" stroke-width="1.300"/></g>
 <path d="M${-r*.98} ${r*.18}Q0 ${r*.5} ${r*.98} ${r*.18}" fill="none" stroke="#7b4a1d" stroke-width="4"/><path d="M${-r*.98} ${r*.15}Q0 ${r*.47} ${r*.98} ${r*.15}" fill="none" stroke="#f3c672" stroke-width="2.200"/>
 <rect x="-7" y="${r+11}" width="14" height="6" rx="2" fill="url(#gbbrass)" stroke="#4e2d10"/>
 <circle r="15" fill="#fff3d2" stroke="#6b3d17" stroke-width="1.800"/><circle r="12.600" fill="none" stroke="#d9a650" stroke-width="1"/><text y="7" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="20" fill="#3a1f0d">${lift[i]}</text></g>`}
const gondola=(side,cargo)=>`<g class="gb-ship" data-side="${side}">
 <path d="M-104-96Q0-122 104-96" fill="none" stroke="url(#gbbrass)" stroke-width="6"/><path d="M-104-96Q0-122 104-96" fill="none" stroke="#fff3c4" stroke-width="1.300"/>
 ${[-100,-62,62,100].map(x=>`<path d="M${x} ${-97-(Math.abs(x)<80?7:0)}L${x*.86} 0" stroke="#5b3d1d" stroke-width="3.400"/><path d="M${x} ${-97-(Math.abs(x)<80?7:0)}L${x*.86} 0" stroke="#d9b476" stroke-width="1.700" stroke-dasharray="4 2.500"/>`).join('')}
 ${cargo.map((k,i)=>crate(k,(i-1)*39,-14)).join('')}
 <path d="M-96-3H96L82 31Q0 45-82 31Z" fill="url(#gbwood)" stroke="#25120a" stroke-width="2"/><path d="M-92 9H92M-87 20H87" stroke="#2a140a" stroke-opacity=".6" stroke-width="1.500"/><path d="M-99-6H99V2H-99Z" fill="url(#gbbrass)" stroke="#54310f"/>
 ${[-78,-58,58,78].map(x=>`<circle cx="${x}" cy="14" r="5.500" fill="#0d2c3d" stroke="#e6b663" stroke-width="2"/><circle class="gb-lamp" cx="${x}" cy="14" r="3.700" fill="#ffe08a"/>`).join('')}
 <rect x="-44" y="4" width="88" height="25" rx="6" fill="#0c2534" stroke="#e6b663" stroke-width="2"/><text class="gb-num" y="23" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="19" fill="#ffe7ae">Lift 0</text>
 <circle class="gb-aura" cy="-4" r="120" fill="url(#gbteal)"/></g>`
const cloud=(x,y,s,o)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M-60 16Q-72-6-44-8-38-32-10-24 6-44 30-24 58-28 58-4 78 2 66 16Z" fill="#fff" opacity="${o}"/>`
const home=i=>[52+i*91.200,304]
export function mount(root,api){
 const {cargo,need,notes}=plan(api.seed)
 let at=[0,0,0,0,0,0],done=false,held=null
 root.innerHTML=`<style>${css}
 .gb-board{width:min(66vw,520px)}.gb-wrap .kt-side{flex:0 1 270px}
 .gb-board svg{display:block;width:100%;touch-action:none;user-select:none;-webkit-user-select:none}
 .gb-bag,.gb-ship,.gb-hand{transition:transform .42s cubic-bezier(.3,.85,.4,1.12)}.gb-bag{cursor:pointer}.gb-bag.held{transition:none}
 .gb-in{transform-box:fill-box;transform-origin:50% 50%;transition:transform .3s}.gb-bag.off .gb-in{transform:scale(.84)}.gb-bag:focus{outline:none}.gb-bag:focus-visible .gb-in{filter:drop-shadow(0 0 5px #74fffc)}
 .gb-lamp,.gb-aura{opacity:0;transition:opacity .5s}.gb-ok .gb-lamp{opacity:1}.gb-ok .gb-aura{opacity:.2}.gb-won .gb-aura{opacity:.42}.gb-aura{pointer-events:none}
 .gb-notes{display:grid;gap:6px;width:100%;max-width:236px}
 .gb-notes div{display:flex;align-items:center;justify-content:center;gap:5px;padding:4px 10px;white-space:nowrap;border-radius:8px;background:linear-gradient(120deg,#f6e5ba,#d9bd84);color:#3b2413;font:700 1.25rem Lora,serif;box-shadow:0 2px 5px #0007}
 .gb-notes svg{width:32px;height:32px}
 @media(max-height:520px) and (orientation:landscape){.gb-board{width:min(54vw,446px,calc((100dvh - 112px)*1.62))}.gb-notes{gap:4px}.gb-notes div{padding:2px 8px;font-size:1.1rem}.gb-notes svg{width:28px;height:28px}}
 @media(orientation:portrait){.gb-board{width:min(100%,600px)}.gb-wrap .kt-side{flex:none;max-width:480px}.gb-notes{display:flex;flex-wrap:wrap;max-width:none;justify-content:center;gap:7px}.gb-notes div{padding:5px 12px}}
 @media(prefers-reduced-motion:reduce){.gb-bag,.gb-ship,.gb-hand,.gb-in{transition:none}}
 </style><div class="kt-wrap gb-wrap"><div class="kt-panel kt-wide gb-board"><div class="kt-well"><svg viewBox="0 0 560 338" role="group" aria-label="Two gondolas and six gas bags">
 ${defs('gb')}<defs><linearGradient id="gbsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c62ae"/><stop offset=".62" stop-color="#7cc4ec"/><stop offset="1" stop-color="#fbe3b8"/></linearGradient><radialGradient id="gbshade" cx=".36" cy=".28" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".62"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".72" stop-color="#1a0a18" stop-opacity=".12"/><stop offset="1" stop-color="#1a0a18" stop-opacity=".6"/></radialGradient></defs>
 <rect width="560" height="338" fill="url(#gbsky)"/>${cloud(90,60,.9,.35)}${cloud(300,36,.7,.4)}${cloud(470,84,1,.32)}${cloud(60,226,1.500,.6)}${cloud(265,246,1.300,.7)}${cloud(480,232,1.500,.6)}
 <path d="M0 268L60 206 96 238 150 178 214 252 268 210 322 256 392 186 440 236 488 200 560 262V338H0Z" fill="#4a6fae" opacity=".42"/><path d="M150 178L172 204 156 200 146 212 128 202ZM392 186L412 206 396 204 386 214 372 206ZM60 206L74 220 60 218 48 220ZM488 200L504 214 488 211 474 214Z" fill="#fff" opacity=".7"/>
 <g><rect x="273" y="38" width="14" height="222" rx="6" fill="url(#gbbrass)" stroke="#4e2d10" stroke-width="1.500"/><path d="M280 26l7 12h-14Z" fill="#ffe3a0" stroke="#4e2d10"/>${[...Array(11)].map((_,i)=>`<path d="M${i===5?262:268} ${59+i*18}H${i===5?298:292}" stroke="${i===5?'#eafffb':'#5b3413'}" stroke-width="${i===5?5:2}"/>`).join('')}<path d="M250 149H310" stroke="#20c8b8" stroke-width="2.500"/>
 <g class="gb-hand" data-hand="1"><path d="M240 141l22 8-22 8Z" fill="#ffefc0" stroke="#5b3413" stroke-width="1.500"/></g><g class="gb-hand" data-hand="2"><path d="M320 141l-22 8 22 8Z" fill="#ffefc0" stroke="#5b3413" stroke-width="1.500"/></g></g>
 ${gondola(1,cargo[0])}${gondola(2,cargo[1])}
 <text x="22" y="24" font-family="Lora,serif" font-weight="700" font-size="19" fill="#fff6dc" stroke="#123a66" stroke-width="4" paint-order="stroke">Front</text><text x="538" y="24" text-anchor="end" font-family="Lora,serif" font-weight="700" font-size="19" fill="#fff6dc" stroke="#123a66" stroke-width="4" paint-order="stroke">Back</text>
 <path d="M0 272H560V338H0Z" fill="url(#gbwood)"/><path d="M0 272H560" stroke="#f0c878" stroke-width="4"/><path d="M0 296H560M0 318H560" stroke="#2a140a" stroke-opacity=".5"/>${lift.map((_,i)=>`<circle cx="${home(i)[0]}" cy="${home(i)[1]}" r="25" fill="#1c0d06" opacity=".55"/><circle cx="${home(i)[0]}" cy="${home(i)[1]}" r="25" fill="none" stroke="#c89550" stroke-width="2"/>`).join('')}
 ${lift.map((v,i)=>`<g class="gb-bag off" data-bag="${i}" data-tap role="button" tabindex="0"><rect x="-31" y="-31" width="62" height="62" fill="#fff" fill-opacity="0"/>${bag(i)}</g>`).join('')}
 </svg></div></div>
 <div class="kt-side"><p>Give each gondola <strong>exactly</strong> the lift its crates weigh. The notes show the weights. Tap a bag to move it: front, back, or down.</p>
 <div class="gb-notes">${notes.map(([c,n])=>`<div>${c.map(k=>`<svg viewBox="-19 -19 38 38" role="img" aria-label="${kinds[k]} crate">${crate(k)}</svg>`).join('<b>+</b>')}<b>= ${n}</b></div>`).join('')}</div>
 <span class="kt-say" role="status"></span></div></div>`
 const svg=root.querySelector('svg'),wrap=root.querySelector('.kt-wrap'),els=[...root.querySelectorAll('.gb-bag')],ships=[...root.querySelectorAll('.gb-ship')],hands=[...root.querySelectorAll('.gb-hand')],say=root.querySelector('.kt-say')
 const slot=(i,side)=>[(side===1?140:420)+(i%3-1)*68+(i===5?2:0),i>2?66:122]
 const cx=[140,420],where=['on the rail','front','back']
 function paint(first){
  const sum=[0,0];at.forEach((s,i)=>{if(s)sum[s-1]+=lift[i]})
  const off=sum.map((v,k)=>{const d=need[k]-v;return Math.sign(d)*Math.min(22,Math.abs(d)*.9+4*(d!==0))})
  ships.forEach((g,k)=>{g.style.transform=`translate(${cx[k]}px,${213+off[k]}px)`;g.classList.toggle('gb-ok',off[k]===0);g.querySelector('.gb-num').textContent='Lift '+sum[k];hands[k].style.transform=`translateY(${off[k]*3.400}px)`})
  els.forEach((g,i)=>{if(held?.i===i)return;const s=at[i],[x,y]=s?slot(i,s):home(i);g.style.transform=`translate(${x}px,${y+(s?off[s-1]:0)}px)`;g.classList.toggle('off',!s);g.setAttribute('aria-label','Gas bag, lift '+lift[i]+', '+where[s])})
  const word=(d,n)=>d?n+(d>0?' is too heavy.':' floats too high.'):n+' is level.'
  say.textContent=done?'Level and steady!':first?'':word(need[0]-sum[0],'Front')+' '+word(need[1]-sum[1],'Back')
  return off.every(v=>!v)
 }
 function put(i,s){
  if(done)return
  const same=at[i]===s;at[i]=s;const won=!same&&paint();if(same)return paint()
  api.fx(s?'whoosh':'clink')
  if(won){done=true;paint();wrap.classList.add('gb-won');api.fx('spark');api.solve()}
 }
 const scale=()=>560/svg.getBoundingClientRect().width
 const stop=drag(svg,{
  start(x,y,e){const g=e.target.closest?.('[data-bag]');if(!g||done)return false;held={i:+g.dataset.bag,x,y,moved:false}},
  move(x,y){if(!held)return;if(!held.moved&&Math.hypot(x-held.x,y-held.y)<8)return;held.moved=true;const k=scale(),g=els[held.i];g.classList.add('held');g.classList.remove('off');if(g!==svg.lastElementChild)svg.append(g);g.style.transform=`translate(${x*k}px,${y*k}px)`},
  end(x,y){if(!held)return;const h=held,k=scale();held=null;els[h.i].classList.remove('held');put(h.i,h.moved?(y*k>262?0:x*k<280?1:2):(at[h.i]+1)%3)}
 })
 const key=e=>{const g=e.target.closest?.('[data-bag]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const i=+g.dataset.bag;put(i,(at[i]+1)%3)}}
 svg.addEventListener('keydown',key);paint(true)
 return ()=>{stop();svg.removeEventListener('keydown',key)}
}
