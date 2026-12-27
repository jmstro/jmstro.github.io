'use strict';
const titlecase=x=>String(x).replace(/[-_]/g,' ').replace(/^./,c=>c.toUpperCase());
function pick(label,id,array,value){return `<label class="fieldlabel"><span>${label}</span><select class="pick" id="${id}" aria-label="${label}">${array.map(a=>{let [v,t]=Array.isArray(a)?a:[a,titlecase(a)];return `<option value="${esc(v)}" ${String(value)===String(v)?'selected':''}>${esc(t)}</option>`}).join('')}</select></label>`}
const panel=(content,cls='')=>`<div class="panel col ${cls}">${content}</div>`;
const wrap=html=>'<div class="flex wrap">'+html+'</div>';
const grid=(html,cls='two')=>'<div class="grid '+cls+'">'+html+'</div>';
const tiles=(items)=>'<div class="menuTiles">'+items.map(([a,n,ic,d])=>`<button data-go="${a}" class="panel menuTile"><span>${ico(ic,30)}</span><div><h3>${n}</h3><p>${d||''}</p></div>${ico('chevron-right')}</button>`).join('')+'</div>';
function bindPick(values,change){for(let [id,x] of Object.entries(values)){const el=document.getElementById(id);if(el)el.onchange=()=>change(id,typeof x==='number'?Number(el.value):el.value)}}
function keepScroll(f){let y=club.scrollTop;f();club.scrollTop=y}
const saveBtn=(a='home',txt='Done')=>B(txt,a,'check','primary');
let viewRelease;
function clearView(){viewRelease?.();viewRelease=null}
const face=id=>{
 if(id===150)return '<span class="face proFace">'+ico('star',31)+'</span>';
 let i=id%36,n=Math.floor(id/36);
 return `<span class="face" style="${n?'background-image:url(assets/faces'+n+'.webp);':''}${n===4?'background-size:300% 200%;background-position:'+i%3*50+'% '+Math.floor(i/3)*100:'background-position:'+i%6*20+'% '+Math.floor(i/6)*20}%"></span>`;
}
function meter(value,max=100){return '<div class="progress"><i style="width:'+Math.min(100,100*value/max)+'%"></i></div>'}
function statLine(key,val){return `<div class="row slate"><span>${key}</span><b>${val}</b></div>`}
function rows(pairs){return pairs.map(([k,v])=>statLine(k,v)).join('')}
const money=()=>'<span class="wallet">'+ico('coins')+' '+profile.cash+'</span>';
const choice=(label,action,value)=>B(label,action,value?'check':'circle-dashed',value?'selectedBtn':'');
function showFields(back){
 let options=venues.map((v,i)=>{let art=i<3?'class="v'+i+'"':i===12?'class="groundArt" style="background-color:'+profile.stadium.seats+'"':'style="background-image:url(assets/fields.webp);background-size:300% 300%;background-position:'+((i-3)%3)*50+'% '+Math.floor((i-3)/3)*50+'%"';return `<button data-go="ground:${i}" class="venue ${i===profile.venue?'on':''}"><i ${art}></i>${i===profile.venue?tick:''}<span class="tag">${lights[i]}</span><h3>${i===12?esc(profile.stadium.name):v}</h3></button>`}).join('');
 handlers.ground=i=>{profile.venue=i;save();closePop();route(back)};
 pop('Pick a field',grid(options,'three allFields'), 'close',true)
}
window.trainingField=showFields;
// Newer choices are on until someone turns them off. Older saves do not have them yet.
const freshOptions=['autoReplay','cinematic','fullRate','rumble'];
function fillOptions(){for(const k of freshOptions)if(profile[k]===undefined)profile[k]=true}
function settings(){
 fillOptions();
 const group=(name,html)=>`<section class="setGroup"><h3>${name}</h3>${html}</section>`;
 pop('Settings',
  group('Match',toggle('autoReplay','Automatic replays','Watch goals and big moments again')+toggle('cinematic','Cinematic moments','Short slow motion and camera shake')+toggle('hints','Match tips','Show helpful prompts')+toggle('intro','Opening ceremony','Show match introductions')+toggle('wide','Wide camera','See more teammates'))+
  group('Picture',pick('Graphics','quality',[['auto','Auto'],['high','High'],['low','Low'],['2d','2D']],profile.quality)+toggle('fullRate','High frame rate','Use the full speed of 90 and 120 Hz screens')+toggle('lowPower','Low power','Limit the match to 30 frames per second'))+
  group('Comfort',toggle('sound','Sound','Music, stadium and commentary')+toggle('rumble','Controller rumble','Feel shots, saves and goals')+toggle('lessMotion','Reduced motion','Calmer menus, shorter replays, no camera shake')+toggle('large','Large text','Larger menus and stronger contrast'))+
 `${grid(B('Controls','controlSettings','gamepad-2')+B('Audio','audio','volume-2')+B('Profiles','profiles','users')+B('Offline','offline','wifi-off'))}${B("iPad check","device","gauge","primary")}<small class="version">Strike Club 5 · ${localOK?'Saved on this device':'Storage unavailable'}</small>`,'close',true)
 overlay.querySelector('.dialog').classList.add('settingsSheet')
}
handlers.audio=()=>{
 pop('Audio',Object.entries(profile.vol).map(([k,v])=>`<label class="row slate">${titlecase(k)}<input aria-label="${k}" data-vol="${k}" type="range" min="0" max="100" value="${v}"></label>`).join('')+choice('Music','av:noMusic',!profile.noMusic)+choice('Commentary','av:commentary',profile.commentary)+choice('Match announcer','av:announcer',profile.announcer)+choice('Spoken coaching','av:voice',profile.voice)+B('Club sounds','fanPanel','users')+'<small>Match commentary is bundled with the game. Spoken lessons use an installed English voice.</small>','settings')
 overlay.querySelectorAll('[data-vol]').forEach(el=>el.oninput=()=>{profile.vol[el.dataset.vol]=+el.value;save();audioGame.mix()})
}
handlers.av=k=>{profile[k]=!profile[k];save();audioGame.mix();if(k==='voice'&&profile.voice)speakGame('Welcome to Strike Club!');handlers.audio()};
// What to carry on with. The career and story screens describe their own next step when they can.
function upNext(){
 const cards=[],add=(tag,icon,card,fallback)=>{const c=card||fallback;if(c?.title&&c.action)cards.push({tag,icon,...c,crest:Number.isInteger(c.crest)&&rivals[c.crest]?badge(rivals[c.crest],40,1):typeof c.crest==='string'?c.crest:''})};
 const ask=name=>{try{return window[name]?.()||null}catch(e){console.warn(name,e);return null}};
 const c=profile.career;
 let next=null;
 if(c&&window.SCSeason?.fixture)try{const d=c.cup||c.league,f=SCSeason.fixture(d);if(f)next={title:rivals[f.id]?.name||'Next match',sub:(f.round?.name||'')+' · '+d.name,action:'career',crest:badge(rivals[f.id],44,1)}}catch{}
 add(c?'Career · Next match':'Career','trophy',ask('scCareerCard'),next||(c?{title:'Season '+c.year,sub:'Continue your career',action:'career'}:{title:'Build a club',sub:'Sign six and climb the leagues',action:'career'}));
 let story=null;
 try{const i=missions.findIndex((_,n)=>!profile.stories.includes(n));story=i<0?{title:'All missions complete',sub:'Play any of them again',action:'stories'}:{title:missions[i][0],sub:missions[i][1],action:'stories'}}catch{}
 add('Story · Next chapter','flag',ask('scNextStory'),story);
 if(profile.tour&&!profile.tour.done)add('Tournament','award',null,{title:profile.tour.name||'Your tournament',sub:profile.tour.rounds?.[profile.tour.index]?.name||'Next round',action:'league'});
 else add('Today','calendar-days',ask('scDailyCard'),{title:'Challenges',sub:'New goals every day',action:'daily'});
 return cards
}
const nextCards=()=>'<div class="nextUp">'+upNext().map(c=>`<button data-go="${esc(c.action)}"><span class="nextIcon">${c.crest||ico(c.icon,24)}</span><span class="grow"><small>${esc(c.kicker||c.tag)}</small><b>${esc(c.title)}</b><i>${esc(c.sub||'')}</i>${c.progress>0?'<u style="--v:'+Math.min(1,c.progress)+'"></u>':''}</span>${ico('chevron-right',20)}</button>`).join('')+'</div>';
function backHome(){
 clearView();closePop();fillOptions();window.SCAssets?.ready?.().catch?.(()=>{});if(drill){drill.dispose();drill=null}scene='home';window.trainingPlayer=null;familyTurn=null;live.hidden=true;club.hidden=false;club.scrollTop=0;audioGame.stadium(false);
 document.body.classList.toggle('large',!!profile.large);document.body.classList.toggle('still',!!profile.lessMotion);
 const options=[['squad','My squad','users',profile.squad.length+' starters · '+cost(profile.squad)+' credits'],['kit','Kit studio','shirt','Design your colors'],['training','Training','cone','25 skill games'],['league','Competitions','trophy',profile.tour&&!profile.tour.done?'Continue tournament':'Leagues & cups']];
 const pending=storedMatch()?.cfg, fave=profile.favs[0]??profile.captain??profile.squad.at(-1);
 club.innerHTML=`<div class="shell homepage">
 <header class="row top">${logo}<div class="tools">
 <button class="club-id" data-go="clubHub">${badge(profile.kit,42)}<span><b>${esc(profile.name)}</b><span>${average()} OVR · ${profile.cups} cups · Lv ${1+Math.floor(profile.xp/100)}</span></span></button>
 ${C('Learn to play','learn','circle-question-mark')}${C('Profiles','profiles','users-round')}${C('Settings','settings','settings')}</div></header>
 <section class="hero">
 <div class="kicker"><span class="slashes"></span>${pending?'In progress':profile.squad.length+'-a-side soccer'}</div>
 <h1>${pending?'Resume match':'Quick match'}</h1>
 <div class="facts"><span>${ico('map-pin',19)}${pending?esc(pending.label):venues[profile.venue]}</span><i></i>${(pending?.duration||profile.duration)/60} min<i></i>${levels[pending?.difficulty??profile.level]}</div>
 <div class="flex cta">${B(pending?'Resume':'Play now',pending?'recover':'quick','play','primary xl playicon')}${B('Match setup','setup','sliders-horizontal','trans xl')}</div>
 <div class="clubfaces">${profile.squad.filter(v=>v!==fave).slice(0,5).map(face).join('')}</div><button data-go="clubHub" class="captainSpot">${face(fave)}<span>${esc(playerData(fave).name)}<small>${profile.favs.length?'Favorite':'Club player'}</small></span><i>${jersey(profile.kit,playerData(fave).num)}</i></button></section>
 ${nextCards()}
 <div class="features">${options.map(([action,title,icon,sub],i)=>`<button class="feature" data-go="${action}"><i class="art a${i}"></i><span class="sym">${ico(icon,28)}</span><span class="display">${title}</span><small>${sub}</small></button>`).join('')}</div>
 <nav class="homeNav">${[['modes','All games','gamepad-2'],['clubHub','Club','shield'],['family','Two players','users'],['wifi','Wi-Fi match','wifi'],['record','Records','chart-no-axes-column']].map(([a,n,i])=>`<button data-go="${a}">${ico(i)} ${n}</button>`).join('')}<button data-go="offline"><span class="offline flex">${statusText()}</span></button></nav></div>`;
 window.scHomeMatch?.();
}
handlers.clubHub=()=>{
 scene='office';section('Clubhouse',panel(`<div class="row">${badge(profile.kit,70)}<div class="grow"><h2>${esc(profile.name)}</h2><p class="dim">Manager level ${1+Math.floor(profile.xp/100)} · ${profile.xp} XP</p></div>${money()}</div>${meter(profile.xp%100)}`)+tiles([['squad','My squad','users',average()+' OVR · '+cost(profile.squad)+' credits'],['locker','Locker room','shirt','Numbers, boots & celebrations'],['kit','Kit studio','shield','Uniforms and team crests'],['cards','Card book','star',profile.cards.length+' collected'],['groundBuild','Stadium','goal',esc(profile.stadium.name)],['museum','Trophy room','trophy',profile.cups+' cups won'],['pro','Player career','medal','Create your own star'],['studio','Highlights','clapperboard','Replay favorite moments'],['record','Club records','chart-no-axes-column','Results & stats'],['develop','Player training','gauge','Improve a skill']]),'home',C('Profiles','profiles','users'))
};
let moreOpen=false;
handlers.modes=()=>{
 scene='modes';
 const c=profile.career,[career,story]=upNext();
 const big=[
  ['setup','a0','Quick match','1 on 1 to 11 on 11. Pick a rival, a pitch and kick off.',B('Play now','quick','play','primary')+B('Set up','setup','sliders-horizontal','trans')],
  ['career','a3','Career',c?'Next: '+esc(career.title):'Build a club over many seasons.',B(c?'Continue':'Start a career',esc(career.action),'trophy','primary')],
  ['stories','a2','Story','Next: '+esc(story?.title||'Match stories'),B('Play',esc(story?.action||'stories'),'flag','primary')+(story&&story.action!=='stories'?B('All chapters','stories','','trans'):'')],
  ['family','a1','Two players','Share this screen, or link two devices over Wi-Fi.',B('This screen','family','users','primary')+B('Wi-Fi','wifi','wifi','trans')]
 ];
 const more=[['pro','Player career','star','Star in your own story'],['league','Competitions','award','Cups, groups and leagues'],['arcade','Arcade','zap','16 twists on soccer'],['training','Skill games','cone','Train for three stars'],['daily','Challenges','calendar-days','Today and this week'],['learn','Academy','lightbulb','Learn with a coach'],['studio','Highlights','clapperboard','Replay great goals'],['clubHub','Clubhouse','shield','Cards, uniforms & awards']];
 section('Play',`<div class="playCards">${big.map(([go,art,name,sub,buttons])=>`<article class="playCard"><button class="playArt" data-go="${go}" aria-label="${name}"><i class="art ${art} ${go}"></i></button><div class="playText"><h2>${name}</h2><p>${sub}</p><div class="flex">${buttons}</div></div></article>`).join('')}</div>
 <button class="moreBar" data-go="moreModes" aria-expanded="${moreOpen}"><span>More ways to play</span><small>${more.map(x=>x[1]).slice(0,5).join(' · ')}…</small>${ico(moreOpen?'minus':'plus',22)}</button>`+(moreOpen?tiles(more):''),'home','','playPage')
};
handlers.moreModes=()=>{moreOpen=!moreOpen;const y=club.scrollTop;handlers.modes();club.scrollTop=y;if(moreOpen)$('.moreBar').scrollIntoView({block:'start',behavior:profile.lessMotion?'auto':'smooth'})};
