// A festival can be replayed on demand. Weather never covers the navigation.
const tint=['#ff7986','#ffab55','#ffe358','#81e09f','#57d8ee','#8caaff','#d193fb']
const hues=['Rose','Orange','Gold','Leaf','Aqua','Blue','Violet']
const signs=['heart','flame','sun','leaf','fish','moon','flower-2']
const seasons=[
 ['Flower parade','flower-2','blossoms','#ffb7da'],
 ['Beach picnic','sun','sunbeams','#ffdb54'],
 ['Harvest dance','leaf','leaves','#ffb575'],
 ['Snow lanterns','snowflake','snowflakes','#bdefff']
]
const season=()=>Math.floor(((new Date().getMonth()+10)%12)/3)
const cards=[
 ['Star shower','star','Catch eight stars as they fall.','#ffe890'],
 ['Bubble party','bubbles','Pop the bubbles with a heart inside.','#b9f7ee'],
 ['Rainbow hunt','rainbow','Find each color to paint the sky.','#f5c9fc']
]
const skies=[['Clear','sun'],['Rain','cloud-rain'],['Petals','flower-2'],['Snow','snowflake'],['Fireflies','sparkles']]
const random=n=>Math.floor(Math.random()*n)
// A single path for the enamel edge keeps the silhouette legible at 36 px.
export function partyStar(i=0){
 const mouth=i%2?'<path fill="#7e3540" d="M25 37q7 2 14 0c-1 11-13 11-14 0"/><path d="M28 41q4-3 8 0" stroke="#ff8794" stroke-linecap="round" stroke-width="2.3" fill="none"/>':'<path d="M27 37q5 7 10 0" fill="none" stroke="#692d42" stroke-width="3" stroke-linecap="round"/>'
 const eyes=[-1,1].map(k=>{
  const x=32+k*9
  return '<ellipse cx="'+(x+3*k)+'" cy="37" rx="4" ry="2.5" fill="#ff9873"/>'+(i%3===2&&k>0?'<path d="M38 32q3-6 6 0" fill="none" stroke="#522e42" stroke-width="3" stroke-linecap="round"/>':'<ellipse cx="'+x+'" cy="31" rx="3" ry="4.3" fill="#522e42"/><circle cx="'+(x-.55)+'" cy="29" r="1.2" fill="#fff"/>')
 }).join('')
 return '<svg aria-hidden="true" viewBox="0 0 64 64"><path d="M28 7Q32-1 36 7L43 19L57 21Q65 22 59 29L49 40L51 53Q52 62 44 58L32 52L20 58Q12 62 13 53L15 40L5 29Q-1 22 7 21L21 19Z" stroke="#a35525" stroke-width="3" fill="#ffb52a"/><path d="M29 8Q32 2 35 8L42 21L56 23Q61 24 57 28L47 38Q32 50 17 38L7 28Q3 24 8 23L22 21Z" fill="#ffe460"/><path d="M24 20L30 9Q32 6 34 9L36 13Q32 17 24 20M12 25L19 23L12 29Z" fill="#fffbd6"/>'+eyes+mouth+'</svg>'
}
function setup(){
 if(document.getElementById('fest-css'))return
 const style=document.createElement('style')
 style.id='fest-css'
 style.textContent=`
 .fest-field,.fest-sky{position:absolute;inset:0;pointer-events:none;overflow:hidden}
 .fest-sky>i{position:absolute;top:-4vh;left:var(--x);display:block;background:var(--c);width:var(--s);height:var(--s);opacity:.72;border-radius:50%;animation:fest-fall var(--d) linear var(--delay) infinite}
 .fest-sky[data-tone="1"]{background:#5898c323}
 .fest-sky[data-tone="1"]>i{width:2px;height:18px;opacity:.55;animation-name:fest-rain}
 .fest-sky[data-tone="2"]>i{height:calc(var(--s) * .6);border-radius:0 100%;box-shadow:0 0 2px #ffc5dd}
 .fest-sky[data-tone="4"]>i{top:var(--y);box-shadow:0 0 7px 4px #fff685ac;animation-name:fest-glow}
 @keyframes fest-rain{from{transform:rotate(10deg)}to{transform:translate(-19vh,108vh) rotate(10deg)}}
 @keyframes fest-fall{0%{transform:translate(0,0) rotate(0)}45%{transform:translate(7vw,50vh) rotate(170deg)}100%{transform:translate(-4vw,109vh) rotate(335deg)}}
 @keyframes fest-glow{0%,100%{transform:translate(-3vw,4vh);opacity:0}50%{transform:translate(2vw,-6vh);opacity:1}}
 .fest-cards{display:grid;grid-template-columns:1fr 1fr;gap:14px;width:100%}
 .fest-cards .card{padding:14px 12px;justify-content:flex-start;gap:7px}
 .fest-cards .card b{font-size:21px}
 .fest-cards .card svg{width:40px;height:40px}
 .fest-cards .card small{color:#184e5b}
 .fest-cards .card{background-image:radial-gradient(circle at 18% 17%,#fffc 0 2px,transparent 3px),radial-gradient(circle at 83% 25%,#ffffffe0 0 3px,transparent 4px),linear-gradient(#fff1,#fff8)!important;border-color:#fff;box-shadow:inset 0 -4px #52345015,0 3px #b978493f}
 .fest-cards .card svg{filter:drop-shadow(0 2px 1px #442a4538)}
 .fest-stamp{background:#ffffffe6;border-radius:1em;padding:5px 10px}
 .fest-stamps{min-height:27px;display:flex;gap:6px}
 .fest-stamps svg{color:#0a6769;fill:#fff5ac}
 .fest-stamps svg.empty{color:#16586180;fill:#fffc}
 .fest-stamp{font-size:14px}
 .fest-board{position:absolute;inset:max(85px,14%) 6% max(84px,14%);display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);align-items:center;justify-items:center}
 .fest-target{pointer-events:auto;background:none;border:none;box-shadow:none;padding:0;width:clamp(55px,10vmin,92px);height:clamp(55px,10vmin,92px);border-radius:50%}
 .fest-target svg{color:var(--ink);stroke-width:2;width:52%;height:52%}
 .fest-field[data-game="0"]{background:linear-gradient(#16145550,transparent 70%)}
 .fest-field[data-game="0"] .fest-target{animation:fest-star var(--tempo) ease-in-out infinite alternate}
 .fest-field[data-game="0"] .fest-target svg{width:100%;height:100%;fill:#ffde47;stroke:#fffad0;stroke-width:1.4;filter:drop-shadow(0 4px 0 #ed9519) drop-shadow(0 0 12px #fff069)}
 .fest-field[data-game="1"] .fest-target{animation:fest-rise var(--tempo) ease-in-out infinite alternate;background:radial-gradient(circle at 30% 19%,white 0 5%,transparent 7%),radial-gradient(circle at 52% 53%,#e9ffffb3,#bff9ffb3 50%,#fef5ff 72%);border:2px solid white;box-shadow:0 0 8px #c4ebff, inset -4px -5px 8px #d780ff87}
 .fest-field[data-game="1"] .fest-target.heart svg{color:#b83860;fill:#ff8ab0}
 .fest-field[data-game="2"] .fest-target,.fest-field[data-game="3"] .fest-target{background:var(--color);border:3px solid white;box-shadow:inset 0 -6px #663a451f,0 4px #4a3c5130}
 .fest-field[data-game="3"] .fest-target{border-radius:32%;animation:fest-rise var(--tempo) ease-in-out infinite alternate}
 .fest-field[data-game="2"] .fest-target,.fest-field[data-game="3"] .fest-target{background-image:radial-gradient(ellipse at 26% 17%,#fffa 0 4%,transparent 6%),linear-gradient(#fff6,transparent 60%);box-shadow:inset 0 -6px #663a4524,inset 0 5px #fffa,0 4px #4a3c5130,0 6px 10px #4a3c5124}
 .fest-field[data-game="1"] .fest-target:after{content:"";position:absolute;bottom:9%;right:14%;width:26%;height:22%;border-radius:50%;transform:rotate(-36deg);border-bottom:3px solid #fff}
 .fest-field[data-game="3"] .fest-target:before{content:"";position:absolute;inset:6%;border:2px dashed #fff9;border-radius:28%}
 .fest-field[data-game="0"] .fest-target:after{content:"";position:absolute;top:5%;right:5%;width:16%;height:16%;background:#ffffcb;clip-path:polygon(50% 0,62% 35%,100% 50%,62% 65%,50% 100%,38% 65%,0 50%,38% 35%)}
 @keyframes fest-star{from{translate:-5% -33%;rotate:-15deg}to{translate:5% 35%;rotate:16deg}}
 @keyframes fest-rise{from{translate:-6% 17%}to{translate:5% -18%}}
 .fest-progress,.fest-message{position:absolute;left:50%;transform:translateX(-50%);text-align:center;display:flex;align-items:center;justify-content:center;padding:10px 17px;gap:10px;border:3px solid #fff9ed;border-radius:24px;box-shadow:0 4px 0 #25536b45;background:#fff9e8;width:max-content;max-width:94%;font:800 clamp(16px,2.7vmin,23px)/1.05 var(--round)}
 .fest-progress{top:max(15px,env(safe-area-inset-top));max-width:calc(100% - 143px)}
 .fest-message{bottom:max(16px,env(safe-area-inset-bottom))}
 .fest-swatch{display:grid;place-items:center;flex-shrink:0;border-radius:50%;width:37px;height:37px}
 .fest-swatch svg{width:24px;height:24px}
 .fest-rainbow{position:absolute;left:50%;top:12%;transform:translateX(-50%);width:min(77vw,76vh);height:auto;filter:drop-shadow(0 2px 1px #13464130)}
 @media(max-height:525px){
 .fest-board{inset:65px 6% 70px}.fest-target{width:48px;height:48px}
 .fest-progress,.fest-message{padding:5px 11px;min-height:42px;bottom:10px}.fest-progress{top:9px;bottom:auto}
 .fest-field .fest-target{animation:none!important}
 }
 @media(prefers-reduced-motion:reduce){.fest-field .fest-target,.fest-sky>i{animation:none!important}}
 `
 document.head.appendChild(style)
}
function sky(tone){
 const el=document.createElement('div');el.className='fest-sky pass';el.dataset.tone=tone;el.setAttribute('aria-hidden','true')
 if(!tone||globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return el
 const colors=['','#eaffff','#ffa2c7','#ffffff','#fffe95']
 const count=[0,40,14,25,12][tone]
 for(let i=0;i<count;i++){
  const mote=document.createElement('i')
  const delta=(tone===1?.77:6)+Math.random()*(tone===1?.45:6)
  mote.style.cssText='--x:'+random(tone===1?117:100)+'%;--y:'+random(85)+'%;--c:'+colors[tone]+';--s:'+([0,2,12,4,4][tone]+random(5))+'px;--d:'+delta+'s;--delay:-'+Math.random()*delta+'s'
  el.append(mote)
 }
 return el
}
function ledger(g){
 return g.state.festival??={counts:[0,0,0,0],season:season(),weather:0}
}
export function weather(g){
 setup()
 const el=sky(ledger(g).weather)
 g.hud.prepend(el)
 return ()=>el.remove()
}
function lineup(){
 const [name,icon,pieces,tone]=seasons[season()]
 return [...cards,[name,icon,'Gather '+pieces+' for a wish.',tone]]
}
export function events(g){
 setup()
 const book=ledger(g)
 const count=book.counts.filter(Boolean).length
 const badges=lineup().map(([,ic],k)=>book.counts[k]?g.icon(ic):g.icon('circle').replace('<svg','<svg class="empty"')).join('')
 const menu=lineup().map(([title,ic,hint,bg],i)=>`<button class="card" ${g.click(()=>play(g,i))} style="background:${bg}">${g.icon(ic)}<b>${title}</b><small>${hint}</small><span class="fest-stamp">${book.counts[i]?('★ '+book.counts[i]+(book.counts[i]===1?' win':' wins')):'Earn a stamp'}</span></button>`).join('')
 const controls=skies.map(([title,ic],i)=>g.btn(title,ic,()=>{book.weather=i;g.save();g.home()},book.weather===i?'on':'')).join('')
 g.dialog('Cove festival',`<div class="stack"><div class="row"><span class="fest-stamps">${badges}</span><b>${count} / 4 stamps</b></div><small>${count<4?'Collect all four for a wardrobe surprise.':'You collected all four stamps!'}</small><div class="fest-cards">${menu}</div><h2 style="margin-top:10px">Cove weather</h2><div class="wrap">${controls}</div></div>`)
}
function play(g,game){
 const book=ledger(g),[title,ic]=lineup()[game]
 const pet=g.pet(),limit=[8,7,7,6][game]
 let n=0,ended=false
 g.enter('festival',()=>{ended=true})
 const v=g.view
 v.setMode('home');v.setZone(g.state.zone,game===0||g.state.night);g.showPet();v.act('wave',1)
 g.hud.innerHTML=`<div class="fest-field pass" data-game="${game}"><div class="fest-board"></div><div class="fest-progress"></div><div class="fest-message"></div></div><div class="tleft">${g.circle('x','Leave festival',g.home)}</div>`
 const field=g.hud.querySelector('.fest-field'),board=field.querySelector('.fest-board'),hint=field.querySelector('.fest-message'),progress=field.querySelector('.fest-progress')
 field.prepend(sky([4,0,0,[2,4,2,3][season()]][game]))
 const cells=[0,1,2,3,5,6,7,8]
 function add(k,symbol,index,correct){
  const b=document.createElement('button')
  b.className='fest-target '+symbol
  b.style.cssText='grid-area:'+(1+Math.floor(k/3))+' / '+(k%3+1)+';--color:'+tint[index]+';--tempo:'+(2+Math.random()*2)+'s;animation-delay:-'+Math.random()*3+'s'
  b.innerHTML=game===0?partyStar(k):g.icon(symbol)
  b.setAttribute('aria-label',game===2?hues[index]:symbol)
  b.onclick=()=>{
   if(ended||!b.isConnected)return
   if(!correct){v.act('curious',.65);g.sound('tap');return}
   const rect=b.getBoundingClientRect()
   g.fx(rect.x+rect.width/2,rect.y+rect.height/2,game===1?'♥':'✦');g.sound(game===1?'splash':'pop')
   v.act(['jump','happy','wave','dance'][game],1.1)
   b.remove()
   ++n
   if(n===limit)finish()
   else draw()
  }
  board.append(b)
 }
 function draw(){
  progress.innerHTML=g.icon(ic)+'<span>'+title+'</span><b>'+n+'/'+limit+'</b>'
  if(game===0){
   hint.textContent='Tap each falling star!'
   if(n===0)cells.forEach(c=>add(c,'star',0,true))
   return
  }
  board.replaceChildren()
  const slots=[...cells]
  const pick=()=>slots.splice(random(slots.length),1)[0]
  if(game===1){
   hint.textContent='Pop the heart bubble!'
   add(pick(),'heart',0,true)
   for(let j=0;j<Math.min(3+n,7);j++)add(pick(),['flower','star','fish','moon'][random(4)],j,false)
  }else if(game===2){
   field.querySelector('.fest-rainbow')?.remove()
   field.insertAdjacentHTML('afterbegin','<svg class="fest-rainbow" viewBox="0 0 300 155">'+tint.map((c,i)=>'<path d="M'+(7+i*9)+' 150a'+(143-i*9)+' '+(143-i*9)+' 0 0 1 '+(286-18*i)+' 0" fill="none" stroke="'+(i<n?c:'#ffffff44')+'" stroke-width="8" stroke-linecap="round"/>').join('')+[0,1].map(j=>'<g transform="translate('+(j?253:47)+',141)"><path fill="#bee7fa" d="M-36 9Q-42-10-18-10Q-6-36 13-15Q38-18 36 9Z"/><path fill="#fffef2" d="M-36 5Q-42-14-18-14Q-6-40 13-19Q38-22 36 5Z"/><path stroke="#574062" stroke-width="3" stroke-linecap="round" fill="none" d="M-14-7v2M14-7v2M-5-5q5 7 10 0"/></g>').join('')+'</svg>')
   hint.innerHTML='<span class="fest-swatch" style="background:'+tint[n]+'">'+g.icon(signs[n])+'</span> Find '+hues[n].toLowerCase()+'!'
   for(let i=n;i<7;i++)add(pick(),signs[i],i,i===n)
  }else{
   hint.textContent='Find the '+seasons[season()][2]+'!'
   add(pick(),ic,n,true)
   for(let j=0;j<Math.min(2+n,7);j++)add(pick(),['star','fish','cherry','rabbit','heart'][random(5)],j,false)
  }
 }
 function finish(){
  if(game===2)field.querySelector('.fest-rainbow path:last-child')?.setAttribute('stroke',tint[6])
  ended=true;progress.innerHTML=g.icon('check')+' '+title;hint.textContent='You did it!'
  const fresh=!book.counts[game]
  book.counts[game]++
  pet.needs[1]=Math.min(100,pet.needs[1]+20)
  pet.likes['festival'+game]=(pet.likes['festival'+game]||0)+1
  g.state.stars++
  let gift=''
  if(fresh&&book.counts.every(Boolean)){
   const choice=[66,69,70,73,74,...Array.from({length:75},(_,i)=>i+1)].find(i=>!g.state.owned.includes(i))
   if(choice){g.state.owned.push(choice);gift='You earned a new accessory! Open My pets and tap Closet.'}
   else{g.state.coins+=250;gift='Your closet is complete! You earned 250 extra coins.'}
  }
  if(fresh)g.remember(pet.name+' earned the '+title+' stamp!')
  const coins=fresh?40:18
  g.earn(coins,11,'');g.sound('yay');v.act('dance',4)
  function results(wish=''){
   g.dialog(fresh?'Stamp earned!':'Festival friends',`<div class="stack"><h2>${g.icon(ic)} ${title}</h2><p>+1 star · +${coins} coins</p><p>${gift}</p>${wish?'<p>'+g.esc(wish)+'</p>':''}${g.btn('Play again','rotate-ccw',()=>play(g,game),'yellow wide')}${g.btn('More events','sparkles',()=>{g.home();events(g)},'green wide')}${g.btn('Back to the cove','house',g.home,'wide')}</div>`,'compact',g.home)
  }
  if(game!==3)return results()
  const wishes=['A picnic','A dance party','A flying lesson']
  const choose=i=>{
   const line=pet.name+' wished for '+wishes[i].toLowerCase()+'!'
   g.remember(line)
   if(i===0)g.state.food[7]++
   else if(!pet.tricks.includes(i===1?'dance':'fly'))pet.tricks.push(i===1?'dance':'fly')
   g.save();results(i===0?'A sandwich is waiting in your food basket.':'Try '+(i===1?'Dance':'Fly')+' in My pets!')
  }
  g.dialog('Make a wish',`<div class="stack"><p>Choose a treat or teach ${g.esc(pet.name)} a trick.</p>${wishes.map((w,i)=>g.btn(w,['apple','music','wind'][i],()=>choose(i),'yellow wide')).join('')}</div>`,'compact',g.home)
 }
 draw()
}
