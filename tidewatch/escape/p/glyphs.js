// The glyph floor: lead Pip across the tiles in the order carved on the broken tablet.
import {rng,css,ui,defs} from '../kit.js'
export const kinds=['fish','shell','star','moon','wave']
const names={fish:'fish',shell:'shell',star:'star',moon:'moon',wave:'spiral'}
// Carved signs, about 40 units wide around 0,0. They take the colour of their group (fill="currentColor").
const art={
 fish:'<path d="M-20 0C-13-13 3-14 11-3L21-12Q17 0 21 12L11 3C3 14-13 13-20 0Z"/><circle cx="-10.5" cy="-2.5" r="2.3" fill="#0a2a33"/><path d="M-3.500-8Q0 0-3.500 8" fill="none" stroke="#0a2a33" stroke-width="2" opacity=".7"/>',
 shell:'<path d="M0 18Q-6 18-7 12C-17 8-22-2-17-9Q-14-9-13-14Q-8-13-6-18Q-2-15 0-19Q2-15 6-18Q8-13 13-14Q14-9 17-9C22-2 17 8 7 12Q6 18 0 18Z"/><path d="M0 12V-12M-4 11-9-9M4 11 9-9M-7 9-14-3M7 9 14-3" stroke="#0a2a33" stroke-width="1.9" stroke-linecap="round" fill="none" opacity=".62"/>',
 star:'<path d="M0-20 5.300-6.700 19-6.200 8.400 2.500 12 16.200 0 8.600-12 16.200-8.400 2.500-19-6.200-5.300-6.700Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
 moon:'<path d="M7-18.500A19 19 0 1 0 17.500 8.500A15.500 15.500 0 0 1 7-18.500Z" stroke="currentColor" stroke-width="1.500" stroke-linejoin="round"/>',
 wave:'<path d="M-19 9C-19-9-8-18 4-16C15-14 19-3 13 5C8 11-3 10-4 2C-5-4 2-7 5-3" fill="none" stroke="currentColor" stroke-width="6.500" stroke-linecap="round"/>'
}
export const sign=k=>`<g fill="currentColor">${art[k]}</g>`
const W=6,H=5
const beside=i=>{const x=i%W,y=i/W|0,o=[];if(y)o.push(i-W);if(x<W-1)o.push(i+1);if(y<H-1)o.push(i+W);if(x)o.push(i-1);return o}
function routes(grid,rule){ // every way across that keeps to the rule
 const won=[];let seen=0
 const walk=(p,i)=>{seen++;if(won.length>3||seen>4000)return;if(i%W===W-1){won.push([...p]);return}
  for(const j of beside(i))if(grid[j]===rule[p.length%rule.length]&&!p.includes(j)){p.push(j);walk(p,j);p.pop()}}
 for(let y=0;y<H;y++)if(grid[y*W]===rule[0])walk([y*W],y*W)
 return {won,seen}
}
const memo=new Map()
export function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*13+401),k=r.shuffle(kinds),rule=[[k[0],k[1],k[2]],[k[0],k[1],k[0],k[2]],[k[0],k[1],k[2],k[3]],[k[0],k[1],k[1],k[2]]][r.int(4)]
 let best=null
 for(let n=0;n<400;n++){
  const p=[r.int(H)*W]
  while(p.length<15&&p[p.length-1]%W<W-1){const o=beside(p[p.length-1]).filter(j=>j%W&&!p.includes(j)&&beside(j).filter(q=>p.includes(q)).length<2);if(!o.length)break;p.push(r.pick(o))}
  if(p[p.length-1]%W<W-1||p.length<9||p.length>13)continue
  const grid=Array(W*H).fill(0);p.forEach((c,i)=>grid[c]=rule[i%rule.length])
  for(let i=0;i<W*H;i++)if(!grid[i])grid[i]=r.next()<.8?r.pick(rule):r.pick(kinds)
  const {won,seen}=routes(grid,rule);if(won.length!==1)continue
  const false_=seen-won[0].length;if(!best||Math.abs(false_-15)<Math.abs(best.false_-15))best={grid,rule,path:won[0],false_}
  if(best.false_>9&&best.false_<24)break
 }
 // the tablet: ten signs, three broken away, and still only one way to complete it
 const all=Array.from({length:10},(_,i)=>best.rule[i%best.rule.length]);let gone
 for(let n=0;;n++){
  gone=r.shuffle([1,2,3,4,5,6,7,8,9]).slice(0,3);let ok=0
  for(let q=2;q<6;q++){const m=Array(q).fill(null);let good=true;all.forEach((s,i)=>{if(gone.includes(i))return;if(m[i%q]&&m[i%q]!==s)good=false;m[i%q]=s});if(good)ok+=m.includes(null)?9:q===best.rule.length?1:q%best.rule.length?9:0}
  if(ok===1&&gone.some(i=>i<best.rule.length))break
  if(n>300){gone=[best.rule.length-1,best.rule.length*2];break}
 }
 const out={...best,all,gone};memo.set(seed,out);if(memo.size>40)memo.delete(memo.keys().next().value);return out
}
export const answer=seed=>plan(seed).path
const list=a=>a.slice(0,-1).join(', ')+' and '+a[a.length-1]
export function hints(seed){
 const {rule,path}=plan(seed),way=path.slice(1).map((c,i)=>({[-W]:'up',1:'right',[W]:'down','-1':'left'})[c-path[i]])
 const rows=['top row','second row','middle row','fourth row','bottom row']
 return ['The broken tablet stands beside the floor. It shows the order of the signs, with some pieces missing.',
  'The signs come round again and again. The order is '+list(rule.map(k=>names[k]))+', then it starts over. Begin on the '+names[rule[0]]+' in the '+rows[path[0]/W]+' on the left side.',
  'Reset first. Start on the left side in the '+rows[path[0]/W]+'. Then swim '+list(way)+'.']
}
const crack=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M-27-20-12-29 3-23 16-30 28-17 23-4 30 12 17 27 4 22-10 30-25 20-21 6-30-6Z" fill="#17343a" stroke="#6b5130" stroke-width="2.500"/><path transform="translate(${x} ${y}) scale(${s})" d="M-19-12-8-19 4-14 14-20 20-10 16 0 20 9 11 18-2 14-12 19-17 10-14 0Z" fill="#0c2329"/>`
export function clue(seed){
 const {all,gone}=plan(seed)
 return `<div style="display:grid;justify-items:center;gap:8px"><svg viewBox="0 0 520 224" style="width:100%;max-width:520px;max-height:200px" role="img" aria-label="A broken tablet with a row of signs">${defs('gt')}
 <path d="M16 30 62 14 150 22 236 10 330 20 420 9 500 24 512 88 500 150 508 204 430 214 344 206 262 217 176 207 92 216 20 204 8 140 18 88Z" fill="#7d6238"/><path d="M20 28 64 15 150 23 236 12 330 21 420 11 497 25 507 88 496 148 503 197 430 206 344 198 262 209 176 199 92 208 24 197 13 140 22 88Z" fill="url(#gtpaper)" stroke="#fff3cf" stroke-width="2"/>
 <path d="M150 23l-14 26 10 12M430 206l-12-24 8-14M507 88l-26 6-8 10M13 140l22-4 10 8" fill="none" stroke="#9a7a48" stroke-width="2.500"/><path d="M40 112H480" stroke="#b08c55" stroke-width="2" stroke-dasharray="2 9" stroke-linecap="round"/>
 ${all.map((k,i)=>{const x=82+i%5*92,y=62+(i/5|0)*100;return gone.includes(i)?crack(x,y,1.12):`<g transform="translate(${x} ${y})"><g transform="translate(1.500 2) scale(1.420)" color="#fff6da">${sign(k)}</g><g transform="scale(1.420)" color="${['#0d6f78','#b0483f','#8a5a12','#4a4f9a','#1d6b45'][kinds.indexOf(k)]}">${sign(k)}</g></g>`}).join('')}
 <path d="M20 62h18m-7-6 7 6-7 6" fill="none" stroke="#7b2f22" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/></svg>
 <p style="margin:0;text-align:center;font-weight:700;text-wrap:balance">Read it like a book. The same signs come round again and again, even where the stone is broken.</p></div>`
}
const pip=`<ellipse cy="13" rx="13" ry="3.500" fill="#00131c" opacity=".45"/><path d="M10 0 21-9Q18 0 21 9Z" fill="#ff9a7a" stroke="#7a2f26" stroke-width="1.300"/><ellipse rx="13.500" ry="10" fill="url(#glbrass)" stroke="#5a3312" stroke-width="1.500"/><path d="M1-9.800Q5 0 1 9.800M6-8.500Q9.500 0 6 8.500" fill="none" stroke="#7b4a1d" stroke-width="1.300"/><circle cx="-5.500" cy="-1.500" r="4.200" fill="#fffbe6" stroke="#5a3312"/><circle cx="-6.500" cy="-1.500" r="2.200" fill="#092833"/><path d="M-1-10Q-8-19-14-14" fill="none" stroke="#5a3312" stroke-width="1.600"/><circle cx="-14.500" cy="-13" r="6" fill="url(#glteal)"/><circle cx="-14.500" cy="-13" r="2.300" fill="#eafffb"/>`
export function mount(root,api){
 const {grid,rule}=plan(api.seed),S=60,X=38,Y=10,VW=W*S+X*2,VH=H*S+Y*2
 let path=[],done=false,busy=0,timers=[]
 const at=i=>[X+(i%W+.5)*S,Y+((i/W|0)+.5)*S],home=[17,Y+2.5*S]
 root.innerHTML=`<style>${css}
 .gl-board{flex:none;width:min(56vw,calc((100dvh - 210px)*1.4),600px);filter:drop-shadow(0 8px 14px #010d18b0)}
 .gl-board svg{display:block;width:100%;height:auto;overflow:visible;touch-action:manipulation}
 .gl-tile{cursor:pointer;outline:none}.gl-tile>g{transition:transform .22s,opacity .22s}.gl-tile:active>g{transform:translateY(1.500px)}
 .gl-tile:focus-visible .gl-edge{stroke:#74fffc;stroke-width:4}
 .gl-lit{opacity:0;transition:opacity .25s}.gl-on .gl-lit{opacity:1}.gl-sign{color:#f6d38a;transition:color .25s}.gl-on .gl-sign{color:#0a4a50}
 .gl-sink>g{transform:translateY(7px) scale(.94);opacity:.4}
 .gl-pip{transition:transform .34s cubic-bezier(.4,.1,.3,1.150)}.gl-bob{animation:glBob 2.400s ease-in-out infinite}@keyframes glBob{50%{transform:translateY(-3px)}}
 .gl-trail{fill:none;stroke:#eafffb;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1 11;opacity:.85}
 .gl-win .gl-frame{stroke:#8affea;filter:drop-shadow(0 0 9px #5ff0dc)}.gl-win .gl-gate{opacity:1}.gl-gate{opacity:.0;transition:opacity .6s}
 .gl-next{display:flex;gap:7px;justify-content:center}
 @media(orientation:portrait),(max-width:700px) and (min-height:521px){.gl-board{width:min(100%,600px)}}
 @media(max-height:520px) and (orientation:landscape){.gl-board{width:min(55vw,calc((100dvh - 112px)*1.36))}}
 @media(prefers-reduced-motion:reduce){.gl-bob{animation:none}.gl-pip,.gl-tile>g{transition:none}}
 </style><div class="kt-wrap"><div class="gl-board"><svg viewBox="0 0 ${VW} ${VH}" aria-label="The glyph floor">${defs('gl')}<defs>
 <linearGradient id="glslab" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3f86a8"/><stop offset=".5" stop-color="#1e5679"/><stop offset="1" stop-color="#123a5a"/></linearGradient>
 <linearGradient id="gllit" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2fff6"/><stop offset=".5" stop-color="#7cf0dc"/><stop offset="1" stop-color="#2fb9b0"/></linearGradient>
 <linearGradient id="glmarble" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6df"/><stop offset=".6" stop-color="#d9c9a4"/><stop offset="1" stop-color="#9aa08c"/></linearGradient></defs>
 <rect x="1" y="1" width="${VW-2}" height="${VH-2}" rx="14" fill="#04222c"/><rect x="${X-6}" y="4" width="${W*S+12}" height="${VH-8}" rx="8" fill="#052c38"/>
 ${[0,1].map(s=>`<g transform="translate(${s?VW-X+4:2} 2)"><rect width="${X-6}" height="${VH-4}" rx="10" fill="url(#glmarble)"/><path d="M4 ${VH*.22}q12 6 24 -3M6 ${VH*.71}q10 -7 22 1M12 12q-4 14 6 26" stroke="#a39a7c" stroke-width="1.500" fill="none" opacity=".7"/><path d="M3 9Q3 3 9 3H${X-15}" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/>${s?`<path d="M8 ${VH/2-22}a9 9 0 0 1 17 0V${VH/2+20}H8Z" fill="#6b4420"/><path d="M10 ${VH/2-20}a7 7 0 0 1 13 0V${VH/2+18}H10Z" fill="#ffe6a0" class="gl-gate"/><path d="M8 ${VH/2-22}a9 9 0 0 1 17 0V${VH/2+20}H8ZM16.500 ${VH/2-30}V${VH/2+20}" fill="none" stroke="#e5ad59" stroke-width="2.500"/>`:''}</g>`).join('')}
 <rect class="gl-frame" x="2" y="2" width="${VW-4}" height="${VH-4}" rx="14" fill="none" stroke="url(#glbrass)" stroke-width="5"/>
 ${grid.map((k,i)=>{const [x,y]=at(i);return `<g class="gl-tile" data-tap data-i="${i}" role="button" tabindex="0" aria-label="Row ${(i/W|0)+1}, tile ${i%W+1}: ${names[k]}"><rect x="${x-S/2}" y="${y-S/2}" width="${S}" height="${S}" fill="#0000"/><g style="transform-origin:${x}px ${y}px"><rect x="${x-27}" y="${y-25}" width="54" height="54" rx="8" fill="#031b26"/><rect class="gl-edge" x="${x-27}" y="${y-27.500}" width="54" height="53" rx="8" fill="url(#glslab)" stroke="#0a2c40" stroke-width="1.500"/><rect class="gl-lit" x="${x-27}" y="${y-27.500}" width="54" height="53" rx="8" fill="url(#gllit)"/><path d="M${x-23} ${y-21}q1-3 4-3h38" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".45"/><path d="M${x-22} ${y+21}h44" stroke="#00131f" stroke-width="2" opacity=".35"/><g transform="translate(${x} ${y+1})"><g transform="translate(0 1.600)" color="#04202c" opacity=".7">${sign(k)}</g><g class="gl-sign">${sign(k)}</g></g></g></g>`}).join('')}
 <path class="gl-trail" d="" pointer-events="none"/><g class="gl-pip" pointer-events="none" style="transform:translate(${home[0]+2}px,${home[1]}px)"><g class="gl-bob"><g transform="scale(-1 1)">${pip}</g></g></g></svg></div>
 <div class="kt-side"><p>Lead <b>Pip</b> from the left side to the gate on the right. Only tiles in the order of the <strong>broken tablet</strong> hold.</p><div class="kt-row"><button class="kt-btn" data-undo>${ui.undo} Back</button><button class="kt-btn" data-reset>${ui.reset} Reset</button></div><span class="kt-say" role="status">Tap a tile on the left side.</span></div></div>`
 const q=s=>root.querySelector(s),svg=q('svg'),say=q('.kt-say'),tiles=[...root.querySelectorAll('.gl-tile')],fishy=q('.gl-pip'),trail=q('.gl-trail')
 const paint=()=>{
  tiles.forEach((t,i)=>t.classList.toggle('gl-on',path.includes(i)))
  const p=path.length?at(path[path.length-1]):home,h=path.length?[p[0]+(done?46:0),p[1]-(done?0:15)]:[home[0]+2,home[1]]
  fishy.style.transform=`translate(${h[0]}px,${h[1]}px) scale(${path.length?.86:1})`
  trail.setAttribute('d',path.length?'M'+[[X-10,at(path[0])[1]],...path.map(at)].map(a=>a.join(' ')).join('L'):'')
  q('[data-undo]').disabled=!path.length||done;q('[data-reset]').disabled=!path.length||done
 }
 const step=i=>{
  if(done||busy)return
  const last=path[path.length-1]
  if(path.includes(i)){if(i===last)return;path=path.slice(0,path.indexOf(i)+1);api.fx('tap');say.textContent='Back we go.';paint();return}
  if(!path.length&&i%W){api.fx('tap');say.textContent='Start on the left side.';return}
  if(path.length&&!beside(last).includes(i)){api.fx('tap');say.textContent='Pip can only reach the tile above, below, left or right.';return}
  if(grid[i]!==rule[path.length%rule.length]){
   busy=1;api.fx('water');tiles[i].classList.add('gl-sink');say.textContent='That tile sinks! The '+names[grid[i]]+' does not come next.'
   timers.push(setTimeout(()=>{busy=0;tiles[i].classList.remove('gl-sink')},520));return
  }
  path.push(i);api.fx('clink');api.tone(path.length%6);say.textContent=['It holds!','Good step.','Steady.','On we go.'][path.length%4]
  if(i%W===W-1){done=true;say.textContent='Pip made it across!';svg.classList.add('gl-win');api.fx('spark');paint();api.solve();return}
  paint()
 }
 const click=e=>{const t=e.target.closest('.gl-tile');if(t){step(+t.dataset.i);return}if(done||busy)return;if(e.target.closest('[data-undo]')){path.pop();api.fx('tap');say.textContent='';paint()}else if(e.target.closest('[data-reset]')){path=[];api.fx('tap');say.textContent='Tap a tile on the left side.';paint()}}
 const key=e=>{if(e.key!=='Enter'&&e.key!==' ')return;const t=e.target.closest('.gl-tile');if(t){e.preventDefault();step(+t.dataset.i)}}
 root.addEventListener('click',click);root.addEventListener('keydown',key);paint()
 return ()=>{timers.forEach(clearTimeout);root.removeEventListener('click',click);root.removeEventListener('keydown',key)}
}
