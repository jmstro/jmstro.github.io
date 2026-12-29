// Find the shy sea creatures on the sonar. Every number counts the creatures in the squares around it.
import {rng,css,ui} from '../kit.js'
const S=6,ALL=S*S,TOTAL=7
const near=Array.from({length:ALL},(_,i)=>{const o=[],x=i%S,y=i/S|0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const p=x+a,q=y+b;if((a||b)&&p>=0&&q>=0&&p<S&&q<S)o.push(q*S+p)}return o})
// Plain reasoning only: a number is used up, or it needs every blank square it has left. If this finishes the board there is one answer and no guessing.
function deduce(nums){
 const st=nums.map(v=>v===null?-1:0),steps=[]
 for(let go=true;go;){
  go=false
  for(let i=0;i<ALL;i++){
   if(nums[i]===null)continue
   const u=near[i].filter(j=>st[j]<0);if(!u.length)continue
   const left=nums[i]-near[i].filter(j=>st[j]===1).length
   if(left===0||left===u.length){const v=left?1:0;for(const j of u)st[j]=v;steps.push([i,u,v]);go=true}
  }
  if(!go){
   const u=[];let have=0;st.forEach((v,j)=>{if(v<0)u.push(j);else have+=v})
   if(u.length&&(TOTAL===have||TOTAL-have===u.length)){const v=TOTAL===have?0:1;for(const j of u)st[j]=v;steps.push([-1,u,v]);go=true}
  }
 }
 return {done:!st.includes(-1),steps}
}
const memo=new Map()
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*53+11);let nums,hide
 for(;;){
  hide=r.shuffle([...Array(ALL).keys()]).slice(0,TOTAL).sort((a,b)=>a-b);const is=new Set(hide)
  if(hide.some(i=>near[i].filter(j=>is.has(j)).length>2))continue
  nums=Array.from({length:ALL},(_,i)=>is.has(i)?null:near[i].filter(j=>is.has(j)).length)
  if(nums.filter(v=>v===0).length>13)continue
  const zero=i=>nums[i]===0?0:1
  for(const i of r.shuffle([...Array(ALL).keys()]).sort((a,b)=>zero(a)-zero(b))){if(nums[i]===null)continue;const v=nums[i];nums[i]=null;if(!deduce(nums).done)nums[i]=v}
  const n=nums.filter(v=>v!==null).length;if(n>=9&&n<=15&&deduce(nums).steps.length>6)break
 }
 const p={nums,hide,kinds:r.shuffle([0,1,2,3,4,5,6])};memo.set(seed,p);return p
}
const place=i=>'row '+((i/S|0)+1)+', square '+(i%S+1)
export const answer=seed=>plan(seed).hide
export function hints(seed){
 const {nums,hide}=plan(seed),{steps}=deduce(nums),a=steps[0],b=steps.find(s=>s[2]===1),n=['no','one','two','three','four','five','six','seven']
 const rows=Array.from({length:S},(_,y)=>[y+1,hide.filter(i=>(i/S|0)===y).map(i=>i%S+1)]).filter(q=>q[1].length)
 return ['A number tells how many creatures hide in the squares that touch it, corners too. Start with a number that has only just enough blank squares around it.',
  (a[2]?'Look at the '+nums[a[0]]+' in '+place(a[0])+'. Only '+n[a[1].length]+' blank '+(a[1].length>1?'squares touch':'square touches')+' it, so '+(a[1].length>1?'each one hides a creature.':'a creature hides there.'):'Nothing hides around the '+nums[a[0]]+' in '+place(a[0])+'. Tap those squares twice to cross them off. Then mark '+place(b[1][0])+'.')+' Count rows from the top and squares from the left.',
  'Reset first. Count rows from the top and squares from the left, then mark: '+rows.map(([y,x])=>'row '+y+', '+(x.length>1?'squares ':'square ')+(x.length>1?x.slice(0,-1).join(', ')+' and '+x.at(-1):x[0])).join('; ')+'.']
}
// the creatures, drawn on a 48 x 48 square
const eye=(x,y,r=2.4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x+.5}" cy="${y+.3}" r="${r*.55}" fill="#11222c"/>`
const beasts=[
 ['an octopus',`<path d="M24 6c-9 0-13 7-12 14 .5 4 3 6 2 10s-7 3-8 7c3 3 9 1 11-3 0 4-3 6-1 9 4 0 6-4 6-8h4c0 4 2 8 6 8 2-3-1-5-1-9 2 4 8 6 11 3-1-4-7-3-8-7s1.500-6 2-10C37 13 33 6 24 6Z" fill="#ff8d6b" stroke="#8e2f2a" stroke-width="1.6"/><path d="M16 13q4-5 9-4" stroke="#ffd9c4" stroke-width="2.400" fill="none" stroke-linecap="round"/>${eye(19.500,20,3)}${eye(28.500,20,3)}`],
 ['a turtle',`<path d="M9 17q-6-7-1-10 7 1 10 7M9 32q-6 6-1 9 7-1 10-7M33 15q6-6 9-2 0 6-6 8M33 33q6 6 9 2 0-6-6-8" fill="#6fd08c" stroke="#1d5b45" stroke-width="1.600"/><ellipse cx="41" cy="24" rx="6" ry="5" fill="#8be39f" stroke="#1d5b45" stroke-width="1.600"/><ellipse cx="22" cy="24" rx="15" ry="12.500" fill="#c98b3e" stroke="#5c3414" stroke-width="1.800"/><path d="M22 12v24M9 20l13 4 13-4M9 29l13-5 13 5" stroke="#5c3414" stroke-width="1.400" fill="none"/><path d="M12 17q5-4 11-4" stroke="#ffe0a4" stroke-width="2" fill="none" stroke-linecap="round"/>${eye(42.500,22,1.800)}`],
 ['a seahorse',`<path d="M31 9c-6-5-15-2-15 6 0 3-6 3-8 5l1 3c4 1 8 0 10-1 2 5-4 9-3 15 1 7 11 9 14 3 2-4-2-8-6-6 1 2 3 3 1 5-3 1-5-2-4-5 2-5 10-7 11-15 .5-4-3-6-1-10Z" fill="#ffcf5d" stroke="#8a5313" stroke-width="1.600"/><path d="M32 18l5-1-3 4 4 2-5 1" fill="#ff9d4c" stroke="#8a5313" stroke-width="1.200"/><path d="M22 27q4 1 6-1M20 31q4 2 7 0" stroke="#8a5313" stroke-width="1.300" fill="none"/>${eye(23,12.500,2.500)}`],
 ['a crab',`<path d="M13 28l-8 3M13 32l-6 6M35 28l8 3M35 32l6 6M16 35l-3 6M32 35l3 6" stroke="#8f2624" stroke-width="2.800" stroke-linecap="round"/><path d="M12 24Q3 21 6 11q3-5 8-3l-4 6 6-1q1 7-4 11ZM36 24q9-3 6-13-3-5-8-3l4 6-6-1q-1 7 4 11Z" fill="#ff6f5e" stroke="#8f2624" stroke-width="1.600"/><ellipse cx="24" cy="29" rx="14" ry="9" fill="#ff6f5e" stroke="#8f2624" stroke-width="1.700"/><path d="M15 26q4-4 9-4" stroke="#ffc6b2" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M20 21v-5M28 21v-5" stroke="#8f2624" stroke-width="2"/>${eye(20,15,3)}${eye(28,15,3)}`],
 ['a ray',`<path d="M24 8C14 9 8 18 3 27c7 0 11 2 15 6 2 2 4 3 6 3s4-1 6-3c4-4 8-6 15-6C40 18 34 9 24 8Z" fill="#7f9bff" stroke="#28357e" stroke-width="1.700"/><path d="M24 36q1 6-4 9" stroke="#28357e" stroke-width="2.200" fill="none" stroke-linecap="round"/><circle cx="15" cy="23" r="1.800" fill="#d8e2ff"/><circle cx="33" cy="23" r="1.800" fill="#d8e2ff"/><circle cx="24" cy="27" r="2.200" fill="#d8e2ff"/>${eye(20,15,2.300)}${eye(28,15,2.300)}`],
 ['a jellyfish',`<path d="M14 25q-3 8 1 17M20 26q3 8 0 18M28 26q-3 8 1 17M34 25q4 8 0 16" stroke="#ffaef0" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M7 25C7 11 15 5 24 5s17 6 17 20q-4 4-8.500 0-4 4-8.500 0-4.500 4-8.500 0Q11 29 7 25Z" fill="#c987ff" stroke="#5a2a92" stroke-width="1.700"/><path d="M13 17q3-7 10-8" stroke="#f3dcff" stroke-width="2.500" fill="none" stroke-linecap="round"/>${eye(20,20,2.300)}${eye(28,20,2.300)}`],
 ['a little whale',`<path d="M4 24c0-9 9-13 18-12 8 1 11 7 17 7 1-4 0-7-3-10 5 0 7 2 8 5 2-1 3-1 4 0-1 5-4 7-6 8-2 10-10 16-20 16C11 38 4 33 4 24Z" fill="#59b7e8" stroke="#154a72" stroke-width="1.700"/><path d="M5 27c3 6 10 10 17 10 4 0 7-1 10-3-9 1-19-1-27-7Z" fill="#e8f8ff"/><path d="M16 8q-1-5-5-5M16 8q1-5 5-5" stroke="#bff3ff" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M11 27q3 2 6 1" stroke="#154a72" stroke-width="1.500" fill="none"/>${eye(14,22,2.300)}`]]
const beast=k=>`<svg class="sn-beast" viewBox="0 0 48 48" aria-hidden="true">${beasts[k][1]}</svg>`
const blip='<svg class="sn-blip" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="none" stroke="#aefff0" stroke-width="1.500" opacity=".45"/><circle cx="24" cy="24" r="14.500" fill="#5dffd8" opacity=".25"/><path d="M8 24q12-14 24-3l8-7v20l-8-7q-12 11-24-3Z" fill="#eafff6" stroke="#0a5a52" stroke-width="1.500" stroke-linejoin="round"/><circle cx="16" cy="22.500" r="2" fill="#0a3d3a"/></svg>'
const cross='<svg class="sn-x" viewBox="0 0 48 48" aria-hidden="true"><path d="M17 17l14 14M31 17L17 31" stroke="#7fd8c8" stroke-width="3.500" stroke-linecap="round" opacity=".75"/></svg>'
export function mount(root,api){
 const {nums,hide,kinds}=plan(api.seed),st=Array(ALL).fill(0);let done=false
 root.innerHTML=`<style>${css}
 .sn-scr{width:100%;height:100%;border-radius:12px;background:radial-gradient(circle at 50% 50%,#128a7c,#075048 55%,#032a2c);box-shadow:inset 0 0 22px #00151a,inset 0 2px 8px #000a}
 .sn-scr>svg{position:absolute;inset:0;width:100%;height:100%}
 .sn-sweep{position:absolute;inset:-22%;border-radius:50%;background:conic-gradient(from 0deg,#7dffdf00 0 292deg,#7dffdf14 310deg,#8dffe6a0 359deg,#7dffdf00);animation:snTurn 7s linear infinite;pointer-events:none}
 @keyframes snTurn{to{transform:rotate(1turn)}}
 .sn-grid{position:absolute;inset:3px;display:grid;grid-template:repeat(6,1fr)/repeat(6,1fr);gap:2px}
 .sn-grid button,.sn-grid i{display:grid;place-items:center;min-width:0;min-height:0;padding:0;margin:0;border-radius:7px;font:700 clamp(18px,3.1vh,27px)/1 var(--serif,Lora),serif}
 .sn-grid button{border:1px solid #6df5d938;background:#02302c3d;cursor:pointer;color:#dffff5;position:relative}
 .sn-grid button:focus-visible{outline:3px solid #ffe1a1;outline-offset:-3px;z-index:2}
 .sn-grid button:active{background:#6fffe03d}
 .sn-grid i{font-style:normal;color:#fff3cd;position:relative;border:1px solid #d9b26a;background:radial-gradient(ellipse at 50% 0,#33707a,#123b48 78%);box-shadow:inset 0 1px #ffffff52,0 2px 4px #0008;text-shadow:0 2px 2px #0009;transition:background .2s,color .2s,opacity .2s}
 .sn-grid i.ok{background:radial-gradient(ellipse at 50% 0,#1a6d64,#0b4744 78%);border-color:#4fc9b2;color:#9ff5dc}
 .sn-grid i.ok:after{content:'';position:absolute;right:9%;top:9%;width:20%;aspect-ratio:1;max-width:9px;border-radius:50%;background:#7dffd8;box-shadow:0 0 6px #7dffd8}
 .sn-grid i.over{background:radial-gradient(ellipse at 50% 0,#b8493e,#6b1b1c 78%);border-color:#ffb19a;color:#fff}
 .sn-grid i.over:after{content:'!';position:absolute;right:7%;top:3%;font:900 14px/1 Nunito,sans-serif;color:#ffe6a8}
 .sn-grid svg{width:88%;height:88%;grid-area:1/1}
 .sn-blip{animation:snPing .3s ease-out}@keyframes snPing{from{transform:scale(.3);opacity:0}}
 .sn-beast{animation:snPop .5s cubic-bezier(.3,1.6,.5,1) both;filter:drop-shadow(0 0 7px #b7fff0) drop-shadow(0 2px 2px #0009)}@keyframes snPop{from{transform:scale(0) rotate(-40deg)}}
 .sn-won .sn-grid button{border-color:#6df5d918}.sn-won .sn-scr{background:radial-gradient(circle at 50% 50%,#2bc4ad,#0b7568 55%,#054245);transition:background .5s}
 .sn-count{display:flex;gap:7px;justify-content:center}.sn-count i{width:17px;height:17px;border-radius:50%;border:2px solid #c99b56;background:#04222a;transition:.2s}.sn-count i.on{background:radial-gradient(circle at 35% 30%,#fff,#6dffdc 45%,#1a9c86);box-shadow:0 0 9px #5dffd8}
 @media(prefers-reduced-motion:reduce){.sn-sweep{animation:none;opacity:.5}.sn-blip,.sn-beast{animation:none}}
 </style><div class="kt-wrap"><div class="kt-square kt-panel sn-board"><div class="kt-well sn-scr">
 <svg viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="#8dffe4" stroke-opacity=".26"><circle cx="100" cy="100" r="32"/><circle cx="100" cy="100" r="64"/><circle cx="100" cy="100" r="96"/><path d="M100 0v200M0 100h200M29 29l142 142M171 29L29 171" stroke-opacity=".15"/></g></svg><div class="sn-sweep"></div>
 <div class="sn-grid">${nums.map((v,i)=>v===null?`<button data-i="${i}" aria-label="Row ${(i/S|0)+1}, square ${i%S+1}"></button>`:`<i data-n="${i}">${v}</i>`).join('')}</div></div></div>
 <div class="kt-side"><p>Each number counts the creatures in the <strong>squares around it</strong>, corners too. Find all <b>${TOTAL}</b>.</p><div class="sn-count" aria-hidden="true">${'<i></i>'.repeat(TOTAL)}</div><span class="kt-say" role="status"></span><div class="kt-row"><button class="kt-btn" data-reset>${ui.reset}Reset</button></div></div></div>`
 const cells=[...root.querySelectorAll('[data-i]')],say=root.querySelector('.kt-say'),dots=[...root.querySelectorAll('.sn-count i')],board=root.querySelector('.sn-board')
 const idle='Tap once to mark. Tap twice for empty water.'
 const paint=only=>{
  for(const b of cells){const i=+b.dataset.i;if(only!==undefined&&only!==i)continue;b.innerHTML=st[i]===1?blip:st[i]===2?cross:'';b.setAttribute('aria-label','Row '+((i/S|0)+1)+', square '+(i%S+1)+(st[i]===1?', creature':st[i]===2?', empty water':''))}
  const n=st.filter(v=>v===1).length;dots.forEach((d,i)=>d.classList.toggle('on',i<n));let right=0,over=0,all=0
  root.querySelectorAll('[data-n]').forEach(e=>{const i=+e.dataset.n,c=near[i].filter(j=>st[j]===1).length;all++;if(c===nums[i])right++;if(c>nums[i])over++;e.className=c>nums[i]?'over':c===nums[i]&&(c>0||n>0)?'ok':''})
  say.textContent=!n&&!st.includes(2)?idle:over?'Too many near a red number.':n>TOTAL?'There are only '+TOTAL+' creatures.':n===TOTAL&&right<all?'Some numbers do not fit yet.':n+' of '+TOTAL+' marked'
  return n===TOTAL&&right===all
 }
 const click=e=>{
  if(done)return
  if(e.target.closest('[data-reset]')){st.fill(0);api.fx('paper');paint();return}
  const b=e.target.closest('[data-i]');if(!b)return
  const i=+b.dataset.i;st[i]=(st[i]+1)%3;api.fx(st[i]===1?'ping':'tap')
  if(paint(i)){
   done=true;board.classList.add('sn-won');hide.forEach((h,k)=>{const c=cells.find(q=>+q.dataset.i===h);c.innerHTML=beast(kinds[k]);c.firstChild.style.animationDelay=k*70+'ms';c.setAttribute('aria-label',beasts[kinds[k]][0])})
   say.textContent='There you all are!';api.fx('spark');api.solve()
  }
 }
 paint();root.addEventListener('click',click)
 return ()=>root.removeEventListener('click',click)
}
