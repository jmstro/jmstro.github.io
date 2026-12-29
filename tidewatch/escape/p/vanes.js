// The wind blows from vane to vane. Each arrow sends it straight on to the next vane it meets, over any gap.
import {rng,css,defs,ui} from '../kit.js'
const S=4,go=[[0,-1],[1,0],[0,1],[-1,0]],words=['up','right','down','left']
// the next vane seen from v in direction d, or -1 past the edge
function next(grid,v,d){let x=v%S,y=v/S|0;for(;;){x+=go[d][0];y+=go[d][1];if(x<0||y<0||x>=S||y>=S)return -1;if(grid[y*S+x])return y*S+x}}
function count(grid,start,end,fixed,cap){
 const all=grid.filter(Boolean).length,seen=Array(S*S).fill(false);let n=0,steps=0
 const walk=(v,k)=>{if(n>=cap||++steps>6000)return;if(v===end){if(k===all&&(fixed[v]??1)===1)n++;return}seen[v]=true;for(let d=0;d<4;d++){if(fixed[v]!==undefined&&fixed[v]!==d)continue;const u=next(grid,v,d);if(u>=0&&!seen[u])walk(u,k+1)}seen[v]=false}
 walk(start,1);return steps>6000?99:n
}
const memo=new Map()
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*29+17)
 for(;;){
  const gaps=r.shuffle([...Array(S*S).keys()]).slice(0,3),grid=Array.from({length:S*S},(_,i)=>!gaps.includes(i)),all=S*S-3
  const start=[...Array(S*S).keys()].filter(i=>grid[i]&&next(grid,i,3)<0),end=start.length?[...Array(S*S).keys()].filter(i=>grid[i]&&next(grid,i,1)<0):[]
  const a=r.pick(start),b=r.pick(end);if(a===b||(a/S|0)===(b/S|0))continue
  const path=[a],seen=new Set([a]);let steps=0
  const walk=v=>{if(++steps>900)return false;if(v===b)return path.length===all;for(const d of r.shuffle([0,1,2,3])){const u=next(grid,v,d);if(u<0||seen.has(u))continue;seen.add(u);path.push(u);if(walk(u))return true;seen.delete(u);path.pop()}return false}
  if(!walk(a))continue
  const goal={};path.forEach((v,i)=>goal[v]=i===path.length-1?1:[0,1,2,3].find(d=>next(grid,v,d)===path[i+1]))
  const jumps=path.slice(1).filter((u,i)=>Math.abs(u%S-path[i]%S)+Math.abs((u/S|0)-(path[i]/S|0))>1).length;if(jumps<2)continue
  // rust a few vanes in place until only one way is left
  const fixed={};let left=9;for(const v of r.shuffle(path.slice(1,-1))){if(Object.keys(fixed).length===4)break;const n=count(grid,a,b,{...fixed,[v]:goal[v]},9);if(n<left||(left===9&&Object.keys(fixed).length<2)){fixed[v]=goal[v];left=n}if(left===1)break}
  if(left!==1||Object.keys(fixed).length<2)continue
  const deal=Object.fromEntries(path.map(v=>[v,fixed[v]??(goal[v]+(r.int(5)?1+r.int(3):0))%4]))
  if(path.filter(v=>deal[v]!==goal[v]).length<6)continue
  const p={grid,path,goal,fixed,deal,start:a,end:b};memo.set(seed,p);return p
 }
}
export const answer=seed=>plan(seed).goal
export function hints(seed){
 const {path,goal,fixed}=plan(seed),say=path.map(v=>words[goal[v]])
 return ['The wind flies straight until it meets the next vane, even across a gap. Bolted vanes cannot turn, so they tell you where the wind must go. Look for vanes that only one neighbor can reach.',
 `From the cloud, the first four vanes point ${say.slice(0,4).join(', ')}.`,
 `Follow the wind from the cloud and set every vane it meets: ${say.join(', ')}. The last one blows into the sail.`]
}
const X=v=>90+(v%S)*100,Y=v=>56+(v/S|0)*100
const vane=(v,rust)=>`<g transform="translate(${X(v)} ${Y(v)})"><ellipse cy="7" rx="43" ry="41" fill="#0a1a12" opacity=".45"/><circle r="41" fill="url(#va${rust?'stone':'brass'})" stroke="#3c2410" stroke-width="2"/><circle r="34" fill="url(#va${rust?'Dull':'Plate'})" stroke="#3c2410" stroke-width="1.5"/>${[0,90,180,270].map(a=>`<path d="M0-31L3.5-24H-3.5Z" fill="${rust?'#6b5a48':'#f0c67a'}" transform="rotate(${a})"/>`).join('')}<circle class="va-ring" r="37.5" fill="none" stroke="#a8f4ff" stroke-width="5"/>
 <g class="va-arm" data-arm="${v}"><path d="M-22 0H14" stroke="#1b0f0a" stroke-width="11" stroke-linecap="round"/><path d="M9-17L34 0 9 17Z" fill="url(#va${rust?'Rust':'brass'})" stroke="#1b0f0a" stroke-width="2.2" stroke-linejoin="round"/><path d="M-22 0H14" stroke="url(#va${rust?'Rust':'copper'})" stroke-width="7" stroke-linecap="round"/><path d="M-34-12H-21L-12 0-21 12H-34L-26 0Z" fill="${rust?'#7d5a43':'url(#vared)'}" stroke="#1b0f0a" stroke-width="2.2" stroke-linejoin="round"/></g>
 <circle r="7" fill="url(#va${rust?'steel':'brass'})" stroke="#1b0f0a" stroke-width="1.5"/>${rust?'<path d="M-4-4L4 4M4-4L-4 4" stroke="#1b0f0a" stroke-width="2"/><g fill="url(#vasteel)" stroke="#26343f"><circle cx="-26" cy="-26" r="5.5"/><circle cx="26" cy="-26" r="5.5"/><circle cx="26" cy="26" r="5.5"/><circle cx="-26" cy="26" r="5.5"/></g>':''}</g>`
const scenery=[ // things in the gaps: the wind passes over them
 '<ellipse cy="26" rx="40" ry="9" fill="#0003"/><path d="M-34 24C-40-4-20-24 0-24S40-4 34 24Z" fill="#e3b24a" stroke="#8a5d1c" stroke-width="2"/><path d="M-26 20C-28 0-16-14 0-18M-8 22C-8 4 0-8 8-14M14 22C16 8 20 0 20-8" stroke="#a8772a" stroke-width="2.5" fill="none"/><path d="M-33 6Q0 16 33 6" stroke="#b3402f" stroke-width="5" fill="none"/>',
 '<ellipse cy="26" rx="40" ry="9" fill="#0003"/><path d="M-26-4H26V26H-26Z" fill="#f4e6c4" stroke="#6b4520" stroke-width="2"/><path d="M-35 0L0-30 35 0Z" fill="#c2553a" stroke="#6b2016" stroke-width="2"/><path d="M-6 8H8V26H-6Z" fill="#6b3a1e"/><rect x="-21" y="5" width="10" height="10" fill="#ffd98a" stroke="#6b4520"/><rect x="13" y="5" width="9" height="10" fill="#ffd98a" stroke="#6b4520"/>',
 '<ellipse cy="26" rx="34" ry="8" fill="#0003"/><path d="M-5 0H5V27H-5Z" fill="#6b3a1e"/><circle cx="-14" cy="-4" r="17" fill="#4f8f3f"/><circle cx="14" cy="-4" r="17" fill="#3f7a38"/><circle cy="-16" r="19" fill="#67a84c"/><g fill="#d8432f"><circle cx="-14" cy="-6" r="3.5"/><circle cx="10" cy="-18" r="3.5"/><circle cx="16" cy="0" r="3.5"/><circle cx="-3" cy="-24" r="3.5"/></g>'
]
export function mount(root,api){
 const {grid,path,fixed,deal,start,end}=plan(api.seed),all=path.length
 let dir={...deal},done=false,reach=0
 const turn={...dir}
 root.innerHTML=`<style>${css}
 .va-board{position:relative;width:min(50vw,74vh,560px);aspect-ratio:480/412;flex:none}
 .va-board>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
 .va-b{position:absolute;width:19%;height:22%;transform:translate(-50%,-50%);border:0;border-radius:50%;padding:0;background:none}
 .va-b:focus-visible{outline:3px solid #74fffc}
 .va-arm{transition:transform .22s cubic-bezier(.3,1.5,.5,1)}
 .va-ring{opacity:0;transition:opacity .2s}.va-ring.on{opacity:.95}
 .va-wind{fill:none;stroke-linecap:round;stroke-linejoin:round}
 .va-air{stroke-dasharray:16 22;animation:vaBlow .9s linear infinite}
 @keyframes vaBlow{to{stroke-dashoffset:-38}}
 .va-sail{transform-box:fill-box;transform-origin:center}
 .va-turn .va-sail{animation:vaSpin 5s linear infinite}.va-lit .va-sail{animation:vaSpin 1.6s linear infinite}
 @keyframes vaSpin{to{transform:rotate(360deg)}}
 .va-lit{filter:drop-shadow(0 0 16px #ffd98a99)}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.va-board{width:min(100%,54vh,560px)}}
 @media(max-height:520px) and (orientation:landscape){.va-board{width:min(48vw,calc((100dvh - 106px)*1.165),380px)}}
 @media(prefers-reduced-motion:reduce){.va-arm{transition:none}.va-air,.va-turn .va-sail,.va-lit .va-sail{animation:none}}
 </style><div class="kt-wrap"><div class="va-board"><svg viewBox="0 0 480 412" aria-hidden="true">${defs('va')}<defs><linearGradient id="vaGrass" x2="0" y2="1"><stop stop-color="#e0a052"/><stop offset=".3" stop-color="#9aa04a"/><stop offset="1" stop-color="#4e7a3a"/></linearGradient><radialGradient id="vaPlate" cy=".3"><stop stop-color="#2f7fa8"/><stop offset="1" stop-color="#123a5c"/></radialGradient><radialGradient id="vaDull" cy=".3"><stop stop-color="#8d8270"/><stop offset="1" stop-color="#554a3e"/></radialGradient><linearGradient id="vaRust" x2="0" y2="1"><stop stop-color="#d8a07a"/><stop offset=".5" stop-color="#9a5a38"/><stop offset="1" stop-color="#5c301c"/></linearGradient><clipPath id="vaClip"><rect x="39" y="5" width="402" height="402" rx="16"/></clipPath></defs>
 <rect x="30" y="-4" width="420" height="420" rx="22" fill="url(#vawood)" stroke="#2c150a" stroke-width="2"/><rect x="35" y="1" width="410" height="410" rx="19" fill="url(#vabrass)"/><g clip-path="url(#vaClip)"><rect x="39" y="5" width="402" height="402" fill="url(#vaGrass)"/><path d="M39 118Q140 86 240 116T441 104V200Q340 178 240 206T39 196Z" fill="#d9b04c" opacity=".55"/><path d="M39 300Q150 268 260 302T441 292V407H39Z" fill="#3f6a34" opacity=".55"/><g stroke="#fff0b8" stroke-width="2" opacity=".35" stroke-linecap="round">${Array.from({length:46},(_,i)=>`<path d="M${46+(i*83)%390} ${20+(i*57)%380}l3-8m-3 8l-4-7"/>`).join('')}</g></g>
 ${[...grid.keys()].filter(v=>!grid[v]).map((v,i)=>`<g transform="translate(${X(v)} ${Y(v)})">${scenery[i%3]}</g>`).join('')}
 <path class="va-wind" data-w="0" stroke="#0d3a4c" stroke-width="17" opacity=".45"/><path class="va-wind" data-w="1" stroke="#aeeeff" stroke-width="11" opacity=".9"/><path class="va-wind va-air" data-w="2" stroke="#fff" stroke-width="5"/>
 ${path.map(v=>vane(v,fixed[v]!==undefined)).join('')}
 <g transform="translate(8 ${Y(start)})"><path d="M26 10C30 26 8 32-2 24-16 30-28 16-20 4-28-10-12-24 0-18 10-28 30-18 26-4Z" fill="#f4f8ff" stroke="#8fa6c4" stroke-width="2"/><circle cx="2" cy="-3" r="2.6" fill="#2b3d5c"/><circle cx="15" cy="-3" r="2.6" fill="#2b3d5c"/><circle cx="-4" cy="6" r="4" fill="#f0a08e" opacity=".7"/><ellipse cx="13" cy="8" rx="4.5" ry="5.5" fill="#2b3d5c"/></g>
 <g transform="translate(460 ${Y(end)})"><path d="M-9 0L-13 44H13L9 0Z" fill="#f4e6c4" stroke="#6b4520" stroke-width="2"/><g class="va-sail"><circle r="34" fill="#0000"/>${[0,90,180,270].map(a=>`<path d="M-1.5 0V-34H13V-9H1.5V0Z" fill="${a%180?'#fff4d6':'#d8432f'}" stroke="#4b2a10" stroke-width="1.8" transform="rotate(${a+18})"/>`).join('')}<circle r="5.5" fill="url(#vabrass)" stroke="#4b2a10"/></g></g>
 </svg>${path.map(v=>`<button class="va-b" data-v="${v}" style="left:${X(v)/4.8}%;top:${Y(v)/4.12}%"></button>`).join('')}</div>
 <div class="kt-side"><p>The wind flies straight from vane to vane. Turn the arrows so it visits <strong>every vane once</strong> and ends in the <b>sail</b>.</p><span class="kt-say" role="status"></span><div class="kt-row"><button class="kt-btn" data-reset>${ui.reset}Reset</button></div><small style="font-size:14px;color:#cdb88c">Bolted vanes cannot turn.</small></div></div>`
 const board=root.querySelector('.va-board'),say=root.querySelector('.kt-say'),arms=Object.fromEntries([...root.querySelectorAll('.va-arm')].map(a=>[a.dataset.arm,a])),rings=Object.fromEntries([...root.querySelectorAll('.va-arm')].map(a=>[a.dataset.arm,a.parentNode.querySelector('.va-ring')])),buttons=[...root.querySelectorAll('.va-b')],winds=[...root.querySelectorAll('.va-wind')]
 function paint(quiet){
  const seen=[];let v=start,out=false;while(v>=0&&!seen.includes(v)){seen.push(v);const u=next(grid,v,dir[v]);if(u<0){out=v===end&&dir[v]===1;break}v=u}
  const loop=v>=0&&seen.includes(v)&&next(grid,seen.at(-1),dir[seen.at(-1)])===v,last=seen.at(-1),pts=[[26,Y(start)],...seen.map(q=>[X(q),Y(q)])]
  if(out)pts.push([452,Y(end)]);else if(loop)pts.push([(X(last)+X(v))/2,(Y(last)+Y(v))/2]);else pts.push([X(last)+go[dir[last]][0]*48,Y(last)+go[dir[last]][1]*48])
  winds.forEach(w=>w.setAttribute('d','M'+pts.map(p=>p.join(' ')).join('L')))
  for(const q of path){arms[q].style.transform=`rotate(${turn[q]*90-90}deg)`;rings[q].classList.toggle('on',seen.includes(q))}
  buttons.forEach(b=>{const q=+b.dataset.v;b.disabled=done;b.setAttribute('aria-label',`Row ${(q/S|0)+1}, column ${q%S+1}, ${fixed[q]!==undefined?'bolted, ':''}points ${words[dir[q]]}${seen.includes(q)?', the wind is here':''}`)})
  board.classList.toggle('va-turn',out)
  if(out&&seen.length===all){done=true;buttons.forEach(b=>b.disabled=true);board.classList.add('va-lit');say.textContent='The sails are turning!';api.fx('spark');api.solve();return}
  say.textContent=out?`The sail stirs, but ${all-seen.length} ${all-seen.length===1?'vane was':'vanes were'} left out.`:`The wind visits ${seen.length} of ${all} vanes.`
  if(!quiet)api.fx(seen.length>reach?'whoosh':'click');reach=seen.length
 }
 const press=e=>{
  const b=e.target.closest('button');if(!b||done)return
  if(b.dataset.reset!==undefined){dir={...deal};Object.assign(turn,deal);api.fx('gear');paint(true);return}
  const v=+b.dataset.v;if(fixed[v]!==undefined){api.fx('clink');say.textContent='This vane is bolted down.';return}
  turn[v]++;dir[v]=turn[v]%4;paint()
 }
 paint(true);root.addEventListener('click',press)
 return ()=>root.removeEventListener('click',press)
}
