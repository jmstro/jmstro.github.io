/* Two iPads, one simulation. The host receives controls for team 1 only.
   The guest updates the existing renderer's objects, never runs physics or
   restores arbitrary engine state. Packets are arrays on one ordered channel. */
(function(global){
'use strict';
// Both devices must speak the same version. 5: bigger fields, four levels, fingertip saves.
const VERSION=5, STEP=1/60, SAMPLE=2*STEP, TAU=2*Math.PI;
const actions=('switch ball pressure press overlap rush run tackle slide dive shield dummy '+
 'pass through lob cross oneTwo clear throw heelPass backheel inside outside '+
 'shoot chip finesse power slidingShot volley header divingHeader bicycle scissor chest '+
 'skill insideCut outsideCut cut stepover feint roulette rainbow nutmeg dragback heel ballroll '+
 'fake fakePass fakeShot stopgo turn scoop signature call callThrough callOneTwo askCross askShoot').split(' ');
const restarts=['','Corner','Goal kick','Throw-in','Free kick','Indirect kick','Penalty'];
// Append only. A name is sent as its place in the list.
const kinds=[...restarts,...actions,'catch','punch','parry','tip','wide','over'];
const phases=['play','goal','restart','end'];
const eventNames=('kickoff select call run pass completed contact shot slide bounce intercept block save '+
 'post goal skill tackle restart end near overhit').split(' ');
const refs=['selected','selected2','owner','target','ballTouch','last','restartPlayer','assist'];
const options=['x','y','side','aim','curve','height'];
const integer=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max;
const row=(v,n)=>Array.isArray(v)&&v.length===n;
const inList=(n,list)=>integer(n,0,list.length-1);
const ms=v=>Math.round(v*1000);
const q=v=>Math.round((v||0)*512);
const neutral=()=>({x:0,y:0,sprint:false,pressure:false,shield:false});
const axis=x=>Number.isFinite(x)?Math.round(Math.max(-1,Math.min(1,x))*1000):0;
function stick(i){
 return [axis(i?.x),axis(i?.y),+!!i?.sprint+2*!!(i?.press||i?.pressure)+4*!!i?.shield];
}
function validStick(a){
 return row(a,3)&&integer(a[0],-1000,1000)&&integer(a[1],-1000,1000)&&integer(a[2],0,7);
}
function input([x,y,b]){
 return {x:x/1000,y:y/1000,sprint:!!(b&1),pressure:!!(b&2),shield:!!(b&4)};
}

// Same animated properties as a replay, plus dazed for the switch preview.
// Positions and rotations use 1/512 m and 1/512 rad. Sparse fields have a
// presence bit, so standing players cost very little even at 11 a side.
const pose=('x y angle vx vy stride stamina dive diveT jump stretch kick tackle cheer feint calling '+
 'skillCD kickFoot tired moveT moveD shield slide fall receive head leg touchTick signatureT goals saveCelebration windup').split(' ');
const ball='x y z vx vy vz curve spin spinX spinY spinZ dip'.split(' ');
const whole=k=>k==='kickFoot'||k==='goals'||k==='leg';
const goalIndex=pose.indexOf('goals');
const bounds={
 x:[-4,102],y:[-4,67],angle:[-7,7],stride:[-7,7],vx:[-32,32],vy:[-32,32],
 dive:[-1,1],kickFoot:[-1,1],leg:[0,65535],goals:[0,999],skillCD:[0,2]
};
const limits=pose.map(k=>bounds[k]||[0,1]);
function encodePlayer(p){
 const word=Math.max(0,kinds.indexOf(p.move))*8 + +!!p.celebrate + 2*!!p.hands + 4*!!p.out;
 const data=[word,q(p.dazed),0];
 let mask=0;
 for(let j=0;j<pose.length;j++){
  const k=pose[j],v=p[k];
  if(!v)continue;
  const n=whole(k)?v:q(k==='angle'||k==='stride'?v%TAU:v);
  if(n){mask|=1<<j;data.push(n)}
 }
 data[2]=mask>>>0;
 return data;
}
function decodePlayer(a,out){
 if(!Array.isArray(a)||!integer(a[0],0,kinds.length*8-1)||!integer(a[1],0,2048)||!integer(a[2],0,0xffffffff))return false;
 let at=3;
 for(let j=0;j<pose.length;j++){
  const n=(a[2]&(1<<j))?a[at++]:0;
  if(!Number.isInteger(n))return false;
  out[j]=whole(pose[j])?n:n/512;
  if(out[j]<limits[j][0]||out[j]>limits[j][1])return false;
 }
 return at===a.length;
}

function WifiSync(team,m,emit,onEvent){
 const guest=team===1,players=m.players,away=m.teams[1];
 const index=p=>players.indexOf(p);
 const validRef=n=>integer(n,-1,players.length-1);
 const player=n=>players[n]||null;
 let queued=0,steps=0,serial=0,ended=false;
 let remote=neutral(),lastStick=null,idle=0,events=[];
 function event(type,d){
  if(guest||!eventNames.includes(type))return;
  const flags=+!!d.ownGoal+2*!!d.queued+4*!!d.bar+8*!!d.signature+16*(d.type==='shot')+32*!!d.deflected;
  if(events.length>=32)events.shift();
  events.push([eventNames.indexOf(type),d.team??-1,index(d.player),Math.max(0,kinds.indexOf(type==='near'?d.side:d.kind)),
    index(d.from),index(d.target),index(d.assist),flags,q(type==='near'?d.dist:type==='overhit'?d.over:d.speed)]);
 }
 function validEvent(a){
  return row(a,9)&&inList(a[0],eventNames)&&integer(a[1],eventNames[a[0]]==='end'?-1:0,1)&&validRef(a[2])&&inList(a[3],kinds)&&
    validRef(a[4])&&validRef(a[5])&&validRef(a[6])&&integer(a[7],0,63)&&integer(a[8],0,65536);
 }
 function dispatch([type,t,p,kind,from,target,assist,flags,speed]){
  const name=eventNames[type];
  const d={team:t<0?null:t,player:player(p),kind:kinds[kind],from:player(from),target:player(target),
   assist:player(assist),ownGoal:!!(flags&1),queued:!!(flags&2),bar:!!(flags&4),signature:!!(flags&8),deflected:!!(flags&32),
   speed:speed/512,text:''};
  if(name==='near'){d.side=d.kind;d.dist=d.speed}
  if(name==='overhit')d.over=d.speed;
  if(name==='call')d.text=d.kind==='askShoot'?'Shoot!':'Here!';
  if(name==='contact')d.type=flags&16?'shot':'pass';
  if(name==='contact'||name==='bounce')d.ball=m.ball;
  onEvent?.(name,d);
 }
 function sendState(force){
  if(ended)return;
  const {net,wind}=m;
  const stack=m.switchStack[1].filter(s=>m.elapsed-s.time<1.2).map(s=>[s.slot,ms(s.time)]);
  const packet=['s',++serial,ms(m.elapsed),ms(m.time),phases.indexOf(m.phase),...m.score,m.possession,m.next,
    ms(m.wait),restarts.indexOf(m.resetKind),refs.map(k=>index(m[k])),stack,[q(wind.x),q(wind.y)],
    net?[net.team,q(net.y),q(net.z),q(net.force),ms(net.age)]:[],ball.map(k=>q(m.ball[k])),players.map(encodePlayer),events];
  ended=m.phase==='end';
  const droppable=!force&&!ended&&!events.length;
  events=[];
  emit(packet,droppable);
 }

 // Decode to scratch space before touching the live match. Keep the last
 // valid target intact if even the final player in a packet is malformed.
 const buffer=()=>players.map(()=>new Float64Array(pose.length));
 let latest=buffer(),scratch=buffer(),targetBall=[],remaining=0,first=true;
 function blend(dt){
  if(!remaining)return;
  const u=Math.min(1,dt/remaining);
  remaining=Math.max(0,remaining-dt);
  for(let n=0;n<players.length;n++){
   const p=players[n],end=latest[n];
   for(let j=0;j<pose.length;j++){
    const k=pose[j];
    if(u===1||whole(k)){p[k]=end[j];continue}
    const start=p[k]||0;
    let d=end[j]-start;
    if(k==='angle'||k==='stride')d=Math.atan2(Math.sin(d),Math.cos(d));
    p[k]=start+d*u;
   }
  }
  for(let j=0;j<ball.length;j++){
   const k=ball[j],v=targetBall[j]/512;
   m.ball[k]=u===1?v:m.ball[k]+(v-m.ball[k])*u;
  }
 }
 function readState(packet){
  const [,seq,elapsed,time,phase,homeScore,awayScore,possession,next,wait,kind,ids,stack,wind,net,b,poses,notes]=packet;
  if(packet.length!==18||!integer(seq,serial+1,0x7fffffff)||!integer(elapsed,ms(m.elapsed),3600000)||
   !integer(time,ms(m.time),ms(m.duration))||!inList(phase,phases)||!integer(homeScore,0,999)||!integer(awayScore,0,999)||
   (phases[phase]==='end'&&time!==ms(m.duration))||
   !integer(possession,0,1)||!integer(next,0,1)||!integer(wait,-1000,10000)||!inList(kind,restarts)||
   !row(ids,refs.length)||!ids.every(validRef)||player(ids[0])?.team!==0||player(ids[1])?.team!==1||
   !Array.isArray(stack)||stack.length>away.length||!stack.every(s=>row(s,2)&&inList(s[0],away)&&integer(s[1],0,elapsed))||
   !row(wind,2)||!wind.every(v=>integer(v,-4096,4096))||
   !(row(net,0)||row(net,5)&&integer(net[0],0,1)&&integer(net[1],0,q(67))&&integer(net[2],0,4096)&&integer(net[3],0,512)&&integer(net[4],0,10000))||
   !row(b,ball.length)||!b.every(v=>integer(v,-1048576,1048576))||
   !integer(b[0],q(-4),q(102))||!integer(b[1],q(-4),q(67))||!integer(b[2],0,q(32))||
   !row(poses,players.length)||!Array.isArray(notes)||notes.length>32||!notes.every(validEvent))return false;
  for(let n=0;n<players.length;n++)if(!decodePlayer(poses[n],scratch[n]))return false;
  const snap=first||m.phase!==phases[phase]||elapsed-ms(m.elapsed)>120;
  first=false;serial=seq;
  m.elapsed=elapsed/1000;m.time=time/1000;m.phase=phases[phase];
  m.score[0]=homeScore;m.score[1]=awayScore;m.possession=possession;m.next=next;
  m.wait=wait/1000;m.resetKind=restarts[kind];
  for(let j=0;j<refs.length;j++)m[refs[j]]=player(ids[j]);
  m.switchStack[1]=stack.map(([slot,time])=>({slot,time:time/1000}));
  m.wind.x=wind[0]/512;m.wind.y=wind[1]/512;
  m.net=net.length?{team:net[0],y:net[1]/512,z:net[2]/512,force:net[3]/512,age:net[4]/1000}:null;
  [latest,scratch]=[scratch,latest];targetBall=b;
  for(let n=0;n<players.length;n++){
   const p=players[n],[word,dazed]=poses[n];
   p.move=kinds[word>>3];p.celebrate=!!(word&1);p.hands=!!(word&2);p.out=!!(word&4);
   p.dazed=dazed/512;p.goals=latest[n][goalIndex];
  }
  remaining=SAMPLE;
  ended=m.phase==='end';
  if(snap||ended)blend(SAMPLE);
  for(const note of notes)dispatch(note);
  return true;
 }

 function action(kind,power=.6,opts={}){
  if(ended||!actions.includes(kind)||m.phase!=='play')return false;
  if(!guest)return m.action(kind,power,opts,0);
  const target=away.indexOf(opts.target);
  if(opts.target!=null&&target===-1)return false;
  // Preserve the aim that was visible at release, even if a newer stick
  // sample would arrive before the host's next simulation step.
  const values=options.map(k=>Number.isFinite(opts[k])?axis(opts[k]):null);
  emit(['a',actions.indexOf(kind),Math.max(0,axis(power)),target,values,stick(m.input2)]);
  return true;
 }
 function select(p){
  if(ended||m.phase!=='play'||!m.teams[team].includes(p)||p.out)return false;
  if(!guest)return m.select(p,0);
  emit(['p',away.indexOf(p)]);
  return true;
 }
 function receive(a){
  if(ended||!Array.isArray(a))return false;
  if(guest)return a[0]==='s'&&readState(a);
  if(a[0]==='i'&&row(a,2)&&validStick(a[1])){
   remote=input(a[1]);idle=0;
   return true;
  }
  if(m.phase!=='play')return false;
  if(a[0]==='p'&&row(a,2)&&inList(a[1],away))return m.select(away[a[1]],1);
  if(a[0]!=='a'||!row(a,6)||!inList(a[1],actions)||!integer(a[2],0,1000)||!integer(a[3],-1,away.length-1)||
     !row(a[4],options.length)||!a[4].every(v=>v===null||integer(v,-1000,1000))||!validStick(a[5]))return false;
  const opts={};
  if(a[3]>=0)opts.target=away[a[3]];
  a[4].forEach((v,j)=>{if(v!==null)opts[options[j]]=v/1000});
  m.input2=remote=input(a[5]);idle=0;
  return m.action(actions[a[1]],a[2]/1000,opts,1);
 }
 function advance(elapsed,i){
  if(ended||!Number.isFinite(elapsed)||elapsed<0)return;
  const dt=Math.min(.15,elapsed);
  idle+=dt;
  if(guest){
   blend(dt);
   const sample=stick(i);
   m.input2=input(sample);
   if(!lastStick||sample.some((v,j)=>v!==lastStick[j])||idle>=.1){
    lastStick=sample;idle=0;
    emit(['i',sample],true);
   }
   return;
  }
  if(idle>.35)remote=neutral();
  queued+=dt;
  while(queued+1e-9>=STEP&&m.phase!=='end'){
   m.step(STEP,i,remote);queued-=STEP;steps++;
  }
  if(steps>=2||m.phase==='end'){
   steps%=2;sendState(false);
  }
 }
 function reset(){
  if(guest)blend(SAMPLE);
  queued=steps=idle=0;first=true;lastStick=null;
  m.input=neutral();m.input2=remote=neutral();
 }
 function flush(){
  if(guest)blend(SAMPLE);
  else sendState(true);
 }
 return {advance,action,select,event,receive,reset,flush};
}
WifiSync.version=VERSION;
global.WifiSync=WifiSync;
})(typeof window==='undefined'?globalThis:window);
