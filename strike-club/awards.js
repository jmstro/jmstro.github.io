'use strict';
function trainXP(id,amount){
 if(!pool[id]&&!(id===150&&profile.pro))return;
 let train=profile.training[id]??={xp:0,levels:[]},prev=Math.floor(train.xp/60);train.xp+=amount;
 if(Math.floor(train.xp/60)>prev){train.levels.push([played(),playerData(id).ovr]);train.points=(train.points||0)+1}
}
function ratingFor(p){return +Math.min(10,5.6+1.6*p.goals+1.1*p.assists+.1*p.completed+.25*p.interceptions+.26*p.tackles+.45*p.saves+.13*p.onTarget+.1*p.dribbles-.3*p.yellow-.9*p.red).toFixed(1)}
function longestShot(m){const P=window.SCPitch?.of(m)||{L:60,cy:19};return Math.round(Math.max(0,...m.shotMap.filter(s=>!s.team&&s.result==='goal').map(s=>Math.hypot(P.L-s.x,P.cy-s.y))))}
function giveCard(legend=false){
 let candidates=pool.filter(p=>!profile.cards.includes(p.id)&&(p.id>=144)===legend);
 if(!candidates.length)return legend?giveCard():null;
 const p=candidates[Math.floor(Math.random()*candidates.length)];
 profile.cards.push(p.id);profile.latest=p.id;return p
}
function awardTraining(id,points,stars,pid){
 profile.tried[id]++;profile.records[id]=Math.max(points,profile.records[id]);profile.stars[id]=Math.max(stars,profile.stars[id]);
 trainXP(pid??profile.squad.at(-1),10+stars*7);profile.cash+=stars;profile.xp+=5+stars*3;
 if(id===days()%25&&stars>=2&&!profile.challenges[days()]){profile.challenges[days()]=1;profile.cash+=15}if(stars===3)giveCard();milestones();save()
}
function recordMatch(cfg,m,won,tied,result){
 let p=profile,[a,b]=m.score,s=m.stats[0];p[won?'won':tied?'drawn':'lost']++;
 p.goals+=s.goals;p.passes+=s.completed;p.saves+=s.saves;p.assists+=s.assists;
 let team=m.teams[0].concat(m.subs[0]).sort((x,y)=>ratingFor(y)-ratingFor(x)),star=team[0];
 for(let v of team){
  if(v.id>150)continue;
  const line=p.goalsBy[v.id]??={games:0,goals:0,assists:0,saves:0,awards:0,passes:0,tackles:0};
  line.games++;for(let k of ['goals','assists','saves','tackles'])line[k]+=v[k];
  line.passes+=v.completed;line.rating=ratingFor(v);if(star===v&&ratingFor(star)>=Math.max(...m.teams[1].concat(m.subs[1]).map(ratingFor)))line.awards++;
  trainXP(v.id,7+(star===v?9:0)+(won?5:0))
 }
 p.streak=won?(p.streak||0)+1:0;p.bestStreak=Math.max(p.bestStreak||0,p.streak);
 p.mostGoals=Math.max(p.mostGoals||0,s.goals);p.longest=Math.max(p.longest||0,longestShot(m));
 if(a-b>(p.margin||0)){p.margin=a-b;p.biggest=a+'–'+b+' v '+cfg.awayName}
 let h=p.leaderboard['club-'+cfg.awayName]??=[0,0,0];h[won?0:tied?1:2]++;
 const band=p.budgetStats[p.budget]??=[0,0,0];band[won?0:tied?1:2]++;
 const game={rival:cfg.awayName,score:a+'–'+b,goals:s.goals,against:b,win:won,tied,mvp:star.name,rate:ratingFor(star),mode:cfg.label,passes:s.passes,shots:s.shots,accuracy:Math.round(s.completed*100/Math.max(1,s.passes)),saves:s.saves};
 p.log.unshift(game);p.log.length=Math.min(p.log.length,100);
 p.xp+=won?35:tied?20:14;p.cash+=won?9:4;
 if(cfg.mode==='arcade'&&won)(p.arcadeWins??={})[cfg.arcade]=true;
 if(result.championship&&!result.again){p.medals.push({name:cfg.label,score:game.score,season:played(),mvp:star.name});(p.editions??={})[star.id]='Champion';giveCard(true)}
 if(played()%5===0)(p.editions??={})[star.id]='Season star';
 const newCard=giveCard(played()%12===0);if(newCard)result.line+=' · Card earned · '+newCard.name;
 milestones()
}
// Extra designs have permanent per-profile unlocks. Never mix these into
// the standard player generator or an unearned random kit.
const trophyStyles=[
 ['aurora','Five goals',()=>profile.goals,5,'Aurora kit','Kit studio · Pattern'],
 ['solar','Three matches',()=>played(),3,'Solar flare cleats','Kit studio · Cleat design'],
 ['cyclone','Nine training stars',()=>profile.stars.reduce((n,v)=>n+v,0),9,'Cyclone celebration','Locker room · Celebration'],
 ['skyguard','Two wins',()=>profile.won,2,'Skyguard crest','Kit studio · Crest · Symbol']
];
function earnedStyle(id){
 const item=trophyStyles.find(v=>v[0]===id);
 return !!item&&profile.achievements.includes(item[1])
}
const trophyList=()=>[
 ['Debut',played(),1,'Ocean ball'],['First goal',profile.goals,1,'Gold cleats'],['Match winner',profile.won,1,'Crown crest'],['Creator',profile.passes,25,'Sunrise kit'],['Safe hands',profile.saves,10,'Keeper kit'],['Training star',profile.stars.reduce((a,b)=>a+b),6,'Camera celebration'],['Sharp shooter',profile.goals,15,'Gold ball'],['Cup hero',profile.cups,1,'Legend card'],['On a roll',profile.bestStreak||0,3,'Champions ground'],['Storyteller',profile.stories.length,5,'Legend card'],['Collector',profile.cards.length,50,'Legend card'],...trophyStyles.map(([id,name,get,target,label,where])=>[name,get(),target,label,id,where])];
function milestones(){trophyList().forEach(([n,v,m,reward])=>{if(v>=m&&!profile.achievements.includes(n)){profile.achievements.push(n);if(reward==='Legend card')giveCard(true);profile.cash+=5}})}
function bio(p){
 let g=profile.goalsBy[p.id]||{};const stories=['Learned to turn in tight spaces playing on a neighborhood court.','Trained with an older team and learned to read the game early.','Once scored the winner in a regional cup final.','Practiced on a school field every morning before class.','Won an academy place after a local five-a-side tournament.','Started out as a goalkeeper before trying every position.'];
 return `<p class="dim">${esc(p.town)} · ${esc(p.nation)} · Age ${p.age} · ${p.height} cm</p><p>${stories[p.id%stories.length]} ${esc(p.name.split(' ')[0])} made a name in ${esc(p.town)} as a ${p.position} known for ${p.trait.toLowerCase()}. ${p.personality} on the field, with a ${p.special.toLowerCase()} as a favorite move.</p>`+rows([['Potential',p.potential],['Preferred number',p.num],['Games',g.games||0],['Goals / assists',(g.goals||0)+' / '+(g.assists||0)],['Saves / tackles',(g.saves||0)+' / '+(g.tackles||0)],['Player of the Match',g.awards||0],['Latest rating',g.rating||'–']])
}
function develop(){
 scene='develop';const all=Array.from(new Set([...(profile.pro?[150]:[]),...profile.squad,...profile.bench,...(window.careerIds?.()||[])]));
 section('Player training','<section class="scBanner drills">'+artCell('ball')+'<div><h2>Get better</h2><p>Every match and every drill gives experience. 60 XP makes a player one point better and earns a skill point to spend.</p></div>'+B('Open training','training','cone','primary')+'</section><div class="devList">'+all.map(id=>{
  const p=window.careerIds?.().includes(id)?careerPlayerData(id):playerData(id),x=profile.training[id]||{},n=(x.xp||0)%60;
  return '<button data-go="improve:'+id+'">'+face(id)+'<span class="grow"><b>'+esc(p.name)+'</b><small>'+p.position+' · '+(60-n)+' XP to the next point</small>'+meter(n,60)+'</span>'+(x.points?'<em>'+x.points+' to spend</em>':'')+'<strong>'+p.ovr+'</strong></button>'}).join('')+'</div>','clubHub',money())
}
function improve(id){
 const p=window.careerIds?.().includes(id)?careerPlayerData(id):playerData(id),t=profile.training[id]||{xp:0};
 pop('Individual training',playerIntro(p)+meter(t.xp%60)+'<small>'+t.xp+' XP · '+(t.points||0)+' points · '+(60-t.xp%60)+' XP to next point</small>'+wrap(B('Play a drill','drillFor:'+id,'cone','primary')+B('Coaching · 8 coins','coachFor:'+id,'coins'))+pick('Use a point','improveStat',Object.entries(allStats),'pace')+B('Upgrade skill','spendFor:'+id,'plus')+'<details><summary>Development history</summary>'+((t.levels||[]).map(([m,r])=>statLine('After game '+m,r+' OVR')).join('')||'No level changes yet.')+'</details>','close')
}
function pro(){
 if(!profile.pro)return handlers.look(150);
 scene='pro';const p=profile.pro,t=profile.training[150]?.xp||0,g=profile.goalsBy[150]||{},v=playerData(150);
 let rank=t<45?'Substitute':t<200?'Starter':t<560?'Captain':p.titles?'Club legend':'Captain';
 section('Player career',grid(panel(playerIntro(v)+`<h3 class="mint">${rank} · ${esc(p.team)}</h3>${meter(t,560)}<small>${t} XP · Starter at 45 · Captain at 200 · Legend at 560 with a title</small>`+rows([['Season',p.season],['Games',p.appearances],['Goals / assists',(g.goals||0)+' / '+(g.assists||0)],['Match awards',g.awards||0],['Best season',p.record||0],['League goal record',(p.leagueRecord||6)+' · '+(p.recordHolder?'Yours':'League')],['League awards',p.leagueAwards||0],['Titles',p.titles||0]]))+
 panel(`<span class="tag mint">Season ${p.season} · ${p.stage===5?'Championship':'Round '+(p.stage+1)+' of 5'}</span><h2>${esc(rivals[proRival()].name)}</h2><p>${p.stage===5?'Win the final to lift the trophy.':'Earn at least seven points in five games to qualify for the final. Wins earn three, draws earn one.'}</p>${meter(p.points,7)}<small>${p.points} points · ${p.seasonGoals||0} goals this season</small>${B(t<45?'Enter as substitute':'Play next match','proPlay','play','primary xl')}${B('Train abilities','improve:150','gauge')+B('Customize player','look:150','shirt')}${p.offer!=null?B('Join '+rivals[p.offer].name,'proSign','hand-coins'):''}`),'settings-grid')+panel('<h3>Season history</h3>'+((p.past||[]).map(h=>statLine('Season '+h.n,h.g+' goals · '+h.label)).join('')||'Finish the first season to see your awards.')),'modes',money())
}
function proRival(){return (profile.pro.stage*3+profile.pro.season*5)%rivals.length}
function proPlay(){
 const p=profile.pro,home=getSquad(defaultSquad),star=playerData(150),i=roles.indexOf(star.role),t=profile.training[150]?.xp||0;
 star.captain=t>=200;home.forEach(v=>v.captain=!star.captain&&v.role==='GK');home[i]=star;
 if(p.club!=null)for(let v of home)if(v.id!==150)for(let k in allStats)v[k]=capStat(v[k]+Math.min(8,2*p.clubTier));
 playFixture({mode:'player',label:p.stage===5?'Championship':t<45?'Substitute appearance':'Player career',homeName:p.team,id:proRival(),home,lock:150,formation:'2-1-2',duration:t<45?45:profile.duration,shootout:p.stage===5,championship:p.stage===5,venue:p.stage===5?3:profile.venue})
}
function proResult(cfg,m,won,tied){
 let p=profile.pro,v=m.teams[0].concat(m.subs[0]).find(x=>x.id===150);p.appearances++;p.seasonGoals=(p.seasonGoals||0)+(v?.goals||0);
 trainXP(150,18+(won?7:0));if(p.stage<5)p.points+=won?3:tied?1:0;
 let championship=p.stage===5&&won;
 if(p.stage===5||p.stage===4&&p.points<7){
  if(championship){profile.cups++;p.titles=(p.titles||0)+1}
  (p.past??=[]).push({n:p.season,g:p.seasonGoals,label:(championship?'Champion':'Season complete')+(p.seasonGoals>(p.record||0)?' · New record':'')});
  if(p.seasonGoals>(p.leagueRecord||6)){p.leagueRecord=p.seasonGoals;p.recordHolder=true;p.past.at(-1).label+=' · League record'}if(p.seasonGoals>=4){p.leagueAwards=(p.leagueAwards||0)+1;p.past.at(-1).label+=' · Scoring award'}p.record=Math.max(p.record||0,p.seasonGoals);p.stage=0;p.season++;p.seasonGoals=0;p.points=0
 }else p.stage++;
 if(p.appearances%4===0&&p.clubTier!==4)p.offer=(p.season+p.appearances*2)%rivals.length;
 return {title:championship?'Champions':won?'Victory':tied?'Draw':'Full time',line:p.name+' · '+(v?.goals||0)+' goals · '+(v?.assists||0)+' assists',button:'Player career',action:'pro',championship}
}
function records(){
 scene='record';let h=profile,log=h.log.slice(0,12).reverse(),top=Object.keys(h.goalsBy).sort((a,b)=>h.goalsBy[b].awards-h.goalsBy[a].awards)[0];
 section('Club records',grid(panel(`<div class="team">${badge(h.kit)}<h2>${esc(h.name)}</h2></div>`+rows([['Win · Draw · Loss',[h.won,h.drawn,h.lost].join(' · ')],['Goals',h.goals],['Passes completed',h.passes],['Saves',h.saves],['Best streak',h.bestStreak||0],['Biggest win',esc(h.biggest||'–')],['Most goals',h.mostGoals||0],['Longest goal',(h.longest||0)+' m'],['Most match awards',top?esc(playerData(+top).name):'–']]))+
 panel(!log.length?'<div class="mcEmpty">'+ico('chart-no-axes-column',40)+'<b>No matches yet</b><p>Play one and your goals and passing show up here.</p>'+B('Play now','quick','play','primary')+'</div>'+B('Trophy room','museum','trophy')+B('Saved highlights','studio','clapperboard'):'<h3>Last '+log.length+(log.length===1?' match':' matches')+'</h3><small>Goals in green · Passing accuracy in blue</small><div class="graph">'+log.map(g=>`<div title="${g.goals} goals / ${g.accuracy}%"><i style="height:${100*g.goals/Math.max(1,...log.map(v=>v.goals))}%"></i><i style="height:${g.accuracy}%"></i></div>`).join('')+'</div>'+B('Trophy room','museum','trophy')+B('Saved highlights','studio','clapperboard')),'settings-grid')+panel('<h3>Results</h3>'+(h.log.map(g=>statLine(esc(g.rival)+' · '+g.score,esc(g.mvp)+' · '+g.rate)).join('')||'Play your first match.'))+grid(panel('<h3>Head to head</h3>'+Object.entries(h.leaderboard).map(([k,v])=>statLine(esc(k.replace(/^club-/,'')),v.join(' · '))).join(''))+panel('<h3>Budget record</h3>'+Object.entries(h.budgetStats).map(([k,v])=>statLine(k==='999'?'Unlimited':k+' credits',v.join(' · '))).join('')),'settings-grid'),'home')
}


let collectionFilter='all',stadiumDraft;
function tier(n){return n>=95?'Legend':n>=90?'Superstar':n>=85?'Elite':n>=75?'Gold':n>=65?'Silver':'Bronze'}
function cards(){
 scene='cards';let all=pool.filter(p=>collectionFilter==='all'||(collectionFilter==='favorites'?profile.favs.includes(p.id):collectionFilter==='owned'?profile.cards.includes(p.id):tier(playerData(p.id).ovr)===collectionFilter));
 section('Card book',`<div class="cardTop"><div class="grow"><span>${profile.cards.length} of 150 · ${profile.latest!=null?'Latest · '+pool[profile.latest].name:'Earn cards in matches and drills'}</span>${meter(profile.cards.length,150)}</div>${pick('Collection','collection',['all','owned','favorites','Bronze','Silver','Gold','Elite','Superstar','Legend'],collectionFilter)}</div>`+'<div class="cardwall">'+all.map(x=>{let p=playerData(x.id),r=tier(p.ovr),owned=profile.cards.includes(p.id);return `<button class="collect ${r} ${owned?'':'missing'}" data-go="card:${p.id}"><span class="row"><b>${p.ovr}</b>${p.position}</span>${face(p.id)}<h3>${p.name}</h3><small>${owned?(profile.editions?.[p.id]||r):'Uncollected'}</small></button>`}).join('')+'</div>','clubHub');
 $('#collection').onchange=e=>{collectionFilter=e.target.value;cards()}
}
function prizeArt(id){
 if(id==='skyguard')return badge({crest:{c1:'#091d3f',c2:'#79f6ee',border:'#fbc64d',shape:4,symbol:13}},46);
 const svg=id==='aurora'?'<path fill="#181752" stroke="#ffce53" stroke-width="2" d="M21 7Q30 14 39 7L51 13 59 28 48 34 45 29 46 57H14L15 29 12 34 1 28 9 13Z"/><path fill="#29f5e1" d="M15 57V29L23 46 30 35 37 46 45 29 45 57Z M13 12L30 19 47 12 43 17 30 22 17 17Z"/><path fill="#814eff" d="M15 57V38L25 57 30 44 35 57 45 38V57Z"/><path fill="#ffce53" d="M30 20L32 26 38 28 32 30 30 36 28 30 22 28 28 26Z"/>':
 id==='solar'?['#0fe2e8','#ff4257'].map((color,i)=>'<g transform="translate('+(i?2:10)+' '+(i?31:3)+')"><path fill="'+color+'" d="M2 1Q8 12 19 1L29 9 43 12Q48 13 47 20H1Z"/><path fill="#ffce53" d="M1 19H47V22H43V26H38V22H32V26H27V22H11V26H6V22H1Z"/><path stroke="#27153e" stroke-width="3" d="M12 17L17 9M18 17L23 9M24 17L29 9"/></g>').join(''):
 '<g fill="none" stroke="#ffce53" stroke-width="3" stroke-linecap="round"><path d="M13 27C-12 36 10 44 37 40Q64 36 51 28 M43 26L52 27 50 19"/></g><circle cx="30" cy="11" r="6" fill="#29f5e1"/><path fill="none" stroke="#29f5e1" stroke-width="5" stroke-linecap="round" d="M10 14L30 23 49 7M30 22V35L20 45 17 57M30 35L42 45 32 52"/>';
 return '<svg width="46" height="50" viewBox="0 0 60 64" aria-hidden="true">'+svg+'</svg>'
}
function museum(){
 scene='museum';milestones();save();
 section('Trophy room',panel(`<div class="row"><h2>${profile.cups} titles</h2><b class="gold">${profile.achievements.length} awards</b>${money()}</div>${meter(profile.achievements.length,trophyList().length)}`)+wrap(B('Club museum','exhibits','trophy')+B('Card book','cards','star')+B('Season archive','scArchive','flag'))+
 grid(trophyList().map(([n,v,m,r,id,where],i)=>panel(`<div class="row">${id?prizeArt(id):ico(v>=m?'award':'lock',33)}<div class="grow"><h3>${n}</h3><small${id?' class="gold"':''}>${r}</small>${where?'<br><small>'+where+'</small>':''}</div>${v>=m?B(r==='Legend card'?'Cards':'Equip','prize:'+i,'','small primary'):'<b>'+(id?ico('lock',15)+' ':'')+v+' / '+m+'</b>'}</div>${meter(v,m)}`)).join(''),'museumGrid'),'clubHub')
}
function groundBuild(){
 let s=stadiumDraft=clone(profile.stadium);scene='build';
 section('My stadium',grid(panel(`<div class="stadiumBanner grow"><div>${badge(profile.kit,80)}<h2>${esc(s.name)}</h2></div></div><span class="tag">Level ${s.level+1} · ${[240,1200,3500,9500,22000,60000][s.level].toLocaleString()} seats</span>${meter(s.level,5)}${s.level<5?B('Expand · '+(15+s.level*15)+' coins','expand','plus'):''}`)+
 panel(`<label class="fieldlabel">Name<input class="pick" id="stadName" maxlength="24" value="${esc(s.name)}"></label>${grid(colorInput('net',s.net)+colorInput('seats',s.seats))}${pick('Grass','grass',['stripes','check','rings'],s.grass)}${['lights','screen','roof'].map((k,i)=>choice(['Floodlights','Video board','Covered stands'][i],'install:'+k,s[k])).join('')}${saveBtn('applyGround','Save & use field')}`),'settings-grid'),'clubHub',money());
 $('#stadName').oninput=e=>s.name=e.target.value;$('#grass').onchange=e=>s.grass=e.target.value;club.querySelectorAll('[data-color]').forEach(el=>el.oninput=()=>s[el.dataset.color]=el.value)
}
const days=()=>Math.floor(Date.now()/86400000);
function daily(){
 scene='daily';const d=days(),week=Math.floor(d/7),wins=profile.challenges['w'+week]||0,done=!!profile.challenges[d],rival=(week+wins)%rivals.length;
 section('Challenges','<div class="dayCards"><section class="dayCard drill">'+artCell('cones')+'<div><span class="tag">'+ico('sun',18)+' Today</span><h2>'+window.skillGames[d%25]+'</h2><p>'+(done?'Done! Come back tomorrow for a new one.':'Earn two stars for 15 bonus coins.')+'</p>'+B(done?'Practice again':'Play challenge','trial:'+d%25,'cone',done?'':'primary')+'</div></section>'+
 '<section class="dayCard week">'+artCell('cup')+'<div><span class="tag">'+ico('calendar-days',18)+' This week</span><h2>Weekly cup</h2><p>'+(wins>=3?'You won it! A new cup starts next week.':'Win three matches at '+esc(venues[week%12])+' for a legend card.')+'</p><div class="dayWins">'+[0,1,2].map(i=>'<i class="'+(i<wins?'on':'')+'">'+ico(i<wins?'check':'trophy',20)+'</i>').join('')+'</div>'+(wins>=3?B('Play again','weekPlay','play'):B('Play '+esc(rivals[rival].name),'weekPlay','play','primary'))+'</div></section></div><small class="dim">Miss a day? No problem. Nothing is taken away.</small>','modes')
}
function finishDaily(cfg,m,won){
 const k='w'+cfg.week;if(won){profile.challenges[k]=(profile.challenges[k]||0)+1;if(profile.challenges[k]===3){giveCard(true);profile.cups++}}
 return {title:won?'Victory':'Full time',line:(profile.challenges[k]||0)+' weekly wins',button:'Challenges',action:'daily',championship:won&&profile.challenges[k]===3}
}
Object.assign(handlers,{
 cards,card(id){const p=playerData(id);pop(tier(p.ovr)+' · '+(profile.editions?.[id]||'Original'),playerIntro(p)+abilities(p)+bio(p)+B(profile.favs.includes(id)?'Remove favorite':'Favorite','cardFav:'+id,'star'))},
 cardFav(i){profile.favs=profile.favs.includes(i)?profile.favs.filter(a=>a!==i):[i,...profile.favs];save();handlers.card(i)},
 museum,exhibits(){section('Club museum',profile.medals.map(v=>panel('<span class="tag gold">'+ico('trophy')+' Match '+v.season+'</span><h2>'+esc(v.name)+'</h2><p>'+esc(v.score)+' · '+esc(v.mvp)+'</p>')).join('')||'<div class="mcEmpty panel">'+ico('trophy',44)+'<b>An empty shelf, for now</b><p>Win a cup and its banner hangs here forever.</p>'+B('Competitions','league','trophy','primary')+'</div>','museum')},
 prize(i){
 const award=trophyList()[i];
 if(!award||!profile.achievements.includes(award[0]))return;
 const k=profile.kit,special=award[4];
 if(special){
  if(!earnedStyle(special))return;
  if(special==='cyclone'){
   for(const id of [...profile.squad,...profile.bench])(profile.looks[id]??={}).celebration='cyclone'
  }else{
   const change=special==='aurora'?{primary:'#181752',secondary:'#29f5e1',trim:'#ffcd5a',shorts:'#111131',socks:'#181752',pattern:'aurora'}:
    special==='solar'?{bootStyle:'solar'}:{crest:{...crestKit(k),symbol:13,shape:4,c1:'#091d3f',c2:'#79f6ee',border:'#fbc64d'}};
   const before=JSON.stringify(k);
   if(JSON.stringify({...k,...change})!==before&&!profile.archive.some(v=>JSON.stringify(v)===before))profile.archive.push(clone(k));
   Object.assign(k,change)
  }
  save();toast('Equipped · '+award[3]);return
 }
 switch(i){case 0:profile.ballColor='#09cafc';break;case 1:k.bootStyle='classic';k.boots='#ffb422';break;case 2:k.crest={...crestKit(k),symbol:4,stars:3};break;case 3:Object.assign(k,{primary:'#ff5726',secondary:'#ffd22c',pattern:'gradient'});break;case 4:k.keeper='#ef5399';break;case 5:for(let id of profile.squad)(profile.looks[id]??={}).celebration='camera';break;case 6:profile.ballColor='#ffbb11';break;case 8:profile.stadium={...profile.stadium,level:5,lights:true,screen:true,roof:true};profile.venue=12;break;default:return cards()}
 save();toast('Equipped · '+trophyList()[i][3])},
 develop,improve,drillFor(id){window.trainingPlayer=id;handlers.training()},coachFor(i){if(profile.cash<8)return toast('Earn 8 coins in matches or training');profile.cash-=8;trainXP(i,18+4*(profile.facility||0));save();improve(i)},
 spendFor(i){let t=profile.training[i],k=$('#improveStat').value;if(!t?.points)return toast('Earn a skill point first');if((window.careerIds?.().includes(i)?careerPlayerData(i):playerData(i))[k]>=99)return toast('This skill is at maximum');t.points--;t[k]=(t[k]||0)+2;save();improve(i);toast(allStats[k]+' improved')},
 pro,proPlay,proSign(){let p=profile.pro;p.club=p.offer;p.clubTier=(p.clubTier||0)+1;p.team=rivals[p.offer].name;p.offer=null;save();pro()},
 groundBuild,expand(){let s=stadiumDraft,fee=15+s.level*15;if(profile.cash<fee)return toast('Play more matches to earn coins');profile.cash-=fee;s.level++;profile.stadium=s;save();groundBuild()},
 install(k){let s=stadiumDraft;s[k]=!s[k];let el=club.querySelector('[data-go="install:'+k+'"]');el.classList.toggle('selectedBtn',s[k]);el.querySelector('svg').outerHTML=ico(s[k]?'check':'circle-dashed')},
 applyGround(){profile.stadium=stadiumDraft;profile.stadium.name=profile.stadium.name.trim()||'Home stadium';profile.venue=12;save();setup()},
 daily,weekPlay(){let week=Math.floor(days()/7);playFixture({mode:'daily',id:(week+(profile.challenges['w'+week]||0))%rivals.length,label:'Weekly cup',venue:week%12,week,shootout:true})}
});
