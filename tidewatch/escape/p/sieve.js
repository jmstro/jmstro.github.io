// Rake the wet sand: numbers beside each row and column say how many squares to rake side by side.
import {rng,drag,css,ui} from '../kit.js'
const N=6,C=80,G=100,S=G+N*C+8
// every picture was checked: one solution, and it can be found square by square without guessing
const pictures={
 'an anchor':'..##.. ..##.. .####. ..##.. #.##.# .####.','a fish':'...... .###.# ###### ##.### .###.# ......','a sailboat':'..#... ..##.. ..###. ..#... ###### .####.','a little house':'..##.. .####. ###### .#..#. .#.##. .####.',
 'a crab':'#....# ##..## .####. ###### .####. #.##.#','a key':'.###.. .#.#.. .###.. ..#... ..##.. ..##..','a star':'..##.. ###### .####. .####. ##..## #....#','a tree':'..##.. .####. ###### .####. ..##.. ..##..',
 'a teacup':'...... ####.. ###### ####.# ###### .##...','a duck':'.##... ###... .##..# .##### .####. ..##..','a whale':'....#. ...### .##.#. ###### #####. .###..','an umbrella':'..##.. .####. ###### ..#... ..#.#. ..###.',
 'a seashell':'..##.. .####. ##.### #.##.# .####. ..##..','the moon':'..###. .##... ##.... ##.... .##..# ..###.','a snail':'...##. ..#### #.#.## #.#### ###### .####.','a hat':'..##.. ..##.. .####. .####. ###### ......',
 'a mushroom':'.####. ###### ##.### ..##.. ..##.. .####.','a cat':'#..#.. ####.. ####.# .###.# .##### .#.##.','a lighthouse':'..##.. .####. ..##.. ..##.. .####. ######'}
const runs=a=>{const o=[];let n=0;for(const v of [...a,0]){if(v)n++;else if(n){o.push(n);n=0}}return o.length?o:[0]}
function plan(seed){
 const r=rng(seed*23+11),name=r.pick(Object.keys(pictures)),flip=r.int(2)
 const rows=pictures[name].split(' ').map(t=>{const a=[...t].map(c=>+(c==='#'));return flip?a.reverse():a})
 return {name,cells:rows.flat(),rows:rows.map(runs),cols:rows[0].map((_,x)=>runs(rows.map(a=>a[x])))}
}
export const answer=seed=>plan(seed).cells
export function hints(seed){
 const {name,cells,rows,cols}=plan(seed),row=y=>cells.slice(y*N,y*N+N),spots=y=>{const p=row(y).flatMap((v,x)=>v?[x+1]:[]);return p.length?p.join(', '):'none'}
 const full=rows.findIndex(a=>a.length===1&&a[0]===N),fc=cols.findIndex(a=>a.length===1&&a[0]===N),big=rows.reduce((b,a,i)=>a.reduce((x,y)=>x+y,a.length-1)>rows[b].reduce((x,y)=>x+y,rows[b].length-1)?i:b,0)
 const step=full>=0?`Row ${full+1} says 6, so rake all six squares of it.`:fc>=0?`Column ${fc+1} says 6, so rake all six squares of it.`:`Row ${big+1} is almost full. Rake squares ${spots(big)}.`
 return ['Start with the biggest numbers. A 6 fills a whole line, and a 0 means nothing in that line is raked. Use pebbles to mark squares you know stay smooth.',
  step+' Then look at the lines that cross it. The picture is '+name+'.','Count squares from the left. '+rows.map((_,y)=>`Row ${y+1}: ${spots(y)}.`).join(' ')+' Leave all other squares smooth.']
}
const tines=[-26,-13,0,13,26]
const raked=(x,y)=>`<g class="sv-r"><rect x="${x+2}" y="${y+2}" width="${C-4}" height="${C-4}" rx="9" fill="url(#svwet)"/><g stroke-linecap="round" fill="none">${tines.map(t=>`<path d="M${x+40+t} ${y+9}q-4 15 0 31t0 31" stroke="#5a3216" stroke-width="5"/><path d="M${x+42.5+t} ${y+9}q-4 15 0 31t0 31" stroke="#d39c5d" stroke-width="2"/>`).join('')}</g></g>`
const pebble=(x,y)=>`<g class="sv-p"><ellipse cx="${x+42}" cy="${y+47}" rx="17" ry="10" fill="#7a4f24" opacity=".45"/><ellipse cx="${x+40}" cy="${y+41}" rx="17" ry="13" fill="url(#svpeb)" stroke="#5c6873" stroke-width="2"/><path d="M${x+30} ${y+36}q8-7 17-3" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/></g>`
const rakeIcon='<svg viewBox="0 0 40 40" width="27" height="27" aria-hidden="true"><path d="M20 3V23" stroke="#a5652f" stroke-width="5" stroke-linecap="round"/><path d="M6 24H34M7 24V36M13.5 24V36M20 24V36M26.5 24V36M33 24V36" stroke="#dfe9f0" stroke-width="3.4" stroke-linecap="round"/></svg>'
const pebIcon='<svg viewBox="0 0 40 40" width="27" height="27" aria-hidden="true"><ellipse cx="20" cy="22" rx="15" ry="11" fill="#c9d4dc" stroke="#5c6873" stroke-width="2"/><path d="M11 18q6-6 15-4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'
export function mount(root,api){
 const {name,rows,cols}=plan(api.seed)
 let cells=Array(N*N).fill(0),tool=1,done=false,put=null,focus=-1
 const r=rng(5),grain=[...Array(190)].map(()=>`<circle cx="${r.int(S)}" cy="${r.int(S)}" r="${.8+r.next()*1.9}" fill="${r.pick(['#8a5a2c','#fff0cc','#b67f45'])}" opacity=".5"/>`).join('')
 const num=(x,y,n)=>`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central">${n}</text>`
 root.innerHTML=`<style>${css}
 .sv-board{position:relative;padding:7px;background:linear-gradient(135deg,#4b2410,#a5652f 8%,#6d3a1a 30%,#b0713a 52%,#5a2d13 82%,#94582a)}
 .sv-board svg{display:block;width:100%;height:auto;border-radius:9px;box-shadow:inset 0 0 12px #000}
 .sv-grid{position:absolute;left:calc(7px + (100% - 14px)*${G/S});top:calc(7px + (100% - 14px)*${G/S});width:calc((100% - 14px)*${N*C/S});aspect-ratio:1;display:grid;grid-template-columns:repeat(${N},1fr);cursor:pointer}
 .sv-grid button{all:unset;-webkit-tap-highlight-color:transparent}.sv-grid button:focus-visible{outline:3px solid #0d8f8a;outline-offset:-4px;border-radius:9px}
 .sv-clue text{font:900 33px Nunito,sans-serif;fill:#4a260e;transition:fill .2s}.sv-clue rect{fill:#f7dca8;stroke:#b98448;stroke-width:2;transition:fill .2s}
 .sv-clue.ok rect{fill:#1b8d85;stroke:#8ff5e4}.sv-clue.ok text{fill:#eafffb}
 .sv-r,.sv-p{animation:svIn .18s ease-out}@keyframes svIn{from{opacity:0}}
 .sv-tools button{display:flex;gap:7px;align-items:center;padding:6px 14px;min-height:46px;font:900 15px Nunito,sans-serif}
 .sv-tools button[aria-pressed=true]{border-color:#74fffc;background:radial-gradient(ellipse at 50% 0,#36a39b,#0f5358 80%);box-shadow:0 0 0 2px #74fffc66,inset 0 1px #fff5}
 .sv-board.won{box-shadow:0 0 0 3px #ffe9a0,0 0 34px #ffc85a}.sv-board.won .sv-r rect{fill:url(#svgold)}.sv-board.won .sv-r path{opacity:.35}.sv-board.won .sv-p{opacity:0;transition:opacity .4s}
 .sv-board.won .sv-r{animation:svGlow .7s cubic-bezier(.3,1.6,.5,1) both}@keyframes svGlow{40%{filter:brightness(1.7)}}
 @media(max-height:520px) and (orientation:landscape){.sv-board{width:min(45vw,calc(100dvh - 96px),318px)}}
 @media(prefers-reduced-motion:reduce){.sv-r,.sv-p,.sv-board.won .sv-r{animation:none}}
 </style><div class="kt-wrap"><div class="sv-board kt-panel kt-square"><svg viewBox="0 0 ${S} ${S}" aria-hidden="true"><defs><linearGradient id="svsand" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e7bb7a"/><stop offset="1" stop-color="#cf9a57"/></linearGradient><linearGradient id="svdry" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fbe2af"/><stop offset="1" stop-color="#e9c286"/></linearGradient><linearGradient id="svwet" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#7d4a22"/><stop offset="1" stop-color="#9c6431"/></linearGradient><linearGradient id="svgold" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff0a8"/><stop offset=".5" stop-color="#ffc14a"/><stop offset="1" stop-color="#e88a2c"/></linearGradient><linearGradient id="svpeb" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#eef4f8"/><stop offset="1" stop-color="#8d9ba7"/></linearGradient></defs>
 <rect width="${S}" height="${S}" fill="url(#svsand)"/><path d="M18 50Q40 20 86 24M14 88q30-26 74-30" stroke="#a87440" stroke-width="3" fill="none" opacity=".6"/><g transform="translate(47 52) rotate(-14)"><path d="M0-30 8-10 29-9 13 4 18 25 0 13-18 25-13 4-29-9-8-10Z" fill="#ee7a55" stroke="#96341c" stroke-width="3" stroke-linejoin="round"/><g fill="#ffd2ba"><circle r="3"/><circle cy="-15" r="2.4"/><circle cx="14" cy="-4" r="2.4"/><circle cx="-14" cy="-4" r="2.4"/><circle cx="9" cy="12" r="2.4"/><circle cx="-9" cy="12" r="2.4"/></g></g>
 <rect x="${G-4}" y="${G-4}" width="${N*C+8}" height="${N*C+8}" rx="12" fill="#a87440"/>
 ${cells.map((_,i)=>{const x=G+i%N*C,y=G+(i/N|0)*C;return `<rect x="${x+2}" y="${y+2}" width="${C-4}" height="${C-4}" rx="9" fill="url(#svdry)"/><path d="M${x+12} ${y+7}H${x+C-12}" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" opacity=".8"/>`}).join('')}${grain}
 ${rows.map((a,y)=>`<g class="sv-clue" data-row="${y}"><rect x="5" y="${G+y*C+15}" width="${G-14}" height="${C-30}" rx="14"/>${a.map((n,k)=>num(G-52+(k-(a.length-1)/2)*(a.length>2?26:33)+3,G+y*C+41,n)).join('')}</g>`).join('')}
 ${cols.map((a,x)=>`<g class="sv-clue" data-col="${x}"><rect x="${G+x*C+13}" y="4" width="${C-26}" height="${G-13}" rx="14"/>${a.map((n,k)=>num(G+x*C+40,49+(k-(a.length-1)/2)*(a.length>2?28:35),n)).join('')}</g>`).join('')}<g class="sv-marks"></g></svg>
 <div class="sv-grid" role="group" aria-label="Sand">${cells.map((_,i)=>`<button data-i="${i}" aria-label="Row ${(i/N|0)+1}, square ${i%N+1}"></button>`).join('')}</div></div>
 <div class="kt-side"><p>Each number tells how many squares to <strong>rake side by side</strong> in that row or column. Two numbers have a gap between them.</p><span class="kt-say" role="status"></span>
 <div class="kt-row sv-tools"><button class="kt-key" data-tool="1" aria-pressed="true">${rakeIcon}Rake</button><button class="kt-key" data-tool="2" aria-pressed="false">${pebIcon}Pebble</button><button class="kt-key" data-reset aria-label="Smooth all the sand">${ui.reset}</button></div></div></div>`
 const $=q=>root.querySelector(q),grid=$('.sv-grid'),marks=$('.sv-marks'),say=$('.kt-say'),same=(a,b)=>a.join()===b.join()
 const shown=Array(N*N).fill(0),nodes=[]
 const paint=()=>{
  cells.forEach((v,i)=>{if(shown[i]===v)return;shown[i]=v;nodes[i]?.remove();nodes[i]=null;if(v){const x=G+i%N*C,y=G+(i/N|0)*C;marks.insertAdjacentHTML('beforeend',v===1?raked(x,y):pebble(x,y));nodes[i]=marks.lastElementChild}
   const b=grid.children[i];b.setAttribute('aria-label',`Row ${(i/N|0)+1}, square ${i%N+1}, ${['smooth','raked','pebble'][v]}`)})
  const on=cells.map(v=>v===1);let all=true
  rows.forEach((a,y)=>{const ok=same(runs(on.slice(y*N,y*N+N)),a);all&&=ok;$(`[data-row="${y}"]`).classList.toggle('ok',ok)})
  cols.forEach((a,x)=>{const ok=same(runs(on.filter((_,i)=>i%N===x)),a);all&&=ok;$(`[data-col="${x}"]`).classList.toggle('ok',ok)})
  if(all&&!done){done=true;$('.sv-board').classList.add('won');say.textContent=`It is ${name}!`;api.fx('magic');api.solve()}
 }
 const set=i=>{if(cells[i]===put)return;if(put===0&&cells[i]!==focus)return;cells[i]=put;api.fx(put===1?'whoosh':put?'tap':'paper');paint()}
 const begin=i=>{focus=cells[i];put=cells[i]===tool?0:tool;set(i)}
 const cell=(x,y)=>{const w=grid.clientWidth/N,a=Math.floor(x/w),b=Math.floor(y/w);return a<0||b<0||a>=N||b>=N?-1:b*N+a}
 const off=drag(grid,{start(x,y){if(done)return false;const i=cell(x,y);if(i<0)return false;begin(i)},move(x,y){if(done||put===null)return;const i=cell(x,y);if(i>=0&&(cells[i]===0||put===0))set(i)},end(){put=null}})
 const key=e=>{const b=e.target.closest('[data-i]');if(b&&!done&&(e.key==='Enter'||e.key===' ')){e.preventDefault();begin(+b.dataset.i);put=null}}
 const click=e=>{
  const b=e.target.closest('button');if(!b||done)return
  if(b.dataset.tool){tool=+b.dataset.tool;root.querySelectorAll('[data-tool]').forEach(t=>t.setAttribute('aria-pressed',t===b));api.fx('click')}
  else if('reset' in b.dataset){cells.fill(0);api.fx('whoosh');say.textContent='';paint()}
 }
 paint();root.addEventListener('click',click);grid.addEventListener('keydown',key)
 return ()=>{off();root.removeEventListener('click',click);grid.removeEventListener('keydown',key)}
}
