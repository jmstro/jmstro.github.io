// Seat the sled team. Six dogs, three pairs, five rules, one answer.
import {rng,css,ui,defs,drag} from '../kit.js'
const DOGS=[
 {n:'Nanook',fur:'#6d7c91',dark:'#48566b',mask:'#fdf7ea',collar:'#d8413a',tag:'star'},
 {n:'Maple',fur:'#c9733a',dark:'#94502a',mask:'#fff1da',collar:'#2aa79a',tag:'leaf'},
 {n:'Pepper',fur:'#454957',dark:'#2b2e3a',mask:'#f6f1e6',collar:'#f0b83c',tag:'dot'},
 {n:'Juno',fur:'#f0dcb4',dark:'#cfb07c',mask:'#fffaf0',collar:'#3f74c4',tag:'moon'},
 {n:'Bramble',fur:'#8a5a3a',dark:'#5f3c26',mask:'#e6c79c',collar:'#57a55c',tag:'square'},
 {n:'Comet',fur:'#c3ccd8',dark:'#8e9aad',mask:'#ffffff',collar:'#8c5cc0',tag:'drop'}]
const PLACE=['front left','front right','middle left','middle right','back left','back right'],ROW=['front','middle','back']
// seat 0 1 / 2 3 / 4 5, front to back. An arrangement gives every dog its seat.
const perms=(()=>{const out=[],go=(a,l)=>{if(!l.length){out.push(a);return}l.forEach((v,i)=>go([...a,v],l.filter((_,j)=>j!==i)))};go([],[0,1,2,3,4,5]);return out})()
const row=s=>s>>1,side=s=>s&1
function pool(at){
 const F=[],add=(t,text,f)=>F.push({t,text,f}),n=i=>DOGS[i].n
 for(let a=0;a<6;a++){
  for(let q=0;q<3;q++)if(row(at[a])!==q)add('notrow',`${n(a)} will not run in the ${ROW[q]} pair.`,p=>row(p[a])!==q)
  add('side',`${n(a)} runs on the ${side(at[a])?'right':'left'}.`,p=>side(p[a])===side(at[a]))
  for(let b=0;b<6;b++){if(a===b)continue
   const A=at[a],B=at[b]
   if(a<b)row(A)===row(B)?add('beside',`${n(a)} runs beside ${n(b)}.`,p=>row(p[a])===row(p[b])):add('apart',`${n(a)} will not run beside ${n(b)}.`,p=>row(p[a])!==row(p[b]))
   if(row(A)<row(B))add('ahead',`${n(a)} runs somewhere ahead of ${n(b)}.`,p=>row(p[a])<row(p[b]))
   if(B-A===2)add('behind',`${n(b)} runs right behind ${n(a)}.`,p=>p[b]-p[a]===2)
   if(a<b)side(A)===side(B)?add('same',`${n(a)} and ${n(b)} run on the same side.`,p=>side(p[a])===side(p[b])):add('other',`${n(a)} and ${n(b)} run on different sides.`,p=>side(p[a])!==side(p[b]))
   if(a<b)for(let c=0;c<6;c++)if(c!==a&&c!==b&&row(at[c])<Math.min(row(A),row(B)))add('both',`${n(c)} runs ahead of both ${n(a)} and ${n(b)}.`,p=>row(p[c])<Math.min(row(p[a]),row(p[b])))
  }
 }
 return F.map(r=>{const m=new Uint32Array(23);perms.forEach((p,i)=>{if(r.f(p))m[i>>5]|=1<<(i&31)});return {...r,m}})
}
const pop=v=>{v-=v>>>1&0x55555555;v=(v&0x33333333)+(v>>>2&0x33333333);return Math.imul(v+(v>>>4)&0x0f0f0f0f,0x01010101)>>>24}
const left=(R,skip=-1)=>{let n=0;for(let w=0;w<23;w++){let v=0xffffffff;R.forEach((r,i)=>{if(i!==skip)v&=r.m[w]});if(w===22)v&=0xffff;n+=pop(v>>>0)}return n}
const LIMIT={notrow:1,side:1,beside:1,apart:2,ahead:1,behind:2,same:1,other:1,both:1}
function plan(seed){
 const r=rng(seed*61+7);let best=null
 for(let deal=0;deal<40;deal++){
  const at=r.shuffle([0,1,2,3,4,5]),P=pool(at)
  for(let tries=0;tries<30;tries++){
   // greedy: draw rules one by one, always keeping a good cutter among a few random ones
   const R=[],used={}
   while(R.length<5){
    const last=R.length===4,want=r.shuffle(P).filter(q=>(used[q.t]||0)<LIMIT[q.t]&&!R.includes(q)).slice(0,last?200:4+R.length*3)
    let pick=null,low=1e9;for(const q of want){const n=left([...R,q]);if(n<low){low=n;pick=q}}
    if(!pick)break;R.push(pick);used[pick.t]=(used[pick.t]||0)+1
   }
   if(R.length<5||left(R)!==1)continue
   if(R.some((_,i)=>left(R,i)===1))continue
   const all=new Set();R.forEach(q=>DOGS.forEach((d,i)=>q.text.includes(d.n)&&all.add(i)))
   if(all.size<5){best??={at,rules:R};continue}
   return {at,rules:r.shuffle(R),bench:r.shuffle([0,1,2,3,4,5])}
  }
 }
 return {...best,bench:[0,1,2,3,4,5]}
}
const cache={};const deal=seed=>cache[seed]??=plan(seed)
export const answer=seed=>deal(seed).at
export function hints(seed){
 const {at,rules}=deal(seed),order=[0,1,2,3,4,5].map(s=>at.indexOf(s)),tight=[...rules].sort((a,b)=>left([a])-left([b]))[0],d=order[0]
 return ['Two rules about the same dog work best together. Try a place for that dog, then see what the other rules say.',
  'This rule helps the most: “'+tight.text.slice(0,-1)+'”. And here is a gift: '+DOGS[d].n+' runs at the front on the left.',
  'Seat them like this. '+order.map((q,s)=>PLACE[s][0].toUpperCase()+PLACE[s].slice(1)+': '+DOGS[q].n).join('. ')+'.']
}
const tagArt={star:'<path d="M0-6 1.8-1.8 6-1.6 2.6 1.2 3.8 5.5 0 3-3.8 5.5-2.6 1.2-6-1.6-1.8-1.8Z"/>',leaf:'<path d="M0-6Q6 0 0 6-6 0 0-6Z"/>',dot:'<circle r="4.8"/>',moon:'<path d="M2-6A6 6 0 1 0 2 6 7 7 0 0 1 2-6Z"/>',square:'<rect x="-4.5" y="-4.5" width="9" height="9" rx="1.5"/>',drop:'<path d="M0-7Q6 1 0 6-6 1 0-7Z"/>'}
// a husky's face, each dog with its own coat
function face(i,cls=''){
 const d=DOGS[i],f=`url(#sd${i}f)`,floppy=d.n==='Bramble'
 const ear=s=>floppy&&s>0?`<path d="M16-27Q38-40 40-16 36-8 28-12Z" fill="${d.dark}" stroke="#2a1c14" stroke-width="1.6" stroke-linejoin="round"/>`:`<path d="M${s*9}-28Q${s*20}-46 ${s*27}-49 ${s*35}-32 ${s*31}-10Z" fill="${f}" stroke="#2a1c14" stroke-width="1.6" stroke-linejoin="round"/><path d="M${s*16}-27Q${s*22}-38 ${s*26}-41 ${s*30}-30 ${s*27}-18Z" fill="#eea795"/>`
 const extra={Nanook:'<path d="M0-34 4-18 0-8-4-18Z" fill="#48566b"/>',Maple:'<path d="M-3-34H3L2-14H-2Z" fill="#fff1da"/>',Pepper:'<path d="M-4-34Q0-26 4-34L2.5-10H-2.500Z" fill="#f6f1e6"/><circle cx="-19" cy="-18" r="2.2" fill="#f6f1e6"/><circle cx="-24" cy="-13" r="1.6" fill="#f6f1e6"/><circle cx="20" cy="-17" r="2" fill="#f6f1e6"/>',Juno:'<ellipse cx="13" cy="-6" rx="10" ry="9" fill="#cfa26a"/>',Bramble:'<path d="M-30-4Q-20-16-9-9M9-9Q20-16 30-4" stroke="#5f3c26" stroke-width="3" fill="none" stroke-linecap="round"/>',Comet:'<path d="M0-31 2.2-25 8.5-25 3.5-21 5.3-15 0-18.5-5.3-15-3.5-21-8.5-25-2.2-25Z" fill="#5d6a80"/>'}[d.n]
 return `<svg viewBox="-46 -52 92 98" class="${cls}" aria-hidden="true"><defs><linearGradient id="sd${i}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${d.fur}"/><stop offset="1" stop-color="${d.dark}"/></linearGradient></defs>
 <path d="M-24 22Q0 38 24 22L30 42Q0 52-30 42Z" fill="${f}" stroke="#2a1c14" stroke-width="1.6"/><path d="M-26 27Q0 43 26 27L28 35Q0 51-28 35Z" fill="${d.collar}" stroke="#2a1c14" stroke-width="1.4"/><path d="M-23 30Q0 44 23 30" stroke="#fff" stroke-width="1.6" opacity=".45" fill="none"/>
 ${ear(-1)}${ear(1)}
 <path d="M0-38C24-38 37-20 36-2 42 4 38 14 30 16 22 28 10 31 0 31S-22 28-30 16C-38 14-42 4-36-2-37-20-24-38 0-38Z" fill="${f}" stroke="#2a1c14" stroke-width="1.7"/>
 <path d="M-34 2C-28-8-24-16-13-15-6-14-4-6 0-4 4-6 6-14 13-15 24-16 28-8 34 2 36 10 32 14 28 14 20 26 10 29 0 29S-20 26-28 14C-32 14-36 10-34 2Z" fill="${d.mask}"/>${extra}
 <path d="M-20-12q5-4 9-1M11-13q5-3 9 1" stroke="${d.dark}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
 <g><ellipse cx="-14" cy="-3" rx="4.6" ry="5.4" fill="#1c2434"/><ellipse cx="14" cy="-3" rx="4.6" ry="5.4" fill="#1c2434"/><circle cx="-14" cy="-3" r="3.4" fill="${i%2?'#7a4a1f':'#3f8fd0'}"/><circle cx="14" cy="-3" r="3.4" fill="${i===2?'#7a4a1f':i%2?'#7a4a1f':'#3f8fd0'}"/><circle cx="-14" cy="-3" r="2" fill="#0a0f18"/><circle cx="14" cy="-3" r="2" fill="#0a0f18"/><circle cx="-15.5" cy="-5" r="1.5" fill="#fff"/><circle cx="12.5" cy="-5" r="1.5" fill="#fff"/></g>
 <path d="M-7 6Q0 2 7 6 7 12 0 14-7 12-7 6Z" fill="#20222b"/><path d="M-3.5 6.500Q0 5 3 6.5" stroke="#fff" stroke-width="1.4" opacity=".6" fill="none" stroke-linecap="round"/><path d="M0 14V18M-9 18Q-4 23 0 18 4 23 9 18" stroke="#2a1c14" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M-3.5 21.500Q0 30 3.5 21.5" fill="#ec7f86" stroke="#2a1c14" stroke-width="1"/>
 <g transform="translate(0 40)" fill="#ffe08a" stroke="#6b3f17" stroke-width="1.2">${tagArt[d.tag]}</g></svg>`
}
export function mount(root,api){
 const {rules,bench}=deal(api.seed);let seat=Array(6).fill(-1),held=-1,done=false,timer,ghost=null
 root.innerHTML=`<style>${css}
 .sd-wrap{gap:clamp(12px,2vw,26px)}
 .sd-field{position:relative;flex:none;display:grid;grid-template-columns:auto auto;gap:10px;padding:10px}
 .sd-snow{position:relative;border-radius:11px;background:radial-gradient(ellipse at 50% 10%,#ffffff,#d5e8f8 60%,#a9cbe8);box-shadow:inset 0 0 0 2px #fff,inset 0 0 22px #5f94c266;padding:6px 8px 4px;width:calc(var(--u)*3.75);overflow:hidden}
 .sd-snow>svg{position:absolute;inset:0;width:100%;height:100%}
 .sd-row{position:relative;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;justify-items:center;height:calc(var(--u)*1.1)}
 .sd-row em{font:800 13.5px Nunito,sans-serif;color:#245078;background:#ffffffd0;border-radius:9px;padding:1px 6px}
 .sd-seat{position:relative;width:var(--u);height:var(--u);border-radius:50%;padding:0;border:2.5px dashed #5b8cb8;background:#ffffff7a;box-shadow:inset 0 3px 8px #4b7ea844;display:grid;place-items:center;touch-action:none}
 .sd-seat.full{border-style:solid;border-color:#c9843a;background:radial-gradient(circle,#fff,#dcebf8)}.sd-ready .sd-seat:not(.full){border-color:#e08a2e;background:#fff3d0}
 .sd-seat svg,.sd-dog svg,.sd-ghost svg{width:96%;height:96%;display:block;pointer-events:none}
 .sd-seat svg{animation:sdIn .25s}@keyframes sdIn{from{transform:scale(.7)}}
 .sd-sled{position:relative;height:calc(var(--u)*.72)}.sd-sled svg{position:absolute;left:50%;top:0;height:120%;transform:translateX(-50%)}
 .sd-bench{display:grid;grid-template-columns:auto auto;gap:4px 5px;align-content:space-between;padding:6px 6px 5px;border-radius:11px;background:linear-gradient(90deg,#7b4a28,#5b331b 50%,#7b4a28);box-shadow:inset 0 0 0 2px #35190a,inset 0 0 14px #1b0b04}
 .sd-dog{width:calc(var(--u)*1.08);padding:0;border-radius:11px;border:2px solid #e2b36a;background:linear-gradient(#fdf0cf,#e8cb94);display:grid;justify-items:center;touch-action:none;transition:transform .15s,opacity .2s}
 .sd-dog svg{width:calc(var(--u)*.88);height:calc(var(--u)*.88)}
 .sd-dog b{font:800 13.5px/1.15 Nunito,sans-serif;color:#4a2a10;padding-bottom:2px}
 .sd-dog.held{transform:scale(1.08);border-color:#fff;box-shadow:0 0 0 3px #4fe6d4,0 0 14px #4fe6d4}.sd-dog.away{opacity:.32}
 .sd-ghost{position:fixed;z-index:60;width:74px;height:74px;pointer-events:none;transform:translate(-50%,-62%);filter:drop-shadow(0 8px 8px #0008)}
 .sd-rules{margin:0;padding:8px 12px;list-style:none;width:100%;background:linear-gradient(110deg,#f8eac6,#e0c48d);color:#3b2413;border-radius:9px;text-align:left;box-shadow:0 4px 10px #0007,inset 0 0 18px #a4752f55}
 .sd-rules li{display:grid;grid-template-columns:22px 1fr;gap:7px;align-items:center;font:700 15.5px/1.2 Nunito,sans-serif;min-height:34px;border-bottom:1px dashed #a4752f66}.sd-rules li:last-child{border:0}
 .sd-rules i{width:20px;height:20px;border-radius:50%;border:2px solid #8a5a2a;display:grid;place-items:center;font:900 13px Nunito,sans-serif;color:#fff}.sd-rules .yes i{background:#2f8f57;border-color:#1f6a3e}.sd-rules .no i{background:#c63d2e;border-color:#8c2a1e}.sd-rules .no{color:#9b2417}
 .sd-side{max-width:300px;gap:10px}.sd-won .sd-field{box-shadow:0 0 0 3px #62ebda,0 0 34px #4dffc088,0 6px 14px #010d18b0}
 .sd-wrap{--u:min(84px,10vh)}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.sd-wrap{--u:min(13.2vw,8.6vh,100px)}.sd-side{max-width:430px;width:100%}}
 @media(max-height:520px) and (orientation:landscape){.sd-wrap{--u:min(60px,calc((100dvh - 158px)/4.1));gap:12px}.sd-field{padding:6px;gap:6px}.sd-side{max-width:min(42vw,312px);gap:6px}.sd-side p{font-size:14.5px}.sd-rules{padding:4px 9px}.sd-rules li{font-size:14.5px;min-height:30px;line-height:1.14}.sd-side .kt-say{min-height:0}.sd-side .kt-btn{min-height:38px}.sd-foot{flex-wrap:nowrap;align-items:center}.sd-snow{padding:2px 6px 0}}
 @media(max-width:700px) and (max-height:520px) and (orientation:landscape){.sd-side{max-width:262px}.sd-wrap{--u:min(54px,calc((100dvh - 150px)/4.1))}.sd-rules li{grid-template-columns:20px 1fr;gap:5px}}
 @media(prefers-reduced-motion:reduce){.sd-seat svg{animation:none}}
 </style><div class="kt-wrap sd-wrap"><div class="kt-panel sd-field"><div class="sd-bench">${bench.map(i=>`<button class="sd-dog" data-dog="${i}" aria-label="${DOGS[i].n}">${face(i)}<b>${DOGS[i].n}</b></button>`).join('')}</div>
 <div class="sd-snow"><svg viewBox="0 0 100 130" preserveAspectRatio="none" aria-hidden="true"><path d="M43 130Q46 70 45 0M57 130Q54 70 55 0" stroke="#8fb6d6" stroke-width="1.6" fill="none" opacity=".7"/><path d="M50 118V4" stroke="#8a5a2a" stroke-width="1.8"/><path d="M50 26 27 18M50 26 73 18M50 62 27 54M50 62 73 54M50 97 27 89M50 97 73 89" stroke="#b5432f" stroke-width="1.5"/></svg>
 ${ROW.map((n,q)=>`<div class="sd-row"><button class="sd-seat" data-seat="${q*2}"></button><em>${n[0].toUpperCase()+n.slice(1)}</em><button class="sd-seat" data-seat="${q*2+1}"></button></div>`).join('')}
 <div class="sd-sled"><svg viewBox="0 0 120 74" aria-hidden="true">${defs('sd')}<path d="M36 74V26Q36 8 50 6M84 74V26Q84 8 70 6" fill="none" stroke="#4a2410" stroke-width="7" stroke-linecap="round"/><path d="M36 74V26Q36 8 50 6M84 74V26Q84 8 70 6" fill="none" stroke="#c4824a" stroke-width="4" stroke-linecap="round"/><path d="M46 6H74" stroke="#4a2410" stroke-width="6" stroke-linecap="round"/><rect x="40" y="20" width="40" height="54" rx="6" fill="url(#sdwood)" stroke="#331707" stroke-width="2"/><rect x="43" y="25" width="34" height="49" rx="7" fill="url(#sdred)" stroke="#5a1216" stroke-width="1.6"/><path d="M43 38H77M43 50H77" stroke="#ffe08a" stroke-width="3.5"/><path d="M60 6V20" stroke="#8a5a2a" stroke-width="3"/></svg></div></div></div>
 <div class="kt-side sd-side"><p>Seat the six dogs so that all <strong>five rules</strong> come true. The front is at the top.</p><ol class="sd-rules">${rules.map(q=>`<li><i></i><span>${q.text}</span></li>`).join('')}</ol><div class="kt-row sd-foot"><button class="kt-btn" data-reset="1">${ui.reset}Reset</button><span class="kt-say" role="status"></span></div></div></div>`
 const wrap=root.querySelector('.sd-wrap'),seats=[...root.querySelectorAll('.sd-seat')],dogs=[...root.querySelectorAll('.sd-dog')],say=root.querySelector('.kt-say'),lis=[...root.querySelectorAll('.sd-rules li')]
 const drawn=Array(6).fill(-1)
 function paint(){
  seats.forEach((b,s)=>{const d=seat[s];if(drawn[s]!==d){drawn[s]=d;b.innerHTML=d<0?'':face(d)}b.classList.toggle('full',d>=0);b.setAttribute('aria-label',PLACE[s]+(d<0?', empty':', '+DOGS[d].n))})
  dogs.forEach(b=>{const d=+b.dataset.dog;b.classList.toggle('away',seat.includes(d));b.classList.toggle('held',held===d);b.setAttribute('aria-pressed',held===d)})
  wrap.classList.toggle('sd-ready',held>=0)
  const full=!seat.includes(-1),at=DOGS.map((_,d)=>seat.indexOf(d));let ok=full
  lis.forEach((li,i)=>{const y=full&&rules[i].f(at);if(!y)ok=false;li.className=full?(y?'yes':'no'):'';li.querySelector('i').textContent=full?(y?'✓':'✗'):''})
  if(full&&!done){
   if(ok){done=true;wrap.classList.add('sd-won');say.textContent='Mush! The team is ready.';api.fx('spark');timer=setTimeout(()=>api.solve(),450)}
   else{const n=lis.filter(l=>l.className==='no').length;say.textContent=n===1?'One rule is not true yet.':n+' rules are not true yet.';api.fx('error')}
  }else if(!full)say.textContent=''
 }
 // put dog d on seat s; whoever sat there takes the dog's old place
 function put(d,s){
  const from=seat.indexOf(d),other=seat[s];if(from===s){held=-1;paint();return}
  if(from>=0)seat[from]=other;seat[s]=d;held=-1;api.fx('clink');paint()
 }
 const tapDog=d=>{if(held===d){held=-1}else held=d;api.fx('tap');paint()}
 const tapSeat=s=>{const d=seat[s];if(held>=0){put(held,s);return}if(d>=0){held=d;api.fx('tap');paint()}}
 const grab=(el,who)=>{
  let sx,sy,ox,oy,moved,d
  return drag(el,{start(x,y,e){if(done)return false;d=who();if(d<0&&held<0)return false;sx=e.clientX;sy=e.clientY;moved=false},
   move(x,y,e){if(d<0||!moved&&Math.hypot(e.clientX-sx,e.clientY-sy)<9)return;if(!moved){moved=true;held=d;paint();ghost=document.createElement('div');ghost.className='sd-ghost';ghost.innerHTML=face(d);ghost.style.left=ghost.style.top='0px';wrap.append(ghost);const o=ghost.getBoundingClientRect();ox=o.left+o.width/2;oy=o.top+o.height*.62}
    ghost.style.left=e.clientX-ox+'px';ghost.style.top=e.clientY-oy+'px'},
   end(x,y,e){
    if(!moved){el.dataset.seat!==undefined?tapSeat(+el.dataset.seat):tapDog(d);return}
    ghost?.remove();ghost=null
    const s=seats.findIndex(b=>{const r=b.getBoundingClientRect();return Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)<r.width*.72})
    if(s>=0)put(d,s);else{const f=seat.indexOf(d);if(f>=0){seat[f]=-1;api.fx('paper')}held=-1;paint()}
   }})
 }
 const offs=[...dogs.map(b=>grab(b,()=>+b.dataset.dog)),...seats.map((b,s)=>grab(b,()=>seat[s]))]
 // keyboard and reset
 const press=e=>{const b=e.target.closest('[data-reset]');if(b&&!done){seat=Array(6).fill(-1);held=-1;api.fx('gear');paint()}}
 const keyed=e=>{if(e.key!=='Enter'&&e.key!==' '||done)return;const b=e.target.closest('[data-dog],[data-seat]');if(!b)return;e.preventDefault();b.dataset.dog!==undefined?tapDog(+b.dataset.dog):tapSeat(+b.dataset.seat)}
 root.addEventListener('click',press);root.addEventListener('keydown',keyed);paint()
 return ()=>{clearTimeout(timer);ghost?.remove();offs.forEach(f=>f());root.removeEventListener('click',press);root.removeEventListener('keydown',keyed)}
}
