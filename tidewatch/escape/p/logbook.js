// The captain's log: three sailors, three things, three places, three days. The log lines leave exactly one answer.
import {rng,css,ui} from '../kit.js'
const crew=[['cook','Cook'],['carpenter','Carpenter'],['lookout','Lookout'],['navigator','Navigator'],['sailmaker','Sailmaker']]
const things=[['lantern','Lantern'],['rope','Rope'],['map','Map'],['bell','Bell'],['key','Key'],['drum','Drum']]
const places=[['sea chest','Chest'],['barrel','Barrel'],['galley','Galley'],['crow’s nest','Nest'],['sail locker','Locker']]
const days=[['Monday','Mon'],['Tuesday','Tue'],['Wednesday','Wed']]
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],all=perms.flatMap(a=>perms.flatMap(b=>perms.map(c=>[a,b,c])))
// A world is [thing of each sailor, place of each sailor, day of each sailor]. who() finds the sailor behind any noun.
const who=(w,k,i)=>k===0?i:w[k-1].indexOf(i)
const cap=s=>s[0].toUpperCase()+s.slice(1)
const memo=new Map()
function plan(seed){
 if(memo.has(seed))return memo.get(seed)
 const r=rng(seed*13+7),take=(a,n)=>r.shuffle(a.map((_,i)=>i)).slice(0,n)
 const sets=[take(crew,3),take(things,3),take(places,3),[0,1,2]],lists=[crew,things,places,days],noun=(k,i)=>lists[k][sets[k][i]][0],tag=(k,i)=>lists[k][sets[k][i]][1]
 const act=(k,i)=>k===0?`the ${noun(0,i)} worked`:k===1?`the ${noun(1,i)} was stowed`:`the ${noun(2,i)} was used`
 const inn=i=>`in the ${noun(2,i)}`
 const say={
  '01':(a,b,y)=>y?`The ${noun(0,a)} stowed the ${noun(1,b)}.`:`The ${noun(0,a)} did not touch the ${noun(1,b)}.`,
  '02':(a,b,y)=>y?`The ${noun(0,a)} put something ${inn(b)}.`:`The ${noun(0,a)} put nothing ${inn(b)}.`,
  '03':(a,b,y)=>y?`The ${noun(0,a)} worked on ${noun(3,b)}.`:`The ${noun(0,a)} did not work on ${noun(3,b)}.`,
  '12':(a,b,y)=>y?`The ${noun(1,a)} is ${inn(b)}.`:`The ${noun(1,a)} is not ${inn(b)}.`,
  '13':(a,b,y)=>y?`The ${noun(1,a)} was stowed on ${noun(3,b)}.`:`The ${noun(1,a)} was not stowed on ${noun(3,b)}.`,
  '23':(a,b,y)=>y?`The ${noun(2,a)} was used on ${noun(3,b)}.`:`Nobody used the ${noun(2,a)} on ${noun(3,b)}.`}
 for(let go=0;;go++){
  const sol=all[r.int(216)],pool=[]
  for(let k=0;k<3;k++)for(let m=k+1;m<4;m++)for(let a=0;a<3;a++)for(let b=0;b<3;b++){const y=who(sol,k,a)===who(sol,m,b);pool.push({kind:y?'yes':'no',text:say[k+''+m](a,b,y),ok:w=>(who(w,k,a)===who(w,m,b))===y})}
  for(let k=0;k<3;k++)for(let m=0;m<3;m++)for(let a=0;a<3;a++)for(let b=0;b<3;b++){
   if(k===m&&a===b)continue
   const gap=w=>w[2][who(w,k,a)]-w[2][who(w,m,b)],g=gap(sol);if(g<1)continue
   if(g===1)pool.push({kind:'day',text:cap(act(k,a))+' the day after '+act(m,b)+'.',ok:w=>gap(w)===1})
   pool.push({kind:'day',text:cap(act(k,a))+' some time after '+act(m,b)+'.',ok:w=>gap(w)>0})}
  let left=all,lines=[],n={yes:0,no:0,day:0};const max={yes:1+(go>60),no:3,day:2}
  for(const c of r.shuffle(pool)){
   if(n[c.kind]>=max[c.kind])continue
   const next=left.filter(c.ok);if(next.length>left.length*.72)continue
   lines.push(c);n[c.kind]++;left=next;if(left.length===1||lines.length>5)break}
  if(left.length!==1)continue
  for(let i=lines.length-1;i>=0;i--){const rest=lines.filter((_,j)=>j!==i);if(all.filter(w=>rest.every(c=>c.ok(w))).length===1)lines=rest}
  if(lines.length<4||lines.length>5||!lines.some(c=>c.kind==='day')||lines.filter(c=>c.kind==='yes').length>1+(go>60))continue
  const p={sets,sol,lines,noun,tag};memo.set(seed,p);if(memo.size>40)memo.delete(memo.keys().next().value);return p
 }
}
export const answer=seed=>plan(seed).sol
export const lines=seed=>plan(seed).lines.map(c=>c.text)
export function hints(seed){
 const {sol,noun,lines}=plan(seed),i=Math.max(0,lines.findIndex(c=>c.kind==='yes'))
 return ['Start with line '+(i+1)+'. Fill in what you know, then see what the other lines leave over. Each thing, place and day is used only once.',
  'Here is a sure start. The '+noun(0,0)+' worked on '+noun(3,sol[2][0])+' and stowed the '+noun(1,sol[0][0])+'.',
  [0,1,2].map(s=>'The '+noun(0,s)+' stowed the '+noun(1,sol[0][s])+' in the '+noun(2,sol[1][s])+' on '+noun(3,sol[2][s])+'.').join(' ')+' Tap each box until it shows this.']
}
const ink='stroke="#4a2a14" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"'
const pic={
 Cook:`<path d="M13 28q-8-1-7-8 1-7 8-6 1-8 10-8t10 8q8-1 8 6 0 7-7 8Z" fill="#fff8ea" ${ink}/><path d="M13 28h22v9q-11 4-22 0Z" fill="#f0dfc0" ${ink}/><path d="M19 20v7M24 18v9M29 20v7" ${ink} fill="none" opacity=".5"/>`,
 Carpenter:`<path d="M7 33L30 10l8 8-7 6-3-2L12 38Z" fill="#cfd9df" ${ink}/><path d="M7 33l3 1 0 4 4-1 1 4" fill="none" ${ink}/><path d="M29 8l12 12 2-6q0-6-6-8Z" fill="#b5673a" ${ink}/>`,
 Lookout:`<path d="M5 27L31 13l5 10L9 34Z" fill="#e4ab4f" ${ink}/><path d="M29 11l5-2 7 14-5 3Z" fill="#c9862f" ${ink}/><path d="M13 23l4 8M21 19l4 8" fill="none" ${ink}/><path d="M17 33l-3 9M20 32l6 9" ${ink} fill="none"/>`,
 Navigator:`<circle cx="24" cy="24" r="18" fill="#f7e6bd" ${ink}/><path d="M24 9l4 11 11 4-11 4-4 11-4-11-11-4 11-4Z" fill="#d9493f" ${ink}/><circle cx="24" cy="24" r="3" fill="#fff"/>`,
 Sailmaker:`<path d="M9 40Q8 18 27 5q0 16 12 27-16-1-30 8Z" fill="#fff6e0" ${ink}/><path d="M13 36q12-8 22-5M21 11q3 12 9 18" fill="none" ${ink} stroke-dasharray="1 5"/><path d="M28 43L43 27" stroke="#6f8593" stroke-width="3.4" stroke-linecap="round"/><path d="M41 29q6 2 3 8t-9 6" fill="none" stroke="#d9493f" stroke-width="2"/>`,
 Lantern:`<path d="M17 15q0-9 7-9t7 9" fill="none" ${ink}/><path d="M14 16h20l-2 5H16Z" fill="#c9862f" ${ink}/><path d="M16 21h16l2 16H14Z" fill="#ffe79a" ${ink}/><path d="M24 24q5 5 0 10-5-5 0-10Z" fill="#f0822f"/><path d="M12 37h24v5H12Z" fill="#c9862f" ${ink}/>`,
 Rope:`<g fill="none"><ellipse cx="24" cy="26" rx="16" ry="14" stroke="#4a2a14" stroke-width="9"/><ellipse cx="24" cy="26" rx="16" ry="14" stroke="#dcb06a" stroke-width="5.500"/><ellipse cx="24" cy="26" rx="16" ry="14" stroke="#8a5c2a" stroke-width="5.500" stroke-dasharray="1.6 5"/></g><path d="M35 34l6 9" stroke="#4a2a14" stroke-width="7" stroke-linecap="round"/><path d="M35 34l6 9" stroke="#dcb06a" stroke-width="4" stroke-linecap="round"/>`,
 Map:`<path d="M6 12l12-4 12 4 12-4v28l-12 4-12-4-12 4Z" fill="#fff0c4" ${ink}/><path d="M18 8v28M30 12v28" ${ink} opacity=".45"/><path d="M11 30q4-8 9-6t7-7" fill="none" stroke="#2f7f86" stroke-width="2.6" stroke-dasharray="3 4"/><path d="M32 17l6 7m0-7l-6 7" stroke="#d9493f" stroke-width="3.4" stroke-linecap="round"/>`,
 Bell:`<path d="M24 7q11 2 11 15 0 8 5 12H8q5-4 5-12Q13 9 24 7Z" fill="#f0b949" ${ink}/><path d="M24 7V4" ${ink}/><circle cx="24" cy="38" r="4" fill="#b8742c" ${ink}/><path d="M17 15q-1 4-1 9" stroke="#fff3c4" stroke-width="3" stroke-linecap="round"/>`,
 Key:`<circle cx="15" cy="16" r="9" fill="#f0b949" ${ink}/><circle cx="15" cy="16" r="3.600" fill="#fbeecb" ${ink}/><path d="M21 22L39 40M33 34l5-5M28 29l4-4" stroke="#4a2a14" stroke-width="7" stroke-linecap="round"/><path d="M21 22L39 40M33 34l5-5M28 29l4-4" stroke="#f0b949" stroke-width="3.400" stroke-linecap="round"/>`,
 Drum:`<path d="M7 17v17q17 11 34 0V17Z" fill="#d9493f" ${ink}/><ellipse cx="24" cy="17" rx="17" ry="7" fill="#fff4dc" ${ink}/><path d="M7 21l8 17 9-14 9 14 8-17" fill="none" stroke="#ffe3a0" stroke-width="2.4"/><path d="M27 14L41 4M21 15L8 5" ${ink}/>`,
 Chest:`<path d="M6 22q0-12 18-12t18 12v18H6Z" fill="#a3592f" ${ink}/><path d="M6 23h36" ${ink}/><path d="M12 12v28M36 12v28" stroke="#f0b949" stroke-width="4"/><rect x="19" y="20" width="10" height="10" rx="2" fill="#f0b949" ${ink}/>`,
 Barrel:`<path d="M13 7h22q7 17 0 34H13Q6 24 13 7Z" fill="#b87440" ${ink}/><path d="M20 7q-4 17 0 34M28 7q4 17 0 34" fill="none" ${ink} opacity=".45"/><path d="M11 14h26M11 34h26" stroke="#5e6b74" stroke-width="4.400"/>`,
 Galley:`<path d="M9 20h30l-3 18q-12 5-24 0Z" fill="#58707e" ${ink}/><path d="M7 20h34" stroke="#4a2a14" stroke-width="5" stroke-linecap="round"/><path d="M9 20q0-9 15-9t15 9" fill="none" ${ink}/><path d="M18 8q-3-3 0-5M25 7q-3-3 0-5M32 8q-3-3 0-5" fill="none" stroke="#8a7a64" stroke-width="2.300" stroke-linecap="round"/>`,
 Nest:`<path d="M24 2v42" stroke="#6b3a1e" stroke-width="5"/><path d="M10 20h28l-4 17H14Z" fill="#c98a4b" ${ink}/><path d="M9 20h30M18 21l2 16M30 21l-2 16" fill="none" ${ink}/><path d="M25 3l14 4-14 5Z" fill="#d9493f" ${ink}/>`,
 Locker:`<rect x="8" y="6" width="32" height="37" rx="3" fill="#3d8088" ${ink}/><path d="M24 6v37" ${ink}/><path d="M12 12h8M12 16h8M28 12h8M28 16h8" ${ink} opacity=".6"/><circle cx="20" cy="27" r="2.200" fill="#ffd98a"/><circle cx="28" cy="27" r="2.200" fill="#ffd98a"/><path d="M12 43q0-8 6-7" fill="none" stroke="#fff6e0" stroke-width="3"/>`
}
const day=i=>`<rect x="7" y="9" width="34" height="32" rx="4" fill="#fff6e0" ${ink}/><path d="M7 13q0-4 4-4h26q4 0 4 4v5H7Z" fill="#d9493f" ${ink}/><path d="M15 5v7M33 5v7" ${ink}/>${[0,1,2].map(j=>`<circle cx="${15+j*9}" cy="29" r="${j===i?4.6:3}" fill="${j===i?'#d9493f':'#d8c49a'}"/>`).join('')}`
const draw=(t,i)=>`<svg viewBox="0 0 48 48" aria-hidden="true">${pic[t]||day(i)}</svg>`
export function mount(root,api){
 const {lines,tag,sol}=plan(api.seed),box=[[-1,-1,-1],[-1,-1,-1],[-1,-1,-1]],heads=['Thing','Place','Day']
 let done=false
 root.innerHTML=`<style>${css}
 .lb-book{position:relative;display:grid;grid-template-columns:1fr 1fr;width:min(100%,800px);margin:2px auto 4px;padding:9px 11px 12px;border-radius:14px;background:linear-gradient(135deg,#7c3f22,#4b2213 40%,#6d351c 70%,#38180d);box-shadow:0 7px 16px #000a,inset 0 0 0 2px #d9a45a,inset 0 0 0 4px #3a190c;color:#3b2413;text-align:left}
 .lb-page{position:relative;padding:10px 14px;background:linear-gradient(100deg,#f9ecc9,#f1deb0 70%,#e2c78e);min-width:0;box-shadow:0 3px 0 -1px #cdb27c,0 5px 0 -2px #a98a55}
 .lb-page.l{border-radius:9px 2px 2px 9px;background:linear-gradient(260deg,#c9a96c,#f1deb0 9%,#f9ecc9 60%,#efdcae)}
 .lb-page.r{overflow:hidden;border-radius:2px 9px 9px 2px;background:linear-gradient(100deg,#c9a96c,#f1deb0 9%,#f9ecc9 60%,#ead2a0)}
 .lb-page p{margin:0 0 5px;font:700 16px/1.25 Nunito,sans-serif;color:#7a2f1a;text-wrap:balance}
 .lb-lines{display:grid;gap:0}
 .lb-lines button{display:flex;gap:9px;align-items:center;width:100%;min-height:41px;padding:3px 4px;text-align:left;font:600 16.5px/1.2 Lora,serif;color:#3b2413;border-bottom:1.5px solid #b9945a80;border-radius:4px}
 .lb-lines button:last-child{border-bottom:0}
 .lb-lines i{flex:none;display:grid;place-items:center;width:25px;height:25px;border-radius:50%;background:#7c3f22;color:#ffe9bd;font:800 14px/1 Nunito,sans-serif;box-shadow:inset 0 1px 2px #0006}
 .lb-lines [aria-pressed=true]{color:#3b241390}.lb-lines [aria-pressed=true] span{text-decoration:line-through;text-decoration-color:#7c3f2290;text-decoration-thickness:1.5px}.lb-lines [aria-pressed=true] i{background:#5d8a53}
 .lb-lines .no i{background:#c9302a;box-shadow:0 0 0 3px #c9302a55}.lb-lines .no{color:#8f1e1a}
 .lb-grid{display:grid;grid-template-columns:minmax(70px,1.1fr) repeat(3,1fr);gap:6px;align-items:stretch}
 .lb-grid>b{font:800 14.5px/1 Nunito,sans-serif;text-align:center;align-self:center;color:#7a2f1a}
 .lb-sail{display:grid;justify-items:center;align-content:center;font:700 14px/1.05 Lora,serif}
 .lb-sail svg{width:36px;height:36px}
 .lb-cell{display:grid;justify-items:center;align-content:center;min-width:0;height:66px;padding:2px;border-radius:9px;background:linear-gradient(#fffaf0,#f3e2b9);border:2px solid #a87840;box-shadow:inset 0 2px 5px #b48a4c80,0 2px 0 #8a5f30;font:800 14px/1 Nunito,sans-serif;color:#3b2413}
 .lb-cell svg{width:36px;height:36px}.lb-cell.off:before{content:'?';font:700 25px/1 Lora,serif;color:#b48a4c}
 .lb-cell.twin{border-color:#c9302a;border-style:dashed}.lb-cell:active{transform:translateY(2px)}
 .lb-cell:focus-visible,.lb-lines button:focus-visible,.lb-clear:focus-visible{outline:3px solid #0b9a94;outline-offset:1px}
 .lb-clear{justify-self:start;display:grid;place-items:center;width:44px;height:36px;color:#7a2f1a;border-radius:9px;border:1.500px solid #a87840;background:#fff7e2a0}
 .lb-say{display:block;min-height:1.3em;margin:6px 0 0;text-align:center;font:800 15.5px/1.2 Nunito,sans-serif;color:#a5281f}
 .lb-ribbon{position:absolute;left:calc(50% - 8px);top:-1px;bottom:-9px;width:15px;background:linear-gradient(90deg,#8f1d20,#d8463d 45%,#8f1d20);clip-path:polygon(0 0,100% 0,100% 100%,50% calc(100% - 9px),0 100%);box-shadow:0 0 5px #000;z-index:2;pointer-events:none;opacity:.94}
 .lb-seal{position:absolute;right:14px;bottom:10px;width:92px;z-index:3;opacity:0;transform:scale(2) rotate(-30deg);pointer-events:none}
 .lb-book.done .lb-seal{opacity:1;transform:rotate(-12deg);transition:transform .35s cubic-bezier(.3,1.500,.6,1),opacity .2s}
 .lb-book.done{box-shadow:0 7px 16px #000a,inset 0 0 0 2px #ffe08a,0 0 34px #ffd77a99}.lb-book.done .lb-cell{border-color:#4f9a5a;background:linear-gradient(#f6ffe9,#d5ecbe)}.lb-book.done .lb-say{color:#2c6d3c}
 @media(max-width:700px) and (min-height:521px),(orientation:portrait){.lb-book{grid-template-columns:1fr;max-width:480px;padding:9px}.lb-page{padding:11px 10px}.lb-page.l{border-radius:9px 9px 2px 2px;background:linear-gradient(#f9ecc9,#f1deb0 92%,#c9a96c)}.lb-page.r{border-radius:2px 2px 9px 9px;background:linear-gradient(#c9a96c,#f3e2b7 7%,#f1deb0)}.lb-ribbon{left:auto;right:26px;top:-1px;bottom:auto;height:42px}.lb-page p{padding-right:40px;font-size:17px}.lb-grid{gap:5px;grid-template-columns:minmax(66px,1.1fr) repeat(3,1fr)}}
 @media(max-height:520px) and (orientation:landscape){.lb-book{padding:6px 8px 9px}.lb-page{padding:6px 11px}.lb-page p{font-size:14.5px;line-height:1.2;margin-bottom:2px}.lb-lines button{min-height:36px;font-size:15px;line-height:1.13;padding:1px 3px}.lb-grid{gap:4px}.lb-cell{height:55px}.lb-cell svg,.lb-sail svg{width:31px;height:31px}.lb-say{margin-top:3px;font-size:14px;min-height:1.2em}.lb-seal{width:76px}}
 @media(prefers-reduced-motion:reduce){.lb-book.done .lb-seal{transition:none}}
 </style><div class="lb-book"><div class="lb-page l"><p>Who stowed what, where and when? Make every line true. Use nothing twice.</p><div class="lb-lines">${lines.map((c,i)=>`<button type="button" data-line="${i}" aria-pressed="false"><i>${i+1}</i><span>${c.text}</span></button>`).join('')}</div></div><div class="lb-ribbon"></div>
 <div class="lb-page r"><div class="lb-grid"><button type="button" class="lb-clear" data-clear aria-label="Clear the table">${ui.reset}</button>${heads.map(h=>`<b>${h}</b>`).join('')}${[0,1,2].map(s=>`<div class="lb-sail">${draw(tag(0,s))}${tag(0,s)}</div>${[0,1,2].map(k=>`<button type="button" class="lb-cell off" data-s="${s}" data-k="${k}"></button>`).join('')}`).join('')}</div><span class="lb-say" role="status"></span>
 <svg class="lb-seal" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 4l10 7 12-3 6 11 12 4-1 13 8 10-7 10 2 13-12 5-5 12-13-2-11 7-10-8-13 1-4-12-12-6 3-12-7-11 9-9-1-13 12-4 6-11 12 3Z" fill="#b3231f" stroke="#6d1013" stroke-width="2"/><circle cx="50" cy="49" r="30" fill="#c9372d" stroke="#8a1716" stroke-width="3"/><path d="M34 50l11 12 22-27" fill="none" stroke="#ffd9c4" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>`
 const book=root.querySelector('.lb-book'),say=root.querySelector('.lb-say'),rows=[...root.querySelectorAll('.lb-lines button')],cells=[...root.querySelectorAll('.lb-cell')]
 function paint(){
  for(const c of cells){
   const s=+c.dataset.s,k=+c.dataset.k,v=box[s][k],twin=v>=0&&box.some((r,q)=>q!==s&&r[k]===v)
   c.className='lb-cell'+(v<0?' off':'')+(twin?' twin':'');c.innerHTML=v<0?'':draw(tag(k+1,v),v)+tag(k+1,v)
   c.setAttribute('aria-label',tag(0,s)+', '+heads[k]+': '+(v<0?'empty':tag(k+1,v))+(twin?', used twice':''))
  }
 }
 function look(){
  rows.forEach(r=>r.classList.remove('no'));say.textContent=''
  if(box.some(r=>r.includes(-1)))return
  if([0,1,2].some(k=>new Set(box.map(r=>r[k])).size<3)){say.textContent='Something is used twice.';return}
  const w=[0,1,2].map(k=>box.map(r=>r[k])),bad=lines.map((c,i)=>c.ok(w)?0:i+1).filter(Boolean)
  if(!bad.length){done=true;book.classList.add('done');say.textContent='Every line is true!';api.fx('spark');api.solve();return}
  bad.forEach(i=>rows[i-1].classList.add('no'));api.fx('error')
  say.textContent=bad.length===1?'Line '+bad[0]+' is not true yet.':'Lines '+bad.slice(0,-1).join(', ')+' and '+bad[bad.length-1]+' are not true yet.'
 }
 const press=e=>{
  if(done)return
  const c=e.target.closest('.lb-cell'),l=e.target.closest('[data-line]')
  if(c){const s=+c.dataset.s,k=+c.dataset.k;box[s][k]=box[s][k]===2?-1:box[s][k]+1;api.fx('tap');paint();look()}
  else if(l){const on=l.getAttribute('aria-pressed')!=='true';l.setAttribute('aria-pressed',String(on));api.fx('paper')}
  else if(e.target.closest('[data-clear]')){box.forEach(r=>r.fill(-1));api.fx('whoosh');paint();look()}
 }
 root.addEventListener('click',press);paint()
 return ()=>root.removeEventListener('click',press)
}
