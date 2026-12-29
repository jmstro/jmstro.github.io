// Wake the tin robot: find its four punch cards. Every test prints a ticket with lamps, like the old code peg game.
import {rng,css,defs} from '../kit.js'
const kinds=[
 {name:'star',ink:'#fff4cf',c:['#f0705f','#b3302c'],d:'M0-12L3.4-4 12-3.4 5.4 2.2 7.6 10.8 0 6-7.6 10.8-5.4 2.2-12-3.4-3.4-4Z'},
 {name:'moon',ink:'#fff9dd',c:['#5b8fe0','#26479b'],d:'M6-10A12 12 0 1 0 6 10 10.5 10.5 0 0 1 6-10Z'},
 {name:'heart',ink:'#7d1d20',c:['#fff1cf','#d9b878'],d:'M0 11C-15 1-12-10-5.6-10-2.4-10-.6-8 0-6 .6-8 2.4-10 5.6-10 12-10 15 1 0 11Z'},
 {name:'key',ink:'#5b2c0c',c:['#ffd86d','#d08c1e'],d:'M0-12A5.6 5.6 0 0 1 2.4-1.4V12H-2.4V9.6H-6.6V6.4H-2.4V4.4H-5.4V1.4H-2.4V-1.4A5.6 5.6 0 0 1 0-12ZM0-8.6A2.2 2.2 0 1 0 .01-8.6Z'},
 {name:'fish',ink:'#eafff8',c:['#3fc2ae','#0f6d6b'],d:'M-12 0C-7-8 2-8 6-1.6L12-6.4V6.4L6 1.6C2 8-7 8-12 0Z'},
 {name:'crown',ink:'#ffe9a8',c:['#a872cf','#5c2f86'],d:'M-11 9V-7L-5.4-.6 0-10 5.4-.6 11-7V9Z'}
]
const card=(k,cls='')=>{const {c,ink,d}=kinds[k],id='auC'+k;return `<svg class="${cls}" viewBox="0 0 44 60" aria-hidden="true"><path d="M5 1H33L43 11V55Q43 59 39 59H5Q1 59 1 55V5Q1 1 5 1Z" fill="url(#${id})" stroke="#1a1012" stroke-width="1.6"/><path d="M5 3H32.4L41 11.6V20Q22 14 3 20V5Q3 3 5 3Z" fill="#fff" opacity=".22"/><g fill="#140c10" opacity=".72"><rect x="7" y="7" width="4" height="5" rx="1"/><rect x="15" y="7" width="4" height="5" rx="1"/><rect x="23" y="7" width="4" height="5" rx="1"/><rect x="9" y="49" width="4" height="5" rx="1"/><rect x="25" y="49" width="4" height="5" rx="1"/><rect x="33" y="49" width="4" height="5" rx="1"/></g><path d="${d}" transform="translate(22 31.6) scale(1.12)" fill="#0007"/><path d="${d}" transform="translate(22 30.4) scale(1.12)" fill="${ink}" stroke="#0005" stroke-width=".8"/></svg>`}
const lamp=t=>t===2?'<svg viewBox="-9 -9 18 18" aria-hidden="true"><circle r="8.6" fill="#ffbf47" opacity=".35"/><circle r="6.2" fill="#ffd661" stroke="#7c4a12" stroke-width="1.3"/><path d="M-3-1.4Q-1.6-4 1-3.8" stroke="#fffbe0" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>':t===1?'<svg viewBox="-9 -9 18 18" aria-hidden="true"><circle r="6.2" fill="#24313c" stroke="#8a5b22" stroke-width="1.3"/><path d="M0-5.4A5.4 5.4 0 0 0 0 5.4Z" fill="#9adfff"/></svg>':'<svg viewBox="-9 -9 18 18" aria-hidden="true"><circle r="4" fill="#5b4227" opacity=".55"/></svg>'
const deal=seed=>rng(seed*17+3).shuffle([0,1,2,3,4,5]).slice(0,4)
const score=(code,row)=>{const full=row.filter((k,i)=>code[i]===k).length;return [full,row.filter(k=>code.includes(k)).length-full]}
export const answer=deal
export function hints(seed){
 const code=deal(seed),out=[0,1,2,3,4,5].filter(k=>!code.includes(k)).map(k=>kinds[k].name)
 return ['No card is used twice. A gold lamp means a card is in the right place. A half blue lamp means a card belongs in the robot, but in another place. Change one or two cards at a time and compare the tickets.',
 `The ${out[0]} and the ${out[1]} do not belong in the robot at all. The first slot on the left wants the ${kinds[code[0]].name}.`,
 `Empty the slots by tapping them. Then tap these cards in order, from left to right: ${code.map(k=>kinds[k].name).join(', ')}. Press Test.`]
}
const rivet=(x,y)=>`<circle cx="${x}" cy="${y}" r="3.4" fill="url(#aubrass)" stroke="#5a3414" stroke-width=".8"/>`
const robot=`<svg class="au-bot" viewBox="0 0 340 230" aria-hidden="true">
 <defs><linearGradient id="auTin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6fd6c8"/><stop offset=".35" stop-color="#2b9c96"/><stop offset=".75" stop-color="#14626a"/><stop offset="1" stop-color="#0d434e"/></linearGradient>${kinds.map((k,i)=>`<linearGradient id="auC${i}" x1="0" y1="0" x2=".4" y2="1"><stop stop-color="${k.c[0]}"/><stop offset="1" stop-color="${k.c[1]}"/></linearGradient>`).join('')}
 <radialGradient id="auEye"><stop offset="0" stop-color="#fffef0"/><stop offset=".45" stop-color="#ffe08a"/><stop offset="1" stop-color="#d98a2a"/></radialGradient><radialGradient id="auOff"><stop offset="0" stop-color="#6d6a5a"/><stop offset="1" stop-color="#2d2a26"/></radialGradient></defs>
 <g class="au-arm au-l"><path d="M36 134Q8 146 12 182" stroke="#3c2a1c" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M36 134Q8 146 12 182" stroke="url(#austeel)" stroke-width="13" fill="none" stroke-dasharray="5 3"/><circle cx="13" cy="190" r="12" fill="url(#aubrass)" stroke="#4e2c12" stroke-width="1.5"/><path d="M6 198L3 210M13 201V213M20 198L23 210" stroke="#e2a950" stroke-width="5" stroke-linecap="round"/></g>
 <g class="au-arm au-r"><path d="M304 134Q332 146 328 182" stroke="#3c2a1c" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M304 134Q332 146 328 182" stroke="url(#austeel)" stroke-width="13" fill="none" stroke-dasharray="5 3"/><circle cx="327" cy="190" r="12" fill="url(#aubrass)" stroke="#4e2c12" stroke-width="1.5"/><path d="M320 198L317 210M327 201V213M334 198L337 210" stroke="#e2a950" stroke-width="5" stroke-linecap="round"/></g>
 <path d="M170 14V4" stroke="#c99343" stroke-width="4"/><circle class="au-bulb" cx="170" cy="6" r="6" fill="url(#aubrass)" stroke="#5a3414"/>
 <rect x="152" y="86" width="36" height="24" fill="url(#austeel)" stroke="#26343f"/><path d="M152 93H188M152 100H188" stroke="#3a4c5a" stroke-width="2"/>
 <circle cx="98" cy="52" r="13" fill="url(#aured)" stroke="#4d1214" stroke-width="1.5"/><circle cx="242" cy="52" r="13" fill="url(#aured)" stroke="#4d1214" stroke-width="1.5"/><circle cx="94" cy="50" r="4.5" fill="url(#aubrass)"/><circle cx="246" cy="50" r="4.5" fill="url(#aubrass)"/>
 <rect x="101" y="14" width="138" height="78" rx="24" fill="url(#auTin)" stroke="#0a2c33" stroke-width="2"/><path d="M112 31Q118 19 140 18.500H198Q222 19 228 31" stroke="#d9fff6" stroke-width="3" opacity=".55" fill="none" stroke-linecap="round"/><path d="M102 74H238" stroke="url(#aubrass)" stroke-width="5"/>
 <g class="au-face"><circle cx="140" cy="46" r="20" fill="url(#aubrass)" stroke="#5a3414"/><circle cx="200" cy="46" r="20" fill="url(#aubrass)" stroke="#5a3414"/><circle class="au-eye" cx="140" cy="46" r="14.5" fill="url(#auOff)"/><circle class="au-eye" cx="200" cy="46" r="14.5" fill="url(#auOff)"/><g class="au-pup"><circle cx="142" cy="47" r="5.5" fill="#1b1310"/><circle cx="198" cy="47" r="5.5" fill="#1b1310"/><circle cx="144" cy="44.5" r="1.9" fill="#fff"/><circle cx="200" cy="44.5" r="1.9" fill="#fff"/></g><path class="au-lid" d="M124.5 46A15.5 15.5 0 0 1 155.5 46ZM184.5 46A15.5 15.5 0 0 1 215.5 46Z" fill="#1c6f72" stroke="#0a2c33"/>
 <path class="au-mouth" d="M152 80Q170 82 188 80" stroke="#ffe3a0" stroke-width="4" fill="none" stroke-linecap="round"/></g>
 <rect x="26" y="104" width="288" height="122" rx="26" fill="url(#auTin)" stroke="#0a2c33" stroke-width="2.5"/><path d="M40 121Q46 110 66 109H274Q294 110 300 121" stroke="#d9fff6" stroke-width="3" opacity=".5" fill="none" stroke-linecap="round"/>
 <rect x="42" y="115" width="256" height="100" rx="13" fill="url(#aubrass)" stroke="#5a3414" stroke-width="1.5"/><rect x="49" y="121" width="242" height="88" rx="8" fill="#130d11"/>
 ${[0,1,2,3].map(i=>`<rect x="${54+i*60}" y="125" width="52" height="80" rx="5" fill="#261a1c" stroke="#7a5426" stroke-width="1.5"/><path d="M${64+i*60} 165H${96+i*60}" stroke="#7a5426" stroke-width="3" stroke-linecap="round" opacity=".8"/>`).join('')}
 ${rivet(36,122)+rivet(304,122)+rivet(36,208)+rivet(304,208)+rivet(36,165)+rivet(304,165)}
</svg>`
export function mount(root,api){
 const code=deal(api.seed)
 let slots=[null,null,null,null],rows=[],tries=0,done=false,wait
 root.innerHTML=`<style>${css}
 .au-left{display:grid;justify-items:center;gap:10px;flex:none}
 .au-stage{position:relative;width:min(40vw,50vh,350px)}
 .au-bot{display:block;width:100%;overflow:visible;filter:drop-shadow(0 6px 8px #0007)}
 .au-slot{position:absolute;top:54.5%;width:15.3%;height:34.5%;padding:0;border:0;background:none;border-radius:6px;display:grid;place-items:center}
 .au-slot svg{width:88%;height:94%;animation:auIn .22s ease-out;filter:drop-shadow(0 2px 2px #000a)}
 .au-slot:focus-visible{outline:3px solid #74fffc}
 @keyframes auIn{from{transform:translateY(-30%);opacity:0}}
 .au-keys{display:flex;gap:7px;justify-content:center}
 .au-keys button{width:52px;height:66px;padding:3px;border:1px solid #be9c65;border-radius:9px;background:linear-gradient(#3b2418,#1f120d);box-shadow:inset 0 1px #fff3,0 3px #0a0505;display:grid;place-items:center}
 .au-keys svg{width:100%;height:100%;transition:opacity .15s}
 .au-keys button:disabled svg{opacity:.18}
 .au-keys button:active{transform:translateY(2px)}
 .au-key{display:flex;gap:6px 16px;flex-wrap:wrap;justify-content:center;font-size:14.500px;color:#e9d6ac}
 .au-key span{display:inline-flex;align-items:center;gap:5px}.au-key svg{width:19px;height:19px}
 .au-tape{width:100%;display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
 .au-side{max-width:none;flex:0 1 430px;gap:10px}.au-side p{max-width:400px}
 .au-tick{height:47px;min-width:0;border-radius:6px;display:flex;align-items:center;justify-content:center;gap:2px;padding:3px 5px;background:#ffffff0a;border:1px dashed #c69a5755}
 .au-tick:not(.on){color:#c69a5788;font:700 15px var(--serif)}.au-tick:not(.on):before{content:attr(data-n)}
 .au-tick.on{background:linear-gradient(170deg,#fbeecb,#dcc08a);border:1px solid #8a6331;box-shadow:0 2px 4px #0007;animation:auPop .25s ease-out}
 .au-tick.on svg.au-m{width:22px;height:30px}
 .au-tick i{display:grid;grid-template-columns:15px 15px;gap:1px;margin-left:4px;padding:2px;border-radius:5px;background:#5b3a1d}
 .au-tick i svg{width:15px;height:15px}
 .au-tick.now{outline:2px solid #64f0ea}
 @keyframes auPop{from{transform:scale(.8);opacity:0}}
 .au-go{display:flex;align-items:center;justify-content:center;gap:12px;min-height:44px}
 .au-go .kt-say{text-align:left;max-width:250px}
 .au-arm{transition:transform .5s cubic-bezier(.3,1.5,.5,1)}.au-l{transform-origin:36px 134px}.au-r{transform-origin:304px 134px}
 .au-lid{transition:transform .35s,opacity .35s;transform-origin:0 30px}.au-pup{opacity:.55}
 .au-look .au-lid{transform:scaleY(.4)}.au-look .au-eye{fill:url(#auEye)}.au-look .au-pup{opacity:1}
 .au-awake .au-lid{opacity:0}.au-awake .au-eye{fill:url(#auEye)}.au-awake .au-pup{opacity:1}.au-awake .au-r{transform:rotate(-128deg)}.au-awake .au-l{transform:rotate(14deg)}
 .au-awake .au-bulb{fill:#fff0a6;filter:drop-shadow(0 0 8px #ffd257)}.au-awake .au-stage{filter:drop-shadow(0 0 18px #ffce6488)}
 .au-awake .au-slot svg{filter:drop-shadow(0 0 6px #ffe08a)}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.au-stage{width:min(80vw,34vh,400px)}.au-side{flex:none;width:100%;gap:9px}.au-go{order:-1}.au-tape{width:min(100%,520px)}}
 @media(max-width:480px) and (orientation:portrait){.au-tape{grid-template-columns:repeat(2,1fr)}.au-tick{height:41px}.au-keys{gap:5px}.au-keys button{width:49px;height:62px}.au-stage{width:min(72vw,30vh)}.au-left{gap:8px}}
 @media(max-height:520px) and (orientation:landscape){.au-stage{width:min(36vw,266px)}.au-left{gap:7px}.au-keys{gap:5px}.au-keys button{width:41px;height:52px}.au-side{gap:6px;max-width:none}.au-key{font-size:14px;gap:2px 14px}.au-tick{height:39px;padding:2px 3px}.au-tick.on svg.au-m{width:19px;height:26px}.au-tick i{margin-left:2px;grid-template-columns:13px 13px}.au-tick i svg{width:13px;height:13px}.au-tape{gap:5px;width:100%}.au-go{min-height:40px}.au-go .kt-say{max-width:215px;line-height:1.2}}
 @media(prefers-reduced-motion:reduce){.au-slot svg,.au-tick.on{animation:none}.au-arm,.au-lid{transition:none}}
 </style><div class="kt-wrap au"><div class="au-left"><div class="au-stage"><svg width="0" height="0" style="position:absolute" aria-hidden="true">${defs('au')}</svg>${robot}${[0,1,2,3].map(i=>`<button class="au-slot" data-slot="${i}" style="left:${(54+i*60)/3.4}%"></button>`).join('')}</div>
 <div class="au-keys">${kinds.map((k,i)=>`<button data-card="${i}" aria-label="${k.name} card">${card(i)}</button>`).join('')}</div></div>
 <div class="kt-side au-side"><p>Find the robot’s four different <strong>punch cards</strong>. Load four, press Test and read the lamps.</p>
 <div class="au-key"><span>${lamp(2)}right place</span><span>${lamp(1)}right card, wrong place</span></div>
 <div class="au-tape" aria-label="Your tickets"></div>
 <div class="au-go"><button class="kt-btn gold" data-test>Test</button><span class="kt-say" role="status">Tap a card to load it.</span></div></div></div>`
 const wrap=root.querySelector('.au'),say=root.querySelector('.kt-say'),tape=root.querySelector('.au-tape'),test=root.querySelector('[data-test]'),holes=[...root.querySelectorAll('.au-slot')],keys=[...root.querySelectorAll('[data-card]')]
 const paint=()=>{
  holes.forEach((b,i)=>{const k=slots[i];if(b.dataset.k!==String(k)){b.dataset.k=String(k);b.innerHTML=k===null?'':card(k)}b.setAttribute('aria-label',`Slot ${i+1}, ${k===null?'empty':kinds[k].name+' card. Tap to take it out'}`)})
  keys.forEach((b,i)=>b.disabled=done||slots.includes(i));test.disabled=done||slots.includes(null)
 }
 const print=()=>{tape.innerHTML=Array.from({length:9},(_,i)=>{const t=rows[i];if(!t)return `<div class="au-tick" data-n="${i+1}"></div>`;const [a,b]=t.s;return `<div class="au-tick on${i===rows.length-1?' now':''}" role="img" aria-label="${t.r.map(k=>kinds[k].name).join(', ')}: ${a} in the right place, ${b} in the wrong place">${t.r.map(k=>card(k,'au-m')).join('')}<i>${[0,1,2,3].map(n=>lamp(n<a?2:n<a+b?1:0)).join('')}</i></div>`}).join('')}
 const press=e=>{
  const b=e.target.closest('button');if(!b||done||!root.contains(b))return
  if(b.dataset.card!==undefined){const at=slots.indexOf(null);if(at<0){say.textContent='All four slots are full. Tap a slot to empty it.';return}slots[at]=+b.dataset.card;api.fx('clink');paint();say.textContent=slots.includes(null)?'':'Ready. Press Test.'}
  else if(b.dataset.slot!==undefined){const i=+b.dataset.slot;if(slots[i]===null)return;slots[i]=null;api.fx('paper');paint();say.textContent=''}
  else if(b.dataset.test!==undefined&&!slots.includes(null)){
   const s=score(code,slots);tries++
   if(rows.length===9){rows=[...rows].sort((p,q)=>q.s[0]*1.5+q.s[1]-p.s[0]*1.5-p.s[1]).slice(0,3)}
   rows.push({r:[...slots],s});print()
   if(s[0]===4){done=true;paint();wrap.classList.add('au-awake');root.querySelector('.au-mouth').setAttribute('d','M150 77Q170 92 190 77');say.textContent='The robot wakes up and waves!';api.fx('spark');api.solve();return}
   api.fx('gear');wrap.classList.add('au-look');clearTimeout(wait);wait=setTimeout(()=>wrap.classList.remove('au-look'),900)
   say.textContent=rows.length===9?'The tape is full. On your next test it keeps your three best tickets.':s[0]+s[1]===0?'None of these belong. That is a big help!':`${s[0]} in the right place, ${s[1]} in the wrong place.`
  }
 }
 print();paint();root.addEventListener('click',press)
 return ()=>{clearTimeout(wait);root.removeEventListener('click',press)}
}
