/* Strike Club — local friendlies. The only pairing step is a two-way exchange
   of QR codes. Both players opt in before each kickoff or resume. */
(()=>{
'use strict';
const lengths=[60,120,180,300],grounds=venues.slice(0,12);
const skies=['clear','sunset','rain','snow'];
const connected='Keep both games open on the same Wi-Fi.';
const lost='Connection lost. Check that both devices are on the same Wi-Fi and start a new match.';
const help='Try your home Wi-Fi. Guest networks can block connections between devices. Allow local network access if asked.';
const cameraNote='The camera stays on this device. No video or audio is sent.';
let room=null;
const present=r=>room===r&&!r.closed;
const sides=['Home','Away'];
const between=r=>['lobby','pause','over'].includes(r.stage);
const settings=()=>[grounds[profile.venue]?profile.venue:0,lengths.includes(profile.duration)?profile.duration:120,skies.includes(profile.weather)?profile.weather:'clear'];
const tag=(text,icon='wifi')=>' <div class="tag mint">'+ico(icon,20)+text+'</div>';
const card=(body,cls='')=>panel(body,'linkCard '+cls);
const line=(a,b)=>'<div class="row linkStat"><b>'+a+'</b><span>'+b+'</span></div>';
const format=d=>d/60+' min';
const color=v=>typeof v==='string'&&/^#[A-Fa-f0-9]{6}$/.test(v);
const num=(v,n)=>Number.isInteger(v)&&v>=0&&v<n;
const keyColor=['primary','secondary','shorts','socks','trim','boots','keeper'];
function describe(q){
 const k=q.kit,crest=k.crest,look={pattern:[...pats,'aurora'].includes(k.pattern)?k.pattern:'solid'};
 for(const prop of keyColor)if(color(k[prop]))look[prop]=k[prop];
 if(k.collar==='v')look.collar='v';
 if(crest&&[crest.c1,crest.c2,crest.border].every(color)&&num(crest.shape,5)&&num(crest.symbol,14)&&num(crest.stars,4)){
  look.crest={c1:crest.c1,c2:crest.c2,border:crest.border,shape:crest.shape,symbol:crest.symbol,stars:crest.stars,initials:'',font:'sans-serif'}
 }
 return {name:q.name.replace(/[\x00-\x1f<>&"\u202a-\u202e\u2066-\u2069]/g,'').trim().slice(0,20)||'Club',formation:q.formation,squad:q.squad.slice(),kit:look}
}
function readClub(q){
 if(!q||typeof q.name!=='string'||q.name.length>24||typeof q.formation!=='string'||!Array.isArray(q.squad)||!shapes[q.squad.length]?.includes(q.formation)||!q.kit||
  ![q.kit.primary,q.kit.secondary,q.kit.shorts].every(color)||new Set(q.squad).size!==q.squad.length)return null;
 const roles=formationRoles(q.formation);
 if(!q.squad.every((id,i)=>num(id,pool.length)&&pool[id]?.role===roles[i]))return null;
 return describe(q)
}
function lineup(a,b){
 const n=Math.min(a.squad.length,b.squad.length);
 const make=(q,other,t)=>{
  const form=q.squad.length===n?q.formation:other.formation;
  const available=q.squad.slice(),ids=[],reserve=pool.filter(p=>p.id<144&&!available.includes(p.id)).sort((a,b)=>Math.abs(a.ovr-74)-Math.abs(b.ovr-74)||a.id-b.id);
  for(const role of formationRoles(form)){
   const i=available.findIndex(id=>pool[id].role===role);
   ids.push(i<0?reserve.find(p=>p.role===role&&!ids.includes(p.id)).id:available.splice(i,1)[0])
  }
  return {form,ids,players:numberTeam(ids.map((id,i)=>({...pool[id],id:t?800+id:id,captain:i===Math.floor(n/2)}))),rating:Math.round(ids.reduce((v,id)=>v+pool[id].ovr,0)/n)}
 };
 const kits=[a.kit,b.kit];
 const clash=contrast(a.kit.primary,b.kit.primary)<130||(a.kit.pattern!=='solid'&&contrast(a.kit.secondary,b.kit.primary)<90);
 if(clash)kits[1]={...awayKit(0,a.kit),crest:b.kit.crest};
 const names=a.name.toLowerCase()===b.name.toLowerCase()?['H · '+a.name,'A · '+b.name]:[a.name,b.name];
 return {n,kits,names,clash,teams:[make(a,b,0),make(b,a,1)],balanced:a.squad.length!==b.squad.length}
}
function config(r){
 const [venue,duration,weather]=r.options,{names,kits,teams}=r.fixture;
 return {mode:'wifi',label:'Wi-Fi match',duel:true,manager:false,lock:null,id:0,quality:gameQuality(),intro:false,difficulty:1,
  rules:'arcade',halftime:false,manualRestarts:false,offside:false,cards:false,fouls:false,stoppage:false,shootout:false,
  venue,duration,weather,timeOfDay:'auto',reducedMotion:profile.lessMotion,ballColor:'#ffffff',stadium:defaults().stadium,
  homeName:names[0],awayName:names[1],kits,formation:teams[0].form,awayFormation:teams[1].form,
  home:teams[0].players,away:teams[1].players,bench:[[],[]],tactics:['balanced','balanced'],initialScore:[0,0],kickoffTeam:(r.round-1)%2,seed:r.round*9079+703}
}
function leave(r,notify=true){
 if(!present(r))return;
 if(notify&&r.dc?.readyState==='open')try{r.dc.send('["bye"]')}catch{}
 r.closed=true;room=null;
 clearInterval(r.clock);clearTimeout(r.timer);clearTimeout(r.goTimer);
 r.scan?.();r.media?.getTracks().forEach(t=>t.stop());r.media=null;
 r.link?.close();
 if(r.ui)r.ui.stop();
 if(window.liveCfg?.mode==='wifi')window.liveCfg=null;
 if(!club.hidden)club.inert=false;
 viewRelease=null
}
function home(){if(room)leave(room);backHome()}
function fail(r,message=lost,notify=false){
 if(!present(r))return;
 const wasOver=r.stage==='over'?r.result:null;
 leave(r,notify);
 openLobby(wasOver?'Full time  ·  '+wasOver[0]+' – '+wasOver[1]+'. '+message:message)
}
function setBody(r,body){
 if(!present(r))return;
 r.scan?.();r.scan=null;r.screen++;
 $('#wifiContent').innerHTML=body;club.scrollTop=0;
 $('#wifiBack').dataset.go=r.stage==='start'?'home':'wifi'
}
function openLobby(msg=''){
 if(room)leave(room);
 const r=room={stage:'start',screen:0,options:settings(),mine:describe(profile),wins:[0,0],round:0,closed:false};
 scene='wifi';club.hidden=false;live.hidden=true;
 section('Wi-Fi match','<div id="wifiContent" class="col"></div>','home',C('Connection help','wifiHelp','circle-question-mark'),'wifiRoom');
 $('.wifiRoom .headline button').id='wifiBack';
 viewRelease=()=>leave(r);
 const support=!!window.RTCPeerConnection&&!!window.MatchQR&&!!window.WifiSync&&!!window.WifiPair;
 const hint=!support?'Open the updated game in Safari on both devices. This browser does not support local matches.':msg;
 setBody(r,(hint?'<div role="status" class="wifiNote">'+esc(hint)+'</div>':'')+
  `<div class="panel linkHero"><div class="col">${tag('Two devices · One pitch')}<h2>Play a friend</h2>
   <p>Connect both devices to the same Wi-Fi. One player hosts and the other joins.</p></div>
   <div class="wifiBadge">${badge(r.mine.kit,68)}<div><b>${esc(r.mine.name)}</b><small>${r.mine.squad.length} starters · ${r.mine.formation}</small></div></div></div>`+
  (support?grid(card(tag('Home · Attack right','goal')+'<h2>Host a match</h2><p class="dim">Choose the pitch and show your code.</p>'+
    pick('Pitch','wifiPitch',grounds.map((v,i)=>[i,v]),r.options[0])+grid(pick('Match length','wifiLength',lengths.map(n=>[n,format(n)]),r.options[1])+pick('Weather','wifiWeather',skies,r.options[2]))+
    B('Host match','wifiHost','wifi','primary xl'),'hostCard')+
    card(tag('Away · Attack left','goal')+'<h2>Join a match</h2><p class="dim">Scan the host’s code with your camera. Show your reply for the host to scan.</p>'+
     '<div class="linkIllustration">'+ico('scan',54)+ico('repeat-2',32)+ico('wifi',54)+'</div>'+
     B('Join match','wifiJoin','scan','xl'),'awayCard'),'wifiTwo'):'')+
  `<div class="row linkFooter"><small>Your opponent sees your club name, kit and starting lineup. These friendly matches leave your saves and records untouched.</small>${B('My squad','squad','users','small')}</div>`)
}
function helpPage(){
 pop('Pair two devices',infoRow('wifi','Use the same Wi-Fi','Open Wi-Fi match on both devices. Stay on the same home network and keep Wi-Fi on, even without internet.')+
  infoRow('scan','Scan twice','The guest scans the invite in the game. Then the host scans the guest’s reply. Keep the whole white square visible.')+
  infoRow('camera','No camera?','Use a photo of the code or copy and share the text via AirDrop. Paste it into the other game. Repeat for the reply.')+
  infoRow('shield','Play with someone nearby','Only exchange codes with the person playing. Each code includes temporary network details. '+help)+
  B('Got it','close','check','primary'))
}
function wait(r,t,copy){
 closePop();
 setBody(r,card(tag('Wi-Fi match')+'<h2>'+t+'</h2><p>'+copy+'</p><div class="loader"><i></i></div>'+B('Cancel','wifi','x'),'linkWait'))
}
function instructions(r){
 return r.team?'Scan the invite on the host’s screen.':'Scan the reply on the other player’s screen.'
}
function qrLabel(r){return r.team?'reply':'invite'}
function scanPanel(r,auto=false){
 r.stage='read';
 setBody(r,grid('<div class="wifiFrame" id="scanBox"><video id="wifiVideo" playsinline muted autoplay></video><div class="lens"></div>'+
  '<div id="startScan">'+ico('scan',78)+B('Scan '+(r.team?'invite':'reply'),'wifiScan','camera','primary xl')+'</div></div>'+
  card(tag(r.team?'1 of 2 · Join':'2 of 2 · Host','scan')+'<h2>'+(r.team?'Find the host':'Finish pairing')+'</h2><p>'+instructions(r)+' Keep all four corners visible.</p>'+
   '<small>'+cameraNote+'</small><p class="wifiError" role="alert"></p>'+
   B('Use a photo','wifiPhoto','file-up')+'<input type="file" accept="image/*" hidden id="wifiPhoto">'+
   B('Paste a code','wifiInput','square-pen')+(r.team?'':B('Show my invite','wifiShow','chevron-left'))),'wifiScanGrid'));
 const screen=r.screen;
 $('#wifiPhoto').onchange=async e=>{
  const file=e.target.files[0];e.target.value='';if(!file)return;
  try{
   const text=await MatchQR.read(file);
   if(present(r)&&screen===r.screen)readCode(r,text)
  }catch(err){if(present(r)&&screen===r.screen)report(err.message)}
 };
 if(auto)scan(r)
}
function report(message){const el=$('.wifiError');if(el)el.textContent=message}
function scan(r){
 if(!present(r)||r.stage!=='read'||r.scan)return;
 const id=r.screen;
 $('#scanBox').classList.add('scanning');report('');
 r.scan=MatchQR.scan($('#wifiVideo'),text=>{if(id===r.screen&&present(r))readCode(r,text)},message=>{
  if(!present(r)||id!==r.screen)return;
  r.scan=null;$('#scanBox').classList.remove('scanning');report(message)
 })
}
function textPanel(r,write){
 const title=write?'Paste the '+(r.team?'invite':'reply'):'Your '+qrLabel(r)+' code';
 r.stage=write?'read':'show';
 setBody(r,card(tag('Text pairing','shield')+'<h2>'+title+'</h2><p>'+(write?'Paste the entire code from the other device.':'Only share this temporary code with the other player.')+
  '</p><textarea id="wifiCode" aria-label="Wi-Fi pairing code" autocapitalize="off" autocomplete="off" spellcheck="false" maxlength="2200" '+(write?'':'readonly')+'></textarea><p class="wifiError" role="alert"></p>'+
  (write?B('Use code','wifiUse','check','primary xl')+B('Back to scan','wifiRead','chevron-left'):
   wrap(B('Copy code','wifiCopy','square-pen','primary')+(navigator.share?B('Share code','wifiShare','file-up'):''))+
   (r.team?'<p>'+connected+' Waiting for the host to use your reply.</p>':B('Enter reply','wifiRead','chevron-right'))+B('Back to QR','wifiShow','chevron-left')),'linkText'));
 if(!write)$('#wifiCode').value=r.code;
 else $('#wifiCode').focus()
}
function showCode(r){
 r.stage='show';
 const title=r.team?'Show your reply':'Show your invite';
 setBody(r,grid('<div class="wifiFrame white"><canvas aria-label="Match '+qrLabel(r)+' QR code" id="wifiQR"></canvas></div>'+
  card(tag(r.team?'2 of 2 · Join':'1 of 2 · Host','scan')+'<h2>'+title+'</h2><p>'+(r.team?'Have the host tap <b>Scan reply</b> and scan this square. Keep this screen open.':'Have your friend tap <b>Join match</b> and scan this square. They’ll get a reply code to show you.')+'</p>'+
   (r.team?'<div class="tag mint">'+ico('timer')+'Waiting for host</div>':B('Scan reply','wifiReply','scan','primary xl'))+
   B('Use text code','wifiOutput','square-pen')+'<small>Pair now and keep both games open. Only show your code to the other player.</small>'),'wifiScanGrid'));
 try{MatchQR.draw($('#wifiQR'),r.code)}catch{textPanel(r,false)}
}
function readCode(r,text){
 if(!present(r)||r.stage!=='read')return;
 let data;
 try{data=r.team?WifiPair.invite(text):r.link.decode(text)}catch(e){report(e.message);return}
 closePop();
 if(r.team)establish(r,data);
 else{
  r.stage='link';wait(r,'Connecting','Joining the two pitches. '+connected);
  clearTimeout(r.timer);r.timer=setTimeout(()=>fail(r,help),23000);
  r.link.connect(data).catch(()=>fail(r,'Could not use the reply. '+help))
 }
}
function fallback(r,offer){
 r.retry=offer;r.stage='permission';
 setBody(r,card(tag('Wi-Fi not found','wifi-off')+'<h2>Try local access</h2><p>'+help+'</p><p>Some devices need camera permission to find a direct connection. You can briefly turn on the camera while the game checks Wi-Fi. '+cameraNote+'</p>'+
  (navigator.mediaDevices?.getUserMedia?B('Retry with camera','wifiAllow','camera','primary'):'')+B('Back','wifi','chevron-left'),'linkWait'))
}
async function establish(r,offer,permission=false){
 r.stage='link';r.team=offer?1:0;
 clearTimeout(r.timer);
 wait(r,'Getting a code',connected);
 try{
  if(permission){
   const stream=await navigator.mediaDevices.getUserMedia({video:true,audio:false});
   if(!present(r)){stream.getTracks().forEach(t=>t.stop());return}
   r.media=stream
  }
  if(!present(r))return;
  const link=r.link=WifiPair.open(offer,ch=>channel(r,ch),()=>fail(r,r.joined?lost:help));
  r.timer=setTimeout(()=>fail(r,help),15000);
  r.code=await link.create();
  if(!present(r)||r.joined)return;
  clearTimeout(r.timer);
  r.timer=setTimeout(()=>fail(r,'Code expired. Start again to make a fresh invite.'),240000);
  showCode(r)
 }catch(err){
  if(!present(r))return;
  clearTimeout(r.timer);
  if(err.noLan&&!permission){r.link?.close();r.link=null;r.dc=null;fallback(r,offer);return}
  fail(r,err.name==='NotAllowedError'?'Camera permission was declined. '+help:help)
 }finally{r.media?.getTracks().forEach(t=>t.stop());r.media=null}
}

function channel(r,dc){
 r.dc=dc;
 dc.onclose=dc.onerror=()=>fail(r,r.joined?lost:help);
 dc.onmessage=e=>{
  if(!present(r)||typeof e.data!=='string'||e.data.length>16000)return;
  if(!r.joined&&dc.readyState==='open')opened();
  let a;try{a=JSON.parse(e.data)}catch{return}
  if(!Array.isArray(a)||typeof a[0]!=='string')return;
  r.last=Date.now();
  if(r.lag){r.lag=false;if(between(r)){cardScreen(r);maybeStart(r)}}
  receive(r,a)
 };
 function opened(){
  if(!present(r)||r.joined)return;
  r.joined=true;clearTimeout(r.timer);r.last=Date.now();
  wait(r,'Connected','Checking the lineups…');
  r.stage='hello';
  r.clock=setInterval(()=>{
   const now=Date.now(),delay=now-r.last;
   if(delay>22000||r.stage==='hello'&&now-r.connectedAt>12000)return fail(r);
   if(delay>3000&&!r.lag){
    r.lag=true;
    if(['play','count'].includes(r.stage))pause(r);
    else if(between(r))cardScreen(r)
   }
   send(r,['ping',now])
  },800);
  r.connectedAt=r.last;
  send(r,['hello',WifiSync.version,r.mine,r.team?null:r.options])
 }
 dc.onopen=opened;
 if(dc.readyState==='open')opened()
}
function send(r,a,skip=false){
 if(!present(r)||r.dc?.readyState!=='open')return false;
 if(skip&&r.dc.bufferedAmount>65536)return false;
 try{
  if(r.dc.bufferedAmount>512000)throw Error();
  r.dc.send(JSON.stringify(a));return true
 }catch{queueMicrotask(()=>fail(r));return false}
}
const timeLabel=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const stats=['shots','passes','saves'];
function receive(r,a){
 const [type,x,y,z]=a;
 if(type==='bye')return fail(r,'The other player left the match.');
 if(type==='ping'&&Number.isSafeInteger(x))return send(r,['pong',x]);
 if(type==='pong'&&Number.isSafeInteger(x)){
  const ms=Math.max(0,Math.min(9999,Date.now()-x));
  const el=$('#wifiDelay');
  if(el)el.textContent=ms+' ms';
  r.ping=ms;return
 }
 if(type==='hello'&&r.stage==='hello'){
  let other=readClub(y);
  if(x!==WifiSync.version||!other||r.team&&(!Array.isArray(z)||z.length!==3||!num(z[0],grounds.length)||!lengths.includes(z[1])||!skies.includes(z[2])))return fail(r,'Update both games and try again.',true);
  if(r.team)r.options=z;
  r.fixture=r.team?lineup(other,r.mine):lineup(r.mine,other);
  r.code=null;r.retry=null;closePop();
  r.epoch=1;r.me=r.friend=false;r.stage='lobby';cardScreen(r);return
 }
 if(['s','i','a','p'].includes(type)){
  if(r.stage==='play'||r.team&&r.stage==='holding')r.sync?.receive(a);
  return
 }
 if(type==='done'&&r.team&&['play','holding','ending'].includes(r.stage)&&r.round===x&&Array.isArray(y)&&y.length===8&&y.every(n=>num(n,50000))){
  r.sync.flush();r.ui.freeze();complete(r,y);return
 }
 if(type==='pause'&&!r.team&&x===r.epoch&&['play','count'].includes(r.stage))return pause(r);
 if(type==='hold'&&r.team&&x===r.epoch+1&&['play','holding','load','count','pause'].includes(r.stage))return hold(r);
 if(type==='ready'&&between(r)&&x===r.epoch&&typeof y==='boolean'){
  r.friend=y;
  if(r.askQuit)return;
  cardScreen(r);maybeStart(r);return
 }
 // A guest can withdraw readiness while the host's start travels over Wi-Fi.
 // Decline that start explicitly so the host never waits on a missing renderer.
 if(type==='decline'&&!r.team&&x===r.epoch&&['load','count','play'].includes(r.stage)){
  if(r.stage==='load'){
   r.cancelLoad=true;
   if(r.ui)cancelLoad(r)
  }else pause(r);
  return
 }
 if(type==='load'&&r.team&&x===r.epoch&&['lobby','over'].includes(r.stage)){
  if(!r.me||r.askQuit)return send(r,['decline',r.epoch]);
  return load(r)
 }
 if(type==='armed'&&!r.team&&x===r.epoch&&r.stage==='load'){
  r.armed=true;if(r.ui)begin(r);return
 }
 if(type==='go'&&r.team&&x===r.epoch&&r.ui&&['load','pause'].includes(r.stage)){
  if(!r.me||r.askQuit)return send(r,['decline',r.epoch]);
  return begin(r)
 }
}
function squadBox(r,t){
 const {names,kits,teams}=r.fixture,side=teams[t],mine=r.team===t;
 return card(tag((mine?'You · ':'')+sides[t],mine?'circle-check':'shield')+
  `<div class="wifiBadge">${badge(kits[t],56)}<div><h3>${esc(names[t])}</h3><small>${side.form} · ${side.rating} OVR · ${cost(side.ids)} credits</small></div></div>
  <div class="linkFaces">${side.ids.slice(0,8).map(face).join('')}</div>
  <div class="row"><b>${t?'← Attack left':'Attack right →'}</b><span class="${(mine?r.me:r.friend)?'mint':'dim'}">${(mine?r.me:r.friend)?'Ready':'Waiting'}</span></div>`,mine?'hostCard':'')
}
function cardScreen(r){
 if(!present(r)||r.askQuit)return;
 const {names,kits,n,clash,balanced}=r.fixture,[venue,duration,weather]=r.options;
 const info=`<div class="row linkInfo">${tag(r.lag?'Reconnecting…':'Connected',r.lag?'wifi-off':'wifi')}<small id="wifiDelay">${r.ping!=null?r.ping+' ms':''}</small></div>`;
 const isLobby=r.stage==='lobby',over=r.stage==='over';
 const button=r.me&&r.friend?'Starting…':r.me?'Waiting · Undo':isLobby?'Ready to play':over?'Rematch':'Ready to resume';
 const ready=B(button,'wifiReady',r.me?'rotate-ccw':over?'repeat-2':'check',r.me?'xl':'primary xl');
 const footer=wrap((r.lag?'':ready)+B(over?'Leave':'Leave match',over?'wifiLeave':'wifiQuit','x'));
 if(isLobby){
  setBody(r,info+`<div class="linkVenue"><h2>${grounds[venue]}</h2><p>${n}v${n} · ${format(duration)} · ${titlecase(weather)} · Arcade</p></div>`+
   grid(squadBox(r,0)+squadBox(r,1),'wifiTwo')+
   '<small>'+[balanced?'Different squad sizes. We used the smaller team size and filled any missing positions.':'',clash?'The away side wears a change kit so you can tell teams apart.':'','Both teams use base ratings.'].filter(Boolean).join(' ')+'</small>'+footer);
  return
 }
 const points=over?r.result:r.m.score;
 const title=over?(points[0]===points[1]?'Draw':points[r.team]>points[1-r.team]?'You win!':'Full time'):'Match paused';
 const goals=`<div class="linkScore"><div>${badge(kits[0],43)}<b>${esc(names[0])}</b></div><strong>${points[0]} – ${points[1]}</strong><div>${badge(kits[1],43)}<b>${esc(names[1])}</b></div></div>`;
 pop(title,info+goals+(over?
  '<div class="linkStats">'+stats.map((k,i)=>'<div><b>'+points[2+i]+'</b><span>'+titlecase(k)+'</span><b>'+points[5+i]+'</b></div>').join('')+'</div>'+
  line('Series wins',r.wins.join(' – ')):
  line('Time left',timeLabel(Math.ceil(r.m.duration-r.m.time))))+
  '<p class="dim">'+(r.lag?'Check both devices. The clock is stopped.':(r.team?'You attack left. ':'You attack right. ')+(r.friend?'Your opponent is ready.':over?'Play again without rescanning.':'Both players must be ready.'))+'</p>'+footer,'')
}
function maybeStart(r){
 if(r.team||!r.me||!r.friend||r.lag||r.askQuit)return;
 if(r.stage==='pause')begin(r);
 else if(['lobby','over'].includes(r.stage)){
  send(r,['load',r.epoch]);load(r)
 }
}
function cancelLoad(r){
 clearTimeout(r.timer);r.ui?.stop();r.ui=r.sync=r.m=null;
 r.stage=r.round===1?'lobby':'over';r.round--;
 r.me=r.friend=r.cancelLoad=false;
 viewRelease=()=>leave(r);
 if(r.stage==='over')scene='wifi';
 else{scene='wifi';$('#wifiBack').dataset.go='wifi'}
 cardScreen(r)
}
function load(r){
 if(!present(r))return;
 r.stage='load';r.round++;r.armed=false;r.cancelLoad=false;
 r.ui?.stop();r.ui=r.m=r.sync=null;
 closePop();viewRelease=null;
 r.timer=setTimeout(()=>fail(r,'The other game could not start. Try again with 2D graphics.',true),30000);
 launch('Wi-Fi match',()=>{
  if(!present(r))return;
  const cfg=config(r);window.liveCfg=cfg;
  try{
   startMatch(false,null,{
    team:r.team,cfg,
    bind(m,ui){
     r.ui=ui;r.m=m;
     ui.freeze();
     if(r.cancelLoad)return cancelLoad(r);
     r.sync=WifiSync(r.team,m,(a,skip)=>send(r,a,skip),ui.event);
     pop('Getting ready','<p>Waiting for both pitches to load.</p>'+B('Leave match','wifiLeave','x'),'');
     if(r.team)send(r,['armed',r.epoch]);
     else if(r.armed)begin(r)
    },
    advance:(dt,i)=>r.stage==='play'&&r.sync.advance(dt,i),
    action:(k,p,o)=>r.stage==='play'&&r.sync.action(k,p,o),
    select:p=>r.stage==='play'&&r.sync.select(p),
    event:(t,d)=>r.sync?.event(t,d),
    pause:()=>pause(r),finished:()=>finish(r),exit:home
   })
  }catch(e){console.error(e);fail(r,'Could not prepare the pitch. Try 2D in graphics settings.',true)}
 },{kits:r.fixture.kits,names:r.fixture.names,note:grounds[r.options[0]]})
}
function begin(r){
 clearTimeout(r.timer);clearTimeout(r.goTimer);
 if(!r.team)send(r,['go',r.epoch]);
 r.stage='count';r.askQuit=false;
 const step=n=>{
  if(!present(r)||r.stage!=='count')return;
  if(document.hidden||r.lag){pause(r);return}
  if(!n){
   closePop();r.stage='play';r.sync.reset();r.ui.resume();return
  }
  pop(r.team?'← Attack left':'Attack right →','<div class="linkCount" aria-live="polite">'+n+'</div><p class="linkCenter">Your player has the lime ring.</p>','');
  r.goTimer=setTimeout(()=>step(n-1),600)
 };
 step(3)
}
function pause(r){
 if(!present(r)||!['play','count'].includes(r.stage))return;
 clearTimeout(r.goTimer);
 r.ui.freeze();
 if(r.team){
  r.stage='holding';send(r,['pause',r.epoch]);
  pop('Pausing…','<p>'+connected+'</p>'+B('Leave match','wifiLeave','x'),'')
 }else{
  if(r.m.phase==='end')return finish(r);
  r.sync.flush();hold(r);send(r,['hold',r.epoch])
 }
}
function hold(r){
 if(r.stage==='pause'&&r.askQuit)closePop();
 clearTimeout(r.timer);clearTimeout(r.goTimer);r.ui.freeze();
 r.epoch++;r.stage='pause';r.me=r.friend=r.askQuit=false;
 r.sync.reset();cardScreen(r)
}
function finish(r){
 if(!present(r)||!['play','holding'].includes(r.stage))return;
 r.ui.freeze();r.sync.flush();
 if(r.team){r.stage='ending';return}
 const result=[...r.m.score,...r.m.stats.flatMap(row=>stats.map(k=>Math.max(0,Math.round(row[k]||0))))];
 send(r,['done',r.round,result]);complete(r,result)
}
function complete(r,result){
 r.stage='over';r.me=r.friend=r.askQuit=false;r.epoch++;r.result=result;
 if(result[0]!==result[1])r.wins[+(result[1]>result[0])]++;
 cardScreen(r)
}
function ready(){
 const r=room;
 if(!r||!between(r)||r.askQuit||r.lag)return;
 if(r.team&&r.me&&r.friend)return;
 r.me=!r.me;send(r,['ready',r.epoch,r.me]);cardScreen(r);maybeStart(r)
}
Object.assign(handlers,{
 wifi:()=>openLobby(),
 wifiHelp(){if(room?.scan){room.scan();room.scan=null;$('#scanBox')?.classList.remove('scanning')}helpPage()},
 wifiHost(){
  const r=room;if(!r||r.stage!=='start')return;
  r.options=[+$('#wifiPitch').value,+$('#wifiLength').value,$('#wifiWeather').value];
  establish(r,null)
 },
 wifiJoin(){if(!room||room.stage!=='start')return;room.team=1;scanPanel(room,true)},
 wifiScan:()=>scan(room),
 wifiPhoto(){room.scan?.();room.scan=null;$('#scanBox').classList.remove('scanning');$('#wifiPhoto').click()},
 wifiRead:()=>scanPanel(room),
 wifiShow:()=>showCode(room),
 wifiReply:()=>scanPanel(room,true),
 wifiOutput:()=>textPanel(room,false),wifiInput:()=>textPanel(room,true),
 wifiUse:()=>readCode(room,$('#wifiCode').value),
 wifiAllow:()=>establish(room,room.retry,true),
 async wifiCopy(){
  const input=$('#wifiCode');
  input.select();input.setSelectionRange(0,input.value.length);
  try{await navigator.clipboard.writeText(input.value);toast('Code copied')}
  catch{try{if(document.execCommand('copy'))return toast('Code copied')}catch{}toast('Select Copy on the highlighted code')}
 },
 async wifiShare(){try{await navigator.share({text:room.code})}catch(e){if(e.name!=='AbortError')toast('Try Copy code instead')}},
 wifiReady:ready,
 wifiQuit(){
  const r=room;
  if(r.team&&r.me&&r.friend)return;
  if(r.me){r.me=false;send(r,['ready',r.epoch,false])}
  r.askQuit=true;
  pop('Leave match?','<p>This will disconnect both players.</p>'+B('Stay','wifiStay','chevron-left','primary')+B('Leave match','wifiLeave','x'),'wifiStay')
 },
 wifiStay(){room.askQuit=false;closePop();cardScreen(room)},
 wifiLeave:home
});
document.addEventListener('visibilitychange',()=>{
 if(!room)return;
 if(document.hidden){
  if(room.scan){room.scan();room.scan=null;$('#scanBox')?.classList.remove('scanning')}
  if(['play','count'].includes(room.stage))pause(room)
 }
});
window.addEventListener('pagehide',e=>{if(room&&!e.persisted)leave(room)});
})();
