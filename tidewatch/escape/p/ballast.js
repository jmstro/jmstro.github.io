// Trim the submarine. Five tanks stand in a ring of one-way pumps; every pump always moves the same amount.
import {rng,css,ui,defs} from '../kit.js'
const T=5,CAP=8,AIM=4
const code=l=>l.reduce((n,v)=>n*9+v,0)
const memo=new Map()
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*47+3)
 for(;;){
  // pump k joins tank k and its right neighbour, pump 4 runs along the top from the last tank to the first
  const amt=r.shuffle(r.pick([[1,1,2,2,3],[1,1,2,3,3],[1,2,2,3,1],[1,1,1,2,3]])),way=r.int(2)
  const pumps=amt.map((n,k)=>{const a=k,b=(k+1)%T;return {from:way?b:a,to:way?a:b,n}})
  // walk backwards from the level submarine; the first visit is the shortest way home
  const goal=Array(T).fill(AIM),seen=new Map([[code(goal),null]]);let ring=[goal];const deep=[]
  for(let d=1;d<=9&&ring.length;d++){
   const next=[]
   for(const l of ring)for(let k=0;k<T;k++){const {from,to,n}=pumps[k];if(l[to]<n||l[from]+n>CAP)continue;const m=[...l];m[to]-=n;m[from]+=n;const c=code(m);if(seen.has(c))continue;seen.set(c,[k,l]);next.push(m)}
   if(d>=7)deep.push(...next.filter(l=>l.filter(v=>v===AIM).length<2&&Math.max(...l)-Math.min(...l)>=3));ring=next
  }
  // want a start that needs at least four of the levers and none of them more than three times
  let start=null,path
  for(const l0 of r.shuffle(deep).slice(0,60)){
   path=[];for(let l=l0;seen.get(code(l));){const [k,m]=seen.get(code(l));path.push(k);l=m}
   const use=pumps.map((_,k)=>path.filter(q=>q===k).length);if(use.filter(Boolean).length>=4&&Math.max(...use)<=3){start=l0;break}
  }
  if(!start)continue
  // a lever that is pulled twice in a row reads better, so the walk is sorted where the water allows it
  const p={pumps,start,path:tidy(pumps,start,path)};memo.set(seed,p);return p
 }
}
const can=(p,l)=>l[p.from]>=p.n&&l[p.to]+p.n<=CAP
function tidy(pumps,start,path){
 const left=[...path],out=[],l=[...start]
 while(left.length){let i=left.findIndex(k=>k===out.at(-1)&&can(pumps[k],l));if(i<0||!fits(pumps,l,[...left.slice(0,i),...left.slice(i+1)],left[i]))i=0;const [k]=left.splice(i,1);out.push(k);l[pumps[k].from]-=pumps[k].n;l[pumps[k].to]+=pumps[k].n}
 return out
}
function fits(pumps,l,rest,first){const m=[...l];for(const k of [first,...rest]){if(!can(pumps[k],m))return false;m[pumps[k].from]-=pumps[k].n;m[pumps[k].to]+=pumps[k].n}return true}
export const answer=seed=>plan(seed).path
const times=['','once','twice','three times','four times','five times','six times']
const runs=path=>path.reduce((a,k)=>{const z=a.at(-1);if(z&&z[0]===k)z[1]++;else a.push([k,1]);return a},[])
const say_=path=>runs(path).map(([k,n])=>'lever '+(k+1)+' '+times[n]).join(', ')
export function hints(seed){
 const {pumps,start,path}=plan(seed),use=[0,1,2,3,4].map(k=>path.filter(q=>q===k).length),idle=use.indexOf(0)
 const high=start.indexOf(Math.max(...start))
 return ['Every lever pumps only the way its arrow points, and always the same number of buckets. Look for the tank with the most water and the lever that empties it.',
  idle>=0?'You never need lever '+(idle+1)+'. From the start, pull lever '+(path[0]+1)+' first.':'Tank '+'ABCDE'[high]+' holds the most. From the start, pull '+say_(path.slice(0,Math.max(1,Math.floor(path.length/2))))+'.',
  'Reset first. Then pull '+say_(path)+'.']
}
const X=k=>62+k*74,TOP=74,H=96,yOf=v=>TOP+H-v*H/CAP
export function mount(root,api){
 const {pumps,start}=plan(api.seed);let lv=[...start],past=[],done=false,timer=0
 const right=pumps[0].to===1
 const arrow=(x,y,dir,s=1)=>`<path transform="translate(${x} ${y}) scale(${dir*s} ${s})" d="M-9-3.500H1V-9L11 0 1 9V3.500H-9Z" fill="#fff0c0" stroke="#5a2b10" stroke-width="1.600" stroke-linejoin="round"/>`
 const tank=k=>`<g><path d="M${X(k)-22} ${TOP-4}h44v${H+8}h-44z" fill="#04161fd0"/><g class="bl-w" data-w="${k}"><rect x="${X(k)-21}" y="${TOP}" width="42" height="${H+30}" fill="url(#blwater)"/><path class="bl-sf" d="M${X(k)-21} ${TOP}q5.250-4 10.500 0t10.500 0 10.500 0 10.500 0v5h-42z" fill="#d6fff8" opacity=".85"/><circle cx="${X(k)-9}" cy="${TOP+16}" r="2.500" fill="#e8fffb" opacity=".6"/><circle cx="${X(k)+8}" cy="${TOP+30}" r="1.800" fill="#e8fffb" opacity=".6"/></g></g>`
 const front=k=>`<g>${Array.from({length:CAP-1},(_,i)=>`<path d="M${X(k)+21} ${yOf(i+1)}h${-(i%2?9:6)}" stroke="#f7e6bd" stroke-width="1.300" opacity=".75"/>`).join('')}<rect x="${X(k)-22}" y="${TOP-4}" width="44" height="${H+8}" rx="6" fill="none" stroke="#bfeef0" stroke-width="2.500" opacity=".75"/><path d="M${X(k)-15} ${TOP+4}v${H-12}" stroke="#fff" stroke-width="4" opacity=".28" stroke-linecap="round"/>
  <path d="M${X(k)-25} ${yOf(AIM)}h50" stroke="#5a2b10" stroke-width="5.500"/><path d="M${X(k)-26} ${yOf(AIM)}h52" stroke="#ffcf63" stroke-width="3"/><path d="M${X(k)-32} ${yOf(AIM)-6}l8 6-8 6zM${X(k)+32} ${yOf(AIM)-6}l-8 6 8 6z" fill="#ffcf63" stroke="#5a2b10" stroke-width="1"/>
  <rect x="${X(k)-26}" y="${TOP-18}" width="52" height="16" rx="5" fill="url(#blbrass)" stroke="#4e2c12"/><rect x="${X(k)-26}" y="${TOP+H+2}" width="52" height="11" rx="4" fill="url(#blbrass)" stroke="#4e2c12"/>
  <g transform="translate(${X(k)} ${TOP+H-13})"><text data-lv="${k}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="21" y="7" fill="#fff" stroke="#04222c" stroke-width="4" paint-order="stroke"></text></g><g class="bl-ok" data-ok="${k}"><circle cx="${X(k)}" cy="${TOP+18}" r="10" fill="#ffd777" stroke="#6b3f18" stroke-width="1.500"/><path d="M${X(k)-5} ${TOP+18}l4 4 6-8" fill="none" stroke="#4a2608" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g></g>`
 const joint=k=>{const x=X(k)+37,y=TOP+H-1;return `<g><rect x="${X(k)+22}" y="${y-7}" width="30" height="14" fill="url(#blcopper)" stroke="#4e2413" stroke-width="1.500"/><path class="bl-flow" data-flow="${k}" d="M${X(k)+22} ${y}h30" stroke="#a8fff4" stroke-width="6" stroke-dasharray="7 7"/><rect x="${x-11}" y="${y-8}" width="22" height="16" rx="4" fill="url(#blred)" stroke="#4e1212"/>${arrow(x-1,y,right?1:-1,.72)}</g>`}
 const bucket=(n,s=1)=>`<svg viewBox="0 0 ${n*17} 20" height="${17*s}" aria-hidden="true">${Array.from({length:n},(_,i)=>`<path d="M${i*17+8.500} 1.500q6.500 8 6.500 11.500a6.500 6 0 0 1-13 0q0-3.500 6.500-11.500Z" fill="#6ff2e4" stroke="#0a4c5a" stroke-width="1.500"/><path d="M${i*17+5.500} 12q.3 3 3 4" stroke="#fff" stroke-width="1.500" fill="none"/>`).join('')}</svg>`
 const top=`M${X(4)} ${TOP-17}v-10q0-12-12-12H${X(0)+12}q-12 0-12 12v10`
 root.innerHTML=`<style>${css}
 .bl-board{width:min(57vw,82vh,580px);flex:none}
 .bl-board>svg{display:block;width:100%;height:auto;overflow:visible}
 .bl-sub{transition:transform .7s cubic-bezier(.3,.8,.4,1.150);transform-origin:210px 120px}
 .bl-w{transition:transform .55s cubic-bezier(.4,.1,.3,1)}.bl-sf{animation:blWave 2.600s ease-in-out infinite alternate}@keyframes blWave{to{transform:translateX(3px) scaleY(.7)}}
 .bl-ok{opacity:0;transform-box:fill-box;transform-origin:50% 50%;transform:scale(.3);transition:.25s}.bl-ok.on{opacity:1;transform:none}
 .bl-flow{opacity:0;fill:none}.bl-flow.on{opacity:1;animation:blFlow .5s linear infinite}@keyframes blFlow{to{stroke-dashoffset:${right?-14:14}}}.bl-flow.back.on{animation-direction:reverse}
 .bl-lamp{opacity:0;transition:opacity .8s}.bl-won .bl-lamp{opacity:1}.bl-prop{transform-box:fill-box;transform-origin:50% 50%}.bl-won .bl-prop{animation:blSpin .5s linear infinite}@keyframes blSpin{50%{transform:scaleY(.15)}}
 .bl-keys{display:grid;grid-template-columns:repeat(5,1fr);gap:2.200%;margin-top:4px}
 .bl-keys button{position:relative;min-width:0;height:62px;padding:0;border-radius:12px;border:2px solid #c99b56;color:#ffe9b8;background:radial-gradient(ellipse at 50% 0,#2b5d73,#0d2b3c 75%);box-shadow:inset 0 1px #fff3,0 3px #04141d;overflow:hidden;container-type:inline-size}
 .bl-in{position:absolute;inset:0;display:grid;grid-template-columns:30px 1fr;padding:0 5px 0 13px;align-items:center;justify-items:center}
 .bl-keys button:focus-visible{outline:3px solid #74fffc;outline-offset:2px}.bl-keys button.no{opacity:.5}
 .bl-keys .lv{height:54px;transform-origin:50% 88%;transition:transform .16s}.bl-keys button.pull .lv{transform:rotate(-34deg)}.bl-keys button.pull{filter:brightness(1.350);translate:0 2px}
 .bl-keys span{display:grid;justify-items:center;gap:4px;font:900 17px/1 Nunito,sans-serif;white-space:nowrap}
 @container (max-width:81px){.bl-in{grid-template-columns:1fr;padding:12px 2px 0}.bl-keys .lv{display:none}}.bl-keys em{position:absolute;left:4px;top:3px;font:900 14px/1 Nunito,sans-serif;color:#e8bd72;z-index:1}
 @media(max-height:520px) and (orientation:landscape){.bl-board{width:min(56vw,calc((100dvh - 158px)*2),460px)}.bl-keys button{height:54px}.bl-keys .lv{height:42px}.bl-keys span{font-size:16px}}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.bl-board{width:min(100%,580px)}.bl-keys button{height:64px}}
 @media(prefers-reduced-motion:reduce){.bl-sf,.bl-flow.on,.bl-won .bl-prop{animation:none}}
 </style><div class="kt-wrap"><div class="bl-board"><svg viewBox="0 0 420 214" aria-hidden="true">${defs('bl')}<defs><linearGradient id="blwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#58efe0"/><stop offset=".5" stop-color="#1aa7b4"/><stop offset="1" stop-color="#145a92"/></linearGradient><linearGradient id="blhull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe7a4"/><stop offset=".16" stop-color="#eeb457"/><stop offset=".6" stop-color="#a9652a"/><stop offset="1" stop-color="#5d2f16"/></linearGradient></defs>
 <g class="bl-sub"><g class="bl-prop"><path d="M8 100q-14-24-4-30 10 6 8 30ZM8 140q-14 24-4 30 10-6 8-30Z" fill="url(#blbrass)" stroke="#4e2c12" stroke-width="1.500"/></g><path d="M4 112h26v16H4z" fill="url(#blcopper)" stroke="#4e2413"/>
 <path d="M160 32v-18q0-8 8-8h72q8 0 8 8v18" fill="url(#blred)" stroke="#4e1212" stroke-width="2"/><path d="M196 6V-6h14" fill="none" stroke="#4e2c12" stroke-width="9"/><path d="M196 6V-6h14" fill="none" stroke="#efc06a" stroke-width="5.500"/>
 <path d="M24 120Q24 24 110 22H330Q402 26 414 120 402 206 330 208H110Q24 206 24 120Z" fill="url(#blhull)" stroke="#4e2c12" stroke-width="2.500"/><path d="M44 74Q62 34 112 31H326Q366 33 386 60" fill="none" stroke="#fff6cf" stroke-width="4" opacity=".6" stroke-linecap="round"/>
 <path d="M34 120Q34 40 110 38H316Q380 40 380 120T316 194H110Q34 194 34 120Z" fill="#0a2c3a" stroke="#5a3214" stroke-width="3"/><path d="M34 120Q34 40 110 38H316Q380 40 380 120" fill="none" stroke="#0008" stroke-width="5"/>
 <circle cx="398" cy="112" r="9" fill="#8ffbe8" stroke="#6b3f18" stroke-width="3"/><circle class="bl-lamp" cx="398" cy="112" r="24" fill="url(#blglow)"/>
 ${Array.from({length:22},(_,i)=>`<circle cx="${58+i*14.500}" cy="${201}" r="1.900" fill="#ffe7a6" stroke="#6b3f18" stroke-width=".6"/>`).join('')}
 <path d="${top}" fill="none" stroke="#4e2413" stroke-width="13"/><path d="${top}" fill="none" stroke="url(#blbrass)" stroke-width="10"/><path d="M${X(0)+14} ${TOP-42}H${X(4)-14}" stroke="#fff3c4" stroke-width="1.800" opacity=".85"/><path class="bl-flow back" data-flow="4" d="${top}" stroke="#a8fff4" stroke-width="5" stroke-dasharray="7 7"/><rect x="193" y="${TOP-48}" width="34" height="18" rx="5" fill="url(#blred)" stroke="#4e1212"/>${arrow(209,TOP-39,right?-1:1,.8)}
 ${[0,1,2,3,4].map(k=>`<clipPath id="blc${k}"><rect x="${X(k)-21}" y="${TOP-3}" width="42" height="${H+6}" rx="5"/></clipPath><g clip-path="url(#blc${k})">${tank(k)}</g>`).join('')}${[0,1,2,3].map(joint).join('')}${[0,1,2,3,4].map(front).join('')}
 <g font-family="Nunito,sans-serif" font-weight="900" font-size="15.500" text-anchor="middle" fill="#3b210d">${[0,1,2,3,4].map(k=>`<text x="${X(k)}" y="${TOP-4.600}">${'ABCDE'[k]}</text>`).join('')}</g></g></svg>
 <div class="bl-keys">${pumps.map((p,k)=>`<button data-k="${k}" aria-label="Lever ${k+1}: ${p.n} from tank ${'ABCDE'[p.from]} to tank ${'ABCDE'[p.to]}"><em>${k+1}</em><i class="bl-in"><svg class="lv" viewBox="0 0 24 54" aria-hidden="true"><path d="M9 14h6v30H9z" fill="url(#blsteel)" stroke="#23343f"/><circle cx="12" cy="10" r="8.500" fill="url(#blred)" stroke="#4e1212"/><ellipse cx="9.500" cy="7" rx="3" ry="2" fill="#fff" opacity=".6"/><rect x="2" y="42" width="20" height="10" rx="4" fill="url(#blbrass)" stroke="#4e2c12"/></svg><span>${'ABCDE'[p.from]}→${'ABCDE'[p.to]}${bucket(p.n)}</span></i></button>`).join('')}</div></div>
 <div class="kt-side"><p>Each lever pumps its buckets <strong>the way of the arrow</strong>. Fill every tank exactly to the <b>gold line</b>.</p><span class="kt-say" role="status"></span><div class="kt-row"><button class="kt-btn" data-undo aria-label="Undo">${ui.undo}Undo</button><button class="kt-btn" data-reset aria-label="Reset">${ui.reset}</button></div></div></div>`
 const $=q=>root.querySelector(q),say=$('.kt-say'),sub=$('.bl-sub'),board=$('.bl-board')
 const paint=()=>{
  lv.forEach((v,k)=>{$(`[data-w="${k}"]`).style.transform=`translateY(${H-v*H/CAP}px)`;$(`[data-lv="${k}"]`).textContent=v;$(`[data-ok="${k}"]`).classList.toggle('on',v===AIM)})
  sub.style.transform=`rotate(${lv.reduce((s,v,k)=>s+(v-AIM)*(k-2),0)*.28}deg)`
  pumps.forEach((p,k)=>$(`[data-k="${k}"]`).classList.toggle('no',!can(p,lv)));$('[data-undo]').disabled=!past.length||done
  const n=lv.filter(v=>v===AIM).length;say.textContent=done?'Steady as she goes!':n===0?'The gold line is at '+AIM+'.':n+' of 5 tanks on the line'
 }
 const click=e=>{
  if(done)return
  if(e.target.closest('[data-reset]')){lv=[...start];past=[];paint();api.fx('paper');return}
  if(e.target.closest('[data-undo]')){if(past.length){lv=past.pop();paint();api.fx('click')}return}
  const b=e.target.closest('[data-k]');if(!b)return
  const k=+b.dataset.k,p=pumps[k]
  b.classList.add('pull');setTimeout(()=>b.classList.remove('pull'),190)
  if(!can(p,lv)){api.fx('error');say.textContent=lv[p.from]<p.n?'Tank '+'ABCDE'[p.from]+' has too little water for that.':'Tank '+'ABCDE'[p.to]+' has no room for that.';return}
  past.push([...lv]);lv[p.from]-=p.n;lv[p.to]+=p.n
  clearTimeout(timer);root.querySelectorAll('.bl-flow').forEach(f=>f.classList.toggle('on',+f.dataset.flow===k));timer=setTimeout(()=>root.querySelectorAll('.bl-flow').forEach(f=>f.classList.remove('on')),650)
  done=lv.every(v=>v===AIM);api.fx(done?'spark':'water');paint()
  if(done){board.classList.add('bl-won');api.solve()}
 }
 paint();root.addEventListener('click',click)
 return ()=>{clearTimeout(timer);root.removeEventListener('click',click)}
}
