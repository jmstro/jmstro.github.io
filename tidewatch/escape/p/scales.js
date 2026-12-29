// Six pieces of cargo, none of them marked. Weigh them, then load all six so the beam hangs level.
import {rng,drag,defs,css,ui} from '../kit.js'
const names=['sack','barrel','crate','vase','chest','bell'],LIMIT=5
const splits=w=>{const all=w.reduce((a,b)=>a+b),out=[];if(all%2)return out;for(let m=1;m<32;m++){let s=0;w.forEach((v,i)=>{if(m>>i&1)s+=v});if(s*2===all)out.push(m)}return out}
// Six different weights with exactly one way to share them out evenly. Every heavy piece can be read against lighter ones.
function plan(seed){
 const r=rng(seed*37+5)
 for(;;){
  const w=r.shuffle([2,3,4,5,6,7,8,9,10,11,12,13]).slice(0,6),s=[...w].sort((a,b)=>a-b)
  if(s[0]>4||s[1]>5||s[5]<9||s.some((v,i)=>i&&v>s.slice(0,i).reduce((a,b)=>a+b)+LIMIT))continue
  const m=splits(w);if(m.length!==1)continue
  const left=w.map((_,i)=>i).filter(i=>m[0]>>i&1),right=w.map((_,i)=>i).filter(i=>!(m[0]>>i&1))
  if(Math.min(left.length,right.length)<2)continue
  return {w,left,right}
 }
}
export const answer=seed=>plan(seed)
const list=(a,f)=>a.slice(0,-1).map(f).join(', ')+' and '+f(a.at(-1))
export function hints(seed){
 const {w,left,right}=plan(seed),order=[0,1,2,3,4,5].sort((a,b)=>w[a]-w[b])
 return ['Weigh the light things alone first. The '+names[order[0]]+' and the '+names[order[1]]+' both fit on the dial. Then put a heavy thing on one side and things you know on the other.',
 'The weights are: '+list(order,i=>names[i]+' '+w[i])+'. Each pan must carry '+w.reduce((a,b)=>a+b)/2+'.',
 'Reset first. Put the '+list(left,i=>names[i])+' on the left pan. Put the '+list(right,i=>names[i])+' on the right pan.']
}
const W=600,H=380,PIV=[300,92],ARM=178,DROP=138
const pics=[
 `<path d="M34 24q16-7 32 0 5 6-2 9 26 16 25 42 0 19-39 19T11 75q-1-26 25-42-7-3-2-9z" fill="url(#sccloth)" stroke="#3b2410" stroke-width="2.5"/><path d="M34 33q16 6 32 0" stroke="#7a4a22" stroke-width="5" fill="none"/><path d="M34 33q16 6 32 0" stroke="#e0b872" stroke-width="2.5" stroke-dasharray="4 2" fill="none"/><path d="M24 52q-8 12-6 26M42 40q-4 6-6 12M74 48q6 9 7 20" stroke="#8d7449" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
 `<path d="M22 12h56q14 38 0 76H22q-14-38 0-76z" fill="url(#scstave)" stroke="#2a130a" stroke-width="2.5"/><path d="M36 12q-8 38 0 76M50 12v76M64 12q8 38 0 76" stroke="#3a1c0e" stroke-width="2" fill="none" opacity=".7"/><path d="M18 24h64l2 9H16zM16 67h68l-2 9H18z" fill="url(#scsteel)" stroke="#1d2731" stroke-width="1.8"/><path d="M25 18q-9 32 0 64" stroke="#fff" stroke-width="4" opacity=".25" fill="none"/>`,
 `<rect x="10" y="14" width="80" height="76" rx="4" fill="url(#scred)" stroke="#2a0c0c" stroke-width="2.5"/><path d="M12 33h76M12 52h76M12 71h76" stroke="#5a1214" stroke-width="2"/><path d="M10 14h13v76H10zM77 14h13v76H77z" fill="#e2b36c" stroke="#3b210d" stroke-width="2"/><path d="M23 74 77 20v14L23 88z" fill="#e2b36c" stroke="#3b210d" stroke-width="2"/><g fill="#5b3413"><circle cx="16" cy="21" r="2"/><circle cx="84" cy="21" r="2"/><circle cx="16" cy="83" r="2"/><circle cx="84" cy="83" r="2"/></g>`,
 `<path d="M37 10h26q3 4-3 8v10q25 9 25 33 0 21-19 30H34Q15 82 15 61q0-24 25-33V18q-6-4-3-8z" fill="url(#scchina)" stroke="#23406f" stroke-width="2.5"/><path d="M40 28h20M17 52q33 11 66 0M17 71q33 11 66 0" stroke="#2f66b5" stroke-width="3.5" fill="none"/><path d="M50 57l5 7-5 7-5-7zM32 56l4 6-4 6-4-6zM68 56l4 6-4 6-4-6z" fill="#2f66b5"/><path d="M27 44q-6 8-5 19" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>`,
 `<path d="M8 46Q8 20 32 19h36q24 1 24 27z" fill="url(#sctq)" stroke="#0a2a2c" stroke-width="2.5"/><rect x="8" y="46" width="84" height="43" rx="3" fill="url(#sctq)" stroke="#0a2a2c" stroke-width="2.5"/><path d="M21 21h10v68H21zM69 21h10v68H69z" fill="url(#scbrass)" stroke="#4d2a0e" stroke-width="1.5"/><path d="M7 43h86v8H7z" fill="url(#scbrass)" stroke="#4d2a0e" stroke-width="1.5"/><path d="M41 42h18v20q-9 6-18 0z" fill="url(#scbrass)" stroke="#4d2a0e" stroke-width="1.8"/><circle cx="50" cy="51" r="3.5" fill="#2b1409"/><path d="M50 51v7" stroke="#2b1409" stroke-width="3"/>`,
 `<path d="M44 14a6 6 0 0 1 12 0" fill="none" stroke="url(#scbrass)" stroke-width="5"/><path d="M50 16c20 0 25 16 26 34 1 14 5 19 13 25v6H11v-6c8-6 12-11 13-25 1-18 6-34 26-34z" fill="url(#scbell)" stroke="#4d2a0e" stroke-width="2.5"/><path d="M25 56h50M17 74h66" stroke="#7b4a1d" stroke-width="3"/><path d="M36 28q-7 12-6 28" stroke="#fff6cf" stroke-width="5" stroke-linecap="round" fill="none" opacity=".8"/><circle cx="50" cy="88" r="8" fill="url(#scbrass)" stroke="#4d2a0e" stroke-width="2"/>`]
const pan=s=>`<g class="sc-pan" data-side="${s}"><path d="M0 0L-92 ${DROP-6}M0 0L92 ${DROP-6}M0 0L-20 ${DROP-3}" stroke="#4d2a0e" stroke-width="5"/><path d="M0 0L-92 ${DROP-6}M0 0L92 ${DROP-6}M0 0L-20 ${DROP-3}" stroke="#f0c470" stroke-width="2.8" stroke-dasharray="6 2.5"/><circle r="7" fill="url(#scbrass)" stroke="#4d2a0e" stroke-width="1.5"/><path d="M-108 ${DROP}Q0 ${DROP+14} 108 ${DROP}Q82 ${DROP+30} 0 ${DROP+32}T-108 ${DROP}z" fill="url(#scbrass)" stroke="#4d2a0e" stroke-width="2"/><ellipse cy="${DROP}" rx="108" ry="7" fill="#8a5a24" stroke="#ffe7a8" stroke-width="2.5"/><path d="M-70 ${DROP+17}Q0 ${DROP+30} 60 ${DROP+18}" stroke="#fff1bd" stroke-width="3" opacity=".7" fill="none" stroke-linecap="round"/></g>`
const dial=`<g><path d="M${PIV[0]-80} ${PIV[1]}A80 80 0 0 1 ${PIV[0]+80} ${PIV[1]}z" transform="translate(0 -6)" fill="url(#scpaper)" stroke="url(#scbrass)" stroke-width="5"/>${[-5,-4,-3,-2,-1,0,1,2,3,4,5].map(n=>{const a=(n*15-90)*Math.PI/180,x=PIV[0],y=PIV[1]-6,c=Math.cos(a),s=Math.sin(a);return `<path d="M${x+c*75} ${y+s*75}L${x+c*(n?67:64)} ${y+s*(n?67:64)}" stroke="#3b210d" stroke-width="${n?2:4}"/><text x="${x+c*54}" y="${y+s*54+6}" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="17" fill="${n?'#3b210d':'#a32020'}">${Math.abs(n)}</text>`}).join('')}</g>`
const scene=`${defs('sc')}<defs><linearGradient id="scstave" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#4a2411"/><stop offset=".3" stop-color="#cf8f52"/><stop offset="1" stop-color="#4a2411"/></linearGradient><linearGradient id="sccloth" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#f6e6bd"/><stop offset="1" stop-color="#b08d54"/></linearGradient><linearGradient id="scchina" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#b9c9de"/></linearGradient><linearGradient id="sctq" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3fb8aa"/><stop offset="1" stop-color="#0f5558"/></linearGradient><linearGradient id="scbell" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#b8792d"/><stop offset=".3" stop-color="#ffe49a"/><stop offset=".6" stop-color="#d1953f"/><stop offset="1" stop-color="#7b4a1d"/></linearGradient><linearGradient id="schull" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7a4a28"/><stop offset="1" stop-color="#3a2013"/></linearGradient><radialGradient id="sclight" cx=".5" cy=".1" r=".8"><stop offset="0" stop-color="#ffdc97" stop-opacity=".6"/><stop offset="1" stop-color="#ffb14a" stop-opacity="0"/></radialGradient></defs>
 <rect width="600" height="380" fill="url(#schull)"/>${[44,88,132,176,220,264].map((y,i)=>`<path d="M0 ${y}h600" stroke="#24120a" stroke-width="3"/><path d="M0 ${y+3}h600" stroke="#c58a52" stroke-width="1.2" opacity=".35"/><path d="M${60+i*70} ${y-20}q70 7 130 0" stroke="#24120a" stroke-width="1.8" opacity=".4" fill="none"/>`).join('')}
 ${[0,1].map(s=>`<path d="M${s?600:0} 0h${s?-26:26}q${s?22:-22} 150 ${s?6:-6} 296h${s?20:-20}z" fill="#4a2614" stroke="#1d0d07" stroke-width="2.5"/>`).join('')}<rect width="600" height="300" fill="url(#sclight)"/>
 <rect x="0" y="0" width="600" height="9" fill="url(#scwood)" stroke="#1d0d07" stroke-width="2"/>
 <path d="M0 296h600v84H0z" fill="#2c1a10"/><path d="M8 300h584v72H8z" fill="#6f8f6b"/><path d="M8 300h584v72H8z" fill="url(#scwood)" opacity=".82"/><path d="M8 300h584" stroke="#e5b272" stroke-width="3"/>${[104,202,300,398,496].map(x=>`<path d="M${x} 303v68" stroke="#24120a" stroke-width="3"/><path d="M${x+3} 303v68" stroke="#c58a52" stroke-width="1.2" opacity=".5"/>`).join('')}
 ${dial}<path d="M294 16h12v34h-12z" fill="url(#scsteel)" stroke="#202b36" stroke-width="1.5" opacity="0"/>
 <g class="sc-beam"><path d="M0-7Q-60-19-110-8T-${ARM+6}-6V7Q-140 9-110 9-60 24 0 24T110 9Q140 9 ${ARM+6} 7V-6Q150 3 110-8T0-7z" fill="url(#scbrass)" stroke="#4d2a0e" stroke-width="2.2"/><path d="M-${ARM-6}-2Q-60-13 0-2T${ARM-6}-2" stroke="#fff6cf" stroke-width="2.2" fill="none" opacity=".85"/><path d="M-30 6q-35-6-60 1 25 10 60 7zM30 6q35-6 60 1-25 10-60 7z" fill="#5b3413"/><circle cx="-${ARM}" r="9" fill="url(#scbrass)" stroke="#4d2a0e" stroke-width="2"/><circle cx="${ARM}" r="9" fill="url(#scbrass)" stroke="#4d2a0e" stroke-width="2"/></g>
 <g class="sc-needle"><path d="M-5 0L0-76 5 0z" fill="url(#scred)" stroke="#4c1013" stroke-width="1.5"/></g><circle cx="${PIV[0]}" cy="${PIV[1]}" r="13" fill="url(#scbrass)" stroke="#4d2a0e" stroke-width="2"/><circle cx="${PIV[0]}" cy="${PIV[1]}" r="6" fill="url(#scsea)" stroke="#4d2a0e" stroke-width="1.5"/>${pan(0)}${pan(1)}`
const style=`<style>${css}
.kt-wide.sc-frame{padding:8px}
.sc-board{position:relative;aspect-ratio:${W}/${H};border-radius:10px;overflow:hidden;user-select:none}
.sc-board>svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.sc-beam,.sc-needle,.sc-pan{transition:transform .45s cubic-bezier(.3,1.4,.5,1)}
.sc-zone{position:absolute;background:none;border:0;border-radius:14px;padding:0;min-width:0}
.sc-zone:focus-visible{outline:3px solid #74fffc;outline-offset:-4px}
.sc-aim .sc-zone{background:#7ffcf01c;box-shadow:inset 0 0 0 2px #8ffff077}
.sc-it{position:absolute;width:${72/W*100}%;aspect-ratio:1;left:0;top:0;padding:0;border:0;background:none;min-width:0;transition:left .3s,top .45s cubic-bezier(.3,1.4,.5,1);z-index:2;filter:drop-shadow(0 3px 2px #0009);cursor:grab}
.sc-it svg{width:100%;height:100%;display:block;overflow:visible}
.sc-it:focus-visible{outline:3px solid #74fffc;border-radius:12px}
.sc-it.sc-on{z-index:5;filter:drop-shadow(0 0 6px #7ffcf0) drop-shadow(0 6px 4px #000a)}
.sc-it.sc-drag{transition:none;z-index:6}
.sc-it b{position:absolute;right:-14%;bottom:-9%;min-width:20px;height:20px;padding:0 3px;display:grid;place-items:center;border-radius:7px;background:#1c2a36;border:1.5px solid #e8d9b0;color:#fff;font:700 14px/1 var(--serif)}
.sc-it b.sc-k{background:#ffe9a8;color:#3b210d;border-color:#7b4a1d;min-width:23px;height:23px;font-size:16px}
.sc-frame.sc-won{box-shadow:0 0 0 3px #ffe08a,0 0 34px #ffc557}
.sc-say{min-height:2.7em!important;display:grid;place-items:center}
@media(prefers-reduced-motion:reduce){.sc-beam,.sc-needle,.sc-pan,.sc-it{transition:none}}
</style>`
export function mount(root,api){
 const {w}=plan(api.seed)
 // where every piece is: 0 left pan, 1 right pan, 2 the shelf
 let at=Array(6).fill(2),order=[0,1,2,3,4,5],known=Array(6).fill(false),pick=-1,done=false,held=null
 root.innerHTML=style+`<div class="kt-wrap"><div class="kt-panel kt-wide sc-frame"><div class="sc-board"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${scene}</svg>
 <button type="button" class="sc-zone" data-z="0" style="left:1%;top:24%;width:44%;height:52%"></button><button type="button" class="sc-zone" data-z="1" style="left:55%;top:24%;width:44%;height:52%"></button><button type="button" class="sc-zone" data-z="2" style="left:1%;top:79%;width:98%;height:20%"></button>
 ${pics.map((p,i)=>`<button type="button" class="sc-it" data-i="${i}"><svg viewBox="0 0 100 100" aria-hidden="true">${p}</svg><b></b></button>`).join('')}</div></div>
 <div class="kt-side"><p>Load <b>all six</b> so the beam hangs level. The dial counts only up to <strong>5</strong>, so weigh cleverly.</p><span class="kt-say sc-say" role="status"></span><div class="kt-row"><button class="kt-btn" data-do="reset">${ui.reset}Reset</button></div></div></div>`
 const board=root.querySelector('.sc-board'),its=[...root.querySelectorAll('.sc-it')],zones=[...root.querySelectorAll('.sc-zone')],beam=root.querySelector('.sc-beam'),needle=root.querySelector('.sc-needle'),pans=[...root.querySelectorAll('.sc-pan')],say=root.querySelector('.kt-say')
 const sum=z=>at.reduce((s,v,i)=>s+(v===z?w[i]:0),0),on=z=>order.filter(i=>at[i]===z)
 function paint(){
  const d=sum(1)-sum(0),k=Math.max(-LIMIT-1,Math.min(LIMIT+1,d)),a=k*1.7,rad=a*Math.PI/180
  beam.style.transform=`translate(${PIV[0]}px,${PIV[1]}px) rotate(${a}deg)`;needle.style.transform=`translate(${PIV[0]}px,${PIV[1]-6}px) rotate(${k*15}deg)`
  const end=[-1,1].map(s=>[PIV[0]+s*ARM*Math.cos(rad),PIV[1]+s*ARM*Math.sin(rad)])
  pans.forEach((p,s)=>{p.style.transform=`translate(${end[s][0]}px,${end[s][1]}px)`})
  its.forEach((el,i)=>{
   const z=at[i],row=on(z),n=row.indexOf(i);let x,y
   if(z===2){x=55+i*98;y=334}
   else{const low=Math.min(3,row.length),up=n>2,c=up?row.length-3:low,q=up?n-3:n;x=end[z][0]+(q-(c-1)/2)*(up?68:70);y=end[z][1]+DROP-32-(up?60:0)}
   if(held?.i!==i){el.style.left=(x-36)/W*100+'%';el.style.top=(y-36)/H*100+'%'}
   el.classList.toggle('sc-on',pick===i);const b=el.querySelector('b');b.textContent=known[i]?w[i]:'?';b.classList.toggle('sc-k',known[i])
   el.setAttribute('aria-label',names[i]+(known[i]?', weighs '+w[i]:', weight unknown')+', '+['on the left pan','on the right pan','on the shelf'][z])
  })
  board.classList.toggle('sc-aim',pick>=0);board.dataset.at=at.join('')
  zones.forEach((b,z)=>b.setAttribute('aria-label',['Left pan','Right pan','Shelf'][z]+(pick>=0?', put the '+names[pick]+' here':'')))
 }
 function read(){
  const l=sum(0),r=sum(1),d=Math.abs(r-l),load=at.map((z,i)=>z<2?i:-1).filter(i=>i>=0),dark=load.filter(i=>!known[i])
  if(!load.length)return 'Drag cargo onto a pan, or tap it and then tap a pan.'
  if(load.length===6&&!d){done=true;return 'Level! The cargo is balanced.'}
  if(d<=LIMIT&&dark.length===1){known[dark[0]]=true;api.fx('ping');return 'Now you know: the '+names[dark[0]]+' weighs '+w[dark[0]]+'.'}
  if(d>LIMIT)return 'The '+(r>l?'right':'left')+' pan is more than 5 heavier. Add something you know to the other pan.'
  if(!d)return 'Level, but some cargo is still on the shelf.'
  return 'The '+(r>l?'right':'left')+' pan is '+d+' heavier.'+(dark.length>1?' Two or more weights are still secret.':'')
 }
 function move(i,z){
  pick=-1;if(at[i]===z){paint();return}
  at[i]=z;order=order.filter(k=>k!==i).concat(i);api.fx(z===2?'tap':'clink')
  say.textContent=read();paint();if(done){root.querySelector('.sc-frame').classList.add('sc-won');api.solve()}
 }
 const zone=(x,y)=>y/board.clientHeight>.78?2:x/board.clientWidth<.5?0:1
 const off=drag(board,{
  start(x,y,e){
   if(done)return false;const b=e.target.closest('[data-i]')
   if(!b){if(pick>=0)move(pick,zone(x,y));return false}
   const i=+b.dataset.i;held={i,x,y,l:b.offsetLeft,t:b.offsetTop,far:0}
  },
  move(x,y){if(!held)return;const el=its[held.i];held.far=Math.max(held.far,Math.hypot(x-held.x,y-held.y));if(held.far<7)return;el.classList.add('sc-drag');el.style.left=held.l+x-held.x+'px';el.style.top=held.t+y-held.y+'px';board.classList.add('sc-aim')},
  end(x,y){if(!held)return;const {i,far}=held;held=null;its[i].classList.remove('sc-drag')
   if(far>=7){pick=-1;move(i,zone(x,y))}
   else if(pick>=0&&pick!==i&&at[i]<2)move(pick,at[i])
   else{pick=pick===i?-1:i;api.fx('tap');say.textContent=pick<0?'':'Now tap a pan'+(at[i]<2?', or the shelf.':'.');paint()}}
 })
 function press(e){
  const b=e.target.closest('button');if(!b||done)return
  if(b.dataset.do==='reset'){at=Array(6).fill(2);order=[0,1,2,3,4,5];pick=-1;api.fx('gear');say.textContent=read();paint()}
  else if(e.detail===0){if(b.dataset.i){const i=+b.dataset.i;pick=pick===i?-1:i;paint()}else if(b.dataset.z&&pick>=0)move(pick,+b.dataset.z)}
 }
 say.textContent=read();paint();root.addEventListener('click',press)
 return ()=>{off();root.removeEventListener('click',press)}
}
