// Nine lanterns share one fuse rope: a tap flips a lantern and the ones roped to it.
import {rng,defs,css,ui} from '../kit.js'
const places=['top left','top middle','top right','middle left','center','middle right','bottom left','bottom middle','bottom right']
const near=[0,1,2,3,4,5,6,7,8].map(i=>[i,i%3?i-1:-1,i%3<2?i+1:-1,i-3,i+3].filter(n=>n>=0&&n<9))
const flip=(lit,i)=>{for(const n of near[i])lit[n]=!lit[n];return lit}
// On a 3 by 3 rack every pattern has exactly one set of taps, so the taps used to mix it are the answer.
function plan(seed){
 const r=rng(seed*17+3)
 for(;;){
  const taps=r.shuffle([0,1,2,3,4,5,6,7,8]).slice(0,r.pick([3,4,4,5])).sort((a,b)=>a-b)
  const lit=Array(9).fill(true);taps.forEach(i=>flip(lit,i))
  const dark=lit.filter(v=>!v).length
  if(dark>2&&dark<8)return {taps,lit}
 }
}
export const answer=seed=>plan(seed).taps
export function hints(seed){
 const {taps}=plan(seed),names=taps.map(i=>places[i])
 return ['The ropes show which lanterns are tied together. A tap flips the lantern you touch and every neighbor on its ropes. Tapping the same one twice changes nothing.',
 'From the start it takes only '+taps.length+' taps. One of them is the '+names[0]+' lantern, and you never need to tap a lantern twice.',
 'Reset first. Then tap these lanterns once each, in any order: '+names.slice(0,-1).join(', ')+' and '+names.at(-1)+'.']
}
const lamp=`<svg viewBox="0 0 100 112" aria-hidden="true">
 <circle class="la-halo" cx="50" cy="64" r="50" fill="url(#laglow)"/>
 <path d="M50 2v13" stroke="#c79f62" stroke-width="4"/><circle cx="50" cy="18" r="7" fill="none" stroke="url(#labrass)" stroke-width="4"/>
 <path d="M44 25h12l4 9H40z" fill="url(#labrass)" stroke="#40200c" stroke-width="1.5"/><path d="M40 33h20q16 4 18 14H22q2-10 18-14z" fill="url(#lacopper)" stroke="#40200c" stroke-width="1.8"/><path d="M29 44q3-6 14-8" stroke="#ffe3c0" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>
 <path d="M26 47h48l2 23-3 23H27l-3-23z" fill="url(#lanight)" stroke="#071320" stroke-width="2"/>
 <g class="la-off"><path d="M45 92V74h10v18z" fill="#b9b3a2" stroke="#4d5260" stroke-width="1.5"/><path d="M50 74v-6" stroke="#5b5f6b" stroke-width="2.4" stroke-linecap="round"/><path class="la-smoke" d="M50 66q-5-5 0-9t0-8" stroke="#8fa3b8" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/></g>
 <g class="la-on"><path d="M26 47h48l2 23-3 23H27l-3-23z" fill="url(#laflame)"/><path d="M45 92V78h10v14z" fill="#fff3d0"/><g class="la-fire"><path d="M50 49c4 9 12 13 12 21a12 12 0 0 1-24 0c0-6 5-8 6-13 3 2 4 4 4 6 2-4 3-8 2-14z" fill="#ff9d2e"/><path d="M50 60c2 5 7 7 7 12a7 7 0 0 1-14 0c0-5 5-7 7-12z" fill="#fff6c9"/></g></g>
 <path d="M32 51l-2 19 2 19" stroke="#fff" stroke-width="3" opacity=".28" fill="none" stroke-linecap="round"/>
 <path d="M42 47v46M58 47v46" stroke="url(#labrass)" stroke-width="3" fill="none"/><path d="M22 69h56" stroke="url(#labrass)" stroke-width="4"/><path d="M26 47l-2 23 3 23M74 47l2 23-3 23" stroke="url(#labrass)" stroke-width="4" fill="none" stroke-linejoin="round"/>
 <path d="M22 93h56l5 8q-33 9-66 0z" fill="url(#labrass)" stroke="#40200c" stroke-width="1.6"/><path d="M24 96h50" stroke="#fff3c4" stroke-width="1.6" opacity=".8"/></svg>`
const rack=`<svg class="la-rack" viewBox="0 0 300 300" aria-hidden="true">${defs('la')}<defs><radialGradient id="laflame" cx=".5" cy=".55" r=".62"><stop offset="0" stop-color="#fff4bd"/><stop offset=".45" stop-color="#ffc34f"/><stop offset="1" stop-color="#d9701a"/></radialGradient><radialGradient id="lacave" cx=".5" cy=".9" r=".95"><stop offset="0" stop-color="#1b7f86"/><stop offset=".42" stop-color="#1f3f78"/><stop offset="1" stop-color="#10143a"/></radialGradient><linearGradient id="ladrift" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3b08c"/><stop offset=".45" stop-color="#8b7355"/><stop offset="1" stop-color="#43342a"/></linearGradient></defs>
 <rect width="300" height="300" fill="url(#lacave)"/><g fill="#0c1030" opacity=".85"><path d="M0 0h300v26l-14 12-10-14-15 22-13-25-22 12-13-16-20 26-14-24-21 9-17-13-19 26-15-24-21 14-12-18-19 29-16-24-22 12-17-18z"/><path d="M0 300v-26l24-15 20 12 24-18 26 22 28-8 26 16 34-17 27 14 30-20 26 15 35-12v37z"/></g>
 <g fill="#6af0e2" opacity=".35"><path d="M10 280l6-26 7 27zM22 282l4-16 6 17zM276 281l7-31 8 32zM268 283l3-15 6 15z"/></g>
 ${[8,106,204].map((y,i)=>`<g><path d="M2 ${y+4}Q80 ${y-3+i} 150 ${y+4}T298 ${y+2}v12Q220 ${y+17} 150 ${y+14}T2 ${y+16}z" fill="url(#ladrift)" stroke="#241a14" stroke-width="1.4"/><path d="M12 ${y+7}Q80 ${y+1} 150 ${y+8}" stroke="#e8d9b6" stroke-width="1.3" opacity=".6" fill="none"/><path d="M170 ${y+10}q50 4 110 0" stroke="#33271f" stroke-width="1.2" opacity=".7" fill="none"/></g>`).join('')}
 <g fill="none" stroke-linecap="round">${[0,1,2].map(r=>[0,1].map(c=>`<path d="M${70+c*100} ${62+r*98}q30 17 60 0" stroke="#3f2a16" stroke-width="7"/><path d="M${70+c*100} ${62+r*98}q30 17 60 0" stroke="#d4ab6a" stroke-width="4.4" stroke-dasharray="5 2.6"/>`).join('')).join('')}${[0,1].map(r=>[0,1,2].map(c=>`<path d="M${50+c*100} ${86+r*98}v36" stroke="#3f2a16" stroke-width="7"/><path d="M${50+c*100} ${86+r*98}v36" stroke="#d4ab6a" stroke-width="4.4" stroke-dasharray="5 2.6"/>`).join('')).join('')}</g></svg>`
const style=`<style>${css}
.la-frame{padding:9px}
.la-in{position:relative;width:100%;height:100%;border-radius:10px;overflow:hidden;box-shadow:inset 0 0 26px #000a}
.la-rack{position:absolute;inset:0;width:100%;height:100%;display:block}
.la-grid{position:absolute;inset:0;display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr)}
.la-grid button{background:none;border:0;padding:0;position:relative;display:grid;place-items:center;min-width:0;min-height:0;-webkit-tap-highlight-color:transparent}
.la-grid svg{height:82%;width:82%;overflow:visible;transform-origin:50% 4%;transition:transform .3s}
.la-grid button:focus-visible{outline:3px solid #74fffc;outline-offset:-4px;border-radius:14px}
.la-halo,.la-on{opacity:0;transition:opacity .28s}.la-halo{pointer-events:none}
.la-lit .la-halo{opacity:.75}.la-lit .la-on{opacity:1}.la-lit .la-off{opacity:0}
.la-swing svg{animation:laSwing .5s}
@keyframes laSwing{25%{transform:rotate(7deg)}55%{transform:rotate(-5deg)}80%{transform:rotate(2deg)}}
.la-fire{transform-origin:50px 82px;animation:laFire 1.3s ease-in-out infinite alternate}
@keyframes laFire{0%{transform:scale(1,.95) skewX(-2deg)}100%{transform:scale(.95,1.06) skewX(3deg)}}
.la-smoke{animation:laSmoke 2.6s ease-in-out infinite}
@keyframes laSmoke{0%{opacity:0;transform:translateY(3px)}40%{opacity:.6}100%{opacity:0;transform:translateY(-5px)}}
.la-won .la-in{box-shadow:0 0 0 3px #ffe08a,0 0 34px #ffc557}.la-won .la-halo{opacity:1}
.la-count{font:700 17px var(--serif);color:#ffe7ae}
@media(prefers-reduced-motion:reduce){.la-swing svg,.la-fire,.la-smoke{animation:none}}
</style>`
export function mount(root,api){
 const first=plan(api.seed).lit
 let lit=[...first],past=[],done=false
 root.innerHTML=style+`<div class="kt-wrap la-wrap"><div class="kt-panel kt-square la-frame"><div class="la-in">${rack}<div class="la-grid" role="group" aria-label="Rack of lanterns">${lit.map((v,i)=>`<button type="button" data-i="${i}">${lamp}</button>`).join('')}</div></div></div>
 <div class="kt-side"><p>Light <b>all nine</b> lanterns. A tap flips a lantern and every lantern <strong>roped to it</strong>.</p><span class="la-count" role="status"></span><div class="kt-row"><button class="kt-btn" data-do="undo">${ui.undo}Undo</button><button class="kt-btn" data-do="reset">${ui.reset}Reset</button></div></div></div>`
 const wrap=root.querySelector('.la-wrap'),lamps=[...root.querySelectorAll('.la-grid button')],count=root.querySelector('.la-count'),undo=root.querySelector('[data-do=undo]')
 function paint(){
  const n=lit.filter(Boolean).length
  lamps.forEach((b,i)=>{b.classList.toggle('la-lit',lit[i]);b.setAttribute('aria-label',places[i]+' lantern, '+(lit[i]?'lit':'dark'))})
  count.textContent=done?'The whole cave glows!':n+' of 9 burning';undo.disabled=!past.length||done;wrap.dataset.taps=past.length
 }
 function press(e){
  const b=e.target.closest('button');if(!b||done)return
  if(b.dataset.do==='undo'){if(past.length){flip(lit,past.pop());api.fx('paper')}}
  else if(b.dataset.do==='reset'){lit=[...first];past=[];api.fx('gear')}
  else if(b.dataset.i){
   const i=+b.dataset.i;flip(lit,i);past.push(i)
   near[i].forEach(n=>{const el=lamps[n];el.classList.remove('la-swing');void el.offsetWidth;el.classList.add('la-swing')})
   api.fx(lit[i]?'spark':'click')
   if(lit.every(Boolean)){done=true;wrap.classList.add('la-won')}
  }
  paint();if(done)api.solve()
 }
 paint();root.addEventListener('click',press)
 return ()=>root.removeEventListener('click',press)
}
