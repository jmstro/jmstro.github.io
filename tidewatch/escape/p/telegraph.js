// Read the tower's blinking lamp with the code card, find the reply, and tap it out on the telegraph key.
import {rng,css,ui,defs} from '../kit.js'
const morse={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..'}
const calls=[['MIST','MAST','MOST','MUST'],['WIND','WAND','WINK','KIND'],['LAMP','LIMP','LUMP','CAMP'],['BOAT','GOAT','COAT','BEAT'],['BELL','BALL','BULL','BILL'],['SAND','SEND','LAND','HAND'],['RING','KING','WING','SING'],['STAR','SCAR','STAY','STIR'],['MOON','NOON','SOON','MOOD'],['RAIN','RUIN','GAIN','MAIN']]
const replies=['SUN','FOG','SKY','SEA','OWL','FOX','MAP','KEY','PIE','ICE','JOY','BEE','TEA','CUP','HAT','RUG']
function plan(seed){
 const r=rng(seed*29+13),words=r.shuffle(r.pick(calls)),back=r.shuffle(replies).slice(0,4)
 const letters=[...new Set([...words.join(''),...back.join('')])].sort()
 return {words,back,call:words[0],reply:back[0],rows:r.shuffle([0,1,2,3]).map(i=>[words[i],back[i]]),letters}
}
export const answer=seed=>[...plan(seed).reply].map(c=>morse[c])
const say=c=>[...morse[c]].map(x=>x==='.'?'dot':'dash').join(' ')
export function hints(seed){
 const {call,reply}=plan(seed)
 return ['Press Watch the lamp. A short blink is a dot and a long blink is a dash. The paper strip writes them down. The code card tells you the letters.','The tower says '+call+'. Now look at the lower part of the code card to see what we must answer.',
  'Answer '+reply+'. '+[...reply].map((c,i)=>'Letter '+(i+1)+', '+c+': '+say(c)).join('. ')+'. Press Next after each letter and Send at the end.']
}
const marks=(code,s=1,ink='#3b2413')=>{let x=0,d='';for(const c of code){if(c==='.'){d+=`<circle cx="${x+4}" cy="8" r="4"/>`;x+=13}else{d+=`<rect x="${x}" y="4.500" width="17" height="7" rx="2"/>`;x+=22}}const w=x-5;return `<svg viewBox="0 0 ${w} 16" width="${w*s}" height="${16*s}" fill="${ink}" aria-label="${[...code].map(c=>c==='.'?'dot':'dash').join(' ')}">${d}</svg>`}
export function clue(seed){
 const {letters,rows}=plan(seed)
 return `<div style="padding:10px 12px;border-radius:12px;background:linear-gradient(120deg,#f6e6bd,#dcc088);color:#3b2413;font-family:Lora,serif;box-shadow:inset 0 0 0 3px #b98a45,inset 0 0 0 5px #f6e6bd">
 <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:3px 6px">${letters.map(c=>`<div style="display:flex;align-items:center;gap:8px;padding:1px 6px;border-radius:6px;background:#fff8;font-weight:700;font-size:1.12rem;line-height:1.3">${c}${marks(morse[c],.78)}</div>`).join('')}</div>
 <div style="margin:8px 0 5px;font-weight:700;font-size:1rem;color:#8a2a1c">When the tower says, we answer:</div>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(112px,1fr));gap:5px">${rows.map(([a,b])=>`<div style="padding:4px 5px;border-radius:7px;background:#143f50;color:#ffe9b8;font-weight:700;font-size:1.02rem;white-space:nowrap">${a} <span style="color:#7ff0de">→</span> ${b}</div>`).join('')}</div></div>`
}
const slats=[-30,-15,0,15,30]
export function mount(root,api){
 const {call,reply}=plan(api.seed),need=[...reply].map(c=>morse[c])
 let sent=['','',''],at=0,done=false,timers=[],busy=false,shake
 root.innerHTML=`<style>${css}
 .tg-board{width:min(64vw,500px)}.tg-board svg.tg-art{display:block;width:100%}
 .tg-lit{opacity:0;transition:opacity .09s}.tg-on .tg-lit{opacity:1}.tg-slat{transition:transform .09s;transform-box:fill-box;transform-origin:50% 50%}.tg-on .tg-slat{transform:scaleY(.28)}
 .tg-tape rect,.tg-tape circle{transition:opacity .15s}.tg-tape .wait{opacity:0}
 .tg-watch{position:absolute;left:50%;transform:translateX(-50%);bottom:25%;white-space:nowrap}
 .tg-slots{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;max-width:280px}
 .tg-slots button{min-height:50px;min-width:0;border-radius:9px;border:2px solid #b98a45;background:linear-gradient(120deg,#f6e6bd,#dcc088);display:grid;place-items:center;color:#3b2413;padding:3px;position:relative;font:700 1.150rem Lora,serif}
 .tg-slots button.at{border-color:#64f0ea;box-shadow:0 0 0 2px #64f0ea,0 0 14px #35c8c0}.tg-slots button.good{background:linear-gradient(120deg,#c9ffe9,#7fdcc0)}.tg-slots button:focus-visible{outline:3px solid #fff}
 .tg-slots svg{max-width:100%}
 .tg-keys{display:grid;grid-template-columns:1fr 1fr auto;gap:8px;width:100%;max-width:280px}
 .tg-key{min-height:54px;border-radius:14px;border:2px solid #ffe7a6;background:linear-gradient(#ffe6a4,#d99a3c 55%,#a8682a);box-shadow:inset 0 2px #fff8,0 4px #5b3413,0 7px 10px #0007;display:grid;place-items:center;color:#3b210d;font:900 14px Nunito,sans-serif;gap:0;padding:2px 8px}
 .tg-key:active{transform:translateY(3px);box-shadow:inset 0 2px #fff8,0 1px #5b3413}.tg-key:focus-visible{outline:3px solid #74fffc}
 .tg-key i{display:block;height:12px;border-radius:6px;background:#3b210d;margin:4px 0 1px}
 .tg-send{width:100%;max-width:280px}
 .tg-won .tg-win{opacity:1}.tg-win{opacity:0;transition:opacity .6s}
 @media(max-height:520px) and (orientation:landscape){.tg-board{width:min(50vw,430px,calc((100dvh - 112px)*1.52))}.tg-side{gap:7px!important}.tg-slots button{min-height:42px}.tg-key{min-height:46px}.tg-watch{font-size:14.500px;padding:5px 14px}.tg-side p{font-size:14.500px!important}}
 @media(orientation:portrait){.tg-board{width:min(100%,560px)}}@media(prefers-reduced-motion:reduce){.tg-slat{transition:none}}
 </style><div class="kt-wrap tg-wrap"><div class="kt-panel kt-wide tg-board"><div class="kt-well"><svg class="tg-art" viewBox="0 0 520 340" role="img" aria-label="Signal lamp on the far tower">${defs('tg')}
 <defs><linearGradient id="tgsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#113a78"/><stop offset=".6" stop-color="#4e93cf"/><stop offset="1" stop-color="#f3d6b0"/></linearGradient><linearGradient id="tgdrum" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0d4a4c"/><stop offset=".3" stop-color="#3bb7ac"/><stop offset=".6" stop-color="#1c7f7e"/><stop offset="1" stop-color="#0a3438"/></linearGradient></defs>
 <rect width="520" height="340" fill="url(#tgsky)"/><g fill="#fff"><path opacity=".35" d="M-20 90q20-30 60-14 24-34 70-10 44-8 44 22 0 18-30 18H-4Q-34 106-20 90ZM380 70q14-26 48-12 20-28 58-8 40-6 40 20 0 16-28 16H392Q364 88 380 70Z"/><path opacity=".6" d="M-20 262Q20 196 84 226 120 186 176 214 214 180 262 208 320 172 366 212 420 178 462 214 500 196 550 240V340H-20Z"/><path opacity=".75" d="M-20 288Q40 238 92 258 140 226 196 254 260 222 312 254 372 226 424 256 470 236 550 276V340H-20Z"/></g>
 <g><path d="M206 250L216 190H304L314 250Z" fill="#efe3cf" stroke="#4b3524" stroke-width="2"/><path d="M212 214H308M209 232H311M236 190V214M284 190V214M222 214V232M260 214V232M298 214V232" stroke="#a98f70" stroke-width="1.800"/><path d="M196 180H324V194H196Z" fill="url(#tgbrass)" stroke="#4e2d10" stroke-width="1.500"/>${[208,234,260,286,312].map(x=>`<circle cx="${x}" cy="187" r="2.500" fill="#5b3413"/>`).join('')}</g>
 <path d="M186 104V166Q186 182 204 182H316Q334 182 334 166V104" fill="none" stroke="#3f230c" stroke-width="15"/><path d="M186 104V166Q186 182 204 182H316Q334 182 334 166V104" fill="none" stroke="url(#tgbrass)" stroke-width="11"/>
 <g transform="translate(260 100)"><circle class="tg-lit" r="170" fill="url(#tgglow)"/><circle r="74" fill="url(#tgdrum)" stroke="#06262a" stroke-width="3"/><circle r="66" fill="none" stroke="#3f230c" stroke-width="15"/><circle r="66" fill="none" stroke="url(#tgbrass)" stroke-width="11.500"/>${[...Array(12)].map((_,i)=>`<circle cx="${(66*Math.cos(i*Math.PI/6)).toFixed(1)}" cy="${(66*Math.sin(i*Math.PI/6)).toFixed(1)}" r="2.800" fill="#5b3413"/>`).join('')}
 <circle r="54" fill="#1a2430"/><circle class="tg-lit" r="54" fill="#fff0ae"/><circle class="tg-lit" r="30" fill="#fffdf0"/><circle r="54" fill="none" stroke="#04141d" stroke-width="3"/>
 ${slats.map(y=>{const w=Math.sqrt(52*52-y*y);return `<rect class="tg-slat" x="${-w}" y="${y-6.700}" width="${w*2}" height="13.400" rx="3" fill="url(#tgsteel)" stroke="#22303c" stroke-width="1.200"/>`}).join('')}
 <path d="M-92 0H-74M74 0H92" stroke="url(#tgbrass)" stroke-width="12"/><circle cx="-74" r="10" fill="url(#tgbrass)" stroke="#4e2d10" stroke-width="1.500"/><circle cx="74" r="10" fill="url(#tgbrass)" stroke="#4e2d10" stroke-width="1.500"/><path d="M-13-76H13L9-90H-9Z" fill="url(#tgbrass)" stroke="#4e2d10"/><circle cy="-93" r="6" fill="#c43d36" stroke="#541317"/></g>
 <g><path d="M0 268H520V340H0Z" fill="url(#tgwood)"/><path d="M0 268H520" stroke="#f0c878" stroke-width="4"/><path d="M0 332H520" stroke="#2a140a" stroke-opacity=".5"/><rect x="26" y="280" width="468" height="46" rx="5" fill="#1c0d06"/><path d="M34 283H486L483 288 486 293 483 298 486 303 483 308 486 313 483 318 486 323H34Z" fill="url(#tgpaper)"/><g class="tg-tape"></g><g><rect x="12" y="272" width="26" height="62" rx="5" fill="url(#tgbrass)" stroke="#4e2d10" stroke-width="1.500"/><circle cx="25" cy="284" r="3" fill="#5b3413"/><circle cx="25" cy="322" r="3" fill="#5b3413"/></g></g>
 <g class="tg-win" fill="none" stroke="#fff6c8" stroke-width="5" stroke-linecap="round"><path d="M150 40L122 24M142 88H108M150 136L122 152M370 40L398 24M378 88H412M370 136L398 152"/></g></svg>
 <button type="button" class="kt-btn gold tg-watch" data-do="watch">${ui.play}<span>Watch the lamp</span></button></div></div>
 <div class="kt-side tg-side"><p>The far tower is blinking a word. Read it with the <strong>code card</strong>. The card also tells you what to <b>answer</b>.</p>
 <div class="tg-slots">${[0,1,2].map(i=>`<button type="button" data-slot="${i}"></button>`).join('')}</div>
 <div class="tg-keys"><button type="button" class="tg-key" data-key="." aria-label="Dot"><i style="width:12px"></i>Dot</button><button type="button" class="tg-key" data-key="-" aria-label="Dash"><i style="width:38px"></i>Dash</button><button type="button" class="kt-key" data-do="back" aria-label="Rub out">${ui.back}</button></div>
 <button type="button" class="kt-btn tg-send" data-do="next"></button><span class="kt-say" role="status"></span></div></div>`
 const wrap=root.querySelector('.kt-wrap'),tape=root.querySelector('.tg-tape'),slots=[...root.querySelectorAll('[data-slot]')],next=root.querySelector('[data-do=next]'),watch=root.querySelector('[data-do=watch]'),say=root.querySelector('.kt-say'),board=root.querySelector('.tg-board')
 // the strip: every letter sits in its own part, with a thin red line between letters
 const total=[...call].reduce((n,c)=>n+[...morse[c]].reduce((s,m)=>s+(m==='.'?14:25),0)+26,-26),k=Math.min(1.500,424/total);let x=262-total*k/2,strip='';const step=[]
 ;[...call].forEach((c,i)=>{if(i){strip+=`<path d="M${x-14*k} 288V318" stroke="#b9483a" stroke-width="2" stroke-dasharray="3 4"/>`}
  for(const m of morse[c]){strip+=m==='.'?`<circle class="wait" cx="${x+4.500*k}" cy="303" r="${4.800*k}" fill="#3b2413"/>`:`<rect class="wait" x="${x}" y="${303-4.200*k}" width="${19*k}" height="${8.400*k}" rx="2" fill="#3b2413"/>`;step.push([m,i]);x+=(m==='.'?14:25)*k}x+=26*k})
 tape.innerHTML=strip
 const ink=[...tape.querySelectorAll('.wait')]
 const later=(f,ms)=>timers.push(setTimeout(f,ms))
 const halt=()=>{timers.forEach(clearTimeout);timers=[];board.classList.remove('tg-on');busy=false}
 function blink(){
  halt();busy=true;ink.forEach(e=>e.classList.add('wait'));let t=450;watch.style.visibility='hidden';say.textContent='Watch the lamp...'
  step.forEach(([m,l],i)=>{const long=m==='-'?950:320;later(()=>{board.classList.add('tg-on');api.tone(m==='-'?1:3)},t);t+=long;later(()=>{board.classList.remove('tg-on');ink[i].classList.remove('wait')},t);t+=step[i+1]&&step[i+1][1]!==l?900:330})
  later(()=>{busy=false;watch.style.visibility='';watch.querySelector('span').textContent='Watch again';say.textContent='The strip shows what the lamp said.'},t)
 }
 function paint(){
  slots.forEach((b,i)=>{b.innerHTML=done?reply[i]:sent[i]?marks(sent[i],1):'';b.classList.toggle('at',!done&&i===at);b.classList.toggle('good',done);b.setAttribute('aria-label','Letter '+(i+1)+': '+(sent[i]?[...sent[i]].map(c=>c==='.'?'dot':'dash').join(' '):'empty'))})
  next.innerHTML=at===2?ui.check+'Send':ui.right+'Next letter';next.disabled=done
 }
 function press(e){
  const b=e.target.closest('button');if(!b||done)return;const d=b.dataset
  if(d.do==='watch'){api.fx('gear');blink();return}
  if(d.slot){at=+d.slot;api.fx('tap');paint();return}
  if(d.key){if(sent[at].length>3){api.fx('error');say.textContent='No letter has more than four marks.';return}sent[at]+=d.key;api.tone(d.key==='-'?1:3);if(!busy)say.textContent='';paint();return}
  if(d.do==='back'){if(sent[at])sent[at]=sent[at].slice(0,-1);else if(at)at--;api.fx('paper');paint();return}
  if(!sent[at]){say.textContent='Tap dots and dashes for this letter first.';api.fx('tap');return}
  if(at<2){at++;api.fx('click');paint();return}
  const empty=sent.indexOf('');if(empty>=0){at=empty;paint();return}
  if(sent.every((s,i)=>s===need[i])){done=true;halt();watch.style.visibility='hidden';paint();board.classList.add('tg-on');wrap.classList.add('tg-won');say.textContent='The tower heard us!';api.fx('bell');api.solve();return}
  api.fx('error');const n=sent.findIndex((s,i)=>s!==need[i]);at=n;paint();say.textContent='The tower did not understand. Check your answer with the code card.';board.classList.add('kt-shake');clearTimeout(shake);shake=setTimeout(()=>board.classList.remove('kt-shake'),520)
 }
 paint();wrap.addEventListener('click',press)
 return ()=>{halt();clearTimeout(shake);wrap.removeEventListener('click',press)}
}
