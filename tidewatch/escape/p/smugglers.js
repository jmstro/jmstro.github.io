// A slate of smugglers' marks: which chest to knock on, when, and how often. The cave wall explains every mark.
import {rng,defs,css,ui} from '../kit.js'
// Marks are scratched on a 40 by 40 field.
const marks=['M8 34 20 6l12 28M13 23h14','M6 20h28M20 6v28M6 6h12','M7 7h26L7 33h26','M9 34V6l22 14L9 34','M8 6l12 26L32 6M8 20h24','M7 7l26 26M7 33 33 7M20 24v12','M8 6v28M32 6v28M8 20h24M20 13v14','M7 17 20 5l13 12M20 5v30','M12 5v30M20 5v30M28 5v30M6 28l28-6','M20 5a15 15 0 1 0 .1 0M20 12v16','M6 12h28M6 28h28M27 5 13 35','M20 4 34 20 20 36 6 20zM20 14v12','M6 34 14 8l6 18 6-18 8 26','M8 8h24v24H8M20 8v32']
const when=['first','next','last'],chests=['moon','star','anchor'],times=n=>n===1?'1 time':n+' times'
function plan(seed){
 const r=rng(seed*13+7),m=r.shuffle(marks.map((_,i)=>i)),key={when:m.slice(0,3),chest:m.slice(3,6),knock:m.slice(6,10)}
 const order=r.shuffle([0,1,2]),count=r.shuffle([1,2,3,4]).slice(0,3)
 // steps in the order to do them, boxes in the order they stand on the slate (never already sorted)
 const steps=order.map((c,i)=>({at:i,chest:c,knocks:count[i]}))
 let boxes;do boxes=r.shuffle(steps);while(boxes.every((s,i)=>s.at===i))
 return {key,steps,boxes}
}
export const answer=seed=>plan(seed).steps
export function hints(seed){
 const [a,b,c]=plan(seed).steps
 return ['Every mark on the slate is scratched on the cave wall too, with its meaning beside it. Open the cave wall with the clue button.',
 'Look for the box with the mark for first. It means: knock on the '+chests[a.chest]+' chest '+times(a.knocks)+'.',
 'Reset first. Knock on the '+chests[a.chest]+' chest '+times(a.knocks)+', then the '+chests[b.chest]+' chest '+times(b.knocks)+', then the '+chests[c.chest]+' chest '+times(c.knocks)+'. Then press Try the locks.']
}
const mark=(i,color,w=4.4)=>`<path d="${marks[i]}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
const signs=['<path d="M8-17a18 18 0 1 0 9 27A15 15 0 0 1 8-17z"/>','<path d="M0-19l5.6 12.2L19-5 9 4.4 11.6 18 0 11.2-11.6 18-9 4.4-19-5-5.6-6.800z"/>','<path d="M0-19a5 5 0 0 1 2.5 9.300V-5H10v5H2.500v11.500C8 10.5 11 7.5 12 3l6 7C14 17 7 19 0 19S-14 17-18 10l6-7c1 4.5 4 7.5 9.5 8.500V0H-10v-5h7.500v-4.700A5 5 0 0 1 0-19z"/>']
const tally=(n,color)=>Array.from({length:Math.min(n,4)},(_,i)=>`<path d="M${i*9} 0l1.5 24" stroke="${color}" stroke-width="4" stroke-linecap="round"/>`).join('')+(n>4?`<path d="M-6 18 34 5" stroke="${color}" stroke-width="4" stroke-linecap="round"/>`:'')+(n>5?`<path d="M42 0l1.5 24" stroke="${color}" stroke-width="4" stroke-linecap="round"/>`:'')
export function clue(seed){
 const {key}=plan(seed),chalk='#fff3d2',gold='#ffcf72'
 const cell=(x,y,m,pic)=>`<g transform="translate(${x} ${y})"><g filter="url(#smrough)">${mark(m,chalk,4)}</g><path d="M50 15h13m-13 9h13" stroke="#9fb0e0" stroke-width="3" stroke-linecap="round"/><g transform="translate(74 0)">${pic}</g></g>`
 const word=t=>`<text x="2" y="28" font-family="Lora,serif" font-weight="700" font-size="25" fill="${gold}">${t}</text>`
 return `<svg viewBox="0 0 560 262" style="display:block;width:100%;max-height:52vh" role="img" aria-label="Marks on the cave wall. They show when, which chest and how many knocks.">${defs('sm')}<defs><filter id="smrough" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence baseFrequency=".09" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter><linearGradient id="smwall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4b5490"/><stop offset=".5" stop-color="#2f3668"/><stop offset="1" stop-color="#1b2048"/></linearGradient></defs>
 <path d="M16 22 90 6l120 8 130-10 122 9 80 14 12 92-8 96-30 38-150 5-140-8-130 9-76-14-12-90z" fill="url(#smwall)" stroke="#0c1030" stroke-width="4"/><g stroke="#8d97d6" stroke-width="2" opacity=".35" fill="none"><path d="M24 30l70-14 116 8 128-9 120 8 74 13M36 200l22 30 70 12"/><path d="M196 24l-9 56 12 70-10 90M380 20l9 70-13 60 10 92" stroke="#0c1030" stroke-width="5" opacity="1"/></g>
 <g font-family="Nunito,sans-serif" font-weight="900" font-size="17" fill="#a9f4e8" text-anchor="middle"><text x="106" y="44">WHEN</text><text x="288" y="44">WHICH CHEST</text><text x="466" y="44">KNOCKS</text></g>
 ${when.map((t,i)=>cell(34,62+i*60,key.when[i],word(t))).join('')}
 ${chests.map((t,i)=>cell(214,62+i*60,key.chest[i],`<g transform="translate(24 20)" fill="${gold}">${signs[i]}</g>`)).join('')}
 ${[1,2,3,4].map((n,i)=>cell(404,54+i*48,key.knock[i],`<g transform="translate(8 8)">${tally(n,gold)}</g>`)).join('')}</svg>`
}
const woods=[['#35b0a4','#0f5a5e'],['#d9574a','#7d1d20'],['#4c84cf','#1b3f7d']]
const chest=i=>`<svg viewBox="0 0 150 132" aria-hidden="true"><ellipse cx="75" cy="124" rx="70" ry="7" fill="#000" opacity=".45"/>
 <g class="sm-in"><ellipse cx="75" cy="56" rx="58" ry="36" fill="url(#smglow)"/><path d="M17 62q58-26 116 0v8H17z" fill="#ffd666"/>${[24,42,58,76,93,110,124].map((x,k)=>`<circle cx="${x}" cy="${58-(k%2)*5}" r="8" fill="url(#smbrass)" stroke="#7a4a16" stroke-width="1"/>`).join('')}</g>
 <g class="sm-lid"><path d="M10 64V44Q12 14 40 12h70q28 2 30 32v20z" fill="url(#smw${i})" stroke="#1b0d08" stroke-width="2.5"/><path d="M14 44q3-26 28-28h66q25 2 28 28" stroke="#fff" stroke-width="2.5" opacity=".35" fill="none"/><path d="M12 38h126M11 51h128" stroke="#1b0d08" stroke-width="1.6" opacity=".55"/><path d="M27 64V24q3-8 13-11h6q-9 5-10 14v37zM123 64V24q-3-8-13-11h-6q9 5 10 14v37z" fill="url(#smbrass)" stroke="#4d2a0e" stroke-width="1.5"/></g>
 <path d="M10 64h130l-4 56H14z" fill="url(#smw${i})" stroke="#1b0d08" stroke-width="2.5"/><path d="M13 82h124M14 101h122" stroke="#1b0d08" stroke-width="1.6" opacity=".55"/><path d="M26 64h11l2 56H28zM113 64h11l-2 56h-11z" fill="url(#smbrass)" stroke="#4d2a0e" stroke-width="1.5"/><path d="M9 62h132v9H9z" fill="url(#smbrass)" stroke="#4d2a0e" stroke-width="1.5"/>${[18,32,118,132].map(x=>`<circle cx="${x}" cy="66.5" r="2" fill="#5b3413"/>`).join('')}
 <circle cx="75" cy="84" r="29" fill="url(#smpaper)" stroke="url(#smbrass)" stroke-width="5"/><circle cx="75" cy="84" r="31.5" fill="none" stroke="#4d2a0e" stroke-width="1.2"/><g transform="translate(75 84)" fill="#1f3563">${signs[i]}</g></svg>`
const style=`<style>${css}
.sm-board{display:grid;gap:10px}
.sm-slate{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:8px;border-radius:9px;background:linear-gradient(#3a4654,#1c252f);border:7px solid #a5703c;border-image:linear-gradient(135deg,#c58b52,#6b3a1e 40%,#b47840 60%,#4d2712) 1;box-shadow:0 5px 12px #0009,inset 0 2px 9px #000a}
.sm-slate>div{display:flex;justify-content:center;gap:2px;padding:4px 0;min-width:0}.sm-slate>div+div{border-left:3px dashed #cfd8e066}
.sm-slate svg{width:31%;max-width:54px;overflow:visible}
.sm-row{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.sm-row button{background:none;border:0;padding:0;position:relative;display:grid;justify-items:center;min-width:0;color:#fff;border-radius:14px}
.sm-row button:focus-visible{outline:3px solid #74fffc}
.sm-row button>svg{width:100%;max-width:min(168px,24vh);overflow:visible;transition:transform .12s}
.sm-row button:active>svg{transform:translateY(3px)}
.sm-knock>svg{animation:smKnock .3s}@keyframes smKnock{30%{transform:translateY(4px) rotate(-1.500deg)}65%{transform:translateY(-3px) rotate(1.500deg)}}
.sm-notes{display:flex;align-items:center;justify-content:center;gap:7px;height:34px;width:100%;margin-top:3px;border-radius:9px;background:#071a27;border:1.500px solid #6f86a0}
.sm-notes b{font:900 15px Nunito,sans-serif;color:#7ff0e2}.sm-notes svg{height:24px;width:66px;overflow:visible}
.sm-in{opacity:0;transition:opacity .3s .15s}.sm-lid{transform-origin:75px 60px;transition:transform .5s cubic-bezier(.3,1.5,.5,1)}
.sm-open .sm-in{opacity:1}.sm-open .sm-lid{transform:translateY(-22px) scaleY(.72)}
@media(max-height:520px) and (orientation:landscape){.sm-board{gap:7px}.sm-slate{padding:3px 6px;border-width:6px}.sm-slate svg{max-width:38px}.sm-row button>svg{max-width:min(146px,33vh)}.sm-notes{height:30px}}
@media(prefers-reduced-motion:reduce){.sm-knock>svg{animation:none}.sm-lid,.sm-in{transition:none}}
</style>`
export function mount(root,api){
 const {key,steps,boxes}=plan(api.seed)
 let done=false,wait=0,seq=[],n=[0,0,0]
 root.innerHTML=style+`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${defs('sm')}<defs>${woods.map(([a,b],i)=>`<linearGradient id="smw${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('')}</defs></svg>
 <div class="kt-wrap"><div class="kt-wide sm-board"><div class="sm-slate" role="img" aria-label="Slate with three boxes of three chalk marks">${boxes.map(s=>`<div>${[key.when[s.at],key.chest[s.chest],key.knock[s.knocks-1]].map(m=>`<svg viewBox="0 0 40 40">${mark(m,'#f6f2e4')}</svg>`).join('')}</div>`).join('')}</div>
 <div class="sm-row">${chests.map((c,i)=>`<button type="button" data-c="${i}">${chest(i)}<span class="sm-notes"></span></button>`).join('')}</div></div>
 <div class="kt-side"><p>Each box on the slate says <b>when</b>, <b>which chest</b> and <b>how many knocks</b>. Read it with the <strong>cave wall</strong>.</p><span class="kt-say" role="status">Knock by tapping a chest.</span><div class="kt-row"><button class="kt-btn" data-do="reset">${ui.reset}Reset</button><button class="kt-btn gold" data-do="try">Try the locks</button></div></div></div>`
 const row=root.querySelector('.sm-row'),btn=[...row.querySelectorAll('button')],say=root.querySelector('.kt-say'),go=root.querySelector('[data-do=try]')
 function paint(){
  btn.forEach((b,i)=>{const at=seq.indexOf(i);b.querySelector('.sm-notes').innerHTML=at<0?'':`<b>${['1st','2nd','3rd'][at]}</b><svg viewBox="-8 0 58 26">${tally(n[i],'#ffe7ae')}</svg>`;b.setAttribute('aria-label','Knock on the '+chests[i]+' chest'+(at<0?'':', '+['first','second','third'][at]+', knocked '+times(n[i])))})
  row.dataset.log=seq.map(i=>i+':'+n[i]).join(',');go.disabled=done||!seq.length
 }
 const clear=()=>{seq=[];n=[0,0,0];paint()}
 function press(e){
  const b=e.target.closest('button');if(!b||done||wait)return
  if(b.dataset.do==='reset'){clear();api.fx('paper');say.textContent='Knock by tapping a chest.';return}
  if(b.dataset.do==='try'){
   if(seq.length===3&&steps.every((s,i)=>seq[i]===s.chest&&n[s.chest]===s.knocks)){done=true;btn.forEach(x=>x.classList.add('sm-open'));say.textContent='Click, click, click. All three open!';api.fx('unlock');paint();api.solve();return}
   api.fx('error');row.classList.add('kt-shake');say.textContent=seq.length<3?'All three chests want a knock.':'The locks stay shut. Check order and knocks.'
   wait=setTimeout(()=>{wait=0;row.classList.remove('kt-shake');if(seq.length===3)clear()},700);return
  }
  const i=+b.dataset.c;if(n[i]>5){say.textContent='That is a lot of knocking!';return}
  if(!n[i])seq.push(i)
  n[i]++;api.tone(i*2);api.fx('tap');b.classList.remove('sm-knock');void b.offsetWidth;b.classList.add('sm-knock');say.textContent='Knock!';paint()
 }
 paint();root.addEventListener('click',press)
 return ()=>{clearTimeout(wait);root.removeEventListener('click',press)}
}
