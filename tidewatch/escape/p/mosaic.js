// The sliding mosaic: nine plates, one gap, a sea creature made of tiny stones.
import {rng,css,ui} from '../kit.js'
const pics=['octopus','whale','turtle']
const next=[[1,3],[0,2,4],[1,5],[0,4,6],[1,3,5,7],[2,4,8],[3,7],[4,6,8],[5,7]]
const far=s=>{let d=0;for(let i=0;i<9;i++){const v=s[i];if(v===8)continue;d+=Math.abs(i%3-v%3)+Math.abs((i/3|0)-(v/3|0))}return d}
function shortest(start){ // A* over the plates; returns the plates to slide, in order
 const open=[[],],seen=new Map([[start.join(''),0]]);const put=(f,x)=>{(open[f]??=[]).push(x)};put(far(start),{s:start,g:0,by:null})
 for(let f=0;f<40;f++)while(open[f]?.length){
  const x=open[f].pop(),h=far(x.s);if(!h){const out=[];for(let n=x;n.by;n=n.from)out.push(n.by);return out.reverse()}
  if(seen.get(x.s.join(''))<x.g)continue
  const g=x.s.indexOf(8);for(const j of next[g]){const s=[...x.s];s[g]=s[j];s[j]=8;const k=s.join('');if(seen.has(k)&&seen.get(k)<=x.g+1)continue;seen.set(k,x.g+1);put(x.g+1+far(s),{s,g:x.g+1,by:s[g]+1,from:x})}
 }
 return null
}
const memo=new Map()
export function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*17+902),pic=pics[r.int(3)];let start,way
 do{start=[0,1,2,3,4,5,6,7,8];let last=-1;for(let i=0,n=20+r.int(8);i<n;i++){const g=start.indexOf(8),j=r.pick(next[g].filter(k=>k!==last));start[g]=start[j];start[j]=8;last=g}way=shortest(start)}while(way.length<11||way.length>16)
 const out={pic,start,way};memo.set(seed,out);if(memo.size>40)memo.delete(memo.keys().next().value);return out
}
export const check=p=>p.way.length
export const answer=seed=>plan(seed).way
export function hints(seed){
 const {way,pic}=plan(seed)
 return ['The plates slide into the empty space. The small picture shows the finished '+pic+', and each plate has a number. 1, 2, 3 make the top row.',
  'Finish the top row first, then the left side, and turn the rest around the corner. A good start from the beginning is to slide plate '+way.slice(0,3).join(', then ')+'.',
  'Reset first. Then slide the plates in this order: '+way.join(', ')+'.']
}
// ---- the picture, painted once and then laid in little stones
function paint(c,pic){
 const F=(d,f)=>{c.fillStyle=f;c.fill(new Path2D(d))},L=(d,w,f)=>{c.strokeStyle=f;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(new Path2D(d))},O=(x,y,rx,f,ry=rx)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill()}
 const g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,'#7fe0d2');g.addColorStop(.35,'#2fa9b0');g.addColorStop(1,'#0d5a78');c.fillStyle=g;c.fillRect(0,0,300,300)
 for(const d of ['M40 0 90 0 20 300-60 300Z','M150 0 185 0 170 300 100 300Z','M245 0 290 0 340 300 255 300Z'])F(d,'#a6efdf4a')
 for(let i=0;i<4;i++)L(`M-10 ${48+i*62}q28-16 56 0t56 0 56 0 56 0 56 0 56 0`,5,'#0b6c866e')
 F('M0 262Q40 246 82 262T170 262T262 258T300 264V300H0Z','#e8c376');F('M0 280Q60 266 130 282T300 280V300H0Z','#c9934a')
 const weed=(x,h,k)=>L(`M${x} 284q-${9*k} -${h*.3} 0 -${h*.55}t0 -${h*.45}`,9,'#2f9a5c')
 if(pic==='octopus'){
  weed(20,70,1);weed(282,86,-1);weed(268,54,1)
  const arms=['M98 132C62 134 50 98 26 108S20 142 40 138','M202 132C238 134 250 98 274 108S280 142 260 138','M102 152C70 178 34 164 32 196S66 224 74 202','M198 152C230 178 266 164 268 196S234 224 226 202','M120 168C98 214 58 222 62 256S104 276 102 250','M180 168C202 214 242 222 238 256S196 276 198 250','M140 176C136 214 116 236 130 268','M160 176C164 214 184 236 170 268']
  arms.forEach(d=>L(d,29,'#8f1f3a'));arms.forEach(d=>L(d,20,'#ef6a4c'));arms.forEach(d=>{c.setLineDash([1,15]);L(d,8,'#ffd2a0');c.setLineDash([])})
  O(150,100,69,'#8f1f3a',76);O(150,100,62,'#ef6a4c',69);O(136,72,30,'#ff9a6c',26);O(120,58,9,'#ffd2a0');O(176,52,7,'#ffd2a0');O(193,78,6,'#ffd2a0')
  for(const x of [123,177]){O(x,118,20,'#8f1f3a',23);O(x,118,16,'#fff7e2',19);O(x,122,9,'#12202e',11);O(x-3,116,4,'#ffffff')}
  L('M136 150Q150 162 164 150',6,'#8f1f3a')
 }else if(pic==='whale'){
  weed(18,60,1);weed(280,50,-1)
  L('M112 96C112 60 84 50 70 66M112 96C112 56 142 44 158 62',11,'#eafff6');O(66,76,6,'#eafff6');O(162,74,6,'#eafff6')
  const b='M26 172C28 122 84 90 148 98C198 104 222 142 240 128C246 108 232 90 218 74C240 70 256 80 264 96C270 78 284 68 299 70C298 96 284 116 268 132C268 188 222 232 146 234C74 236 24 216 26 172Z'
  L(b,11,'#0c2f5e');F(b,'#2f6fc0');F('M60 128C90 104 150 104 186 126C150 118 100 118 60 128Z','#6fb0ea');F('M28 184C70 208 160 212 236 178C214 218 180 232 146 234C74 236 30 218 28 184Z','#f2ead2')
  for(const d of ['M60 206Q66 220 80 230','M92 210Q98 222 108 233','M126 211Q130 224 138 233','M160 208Q163 220 168 230'])L(d,4,'#9fb3bd')
  F('M150 182C150 214 178 234 200 232C200 208 184 186 170 178Z','#0c2f5e');F('M154 182C156 208 176 224 192 224C190 206 178 188 168 182Z','#2f6fc0')
  O(78,164,13,'#0c2f5e');O(78,164,9,'#fffbe8');O(76,165,5,'#0b1626');L('M30 184Q56 198 92 190',5,'#0c2f5e')
  const fish=(x,y,f)=>F(`M${x} ${y}q14-13 28 0l12-10v20l-12-10q-14 13-28 0Z`,f);fish(214,34,'#ffb13f');fish(248,214,'#ff7a5a');fish(24,40,'#ffb13f')
 }else{
  weed(24,64,1);weed(276,74,-1);weed(258,44,1)
  const flip=['M206 108C226 70 246 46 278 38C278 72 256 110 224 134Z','M196 192C214 224 232 244 258 250C258 222 240 194 216 176Z','M88 116C70 96 48 88 26 92C36 114 58 130 82 136Z','M88 184C70 200 54 214 30 214C36 192 58 176 82 168Z']
  flip.forEach(d=>L(d,10,'#1d4a34'));flip.forEach(d=>F(d,'#7fb85a'));flip.forEach(d=>{c.setLineDash([1,17]);L(d,6,'#cfe88a');c.setLineDash([])})
  F('M214 128C246 112 280 126 284 148C284 172 248 180 214 170Z','#1d4a34');F('M214 133C244 119 273 130 277 148C277 167 246 174 214 165Z','#7fb85a');O(258,140,9,'#fffbe8');O(260,140,5,'#0b1626');L('M262 160Q270 160 276 154',4,'#1d4a34')
  O(148,150,84,'#4a2412',68);O(148,150,76,'#b8652c',60)
  const pl=['M128 122h40l18 28-18 28h-40l-18-28Z','M126 114 112 96Q148 88 184 96L170 114Z','M126 186 112 204Q148 212 184 204L170 186Z','M120 120 102 150H76Q78 116 104 100Z','M176 120 194 150H220Q218 116 192 100Z','M120 180 102 150H76Q78 184 104 200Z','M176 180 194 150H220Q218 184 192 200Z']
  pl.forEach((d,i)=>{F(d,i?'#e39a44':'#ffc766');L(d,5,'#5f2f16')})
  for(const [x,y,r] of [[36,36,9],[54,22,5],[190,30,6]])O(x,y,r,'#eafff6')
 }
 for(const [x,y,r] of pic==='octopus'?[[40,44,9],[58,26,6],[246,40,8],[262,66,5]]:[])O(x,y,r,'#eafff6')
 c.strokeStyle='#ffd37a';c.lineWidth=15;c.strokeRect(0,0,300,300);c.strokeStyle='#a4332f';c.lineWidth=5;c.strokeRect(9.5,9.5,281,281)
}
function stones(pic){
 const a=document.createElement('canvas');a.width=a.height=300;const x=a.getContext('2d',{willReadFrequently:true});paint(x,pic);const px=x.getImageData(0,0,300,300).data
 const N=45,Z=14,b=document.createElement('canvas');b.width=b.height=N*Z;const c=b.getContext('2d'),r=rng(77);c.fillStyle='#d8cba6';c.fillRect(0,0,b.width,b.height);c.fillStyle='#4a3a2660';c.fillRect(0,0,b.width,b.height)
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const p=(Math.floor((j+.5)*300/N)*300+Math.floor((i+.5)*300/N))*4,k=.86+r.next()*.28,q=v=>Math.min(255,v*k+(r.next()-.5)*10)|0
  const X=i*Z+Z/2,Y=j*Z+Z/2,s=Z-2.1-r.next()*1.1;c.save();c.translate(X+(r.next()-.5),Y+(r.next()-.5));c.rotate((r.next()-.5)*.16)
  c.fillStyle='#0006';c.fillRect(-s/2+1,-s/2+1.4,s,s);c.fillStyle=`rgb(${q(px[p])},${q(px[p+1])},${q(px[p+2])})`;c.fillRect(-s/2,-s/2,s,s);c.fillStyle='#ffffff4a';c.fillRect(-s/2,-s/2,s,1.8);c.fillRect(-s/2,-s/2,1.5,s);c.fillStyle='#0000002e';c.fillRect(-s/2,s/2-1.8,s,1.8);if(r.next()<.08){c.fillStyle='#ffffff45';c.fillRect(-s/2,-s/2,s,s)}c.restore()
 }
 return b.toDataURL('image/jpeg',.9)
}
const art={}
export function mount(root,api){
 const {pic,start}=plan(api.seed),img=art[pic]??=stones(pic)
 let s=[...start],done=false,held=null,moves=0
 const shellmark='<svg viewBox="-22 -22 44 42" width="30" aria-hidden="true"><path d="M0 18Q-6 18-7 12C-17 8-22-2-17-9Q-14-9-13-14Q-8-13-6-18Q-2-15 0-19Q2-15 6-18Q8-13 13-14Q14-9 17-9C22-2 17 8 7 12Q6 18 0 18Z" fill="#ffd98a" stroke="#6b3f18" stroke-width="2"/><path d="M0 12V-12M-4 11-9-9M4 11 9-9M-7 9-14-3M7 9 14-3" stroke="#8a5620" stroke-width="1.900" stroke-linecap="round"/></svg>'
 root.innerHTML=`<style>${css}
 .mo-board{position:relative;flex:none;--w:min(47vw,calc(100dvh - 210px),460px);width:var(--w);aspect-ratio:1;padding:calc(var(--w)*.04);border-radius:15px;background:linear-gradient(135deg,#fff3d6,#cdbb92 22%,#f4e7c6 42%,#a9ad95 64%,#eadbb4 82%,#8f9782);box-shadow:0 3px #6d6a52,0 9px 18px #010d18b8,inset 0 0 0 2px #fff8e2,inset 0 0 0 6px #b98a3e}
 .mo-board:before,.mo-board:after{content:'';position:absolute;width:3.100%;aspect-ratio:1;border-radius:50%;top:1.300%;background:radial-gradient(circle at 35% 30%,#fff,#e4d5ea 60%,#8c7f9a);box-shadow:0 1px 2px #0007}.mo-board:before{left:1.300%}.mo-board:after{right:1.300%}
 .mo-well{position:relative;width:100%;height:100%;border-radius:6px;background:radial-gradient(circle at 50% 40%,#12414c,#04161e);box-shadow:inset 0 4px 12px #000c,0 0 0 2px #7a531f;touch-action:none}
 .mo-tile{position:absolute;left:0;top:0;width:33.333%;height:33.333%;padding:0;border:0;background:none;transition:transform .2s cubic-bezier(.3,.8,.4,1);touch-action:none;cursor:pointer}
 .mo-tile i{position:absolute;inset:1.700%;border-radius:5px;background-size:300% 300%;box-shadow:0 3px 5px #000a,0 0 0 1px #3d2a16;transition:inset .35s,border-radius .35s}
 .mo-tile i:after{content:'';position:absolute;inset:0;border-radius:inherit;box-shadow:inset 2px 2px 0 #fff7,inset -2px -3px 0 #0005}
 .mo-tile b{position:absolute;left:6%;top:6%;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font:900 14px/1 Nunito,sans-serif;color:#3b210d;background:radial-gradient(circle at 35% 28%,#fff6d2,#eab75c 65%,#9a642a);box-shadow:0 1px 3px #000b;transition:opacity .4s}
 .mo-tile:focus-visible{outline:none}.mo-tile:focus-visible i{box-shadow:0 0 0 3px #74fffc}.mo-tile:active i{filter:brightness(1.12)}
 .mo-last{opacity:0;pointer-events:none}.mo-win .mo-last{animation:moDrop .55s .1s cubic-bezier(.3,1.300,.5,1) both}@keyframes moDrop{from{opacity:0;scale:1.500}to{opacity:1;scale:1}}
 .mo-win .mo-tile i{inset:0;border-radius:0;box-shadow:none}.mo-win .mo-tile i:after{box-shadow:none}.mo-win .mo-tile b{opacity:0}
 .mo-shine{position:absolute;inset:0;border-radius:6px;pointer-events:none;overflow:hidden}.mo-shine:after{content:'';position:absolute;inset:-20%;background:linear-gradient(115deg,#fff0 42%,#fffbe0aa 50%,#fff0 58%);transform:translateX(-90%)}.mo-win .mo-shine:after{animation:moShine 1.100s .5s ease-in-out both}@keyframes moShine{to{transform:translateX(90%)}}
 .mo-win.mo-board{box-shadow:0 3px #6d6a52,0 0 30px #6ff3dd,inset 0 0 0 2px #fff8e2,inset 0 0 0 6px #ffd27a}
 .mo-goal{display:flex;align-items:center;gap:13px}.mo-goal img{width:clamp(76px,11vw,128px);aspect-ratio:1;border-radius:7px;border:3px solid #d9a552;box-shadow:0 3px 8px #000a,inset 0 0 0 1px #fff}.mo-goal span{display:grid;gap:6px;justify-items:center;font-size:15px;color:#f5dca8}
 @media(orientation:portrait),(max-width:700px) and (min-height:521px){.mo-board{--w:min(82vw,52vh,520px)}}
 @media(max-height:520px) and (orientation:landscape){.mo-board{--w:min(47vw,calc(100dvh - 112px))}}
 @media(prefers-reduced-motion:reduce){.mo-tile{transition:none}.mo-win .mo-last{animation:none;opacity:1}.mo-win .mo-shine:after{animation:none}}
 </style><div class="kt-wrap"><div class="mo-board"><div class="mo-well">${[0,1,2,3,4,5,6,7,8].map(v=>`<${v<8?`button data-n="${v+1}" aria-label="Plate ${v+1}"`:'div'} class="mo-tile${v<8?'':' mo-last'}"><i style="background-image:url(${img});background-position:${v%3*50}% ${(v/3|0)*50}%"></i>${v<8?`<b>${v+1}</b>`:''}</${v<8?'button':'div'}>`).join('')}<span class="mo-shine"></span></div></div>
 <div class="kt-side"><p>Slide the plates into the gap until the <strong>${pic}</strong> is whole again.</p><div class="mo-goal"><img src="${img}" alt="The finished ${pic}"><span>${shellmark}<button class="kt-btn" data-reset>${ui.reset} Reset</button></span></div><span class="kt-say" role="status">Tap a plate beside the gap.</span></div></div>`
 const board=root.querySelector('.mo-board'),say=root.querySelector('.kt-say'),tiles=[...root.querySelectorAll('.mo-tile')]
 const place=()=>s.forEach((v,i)=>{tiles[v].style.transform=`translate(${i%3*100}%,${(i/3|0)*100}%)`})
 const slide=v=>{
  if(done)return
  const g=s.indexOf(8),i=s.indexOf(v),same=(g/3|0)===(i/3|0)?Math.sign(i-g):g%3===i%3?3*Math.sign(i-g):0
  if(!same){api.fx('tap');say.textContent='That plate cannot reach the gap.';return}
  for(let k=g;k!==i;k+=same){s[k]=s[k+same];moves++}s[i]=8;api.fx('click');say.textContent=moves+(moves===1?' slide':' slides');place()
  if(s.every((x,k)=>x===k)){done=true;board.classList.add('mo-win');say.textContent='The '+pic+' is whole again!';api.fx('spark');api.solve()}
 }
 const down=e=>{const t=e.target.closest('[data-n]');held=t?+t.dataset.n-1:null}
 const up=()=>{if(held===null)return;const v=held;held=null;slide(v)}
 const cancel=()=>held=null
 const click=e=>{if(e.target.closest('[data-reset]')){if(done)return;s=[...start];moves=0;place();api.fx('tap');say.textContent='Back to the start.';return}if(e.detail===0){const t=e.target.closest('[data-n]');if(t)slide(+t.dataset.n-1)}}
 root.addEventListener('pointerdown',down);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',cancel);root.addEventListener('click',click);place()
 return ()=>{root.removeEventListener('pointerdown',down);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',cancel);root.removeEventListener('click',click)}
}
