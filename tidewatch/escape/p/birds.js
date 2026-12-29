// Five singers, five cages, five facts. Names and songs both count, so listen first.
import {rng,drag,css,ui,defs} from '../kit.js'
const names=['Ruby','Sunny','Fern','Misty','Plum']
const songs=[['climbing song',[0,2,3,5]],['falling song',[5,3,2,0]],['hill song',[1,5,5,1]],['valley song',[5,0,0,5]],['one-note song',[3,3,3,3]]]
const perms=(()=>{const o=[],go=(a,l)=>{if(!l.length)o.push(a);l.forEach((v,i)=>go([...a,v],l.filter((_,j)=>j!==i)))};go([],[0,1,2,3,4]);return o})()   // perm[bird]=cage
const near=(a,b)=>Math.abs(a-b)
const made=new Map()
function plan(seed){
 if(made.has(seed))return made.get(seed)
 const r=rng(seed*29+11),order=r.shuffle([0,1,2,3,4]),song=r.shuffle([0,1,2,3,4]),pos=order.map((_,b)=>order.indexOf(b))
 const say=(b,cap)=>{const s=r.next()<.5?names[b]:'the '+songs[song[b]][0];return cap?s[0].toUpperCase()+s.slice(1):s}
 // a fact: kind, birds, test
 const kinds={
  beside:[2,(p,a,b)=>near(p[a],p[b])===1,(a,b)=>`${a} hangs right beside ${b}.`],
  apart:[2,(p,a,b)=>near(p[a],p[b])>1,(a,b)=>`${a} does not hang beside ${b}.`],
  left:[2,(p,a,b)=>p[a]<p[b],(a,b)=>`${a} is somewhere left of ${b}.`],
  one:[2,(p,a,b)=>near(p[a],p[b])===2,(a,b)=>`One cage hangs between ${a} and ${b}.`],
  two:[2,(p,a,b)=>near(p[a],p[b])===3,(a,b)=>`Two cages hang between ${a} and ${b}.`],
  end:[1,(p,a)=>p[a]===0||p[a]===4,a=>`${a} hangs at one end.`],
  inner:[1,(p,a)=>p[a]>0&&p[a]<4,a=>`${a} does not hang at an end.`],
  among:[3,(p,a,b,c)=>(p[b]<p[a]&&p[a]<p[c])||(p[c]<p[a]&&p[a]<p[b]),(a,b,c)=>`${a} is between ${b} and ${c}.`]
 }
 const pool=[]
 for(const k in kinds){
  const [n,test]=kinds[k]
  for(let a=0;a<5;a++){
   if(n===1){pool.push([k,[a]]);continue}
   for(let b=0;b<5;b++){if(b===a||(k!=='left'&&n===2&&b<a))continue;if(n===2)pool.push([k,[a,b]]);else for(let c=b+1;c<5;c++)if(c!==a)pool.push([k,[a,b,c]])}
  }
 }
 const facts=pool.filter(([k,b])=>kinds[k][1](pos,...b)).map(([k,b])=>({k,b,ok:perms.map(p=>kinds[k][1](p,...b))}))
 let set
 for(let t=0;;t++){
  set=r.shuffle(facts).slice(0,5)
  const count={};set.forEach(f=>count[f.k]=(count[f.k]||0)+1)
  if(Object.values(count).some(v=>v>2)||(count.end||0)+(count.inner||0)>2||(count.apart||0)+(count.inner||0)<(t<900?1:0))continue
  if(new Set(set.flatMap(f=>f.b)).size<5)continue
  const left=skip=>perms.reduce((n,_,i)=>n+(set.every((f,j)=>j===skip||f.ok[i])?1:0),0)
  if(left(-1)!==1||set.some((_,j)=>left(j)<2))continue
  break
 }
 // names and songs share the work: at least two of each
 let words
 for(let t=0;t<200;t++){
  words=set.map(f=>{const s=r.shuffle(f.b.map((_,i)=>i)),b=f.k==='left'||f.k==='among'?f.b:s.map(i=>f.b[i]);return {f,t:kinds[f.k][2](...b.map((x,i)=>say(x,i===0&&!/^one|two$/.test(f.k))))}})
  const all=words.map(w=>w.t).join(' '),bySong=songs.filter(s=>all.includes(s[0])).length;if(bySong>=3&&names.filter(n=>all.includes(n)).length>=3)break
 }
 const p={order,song,pos,facts:words.map(w=>({t:w.t,test:q=>kinds[w.f.k][1](q,...w.f.b)})),tray:r.shuffle([0,1,2,3,4])}
 if(made.size>40)made.clear();made.set(seed,p);return p
}
export const answer=seed=>plan(seed).order
export function hints(seed){
 const {order,song}=plan(seed),mid=order[2]
 return ['Tap each bird and watch its song on the tag. Does it climb, fall, go over a hill, dip into a valley or stay on one note? Some facts use the song instead of the name.',
  names[order.find(b=>song[b]===0)]+' sings the climbing song and '+names[order.find(b=>song[b]===1)]+' the falling song. '+names[mid]+' belongs in the middle cage.',
  'From left to right the cages hold '+order.slice(0,4).map(b=>names[b]).join(', ')+' and '+names[order[4]]+'. Tap a bird, then tap its cage.']
}
const dye=[['#ff8a86','#dd3340','#8d1527'],['#fff0a0','#f5bd2c','#a86a10'],['#c5f3a0','#45ae5c','#1c6238'],['#c0ebff','#3f94e0','#1b4a92'],['#e6c8ff','#9456d6','#4e2490']]
// each singer has its own shape: crest, plume tail, round leaf bird, swallow, little owl
function bird(k){
 const [l,m,d]=dye[k],st=`stroke="${d}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"`
 const eye=(x,y,q=4.6)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="#fff" stroke="${d}" stroke-width="1.2"/><circle cx="${x+.9}" cy="${y}" r="${q*.62}" fill="#1b1330"/><circle cx="${x+2}" cy="${y-1.4}" r="${q*.24}" fill="#fff"/>`
 const legs=`<path d="M-4 21v7m-3 1h7M7 21v7m-3 1h7" stroke="#b9772a" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
 const beak=(x,y)=>`<path d="M${x} ${y-4}L${x+12} ${y+1}L${x} ${y+5}Z" fill="#ffb638" stroke="#9a5a14" stroke-width="1.4" stroke-linejoin="round"/>`
 const wing=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M9 -8Q-2 -12 -14 1Q-20 9 -22 16Q-6 18 4 9Q12 2 9 -8Z" fill="${m}" ${st}/><path d="M-15 10Q-4 9 3 1M-10 4Q-3 3 2 -3" stroke="${l}" stroke-width="2" fill="none" stroke-linecap="round"/></g>`
 if(k===0)return `${legs}<path d="M-12 8Q-30 14 -38 26Q-26 28 -8 18Z" fill="${d}" ${st}/><path d="M6 -24Q0 -40 -10 -42Q-6 -34 -8 -28Q-14 -34 -20 -32Q-12 -26 -8 -18Z" fill="${m}" ${st}/><path d="M22 -12Q20 -26 7 -27Q-8 -27 -10 -12Q-19 0 -14 12Q-7 24 6 23Q20 21 21 6Q24 -3 22 -12Z" fill="${m}" ${st}/><path d="M20 -2Q22 20 6 21Q-1 20 0 10Q4 -2 20 -2Z" fill="${l}" opacity=".85"/><path d="M12 -20Q22 -16 21 -6Q12 -8 12 -20Z" fill="${d}" opacity=".55"/>${beak(21,-11)}${eye(12,-15)}${wing(-1,3)}`
 if(k===1)return `${legs}<path d="M-10 10Q-26 6 -30 -8Q-32 -20 -24 -25Q-17 -27 -16 -20Q-17 -15 -21 -17M-10 14Q-30 18 -38 6Q-40 -2 -33 -4" fill="none" stroke="${d}" stroke-width="6.6" stroke-linecap="round"/><path d="M-10 10Q-26 6 -30 -8Q-32 -20 -24 -25Q-17 -27 -16 -20Q-17 -15 -21 -17M-10 14Q-30 18 -38 6Q-40 -2 -33 -4" fill="none" stroke="${m}" stroke-width="3.6" stroke-linecap="round"/><path d="M20 -10Q20 -24 7 -24Q-6 -24 -8 -11Q-17 0 -13 11Q-7 23 6 22Q19 20 20 6Q22 -3 20 -10Z" fill="${m}" ${st}/><path d="M19 0Q20 20 6 20Q-1 19 1 9Q5 -1 19 0Z" fill="${l}"/>${beak(19,-9)}${eye(11,-12)}${wing(-1,4)}`
 if(k===2)return `${legs}<path d="M-14 6L-34 2L-29 12L-36 20L-14 18Z" fill="${d}" ${st}/><circle cx="3" cy="-1" r="24" fill="${m}" ${st}/><path d="M-3 -24Q-1 -38 10 -40Q12 -30 4 -24Z" fill="${l}" ${st}/><path d="M4 -24Q8 -32 8 -36" stroke="${d}" stroke-width="1.3" fill="none"/><path d="M24 4Q22 22 6 22Q-3 20 0 10Q8 -1 24 4Z" fill="${l}"/><circle cx="19" cy="0" r="4" fill="#ff9d8a" opacity=".75"/>${beak(25,-7)}${eye(14,-9,5)}${wing(-3,5,.95)}`
 if(k===3)return `${legs}<path d="M-8 8L-40 0L-26 10L-40 24L-6 18Z" fill="${d}" ${st}/><path d="M23 -13Q19 -25 8 -24Q-5 -23 -8 -10Q-20 -1 -17 10Q-8 22 7 20Q19 17 20 3Q25 -5 23 -13Z" fill="${m}" ${st}/><path d="M21 -5Q21 18 6 18Q0 15 4 5Q10 -4 21 -5Z" fill="#fff" opacity=".9"/><path d="M8 -4Q15 0 21 -5L20 -1Q14 4 7 0Z" fill="${d}"/>${beak(22,-12)}${eye(12,-14)}<path d="M8 -4Q-8 -12 -22 -2Q-34 6 -40 18Q-14 20 4 9Q11 3 8 -4Z" fill="${m}" ${st}/><path d="M-28 13Q-10 12 1 3M-20 6Q-8 5 0 -1" stroke="${l}" stroke-width="2" fill="none" stroke-linecap="round"/>`
 return `${legs}<path d="M-10 12L-26 24L-8 23Z" fill="${d}" ${st}/><path d="M-17 -22L-14 -37L-3 -28H9L20 -37L23 -22Q27 6 18 16Q3 28 -12 16Q-21 6 -17 -22Z" fill="${m}" ${st}/><path d="M-8 2Q3 -5 14 2Q17 16 3 21Q-11 16 -8 2Z" fill="${l}"/><path d="M-4 6l3 3 3-3m2 0 3 3 3-3M-1 13l3 3 3-3" stroke="${d}" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M-1 -9L3 -1L7 -9Z" fill="#ffb638" stroke="#9a5a14" stroke-width="1.4" stroke-linejoin="round"/><circle cx="-6" cy="-14" r="8.6" fill="#fff7e6" ${st}/><circle cx="12" cy="-14" r="8.6" fill="#fff7e6" ${st}/><circle cx="-5" cy="-14" r="4.4" fill="#1b1330"/><circle cx="11" cy="-14" r="4.4" fill="#1b1330"/><circle cx="-3.6" cy="-15.6" r="1.5" fill="#fff"/><circle cx="12.4" cy="-15.6" r="1.5" fill="#fff"/>`
}
const tag=(n,who)=>`<g class="bd-tag"><rect x="-33" y="-15" width="66" height="41" rx="7" fill="#fff6dd" stroke="#b07a34" stroke-width="1.6"/><path d="M-25 7.5H25M-25 12.5H25M-25 17.5H25" stroke="#c7a878" stroke-width=".9"/><path d="M${n.map((v,i)=>`${-19.5+i*13} ${20-v*3}`).join('L')}" stroke="#8a5fb8" stroke-width="1.5" fill="none" opacity=".55"/><text class="bd-name" y="-1.5">${who}</text>${n.map((v,i)=>`<circle class="bd-n" cx="${-19.5+i*13}" cy="${20-v*3}" r="3.7" fill="#4a2c6e"/>`).join('')}</g>`
const slotX=i=>54+(i%5)*98,slotY=i=>i<5?[106,97,110,97,106][i]:229
function cage(i){
 const x=slotX(i),y=slotY(i),top=y-74,bars=[-32,-19,-6.5,6.5,19,32]
 return {back:`<g transform="translate(${x} 0)"><path d="M0 ${[34,30,36,30,34][i]}V${top-11}" stroke="#8a561f" stroke-width="3" stroke-dasharray="4 2.5"/><path d="M-37 ${y+27}V${y-26}Q-35 ${top+4} 0 ${top}Q35 ${top+4} 37 ${y-26}V${y+27}Z" fill="#fff" opacity=".2"/><ellipse cx="0" cy="${y+29}" rx="39" ry="8" fill="#9f6a2a"/></g>`,
  front:`<g transform="translate(${x} 0)" pointer-events="none"><g fill="none" stroke="url(#bdbrass)" stroke-width="2.6">${bars.map(b=>`<path d="M${b} ${y+30}V${y-26}Q${b*.92} ${top+12-Math.abs(b)*.05} 0 ${top}"/>`).join('')}<path d="M-37 ${y+30}V${y-26}Q-35 ${top+4} 0 ${top}Q35 ${top+4} 37 ${y-26}V${y+30}" stroke-width="3.4"/></g><path d="M-38 ${y-26}Q0 ${y-17} 38 ${y-26}" fill="none" stroke="#7a4a1c" stroke-width="4.6"/><path d="M-38 ${y-26}Q0 ${y-17} 38 ${y-26}" fill="none" stroke="#ffd98a" stroke-width="2.6"/><path d="M-41 ${y+27}Q0 ${y+38} 41 ${y+27}V${y+34}Q0 ${y+46} -41 ${y+34}Z" fill="url(#bdbrass)" stroke="#6a4018" stroke-width="1.3"/><circle cx="0" cy="${top-2}" r="5" fill="url(#bdbrass)" stroke="#6a4018" stroke-width="1.2"/><circle cx="0" cy="${top-10}" r="4.6" fill="none" stroke="#c98c3c" stroke-width="2.4"/></g>`}
}
const bloom=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-6" rx="4.4" ry="6" fill="#ffc6d9" stroke="#e77ba2" stroke-width=".9" transform="rotate(${a})"/>`).join('')}<circle r="2.8" fill="#ffe07a"/></g>`
export function mount(root,api){
 const {song,facts,tray}=plan(api.seed),calm=matchMedia('(prefers-reduced-motion:reduce)').matches
 let at=[-1,-1,-1,-1,-1,...tray],sel=-1,done=false,hold=null
 const timers=new Set(),later=(f,t)=>{const k=setTimeout(()=>{timers.delete(k);f()},t);timers.add(k)}
 root.innerHTML=`<style>${css}
 .bd-left{flex:none;width:min(48vw,calc(54vh*1.6),490px)}
 .bd-row{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:12px;min-height:44px}
 .bd-w{width:100%;border-radius:14px;overflow:hidden;box-shadow:0 0 0 3px #e2b25f,0 0 0 5px #6a4018,0 8px 18px #010d18b0}
 .bd-w svg{display:block;width:100%;user-select:none;-webkit-user-select:none}
 .bd-s{cursor:pointer;outline:none}
 .bd-ring{fill:#fff;opacity:0;transition:opacity .15s}
 .bd-s.on .bd-ring{opacity:.62}.bd-s:focus-visible .bd-ring{opacity:.5}
 .bd-s.on .bd-b{animation:bdHop .5s ease-in-out infinite alternate}
 @keyframes bdHop{to{transform:translateY(-4px)}}
 .bd-n{transition:fill .1s,r .1s}.bd-n.lit{fill:#ff5c8a;r:5.2px}
 .bd-name{font:900 15px Nunito,sans-serif;text-anchor:middle;fill:#4b2450}
 .bd-side{max-width:320px!important;gap:9px!important}
 .bd-facts{list-style:none;margin:0;padding:0;display:grid;gap:6px;text-align:left;counter-reset:f}
 .bd-facts li{counter-increment:f;position:relative;padding:5px 9px 6px 36px;border-radius:10px;background:linear-gradient(100deg,#f8e9c4,#e6cd9b);color:#3a2110;font-weight:800;font-size:clamp(14.5px,1.6vw,17px);line-height:1.2;box-shadow:0 2px 4px #0007}
 .bd-facts li:before{content:counter(f);position:absolute;left:7px;top:50%;transform:translateY(-50%);width:21px;height:21px;border-radius:50%;background:#7c3f8f;color:#fff3da;font:900 14px/21px Nunito,sans-serif;text-align:center}
 .bd-won .bd-facts li{background:linear-gradient(100deg,#d9ffe9,#9fe8cc)}
 .bd-won .bd-b{animation:bdHop .28s ease-in-out infinite alternate}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.bd-left{width:min(calc(100% - 10px),calc(42vh*1.6),600px)}.bd-side{max-width:460px!important}}
 @media(max-height:520px) and (orientation:landscape){.bd-left{width:min(48vw,calc((100dvh - 162px)*1.62))}.bd-row{margin-top:9px;min-height:36px}.bd-left .kt-say{font-size:14px}.bd-left .kt-btn{min-height:36px;padding:3px 14px;font-size:14.5px}.bd-side{max-width:min(43vw,330px)!important;gap:6px!important}.bd-facts{gap:4px}.bd-facts li{font-size:14px;line-height:1.14;padding:3px 7px 4px 32px}.bd-facts li:before{left:6px}.bd-side>p{font-size:14.5px}}
 @media(prefers-reduced-motion:reduce){.bd-s.on .bd-b,.bd-won .bd-b{animation:none}}
 </style><div class="kt-wrap"><div class="bd-left"><div class="bd-w"><svg viewBox="0 0 500 309" role="group" aria-label="Five cages and five birds">${defs('bd')}
 <defs><linearGradient id="bdsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fb0da"/><stop offset=".5" stop-color="#c3e6ea"/><stop offset=".72" stop-color="#ffd9cf"/><stop offset="1" stop-color="#f4a6c0"/></linearGradient><radialGradient id="bdhalo"><stop offset="0" stop-color="#fffbe0"/><stop offset=".6" stop-color="#ffeaa8" stop-opacity=".85"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></radialGradient></defs>
 <rect width="500" height="309" fill="url(#bdsky)"/>${[[70,186,1.5],[250,176,1.8],[430,188,1.5],[150,60,.8],[356,58,.7]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-40 12q-9 -14 7 -18q4 -16 20 -11q12 -12 25 2q17 -1 16 14q10 7 3 14Z" fill="#fff" opacity=".85"/><path d="M-40 12h71q6 -5 1 -10q-10 8 -23 3q-14 8 -26 1q-12 6 -23 6Z" fill="#f2b2ca" opacity=".65"/></g>`).join('')}
 <path d="M-6 20Q60 36 130 27T270 30T400 26T506 14L506 26Q440 38 400 36T270 41T130 38T-6 34Z" fill="#8b5a4e" stroke="#4d2a2a" stroke-width="1.8"/><path d="M4 26Q70 38 130 31T270 34T400 30" stroke="#c99a84" stroke-width="2" fill="none"/>
 ${[[16,18,1.2],[34,36,.9],[92,22,1],[112,42,1.1],[196,24,1],[214,42,.9],[292,24,1.15],[312,43,.9],[388,20,1],[408,38,1.1],[478,14,1.2],[488,32,1],[150,20,.8],[250,22,.8],[346,24,.9],[450,34,.8]].map(q=>bloom(...q)).join('')}
 <path d="M0 260H500" stroke="#6a4018" stroke-width="11"/><path d="M0 259H500" stroke="url(#bdbrass)" stroke-width="7.5"/><path d="M0 257H500" stroke="#fff0bf" stroke-width="1.6"/>
 <g class="bd-all"></g></svg></div><div class="bd-row"><span class="kt-say" role="status"></span><button class="kt-btn" data-b="reset">${ui.reset}Reset</button></div></div>
 <div class="kt-side bd-side"><p>Give each bird its cage so <strong>all five facts</strong> are true. Tap a bird to hear its song.</p><ol class="bd-facts">${facts.map(f=>`<li>${f.t}</li>`).join('')}</ol></div></div>`
 const all=root.querySelector('.bd-all'),svg=root.querySelector('.bd-w svg'),say=root.querySelector('.kt-say'),wrap=root.querySelector('.kt-wrap'),slot=i=>all.querySelector(`[data-s="${i}"]`)
 function draw(){
  all.innerHTML=at.map((b,i)=>{
   const x=slotX(i),y=slotY(i),c=i<5?cage(i):{back:'',front:''}
   return `<g class="bd-s${i===sel?' on':''}" data-s="${i}" data-is="${b}" ${b>=0||i<5?'data-tap tabindex="0" role="button"':''} aria-label="${i<5?'Cage '+(i+1):'Perch '+(i-4)}, ${b<0?'empty':names[b]+', '+songs[song[b]][0]}"><rect x="${x-46}" y="${i<5?y-80:190}" width="92" height="${i<5?152:117}" fill="#fff" opacity="0"/>${c.back}<ellipse class="bd-ring" cx="${x}" cy="${y-4}" rx="50" ry="50" style="fill:url(#bdhalo)"/>${b<0?'':`<g class="bd-move"><g transform="translate(${x-1} ${i<5?y+1:y-1}) scale(${i<5?.86:.96})"><g class="bd-b">${bird(b)}</g></g></g>`}${c.front}${b<0?'':`<g transform="translate(${x} ${i<5?y+45:y+51})">${tag(songs[song[b]][1],names[b])}</g>`}</g>`
  }).join('')
 }
 function sing(i,quiet){
  const b=at[i];if(b<0)return
  songs[song[b]][1].forEach((v,k)=>later(()=>{if(!quiet)api.tone(v);const n=slot(i)?.querySelectorAll('.bd-n')[k];if(n){n.classList.add('lit');later(()=>n.classList.remove('lit'),240)}},k*230))
 }
 const pick=i=>{sel=i;all.querySelectorAll('.bd-s').forEach(g=>g.classList.toggle('on',+g.dataset.s===i));if(i>=0){sing(i);say.textContent=names[at[i]]+' is singing.'}else say.textContent=''}
 const fly=(i,X,Y)=>{if(!calm)slot(i)?.querySelector('.bd-move')?.animate?.([{transform:`translate(${X-slotX(i)}px,${Y-slotY(i)}px)`},{transform:'none'}],{duration:280,easing:'cubic-bezier(.3,.8,.4,1)'})}
 function move(i,j,from){
  ;[at[i],at[j]]=[at[j],at[i]];sel=-1;draw();fly(j,...(from||[slotX(i),slotY(i)]));if(at[i]>=0)fly(i,slotX(j),slotY(j))
  api.fx('whoosh');say.textContent=''
  if(at.slice(0,5).some(b=>b<0))return
  const pos=[];at.slice(0,5).forEach((b,c)=>pos[b]=c)
  const n=facts.filter(f=>f.test(pos)).length
  if(n===5){done=true;wrap.classList.add('bd-won');say.textContent='What a concert!';api.fx('magic');[0,1,2,3,4].forEach(k=>later(()=>{api.tone(k);sing(k,true)},120+k*150));later(()=>api.solve(),calm?400:1250)}
  else{say.textContent=n===0?'None of the facts is true yet.':n===1?'Only 1 of 5 facts is true.':n+' of 5 facts are true.';api.fx('error')}
 }
 function tap(i){
  if(done)return
  if(sel<0){if(at[i]>=0)pick(i);else{say.textContent='Tap a bird first.';api.fx('tap')}}
  else if(sel===i)pick(-1)
  else move(sel,i)
 }
 const place=(x,y)=>{const e=document.elementFromPoint(x,y)?.closest?.('.bd-s');return e&&all.contains(e)?+e.dataset.s:-1}
 const off=drag(svg,{
  start(x,y,e){const i=place(e.clientX,e.clientY);if(done||i<0)return false;hold={i,x:e.clientX,y:e.clientY,k:500/svg.getBoundingClientRect().width,g:null}},
  move(x,y,e){
   const h=hold;if(!h||at[h.i]<0)return
   const dx=(e.clientX-h.x)*h.k,dy=(e.clientY-h.y)*h.k
   if(!h.g){if(Math.hypot(dx,dy)<10)return;pick(-1);h.g=slot(h.i).querySelector('.bd-move');all.append(slot(h.i));api.fx('paper')}
   h.g.setAttribute('transform',`translate(${dx} ${dy})`)
  },
  end(x,y,e){
   const h=hold;hold=null;if(!h)return
   if(!h.g){tap(h.i);return}
   h.g.style.display='none';const j=place(e.clientX,e.clientY),X=slotX(h.i)+(e.clientX-h.x)*h.k,Y=slotY(h.i)+(e.clientY-h.y)*h.k
   h.g.style.display='';h.g.removeAttribute('transform')
   if(j>=0&&j!==h.i&&e.type!=='pointercancel')move(h.i,j,[X,Y]);else fly(h.i,X,Y)
  }
 })
 const click=e=>{if(!done&&e.target.closest('[data-b=reset]')){at=[-1,-1,-1,-1,-1,...tray];sel=-1;say.textContent='';api.fx('gear');draw()}}
 const key=e=>{const g=e.target.closest('.bd-s');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const i=+g.dataset.s;tap(i);slot(i)?.focus()}}
 root.addEventListener('click',click);root.addEventListener('keydown',key);draw()
 return ()=>{off();timers.forEach(clearTimeout);root.removeEventListener('click',click);root.removeEventListener('keydown',key)}
}
