'use strict';
const arcadeNames={giant:'Giant ball',tiny:'Tiny ball',biggoal:'Giant goals',minigoal:'Mini goals',moon:'Moon gravity',rocket:'Rocket shots',ghost:'Ghost ball',multi:'Three-ball match',speed:'Turbo sprint',ice:'Ice soccer',beach:'Beach soccer',bubble:'Bubble tackles',keeper:'Super keepers',heads:'Header party',chaos:'Chaos match',obstacles:'Obstacle course'};
// Icon, color and one short line for each twist.
const arcadeLook={giant:['circle-dot','#46e9d2','A ball as big as you.'],tiny:['scan','#8fd0ff','Can you even see it?'],biggoal:['maximize','#5be59b','You can’t miss. Can you?'],minigoal:['minimize','#ffc04d','Aim small.'],moon:['moon','#b9a5ff','Everything floats.'],rocket:['flame','#ff7a5c','Every shot is a cannon.'],ghost:['circle-dashed','#cfe0ee','Now you see it…'],multi:['sparkles','#ff9ad5','Three balls. Good luck.'],speed:['zap','#caff32','Full speed, all match.'],ice:['wind','#9be7ff','Slip and slide.'],beach:['sun','#ffd95e','Sand between your toes.'],bubble:['shield','#7fb8ff','Bounce off everyone.'],keeper:['hand','#5be59b','Keepers with super arms.'],heads:['arrows-up-from-line','#ffb98a','Use your head.'],chaos:['shuffle','#ff8ba0','Anything can happen.'],obstacles:['cone','#ff9f45','Mind the cones.']};
let matchPending=null;
// Difficulty is an index into levels (Rookie, Semi-Pro, Pro, All-Star).
const gameLevel=i=>Math.max(0,Math.min(levels.length-1,Math.floor(+i||0)));
// The field grows with the team, so the setup screen says what you get.
const fieldFor=n=>{const p=window.SCPitch?.forTeam(n);return (n<3?'Mini field':n<6?'Small field':n<9?'Medium field':n<11?'Large field':'Full-size field')+(p?' · '+Math.round(p.L)+' × '+Math.round(p.W)+' m':'')};
const levelNotes=['Relaxed. Great for learning.','A fair match for new players.','Fast, smart and hungry.','They punish every mistake.'];
function setup(){
 scene='setup';
 const rival=rivals[profile.opponent],players=getSquad(),n=players.length,lv=gameLevel(profile.level),boss=window.SCManagers?.get(profile.opponent),plan=window.SCManagers?.plan(profile.opponent);
 section('Match setup',`<div class="setVersus" style="--mine:${profile.kit.primary};--club:${rival.primary}"><div>${badge(profile.kit,66)}<h2>${esc(profile.name)}</h2><small>${average()} OVR · ${profile.formation}</small></div><b>v</b><div>${badge(awayKit(profile.opponent),66,1)}<h2>${esc(rival.name)}</h2><small>${boss?esc(boss.name)+' · '+plan.name:''}</small></div></div>`+
 grid(panel(pick('Opponent','opponent',rivals.map((v,i)=>[i,v.name]),profile.opponent)+`<div class="flex">${B('Surprise me','randomOpponent','shuffle','small grow')}${B('My squad','squad','users','small grow')}</div>`+`<span class="tag">Difficulty</span>`+segment('level',levels,lv)+`<small class="setNote">${levelNotes[lv]||''}</small>`)+
 panel(`<div class="setSize"><span class="tag">Team size</span>${segment('teamPick',Object.keys(shapes).map(k=>k+'v'+k),Object.keys(shapes).indexOf(String(n)))}<small class="setNote">${n}v${n} · ${fieldFor(n)}</small></div>`+grid(pick('Match length','duration',[1,2,3,4,5,8,10,15].map(v=>[v*60,v+' min']),profile.duration)+pick('Control','lockId',[[-1,'The whole team'],[-2,'Coach only · watch'],...players.map(p=>[p.id,'Only '+p.name+' · '+p.position])],players.some(p=>p.id===profile.lockId)||profile.lockId===-2?profile.lockId:-1))+`<div class="flex">${B('Match rules','rulebook','flag','small grow')}${B('Tactics','setTactics','sliders-horizontal','small grow')}${B('Controls','controlSettings','gamepad-2','small grow')}</div>`),'settings-grid')+
 panel(`<div class="setField"><button data-go="fields" class="setVenue">${venueArt(profile.venue)}<span><small>Field</small><b>${esc(profile.venue===12?profile.stadium.name:venues[profile.venue])}</b></span>${ico('chevron-right')}</button>`+pick('Weather','weather',['clear','cloudy','overcast','sunset','rain','storm','snow','fog'],profile.weather)+pick('Time','timeOfDay',['auto','day','night'],profile.timeOfDay)+pick('Rules','rules',['arcade','classic'],profile.rules)+'</div>')+
 `<div class="page-bottom row mcGo"><small>${profile.rules==='classic'?'Classic: a referee, free kicks and corners.':'Arcade: quick restarts and relaxed rules.'} You attack to the right.</small>${B('Play now','quick','play','primary xl playicon')}</div>`);
 bindPick({opponent:0,duration:0,lockId:0,weather:'',timeOfDay:'',rules:''},(k,v)=>{profile[k]=v;save();keepScroll(setup)})
}
// One picture out of an art sheet, filling its box without stretching (see .cell in career.css).
const artCells={park:['fields',1,1],yard:['fields',2,1],harbor:['fields',1,0],city:['fields',0,1],snow:['fields',1,2],gym:['fields',2,2],bowl:['fields',0,0],street:['fields',0,2],alps:['fields',2,0],stadium:['venues',0,0],neon:['venues',0,1],sunset:['venues',0,2],locker:['club',1,0],trio:['club',0,0],ball:['club',0,1],cup:['club',1,1],rain:['league',0,0],save:['practice',0,0],target:['practice',1,0],cones:['practice',2,0]};
const artCell=k=>{const [f,x,y]=artCells[k]||artCells.park,[c,r,a]={fields:[3,3,1.5],venues:[1,3,3],club:[2,2,1.5],league:[1,1,2.7],practice:[3,1,.5]}[f];return '<i class="cell" style="--img:url(assets/'+f+'.webp);--c:'+c+';--r:'+r+';--a:'+a+';--x:'+(c>1?x/(c-1)*100:50)+'%;--y:'+(r>1?y/(r-1)*100:50)+'%"></i>'};
// One cell of the painted venue sheets, as a small picture.
const venueArt=i=>i===12?`<i class="vArt" style="background:linear-gradient(#0006,#0002),${profile.stadium.seats}"></i>`:i<3?`<i class="vArt" style="background-image:url(assets/venues.webp);background-size:100% 300%;background-position:0 ${i*50}%"></i>`:`<i class="vArt" style="background-image:url(assets/fields.webp);background-size:300% 300%;background-position:${(i-3)%3*50}% ${Math.floor((i-3)/3)*50}%"></i>`;
function rulesPage(){
 pop('Match rules','<small>Classic enables referee decisions. Arcade keeps the ball in play.</small>'+segment('typeRules',['Arcade','Classic'],+(profile.rules==='classic'))+[['halftime','Halftime'],['manualRestarts','Take set pieces'],...(profile.rules==='classic'?[['fouls','Fouls'],['offside','Offside'],['cardsRule','Cards'],['stoppage','Stoppage time']]:[])].map(([k,n])=>choice(n,'rule:'+k,profile[k])).join('')+saveBtn('setup'))
}
function matchConfig(){
 let opt=matchPending||{},id=opt.id??profile.opponent,p=profile;
 if(opt.resume){window.liveCfg=opt;return opt}
 const home=opt.home||getSquad(),size=home.length,shape=opt.formation||(size===p.squad.length?p.formation:shapes[size][0]);
 const difficulty=gameLevel(opt.difficulty??p.level),r=formationRoles(shape),away=opt.away||opponentTeam(id,difficulty,r);
 const classic=p.rules==='classic',quick=!opt.mode||opt.mode==='quick';
 const bench=opt.bench||[quick?getSquad(p.bench):[],opponentTeam((id+7)%rivals.length,difficulty,['GK','DF','MF','FW'])];
 if(!bench[1]?.length)bench[1]=opponentTeam((id+9)%rivals.length,difficulty,['GK','DF','MF','FW']);
 const kits=opt.kits||[p.kit,awayKit(id,p.kit)];
 numberTeam(home.concat(bench[0]));numberTeam(away.concat(bench[1]));
 let cfg={mode:'quick',id,homeName:p.name,awayName:rivals[id].name,quality:gameQuality(),label:'Quick match',home,away,bench,formation:shape,awayFormation:shape,tactics:[p.tactics,['balanced','press','attack','wide','counter','possession','defend'][id%7]],pressure:p.pressure,passing:p.passing,instructions:p.instructions||{},spots:quick?p.spots:null,
 difficulty,duration:p.duration,manualRestarts:p.manualRestarts&&classic,rules:p.rules,halftime:p.halftime&&p.duration>=60,offside:classic&&p.offside&&home.length>=5,fouls:classic&&p.fouls,cards:classic&&p.cardsRule,stoppage:classic&&p.stoppage,extraTime:!!opt.shootout,takers:[p.takers,{}],manager:quick&&p.lockId===-2,lock:quick&&home.some(v=>v.id===p.lockId)?p.lockId:null,
 timeOfDay:p.timeOfDay,weather:p.venue===10&&p.weather==='clear'?'snow':p.weather,venue:p.venue,kits,stadium:{...p.stadium,cups:p.cups},ballColor:p.ballColor,intro:p.intro,reducedMotion:p.lessMotion,shootout:false,initialScore:[0,0],saveKey:matchSaveKey(),...opt};
 window.liveCfg=cfg;return cfg
}
function beginMatch(mode=false){playingCup=mode;matchPending=null;openGame()}
function launchGame(){clearView();launch(matchPending?.label||venues[profile.venue],()=>startMatch(false))}
function openGame(){
 clearView();
 if(storedMatch()&&!matchPending?.resume){
  pop('Match in progress',B('Resume','recover','play','primary')+B('End old match & start','newMatch','rotate-ccw'));return
 }
 if(!profile.seen&&!matchPending?.resume){window.learningForMatch=true;handlers.learn();return}
 launchGame()
}
function playFixture(opts){matchPending=opts;openGame()}
function validMatch(pack){
 try{
  const c=pack?.cfg,v=pack?.state?.engineState,live=v?.live;
  if(!c||v?.version!==2||!live?.ball||!Number.isFinite(live.time)||!Number.isFinite(live.duration)||!Array.isArray(live.score)||live.score.length!==2||!Array.isArray(v.teams)||v.teams.length!==2||!Array.isArray(v.subs)||v.subs.length!==2)return false;
  if(!Array.isArray(c.kits)||c.kits.length<2||!c.kits.every(safePalette))return false;
  for(const team of v.teams)if(!Array.isArray(team)||team.length<1||team.length>11||!team.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)))return false;
  return pack.check==null||pack.check===backupCheck(JSON.stringify([c,pack.state]))
 }catch{return false}
}
function storedMatch(){
 const k=matchSaveKey()+'-match';
 const main=getItem(k);
 if(validMatch(main))return main;
 const old=getItem(k+'-prev');
 if(!validMatch(old))return null;
 if(setItem(k,old))toast('Resuming from the last good checkpoint');
 return old
}
function checkpointMatch(cfg,state){
 let k=cfg.saveKey+'-match';
 if(!state){try{localStorage.removeItem(k);localStorage.removeItem(k+'-prev')}catch{}return}
 const prev=getItem(k),c={...cfg,resume:null},pack={cfg:c,state,check:backupCheck(JSON.stringify([c,state]))};
 if(validMatch(prev))setItem(k+'-prev',prev);
 let ok=setItem(k,pack);
 if(!ok){try{localStorage.removeItem(k+'-prev')}catch{}ok=setItem(k,pack)}
 if(!ok&&!window.checkpointFailed){toast('Free space to enable match recovery');window.checkpointFailed=true}
}
function shootout(mode,finish,exit,cfg=window.liveCfg,progress,onProgress){
 closePop();clearView();const root=document.createElement('div');root.className='shootoutLayer';document.body.appendChild(root);
 const savedScene=scene;scene='penalties';audioGame.stadium(true);const h=cfg?.home||getSquad();let active;
 const end=f=>(...args)=>{active?.dispose();root.remove();audioGame.stadium(false);scene=savedScene;closePop();f(...args)};
 active=window.penalties({root,mode,progress,onProgress,player:h.at(-1),keeper:h[0],kit:cfg?.kits?.[0]||profile.kit,quality:gameQuality(),venue:cfg?.venue??profile.venue,sfx},end(finish),end(exit))
}
function settleMatch(cfg,m,done){
 let [a,b]=m.score;
 function resolve(won,tied=false,pens=''){
  let result={title:tied?'Draw':won?'Victory':'Full time',line:cfg.homeName+' '+a+' – '+b+' '+cfg.awayName,button:'Rematch',action:'quick'};
  if(['career','tournament'].includes(cfg.mode))result=window.settleSeason(cfg,m,won)||result;
  if(cfg.mode==='story')result=finishStory(cfg,m,won);
  if(cfg.mode==='player')result=proResult(cfg,m,won,tied);
  if(cfg.mode==='arcade'){result.button='Arcade';result.action='arcade'}
  if(cfg.mode==='family')result=finishFamily(cfg,m,won,tied);
  if(cfg.mode==='daily')result=finishDaily(cfg,m,won);
  if(cfg.mode!=='practice'&&cfg.familyMode!=='series'&&result.title!=='Result already saved')recordMatch(cfg,m,won,tied,result);
  if(pens){result.line=pens+' · '+result.line;checkpointMatch(cfg,null)}
  result.winningTeam=result.championIndex>=0?result.championIndex:tied?null:won?0:1;save();done(result)
 }
 if(a===b&&cfg.shootout){
  let state=cfg.resume?.engineState?.live?.phase==='end'?cfg.resume:{engineState:m.exportState()};
  const remember=progress=>{state.penalties=progress;checkpointMatch(cfg,state)};
  function next(){shootout('shootout',(x,y)=>{if(x===y){state.penalties=null;return next()}resolve(x>y,false,'Penalties '+x+' – '+y)},()=>pop('Shootout',B('Take penalties','restartPens','goal','primary')+B('Concede shootout','concedePens')),cfg,state.penalties,remember)}
  handlers.restartPens=next;handlers.concedePens=()=>{closePop();resolve(false,false,'Lost on penalties')};next()
 }else resolve(a>b,a===b)
}
const missions=[
 ['The comeback','Win from two goals down.',{initialScore:[0,2],duration:120}],
 ['Last minute hero','Win the final 30 seconds.',{duration:30}],
 ['Underdogs','Defeat the all-stars with a 75-credit team.',{difficulty:2}],
 ['Tenacious defense','Hold on to a 1–0 lead without conceding.',{initialScore:[1,0],duration:60}],
 ['Super substitute','Come off the bench and score.',{duration:60}],
 ['Final penalty','Score the winning kick.'],['Goalkeeper glory','Make three saves in a row.'],
 ['Perfect play','Complete ten passes and score.',{duration:180}],
 ['From downtown','Score from at least 16 meters.',{duration:180}],
 ['Legend','Win a final after developing a player.',{shootout:true,venue:3,difficulty:3,championship:true}]
];
function stories(){scene='stories';section('Single missions','<button class="rsLink" data-go="story">'+artCell('park')+'<span><small>The story</small><b>The Rise</b><em>Six chapters. One old ball. One big cup.</em></span>'+ico('chevron-right',30)+'</button>'+tiles(missions.map(([n,d],i)=>['mission:'+i,n,profile.stories.includes(i)?'circle-check':'flag',d])),'modes')}
function earnStory(i,ok){
 if(ok&&!profile.stories.includes(i)){profile.stories.push(i);profile.cash+=15;profile.xp+=40;giveCard();save()}return {title:ok?'Mission complete':'Try again',line:missions[i][1],button:'Missions',action:'stories',championship:i===9&&ok}
}
function finishStory(cfg,m,won){
 if(cfg.rise)return window.riseMatch(cfg,m,won);
 const n=cfg.mission;return earnStory(n,[won,won,won,m.score[1]===0,m.teams[0].some(p=>p.id===cfg.lock&&p.goals>0),false,false,m.stats[0].completed>=10&&m.score[0]>0,longestShot(m)>=16,won][n])
}
Object.assign(handlers,{
 setup,setTactics(){draft=profile.squad.slice();handlers.tacticsMenu()},teamPick(i){const v=Object.keys(shapes)[i];if(!v||+v===profile.squad.length)return;planStart();adjustForm(shapes[v][0]);if(draft.includes(-1)||cost(draft)>budget){setup();return toast('Raise your squad budget to play '+v+'v'+v)}Object.assign(profile,{squad:draft.slice(),budget,bench,formation:form,spots});profile.cards=Array.from(new Set(profile.cards.concat(draft)));save();setup()},fields:()=>showFields('setup'),sizeMenu(){planStart();shapeMenu()},randomOpponent(){profile.opponent=(profile.opponent+1+Math.floor(Math.random()*(rivals.length-1)))%rivals.length;save();setup()},level(i){profile.level=i;save();setup()},
 rulebook:rulesPage,typeRules(i){profile.rules=i?'classic':'arcade';save();rulesPage()},rule(k){profile[k]=!profile[k];save();rulesPage()},
 recover(){const pack=storedMatch();if(pack?.state?.engineState){matchPending={...pack.cfg,resume:pack.state};launchGame()}else{checkpointMatch({saveKey:matchSaveKey()},null);backHome();toast('No recoverable match')}} ,
 newMatch(){checkpointMatch({saveKey:matchSaveKey()},null);closePop();openGame()},
 arcade(){scene='arcade';const won=Object.keys(arcadeNames).filter(id=>profile.arcadeWins?.[id]).length;section('Arcade','<div class="row"><p class="dim">One wild rule per match. Win each one to collect all sixteen.</p><b class="mint">'+won+' / 16 won</b></div><div class="twists">'+Object.entries(arcadeNames).map(([id,n])=>{const [i,c,d]=arcadeLook[id];return '<button data-go="twist:'+id+'" style="--c:'+c+'"><span>'+ico(i,28)+'</span><b>'+n+'</b><small>'+d+'</small>'+(profile.arcadeWins?.[id]?'<i>'+ico('circle-check',20)+'</i>':'')+'</button>'}).join('')+'</div>','modes',B('Surprise me','randomRule','shuffle','primary'))},
 randomRule(){handlers.twist(Object.keys(arcadeNames)[Math.floor(Math.random()*16)])},twist(id){playFixture({mode:'arcade',arcade:id,label:arcadeNames[id],venue:({beach:2,ice:10,obstacles:9})[id]??profile.venue,weather:id==='ice'?'snow':profile.weather})},
 stories,mission(i){
  let [n,d,opts]=missions[i];
  if(i===5||i===6)return shootout(i===5?'single':'threeSaves',(x,y)=>{let r=earnStory(i,i===5?x>0:x>=3);pop(r.title,B('Continue','stories','flag','primary'),'stories')},stories,{home:getSquad(),kits:[profile.kit],venue:profile.venue});
  let cfg={mode:'story',label:n,mission:i,halftime:false,stoppage:false,...opts};
  if(i===2){cfg.home=getSquad(draftPlan(roles,75));cfg.formation='2-1-2';cfg.away=getSquad(draftPlan(roles,200)).map(p=>({...p,id:p.id+700}))}
  if(i===4){let p=getSquad(profile.bench).find(p=>p.role==='FW')||playerData(pool.find(p=>p.role==='FW'&&!profile.squad.includes(p.id)).id);cfg.home=getSquad();cfg.home[cfg.home.length-1]=p;cfg.lock=p.id}
  if(i===9&&!Object.values(profile.training).some(p=>p.xp>=60))return pop('Develop a player','<p>Train a player to 60 XP to enter the final.</p>'+B('Training','develop','gauge'));
  playFixture(cfg)
 }
});
