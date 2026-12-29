// Small helpers shared by the puzzles of rooms 4 to 23.
// rng(seed): the same seed always deals the same puzzle on every device.
export function rng(seed){
 let n=(Math.imul(seed>>>0,2654435761)^0x5bd1e995)>>>0
 const next=()=>{n=(n+0x6d2b79f5)>>>0;let t=Math.imul(n^n>>>15,1|n);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
 return {next,int:k=>Math.floor(next()*k),range:(a,b)=>a+Math.floor(next()*(b-a+1)),pick:a=>a[Math.floor(next()*a.length)],
  shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(next()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}}
}
// Pointer dragging that works for touch and mouse. on.start(x,y,event) may return false to refuse.
export function drag(el,on){
 let id=null
 const at=e=>{const r=el.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
 const down=e=>{if(id!==null||e.button>0)return;const [x,y]=at(e);if(on.start?.(x,y,e)===false)return;id=e.pointerId;try{el.setPointerCapture(id)}catch{}e.preventDefault()}
 const move=e=>{if(e.pointerId!==id)return;const [x,y]=at(e);on.move?.(x,y,e)}
 const up=e=>{if(e.pointerId!==id)return;id=null;const [x,y]=at(e);on.end?.(x,y,e)}
 el.style.touchAction='none'
 el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)
 return ()=>{el.removeEventListener('pointerdown',down);el.removeEventListener('pointermove',move);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up)}
}
const line=d=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
export const ui={
 reset:line('<path d="M3 11a9 9 0 1 1 1 5M3 4v7h7"/>'),back:line('<path d="M21 5H9l-7 7 7 7h12zM17 9l-6 6m0-6 6 6"/>'),check:line('<path d="m5 12 5 5L20 7"/>'),
 undo:line('<path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>'),left:line('<path d="m15 5-7 7 7 7"/>'),right:line('<path d="m9 5 7 7-7 7"/>'),up:line('<path d="m5 15 7-7 7 7"/>'),down:line('<path d="m5 9 7 7 7-7"/>'),
 play:line('<path d="M7 4l13 8-13 8z" fill="currentColor"/>'),plus:line('<path d="M12 5v14M5 12h14"/>'),minus:line('<path d="M5 12h14"/>'),turn:line('<path d="M20 12a8 8 0 1 1-3-6.2M20 3v5h-5"/>')
}
// SVG paint for brass, copper, wood, stone, sea glass and more. Put defs(id) inside your svg and use fill="url(#idbrass)".
export const defs=id=>{const g=(n,a,x2=0,y2=1)=>`<linearGradient id="${id}${n}" x1="0" y1="0" x2="${x2}" y2="${y2}">${a.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`
 return '<defs>'+g('brass',[[0,'#fff1bd'],[.28,'#f0bd62'],[.55,'#b47631'],[.8,'#e2a950'],[1,'#7b4a1d']])+g('copper',[[0,'#ffd9b4'],[.3,'#e08a50'],[.6,'#9a4a28'],[.85,'#d57c45'],[1,'#5f2a17']])+g('wood',[[0,'#8e5630'],[.5,'#6b3a1e'],[1,'#472412']])+g('stone',[[0,'#8d95a3'],[.5,'#636b7b'],[1,'#3b4252']])+g('steel',[[0,'#f3fbff'],[.4,'#a8bccb'],[1,'#54697b']])
 +g('sea',[[0,'#7ff4e4'],[.5,'#1fa5a4'],[1,'#0b5566']])+g('ice',[[0,'#f2fdff'],[.5,'#9fdcf5'],[1,'#4597c9']])+g('paper',[[0,'#f8e9c4'],[1,'#d8bb82']])+g('night',[[0,'#17395f'],[1,'#071a30']])+g('red',[[0,'#f0796a'],[.5,'#c43d36'],[1,'#7d1d20']])
 +`<radialGradient id="${id}glow"><stop offset="0" stop-color="#fffbe0"/><stop offset=".3" stop-color="#ffd777"/><stop offset="1" stop-color="#ffb13b" stop-opacity="0"/></radialGradient><radialGradient id="${id}teal"><stop offset="0" stop-color="#eafffb"/><stop offset=".35" stop-color="#5ff0dc"/><stop offset="1" stop-color="#17a79c" stop-opacity="0"/></radialGradient></defs>`}
// The shared frame: board beside its words on wide screens, above them on tall ones.
export const css=`
.kt-wrap{display:flex;align-items:center;justify-content:center;gap:clamp(14px,3vw,34px);width:100%;margin:0 auto;padding:4px 0 6px;color:#fff2cf;font-weight:700}
.kt-side{display:flex;flex-direction:column;align-items:center;gap:13px;text-align:center;max-width:290px}
.kt-side p{margin:0;line-height:1.36;font-size:clamp(16px,2.05vw,20px);text-wrap:balance}
.kt-side strong{color:#64f0ea}.kt-side p b{color:#ffce76}
.kt-say{min-height:1.35em;font-size:15.5px;color:#9ff3e2;text-wrap:balance}
.kt-row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.kt-btn{border:1px solid #be9c65;font:900 16px Nunito,sans-serif;color:#f7dcab;background:linear-gradient(#25485c,#112938);padding:8px 18px;border-radius:24px;min-height:44px;min-width:44px;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:inset 0 1px #fff2,0 3px #03131b}
.kt-btn:active,.kt-key:active{transform:translateY(2px)}
.kt-btn.gold{background:linear-gradient(#ffe3a0,#e0a349);color:#3b210d;border-color:#ffefc0}
.kt-btn:disabled,.kt-key:disabled{opacity:.45}
.kt-key{border-radius:11px;border:2px solid #c99b56;color:#ffe9b8;background:radial-gradient(ellipse at 50% 0,#2b5d73,#0d2b3c 75%);box-shadow:inset 0 1px #fff3,0 3px #04141d;display:grid;place-items:center;padding:0;min-width:44px;min-height:44px}
.kt-key:focus-visible,.kt-btn:focus-visible,[data-tap]:focus-visible{outline:3px solid #74fffc;outline-offset:2px}
.kt-panel{border-radius:16px;padding:10px;background:linear-gradient(135deg,#60341c,#edc97a 6%,#94582a 26%,#ecc67f 50%,#715025 80%,#efbc6b);box-shadow:0 2px #583317,0 6px 14px #010d18b0,inset 0 0 0 1px #fff0ba}
.kt-well{border-radius:10px;background:radial-gradient(ellipse at 50% 20%,#123a4c,#04131d);box-shadow:inset 0 3px 14px #000b;overflow:hidden;position:relative}
.kt-square{width:min(47vw,56vh,420px);aspect-ratio:1;flex:none}
.kt-wide{width:min(56vw,78vh,560px);flex:none}
.kt-shake{animation:ktShake .5s}
@keyframes ktShake{20%{transform:translateX(-7px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}
@media(max-width:700px) and (min-height:521px),(orientation:portrait){.kt-wrap{flex-direction:column;gap:14px}.kt-square{width:min(100%,46vh,430px)}.kt-wide{width:min(100%,560px)}.kt-side{max-width:400px;gap:10px}.kt-side p{font-size:17px}}
@media(max-height:520px) and (orientation:landscape){.kt-wrap{gap:14px;padding:0}.kt-square{width:min(43vw,calc(100dvh - 108px),300px)}.kt-wide{width:min(54vw,430px)}.kt-side{max-width:min(35vw,260px);gap:8px}.kt-side p{font-size:15.5px;line-height:1.28}.kt-say{font-size:14px;min-height:1.2em}.kt-btn{min-height:40px;padding:6px 14px}}
@media(prefers-reduced-motion:reduce){.kt-shake{animation:none}}
`
