// Six lightning rods on the forge roof: one in every row, column and cloud, and never touching.
import {rng,css,ui,defs} from '../kit.js'
const N=6,perms=[]
;(function grow(p){if(p.length===N){perms.push([...p]);return}for(let c=0;c<N;c++)if(!p.includes(c)&&(!p.length||Math.abs(c-p[p.length-1])>1)){p.push(c);grow(p);p.pop()}})([])
const next=k=>{const r=Math.floor(k/N),c=k%N,o=[];if(r)o.push(k-N);if(r<N-1)o.push(k+N);if(c)o.push(k-1);if(c<N-1)o.push(k+1);return o}
const nbr=[...Array(N*N).keys()].map(next)
const fits=(zone,p)=>{let m=0;for(let i=0;i<N;i++){const b=1<<zone[i*N+p[i]];if(m&b)return false;m|=b}return true}
// does the cloud stay in one piece without place k?
function whole(zone,k){
 const z=zone[k],rest=[];zone.forEach((v,q)=>{if(v===z&&q!==k)rest.push(q)})
 if(rest.length<2)return false
 const seen=new Set([rest[0]]),todo=[rest[0]];while(todo.length)for(const q of nbr[todo.pop()])if(q!==k&&zone[q]===z&&!seen.has(q)){seen.add(q);todo.push(q)}
 return seen.size===rest.length
}
const memo=new Map()
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*37+19)
 for(;;){
  const sol=perms[r.int(perms.length)],zone=Array(N*N).fill(-1),size=Array(N).fill(1),cap=r.shuffle([3,4,5,7,9,12])
  sol.forEach((c,i)=>zone[i*N+c]=i)
  let open=[...zone.keys()].filter(k=>zone[k]<0),idle=0
  while(open.length&&idle<200){
   const i=r.int(open.length),k=open[i],near=nbr[k].filter(q=>zone[q]>=0&&(size[zone[q]]<cap[zone[q]]||idle>60))
   if(!near.length){idle++;continue}
   const z=zone[near[r.int(near.length)]];zone[k]=z;size[z]++;open[i]=open[open.length-1];open.pop()
  }
  // break up every other answer by moving one of its places into a neighboring cloud
  for(let fix=0;fix<40;fix++){
   const other=perms.find(p=>p!==sol&&fits(zone,p))
   if(!other){if(Math.min(...size)<2||size.filter(v=>v===2).length>1)break;const p={sol,zone,size,look:r.shuffle([0,1,2,3,4,5])};memo.set(seed,p);return p}
   const moves=[];other.forEach((c,i)=>{const k=i*N+c;if(sol[i]===c)return;for(const q of nbr[k])if(zone[q]!==zone[k]&&whole(zone,k))moves.push([k,zone[q]])})
   if(!moves.length)break
   const [k,z]=moves[r.int(moves.length)];size[zone[k]]--;zone[k]=z;size[z]++
  }
 }
}
export const answer=seed=>plan(seed).sol
const names=['drop','star','moon','snow','sun','swirl'],hue=['#2f7fd0','#8b5fd0','#2aa79a','#4f63b8','#c98a2c','#b9506e']
const order=['Top row','Second row','Third row','Fourth row','Fifth row','Bottom row']
export function hints(seed){
 const {sol,zone,size,look}=plan(seed),z=size.indexOf(Math.min(...size)),row=sol.findIndex((c,i)=>zone[i*N+c]===z)
 return ['Look for the smallest cloud first. It has only '+size[z]+' places for its rod. Mark places that cannot work with a cross.',
  'The '+names[look[z]]+' cloud gets its rod in row '+(row+1)+', column '+(sol[row]+1)+'. Now cross out that row, that column and every place that touches the rod.',
  'Count from the left. '+sol.map((c,i)=>order[i]+': place '+(c+1)).join('. ')+'.']
}
const glyph=['<path d="M0-8C3-3 6 0 6 4A6 6 0 0 1-6 4C-6 0-3-3 0-8Z"/>','<path d="M0-8L2.300-2.600 8-2.200 3.600 1.500 5 7.200 0 4 -5 7.200-3.600 1.500-8-2.200-2.300-2.600Z"/>','<path d="M3-8A8 8 0 1 0 7.500 4 6.500 6.500 0 0 1 3-8Z"/>','<path d="M0-8V8M-7-4L7 4M-7 4L7-4" stroke-width="2.600" fill="none" stroke-linecap="round"/>','<circle r="3.800"/><path d="M0-8.500V-6M0 6V8.500M-8.500 0H-6M6 0H8.500M-6-6L-4.300-4.300M6-6L4.300-4.300M-6 6L-4.300 4.300M6 6L4.300 4.300" stroke-width="2" stroke-linecap="round"/>','<path d="M-7 3Q-7-7 1-7 7-6 6 0 5 5 0 4-4 3-3-1-1-4 2-2" fill="none" stroke-width="2.600" stroke-linecap="round"/>']
const C=60,m=12
const rod=`<g><ellipse cx="3" cy="19" rx="17" ry="7" fill="#02060f" opacity=".5"/><path d="M-14 17Q-14 10 0 10T14 17Q14 23 0 23T-14 17Z" fill="url(#rdcopper)" stroke="#33150a" stroke-width="1.300"/><path d="M-8 12Q-8 7 0 7T8 12Q8 15 0 15T-8 12Z" fill="url(#rdbrass)" stroke="#4e2d10"/><path d="M-3 11L-1.600-15H1.600L3 11Z" fill="url(#rdbrass)" stroke="#4e2d10" stroke-width="1.100"/><path d="M-6 3H6M-5-3H5" stroke="#d57c45" stroke-width="3.600" stroke-linecap="round"/><path d="M-6 2H4M-5-4H3" stroke="#ffd9b4" stroke-width="1.200" stroke-linecap="round"/><circle class="rd-halo" cy="-18" r="21" fill="url(#rdteal)"/><circle cy="-18" r="7.500" fill="#bfe9ff" stroke="#8a5a22" stroke-width="2.200"/><circle cx="-2.200" cy="-20.500" r="2.500" fill="#fff"/></g>`
const zig=(x0,y0,x1,y1)=>{const n=6,dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||1;let d=`M${x0} ${y0}`;for(let i=1;i<n;i++){const s=(i%2?1:-1)*(5+l*.022);d+=`L${(x0+dx*i/n-dy/l*s).toFixed(1)} ${(y0+dy*i/n+dx/l*s).toFixed(1)}`}return d+`L${x1} ${y1}`}
export function mount(root,api){
 const {zone,look}=plan(api.seed)
 let st=Array(N*N).fill(0),done=false
 const S=N*C+m*2,at=k=>[m+(k%N+.5)*C,m+(Math.floor(k/N)+.5)*C]
 let walls='',thin='';for(let k=0;k<N*N;k++){const x=m+(k%N)*C,y=m+Math.floor(k/N)*C
  if(k%N<N-1)zone[k]!==zone[k+1]?walls+=`M${x+C} ${y}v${C}`:thin+=`M${x+C} ${y+5}v${C-10}`
  if(k<N*N-N)zone[k]!==zone[k+N]?walls+=`M${x} ${y+C}h${C}`:thin+=`M${x+5} ${y+C}h${C-10}`}
 root.innerHTML=`<style>${css}
 .rd-board{position:relative}.rd-board svg.rd-art{display:block;width:100%}
 .rd-grid{position:absolute;left:${m/S*100}%;top:${m/S*100}%;width:${N*C/S*100}%;height:${N*C/S*100}%;display:grid;grid-template-columns:repeat(${N},1fr)}
 .rd-grid button{background:none;border:0;padding:0;margin:0;min-width:0;border-radius:8px}.rd-grid button:focus-visible{outline:3px solid #74fffc;outline-offset:-4px}
 .rd-rod,.rd-x{opacity:0;transform:scale(.4) translateY(-12px);transition:transform .24s cubic-bezier(.3,.9,.4,1.4),opacity .16s;pointer-events:none}.on>.rd-rod,.no>.rd-x{opacity:1;transform:none}
 .rd-halo{opacity:.3;transition:opacity .4s}.bad .rd-halo{opacity:0}.bad .rd-rod{filter:hue-rotate(-20deg) saturate(1.8) brightness(.9)}
 .rd-clash{stroke:#ff6a4d;stroke-width:4;fill:none;stroke-linejoin:round;pointer-events:none}.rd-clash2{stroke:#ffe9c8;stroke-width:1.500;fill:none}
 .rd-strike{opacity:0;fill:none;stroke-linejoin:round;pointer-events:none}.rd-won .rd-strike{animation:rdHit 1.500s ease-out forwards}.rd-won .rd-halo{opacity:1}.rd-won .rd-face{filter:brightness(1.35)}.rd-face{transition:filter .5s}
 @keyframes rdHit{0%{opacity:0}12%{opacity:1}26%{opacity:.35}38%{opacity:1}100%{opacity:.75}}
 .rd-count{display:flex;gap:6px;justify-content:center}.rd-count i{width:15px;height:15px;border-radius:50%;border:2px solid #d9a24e;background:#0a2230}.rd-count i.on{background:#bfe9ff;box-shadow:0 0 8px #6fd0ff}
 @media(max-height:520px) and (orientation:landscape){.rd-board{width:min(45vw,calc(100dvh - 104px),310px)}}
 @media(prefers-reduced-motion:reduce){.rd-rod,.rd-x{transition:none}.rd-won .rd-strike{animation:none;opacity:.8}}
 </style><div class="kt-wrap"><div class="kt-panel kt-square rd-board" style="padding:0;overflow:hidden"><svg class="rd-art" viewBox="0 0 ${S} ${S}" aria-hidden="true">${defs('rd')}<defs><linearGradient id="rdsheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".45" stop-color="#fff" stop-opacity=".02"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient></defs>
 <rect width="${S}" height="${S}" fill="#10182f"/><g class="rd-face">${zone.map((z,k)=>{const [x,y]=at(k),g=look[z];return `<g transform="translate(${x} ${y})"><rect x="-29" y="-29" width="58" height="58" rx="5" fill="${hue[g]}"/><rect x="-29" y="-29" width="58" height="58" rx="5" fill="url(#rdsheen)"/><g transform="translate(-18 -18) scale(.82)" fill="#fff" stroke="#fff" stroke-width="0" opacity=".62">${glyph[g]}</g><g fill="#0b1020" opacity=".35"><circle cx="24" cy="24" r="2"/><circle cx="24" cy="-24" r="2"/><circle cx="-24" cy="24" r="2"/></g></g>`}).join('')}</g>
 <path d="${thin}" stroke="#0b1020" stroke-opacity=".45" stroke-width="1.500"/><path d="${walls}" stroke="#2a1408" stroke-width="9" stroke-linecap="round"/><path d="${walls}" stroke="#e0a552" stroke-width="5.500" stroke-linecap="round"/><path d="${walls}" stroke="#fff0bd" stroke-width="1.500" stroke-linecap="round"/>
 <rect x="6" y="6" width="${S-12}" height="${S-12}" rx="9" fill="none" stroke="#3a1c0c" stroke-width="13"/><rect x="6" y="6" width="${S-12}" height="${S-12}" rx="9" fill="none" stroke="url(#rdbrass)" stroke-width="9.500"/>${[0,1,2,3,4,5,6].flatMap(i=>[[m+i*C,6],[m+i*C,S-6],[6,m+i*C],[S-6,m+i*C]]).map(([x,y])=>`<circle cx="${Math.min(S-6,Math.max(6,x))}" cy="${Math.min(S-6,Math.max(6,y))}" r="2.600" fill="#5b3413"/>`).join('')}
 <g class="rd-lines"></g>${st.map((_,k)=>{const [x,y]=at(k);return `<g class="rd-cell" transform="translate(${x} ${y})"><g class="rd-x"><path d="M-8-8L8 8M8-8L-8 8" stroke="#0b1020" stroke-width="7" stroke-linecap="round"/><path d="M-8-8L8 8M8-8L-8 8" stroke="#ffe9c0" stroke-width="3.600" stroke-linecap="round"/></g><g class="rd-rod">${rod}</g></g>`}).join('')}<g class="rd-bolts"></g></svg>
 <div class="rd-grid" role="group" aria-label="Forge roof">${st.map((_,k)=>`<button type="button" data-k="${k}"></button>`).join('')}</div></div>
 <div class="kt-side"><p>Place <strong>six lightning rods</strong>: one in each row, one in each column and one in each <b>cloud</b>. Rods may never touch, not even at the corners.</p>
 <div class="rd-count" aria-hidden="true">${'<i></i>'.repeat(N)}</div><span class="kt-say" role="status">Tap for a rod. Tap again for a cross.</span><div class="kt-row"><button class="kt-btn" type="button" data-do="reset">${ui.reset}Clear</button></div></div></div>`
 const wrap=root.querySelector('.kt-wrap'),cells=[...root.querySelectorAll('.rd-cell')],btn=[...root.querySelectorAll('.rd-grid button')],lines=root.querySelector('.rd-lines'),say=root.querySelector('.kt-say'),dots=[...root.querySelectorAll('.rd-count i')]
 const why={row:'Two rods share a row.',col:'Two rods share a column.',zone:'Two rods share a cloud.',touch:'Two rods are touching.'}
 function paint(){
  const on=st.map((v,k)=>v===1?k:-1).filter(k=>k>=0),bad=new Set();let d='',msg=''
  for(let i=0;i<on.length;i++)for(let j=i+1;j<on.length;j++){
   const a=on[i],b=on[j],ra=Math.floor(a/N),rb=Math.floor(b/N),ca=a%N,cb=b%N
   const t=Math.abs(ra-rb)<2&&Math.abs(ca-cb)<2?'touch':ra===rb?'row':ca===cb?'col':zone[a]===zone[b]?'zone':''
   if(t){bad.add(a).add(b);const p=at(a),q=at(b);d+=zig(p[0],p[1]-14,q[0],q[1]-14);msg=msg||why[t]}
  }
  lines.innerHTML=d?`<path class="rd-clash" d="${d}"/><path class="rd-clash2" d="${d}"/>`:''
  cells.forEach((g,k)=>{g.classList.toggle('on',st[k]===1);g.classList.toggle('no',st[k]===2);g.classList.toggle('bad',bad.has(k))})
  btn.forEach((b,k)=>b.setAttribute('aria-label','Row '+(Math.floor(k/N)+1)+', place '+(k%N+1)+', '+names[look[zone[k]]]+' cloud'+(st[k]===1?', rod':st[k]===2?', cross':'')))
  dots.forEach((i,n)=>i.classList.toggle('on',n<on.length))
  return {n:on.length,msg}
 }
 const press=e=>{
  const b=e.target.closest('button');if(!b||done)return
  if(b.dataset.do){st.fill(0);paint();api.fx('gear');say.textContent='A clean roof.';return}
  const k=+b.dataset.k;st[k]=(st[k]+1)%3
  const {n,msg}=paint()
  if(n===N&&!msg){
   done=true;const s=st.map((v,k)=>v===1?at(k):0).filter(Boolean)
   root.querySelector('.rd-bolts').innerHTML=s.map(([x,y])=>{const d=zig(x+(x-S/2)*.12,-6,x,y-20);return `<path class="rd-strike" d="${d}" stroke="#7fd0ff" stroke-width="9" stroke-opacity=".45"/><path class="rd-strike" d="${d}" stroke="#f4fbff" stroke-width="3.500"/>`}).join('')
   wrap.classList.add('rd-won');say.textContent='The rods catch the storm!';api.fx('spark');api.solve();return
  }
  api.fx(st[k]===1?(msg?'error':'clink'):'tap');say.textContent=msg||(n===N?'':st[k]===1?n+(n===1?' rod':' rods')+' standing.':'')
 }
 paint();wrap.addEventListener('click',press);return ()=>wrap.removeEventListener('click',press)
}

export const check=seed=>{const {sol,zone}=plan(seed);if(perms.filter(p=>fits(zone,p)).length!==1||!fits(zone,sol))throw Error('not unique');for(let z=0;z<N;z++){const all=zone.map((v,k)=>v===z?k:-1).filter(k=>k>=0),seen=new Set([all[0]]),todo=[all[0]];while(todo.length)for(const q of nbr[todo.pop()])if(zone[q]===z&&!seen.has(q)){seen.add(q);todo.push(q)}if(all.length<2||seen.size!==all.length)throw Error('broken cloud')}}
