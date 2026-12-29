// The Crystal Honeycomb. Seven hexagon crystals. Turn them until every touching edge matches in colour and mark.
import {rng,css,ui,defs} from '../kit.js'
const Q=Math.sqrt(3),R=60,C=[[0,0],...[0,1,2,3,4,5].map(k=>[Q*R*Math.cos((30+60*k)*Math.PI/180),Q*R*Math.sin((30+60*k)*Math.PI/180)])]
// edges run clockwise from the lower right. seams: [stone, edge, stone, edge]
const seams=[...[0,1,2,3,4,5].map(k=>[0,k,k+1,(k+3)%6]),...[0,1,2,3,4,5].map(k=>[k+1,(k+2)%6,(k+1)%6+1,(k+5)%6])]
const kinds=[['star','#c9a4ff','#8a45f2','#43149a'],['heart','#ffb3d0','#f2458b','#93154e'],['sun','#ffe79a','#ffab2b','#b45a08'],['leaf','#a6f7bd','#2cc671','#0c6a3c'],['drop','#b4f1ff','#27b9ee','#0a5f92']]
const shapes=['<path d="M0-11 3-3.800 10.500-3.400 4.700 1.500 6.700 9 0 4.800-6.700 9-4.700 1.500-10.500-3.400-3-3.800Z"/>','<path d="M0 9.500Q-13 0-9.500-6.500-5-11.500 0-5 5-11.500 9.500-6.500 13 0 0 9.500Z"/>','<path d="M0-11 2.800-6.500 7.800-7.800 6.500-2.800 11 0 6.500 2.800 7.800 7.800 2.800 6.500 0 11-2.800 6.500-7.800 7.800-6.500 2.800-11 0-6.500-2.800-7.800-7.800-2.800-6.500Z"/>','<path d="M0-11Q10-3 6 6L0 11-6 6Q-10-3 0-11ZM0-5V10" />','<path d="M0-11.500Q9 0 7 5A7.300 7.300 0 0 1-7 5Q-9 0 0-11.500Z"/>']
const place=['middle','lower right','bottom','lower left','upper left','top','upper right']
const edge=(st,turn,e)=>st[(e-turn+12)%6]
function solutions(st){
 const out=[]
 for(let c=0;c<6;c++){
  const can=[1,2,3,4,5,6].map(k=>[0,1,2,3,4,5].filter(t=>edge(st[k],t,(k+2)%6)===edge(st[0],c,k-1)))
  const go=(k,a)=>{if(k===7){if(edge(st[6],a[6],1)===edge(st[1],a[1],4))out.push(a);return}for(const t of can[k-1])if(k===1||edge(st[k-1],a[k-1],k%6)===edge(st[k],t,(k+3)%6))go(k+1,[...a,t])}
  go(1,[c])
 }
 return out
}
const memo=new Map()
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*71+13);let best=null
 for(let t=0;t<400&&!best;t++){
  // every stone holds all five marks, one of them twice, so each neighbour can always match the middle one
  const st=[r.shuffle([0,1,2,3,4,r.int(5)])];let bad=false
  for(let k=1;k<7&&!bad;k++){
   const s=Array(6).fill(-1);s[(k+2)%6]=st[0][k-1];if(k>1)s[(k+3)%6]=st[k-1][k%6];if(k===6)s[1]=st[1][4]
   const miss=r.shuffle([0,1,2,3,4].filter(v=>!s.includes(v))),open=r.shuffle([0,1,2,3,4,5].filter(i=>s[i]<0));if(miss.length>open.length){bad=true;break}
   while(miss.length<open.length)miss.push(r.int(5));open.forEach((i,j)=>{s[i]=miss[j]});st.push(s)
  }
  if(bad)continue
  const s=solutions(st);if(s.length===1&&s[0].every(v=>v===0))best=st
 }
 let off;const good=o=>seams.filter(([a,e,b,f])=>edge(best[a],o[a],e)===edge(best[b],o[b],f)).length
 do off=best.map(()=>r.range(1,5));while(good(off)>2)
 const v={st:best,off};memo.set(seed,v);return v
}
export const answer=seed=>plan(seed).off.map(v=>(6-v)%6)
export function hints(seed){
 const a=answer(seed),{st}=plan(seed),n=v=>v+(v===1?' tap':' taps')
 return ['Leave the middle crystal where it is and turn the six around it until each one matches it. Then check the edges between neighbors. If they cannot all match, turn the middle one a step and try again.',
 'In the finished honeycomb the middle crystal shows its '+kinds[st[0][4]][0]+' straight up and its '+kinds[st[0][1]][0]+' straight down. Set it that way and build around it.',
 'Tap the round arrow to start over. Then tap each crystal this many times. '+place.map((w,i)=>w[0].toUpperCase()+w.slice(1)+': '+n(a[i])).join('. ')+'.']
}
const V=i=>[R*Math.cos(i*Math.PI/3),R*Math.sin(i*Math.PI/3)]
function stone(s,i){
 const tri=s.map((k,e)=>{const [ax,ay]=V(e),[bx,by]=V(e+1),m=(30+60*e)*Math.PI/180,x=Math.cos(m),y=Math.sin(m),q=(px,py,t)=>[(px*t+x*1.500).toFixed(1),(py*t+y*1.500).toFixed(1)].join(' ')
  return `<g><path d="M${q(0,0,1)}L${q(ax,ay,.955)}L${q(bx,by,.955)}Z" fill="url(#fc${k})" stroke="${kinds[k][3]}" stroke-width="2" stroke-linejoin="round"/><path d="M${q(ax,ay,.93)}L${q(bx,by,.93)}L${q(bx,by,.74)}L${q(ax,ay,.74)}Z" fill="#fff" opacity=".2"/><path d="M${q(0,0,1)}L${q(ax,ay,.9)}" stroke="#fff" stroke-opacity=".5" stroke-width="1.500"/><g transform="translate(${(x*34).toFixed(1)} ${(y*34).toFixed(1)}) rotate(${e*60+120})" fill="#fffdf2" stroke="${kinds[k][3]}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${shapes[k]}</g></g>`}).join('')
 const hex=t=>[0,1,2,3,4,5].map(j=>V(j).map(v=>(v*t).toFixed(1)).join(' ')).join('L')
 return `<g transform="translate(${C[i].map(v=>v.toFixed(1)).join(' ')})"><path d="M${hex(1)}Z" fill="#150a18"/><g class="fc-stone" data-s="${i}"><path d="M${hex(.965)}Z" fill="url(#fcbrass)" stroke="#3d1d0a" stroke-width="1.500" stroke-linejoin="round"/><g transform="scale(.895)">${tri}</g><circle r="7" fill="url(#fcbrass)" stroke="#5a3110" stroke-width="1.500"/><circle cx="-2" cy="-2.500" r="2" fill="#fff8da"/></g></g>`
}
export function mount(root,api){
 const p=plan(api.seed);let turn=[...p.off],done=false,timer=0,last=0
 const HALF=184,size=HALF*2,pc=v=>(v+HALF)/size*100
 const lines=seams.map(([a,e])=>{const [x,y]=C[a],[ax,ay]=V(e),[bx,by]=V(e+1);return `M${(x+ax*.9+bx*.1).toFixed(1)} ${(y+ay*.9+by*.1).toFixed(1)}L${(x+ax*.1+bx*.9).toFixed(1)} ${(y+ay*.1+by*.9).toFixed(1)}`})
 root.innerHTML=`<style>${css}
 .fc-board{position:relative;filter:drop-shadow(0 7px 12px #010d18b0)}.fc-board>svg{display:block;width:100%;height:100%;overflow:visible}
 .fc-stone{transition:transform .32s cubic-bezier(.3,.85,.4,1.2)}
 .fc-seam{fill:none;stroke:#fffbe0;stroke-width:6;stroke-linecap:round;opacity:0;transition:opacity .25s .12s;filter:drop-shadow(0 0 4px #fff) drop-shadow(0 0 8px #ffd777)}.fc-seam.on{opacity:1}
 .fc-board button{position:absolute;width:${2*R/size*100}%;height:${Q*R/size*100}%;transform:translate(-50%,-50%);clip-path:polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%);background:none;border:0;padding:0;touch-action:manipulation}
 .fc-board button:focus-visible{background:#74fffc30}.fc-board button:active{background:#ffffff28}
 .fc-count{display:grid;grid-template-columns:repeat(6,1fr);gap:8px 11px}.fc-count i{width:13px;height:13px;transform:rotate(45deg);border-radius:3px;background:#0b2433;border:1.500px solid #66788a;transition:background .2s}.fc-count i.on{background:linear-gradient(135deg,#fffbe0,#ffc24a);border-color:#fff1bd}
 .fc-won .fc-stone{filter:brightness(1.25)}.fc-won .fc-seam{animation:fcPulse 1s ease-in-out}@keyframes fcPulse{50%{stroke-width:13}}
 .fc-dial{transition:transform 1.4s cubic-bezier(.4,0,.2,1)}.fc-won .fc-dial{transform:rotate(60deg)}
 @media(max-height:520px) and (orientation:landscape){.fc-board.kt-square{width:min(43vw,calc(100dvh - 106px),300px)}}
 @media(orientation:portrait){.fc-board.kt-square{width:min(100%,52vh,560px)}}
 @media(prefers-reduced-motion:reduce){.fc-stone,.fc-dial{transition:none}.fc-won .fc-seam{animation:none}}
 </style><div class="kt-wrap fc-wrap"><div class="fc-board kt-square"><svg viewBox="${-HALF} ${-HALF} ${size} ${size}" aria-hidden="true">${defs('fc')}<defs>${kinds.map(([,a,b,c],i)=>`<radialGradient id="fc${i}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="62"><stop offset="0" stop-color="${c}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></radialGradient>`).join('')}<radialGradient id="fcwell"><stop offset="0" stop-color="#5a3650"/><stop offset="1" stop-color="#1d0e20"/></radialGradient></defs>
 <g class="fc-dial"><path d="${Array.from({length:36},(_,i)=>{const a=i*10*Math.PI/180,w=.052,o=182,n=172,f=(r,b)=>(r*Math.cos(b)).toFixed(1)+' '+(r*Math.sin(b)).toFixed(1);return `${i?'L':'M'}${f(n,a-w*1.300)}L${f(o,a-w*.8)}L${f(o,a+w*.8)}L${f(n,a+w*1.300)}`}).join('')}Z" fill="url(#fcbrass)" stroke="#4a260d" stroke-width="2"/></g><circle r="171" fill="url(#fcwood)" stroke="#33170a" stroke-width="2"/><circle r="166" fill="url(#fcwell)" stroke="url(#fcbrass)" stroke-width="5"/>
 ${Array.from({length:6},(_,i)=>{const a=i*Math.PI/3;return `<g transform="translate(${(150*Math.cos(a)).toFixed(1)} ${(150*Math.sin(a)).toFixed(1)}) rotate(${i*60-90})"><path d="M-15 12-17-4-9-16-3-5 1-25 9-7 15-13 17 12Z" fill="${kinds[i%5][2]}" stroke="${kinds[i%5][3]}" stroke-width="2" stroke-linejoin="round"/><path d="M-9-16-8 10M1-25 2 10M15-13 11 10" stroke="#fff" stroke-opacity=".55" stroke-width="1.500"/></g>`}).join('')}
 ${p.st.map(stone).join('')}<g>${lines.map(d=>`<path class="fc-seam" d="${d}"/>`).join('')}</g></svg>
 ${C.map(([x,y],i)=>`<button type="button" data-s="${i}" style="left:${pc(x).toFixed(2)}%;top:${pc(y).toFixed(2)}%"></button>`).join('')}</div>
 <div class="kt-side"><p>Tap a crystal to turn it. Where two crystals touch, <strong>mark and color must match</strong>.</p>
 <div class="fc-count" role="img">${'<i></i>'.repeat(12)}</div><span class="kt-say" role="status"></span>
 <div class="kt-row"><button class="kt-btn" data-do="reset" aria-label="Start over">${ui.reset}Start over</button></div></div></div>`
 const wrap=root.querySelector('.fc-wrap'),say=root.querySelector('.kt-say'),st=[...root.querySelectorAll('.fc-stone')],hit=[...root.querySelectorAll('.fc-board button')],lit=[...root.querySelectorAll('.fc-seam')],dots=[...root.querySelectorAll('.fc-count i')]
 function paint(quiet){
  st.forEach((g,i)=>{g.style.transform=`rotate(${turn[i]*60}deg)`;hit[i].setAttribute('aria-label','Turn the '+place[i]+' crystal. Clockwise from the top: '+[4,5,0,1,2,3].map(e=>kinds[edge(p.st[i],turn[i]%6,e)][0]).join(', '))})
  const ok=seams.map(([a,e,b,f])=>edge(p.st[a],turn[a]%6,e)===edge(p.st[b],turn[b]%6,f)),n=ok.filter(Boolean).length
  lit.forEach((l,i)=>l.classList.toggle('on',ok[i]));dots.forEach((d,i)=>d.classList.toggle('on',i<n));dots[0].parentNode.setAttribute('aria-label',n+' of 12 edges match');say.textContent=n===12?'The honeycomb shines!':n+' of 12 edges glow'
  if(!quiet)api.fx(n>last?'ping':'clink');last=n
  if(n===12){done=true;wrap.classList.add('fc-won');api.fx('magic');timer=setTimeout(()=>api.solve(),750)}
 }
 const press=e=>{const b=e.target.closest('button');if(!b||done)return
  if(b.dataset.do){turn=turn.map((t,i)=>t-((t-p.off[i])%6+6)%6);api.fx('paper');paint(true)}else{turn[+b.dataset.s]++;paint()}}
 root.addEventListener('click',press);paint(true)
 return ()=>{clearTimeout(timer);root.removeEventListener('click',press)}
}
