import {pin} from './pins.js'
import {practice,badges,tricks} from './training.js'
import {trail} from './trail.js'
import {events,weather} from './events.js'
import {traits,palettes} from './pet.js'
import {view} from './view.js'
import {games,playGame} from './games.js'
import {isSound,toggleAudio,sound,voices,personalities,habits} from './audio.js'
import {family} from './family.js'
import {eggs,explore,quest,species} from './adventure.js'
import {care,activity} from './care.js'
import {shop,decorate,wardrobe} from './shop.js'
import {icons} from './icons.js'
const $=s=>document.querySelector(s),hud=$('#hud'),overlay=$('#overlay'),canvas=$('#world')
const saveKey='puddlekin.save.1',photoKey='puddlekin.album'
const empty={coins:425,stars:0,active:0,pets:[],zone:0,night:false,inventory:[0,1,3,9],owned:[1,3],rooms:[[[1,-2.4,-.7,0],[9,2.6,-1.3,0],[0,1.4,.4,0]]],room:0,food:[9,3,2,1,1,1,1,1,1,1,1,1,1,1,1],high:[],plays:[],course:[],memories:[],seen:[],greeted:false}
let state=structuredClone(empty)
try{Object.assign(state,JSON.parse(localStorage.getItem(saveKey)||'{}'))}catch{}
const pet=()=>state.pets[state.active],rnd=n=>Math.floor(Math.random()*n),clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const icon=k=>pin(k)||'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round">'+(icons[k]||icons.star)+'</svg>'
const callbacks=new Map()
let ident=0,timeout,mode='',controls={},teardown,dragId,modalDone
function click(fn){callbacks.set(++ident,fn);return 'data-id="'+ident+'"'}
const btn=(label,ic,fn,c='')=>`<button class="${c}" ${click(fn)}>${ic?icon(ic):''}${esc(label)}</button>`
const circle=(ic,title,fn)=>`<button class="circle" aria-label="${esc(title)}" title="${esc(title)}" ${click(fn)}>${icon(ic)}</button>`
document.addEventListener('click',e=>{
 const id=e.target.closest('[data-id]')?.dataset.id
 if(!id)return
 const fn=callbacks.get(+id);if(!fn)return
 sound('tap');fn(e)
 if(callbacks.size>600)queueMicrotask(()=>{const active=new Set([...document.querySelectorAll('[data-id]')].map(e=>+e.dataset.id));for(const i of callbacks.keys())if(!active.has(i)&&i<ident-200)callbacks.delete(i)})
})
function close(){overlay.innerHTML='';const fn=modalDone;modalDone=null;fn?.()}
function dialog(title,html,variant='',onClose){
 close()
 overlay.innerHTML=`<div class="shade"><section class="dialog ${variant}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><header class="between"><h1>${esc(title)}</h1>${circle('x','Close',()=>{close();onClose?.()})}</header><div class="${variant==='play'?'fill':'scroll'}" style="position:relative">${html}</div></section></div>`
 return overlay.querySelector('section')
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')overlay.querySelector('header button')?.click()})
function toast(s){const el=$('#toast');clearTimeout(timeout);el.textContent=s;el.className='show';timeout=setTimeout(()=>el.className='',2450)}
function fx(x,y,s='♥'){
 for(let j=0;j<5;j++){const a=document.createElement('span');a.textContent=s;a.className='spark'
 a.style.cssText='left:'+(x+rnd(75)-36)+'px;top:'+(y+rnd(42)-18)+'px;--dx:'+(rnd(130)-65)+'px;animation-delay:'+j*.065+'s;color:'+(s==='♥'?['#fc7088','#fd91b1'][j%2]:['#ffcf4d','#98f5eb','#fff'][j%3])
 $('#fx').append(a);setTimeout(()=>a.remove(),1400)}
}
function save(){
 try{localStorage.setItem(saveKey,JSON.stringify(state))}catch{toast('This device is out of save space.')}
 document.querySelectorAll('[data-coins]').forEach(el=>el.textContent=state.coins.toLocaleString())
 document.querySelectorAll('[data-stars]').forEach(el=>el.textContent=state.stars)
}
function spend(n){if(state.coins<n){toast('Earn '+(n-state.coins)+' more coins by playing.');return false}state.coins-=n;save();return true}
const phases=['Baby','Toddler','Junior','Adult','Magical'],thresholds=[0,45,150,405,1000]
const phase=p=>thresholds.filter(t=>t<=p.xp).length-1
function remember(s){state.memories.unshift(s);state.memories.length=Math.min(36,state.memories.length)}
function earn(coins,xp=0,caption=''){
 const p=pet(),before=p?phase(p):0;state.coins+=coins
 if(p){p.xp+=xp
 if(phase(p)>before){if(mode==='home')view.hero.root.scale.setScalar(p.keepSmall?.82:[.82,.87,.93,1,1.03][phase(p)]);caption=p.name+' grew into a '+phases[phase(p)]+'!';remember(caption);sound('yay');fx(innerWidth/2,innerHeight*.55,'✦')}
 }
 save();if(caption||coins)toast([caption,coins?'+'+coins+' coins':''].filter(Boolean).join('  ·  '))
}
function enter(name,exit){
 close();const prev=teardown;teardown=null;prev?.()
 mode=name;teardown=exit;controls={};dragId=null;view.pause(false);view.clear();view.move(0,0);view.turn(-.1);view.hold(0);hud.replaceChildren()
}
function showPet(){
 const p=pet();if(!p)return
 view.setPet(p.style,p.wear,p.keepSmall?.82:[.82,.87,.93,1,1.03][phase(p)])
}
function input(handlers){controls=handlers}
canvas.addEventListener('pointerdown',e=>{if(dragId!=null)return;dragId=e.pointerId;canvas.setPointerCapture(e.pointerId);controls.down?.(e,view.pick(e.clientX,e.clientY))})
canvas.addEventListener('pointermove',e=>{if(dragId===e.pointerId)controls.move?.(e)})
for(const n of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(n,e=>{if(dragId===e.pointerId){dragId=null;controls.up?.(e)}})
const g={practice,badges,trail,view,hud,state,pet,icon,esc,btn,circle,click,dialog,close,toast,fx,save,spend,earn,enter,showPet,input,home,place,hatch,startGame,takePhoto,remember,phase,sound:(s,v)=>sound(s,v??pet()?.style.voice??0)}
const categories={looks:['Looks','sparkles'],body:['Body','paw-print'],ears:['Ears','rabbit'],eyes:['Eyes','eye'],tail:['Tail','squirrel'],coat:['Coat','feather'],markings:['Markings','markings'],extras:['Extras','crown'],color:['Color','palette'],accent:['Accent','paintbrush'],eyeColor:['Eye color','scan-eye'],voice:['Voice','audio-lines'],personality:['Personality','heart']}
const choices={looks:['Pip','Blossom','Drift','Sprig','Stardust','Toffee','Cloud','Coral','Frost','Daisy','Ripple','Flare','Plum','Basil','Truffle'],...traits,voice:voices,personality:personalities}
const blank=()=>Object.fromEntries(Object.keys(choices).filter(k=>k!=='looks').map(k=>[k,0]))
const vol=()=>circle(isSound()?'volume-2':'volume-x','Toggle sound',()=>{toggleAudio();document.querySelector('#vol').innerHTML=vol()})
const readyLooks=[blank(),{...blank(),body:1,ears:1,eyes:2,tail:1,coat:2,extras:6,markings:10,color:1,accent:9,eyeColor:5,voice:1,personality:1},{...blank(),body:13,ears:4,eyes:9,tail:8,extras:1,coat:1,markings:12,color:3,accent:9,eyeColor:10,voice:3,personality:2},{...blank(),body:4,ears:3,eyes:14,tail:10,extras:10,coat:5,markings:11,color:6,accent:5,eyeColor:1,voice:6,personality:3},...[38,7,36,13,24,3,12,30,47,10,32].map(i=>species[i].style)]
function currentLook(style){return readyLooks.findIndex(s=>Object.keys(s).every(k=>s[k]===style[k]))}
function create(edit=false,draft=null){
 enter('create');view.setZone(0)
 const original=edit?{...pet().style}:blank()
 let style=draft||{...original},tab='looks',prev,from,origin,moved
 const refresh=()=>{view.setPet(style,edit?pet().wear:0);view.turn(tab==='tail'?-2.16:-.16)}
 const undo=()=>{const temp=style;style=prev||{...original};prev=temp;refresh();render()}
 function choose(k,i){
 prev=style;style=k==='looks'?{...readyLooks[i]}:{...style,[k]:i}
 if(k!=='voice'&&k!=='personality')refresh()
 if(k==='voice')isSound()?sound('voice',i):toast('Turn on sound to try the voices')
 if(k==='personality')view.act(habits[i])
 if(k==='ears'||k==='eyes')view.act('curious',.76)
 document.querySelectorAll('.pick').forEach((b,j)=>{b.classList.toggle('selected',i===j);b.setAttribute('aria-pressed',String(i===j))})
 }
 function surprise(){
 prev=style;style=Object.fromEntries(Object.keys(choices).filter(k=>k!=='looks').map(k=>[k,rnd(15)]));refresh();render();view.act('happy',.74);sound('voice',style.voice)
 }
 function change(k){tab=k;close();render();view.turn(k==='tail'?-2.16:-.16)}
 function all(){
 dialog('Choose a feature','<div class="grid">'+Object.entries(categories).map(([k,[label,ic]])=>btn(label,ic,()=>change(k),'card '+(tab===k?'selected':''))).join('')+'</div>')
 }
 function next(){
 if(edit){pet().style={...style};save();home();view.act('happy');return}
 hatch(-1,{...style})
 }
 hud.innerHTML=`<div class="logo pass" aria-label="Puddlekin Cove">${[...'Puddlekin'].map(c=>'<span>'+c+'</span>').join('')}<div>Cove</div></div>
 <div class="tleft stack"><div id="vol">${vol()}</div>${pet()?circle('x','Cancel changes',home):''}</div>
 <div class="tools row">${circle('rotate-3d','Turn pet',()=>view.turn(view.angle+Math.PI/2))}${btn('Surprise me','dices',surprise,'green')}${circle('undo-2','Undo last change',undo)}</div>
 <section class="board"><div class="boardtop between"><h1>${edit?'Pet makeover':'Create your pet'}</h1>${circle('rotate-ccw','Reset design',()=>{prev=style;style={...original};refresh();render()})}</div>
 <div id="tabs" class="tabs"></div><div id="picks" class="picks scroll fill"></div>${btn(edit?'Save changes':'Hatch my pet',edit?'check':'egg',next,'yellow wide big')}</section>`
 function render(){
 const primary=['looks','body','ears','color'];if(!primary.includes(tab))primary[3]=tab
 $('#tabs').innerHTML=primary.map(k=>btn(k==='personality'?'Mood':k==='markings'?'Marks':categories[k][0],categories[k][1],()=>change(k),tab===k?'on':'')).join('')+btn('More','layout-grid',all)
 const grid=$('#picks');grid.dataset.kind=tab
 const current=tab==='looks'?currentLook(style):style[tab]
 grid.innerHTML=choices[tab].map((label,i)=>{
 const preview=tab==='looks'&&(!edit||!pet().wear)?'<span class="starter"><span style="background-position:'+((i%5)*25)+'% '+(Math.floor(i/5)*50)+'%"></span></span>':palettes[tab]?'<span class="swatch" style="background:'+palettes[tab][i]+'"></span>':tab==='voice'?icon(['volume-1','bell','bird','cat','music','feather','bubbles','moon','rabbit','cloud-lightning','bird','waves','sprout','audio-lines','smile'][i]):tab==='personality'?icon(['search','heart','laugh','moon','shield','zap','flower','squirrel','feather','trophy','cloud','message-circle','sun','lightbulb','leaf'][i]):'<img alt="" data-n="'+i+'">'
 return `<button ${click(()=>choose(tab,i))} style="--hue:${tab==='looks'?[32,343,198,114,45,12,185,18,205,44,218,21,325,153,357][i]:42}" class="pick ${current===i?'selected':''}" aria-pressed="${current===i}">${preview}${label}</button>`
 }).join('')
 grid.querySelectorAll('img[data-n]').forEach(img=>view.thumb(img,tab==='looks'?readyLooks[+img.dataset.n]:{...style,[tab]:+img.dataset.n},edit?pet().wear:0,tab))
 const sel=grid.querySelector('.selected');grid.scrollTop=sel?Math.max(0,sel.getBoundingClientRect().top-grid.getBoundingClientRect().top+grid.scrollTop-grid.clientHeight*.44):0
 }
 view.setMode('create');refresh();render()
 input({down:e=>{from=e.clientX;origin=view.angle;moved=false},move:e=>{moved||=Math.abs(e.clientX-from)>7;view.turn(origin+(e.clientX-from)*.014)},up:e=>{if(!moved){view.act('pet');sound('voice',style.voice);fx(e.clientX,e.clientY)}}})
}
const nicknames=['Mochi','Biscuit','Clover','Pip','Sunny','Waffles','Nori','Buttercup','Pebble','Sprout','Maple','Coco','Bubbles','Taffy','Mango','Boba','Bean','Tilly','Jelly','Skip']
function hatch(id,s){
 enter('hatch');view.setMode('egg');view.setZone(id<0?0:species[id].zone);view.setPet(s,0,1,true)
 state.pending=[id,s];save()
 let taps=0,done=false
 function tap(){
 if(done)return
 ++taps;view.hero.node.userData.tap?.(taps);view.act('shake',.43);sound('pop');setTimeout(()=>sound('voice',s.voice),175);fx(innerWidth*.5,innerHeight*.48,'✦')
 if(taps<3){prompt();return}
 done=true;controls={}
 setTimeout(()=>{
 if(mode!=='hatch'||state.pending?.[1]!==s)return
 view.setPet(s,0,innerHeight<650?.69:.81);view.act('hatch');sound('yay');fx(innerWidth*.5,innerHeight*.45,'♥')
 let name=nicknames[rnd(nicknames.length)]
 function finish(){
 const v=$('#petname').value.trim()||name
 const p={name:v,style:{...blank(),...s},wear:0,species:id,xp:0,needs:[72,88,92,90,76,74],likes:{},tricks:['wave']}
 p.born=Date.now();state.pets.push(p);state.active=state.pets.length-1;state.pending=null;remember(v+' hatched in the cove!');save();home();view.act('wave',2.1);sound('voice',s.voice)
 }
 hud.innerHTML=`<div class="floatbar stack naming"><h2>${id<0?'Hello, little one!':esc(species[id].name)+' hatched!'}</h2><div class="row"><input id="petname" aria-label="Pet name" placeholder="Pet name" maxlength="16" size="11" value="${name}">${circle('dices','Pick a name',()=>$('#petname').value=nicknames[rnd(nicknames.length)])}</div>${btn('Let’s play','heart',finish,'yellow wide')}</div>`
 $('#petname').onkeydown=e=>{if(e.key==='Enter')finish()};$('#petname').onfocus=e=>e.target.select()
 },610)
 }
 function prompt(){hud.innerHTML='<div class="floatbar stack"><h2>'+['Tap the egg','It tapped back!','One more tap!'][taps]+'</h2>'+btn('Tap '+(taps+1)+' of 3','egg',tap,'yellow')+'</div>'+(id<0?'<div class="tleft">'+circle('undo-2','Back to creator',()=>{state.pending=null;save();create(false,s)})+'</div>':'')}
 prompt();input({down:tap})
}
function playList(){
 const list=games.map((game,i)=>`<button ${click(()=>startGame(i))} class="card activity" style="--tint:${['#d2f4e8','#ffe1ca','#daeefa','#efe1ff','#ffe5ea'][i%5]}"><span>${icon(game.icon)}</span>${esc(game.name)}<small>${state.plays[i]?'Best '+state.high[i]+' / 100':esc(game.description)}</small></button>`).join('')
 dialog('Play with '+pet().name,'<div class="grid">'+list+'</div>')
}
async function startGame(i){
 const p=pet(),game=games[i]
 const d=dialog(game.name,'<div id="arcade" style="position:absolute;inset:0;overflow:hidden;border-radius:20px"></div>','play',playList)
 let portrait
 try{portrait=await view.portrait(p.style,p.wear)}catch{}
 if(!d.isConnected)return
 view.pause(true)
 const undo=playGame(i,$('#arcade'),{name:p.name,level:1+Math.floor((state.plays[i]||0)/3),portrait,color:palettes.color[p.style.color],accent:palettes.accent[p.style.accent],sound,course:state.course,saveCourse:a=>{state.course=a;save()},onEnd:(score,caption)=>{
 if(!d.isConnected)return
 score=clamp(Math.round(score)||0,0,100)
 const record=score>(state.high[i]||0),coins=12+Math.round(score*.41)
 state.high[i]=Math.max(score,state.high[i]||0);state.plays[i]=(state.plays[i]||0)+1
 p.likes['game'+i]=(p.likes['game'+i]||0)+1;p.needs[1]=Math.min(100,p.needs[1]+24);p.needs[2]=Math.max(25,p.needs[2]-5)
 p.needs[5]=Math.min(100,p.needs[5]+8);state.stars++
 if(i===6)state.food[1]++
 if(i===7)p.needs[3]=100
 if(i===12)state.food[0]+=3
 if(i===10){const act=tricks.find(a=>!p.tricks.includes(a));if(act){p.tricks.push(act);remember(p.name+' learned to '+act+'!')}}
 if(record)remember(p.name+' scored '+score+' in '+game.name+'.')
 earn(coins,10+Math.round(score/10));sound('yay')
 dialog(record?'New best!':'Nice work!',`<div class="stack result"><h1>${score} / 100</h1><p>${esc(caption)}</p><div class="row"><b>${icon('coins')} +${coins}</b><b>${icon('star')} +1</b></div><small>${i===6?'Fruit bowl added to your snacks.':i===7?'Sparkling clean!':i===12?'You picked three apples.':i===10?'See your tricks under My pets.':esc(game.name)}</small>${btn('Play again','rotate-ccw',()=>startGame(i),'yellow wide')}${btn('Other games','gamepad-2',playList,'green wide')}</div>`,'compact',home)
 }})
 modalDone=()=>{undo?.();view.pause(false)}
}
function place(i){state.zone=i;save();home()}
const zoneNames=['Puddlekin Village','Whispering Woods','Bubble Beach','Crystal Caverns','Frostbite Mountain','Ember Island','Cloud Kingdom','Sugar Meadow','Moonbeam Lagoon','Starlight Observatory']
const needs=['Food','Joy','Rest','Clean','Love','Bond']
const picks=p=>Object.keys(p.likes).filter(k=>/^game\d+$/.test(k)).sort((a,b)=>p.likes[b]-p.likes[a])
function takePhoto(){
 const album=photos()
 album.unshift({src:view.photo(),title:pet().name+' · '+(view.zone===10?'Home':zoneNames[view.zone])})
 album.length=Math.min(10,album.length)
 try{localStorage.setItem(photoKey,JSON.stringify(album));state.shots=(state.shots||0)+1;save();toast('Saved to your last 10 photos!');sound('pop');document.body.animate([{opacity:.46},{opacity:1}],{duration:300})}catch{toast('Photo space is full.')}
}
function photos(){try{return JSON.parse(localStorage.getItem(photoKey))||[]}catch{return []}}
function journal(){
 const images=photos()
 dialog('Scrapbook',`<div class="stack"><div class="wrap">${btn('Take a picture','camera',()=>{close();takePhoto()},'green')}${btn('Pet portraits','paw-print',myPets)}</div><div class="grid wide">${images.map((a,i)=>`<button class="card" ${click(()=>dialog(a.title,`<img class="wide" src="${esc(a.src)}" alt="Saved cove photo" style="border-radius:18px"><div class="row">${btn('Remove photo','trash-2',()=>{images.splice(i,1);localStorage.setItem(photoKey,JSON.stringify(images));journal()})}</div>`,'',journal))}><img src="${esc(a.src)}" alt="">${esc(a.title)}</button>`).join('')}</div><h2>Little memories</h2>${state.memories.map(s=>'<p class="memory">'+icon('heart')+' '+esc(s)+'</p>').join('')}</div>`)
}
function myPets(){
 const p=pet(),next=thresholds[phase(p)+1],fav=picks(p)[0],prev=state.pets.find(o=>o!==p&&o.tricks.some(t=>!p.tricks.includes(t)))
 function teach(){
 const trick=prev.tricks.find(t=>!p.tricks.includes(t));if(!trick)return
 p.tricks.push(trick);p.needs[5]=100;remember(prev.name+' taught '+p.name+' to '+trick+'!');save();home()
 view.setMode('friends');view.move(-.91,0);view.others([{id:1,style:prev.style,wear:prev.wear,x:.97,z:0,act:trick}])
 const start=performance.now()
 view.setFrame(()=>{const t=performance.now()-start;if(t>1400&&t<4300)view.act(trick,.2);if(t>5700&&!overlay.firstChild)home()})
 toast(prev.name+' is teaching '+p.name+' to '+trick+'!')
 }
 function newPet(){
 dialog('A new friend','<div class="stack"><p>Make another original pet. Everyone you’ve already hatched stays here.</p>'+btn('Create a pet','paw-print',()=>create(false),'green wide')+btn('Find an egg','egg',()=>eggs(g),'yellow wide')+'</div>','compact',myPets)
 }
 const d=dialog('My pets',`<div class="stack"><div class="wrap">${btn('Paw school','graduation-cap',()=>practice(g,myPets),'green')}${btn('Makeover','palette',()=>create(true))}${btn('Closet','shirt',()=>wardrobe(g),'yellow')}</div><div class="grid wide">${state.pets.map((o,i)=>`<button class="card ${o===p?'chosen':''}" ${click(()=>{state.active=i;save();home();myPets()})}><img alt="" data-i="${i}">${esc(o.name)} <small>${phases[phase(o)]} · ${o.species<0?'Original':esc(species[o.species]?.name)}</small></button>`).join('')}<button class="card" ${click(newPet)}>${icon('egg')}Add a pet</button></div>
 <h2>${esc(p.name)} · ${personalities[p.style.personality]}</h2>
 <div class="muted">${next?next-p.xp+' hearts until '+phases[phase(p)+1]:'Magical companion'}${fav?' · Loves '+games[+fav.slice(4)].name:''}</div>
 <div class="needs">${needs.map((n,i)=>`<div>${n} <meter min="0" max="100" value="${p.needs[i]}"></meter></div>`).join('')}</div>
 <div class="wrap">${btn('Badges','trophy',()=>badges(g))}${btn(p.keepSmall?'Show growth':'Keep baby size','baby',()=>{p.keepSmall=!p.keepSmall;save();home();myPets()})}</div>
 <h2>Tricks</h2><div class="wrap">${p.tricks.map(t=>btn(t[0].toUpperCase()+t.slice(1),'paw-print',()=>{close();view.act(t,3);sound('voice',p.style.voice)})).join('')}${btn('Arcade training','gamepad-2',()=>startGame(10))}${prev?btn('Learn from '+prev.name,'heart',teach,'yellow'):''}</div></div>`)
 d.querySelectorAll('[data-i]').forEach(img=>{const o=state.pets[img.dataset.i];view.thumb(img,o.style,o.wear)})
}
function settings(){
 dialog('Cove settings',`<div class="stack">${btn(isSound()?'Sound on':'Sound off',isSound()?'volume-2':'volume-x',()=>{toggleAudio();settings()},'wide')}${btn(state.night?'Switch to day':'Switch to dusk',state.night?'sun':'moon',()=>{state.night=!state.night;save();home()},'wide')}${btn('Scrapbook','book-heart',journal,'wide')}${btn('How to play','circle-help',help,'wide')}<p class="muted">Pets, coins and pictures stay in this browser on this device. Clearing website data removes them. Use the same Home Screen icon each time.</p><small id="offline">Checking offline play…</small><div id="updates" aria-live="polite"></div></div>`,'compact')
 refreshControl()
 cachesReady().then(ok=>{if($('#offline'))$('#offline').textContent=ok?'Solo play is ready offline.':'Stay online until the island is saved.'})
}
async function cachesReady(){
 try{return !!(await caches.match(new URL('./offline-ready',location.href)))}catch{return false}
}
let newIsland=false,checking=false
function refreshControl(message=''){
 const panel=$('#updates')
 if(!panel||!('serviceWorker' in navigator))return
 panel.innerHTML=(message?'<small>'+esc(message)+'</small>':'')+
 (newIsland?btn('Open updated cove','sparkles',()=>location.reload(),'yellow wide'):
  checking?'<small>Checking for updates…</small>':btn('Check for updates','refresh-cw',checkIsland,'wide'))
}
async function checkIsland(){
 if(checking)return
 checking=true;refreshControl()
 let message=''
 try{
   const registration=await navigator.serviceWorker.getRegistration()
   if(!registration)throw Error()
   if(!registration.installing)await registration.update()
   const worker=registration.installing||registration.waiting
   if(worker)await new Promise((ok,fail)=>{
     const timeout=setTimeout(()=>{worker.removeEventListener('statechange',changed);ok()},30000)
     function changed(){
       if(!['activated','redundant'].includes(worker.state))return
       clearTimeout(timeout);worker.removeEventListener('statechange',changed)
       if(worker.state==='activated')ok();else fail()
     }
     worker.addEventListener('statechange',changed);changed()
   })
   message=(registration.installing||registration.waiting)?'Still downloading. Keep the cove open.':'Your cove is up to date.'
 }catch{message='Stay online and try again.'}
 checking=false;refreshControl(newIsland?'':message)
}
function help(){
 dialog('Welcome to the cove',`<div class="stack tips"><p>${icon('hand-heart')} Stroke your pet to cuddle. Drag up to give them a lift. Tap the grass to go for a walk.</p><p>${icon('gamepad-2')} Play games to earn coins. Care and adventures help your pet grow.</p><p>${icon('trophy')} Tap the trophy to collect badge rewards. Tap Hunt to search for treasures.</p><p>${icon('graduation-cap')} Open My pets and choose Paw school to draw a trick. Tap Again to make it a favorite.</p><p>${icon('egg')} Open Eggs to look for a friend. Stars unlock new islands.</p><p>${icon('house')} Choose Home to move furniture and play with toys.</p><p>${icon('users')} Open Family on each iPad. One player creates a room and the others enter the code.</p>${btn('Got it','check',close,'green wide')}</div>`,'compact')
}
function home(){
 let off;enter('home',()=>off?.());view.setZone(state.zone,state.night);view.setMode('home');showPet()
 const p=pet(),favorite=picks(p)[0]
 const nav=(label,ic,fn,tint)=>`<button ${click(fn)} style="--t:${tint}"><span>${icon(ic)}</span>${label}</button>`
 const goal=state.stars===0?['Give '+p.name+' a cuddle','heart',()=>activity(g,1)]:state.pets.length===1?['Find a new egg','egg',()=>quest(g,1)]:favorite&&state.stars%3===0?['Play '+games[+favorite.slice(4)].name,games[+favorite.slice(4)].icon,()=>startGame(+favorite.slice(4))]:['Explore '+zoneNames[state.zone],'compass',()=>quest(g,state.zone)]
 hud.innerHTML=`<div class="tleft row stats"><button class="identity" ${click(myPets)}><img id="badge" alt=""><span>${esc(p.name)}<small>${phases[phase(p)]}</small></span></button><div class="bank"><span>${icon('coins')} <b data-coins>${state.coins.toLocaleString()}</b></span><span>${icon('star')} <b data-stars>${state.stars}</b></span></div></div>
 <div class="tright row quick">${circle('camera','Take photo',takePhoto)}${circle('book-heart','Scrapbook',journal)}${circle('settings','Settings',settings)}</div>
 <div class="questline"><div>${btn(...goal)}</div><div class="quests-extra row">${circle('trophy','Cove badges',()=>badges(g))}${btn('Hunt','scan-search',()=>trail(g))}</div></div><div class="side stack">${btn('Family','users',()=>family(g),'blue')}${btn('Map','map',()=>explore(g),'green')}${btn('Events','sparkles',()=>events(g),'yellow')}</div>
 <nav>${nav('Care','heart',()=>care(g),'#ffc4ce')}${nav('Play','gamepad-2',playList,'#b8ebd7')}${nav('Eggs','egg',()=>eggs(g),'#ffdc81')}${nav('Shop','shopping-bag',()=>shop(g),'#c5e5ff')}${nav('Home','house',()=>decorate(g),'#ffceb0')}${nav('My pets','paw-print',myPets,'#dbceff')}</nav>`
 off=weather(g);view.thumb($('#badge'),p.style,p.wear,'ears')
 let firstX,firstY,isPet,moved=false,last=0
 input({down(e,hit){
 firstX=e.clientX;firstY=e.clientY;isPet=hit.id==='pet';moved=false
 if(!isPet){
 const limit=clamp(innerWidth/innerHeight*1.9-.65,.34,2.7)
 view.move(clamp(hit.x,-limit,limit),clamp(hit.z,-1.8,.65));view.turn(hit.x>0?.42:-.42);fx(firstX,firstY,'✦')
 }else view.act('cuddle',1.18)
 },move(e){if(isPet){
 const rise=firstY-e.clientY;moved||=Math.abs(firstX-e.clientX)>18||rise>20
 view.hold(clamp((rise-45)/innerHeight*3,0,.87));view.turn(clamp((e.clientX-firstX)*.005,-1.3,1.3));view.act('pet',.7)
 if(performance.now()-last>260){last=performance.now();fx(e.clientX,e.clientY)}
 }},up(e){if(isPet){view.hold(0);view.turn(-.12);fx(e.clientX,e.clientY);view.act(moved?'happy':'pet');sound('voice',p.style.voice)
 p.needs[4]=Math.min(100,p.needs[4]+9);p.needs[5]=Math.min(100,p.needs[5]+2)
 if(!state.greeted){state.greeted=true;state.stars++;earn(25,8,'First cuddle!');$('.questline>div').innerHTML=btn('Find a new egg','egg',()=>quest(g,1))}
 else save()
 }}})
 let next=performance.now()/1000+9
 const milestone=Math.floor(state.stars/8)
 if(milestone>(state.unwrapped||0)){
 const gift=document.createElement('div');gift.className='cove-gift'
 gift.innerHTML=btn('Open gift','gift',()=>{
 if((state.unwrapped||0)>=milestone)return
 gift.remove();state.unwrapped=milestone
 const food=rnd(14)+1;state.food[food]+=3;remember(p.name+' brought home a surprise!')
 earn(50,5,'Three treats from '+p.name+'!');sound('yay');view.act('cheer',2.3);fx(innerWidth/2,innerHeight/2,'✦')
 },'yellow')
 hud.append(gift)
 }

 view.setFrame(t=>{
 if(t<next||overlay.firstChild||dragId!=null)return
 next=t+12+rnd(11)
 const low=p.needs.indexOf(Math.min(...p.needs))
 const action=p.needs[low]<34?['sniff','shy','yawn','shake','cuddle','wave'][low]:(p.favoriteTrick&&rnd(3)===0)?p.favoriteTrick:rnd(2)?habits[p.style.personality]:rnd(2)?p.tricks[rnd(p.tricks.length)]:['listen','purr','wiggle','dream','watch','wag','peekaboo','tiptoe','nuzzle','stretch','blink','sway','cheer','scratch','sneeze'][p.style.personality]
 view.act(action,2.4)
 if(phase(p)===4){const [x,y]=view.project(view.hero.x,1.75,view.hero.z);fx(x,y,'✦')}
 })
}
setInterval(()=>{if(!pet()||document.hidden||mode==='create'||mode==='hatch')return;pet().needs=pet().needs.map((n,i)=>Math.max(15,n-[2,1,1,1,1,1][i]));save()},60000)
if('serviceWorker' in navigator){
 const sw=navigator.serviceWorker
 let current=sw.controller
 sw.addEventListener('controllerchange',()=>{
   if(current&&current!==sw.controller&&sw.controller){
     newIsland=true;refreshControl()
     if(!$('#updates'))toast('Update ready! Open Settings to play it.')
   }
   current=sw.controller
   cachesReady().then(ok=>{if(ok&&$('#offline'))$('#offline').textContent='Solo play is ready offline.'})
 })
 sw.register('./sw.js?art=7',{updateViaCache:'none'}).catch(()=>{})
}
await view.init()
if(state.pending)hatch(...state.pending)
else if(pet())home()
else create()
$('#load').hidden=true
