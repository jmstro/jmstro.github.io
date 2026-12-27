'use strict';
(()=>{
const names=window.skillGames,caps=window.skillCaps;
const hints=[
 'Take five penalties and dive for five saves. Mix up your aim.',
 'Aim just ahead of the moving bull’s-eye. Close hits earn more.',
 'Drag left or right and weave through ten gates.',
 'Drag sideways to bend your shot around the wall.',
 'Hit the bar at six different distances.',
 'Dive into each ring before it disappears.',
 'Beat the defender and score past the keeper in three attacks.',
 'Complete ten passes before time runs out.',
 'Tap the ball to keep it up. Keep aiming for its centre.',
 'Find the top corners from farther and farther away.',
 'Time the incoming corner and turn it into the goal.',
 'Release your shot as the crossing ball reaches the ring.',
 'Watch the high cross and time your header.',
 'Drag up to accelerate. Race through ten gates in seven seconds.',
 'Learn six moves with your favorite player.',
 'Score as many goals as possible before the whistle.',
 'Win tackles and intercept balls to protect your goal.',
 'Guide a pass to the player with the gold ring.',
 'Roll through the front pin to start a chain reaction.',
 'How many can you score before the keeper makes a save?',
 'Hold the ball as extra defenders join the chase.',
 'Wait for a gap as the keeper races across the line.',
 'Score twelve times before the keeper takes three lives.',
 'The first goal wins. Score before they do.',
 'Find a way past a moving wall with a well-timed curl.'
];
const tips=[
 'Try the other post after two kicks to the same side.',
 'Give the target room to move while the ball travels.',
 'Steer toward the next gate as soon as you clear one.',
 'Start on one side of the screen. Drag across the goal to bend the ball.',
 'Watch the white bar. Aim a little higher after a low hit.',
 'Tap the centre of the circle. The clock gets faster every round.',
 'Wait for the defender to commit, then use Skill before shooting.',
 'The mint ring predicts a pass. Pick an unmarked teammate.',
 'Tapping the edge of the ball sends it sideways. Aim for the middle.',
 'Distant kicks dip on the way to goal. Aim higher.',
 'Start aiming as the ball crosses the box. Release in the ring.',
 'Watch the ball instead of the keeper. Release when the ring turns lime.',
 'Keep your eyes at head height. Time your contact inside the ring.',
 'Steer high on the screen for extra pace.',
 'Swipe the Skill button, then allow a moment to recover.',
 'Choose a corner before the next ball arrives.',
 'Approach from the front. Tackle within two steps of the ball.',
 'Point your stick at the gold ring. Tap when the mint ring lines up.',
 'Aim between the front pins to reach both sides.',
 'Change direction to keep the goalkeeper guessing.',
 'Turn away from the nearest defender. Hold Skill to shield.',
 'Predict where the keeper will be when your shot arrives.',
 'Use your lives carefully and aim away from the keeper.',
 'Use the wings to create space for the winning shot.',
 'Wait until the wall slides to one side before curling past it.'
];
const liveGames=new Set([6,7,14,16,17,20,23]);
const categories=[['All',null],['Finishing',[0,1,3,4,6,9,10,11,12,15,19,21,22,23,24]],['Ball skills',[2,7,8,13,14,17,18,20]],['Defending',[5,16]]];
const stars=n=>Array.from({length:3},(_,i)=>'<i class="'+(i<n?'gold':'dim')+'">'+ico('star',18)+'</i>').join('');
let filter=0,current,turn;
const pickPlayer=()=>{
 const id=window.trainingPlayer??profile.practicePlayer??profile.squad.at(-1);
 return playerData(id===150&&profile.pro||pool[id]?id:profile.squad.at(-1))
};
function training(){
 if(typeof familyTurn!=='undefined')familyTurn=null;
 cleanup();scene='training';club.hidden=false;live.hidden=true;
 const selected=pickPlayer(),venue=profile.venue===12?profile.stadium.name:venues[profile.venue];
 const list=[...new Set([...(profile.pro?[150]:[]),...profile.squad,...pool.map(p=>p.id)])].map(id=>[id,playerData(id).name+' · '+playerData(id).ovr]);
 const games=names.map((name,id)=>{
  if(categories[filter][1]&&!categories[filter][1].includes(id))return '';
  const medals=profile.stars[id]||0,tried=profile.tried[id],record=profile.records[id]||0;
  return `<button class="academyCard" data-go="trial:${id}"><div class="row"><span class="academyIndex">${String(id+1).padStart(2,'0')}</span><span class="academyStars s${medals}">${stars(medals)}</span></div>
   <h3>${name}</h3><p>${hints[id]}</p><div class="row"><small>${tried?'Best '+record+' / '+caps[id]:'Try it'}</small>${ico('circle-play',26)}</div></button>`
 }).join('');
 const total=profile.stars.reduce((a,b)=>a+(b||0),0);
 const recommended=names.findIndex((_,i)=>profile.tried[i]&&(profile.stars[i]||0)<2);
 section('Training',`<div class="academyHero panel">
  <div><div class="tag mint">${total} / 75 stars</div><h2>Practice pitch</h2><p>${recommended>=0?'Coach’s pick · '+names[recommended]:'Learn the controls or try a free practice match.'}</p></div>
  <div class="flex">${B('Learn to play','learn','lightbulb','primary')}${B('Free practice','freeField','goal')}</div></div>
  <div class="academyTuning">${face(selected.id)}${pick('Train a player','academyPlayer',list,selected.id)}${B(esc(venue),'academyVenue','map-pin')}${B(profile.easyPractice?'Easy':'Standard','academyEase','gauge')}</div>
  <div class="flex">${categories.map(([name],i)=>B(name,'academyFilter:'+i,'','small '+(i===filter?'primary':''))).join('')}</div>
  <div class="academyCards">${games}</div>`,'home',C('Controls','controlSettings','gamepad-2'));
 $('#academyPlayer').onchange=e=>{window.trainingPlayer=null;profile.practicePlayer=+e.target.value;save();training()}
}
function cleanup(){
 current?.dispose();current=null;
 if(scene==='drill'||scene==='result'){audioGame.stadium(false);live.innerHTML='';live.hidden=true;club.hidden=false}
}
function runTrial(id){
 if(!Number.isInteger(id)||id<0||id>=names.length)return;
 const player=pickPlayer();window.trainingPlayer=null;
 const easy=!!profile.easyPractice;
 turn={id,player,easy};
 launch(names[id],()=>{
  closePop();if(contest)contest.stop();cleanup();clearView();scene='drill';club.hidden=true;live.hidden=false;
  if(liveGames.has(id)){challenge(id,player,easy);return}
  audioGame.stadium(true);
  current=window.startDrill(live,{
   id,player,kit:profile.kit,keeper:player.role==='GK'||id===5?player:getSquad()[0],record:profile.records[id],venue:profile.venue,
   quality:gameQuality(),stadium:profile.stadium,weather:profile.weather,ballColor:profile.ballColor,lowPower:profile.lowPower,easy,
   onSlow(){slowTier=1},sfx,exit:training,finish:(score,description)=>complete(score,description)
  })
 })
}
function repeat(){window.trainingPlayer=turn.player.id;runTrial(turn.id)}
function complete(points,report){
 const {id,player}=turn,cap=caps[id],best=profile.records[id]||0;
 points=Math.min(cap,Math.max(0,Math.round(points||0)));
 const grade=points>=Math.ceil(cap*.8)?3:points>=Math.ceil(cap*.55)?2:points>0?1:0;
 cleanup();scene='result';
 if(window.familyTraining?.(id,points,grade,player.id))return;
 (window.awardTraining||awardTraining)(id,points,grade,player.id);
 if(window.scDrillDone?.(id,points,grade))return;
 const title=points>best?'New best!':grade>=2?'Well played!':'Keep going!';
 pop(title,`<div class="academyResult"><h3>${names[id]}</h3><strong>${points} <small>/ ${cap}</small></strong><div class="academyStars s${grade}">${stars(grade)}</div><p>${esc(report||'')}</p></div>
 ${infoRow('lightbulb',grade===3?'Mastered!':'Coach’s tip',grade===3?'Try another drill or beat your record with a different player.':tips[id])}
 <div class="flex">${B('Training','training','cone','grow')}${B('Try again','academyRetry','rotate-ccw','primary grow')}</div>`,'training')
}
function setup(player,id,easy){
 const full=[23,-1,-2].includes(id),solo=[6,14,20].includes(id);
 const ids=[...new Set([...profile.squad,...pool.map(p=>p.id)])].filter(i=>i!==player.id);
 const keeper=playerData(ids.find(i=>pool[i]?.role==='GK'));
 const others=ids.filter(i=>pool[i]?.role!=='GK').slice(0,full?4:2).map(i=>playerData(i));
 const home=solo?[{...player,role:'FW'}]:numberTeam([keeper,...others,{...player,role:'FW'}]);
 const shape=id===6?['GK','DF']:id===20?['DF','DF','DF','DF','DF','DF']:home.map(p=>p.role);
 const difficulty=easy?0:profile.level;
 const duration=({6:45,7:42,14:65,16:38,17:46,20:35,23:50,'-1':360,'-2':3600})[id]||45;
 return {home,away:opponentTeam(0,difficulty,shape,easy?-9:0),kits:[profile.kit,awayKit(0)],homeName:profile.name,awayName:'Training XI',difficulty,
  duration:!full&&easy?Math.ceil(duration*1.33):duration,venue:profile.venue,stadium:profile.stadium,weather:profile.weather,
  ballColor:profile.ballColor,quality:gameQuality(),rules:'arcade',intro:false,halftime:false,manualRestarts:false,pitch:SCPitch.base,arcade:id===-1?'biggoal':'classic'}
}
function position(p,x,y){Object.assign(p,{x,y,vx:0,vy:0})}
function control(m,p,x,y){
 position(p,x,y);
 m.owner=m.ballTouch=m.last=p;m.target=m.flight=null;m.possession=p.team;
 m.selected=p.team?m.teams[0].at(-1):p;
 m.guard=1.25;m.settle=0;m.age=0;
 Object.assign(m.ball,{x:x+(p.team?-.5:.5),y,z:m.radius,vx:0,vy:0,vz:0})
}
const movement=[
 ['Run','Drag the flashing stick to the right.','stick'],
 ['Pass','Point toward the mint ring and tap Pass.','minor'],
 ['Shoot','Aim with the stick. Press Shoot and release.','major'],
 ['Switch','Tap Switch to control another teammate.','change'],
 ['Call','Move into space. Tap Call to request the ball.','major'],
 ['Defend','Get close to the opponent and tap Tackle.','major'],
 ['Skill','Tap Skill to feint with the ball.','special'],
 ['Rainbow','Swipe up from Skill to flick it over a defender.','special']
];
function learn(){
 const first=!!window.learningForMatch&&!profile.seen;
 window.learningForMatch=false;
 const exit=()=>{if(first)handlers.first();else backHome()};
 const player=pickPlayer();
 const start=()=>{
  let lesson=0,base=0,brief,show,advance=0;
  function reset(m){
   const [title,text,focus]=movement[lesson];
   m._kickoff(lesson===5?1:0,true);m.score=[0,0];
   for(const p of m.teams[1])if(!p.gk)p.dazed=100;
   const you=m.teams[0].at(-1),mate=m.teams[0][2];
   control(m,you,lesson===2?48:31,19);m.guard=60;
   position(mate,38,14);
   if(lesson===4){control(m,mate,29,20);m.select(you);m.runUntil=m.elapsed+50;m.guard=50}
   if(lesson===5){
    control(m,m.teams[1].at(-1),31.4,19);position(you,30,19);m.guard=0;m.owner.dazed=0;m.owner.think=45;
   }
   const coach=$('#trainingCoach');
   coach.dataset.lesson=lesson;
   const demo=coach.querySelector('.lessonDemo')||document.createElement('div');
   demo.className='lessonDemo';demo.innerHTML='<i></i><i></i><b></b><span></span>';coach.prepend(demo);
   base=m.elapsed;brief((lesson+1)+' / '+movement.length+' · '+title,text,focus);window.speakGame?.(text);
  }
  function correct(){
   if(advance)return;
   advance=.9;sfx('applause');show(['Great run!','Nice pass!','Good strike!','There you are!','Great call!','Good challenge!','Quick feet!','You did it!'][lesson],.86)
  }
  window.startPractice({
   cfg:setup(player,-2,true),skip:'Skip',gestures:true,exit,retry:start,
   start(m,display,flash){brief=display;show=flash;reset(m)},
   event(type,d,m){
    if(d.team||advance)return;
    if((lesson===1&&type==='pass')||(lesson===2&&type==='shot')||(lesson===3&&type==='select')||(lesson===4&&type==='call')||
       (lesson===5&&type==='tackle')||(lesson===6&&type==='skill')||(lesson===7&&type==='skill'&&d.kind==='rainbow'))correct();
   },
   tick(m,i){
    if(advance){
     advance-=1/60;
     if(advance<=0){advance=0;if(++lesson===movement.length)return {done:true};reset(m)}
    }else{
     if(!lesson&&Math.hypot(i.x,i.y)>.25&&m.selected.x>32.4)correct();
     if(lesson===5&&m.selected.tackle>.2)correct();
     if((lesson===4&&m.selected===m.owner||lesson===5&&m.elapsed-base>3.4||m.elapsed-base>17||m.phase!=='play')&&m.elapsed-base>.65&&!advance)reset(m)
    }
   },
   finish(){
    profile.seen=true;save();scene='result';
    pop('Academy complete',infoRow('medal','Eight skills learned','You can replay the lessons or try a full match.')+B(first?'Kick off':'Done','academyDone','play','primary')+B('Practice again','academyAgain','rotate-ccw'),'academyDone');
    handlers.academyDone=()=>{closePop();exit()};handlers.academyAgain=()=>{closePop();start()}
   }
  })
 };
 launch('Academy',start)
}
function challenge(id,player,easy){
 const task={cfg:setup(player,id,easy),advanced:id===14,gestures:id===14,retry:()=>challenge(id,player,easy),exit:training,target:null};
 let brief,flash,points=0,tries=0,since=0,step=0,resetIn=0,target,finish=false;
 const skills=[['cut','Tap Skill'],['rainbow','Swipe up on Skill'],['dragback','Swipe down on Skill'],['roulette','Swipe sideways on Skill'],['stepover','Open the star menu and choose Step over'],['signature','Open the star menu and choose Signature']];
 function say(text){brief(names[id]+' · '+points+' / '+caps[id],text,id===14?'special':id===7||id===17?'minor':null)}
 function reset(m){
  if(id!==23)m._kickoff(id===16?1:0,true);
  const you=m.teams[0].at(-1);
  control(m,you,id===6?39:29,19);
  if(id===6){
   position(m.teams[1][1],46,18);m.guard=1.2;say('Attack '+(tries+1)+' of 3 · Beat the defender and score.')
  }else if(id===14){
   m.guard=100;for(const p of m.teams[1]){p.dazed=120;position(p,53,25)}
   say(skills[step][1]);
  }else if(id===16){
   control(m,m.teams[1].at(-1),26,17+Math.random()*4);m.guard=.23;position(you,22,19);say('Get close. Tap Tackle or step into the passing lane.')
  }else if(id===17){
   for(const p of m.teams[1]){p.dazed=100;position(p,53,p.y)}
   const mates=m.teams[0].filter(p=>!p.gk&&p!==you);position(mates[0],36,12);position(mates[1],36,26);
   task.target=mates[tries%2];target=task.target;
   m.guard=22;say('Find #'+target.num+' · Aim with the stick and tap Pass.')
  }else if(id===20){
   m.guard=1;m.teams[1].forEach((p,i)=>{position(p,43+i*1.2,6+i*5);p.out=i>0});say('Keep possession. Another defender joins every four seconds.')
  }else say(hints[id]);
  since=m.elapsed;resetIn=0
 }
 function change(m,msg,win=false){
  if(resetIn)return;
  if(win){points++;sfx('applause')}
  flash(msg,.94);tries++;resetIn=1.05
 }
 task.start=(m,display,show)=>{brief=display;flash=show;reset(m)};
 task.event=(type,d,m)=>{
  if(resetIn)return;
  if(id===14&&type==='skill'&&!d.team){
   if(d.kind===skills[step][0]||step===0&&d.kind==='feint'||step===5&&d.signature){step++;change(m,'Great move!',true)}
   else flash('Try the highlighted move',.7)
  }
  if(id===16&&!d.team&&['tackle','intercept'].includes(type))change(m,'Won it back!',true);
  if(type==='goal'){
    if(id===6)change(m,d.team?'Try again':'Goal!',!d.team);
    if(id===23){points=+!d.team;finish=true}
  }
 };
 task.tick=(m,i)=>{

  const elapsed=m.elapsed-since;
  if(resetIn){
   resetIn-=1/60;if(resetIn<=0){
    if(points>=caps[id]||id===6&&tries>=3)return {points};
    reset(m)
   }
  }else if(id===6){
   if(m.owner?.team||m.phase==='restart'||elapsed>=11)change(m,'Next attack')
  }else if(id===7){
   if(m.stats[0].completed>points){points=m.stats[0].completed;say('Keep it moving. Look for the mint ring.')}
   if(m.owner?.team&&elapsed>2)reset(m)
  }else if(id===16){
   if(m.owner?.team===0||elapsed>6||m.phase!=='play')change(m,'Next attacker',m.owner?.team===0)
  }else if(id===17){
   if(m.owner===target)change(m,'Right on target!',true);
   else if(m.owner&&m.owner!==m.teams[0].at(-1)||elapsed>7||m.phase==='restart')change(m,'Look for the gold ring')
  }else if(id===20){
   const joined=Math.min(6,1+Math.floor(elapsed/4));
   for(let k=0;k<joined;k++)if(m.teams[1][k].out){m.teams[1][k].out=false;m.nextPlan=0}
   const held=Math.floor(elapsed/4);if(points!==held){points=held;say('Keep going · '+joined+' markers')}
   if(m.possession!==0||m.phase!=='play')finish=true
  }
  if(m.phase==='end'||finish||points>=caps[id])return {points}
 };
 task.finish=({points})=>complete(points,points+' / '+caps[id]+' · '+(points>=caps[id]?'Challenge complete':'Time to train again'));
 window.startPractice(task)
}
function freeField(){
 const player=pickPlayer(),cfg=setup(player,-1,true);
 const begin=()=>window.startPractice({cfg,advanced:true,start(m,brief){brief('Free practice','Experiment with any move. Use the pause menu to restart.')},tick(){},exit:training,finish:training,retry:begin});
 launch('Practice pitch',begin)
}
window.training=training;
Object.assign(handlers,{
 training,trial:runTrial,learn,freeField,academyRetry:repeat,academyFilter:i=>{filter=i;training()},
 academyEase(){profile.easyPractice=!profile.easyPractice;save();training()},academyVenue(){window.trainingField('training')}
});
})();
