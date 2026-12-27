'use strict';
let otherIndex=-1,familyTurn;
const profileEntries=()=>profiles.names.map((n,i)=>[i,n]).filter(([,n])=>n);
function profileList(){
 scene='profiles';section('Player profiles',grid(profileEntries().map(([i,n])=>{
  let p=i===profiles.current?profile:loadProfile(i);
  return panel(`<div class="team">${badge(p.kit)}<div><h3>${esc(n)}</h3><small>${esc(p.name)} · ${p.cups} cups · ${p.xp} XP</small></div></div>`+wrap(i===profiles.current?B('Playing','home','check','primary')+B('Rename','renameProfile','square-pen'):B('Switch','switchProfile:'+i,'users')))
 }).join(''),'settings-grid')+wrap(B('New player','newProfile','plus','primary')+B('Export backup','backup','download')+B('Restore copy','restore','file-up')+B('Family play','family','users'))+`<input type="file" id="importSave" accept=".json,application/json" hidden><small>The backup covers this player’s club, records, progress and current match. Personal audio and video clips stay on this device. Restoring makes a new profile.</small>`)
 $('#importSave').onchange=async e=>{
  try{
   let f=e.target.files[0];if(!f||f.size>3500000)throw Error();
   let data=JSON.parse(await f.text(),(k,v)=>{if(['__proto__','prototype','constructor'].includes(k)||typeof v==='string'&&/[\x00-\x08]/.test(v))throw Error('Bad data');return v});
   if(data.format!=='StrikeClub2'||!validSave(data.player)||data.player.v!==2||!Array.isArray(data.player.kits)||!data.player.kits.every(k=>validSave({...data.player,kit:k}))||!Array.isArray(data.player.cards)||!data.player.cards.every(id=>Number.isInteger(id)&&!!pool[id])||!data.player.records?.length||!Array.isArray(data.player.log))throw Error();
   let record=JSON.stringify([data.player,data.match]);if(data.check!==backupCheck(record))throw Error();
   const verify=(value,depth=0)=>{
    if(depth>35)throw Error();
    if(!value||typeof value!=='object')return;
    for(const [k,v] of Object.entries(value)){
     if(/[<>"]/.test(k)||typeof v==='string'&&/[<>"]/.test(v))throw Error('Unsupported punctuation');
     verify(v,depth+1)
    }
   };verify(data);
   if(data.match&&!validMatch(data.match))throw Error();
   const i=profiles.names.length;
   if(data.match){data.match.cfg.saveKey=matchSaveKey(i);data.match.check=backupCheck(JSON.stringify([data.match.cfg,data.match.state]));
    if(!setItem(matchSaveKey(i)+'-match',data.match))throw Error()}
   if(!setItem(matchSaveKey(i),data.player)){localStorage.removeItem(matchSaveKey(i)+'-match');throw Error()}
   profiles.names.push(String(data.name).slice(0,19)+' · copy');

   handlers.switchProfile(i);toast('Backup restored to a new profile')
  }catch{toast('Could not restore that file. Original profiles are safe.')}
 }
}
function backupCheck(s){let n=0;for(let i=0;i<s.length;i++)n=(Math.imul(n,31)+s.charCodeAt(i))>>>0;return n}
function makeBackup(){
 const match=storedMatch();
 return JSON.stringify({format:'StrikeClub2',name:profiles.names[profiles.current],player:profile,match,check:backupCheck(JSON.stringify([profile,match]))})
}
function profilePrompt(edit){
 pop(edit?'Rename player':'New player',`<input class="pick" maxlength="20" id="profileName" autocomplete="off" value="${edit?esc(profiles.names[profiles.current]):'Player '+(profiles.names.length+1)}">`+saveBtn(edit?'renameSave':'addSave'))
}
function other(){return otherIndex<0?defaults():loadProfile(otherIndex)}
const guestName=()=>otherIndex<0?'Guest':profiles.names[otherIndex];
function family(){
 familyTurn=null;scene='family';
 let entries=profileEntries().filter(([i])=>profiles.current!==i);
 if(!entries.some(([i])=>i===otherIndex))otherIndex=entries[0]?.[0]??-1;
 let q=other();
 section('Family play',grid(panel(`<div class="team">${badge(profile.kit)}<div class="grow"><h2>${esc(profiles.names[profiles.current])}</h2><small>${esc(profile.name)}</small></div>${C('Profiles','profiles','users')}</div>`)+panel(`<div class="team">${badge(q.kit)}${pick('Player two','second',[[-1,'Guest'],...entries],otherIndex)}</div>`),'settings-grid')+
 tiles([['wifi','Wi-Fi match','wifi','Two devices on the same Wi-Fi'],['familyPens','Penalty duel','goal','Take turns shooting and saving'],['familyDrill','Skill duel','cone','Pick any of 25 drills'],['familyGame:coach','Manager derby','users','Watch your teams play'],['familyGame:dual','Two players','gamepad-2','Two gamepads, or touch and a gamepad'],['familyCup','Family cup','trophy','Custom championship'],['familyBoard','Family records','award','Compare personal bests']]),'home',C('Profiles','profiles','users'));
 $('#second').onchange=e=>{otherIndex=+e.target.value;family()}
}
function familyResult(a,b,first,second){
 let k=a>b?first:b>a?second:'Draw';
 pop(k==='Draw'?k:esc(k)+' wins',statLine(esc(first),a)+statLine(esc(second),b)+B('Family play','family','users','primary'),'family')
}
function familyPitch(kind,h=profiles.current,o=otherIndex,style="coach"){
 let a=h===profiles.current?profile:loadProfile(h),b=o<0?defaults():loadProfile(o),name1=profiles.names[h],name2=profiles.names[o]||'Guest',home=getSquad(a.squad,a);
 const shape=formationRoles(a.formation),available=getSquad(b.squad.concat(b.bench),b),fallback=opponentTeam(0,gameLevel(2),shape);
 let away=shape.map((r,i)=>{let j=available.findIndex(p=>p.role===r);return {...(j<0?fallback[i]:available.splice(j,1)[0]),id:800+i}});
 let k={...b.kit};if(contrast(a.kit.primary,k.primary)<140)k=awayKit(1,a.kit);
 playFixture({mode:'family',familyMode:kind,id:0,home,away,bench:[getSquad(a.bench,a),[]],homeName:name1,awayName:name2,kits:[a.kit,k],formation:a.formation,manager:kind==='coach'||kind==='series'&&style==='coach',duel:kind==='dual'||kind==='series'&&style==='dual',label:kind==='series'?profile.familyCup.name:'Family derby',tactics:[a.tactics,b.tactics],familyPair:[h,o],...(kind==='series'?{extraTime:!!profile.familyCup.final,shootout:!!profile.familyCup.final,championship:!!profile.familyCup.final,venue:profile.familyCup.venue??profile.venue,duration:profile.familyCup.seconds||profile.duration,round:profile.familyCup.results.length}:{})})
}
function finishFamily(cfg,m,won,tied){
 const d=profile.familyCup;
 if(cfg.familyMode==='series'&&d){
  const [a,b]=cfg.familyPair;
  if((cfg.round!=null&&cfg.round!==d.results.length)||String(d.schedule[d.results.length]?.slice().sort())!==String(cfg.familyPair.slice().sort()))return {title:'Result already saved',line:d.name,action:'familyCup',button:'Standings'};
  if(!d.final){
  d.points[a]+=won?3:tied?1:0;d.points[b]+=won?0:tied?1:3;
  d.gd[a]+=m.score[0]-m.score[1];d.gd[b]+=m.score[1]-m.score[0];
  d.goals??={};d.goals[a]=(d.goals[a]||0)+m.score[0];d.goals[b]=(d.goals[b]||0)+m.score[1]
  }
  d.results.push((d.final?'Final · ':'')+cfg.homeName+' '+m.score.join('–')+' '+cfg.awayName+(d.final&&m.score[0]===m.score[1]?' · '+(won?cfg.homeName:cfg.awayName)+' on penalties':''));
  if(d.results.length===d.schedule.length&&d.withFinal&&!d.final){d.schedule.push(familyRank(d).slice(0,2));d.final=true}
  if(d.results.length===d.schedule.length){d.champion=d.final?(won?a:b):familyRank(d)[0];profile.familyWinners??=[];profile.familyWinners.unshift({name:d.name,winner:profiles.names[d.champion]})}
  return {title:'Family cup',line:d.results.at(-1),action:'familyCup',button:'Standings',championship:d.champion!=null&&cfg.familyPair.includes(d.champion),championIndex:cfg.familyPair.indexOf(d.champion)}
 }
 return {title:tied?'Draw':(won?cfg.homeName:cfg.awayName)+' wins',line:'Family derby',action:'family',button:'Family play'}
}
function familyRank(d){return d.ids.slice().sort((a,b)=>d.points[b]-d.points[a]||d.gd[b]-d.gd[a]||(d.goals?.[b]||0)-(d.goals?.[a]||0))}
function familyCup(){
 const d=profile.familyCup;
 if(!d)return section('Family cup',grid(panel('<h2>New championship</h2><input aria-label="Cup name" class="pick" id="cupName" maxlength="23" value="Family Cup">'+pick('Schedule','cupLegs',[[1,'Everyone plays once'],[2,'Home and away']],1)+pick('Finish','cupFinish',[[0,'League table'],[1,'Top two play a final']],0)+pick('Match time','cupMinutes',[[60,'1 minute'],[120,'2 minutes'],[180,'3 minutes'],[300,'5 minutes']],profile.duration)+pick('Field','cupGround',venues.map((n,i)=>[i,i===12?profile.stadium.name:n]),profile.venue))+panel('<h2>Pick the teams</h2>'+profileEntries().map(([i,n])=>`<label class="enter"><input type="checkbox" data-enter="${i}" checked><span>${esc(n)}</span></label>`).join('')+B('Add a player','profiles','users')+'<p>Get three points for a win and one for a draw. Goal difference, goals scored and then entry order break ties.</p>'+B('Create championship','createFamilyCup','trophy','primary')))+((profile.familyWinners||[]).length?panel('<h3>Past winners</h3>'+profile.familyWinners.map(v=>statLine(esc(v.name),esc(v.winner))).join('')):''),'family');
 const fixture=d.schedule[d.results.length],label=i=>esc(profiles.names[i]||'Guest');
 const next=fixture?'<h3>'+(d.final?'Championship final':'Up next · '+(d.results.length+1)+' of '+d.schedule.length)+'</h3><h2>'+fixture.map(label).join(' <i class="mint">v</i> ')+'</h2><small>'+esc(venues[d.venue??profile.venue])+' · '+((d.seconds||profile.duration)/60)+' min</small>'+B('Watch as managers','familyPlay','play','primary')+B('Play as '+label(fixture[0]),'familyPlay:solo','gamepad-2')+B('Play as '+label(fixture[1]),'familyPlay:reverse','gamepad-2')+B('Two players','familyPlay:dual','users')+'<small>Two players can use two controllers or touch and a controller. Players who do not fit the home formation get stand-ins.</small>':'<h2 class="gold">Winner · '+label(d.champion)+'</h2>'+B('New tournament','clearCup','plus');
 section(esc(d.name),grid(panel('<h3>Standings</h3>'+familyRank(d).map((i,k)=>statLine((k+1)+'. '+label(i),d.points[i]+' pts · '+d.gd[i]+' GD')).join('')+meter(d.results.length,d.schedule.length))+panel(next))+grid(panel('<h3>Results</h3>'+d.results.map(v=>'<p>'+esc(v)+'</p>').join(''))+panel('<h3>Upcoming games</h3>'+d.schedule.slice(d.results.length+1).map(pair=>statLine(label(pair[0]),label(pair[1]))).join('')+(d.withFinal&&!d.final?'<small>Final · Top two teams</small>':''))),'family')
}
function familyTraining(id,points,stars,pid){
 if(!familyTurn||familyTurn.id!==id)return false;
 if(familyTurn.score==null){
  familyTurn.score=points;awardTraining(id,points,stars,pid);
  pop('Pass the iPad','<h2>'+esc(guestName())+'</h2><p>Beat '+points+' in '+esc(window.skillGames[id])+'.</p>'+B('Start turn','familyNext','play','primary'),'family')
 }else{
  if(otherIndex>=0){let q=other();q.tried[id]++;q.records[id]=Math.max(points,q.records[id]);q.stars[id]=Math.max(stars,q.stars[id]);setItem(matchSaveKey(otherIndex),q)}
  familyResult(familyTurn.score,points,profiles.names[profiles.current],guestName());familyTurn=null
 }
 return true
}
Object.assign(handlers,{
 profiles:profileList,newProfile:()=>profilePrompt(false),renameProfile:()=>profilePrompt(true),
 renameSave(){profiles.names[profiles.current]=cleanLabel($('#profileName').value)||'Player';save();profileList()},
 addSave(){let v=cleanLabel($('#profileName').value)||'Player';profiles.names.push(v);handlers.switchProfile(profiles.names.length-1)},
 switchProfile(i){save();profiles.current=i;familyTurn=null;otherIndex=-1;window.trainingPlayer=null;profile=loadProfile(i);save();backHome();toast(profiles.names[i]+' · '+profile.name)},
 backup(){save();let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([makeBackup()],{type:'application/json'}));a.download='StrikeClub-Player'+(profiles.current+1)+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)},
 restore(){$('#importSave').click()},family,familyCup,
 createFamilyCup(){const ids=Array.from(club.querySelectorAll('[data-enter]:checked')).map(el=>+el.dataset.enter);if(ids.length<2)return toast('Choose at least two profiles');const schedule=[];for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++)schedule.push([ids[i],ids[j]]);
 if(+$('#cupLegs').value===2)schedule.push(...schedule.map(([a,b])=>[b,a]));
 profile.familyCup={venue:+$('#cupGround').value,seconds:+$('#cupMinutes').value,withFinal:!!+$('#cupFinish').value,goals:{},name:$('#cupName').value.trim()||'Family cup',ids,schedule,results:[],points:Object.fromEntries(ids.map(i=>[i,0])),gd:Object.fromEntries(ids.map(i=>[i,0]))};save();familyCup()},
 familyPlay(style='coach'){const d=profile.familyCup,pair=d?.schedule[d.results.length];if(!pair)return;
  const [a,b]=style==='reverse'?[pair[1],pair[0]]:pair;
  familyPitch('series',a,b,style)},clearCup(){profile.familyCup=null;save();familyCup()},
 familyPens(){shootout('family',(a,b)=>familyResult(a,b,profiles.names[profiles.current],guestName()),family,{home:getSquad(),kits:[profile.kit],venue:profile.venue})},
 familyGame(k){familyPitch(k)},
 familyDrill(){pop('Skill duel',pick('Challenge','duelID',window.skillGames.map((n,i)=>[i,n]),0)+B('Play first turn','familyFirst','play','primary'))},
 familyFirst(){familyTurn={id:+$('#duelID').value};window.trainingPlayer=25;handlers.trial(familyTurn.id)},
 familyNext(){window.trainingPlayer=25;handlers.trial(familyTurn.id)},
 familyBoard(){const all=profileEntries().map(([i,n])=>[n,loadProfile(i)]);
 section('Family records',grid(window.skillGames.map((s,i)=>panel('<h3>'+s+'</h3>'+all.slice().sort((a,b)=>b[1].records[i]-a[1].records[i]).map(([n,p])=>statLine(esc(n),p.records[i])).join(''))).join(''),'settings-grid'),'family')}
});
