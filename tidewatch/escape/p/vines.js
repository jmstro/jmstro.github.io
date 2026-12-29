// Grow one vine from the pot to the bud, through every free square of the trellis.
import {rng,drag,css,ui} from '../kit.js'
const W=6,H=5,C=80,X0=28,Y0=44,VW=W*C+X0*2,VH=H*C+Y0+82
const near=i=>{const x=i%W,y=i/W|0,o=[];if(y)o.push(i-W);if(x<W-1)o.push(i+1);if(y<H-1)o.push(i+W);if(x)o.push(i-1);return o}
const word=(a,b)=>b-a===1?'right':b-a===-1?'left':b>a?'down':'up'
// depth-first walk through all open squares, fewest exits first; gives up quickly so a new layout can be tried
function walk(start,end,shut,r){
 const seen=new Uint8Array(W*H);shut.forEach(i=>seen[i]=1);const total=W*H-shut.length,path=[start];seen[start]=1;let left=700
 const step=()=>{
  if(path.length===total)return path.at(-1)===end
  if(--left<0)return false
  const at=path.at(-1),go=r.shuffle(near(at)).filter(i=>!seen[i]&&(i!==end||path.length===total-1)).map(i=>[near(i).filter(k=>!seen[k]).length+r.next()*.9,i]).sort((a,b)=>a[0]-b[0])
  for(const [,i] of go){path.push(i);seen[i]=1;let ok=true;for(const k of near(at))if(!seen[k]&&k!==end&&near(k).filter(q=>!seen[q]||q===i).length<2){ok=false;break}
   if(ok&&step())return true;path.pop();seen[i]=0;if(left<0)return false}
  return false
 }
 return step()?path:null
}
const memo=new Map()
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*37+13)
 for(;;){
  const start=(H-1)*W+r.int(W),end=r.int(W),n=2+r.int(2),shut=[]
  while(shut.length<n){const i=r.int(W*H);if(i!==start&&i!==end&&!shut.includes(i)&&!shut.some(k=>near(k).includes(i)))shut.push(i)}
  // squares alternate like a chessboard along any path, so most hopeless layouts can be thrown out at once
  const shade=i=>(i%W+(i/W|0))%2;let odd=0;for(let i=0;i<W*H;i++)if(!shut.includes(i))odd+=shade(i)*2-1
  const free=W*H-n;if(free%2?odd!==(shade(start)*2-1)||shade(start)!==shade(end):odd||shade(start)===shade(end))continue
  const path=walk(start,end,shut,r);if(!path)continue
  // plenty of corners, or it would be a stroll up and down
  let turns=0;for(let i=2;i<path.length;i++)turns+=path[i]-path[i-1]!==path[i-1]-path[i-2];if(turns<13)continue
  const p={start,end,shut,path};if(memo.size>20)memo.clear();memo.set(seed,p);return p
 }
}
export const answer=seed=>plan(seed).path
const spell=p=>{const o=[];for(let i=1;i<p.length;i++){const d=word(p[i-1],p[i]);if(o.length&&o.at(-1)[0]===d)o.at(-1)[1]++;else o.push([d,1])}return o.map(([d,n])=>`${d} ${n}`).join(', ')}
export function hints(seed){
 const {path}=plan(seed),row=i=>(i/W|0)+1
 return ['Corners are the tricky squares. A square with only two free neighbors must join them both, so look at the corners and the squares beside the nests first.',
  `Start over, then grow ${spell(path.slice(0,10))}. Keep the bud at the top for the very end.`,`Start over at the pot. Then grow like this: ${spell(path)}. The last step reaches the bud in row ${row(path.at(-1))}.`]
}
const mid=i=>[X0+C*(i%W)+C/2,Y0+C*(i/W|0)+C/2]
const nest='<ellipse cy="15" rx="33" ry="17" fill="#0003"/><path d="M-32 0Q-30 26 0 27 30 26 32 0Z" fill="#8a5b2c" stroke="#4b2d12" stroke-width="2.5"/><path d="M-30 6Q0 22 30 5M-27 13Q0 28 27 12M-20 21Q-4 12 18 22" stroke="#c39453" stroke-width="2.4" fill="none"/><ellipse rx="32" ry="12" fill="#5d3a18" stroke="#4b2d12" stroke-width="2.5"/><g stroke="#2c7f93" stroke-width="1.6"><ellipse cx="-12" cy="-3" rx="9.5" ry="12" fill="#a6ebee" transform="rotate(-14 -12 -3)"/><ellipse cx="11" cy="-2" rx="9.5" ry="12" fill="#8fdde5" transform="rotate(15 11 -2)"/><ellipse cx="0" cy="1" rx="9.5" ry="12" fill="#c6f6f3"/></g><path d="M-33-1Q-20 13 0 12T33-1Q28 17 0 18T-33-1Z" fill="#a87440" stroke="#4b2d12" stroke-width="2"/><path d="M-24 8l-14 5M22 8l15 7M-8 14l-9 11M10 14l6 11" stroke="#c39453" stroke-width="2.6" stroke-linecap="round"/>'
const leaf=(x,y,a,s=1,k=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0Q7-17 25-19 36-9 39 4 22 14 9 9 2 6 0 0Z" fill="${k?'#4faa44':'#7ac74f'}" stroke="#1f5c2a" stroke-width="2.2" stroke-linejoin="round"/><path d="M2 1Q18-5 34 2M13-3 19-13M17 0 23 7" stroke="#d9f7a8" stroke-width="1.8" fill="none" opacity=".8"/></g>`
const bloom=(x,y,c,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,72,144,216,288].map(a=>`<path d="M0 0Q-15-10-10-22 0-30 10-22 15-10 0 0Z" fill="${c[0]}" stroke="${c[1]}" stroke-width="2" transform="rotate(${a})"/>`).join('')}<circle r="6.5" fill="#ffd95e" stroke="#b97c1a" stroke-width="2"/></g>`
const dyes=[['#ffb3d1','#a63a6d'],['#fff2f7','#b3648c'],['#c9a6ff','#6a3aa6'],['#ffcf7a','#b0661c']]
const bud=open=>open?`<g class="vn-open"><circle r="58" fill="url(#vnsun)"/>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M0 0Q-17-14-13-32 0-46 13-32 17-14 0 0Z" fill="url(#vnpet)" stroke="#a02c63" stroke-width="2.4" transform="rotate(${a})"/>`).join('')}${[22,82,142,202,262,322].map(a=>`<path d="M0 0Q-10-8-8-19 0-27 8-19 10-8 0 0Z" fill="#fff0f6" stroke="#c94f87" stroke-width="2" transform="rotate(${a})"/>`).join('')}<circle r="9" fill="#ffe06a" stroke="#b97c1a" stroke-width="2"/></g>`
 :'<path d="M0 34V14" stroke="#2f7a35" stroke-width="6" stroke-linecap="round"/><path d="M0-30Q22-12 15 12 8 22 0 22-8 22-15 12-22-12 0-30Z" fill="url(#vnpet)" stroke="#a02c63" stroke-width="2.6"/><path d="M0-30Q-4-8 4 20M-13-6Q-4 2-3 20M13-6Q7 4 5 20" stroke="#fff0f6" stroke-width="2.4" fill="none" opacity=".8"/><path d="M0 26Q-20 20-17 1-8 8-4 18-2 8 0 4 2 8 4 18 8 8 17 1 20 20 0 26Z" fill="#6cbd4a" stroke="#1f5c2a" stroke-width="2.4" stroke-linejoin="round"/>'
export function mount(root,api){
 const {start,end,shut}=plan(api.seed),total=W*H-shut.length
 let path=[start],done=false,down=false
 const cells=[...Array(W*H).keys()],[sx]=mid(start),mood=rng(api.seed+4),deck=cells.map(()=>[mood.int(4),mood.next()])
 root.innerHTML=`<style>${css}
 .vn-board{position:relative;padding:7px;background:linear-gradient(135deg,#f3ead2,#fffaf0 10%,#cdbf9c 32%,#fff6e0 55%,#b9a67e 84%,#efe2c2)}
 .vn-board svg{display:block;width:100%;height:auto;border-radius:9px}
 .vn-grid{position:absolute;left:calc(7px + (100% - 14px)*${X0/VW});width:calc((100% - 14px)*${W*C/VW});top:calc(7px + (100% - 14px)*${Y0/VH});height:calc((100% - 14px)*${H*C/VH});display:grid;grid-template-columns:repeat(${W},1fr);grid-template-rows:repeat(${H},1fr);cursor:pointer}
 .vn-grid button{all:unset;-webkit-tap-highlight-color:transparent}.vn-grid button:focus-visible{outline:3px solid #0d8f8a;outline-offset:-4px;border-radius:10px}
 .vn-new{animation:vnGrow .28s ease-out both}@keyframes vnGrow{from{opacity:0;transform:scale(.3)}}
 .vn-tip{animation:vnTip 1.6s ease-in-out infinite}@keyframes vnTip{50%{opacity:.35}}
 .vn-open{animation:vnOpen .9s cubic-bezier(.3,1.6,.5,1) both}@keyframes vnOpen{from{transform:scale(.15) rotate(-60deg)}}
 .vn-flowers{animation:vnFl .8s ease-out both}@keyframes vnFl{from{opacity:0}}
 .vn-count{font-size:15.5px;color:#cfe9ea}.vn-count b{color:#ffce76;font-size:1.25em}
 .vn-board.won{box-shadow:0 0 0 3px #ffe9a0,0 0 36px #ffc85a}
 @media(max-height:520px) and (orientation:landscape){.vn-board{width:min(45vw,calc(100dvh - 96px),318px)}}
 @media(prefers-reduced-motion:reduce){.vn-new,.vn-tip,.vn-open,.vn-flowers{animation:none}}
 </style><div class="kt-wrap"><div class="vn-board kt-panel kt-square"><svg viewBox="0 0 ${VW} ${VH}" aria-hidden="true"><defs><linearGradient id="vnsky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#aee6f2"/><stop offset=".55" stop-color="#d8f3dc"/><stop offset="1" stop-color="#8fce7a"/></linearGradient><linearGradient id="vnwood" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fffaf0"/><stop offset=".5" stop-color="#e9dcbf"/><stop offset="1" stop-color="#b9a67e"/></linearGradient><linearGradient id="vnpot" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#f0a06a"/><stop offset=".45" stop-color="#d4703c"/><stop offset="1" stop-color="#8e3f1c"/></linearGradient><linearGradient id="vnpet" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ff8dbd"/><stop offset="1" stop-color="#d63f83"/></linearGradient><radialGradient id="vnsun"><stop stop-color="#fffbd8"/><stop offset=".5" stop-color="#ffe88a" stop-opacity=".8"/><stop offset="1" stop-color="#ffd75a" stop-opacity="0"/></radialGradient><pattern id="vnlat" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="translate(${X0} ${Y0})"><path d="M0 0 40 40M40 0 0 40" stroke="#7fa98a" stroke-width="4" opacity=".55"/><path d="M0-1.5 40 38.5M40-1.5 0 38.5" stroke="#fffaf0" stroke-width="3.4" opacity=".9"/></pattern></defs>
  <rect width="${VW}" height="${VH}" fill="url(#vnsky)"/><g fill="#6fbf63" opacity=".45"><circle cx="70" cy="${VH-60}" r="70"/><circle cx="230" cy="${VH-30}" r="90"/><circle cx="430" cy="${VH-50}" r="85"/></g><g fill="#fff" opacity=".6"><ellipse cx="120" cy="70" rx="60" ry="16"/><ellipse cx="410" cy="120" rx="70" ry="18"/></g>
  <rect x="${X0-4}" y="${Y0-4}" width="${W*C+8}" height="${H*C+8}" fill="url(#vnlat)"/>
  ${cells.map(i=>{const [x,y]=mid(i);return `<rect x="${x-36}" y="${y-36}" width="72" height="72" rx="13" fill="${shut.includes(i)?'#e6d3a0':'#f7fff0'}" fill-opacity="${shut.includes(i)?.85:.62}" stroke="#7fa98a" stroke-width="2"/>`}).join('')}
  <g fill="none" stroke="#6f8f70" stroke-opacity=".5" stroke-width="13">${[X0-6,VW-X0+6].map(x=>`<path d="M${x+3} ${VH-58}V${Y0-10}"/>`).join('')}<path d="M${X0-16} ${Y0-7}H${VW-X0+16}M${X0-16} ${VH-79}H${VW-X0+16}"/></g><g fill="none" stroke="url(#vnwood)" stroke-width="12">${[X0-6,VW-X0+6].map(x=>`<rect x="${x-5}" y="${Y0-16}" width="10" height="${VH-Y0-42}" rx="4" stroke="#a5916a" stroke-width="1.6" fill="url(#vnwood)"/>`).join('')}<rect x="${X0-18}" y="${Y0-15}" width="${VW-X0*2+36}" height="11" rx="5" stroke="#a5916a" stroke-width="1.6" fill="url(#vnwood)"/><rect x="${X0-18}" y="${VH-81}" width="${VW-X0*2+36}" height="10" rx="5" stroke="#a5916a" stroke-width="1.6" fill="url(#vnwood)"/></g>
  <path d="M0 ${VH-22}Q130 ${VH-34} 270 ${VH-25}T${VW} ${VH-28}V${VH}H0Z" fill="#7a4d2a"/><path d="M0 ${VH-22}Q130 ${VH-34} 270 ${VH-25}T${VW} ${VH-28}" stroke="#6fbf4a" stroke-width="7" fill="none"/>
  ${[[VW-74,20,'#ffb347',12],[118,24,'#7fc4ff',-16]].map(([x,y,c,a])=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(.8)"><path d="M0 0Q-24-22-27-4-22 6-2 4-22 8-15 20-4 20 0 6 4 20 15 20 22 8 2 4 22 6 27-4 24-22 0 0Z" fill="${c}" stroke="#4a2a12" stroke-width="2.4" stroke-linejoin="round"/><path d="M0-4V14M0-4-6-12M0-4 6-12" stroke="#4a2a12" stroke-width="3" stroke-linecap="round"/></g>`).join('')}
  ${shut.map(i=>`<g transform="translate(${mid(i).join(' ')}) scale(.98)">${nest}</g>`).join('')}<g class="vn-bud" transform="translate(${mid(end).join(' ')})">${bud(false)}</g>
  <g class="vn-vine"></g>
  <g transform="translate(${sx} ${VH-72})"><ellipse cy="60" rx="38" ry="8" fill="#0003"/><path d="M-31 12H31L23 58Q0 66-23 58Z" fill="url(#vnpot)" stroke="#6b2c12" stroke-width="2.6"/><rect x="-37" y="0" width="74" height="16" rx="6" fill="url(#vnpot)" stroke="#6b2c12" stroke-width="2.6"/><path d="M-30 5H20" stroke="#ffd0a8" stroke-width="3" stroke-linecap="round" opacity=".8"/><path d="M-25 34Q-12 24 0 34T25 34" stroke="#ffe2bd" stroke-width="4" fill="none"/></g></svg>
  <div class="vn-grid" role="group" aria-label="Trellis">${cells.map(i=>`<button data-i="${i}" aria-label="Row ${(i/W|0)+1}, square ${i%W+1}${i===start?', the pot':i===end?', the bud':shut.includes(i)?', a nest':''}"></button>`).join('')}</div></div>
  <div class="kt-side"><p>Grow <strong>one vine</strong> from the pot to the pink bud. It must visit every square once. Leave the nests alone.</p><span class="vn-count"></span><span class="kt-say" role="status"></span><div class="kt-row"><button class="kt-btn" data-undo aria-label="One step back">${ui.undo}</button><button class="kt-btn" data-reset>${ui.reset}<span>Start over</span></button></div></div></div>`
 const $=q=>root.querySelector(q),grid=$('.vn-grid'),say=$('.kt-say');let drawn=1
 const line=()=>{
  const p=[[sx,VH-70],...path.map(mid)];let d=`M${p[0].join(' ')}`
  for(let i=1;i<p.length-1;i++){const [a,b]=[p[i-1],p[i+1]],q=p[i],k=26,A=[q[0]+Math.sign(a[0]-q[0])*k,q[1]+Math.sign(a[1]-q[1])*k],B=[q[0]+Math.sign(b[0]-q[0])*k,q[1]+Math.sign(b[1]-q[1])*k];d+=`L${A.join(' ')}Q${q.join(' ')} ${B.join(' ')}`}
  return d+`L${p.at(-1).join(' ')}`
 }
 const paint=()=>{
  const d=line(),n=path.length
  const foliage=path.map((i,k)=>{const [x,y]=mid(i),b=path[k+1]??i,a=path[k-1]??i+W,dir=Math.atan2(mid(b)[1]-mid(a)[1],mid(b)[0]-mid(a)[0])*180/Math.PI,[c,z]=deck[i];return `<g class="${k>=drawn?'vn-new':''}" style="transform-origin:${x}px ${y}px">${leaf(x,y,dir-62,.78+z*.2,0)}${leaf(x,y,dir+118,.7+z*.2,1)}${z>.62&&i!==end&&!done?bloom(x,y,dyes[c],.52):''}</g>`}).join('')
  $('.vn-vine').innerHTML=`<path d="${d}" stroke="#1f5c2a" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#4f9f3f" stroke-width="10.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#b7e87c" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="20 9" transform="translate(-2 -2)"/>${foliage}${done?`<g class="vn-flowers">${path.slice(0,-1).map(i=>bloom(...mid(i),dyes[deck[i][0]],.66)).join('')}</g><g transform="translate(${mid(end).join(' ')})">${bud(true)}</g>`:`<circle class="vn-tip" cx="${mid(path.at(-1))[0]}" cy="${mid(path.at(-1))[1]}" r="33" fill="none" stroke="#ffcf3f" stroke-width="5" stroke-dasharray="12 8"/>`}`
  $('.vn-bud').style.opacity=done?0:1;drawn=n
  $('.vn-count').innerHTML=`<b>${n}</b> of ${total} squares`
  $('[data-undo]').disabled=$('[data-reset]').disabled=done||n<2
 }
 // grow towards square i: one step, or straight on through free squares
 const grow=(i,far)=>{
  const at=path.at(-1);if(i===at||done)return false
  const k=path.indexOf(i);if(k>=0){if(!far&&k!==path.length-2)return false;path.length=k+1;api.fx('paper');say.textContent='';paint();return true}
  const dx=i%W-at%W,dy=(i/W|0)-(at/W|0);if(dx&&dy)return false
  const s=dx?Math.sign(dx):Math.sign(dy)*W,n=Math.abs(dx||dy);if(n>1&&!far)return false
  let q=at,moved=false
  for(let j=0;j<n;j++){
   q+=s;if(shut.includes(q)){say.textContent='Shh, a nest. The vine must go around.';break}
   if(path.includes(q))break
   if(q===end&&path.length<total-1){say.textContent='Save the bud for last. Some squares are still empty.';break}
   path.push(q);moved=true
  }
  if(!moved)return false
  api.fx('tap');if(q!==end)say.textContent=''
  if(path.length===total){done=true;say.textContent='The whole wall is in bloom!';paint();$('.vn-board').classList.add('won');api.fx('magic');api.solve()}else paint()
  return true
 }
 const cell=(x,y)=>{const w=grid.clientWidth/W,h=grid.clientHeight/H,a=Math.floor(x/w),b=Math.floor(y/h);return a<0||b<0||a>=W||b>=H?-1:b*W+a};let last=null
 const off=drag(grid,{start(x,y){if(done)return false;const i=cell(x,y);if(i<0)return false;last=[x,y];down=true;if(!grow(i,true)&&i!==path.at(-1)&&!say.textContent)say.textContent='Grow from the end of the vine.'},
  move(x,y){if(!down)return;const n=Math.ceil(Math.hypot(x-last[0],y-last[1])/8);for(let k=1;k<=n;k++){const i=cell(last[0]+(x-last[0])*k/n,last[1]+(y-last[1])*k/n);if(i>=0)grow(i,false)}last=[x,y]},end(){down=false}})
 const key=e=>{const b=e.target.closest('[data-i]');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();grow(+b.dataset.i,true)}}
 const click=e=>{const b=e.target.closest('button');if(!b||done)return;if('undo' in b.dataset){if(path.length>1){path.pop();api.fx('paper');say.textContent='';paint()}}else if('reset' in b.dataset){path=[start];api.fx('whoosh');say.textContent='';paint()}}
 paint();root.addEventListener('click',click);grid.addEventListener('keydown',key)
 return ()=>{off();root.removeEventListener('click',click);grid.removeEventListener('keydown',key)}
}
