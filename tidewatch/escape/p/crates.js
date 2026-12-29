// The red crate is stuck in the hold. Slide the cargo out of its way.
import {rng,drag,defs,css,ui} from '../kit.js'
// Each line is a hold full of cargo and one shortest way out, found once by computer and checked again by the tests.
// h/v, row, column, length for every piece (the first is the red crate), then the slides: piece, plus or minus, squares.
const holds=`h212h442h032h502v422h312v133v153v022v202 9-2,0-1,5-1,4-2,1-4,4+1,6+2,7+2,0+4
h202h013v242h422v222v302h513v442 1+2,4-2,0+1,5-3,0-1,3-2,4+3,1-2,2-2,0+4
h212h422v152v232v312h122h442v143v202h542 2-1,5-1,3-2,0+1,4-1,1-2,6-2,9-2,7+2,0+2
h212v032h403v152v332h532v452v142v022h042 0-1,1+1,7+2,8+1,9-4,1-1,3-1,8-1,0+4
h222h533h312v043v332h442v252h122v202v412 0-1,6-2,7-1,4-3,2+1,5-2,9-1,1-2,3+3,0+3
h202h502v143h542h432v302v253v422h112h013 8-1,9+2,7-4,3-2,4-1,2+2,6+1,0+4
h212h332h142v033h012v302h532v422v313v252 9+2,1+1,3+2,2-3,3-2,1-1,9-4,1+1,6+1,3+3,0+3
h222v052h502v202v043v432v422h323h112h442 3-2,0-2,7-2,5-4,7+3,6-2,9-4,6+2,7-2,4+3,0+4
h222v052h303h032v022h502v002h342v142h442 2+1,6+3,0-2,4+1,3-3,4-1,8-1,0+4
h212v412v342h032h103h302v133h533h422 3-2,2-3,6-1,5+4,1-1,7-3,8+2,6+3,0+3
h202h033h433v022h513h322v153h302v012v132 2-3,3+1,1-1,4-1,6-1,5+2,9+3,5-1,6+3,1+1,3-1,0+4
h222v243h503v252v032h142v452h322v002v112 1+1,7-1,9-1,0-1,4+3,5-1,3-2,0+3
h202v023v353v012v342v232h502h523 2-1,5+1,7+1,1+3,0+3,1-1,7-1,2+1,0+1
h212h102h022v143h122v422h002v313h432v152 0-1,2+1,5-2,8-1,3+2,4+1,5-2,9+2,0+4
h212v053h313h542h512v143v302v012v432h412 4-1,6-2,2-1,8-1,3-2,1+3,5+2,0+3
h222h122v313h002v152h102h433h022h042v242 4+1,1+2,5+2,2-2,6-2,4+1,9+1,0+2
h212h422h323v033h042v202h542h103h402v252 1+2,8+1,5+2,2-2,3+3,4-1,9-2,0+3
h212v233h513h103h302v402v143v153v322 0-1,6+2,7+2,3+3,8-3,4+1,5-1,2-1,1+1,0+4
h212h002v043v102h532h433v302v052v133 1+1,3-1,4-2,6-1,5-3,2+3,8+2,0+3
h202h012h522h413v242h032v442v232v002 0+1,3-1,7+1,8+1,1-1,5-1,4-2,0+3
h222h542h322h102v432h302v243h012h132 8-1,6-2,2+2,4-1,1-3,4+1,2-2,6+3,0+2
h222h033v242h312h512v442v402v022v452h412 6-4,0-2,3-1,9-1,7+3,1-2,2-2,0+4
h212h533v412v142v133h312h012v052v102v342 3-1,4-1,5+1,2-1,1-3,9+1,5+2,4+3,0+3
h212h322v422h112h013h433v043 0-1,1-2,2-2,3-1,5-2,6+3,4+2,2-2,0+4
h202h423v002v052h132h312v023v452 5+2,7-2,1+1,6+3,0+3,6-2,1-1,7+1,0+1
h202v142h003h542v132h332h112v222v422v313 2+3,5+1,4+3,6-1,7-2,5-2,1+2,0+4
h212v232v353h303h012v242v412h042h423 1-2,0+1,5-1,3+2,6-3,3-1,8-1,5+2,0+2
h202v323h002v053v412v243v022h102v232h532 1-1,3+3,4-1,8+1,9-3,1+1,5+1,0+4
h212h003v412h523h442v052h302v233h122v242 8-1,7-2,9-2,6+4,2-1,3-2,7+3,0+3
h212v002v133h432v322v152h513h012v043 0-1,4-1,3-3,4+1,5+2,6-1,2+2,8+3,0+4
h202v122h302h512v053v322v133h442v143 1-1,5-1,7-4,4+3,5+1,6+2,8+2,0+4
h202h012v122v412v243v332h533h312h042 1-1,2-1,5-3,7+1,3-1,6-2,4+1,0+4
h212h042v242v032v012v402v233h442 6+1,0+1,4+3,0-1,3+1,1-3,2-2,3-1,0+3
h202v303h323h413h002v033v253h532h102v043 0+1,4+1,6+1,7-2,8+1,1-3,2-2,3-1,5+3,9+3,0+3
h202h412h502h332v253v142v123h032h432h533 1-1,6+2,7-1,5-1,0+3,6-1,9-1,4+1,0+1
h202v412h303h433h532v143h122h032v402h012 0+2,4-1,9-1,7-1,5-1,2+2,1-3,2-1,3-2,5+3,0+2
h212h332v033v322h442h522v153h012h102 0-1,3-1,4-4,5-2,3+2,1-2,2+3,6+2,0+4
h212h142h522h432v402v133v452v312h342 5-1,7+1,8-3,6-2,2+2,3+1,5+3,1-1,6-2,0+3
h202h432v153v303h512v033h012v312v002 1+1,5+3,0+2,6+1,7-3,0-1,5-2,1-3,2+2,5+2,0+3
h202v353v143h422v152v023v302 3+1,4-1,5+3,0+1,6-3,0-1,5-2,3-3,2+2,5+2,0+4
h202h403h022v053v123v332h533 2-1,5-3,1+3,4+2,0+3,4-2,1-1,6-1,3+3,0+1
h202h322h122v302v313v432v053v143h542v012 0+2,4-1,7-1,1+2,5-1,8-3,5+1,1-2,6+3,7+3,0+2
h202h102h412h313h042v023v353 2+2,4-1,6-3,3+2,5+3,0+3,5-3,3-1,6+3,0+1
h202v123h412v352v242v402h522v042v132v012 2+2,6+1,1+2,0+1,5-4,0-1,1-2,2-3,1+2,4+1,8+2,0+4
h202h423h113h302h003v402v252v232h032v222 1+1,2-1,8+1,7-2,9+1,0+3,9-1,1-1,6+1,0+1
h202v353v412v122v322h332v142h003h432v302 7+3,3-1,0+2,2-4,9-3,0-2,4-1,8-3,4+2,5-1,6+2,0+4
h202v343v123v353h012v402h422 1-2,6+1,2+2,0+1,5-4,0-1,2-2,6-3,1+2,2+2,0+4
h212v332v343h513v012v052v402h032v352v132 5+1,7+1,9-1,0+1,4+3,0-1,9+1,7-3,5-1,9-1,0+3
h212v412v452v342v303h122h312h023h523v233 4-1,5-1,7-2,3-3,9-2,6+3,1-1,8-2,9+3,0+3
h212v233v402v152v043h342v312h513 2-1,3-1,7-1,1+1,0+1,6-3,0-1,1-3,5-3,1+3,4+3,0+3
h222h302v112v452v323h022h532h432v143h002 5+2,9+2,2-1,0-2,4-2,6-3,7-3,4+2,8+2,0+4
h222h442h522h542v402v312h103v322h032v143 0-2,4-1,2-2,3-2,7-1,1-2,9+2,6+3,7-2,0+4
h222h332v012h502v053v213v422v432h442 1+1,6-1,7-1,3+2,5+1,0-1,7-3,1-1,8-1,4+3,0+3
h202v243v222v422v052h402v252h013 1+1,6+1,4+1,7+2,2-2,0+3,2+1,7-1,4-1,0+1
h212v133v022h502v352v312v052v043h432v002 4-1,8+1,1+2,0+1,5-3,0-1,1-2,8-3,1+2,4+1,7+3,0+3
h212v002h442v312v153v132v332h512v203v143 5-1,0+1,3-3,0-1,6-1,2-3,4+2,6+1,9+2,0+3
h222v013h502v332v053h442h022h302 2+4,3+1,7+4,1+3,0-1,6-1,3-4,2-1,5-1,7-1,4+3,0+3
h212h322v302h442v043v022v152h502v422h342 2-3,0-1,1-2,6-1,8-2,3-4,8+2,9-2,4+3,0+4
h222v302v153h442v242h413h532v032v102h042 0-1,7+1,8-1,1-1,5-1,3-1,2+2,9-3,4-2,7-1,0+3
h212v432v052v232h032v303v253v012h512 6+1,2+1,4+1,3-2,0+1,7+3,0-1,3+1,4-3,2-1,3-1,0+3
h212v412v302v153v033h432h002 5+1,4+3,0+1,6+2,1-4,0-1,4-2,5-3,3+2,4+2,0+3
h222h422v312v022v402h033v343v252v142h322 2-3,4-4,0-2,1-2,7+1,9-2,3+3,0+2,2+1,5-2,8-1,0+2
h202v253v232h432v022v302h542v322v043v312 2-2,0+2,5-3,6-2,1+1,9-3,0-2,7-1,3-3,7+1,8+3,0+4
h222v042h542v302v022h102v213v153h323v432 0+1,3+1,7-1,8+1,4+4,5+2,6-2,8-3,9-1,2-1,7+3,0+1`.split('\n')
const letters='ABCDEFGHJKLM'
function plan(seed){
 const r=rng(seed*23+19),[a,b]=holds[r.int(holds.length)].split(' '),up=r.int(2)
 const parts=a.match(/[hv]\d{3}/g).map(t=>{const v=t[0]==='v',l=+t[3],row=+t[1];return {v,l,r:up?5-row-(v?l-1:0):row,c:+t[2]}})
 const moves=b.split(',').map(t=>{const i=+t[0],d=+t.slice(1);return [i,up&&parts[i].v?-d:d]})
 parts.slice(1).sort((p,q)=>p.r-q.r||p.c-q.c).forEach((p,i)=>p.name=letters[i]);parts[0].name='the red crate'
 // a look for every piece: long ones are carpets or oars crates, short ones trunks and crates
 const dye=r.shuffle([0,1,2,3,4,5,6]);parts.forEach((p,i)=>{p.dye=i?dye[i%7]:7;p.kind=i?(p.l===3?r.int(2)?'roll':'crate':r.int(3)?'crate':'trunk'):'red'})
 return {parts,moves,exit:parts[0].r}
}
export const answer=seed=>plan(seed)
const words=(p,d)=>p.name+' '+(p.v?d>0?'down':'up':d>0?'right':'left')+' '+Math.abs(d)
export function hints(seed){
 const {parts,moves}=plan(seed),say=([i,d])=>words(parts[i],d),block=parts.filter(p=>p.v&&p.r<=parts[0].r&&p.r+p.l>parts[0].r&&p.c>parts[0].c+1).map(p=>p.name)
 return ['Look at the red crate’s row first. '+(block.length>1?'Pieces '+block.slice(0,-1).join(', ')+' and '+block.at(-1)+' stand':'Piece '+block[0]+' stands')+' in its way. What has to move so they can?',
 'Reset, then start like this: '+moves.slice(0,3).map(say).join(', then ')+'. The numbers are squares.',
 'Reset first. Then slide, in this order: '+moves.map(say).join(', ')+'.']
}
const dyes=[['#c98d4f','#7d4a22'],['#3fae9f','#14605f'],['#f0bb4a','#a8691c'],['#5a8fd6','#24498a'],['#79ad5b','#376131'],['#e8dcc0','#a8926a'],['#a276c4','#553478'],['#ec5a4a','#971f22']]
function art(p,i){
 const L=p.l*100,[a,b]=dyes[p.dye],id='cr'+i,cx=p.v?50:L/2,cy=p.v?L/2:50,bolt=(x,y)=>`<circle cx="${x}" cy="${y}" r="3" fill="#3b2410"/><circle cx="${x-.8}" cy="${y-.9}" r="1.3" fill="#ffe9b8"/>`
 const iron=[[4,4,1,1],[L-4,4,-1,1],[4,96,1,-1],[L-4,96,-1,-1]].map(([x,y,s,t])=>`<g transform="translate(${x} ${y}) scale(${s} ${t})"><path d="M0 4a4 4 0 0 1 4-4h22v9H9v17H0z" fill="url(#crbrass)" stroke="#40200c" stroke-width="1.5"/>${bolt(5,5)}${bolt(20,5)}${bolt(5,20)}</g>`).join('')
 let body
 if(p.kind==='roll')body=`<rect x="7" y="13" width="${L-14}" height="74" rx="30" fill="url(#${id})" stroke="#1c0f0a" stroke-width="2.5"/>${[.2,.5,.8].map(t=>`<path d="M${L*t-17} 13.5q-9 36 0 73M${L*t+17} 13.5q-9 36 0 73" stroke="#fff0c6" stroke-width="5" fill="none" opacity=".85"/>`).join('')}${[.35,.65].map(t=>`<path d="M${L*t-4} 26l14 24-14 24-14-24z" fill="#fff0c6" opacity=".7"/><path d="M${L*t-4} 38l7 12-7 12-7-12z" fill="${b}"/>`).join('')}<path d="M26 22H${L-30}" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".28"/><ellipse cx="${L-20}" cy="50" rx="13" ry="35" fill="${b}" stroke="#1c0f0a" stroke-width="2.5"/><path d="M${L-20} 26c9 6 9 42 0 47-7-6-7-34-1-38 5 5 5 23 1 27" fill="none" stroke="#fff0c6" stroke-width="3.5"/>${[.1,.88].map(t=>`<path d="M${L*t} 13q-8 37 0 74" stroke="#5b3a1a" stroke-width="7" fill="none"/><path d="M${L*t} 13q-8 37 0 74" stroke="#e0b872" stroke-width="4" stroke-dasharray="5 3" fill="none"/>`).join('')}`
 else if(p.kind==='trunk')body=`<rect x="5" y="7" width="${L-10}" height="86" rx="13" fill="url(#${id})" stroke="#1c0f0a" stroke-width="2.5"/><path d="M14 16H${L-14}" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".35"/><path d="M8 50H${L-8}" stroke="#1c0f0a" stroke-width="2.5" opacity=".65"/>${[.2,.8].map(t=>`<rect x="${L*t-9}" y="6" width="18" height="88" rx="3" fill="#6e3d20" stroke="#2b140a" stroke-width="1.8"/><path d="M${L*t-5} 9v82M${L*t+5} 9v82" stroke="#d9a468" stroke-width="1.5" stroke-dasharray="4 3"/><rect x="${L*t-11}" y="40" width="22" height="20" rx="4" fill="none" stroke="url(#crbrass)" stroke-width="5"/>`).join('')}${iron}`
 else body=`<rect x="4" y="5" width="${L-8}" height="90" rx="5" fill="url(#${id})" stroke="#1c0f0a" stroke-width="2.5"/>${[27,50,73].map(y=>`<path d="M8 ${y}H${L-8}" stroke="#1c0f0a" stroke-width="2.2" opacity=".55"/><path d="M8 ${y+2.5}H${L-8}" stroke="#fff" stroke-width="1.3" opacity=".25"/>`).join('')}<path d="M${L*.3} 16q16 3 40 0M${L*.55} 84q-20-4-46 0M${L*.72} 38q14 4 30 0" stroke="#1c0f0a" stroke-width="1.5" opacity=".35" fill="none"/>${(p.l===3?[.045,.5,.955]:[.07,.93]).map(t=>`<rect x="${L*t-9}" y="5" width="18" height="90" fill="${b}" stroke="#1c0f0a" stroke-width="1.8"/><path d="M${L*t-6} 9v82" stroke="#fff" stroke-width="1.8" opacity=".3"/>`).join('')}${iron}`
 const plate=p.kind==='red'?`<circle cx="${cx}" cy="${cy}" r="31" fill="url(#crbrass)" stroke="#40200c" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="25" fill="#7d1719"/><path transform="translate(${cx} ${cy}) scale(1.15)" d="M0-19l5.6 12.2L19-5 9 4.4 11.6 18 0 11.2-11.6 18-9 4.4-19-5-5.6-6.8z" fill="#ffe9a8"/>`:`<circle cx="${cx}" cy="${cy}" r="21" fill="url(#crpaper)" stroke="#40200c" stroke-width="2.5"/><text x="${cx}" y="${cy+11}" text-anchor="middle" font-family="Lora,serif" font-weight="700" font-size="32" fill="#3b210d">${p.name}</text>`
 return `<svg viewBox="0 0 ${p.v?100:L} ${p.v?L:100}" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><g${p.v?' transform="translate(100 0) rotate(90)"':''}>${body}</g>${plate}</svg>`
}
const floor=`<svg class="cr-floor" viewBox="0 0 600 600" aria-hidden="true">${defs('cr')}<rect width="600" height="600" fill="#5c361f"/>${[0,1,2,3,4,5].map(i=>`<rect x="0" y="${i*100}" width="600" height="100" fill="${i%2?'#6b4024':'#633a20'}"/><path d="M0 ${i*100}h600" stroke="#2a150b" stroke-width="4"/><path d="M${20+i*50} ${i*100+30}q90 10 190 0M${300-i*30} ${i*100+68}q80-9 170 2" stroke="#2f180c" stroke-width="2.5" opacity=".5" fill="none"/>`).join('')}<g fill="#2a150b" opacity=".5">${Array.from({length:36},(_,i)=>`<circle cx="${i%6*100+50}" cy="${Math.floor(i/6)*100+50}" r="4"/>`).join('')}</g></svg>`
const style=`<style>${css}
.kt-square.cr-frame{aspect-ratio:auto;padding:9px 32px 9px 9px;width:min(47vw,60vh,450px);position:relative}
.cr-hold{position:relative;width:100%;aspect-ratio:1;border-radius:6px;box-shadow:inset 0 0 20px #000c}
.cr-floor{position:absolute;inset:0;width:100%;height:100%;border-radius:6px}
.cr-hold:after{content:'';position:absolute;inset:0;border-radius:6px;box-shadow:inset 0 3px 16px #000b;pointer-events:none}
.cr-out{position:absolute;left:100%;width:34px;height:16.67%;background:linear-gradient(90deg,#633a20,#ff9d3c);display:grid;place-items:center;box-shadow:inset 0 3px 5px #0009,inset 0 -3px 5px #0009}
.cr-out svg{width:26px;animation:crGo 1.3s ease-in-out infinite}@keyframes crGo{50%{transform:translateX(3px)}}
.cr-hold button{position:absolute;background:none;border:0;padding:0;min-width:0;border-radius:8px;transition:left .16s,top .16s;touch-action:none;filter:drop-shadow(0 3px 3px #000a);cursor:grab}
.cr-hold button svg{display:block;width:100%;height:100%}
.cr-hold button:focus-visible{outline:3px solid #74fffc;outline-offset:-2px;z-index:3}
.cr-hold button.cr-held{transition:none;z-index:4;filter:drop-shadow(0 7px 6px #000c) brightness(1.12)}
.cr-hold button.cr-free{transition:left .75s cubic-bezier(.5,0,.7,1),opacity .3s .55s;z-index:5;opacity:0}
.cr-won{box-shadow:0 0 0 3px #ffe08a,0 0 34px #ffc557}
@media(max-width:700px) and (min-height:521px),(orientation:portrait){.kt-square.cr-frame{width:min(100%,50vh,470px)}}
@media(max-height:520px) and (orientation:landscape){.kt-square.cr-frame{width:min(48vw,calc(100dvh - 88px),322px)}}
@media(prefers-reduced-motion:reduce){.cr-out svg{animation:none}.cr-hold button{transition:none}}
</style>`
export function mount(root,api){
 const {parts,exit}=plan(api.seed),first=parts.map(p=>p.v?p.r:p.c)
 let at=[...first],past=[],done=false,grab=null
 root.innerHTML=style+`<div class="kt-wrap"><div class="kt-panel kt-square cr-frame"><div class="cr-hold">${floor}<div class="cr-out" style="top:${exit*16.67}%"><svg viewBox="0 0 24 24"><path d="M3 9h9V4l9 8-9 8v-5H3z" fill="#fff3c4" stroke="#6b2c08" stroke-width="1.5" stroke-linejoin="round"/></svg></div>${parts.map((p,i)=>`<button type="button" data-i="${i}" style="width:${(p.v?1:p.l)*16.67}%;height:${(p.v?p.l:1)*16.67}%;left:${p.c*16.67}%;top:${p.r*16.67}%">${art(p,i)}</button>`).join('')}</div></div>
 <div class="kt-side"><p>Slide the cargo to clear a way for the <b>red crate</b>. It must leave through the <strong>arrow</strong> on the right.</p><span class="kt-say" role="status"></span><div class="kt-row"><button class="kt-btn" data-do="undo">${ui.undo}Undo</button><button class="kt-btn" data-do="reset">${ui.reset}Reset</button></div></div></div>`
 const hold=root.querySelector('.cr-hold'),btn=[...hold.querySelectorAll('button')],say=root.querySelector('.kt-say'),undo=root.querySelector('[data-do=undo]'),lean=parts.map(()=>1)
 const place=(i,v)=>{btn[i].style[parts[i].v?'top':'left']=v*16.67+'%'}
 // how far piece i can go back and on
 function room(i){
  const full=new Set();parts.forEach((p,k)=>{if(k!==i)for(let j=0;j<p.l;j++)full.add(p.v?(at[k]+j)*6+p.c:p.r*6+at[k]+j)})
  const p=parts[i],free=n=>n>=0&&n<6&&!full.has(p.v?n*6+p.c:p.r*6+n);let a=at[i],b=at[i]
  while(free(a-1))a--;while(free(b+p.l))b++
  return [a,b]
 }
 function paint(){
  parts.forEach((p,i)=>{place(i,at[i]);btn[i].setAttribute('aria-label',(i?'Cargo '+p.name:'The red crate')+', row '+((p.v?at[i]:p.r)+1)+', column '+((p.v?p.c:at[i])+1)+', slides '+(p.v?'up and down':'left and right'))})
  undo.disabled=done||!past.length;hold.dataset.at=at.join('')
  say.textContent=done?'The red crate is free!':past.length?past.length+(past.length===1?' slide so far.':' slides so far.'):'Drag a piece, or tap it to nudge it.'
 }
 function slide(i,to){
  if(to===at[i]){paint();return}
  past.push([...at]);lean[i]=Math.sign(to-at[i]);at[i]=to;api.fx('clink')
  if(!i&&to===4){done=true;paint();btn[0].classList.add('cr-free');place(0,6.2);root.querySelector('.cr-frame').classList.add('cr-won');api.fx('door');api.solve();return}
  paint()
 }
 function nudge(i,d=0){
  const [a,b]=room(i),ok=s=>s>0?at[i]<b:at[i]>a
  if(!d)d=ok(lean[i])?lean[i]:-lean[i]
  if(ok(d))slide(i,at[i]+d);else{api.fx('tap');say.textContent=(i?'Piece '+parts[i].name:'The red crate')+' is stuck here.'}
 }
 const off=drag(hold,{
  start(x,y,e){const b=e.target.closest('[data-i]');if(!b||done)return false;const i=+b.dataset.i,[lo,hi]=room(i);grab={i,x,y,lo,hi,v:at[i],far:0};b.classList.add('cr-held')},
  move(x,y){if(!grab)return;const p=parts[grab.i],d=(p.v?y-grab.y:x-grab.x)/hold.clientWidth*6;grab.far=Math.max(grab.far,Math.abs(d));grab.v=Math.max(grab.lo,Math.min(grab.hi,at[grab.i]+d));place(grab.i,grab.v)},
  end(){if(!grab)return;const {i,v,far}=grab;grab=null;btn[i].classList.remove('cr-held');void btn[i].offsetWidth;far<.12?nudge(i):slide(i,Math.round(v))}
 })
 function press(e){
  const b=e.target.closest('button');if(!b||done)return
  if(b.dataset.i&&e.detail===0)nudge(+b.dataset.i)
  if(b.dataset.do==='undo'&&past.length){at=past.pop();api.fx('paper');paint()}
  if(b.dataset.do==='reset'){at=[...first];past=[];api.fx('gear');paint()}
 }
 function key(e){const b=e.target.closest?.('[data-i]'),k={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[1,-1],ArrowDown:[1,1]}[e.key];if(!b||!k||done)return;const i=+b.dataset.i;if(!!k[0]===parts[i].v){e.preventDefault();nudge(i,k[1])}}
 paint();root.addEventListener('click',press);root.addEventListener('keydown',key)
 return ()=>{off();root.removeEventListener('click',press);root.removeEventListener('keydown',key)}
}
