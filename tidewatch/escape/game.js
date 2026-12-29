import {canOpen,allSolved,ROOMS} from './state.js'
import {GameRoom,saved,hasSolo,reach,soloRoom} from './crew.js'
import {mix,scene,fx,unlock,tone} from './sound.js'
import {badges,mysteries,rooms,calls,label,chapters,acts,actOf} from './world.js'
import {voyage} from './voyage.js'
import {icon,orb,minor,button,badge,wrap,mark,divider} from './design.js'
import {mountRelic} from './relic.js'
import {air} from './air.js'
const $=id=>document.getElementById(id)
const bg=$('scenery'),ui=$('ui'),modal=$('modal'),topper=$('second'),notice=$('notice')
const configs={music:true,sounds:true,markers:true}
try{Object.assign(configs,JSON.parse(localStorage.getItem('tw-settings'))||{})}catch{}
const listen=()=>{
 mix(configs.music,configs.sounds)
 try{localStorage.setItem('tw-settings',JSON.stringify(configs))}catch{}
}
listen()
document.addEventListener('pointerdown',unlock,{passive:true})
document.addEventListener('keydown',unlock)
document.addEventListener('gesturestart',e=>e.preventDefault())
document.addEventListener('contextmenu',e=>{if(e.target.tagName!=='INPUT')e.preventDefault()})
let room,place,stage=-3,s,active='',last=-1,callout=0,wind,timer,noticeTimer,cleanup,lastCrew,modalEpoch=0,dlg='',cleanupFinish
const me=()=>room?.id??0
const badgeAt=i=>s?.members[i]?.badge??i
const player=i=>badges[badgeAt(i)]
const ch=()=>rooms[stage]
const mkName=i=>i===me()?'You':player(i)?.[0]||'A friend'
function toast(text,ms=3000){notice.classList.toggle('compact',!!modal.firstChild);notice.textContent=text;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>notice.textContent='',ms)}
function dispose(){
 notice.textContent=''
 clearInterval(timer);cleanup?.();cleanup=null;
 modalEpoch++;active='';dlg=''
 modal.replaceChildren();topper.replaceChildren()
}
function closeTop(){topper.replaceChildren()}
function close(){
 if(topper.firstChild){closeTop();return}
 const notify=!!active
 dispose()
 if(notify&&stage>=0&&stage<ROOMS)pushFocus('')
}
function sheet(title,html,cls='',tag='',keep=false){
 const holder=keep?topper:modal
 if(!keep)dispose()
 holder.innerHTML=wrap(title,html,{cls,tag,close:keep?'return':'x'})
}
function art(name){
 if(place===name)return
 place=name;wind?.();wind=null
 bg.innerHTML='<div class="back '+(name==='dawn'?'victory':'')+'"><img draggable="false" alt="" src="art/'+name+'.webp"></div>'
 wind=air(bg.querySelector('.back'),name,rooms.find(r=>r.key===name)?.air)
}
function home(){
 dispose();viewObs?.disconnect();viewObs=null;stage=-3;s=null;last=-1;room=null;lastCrew=null;cleanupFinish?.();cleanupFinish=null
 $('radio').hidden=true;notice.className='';notice.textContent='';scene('home');art('tide')
 const cont=saved()
 const big=(code,txt,ic,type)=>'<button class="twBtn '+type+'" data-cmd="'+code+'"><i class="dot"></i>'+icon(ic)+txt+'<i class="dot"></i></button>'
 ui.innerHTML='<section class="twHome">'+mark+'<h1 data-copy="Tidewatch"><span>Tidewatch</span></h1><div class="sub">The Lost Lighthouse</div>'+divider+
 '<div class="twActions">'+big("create","Create a room","KeyRound","gold")+big("join","Join a room","UsersRound","")+'</div>'+
 '<div class="twSolo">'+minor("solo",hasSolo()?"Continue solo · "+rooms[soloRoom()].short:"Play solo","Compass")+(reach()>0?minor("map-solo","Voyage map","Map"):'')+'</div></section>'+
 '<div class="twTop">'+orb("mute",configs.music||configs.sounds?'Mute audio':'Enable audio',configs.music||configs.sounds?'Volume2':'VolumeX')+orb("settings","Settings","Settings")+'</div>'+
 '<div class="twCrewText">'+icon('Users')+'1–4 players</div><button class="twGuide" data-cmd="guide">'+icon('BookOpen')+'How to play</button>'+
 (cont?'<button class="twGuide twResume" data-cmd="rejoin">'+icon('RotateCcw')+'Rejoin '+cont.code+'</button>':'')
}
function settings(){
 const row=(k,l,i)=>'<div class="twRow spread"><b>'+icon(i)+l+'</b>'+button('set-'+k,configs[k]?'On':'Off',configs[k]?'Check':'','mini twToggle '+(configs[k]?'gold':''))+'</div>'
 sheet('Settings','<div class="twStack">'+row('music','Music','Music')+row('sounds','Sound effects','Volume2')+row('markers','Show hotspots','Search')+button('return','Done','Check','gold')+'</div>','','',true)
}
function guide(){
 const item=(i,h,copy)=>'<div class="twBookEntry">'+icon(i)+'<div><h3>'+h+'</h3><p>'+copy+'</p></div></div>'
 sheet('How to play','<div class="twStack">'+item('KeyRound','Gather your crew','One player creates a room. Everyone else enters its five-digit code. Or explore on your own.')+
 item('Search','Search the scene','Tap a glowing spot to inspect it. Look for clues in other parts of the room. Drag the view on a phone.')+
 item('BookOpen','Share the work','Explore different objects together. Discoveries go into everyone’s journal. Use a hint if you get stuck.')+
 item('Sparkles','Restore the light','Solve three puzzles, turn the artifact and touch your crew seals. No time limit. No lives to lose.')+
 item('Map','Sail on','The voyage has '+ROOMS+' rooms. Stop whenever you like. The voyage map takes you back to any room you have reached.')+button('return','Ready to explore','Compass','gold')+'</div>','twGuideBox','',true)
}
function join(value='',err=''){
 sheet('Join a room','<form id="joinform" class="twStack"><label for="roomCode">Enter the five digits on the host’s screen.</label><input id="roomCode" class="twEntry" type="text" inputmode="numeric" pattern="[0-9]{5}" required maxlength="5" placeholder="00000" autocomplete="off"><div class="twError" id="joinError" role="alert"></div><button type="submit" class="twBtn gold">'+icon('KeyRound')+'Join the crew</button></form>')
 $('joinError').textContent=err
 const entry=$('roomCode')
 entry.value=value
 entry.oninput=()=>entry.value=entry.value.replace(/\D/g,'').slice(0,5)
 $('joinform').onsubmit=e=>{e.preventDefault();if(entry.value.length!==5)return
  if(saved()?.code===entry.value){
   sheet('Welcome back!', '<p class="twText">This device already has a spot in room '+entry.value+'.</p><div class="twStack">'+button('rejoin','Rejoin my seat','RotateCcw','gold')+minor('another-'+entry.value,'Join as a new player','Plus')+'</div>')
  }else connect('join',entry.value)}
 entry.focus()
}
async function connect(op,code='',to=-1){
 dispose()
 const current=room=new GameRoom(old=>{if(room===current)update(old)},err=>{if(room===current)leave(false,err)},v=>{if(room===current)$('radio').hidden=!v})
 modal.innerHTML='<div class="twBox twWait"><span class="spin">'+icon("LoaderCircle")+'</span>Calling the lighthouse…'+minor('cancel','Cancel','X')+'</div>'
 try{await current.enter(op==='rejoin'?'join':op,code,op==='rejoin',to)}
 catch(e){
  if(room!==current)return
  const m=e.status?e.message:'Can’t reach the lighthouse. Check your connection and try again.'
  current.exit();home();if(op==='join')join(code,m);else toast(m)
 }
}
function leave(release,msg){
 room?.exit(release);home();if(msg)toast(msg)
}
function seatRows(){
 return s.members.map((m,i)=>{
  const self=i===me(),c=m?badges[m.badge]:null
  if(!m)return '<div class="twSeat twEmpty">'+icon('Plus')+'Open seat</div>'
  return '<button data-cmd="'+(self?'identity':'crew')+'" class="twSeat '+(self?'twHere':'')+'">'+badge(m.badge,true)+'<div><strong style="color:'+c[2]+'">'+c[0]+(self?' · You':'')+'</strong><em>'+(!m.here?'Away':m.at?label(s,m.at)||'Exploring':i===s.host?'Host':'Explorer')+'</em></div>'+(self?icon('ChevronRight'):i===s.host?icon('Crown'):'')+'</button>'
 }).join('')
}
const roomNumber=()=>'<button class="twCode" data-cmd="copy" aria-label="Room code '+room.code+'">'+room.code+icon('Copy')+'</button>'
function lobby(){
 const key=JSON.stringify([s.host,s.members])
 if(lastCrew===key)return
 lastCrew=key
 ui.innerHTML='<div class="twVeil">'+wrap('Gather your crew','<div class="twStack"><div>'+roomNumber()+'<div class="twFine" style="margin-top:6px">Share this code only with your crew.</div></div><div class="twBerths">'+seatRows()+'</div><div class="twRow">'+minor('identity','Choose badge','PawPrint')+(room.owner?button('start','Begin adventure','Compass','gold'):'<b>Waiting for host…</b>')+'</div>'+(room.owner&&reach()>0?minor('map-crew','Start from another room','Map'):'')+'</div>',{tag:'Tidewatch',cls:'twLobby',close:'leave'})+'</div>'
}
function selectBadge(){
 if(stage!==-1){crewSheet();return}
 sheet('Choose a badge','<div class="twBadges">'+badges.map(([name],i)=>'<button data-cmd="badge-'+i+'" '+(s.members.some(m=>m?.badge===i)?'disabled':'')+'>'+badge(i,true)+name+'</button>').join('')+'</div>')
}
function crewSheet(){
 if(active)pushFocus('')
 sheet('Your crew','<div class="twStack">'+(room.solo?'<div class="twFine">Solo expedition</div>':roomNumber()+'<div class="twBerths" id="crewList">'+seatRows()+'</div>')+
 '<div class="twRow">'+button('guide','How to play','BookOpen','mini')+button('settings','Settings','Settings','mini')+'</div>'+
 button('map-'+(room.owner?'crew':'look'),'Voyage map','Map','mini')+
 button('leave','Save & exit','LogOut','mini')+'</div>','twLobby')
}
function map(mode){
 const top=!!modal.firstChild||stage===ROOMS
 sheet('The Voyage',voyage(mode,stage>=0&&stage<ROOMS?stage:mode==='solo'?soloRoom():-1,mode==='look'?-1:reach(),reach()),'twVoyage',mode==='look'?'The host steers':'',top)
 const box=top?topper:modal,here=box.querySelector('.twHereNow')||[...box.querySelectorAll('[data-open]')].pop()
 here?.scrollIntoView({block:'center'})
}
function leaveSheet(){
 if(stage===-1){leave(true);return}
 const text=room.solo?'This device will remember your progress.':'Return to room '+room.code+' on this device. Online rooms expire after 24 hours of inactivity.'
 sheet('Leave the tower?','<p class="twText">'+text+'</p><div class="twStack">'+button('save','Save & exit','LogOut','gold')+button('return','Keep playing','Play','mini')+(room.solo?'':minor('quit','Give up my seat','UserRoundMinus'))+'</div>','','',true)
}
function progress(){return s.locks.slice(stage*3,stage*3+3).filter(Boolean).length}
function status(k){
 const n=+k.slice(1)
 return k==='r'?(s.relics[stage]?'done':allSolved(s)?'ready':'sleep'):k==='d'?(s.relics[stage]?'ready':'sleep'):k[0]==='p'?(s.locks[n]?'done':'find'):s.notes[n]?'done':'clue'
}
import {ending} from './ending.js'
let viewObs,told=-1
const pushFocus=k=>{if(!room.solo)room.send('focus',-1,{at:k})}
const patch=(el,html)=>{
 if(el&&el.twText!==html){el.innerHTML=html;el.twText=html}
}
function startRoom(){
 wind?.()
 place=ch().key;scene(ch().mood||place)
 const targets=ch().spots.map(([k,x,y])=>'<button data-cmd="spot-'+k+'" id="point'+k+'" aria-label="'+label(s,k)+'" style="left:'+x+'%;top:'+y+'%" class="twPoint"><span class="twSpot"></span><span class="twTip">'+label(s,k)+'</span><span class="teamOn"></span></button>').join('')
 bg.innerHTML='<div id="vista"><div id="inside"><img alt="" draggable="false" src="art/'+place+'.webp">'+targets+'</div></div>'
 const v=$('vista'),inside=$('inside')
 const resize=()=>{
  const a=v.clientWidth,b=v.clientHeight
  const w=Math.round(Math.max(a,b*(a>b?1.54:1.777))),h=Math.round(Math.max(b,w/1.9))
  inside.style.width=w+'px';inside.style.height=h+'px'
  // Keep every spot clear of the bars along the top and bottom of the screen.
  const low=(h-b)/2+b-(b<550?88:118),high=(h-b)/2+(b<550?62:78)
  for(const [k,,y] of ch().spots)$('point'+k).style.top=Math.max(high,Math.min(y/100*h,low))+'px'
  v.scrollLeft=(w-a)/2;v.scrollTop=(h-b)/2
  ui.classList.toggle('wideview',w>a+40)
 }
 resize();viewObs=new ResizeObserver(resize);viewObs.observe(v)
 inside.classList.toggle('subtle',!configs.markers)
 wind=air(inside,place,ch().air)
 const tool=(key,text,i)=>'<button class="twBarButton" data-cmd="'+key+'" aria-label="'+text+'">'+icon(i)+'<span>'+text+'</span></button>'
 ui.innerHTML='<button class="twSceneTitle" data-cmd="intro"><span>'+chapters[stage]+'</span>'+ch().title+'</button><div class="twControls">'+orb("guide","How to play","CircleHelp")+orb("settings","Settings","Settings")+'</div>'+
 '<button class="twTeam" id="team" data-cmd="crew" aria-label="Crew and menu"></button><button class="twTask" id="task" data-cmd="task"></button>'+
 '<div class="twFooter">'+(!room.solo?tool("calls","Signal","MessageCircle"):'')+tool("journal","Journal","BookOpen")+'</div>'+
 '<div class="pans">'+orb('panL','Look left','ChevronLeft')+orb('panR','Look right','ChevronRight')+'</div>'
 const arrows=ui.querySelectorAll('.pans button')
 function edges(){arrows[0].disabled=v.scrollLeft<4;arrows[1].disabled=v.scrollLeft+v.clientWidth>v.scrollWidth-4}
 v.onscroll=edges;edges()
 notice.className='playnote'
 const next=new Image();next.src='art/'+(rooms[stage+1]?.key||'dawn')+'.webp'
 if(progress()===0)intro()
}
function intro(){
 const act=acts.find(a=>a.at===stage&&a.lead)
 if(act&&told!==stage){
  told=stage
  sheet(act.lead,'<img class="twScene" src="art/'+act.img+'.webp" alt=""><p class="twText">'+act.text+'</p>'+button('intro','Sail on','Compass','gold wide'),'twIntro twAct','Part '+(acts.indexOf(act)+1)+' · '+act.name)
  fx('win');return
 }
 sheet(ch().title,'<img src="art/'+ch().item+'.webp" alt=""><p class="twText">'+ch().opening+'</p>'+button('explore','Start exploring','Compass','gold wide'),'twIntro','Room '+(stage+1)+' of '+ROOMS)
}
function hud(){
 const icons={sleep:'Lock',clue:'BookOpen',find:'Search',done:'Check',ready:'Sparkles'}
 for(const [k] of ch().spots){
  const el=$('point'+k),cur=status(k)
  if(el.dataset.st!==cur){
   if(el.dataset.st){el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}
   el.dataset.st=cur
   patch(el.firstElementChild,icon(icons[cur]))
  }
  patch(el.lastElementChild,s.members.map((m,id)=>m?.here&&id!==me()&&m.at===k?badge(m.badge):'').join(''))
 }
 const teammates=[me(),...[0,1,2,3].filter(i=>i!==me()&&s.members[i])]
 patch($('team'),teammates.map(i=>badge(badgeAt(i)).replace('twBadge','twBadge'+(s.members[i]?.here?'':' away'))).join('')+'<span class="tcode">'+(room.solo?'Menu':room.code)+'</span>')
 const go=s.relics[stage],ready=allSolved(s)
 patch($('task'),'<span class="miniGems">'+s.locks.slice(stage*3,stage*3+3).map(x=>'<i class="'+(x?'lit':'')+'"></i>').join('')+'</span>'+(go?ch().exit:ready?'Turn '+artifactName():ch().goal)+(ready?icon('ChevronRight'):''))
 patch($('crewList'),seatRows())
 if($('journalList'))patch($('journalList'),journalRows())
 if($('seals'))seals()
 if(stage===2&&go&&!bg.querySelector('.shine'))$('inside').insertAdjacentHTML('beforeend','<div class="shine"></div>')
 const clue=modal.querySelector('[data-cmd^="peek-"]')
 if(clue)clue.classList.toggle('twGlow',!!s.notes[+active.slice(1)])
}
function update(old){
 s=room.state
 const changed=stage!==s.chapter
 if(changed){
  stage=s.chapter
  dispose();viewObs?.disconnect();viewObs=null;cleanupFinish?.();cleanupFinish=null
  last=s.serial;lastCrew=null;ui.replaceChildren();ui.className=''
  notice.textContent='';notice.className=''
  if(stage===-1){
   if(room.solo){room.send('start');return}
   art('tide');scene('home')
  }else if(stage===ROOMS){
   scene('end');art('dawn');fx('win')
  }else{startRoom();fx(stage===0?'whoosh':'door')}
 }
 if(stage===-1){
  lobby()
  if($('crewList'))patch($('crewList'),seatRows())
  if(!changed&&old&&s.members.filter(Boolean).length>old.members.filter(Boolean).length)fx('spark')
  return
 }
 if(stage===ROOMS){
  if(changed||old?.host!==s.host){
   cleanupFinish?.()
   cleanupFinish=ending(ui,s,me(),room.solo,()=>room.send('again'),()=>leave(true),()=>map('crew'))
  }
  return
 }
 hud()
 if(changed)return
 const events=s.events.filter(e=>e.seq>last)
 last=s.serial
 for(const e of events){
  const other=e.id!==me(),who=mkName(e.id),n=e.n
  if(e.type==='ping'){fx('ping');toast(who+' · '+calls[n])}
  if(e.type==='note'){
   fx('paper')
   if(other)toast(who+' shared the '+(mysteries[n][5]||mysteries[n][3]).toLowerCase()+' clue.')
  }
  if(e.type==='solve'){
   fx('unlock')
   if(active==='p'+n){const current=modalEpoch;setTimeout(()=>{if(modalEpoch===current)reward(n)},other?0:400)}
   else toast(who+' found '+mysteries[n][4]+'!'+(allSolved(s)?' '+ch().target+' is ready.':''))
  }
  if(e.type==='relic'){
   fx('magic')
   if(active==='r'){const current=modalEpoch;setTimeout(()=>{if(modalEpoch===current)artifact()},other?0:550)}
   else toast(who+' restored '+artifactName()+'! Meet at the '+ch().exit.toLowerCase()+'.')
  }
  if(e.type==='light'){fx('bell');if(other&&active!=='d')toast(who+' lit a seal. Head to the '+ch().exit.toLowerCase()+'.')}
 }
 // Reconcile a resumed device even if newer events have displaced the solve.
 if(active[0]==='p'&&dlg!=='reward'&&s.locks[+active.slice(1)]&&!events.some(e=>e.type==='solve'&&'p'+e.n===active))reward(+active.slice(1))
 if(active==='r'&&s.relics[stage]&&modal.querySelector('.twRelic')&&!events.some(e=>e.type==='relic'))artifact()
 if(active==='d'&&!$('seals')&&s.relics[stage])door()
 if(active==='r'&&$('lockedArtifact')&&(allSolved(s)||events.some(e=>e.type==='solve')))artifact()
}
function journalRows(){
 return ch().spots.map(([k])=>{
  const n=+k.slice(1),m=mysteries[n],st=status(k),done=st==='done'
  let ic=k==='r'?ch().relicIcon:k==='d'?'DoorOpen':k[0]==='p'?m[2]:m[6]
  let sub=k==='r'?(done?'Restored':allSolved(s)?'Turn and find the seal':progress()+' of 3 pieces'):
   k==='d'?(s.relics[stage]?'Light the crew seals':ch().goal+' first'):k[0]==='p'?(done?'Found '+m[4]:'Inspect puzzle'):(done?'Read the clue':'Look for a clue')
  let here=s.members.map((p,i)=>p?.here&&p.at===k&&i!==me()?mkName(i):'').filter(Boolean).join(', ')
  return '<button class="'+(done?'twChecked':st==='ready'?'twActive':'')+'" data-cmd="spot-'+k+'">'+icon(ic)+'<div><b>'+label(s,k)+'</b><small>'+sub+(here?' · '+here:'')+'</small></div>'+icon(done?'Check':'ChevronRight')+'</button>'
 }).join('')
}
function journal(){
 if(active)pushFocus('')
 sheet('Crew journal','<div id="journalList" class="twEntries">'+journalRows()+'</div>','twTome',ch().title)
 fx('paper')
}
const artifactName=()=>ch().relicName
function reward(n){
 const m=mysteries[n],who=mkName(s.locks[n]-1)
 sheet('Puzzle solved!','<div class="twGet"><div class="twIcon">'+icon(m[7]||'Star')+'</div><p>'+who+' found '+m[4]+'!</p>'+
 (allSolved(s)?button("spot-r","Visit "+artifactName(),"Sparkles","gold"):button("x","Keep exploring","Compass","gold"))+
 (allSolved(s)?'':minor('journal','Open journal','BookOpen'))+'</div>','',progress()+' of 3 parts found')
 dlg='reward';active='p'+n
}
function selected(k){active=k;pushFocus(k)}
async function puzzle(n){
 if(s.locks[n]){reward(n);pushFocus('p'+n);return}
 const m=mysteries[n]
 sheet(m[1],'<div id="board" class="twPuzzle"><span class="twFine">Inspecting…</span></div>','twSolve')
 const key=modalEpoch
 modal.querySelector('.twHead').insertAdjacentHTML('beforeend','<div class="twHeadTools">'+orb('hint-'+n,'Hint','Lightbulb')+(m[5]?orb('peek-'+n,m[5]+' clue',m[6]):'')+'</div>')
 selected('p'+n)
 if(m[5]&&s.notes[n])modal.querySelector('[data-cmd^="peek-"]').classList.add('twGlow')
 try{
  const p=await import('./'+m[0]+'.js')
  if(key!==modalEpoch)return
  cleanup=p.mount($('board'),{seed:s.seed,fx,tone,clue:()=>clue(n,true),solve:()=>{if(key===modalEpoch)room.send('solve',n)}})
 }catch{if(key===modalEpoch)$('board').innerHTML='<p>The puzzle could not load.</p>'+button('spot-p'+n,'Try again','RefreshCw','wide')}
}
async function clue(n,keep=false){
 const m=mysteries[n]
 sheet(m[5],'<div id="findClue">Looking closer…</div>','twTome','Clue for '+m[3],keep)
 const el=$('findClue')
 if(!keep)selected('c'+n)
 try{
  const p=await import('./'+m[0]+'.js')
  if(!el.isConnected)return
  el.innerHTML=p.clue(s.seed)+'<div class="twStack" style="margin-top:10px"><div class="twFine">Saved in the crew journal</div>'+
    (keep?button('return','Back to puzzle','ArrowLeft','gold'):s.locks[n]?button('x','Keep exploring','Compass','gold'):button('spot-p'+n,'Inspect '+m[3].toLowerCase(),m[2],'gold'))+'</div>'
  if(!s.notes[n])room.send('note',n)
 }catch{el.textContent='Close and try again to see the clue.'}
}
async function hint(n,level=1){
 const m=mysteries[n]
 sheet(level===3?'Solution':'Hint '+level+' of 3','<div id="theHints">Opening…</div>','twTome',m[3],true)
 const el=$('theHints')
 try{
  const p=await import('./'+m[0]+'.js')
  if(!el.isConnected)return
  const next=level===1?'Another hint':'Show solution'
  el.innerHTML='<p class="hintline"></p><div class="twStack">'+button('return','Back to puzzle','ArrowLeft','gold')+
   (m[5]&&level<3?button('peek-'+n,'View '+m[5].toLowerCase()+' clue',m[6],'mini'):'')+
   (level<3?minor('hint-'+n+'-'+(level+1),next,'Lightbulb'):'')+'</div>'
  el.firstChild.textContent=p.hints(s.seed)[level-1]
  if(s.hints[n]<level)room.send('hint',n,{level})
 }catch{el.textContent='Close and try again to see this hint.'}
}
function artifact(){
 const current=stage,ready=allSolved(s),done=s.relics[current]
 const body=done?'<h3>'+ch().cheer+'</h3><p class="twText">'+ch().end+'</p>'+button('spot-d','Go to '+ch().exit.toLowerCase(),'ArrowRight','gold'):
 ready?'<h3>Find the hidden star</h3><p class="twText">Turn '+artifactName()+' until the star faces you. Drag sideways or tap the arrows.</p>':
 '<h3 id="lockedArtifact">'+progress()+' of 3 parts</h3><p class="twText">Inspect the glowing spots around the room to find the missing parts.</p>'+button('journal','See journal','BookOpen')
 sheet(ch().target,'<div class="twRelicGrid"><div class="twViewer" id="relicBox">'+(ready&&!done?'':'<img alt="" src="art/'+ch().item+'.webp">')+'</div><div class="twInfo">'+body+'</div></div>','twShelf',done?'Restored':ready?'All parts found':'Missing parts')
 selected('r')
 if(ready&&!done)cleanup=mountRelic($('relicBox'),ch(),stage,s.seed,()=>room.send('relic',current))
}
function seals(){
 if(!$('seals'))return
 const lit=id=>(s.lights[stage]&(1<<id))!==0
 const ready=canOpen(s,room.now),mine=lit(me()),num=stage
 patch($('seals'),s.members.map((m,i)=>m?'<span class="'+(lit(i)?'twLit':'')+'">'+badge(m.badge,true)+(m.here?mkName(i):'Away')+'</span>':'').join(''))
 const secs=Math.max(1,Math.ceil((s.litAt+14000-room.now)/1000))
 const waiting=mine&&!ready
 patch($('sealText'),waiting?'Waiting for the crew. You can go ahead in '+secs+'s.':ready?'The way is open!':room.solo?'Light your seal to unlock the mechanism.':'Everyone can light a seal on their own screen.')
 patch($('sealAct'),(mine?'':button('light','Light my seal','Sparkles','wide gold'))+
  (ready?button('advance',ch().exitVerb,ch().exitIcon||'DoorOpen','wide gold'):waiting?minor('x','Keep exploring','Compass'):''))
}
function door(){
 if(!s.relics[stage]){
  sheet(ch().exit,'<div class="twGet"><div class="twIcon">'+icon('Lock')+'</div><p>'+ch().goal+' first.</p>'+button('spot-r','Inspect '+artifactName(),ch().relicIcon,'gold')+'</div>','','Locked')
  selected('d')
  return
 }
 sheet(ch().exit,'<div class="twSeals" id="seals"></div><p class="twText" id="sealText"></p><div class="twStack" id="sealAct"></div>','','Crew seals')
 selected('d');seals();timer=setInterval(seals,450)
}
function spot(k){
 if(!ch()?.spots.some(a=>a[0]===k))return
 const n=Number(k.slice(1))
 if(k==='d')door()
 else if(k==='r')artifact()
 else if(k.startsWith('c'))clue(n)
 else puzzle(n)
}
function audioIcon(){
 const b=document.querySelector('[data-cmd="mute"]')
 if(b)b.outerHTML=orb("mute",configs.music||configs.sounds?'Mute audio':'Enable audio',configs.music||configs.sounds?'Volume2':'VolumeX')
}
function commands(cmd){
 const [type,key,option]=cmd.split('-')
 fx(['hint','peek','journal'].includes(type)?'paper':type==='spot'?'clink':'tap')
 switch(type){
 case 'x':close();break
 case 'cancel':leave(true);break
 case 'return':closeTop();break
 case 'create':connect('create');break
 case 'join':join();break
 case 'another':connect('join',key);break
 case 'rejoin':if(saved())connect('rejoin',saved().code);else join();break
 case 'solo':connect('solo');break
 case 'map':map(key);break
 case 'sail':{
  const to=Number(option)
  if(key==='solo')connect('solo','',to)
  else{close();closeTop();room.send('travel',to)}
  break}
 case 'settings':settings();break
 case 'guide':guide();break
 case 'mute':configs.sounds=configs.music=!(configs.music||configs.sounds);listen();audioIcon();break
 case 'set':
  configs[key]=!configs[key];listen();audioIcon()
  $('inside')?.classList.toggle('subtle',!configs.markers)
  settings();break
 case 'copy':
  navigator.clipboard?.writeText(room.code).then(()=>toast('Room code copied!'),()=>toast('Room '+room.code));break
 case 'identity':selectBadge();break
 case 'badge':close();room.send('profile',+key);break
 case 'crew':crewSheet();break
 case 'start':room.send('start');break
 case 'leave':leaveSheet();break
 case 'save':leave(false);break
 case 'quit':leave(true);break
 case 'spot':spot(key);break
 case 'hint':hint(+key,Number(option)||1);break
 case 'peek':clue(+key,true);break
 case 'intro':intro();break
 case 'explore':
  close()
  toast(ui.classList.contains('wideview')?'Swipe to look around. Tap a glowing spot.':'Tap a glowing spot to inspect it.',3200);break
 case 'task':if(allSolved(s))spot(s.relics[stage]?'d':'r');else journal();break
 case 'journal':journal();break
 case 'light':room.send('light',stage);break
 case 'advance':room.send('advance',stage);break
 case 'calls':
  sheet('Signal your crew','<div class="twMessage">'+calls.map((x,i)=>button('send-'+i,x,'','mini')).join('')+'</div>');break
 case 'send':
  close();if(Date.now()>callout){room.send('ping',Number(key));callout=Date.now()+1700}
  else toast('Give the crew a moment.',1200);break
 case 'panL':case 'panR':
  $('vista').scrollBy({left:$('vista').clientWidth*.68*(type==='panL'?-1:1),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});break
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-cmd]')
 if(!b||b.disabled)return
 if(topper.firstChild&&!topper.contains(b)||!topper.firstChild&&modal.firstChild&&!modal.contains(b))return
 if(modal.contains(b)||topper.contains(b))notice.textContent=''
 commands(b.dataset.cmd)
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()})
document.addEventListener('visibilitychange',()=>{if(!document.hidden)room?.wake?.()})
document.body.insertAdjacentHTML('beforeend','<div role="status" id="radio" hidden>Reconnecting…</div>')
home()
