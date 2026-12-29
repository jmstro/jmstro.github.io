// The Deep Drill. Three floors, three crystal gates, three keys. Drive the drill down to the heart stone.
import {rng,css,ui,defs} from '../kit.js'
const W=6,H=4,F=3,FC=W*H,Z=72,PAD=16,VW=W*Z+PAD*2,VH=H*Z+PAD*2
const D=[[0,-1],[1,0],[0,1],[-1,0]],ways=['up','right','down','left']
const keys=[{name:'round red',c:['#ffb0a6','#ee3d3a','#8c1420'],s:'<circle r="8.500"/>'},{name:'blue triangle',c:['#b9efff','#1fa6ec','#0b4a8c'],s:'<path d="M0-9.500 9.500 7.500H-9.500Z"/>'},{name:'yellow square',c:['#fff0ae','#ffb81f','#a35c06'],s:'<rect x="-7.800" y="-7.800" width="15.600" height="15.600" rx="1.500"/>'}]
const eid=(a,b)=>a<b?a*100+b:b*100+a
const near=(c,d)=>{const x=c%W,y=(c%FC)/W|0,f=c/FC|0,a=x+D[d][0],b=y+D[d][1];return a<0||b<0||a>=W||b>=H?-1:f*FC+b*W+a}
// shortest way over cells and held keys: moves 0-3, 4 = floor up, 5 = floor down
function solve(m){
 const S=m.start*8,from=new Map([[S,null]]),q=[S]
 for(let i=0;i<q.length;i++){
  const s=q[i],c=s>>3,k=s&7;if(c===m.goal){const p=[];for(let v=s;from.get(v);v=from.get(v)[0])p.unshift(from.get(v)[1]);return p}
  for(let d=0;d<6;d++){
   let n;if(d<4){n=near(c,d);if(n<0)continue;const e=eid(c,n);if(!m.open.has(e))continue;const g=m.gate.get(e);if(g!==undefined&&!(k>>g&1))continue}
   else{n=c+(d===4?-FC:FC);if(!m.shaft.has(eid(c,n)))continue}
   const got=m.key.get(n),t=n*8+(got!==undefined?k|1<<got:k);if(!from.has(t)){from.set(t,[s,d]);q.push(t)}
  }
 }
 return null
}
const memo=new Map()
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*83+29);let best=null,top=-1
 for(let t=0;t<40;t++){
  const m={open:new Set(),gate:new Map(),shaft:new Set(),key:new Map()}
  // one big tree through all three floors: five ladders, and just enough blocked tunnels that there is a single way everywhere
  const cell=r.shuffle([...Array(FC).keys()]),up=r.int(2)+2,used=new Set();for(let i=0;i<5;i++){const c=cell.pop(),f=i<up?0:1;m.shaft.add(eid(f*FC+c,(f+1)*FC+c));for(let g=0;g<F;g++)used.add(g*FC+c)}
  const root=[...Array(FC*F).keys()],top_=c=>{while(root[c]!==c)c=root[c];return c},link=[...Array(FC*F)].map(()=>[]),tie=(a,b)=>{const x=top_(a),y=top_(b);if(x===y)return false;root[x]=y;link[a].push(b);link[b].push(a);return true}
  for(const e of m.shaft)tie(e/100|0,e%100)
  const edges=[];for(let c=0;c<FC*F;c++)for(const d of [1,2]){const n=near(c,d);if(n>=0)edges.push([c,n])}
  for(const [a,b] of r.shuffle(edges))if(tie(a,b))m.open.add(eid(a,b))
  // three gates cut the tree in four. The key to each gate lies behind the one before it, the heart stone behind the last.
  const cut=r.shuffle([...m.open]).slice(0,3),part=c=>{const s=new Set([c]),q=[c];while(q.length){const v=q.pop();for(const n of link[v])if(!s.has(n)&&!cut.includes(eid(v,n))){s.add(n);q.push(n)}}return s}
  const spots=s=>{const a=[...s].filter(c=>!used.has(c)),ends=a.filter(c=>link[c].length===1);return r.shuffle(ends.length?ends:a)}
  const first=r.shuffle([...Array(FC).keys()].filter(c=>!used.has(c)))[0];m.start=first
  let here=part(first),all=new Set(here),ok=true;const order=r.shuffle([0,1,2])
  for(let i=0;i<3&&ok;i++){
   const g=r.shuffle(cut.filter(e=>!m.gate.has(e)&&all.has(e/100|0)!==all.has(e%100)))[0],k=spots(here).find(c=>c!==m.start&&!m.key.has(c))
   if(g===undefined||k===undefined){ok=false;break}
   m.gate.set(g,order[i]);m.key.set(k,order[i]);here=part(all.has(g/100|0)?g%100:g/100|0);here.forEach(c=>all.add(c))
  }
  if(!ok)continue
  const g=spots(here).filter(c=>!m.key.has(c)),goal=g.find(c=>c>=2*FC);if(goal===undefined)continue
  m.goal=goal;const p=solve(m),rides=p.filter(d=>d>3).length,l=p.length,v=Math.min(rides,7)*3+Math.min(l,44)*.35-Math.max(0,l-52)
  if(v>top){top=v;best={...m,path:p,rides}}
  if(rides>=4&&l>=30&&l<=52)break
 }
 memo.set(seed,best);return best
}
export const answer=seed=>plan(seed).path
export const stat=seed=>{const p=plan(seed);return 'len'+Math.floor(p.path.length/10)+'0 rides'+Math.min(8,p.rides)}
const spell=(m)=>{ // the whole way in words, floor by floor
 let c=m.start,k=0,out=[],run=[],s='Floor 1: '
 const flush=()=>{const o=[];for(const d of run){if(o.length&&o.at(-1)[0]===d)o.at(-1)[1]++;else o.push([d,1])}run=[];return o.map(([d,n])=>ways[d]+(n>1?' '+n:'')).join(', ')}
 for(const d of m.path){
  if(d<4){run.push(d);c=near(c,d);const g=m.key.get(c);if(g!==undefined&&!(k>>g&1)){k|=1<<g;s+=flush()+' (take the '+keys[g].name+' key), '}}
  else{s+=flush();out.push(s.replace(/, $/,''));c+=d===4?-FC:FC;s='ride '+(d===4?'up':'down')+' to floor '+((c/FC|0)+1)+': '}
 }
 out.push(s+flush());return out.join('. Then ')+'.'
}
export function hints(seed){
 const m=plan(seed);let c=m.start,first=-1
 for(const d of m.path){c=d<4?near(c,d):c+(d===4?-FC:FC);if(m.key.has(c)){first=c;break}}
 return ['A gate opens only for the key with the same shape. The brass rings with a ladder lead to another floor. Tap the little floor maps to look around on floors you have already seen.',
 'Fetch the '+keys[m.key.get(first)].name+' key first. It lies on floor '+((first/FC|0)+1)+'. The heart stone is on floor 3.',
 'Tap the round arrow to start over. Then drive like this. '+spell(m)]
}
const X=c=>PAD+(c%W+.5)*Z,Y=c=>PAD+(((c%FC)/W|0)+.5)*Z
const shape=(k,s=1)=>`<g transform="scale(${s})" fill="url(#dr${k})" stroke="${keys[k].c[2]}" stroke-width="2" stroke-linejoin="round">${keys[k].s}</g>`
const keyart=k=>`<g class="dr-key" data-key="${k}"><circle r="22" fill="url(#drglow)" opacity=".6"/><g transform="rotate(-35)"><path d="M3-3H21V3H18V9H13V3H3Z" fill="url(#drbrass)" stroke="#5a3110" stroke-width="1.500"/><circle cx="-6" r="13" fill="url(#drbrass)" stroke="#5a3110" stroke-width="1.500"/><g transform="translate(-6 0) rotate(35)">${shape(k,.92)}</g></g></g>`
const drillart=`<g class="dr-turn"><ellipse cx="2" cy="6" rx="24" ry="25" fill="#0b0510" opacity=".45"/><rect x="-22" y="-12" width="10" height="36" rx="4" fill="#23252e" stroke="#0d0e13" stroke-width="1.500"/><rect x="12" y="-12" width="10" height="36" rx="4" fill="#23252e" stroke="#0d0e13" stroke-width="1.500"/><path d="M-21-6h8M-21 0h8M-21 6h8M-21 12h8M-21 18h8M13-6h8M13 0h8M13 6h8M13 12h8M13 18h8" stroke="#8d97a5" stroke-width="2"/>
<rect x="-15" y="-10" width="30" height="34" rx="7" fill="url(#drred)" stroke="#4d0f12" stroke-width="1.800"/><path d="M-15 2H15M-15 13H15" stroke="url(#drbrass)" stroke-width="3"/><circle cy="7.500" r="7" fill="#ffe08a" stroke="url(#drbrass)" stroke-width="3"/><circle cx="-2" cy="5.500" r="2" fill="#fff"/><path d="M-13 4Q-13-7-8-8" stroke="#fff" stroke-opacity=".55" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-15-10H15L13-15H-13Z" fill="url(#drbrass)" stroke="#5a3110" stroke-width="1.300"/>
<path d="M-12-15H12L0-35Z" fill="url(#drsteel)" stroke="#33414d" stroke-width="1.500" stroke-linejoin="round"/><path class="dr-bit" d="M-10.500-17.500Q0-14 9-20M-8-22Q0-19 6-25M-4.500-27.500Q0-25.500 3.500-29.500" stroke="#d58a2c" stroke-width="2.600" fill="none" stroke-linecap="round"/></g>`
export function mount(root,api){
 const m=plan(api.seed),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,wr=rng(api.seed+5)
 let at,held,been,view,moves,opened,busy=false,done=false,timer=0,face=2,facing=2
 const floorOf=c=>c/FC|0
 const tunnels=f=>{let s='';for(const e of m.open){const a=e/100|0,b=e%100;if(floorOf(a)===f)s+=`M${X(a)} ${Y(a)}L${X(b)} ${Y(b)}`}return s}
 const paths=[0,1,2].map(tunnels),tint=[['#8a6470','#4b3040','#caa08c'],['#6c6390','#352f58','#a9a0d6'],['#4d7a8c','#1f3f52','#8fc9d6']]
 // loose stones and crystals in the solid rock, away from the tunnels
 const deco=[0,1,2].map(f=>Array.from({length:(W-1)*(H-1)},(_,i)=>{const x=PAD+(i%(W-1)+1)*Z,y=PAD+((i/(W-1)|0)+1)*Z;if(wr.next()<.5)return'';const c=[['#a35cff','#43149a'],['#ff5aa8','#93154e'],['#35d8ff','#0a5f92'],['#ffb03a','#b45a08'],['#4be08a','#0c6a3c']][wr.int(5)],s=.42+wr.next()*.16;return `<g transform="translate(${x} ${y+7}) scale(${s.toFixed(2)}) rotate(${wr.range(-14,14)})"><path d="M-15 8-20-10-11-22-4-8 0-32 9-9 17-18 20 8Z" fill="${c[0]}" stroke="${c[1]}" stroke-width="3" stroke-linejoin="round"/><path d="M-11-22-9 6M0-32 2 6M17-18 12 6" stroke="#fff" stroke-opacity=".6" stroke-width="2.500"/></g>`}).join(''))
 const gateArt=(e,k)=>{const a=e/100|0,b=e%100,v=b-a===1;return `<g class="dr-gate" data-gate="${e}" transform="translate(${(X(a)+X(b))/2} ${(Y(a)+Y(b))/2}) rotate(${v?0:90})"><g class="dr-leaf"><rect x="-6" y="-25" width="12" height="50" rx="3" fill="url(#dr${k})" stroke="${keys[k].c[2]}" stroke-width="2"/><path d="M-3-21V21" stroke="#fff" stroke-opacity=".6" stroke-width="2"/></g><rect x="-9" y="-30" width="18" height="9" rx="3" fill="url(#drbrass)" stroke="#5a3110" stroke-width="1.300"/><rect x="-9" y="21" width="18" height="9" rx="3" fill="url(#drbrass)" stroke="#5a3110" stroke-width="1.300"/><g class="dr-leaf" transform="rotate(${v?0:-90})"><circle r="14" fill="#2b1626" stroke="url(#drbrass)" stroke-width="3"/>${shape(k,.86)}</g></g>`}
 const hatch=(c,up)=>`<g transform="translate(${X(c)} ${Y(c)})"><circle r="25" fill="url(#drbrass)" stroke="#4a260d" stroke-width="1.800"/><circle r="18.500" fill="${up?'#5f7fa8':'#0e0712'}" stroke="#5a3110" stroke-width="1.500"/><path d="M-6-17V17M6-17V17M-6-10H6M-6-3H6M-6 4H6M-6 11H6" stroke="${up?'#f3dba2':'#b98848'}" stroke-width="3" stroke-linecap="round"/><g transform="translate(16 ${up?-15:15})"><circle r="10" fill="#1b5a62" stroke="#ffe9b8" stroke-width="1.800"/><path d="${up?'M0 5V-5M-4-1 0-5 4-1':'M0-5V5M-4 1 0 5 4 1'}" stroke="#fff6d8" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>`
 const heart=`<g transform="translate(${X(m.goal)} ${Y(m.goal)})"><circle class="dr-beat" r="36" fill="url(#drglow)"/><path d="M-22 10-24-6-12-20 8-22 23-10 24 8 10 21-12 21Z" fill="#6c5a64" stroke="#2a1a26" stroke-width="2" stroke-linejoin="round"/><path d="M-16 7-17-5-8-14 7-15 17-6 17 6 8 14-9 15Z" fill="#3b1467" stroke="#e8d6ff" stroke-width="2"/><path d="M-9 8-10-3-3-1-1-13 4-2 10-8 11 7Z" fill="#ff7ad1" stroke="#7a1660" stroke-width="1.500" stroke-linejoin="round"/><path d="M-1-13 1 7M10-8 6 7" stroke="#fff" stroke-width="1.500" opacity=".8"/></g>`
 const mini=f=>{let s=paths[f];return `<path d="${s}" stroke="#0d0713" stroke-width="42" stroke-linecap="round" fill="none"/><path d="${s}" stroke="${tint[f][2]}" stroke-width="30" stroke-linecap="round" fill="none"/>`}
 root.innerHTML=`<style>${css}
 .dr-board{position:relative;flex:none;width:min(44vw,76vh,520px);aspect-ratio:${VW}/${VH};margin:8px;border-radius:14px;box-shadow:0 0 0 4px #4a2612,0 0 0 7px #c98f45,0 0 0 9px #3a1d0d,0 9px 18px #010d18c0;overflow:hidden}
 .dr-board>svg{display:block;width:100%;height:100%}
 .dr-board button{position:absolute;width:${Z/VW*100}%;height:${Z/VH*100}%;background:none;border:0;padding:0;border-radius:12px;touch-action:manipulation}.dr-board button:focus-visible{outline:3px solid #74fffc;outline-offset:-3px}
 .dr-move{transition:transform .13s linear}.dr-turn{transition:transform .13s}.dr-go .dr-bit{animation:drBit .16s linear infinite}@keyframes drBit{to{transform:translateY(-4px)}}
 .dr-leaf{transition:opacity .35s}.dr-open .dr-leaf{opacity:0}
 .dr-floor{transition:opacity .28s,transform .28s}.dr-floor.off{opacity:0;pointer-events:none}.dr-floor.below{transform:translateY(-30px)}.dr-floor.above{transform:translateY(30px)}
 .dr-beat{animation:drBeat 2.400s ease-in-out infinite;transform-origin:0 0}@keyframes drBeat{50%{transform:scale(1.18);opacity:.75}}
 .dr-maps{display:grid;grid-template-columns:repeat(3,78px);gap:8px}
 .dr-maps button{position:relative;height:60px;padding:3px;border-radius:9px;border:2px solid #8a6a4a;background:#1b0f1c;overflow:hidden;touch-action:manipulation}.dr-maps button.on{border-color:#7ffcf0;box-shadow:0 0 0 2px #2fd3cf}.dr-maps svg{display:block;width:100%;height:100%}.dr-maps b{position:absolute;left:5px;top:1px;font:900 15px Nunito,sans-serif;color:#fff2cf;text-shadow:0 1px 2px #000,0 0 4px #000,0 0 4px #000}
 .dr-maps i{position:absolute;inset:0;display:grid;place-items:center;font:900 24px Nunito,sans-serif;color:#9a7f8c}
 .dr-bar{display:flex;align-items:center;justify-content:center;gap:8px}.dr-bar .kt-key{width:52px;height:46px}.dr-slot{width:38px;height:38px;border-radius:50%;background:#160c1a;border:2px dashed #7b6470}.dr-slot.on{border:2px solid #ffce76;background:#3b2434;box-shadow:0 0 10px #ffce7680}.dr-slot svg{width:100%;height:100%;opacity:.28}.dr-slot.on svg{opacity:1}
 .dr-won .dr-board{box-shadow:0 0 0 4px #4a2612,0 0 0 7px #ffd777,0 0 34px 8px #ff9be0a0}.dr-won .dr-beat{animation:drWin .9s forwards}@keyframes drWin{to{transform:scale(3.200);opacity:.9}}
 @media(max-height:520px) and (orientation:landscape){.dr-board{width:min(50vw,calc((100dvh - 128px)*${(VW/VH).toFixed(3)}))}.dr-maps{grid-template-columns:repeat(3,72px);gap:7px}.dr-maps button{height:52px}.dr-bar{gap:6px}.dr-bar .kt-key{width:46px;height:42px;min-height:42px}.dr-slot{width:32px;height:32px}}
 @media(orientation:portrait){.dr-board{width:calc(100% - 18px);max-width:620px}.dr-maps{grid-template-columns:repeat(3,92px)}.dr-maps button{height:68px}}
 @media(prefers-reduced-motion:reduce){.dr-move,.dr-turn,.dr-floor{transition:none}.dr-beat,.dr-go .dr-bit{animation:none}}
 </style><div class="kt-wrap dr-wrap"><div class="dr-board"><svg viewBox="0 0 ${VW} ${VH}" aria-hidden="true">${defs('dr')}<defs>${keys.map((k,i)=>`<linearGradient id="dr${i}" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="${k.c[0]}"/><stop offset=".5" stop-color="${k.c[1]}"/><stop offset="1" stop-color="${k.c[2]}"/></linearGradient>`).join('')}${tint.map((t,i)=>`<radialGradient id="drrock${i}" cx=".4" cy=".35" r=".9"><stop offset="0" stop-color="${t[0]}"/><stop offset="1" stop-color="${t[1]}"/></radialGradient>`).join('')}</defs>
 ${[0,1,2].map(f=>`<g class="dr-floor" data-floor="${f}"><rect width="${VW}" height="${VH}" fill="url(#drrock${f})"/><path d="${Array.from({length:22},()=>{const x=wr.int(VW),y=wr.int(VH),a=wr.range(10,26);return `M${x} ${y}l${a} ${wr.range(-9,9)} ${wr.range(3,10)} ${wr.range(6,14)}`}).join('')}" stroke="#fff" stroke-opacity=".14" stroke-width="2" fill="none"/>${deco[f]}
 <g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[f]}" stroke="#12080f" stroke-width="58" opacity=".55" transform="translate(0 -2)"/><path d="${paths[f]}" stroke="#23121d" stroke-width="53"/><path d="${paths[f]}" stroke="#5c4038" stroke-width="47"/><path d="${paths[f]}" stroke="#7d5a49" stroke-width="40" transform="translate(0 2)"/><path d="${paths[f]}" stroke="#a87f63" stroke-width="3" stroke-dasharray="1 11" transform="translate(-9 5)"/><path d="${paths[f]}" stroke="#4a312b" stroke-width="3" stroke-dasharray="1 14" transform="translate(9 -4)"/></g>
 ${[...m.shaft].map(e=>{const a=e/100|0,b=e%100;return floorOf(a)===f?hatch(a,false):floorOf(b)===f?hatch(b,true):''}).join('')}${floorOf(m.goal)===f?heart:''}
 ${[...m.gate].filter(([e])=>floorOf(e/100|0)===f).map(([e,k])=>gateArt(e,k)).join('')}${[...m.key].filter(([c])=>floorOf(c)===f).map(([c,k])=>`<g transform="translate(${X(c)} ${Y(c)})">${keyart(k)}</g>`).join('')}</g>`).join('')}
 <g class="dr-move">${drillart}</g><rect width="${VW}" height="${VH}" fill="none" stroke="#0b0510" stroke-opacity=".5" stroke-width="10"/></svg>
 ${Array.from({length:FC},(_,i)=>`<button type="button" data-cell="${i}" style="left:${(PAD+i%W*Z)/VW*100}%;top:${(PAD+(i/W|0)*Z)/VH*100}%"></button>`).join('')}</div>
 <div class="kt-side"><p>Drive to the <strong>heart stone</strong> on floor 3. <b>Every gate needs its own key.</b></p>
 <div class="dr-maps">${[0,1,2].map(f=>`<button type="button" data-look="${f}"></button>`).join('')}</div>
 <div class="dr-bar">${keys.map((k,i)=>`<span class="dr-slot" data-slot="${i}"><svg viewBox="-15 -15 30 30" aria-hidden="true">${shape(i)}</svg></span>`).join('')}<button class="kt-key" data-do="ride" aria-label="Ride the ladder ring">${ui.down}</button><button class="kt-key" data-do="reset" aria-label="Start over">${ui.reset}</button></div>
 <span class="kt-say" role="status"></span></div></div>`
 const wrap=root.querySelector('.dr-wrap'),say=root.querySelector('.kt-say'),mover=root.querySelector('.dr-move'),turner=root.querySelector('.dr-turn'),floors=[...root.querySelectorAll('.dr-floor')],maps=[...root.querySelectorAll('[data-look]')],cells=[...root.querySelectorAll('[data-cell]')],ride=root.querySelector('[data-do=ride]')
 const link=c=>[c-FC,c+FC].find(n=>n>=0&&n<FC*F&&m.shaft.has(eid(c,n)))
 function paint(){
  floors.forEach((g,f)=>{g.classList.toggle('off',f!==view);g.classList.toggle('below',f>view);g.classList.toggle('above',f<view)})
  mover.style.transform=`translate(${X(at)}px,${Y(at)}px)`;mover.style.opacity=view===floorOf(at)?1:0;turner.style.transform=`rotate(${facing*90}deg)`
  root.querySelectorAll('.dr-key').forEach(k=>{k.style.display=held>>+k.dataset.key&1?'none':''});root.querySelectorAll('.dr-gate').forEach(g=>g.classList.toggle('dr-open',opened.has(+g.dataset.gate)));root.querySelectorAll('.dr-slot').forEach((s,i)=>s.classList.toggle('on',!!(held>>i&1)))
  maps.forEach((b,f)=>{const seen=been.has(f);b.classList.toggle('on',f===view);b.disabled=!seen;b.setAttribute('aria-label','Floor '+(f+1)+(seen?', look at it':', not seen yet'))
   b.innerHTML=(seen?`<svg viewBox="0 0 ${VW} ${VH}" aria-hidden="true">${mini(f)}${[...m.shaft].flatMap(e=>[e/100|0,e%100]).filter(c=>floorOf(c)===f).map(c=>`<circle cx="${X(c)}" cy="${Y(c)}" r="21" fill="#2a1626" stroke="#ffce76" stroke-width="9"/>`).join('')}${[...m.gate].filter(([e])=>floorOf(e/100|0)===f&&!opened.has(e)).map(([e,k])=>`<g transform="translate(${(X(e/100|0)+X(e%100))/2} ${(Y(e/100|0)+Y(e%100))/2})">${shape(k,2.500)}</g>`).join('')}${[...m.key].filter(([c,k])=>floorOf(c)===f&&!(held>>k&1)).map(([c,k])=>`<g transform="translate(${X(c)} ${Y(c)})"><circle r="30" fill="#fff6d8"/>${shape(k,2)}</g>`).join('')}${floorOf(m.goal)===f?`<path transform="translate(${X(m.goal)} ${Y(m.goal)}) scale(3)" d="M0-11 3-3.800 10.500-3.400 4.700 1.500 6.700 9 0 4.800-6.700 9-4.700 1.500-10.500-3.400-3-3.800Z" fill="#ff8ad8" stroke="#5a1048"/>`:''}${floorOf(at)===f?`<circle cx="${X(at)}" cy="${Y(at)}" r="26" fill="#ff4c3b" stroke="#fff" stroke-width="9"/>`:''}</svg>`:'<i>?</i>')+`<b>${f+1}</b>`})
  const l=link(at);ride.disabled=l===undefined||busy||done;ride.innerHTML=l!==undefined&&l<at?ui.up:ui.down;ride.setAttribute('aria-label',l===undefined?'No ladder here':'Ride '+(l<at?'up':'down')+' to floor '+(floorOf(l)+1));ride.classList.toggle('gold',l!==undefined)
  cells.forEach((b,i)=>{const c=view*FC+i,k=m.key.get(c),q=link(c);b.setAttribute('aria-label','Row '+((i/W|0)+1)+', column '+(i%W+1)+(c===at?', the drill':'')+(k!==undefined&&!(held>>k&1)?', '+keys[k].name+' key':'')+(q!==undefined?', ladder '+(q<c?'up':'down'):'')+(c===m.goal?', heart stone':''))})
 }
 function reset(){at=m.start;held=0;been=new Set([0]);view=0;moves=0;opened=new Set();facing=2;busy=false;say.textContent='Tap a spot in the tunnels to drive there.';paint()}
 // the way over this floor with the keys in hand; if a gate is in the way, tell which
 function route(to,mask){
  const from=new Map([[at,null]]),q=[at];for(let i=0;i<q.length;i++){const c=q[i];if(c===to){const p=[];for(let v=c;from.get(v)!==null;v=from.get(v))p.unshift(v);return p}for(let d=0;d<4;d++){const n=near(c,d);if(n<0||from.has(n)||!m.open.has(eid(c,n)))continue;const g=m.gate.get(eid(c,n));if(g!==undefined&&!(mask>>g&1))continue;from.set(n,c);q.push(n)}}
  return null}
 function step(p){
  if(!p.length){busy=false;delete wrap.dataset.busy;mover.classList.remove('dr-go');paint();return}
  const n=p.shift(),d=[0,1,2,3].find(q=>near(at,q)===n),e=eid(at,n),k=m.gate.get(e);let t=(d-facing)%4;if(t>2)t-=4;if(t<-2)t+=4;facing+=t
  if(k!==undefined&&!opened.has(e)){opened.add(e);api.fx('door');say.textContent='The gate slides open.'}
  at=n;moves++;const got=m.key.get(at)
  if(got!==undefined&&!(held>>got&1)){held|=1<<got;api.fx('unlock');say.textContent='You found the '+keys[got].name+' key!'}
  else if(moves%2)api.fx('tap')
  paint();ride.disabled=true
  if(at===m.goal){done=true;delete wrap.dataset.busy;mover.classList.remove('dr-go');wrap.classList.add('dr-won');const b=m.path.length;say.textContent=moves<=b?'The heart stone, by the shortest way!':'The heart stone! '+moves+' moves. The shortest way is '+b+'.';api.fx('magic');timer=setTimeout(()=>api.solve(),calm?200:900);return}
  timer=setTimeout(()=>step(p),calm?40:135)
 }
 function drive(to){
  if(busy||done)return
  if(floorOf(to)!==floorOf(at)){view=floorOf(at);say.textContent='Back to the drill on floor '+(view+1)+'.';paint();return}
  if(to===at){if(link(at)!==undefined)lift();return}
  const p=route(to,held);if(!p){const q=route(to,7);api.fx('error');const g=q?[at,...q].map((c,i,a)=>i?m.gate.get(eid(a[i-1],c)):undefined).find(k=>k!==undefined&&!(held>>k&1)):undefined;say.textContent=g===undefined?'No tunnel leads there.':'A gate on the way needs the '+keys[g].name+' key.';return}
  say.textContent='';busy=true;wrap.dataset.busy='1';mover.classList.add('dr-go');step(p)
 }
 function lift(){const l=link(at);if(l===undefined||busy||done)return;at=l;moves++;view=floorOf(at);const fresh=!been.has(view);been.add(view);api.fx('gear');say.textContent=fresh?'A new floor! Look for keys and rings.':'Floor '+(view+1)+'.';paint()}
 const press=e=>{const b=e.target.closest('button');if(!b||done)return
  if(b.dataset.cell)drive(view*FC+ +b.dataset.cell)
  else if(b.dataset.look){if(busy)return;view=+b.dataset.look;api.fx('paper');say.textContent=view===floorOf(at)?'The drill is here.':'Just looking. The drill is on floor '+(floorOf(at)+1)+'.';paint()}
  else if(b.dataset.do==='ride'){if(view!==floorOf(at))view=floorOf(at);lift()}
  else if(b.dataset.do==='reset'){if(busy)return;api.fx('paper');reset()}}
 const arrow=e=>{const d=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(e.key);if(d<0||busy||done)return;e.preventDefault();const n=near(at,d);if(n>=0&&m.open.has(eid(at,n)))drive(n)}
 root.addEventListener('click',press);window.addEventListener('keydown',arrow);reset()
 return ()=>{clearTimeout(timer);root.removeEventListener('click',press);window.removeEventListener('keydown',arrow)}
}
