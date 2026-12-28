// Each lit switch adds one of the three primaries. The rose-window engravings
// double as a non-color cue for the four combinations.
let serial=0
const names=['Dark','Red','Green','Yellow','Blue','Magenta','Cyan','White']
const tint=['#386074','#ff654e','#63ee97','#ffdd43','#649aff','#fc75fa','#45efff','#fffce4']
const shapes=['','M0-9L8 6H-8Z','M-7-7H7V7H-7Z','M0-10L3-3 10 0 3 3 0 10-3 3-10 0-3-3Z','M0-8A8 8 0 1 0 .1-8Z','M0-10L8 0 0 10-8 0Z','M0-9L8-4V5L0 9-8 5V-4Z','M0-11L3-4 10-5 6 1 10 7 3 6 0 11-3 6-10 7-6 1-10-5-3-4Z']
const sources=[1,2,4]
const each=(n,func)=>Array.from({length:n},(_,i)=>func(i)).join('')
function plan(seed){
 const bag=[3,5,6,7]
 let k=(Math.imul(seed,0x9e3779b1)>>>0)
 k=(k^(k>>>13))>>>0
 return [0,1,2].map(()=>{const i=k%bag.length;k=Math.floor(k/bag.length);return bag.splice(i,1)[0]})
}
const gradient=(id,colors,dir='x2=".2" y2="1"')=>'<linearGradient id="'+id+'" '+dir+'>'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>'
function brass(id){
 return '<defs>'+gradient(id+'gold',['#643413','#f3c078','#fff3ae','#bb7634','#754122','#fdd478','#91541b'])+
 gradient(id+'steel',['#102c38','#1a5160','#123548','#081b2b'])+
 gradient(id+'bar',['#a16328','#ffe5a6','#c28946','#582c11'],'x2="1" y2="0"')+
 '<radialGradient id="'+id+'light"><stop stop-color="white" stop-opacity=".92"/><stop offset=".45" stop-color="white" stop-opacity=".25"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient></defs>'
}
const insignia=(mask,size=1)=>'<path d="'+shapes[mask]+'" transform="scale('+size+')" fill="none" stroke="#092232" stroke-width="2.5" stroke-linejoin="round"/>'
function rose(id,mask){
 const c=tint[mask]
 return `<g fill="none" stroke-linejoin="round">
 <circle r="49" fill="#031929" stroke="url(#${id}gold)" stroke-width="5"/>
 <circle r="45" stroke="#d5a767" stroke-width="1" stroke-dasharray=".9 2"/>
 ${each(12,n=>`<g transform="rotate(${n*30})" stroke="#112631" stroke-width="1.3">
  <path d="M0-43 Q-16-33 0-12 Q16-33 0-43Z" fill="${c}" fill-opacity="${n%2?.72:1}"/>
  <path d="M0-42L-6-32L0-17Z" fill="white" opacity=".38" stroke="none"/>
  <path d="M0-37L3-32L0-23L-3-32Z" fill="#095772" fill-opacity=".4"/>
  <path d="M-10-39L-4-25L-13-27Z" fill="#e89e42" stroke="#ffdd8a" stroke-width=".45"/>
 </g>`)}
 <circle r="16" fill="${c}" stroke="#55350f" stroke-width="3"/>
 <circle r="18" stroke="#ffd991"/>
 ${insignia(mask)}
 <circle cx="-5" cy="-8" r="35" fill="url(#${id}light)" opacity=".29"/>
 </g>`
}
export function clue(seed){
 const id='rose'+(++serial),target=plan(seed)
 return `<svg style="display:block;width:100%;max-height:43vh" role="img" aria-label="Rose window sequence. ${target.map(n=>names[n]).join(', ')}" viewBox="0 0 366 199">
 ${brass(id)}
 <rect x="1" y="1" width="364" height="197" rx="12" fill="#051927" stroke="#a97843"/>
 ${target.map((mask,i)=>`<g transform="translate(${61+122*i} 98)">
 <path d="M-56 78V-20Q-56-70 0-92Q56-70 56-20V78Z" fill="url(#${id}steel)" stroke="url(#${id}gold)" stroke-width="3"/>
 <g fill="none" stroke="#f5c276" stroke-width=".9"><path d="M-54-8L-45-52L0-84L45-52L54-8M-36-41L0-66L36-41"/></g>
 <circle cy="-63" r="13" stroke="url(#${id}gold)" stroke-width="2" fill="#082133"/>
 <text text-anchor="middle" y="-57" fill="#ffdda5" font-size="17" font-weight="900">${i+1}</text>
 <g transform="translate(0,6)">${rose(id,mask)}</g>
 <rect x="-57" y="61" width="114" height="32" rx="6" stroke="url(#${id}gold)" stroke-width="2" fill="#061624"/>
 <text text-anchor="middle" font-size="19" y="83" font-weight="900" fill="${tint[mask]}">${names[mask]}</text></g>`).join('')}
 </svg><p style="margin:10px 0 0;text-align:center;color:#ffe2ad;font-size:16px">Send these three colors in order at Prism Control.</p>`
}
export function hints(seed){
 const route=plan(seed)
 const mix=m=>sources.filter(b=>b&m).map(b=>names[b]).join(' + ')
 return ['The rose window shows the three colors to send. Each switch adds a beam of light.',
 'Red and green make yellow. Red and blue make magenta. Green and blue make cyan. All three make white.',
 route.map((m,i)=>(i+1)+'. '+names[m]+' = '+mix(m)+'.').join(' ')+' Tap Send light after each mix. The switches reset with every correct color.']
}
const style=`<style>
.prsWrap{width:100%;max-width:640px;display:flex;align-items:center;justify-content:center;gap:13px;flex-direction:column;margin:0 auto;font:700 16px/1.32 Nunito,sans-serif;text-align:center}
.prsSide{display:grid;gap:10px;align-content:center;justify-items:center;width:100%}
.prsNote{max-width:400px;color:#f4e6c8;text-wrap:balance}
.prsBench{position:relative;width:min(100%,405px);isolation:isolate;flex:none}
.prsBench>svg{width:100%;height:auto;display:block}
.prsWrap .prsLever{position:absolute;top:52%;width:28%;height:45%;border-radius:16%;touch-action:manipulation}
.prsLever>svg{width:100%;height:100%;display:block}
.prsHandle{transition:transform .18s cubic-bezier(.33,1.45,.56,1)}
.prsLever[aria-pressed=true] .prsHandle{transform:translateY(-36px)}
.prsLever[aria-pressed=false] .prsKnob{filter:saturate(.78) brightness(.77)}
.prsLamp{transition:opacity .2s}
.prsProgress{display:flex;gap:7px;justify-content:center;flex-wrap:nowrap}
.prsCell{border:1px solid #a57943;border-radius:8px;background:#041828;display:flex;justify-content:center;align-items:center;gap:5px;padding:4px 7px;font-size:15px;color:#c0ccd5;min-width:44px;height:34px}
.prsCell.now{border-color:#fce199;box-shadow:0 0 9px #f9c56950;color:#fff4d4;background:#51422a}
.prsMsg{font-weight:900;color:var(--teal);min-height:1.28em}
.prsButtons{display:flex;gap:9px;justify-content:center}
.prsWrap .prsButtons button{font-weight:900;min-height:45px;padding:8px 15px;border:1px solid #dfb472;border-radius:9px;box-shadow:inset 0 -3px #26170566,0 3px 6px #020d19}
.prsButtons .prsSend{color:#25211a;background:linear-gradient(#ffe6a8,#e9a448)}
.prsButtons .prsClear{color:#ffe2a8;background:linear-gradient(#22516a,#102639)}
.prsBench.pulse{animation:prsBurst .4s ease-out}
@keyframes prsBurst{33%{filter:drop-shadow(0 0 9px #68ffdf)}}
@media(orientation:landscape) and (max-height:700px){.prsWrap{flex-direction:row;gap:12px}.prsBench{width:min(51%,45vh + 66px,350px)}.prsSide{width:43%;gap:9px}.prsCell{min-width:32px;padding:2px 5px;font-size:14px}.prsProgress{gap:4px}.prsWrap .prsButtons button{padding:6px 12px}}
@media(prefers-reduced-motion:reduce){.prsWrap *{animation:none!important;transition:none!important}}
</style>`
function lever(id,m,i){
 const c=tint[m]
 return `<button class="prsLever" aria-pressed="false" aria-label="${names[m]} beam" data-light="${m}" style="left:${2+34*i}%">
 <svg viewBox="0 0 96 111" aria-hidden="true">
 <rect x="18" y="0" width="60" height="83" rx="15" fill="url(#${id}gold)" stroke="#041523" stroke-width="2"/>
 <rect x="24" y="5" width="48" height="72" rx="11" fill="#112937" stroke="#865428" stroke-width="2"/>
 <rect x="39" y="10" width="18" height="63" rx="9" fill="#020d1b" stroke="#c28943" stroke-width="1.2"/>
 ${each(7,j=>`<path d="M28 ${15+8.5*j}h${j%3?4:7}M68 ${15+8.5*j}h-${j%3?4:7}" stroke="#dcb375"/>`)}
 <g class="prsHandle"><rect x="43" y="47" height="25" width="10" rx="4" fill="url(#${id}bar)"/>
 <rect x="9" y="42" width="78" height="36" rx="13" fill="#020c15" opacity=".73"/>
 <rect x="7" y="40" width="82" height="35" rx="13" fill="url(#${id}gold)" stroke="#55340c" stroke-width="1.5"/>
 <g class="prsKnob"><rect x="14" y="43" width="68" height="28" rx="10" fill="${c}" stroke="#471e1d" stroke-width="1.3"/>
 <path d="M16 59Q24 68 80 59V63Q80 70 71 70H24Q16 70 16 61Z" fill="#190618" opacity=".46"/>
 <path d="M21 49H75" stroke="#fffcf7" stroke-width="3.8" opacity=".62" stroke-linecap="round"/>
 <g transform="translate(48,57)">${insignia(m,.82)}</g></g></g>
 <text text-anchor="middle" x="48" y="103" font-size="19" font-weight="900" stroke="#071521" stroke-width="2" paint-order="stroke" fill="#fff1cc">${names[m]}</text>
 </svg></button>`
}
function board(id){
 return `<div class="prsBench"><svg aria-hidden="true" viewBox="0 0 360 261">${brass(id)}
 <rect x="3" y="3" rx="16" width="354" height="255" stroke="url(#${id}gold)" stroke-width="6" fill="url(#${id}steel)"/>
 <rect x="10" y="10" rx="10" width="340" height="240" stroke="#b88346" fill="none"/>
 ${[19,341].map(x=>[19,240].map(y=>`<g transform="translate(${x},${y})"><circle r="5" fill="url(#${id}gold)"/><path d="M-3 3L3-3" stroke="#53311f"/></g>`).join('')).join('')}
 <g fill="none" stroke="#d5a563" opacity=".73">${each(2,i=>`<g transform="translate(${i*360} 0) scale(${1-2*i} 1)"><path d="M16 52H72L116 18M16 58H77L125 20M116 122H21V72M19 111L44 85H96M29 19H77L97 14"/><path d="M30 32h45M43 27v10M52 25v14M61 27v10"/><circle cx="94" cy="84" r="3"/></g>`)}</g>
 ${sources.map((m,i)=>`<g>
 <path d="M${58+122*i} 128L180 56" stroke="#061926" stroke-width="10"/>
 <g class="prsLamp" data-ray="${m}"><path d="M${46+122*i} 120L180 56L${70+122*i} 120Z" fill="${tint[m]}" opacity=".45"/>
 <path d="M${58+122*i} 121L180 56" stroke="${tint[m]}" stroke-width="6"/><path d="M${58+122*i} 121L180 56" stroke="#fff" stroke-width="2"/></g>
 <g transform="translate(${58+122*i},128)"><circle r="12" fill="${tint[m]}"/><rect x="-21" width="42" height="15" rx="4" fill="url(#${id}bar)"/></g></g>`).join('')}
 <g transform="translate(180 59)"><circle r="54" fill="#061a27" stroke="url(#${id}gold)" stroke-width="6"/>
 ${each(24,i=>`<path transform="rotate(${15*i})" d="M0-45v${i%3?3:5}" stroke="#f4cc8b" stroke-width="1.5"/>`)}
 <circle r="38" fill="#173e54" class="prsOrb"/>
 <circle r="34" stroke="#ffffff99" fill="none"/><path d="M-29-11Q-15-36 16-29Q2-31-29-11Z" fill="#fff8e2"/>
 <g class="prsSeal"></g></g>
 </svg>${sources.map((m,i)=>lever(id,m,i)).join('')}</div>`
}
export function mount(root,api){
 const id='prism'+(++serial),target=plan(api.seed)
 let mask=0,level=0,done=false
 root.innerHTML=style+'<div class="prsWrap">'+board(id)+'<div class="prsSide"><div class="prsNote">Mix light with the switches. Send the three colors from the rose window in order.</div><div class="prsProgress"></div><div class="prsMsg" role="status"></div><div class="prsButtons"><button class="prsClear">Reset</button><button class="prsSend">Send light</button></div></div></div>'
 const pick=x=>root.querySelector('.prs'+x)
 const levers=Array.from(root.querySelectorAll('[data-light]'))
 function paint(msg){
  levers.forEach((button,i)=>{
   const on=!!(mask&sources[i])
   button.setAttribute('aria-pressed',String(on))
   root.querySelector('[data-ray="'+sources[i]+'"]').style.opacity=on?1:.13
  })
  pick('Orb').style.fill=tint[mask]
  pick('Orb').style.filter=mask?'drop-shadow(0 0 7px '+tint[mask]+')':'none'
  pick('Seal').innerHTML=insignia(mask,1.95)
  pick('Progress').innerHTML=target.map((m,i)=>'<span class="prsCell '+(i===level?'now':'')+'" '+(i<level?'style="color:'+tint[m]+'"':'')+'>'+(i<level?names[m]:i+1)+'</span>').join('')
  pick('Msg').textContent=msg||(mask?'Mixing '+names[mask].toLowerCase():'Tap a switch to begin.')
  pick('Msg').style.color=mask?tint[mask]:'var(--teal)'
 }
 function click(e){
  const button=e.target.closest('button')
  if(!button||done)return
  if(button.dataset.light){mask^=Number(button.dataset.light);api.fx('click');paint()}
  else if(button===pick('Clear')){mask=level=0;api.fx('gear');paint('Start again with color 1.')}
  else if(button===pick('Send')){
   if(!mask){paint('Turn on at least one beam.');api.fx('tap');return}
   if(mask!==target[level]){paint(names[mask]+' is not color '+(level+1)+'. Try again.');api.fx('error');return}
   level++;api.fx('spark')
   const bench=pick('Bench')
   bench.classList.remove('pulse');void bench.offsetWidth;bench.classList.add('pulse')
   if(level===3){done=true;paint('The prism is glowing!');api.solve()}
   else{mask=0;paint('Light sent! Mix color '+(level+1)+'.')}
  }
 }
 paint();root.addEventListener('click',click)
 return ()=>{root.removeEventListener('click',click)}
}
