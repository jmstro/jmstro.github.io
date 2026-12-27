/* Competition engine shared by exhibition tournaments and manager careers. */
(()=>{
'use strict';
const me=-1,h=handlers;
const label=id=>id===me?profile.name:rivals[id]?.name||'Qualifier';
const crest=(id,w=32)=>badge(id===me?profile.kit:rivals[id],w,id===me?0:1);
const team=(id,w=30)=>'<span class="comp-team">'+crest(id,w)+'<b>'+esc(label(id))+'</b></span>';
const tick=(d)=>{d.seed=(Math.imul(1664525,d.seed)+1013904223)>>>0;return d.seed/4294967296};
function shuffle(d,list){
 const a=list.slice();
 for(let j=a.length-1;j>0;j--){const i=Math.floor(tick(d)*(j+1));[a[j],a[i]]=[a[i],a[j]]}
 return a
}
function roundRobin(list,legs){
 const a=list.slice(),out=[];
 for(let i=0;i<list.length-1;i++){
  const pairs=[];
  for(let j=0;j<a.length/2;j++)pairs.push((i+j)%2?[a[a.length-j-1],a[j]]:[a[j],a[a.length-j-1]]);
  out.push(pairs);a.splice(1,0,a.pop())
 }
 return legs===2?[...out,...out.map(r=>r.map(([a,b])=>[b,a]))]:out
}
function knock(d,clubs){
 const name=({2:'Final',4:'Semifinals',8:'Quarterfinals'})[clubs.length]||'Round of '+clubs.length;
 const pairs=[];
 for(let i=0;i<clubs.length;i+=2)pairs.push([clubs[i],clubs[i+1]]);
 d.rounds.push({name,ko:true,pairs,results:[]})
}
function create({name,format='cup',size=8,clubs,seed=1+Math.floor(Math.random()*0xfffffff),legs=2,kind='cup',cap=0,level=profile.level}){
 const d={name,format,kind,cap,seed,key:Date.now().toString(36)+'-'+seed.toString(36),rounds:[],index:0,done:false,scorers:{},keepers:{},level};
 if(!clubs)clubs=shuffle(d,rivals.map((r,i)=>i)).slice(0,size-1);
 d.clubs=shuffle(d,[me,...clubs]);size=d.clubs.length;
 if(format==='cup')knock(d,d.clubs);
 else {
  d.groups=[];const n=format==='league'?size:4;
  for(let i=0;i<size;i+=n)d.groups.push(d.clubs.slice(i,i+n));
  const games=d.groups.map(g=>roundRobin(g,format==='league'?legs:1));
  for(let i=0;i<games[0].length;i++)d.rounds.push({name:(format==='league'?'Matchday ':'Group game ')+(i+1),pairs:games.flatMap(rs=>rs[i]),ko:false,results:[]});
 }
 return d
}
function standings(d,clubs=d.clubs){
 const map={};for(const id of clubs)map[id]={id,p:0,w:0,d:0,l:0,gf:0,ga:0,gd:0,pts:0};
 for(const r of d.rounds)if(!r.ko)for(const [a,b,x,y] of r.results){
  if(!map[a]||!map[b])continue;
  for(const [id,f,c] of [[a,x,y],[b,y,x]]){
   const row=map[id];row.p++;row.gf+=f;row.ga+=c;row.gd+=f-c;row[f===c?'d':f>c?'w':'l']++;row.pts+=f===c?1:f>c?3:0
  }
 }
 return clubs.map(id=>map[id]).sort((a,b)=>b.pts-a.pts||b.gd-a.gd||b.gf-a.gf||clubs.indexOf(a.id)-clubs.indexOf(b.id))
}
function fixture(d){
 if(!d||d.done)return null;
 const round=d.rounds[d.index],pair=round?.pairs.find(p=>p.includes(me));
 return pair?{id:pair.find(x=>x!==me),home:pair[0]===me,round,championship:round.ko?round.pairs.length===1:d.format==='league'&&d.index===d.rounds.length-1}:null
}
function note(book,id,player,value){
 if(!value||!player)return;
 const key=id+'-'+player.name;
 const row=book[key]??={id,name:player.name,n:0};row.n+=value
}
// Clubs have a level of their own and good and bad seasons, so tables look like tables.
const hash=t=>{let n=7;for(const ch of String(t))n=Math.imul(n^ch.charCodeAt(0),16777619)>>>0;return n};
const power=(d,id)=>id===me?0:((seedValue(id,7)%5)-2)*.15+((hash(d.key+'/'+id)%1000)/1000-.5)*.55;
function goalsFor(d,a,b,home){
 const mean=1.32*Math.exp((power(d,a)-power(d,b))*.9)*(home?1.13:.93),stop=Math.exp(-mean);
 let n=0,p=tick(d);while(p>stop&&n<7){p*=tick(d);n++}
 return n
}
const top=book=>Object.values(book).sort((a,b)=>b.n-a.n||a.name.localeCompare(b.name));
function record(d,teamId,goals,allowed,actual){
 const players=actual||opponentTeam(teamId,d.level||0);
 if(actual){
  for(const p of actual)if(p.goals)note(d.scorers,teamId,p,p.goals)
 }else{
  const ranks=players.filter(p=>p.role!=='GK').sort((a,b)=>b.shot-a.shot);
  for(let i=0;i<goals;i++)note(d.scorers,teamId,ranks[Math.floor(tick(d)**2*ranks.length)],1)
 }
 if(!allowed)note(d.keepers,teamId,players.find(p=>p.role==='GK')||players[0],1)
}
function resolve(d,m,won){
 if(!d||d.done)return false;
 do{
  const r=d.rounds[d.index];if(!r||r.results.length)return false;
  for(const [a,b] of r.pairs){
   const human=a===me||b===me;
   const x=human?m.score[a===me?0:1]:goalsFor(d,a,b,!r.ko),y=human?m.score[b===me?0:1]:goalsFor(d,b,a,false);
   const winner=x>y?a:x<y?b:!r.ko?null:human?(won?me:a===me?b:a):tick(d)<.5+(power(d,a)-power(d,b))*.3?a:b;
   r.results.push([a,b,x,y,winner]);
   const side=id=>human?[...(m.teams?.[id===me?0:1]||[]),...(m.subs?.[id===me?0:1]||[])]:null;
   record(d,a,x,y,side(a));record(d,b,y,x,side(b));
  }
  d.index++;
  if(r.ko){
   const winners=r.results.map(res=>res[4]);
   if(winners.length===1){d.champion=winners[0];d.done=true}
   else knock(d,winners)
  }else if(d.index===d.rounds.length){
   if(d.format==='league'){
    d.champion=standings(d)[0].id;d.done=true
   }else{
    const groups=d.groups.map(g=>standings(d,g)),next=[];
    for(let i=0;i<groups.length;i+=2)next.push(groups[i][0].id,groups[i+1][1].id,groups[i+1][0].id,groups[i][1].id);
    knock(d,next)
   }
  }
 }while(!d.done&&!fixture(d));
 return true
}
function table(d,clubs,places=0,drop=0){
 const rows=standings(d,clubs),n=rows.length;
 return '<div class="table-wrap"><table class="standings"><thead><tr><th>#</th><th>Club</th><th>P</th><th class="wide">W</th><th class="wide">D</th><th class="wide">L</th><th class="wide">GF</th><th class="wide">GA</th><th>GD</th><th>Pts</th></tr></thead><tbody>'+rows.map((r,i)=>'<tr class="'+(r.id===me?'mine ':'')+(i<places?'qualifies':i>=n-drop?'drops':'')+'"><td>'+(i+1)+'</td><td>'+team(r.id,24)+'</td><td>'+r.p+'</td><td class="wide">'+r.w+'</td><td class="wide">'+r.d+'</td><td class="wide">'+r.l+'</td><td class="wide">'+r.gf+'</td><td class="wide">'+r.ga+'</td><td>'+(r.gd>0?'+':'')+r.gd+'</td><td><b>'+r.pts+'</b></td></tr>').join('')+'</tbody></table></div>'
}
function ladder(d,{up=0,down=0,reward='Go up'}={}){
 const groups=d.groups||[];
 return '<div class="ladders n'+groups.length+'">'+groups.map((g,i)=>panel('<h3>'+(d.format==='league'?'League table':'Group '+String.fromCharCode(65+i))+'</h3>'+table(d,g,d.format==='groups'?2:up,down)+(d.format==='groups'?'<small>The top two go through to the knockout rounds.</small>':up?'<small class="scKey"><i class="up"></i>'+reward+(down?'<i class="down"></i>Go down':'')+'</small>':'<small>A win is 3 points and a draw is 1. Level on points? Goal difference decides.</small>'))).join('')+'</div>'
}
function bracket(d){
 return '<div class="bracket-list">'+d.rounds.map((r,i)=>panel('<div class="row"><h3>'+r.name+'</h3><small>'+(r.results.length?'Final scores':i===d.index?'Up next':'Scheduled')+'</small></div>'+r.pairs.map(([a,b],j)=>{
  const result=r.results[j],x=result?.[2],y=result?.[3],w=result?.[4],pen=r.ko&&result&&x===y;
  const row=id=>{let out=team(id,24);if(!r.ko||!result)return out;
   return out.replace('class="comp-team"',id===w?'class="comp-team scAdvance" aria-label="'+esc(label(id))+' advances"':'class="comp-team scOut"')
  };
  return '<div style="--order:'+Math.min(7,j)+'" class="comp-game '+([a,b].includes(me)?'mine':'')+'">'+row(a)+'<strong>'+(result?(w===a&&pen?'★ ':'')+x+' – '+y+(w===b&&pen?' ★':''):'v')+'</strong>'+row(b)+'</div>'
 }).join(''))).join('')+'</div><small>★ Penalty shootout winner</small>'
}
function leaders(d){
 const show=(title,book)=>panel('<h3>'+title+'</h3>'+(top(book).slice(0,12).map((row,i)=>'<div class="comp-player row">'+crest(row.id,28)+'<div class="grow"><b>'+esc(row.name)+'</b><small>'+esc(label(row.id))+'</small></div><b class="mint">'+row.n+'</b></div>').join('')||'<p class="dim">Play your next game to post a score.</p>'));
 return grid(show('Golden boot',d.scorers)+show('Clean sheets',d.keepers),'two mcTwo')
}
function summary(d,playAction,observer=false){
 const next=fixture(d),other=next?.id??d.champion;
 const nextName=d.done?label(other)+(other===me?' · Champions':' won'):label(other);
 return '<section class="comp-feature panel"><div><div class="kicker">'+esc(d.name)+'</div><h2>'+esc(nextName)+'</h2><p>'+(next?next.round.name+' · '+(next.round.ko?'Winner advances':next.home?'Home match':'Away match'):d.champion===me?'Trophy added':'Competition complete')+'</p></div>'+crest(other,72)+(next?B(observer?'Watch match':'Play match',playAction,'play','primary xl'):'')+'</section>'
}
const options=[
 ['season','League season','8 clubs · 14 matches','calendar-days'],
 ['cup8','Knockout cup','8 teams · 3 rounds','trophy'],
 ['cup16','Champions cup','16 teams · 4 rounds','award'],
 ['cup32','Championship','32 teams · 5 rounds','medal'],
 ['groups','World festival','16 teams · Groups and knockouts','map-pinned'],
 ['region','Regional cup','8 local rivals · Groups and knockouts','map-pin'],
 ['underdog','Underdog cup','65 credits · Stronger opponents','zap'],
 ['budget','Budget cup','Pick a spending limit','coins'],
 ['custom','Custom tournament','Choose clubs, size and format','sliders-horizontal'],
 ['rival','Derby day','Take on your biggest rival','flag'],
 ['stars','All-star match','Face an elite lineup','star']
];
function competition(){
 scene='league';const d=profile.tour;
 if(!d){
  const resume=profile.cup>0?panel('<h3>Continue your original cup</h3><p>Round '+(profile.cup+1)+' of 3</p>'+B('Resume cup','scCup:legacy','play','primary')):'';
  const big=(k,art,go)=>{const [,n,sub]=options.find(o=>o[0]===k);return '<button class="scBig '+art+'" data-go="scCup:'+k+'">'+artCell(art)+'<span><small>'+sub+'</small><b>'+n+'</b><em>'+go+' '+ico('chevron-right',18)+'</em></span></button>'};
  section('Competitions',resume+'<div class="scBigs">'+big('season','stadium','Start a season')+big('cup8','cup','Draw the cup')+'</div>'+tiles(options.filter(o=>!['season','cup8'].includes(o[0])).map(([k,n,sub,i])=>['scCup:'+k,n,i,sub])),'home',B('History','scArchive','rotate-ccw'));return
 }
 const content=d.tab==='leaders'?leaders(d):d.tab==='draw'?bracket(d):ladder(d);
 const first=d.groups?B('Table','scTab:rank','chart-no-axes-column',d.tab==='rank'?'selectedBtn':''):'';
 const after=d.done?B('Choose competition','scClose','chevron-right','primary'):B('Leave competition','scWithdraw','x');
 const tip=d.cap?'<small>Entry limit '+d.cap+' credits. The tournament uses a separate roster.</small>':'';
 section('Competitions',summary(d,'scPlay')+wrap(first+B(d.groups?'Fixtures':'Bracket','scTab:draw','calendar-days',d.tab==='draw'?'selectedBtn':'')+B('Leaders','scTab:leaders','star',d.tab==='leaders'?'selectedBtn':'')+B('Team','scRoster','users')+after)+tip+content,'home',B('History','scArchive','rotate-ccw'))
}
function setup(kind){
 const config=options.find(o=>o[0]===kind)||['legacy','Original cup'];
 const custom=kind==='custom',limit=kind==='budget';
 if(custom||limit){
  pop(config[1],(custom?pick('Format','scFormat',[['cup','Knockout'],['groups','Groups + knockout'],['league','League']],'cup')+pick('Teams','scTeams',[8,16,32],8)+pick('Featured opponent','scRival',rivals.map((r,i)=>[i,r.name]),profile.opponent)+pick('Difficulty','scLevel',levels.map((v,i)=>[i,v]),profile.level)+'<label class="fieldlabel">Tournament name<input id="scName" maxlength="24" value="My cup"></label>':'')+pick('Team credits','scCap',[[0,'Use my current squad'],[55,'55 credits'],[75,'75 credits'],[100,'100 credits'],[130,'130 credits']],limit?75:0)+B('Draw teams','scDraw:'+kind,'shuffle','primary'));return
 }
 start(kind)
}
function start(kind){
 const custom=kind==='custom',legacy=kind==='legacy',limited=kind==='budget'||custom;
 const name=custom?($('#scName').value.trim()||'My cup'):options.find(o=>o[0]===kind)?.[1]||'Original cup';
 const format=custom?$('#scFormat').value:kind==='season'?'league':['groups','region'].includes(kind)?'groups':'cup';
 const cap=limited?+$('#scCap').value:kind==='underdog'?65:0;
 const size=custom?+$('#scTeams').value:kind==='groups'?16:['rival','stars'].includes(kind)?2:legacy?2**(3-profile.cup):Number(kind.slice(3))||8;
 const level=custom?+$('#scLevel').value:profile.level;
 let clubs;
 if(kind==='region')clubs=[0,1,2,3,4,5,6];
 if(kind==='rival')clubs=[profile.opponent];
 if(custom){const v=+$('#scRival').value;clubs=[v,...shuffle({seed:Date.now()>>>0},rivals.map((_,i)=>i).filter(i=>i!==v)).slice(0,size-2)]}
 const d=create({name,format,size,clubs,kind,cap,level,legs:size>=16?1:2});
 d.shape=cap?'2-1-2':profile.formation;
 d.squad=cap?draftPlan(roles,cap,'balanced',[],pool.filter(p=>p.id<144)):profile.squad.slice();
 d.bench=cap?[]:profile.bench.slice();d.tab=d.groups?'rank':'draw';
 if(!d.squad){toast('Choose a larger budget.');return}
 profile.tour=d;if(legacy)profile.cup=0;save();competition()
}
function roster(){
 const d=profile.tour;
 const actions=d.cap?wrap(['balanced','attack','defend'].map(k=>B(titlecase(k),'scPlan:'+k)).join('')):B('Use current squad','scPlan:active','users');
 pop('Tournament squad','<p>'+esc(d.shape)+' · '+cost(d.squad)+' credits'+(d.cap?' of '+d.cap:'')+'</p>'+d.squad.map((x,i)=>playerLine(playerData(x),'scSlot:'+i,playerData(x).role,'<b>'+pool[x].price+'</b>')).join('')+actions)
}
function play(){
 const d=profile.tour,n=fixture(d);if(!n)return;
 const home=getSquad(d.squad),boost=d.kind==='stars'?20:d.kind==='underdog'?9:0;
 const away=opponentTeam(n.id,d.level,formationRoles(d.shape),boost);
 window.playFixture({mode:'tournament',id:n.id,label:d.name+' · '+n.round.name,formation:d.shape,awayFormation:d.shape,home,away,bench:[getSquad(d.bench),[]],shootout:n.round.ko,championship:n.championship,difficulty:d.level,competitionKey:d.key,fixtureIndex:d.index,venue:n.championship?3:n.home?profile.venue:n.id%12})
}
function settle(cfg,m,won){
 const d=profile.tour;
 if(!d||d.done||cfg.competitionKey!==d.key||cfg.fixtureIndex!==d.index)return {title:'Result already saved',action:'league',button:'Competitions',line:'Check the latest standings.'};
 resolve(d,m,won);const win=d.done&&d.champion===me,coins=win?Math.max(3,Math.round(d.clubs.length*.76)):won?2:1;
 profile.cash+=coins;
 if(d.done){
  if(win)profile.cups++;
  const entry={name:d.name,champion:label(d.champion),winner:win,games:d.index,boot:top(d.scorers)[0]?.name||'—',glove:top(d.keepers)[0]?.name||'—'};
  profile.championships=[entry,...(profile.championships||[])].slice(0,70)
 }
 return {title:win?'Champions!':d.done?'Competition complete':d.rounds[d.index].name+' next',line:'+'+coins+' coins · '+(d.done?label(d.champion)+' won '+d.name:'Next opponent is '+label(fixture(d).id)),action:'league',button:d.done?'Final standings':'Competition',championship:win}
}
Object.assign(h,{
 league:competition,scCup:setup,scDraw:start,scRoster:roster,scPlay:play,scTab(k){profile.tour.tab=k;competition()},
 scPlan(k){const d=profile.tour;if(k==='active'){d.squad=profile.squad.slice();d.bench=profile.bench.slice();d.shape=profile.formation}
 else d.squad=draftPlan(roles,d.cap,k,[],pool.filter(p=>p.id<144))||d.squad;save();roster()},
 scSlot(i){const d=profile.tour,id=d.squad[i];if(!d.cap){toast('Use My squad to edit players.');return}
  const free=d.cap-cost(d.squad)+pool[id].price;
  const list=pool.filter(p=>p.id<144&&!d.squad.includes(p.id)&&p.role===pool[id].role&&p.price<=free).sort((a,b)=>b.ovr-a.ovr);
  pop('Choose a player','<p>'+free+' credits available</p>'+(list.map(p=>playerLine(p,'scSwap:'+i+'-'+p.id,p.role,'<b>'+p.price+'</b>')).join('')||'<p>No affordable replacements yet.</p>'),'scRoster')
 },
 scSwap(key){const [i,id]=key.split('-').map(Number),d=profile.tour,prev=d.squad[i];if(pool[prev]?.role===pool[id]?.role&&!d.squad.includes(id)&&cost(d.squad)-pool[prev].price+pool[id].price<=d.cap){d.squad[i]=id;save()}roster()},
 scWithdraw(){pop('Leave this competition?','<p>This removes the current draw. Completed titles and your club stay saved.</p>'+B('Keep playing','close','play','primary')+B('Leave competition','scClose','x'))},
 scClose(){profile.tour=null;save();competition()},
 scArchive(){section('Competition history',(profile.championships||[]).map(r=>panel('<div class="row"><h3>'+esc(r.name)+'</h3><span class="mint">'+(r.winner?'Won':'Final')+'</span></div><b>'+esc(r.champion)+'</b><small>Golden boot · '+esc(r.boot)+' &nbsp; Clean sheets · '+esc(r.glove)+'</small>')).join('')||'<div class="mcEmpty panel">'+ico('trophy',40)+'<b>No champions yet</b><p>Finish a competition and it goes here.</p>'+B('Pick a competition','league','trophy','primary')+'</div>','league')}
});
window.SCSeason={tick,create,fixture,resolve,standings,ladder,bracket,leaders,summary,top,label,me,shuffle,crest,team};
window.settleSeason=(cfg,m,won)=>cfg.mode==='career'?window.settleCareer(cfg,m,won):settle(cfg,m,won)
})();
