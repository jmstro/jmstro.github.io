(() => {
'use strict';
const $ = selector => document.querySelector(selector);
const canvas = $('#game'), g = canvas.getContext('2d'), main = $('main'), hud = $('#hud'),
      tools = $('#tools'), overlay = $('#overlay'), art = window.Art;
const names = ['Peach', 'Blue', 'Plum', 'Lime'], colors = ['#ff997b','#8cdcff','#d5aeff','#b3ee81'];
const paths = {
  room:'M12 5v14M5 12h14',
  join:'M14 4h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5M3 12h13M10 6l6 6-6 6',
  play:'M7 4l13 8-13 8Z',
  sound:'M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6M19 5q7 7 0 14',
  mute:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6M22 9l-6 6',
  menu:'M4 6h16M4 12h16M4 18h16',
  pause:'M8 5v14M16 5v14',
  gear:'M4 7h5m5 0h6M4 17h8m5 0h3M9 7a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M12 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0',
  clock:'M12 6v6l4 2M12 2a10 10 0 1 0 .01 0',
  redo:'M4 4v7h7M4 11a8 8 0 1 1 2 7',
  back:'M19 12H5m6-6-6 6 6 6',
  crown:'M3 6l5 5 4-7 4 7 5-5-2 12H5zM6 21h12',
  person:'M12 3a4 4 0 1 0 .01 0M4 21v-2a8 6 0 0 1 16 0v2z',
  check:'M4 12l5 5 11-11'
};
const icon = k => '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="'+(k==='play'||k==='crown'?'currentColor':'none')+'"/></svg>';
const btn = (act, label, cls='', svg='') => '<button type="button" class="'+cls+'" data-do="'+act+'">'+(svg?icon(svg):'')+label+'</button>';
const tool = (act, label, svg) => '<button type="button" class="tool" data-do="'+act+'" aria-label="'+label+'">'+icon(svg)+'</button>';
const back = (label='Back home') => btn('exit',label,'plain','back');
const sheets = (content,wide=false) => '<section class="sheet'+(wide?' wide':'')+'">'+content+'</section>';
const page = (content,wide=false) => {
  document.body.classList.add('panel');
  main.innerHTML = sheets(content, wide);
  hud.replaceChildren(); tools.replaceChildren();
  staticDirty=true;
  const heading=main.querySelector('h2,.cap');
  if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
};
function storage(key, value, tab=false) {
  try {
    const store = tab ? sessionStorage : localStorage;
    const k = 'snack2.'+key;
    if(value===undefined) return JSON.parse(store.getItem(k));
    if(value===null) store.removeItem(k); else store.setItem(k,JSON.stringify(value));
  } catch {}
}
let sound = storage('sound') ?? true, still = storage('still') ?? matchMedia('(prefers-reduced-motion: reduce)').matches;
document.body.classList.toggle('still',still);
let audio;
function unlock(){
  if(!sound) return;
  try { audio ??= new (window.AudioContext||window.webkitAudioContext)(); if(audio.state==='suspended') audio.resume().catch(()=>{}); } catch {}
}
document.addEventListener('pointerdown',unlock,{capture:true});
document.addEventListener('keydown',unlock);
function fx(type){
  if(!sound||!audio||document.hidden) return;
  const tones={
    tap:[390,640,.08], bite:[510,940,.11], star:[780,1760,.22],
    ice:[290,70,.31], ready:[440,360,.09], go:[600,1200,.22], done:[420,130,.32],
    cheer:[550,1580,.35], miss:[200,150,.09]
  };
  const [from,to,duration]=tones[type],t=audio.currentTime;
  const o=audio.createOscillator(),v=audio.createGain();
  o.type=type==='ice'?'triangle':'sine';o.connect(v);v.connect(audio.destination);
  o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(to,t+duration);
  v.gain.setValueAtTime(.001,t);v.gain.linearRampToValueAtTime(.075,t+.009);
  v.gain.exponentialRampToValueAtTime(.001,t+duration);o.start(t);o.stop(t+duration+.01);
}
let toastTimer;
function message(text,ms=2450) {
  $('#toast').textContent=text; clearTimeout(toastTimer);
  if(ms) toastTimer=setTimeout(()=>$('#toast').textContent='',ms);
}
let safeBottom=0,roundSeed=0,W,H,U,top=72,staticDirty=true,mode='',session=0,room=null,key='',solo=false,easy=false,
    offset=0,pollTimer,online=true,loading=false,pausedAt=0,lastClock='',
    targets=[],pops=[],sparks=[],pending=new Set(),eatenBugs=new Set(),lock=0,
    streak=0,peak=0,streakAt=0,goalMet=false,finalMark='',finished=false,lastFrame=0;
function resize(){
  safeBottom=parseFloat(getComputedStyle(document.body).paddingBottom)||0;W=canvas.clientWidth;H=canvas.clientHeight;U=Math.min(W,H);
  const ratio=Math.min(2,devicePixelRatio||1,Math.sqrt(3800000/(W*H)));
  canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio);
  g.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  top=Math.max(62,hud.offsetHeight);staticDirty=true;targets=[];
}
window.addEventListener('resize',resize);
window.visualViewport?.addEventListener('resize',resize);
const logo = '<h1 aria-label="Snack Stampede"><svg xmlns="http://www.w3.org/2000/svg" class="logo" aria-hidden="true" viewBox="0 0 740 285">'+
  '<defs><linearGradient id="gold" x2="0" y2="1"><stop stop-color="#fff492"/><stop offset=".52" stop-color="#ffdf3b"/><stop offset="1" stop-color="#ffae18"/></linearGradient>'+
  '<path id="star" d="M0-29Q4-6 20 0Q4 5 0 29Q-5 5-20 0Q-4-5 0-29Z" stroke="#3e2336" stroke-width="5" fill="#fffad4" stroke-linejoin="round"/></defs>'+
  '<use href="#star" x="90" y="115"/><use href="#star" x="650" y="75"/>'+
  '<g font-family="Arial Rounded MT Bold,ui-rounded,system-ui,sans-serif" font-weight="1000" letter-spacing="-4" text-anchor="middle" stroke-linejoin="round" stroke="#3d1d35">'+
  [['SNACK',130,164,485,'url(#gold)'],['STAMPEDE',244,118,668,'#fff9dd']].map(([word,y,fs,len,color])=>
    [[14,26,'#3d1d35','#3d1d35'],[7,11,'#ff6842','#ff6842'],[0,11,'#3d1d35',color]].map(([dy,sw,stroke,fill])=>
    '<text x="370" y="'+(y+dy)+'" font-size="'+fs+'" textLength="'+len+'" lengthAdjust="spacingAndGlyphs" stroke="'+stroke+'" stroke-width="'+sw+'" fill="'+fill+'" paint-order="stroke fill">'+word+'</text>').join('')).join('')+
  '</g></svg></h1>';
function soundBtn(){return tool('sound',sound?'Mute sound':'Turn on sound',sound?'sound':'mute')}
function home(){
  ++session;clearTimeout(pollTimer);loading=false;room=null;solo=false;mode='home';online=true;pausedAt=0;
  storage('seat',null,true);storage('peak',null,true);message('');main.innerHTML=logo+
    '<div class="home-actions"><div class="pair">'+btn('make','Create room','','room')+btn('join','Join room','mint','join')+'</div>'+
    btn('solo','Play solo','white solo','play')+'</div>';
  if(location.protocol==='file:') $('.pair').replaceChildren();
  document.body.classList.remove('panel');
  hud.replaceChildren();overlay.replaceChildren();staticDirty=true;
  tools.innerHTML='<button class="tool help" aria-label="How to play" data-do="help">?</button>'+soundBtn()+tool('settings','Settings','gear');
}
function prefs(){
  return [['sound','Sound effects',sound],['motion','Less motion',still]].map(([act,name,on])=>
    '<button class="pref" data-do="'+act+'" aria-pressed="'+on+'">'+name+'<b>'+(on?'On':'Off')+'</b></button>').join('');
}
function settings(){
  mode='settings';page('<h2>Settings</h2><div class="prefs">'+prefs()+'</div><p class="sub">Less motion turns off bouncing and confetti. Snacks still run.</p>'+btn('exit','Done','cta','check'));
}
function rules(){
  return '<div class="rules">'+[[0,'Tap','+1 point'],[3,'Catch','+5 points'],[6,'Avoid','Brief freeze']].map(([id,title,meaning])=>
    '<div class="rule"><canvas data-kind="'+id+'" aria-label="'+({0:'Snack',3:'Gold star',6:'Purple bug'})[id]+'" role="img" width="200" height="190"></canvas><strong>'+title+'</strong><span>'+meaning+'</span></div>').join('')+'</div>';
}
function illustrations(){
  document.querySelectorAll('[data-kind]').forEach(c=>art.snack(c.getContext('2d'),100,98,138,+c.dataset.kind,0,1,true));
}
function help(){
  mode='help';
  page('<h2>How to play</h2><p>Tap as many snacks as you can in 45 seconds. The first player to catch a snack gets the points!</p>'+rules()+
    '<p>Tap snacks close together to grow a streak. See who scores most and try to reach 100 points together.</p>'+
    '<p class="sub">Choose Create room on one iPad. On the others, choose Join room and enter the five digits. The host starts when everyone is in.</p>'+btn('exit','Got it','cta','check'));
  illustrations();
}
// The game has its own number pad. iPads don't always open theirs for a box the game picked.
let digits='';
function join(code=''){
  digits=code;mode='join';
  page('<div class="joiner"><div><h2>Join a room</h2><p class="sub">Tap the five numbers on the host’s screen</p><div class="roomcode entry" role="status"></div><div class="error" role="alert"></div></div>'+
    '<div class="pad">'+[1,2,3,4,5,6,7,8,9].map(n=>btn('digit',n,'white key')).join('')+
      '<button type="button" class="white key" data-do="erase" aria-label="Delete last number">'+icon('back')+'</button>'+btn('digit',0,'white key')+
      '<button type="button" class="mint key" data-do="enter" aria-label="Join room">'+icon('check')+'</button></div></div>'+back(),true);
  showCode();
}
function showCode(){
  const box=$('.entry');
  box.setAttribute('aria-label',digits?'Code so far: '+digits.split('').join(' '):'No numbers yet');
  box.innerHTML=[0,1,2,3,4].map(i=>'<span class="'+(i<digits.length?'':i===digits.length?'blank next':'blank')+'">'+(digits[i]??'')+'</span>').join('');
  $('[data-do=enter]').disabled=digits.length<5;
}
function press(n){
  // After a wrong code, the first number starts a new one.
  if(digits.length>=5){if(!$('.error').textContent)return;digits=''}
  digits+=n;$('.error').textContent='';showCode();
}
function erase(){digits=digits.slice(0,-1);$('.error').textContent='';showCode()}
function submitCode(){if(digits.length===5)enter('join',digits)}
function practice(){
  solo=true;easy=storage('easy')??false;offset=0;
  room={me:0,host:0,start:0,hits:{},active:[0],roster:[0]};
  lobby();
}
function lobby(){
  mode='lobby';finalMark='';overlay.replaceChildren();
  page((solo?'<h2>Solo sprint</h2><div class="choice">'+['Relaxed','Classic'].map((t,i)=>
      '<button data-do="'+(i?'normal':'easy')+'" aria-pressed="'+(easy===!i)+'">'+t+'</button>').join('')+'</div><p class="sub" id="speed"></p>':
      '<div class="cap">Room code</div><div class="roomcode" role="img" aria-label="Room code '+room.code.split('').join(' ')+'">'+room.code.split('').map(n=>'<span>'+n+'</span>').join('')+'</div>'+
      '<p class="sub">Friends tap Join room and enter these digits.</p><div class="slots" aria-live="polite"></div>')+
      rules()+'<p class="sub">'+(solo?'Beat your best in 45 seconds.':'45 seconds · First tap wins each snack.<br>Score 100 points together!')+'</p>'+
      '<div id="start"></div>'+back(solo?'Back home':'Leave room'),true);
  illustrations();updateLobby();
}
function startButton(rematch=false){
  if(!solo&&room.active.length<2)return '<div class="wait" role="status">Waiting for a friend…</div>';
  return room.host===room.me ? btn('start',rematch?'Play again':'Start round','cta',rematch?'redo':'play') :
    '<div class="wait" role="status">Waiting for '+names[room.host]+' to start…</div>';
}
function updateLobby(){
  if(solo){
    const best=storage(easy?'bestEasy':'best')||0;
    $('#speed').textContent=(easy?'Slower snacks · Goal 30':'Full speed · Goal 50')+' · Best '+best;
    $('[data-do=normal]').setAttribute('aria-pressed',!easy);$('[data-do=easy]').setAttribute('aria-pressed',easy);
  } else {
    const html=names.map((name,i)=>room.active.includes(i)?
      '<div class="slot" style="--p:'+colors[i]+'">'+icon(room.host===i?'crown':'person')+name+'<small>'+(i===room.me?(i===room.host?'You • Host':'You'):room.host===i?'Host':'Ready')+'</small></div>':
      '<div class="slot empty">'+icon('room')+'Open</div>').join('');
    setIfChanged($('.slots'),html);
  }
  setIfChanged($('#start'),startButton());
}
function setIfChanged(node,html){
  if(node.dataset.mark===html)return;
  node.dataset.mark=html;node.innerHTML=html;
}
// Use a per-tab random seat key. LAN addresses served over HTTP lack randomUUID.
function uuid(){
  if(crypto.randomUUID) return crypto.randomUUID();
  const bytes=crypto.getRandomValues(new Uint8Array(16));
  bytes[6]=(bytes[6]&15)|64; bytes[8]=(bytes[8]&63)|128;
  return [...bytes].map((n,i)=>([4,6,8,10].includes(i)?'-':'')+n.toString(16).padStart(2,'0')).join('');
}
const stamp=()=>Date.now()+offset;
const post=body=>askRoom(body);
function leave(){
  if(key&&!solo) post({op:'leave',key}).catch(()=>{});
  home();
}
let lastGood=0;
async function send(op,id,code=room?.code){
  const token=session, before=Date.now(), body={op,id,code,key,start:room?.start};
  try{
    const data=await post(body);
    if(token!==session){
      if((op==='make'||op==='join')&&data.code)post({op:'leave',key:body.key,code:data.code}).catch(()=>{});
      return false;
    }
    if(data.error){
      if(!room&&op==='join'){join(code);$('.error').textContent=data.error}
      else if(!room||data.error.includes('closed')){home();message(data.error)}
      else message(data.error);
      return false;
    }
    if(room&&(data.rev<room.rev||(data.rev===room.rev&&data.now<room.now)))return true;
    // The room keeps its own time (room.js works out the difference). Ease into small corrections.
    const after=Date.now(), diff=data.now-after;
    if(!room||Math.abs(diff-offset)>400)offset=diff;else offset+=.16*(diff-offset);
    lastGood=after;
    if(!online){message('Back online!');online=true}
    const old=room;room=data;
    if(!old) storage('seat',{key,code:room.code},true);
    if(old&&old.host!==room.host&&room.host===room.me)message('You’re the host now!');
    if(!data.start){
      if(mode!=='lobby')lobby();else updateLobby();
    }else if(old?.start!==data.start)launch();
    else if(mode==='end')results();
    return true;
  }catch{
    if(token!==session)return false;
    if(!room){
      if(op==='join'){join(code);$('.error').textContent='Check Wi-Fi and try again.'}
      else if(op==='sync'){mode='restore';page('<h2>Lost connection</h2><p>Check Wi-Fi to get back into your room.</p>'+btn('retry','Reconnect','cta','redo')+'<br>'+back())}
      else {home();message('Check Wi-Fi and try again.')}
    }else if(before>=lastGood){
      online=false;message('Reconnecting…',0);
    }
    return false;
  }
}
async function enter(op,code='',restoreKey=''){
  if(loading)return;
  if(location.protocol==='file:'){message('Open the hosted game or local server to play together.');return}
  const token=++session;
  easy=false;key=restoreKey||uuid();loading=true;offset=0;online=true;
  mode='connecting';
  page('<h2>'+(op==='sync'?'Rejoining…':'Connecting…')+'</h2>'+back('Cancel'));
  const ok=await send(op,undefined,code);
  if(token!==session)return;
  loading=false;
  if(ok)poll(token);
}
function poll(token){
  clearTimeout(pollTimer);
  if(token!==session||!room||solo)return;
  const delay=document.hidden?4000:!online?1100:mode==='play'?90:500;
  pollTimer=setTimeout(async()=>{
    if(token!==session)return;
    await send('sync');
    if(token===session)poll(token);
  },delay);
}
function restore(){
  const seat=storage('seat',undefined,true);
  if(seat&&/^\d{5}$/.test(seat.code)&&typeof seat.key==='string'&&location.protocol!=='file:')enter('sync',seat.code,seat.key);
  else home();
}
async function begin(){
  if(loading||!room||room.host!==room.me||(!solo&&room.active.length<2))return;
  if(solo){
    room.start=Date.now()+3000;room.hits={};launch();
  }else{
    loading=true;const token=session;
    const button=$('[data-do=start]');if(button)button.disabled=true;
    await send('start');
    if(token===session){loading=false;if(button)button.disabled=false}
  }
}
const kind=i=>i%7===6?6:i%13===8?3:i%3;
const points=i=>kind(i)===3?5:1;
function scores(){
  const values=[0,0,0,0];
  for(const [id,player] of Object.entries(room.hits))values[player]+=points(+id);
  return values;
}
const goal=()=>room.roster.length>1?100:solo&&easy?30:50;
const track=()=>'<div class="track"><i></i></div>';
function meter(node,total){
  const target=goal(),complete=total>=target;
  node.querySelector('span').textContent=(complete?'★ ':room.roster.length>1?'Team ':'Goal ')+total+' / '+target;
  node.querySelector('i').style.width=Math.min(100,total/target*100)+'%';
  node.querySelector('.track').classList.toggle('won',complete);
}
function launch(){
  hud.inert=false;roundSeed=room.start;mode='play';main.replaceChildren();tools.replaceChildren();overlay.replaceChildren();
  document.body.classList.remove('panel');
  pending=new Set();eatenBugs=new Set();targets=[];sparks=[];pops=[];lock=0;streak=0;peak=0;pausedAt=0;
  const record = storage('peak',undefined,true);
  if(!solo && record?.round===roundSeed && record?.code===room.code && Number.isInteger(record.peak))peak=record.peak;
  lastClock='';goalMet=false;finished=false;finalMark='';staticDirty=true;
  hud.innerHTML='<div class="clock">'+icon('clock')+'<span></span></div>'+
    '<div class="scores">'+room.roster.map(i=>'<div class="score '+(room.me===i?'mine':'')+'" style="--p:'+colors[i]+'"><small>'+(i===room.me?'You':names[i])+'</small><strong id="score'+i+'">0</strong></div>').join('')+
    '</div><div class="goal"><span></span>'+track()+'</div>'+tool('menu',solo?'Pause game':'Game menu',solo?'pause':'menu');
  top=hud.offsetHeight;updateHud(45);
}
function updateHud(sec){
  const key=sec+'/'+(solo?Object.keys(room.hits).length:room.rev);
  if(hud.dataset.clock===key&&$('.clock span').textContent)return;
  hud.dataset.clock=key;
  const s=scores(),sum=s.reduce((a,b)=>a+b);
  const marker=sec+'/'+s.join(',');
  if(hud.dataset.mark===marker&&$('.clock span').textContent)return;
  hud.dataset.mark=marker;
  $('.clock span').textContent=sec+'s';$('.clock').classList.toggle('urgent',sec<=5);
  for(const i of room.roster)$('#score'+i).textContent=s[i];
  meter($('.goal'),sum);
  if(!goalMet&&sum>=goal()){
    goalMet=true;fx('cheer');burst(W/2,top+50,performance.now(),32);
    message(room.roster.length>1?'Team goal reached!':'Goal reached!',1400);
  }
}
function menu(){
  if(mode!=='play'||overlay.firstChild)return;
  if(solo)pausedAt=Date.now();
  hud.inert=true;
  overlay.innerHTML=sheets('<h2>'+(solo?'Paused':'Room '+room.code)+'</h2>'+
    (solo?'':'<p class="sub">The round keeps going for everyone.</p>')+
    '<div class="prefs">'+prefs()+'</div>'+btn('resume','Keep playing','cta','play')+'<br>'+back(solo?'End round':'Leave room'));
  $('[data-do=resume]').focus();
}
function resume(){
  if(pausedAt){room.start+=Date.now()-pausedAt;pausedAt=0}
  hud.inert=false;overlay.replaceChildren();targets=[];
}
function results(){
  const s=scores(),total=s.reduce((a,b)=>a+b),ranked=room.roster.slice().sort((a,b)=>s[b]-s[a]);
  const mark=JSON.stringify([s,room.start,room.host,room.active]);
  if(mark===finalMark)return;
  finalMark=mark;
  const bestKey=easy?'bestEasy':'best',best=storage(bestKey)||0;
  const winners=ranked.filter(i=>s[i]===s[ranked[0]]);
  const title=solo?(s[0]>best?'New best!':s[0]>=goal()?'Goal reached!':'Time’s up!'):
    ranked.length===1?'Time’s up!':winners.length>1?'It’s a tie!':winners[0]===room.me?'You win!':names[winners[0]]+' wins!';
  if(solo&&s[0]>best)storage(bestKey,s[0]);
  if(mode!=='end')fx(total>=goal()?'cheer':'done');
  mode='end';targets=[];overlay.replaceChildren();message('');
  const caught=Object.keys(room.hits).filter(i=>room.hits[i]===room.me);
  page('<p class="cap">'+(solo?(easy?'Relaxed':'Classic')+' • Best '+Math.max(best,s[0]):'Room '+room.code)+'</p><h2>'+title+'</h2>'+
    ranked.map(i=>'<div class="result" style="--p:'+colors[i]+'">'+icon(winners.includes(i)?'crown':'person')+names[i]+(i===room.me?' (you)':!room.active.includes(i)?' (left)':'')+'<b>'+s[i]+' pts</b></div>').join('')+
    '<div class="endGoal"><span></span>'+track()+'</div>'+
    '<div class="totals"><span><b>'+caught.filter(i=>kind(+i)!==3).length+'</b>Your snacks</span><span><b>'+caught.filter(i=>kind(+i)===3).length+'</b>Your stars</span><span><b>'+peak+'</b>Best streak</span></div>'+
    startButton(true)+'<br>'+back(solo?'Back home':'Leave room'));
  meter($('.endGoal'),total);
}
function onAction(e){
  const b=e.target.closest('button[data-do]');if(!b||b.disabled)return;
  const act=b.dataset.do;
  if(act!=='sound')fx('tap');
  switch(act){
    case 'exit':leave();break;
    case 'settings':settings();break;
    case 'help':help();break;
    case 'make':enter('make');break;
    case 'join':join();break;
    case 'digit':press(b.textContent);break;
    case 'erase':erase();break;
    case 'enter':submitCode();break;
    case 'solo':practice();break;
    case 'start':begin();break;
    case 'retry':restore();break;
    case 'easy':case 'normal':easy=act==='easy';storage('easy',easy);updateLobby();break;
    case 'menu':menu();break;
    case 'resume':resume();break;
    case 'sound':
      sound=!sound;storage('sound',sound);unlock();fx('tap');
      if(mode==='home')b.outerHTML=soundBtn();else $('.prefs').innerHTML=prefs();
      break;
    case 'motion':
      still=!still;storage('still',still);document.body.classList.toggle('still',still);
      $('.prefs').innerHTML=prefs();staticDirty=true;break;
  }
}
document.addEventListener('click',onAction);
document.addEventListener('keydown',e=>{
  if(mode==='join'&&!e.metaKey&&!e.ctrlKey&&!e.altKey){
    if(/^[0-9]$/.test(e.key)){press(e.key);return}
    if(e.key==='Backspace'){erase();return}
    if(e.key==='Enter'&&digits.length===5&&!e.target.closest('[data-do=exit]')){e.preventDefault();submitCode();return}
  }
  if(e.key==='Escape'){
    if(mode==='play')overlay.firstChild?resume():menu();
    else if(['help','settings','join'].includes(mode))home();
  }
});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){if(solo&&mode==='play')menu();return}
  staticDirty=true;
  if(room&&!solo){const token=session;clearTimeout(pollTimer);send('sync').then(()=>{if(token===session)poll(token)})}
});
function label(text,x,y,size,color='#fff8d8'){
  g.save();g.lineJoin='round';g.textAlign='center';g.textBaseline='middle';
  g.font='1000 '+size+'px ui-rounded,system-ui,sans-serif';
  g.strokeStyle='#382038';g.lineWidth=Math.max(4,size*.155);
  g.strokeText(text,x,y+size*.055);
  g.strokeText(text,x,y);g.fillStyle=color;g.fillText(text,x,y);g.restore();
}
function burst(x,y,t,n){
  if(still)return;
  for(let j=0;j<n;j++){
    const angle=j*Math.PI*2/n, speed=1+Math.random();
    sparks.push({x,y,t,dx:Math.cos(angle)*speed,dy:Math.sin(angle)*speed-.45,color:['#fff7dc','#ffb500','#ff685a','#23c9b7'][j%4]});
  }
}
function effects(t,size){
  sparks=sparks.filter(p=>t-p.t<490);
  for(const p of sparks){
    const f=(t-p.t)/490;
    g.save();g.translate(p.x+size*f*p.dx,p.y+size*f*(p.dy+f));g.rotate(f*8);
    g.globalAlpha=1-f*f;g.fillStyle=p.color;g.fillRect(-3,-6,6,12);g.restore();
  }
  pops=pops.filter(p=>t-p.t<610);
  for(const p of pops){
    const f=(t-p.t)/610;
    const font=Math.max(19,Math.min(size*.37,44));
    const x=Math.max(font*1.6,Math.min(W-font*1.6,p.x));
    label(p.text,x,Math.max(top+font,p.y-(still?0:f*size*.69)),font,p.color);
  }
  if(t<lock){
    g.fillStyle='#478dec52';g.fillRect(0,top,W,H-top);
    label('Frozen!',W/2,H*.53,U*.099,'#bdf7ff');
    g.fillStyle='#fff';g.fillRect(W/2-U*.17,H*.53+U*.08,U*.34*(lock-t)/900,8);
  }
}
function currentTime(){return (pausedAt||stamp())-room.start}
function frame(t){
  requestAnimationFrame(frame);
  const play=mode==='play';
  if(!W||!H||document.hidden)return;
  if(!staticDirty&&(!play&&(mode!=='home'||still)||pausedAt||t-lastFrame<(play?12:30)))return;
  lastFrame=t;staticDirty=false;
  art.kitchen(g,W,H-(play?safeBottom:0),t,play,still,top,5);if(play&&safeBottom){g.fillStyle="#7cdacb";g.fillRect(0,H-safeBottom,W,safeBottom)}
  if(!play){
    if(mode==='home'){
      const scale=Math.min(W*.272,H*.201);
      for(const j of [-1,1,0]){
        const x=W*.5+j*scale*1.04, size=scale*(j?.82:1.04);
        art.snack(g,x,H*.607-size*.47,size,j===0?0:j<0?1:2,t/122+j*2,-j||1,still);
      }
    }
    return;
  }
  const elapsed=currentTime(), sec=Math.max(0,Math.min(45,Math.ceil((45000-elapsed)/1000)));
  updateHud(sec);
  targets=[];
  if(elapsed>=45000){
    if(solo||room.now>=room.start+46000){results();return}
    label(online?'Time!':'Reconnecting…',W/2,H*.5,U*(online?.14:.082));
    if(!finished){finished=true;send('sync')}
    return;
  }
  if(elapsed<0){
    const n=Math.min(3,Math.ceil(-elapsed/1000));
    if(n!==lastClock){lastClock=n;fx('ready')}
    label(n,W/2,H*.49,U*.25,'#ffdf54');
    label('Get ready!',W/2,H*.7,U*.062);return;
  }
  if(lastClock!=='go'){lastClock='go';fx('go')}
  const relaxed=solo&&easy, step=relaxed?420:250, life=relaxed?5100:3500;
  const dy=(H-top-safeBottom)/5, size=Math.min(dy*.79,W/5.4,155);
  const seed=roundSeed;
  // Five spaced lanes. Every fifth snack is in the same lane with the
  // same direction. No incoming snack can sit on top of a hidden bug.
  for(let i=Math.max(0,Math.ceil((elapsed-life)/step));i<=elapsed/step;i++){
    if(i in room.hits||pending.has(i)||eatenBugs.has(i))continue;
    const f=(elapsed-i*step)/life,lane=(i*3+Math.floor(seed/10))%5;
    const dir=(lane+seed)%2?-1:1;
    const x=(dir>0?f:1-f)*(W+size)-size/2;
    const y=top+(lane+.5)*dy+(still?0:.026*size*Math.sin(f*10));
    targets.push({i,x,y,size});
    art.snack(g,x,y,size,kind(i),t/85+i,dir,still);
  }
  if(elapsed<450)label('GO!',W/2,H*.52,U*.135,'#fff069');
  effects(t,size);
}
canvas.addEventListener('pointerdown',async e=>{
  if(mode!=='play'||overlay.firstChild||pausedAt||e.button>0||currentTime()<0||currentTime()>=45000)return;
  const t=performance.now();if(t<lock)return;
  let match=null,distance=Infinity;
  for(const p of targets){
    if(p.i in room.hits||pending.has(p.i)||eatenBugs.has(p.i))continue;
    const d=Math.hypot(p.x-e.clientX,p.y-e.clientY);
    if(d<Math.max(23,p.size*.61)&&d<distance){match=p;distance=d}
  }
  if(!match)return;
  const {x,y,i}=match,round=room.start,token=session;
  if(kind(i)===6){
    eatenBugs.add(i);lock=t+900;streak=0;fx('ice');return;
  }
  pending.add(i);
  burst(x,y,t,kind(i)===3?16:7);
  if(solo)room.hits[i]=room.me;
  else await send('hit',i);
  if(session!==token||room?.start!==round||mode!=='play')return;
  pending.delete(i);
  const now=performance.now(),owner=room.hits[i];
  if(owner===room.me){
    streak=t-streakAt<1650?streak+1:1;streakAt=Math.max(t,streakAt);if(streak>peak){
      peak=streak;
      if(!solo)storage('peak',{peak,round:roundSeed,code:room.code},true);
    }
    const star=kind(i)===3;
    fx(star?'star':'bite');
    pops.push({x,y,t:now,text:'+'+points(i),color:star?'#ffdd2d':'#fffcda'});
    if(streak%5===0)message(streak+' in a row!',850);
  }else if(owner!==undefined){
    pops.push({x,y,t:now,text:names[owner],color:colors[owner]});
    fx('miss');
  }
});
resize();restore();requestAnimationFrame(frame);
})();
