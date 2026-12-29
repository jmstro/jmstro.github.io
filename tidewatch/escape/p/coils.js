// Join the copper towers with bars. Every tower shows how many bars end on it; in the end all must hang together.
import {rng,css,ui,defs,drag} from '../kit.js'
const W=9,H=6
// all pairs of towers that see each other along a row or a column, and which pairs would cross
function links(t){
 const E=[]
 t.forEach((a,i)=>{
  const r=t.map((b,j)=>[b,j]).filter(([b])=>b[1]===a[1]&&b[0]>a[0]).sort((p,q)=>p[0][0]-q[0][0])[0],d=t.map((b,j)=>[b,j]).filter(([b])=>b[0]===a[0]&&b[1]>a[1]).sort((p,q)=>p[0][1]-q[0][1])[0]
  if(r)E.push([i,r[1]]);if(d)E.push([i,d[1]])
 })
 const X=E.map(()=>[])
 E.forEach(([a,b],i)=>{if(t[a][1]!==t[b][1])return;E.forEach(([c,d],j)=>{if(t[c][0]!==t[d][0])return;const x=t[c][0],y=t[a][1];if(x>t[a][0]&&x<t[b][0]&&y>t[c][1]&&y<t[d][1]){X[i].push(j);X[j].push(i)}})})
 return {E,X}
}
function joined(n,E,v){
 const seen=new Set([0]),todo=[0];while(todo.length){const a=todo.pop();E.forEach(([p,q],i)=>{if(!v[i])return;const o=p===a?q:q===a?p:-1;if(o>=0&&!seen.has(o)){seen.add(o);todo.push(o)}})}
 return seen.size===n
}
function solutions(need,E,X,stop=2){
 const left=[...need],room=need.map(()=>0),v=E.map(()=>0),out=[];let steps=0
 E.forEach(([a,b])=>{room[a]+=2;room[b]+=2})
 const go=i=>{
  if(out.length>=stop||++steps>60000)return
  if(i===E.length){if(left.every(n=>!n)&&joined(need.length,E,v))out.push([...v]);return}
  const [a,b]=E[i];room[a]-=2;room[b]-=2
  const wall=X[i].some(j=>j<i&&v[j])
  for(let k=wall?0:Math.min(2,left[a],left[b]);k>=0;k--){
   if(left[a]-k>room[a]||left[b]-k>room[b])break
   v[i]=k;left[a]-=k;left[b]-=k;go(i+1);left[a]+=k;left[b]+=k
  }
  v[i]=0;room[a]+=2;room[b]+=2
 }
 go(0);return steps>60000?[0,0]:out
}
const memo=new Map()
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*43+17);let best=null,seen=0
 for(let n=0;n<900&&seen<5;n++){
  const want=r.range(9,11),t=[[r.int(W),r.int(H)]],used=new Set(),K=(x,y)=>x+y*W;used.add(K(...t[0]));const lane=new Set()
  for(let g=0;g<140&&t.length<want;g++){
   const [x,y]=r.pick(t),[dx,dy]=r.pick([[1,0],[-1,0],[0,1],[0,-1]]),l=r.range(2,dx?4:3),a=x+dx*l,b=y+dy*l
   if(a<0||b<0||a>=W||b>=H)continue
   let clear=true;for(let i=1;i<=l;i++){const k=K(x+dx*i,y+dy*i);if(used.has(k)||lane.has(k))clear=false}
   if(!clear||t.some(([p,q])=>Math.abs(p-a)+Math.abs(q-b)<2))continue
   for(let i=1;i<l;i++)lane.add(K(x+dx*i,y+dy*i));used.add(K(a,b));t.push([a,b])
  }
  if(t.length<want)continue
  if(new Set(t.map(p=>p[0])).size<5||new Set(t.map(p=>p[1])).size<4)continue
  t.sort((a,b)=>a[1]-b[1]||a[0]-b[0])
  const {E,X}=links(t),v=E.map(([a,b],i)=>{const x0=t[a][0],y0=t[a][1],x1=t[b][0],y1=t[b][1];for(let k=1;k<Math.max(x1-x0,y1-y0);k++)if(!lane.has(K(x0+(x1>x0?k:0),y0+(y1>y0?k:0))))return 0;return r.next()<.45?2:1})
  // lanes of different bars can share a square only if they cross, so drop anything that crosses
  v.forEach((k,i)=>{if(k&&X[i].some(j=>v[j]))v[i]=0})
  E.forEach((e,i)=>{if(!v[i]&&!X[i].some(j=>v[j])&&r.next()<.5)v[i]=r.range(1,2)})
  if(!joined(t.length,E,v))continue
  const need=t.map((_,i)=>E.reduce((s,[a,b],k)=>s+(a===i||b===i?v[k]:0),0))
  if(Math.max(...need)<4||v.filter(k=>k===2).length<2)continue
  const all=solutions(need,E,X);if(all.length!==1)continue
  seen++
  const see=t.map((_,i)=>E.filter(([a,b])=>a===i||b===i).length),easy=need.filter((n,i)=>n===2*see[i]).length
  const score=E.length*1.500-easy*2.500+(easy?4:0);if(!best||score>best.score)best={t,E,X,need,v:all[0],see,score}
 }
 memo.set(seed,best);return best
}
const A=i=>'ABCDEFGHIJKL'[i]
export const answer=seed=>{const {E,v}=plan(seed);return E.map((e,i)=>[...e,v[i]]).filter(e=>e[2])}
export const check=seed=>{const p=plan(seed);if(!p||solutions(p.need,p.E,p.X).length!==1)throw Error('bad board')}
export function hints(seed){
 const {t,need,see,E,v}=plan(seed),full=need.findIndex((n,i)=>n===2*see[i]),near=need.findIndex((n,i)=>n===2*see[i]-1&&n>1),list=E.map(([a,b],i)=>[a,b,v[i]]).filter(e=>e[2]),tell=([a,b,n])=>A(a)+' to '+A(b)+(n===2?' twice':' once'),first=[...list].sort((p,q)=>q[2]-p[2]).slice(0,3)
 const start=full>=0?'Tower '+A(full)+' needs '+need[full]+' bars and has only '+see[full]+(see[full]===1?' neighbor':' neighbors')+'. So it must take two bars from '+(see[full]===1?'it.':'each one.'):near>=0?'Tower '+A(near)+' needs '+need[near]+' bars and has only '+see[near]+' neighbors. So at least one bar must go to every one of them.':'Look for a tower with a big number and few neighbors. It has the fewest choices.'
 return [start,'Join '+first.map(tell).join(', ')+'. Then look again at the towers with the fewest neighbors left.','Clear the board first. Then join: '+list.map(tell).join(', ')+'.']
}
const C=58,px=x=>38+x*C,py=y=>41+y*C
const coil=(n,i)=>`<circle cx="3" cy="5" r="26" fill="#01040c" opacity=".55"/><circle class="cl-aura" r="42" fill="url(#clteal)"/><circle r="26" fill="#2c1109"/><circle r="24" fill="none" stroke="url(#clcopper)" stroke-width="4"/><circle r="20" fill="none" stroke="url(#clcopper)" stroke-width="3.400"/><circle r="26" fill="none" stroke="#ffd9b4" stroke-opacity=".5" stroke-width="1"/><path d="M-22-12A25 25 0 0 1-3-25" fill="none" stroke="#fff3dc" stroke-width="2.200" stroke-linecap="round" opacity=".8"/><circle class="cl-cap" r="17.500" fill="#fff0cf" stroke="#5e3110" stroke-width="2"/><text class="cl-n" y="8" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="24" fill="#3a1f0d">${n}</text><g transform="translate(-20 -21)"><circle r="9.500" fill="#11304a" stroke="#e0ae60" stroke-width="1.500"/><text y="5" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="14" fill="#cdeeff">${A(i)}</text></g>`
export function mount(root,api){
 const {t,E,X,need}=plan(api.seed),n=t.length
 let v=E.map(()=>0),past=[],pick=-1,done=false,shake,held=null
 const VW=W*C+18,VH=H*C+24
 root.innerHTML=`<style>${css}
 .cl-board{width:min(62vw,500px)}.cl-board svg{display:block;width:100%;touch-action:none;user-select:none;-webkit-user-select:none}
 .cl-t{cursor:pointer}.cl-t:focus{outline:none}.cl-t:focus-visible .cl-cap{stroke:#74fffc;stroke-width:5}
 .cl-aura{opacity:0;transition:opacity .35s}.cl-cap{transition:fill .25s}.cl-t.ok .cl-aura{opacity:.6}.cl-t.ok .cl-cap{fill:#b9fff0}.cl-t.over .cl-cap{fill:#ffb3a0}.cl-t.over .cl-n{fill:#8c1512}
 .cl-ring{opacity:0;fill:none;stroke:#74fffc;stroke-width:3;stroke-dasharray:7 6}.cl-t.pick .cl-ring{opacity:1;stroke-dasharray:none}.cl-t.near .cl-ring{opacity:.9;animation:clTurn 9s linear infinite}@keyframes clTurn{to{transform:rotate(360deg)}}
 .cl-bar{animation:clIn .22s ease-out}@keyframes clIn{from{opacity:0}}
 .cl-spark{fill:none;stroke:#dff6ff;stroke-width:3;stroke-dasharray:4 16;stroke-linecap:round;opacity:0}.cl-won .cl-spark{opacity:1;animation:clRun .7s linear infinite}@keyframes clRun{to{stroke-dashoffset:-40}}.cl-won .cl-aura{opacity:1!important}
 @media(max-height:520px) and (orientation:landscape){.cl-board{width:min(56vw,460px,calc((100dvh - 112px)*1.43))}}
 @media(orientation:portrait){.cl-board{width:min(100%,600px)}}
 @media(prefers-reduced-motion:reduce){.cl-t.near .cl-ring,.cl-bar,.cl-won .cl-spark{animation:none}}
 </style><div class="kt-wrap"><div class="kt-panel kt-wide cl-board"><div class="kt-well"><svg viewBox="0 0 ${VW} ${VH}" role="group" aria-label="Copper towers">${defs('cl')}
 <defs><radialGradient id="clfloor" cx=".5" cy=".35" r=".9"><stop offset="0" stop-color="#34406e"/><stop offset=".6" stop-color="#1b2347"/><stop offset="1" stop-color="#0c1029"/></radialGradient><radialGradient id="clember"><stop offset="0" stop-color="#ff9a3c" stop-opacity=".6"/><stop offset="1" stop-color="#ff6a1c" stop-opacity="0"/></radialGradient><linearGradient id="clbar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9c0"/><stop offset=".4" stop-color="#e79a55"/><stop offset="1" stop-color="#7b3a1c"/></linearGradient></defs>
 <rect width="${VW}" height="${VH}" fill="url(#clfloor)"/><g stroke="#0a0e24" stroke-width="2" opacity=".7">${[...Array(W-1)].map((_,i)=>`<path d="M${px(i)+C/2} 0V${VH}"/>`).join('')}${[...Array(H-1)].map((_,i)=>`<path d="M0 ${py(i)+C/2}H${VW}"/>`).join('')}</g><g fill="#7d8ccc" opacity=".5">${[...Array(W*H)].map((_,i)=>`<circle cx="${px(i%W)}" cy="${py(Math.floor(i/W))}" r="2"/>`).join('')}</g>
 <ellipse cx="${VW/2}" cy="${VH+20}" rx="${VW*.62}" ry="90" fill="url(#clember)"/><g fill="none" stroke="#5c6cc0" stroke-opacity=".32" stroke-width="2"><circle cx="${VW/2}" cy="${VH/2}" r="150"/><circle cx="${VW/2}" cy="${VH/2}" r="138" stroke-dasharray="3 9"/><circle cx="${VW/2}" cy="${VH/2}" r="66"/><path d="M${VW/2-150} ${VH/2}H20M${VW/2+150} ${VH/2}H${VW-20}M${VW/2-46} ${VH/2-46}l-60-60M${VW/2+46} ${VH/2+46}l60 60M${VW/2+46} ${VH/2-46}l60-60M${VW/2-46} ${VH/2+46}l-60 60"/></g><path d="M${VW/2+10} ${VH/2-44}l-34 50h22l-12 40 40-54h-24Z" fill="#5c6cc0" opacity=".22"/>${[[0,0,0],[VW,0,90],[VW,VH,180],[0,VH,270]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0H34L28 9H9V28L0 34Z" fill="url(#clbrass)" stroke="#4e2d10" stroke-width="1.300"/><circle cx="7" cy="7" r="2.600" fill="#5b3413"/></g>`).join('')}<g class="cl-lanes"></g><g class="cl-bars"></g><path class="cl-pull" fill="none" stroke="#9fe6ff" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 10"/>
 ${t.map(([x,y],i)=>`<g class="cl-t" data-t="${i}" data-tap role="button" tabindex="0" transform="translate(${px(x)} ${py(y)})"><circle r="29.500" fill="#fff" fill-opacity="0"/>${coil(need[i],i)}<circle class="cl-ring" r="30"/></g>`).join('')}</svg></div></div>
 <div class="kt-side"><p>Join the towers with copper bars. The <b>number</b> is how many bars end there. One or two bars per pair, never crossing, and <strong>all towers connected</strong>.</p>
 <span class="kt-say" role="status">Pull from one tower to the next, or tap both.</span>
 <div class="kt-row"><button type="button" class="kt-btn" data-do="undo">${ui.undo}Undo</button><button type="button" class="kt-btn" data-do="reset">${ui.reset}Clear</button></div></div></div>`
 const wrap=root.querySelector('.kt-wrap'),svg=root.querySelector('svg'),els=[...root.querySelectorAll('.cl-t')],bars=root.querySelector('.cl-bars'),pull=root.querySelector('.cl-pull'),say=root.querySelector('.kt-say'),board=root.querySelector('.cl-board'),undo=root.querySelector('[data-do=undo]')
 const edge=(a,b)=>E.findIndex(([p,q])=>p===a&&q===b||p===b&&q===a)
 const have=i=>E.reduce((s,[a,b],k)=>s+(a===i||b===i?v[k]:0),0)
 function paint(fresh=-1){
  bars.innerHTML=E.map(([a,b],i)=>{if(!v[i])return '';const [x0,y0]=t[a],[x1,y1]=t[b],flat=y0===y1,off=v[i]===2?[-7,7]:[0];return `<g ${i===fresh?'class="cl-bar"':''}>${off.map(o=>{const X0=px(x0)+(flat?22:o),Y0=py(y0)+(flat?o:22),X1=px(x1)-(flat?22:-o),Y1=py(y1)-(flat?-o:22);return `<path d="M${X0+2} ${Y0+4}L${X1+2} ${Y1+4}" stroke="#01040c" stroke-width="9" opacity=".5"/><path d="M${X0} ${Y0}L${X1} ${Y1}" stroke="#3b1509" stroke-width="9.500"/><path d="M${X0} ${Y0}L${X1} ${Y1}" stroke="#d57c45" stroke-width="6.500"/><path d="M${X0-(flat?0:1.500)} ${Y0-(flat?1.500:0)}L${X1-(flat?0:1.500)} ${Y1-(flat?1.500:0)}" stroke="#ffe1bd" stroke-width="1.800"/><path class="cl-spark" d="M${X0} ${Y0}L${X1} ${Y1}"/>`}).join('')}</g>`}).join('')
  els.forEach((g,i)=>{const h=have(i);g.classList.toggle('ok',h===need[i]);g.classList.toggle('over',h>need[i]);g.classList.toggle('pick',i===pick);g.classList.toggle('near',pick>=0&&i!==pick&&edge(i,pick)>=0);g.setAttribute('aria-label','Tower '+A(i)+', needs '+need[i]+', has '+h)})
  undo.disabled=done||!past.length
 }
 const no=text=>{api.fx('error');say.textContent=text;board.classList.add('kt-shake');clearTimeout(shake);shake=setTimeout(()=>board.classList.remove('kt-shake'),520)}
 function join(a,b){
  const i=edge(a,b);pick=-1
  if(i<0){paint();return no('Bars only go straight, to the nearest tower.')}
  if(!v[i]&&X[i].some(j=>v[j])){paint();return no('Bars may not cross. Take the other one away first.')}
  past.push([...v]);v[i]=(v[i]+1)%3;paint(i)
  const good=need.every((k,j)=>have(j)===k),one=good&&joined(n,E,v)
  if(one){done=true;paint();wrap.classList.add('cl-won');say.textContent='The whole net is alive!';api.fx('spark');api.solve();return}
  api.fx(v[i]?'clink':'click')
  say.textContent=good?'Every number is right, but the towers stand in separate groups. Join them all.':have(a)>need[a]||have(b)>need[b]?'Too many bars there. Join the same two once more to clear them.':v[i]===2?'Two bars. One more time takes them away.':''
 }
 const at=(x,y)=>{const r=svg.getBoundingClientRect(),k=VW/r.width;return [x*k,y*k]}
 const over=(x,y)=>t.findIndex(([a,b])=>Math.hypot(px(a)-x,py(b)-y)<34)
 function choose(i){if(pick<0||pick===i){pick=pick===i?-1:i;api.fx('tap');say.textContent=pick<0?'':'Now tap a tower next to '+A(i)+'.';paint()}else if(edge(pick,i)>=0)join(pick,i);else{pick=i;api.fx('tap');say.textContent='Now tap a tower next to '+A(i)+'.';paint()}}
 const stop=drag(svg,{
  start(x,y){if(done)return false;const p=at(x,y),i=over(...p);if(i<0){if(pick>=0){pick=-1;paint()}return false}held={i,p,far:false}},
  move(x,y){if(!held)return;const q=at(x,y),d=Math.hypot(q[0]-held.p[0],q[1]-held.p[1]);if(d>16)held.far=true;if(held.far){const [a,b]=t[held.i];pull.setAttribute('d',`M${px(a)} ${py(b)}L${q[0]} ${q[1]}`)}},
  end(x,y){
   if(!held)return;const h=held;held=null;pull.removeAttribute('d');const q=at(x,y)
   if(!h.far)return choose(h.i)
   const hit=over(...q);if(hit===h.i)return
   if(hit>=0)return join(h.i,hit)
   const [a,b]=t[h.i],dx=q[0]-px(a),dy=q[1]-py(b),go=Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)]
   const to=E.map(([p,r])=>p===h.i?r:r===h.i?p:-1).find(j=>j>=0&&Math.sign(t[j][0]-a)===go[0]&&Math.sign(t[j][1]-b)===go[1])
   if(to===undefined)return no('No tower stands that way.');join(h.i,to)
  }})
 const press=e=>{const b=e.target.closest('[data-do]');if(!b||done||b.disabled)return;pick=-1;if(b.dataset.do==='undo')v=past.pop()||v;else if(v.some(Boolean)){past.push([...v]);v=v.map(()=>0)}api.fx('gear');say.textContent='';paint()}
 const key=e=>{const g=e.target.closest?.('[data-t]');if(g&&!done&&(e.key==='Enter'||e.key===' ')){e.preventDefault();choose(+g.dataset.t)}}
 paint();wrap.addEventListener('click',press);svg.addEventListener('keydown',key)
 return ()=>{stop();clearTimeout(shake);wrap.removeEventListener('click',press);svg.removeEventListener('keydown',key)}
}
