// Read the message on the signal line. The flag book tells which flag is which letter.
import {rng,css,ui} from '../kit.js'
const words=['STORM','BRAVE','WATER','LIGHT','NORTH','CLOUD','PEARL','SHORE','MAPLE','CORAL','TIGER','PLANT','GHOST','BREAD','HOUSE']
const dyes=['#d9433b','#3f83d6','#f0bb3f','#46a86a','#f0ead9','#8d59b5','#ee8135','#27a59c']
const signs=['<circle r="13"/>','<path d="M-14-14L14 14M14-14L-14 14" stroke-width="8" fill="none"/>','<path d="M0-17L17 0 0 17-17 0Z"/>','<rect x="-23" y="-6" width="46" height="12"/>','<path d="M0-16L5-5 17-5 7 3 11 15 0 8-11 15-7 3-17-5-5-5Z"/>','<rect x="-6" y="-19" width="12" height="38"/>','<path d="M-23-19H23L0 0Z"/>','<path d="M-12-19h12v38h-12z"/>']
function plan(seed){
 const r=rng(seed*31+5),word=words[r.int(words.length)]
 const extra=r.shuffle([...'ABCDEFGHIKLMNOPRSTUVW'].filter(c=>!word.includes(c))).slice(0,3)
 const letters=r.shuffle([...new Set(word),...extra]).slice(0,8),d=r.shuffle([0,1,2,3,4,5,6,7]),k=r.shuffle([0,1,2,3,4,5,6,7])
 const flags=Object.fromEntries(letters.map((c,i)=>[c,[d[i],k[i]]]))
 return {word,letters,flags}
}
const cloth=([d,s],w='100%')=>{const ink=d===4||d===2?'#1d3a6b':'#fff6dc';return `<svg viewBox="-27 -23 54 46" width="${w}" aria-hidden="true"><path d="M-25-20Q-12-15 0-19T25-20V20Q12 15 0 19T-25 20Z" fill="${dyes[d]}" stroke="#10222c" stroke-width="2"/><path d="M-25-20Q-12-15 0-19V19Q-12 15-25 20Z" fill="#fff" opacity=".12"/><g fill="${ink}" stroke="${ink}" transform="scale(.86)">${signs[s]}</g></svg>`}
export const answer=seed=>plan(seed).word
export function hints(seed){
 const {word}=plan(seed)
 return ['The flag book on the stand shows a letter for every flag. Open it with the book button.','The first flag is '+word[0]+' and the last flag is '+word[4]+'. The word is something you could meet on this voyage.','Spell '+word+'. Tap the letters '+[...word].join(', ')+' in that order.']
}
export function clue(seed){
 const {letters,flags}=plan(seed)
 return `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:9px;padding:12px;border-radius:12px;background:linear-gradient(120deg,#f3e2b8,#d9bd84);color:#3b2413">${[...letters].sort().map(c=>`<div style="display:grid;justify-items:center;font:700 1.35rem Lora,serif">${cloth(flags[c],'62')}${c}</div>`).join('')}</div>`
}
export function mount(root,api){
 const {word,letters,flags}=plan(api.seed)
 let typed=[],done=false,wait
 root.innerHTML=`<style>${css}
 .fl-line{position:relative;display:grid;grid-template-columns:repeat(5,1fr);gap:2%;width:min(100%,86vh,600px);margin:0 auto;padding-top:14px}
 .fl-line:before{content:'';position:absolute;left:-2%;right:-2%;top:9px;height:14px;border-top:4px solid #c79f62;border-radius:50%}
 .fl-line>div{display:grid;justify-items:center;gap:6px;transform-origin:50% 0}
 .fl-line svg{filter:drop-shadow(0 3px 4px #0008)}
 .fl-line b{display:grid;place-items:center;width:min(100%,56px);aspect-ratio:1/1;border-radius:9px;background:#061a26;border:2px solid #c69a57;font:700 1.55rem var(--serif);color:#ffe7ae}
 .fl-line b.on{border-color:var(--teal);color:#a9fff0}
 .fl-keys{display:flex;flex-wrap:wrap;gap:9px;justify-content:center}
 .fl-keys button{width:52px;height:52px;font:700 1.35rem var(--serif)}
 @media(max-height:520px) and (orientation:landscape){.fl-line{width:min(52vw,440px);padding-top:10px}.fl-line b{height:40px;aspect-ratio:auto}.fl-keys{max-width:270px}.fl-keys button{width:48px;height:46px}}
 </style><div class="kt-wrap"><div class="fl-line">${[...word].map((c,i)=>`<div>${cloth(flags[c])}<b></b></div>`).join('')}</div>
 <div class="kt-side"><p>The flags spell one word. Read them with the <strong>flag book</strong>.</p><div class="fl-keys">${letters.map(c=>`<button class="kt-key" data-c="${c}">${c}</button>`).join('')}<button class="kt-key" data-c="back" aria-label="Rub out">${ui.back}</button></div><span class="kt-say" role="status"></span></div></div>`
 const slots=[...root.querySelectorAll('.fl-line b')],say=root.querySelector('.kt-say'),line=root.querySelector('.fl-line')
 const paint=()=>slots.forEach((b,i)=>{b.textContent=typed[i]||'';b.classList.toggle('on',done)})
 const press=e=>{
  const b=e.target.closest('[data-c]');if(!b||done||wait)return
  if(b.dataset.c==='back'){typed.pop();api.fx('paper');say.textContent='';paint();return}
  if(typed.length>4)return
  typed.push(b.dataset.c);api.fx('tap');paint();say.textContent=''
  if(typed.length<5)return
  if(typed.join('')===word){done=true;paint();say.textContent='Message received!';api.fx('spark');api.solve()}
  else{api.fx('error');say.textContent='That is not what the flags say. Check the book.';line.classList.add('kt-shake');wait=setTimeout(()=>{wait=0;line.classList.remove('kt-shake');typed=[];paint()},650)}
 }
 root.addEventListener('click',press)
 return ()=>{clearTimeout(wait);root.removeEventListener('click',press)}
}
