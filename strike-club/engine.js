/* Strike Club football simulation. Metres, seconds and radians. The simulation
   uses a fixed left/right attacking direction, regardless of camera angle. */
(function(global){
'use strict';
const SP=global.SCPitch,clock=SP.timing,G=9.81,PI=Math.PI,TAU=2*PI;
// The field of the match in hand. Every public call starts with use(this.pitch), so two
// matches on different fields can share the page. K and J stretch lengths and widths, S spaces between teammates.
let P,L,W,C,X0,K,J,S,BOX,BOXW,SIX,SPOT;
function use(p){
 if(p===P)return;
 P=p;L=p.L;W=p.W;C=p.cy;X0=p.cx;K=L/60;J=W/38;S=1+(K-1)*.55;BOX=p.box.d;BOXW=p.box.w*.5;SIX=p.six.d;SPOT=p.spot;
}
use(SP.base);
const {hypot,abs,min,max,cos,sin,atan2,sqrt,exp}=Math;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const n01=v=>clamp(v,0,1);
const dist=(a,b)=>hypot(a.x-b.x,a.y-b.y);
const world=(t,x)=>t?L-x:x,dir=t=>t?-1:1,forward=p=>world(p.team,p.x);
const angle=(x,y)=>atan2(sin(x-y),cos(x-y));
const inBox=(p,m=0)=>forward(p)<BOX+m&&abs(p.y-C)<BOXW+m;
const round=v=>Math.round(v*100)/100;
const nearOwn=u=>n01(1-u/(L*.42)),tempo=(pressure,ahead)=>pressure<4?1:ahead>5?.94:.86;
const rating=(p,k,f='ovr')=>n01((p?.[k]??p?.[f]??p?.ovr??70)*.01);
const stats=()=>({goals:0,shots:0,onTarget:0,passes:0,completed:0,saves:0,tackles:0,assists:0,interceptions:0,dribbles:0,blocks:0,headers:0,corners:0,fouls:0,offsides:0,possession:0,distance:0,maxSpeed:0,heat:Array(60).fill(0),yellow:0,red:0,minutes:0});
// How long to hold Shoot. Inside the band is clean, past .9 the ball starts to climb.
const sweet={shoot:[.62,.82],finesse:[.56,.78],chip:[.44,.66],power:[.7,.92],header:[.4,.8],divingHeader:[.4,.8],other:[.5,.82]};
// Where attackers wait for a corner: metres from the goal line, metres toward the taker.
const places=[[5.4,1.6],[7.8,-1.4],[5.9,-3.9],[10.2,2.8],[10.8,-3.6],[13.6,.4]];
const lanes=[0,.34,-.34,.72,-.72,1.15,-1.15,1.75,-1.75];
const passes=['pass','through','lob','cross','oneTwo','clear','throw','heelPass','backheel','inside','outside'];
const shots=['shoot','chip','finesse','power','slidingShot','volley','header','divingHeader','bicycle','scissor'];
const aerial=['header','divingHeader','bicycle','scissor','volley','chest'];
const tricks=['skill','insideCut','outsideCut','cut','stepover','feint','roulette','rainbow','nutmeg','dragback','heel','ballroll','fake','fakePass','fakeShot','stopgo','turn','scoop','signature'];
const calls=['call','callThrough','callOneTwo','askCross','askShoot'];
const neutral={x:0,y:0,sprint:false};
const timers=['cooldown','dazed','skillCD','think','diveT','touchTick','runTime','dummy','rush','manualDive','signatureCD','skillBoost','airTouch','shieldTime','beatTime','challengeT'];
const point=(x,y)=>({x,y});
const gait=v=>4.4*min(1,v/2.8)+6.6*min(1,v/5.9)+max(0,v-5.9)*.9;
const smooth=t=>t*t*(3-2*t);
const bootScale=p=>clamp((p.height||173)/173,.9,1.18);
const defaults=['','1','1','1-1','1-1-1','1-2-1','2-1-2','2-3-1','3-2-2','3-3-2','3-3-3','4-3-3'];
const skillNames={'Speed Demon':'stopgo','Golden Foot':'heel','The Wall':'turn',Playmaker:'fakePass','Rocket Shot':'fakeShot',Magician:'rainbow','Safe Hands':'ballroll','Iron Lungs':'stepover','Air King':'scoop','Clutch Player':'roulette'};
function freshBall(r=.11){
 return {x:X0,y:C,z:r,vx:0,vy:0,vz:0,curve:0,spin:0,spinX:0,spinY:0,spinZ:0,dip:0,radius:r,opacity:1};
}
function player(data,t,i){
 return {...data,...stats(),id:data.id??t*100+i,team:t,slot:i,gk:data.role==='GK'&&i===0,
  stamina:1,tired:0,signatureCD:0,signatureT:0,out:false,enterTime:0};
}
function pose(p){
 Object.assign(p,{vx:0,vy:0,angle:p.team?PI:0,
  dive:0,diveT:0,jump:0,kick:0,cheer:0,celebrate:false,feint:0,tackle:0,calling:0,
  cooldown:0,think:0,skillCD:0,dazed:0,stretch:0,stride:0,kickFoot:p.foot==='L'?-1:1,move:'',
  moveT:0,moveD:.4,shield:0,slide:0,fall:0,receive:0,head:0,hands:false,touchTick:0,
  runTime:0,dummy:0,rush:0,challengeT:0,manualDive:0,skillBoost:0,controlT:0,leg:0,coverSlot:null,coverUntil:0,outletUntil:0,nextPlant:0,turnRate:0,windup:0,plantAngle:0,trap:null,airTouch:0,shieldTime:0,beatTime:0,beatFrom:null});
}
class SoccerMatch{
 constructor(o={}){
  const {home,away,bench=[[],[]],difficulty=0,duration=120,onEvent,seed,state}=o;
  this.onEvent=typeof onEvent==='function'?onEvent:()=>{};
  if(state?.version===2){this._load(state);return}
  if(!home?.length||!away?.length)throw Error('Both teams need at least one player.');
  this.pitch=o.pitch?.L?o.pitch:SP.forTeam(max(home.length,away.length));use(this.pitch);
  this.seed=seed??Math.floor(Math.random()*4294967296);
  this.difficulty=clamp(difficulty|0,0,3);this.levelScheme=4;
  this.teams=[home,away].map((a,t)=>a.map((p,i)=>({...player(p,t,i),gk:a.length>1&&p.role==='GK'&&i===0})));
  this.bench=[0,1].map(t=>(bench[t]||[]).map((p,i)=>player(p,t,i+this.teams[t].length)));
  this.players=this.teams.flat();this.stats=[stats(),stats()];
  this.duel=!!o.duel;this.manager=!!o.manager;
  // How well each side thinks. Your own teammates always play like good pros.
  this.cpu=[o.homeLevel??2,this.duel?2:this.difficulty];
  // Defending is matched to the level: on Rookie your mates leave the opponents some room as well.
  this.guardLevel=[o.homeLevel??(this.duel?2:[1,1,2,2][this.difficulty]),this.cpu[1]];
  this.rules=o.rules||'arcade';const classic=this.rules==='classic';
  this.manualRestarts=!!o.manualRestarts;
  this.offside=o.offside??classic;this.fouls=o.fouls??classic;this.cards=o.cards??classic;
  this.halftime=!!o.halftime;this.extraTime=!!o.extraTime;this.stoppage=o.stoppage??classic;
  this.takers=o.takers||[{},{}];
  this.assists={autoSprint:false,shooting:true,passing:true,defending:true,...(o.assists===false?{shooting:false,passing:false,defending:false}:o.assists)};
  this.formation=[o.formation,o.awayFormation].map((k,t)=>k||defaults[this.teams[t].length]);
  this.tactics=[o.tactics?.[0]||'balanced',o.tactics?.[1]||'balanced'];
  this.spots=Array.isArray(o.spots)?o.spots:null;
  this.instructions=o.instructions||{};this.pressure=o.pressure||'normal';this.passing=o.passing||'mixed';
  this.subs=[[],[]];this.shotMap=[];this.momentum=[];this.kickoffTeam=o.kickoffTeam===1?1:0;
  this._shape(0);this._shape(1);
  this.score=[...(o.initialScore||[0,0])];this.time=0;this.duration=this.regulation=max(1,+duration||120);
  this.elapsed=0;this.half=this.period=1;this.addedTime=0;this.lostTime=0;this.stoppageDone=false;
  this.weather=o.weather||'clear';this.arcade=o.arcade||'classic';this._environment();
  this.owner=this.selected=this.selected2=this.locked=this.locked2=null;
  this.input=this.input2=neutral;this.chase=[null,null];this.pressTime=[0,0];this.switchStack=[[],[]];
  this.touchedAt=[0,0];this.oneTwos=[null,null];this.nextPlan=0;this.air=null;this.runAt=[0,0];this.edge=[L,L];this.wallGap=0;this.wallTop=2.13;
  this.toKick=true;this._kickoff(this.kickoffTeam,true);
  if(o.lock!=null&&o.lock!==false)this.setLock(o.lock,0,true);
 }
 _rand(){this.seed=(Math.imul(1664525,this.seed)+1013904223)>>>0;return this.seed/4294967296}
 // Bell curve from three draws: about 68% inside 1, never beyond 3.
 _bell(){return (this._rand()+this._rand()+this._rand()-1.5)*2}
 _emit(type,p,text='',data={}){
  this.onEvent(type,{team:p?p.team:this.possession,player:p,text,...data});
  use(this.pitch); // a listener may have touched another match with another field
 }
 _count(p,k,n=1){p[k]+=n;this.stats[p.team][k]+=n}
 _human(t){return t?this.duel:!this.manager}
 _controlled(p){return !!p&&this._human(p.team)&&this._selected(p.team)===p}
 _selected(t){return t?this.selected2:this.selected}
 _manual(t){return t?this.manual2:this.manual}
 _locked(t){return t?this.locked2:this.locked}
 _stick(t){return t?this.input2:this.input}
 _by(t,id){return this.teams[t].find(p=>!p.out&&(p===id||p.id===id||p.id===id?.id))||null}
 _gk(t){return this.teams[t].find(p=>p.gk&&!p.out)}
 _outfield(t){return this.teams[t].filter(p=>!p.out&&!p.gk)}
 _near(t,b=this.ball,keeper=false,except=null){
  let best=Infinity,who=null;
  for(const p of this.teams[t]){
   if(p===except||p.out||p.gk&&!keeper)continue;
   const d=dist(p,b)+p.dazed*4;
   if(d<best){best=d;who=p}
  }
  return who||this.teams[t].find(p=>!p.out&&p!==except)||null;
 }
 _nearest(t,b,keeper){return this._near(t,b,keeper)}
 _announce(){
  if(this.toKick){this.toKick=false;this._emit('kickoff',this.owner,'Kickoff')}
 }
 _kickoff(t,initial=false){
  use(this.pitch);
  this.phase='play';this.resetKind='';this.next=t;this.possession=t;
  this.last=this.target=this.flight=this.restartPlayer=this.pending=this.pending2=this.assist=this.advantage=this.air=this.live=null;
  this.oneTwos=[null,null];this.pressTime=[0,0];this.switchStack=[[],[]];this.nextPlan=0;
  this.runUntil=this.runUntil2=this.wait=this.age=0;this.opening=true;
  this.guard=this._human(t)?[1.26,1.2,1.12,.95][this.duel?2:this.difficulty]:1.16;
  this.settle=this._human(t)?[2.1,1.6,1.1,.65][this.duel?2:this.difficulty]:0;
  this.net=null;
  for(const k of [0,1]){
   const group=this._outfield(k);
   const center=group.reduce((a,p)=>!a||abs(p.lane)*8+abs(p.line-1)<abs(a.lane)*8+abs(a.line-1)?p:a,null)||this._near(k);
   for(const p of this.teams[k]){
    pose(p);
    if(p.out){p.x=world(k,X0-2);p.y=-2;continue}
    let u=p.gk?1.9:(p.line===0?12:p.line===1?21:24)*K+(p.band||0)*.6;
    let y=p.gk?C:C+p.lane*(p.line===0?8.4:11)*J;
    if(!p.gk&&p!==center){u+=this._rand()*2.4-1.2;y+=this._rand()*3.2-1.6}
    if(p===center){u=k===t?X0-.52:25*K;y=C}
    if(!p.gk&&p!==center&&abs(y-C)<2&&u>X0-10*K)y+=p.slot%2?5:-5;
    // Laws of the game: the other side waits outside the circle.
    if(!p.gk&&k!==t&&hypot(X0-u,y-C)<P.circle+.3)u=X0-P.circle-.3;
    p.x=world(k,min(u,X0-.4));p.y=clamp(y,1,W-1);
   }
   if(k===t)this.last=this.ballTouch=this.owner=center;
   const locked=this._locked(k);
   this[k?'selected2':'selected']=this._human(k)?(locked||center):null;
   this[k?'manual2':'manual']=!!locked;
  }
  Object.assign(this.ball,freshBall(this.radius));
  this._resetExtras();
  if(!initial)this._emit('kickoff',this.owner,'Kickoff');
 }
 _focus(p,manual=false,preserve=false){
  if(!p||p.out||!this._human(p.team))return false;
  const t=p.team,locked=this._locked(t);
  if(locked&&locked!==p)return false;
  const changed=p!==this._selected(t);
  if(manual&&this.owner?.team===t&&p!==this.owner){
   this[t?'runUntil2':'runUntil']=this.elapsed+2.05;
  }else if(!manual)this[t?'runUntil2':'runUntil']=0;
  this[t?'selected2':'selected']=p;
  this[t?'manual2':'manual']=!!locked||manual;
  const key=t?'pending2':'pending';
  if(!preserve&&changed)this[key]=null;
  if(changed)this._emit('select',p);
  return true;
 }
 setLock(id,t=0,silent=false){
  use(this.pitch);
  const p=this._by(t,id);
  if(!p&&id!=null&&id!==false)return false;
  this[t?'locked2':'locked']=p||null;
  this[t?'manual2':'manual']=!!p;
  if(p)this._focus(p,true);
  if(!silent)this._emit('lock',p||this._selected(t),p?'Player locked':'Free switch',{locked:!!p});
  return true;
 }
 select(p,t=0){
  use(this.pitch);
  if(this.phase!=='play'||!this._human(t)||!this.teams[t].includes(p)||p.out)return false;
  this._announce();
  if(this._locked(t)&&this._locked(t)!==p)this.setLock(null,t);
  return this._focus(p,p!==this.owner&&p!==this.target);
 }
 _ballPlayer(t){
  if(this.owner?.team===t)return this.owner;
  if(this.target?.team===t)return this.target;
  return this._near(t,{x:this.ball.x+this.ball.vx*.12,y:this.ball.y+this.ball.vy*.12});
 }
 nextPlayer(t=0){
  use(this.pitch);
  const p=this._selected(t);if(!p)return null;
  const i=this._stick(t),stick=hypot(i.x,i.y)>.2;
  const ball=this.ball,defense=t!==this.possession,goal=world(t,0);
  let who=null,best=-Infinity;
  const recent=this.switchStack[t].filter(q=>this.elapsed-q.time<1.2);
  for(const q of this.teams[t]){
   if(q===p||q.out)continue;
   const dx=q.x-p.x,dy=q.y-p.y,r=hypot(dx,dy)||1;
   const heading=stick?(dx*i.x+dy*i.y)/r:0;
   const openness=min(7,dist(q,this._near(1-t,q,true)));
   // In defence the useful man is near the ball and still goal side of it.
   const side=defense&&abs(q.x-goal)<abs(ball.x-goal)+1?2.4:0;
   const score=heading*20+(defense?-dist(q,ball)*.91+side:forward(q)*.54+openness*.54-abs(r-10*S)*.2)
      -(q.gk?19:0)-(q.dazed>0?7:0)-max(0,...recent.map((ref,j)=>ref.slot===q.slot?(j+1)*16:0));
   if(score>best){best=score;who=q}
  }
  return who;
 }
 passTarget(t=0){use(this.pitch);return this.preview('pass',{},t)?.target||null}
 shotAim(power=.6,opts={},t=0){use(this.pitch);return this.preview('shoot',{...opts,power},t)}
 preview(kind='pass',opts={},t=0){
  use(this.pitch);
  const p=this.phase==='restart'?this.restartPlayer:this.owner||this.target;
  if(kind==='switch'||kind==='ball'){
   const q=kind==='switch'?this.nextPlayer(t):this._ballPlayer(t);
   return q?{target:q,x:q.x,y:q.y,z:0,risk:0,blocked:false}:null;
  }
  if(!p||p.team!==t)return null;
  if(shots.includes(kind)||kind==='curve')return this._shotPlan(p,opts.power??.6,kind==='curve'?'finesse':kind,opts);
  const caller=calls.includes(kind)?this._selected(t):null;
  if(kind==='callThrough')kind='through';
  if(kind==='askCross')kind='cross';
  const requested=caller||this._by(t,opts.target);
  const q=requested||this._choice(p,true,kind).p;
  if(!q||q===p)return null;
  return this._passPlan(p,q,kind,opts);
 }
 action2(kind,power=.6,opts={}){return this.action(kind,power,opts,1)}
 action(kind,power=.6,opts={},t=0){
  use(this.pitch);
  if(!this._human(t)||this.phase!=='play'&&this.phase!=='restart')return false;
  this._announce();
  const p=this._selected(t),own=this.owner;
  if(!p||p.out)return false;
  if(power&&typeof power==='object'){opts=power;power=opts.power??.6}
  power=Number.isFinite(power)?n01(power):.6;
  opts=opts||{};
  if(kind==='curve')kind='finesse';
  if(kind==='slide'&&p===own)kind='slidingShot';
  if(kind==='shoot'&&shots.includes(opts.kind))kind=opts.kind;
  if(this.phase==='restart'){
   if(t===this.next&&this.manualRestarts&&(shots.includes(kind)||passes.includes(kind)))return this._resume(kind,power,opts);
   if(t!==this.next&&kind==='dive'&&this.resetKind==='Penalty'&&this._gk(t)){this.penaltyDive=opts;return true}
   return false;
  }
  if(kind==='switch'){
   const next=this.nextPlayer(t);if(!next)return false;
   this.switchStack[t]=[...this.switchStack[t].filter(a=>this.elapsed-a.time<1.2&&a.slot!==p.slot),{time:this.elapsed,slot:p.slot}].slice(-max(1,this.teams[t].length-2));
   return this.select(next,t);
  }
  if(kind==='lock')return this.setLock(this._locked(t)?null:p,t);
  if(kind==='ball'){
   if(this._locked(t))this.setLock(null,t);
   return this._focus(this._ballPlayer(t));
  }
  if(kind==='pressure'||kind==='press'){this.pressTime[t]=2;return true}
  if(kind==='dive')return this._dive(p,opts);
  if(kind==='rush'&&p.gk&&p!==own){p.rush=1.4;return true}
  if(kind==='run'||kind==='overlap')return this._requestRun(p,kind,opts);
  if(kind==='dummy'&&p!==own){p.dummy=.72;this._gesture(p,'dummy',.72);return true}
  if(kind==='shield'&&p===own){p.shield=1;p.shieldTime=.9;return true}
  if(calls.includes(kind)){
   if(own===p||this.possession!==t||this.teams[t].length===1)return false;
   if(own)return this._order(p,kind,power,opts);
   if(!this.flight||this.target===p)return false;
   p.calling=1;this[t?'pending2':'pending']={kind,power,p,opts,until:this.elapsed+1.65};
   this._emit('call',p,'Here!',{queued:true});return true;
  }
  if(p===own){
   if(shots.includes(kind)){this._shoot(p,power,kind,opts);return true}
   if(passes.includes(kind)){
    const q=this._by(t,opts.target)||this._choice(p,true,kind).p;
    return this._pass(p,q,true,kind,opts);
   }
   if(tricks.includes(kind))return this._moveSkill(p,kind,opts);
   if(kind==='chest'){this._gesture(p,kind,.4);p.receive=1;return true}
   return false;
  }
  if(aerial.includes(kind)&&!own&&dist(p,this.ball)<2.15&&this.ball.z>.46&&this.ball.z<2.65){
   this._aerial(p,kind,power,opts);return true;
  }
  if(!own&&(p===this.target||p===this._near(t)&&dist(p,this.ball)<4)
     &&(shots.includes(kind)||passes.includes(kind)||tricks.includes(kind)||kind==='chest')){
   this[t?'pending2':'pending']={kind,power,p,opts,until:this.elapsed+(p===this.target?1.7:.55)};
   return true;
  }
  if((kind==='tackle'||kind==='slide')&&p.cooldown<=0&&!p.dazed&&own?.team!==t){
   const slide=kind==='slide',d=dist(p,this.ball);
   if(d<(slide?5.4:4))this._face(p,this.ball);
   p.vx=cos(p.angle)*(slide?8.2:6.8);p.vy=sin(p.angle)*(slide?8.2:6.8);
   p.tackle=1;p.slide=slide?1:0;p.cooldown=slide?1.21:.62;
   this._gesture(p,kind,slide?.72:.35);
   if(slide)this._emit('slide',p);
   if(own&&this.guard<=0&&!own.hands&&!p.challengeT&&dist(p,own)<1.7+.42*rating(p,'def'))this._attempt(p,own,slide,true);
   return true;
  }
  return false;
 }
 _order(p,kind,power,opts){
  const own=this.owner;if(!own||own.team!==p.team||own===p)return false;
  p.calling=1;this[p.team?'runUntil2':'runUntil']=0;
  this._emit('call',p,kind==='askShoot'?'Shoot!':'Here!',{kind});
  if(kind==='askShoot'){this._shoot(own,power,'shoot',opts);return true}
  if(kind==='callOneTwo')return this._pass(own,p,true,'oneTwo',{...opts,request:true});
  return this._pass(own,p,true,kind==='askCross'?'cross':kind==='callThrough'?'through':'pass',opts);
 }
 _face(p,b){p.angle=atan2(b.y-p.y,b.x-p.x)}
 _gesture(p,kind,duration=.32){p.move=kind;p.moveT=1;p.moveD=duration}
 _risk(a,b){
  const dx=b.x-a.x,dy=b.y-a.y,len=dx*dx+dy*dy||1;
  let risk=0;
  for(const q of this.teams[1-a.team]){
   if(q.out)continue;
   const f=((q.x-a.x)*dx+(q.y-a.y)*dy)/len;
   if(f<.03||f>1.15)continue;
   const d=hypot(a.x+dx*f-q.x,a.y+dy*f-q.y);
   risk=max(risk,n01(1-d/(1.51+rating(q,'intercept','def')*.75+f*1.1)));
  }
  return risk;
 }
 // Bodies between the ball and a point on the goal line. The keeper does not count.
 _wall(p,ty){
  const b=this.ball,ex=world(p.team,L),dx=ex-b.x,dy=ty-b.y,len=hypot(dx,dy)||1;
  let risk=0;
  for(const q of this.teams[1-p.team]){
   if(q.out||q.gk)continue;
   const f=((q.x-b.x)*dx+(q.y-b.y)*dy)/len;
   if(f<.25||f>min(len,12))continue;
   const d=abs((q.x-b.x)*dy-(q.y-b.y)*dx)/len;
   risk=max(risk,n01(1.25-d/.8)*(1-f*.05));
  }
  return risk;
 }
 // The angle between the posts as seen from a spot. A tight angle is a small number.
 _mouth(t,x,y){
  const dx=max(.6,L-world(t,x)),w=this.goalWidth*.5;
  return atan2(w-y+C,dx)+atan2(w+y-C,dx);
 }
 // What it is worth to have the ball here: a little for territory, most of it for the sight of goal.
 _threat(t,x,y){
  const u=n01(world(t,x)/L);
  // On a long field ground gained counts for more, or a side would pass it round the back all day.
  return .012+.075*u*u*u+max(0,K-1)*.07*u+.6*Math.pow(this._mouth(t,x,y),1.9);
 }
 _press(p){return n01(1-dist(p,this._near(1-p.team,p,true))/2.7)}
 // Chance that a shot from here goes in.
 _xg(p){
  const t=p.team,k=this._gk(1-t),m=this._mouth(t,this.ball.x,this.ball.y);
  const far=hypot(L-forward(p),p.y-C);
  const skill=rating(p,far>19?'longShot':'finish','shot');
  const wall=min(this._wall(p,C),this._wall(p,C+this.goalWidth*.32),this._wall(p,C-this.goalWidth*.32));
  let v=.62*Math.pow(m,1.9)*(.5+.67*skill)*(1-.38*this._press(p))*(1-.72*wall);
  if(!k)v*=far<13?2.2:1.2;
  else if(far>7&&dist(k,{x:world(t,L),y:C})>4.6&&far-(L-forward(k))>3)v=max(v,.3*(1-wall*.4));
  return min(.96,v);
 }
 _choice(p,manual=false,kind='pass'){
  const stick=this._stick(p.team),style=this.tactics[p.team];
  const aim=manual&&hypot(stick.x,stick.y)>.21;
  const heading=aim?atan2(stick.y,stick.x):p.angle;
  let win=-Infinity,choice;
  for(const q of this.teams[p.team]){
   if(q===p||q.out||q.gk&&!aim&&this.teams[p.team].length>2)continue;
   const d=max(.1,dist(p,q)),progress=forward(q)-forward(p);
   const head=cos(atan2(q.y-p.y,q.x-p.x)-heading);
   const gap=dist(q,this._near(1-p.team,q,true)),risk=this._risk(p,q);
   let score=min(gap,6)*.68+clamp(progress,-10,14)*.32-abs(12*S-d)*.265
     -risk*(manual?3.8:6.5)+head*(aim?(this.assists.passing?17:39):manual?2.2:.65)
     -(q.gk?5:0)-(d<2?7:0)+(q===this._selected(p.team)&&!manual?.9:0);
   if(kind==='cross')score+=min(forward(q),L-4)*.36-abs(q.y-C)*.82+rating(q,'heading')*3-(forward(q)<L-BOX-3?6:0);
   if(kind==='through')score+=progress*.55+(q.runTime>0?4:0)+(q.line===2?1.5:0);
   if(kind==='clear')score+=progress*.55;
   if(style==='wide'||style==='counter')score+=abs(q.y-p.y)*.135+progress*.13;
   if(style==='possession')score-=d*.18+risk*2;
   if(kind==='backheel'||kind==='heelPass')score-=head*13+progress*.25;
   if(!p.team)score+=this.passing==='long'?d*.29:this.passing==='short'?-d*.35:0;
   if(this._offside(p,q))score-=manual?3:21;
   if(score>win){choice=q;win=score}
  }
  return {p:choice,score:win};
 }
 // Surfaces, wind and all balls share these equations, including the two extra
 // balls in multiball. Radius is measured from pitch level to the ball centre.
 _environment(){
  const a=this.arcade,w=this.weather,n=max(this.teams[0].length,this.teams[1].length);
  this.radius=a==='giant'?.38:a==='tiny'?.07:.11;
  // Small-sided goals are smaller, or two against two would be a shooting gallery.
  const [gw,gh]=n<2?[5.4,2]:n<3?[6.4,2.25]:n<4?[7.2,2.45]:n<5?[7.6,2.5]:[8,2.6];
  this.goalWidth=round(gw*(a==='biggoal'?1.5:a==='minigoal'?.5:1));
  this.goalHeight=round(a==='biggoal'?gh+.7:a==='minigoal'?gh-.7:gh);
  this.ball=freshBall(this.radius);this.extraBalls=[];
  this.gravity=a==='moon'?4.2:a==='chaos'?6.4:G;
  this.kickScale=a==='rocket'?1.47:a==='chaos'?1.21:a==='giant'?.89:1;
  this.wet=w==='rain'||w==='storm';
  this.grip=a==='ice'?.39:a==='beach'?.81:this.wet?.91:w==='snow'?.84:1;
  this.roll=a==='ice'?.17:a==='beach'?1.55:this.wet?.48:w==='snow'?.95:.67;
  this.bounce=a==='heads'?.88:a==='beach'?.25:this.wet?.34:.43;
  this.wind={x:0,y:0};this._wind();
  this.obstacles=a==='obstacles'||a==='chaos'?[[18,14,1],[42,24,1],[30,9,1.35],[30,29,1.35],[18,24,1],[42,14,1]].map(([x,y,radius])=>({x:x*K,y:y*J,radius})):[];
 }
 _wind(){
  const t=this.elapsed,force=this.arcade==='chaos'?5:this.weather==='storm'?2.9:this.wet?1.4:this.weather==='snow'?.9:0;
  this.wind.x=sin(t*.41+.1)*force*.65;this.wind.y=cos(t*.36)*force;
 }
 _resetExtras(){
  this.extraBalls=[];
  if(this.arcade==='multi')for(const s of [-1,1]){
   const b=freshBall(this.radius);
   Object.assign(b,{x:X0,y:C+s*10*J,vx:3*s,vy:1.1*s,by:this.owner,immune:.25});
   this.extraBalls.push(b);
  }
 }
 _passPlan(p,q,kind='pass',opts={}){
  const t=p.team,through=kind==='through',called=q.calling>0;
  let spot=opts.point||null;
  if(through&&!spot)spot=this._space(p,q);
  const d=max(.01,spot?dist(p,spot):dist(p,q));
  const skill=rating(p,kind==='cross'?'cross':d>21?'longPass':'shortPass','pass');
  // Rolling drag eats about .67 m/s for each metre. A ball into space must still be catchable when it gets there.
  const speed=(through?clamp(4.2+skill*1.6+d*min(1,this.roll)*1.02,9,26):clamp(11+skill*5+d*.31+(called?2.65:0),13,d>28?30:26))*(kind==='throw'?.8:1)*this.kickScale;
  const lead=min(1.5,d/speed+.04)*(.78+.15*skill);
  const lane=point(q.x+q.vx*lead,q.y+q.vy*lead),marker=this._near(1-t,lane,true);
  const safe=dist(marker,lane)<3.65&&dist(marker,lane)<dist(marker,q);
  const i=this._stick(t),manual=this._controlled(p)&&!this.assists.passing&&!opts.target&&hypot(i.x,i.y)>.22;
  let x=spot?spot.x:clamp(q.x+q.vx*lead*(safe?.36:.95),.65,L-.65);
  let y=spot?spot.y:clamp(q.y+q.vy*lead*(safe?.61:.96),.65,W-.65);
  if(manual){
   const f=atan2(i.y,i.x);
   x=clamp(p.x+d*cos(f),.65,L-.65);y=clamp(p.y+d*sin(f),.65,W-.65);
  }
  const marked=called&&kind==='pass'&&this._risk(p,{x,y})>.37;
  if(!manual&&called&&this.assists.passing&&kind==='pass'){
   // A runner can be tightly marked by the time a requested pass arrives.
   // Play to the available shoulder rather than straight through the marker.
   const baseX=x,baseY=y;
   let best=Infinity;
   for(const side of [0,1,-1,2,-2]){
    const lateral=side*.81;
    const tx=clamp(baseX-(baseY-p.y)*lateral/d,.85,L-.85);
    const ty=clamp(baseY+(baseX-p.x)*lateral/d,.85,W-.85);
    const line=point(tx,ty);
    const clearance=dist(line,this._near(1-t,line,true));
    const cost=this._risk(p,line)+max(0,2.1-clearance)*.14+abs(side)*.059;
    if(cost<best){best=cost;x=tx;y=ty}
   }
  }
  const r=this._risk(p,{x,y}),travel=hypot(x-this.ball.x,y-this.ball.y)/speed;
  const high=kind==='cross'||kind==='lob'||kind==='clear'||this.arcade==='heads';
  const loft=high||called&&kind==='pass'&&d>10&&(marked||hypot(q.vx,q.vy)>5.4)||!through&&d>(called?6.2:9)&&(r>(called?.31:.56)||d>27||p.gk);
  let vz=loft?min(8.7,max(called?(travel<.57?6.2:6.04):3.85,travel*(called?5.24:4.67))):min(1.24,d*.07);
  if(high)vz=clamp((travel+.06)*5.28+1.28/max(.46,travel),3.85,11);
  if(called&&loft&&!high&&travel<.66)vz=min(vz,1.71/max(.3,travel)+4.85*travel);
  if(kind==='throw')vz=clamp((.55-(this.resetKind==='Throw-in'?1.95:1.18))/max(.2,travel)+4.9*travel,-3,6.8);
  // A lob drops to the chest of its man. A cross is hung up at head height.
  if(kind==='lob'&&!opts.high)vz=clamp((1.05-this.radius)/max(.4,travel)+4.95*travel,3.6,11);
  if(this.gravity!==G)vz*=this.gravity/G;
  const offside=this._offside(p,q);
  return {x,y,z:clamp(this.radius+vz*travel-this.gravity*travel*travel*.5,this.radius,3),
   target:q,risk:r,blocked:offside||r>.56&&!loft,offside,speed,vz,skill,high,travel};
 }
 // Where a runner can meet a ball played ahead of him before anybody else gets there.
 _space(p,q){
  const t=p.team,s=dir(t),pace=6.1+2.5*rating(q,'pace');
  let best=-Infinity,spot=null;
  for(const run of [2.6,4.6,6.8,9.2,12]){
   const u=forward(q)+run*S;if(u>L-1.6)break;
   const pt=point(world(t,u),clamp(q.y+q.vy*.3+(C-q.y)*.035*run,1.4,W-1.4));
   const far=dist(p,pt),k=min(1,this.roll),mine=max(.1+hypot(q.x+q.vx*.3-pt.x,q.y+q.vy*.3-pt.y)/pace,-Math.log(max(.1,1-k*far/clamp(5.4+far*k*1.02,9,26)))/k);
   let theirs=9;
   for(const o of this.teams[1-t])if(!o.out)theirs=min(theirs,.24+hypot(o.x+o.vx*.25-pt.x,o.y+o.vy*.25-pt.y)/(o.gk?5.8:7));
   const margin=theirs-mine,score=min(margin,.5)*2.4-max(0,-margin)*3+run*.055;
   if(score>best){best=score;spot=pt;spot.margin=margin}
  }
  return spot||point(clamp(q.x+s*2.4,.8,L-.8),q.y);
 }
 _shotPlan(p,power,kind='shoot',opts={}){
  const t=p.team,b=this.ball,human=this._human(t)&&!opts.cpu;
  const keeper=this._gk(1-t),end=world(t,L),wide=this.goalWidth/2,bar=this.goalHeight;
  const deep=max(.35,abs(end-b.x)),d=max(.35,hypot(end-b.x,C-b.y));
  const chip=kind==='chip',finesse=kind==='finesse',blast=kind==='power';
  const head=kind==='header'||kind==='divingHeader',air=aerial.includes(kind);
  const skill=rating(p,head?'heading':finesse?'curve':d>19?'longShot':'finish','shot');
  const shotPower=rating(p,'power','shot'),stick=this._stick(t);
  const moving=(p.vx*dir(t)*.13+abs(p.vy)*.035);
  // Aim at the side of the goal the keeper leaves open, as seen from the ball.
  let open=b.y<C?1:-1;
  if(keeper&&abs(keeper.x-b.x)>.6){
   const ky=b.y+(keeper.y-b.y)*(end-b.x)/(keeper.x-b.x);
   if(abs(ky-C)>.38)open=Math.sign(C-ky);
  }
  const dy=human&&abs(stick.y)>.23?stick.y:open;
  const assist=!human||this.assists.shooting;
  const input=Number.isFinite(opts.aim)?opts.aim:Number.isFinite(opts.side)?opts.side:null;
  const side=clamp(input??(assist?Math.sign(dy)*.8*(.8+.2*abs(dy)):stick.y*1.26),-1.4,1.4);
  let y=C+side*(wide-this.radius-.1);
  const [lo,hi]=sweet[kind]||sweet.other,over=Math.pow(n01((power-hi)/(1.001-hi)),1.6);
  const base=11.6+shotPower*3.2+power*(14.4+shotPower*3.2)+moving;
  let speed=clamp(base*(head?(this.arcade==='heads'?.86:.7):finesse?.9:blast?1.22:air?1.03:1)*(p.trait==='Rocket Shot'?1.06:1)*this.kickScale,8,46);
  // Tap for a low drive into the corner, charge into the sweet spot for the upper half, too much and it climbs.
  let h=Number.isFinite(opts.height)?opts.height:head?.17:finesse?.3+.42*power:power<.5?.05+max(0,power-.34)*.5:
   power<.9?.13+(power-.5)*1.12:.58+over*.16;
  const free=this.wallGap>0&&(this.resetKind==='Free kick'||opts.free)&&d>9&&!head;
  let z=this.radius+n01(h)*(bar-this.radius*2);
  let dip=(finesse?.18:blast?.12:.08)*this.gravity;
  let time,vz,curve=0;
  if(chip){
   // Up over the keeper and down under the bar. Charge sets how deep it drops, not how hard it flies.
   const drop=clamp(.1+(power-.36)*5.1,.05,5.4);
   // The nearer the keeper, the steeper it has to rise to clear his gloves.
   const kd=keeper?dist(keeper,b):0,share=n01(kd/d);
   const slope=keeper&&share<.93&&kd>1.5?clamp((2.95-drop*share*share)/(kd*(1-share)),.8,1.25):.84;
   dip=-.06*this.gravity;
   speed=clamp(sqrt((this.gravity+dip)*d*d/(2*max(.6,d*slope-drop+b.z))),4.5,17);
   const flat=hypot(end-b.x,y-b.y)/speed;
   time=max(.07,(exp(.075*flat)-1)/.075);
   vz=min(12,speed*slope*(1+.03*time));
   z=max(this.radius,b.z+vz*time-(this.gravity+dip)*time*time*.5);
  }else{
   const flight=hypot(end-b.x,y-b.y)/speed;
   time=max(.07,(exp(.075*flight)-1)/.075);
   if(finesse||Number.isFinite(opts.curve)){
    // From an angle the ball starts outside the far post and bends back in.
    const far=side*(b.y-C)<0&&abs(b.y-C)>2;
    curve=clamp(opts.curve??(finesse?(far?-1:1)*Math.sign(side||1):0),-1,1)*(6.4+rating(p,'curve','skill')*8);
   }
   vz=clamp((z-b.z)/time+(this.gravity+dip)*time*.5,-8,11);
   if(free){
    // Clear the wall, then make it drop. Real free kicks live on that topspin.
    const at=min(.6,max(1,this.wallGap-.95)/d)*time,need=(this.wallTop-b.z)/at;
    if(b.z+vz*at-(this.gravity+dip)*at*at*.5<this.wallTop){
     dip=clamp(2*((z-b.z)/time-need)/(at-time)-this.gravity,dip,this.gravity*1.15);
     vz=need+(this.gravity+dip)*at*.5;z=max(this.radius,b.z+vz*time-(this.gravity+dip)*time*time*.5);
    }
   }
  }
  const risk=this._risk(p,{x:end,y});
  return {x:end,y,z,target:null,risk,blocked:this._wall(p,y)>.65,speed,vz,curve,dip,skill,d,deep,travel:time,over,sweet:[lo,hi]};
 }
 _release(p,type,kind,tx,ty,speed,vz,target=null,curve=0,dip=0){
  const b=this.ball,theta=atan2(ty-b.y,tx-b.x);
  const foot=sin(theta-p.angle),fav=p.foot==='L'?-1:1;
  p.kickFoot=abs(foot)>.43?Math.sign(foot):fav;
  p.angle=theta;p.feint=0;p.cooldown=.2;p.hands=false;p.windup=0;
  this._gesture(p,kind,kind==='bicycle'||kind==='scissor'?.78:kind==='volley'?.52:aerial.includes(kind)?.46:kind==='throw'?.51:clock.kick);
  p.controlT=p.airTouch=0;this.owner=this.live=null;this.last=this.ballTouch=p;
  this.flight={type,kind,by:p,age:0,tx,ty,offside:!!target&&this._offside(p,target),
   indirect:this.resetKind==='Indirect kick'||this.resetKind==='Throw-in'};
  this.target=target;this.age=this.guard=this.settle=0;this.opening=false;
  this.nextPlan=0;p.trap=null;p.nextPlant=0;
  // The leg needs time to swing. Aim, receiver and command are settled now, the ball
  // leaves when the boot or the forehead reaches it, and p.kick reads contactK at that very moment.
  // Only a throw, and a jump that was timed to meet the ball, are already there.
  if(kind!=='throw'&&!this.poised){
   const shot=type==='shot',high=b.z>=this.radius+.43,tall=(p.height||178)*.0094;
   this.flight.contact={time:0,duration:shot?clock.shotContact:clock.passContact,x:b.x,y:b.y,z:b.z,theta};
   // Where a ball in the air is met: forehead, overhead boot, punt from the hands or a boot at hip height at most.
   if(high)this.flight.contact.up=kind==='header'||kind==='divingHeader'?clamp(b.z,tall-.12,tall+p.jump+.12):
    kind==='bicycle'||kind==='scissor'?clamp(b.z,.9,2):p.gk&&b.z>1?.5:min(b.z,1.05);
   if(high)this.flight.contact.out=kind==='header'?.2:kind==='divingHeader'?.42:kind==='bicycle'?.16:.56;
   p.kick=shot?1:clock.passK;
  }else p.kick=clock.contactK;
  Object.assign(b,{vx:cos(theta)*speed,vy:sin(theta)*speed,vz,curve,dip,spinZ:curve*1.6});
  if(!this.flight.contact)this._emit('contact',p,'',{kind,type,speed,ball:b});
  if(target&&(!this._manual(p.team)||target===this._selected(p.team)))this._focus(target,false,true);
 }
 _pass(p,q,requested=false,kind='pass',opts={}){
  if(!p||p!==this.owner)return false;
  if(!q||q===p||q.out){
   if(kind!=='clear')return false;
   q=null;
  }
  const b=this.ball,off=!q?null:this._passPlan(p,q,kind,opts);
  const side=p.y>C?1:-1;
  const plan=off||{x:world(p.team,min(L,forward(p)+34*S)),y:clamp(p.y+side*9,1,W-1),speed:23,vz:6.6,skill:.7};
  const level=this._human(p.team)&&requested?.75:[1.9,1.5,1.2,1][this.cpu[p.team]];
  const error=(1.06-plan.skill)*min(hypot(plan.x-b.x,plan.y-b.y),30)*.155*level*(1+.7*this._press(p)+.4*p.tired)*(requested&&this.assists.passing?.62:1)*(p.trait==='Playmaker'?.53:1);
  const x=plan.x+error*(this._rand()-.5),y=plan.y+error*(this._rand()-.5);
  if(kind==='throw'||p.hands){b.z=kind==='throw'&&this.resetKind==='Throw-in'?1.95:1.18;kind=kind==='pass'?'throw':kind}
  const angleBefore=p.angle;
  this._release(p,'pass',kind,x,y,plan.speed,plan.vz,q);
  if(kind==='backheel'||kind==='heelPass')p.angle=angleBefore;
  if(kind==='inside'||kind==='outside'){
   const bend=(kind==='inside'?1:-1)*(p.foot==='L'?-1:1)*dir(p.team);
   b.curve=bend*2.3;b.spinZ=bend*8;
  }
  this._count(p,'passes');
  if(kind==='through'&&q&&!this._controlled(q)){q.runTime=max(q.runTime,1.5);q.runX=x;q.runY=y}
  if(kind==='oneTwo'&&q){
   p.runTime=2.1;p.runX=world(p.team,min(L-3,forward(p)+11*S));p.runY=clamp(p.y+(C-p.y)*.25,2,W-2);
   this.oneTwos[p.team]={passer:p,receiver:q,request:!!opts.request,until:this.elapsed+2.9};
   if(!opts.request)this._focus(p,true);
  }
  this._emit('pass',p,'',{kind,target:q});return true;
 }
 _screen(keeper,shooter){
  if(!keeper)return 0;
  const b=this.ball,dx=b.x-keeper.x,dy=b.y-keeper.y,n=dx*dx+dy*dy||1;
  let obscured=0;
  for(const q of this.players){
   if(q.out||q===keeper||q===shooter)continue;
   const px=q.x-keeper.x,py=q.y-keeper.y,f=(px*dx+py*dy)/n;
   if(f<.06||f>.94)continue;
   const width=.54+.32*(1-f);
   obscured=max(obscured,n01(1-hypot(px-f*dx,py-f*dy)/width));
  }
  return obscured;
 }
 _shoot(p,power=.6,kind='shoot',opts={}){
  if(this.arcade==='heads'&&kind==='shoot')kind='header';
  const plan=this._shotPlan(p,power,kind,opts),t=p.team,b=this.ball,lvl=this.cpu[t];
  const keeper=this._gk(1-t),human=this._human(t)&&!opts.cpu,air=aerial.includes(kind);
  const head=kind==='header'||kind==='divingHeader',penalty=this.resetKind==='Penalty';
  const theta=atan2(plan.y-b.y,plan.x-b.x),press=penalty?0:this._press(p);
  const skill=min(1,plan.skill+(p.trait==='Golden Foot'?.07:0)+(p.trait==='Clutch Player'&&this.time>.8*this.duration?.1:0));
  const weak=!head&&sin(theta-p.angle)*(p.foot==='L'?-1:1)<-.43?1-rating(p,'weakFoot','skill'):0;
  const awkward=head?0:n01(abs(angle(theta,p.angle))/1.9-.12);
  // Every miss has a reason: a poor striker, a defender on the shoulder, tired legs, the wrong foot, running flat out or leaning back.
  const strain=1+.62*press+.35*p.tired+1.05*weak+.5*awkward+.42*n01((hypot(p.vx,p.vy)-5.2)/3.4);
  const type=kind==='finesse'?.76*(1+max(0,plan.d-16)*.09):kind==='power'?1.2:kind==='chip'?.95:kind==='volley'?1.7:head?(this.arcade==='heads'?1.1:1.75):kind==='bicycle'||kind==='scissor'?2:kind==='slidingShot'?1.35:power<.52?.93:1;
  const who=human?(this.assists.shooting?.97:1.08):[1.1,1.38,1.48,1.42][lvl];
  const sway=(.044+.125*(1-skill))*strain*type*who*(penalty?.62:1);
  const lift=sway*(kind==='chip'?.42:head?.62:.6);
  // A rushed strike comes off the shin or the toe now and then.
  const shank=!human&&this._rand()<(.05+.12*press)*[1.5,1.2,.9,.7][lvl]?1.9:1;
  const off=this._bell()*sway*shank*(1+.6*plan.over);
  const up=this._bell()*lift*shank+plan.over*(kind==='chip'?.02:.035+.05*this._rand());
  // Bend is measured to the goal line, then the strike itself is off by an angle. Tight angles punish it by themselves.
  const bend=plan.curve*plan.travel*plan.travel*.41;
  const reach=hypot(plan.x-b.x,plan.y-bend-b.y),aim=atan2(plan.y-bend-b.y,plan.x-b.x)+off;
  if(air){
   p.jump=clamp(b.z-(p.height||180)/100,.12,.62);
   if(head){p.head=1;this._count(p,'headers')}
  }
  this._release(p,'shot',kind,b.x+cos(aim)*reach,b.y+sin(aim)*reach,plan.speed,plan.vz+plan.speed*up,null,plan.curve,plan.dip);
  this._read(keeper,p,kind,plan,penalty);
  if(kind==='slidingShot'){p.slide=1;p.vx=cos(p.angle)*5;p.vy=sin(p.angle)*5}
  this.shotMap.push({team:t,id:p.id,kind,power:n01(power),time:this.time,x:p.x,y:p.y,aim:plan.y,height:plan.z,result:'miss'});
  this.flight.shotIndex=this.shotMap.length-1;
  this.flight.penalty=penalty;
  this._count(p,'shots');
  this._emit('shot',p,'',{power,kind});
  if(power>(kind==='power'?.95:.9)&&plan.over>0)this._emit('overhit',p,'',{power,kind,over:plan.over});
 }
 // What the keeper makes of a strike: when he moves, how well he reads the bend and how far out his first guess is.
 _read(keeper,p,kind,plan,penalty=false){
  const f=this.flight;f.screen=this._screen(keeper,p);f.setY=keeper?.y??C;
  if(!keeper)return;
  const lvl=this.cpu[keeper.team],reflex=rating(keeper,'reflex','keep'),sense=rating(keeper,'positioning','keep');
  f.delay=max(.1,.225+.1*(1-reflex)+.15*f.screen+(this._rand()-.5)*.09+[.034,.026,.016,.002][lvl]+(this.weather==='fog'?.034:0)+(kind==='finesse'?.05:kind==='chip'?.1:0));
  f.bend=clamp(.02+.36*sense-.25*f.screen-[.12,.06,0,-.06][lvl],0,.7);
  f.err=this._bell()*(.25+.8*(1-reflex)+.5*f.screen)*(.6+.5*plan.travel)*[1.25,1.12,1,.9][lvl];
  f.span=plan.travel;
  // Close in there is no time to dive. He makes himself big and hopes it hits him.
  f.near=.62*n01((14-dist(keeper,p))/8)*(.5+.5*reflex)*[1.02,.99,1,1.1][lvl];
  // Penalties are too quick to read. He picks a side and lives with it.
  if(penalty)f.guess=this._rand()<.33+.16*sense?0:this._rand()<.7?-1:.5;
 }
 _aerial(p,kind,power,opts){
  if(!this._receive(p,true))return;
  if(kind==='chest'){this._gesture(p,'chest',.52);p.receive=1;this._cushion(p)}
  else this._shoot(p,power,kind,opts);
 }
 // A ball in the air belongs to whoever attacks it best. One contest settles it: position, height, timing, nerve.
 _sky(){
  const b=this.ball,f=this.flight;
  if(b.z<1.32||b.vz>1.4||f?.type==='shot'||f&&(f.age<.34||f.contact))return false;
  let best=null,top=-Infinity;const near=[0,0];
  for(const p of this.players){
   if(p.out||p.dazed>0||p.dummy>0||p===this.ballTouch&&p.cooldown>0||abs(p.x-b.x)>2.1||abs(p.y-b.y)>2.1)continue;
   const d=dist(p,b);if(d>2.1)continue;
   const keeper=p.gk&&inBox(p,.4),spring=rating(p,'jumpRating','heading');near[p.team]++;
   const high=(p.height||178)*.01+(keeper?.72+.25*rating(p,'keep')+(this.arcade==='keeper'?.4:0):.12+.42*spring);
   if(b.z>high+b.radius||d>(keeper?1.45:1.12)+b.radius)continue;
   const score=keeper?1.12+.45*rating(p,'handling','keep')-.3*d+this._rand()*.5:
    .7*rating(p,'heading')+.3*spring+.22*rating(p,'strength')+((p.height||178)-178)*.012-.55*d+(p.trait==='Air King'?.14:0)+(p===this.target?.08:0)+this._rand()*.6;
   if(score>top){top=score;best=p}
  }
  if(!best)return false;
  const t=best.team,contested=near[1-t]>0,u=forward(best);
  if(best.gk&&inBox(best,.4)){
   if(near[0]+near[1]>2&&this._rand()<.62-.4*rating(best,'handling','keep')){this._parry(best,b,f,true);return true}
   best.jump=max(best.jump,.3);this._receive(best);return true;
  }
  const key=t?'pending2':'pending',cmd=this[key]?.p===best&&this[key].until>=this.elapsed?this[key]:null;
  // He saw it coming and is already in the air: the ball is met now, without a swing.
  const a=this.air;this.poised=!!a&&a.who[t].includes(best.slot)&&best.jump>.06&&a.at-this.elapsed<.09;
  const done=this._attackAir(best,cmd,key,contested,u);this.poised=false;return done;
 }
 _attackAir(best,cmd,key,contested,u){
  const t=best.team;
  const range=hypot(L-u,best.y-C),sight=this._mouth(t,best.x,best.y);
  if(cmd&&(aerial.includes(cmd.kind)||cmd.kind==='shoot')){
   this[key]=null;this._aerial(best,cmd.kind==='shoot'?'header':cmd.kind,cmd.power,cmd.opts);return true;
  }
  if(cmd)return false;
  if(range<12.5&&sight>.38&&(!this._controlled(best)||contested&&this.assists.shooting)){
   this._aerial(best,'header',.5+this._rand()*.28,this._controlled(best)?{}:{cpu:true,aim:this._pick(best,'header')});return true;
  }
  if(!contested&&u>BOX||this._controlled(best)&&!contested)return false;
  if(u<L*.42)this._nod(best);
  else{
   const q=this._choice(best).p;
   if(!q)return false;
   this._nod(best,q);
  }
  return true;
 }
 // Head it clear, or on to a teammate.
 _nod(p,q=null){
  if(!this._receive(p,true))return;
  const t=p.team,s=dir(t),b=this.ball,u=forward(p);
  p.head=1;p.jump=clamp(b.z-(p.height||180)*.01,.12,.6);this._count(p,'headers');
  if(q){
   const d=dist(p,q),wild=1.6*(1-rating(p,'heading'));
   this._count(p,'passes');
   this._release(p,'pass','header',q.x+q.vx*.5+(this._rand()-.5)*wild,q.y+q.vy*.5+(this._rand()-.5)*wild,clamp(6+d*.42,7,13),clamp(d*.24,1.2,4),q);
   return;
  }
  const side=Math.sign(p.y-C)||1,behind=u<BOX*.62&&this._rand()<(K<.85?.16:.34);
  const a=behind?.62*side+(this._rand()-.5)*.5:(.35+.75*this._rand())*side;
  const power=9+4*rating(p,'heading');
  this._release(p,'pass','header',p.x+(behind?-s*cos(a)*4:s*cos(a)*12),clamp(p.y+sin(a)*(behind?7:12),-4,W+4),power*(behind?.8:1),behind?2.4:4.9);
  p.cooldown=.42;if(this.flight.contact)this.flight.clear=true;else this.flight=null;
 }
 _impact(f,result,b=this.ball){
  if(f?.type!=='shot')return;
  const shot=this.shotMap[f.shotIndex];
  if(!shot)return;
  // A swept glove can intercept the ball earlier in this very same frame.
  if(result==='save'&&shot.goalY!=null&&world(shot.team,b.x)<L){
   delete shot.goalY;delete shot.goalZ;
  }
  Object.assign(shot,{result,impactX:b.x,impactY:b.y,impactZ:b.z});
 }
 _onTarget(f){
  if(f?.type==='shot'&&!f.counted){f.counted=true;this._count(f.by,'onTarget');this._impact(f,'save')}
 }
 _receive(p,aerialHit=false){
  const f=this.flight,prev=this.possession,had=this.owner,t=p.team;
  const saved=p.gk&&f&&f.type==='shot'&&f.by.team!==t;
  if(p===this.target&&f?.offside){
   this._count(p,'offsides');this._emit('offside',p,'Offside');
   this._restart('Indirect kick',1-t,p.x,p.y);return false;
  }
  if(this.advantage&&this.advantage.team!==t&&this._recall())return false;
  if(f&&f.by!==p&&f.type==='pass'&&f.by.team===t){
   this._count(f.by,'completed');this._emit('completed',p,'',{from:f.by,kind:f.kind});this.assist=f.by;
  }else if(prev!==t||had)this.assist=null;
  if(prev!==t&&f?.type==='pass'){
   this._count(p,'interceptions');this._emit('intercept',p,'Interception');
  }
  const lvl=this.cpu[t];
  this.last=this.ballTouch=this.owner=p;
  this.target=this.flight=this.air=this.live=null;this.possession=t;this.age=0;this.opening=false;this.settle=0;
  this.nextPlan=0;this.guard=p.gk?.8:.3+rating(p,'control','skill')*.24+(t?[0,.03,.07,.12][lvl]:.11);
  p.think=.1+(t?[.17,.12,.07,.03][lvl]:.06);p.receive=1;p.runTime=0;
  p.hands=p.gk&&inBox(p)&&!(f?.type==='pass'&&f.by.team===t);
  if(!this._manual(t)||this._selected(t)===p)this._focus(p,false,true);
  if(prev!==t&&!this._manual(prev))this._focus(this._near(prev,p));
  if(saved){
   this._onTarget(f);this._count(p,'saves');this._gesture(p,'catch',.52);
   this._emit('save',p,'Saved!',{kind:'catch'});
  }
  if(aerialHit)return true;
  if((f||had||this.ball.z>this.radius+.1)&&dist(p,this.ball)<2.86){
   this._cushion(p);
  }else this._carry(0,true);
  const key=t?'pending2':'pending',cmd=this[key];this[key]=null;
  if(cmd&&cmd.until>=this.elapsed){
   if(calls.includes(cmd.kind)&&cmd.p!==p&&cmd.p===this._selected(t))this._order(cmd.p,cmd.kind,cmd.power,cmd.opts);
   else if(cmd.p===p)this.action(cmd.kind,cmd.power,cmd.opts,t);
  }
  if(this.owner===p){
   const link=this.oneTwos[t];
   if(link&&link.until>this.elapsed&&link.receiver===p&&!link.passer.out){
    this.oneTwos[t]=null;this._pass(p,link.passer,true,'through',{target:link.passer});if(link.request)this._focus(p,true);
   }
  }
  return true;
 }
 _spin(b,dt,ground){
  const r=b.radius,v=hypot(b.vx,b.vy);
  const factor=ground?1:min(1,dt*4.8),roll=ground?1:b.dip>.94?.8:b.vz>1?-.43:.46;
  b.spinX+=(-b.vy*roll/r-b.spinX)*factor;
  b.spinY+=(b.vx*roll/r-b.spinY)*factor;
  b.spinZ*=exp(-dt*.9);
  b.spin=v/r;
 }
 _physics(b,dt){
  const r=b.radius,air=b.z>r+.015||b.vz>.18;
  const decay=exp(-(air?.075:this.roll)*dt);
  b.x+=b.vx*dt;b.y+=b.vy*dt;
  const g=this.gravity+b.dip;b.z+=b.vz*dt-.5*g*dt*dt;b.vz-=g*dt;
  if(air){b.vx+=this.wind.x*dt;b.vy+=(this.wind.y+b.curve)*dt}
  b.curve*=exp(-dt*(air?.44:4));b.dip*=exp(-dt*(air?.24:4));
  b.vx*=decay;b.vy*=decay;
  if(b.z<=r){
   b.z=r;
   if(b.vz<-.95){
    const hit=abs(b.vz);
    if(hit>1.4)this._emit('bounce',b===this.ball?this.ballTouch:b.by,'',{speed:hit,ball:b});
    b.vz=hit*this.bounce;b.vx*=.95;b.vy=b.vy*.95+b.spinZ*.028;
   }else b.vz=0;
  }
  this._spin(b,dt,b.z<=r+.018);
  if(b.z<1.14+r)for(const o of this.obstacles){
   const d=dist(o,b);if(d>=o.radius+r||d<.0001)continue;
   const nx=(b.x-o.x)/d,ny=(b.y-o.y)/d;
   const dot=min(0,b.vx*nx+b.vy*ny);
   b.vx-=1.82*dot*nx;b.vy-=1.82*dot*ny;
   b.x=o.x+nx*(o.radius+r);b.y=o.y+ny*(o.radius+r);
   if(b===this.ball)this._ricochet();
  }
 }
 // Cushion incoming pace with a finite contact interval. In particular, a
 // diving keeper meets the ball at the glove, then gathers it to the chest.
 _cushion(p){
  const b=this.ball,h=p.hands,high=max(0,b.z-this.radius);
  const skill=h?rating(p,'handling','keep'):rating(p,'touch','skill');
  const duration=(h?.175:.199)-.084*skill+high*.053;
  const retained=(h?.072:.176)*(1.31-.57*skill);
  p.trap={time:duration,x:b.x,y:b.y,z:b.z,vx:b.vx*retained,vy:b.vy*retained,vz:b.vz*retained};
  p.controlT=duration;p.nextPlant=0;
  b.curve=b.dip=0;
  b.vx*=retained;b.vy*=retained;b.vz*=retained;
 }
 _gather(p,b,x,y,z,dt){
  const trap=p.trap;
  if(!trap||dt<=0)return false;
  const u=n01(1-p.controlT/trap.time),w=smooth(u);
  const tangent=trap.time*u*(1-u)*(1-u);
  const ox=b.x,oy=b.y,oz=b.z;
  b.x=trap.x+(x-trap.x)*w+trap.vx*tangent;
  b.y=trap.y+(y-trap.y)*w+trap.vy*tangent;
  b.z=max(this.radius,trap.z+(z-trap.z)*w+trap.vz*tangent);
  b.vx=(b.x-ox)/dt;b.vy=(b.y-oy)/dt;b.vz=(b.z-oz)/dt;
  this._spin(b,dt,b.z<=this.radius+.018);
  if(u>=1){
   p.trap=null;p.touchTick=0;p.leg=Math.floor(p.stride/PI);
   b.vx=p.vx;b.vy=p.vy;b.vz=0;b.spinZ=0;
  }
  return true;
 }
 // The animation lands opposite boots at successive multiples of pi. Use
 // its stride length, lateral offset and leg scale to predict the next touch.
 _carry(dt,snap=false){
  const p=this.owner,b=this.ball;
  const v=hypot(p.vx,p.vy),dx=cos(p.angle),dy=sin(p.angle),touch=rating(p,'touch','skill');
  const hands=p.hands&&inBox(p);p.hands=hands;
  if(snap){p.trap=null;p.controlT=0;p.nextPlant=0}
  if(hands){
   const x=p.x+dx*.34,y=p.y+dy*.34+p.dive*.72,z=1+p.jump-.43*abs(p.dive);
   if(this._gather(p,b,x,y,z,dt))return;
   Object.assign(b,{x,y,z,vx:p.vx,vy:p.vy,vz:0,spin:0,spinX:0,spinY:0,spinZ:0});
   return;
  }
  const run=min(1,v/5.9),walk=min(1,v/2.8),scale=bootScale(p),speed=n01(v/8.1);
  const step=.45*walk+.55*run,leg=Math.floor(p.stride/PI);
  const side=leg%2?-1:1,arc=n01((v-6.05)/2.1);
  const extension=this.radius+(.12+step*(.31+.125*run))*scale+.218*(1-step)+arc*(.058+.08*(1-touch))-p.shield*.112;
  const lateral=-(.12*scale+.032*p.shield)*side; // even strides are the right boot, on the right of the body
  const x=p.x+dx*extension+dy*lateral,y=p.y+dy*extension-dx*lateral;
  if(this._gather(p,b,x,y,this.radius,dt))return;
  if(!snap)this._physics(b,dt);
  if(!this.owner)return;
  if(snap){
   Object.assign(b,{x,y,z:this.radius,vx:p.vx,vy:p.vy,vz:0,curve:0,dip:0,spinZ:0});
   p.touchTick=.055;p.leg=leg;p.plantAngle=p.angle;return;
  }
  if(p.airTouch>0&&b.z>this.radius+.045)return;
  if(dist(p,b)>1.86+this.radius&&p.feint<=0){
   this._ricochet();return;
  }
  const shift=hypot(x-b.x,y-b.y);
  const changing=abs(angle(p.angle,p.plantAngle||0))>.46;
  const paceMismatch=hypot(b.vx-p.vx,b.vy-p.vy);
  const plant=p.leg!==leg&&leg>=(p.nextPlant||0);
  // A sharp stop or turn calls for a checking touch before the next stride.
  const close=(b.x-p.x)*dx+(b.y-p.y)*dy<extension-.24;
  const check=changing||paceMismatch>(v<4?1.85:3.3)||shift>1.12||p.feint>.23||close;
  if(plant||p.touchTick<=0&&(check||v<.8||shift>.63&&leg>=(p.nextPlant||0))){
   if(plant)p.kickFoot=side;
   p.leg=leg;p.plantAngle=p.angle;
   // On an open sprint, occasionally push through two intervening steps.
   const stretch=plant&&arc>.76&&leg%5===1&&abs(p.turnRate||0)<.36&&
    this.roll<1&&!p.shield&&!p.feint&&dist(p,this._near(1-p.team,p,true))>4.6;
   p.nextPlant=leg+(stretch?3:1);
   const speedPhase=gait(v);
   const span=clamp((PI*p.nextPlant-p.stride)/max(.15,speedPhase),.079,stretch?.76:v<1?.12:.46);
   const turn=clamp((p.turnRate||0)*span,-.53,.53);
   const tx=cos(p.angle+turn),ty=sin(p.angle+turn);
   const vx=p.vx*cos(turn*.5)-p.vy*sin(turn*.5),vy=p.vy*cos(turn*.5)+p.vx*sin(turn*.5);
   const nextSide=v>.85?-lateral:lateral;
   const leadX=p.x+vx*span+tx*extension+ty*nextSide;
   const leadY=p.y+vy*span+ty*extension-tx*nextSide;
   // Invert the drag integral to reach the other boot under rolling friction.
   b.vz=v>3?.24+speed*(stretch?.43:.22):0;b.curve=b.dip=0;
   const air=min(span,max(0,(b.vz-.18)/this.gravity));
   const roll=span-air;
   const reach=air+exp(-.075*air)*(1-exp(-this.roll*roll))/this.roll;
   b.vx=vx+clamp((leadX-b.x)/reach-vx,-5.6,5.6);
   b.vy=vy+clamp((leadY-b.y)/reach-vy,-5.6,5.6);
   p.touchTick=v<1?.09:check?.048:.093;
  }
  if(v<.8&&shift<.12){b.vx*=exp(-dt*12);b.vy*=exp(-dt*12)}
 }
 _ricochet(){
  this.owner=this.target=this.flight=null;this.guard=this.age=this.nextPlan=0;
 }
 // Sweep the incoming ball relative to the moving keeper. A body block
 // uses a compact chest volume. Each glove follows a separate reach from
 // the shoulder, with extra extension only on the chosen side of a dive.
 _keeperContact(p,b,old,dt,manual){
  if(abs(p.x-b.x)>1.8+b.radius||abs(p.y-b.y)>3.65)return null;
  const facing=dir(p.team),scale=bootScale(p),lean=abs(p.dive),jump=p.jump;
  const speedX=b.x-old.x-p.vx*dt,front=.32*scale;
  const crossing=abs(speedX)>.00001?n01((p.x-p.vx*dt+front*facing-old.x)/speedX):1;
  const x=old.x+(b.x-old.x)*crossing,y=old.y+(b.y-old.y)*crossing;
  const z=max(b.radius,old.z+(b.z-old.z)*crossing);
  const depth=(x-p.x+p.vx*dt*(1-crossing))*facing;
  const lateral=y-p.y+p.vy*dt*(1-crossing),direction=lateral<0?-1:1;
  const extension=max(0,p.dive*direction);
  const skill=rating(p,'diveRating','keep'),agile=rating(p,'reflex','keep');
  const torsoY=p.dive*.33,torsoTop=scale*(1.7-lean*.62)+jump;
  const body=abs(lateral-torsoY)<.36*scale+b.radius&&depth>-.26-b.radius&&depth<.34+b.radius&&
   z<torsoTop+b.radius&&z>jump*.7-b.radius;
  const boost=this.arcade==='keeper'?.55:0;
  const radius=b.radius+.15+.06*agile+boost*.51;
  // Standing, his arms cover about a metre either side. A full dive adds the rest.
  const side=manual?1:p.team&&!this.duel?[.56,.58,.6,.64][this.difficulty]:.6;
  const span=scale*(.62+.17*skill+extension*side-lean*.073)+boost*.49+(this.flight?.near||0)*(1-lean)-(this.arcade==='minigoal'?.42:0); // a tiny goal needs a smaller keeper
  const available=lean&&!extension?span*(1-.58*lean):span;
  const stretch=abs(lateral);
  const across=max(0,stretch-available),high=scale*(1.73-.16*lean)+jump+boost*.29;
  const above=max(0,z-high),below=max(0,.28+max(0,jump-.12)-z);
  const gloveDepth=depth-front;
  const hand=across*across+above*above+below*below+gloveDepth*gloveDepth<radius*radius;
  if(!body&&!hand)return null;
  return {x,y,z,side:direction,hand,body,stretch:n01(stretch/(available+radius)),
   tip:hand&&(!body&&(stretch>available-.04||z>high-.12)),reach:extension};
 }
 _parry(p,b,f,punch=false,hit=null){
  const t=p.team,s=dir(t),side=hit?.side||Math.sign(b.y-p.y)||1,rescue=this._bound(f,b);
  this._onTarget(f);
  if(f?.type==='shot')this._count(p,'saves');
  // Resolve the incoming momentum along an outward-facing hand normal.
  // Fingertips guide the shot wide. A centered block stays much closer.
  const speed=hypot(b.vx,b.vy,b.vz),glance=hit?.stretch??.58;
  const post=this.goalWidth*.5,out=Math.sign(b.y-C)||side,wide=abs(b.y-C),r=b.radius;
  const over=b.z>this.goalHeight-.95&&b.z>1.25,round_=wide>post-2.1;
  let kind=punch?'punch':'parry';
  if(!punch&&f?.type==='shot'&&(over||round_)&&(glance>.5||over)&&this._rand()<.62+.3*rating(p,'diveRating','keep')){
   // Over the bar or round the post: turn the ball the short way out of play.
   const gap=max(.2,world(t,b.x))+r+.12,up=over&&(!round_||this._rand()<.65);
   let T=gap/clamp(speed*.5,6,12);
   if(!up)T=max(T,(post+.42-wide)/8.5);
   b.vx=-s*gap/T;
   if(up){b.vz=clamp((this.goalHeight+r+.3-b.z)/T+.5*this.gravity*T,2.6,9.5);b.vy*=.3}
   else{b.vy=out*max(2.4,(post+.42-wide)/T);b.vz=clamp(b.vz*.25+.7,.3,2.6)}
   b.spinZ=clamp(out*speed*.3,-12,12);kind='tip';
  }else{
   const aim=.57+.69*glance+.08*(this._rand()-.5);
   const spin=b.spinZ*.05,quick=rating(p,'handling','keep');
   const returnSpeed=punch?clamp(speed*.56,7.5,16):clamp(speed*(.32+.09*glance+.06*quick),2.4,16);
   const high=hit?.tip&&b.z>1.74;
   b.vx=s*returnSpeed*cos(aim);
   b.vy=side*returnSpeed*sin(aim)+.13*b.vy+spin;
   b.vz=punch?4.4:high?3.18+.062*speed:clamp(-.26*b.vz+glance*2.2+.32,.28,3.45);
   b.spinZ=clamp(.13*b.spinZ+side*speed*.24,-12,12);
  }
  b.curve=b.dip=0;
  this._gesture(p,kind,kind==='tip'?.5:.42);this.ballTouch=p;p.cooldown=kind==='tip'?.5:.17;
  this._ricochet();this.live=rescue&&{...rescue,saver:p};
  this._emit('save',p,punch?'Punched away!':kind==='tip'?'Tipped away!':'Parried!',{kind});
 }
 _strikeContact(f,dt){
  const c=f.contact,p=f.by,b=this.ball;
  c.time+=dt;
  // Keep the animation clock on the very same instant as the ball.
  p.kick=max(0,(f.type==='shot'?1:clock.passK)-c.time/clock.kick);
  const air=c.up!=null,progress=n01(c.time/c.duration),w=air?progress:smooth(progress);
  const dx=cos(c.theta),dy=sin(c.theta),scale=bootScale(p);
  // A player's right is (-sin, cos) here, and kickFoot 1 is the right boot.
  const side=air&&c.out<.5?0:-p.kickFoot*.118*scale,r=this.radius;
  const extension=(air?c.out:f.type==='shot'?.651:.516)*scale+r;
  // A crossing step may take a little extra reach. Do not pull a ball
  // through a touchline or back through a defender during that step.
  const x=clamp(p.x+dx*extension+dy*side,.09,L-.09);
  const y=clamp(p.y+dy*extension-dx*side,.09,W-.09);
  b.x=c.x+(x-c.x)*w;b.y=c.y+(y-c.y)*w;
  b.z=max(r,c.z+((air?c.up:r)-c.z)*w);
  if(progress<1)return 0;
  // Rotate the release velocity by the angle change during the step.
  const turn=atan2(f.ty-b.y,f.tx-b.x)-c.theta;
  const vx=b.vx,vy=b.vy;
  b.vx=vx*cos(turn)-vy*sin(turn);b.vy=vx*sin(turn)+vy*cos(turn);
  f.contact=null;
  if(f.clear)this.flight=null; // headed clear, meant for nobody
  this._emit('contact',p,'',{kind:f.kind,type:f.type,speed:hypot(b.vx,b.vy),ball:b});
  return max(0,c.time-c.duration);
 }
 _loose(dt){
  const b=this.ball;let f=this.flight;
  if(f?.contact){dt=this._strikeContact(f,dt);if(dt<=0)return;f=this.flight}
  if(f)f.age+=dt;
  const old=f?.type==='shot'?{x:b.x,y:b.y,z:b.z,vz:b.vz,g:this.gravity+b.dip}:null;
  this._physics(b,dt);
  // The centre crosses the goal plane before the whole ball is out. Capture
  // the actual path there, independently of the later goal or restart event.
  if(old&&this.flight===f){
   const team=f.by.team,line=world(team,L),dx=b.x-old.x;
   if(dx*dir(team)>0&&world(team,old.x)<=L&&world(team,b.x)>=L){
    const shot=this.shotMap[f.shotIndex],at=n01((line-old.x)/dx),time=dt*at;
    if(shot&&shot.goalY==null){
     shot.goalY=old.y+(b.y-old.y)*at;
     shot.goalZ=max(b.radius,old.z+old.vz*time-old.g*time*time*.5);
    }
   }
  }
  if(this._bounds())return;
  if(this._sky())return;
  let candidate=null,best=Infinity,glove=null;
  for(const p of this.players){
   if(p.out||p.dazed>0||p.dummy>0||p===this.ballTouch&&p.cooldown>0||p===f?.by&&f.age<.25)continue;
   const keeper=p.gk&&inBox(p,.4);
   const target=p===this.target,own=p.team===this.possession;
   if(!own&&f?.type==='pass'&&this.target?.calling>0&&f.age<.086)continue;
   if(f?.type==='shot'&&own&&f.age<1.45)continue;
   if(!own&&f?.type==='pass'&&f.by.gk&&f.age<.27)continue;
   if(!target&&own&&f?.type==='pass'&&this.target&&f.age<.28)continue;
   const d=dist(p,b),manual=this._controlled(p)&&this._locked(p.team)===p;
   if(keeper&&old&&!own){
    if(f.beaten)continue;
    const hit=this._keeperContact(p,b,old,dt,manual);
    if(!hit)continue;
    const bias=d-.53;
    if(bias<best){candidate=p;best=bias;glove=hit}
    continue;
   }
   const dive=p.dive*(b.y-p.y)>0?abs(p.dive):0,shot=f?.type==='shot';
   const reach=keeper?.6+.48*rating(p,'keep')+dive*(manual?1.4:.88)+(this.arcade==='keeper'?.58:0):
    p.tackle>0&&!own?.98:target?1.13+.43*rating(p,'control','skill'):own?.78:shot?.5+.2*rating(p,'def'):.49+.4*rating(p,'intercept','def');
   if(d>reach+b.radius-.11)continue;
   // Point blank he can only get in the way, not pluck it off the boot.
   if(!own&&f?.type==='pass'&&f.age<.2){const v=hypot(b.vx,b.vy)||1,ax=((p.x-b.x)*b.vx+(p.y-b.y)*b.vy)/v;if(ax<-.05||abs((p.x-b.x)*b.vy-(p.y-b.y)*b.vx)/v>.42)continue}
   const height=keeper?1.65+p.jump+.4*rating(p,'keep'):target?(p.height||178)*.01+.31*rating(p,'jumpRating','heading'):own?1.32:shot?1.72:1.43;
   if(b.z>height+b.radius-.1)continue;
   const bias=d-(target?.43:keeper?.52:0);
   if(bias<best){best=bias;candidate=p;glove=null}
  }
  if(this.target&&this.flight?.age>2.9)this.target=null;
  if(!candidate)return;
  const p=candidate,target=p===this.target,own=p.team===this.possession;
  if(glove){b.x=glove.x;b.y=glove.y;b.z=glove.z}
  const speed=hypot(b.vx,b.vy),skill=rating(p,'touch','skill');
  const queued=this[p.team?'pending2':'pending'];
  if(p.gk&&!own&&inBox(p,.4)&&f){
   const hands=rating(p,'handling','keep'),shot=f.type==='shot';
   if(shot&&glove?.tip&&this._rand()<n01((speed-16)*.026)*(1.25-hands)+(p.team&&!this.duel?[.16,.09,.02,0][this.difficulty]:.02)){
    // He got a hand to it, but not enough of one.
    f.beaten=true;b.vx*=.9;b.vy+=glove.side*.9;b.vz+=.5;return;
   }
   const punch=!shot&&b.z>1.24&&dist(this._near(1-p.team,p,true),p)<3&&this._rand()>hands-.25;
   const spill=speed<9?0:n01((speed-15)*.032+(this.wet?.13:0)+abs(p.dive)*.27+
    (glove?.tip?.48:glove&&!glove.hand?.3:0)+(glove?.stretch>.8?.2:0)+.33*(1-hands)-
    (p.trait==='Safe Hands'?.15:0));
   if(punch||shot&&this._rand()<spill){this._parry(p,b,f,punch,glove);return}
  }else if(!own&&f?.type==='shot'&&speed>9){this._block(p,f,speed);return}
  else if(!own&&f?.type==='pass'&&!p.gk&&speed>11&&this._rand()<(f.age<.2?.75:0)+.2+(speed-14)*.035+.3*(1-rating(p,'intercept','def'))-(p.tackle>0?.1:0)){
   // Got a toe to it. Near your own line that usually means a corner.
   const home=forward(p),side=b.y>p.y?1:-1,wide=abs(p.y-C)>this.goalWidth*.5,a=(this._rand()-.5)*1.5+(home<12?.5*side:0);
   const c=cos(a),s=sin(a),vx=b.vx,keep=home<BOX+3&&vx*dir(p.team)<4?.42:-.12;
   // A cross charged down by the man on the wing flies behind more often than not.
   if(home<BOX+2&&wide&&this._rand()<(K<.85?.15:.55)){this._count(p,'interceptions');this._behind(p);return}
   b.vx=vx*keep-b.vy*s*.4;b.vy=b.vy*.45*c+side*speed*(.2+.22*this._rand());b.vz=.6+this._rand()*2.6;b.curve=b.dip=0;
   this._count(p,'interceptions');this._ricochet();this.ballTouch=p;this.possession=p.team;this.assist=null;p.cooldown=.24;p.receive=1;return;
  }
  if(!p.gk&&b.z>.56){
   const cmd=queued&&queued.p===p&&queued.until>=this.elapsed?queued:null;
   const automatic=!this._controlled(p)&&own&&target&&this._mouth(p.team,p.x,p.y)>.42&&forward(p)>L-15;
   if(automatic||cmd&&(aerial.includes(cmd.kind)||cmd.kind==='shoot')){
    const kind=cmd&&cmd.kind!=='shoot'?cmd.kind:b.z>1.34?'header':'volley';
    this[p.team?'pending2':'pending']=null;
    this._aerial(p,kind,cmd?.power??.65,cmd?.opts||{cpu:true,aim:this._pick(p,kind)});return;
   }
   if(b.z>1.3){p.jump=.22;this._gesture(p,'chest',.46)}
  }
  // First touch. Hard passes, a defender on your back, a bouncing ball and heavy feet all make it run away.
  if(!p.gk&&f){
   const eased=target&&this._controlled(p)&&this.assists.passing?.3:1;
   const slip=(1.04-skill)*(.05+max(0,speed-12)*.042+.42*this._press(p)+(b.z>.5?.12:0))*eased+(this.wet?.02:0);
   if(this._rand()<slip){
    const run=hypot(p.vx,p.vy),a=atan2(b.vy,b.vx)+(this._rand()-.5)*1.5,out=2+speed*.14+run*.45;
    this._touched(p,f);
    b.vx=cos(a)*out+p.vx*.3;b.vy=sin(a)*out+p.vy*.3;b.vz=.5+this._rand()*.9;b.curve=b.dip=0;
    this._ricochet();this.ballTouch=p;this.possession=p.team;p.cooldown=.16;p.receive=1;return;
   }
  }
  this._receive(p);
 }
 // A heavy touch still completes the pass. It only fails to keep the ball.
 _touched(p,f){
  if(f.type==='pass'&&f.by!==p&&f.by.team===p.team&&!f.offside){
   this._count(f.by,'completed');this._emit('completed',p,'',{from:f.by,kind:f.kind});this.assist=f.by;
  }else if(f.by.team!==p.team)this.assist=null;
 }
 // A body in the way. Square blocks bounce out, others skid behind, loop up, or wrong-foot the keeper.
 _block(p,f,speed){
  const rescue=f.bound||this._bound(f,this.ball);
  const b=this.ball,t=p.team,s=dir(t),side=b.y>=p.y?1:-1,roll=this._rand(),home=forward(p);
  this._impact(f,'block');this._count(p,'blocks');this.ballTouch=p;p.cooldown=.24;
  b.dip=b.curve=0;
  if(roll<.12&&home>3){
   // Deflected: the shot is still alive on a new line.
   const a=side*(.1+.2*this._rand()),vx=b.vx;
   b.vx=(vx*cos(a)-b.vy*sin(a))*.74;b.vy=(b.vy*cos(a)+vx*sin(a))*.74;b.vz=max(b.vz,.4)+this._rand()*2;
   f.err=(f.err||0)+side*1.4;f.age=0;f.delay=.24;f.deflected=true;f.bound=rescue;
   const shot=this.shotMap[f.shotIndex];if(shot)shot.result='miss';
   this._emit('block',p,'Deflected!',{deflected:true});return;
  }
  if(roll<.12+(home<14?.46:.2)){
   // Behind means past the post or over the bar, not into his own net.
   const back=speed*(.3+.2*this._rand()),T=(home+b.radius+.2)/back,out=Math.sign(b.y-C)||side,post=this.goalWidth*.5+.5-abs(b.y-C);
   b.vx=-s*back;b.vy=side*speed*(.24+.26*this._rand());b.vz=1.6+this._rand()*3.6;
   if(abs(b.y+b.vy*T-C)<this.goalWidth*.5+.4){
    if(post/T<11)b.vy=out*max(3,post/T);
    else{b.vz=(this.goalHeight+.5-b.z)/T+.5*this.gravity*T;if(b.vz>10){b.vx=s*speed*.3;b.vz=2.5}}
   }
  }else{
   b.vx=s*speed*(.16+.24*this._rand());b.vy=b.vy*.3+side*speed*.3*this._rand();b.vz=.6+this._rand()*3;
  }
  this._ricochet();this.live=rescue;this._emit('block',p,'Blocked!');
 }
 // Was this shot going in? If a keeper or defender then only helps it over the line, it is still the shooter's goal.
 _bound(f,b){
  if(f?.type!=='shot')return null;
  if(f.bound)return f.bound;
  const t=f.by.team,T=(world(t,L)-b.x)/(b.vx||1e-6);
  if(T<0||T>2.5)return null;
  const y=b.y+b.vy*T+.45*b.curve*T*T,z=b.z+b.vz*T-.5*(this.gravity+b.dip)*T*T;
  return abs(y-C)<this.goalWidth*.5&&z<this.goalHeight?{by:f.by,shot:f.shotIndex}:null;
 }
 _bounds(b=this.ball){
  const r=b.radius,extra=b!==this.ball;
  if(b.x>r+.15&&b.x<L-r-.15&&b.y>=-r&&b.y<=W+r)return false;
  const right=b.x>L/2,end=right?L:0,t=right?0:1;
  const by=(extra?b.by:this.ballTouch)||this._near(t,b,true),post=this.goalWidth*.5,bar=this.goalHeight;
  const d=abs(b.y-C),gap=r+.061;
  if(abs(b.x-end)<gap+abs(b.vx)/60&&b.vx*dir(t)>0){
   const hitsPost=abs(d-post)<gap&&b.z<=bar+gap;
   if(hitsPost||d<post+gap&&abs(b.z-bar)<gap){
    b.x=end-dir(t)*(gap+.05);b.vx=-dir(t)*max(2.4,abs(b.vx)*.65);
    if(!hitsPost)b.vz=(b.z>bar?1:-1)*(abs(b.vz)+1.36);
    else b.vy+=Math.sign(b.y-C)*(d-post)*42;
    if(!extra){
     this._impact(this.flight,'post',b);
     if(this.owner)this.owner.dazed=.21;
     this._ricochet();
    }
    this._emit('post',by,'Off the frame!',{bar:!hitsPost});return true;
   }
  }
  if(b.x < -r||b.x>L+r){
   if(d<post-r&&b.z<bar-r&&(extra||!this.flight?.indirect)){this._goal(t,b,by);return true}
   if(extra){b.x=clamp(b.x,r,L-r);b.vx*=-.82;return true}
   this._impact(this.flight,'miss',b);this._narrow(this.flight,t);
   const corner=by.team!==t;
   this._restart(corner?'Corner':'Goal kick',corner?t:1-t,corner?end-dir(t)*.36:end-dir(t)*P.six.d*.86,
    corner?(b.y<C?.38:W-.38):C);
   return true;
  }
  if(b.y < -r||b.y>W+r){
   if(extra){b.y=clamp(b.y,r,W-r);b.vy*=-.82;return true}
   if(abs(b.x-end)<2)this._impact(this.flight,'miss',b);
   this._restart('Throw-in',1-by.team,clamp(b.x,1.1,L-1.1),b.y<C?.25:W-.25);
   return true;
  }
  return false;
 }
 // Tell the crowd when a shot only just misses.
 _narrow(f,t){
  if(f?.type!=='shot'||f.by.team!==t)return;
  const shot=this.shotMap[f.shotIndex];if(shot?.goalY==null)return;
  const wide=abs(shot.goalY-C)-this.goalWidth*.5,over=shot.goalZ-this.goalHeight;
  if(wide>0&&wide<1.15&&over<.7)this._emit('near',f.by,'Just wide!',{side:'wide',dist:round(wide)});
  else if(wide<=0&&over>-.1&&over<1)this._emit('near',f.by,'Just over!',{side:'over',dist:round(max(0,over))});
 }
 _goal(t,b=this.ball,by=this.ballTouch){
  const extra=b!==this.ball,f=this.flight;
  // Parried or deflected in: the shooter's goal if it was going in anyway. Going wide, it is an own goal.
  const live=extra?null:f?.deflected?f.bound:this.live,credit=live?.by.team===t&&by?.team!==t?live:null;
  const p=credit?credit.by:by||this._near(t,b,true),own=p.team!==t;
  if(credit&&!f){
   const shot=this.shotMap[credit.shot],k=credit.saver;
   if(shot)Object.assign(shot,{result:'goal',impactX:b.x,impactY:b.y,impactZ:b.z});
   if(k){this._count(k,'saves',-1)}else this._count(p,'onTarget'); // not much of a save
  }
  if(this.advantage&&this.advantage.team!==t&&this._recall())return;
  const assist=!extra&&!own&&this.assist!==p&&this.assist?.team===t?this.assist:null;
  this.score[t]++;this.stats[t].goals++;
  if(!own){
   p.goals++;p.cheer=1;p.celebrate=true;
   if(extra){if(b.shot)this._count(p,'onTarget')}else this._onTarget(this.flight);
   if(!extra)this._impact(this.flight,'goal',b);
   if(assist)this._count(assist,'assists');
   for(const q of this.teams[t])if(!q.out&&q!==p&&dist(q,p)<9)q.cheer=.72;
  }
  this.net={team:1-t,y:b.y,z:b.z,force:n01(hypot(b.vx,b.vy)/26),age:0};
  if(extra){
   const index=this.extraBalls.indexOf(b);
   this.extraBalls[index]=this.ball;this.ball=b;
  }
  this.phase='goal';this.wait=3.1;this.possession=t;this.next=1-t;this.ballTouch=p;
  this.owner=this.target=this.pending=this.pending2=this.advantage=null;
  this._emit('goal',p,'GOAL!',{team:t,ownGoal:own,assist,extra});
 }
 _extras(dt){
  for(const b of this.extraBalls){
   this._physics(b,dt);b.immune-=dt;
   if(this._bounds(b)){if(this.phase!=='play')return;continue}
   if(b.immune>0)continue;
   for(const p of this.players){
    if(p.out||p.dazed>0||b.z>(p.gk?2.18:1.67)||dist(p,b)>(p.gk?1.35:1.02))continue;
    if(p.gk&&b.shot&&b.by.team!==p.team){
     this._count(b.by,'onTarget');this._count(p,'saves');
     this._emit('save',p,'Saved!',{kind:'parry'});
    }
    b.by=p;b.immune=.32;b.shot=forward(p)>L*.55;
    const theta=atan2(C+this._rand()*9-4.5-p.y,world(p.team,L)-p.x);
    b.vx=cos(theta)*(b.shot?22:11);b.vy=sin(theta)*(b.shot?22:11);b.vz=b.shot?3.4+this._rand()*1.6:1.2;
    if(b.shot)this._count(p,'shots');p.kick=clock.contactK;this._gesture(p,'shoot',clock.kick);break;
   }
  }
 }
 // Team decisions run on a short cadence. Motion and collision detection run at
 // 60 Hz, so an intercepted pass can change the plan immediately.
 _plan(){
  this.nextPlan=this.elapsed+.14;
  this._drop();
  this.edge=[this._offsideLine(0),this._offsideLine(1)];
  const b=this.ball,spot=this.owner||point(clamp(b.x+b.vx*.24,.35,L-.35),clamp(b.y+b.vy*.24,.35,W-.35));
  for(let t=0;t<2;t++){
   const side=this._outfield(t),tactic=this.tactics[t],depth=world(t,b.x),n=side.length,lvl=this.cpu[t];
   const chasing=this.score[t]<this.score[1-t]&&this.time>this.regulation*.62;
   const protect=this.score[t]>this.score[1-t]&&this.time>this.regulation*.76;
   const press=this.pressTime[t]>0||tactic==='press'||chasing||!t&&this.pressure==='high';
   const selected=this._selected(t);
   const hold=tactic==='defend'||protect||!t&&this.pressure==='low';
   const push=chasing||tactic==='attack',line=this.edge[t];
   let best=Infinity,second=Infinity,who=null,cover=null;
   for(const p of side){
    // The man on the wrong side of the ball is a poor choice to close it down.
    const d=dist(p,spot)+p.dazed*4+(p===selected&&this._manual(t)?1:0)+(this.possession!==t&&forward(p)>depth+.6?[1.6,2.4,3.4,4][this.guardLevel[t]]:0)
     -(p===this.chase[t]?.55:0)-rating(p,'awareness','def')*.86;
    if(d<best){cover=who;second=best;who=p;best=d}else if(d<second){second=d;cover=p}
    p.press=false;
   }
   this.chase[t]=who||this._gk(t);
   if(this.pressTime[t]>0&&selected!==who&&selected!==cover&&who)who.press=true;
   else if(press&&cover)cover.press=true;
   // Two on the ball in front of your own goal, one everywhere else.
   else if(cover&&this.owner?.team===1-t&&depth<BOX+[0,3,5,7][this.guardLevel[t]]&&second<7)cover.press=true;
   const marking=[],care=this.guardLevel[t],tight=[.55,.78,1,1.12][care];
   for(const p of side){
    const order=t?null:this.instructions[p.id];
    const lane=p.lane,same=lane*(b.y-C)>=0,wide=tactic==='wide'?1.28:1;
    let u,y;
    if(this.possession===t){
     const overlap=same&&abs(lane)>.55&&p.line<2&&depth>L*.5&&depth<L-10*S&&!hold&&
      (order==='overlap'||tactic==='wide'||push||Math.sin(this.elapsed*.84+p.slot)>.62);
     if(p.line===0&&!overlap){
      u=clamp(depth-(hold?15:push?9:12)*S,8*S,(hold?.48:.61)*L)+(p.slot%2?-.85:.85);
      y=C+lane*8.3*J*wide+(b.y-C)*.27;
      // Full backs stretch a big pitch. The one on the ball side joins in, the far one tucks round.
      if(n>7&&abs(lane)>.9){y=C+lane*(same?14.6:11)*J;if(depth>L*.32)u+=(same?9:1.5)*S}
     }else if(p.line===1&&!overlap){
      const pivot=n>5&&(p.band<0||abs(lane)<.34&&p.band<=0);
      u=clamp(depth+(pivot?-7:depth<26*K||same&&abs(lane)>.6?6:-4)*S+(push?3:hold?-4:0),13*K,L-11*S);
      y=C+lane*11*J*wide-(b.y-C)*(abs(lane)<.5?(pivot?-.25:.48):.24);
     }else{
      const stretch=tactic==='counter'?4:tactic==='possession'?-3:0;
      u=clamp(depth+(same?11:8)*S+stretch+sin(this.elapsed*.91+p.slot)*1.6,L*.46,L-5);
      y=C+lane*clamp(13.4-(depth/K-20)*.25,3.9,12)*J*wide+(b.y-C)*.16;
      // Forwards play on the shoulder of the last man, but one comes short when his defence is under the cosh.
      if(K>1.05&&depth>L*.22)u=max(u,min(line-.9,depth+24*S));
      if(depth<L*.4&&abs(lane)<.4&&n>4){u=min(u,depth+12*S);y=C+(b.y-C)*.45+lane*4}
      if(overlap){y=C+Math.sign(lane)*15*J;u=min(L-4,depth+9*S)}
      if(depth>L-15*S&&abs(b.y-C)>6*J&&!overlap&&!same){u=L-7+p.slot%2*2.4;y=C+lane*3.4}
      else if(depth>L-12*S&&abs(y-b.y)<6){u=L-14;y=C+(lane||-Math.sign(b.y-C))*9*J}
     }
     if(this.offside)u=min(u,max(depth,line-.8));
     // Create diagonal passing lanes and avoid following a marker.
     let x=world(t,u);
     for(const q of this.teams[1-t]){
      if(q.out||hypot(q.x-x,q.y-y)>3.3)continue;
      y+=q.y>=y?-2.4:2.4;
     }
     if(abs(y-b.y)<2.4&&abs(x-b.x)<9)y+=(p.slot%2?-1:1)*3;
     if(this.flight?.type==='shot'&&p.line>0){
      u=L-8+(p.slot%3);y=C+lane*4;
     }
    }else{
     const offset=(hold?-2:press?2.3:0)*S;
     if(p.line===0){
      u=clamp(depth*.64-1+offset,3.1,25*K);
      y=C+lane*clamp(depth/K*.26,3.1,8.4)*J*(n>7?1.08:1)+(b.y-C)*.34;
     }else if(p.line===1){
      u=clamp(depth-4.7*S+offset+p.band*.35,7.1,35*K);y=C+lane*8.6*J+(b.y-C)*.5;
     }else{
      u=clamp(depth+5*S+offset,(hold?13:20)*K,44*K)+(p.slot%2?-2.3:2.3);
      y=C+lane*8*J+(b.y-C)*.32;
     }
     if(p!==who&&!p.press&&(p.line<2||order==='mark')){
      let danger=18,qBest=null;
      for(const q of this.teams[1-t]){
       if(q.out||q.gk||q===this.owner||marking.includes(q))continue;
       const width=abs(q.y-y),ahead=world(t,q.x);
       const score=width+abs(ahead-u)*.85+ahead*.16/K-rating(q,'shot')*2-(q.runTime>0?2.5:0);
       if(width<10&&abs(ahead-u)<12&&score<danger){qBest=q;danger=score}
      }
      if(qBest){
       marking.push(qBest);
       const run=qBest.runTime>0?.2:0,near=nearOwn(world(t,qBest.x));
       const weight=min(.97,((order==='mark'?.62:.31)+.33*rating(p,'positioning','def')+run+.2*near)*tight);
       const mx=world(t,qBest.x)+(run?qBest.vx*dir(t)*.3:0),my=qBest.y+(run?qBest.vy*.3:0);
       u=u*(1-weight)+clamp(mx-1.3,2.4,33*K)*weight;
       y=y*(1-weight)+(my+(b.y-my)*.16)*weight;
      }
     }
    }
    if(p.customSpot){u+=p.adjustX*.68*K;y+=p.adjustY*.76*J}
    if(order==='stay')u=min(u,26*K);
    if(order==='overlap'&&this.possession===t){u=max(u,depth+5);y=C+Math.sign(lane||1)*14*J}
    if(order==='free'){u+=sin(this.elapsed*.7+p.slot)*4;y+=cos(this.elapsed*.59+p.slot)*5}
    if(p.band&&this.possession===t)u+=p.band;
    if(this.possession===t)u+=rating(p,'positioning','ovr')*1.4-.94;
    if(!this.owner&&this.flight?.type==='shot'&&this.possession===t&&p.line>0){
     u=max(u,L-8.4+2.2*rating(p,'positioning'));y=C+lane*4;
    }
    p.anchorX=world(t,clamp(u,1.8,L-1.8));p.anchorY=clamp(y,1.8,W-1.8);
   }
   if(n>=3){
    this._cover(t,side);
    if(this.possession===t&&this.flight?.type!=='shot')this._outlets(t,side);
    this._spacing(t,side);
   }
   if(this.possession===t)this._runs(t,side,line);
  }
 }
 // Somebody always wants it in behind, down the outside or in the box. Runs start when the passer has time to look up.
 _runs(t,side,line){
  const o=this.owner;
  if(!o||o.gk||o.team!==t||this.elapsed<this.runAt[t]||this.age<.12)return;
  const lvl=this.cpu[t],u=forward(o),n=side.length,wide=abs(o.y-C)>6.5*J;
  if(this._press(o)>.78||u<L*.24)return;
  let active=0;for(const q of side)if(q.runTime>0)active++;
  if(active>=(n>7?3:n>3?2:1))return;
  let best=.55,run=null,x=0,y=0;
  for(const q of side){
   if(q===o||q.runTime>0||q.dazed>0||q.stamina<.22||this._controlled(q)&&this._stick(t)!==neutral&&hypot(this._stick(t).x,this._stick(t).y)>.1)continue;
   const order=t?null:this.instructions[q.id];if(order==='stay')continue;
   const d=dist(q,o),v=forward(q),s=Math.sign(q.y-C)||(q.slot%2?1:-1);
   if(d<4.5||d>32*S)continue;
   const legs=.4*rating(q,'pace')+.35*rating(q,'awareness','ovr')+this._rand()*.55;
   // In behind: a forward on the shoulder, or a midfielder arriving as the third man.
   if(q.line>0&&line-v<(q.line===2?5:9)*S&&line-v>-4&&line<L-6.5&&line>L*.4){
    const w=.35+legs+(q.line===2?.12:0)-abs(line-v)*.04-n01((abs(q.y-o.y)-16*J)/10)*.4;
    if(w>best){best=w;run=q;x=min(L-3.4,line+7.5*S);y=clamp(q.y+(C-q.y)*.34+(o.y-q.y)*-.1,2,W-2)}
   }
   // Round the outside of the man on the ball.
   if(q.line<2&&abs(q.lane)>.45&&q.lane*(o.y-C)>0&&wide&&v<u+2&&v>u-15*S&&u>L*.38){
    const w=.3+legs+(order==='overlap'?.5:0);
    if(w>best){best=w;run=q;x=min(L-4,u+11*S);y=C+s*(W*.5-2.4)}
   }
   // Fill the box when the ball is out wide.
   if(wide&&u>L-19*S&&q.line>0&&v<L-7&&v>L-26*S){
    const near=this.elapsed*3+q.slot&1,w=.5+legs;
    if(w>best){best=w;run=q;x=L-(near?4.2:7.4);y=C+(near?Math.sign(o.y-C)*2.6:-Math.sign(o.y-C)*(1+3*this._rand()))}
   }
  }
  if(!run)return;
  run.runX=world(t,x);run.runY=y;run.runTime=clamp(dist(run,{x:run.runX,y})/7+.35,.8,2.4);
  this.runAt[t]=this.elapsed+[1.4,1.2,.9,.6][lvl]*(n>7?.5:1);
 }
 // Where a high ball comes down to head height, when, and who goes up for it.
 _drop(){
  this.air=null;
  const b=this.ball,f=this.flight;
  if(this.owner||f?.type==='shot'||f?.contact||b.z<.9&&b.vz<3.4)return;
  const g=this.gravity+b.dip,disc=b.vz*b.vz+2*g*(b.z-1.95);
  if(disc<0)return;
  const time=(b.vz+sqrt(disc))/g;
  if(time<.05||time>2.8)return;
  const reach=(1-exp(-.075*time))/.075,x=b.x+b.vx*reach+.5*this.wind.x*time*time,y=b.y+b.vy*reach+.5*(this.wind.y+b.curve*.8)*time*time;
  if(x<-.5||x>L+.5||y<-.5||y>W+.5)return;
  const who=[[],[]],spot=point(x,y);
  for(let t=0;t<2;t++){
   const box=t===this.possession?world(t,x)>L-BOX-4:world(t,x)<BOX+4;
   const list=this._outfield(t).filter(p=>p.dazed<=0).map(p=>({slot:p.slot,late:dist(p,spot)/6.4-time-(p===this.target?.6:0)-rating(p,'heading')*.25}))
    .filter(q=>q.late<.5).sort((a,b)=>a.late-b.late);
   who[t]=list.slice(0,box?3:this.teams[t].length>7?2:1).map(q=>q.slot);
  }
  this.air={x,y,at:this.elapsed+time,who};
 }
 // Attack a dropping ball: arrive on time, then jump. Defenders keep themselves between ball and goal.
 _leap(p,dt){
  const a=this.air;
  if(!a||this.owner||!a.who[p.team].includes(p.slot))return false;
  const left=a.at-this.elapsed;if(left<-.12)return false;
  const s=dir(p.team),mine=p.team===this.possession,rank=a.who[p.team].indexOf(p.slot);
  const x=a.x-s*(mine?.3+rank*.8:.4+rank*.7),y=a.y+(rank?rank%2?.9:-.9:0);
  const d=hypot(x-p.x,y-p.y),need=d/max(.09,left);
  if(left<.25&&d<1.5)p.jump=max(p.jump,min(.14+.4*rating(p,'jumpRating','heading'),(.25-left)*2.5));
  if(this._controlled(p))return true;
  this._seek(p,x,y,clamp(need/6,.25,1),dt,true,need>5.8);
  return true;
 }
 // A holding midfielder temporarily fills the lane vacated by an overlapping
 // defender. Keep the assignment during a turnover until the runner returns.
 _cover(t,side){
  const attack=this.possession===t,depth=world(t,this.ball.x);
  for(const q of side){
   if(q.coverSlot==null)continue;
   const runner=this.teams[t][q.coverSlot];
   if(!runner||runner.out||q.runTime>0||this._controlled(q)||q===this.owner||q===this.target||
      this.elapsed>q.coverUntil||(runner.runTime<=0&&forward(runner)<forward(q)+1&&world(t,runner.anchorX)<depth+2))
    q.coverSlot=null;
  }
  if(attack)for(const p of side){
   if(p.line!==0||p===this.owner||p===this.target||p.runTime<=0&&world(t,p.anchorX)<depth+2)continue;
   const lane=p.lane;
   const held=side.find(q=>q.coverSlot===p.slot);
   if(held){held.coverUntil=this.elapsed+3.4;continue}
   let cover=null,best=Infinity;
   for(const q of side){
    if(q===p||q===this.owner||q===this.target||q.coverSlot!=null||q.runTime>0||q.line===0||this._controlled(q))continue;
    const score=abs(q.lane-lane)*4+forward(q)*.19+(q.line===2?5:0)-rating(q,'awareness','def')*2;
    if(score<best){best=score;cover=q}
   }
   if(cover){cover.coverSlot=p.slot;cover.coverUntil=this.elapsed+3.4}
  }
  for(const q of side){
   if(q.coverSlot==null||!attack&&this.chase[t]===q)continue;
   const p=this.teams[t][q.coverSlot];
   q.anchorX=world(t,clamp(depth-(attack?10:6)*S,5,(attack?34:24)*K));
   q.anchorY=clamp(C+p.lane*7.5*J+(this.ball.y-C)*.22,2,W-2);
  }
 }
 // Choose two distinct support angles, balancing passing lane, marker
 // distance and how far each teammate must leave the formation to get there.
 _outlets(t,side){
  const owner=this.owner||this.target;
  if(!owner||owner.gk||owner.team!==t||side.length<4)return;
  const origin={team:t,x:owner.x+owner.vx*.24,y:owner.y+owner.vy*.24};
  const u=world(t,origin.x),y=origin.y,cut=this.offside?max(u,this._offsideLine(t)-.68):L-3;
  const active=this.tactics[t],compact=active==='possession',wide=active==='wide';
  const first=this._selected(t),manual=this._manual(t);
  let used=null,dirX=0,dirY=0;
  for(let n=0;n<2;n++){
   let score=Infinity,choice=null,tx=0,ty=0;
   for(const p of side){
    if(p===owner||p===used||p===this.target||p.runTime>0||p.coverSlot!=null||manual&&p===first||p.dazed>0)continue;
    const order=t?null:this.instructions[p.id];
    if(order==='overlap'||order==='stay'||p.customSpot)continue;
    if(abs(p.x-origin.x)>26*S)continue;
    const aim=world(t,p.anchorX)-u,dy=p.anchorY-y;
    const vx=aim>1?1:-1,vy=dy>0?1:-1;
    for(let j=0;j<6;j++){
     const offX=(j===0?aim:j===1?vx*8:j===2?vx*5.2:j===3?vx*10.4:j===4?vx*6.5:-vx*4.7)*(j?S:1);
     const offY=(j===0?dy:j===1?vy*7.4:j===2?vy*11:j===3?vy*3.2:j===4?-vy*7.5:vy*6.3)*(j?S:1);
     const a=clamp(u+offX,3,min(L-3,cut)),b=clamp(y+offY,2.1,W-2.1);
     if(p.line===0&&a>u+1&&aim<1||p.line===2&&a<u-4.9&&u<44*K)continue;
     const d=hypot(a-u,b-y);
     if(d<5.15||d>18.4*S)continue;
     const x=world(t,a),offset=hypot(x-p.anchorX,b-p.anchorY);
     if(offset>12.8*S)continue;
     const alignment=used?((a-u)*dirX+(b-y)*dirY)/d:0;
     if(alignment>.74||alignment<-.889)continue;
     const travel=hypot(p.x-x,p.y-b);
     const lane={x,y:b};
     const nearest=this._near(1-t,lane,true);
     const blank=dist(nearest,lane);
     const risk=this._risk(origin,lane);
     const roleCost=active==='counter'&&p.line===2&&offX<3?3:0;
     const rank=offset*.22+travel*.10+abs(d-(compact?8.5:11.2)*S)*.148+
      max(0,3.9-blank)*.78+risk*5.9+abs(alignment+.1)*.63+roleCost
      +(wide?max(0,7-abs(b-C))*.22:0)-(p.outletUntil>this.elapsed?.91:0);
     if(rank<score){score=rank;choice=p;tx=x;ty=b}
    }
   }
   if(!choice)break;
   choice.anchorX=tx;choice.anchorY=ty;choice.outletUntil=this.elapsed+.53;
   const d=hypot(tx-origin.x,ty-y);
   dirX=(world(t,tx)-u)/d;dirY=(ty-y)/d;used=choice;
  }
 }
 // Split converging lanes in depth and width. Use the previous runners'
 // positions for an immediate steering correction independently of the plan.
 _spacing(t,side){
  const attack=this.possession===t,space=(attack?5.4:3.45)*S;
  for(let k=0;k<2;k++)for(let i=0;i<side.length;i++){
   const p=side[i];
   if(p===this.owner||p===this.target||p.runTime>0||!attack&&(p===this.chase[t]||p.press))continue;
   for(let j=0;j<i;j++){
    const q=side[j];
    if(q===this.owner||q===this.target||q.runTime>0||!attack&&(q===this.chase[t]||q.press))continue;
    let dx=p.anchorX-q.anchorX,dy=p.anchorY-q.anchorY;
    if(abs(dx)>=space||abs(dy)>=space)continue;
    const gap=hypot(dx,dy);
    if(gap>=space)continue;
    if(gap<.25){dx=dir(t);dy=p.lane>q.lane?.58:-.58}
    const r=(space-gap)/(hypot(dx,dy)||1)*.51;
    p.anchorX=clamp(p.anchorX+dx*r,2,L-2);p.anchorY=clamp(p.anchorY+dy*r,1.8,W-1.8);
    q.anchorX=clamp(q.anchorX-dx*r,2,L-2);q.anchorY=clamp(q.anchorY-dy*r,1.8,W-1.8);
   }
  }
  for(const p of side){
   if(p===this.owner||p===this.target||p.runTime>0||!attack&&(p===this.chase[t]||p.press))continue;
   let ax=0,ay=0;
   for(const q of side){
    if(q===p)continue;
    const dx=p.x-q.x,dy=p.y-q.y;
    if(abs(dx)>4.75||abs(dy)>4.75)continue;
    const gap=hypot(dx,dy);
    if(gap>=4.75||gap<.02)continue;
    const repel=(4.75-gap)*.95/gap;
    ax+=dx*repel;ay+=dy*repel;
   }
   p.anchorX=clamp(p.anchorX+ax,2,L-2);
   p.anchorY=clamp(p.anchorY+ay,1.8,W-1.8);
  }
 }
 _move(p,dx,dy,magnitude,dt,face=false,sprint=false){
  const active=this._controlled(p),bias=active?1.025:p.team&&!this.duel?[.963,.955,.957,.97][this.difficulty]:.976;
  const pace=rating(p,'pace'),agility=rating(p,'agility','skill');
  const turbo=(sprint&&p.stamina>.028)||p.skillBoost>0;
  let speed=(4.02+pace*2.57)*bias*(turbo?1.36:1)*(p===this.owner?.968:1)*(1-p.tired*.1);
  if(p.gk&&!active)speed=(4.65+rating(p,'keep')*2.25)*(p.rush>0?1.24:1)*(this.arcade==='keeper'?1.27:1);
  if(p.shield>0)speed*=.62;
  if(p.trait==='Speed Demon'&&turbo)speed*=1.05;
  speed=min(speed,9.25); // 33 km/h. Nobody outruns the real thing.
  if(this.arcade==='speed')speed*=1.46;
  if(this.arcade==='beach')speed*=.86;
  const lungs=rating(p,'staminaRating'),drain=(.295-.151*lungs)*(p.trait==='Iron Lungs'?.72:1);
  p.stamina=n01(p.stamina+dt*(turbo&&magnitude>.3?-drain:sprint?0:.111+.046*lungs));
  p.tired=n01(p.tired+dt*(turbo&&magnitude>.3?.019*(1.4-lungs):magnitude<.28?-.007:.0018*(1.4-lungs)));
  // Planting the standing foot to strike costs a stride.
  if(p.kick>clock.contactK&&!p.slide)magnitude*=.62;
  let ax=dx*magnitude*speed,ay=dy*magnitude*speed;
  if(p.feint>.08){
   const f=p.feint;
   if(p.move==='stopgo'&&f>.6){ax=ay=0}
   else if(p.move==='stepover'||p.move==='feint'||p.move==='fakePass'||p.move==='fakeShot'){
    const mult=f>.62?-.52:1;
    ax=p.fvx-p.sideX*(1-mult);ay=p.fvy-p.sideY*(1-mult);
   }else if(p.move==='roulette'){
    ax=p.fvx+p.sideX*sin(TAU*f);ay=p.fvy+p.sideY*sin(TAU*f);
   }else {ax=p.fvx;ay=p.fvy}
  }
  if((p.tackle>.54||p.slide>.19)&&p!==this.owner){
   const lunge=p.slide?7.9*p.slide+1.1:6.1;
   ax=cos(p.angle)*lunge;ay=sin(p.angle)*lunge;
  }
  if(p.dazed>0){ax=0;ay=0}
  const now=hypot(p.vx,p.vy),want=hypot(ax,ay);
  const dvx=ax-p.vx,dvy=ay-p.vy;
  // Weight: the last few km/h come slowly, and a flat-out sprint cannot turn on a coin.
  const along=now>.2&&want>.2?(p.vx*ax+p.vy*ay)/(now*want):1,heavy=n01((now-3.4)/4.6);
  const inertia=(1-heavy*(.62-.26*agility)*n01((1-along)*.85))*(want>now&&along>.6?1-.5*n01(now/8.4):1);
  const accel=(15+17*rating(p,'acceleration','pace')+2*agility)*(active?1.42:1)*(p.feint>0?2:inertia)*this.grip;
  const f=min(1,accel*dt/max(.001,hypot(dvx,dvy)));
  p.vx+=dvx*f;p.vy+=dvy*f;p.x+=p.vx*dt;p.y+=p.vy*dt;
  let theta=p.angle;
  const v=hypot(p.vx,p.vy);
  if(face)theta=atan2(this.ball.y-p.y,this.ball.x-p.x);
  else if(v>.3)theta=atan2(p.vy,p.vx);
  else if(!active&&p!==this.owner)theta=atan2(this.ball.y-p.y,this.ball.x-p.x);
  const turn=dt*(9+7*agility)*(p.feint>0?1.25:1);
  const delta=p.kick<clock.contactK-.1?clamp(angle(theta,p.angle),-turn,turn):0;
  p.angle+=delta;
  p.turnRate=(p.turnRate||0)*.62+.38*delta/dt;
  p.stride+=dt*gait(v);
 }
 _seek(p,x,y,amount,dt,face=false,sprint=false){
  let dx=x-p.x,dy=y-p.y;
  for(const o of this.obstacles){
   const ax=o.x-p.x,ay=o.y-p.y,d=hypot(ax,ay);
   if(d>o.radius+2||ax*dx+ay*dy<=0)continue;
   const sign=dx*ay-dy*ax>0?-1:1;
   dx-=ay*sign*3;dy+=ax*sign*3;
  }
  const d=hypot(dx,dy)||.001;
  this._move(p,dx/d,dy/d,min(amount,d*1.25),dt,face,sprint);
 }
 _control(p,dt){
  const {x,y,sprint,shield,pressure}=this._stick(p.team),d=hypot(x,y),assist=this.assists;
  const run=sprint||assist.autoSprint&&d>.91;
  const manual=this._manual(p.team),free=!this.owner;
  if(pressure)this.pressTime[p.team]=max(this.pressTime[p.team],.2);
  if(p===this.owner&&shield&&!p.hands)p.shield=1;
  if(p.gk&&p.diveT>0&&this.owner!==p){this._keeper(p,dt,true);return}
  if(this.air&&!p.gk)this._leap(p,dt);
  if(p.hands&&p===this.owner&&this.age>3.5&&d<.07&&!manual){
   this._pass(p,this._choice(p).p);
  }else if(p===this.target&&this.flight?.type==='pass'&&assist.passing&&!p.dummy){
   const b=this.ball,f=this.flight;
   const time=clamp(((p.x-b.x)*b.vx+(p.y-b.y)*b.vy)/max(1,b.vx*b.vx+b.vy*b.vy),0,.72);
   const lead=min(.48,time*2),ahead=(f.tx-b.x)*b.vx+(f.ty-b.y)*b.vy;
   const hold=ahead>0&&hypot(b.vx,b.vy)>6.25;
   this._seek(p,(hold?f.tx:b.x+b.vx*time)+x*lead,(hold?f.ty:b.y+b.vy*time)+y*lead,1,dt,false,run||f.kind==='through');
  }else if(d>.07){
   this._move(p,x/d,y/d,clamp(d*1.15,.33,1),dt,false,run);
  }else if(p.gk&&p!==this.owner){
   if(assist.defending||p.rush>0||!manual)this._keeper(p,dt,manual);
   else this._move(p,0,0,0,dt,true);
  }else if(p.runTime>0&&this.possession===p.team&&p!==this.owner)this._seek(p,p.runX,p.runY,1,dt,false,true);
  else if(p===this.target||free&&!this.target&&!manual&&p===this.chase[p.team])this._intercept(p,dt);
  else if(assist.defending&&!manual&&this.owner?.team===1-p.team&&p===this.chase[p.team]){
   this._seek(p,this.ball.x,this.ball.y,.77,dt,true);
  }else this._move(p,0,0,0,dt);
 }
 _intercept(p,dt){
  if(p!==this.target&&!p.gk&&this._leap(p,dt))return;
  const b=this.ball;
  if(p===this.target&&this.flight){
   const f=this.flight;
   if((f.tx-b.x)*b.vx+(f.ty-b.y)*b.vy>0&&hypot(b.vx,b.vy)>6){
    if(this.air)this._leap(p,0.000001);
    // Come to the ball when a marker is waiting to nip in front.
    const far=dist(p,b),tight=f.kind!=='through'&&!this.air&&far>3.5&&dist(p,this._near(1-p.team,p,true))<3.4?min(2.6,(far-3)*.35)/max(.1,far):0;
    this._seek(p,f.tx+(b.x-f.tx)*tight,f.ty+(b.y-f.ty)*tight,1,dt,f.kind!=='through',f.kind==='through');return;
   }
  }
  // Second balls go to the man who reads where it will be, not where it is.
  const v=hypot(b.vx,b.vy),lead=clamp(dist(p,b)/max(v,7)*.86,0,.61),x=b.x+lead*b.vx,y=b.y+lead*b.vy;
  this._seek(p,clamp(x,.3,L-.3),clamp(y,.3,W-.3),1,dt,true,p.stamina>.3&&hypot(x-p.x,y-p.y)>2.6&&this.cpu[p.team]>0);
 }
 _support(p,dt){
  if(this._leap(p,dt))return;
  if(p.runTime>0){
   let x=p.runX;
   // Hold the run until the pass is played, or the flag goes up.
   if(this.offside&&this.owner){const t=p.team,edge=max(world(t,this.ball.x),this.edge?.[t]??L)-.25;if(world(t,x)>edge)x=world(t,edge)}
   this._seek(p,x,p.runY,1,dt,false,true);return;
  }
  const close=dist(p,this.ball)<4.4&&abs(p.x-p.anchorX)<4;
  const x=close?clamp(p.anchorX+dir(p.team)*2.6,1,L-1):p.anchorX,gap=hypot(x-p.x,p.anchorY-p.y);
  this._seek(p,x,p.anchorY,.95,dt,gap<2.2,p.stamina>.39&&(gap>11&&K>1.05||
   this.tactics[p.team]==='counter'&&p.line>0||p.outletUntil>this.elapsed&&dist(p,this.ball)>18*S));
 }
 _defend(p,dt){
  const t=p.team,b=this.ball,depth=world(t,b.x),s=dir(t);
  if(this._leap(p,dt))return;
  if(this.chase[t]===p||p.press){
   const q=this.owner;
   if(!q){this._intercept(p,dt);return}
   const lvl=this.guardLevel[t],style=this.tactics[t],low=style==='defend'||!t&&this.pressure==='low';
   const gx=world(t,0)-b.x,gy=C-b.y,gl=hypot(gx,gy)||1,d=dist(p,b),behind=forward(p)>depth+.5;
   // Jockey: stay goal side at arm's length. Bite when the touch is loose, he turns his back, help is there or he is about to shoot.
   const loose=dist(q,b)>1.05||q.controlT>0,back=cos(q.angle)*s>.3;
   const bite=p.press||style==='press'||loose&&d<3.2||back||depth<BOX*1.1||(this.age*.7+p.slot*.37)%1<[.4,.5,.62,.74][lvl]&&!low;
   // Run to where he will be, not where he is, and get there first on the goal side.
   const quick=hypot(q.vx,q.vy)>4,gap=(bite?.15:low?2.3:1.7)+(quick&&d>2.4?d*.2:0),lead=min(quick?.85:.34,d/(quick?8.5:15));
   const x=b.x+q.vx*lead+gx/gl*gap,y=b.y+q.vy*lead+gy/gl*gap;
   const fast=(behind&&(lvl>0||d>1.6)||p.press||style==='press'||d>(lvl?5.5:8))&&p.stamina>.2;
   this._seek(p,x,y,bite||d>3.2?1:.76,dt,!behind&&d<4.6,fast);return;
  }
  const gap=hypot(p.anchorX-p.x,p.anchorY-p.y);
  // Recovery run: if the ball has gone past you, nothing else matters.
  this._seek(p,p.anchorX,p.anchorY,.98,dt,gap<3,p.stamina>.25&&(p.coverSlot!=null||forward(p)>depth+3&&gap>4&&this.cpu[t]>0||depth<13*S&&forward(p)>depth+6));
 }
 _dive(p,opts={},automatic=false){
  if(!p?.gk||p.diveT>0||p===this.owner||p.out)return false;
  const b=this.ball,side=opts.aim??(this._stick(p.team).y||Math.sign(b.y-p.y)||1);
  const height=opts.height??.64;
  p.diveT=.68;p.diveSide=side>0?1:-1;
  p.stretch=clamp(abs(side)*(.64+.48*rating(p,'diveRating','keep')),.11,1);p.diveAim=clamp(p.y+side*(2.6+rating(p,'diveRating','keep')),C-8,C+8);
  p.leap=clamp(height*.91,.03,.89);p.manualDive=automatic?0:.68;
  this._gesture(p,'dive',.68);
  return true;
 }
 // The body in the air. Push off, fly, land. No steering once the feet have left the grass.
 _fly(p,dt){
  const q=.68-p.diveT,boost=this.arcade==='keeper'?1.45:1;
  const v=(q<.07?.55:q<.4?1:max(0,1-(q-.4)*5))*(2.3+1.3*rating(p,'diveRating','keep'))*boost*(p.manualDive?1.12:1);
  p.vy=clamp((p.diveAim-p.y)/dt,-v,v);p.vx*=exp(-dt*7);
  p.x+=p.vx*dt;p.y+=p.vy*dt;
  const turn=dt*8,delta=clamp(angle(atan2(this.ball.y-p.y,this.ball.x-p.x),p.angle),-turn,turn);
  p.angle+=delta;p.turnRate=0;
 }
 _keeper(p,dt,manual=false){
  const t=p.team,s=dir(t),b=this.ball,f=this.flight,d=world(t,b.x),lat=abs(b.y-C);
  const wide=this.goalWidth*.5,mine=this.possession===t;
  if(p.diveT>0){
   // A quick keeper scrambles up for the second ball instead of admiring the first save.
   if(['parry','tip'].includes(p.move)&&!p.manualDive&&p.cooldown<=0&&p.diveT<.3*rating(p,'reflex','keep'))p.diveT=max(0,p.diveT-1.9*dt);
   this._fly(p,dt);return;
  }
  if(f?.type==='shot'&&f.by.team!==t&&!f.beaten&&(f.contact||b.vx*s<-1)){this._save(p,f,dt,manual);return}
  const foe=this.owner&&!mine?this.owner:null;
  // Between the ball and the middle of the goal. The closer the danger, the further out, to make the goal small.
  let out=clamp(2.7-d*.05,1.05,2.3),fast=false,amount=1;
  if(foe&&d<24&&lat<15*J){
   let help=false;
   for(const q of this.teams[t])if(!q.gk&&!q.out&&world(t,q.x)<d-.4&&abs(q.y-C-(b.y-C)*world(t,q.x)/d)<1.7){help=true;break}
   const nerve=[.7,.85,1,1.08][this.cpu[t]];
   out=help?clamp(d*.15,1.1,2.4):clamp((d<13?d*.32:4.2-(d-13)*.3)*nerve,1.3,4.6);
   // Alone and close: go and smother it.
   if(!help&&d<7&&lat<6)out=max(out,min(d-.7,5.4)*nerve);
  }else if(mine&&d>L*.5)out=clamp(d*.1,3,5.4*S);
  // Shade to the near post: being beaten there is the one a keeper cannot forgive himself.
  const len=hypot(d+.4,b.y-C)||1,near=foe&&d<24?clamp((b.y-C)*.09,-.75,.75):0;
  let u=max(.5,out*(d+.4)/len),y=C+clamp((b.y-C)*out/len+near,-wide*.92,wide*.92);
  if(p.rush>0){u=clamp(d,.4,BOX+8);y=b.y;fast=true}
  else if(!this.owner&&f?.type!=='shot'){
   const a=this.air,left=a?a.at-this.elapsed:0;
   if(a&&!mine&&world(t,a.x)<BOX*.72&&world(t,a.x)>-.2&&abs(a.y-C)<BOXW*.62){
    // Come for the cross only if you can be first.
    const need=max(0,dist(p,a)-1.1)/(4.6+2*rating(p,'keep'));
    if(need<left+[-.1,-.02,.05,.1][this.cpu[t]]){
     u=max(.5,world(t,a.x));y=a.y;fast=true;
     if(left<.26)p.jump=max(p.jump,min(.5*rating(p,'jumpRating','keep'),(.26-left)*2.6));
    }
   }else if(b.z<1.2&&d<BOX*1.3&&lat<BOXW*1.1){
    // Sweeper: a loose ball or a pass hit too long is his if he starts now.
    const at=.35,bx=b.x+b.vx*at,by=b.y+b.vy*at,spot=point(bx,by);
    let theirs=9;for(const q of this.teams[1-t])if(!q.out)theirs=min(theirs,dist(q,spot)/7.2);
    if(dist(p,spot)/6.4<theirs-.06||d<4&&lat<4){u=clamp(world(t,bx),.4,BOX*1.3);y=by;fast=true}
   }
  }
  if(!fast&&foe&&d<18&&hypot(world(t,u)-p.x,y-p.y)<.5)amount=.55; // set, on his toes
  this._seek(p,world(t,u),y,amount,dt,true,p.rush>0);
 }
 // Facing a shot: set, read, step, dive. He sees the start of the bend, not the end, and guesses under pressure.
 _save(p,f,dt,manual){
  const t=p.team,s=dir(t),b=this.ball,wide=this.goalWidth*.5,bar=this.goalHeight,boost=this.arcade==='keeper';
  const hold=()=>{this._move(p,0,0,0,dt,true)};
  if(f.contact){hold();return}
  const help=!manual||this.assists.defending;
  if(f.guess&&help&&f.age>=.02){
   const side=Math.sign(f.ty-C)||1,go=f.guess<0?-side:side*.35;
   this._dive(p,{aim:go,height:.25+.3*this._rand()},true);
   if(p.diveT)p.diveAim=clamp(p.y+go*2.7,C-wide,C+wide);return;
  }
  if((world(t,b.x)<forward(p)-.2||f.kind==='chip'&&b.z>2.5)&&f.age>f.delay&&b.z>1){
   // Beaten in the air. Turn and scramble for the line.
   this._seek(p,world(t,.5),clamp(b.y+b.vy*.3,C-wide,C+wide),.52,dt,true);
   if(world(t,b.x)-forward(p)<2.4&&b.vz<0&&b.z<3.1)p.jump=max(p.jump,.5*rating(p,'jumpRating','keep'));
   return;
  }
  const plane=(p.x+s*.32-b.x)/b.vx;
  const remain=plane>0?-Math.log(max(.06,1-.075*plane))/.075:0;
  if(f.age<f.delay*(boost?.55:1)||remain<=0){hold();return}
  const fade=n01(remain/max(.25,f.span||.5)),late=1-fade;
  const bend=f.bend+(1-f.bend)*late*late;
  const y=b.y+b.vy*plane+(.45*b.curve*bend+.48*this.wind.y)*remain*remain+(f.err||0)*fade;
  const z=max(b.radius,b.z+b.vz*remain-(this.gravity+b.dip)*remain*remain*.5);
  let u=forward(p),aim=p.y;
  if(z>2.75&&u>1){
   // It is going over him. Turn and get back to the line.
   this._seek(p,world(t,.55),clamp(y,C-wide,C+wide),.52,dt,true);return;
  }
  // Judge it wide and he lets it run. Bending shots live on that.
  if(abs(y-C)<wide+.08+.2*rating(p,'positioning','keep')&&z<bar+.4){
   aim=y;
   const gap=abs(y-p.y),dive=2.3+1.3*rating(p,'diveRating','keep');
   const need=.08+max(0,gap-1.15)/dive*.85;
   if(help&&(gap>.62||z>1.62)&&remain<max(boost?.36:.2,need)+.05){
    this._dive(p,{aim:clamp((y-p.y)/1.7,-1,1)||.05,height:clamp((z-1.2)/1.05,.04,.89)},true);
    p.diveAim=clamp(p.y+(y-p.y)*(.72+.34*rating(p,'diveRating','keep')),C-wide-.7,C+wide+.7);
    this._fly(p,dt);return;
   }
  }
  this._seek(p,world(t,u),aim,.44,dt,true);
 }
 _distribution(p){
  // Out from the back if it is safe, over the press if it is not. Losing it in front of your own goal costs a goal.
  const t=p.team,style=this.tactics[t],arm=rating(p,'longPass','pass');
  let best=-Infinity,pass=null;
  for(const q of this.teams[t]){
   if(q===p||q.out||this._offside(p,q))continue;
   const d=dist(p,q);if(d<4)continue;
   const lead=min(.92,d/16),at=point(clamp(q.x+q.vx*lead*.72,1,L-1),clamp(q.y+q.vy*lead*.72,1,W-1));
   const gap=dist(at,this._near(1-t,at,true)),risk=this._lane(p,at,clamp(14+d*.3,13,26));
   for(const kind of d>17?['throw','lob']:['throw']){
    const lob=kind==='lob';if(!lob&&d>27*S)continue;
    const odds=lob?clamp(.34+.2*arm+min(gap,6)*.045,.1,.85):clamp(1-.95*risk,.03,.98)*(gap<2?.72:gap<3.5?.9:1);
    const price=this._price(t,lob?at.x:p.x+(at.x-p.x)*.7,lob?at.y:p.y+(at.y-p.y)*.7);
    let score=odds*(this._threat(t,at.x,at.y)+.02+min(gap,7)*.004)-(1-odds)*price-q.dazed*.1;
    if(style==='counter'||this.passing==='long'&&!t)score+=lob?.02:0;
    if(style==='possession'||this.passing==='short'&&!t)score-=lob?.02:0;
    if(score>best){best=score;pass={q,kind:lob?'lob':p.hands?'throw':'pass'}}
   }
  }
  return pass;
 }
 _attack(p,dt){
  const t=p.team,lvl=this.cpu[t],s=dir(t);
  const opp=this._near(1-t,p,true),pressure=dist(p,opp),distance=hypot(L-forward(p),p.y-C);
  const ask=this._manual(t)&&this._selected(t)!==p;
  if(p.gk&&this._outfield(t).length){
   const cue=ask&&this.elapsed<(t?this.runUntil2:this.runUntil);
   if(this.age>.73&&!p.diveT&&!cue){
    const release=this._distribution(p);
    if(release&&(this.age>1.3||dist(release.q,this._near(1-t,release.q,true))>1.35))
     this._pass(p,release.q,false,release.kind);
    else if(this.age>1.3)this._pass(p,this._choice(p,false,'clear').p,false,'clear');
    else this._move(p,0,0,0,dt);
   }else this._move(p,0,0,0,dt);
   return;
  }
  if(ask&&this.elapsed<(t?this.runUntil2:this.runUntil)&&distance>7.5){
   const dy=clamp((this._selected(t).y-p.y)*.19,-1,1),dx=s*(pressure<3.1?-.72:.18),norm=max(.01,hypot(dx,dy));
   if(pressure<1.1)p.shield=.8;
   this._move(p,dx/norm,dy/norm,pressure<3.1?.92:.54,dt);return;
  }
  if(p.think<=0&&this.age>.13&&p.feint<.1){
   p.think=([.28,.24,.18,.14][lvl]+.12*this._rand())*(pressure<4?.62:1);
   if(this._decide(p,opp,pressure))return;
  }
  this._dribble(p,opp,pressure,dt);
 }
 // One currency for every choice on the ball: how likely is a goal from here. Shoot, pass and carry are compared, then misjudged a little.
 _decide(p,opp,pressure){
  const t=p.team,lvl=this.cpu[t],s=dir(t),u=forward(p),deep=L-u,far=hypot(deep,p.y-C),style=this.tactics[t];
  const noise=[.04,.03,.016,.007][lvl],late=this.time>this.regulation*.67&&this.score[t]<this.score[1-t];
  const ahead=this._ahead(p),cost=this._price(t,p.x,p.y);
  const hold=clamp(.27+.115*min(ahead,6)+.42*(rating(p,'skill')-.7)+.35*(rating(p,'pace')-rating(opp,'pace')),.08,.97);
  const step=clamp(ahead-1,1.4,7);
  const go=(hold*this._threat(t,p.x+s*min(step,max(0,deep-1.2)),p.y+(C-p.y)*.05*step)-(1-hold)*cost)*.93;
  const range=[17.5,18,19,20.5][lvl]+rating(p,'longShot','shot')*5+(late||style==='attack'?2:0);
  const xg=far<range?this._xg(p)+(this._rand()-.5)*noise:0;
  const best=this._outlet(p,noise,cost);
  if(xg>(this._gk(1-t)?[.035,.05,.065,.07][lvl]:.24)&&xg>max(best?best.value:0,go)*(late?.8:.96)){
   const k=this._gk(1-t),off=abs(p.y-C),r=this._rand(),roll=this._rand();
   const out=k?hypot(world(t,k.x)-L,k.y-C):0,between=k?dist(k,this.ball):0;
   let kind='shoot',power=.72;
   if(k&&out>4&&far>8&&between>3.4&&r<[.15,.32,.55,.72][lvl]){kind='chip';power=.55}
   else if(off>3.4*J&&far>10&&far<21&&r<.25+.6*rating(p,'curve','skill')*(lvl>0)){kind='finesse';power=.67}
   else if(far>19&&r<rating(p,'power','shot')-.35){kind='power';power=.82}
   else if(far<10&&r<.4){power=.45}
   power=clamp(power+(roll+this._rand()-1)*[.3,.22,.15,.09][lvl],.2,1);
   this._shoot(p,power,kind,{cpu:true,aim:this._pick(p,kind)});return true;
  }
  // Nobody passes for the sake of it. With time on the ball the pass has to be clearly better than going on.
  const time=pressure>3.4?1.18:pressure>2.2?1.06:.96;
  if(best&&this.age>(pressure<2?.2:.38)&&best.value>go*time+(pressure>3.4?.008:.002)-max(0,this.age-2.2)*.01){
   this._pass(p,best.q,false,best.kind,best.point?{point:best.point}:{});return true;
  }
  if(u<5&&pressure<1.6&&abs(p.y-C)>this.goalWidth*.5&&(!best||best.value<0)&&this.age>.1){this._behind(p);return true}
  if(u<L*.3&&pressure<2.2&&(!best||best.value<-.03)&&this.age>.15){this._pass(p,this._choice(p,false,'clear').p,false,'clear');return true}
  if(pressure<3.1&&ahead<3.4&&p.skillCD<=0&&this._rand()<[0,.16,.3,.42][lvl]*(.4+rating(p,'skill'))){
   const r=this._rand(),show=rating(p,'skill');
   this._moveSkill(p,r<.34?'stepover':r<.6?'cut':r<.74&&show>.74?'roulette':r<.84&&show>.8?'nutmeg':r<.92?'feint':'ballroll',{cpu:true});
  }
  return false;
 }
 // What it costs to lose the ball here: the other side's chance from the same spot.
 _price(t,x,y){return .008+.62*this._threat(1-t,x,y)}
 // Free ground in front of the man on the ball, in metres.
 _ahead(p){
  const gx=world(p.team,L)-p.x,gy=C-p.y,gl=hypot(gx,gy)||1,ux=gx/gl,uy=gy/gl;
  let free=9;
  for(const q of this.teams[1-p.team]){
   if(q.out||q.gk)continue;
   const a=(q.x-p.x)*ux+(q.y-p.y)*uy;if(a<-.6)continue;
   const w=abs((q.x-p.x)*uy-(q.y-p.y)*ux);
   free=min(free,max(0,a)+w*1.1);
  }
  return free;
 }
 // The best ball on: to feet, into space, over the top or across the box.
 _outlet(p,noise,cost){
  const t=p.team,lvl=this.cpu[t],s=dir(t),u=forward(p),style=this.tactics[t],skill=rating(p,'shortPass','pass');
  const wing=abs(p.y-C)>6.4*J&&u>L-16*S,eyes=rating(p,'pass')*.12+(p.trait==='Playmaker'?.05:0);
  let best=null;
  for(const q of this.teams[t]){
   if(q===p||q.out||q.gk&&(u>L*.3||this._press(p)<.5)||q.dazed>.1)continue;
   const d=dist(p,q);if(d<3.4||d>(lvl>1?42:30))continue;
   if(this._rand()<[.28,.19,.11,.05][lvl]-eyes)continue; // did not see him
   if(this._offside(p,q)&&this._rand()<[.8,.9,.94,.97][lvl])continue; // close calls get played now and then
   const lead=min(1.1,d/18),at=point(clamp(q.x+q.vx*lead*.8,1,L-1),clamp(q.y+q.vy*lead*.8,1,W-1));
   const gap=dist(at,this._near(1-t,at,true)),risk=this._lane(p,at,clamp(14.7+d*.31,13,28)),room=gap<1.2?.7:gap<2.4?.88:1;
   let odds=clamp(1.02-.9*risk,.05,.97)*room*(.84+.16*skill)*(d>22?.88:1),kind='pass',spot=null;
   if(risk>.5&&d>11){const lob=(.18+.3*rating(p,'longPass','pass'))*(gap<1.6?.4:gap<3?.68:1)*(d>26?.75:1);if(lob>odds){odds=lob;kind='lob'}}
   let worth=this._threat(t,at.x,at.y)*(gap>3?1.12:1);
   if(style==='possession')worth+=.004*(1-risk);
   if(style==='counter'||style==='wide')worth+=(forward(q)>u?.004:0);
   if(!t&&this.passing!=='mixed')worth+=(this.passing==='long')===(d>15*S)?.005:-.003;
   const price=max(cost*.6,this._price(t,p.x+(at.x-p.x)*.7,p.y+(at.y-p.y)*.7));
   let value=odds*worth-(1-odds)*price;
   if(forward(q)>u-2&&(q.runTime>0||q.line===2&&gap>1.5)&&u<L-9){
    const pt=this._space(p,q);
    if(pt.margin>-.05){
     const far=dist(p,pt),path=this._lane(p,pt,clamp(5.4+far*this.roll,9,26)),chance=clamp(.6+pt.margin*.9,.2,.93)*(1-.8*path)*(.8+.2*skill);
     const v=chance*this._threat(t,pt.x,pt.y)*1.1-(1-chance)*cost;
     if(v>value){value=v;kind='through';spot=pt}
    }
   }
   if(wing&&this._mouth(t,at.x,at.y)>.42&&d>5){
    const v=(.3+.3*rating(p,'cross','pass'))*(.5+.5*rating(q,'heading'))*.34*(gap>1.6?1.25:1);
    if(v>value&&(risk>.35||d>12)){value=v;kind='cross';spot=null}
   }
   if(q===this.assist&&forward(q)<u+2)value-=.007;
   value+=(this._rand()-.5)*noise+(q===this._selected(t)?.004:0);
   if(!best||value>best.value)best={q,kind,value,point:spot};
  }
  return best;
 }
 // Can anybody step into this pass? Compares each opponent's run to the lane with the ball's trip along it.
 _lane(p,at,speed){
  const dx=at.x-p.x,dy=at.y-p.y,len=hypot(dx,dy)||1,ux=dx/len,uy=dy/len,k=min(1,this.roll);
  let risk=0;
  for(const q of this.teams[1-p.team]){
   if(q.out||q.dazed>.3)continue;
   const rx=q.x+q.vx*.15-p.x,ry=q.y+q.vy*.15-p.y,a=rx*ux+ry*uy;
   if(a<-.2||a>len+4)continue;
   const w=abs(rx*uy-ry*ux);if(w>9)continue;
   if(a<1.7&&w<.75){risk=max(risk,.8);continue} // he is standing right in the way
   // He may meet the ball anywhere further down the lane too, so give him a little run along it.
   const f=min(len,a+w*.35),trip=-Math.log(max(.12,1-k*f/speed))/k;
   const mine=.2+max(0,hypot(f-a,w)-.62-.3*rating(q,'intercept','def'))/(this._controlled(q)?8.3:6.3); // a person sprints at every ball
   risk=max(risk,n01(.5+(trip-mine)/.55));
  }
  return risk;
 }
 // Carrying the ball: look down a fan of lanes and take the one with daylight.
 _dribble(p,opp,pressure,dt){
  const t=p.team,s=dir(t),lvl=this.cpu[t],deep=L-forward(p),off=p.y-C;
  const goal=atan2(clamp(C-p.y,-14,14)*(deep<14?1:.55),s*max(2.5,deep)),now=atan2(p.vy,p.vx||s*.01),v=hypot(p.vx,p.vy);
  const look=2.6+v*.32,pace=rating(p,'pace');
  let best=-Infinity,ang=goal;
  for(let i=0;i<9;i++){
   const a=goal+lanes[i],cx=cos(a),cy=sin(a);
   let score=cos(lanes[i])*(deep<16?1.15:.9)+(v>1?cos(angle(a,now))*.42:0);
   const ex=p.x+cx*look,ey=p.y+cy*look;
   if(ey<1.5||ey>W-1.5)score-=1.5;
   if(ex<1.2||ex>L-1.2)score-=1.5;
   for(const q of this.teams[1-t]){
    if(q.out)continue;
    const dx=q.x+q.vx*.22-p.x,dy=q.y+q.vy*.22-p.y;
    if(abs(dx)>7||abs(dy)>7)continue;
    const along=clamp(dx*cx+dy*cy,0,look),side=hypot(dx-cx*along,dy-cy*along);
    if(side<2.6&&along>.1)score-=(2.6-side)*(.62+.14*lvl)*(1-along/look*.45);
   }
   if(score>best){best=score;ang=a}
  }
  const ahead=this._ahead(p),chased=pressure<2.6&&(opp.x-p.x)*s<.4;
  if(pressure<1.25&&best<-.4&&!p.feint)p.shield=max(p.shield,.7); // nowhere to go: put your body in the way
  const burst=p.stamina>.24&&(ahead>4.4&&(deep>9||chased)&&(chased||pace>.74||this.tactics[t]==='counter'||ahead>7));
  this._move(p,cos(ang),sin(ang),tempo(pressure,ahead),dt,false,burst);
 }
 // Where an AI player puts his shot: the side the keeper has left, if he is good enough to notice.
 _pick(p,kind){
  const t=p.team,b=this.ball,k=this._gk(1-t),lvl=this.cpu[t],end=world(t,L);
  let side=b.y<C?1:-1;
  if(k&&abs(k.x-b.x)>.6){const ky=b.y+(k.y-b.y)*(end-b.x)/(k.x-b.x);if(abs(ky-C)>.2)side=ky>C?-1:1}
  if(this._rand()<[.34,.22,.12,.05][lvl])side=-side;
  return side*([.44,.52,.6,.68][lvl]+[.45,.42,.36,.28][lvl]*this._rand())*(kind==='chip'?.55:1);
 }
 recommend(p=this.selected){
  use(this.pitch);
  if(!p||p.out)return null;
  const t=p.team,b=this.ball,own=p===this.owner;
  if(own)return point(world(t,min(L-3,forward(p)+7)),C+(p.y-C)*.49);
  if(p===this.target&&this.flight)return point(this.flight.tx,this.flight.ty);
  if(p.gk)return point(world(t,1.9),C+clamp((b.y-C)*.3,-3.6,3.6));
  if(p.runTime>0)return point(p.runX,p.runY);
  if(this.chase[t]===p&&this.possession!==t)return point(clamp(b.x-dir(t),.5,L-.5),clamp(b.y,.5,W-.5));
  return point(p.anchorX??p.x,p.anchorY??p.y);
 }
 _requestRun(p,kind,opts){
  if(p.team!==this.possession)return false;
  const q=this._by(p.team,opts.target)||this._choice(p,true,'through').p;
  if(!q||q.gk||q===this.owner||q.out)return false;
  const side=Math.sign(q.y-C)||1;
  q.runX=world(q.team,min(L-3,max(forward(q)+9*S,world(q.team,this.ball.x)+5*S)));
  q.runY=kind==='overlap'?C+side*15*J:clamp(q.y+(C-q.y)*.36,2,W-2);
  if(Number.isFinite(opts.x+opts.y)&&abs(opts.x)+abs(opts.y)>2){
   q.runX=clamp(opts.x,1,L-1);q.runY=clamp(opts.y,1,W-1);
  }
  q.runTime=2.46*S;q.calling=.58;this._emit('run',q,'Making a run',{kind});return true;
 }
 _moveSkill(p,kind,opts={}){
  if(p.hands||p.dazed>0)return false;
  const signature=kind==='signature',skill=rating(p,'skill');
  if(signature&&p.signatureCD>0)return false;
  if(p.skillCD>0&&!signature){
   if(opts.cpu||kind==='skill'||p.feint>.54||p.combo||kind===p.move)return false;
   p.combo={kind,side:opts.side,x:opts.x,y:opts.y};return true;
  }
  if(signature){
   kind=({'Roulette':'roulette','Nutmeg':'nutmeg','Ball roll':'ballroll','Heel flick':'heel','Rainbow':'rainbow','Stepover':'stepover'})[p.special]||skillNames[p.trait]||['roulette','heel','cut','rainbow','dragback'][p.slot%5];
   p.signatureT=1;p.signatureCD=9;p.skillBoost=1.36;
  }
  const q=this._near(1-p.team,p,true),stick=this._stick(p.team);
  const vx=opts.x??stick.x,vy=opts.y??stick.y;
  const facing=!opts.cpu&&hypot(vx,vy)>.24?atan2(vy,vx):p.angle;
  const dx=cos(facing),dy=sin(facing);
  let side=Math.sign(opts.side||0)||((q.x-p.x)*(-dy)+(q.y-p.y)*dx>0?-1:1);
  if(kind==='insideCut'||kind==='outsideCut')side=(kind==='insideCut'?-1:1)*(p.foot==='L'?-1:1);
  if(p.y<2&&side*dx<0||p.y>W-2&&side*dx>0)side=-side;
  if(kind==='skill')kind='feint';
  let ahead=4.6,cross=5.3,life=.42;
  switch(kind){
   case 'ballroll':ahead=1.1;cross=6.2;break;
   case 'dragback':ahead=-5.3;cross=2.4;break;
   case 'turn':ahead=-3.4;cross=5.6;break;
   case 'roulette':ahead=5.4;cross=3.6;life=.56;break;
   case 'rainbow':case 'scoop':{
    life=.61;ahead=6.3;cross=1.6;
    const b=this.ball;
    b.vx=dx*6.2;b.vy=dy*6.2;b.vz=(kind==='rainbow'?5.8:4.1)*sqrt(this.gravity/G);
    p.airTouch=kind==='rainbow'?1.11:.77;
    break;
   }
   case 'heel':ahead=8.1;cross=1;break;
   case 'nutmeg':
    ahead=8.3;cross=1.9;
    if(dist(q,p)<2.95&&((q.x-p.x)*dx+(q.y-p.y)*dy)>0){
     q.dazed=.28+.19*skill;this.ball.vx=dx*10;this.ball.vy=dy*10;
     p.airTouch=.31;this.ball.z=this.radius+.06;
    }
    break;
   case 'fakeShot':case 'fakePass':case 'fake':ahead=3.15;cross=4.5;p.kick=clock.contactK-.1;break;
   case 'stopgo':ahead=8.5;cross=0;life=.57;break;
   case 'stepover':case 'feint':ahead=4.95;cross=4.72;break;
  }
  p.sideX=-dy*side*cross;p.sideY=dx*side*cross;
  p.fvx=dx*ahead+p.sideX;p.fvy=dy*ahead+p.sideY;
  p.controlT=0;p.trap=null;p.feint=1;p.skillCD=life+.39-.32*skill;p.touchTick=0;
  this.guard=max(this.guard,.25+.22*skill+(signature?.23:0));
  this._gesture(p,kind,life);
  this._emit('skill',p,signature?p.trait||'Signature move':'',{kind:signature?'signature':kind,move:kind,signature});return true;
 }
 _win(p,from,loose=false){
  p.tackle=1;from.dazed=.34-.095*rating(from,'balance','skill');
  from.vx*=.37;from.vy*=.37;from.hands=false;
  this._count(p,'tackles');
  if(loose){
   const b=this.ball;from.fall=.74;
   b.vx=cos(p.angle)*6.3;b.vy=sin(p.angle)*6.3+(this._rand()-.5)*3.2;b.vz=1.15;
   b.dip=b.curve=0;p.cooldown=max(p.cooldown,.24);
   this._ricochet();this.ballTouch=p;this.possession=p.team;this.assist=null;
  }else if(!p.gk&&!this._controlled(p)&&forward(p)<BOX&&abs(p.y-C)>this.goalWidth*.5+1.5&&this._rand()<(K<.85?.15:.5))this._behind(p);
  else this._receive(p);
  this._emit('tackle',p,'',{loose});
 }
 // Safety first: put it out over his own line, clear of the goal, and defend the corner.
 _behind(p){
  const b=this.ball,s=dir(p.team),out=Math.sign(b.y-C)||1,T=max(.3,(world(p.team,b.x)+.4)/8.5),miss=this.goalWidth*.5+.9-abs(b.y-C);
  this._receive(p,true);
  b.vx=-s*(world(p.team,b.x)+.4)/T;b.vy=out*max(1.5+2*this._rand(),miss/T);b.vz=.9;b.dip=b.curve=0;
  p.kick=clock.contactK;p.cooldown=.4;this._ricochet();this.ballTouch=p;this.assist=null;
 }
 // A tackle is a gamble. Win it, or lunge past the man and watch him go.
 _attempt(p,q,slide,chosen){
  p.challengeT=.5;
  const b=this.ball,lvl=p.team&&!this.duel?this.difficulty:2,d=dist(p,q)||.01;
  const behind=((p.x-q.x)*cos(q.angle)+(p.y-q.y)*sin(q.angle))/d<-.32;
  const edge=rating(p,'tackling','def')-.6*rating(q,'control','skill');
  const loose=n01((dist(q,b)-.7)*1.5),easy=!p.team&&!this.duel&&chosen?[.01,.02,0,-.02][this.difficulty]:0;
  const heavy=n01((hypot(q.vx,q.vy)-6)/3)*(behind?0:.1); // a flat-out dribbler has less of the ball
  const chance=clamp((p.gk?.62:.24)+heavy+.8*edge+.3*loose-(q.feint>.08?.36:0)-.32*q.shield*(.5+rating(q,'strength')*.5)-(behind?.14:0)
   +.16*(rating(p,'strength')-rating(q,'balance','strength'))+(slide?.1:0)+(chosen?.09:p.team?[.16,.08,.06,.09][lvl]:.05)+easy+(p.trait==='The Wall'?.08:0),.07,.95);
  if(this._rand()<chance){this._contest(p,q,slide);return true}
  p.tackle=max(p.tackle,.8);p.dazed=slide?.46:.2+.16*this._rand();p.vx*=.45;p.vy*=.45;this.guard=max(this.guard,.2);
  if(this.fouls&&!p.gk&&this._rand()<((slide?.55:.38)+(behind?.2:0)-.16*rating(p,'tackling','def'))*(inBox(p)?.35:1))this._foul(p,q,slide,behind); // nobody dives in inside his own box
  return false;
 }
 _contest(p,q,slide=false){
  if(q!==this.owner||q.hands||p.out||q.out||p.dazed>0)return;
  const dx=p.x-q.x,dy=p.y-q.y,d=hypot(dx,dy)||.01;
  const behind=(dx*cos(q.angle)+dy*sin(q.angle))/d<-.32;
  const ballGap=dist(p,this.ball);
  const shield=q.shield*(.56+rating(q,'strength')*.52);
  const late=ballGap>d+.21||ballGap>1.68;
  const rough=slide?.38:.1;
  if(this.fouls&&(slide||behind||late)){
   const bad=rough+(behind?.22:0)+(late?.18:0)+shield*.17-rating(p,'tackling','def')*.23;
   if(this._rand()<bad*(inBox(p)?.5:1)){
    p.dazed=.45;
    this._foul(p,q,slide,behind);return;
   }
  }
  if(shield>.5&&behind&&this._rand()<.63){p.dazed=.19;return}
  this._win(p,q,slide);
 }
 _challenge(dt){
  const q=this.owner;if(!q||q.hands)return;
  if(q.beatFrom!=null){
   const defender=this.teams[1-q.team][q.beatFrom];
   if(defender&&!defender.out&&dist(defender,q)>3.25&&forward(q)>world(q.team,defender.x)+1){
    this._count(q,'dribbles');q.beatFrom=null;
   }else if(!q.beatTime)q.beatFrom=null;
  }
  const last=forward(q)>L-BOX*1.6;
  for(const p of this.teams[1-q.team]){
   if(p.out||p.dazed>0||p.challengeT>0||p.cooldown>0&&p.tackle<.25&&p.slide<.32)continue;
   const d=dist(p,q);if(d>2.9)continue;
   if(q.beatFrom==null&&d<2.32){q.beatFrom=p.slot;q.beatTime=2.25}
   if(this.guard>0||this.advantage?.player===q)continue;
   // Chasing back, a tug or a push on the runner. The clumsy ones get caught more often.
   if(this.fouls&&d<1.15&&!p.gk&&!this._controlled(p)&&((p.x-q.x)*cos(q.angle)+(p.y-q.y)*sin(q.angle))<-.25*d&&this._rand()<dt*(1.35-rating(p,'tackling','def'))*(inBox(p)?.2:1)){this._foul(p,q,false,false);return}
   const gap=dist(p,this.ball),active=this._controlled(p),reach=.39*rating(p,'tackling','def');
   if((p.tackle>.22||p.slide>.21)&&d<1.62+reach){
    this._attempt(p,q,p.slide>.12,active);return;
   }
   if(p.gk&&gap<1.35&&inBox(p)){if(this._rand()<dt*7)this._attempt(p,q,false,false);if(this.owner!==q)return;continue}
   if(gap<1.05+reach+(p.trait==='The Wall'?.17:0)||d<1.04){
    const rate=active?(this.assists.defending?3.1:.6):p.team&&!this.duel?[3,2.7,2.6,2.8][this.difficulty]:2.5;
    // You cannot run through a man. Meeting him head on is a tackle whether he planned it or not.
    const nx=(p.x-q.x)/d,ny=(p.y-q.y)/d,closing=max(0,(q.vx-p.vx)*nx+(q.vy-p.vy)*ny),bump=gap<.5&&gap<d&&closing>1.5;
    if(bump||this._rand()<dt*rate*(gap>d?.6:1.1)*(1+closing*.3)){
     // A slide is the last resort of a man who has been beaten.
     const slide=!active&&this.fouls&&(world(p.team,p.x)>world(p.team,q.x)+.3?.2:.035)*(last?1.5:1)>this._rand();
     if(slide){p.slide=1;p.cooldown=1.2;this._gesture(p,'slide',.72);this._emit('slide',p)}
     else if(!active)this._gesture(p,'tackle',.35);
     this._attempt(p,q,slide,false);return;
    }
   }
  }
 }
 _separate(){
  const a=this.players,bubble=this.arcade==='bubble',width=bubble?1.62:.84;
  for(let i=0;i<a.length;i++){
   const p=a[i];if(p.out)continue;
   for(let j=i+1;j<a.length;j++){
    const q=a[j];
    if(q.out||abs(p.x-q.x)>width||abs(p.y-q.y)>width)continue;
    let dx=p.x-q.x,dy=p.y-q.y,d=hypot(dx,dy);if(d>=width)continue;
    if(p.team!==q.team&&(p===this.owner||q===this.owner)&&abs(dy)<.17&&abs(p.vx-q.vx)>2.4){
     if(p.contact!==q.slot){p.contact=q.slot;p.shoulder=(p.slot+this.seed)%2?1:-1}
     dy=p.shoulder*.17;p.y+=dy*.27;q.y-=dy*.27;d=hypot(dx,dy);
    }
    if(d<.0001){dx=.001;dy=0;d=.001}
    const inv=1/d,muscle=rating(q,'strength')-rating(p,'strength'),share=.5+(p.team!==q.team?.42:.18)*clamp(muscle,-.7,.7),amt=(width-d)*inv;
    p.x+=dx*amt*share;p.y+=dy*amt*share;
    q.x-=dx*amt*(1-share);q.y-=dy*amt*(1-share);
    if(!bubble){
     // Resolve normal approach speed with a mass-weighted, mostly inelastic
     // shoulder collision, leaving the tangential run and balance intact.
     const nx=dx*inv,ny=dy*inv;
     const normal=(q.vx-p.vx)*nx+(q.vy-p.vy)*ny;
     if(normal>.1){
      const impulse=normal*(p.team===q.team?.9:.98);
      p.vx+=nx*impulse*share;p.vy+=ny*impulse*share;
      q.vx-=nx*impulse*(1-share);q.vy-=ny*impulse*(1-share);
     }
     // Shoulder to shoulder at speed: the weaker man is eased off his line and loses a yard.
     if(p.team!==q.team&&(p===this.owner||q===this.owner)&&p.vx*q.vx+p.vy*q.vy>14){
      const soft=muscle>0?p:q,drag=1-.05*min(.5,abs(muscle))*(1-.5*rating(soft,'balance','skill'));
      soft.vx*=drag;soft.vy*=drag;
     }
    }else{
     const approach=((q.vx-p.vx)*dx+(q.vy-p.vy)*dy)*inv;
     if(approach>1.5){
      const bounce=approach*inv*1.27;
      p.vx+=dx*bounce;p.vy+=dy*bounce;q.vx-=dx*bounce;q.vy-=dy*bounce;
      p.dazed=q.dazed=.14;p.fall=q.fall=.56;
      if(this.owner===p||this.owner===q){
       this.ball.vx=this.owner.vx;this.ball.vy=this.owner.vy;this.ball.vz=3;
       this._ricochet();
      }
     }
    }
   }
   for(const o of this.obstacles){
    const d=dist(p,o);
    if(d<o.radius+.42){
     const a=atan2(p.y-o.y,p.x-o.x);
     p.x=o.x+cos(a)*(o.radius+.42);p.y=o.y+sin(a)*(o.radius+.42);
    }
   }
   p.x=clamp(p.x,.14,L-.14);p.y=clamp(p.y,.14,W-.14);
  }
 }
 _animate(p,dt){
  p.kick=max(0,p.kick-dt/clock.kick);
  p.windup=max(0,(p.windup||0)-dt/.3);
  p.moveT=max(0,p.moveT-dt/p.moveD);
  p.feint=max(0,p.feint-dt/p.moveD);
  p.calling=max(0,p.calling-dt/.75);
  p.cheer=max(0,p.cheer-dt/2.7);
  if(p.cheer<=0)p.celebrate=false;
  p.tackle=max(0,p.tackle-dt/.35);
  p.slide=max(0,p.slide-dt/.72);p.fall=max(0,p.fall-dt/.68);
  p.receive=max(0,p.receive-dt/.32);p.head=max(0,p.head-dt/.46);
  p.controlT=max(0,p.controlT-dt);
  p.shield=p.shieldTime>0?1:max(0,p.shield-dt/.22);
  p.signatureT=max(0,p.signatureT-dt/1.36);
  for(const key of timers)p[key]=max(0,p[key]-dt);
  if(p.diveT>0){
   p.dive=p.diveSide*p.stretch*n01(min((.68-p.diveT)*4.3,p.diveT*3.44));
   p.jump=p.leap*max(0,sin((.68-p.diveT)*PI/.44));
  }else {p.dive=0;p.jump=max(0,p.jump-dt*1.35)}
  if(p.combo&&p.feint<=0){
   const next=p.combo;p.combo=null;
   if(p===this.owner){p.skillCD=0;this._moveSkill(p,next.kind,next)}
  }
 }
 // An outfield row is split into symmetric lanes. Four-line formations
 // preserve both midfield bands rather than collapsing the 2 and 3 into one.
 _shape(t){
  const team=this.teams[t],players=team.filter(p=>!p.gk);
  let rows=this.formation[t]?.split?.('-').map(Number)||[];
  if(!rows.length||rows.some(n=>!Number.isInteger(n)||n<0)||rows.reduce((a,b)=>a+b,0)!==players.length)
   rows=[players.length];
  let idx=0,rank=0;
  const bands=rows.filter(Boolean).length;
  for(let k=0;k<rows.length;k++){
   const count=rows[k],line=rows.length===1?1:k===0?0:k===rows.length-1?2:1;
   for(let j=0;j<count;j++){
    const p=players[idx++];
    p.line=line;p.band=line===1&&rows.length>3?6*(k-(rows.length-1)/2):0;
    p.lane=count===1?0:2*j/(count-1)-1;
    // The draft screen also serializes untouched formation positions.
    // Apply only the manager's drag offset, preserving ordinary support play.
    const spot=!t&&this.spots?.[p.slot];
    const base=team.length===1?24:bands<2?26:12+22*rank/(bands-1);
    p.adjustX=Number.isFinite(spot?.x)?spot.x-base:0;
    p.adjustY=Number.isFinite(spot?.y)?spot.y-38*(j+1)/(count+1):0; // the squad board is always 60 by 38
    p.customSpot=abs(p.adjustX)+abs(p.adjustY)>.05;
   }
   if(count)rank++;
  }
  const keeper=team.find(p=>p.gk);if(keeper){keeper.line=-1;keeper.lane=0;keeper.band=0}
 }
 setFormation(shape,t=0){
  use(this.pitch);
  const n=this.teams[t]?.filter(p=>!p.gk).length;
  if(typeof shape!=='string'||!/^\d+(?:-\d+){0,4}$/.test(shape)||shape.split('-').reduce((sum,v)=>sum+Number(v),0)!==n)return false;
  this.formation[t]=shape;if(!t)this.spots=null;
  this._shape(t);this.nextPlan=0;return true;
 }
 setTactic(tactic,t=0){
  use(this.pitch);
  if(!['balanced','attack','defend','press','counter','possession','wide'].includes(tactic))return false;
  this.tactics[t]=tactic;this.nextPlan=0;return true;
 }
 substitute(slot,benchIndex,t=0){
  use(this.pitch);
  const from=this.teams[t]?.[slot],p=this.bench[t]?.[benchIndex];
  if(!from||!p||from.out||from.gk!==(p.role==='GK')||this.phase==='end')return false;
  this.subs[t].push(from);this.bench[t].splice(+benchIndex,1);this.teams[t][slot]=p;
  const i=this.players.indexOf(from);this.players[i]=p;
  pose(p);p.enterTime=this.time;
  for(const k of ['slot','x','y','line','band','lane','customSpot','adjustX','adjustY','angle','anchorX','anchorY','gk','hands'])p[k]=from[k];
  for(const k of ['selected','selected2','locked','locked2','last','ballTouch','owner','restartPlayer','target'])
   if(this[k]===from)this[k]=p;
  this.chase[t]=null;this.oneTwos[t]=null;this[t?'pending2':'pending']=null;
  if(this.advantage?.player===from)this.advantage.player=p;
  this.nextPlan=0;
  this._emit('substitute',p,'Substitution',{out:from});return true;
 }
 _offsideLine(t){
  let last=0,second=0;
  for(const q of this.teams[1-t]){
   if(q.out)continue;
   const u=world(t,q.x);
   if(u>last){second=last;last=u}else if(u>second)second=u;
  }
  return max(X0,second);
 }
 _offside(p,q){
  if(!this.offside||this.teams[p.team].length<3||['Corner','Throw-in','Goal kick'].includes(this.resetKind))return false;
  return forward(q)>max(world(p.team,this.ball.x),forward(p),this._offsideLine(p.team))+.22;
 }
 _foul(p,q,slide,behind){
  const t=q.team,box=forward(q)>L-BOX&&abs(q.y-C)<BOXW;
  this._count(p,'fouls');this._emit('foul',p,'Foul',{victim:q});
  // Cards are for slides from behind, cynical trips on a man running clear and repeat offenders.
  const clear=forward(q)>L*.55&&this._ahead(q)>6?.16:0;
  const severity=(slide?.46:.1)+(behind?.19:0)+clear+min(.2,(p.fouls-1)*.07)+this._rand()*.36;
  if(this.cards&&severity>.7){
   const red=(severity>1.08||p.yellow>0)&&this._outfield(p.team).length>1&&!p.gk;
   const color=red?'red':'yellow';
   if(red||!p.yellow){
    this._count(p,color);
    if(red){
     p.out=true;p.vx=p.vy=0;p.x=world(p.team,X0-3);p.y=-2;
     if(this._locked(p.team)===p)this.setLock(null,p.team);
     if(this._selected(p.team)===p)this._focus(this._near(p.team));
     this.nextPlan=0;
    }
    this._emit('card',p,red?'Red card':'Yellow card',{color});
   }
  }
  if(box){
   q.fall=1;this._restart('Penalty',t,world(t,L-SPOT),C);
  }else if(!slide&&forward(q)>25*K&&(q.vx*dir(t)>.36||forward(q)>43*K)&&this.owner===q){
   this.advantage={team:t,player:q,x:q.x,y:q.y,until:this.elapsed+1.65};
   this.guard=max(this.guard,.53);this._emit('advantage',q,'Advantage');
  }else{
   q.fall=slide?1:.39;this._restart('Free kick',t,q.x,q.y);
  }
 }
 _recall(){
  const a=this.advantage;this.advantage=null;
  if(!a||a.until<this.elapsed)return false;
  this._restart('Free kick',a.team,a.x,a.y);return true;
 }
 _restart(kind,t,x,y){
  if(this.advantage&&t!==this.advantage.team&&this._recall())return;
  const r=point(clamp(x,.14,L-.14),clamp(y,.14,W-.14));
  const key=kind==='Penalty'?'penalty':kind==='Corner'?'corner':kind.includes('kick')&&kind!=='Goal kick'?'free':null;
  const intended=key&&this._by(t,this.takers?.[t]?.[key]);
  const p=intended||(kind==='Goal kick'&&this._gk(t))||this._near(t,r);
  if(!p)return;
  this.phase='restart';this.resetKind=kind;
  const penalty=kind==='Penalty';
  const interactive=this.manualRestarts&&(this._human(t)||penalty&&this._human(1-t));
  this.wait=interactive?(this._human(t)?7:2.7):kind==='Corner'||penalty||kind==='Free kick'?1.35:1.08;
  this.next=t;this.assist=this.advantage=null;this.possession=t;
  if(this.owner)this.owner.hands=false;
  this.target=this.owner=this.flight=this.pending=this.pending2=this.air=this.spot=this.live=null;
  this.restartPlayer=p;this.penaltyDive=null;this.oneTwos=[null,null];
  Object.assign(this.ball,freshBall(this.radius),r);
  if(kind==='Corner')this.stats[t].corners++;
  this._positions();
  if(!this._locked(t))this._focus(p);
  const keeper=this._gk(1-t);
  if(penalty&&keeper&&!this._locked(1-t))this._focus(keeper);
  this._emit('restart',p,kind,{kind});
 }
 setTaker(id,t=0){
  use(this.pitch);
  const q=this._by(t,id);if(!q||this.phase!=='restart'||t!==this.next)return false;
  const p=this.restartPlayer;
  p.x=q.x;p.y=q.y;
  this.restartPlayer=q;this._positions();
  if(!this._locked(t))this._focus(q);return true;
 }
 _positions(){
  const p=this.restartPlayer,b=this.ball,t=p.team,kind=this.resetKind,u=world(t,b.x);
  const penalty=kind==='Penalty',corner=kind==='Corner';
  const free=kind==='Free kick'||kind==='Indirect kick',side=Math.sign(b.y-C)||1;
  const span=hypot(L-u,b.y-C),gap=min(6.8+max(0,K-1)*3.7,max(3,span-3));
  const bricks=free&&u>L*.62&&span<30?clamp(Math.round(2+this._mouth(t,b.x,b.y)*3.4),2,min(5,this._outfield(1-t).length-1)):0;
  const wall=bricks>0?this._outfield(1-t).sort((x,y)=>dist(x,b)-dist(y,b)).slice(0,bricks):[];
  this.bricks=wall.map(q=>q.slot);this.wallGap=wall.length?gap:0;this.wallTop=1.84+this.radius;
  // Set pieces are won in the air, so the big men go forward and their markers go with them.
  const set=corner||free&&u>L*.66,crowd=new Map();
  // A throw-in starts with the ball in both hands behind the forehead, and stays there until it is thrown.
  const line=kind==='Throw-in'?this.spot=this.spot||point(b.x,b.y):null;
  if(set){
   const n=this._outfield(t).length,stay=n>7?3:n>3?1:0,push=corner?0:2.6;
   const attack=this._outfield(t).filter(q=>q!==p).sort((x,y)=>rating(y,'heading')+y.line*.05-rating(x,'heading')-x.line*.05);
   const up=attack.slice(0,max(1,min(6,attack.length-stay)));
   const back=attack.filter(q=>!up.includes(q));
   const marks=this._outfield(1-t).filter(q=>!wall.includes(q)).sort((x,y)=>rating(y,'heading')-rating(x,'heading'));
   up.forEach((q,i)=>{const [a,c]=places[i];crowd.set(q,[L-a*min(1.35,S)-push,C+side*c*min(1.4,S)])});
   back.forEach((q,i)=>crowd.set(q,[L*.5-(i?5:0),C+(i?(i%2?1:-1)*9*J:side*3)]));
   marks.forEach((q,i)=>{
    const foe=up[i];
    if(foe){const [a,c]=crowd.get(foe);crowd.set(q,[min(L-.8,a+1.05),c-side*.15-(c-C)*.08])}
    else if(i===up.length)crowd.set(q,[L-1.1,C+side*(this.goalWidth*.5-.5)]);        // near post
    else if(i===up.length+1&&marks.length>5)crowd.set(q,[L-SIX,C+side*1.4]);
    else crowd.set(q,[L*(i%2?.62:.8),C+(i%2?1:-1)*(5+i)*J*.7]);
   });
   // With a shot on, everybody but the wall keeps out of the line from the ball to the goal.
   if(free&&span<26&&this._mouth(t,b.x,b.y)>.3){
    let j=0;
    for(const [q,at] of crowd){
     const f=n01((at[0]-u)/(L-u)),half=.6+(this.goalWidth*.5+.9)*f,mid=b.y+(C-b.y)*f;
     if(at[0]>u-1&&abs(at[1]-mid)<half+.4)at[1]=mid+(at[1]===mid?(j%2?1:-1):Math.sign(at[1]-mid))*(half+.6+(j++%3)*.9);
    }
   }
  }
  for(const q of this.players){
   if(q.out)continue;
   q.trap=null;q.controlT=0;q.nextPlant=0;q.runTime=0;q.challengeT=0;q.vx=q.vy=q.diveT=q.dive=q.dazed=q.slide=q.jump=q.feint=q.tackle=q.rush=q.dummy=0;q.hands=false;
   if(q===p){
    q.x=clamp(b.x-dir(t)*.35,.15,L-.15);q.y=b.y;
    q.angle=atan2((C-b.y)*.72,dir(t)*max(6,L-u));
    if(line){q.x=clamp(line.x,.26,L-.26);q.y=line.y<C?.26:W-.26;b.x=q.x-cos(q.angle)*.07;b.y=q.y-sin(q.angle)*.07;b.z=1.95}
    continue;
   }
   const d=dist(q,b),i=wall.indexOf(q);
   if(q.gk){
    q.x=world(q.team,penalty&&q.team!==t?.32:q.team!==t&&corner?1.1:q.team!==t&&wall.length?1.2:1.55);
    q.y=C+(q.team!==t?corner?-side*.5:wall.length?-side*.9:0:0);
   }else if(penalty){
    const lane=q.lane||((q.slot%3)-1)*.42;
    q.x=world(t,L-BOX-4.6-(q.team===t?2:0)-q.line*1.35);q.y=C+lane*11*J;
   }else if(i>=0){
    const theta=atan2(C+side*this.goalWidth*.2-b.y,world(t,L)-b.x);
    const l=(i-(wall.length-1)*.5)*.72;
    q.x=b.x+cos(theta)*gap-sin(theta)*l;q.y=b.y+sin(theta)*gap+cos(theta)*l;
   }else if(crowd.has(q)){
    const [a,c]=crowd.get(q);q.x=world(t,a);q.y=c;
   }else if(kind==='Goal kick'){
    // Build from the back: centre backs split, the other side drops off outside the box.
    const back=q.team===t&&q.line===0;
    if(back){q.x=world(t,BOX*(abs(q.lane)>.6&&this._outfield(t).length>5?1.25:.85));q.y=C+(q.lane||(q.slot%2?.5:-.5))*(BOXW+3*J)}
    else if(q.team===t){if(world(t,q.x)<BOX+2){q.x=world(t,BOX+3*K);q.y=C+q.lane*9*J}}
    else{const least=q.line===2?L*.42:q.line===1?L*.53:L*.68;if(world(t,q.x)<least){q.x=world(t,least);q.y=C+(q.y-C)*.7+q.lane*3*J}}
   }else if(d<3.8*min(S,1.3)){
    const a=atan2(C-b.y,X0-b.x)+(q.slot-3)*.34;
    q.x=b.x+cos(a)*4.45*min(S,1.3);q.y=b.y+sin(a)*4.45*min(S,1.3);
   }
   q.x=clamp(q.x,.26,L-.26);q.y=clamp(q.y,.26,W-.26);this._face(q,b);
  }
 }
 _resume(action,power=.66,opts={}){
  const p=this.restartPlayer,b=this.ball,t=p.team,kind=this.resetKind,automatic=!action;
  const long=kind==='Goal kick'||kind==='Corner',penalty=kind==='Penalty',lvl=this.cpu[t];
  this.phase='play';this.age=this.settle=this.wait=0;this.guard=.65;this.nextPlan=0;this.opening=false;this.air=null;
  this.owner=this.last=this.ballTouch=p;
  if(kind==='Corner')p.corners++;
  let shoot=penalty||action&&shots.includes(action)&&kind!=='Throw-in'&&kind!=='Indirect kick';
  if(automatic&&kind==='Free kick'){
   const far=hypot(L-world(t,b.x),b.y-C);
   if(far<25&&this._mouth(t,b.x,b.y)>.3&&(this._outfield(t).length<2||this._rand()<.78)){
    shoot=true;action=far>21&&rating(p,'power','shot')>.8?'power':'finesse';power=action==='power'?.8:.7;
    opts={aim:this._pick(p,action),cpu:true};
   }
  }
  if(shoot){
   if(automatic&&penalty){opts={aim:(this._rand()>.5?1:-1)*(.5+this._rand()*.4),cpu:true};power=.55+this._rand()*.27}
   if(kind==='Free kick'){opts={...opts,free:true};this.brick={t:1-t,until:this.elapsed+.62,slots:this.bricks||[]}}
   if(penalty){p.angle=t?PI:0;}
   this._shoot(p,power,action&&shots.includes(action)?action:'shoot',opts);
   if(penalty&&this.penaltyDive)this._dive(this._gk(1-t),this.penaltyDive);
  }else{
   let pass=kind==='Throw-in'?'throw':passes.includes(action)?action:long?kind==='Corner'?'cross':'lob':'pass';
   let q=this._by(t,opts.target),point=null;
   if(!q&&(kind==='Corner'||pass==='cross'||automatic&&kind==='Free kick'&&world(t,b.x)>L*.66)&&(automatic||pass==='cross')&&hypot(this._stick(t).x,this._stick(t).y)<.21){
    // Swing it to a big man's run: near post, penalty spot or far post.
    pass='cross';let best=-Infinity;const side=Math.sign(b.y-C)||1;
    for(const m of this._outfield(t)){
     if(m===p||world(t,m.x)<L-BOX-6)continue;
     const v=rating(m,'heading')+this._rand()*.7;
     if(v>best){best=v;q=m}
    }
    if(q)point={x:world(t,min(L-2.6,world(t,q.x)+1.6)),y:q.y+(q.y-C)*-.12+side*.2};
   }
   if(!q&&automatic&&kind==='Goal kick'){const out=this._distribution(p);if(out){q=out.q;pass=out.kind==='throw'?'pass':out.kind}}
   q=q||this._choice(p,!automatic,pass).p;
   if(q&&q!==p)this._pass(p,q,!automatic,pass,point?{...opts,point}:opts);
   else if(this._outfield(t).length||p.gk){
    b.x=clamp(b.x,.52,L-.52);b.y=clamp(b.y,.52,W-.52);
    p.x=clamp(b.x-dir(t)*.36,.2,L-.2);p.y=b.y;
   }
  }
  this.resetKind='';this.restartPlayer=null;this.penaltyDive=null;return true;
 }
 _finish(){
  this.phase='end';this.time=this.duration;this.pending=this.pending2=null;
  this._emit('end',null,'Full time',{team:this.score[0]===this.score[1]?null:this.score[0]>this.score[1]?0:1});
 }
 _clock(){
  if(this.phase==='goal'||this.phase==='restart'&&this.resetKind==='Penalty')return;
  if(this.flight?.type==='shot'&&this.flight.age<1.34)return;
  if(this.halftime&&this.half===1&&this.time+1e-7>=this.regulation*.5){
   this.phase='break';this.time=this.regulation*.5;this._emit('halftime',null,'Half time');return;
  }
  if(this.time+1e-7<this.duration)return;
  if(!this.stoppageDone&&this.stoppage&&this.period!==3){
   this.addedTime=min(Math.round(this.regulation*.08),Math.round(this.lostTime*.53));
   this.stoppageDone=true;
   if(this.addedTime>0){
    this.duration+=this.addedTime;this._emit('stoppage',null,'Added time',{seconds:this.addedTime});return;
   }
  }
  if(this.extraTime&&this.period!==3&&this.score[0]===this.score[1]){
   this.period=3;this.half=2;
   const seconds=max(1,Math.round(this.regulation*.25));
   this.duration+=seconds;this._emit('extraTime',null,'Extra time',{seconds});
   this._kickoff(this.kickoffTeam);return;
  }
  this._finish();
 }
 resumeHalf(){
  if(this.phase!=='break')return false;
  use(this.pitch);
  this.half=this.period=2;
  for(const p of this.players){p.stamina=min(1,p.stamina+.52);p.tired*=.7}
  this._kickoff(1-this.kickoffTeam);return true;
 }
 _pauseStep(dt){
  this.wait-=dt;this.lostTime+=dt;
  if(this.phase==='goal'){
   const b=this.ball,w=this.goalWidth*.5-b.radius;
   this.net.age+=dt;
   for(const p of this.players){
    if(p.out)continue;
    p.vx*=.87;p.vy*=.87;
    if(p.celebrate){
     p.angle=PI*.5;
     const s=p.celebration;
     if(['slide','sprint','camera'].includes(s)){
      p.y=clamp(p.y+dt*(s==='slide'?4.2*p.cheer:3.65),.25,W-.25);
     }else p.jump=max(0,sin((1-p.cheer)*PI*4))*(s==='flip'?.74:.3);
    }else if(p.cheer>0&&dist(p,this.ballTouch)>1)this._seek(p,this.ballTouch.x,this.ballTouch.y,.78,dt);
   }
   b.x=clamp(b.x+b.vx*dt,-1.14,L+1.14);b.y=clamp(b.y+b.vy*dt,C-w,C+w);
   b.z=max(this.radius,min(this.goalHeight-b.radius,b.z+b.vz*dt));b.vz-=this.gravity*dt;
   if(abs(b.x-X0)>=X0+1.13)b.vx*=-.23;
   b.vx*=.87;b.vy*=.87;
   if(b.z===this.radius)b.vz*=b.vz<-.93?-.24:0;
   this._spin(b,dt,b.z===this.radius);
  }
  if(this.wait>0)return;
  if(this.phase==='goal'){
   this.phase='play';this.flight=null;this._clock();
   if(this.phase==='play'&&!this.owner)this._kickoff(this.next);
  }else this._resume();
 }
 _tick(dt){
  if(this.phase==='end'||this.phase==='break')return;
  this._announce();this.elapsed+=dt;
  for(const p of this.players)if(!p.out)this._animate(p,dt);
  if(this.phase!=='play'){this._pauseStep(dt);return}
  this.time=min(this.duration,this.time+dt);
  this.stats[this.possession].possession+=dt;if(this.owner)this.owner.possession+=dt;
  if(this.time>=this.momentum.length*3)this.momentum.push(clamp((this.ball.x-X0)/X0,-1,1));
  if(this.time<this.duration&&this.settle>0&&this._controlled(this.owner)){
   const i=this._stick(this.owner.team);
   if(hypot(i.x,i.y)<.09){
    this.settle=max(0,this.settle-dt);this._clock();return;
   }
  }
  this.settle=0;this.guard=max(0,this.guard-dt);this.age+=dt;
  this._wind();
  if(this.arcade==='ghost')this.ball.opacity=.18+.82*(.5+.5*cos(this.elapsed*3.45));
  for(let t=0;t<2;t++)this.pressTime[t]=max(0,this.pressTime[t]-dt);
  if(this.advantage&&this.elapsed>this.advantage.until)this.advantage=null;
  if(this.elapsed>=this.nextPlan)this._plan();
  const starter=this.owner;
  for(const p of this.players){
   if(p.out)continue;
   const ox=p.x,oy=p.y,s=this.stats[p.team];
   // The wall stands its ground until the ball has gone over or into it.
   if(this.brick&&p.team===this.brick.t&&this.elapsed<this.brick.until&&!this._controlled(p)&&this.brick.slots.includes(p.slot))this._move(p,0,0,0,dt,true);
   else if(this._controlled(p))this._control(p,dt);
   else if(starter===p)this._attack(p,dt);
   else if(p.gk)this._keeper(p,dt);
   else if(p===this.target||!this.owner&&!this.target&&this.chase[p.team]===p)this._intercept(p,dt);
   else if(this.possession===p.team)this._support(p,dt);
   else this._defend(p,dt);
   const distance=hypot(p.x-ox,p.y-oy),index=clamp(Math.floor(p.x*10/L),0,9)+10*clamp(Math.floor(p.y*6/W),0,5);
   p.heat[index]+=dt;s.heat[index]+=dt;p.minutes+=dt/60;
   p.distance+=distance;s.distance+=distance;
   p.maxSpeed=max(p.maxSpeed,min(distance/dt,hypot(p.vx,p.vy)));s.maxSpeed=max(s.maxSpeed,p.maxSpeed);
  }
  this._separate();
  if(this.owner){
   this._carry(dt);
   const g=this.owner;
   if(g?.gk&&world(g.team,this.ball.x)<.4&&abs(this.ball.y-C)<this.goalWidth*.5)this.ball.x=world(g.team,.4); // a keeper with the ball never takes it over his own line
   if(!this._bounds())this._challenge(dt);
   if(this.owner?.hands&&this.age>6){
    const p=this.owner;
    if(this.rules==='classic')this._restart('Indirect kick',1-p.team,world(p.team,BOX-2),p.y);
    else this._pass(p,this._choice(p).p,false,'lob');
   }
  }else this._loose(dt);
  if(this.phase==='play'&&this.extraBalls.length)this._extras(dt);
  this._clock();
 }
 step(dt,input=neutral,input2=neutral){
  if(this.phase==='end'||this.phase==='break'||!Number.isFinite(dt)||dt<=0)return;
  use(this.pitch);
  const read=i=>({x:clamp(+i?.x||0,-1,1),y:clamp(+i?.y||0,-1,1),sprint:!!i?.sprint,pressure:!!(i?.press||i?.pressure),shield:!!i?.shield});
  this.input=read(input);this.input2=this.duel?read(input2):neutral;
  const n=max(1,Math.ceil(dt*60-.000001));
  for(let i=0;i<n;i++)this._tick(dt/n);
 }
 // Encode references separately so the ball owner, intended receiver, locks,
 // pending commands and pass/assist chains refer to the same restored players.
 exportState(){
  const people=[...this.players,...this.subs.flat()],refs=new Map(people.map((p,i)=>[p,i]));
  const {players,teams,subs,onEvent,trace,...live}=this;
  const encoded=JSON.parse(JSON.stringify(live,(_,value)=>refs.has(value)?{_playerRef:refs.get(value)}:value));
  return JSON.parse(JSON.stringify({version:2,teams,subs,live:encoded}));
 }
 _load(snapshot){
  const state=JSON.parse(JSON.stringify(snapshot));
  this.teams=state.teams;this.subs=state.subs;this.players=this.teams.flat();
  const people=[...this.players,...this.subs.flat()];
  const decoded=JSON.parse(JSON.stringify(state.live),(_,v)=>v&&Number.isInteger(v._playerRef)?people[v._playerRef]:v);
  Object.assign(this,decoded);
  // A match saved before fields had sizes carries on where it was, on the old one.
  this.pitch=this.pitch?.L?SP.forTeam(this.pitch.n)?.L===this.pitch.L?SP.forTeam(this.pitch.n):this.pitch:SP.base;use(this.pitch);
  if(this.levelScheme!==4){this.difficulty=[0,2,3][this.difficulty]??2;this.levelScheme=4}
  this.cpu=this.cpu||[2,this.duel?2:this.difficulty];this.guardLevel=this.guardLevel||[2,this.cpu[1]];this.runAt=this.runAt||[0,0];this.wallGap=this.wallGap||0;this.wallTop=this.wallTop||2.13;
  for(const p of people)p.challengeT=p.challengeT||0;
  if(this.teams[0].some(p=>!p.gk&&p.customSpot===undefined))this._shape(0);
 }
}
SoccerMatch.sweet=sweet;
global.SoccerMatch=SoccerMatch;
})(typeof window==='undefined'?globalThis:window);
