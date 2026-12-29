// The shells sing three songs. Each one must be played back from the last note to the first.
import {rng,css,ui} from '../kit.js'
const rounds=[3,4,5],beat=640
const names=['pink fan','golden snail','green tower','purple cowrie','orange conch','white sand dollar']
function plan(seed){
 const r=rng(seed*13+29)
 return rounds.map(n=>{for(;;){const s=[];while(s.length<n){const k=r.int(6);if(k!==s.at(-1))s.push(k)}
  if(new Set(s).size>=Math.min(n,3)&&s.some((k,i)=>k!==s[n-1-i]))return s}})
}
export const answer=plan
export function hints(seed){
 const p=plan(seed),say=s=>[...s].reverse().map(k=>names[k]).join(', ')
 return ['Press Listen and say the shells out loud as they light up. Then start with the last shell you heard.',
  `The first song ends with the ${names[p[0].at(-1)]}, so tap that shell first. The pearls fill from right to left to help you.`,
  `Play this. First song: ${say(p[0])}. Second song: ${say(p[1])}. Third song: ${say(p[2])}.`]
}
// six different shells, each drawn in a 120 by 110 space around 0,0
const lin=(id,a,b,c)=>`<linearGradient id="sg${id}" x1=".2" y1="0" x2=".7" y2="1"><stop stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`
const paints=`<defs>${lin('a','#ffe3ea','#ff9fb8','#d2577f')}${lin('b','#fff3c4','#f2b944','#a8691b')}${lin('c','#d4fff0','#43c0a4','#13705f')}${lin('d','#f1ddff','#a66fd3','#5b2f8a')}${lin('e','#ffe6c8','#f58a4b','#b3401f')}${lin('f','#ffffff','#f1e4cc','#bda681')}<radialGradient id="sgh"><stop stop-color="#fffbe0"/><stop offset=".35" stop-color="#ffe98c" stop-opacity=".9"/><stop offset="1" stop-color="#ffd25a" stop-opacity="0"/></radialGradient></defs>`
const fan=[...Array(9)].map((_,i)=>{const a=(200+i*17.5)*Math.PI/180;return [Math.cos(a),Math.sin(a)]})
const art=[
 `<path d="M-14 38Q-52 24-47-4 -44-30-30-32-22-46-10-42 0-50 10-42 22-46 30-32 44-30 47-4 52 24 14 38Z" fill="url(#sga)" stroke="#8b2f52" stroke-width="3" stroke-linejoin="round"/>${fan.map(([x,y])=>`<path d="M${x*9} 34L${x*42} ${y*40+2}" stroke="#b9476f" stroke-width="2.6" stroke-linecap="round" opacity=".75"/>`).join('')}<path d="M-38-6Q0-34 38-6M-30 10Q0-12 30 10" stroke="#fff" stroke-width="3" fill="none" opacity=".45"/><path d="M-22 44-14 33H14L22 44Q0 50-22 44Z" fill="#ffc6d4" stroke="#8b2f52" stroke-width="3" stroke-linejoin="round"/>`,
 `<path d="M46 22Q52-28 6-40-42-44-46 4-44 42 2 43 40 44 46 22Z" fill="url(#sgb)" stroke="#7a4710" stroke-width="3"/><path d="M46 22Q24 6 20 26 12 40-6 42 38 48 46 22Z" fill="#fff0c9" stroke="#7a4710" stroke-width="3" stroke-linejoin="round"/><path d="M22 20Q34-20 2-26-30-26-31 4-28 28-4 27 14 24 13 6 9-9-4-9-16-7-15 5-11 13-3 11 2 7-2 3" fill="none" stroke="#8a5414" stroke-width="4.5" stroke-linecap="round"/><path d="M-36-12Q-26-34-2-35" stroke="#fffbe2" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>`,
 `<path d="M4-52Q10-50 12-40L36 30Q38 44 14 46-20 50-30 34-32 28-26 20L-4-42Q-2-52 4-52Z" fill="url(#sgc)" stroke="#0b4a40" stroke-width="3" stroke-linejoin="round"/><path d="M-7-32Q4-24 15-30M-13-16Q6-5 21-15M-19 0Q6 14 27 2M-26 18Q6 33 33 19" stroke="#0b5a4d" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-3-36-22 22" stroke="#eafff8" stroke-width="5" stroke-linecap="round" opacity=".65"/><path d="M-4 38Q6 24 24 32 28 44 10 45-2 46-4 38Z" fill="#0a4a42" stroke="#eafff8" stroke-width="2.5"/>`,
 `<ellipse rx="50" ry="35" fill="url(#sgd)" stroke="#3c1a63" stroke-width="3"/><path d="M-42 4Q-20-8 0 0T42-3Q24 18 0 12T-42 4Z" fill="#2e124e"/><path d="M-32 1v7M-22-3v9M-12-3v10M-2-1v12M8 0v12M18 0v10M28-2v10" stroke="#f7e8ff" stroke-width="3.6" stroke-linecap="round"/><g fill="#f7e8ff" opacity=".85"><circle cx="-22" cy="-18" r="4"/><circle cx="-6" cy="-24" r="3"/><circle cx="11" cy="-18" r="4.5"/><circle cx="27" cy="-15" r="3"/><circle cx="-14" cy="23" r="3.4"/><circle cx="8" cy="25" r="4"/><circle cx="24" cy="20" r="3"/></g>`,
 `<path d="M-50-14-34-18-30-34-14-32-4-46 10-36 28-38 32-22Q52-8 40 18 26 44-8 47L-14 36Q-20 20-30 10Z" fill="url(#sge)" stroke="#7a2611" stroke-width="3" stroke-linejoin="round"/><path d="M-34-18Q-24-8-26 6M-14-32Q0-14-10 14M10-36Q26-14 12 16" stroke="#a33a1c" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M32-22Q52-8 40 18 26 44-8 47-14 36 2 20 22 2 32-22Z" fill="#ffd0c2" stroke="#7a2611" stroke-width="3" stroke-linejoin="round"/><path d="M30-4Q26 22 2 36 8 20 30-4Z" fill="#c9503f"/><path d="M-26-20-6-34" stroke="#fff4e2" stroke-width="4.5" stroke-linecap="round" opacity=".75"/>`,
 `<circle r="42" fill="url(#sgf)" stroke="#7d6a48" stroke-width="3"/><g fill="#d9c49c" stroke="#8f7a52" stroke-width="2.4">${[0,72,144,216,288].map(a=>`<path d="M0-5Q9-18 0-32-9-18 0-5Z" transform="rotate(${a})"/>`).join('')}</g><circle r="4.5" fill="#8f7a52"/><g fill="#8f7a52">${[36,108,180,252,324].map(a=>`<path d="M0-27Q3-32 0-37-3-32 0-27Z" transform="rotate(${a})"/>`).join('')}</g><path d="M-32-14Q-24-30-8-35" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`
]
const mini=k=>`<svg viewBox="-60 -56 120 112" aria-hidden="true">${art[k]}</svg>`
const shore=()=>{const r=rng(8);return `<svg class="sg-shore" viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="sgsand" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#c79457"/><stop offset=".25" stop-color="#e2b676"/><stop offset="1" stop-color="#f3d297"/></linearGradient><linearGradient id="sgsea" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0f7f95"/><stop offset="1" stop-color="#4fd0c0"/></linearGradient></defs>
 <rect width="600" height="400" fill="url(#sgsand)"/><path d="M0 0H600V88Q560 104 505 92T400 98 300 90 190 100 90 92 0 99Z" fill="#a87440" opacity=".55"/><path d="M0 0H600V74Q560 90 505 78T400 84 300 76 190 86 90 78 0 85Z" fill="url(#sgsea)"/><path class="sg-foam" d="M-20 85Q40 72 90 78T190 86 300 76 400 84 505 78 620 74" stroke="#f4fffb" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M20 30q22-9 44 0t44 0M250 20q22-9 44 0t44 0M470 34q22-9 44 0t44 0" stroke="#c8fff2" stroke-width="3" fill="none" opacity=".5"/>
 ${[...Array(60)].map(()=>`<circle cx="${r.int(600)}" cy="${115+r.int(280)}" r="${1+r.next()*2.6}" fill="${r.pick(['#a87440','#fff1cf','#c98f8f','#8f7a66'])}" opacity=".6"/>`).join('')}<path d="M30 200q60-14 120 0t120 0M330 230q60-14 120 0t120 0M60 380q60-14 120 0t120 0" stroke="#b98448" stroke-width="3" fill="none" opacity=".4"/></svg>`}
export function mount(root,api){
 const songs=plan(api.seed)
 let round=0,state='idle',played=[],timers=[],done=false
 const later=(f,ms)=>timers.push(setTimeout(f,ms)),stop=()=>{timers.forEach(clearTimeout);timers=[]}
 root.innerHTML=`<style>${css}
 .sg-board{position:relative;padding:7px;aspect-ratio:1.5}
 .sg-in{position:relative;height:100%;border-radius:10px;overflow:hidden;display:grid;grid-template-rows:22% minmax(0,1fr);box-shadow:inset 0 2px 12px #3a1d0a88}
 .sg-shore{position:absolute;inset:0;width:100%;height:100%}
 .sg-foam{animation:sgFoam 5s ease-in-out infinite alternate}@keyframes sgFoam{to{transform:translate(8px,7px)}}
 .sg-pearls{position:relative;display:flex;align-items:center;justify-content:center;gap:clamp(8px,1.6vw,16px)}
 .sg-pearls i{position:relative;width:clamp(33px,10.5%,50px);aspect-ratio:1;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 28%,#fff,#dff4f0 38%,#8db9bd 78%,#4d7d86);box-shadow:0 3px 6px #02303c99;transition:transform .2s,box-shadow .2s;font-style:normal}
 .sg-pearls i svg{width:84%;animation:sgPop .25s}@keyframes sgPop{from{transform:scale(.2)}}
 .sg-pearls i.now{box-shadow:0 0 0 4px #ffe27a,0 0 16px #ffd45c;transform:scale(1.08)}
 .sg-pearls i.hear{background:radial-gradient(circle at 40% 35%,#fffef0,#ffe58a 60%,#e2a43a);box-shadow:0 0 20px #ffe27a;transform:scale(1.18)}
 .sg-shells{position:relative;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:minmax(0,1fr) minmax(0,1fr);padding:1.5% 3% 2.5%;gap:3%}
 .sg-shells button{all:unset;position:relative;cursor:pointer;display:grid;place-items:center;-webkit-tap-highlight-color:transparent;min-height:0;min-width:0}
 .sg-shells button:focus-visible{outline:3px solid #0d7f86;outline-offset:-2px;border-radius:18px}
 .sg-shells svg{position:absolute;inset:0;height:100%;width:100%;overflow:visible}
 .sg-body{transition:transform .16s ease-out;transform-origin:0 40px}
 .sg-halo,.sg-note{opacity:0;transition:opacity .16s}
 .sg-shells .lit .sg-body{transform:translateY(-7px) scale(1.13)}
 .sg-shells .lit .sg-halo{opacity:1}
 .sg-shells .lit .sg-note{opacity:1;animation:sgNote .6s ease-out}@keyframes sgNote{from{transform:translateY(18px)}}
 .sg-shells button:active .sg-body{transform:scale(.95)}
 .sg-board.playing .sg-shells button{cursor:default}
 .sg-board.won{box-shadow:0 0 0 3px #ffe9a0,0 0 34px #ffc85a}
 .sg-board.won .sg-halo{opacity:.85}
 .sg-steps{display:flex;gap:8px;align-items:center;font-size:15px;color:#cfe9ea}
 .sg-steps i{width:13px;height:13px;border-radius:50%;border:2px solid #d5a65c}.sg-steps i.ok{background:#ffd777;box-shadow:0 0 8px #ffd777}
 @media(prefers-reduced-motion:reduce){.sg-foam,.sg-pearls i svg,.sg-shells .lit .sg-note{animation:none}.sg-body{transition:none}.sg-shells .lit .sg-body{transform:none}}
 </style><div class="kt-wrap" data-state="idle"><div class="sg-board kt-panel kt-wide"><div class="sg-in">${shore()}<div class="sg-pearls"></div><div class="sg-shells">${art.map((a,i)=>`<button data-k="${i}" aria-label="${names[i]}"><svg viewBox="-66 -60 132 118">${i?'':paints}<circle class="sg-halo" r="66" fill="url(#sgh)"/><ellipse cx="3" cy="47" rx="40" ry="8" fill="#6b431c" opacity=".3"/><g class="sg-body">${a}</g><g class="sg-note"><path d="M34-34V-56L50-60V-39" stroke="#3b2110" stroke-width="4" fill="none" stroke-linejoin="round"/><ellipse cx="29" cy="-33" rx="7" ry="5" fill="#3b2110"/><ellipse cx="45" cy="-38" rx="7" ry="5" fill="#3b2110"/></g></svg></button>`).join('')}</div></div></div>
 <div class="kt-side"><p>Listen to the song. Then play it <strong>backwards</strong>: the last shell first.</p><div class="sg-steps"></div><span class="kt-say" role="status"></span><button class="kt-btn gold" data-listen>${ui.play}<span>Listen</span></button></div></div>`
 const $=q=>root.querySelector(q),wrap=$('.kt-wrap'),say=$('.kt-say'),board=$('.sg-board'),shells=[...root.querySelectorAll('[data-k]')]
 const set=s=>{state=s;wrap.dataset.state=s;board.classList.toggle('playing',s!=='turn');$('[data-listen]').disabled=s==='playing'||s==='pause'||s==='won'}
 const paint=(hear=-1)=>{
  const n=songs[Math.min(round,2)].length
  $('.sg-pearls').innerHTML=Array.from({length:n},(_,i)=>{const back=n-1-i;return `<i class="${i===hear?'hear':state==='turn'&&back===played.length?'now':''}">${played[back]!==undefined?mini(played[back]):''}</i>`}).join('')
  $('.sg-steps').innerHTML='Song '+Math.min(3,round+1)+' of 3 '+songs.map((_,i)=>`<i class="${i<round?'ok':''}"></i>`).join('')
 }
 const light=(k,ms=430)=>{const b=shells[k];b.classList.add('lit');api.tone(k);later(()=>b.classList.remove('lit'),ms)}
 const sing=()=>{
  stop();shells.forEach(b=>b.classList.remove('lit'));played=[];set('playing');say.textContent='Listen and watch…';paint()
  const s=songs[round];s.forEach((k,i)=>later(()=>{light(k);paint(i)},350+i*beat))
  later(()=>{set('turn');paint();say.textContent='Your turn. Start with the last shell.'},420+s.length*beat)
 }
 const click=e=>{
  const b=e.target.closest('button');if(!b||done)return
  if('listen' in b.dataset){if(state==='idle'||state==='turn'){$('[data-listen] span').textContent='Listen again';sing()}return}
  const k=+b.dataset.k
  if(state==='idle'){light(k);say.textContent='Press Listen to hear the song.';return}
  if(state!=='turn')return
  light(k,300);const s=songs[round],want=s[s.length-1-played.length]
  if(k!==want){set('pause');board.classList.add('kt-shake');say.textContent=played.length?'Not quite. Hear it once more.':'Start with the last shell. Hear it once more.';later(()=>api.fx('error'),180);later(()=>{board.classList.remove('kt-shake');sing()},1500);return}
  played.push(k);paint()
  if(played.length<s.length)return
  round++
  if(round===3){done=true;set('won');paint();board.classList.add('won');say.textContent='The whole beach is singing!';later(()=>api.fx('magic'),350);api.solve();[0,1,2,3,4,5].forEach(i=>later(()=>{shells[i].classList.add('lit');later(()=>shells[i].classList.remove('lit'),500)},300+i*110));return}
  set('pause');paint();say.textContent=round===2?'Beautiful! One more song.':'Yes! The next song is longer.';later(()=>api.fx('spark'),250);later(()=>{played=[];sing()},1700)
 }
 paint();root.addEventListener('click',click)
 return ()=>{stop();root.removeEventListener('click',click)}
}
