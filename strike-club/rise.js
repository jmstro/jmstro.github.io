/* The Rise. One short story built from the match situations and drills that are already in the game.
   Progress is profile.rise: {hero, at, done:{beat:'win'|'alt'}, flags, paid}. A lost match never blocks the way:
   try again, or carry on and the story takes the other road. */
(()=>{
'use strict';
const H=handlers,M=window.SCManagers;
/* ---------- cast ---------- */
const heroes=[[6,35],[7,20],[8,25],[9,13],[10,33],[11,8]]; // cell in cast.webp, player who lends his 3D looks
const cast={
 coach:{name:'Coach Okoro',cell:0,wear:'track'},
 captain:{name:'Bruno Vale',tag:'Captain',cell:1,wear:'shirt',look:1,role:'DF',position:'CB',num:4},
 keeper:{name:'Tiny Olsen',tag:'Goalkeeper',cell:2,wear:'shirt',look:14,role:'GK',position:'GK',num:1},
 mate:{name:'Jay Carter',tag:'Best friend',cell:3,wear:'shirt',look:15,role:'MF',position:'CM',num:8},
 zane:{name:'Zane Vega',tag:'Royal City',cell:4,wear:'shirt',look:145,role:'FW',position:'ST',num:9,away:1},
 stahl:{name:'Viktor Stahl',tag:'Royal City',cell:5,wear:'suit',away:1},
 nana:{name:'Nana Rosa',phone:'ball'},mia:{name:'Mia',phone:'star'}
};
const art=k=>artCell(k);
const kitOf=who=>{const c=cast[who];if(c?.away)return rivals[1];if(who==='keeper')return {primary:profile.kit.keeper||'#ffbc24',secondary:'#152235',shorts:'#152235',pattern:'solid'};return profile.kit};
const story=()=>profile.rise;
const bust=who=>{const you=who==='you',c=cast[who];return M.bust({sheet:'c',cell:you?heroes[story().hero.face]?.[0]??6:c.cell,wear:you?'shirt':c.wear,kit:you?profile.kit:kitOf(who),label:you?story().hero.name:c.name})};
const fill=t=>t.replace(/\{(\w+)\}/g,(_,k)=>({you:story().hero.name.split(' ')[0],full:story().hero.name,club:profile.name,town:profile.hometown||'this town'})[k]??'');
/* ---------- the script ----------
   line: [who, text, condition on flags?]. pick: [question, [answer, flags, reply lines]...]. */
const chapters=[
 {n:'First Touch',art:'park',about:'A trial, an old ball and sixty seconds.',beats:[
  {id:'message',t:'Trial day',kind:'scene',place:'yard',phone:true,lines:[
   ['nana','Good morning, superstar! It’s trial day! Did you eat?'],
   ['mia','If you fall over I will laugh. Just saying.'],
   ['nana','I put Grandpa’s old ball in your bag. He played one match for {club}. He never scored.'],
   ['nana','So that ball still owes us a goal.']],
   pick:['How do you feel?',['I’m ready!',{start:'brave'},[['nana','That’s my {you}! Go and show them.'],['mia','Fine. I will clap a LITTLE.']]],['I’m really nervous.',{start:'nervous'},[['nana','Good. Nervous means it matters. Breathe in. Breathe out. Go.'],['mia','I fall over all the time. You will be OK.']]]]},
  {id:'trial',t:'The trial',kind:'drill',drill:2,place:'park',goal:'Score points in Dribble Rush',icon:'cone',
   before:[['coach','So you’re {full}. Small bag. Big shoes.'],['you','They’re my cousin’s old ones.'],['coach','Then let’s see what they can do. Weave through the gates. Don’t stop.']],
   win:[['coach','Hmm.'],['you','Is that a good hmm?'],['coach','That was my best hmm. Practice is on Tuesday.']],
   alt:[['coach','You fell over twice.'],['coach','And you got up twice. I can teach the rest. Practice is on Tuesday.']]},
  {id:'sub',t:'Sixty seconds',kind:'match',place:'park',mission:4,goal:'Come off the bench. Score, set one up, or win.',icon:'timer',
   cfg:{duration:60,venue:7,id:14},lock:true,edge:-4,ok:(m,won,h)=>won||h.goals>0||h.assists>0,
   before:[['coach','One minute left. No goals. {you}, get your shirt on.'],['you','Me? Now?'],['coach','Unless there is another {you} behind you.']],
   win:[['mate','YES! I knew it! I’m Jay, by the way!'],['captain','Good minute, kid. Now do it for ninety.'],['mia','OK. I clapped a lot. Don’t tell anyone.']],
   alt:[['mate','You ran more in one minute than I did all day. I’m Jay, by the way!'],['captain','Good try, kid. Now do it for ninety.']]}]},
 {n:'The New Kid',art:'locker',about:'Goals are easy. Trust takes longer.',beats:[
  {id:'locker',t:'An empty seat',kind:'scene',place:'locker',lines:[
   ['captain','Goals are nice, new kid. But this team runs for each other.'],
   ['keeper','He says that to everyone. I’m Tiny. Want half a sandwich? It’s only been in my glove for an hour.'],
   ['mate','Sit here! Or there. There are three seats. Pick a good one.']],
   pick:['Where do you sit?',['Next to Bruno, the captain',{seat:'captain'},[['captain','Hm. Brave. All right. Watch how I stand when we defend.'],['say','Bruno will play a little better when you’re in trouble.']]],['Next to Tiny, the keeper',{seat:'keeper'},[['keeper','Excellent choice. The sandwich is yours.'],['say','Tiny will be sharper when you need to hold on.']]],['Next to Jay',{seat:'mate'},[['mate','Knew it! OK, secret signal: two claps means I’m free.'],['say','Jay will find you when it matters most.']]]]},
  {id:'passing',t:'Ten in a row',kind:'drill',drill:7,place:'sunset',goal:'Score points in the Passing Challenge',icon:'route',
   before:[['coach','Today nobody shoots.'],['keeper','My favorite kind of day.'],['coach','Pass, move, pass again. The ball never gets tired.']],
   win:[['captain','That’s it. The ball moved and we moved with it.'],['coach','Hmm.'],['you','Was that…'],['mate','The good hmm! It was the good hmm!']],
   alt:[['coach','Messy. But you kept looking up. That’s the hard part.'],['mate','We’ll get it. Same time tomorrow?']]},
  {id:'team',t:'Team player',kind:'match',place:'harbor',mission:7,goal:'Complete 8 passes and score a goal',icon:'users',
   cfg:{duration:180,venue:4,id:16},edge:-3,ok:(m)=>m.stats[0].completed>=8&&m.score[0]>0,
   before:[['captain','They press hard. If you hold the ball, you lose the ball.'],['you','So I pass.'],['captain','So you pass. Then you run. Then it comes back.']],
   win:[['captain','I counted. You passed to me four times.'],['you','Is that good?'],['captain','That’s how you make a friend.']],
   alt:[['captain','You wanted to do it all alone out there.'],['you','Sorry.'],['captain','Don’t be sorry. Be open. Next time, I’ll be there.']]}]},
 {n:'Two Down',art:'neon',about:'A star comes to town. Then it all goes wrong.',beats:[
  {id:'zane',t:'The star',kind:'scene',place:'neon',lines:[
   ['say','The Golden Cup draw is tonight. {club} are in it for the first time in thirty years.'],
   ['zane','Cute stadium. Where’s the rest of it?'],
   ['mate','That’s Zane Vega! Royal City! He scored forty goals last year!'],
   ['zane','Forty-one. And you’re the new kid. I heard you had one good minute.']],
   pick:['What do you say?',['One minute was all I needed.',{zane:'bold'},[['zane','Ha! OK. I’ll remember you.'],['keeper','Did you just joke with ZANE VEGA?']]],['I’m a big fan, actually.',{zane:'kind'},[['zane','Oh. Um. Thanks. Nobody says that before a match.'],['mate','Is he blushing?']]],['Say nothing',{zane:'quiet'},[['zane','Quiet one, huh? The quiet ones are trouble.']]]]},
  {id:'comeback',t:'The comeback',kind:'match',place:'neon',mission:0,goal:'You are 0–2 down. Win, or fight back to a draw.',icon:'flame',
   cfg:{duration:120,venue:1,id:12,initialScore:[0,2]},edge:-6,ok:(m,won)=>won||m.score[0]>=m.score[1],
   before:[['say','Golden Cup, first group match. Half time. 0–2.'],['coach','Who here is having fun?'],['keeper','Is this a trick question?'],['coach','You have two minutes and nothing to lose. That’s the best kind of two minutes.'],['captain','You sat next to me, so stay next to me. We go together.',f=>f.seat==='captain']],
   win:[['mate','From two down! TWO DOWN!'],['nana','I couldn’t look! Then I looked! Then I danced and broke a cup!'],['coach','Remember this feeling. You’ll need it again.']],
   alt:[['captain','We lost. But look at the fans. Nobody left.'],['nana','I’m so proud I danced anyway. I broke a cup.'],['coach','Win the next two and we still go through. So let’s win them.']]}]},
 {n:'Safe Hands',art:'save',about:'Tiny, a snack machine and one very bad idea.',beats:[
  {id:'finger',t:'The snack machine',kind:'pens',mode:'threeSaves',place:'gym',mission:6,goal:'Go in goal. Save three in a row.',icon:'hand',
   before:[['keeper','Small problem. My finger is stuck in the snack machine.'],['coach','…'],['keeper','The chips were RIGHT THERE.'],['coach','{you}. You’re tall enough. Put the gloves on.'],['you','I’m a striker!'],['coach','Today you’re a wall.']],
   win:[['keeper','Three saves! Don’t you dare take my job!'],['captain','I have never seen anything like that. Please never make me see it again.']],
   alt:[['keeper','I’m free! I’m free! Give me my gloves!'],['captain','You kept us in it long enough, kid. That counts.']]},
  {id:'hold',t:'Hold the line',kind:'match',place:'snow',mission:3,goal:'You lead 1–0. Do not lose the match.',icon:'shield-check',
   cfg:{duration:60,venue:10,id:19,initialScore:[1,0]},edge:-3,ok:(m,won)=>won,
   before:[['say','Last group match. Snow. One minute left. {club} lead 1–0.'],['captain','Win this and we’re through. No heroes. Just feet, heads and hearts.'],['keeper','I saved you half a sandwich. For after.',f=>f.seat==='keeper'],['mate','I can’t feel my nose!']],
   win:[['mate','WE’RE THROUGH! I still can’t feel my nose!'],['mia','I told my whole class. My teacher wants your autograph. I said maybe.']],
   alt:[['say','The other match finishes 0–0. {club} go through on goals scored. By one.'],['captain','Lucky.'],['coach','Luck comes to people who keep running.']]}]},
 {n:'The Offer',art:'city',about:'A big city. A big question.',beats:[
  {id:'offer',t:'Mr. Stahl calls',kind:'scene',place:'city',lines:[
   ['stahl','Good evening. I am Viktor Stahl. Royal City wants you.'],
   ['stahl','A big stadium. New shoes every week. You sign tomorrow, before the quarterfinal.'],
   ['you','But… we play next week. My team needs me.'],
   ['stahl','Your team will find someone. Royal City only calls once.']],
   pick:['What do you tell him?',['No, thank you. I have a team.',{offer:'no'},[['stahl','A pity. Then I will see you in the final.'],['say','You don’t tell anyone. But somehow everyone knows.'],['captain','Hey. I heard what you did. Thank you.']]],['Can I think about it?',{offer:'maybe'},[['stahl','You have until morning.'],['mate','You’re leaving? Were you going to tell me?'],['you','I don’t know yet, Jay.'],['say','It’s a long night. In the morning you call him back. The answer is no.'],['mate','OK. Good. I had already started crying a bit.']]],['I have to ask my Nana.',{offer:'nana'},[['stahl','You… what?'],['nana','Hello, Mr. Stahl. Does your stadium have soup?'],['stahl','I do not think so.'],['nana','Then the answer is no, dear.']]]]},
  {id:'lights',t:'After dark',kind:'drill',drill:4,place:'ball',goal:'Score points in the Crossbar Challenge',icon:'goal',
   before:[['coach','Still here? It’s nine o’clock.'],['you','I want to hit it from far away. Like in the movies.'],['coach','In the movies they cut out the misses. Bring me your grandpa’s ball.'],['coach','I saw him play, you know. He hit the bar from thirty meters. I was six. I never forgot the sound.']],
   win:[['say','Clang.'],['coach','That’s the sound.']],
   alt:[['say','The ball goes over. And over. And then, once, just brushes the bar.'],['coach','Did you hear it? Now you know what to look for.']]},
  {id:'far',t:'From downtown',kind:'match',place:'city',mission:8,goal:'Win, or score from 16 meters or more',icon:'crosshair',
   cfg:{duration:180,venue:6,id:22},edge:-2,ok:(m,won)=>won||longestShot(m)>=16,
   before:[['say','Quarterfinal. City Lights. Ten thousand people.'],['captain','They’ll sit deep. There won’t be any space.'],['coach','Then shoot from where the space is.'],['mate','Two claps, remember? I’ll set it up.',f=>f.seat==='mate']],
   win:[['mate','I looked up and you were MILES away! And you just hit it!'],['coach','Hmm.'],['keeper','He’s crying. Coach is crying.'],['coach','It’s the wind.']],
   alt:[['say','It finishes level. In the shootout, Tiny saves two with his bad finger.'],['keeper','THE FINGER! It was the FINGER!'],['captain','We’re in the semifinal. I need to sit down.']]}]},
 {n:'The Golden Cup',art:'bowl',about:'Thirty seconds. One final. One old ball.',beats:[
  {id:'semi',t:'Thirty seconds',kind:'match',place:'rain',mission:1,goal:'It’s 1–1 with 30 seconds left. Win it.',icon:'zap',
   cfg:{duration:35,venue:0,id:9,initialScore:[1,1],shootout:true,weather:'rain'},edge:-5,ok:(m,won)=>won,
   before:[['say','Semifinal. Rain. 1–1. Thirty seconds left.'],['captain','If this goes to penalties my heart will stop.'],['coach','Everybody forward. Everybody. Even you, Tiny.'],['keeper','I was BORN for this!']],
   win:[['say','{club} are in the final.'],['mia','I’m not crying. YOU’RE crying.'],['zane','Not bad, new kid. See you on Saturday.']],
   alt:[['say','They score. But the referee waves it away. Offside! Seconds later Bruno heads one in at the other end.'],['captain','I SCORED? I NEVER SCORE!'],['mate','We’re in the final! How are we in the final?']]},
  {id:'eve',t:'The night before',kind:'scene',place:'sunset',lines:[
   ['nana','I’m at the bus station. Did you think I would watch this on the phone?'],
   ['mia','She brought soup. For the WHOLE TEAM.'],
   ['captain','When you came, I thought you wanted to be a star. Then you sat next to me and asked how to defend.',f=>f.seat==='captain'],
   ['keeper','Nobody ever takes the sandwich, you know. You took the sandwich.',f=>f.seat==='keeper'],
   ['mate','I used to sit alone too. Then you picked my bench.',f=>f.seat==='mate'],
   ['captain','You could be on their team tomorrow. I’m glad you’re on ours.',f=>f.offer==='no'],
   ['mate','You nearly left. You didn’t. That’s the bit that counts.',f=>f.offer==='maybe'],
   ['keeper','Your Nana asked a big club about SOUP. She is my hero.',f=>f.offer==='nana'],
   ['coach','Sleep. Tomorrow we play soccer. That’s all it is. And that’s everything it is.']]},
  {id:'final',t:'The final',kind:'match',place:'bowl',mission:9,goal:'Beat Royal City in the Golden Cup final',icon:'trophy',final:true,
   cfg:{duration:120,venue:3,id:1},edge:1,ok:(m,won)=>won,
   before:[['stahl','You chose the small club. Let us see if you chose well.'],['zane','New kid. Still only need one minute?',f=>f.zane==='bold'],['zane','Good luck today. I mean it. A bit.',f=>f.zane==='kind'],['zane','Still quiet? Good. Let your feet talk.',f=>f.zane==='quiet'],['coach','Look up there. Row four. That’s your Nana, waving a soup spoon.'],['captain','Together?'],['you','Together.']],
   win:[],alt:[]},
  {id:'kick',t:'One last kick',kind:'pens',mode:'single',place:'bowl',mission:5,goal:'One penalty. Score it and the cup is yours.',icon:'goal',only:'draw',
   before:[['say','Full time. All square. Eleven penalties are not enough. It comes down to one.'],['captain','You take it.'],['you','Me?'],['captain','Who else?'],['nana','That ball owes us a goal, {you}.']],
   win:[],alt:[]},
  {id:'end',t:'Home',kind:'scene',place:'cup',ending:true,lines:[
   ['say','{club} win the Golden Cup.',f=>f.cup==='gold'],
   ['captain','You lift it. No. Really. You lift it.',f=>f.cup==='gold'],
   ['say','Royal City win the cup. The whole stadium stands up for {club}.',f=>f.cup!=='gold'],
   ['captain','Second in the whole country. Us! A team with a sandwich in its glove!',f=>f.cup!=='gold'],
   ['zane','I told everyone about you after the draw. I said you were trouble. I was right.',f=>f.zane==='bold'],
   ['zane','Hey. Swap shirts? I’m a big fan, actually.',f=>f.zane==='kind'],
   ['zane','You didn’t say much. You didn’t need to.',f=>f.zane==='quiet'],
   ['stahl','I was wrong. They could not have found someone else.'],
   ['coach','Hmm.'],['you','The good one?'],['coach','The best one.'],
   ['nana','I put the ball back on the shelf. Grandpa’s goal. It’s finished now.'],
   ['nana','Unless you need it next season.']]}]}
];
const beats=chapters.flatMap((c,ci)=>c.beats.map((b,i)=>({...b,ch:ci,i})));
const byId=id=>beats.find(b=>b.id===id);
/* ---------- progress ---------- */
const wanted=b=>!b.only||story()?.flags.final===b.only;
const list=()=>beats.filter(wanted);
const nextBeat=()=>{const s=story();return s?list().find(b=>!s.done[b.id])||null:beats[0]};
const count=()=>{const s=story(),l=list();return s?l.filter(b=>s.done[b.id]).length/l.length:0};
function finishBeat(b,how){
 const s=story(),first=!s.done[b.id];
 if(first||how==='win')s.done[b.id]=how;
 if(how==='win'&&!s.paid[b.id]&&b.kind!=='scene'){s.paid[b.id]=1;profile.cash+=8;profile.xp+=20;s.prize=['+8 coins']}
 else s.prize=[];
 const c=chapters[b.ch],key='c'+b.ch;
 if(!s.paid[key]&&c.beats.filter(wanted).every(x=>s.done[x.id])){
  s.paid[key]=1;profile.cash+=12;const card=giveCard(b.ch===chapters.length-1);s.prize.push('+12 coins');if(card)s.prize.push('New card: '+card.name)
 }
 milestones?.();save()
}
window.scNextStory=()=>{
 const s=story(),b=nextBeat();
 if(!s)return {title:'The Rise',sub:'Six chapters. One big cup',action:'story',progress:0};
 if(!b)return {title:'The Rise',sub:s.flags.cup==='gold'?'You won the Golden Cup. Play any chapter again':'Finished. Go back for the gold',action:'story',progress:1};
 return {title:chapters[b.ch].n,sub:'Chapter '+(b.ch+1)+' · '+b.t,action:'story',progress:count()}
};
/* ---------- first page: who are you? ---------- */
let pickFace=0;
function begin(){
 const pro=profile.pro;scene='stories';
 section('The Rise','<div class="rsStart"><section class="rsHero">'+art('park')+'<div><div class="kicker">A story in six chapters</div><h2>The Rise</h2><p>You have old shoes, a big heart and your grandpa’s ball. How far can you go?</p></div></section>'+panel('<h3>Who are you?</h3><label class="fieldlabel">Your name<input class="pick" id="rsName" maxlength="20" autocomplete="off" value="'+esc(pro?.name||'Sam Rivers')+'"></label><div class="rsFaces">'+heroes.map((h,i)=>'<button data-go="riseFace:'+i+'" class="'+(i===pickFace?'on':'')+'" aria-label="Face '+(i+1)+'">'+M.bust({sheet:'c',cell:h[0],wear:'shirt',kit:profile.kit})+'</button>').join('')+'</div>'+(pro?'<small>Your created player '+esc(pro.name)+' plays the matches.</small>':'')+B('Start the story','riseBegin','play','primary xl playicon'))+'</div>'+wrap(B('Single missions','stories','flag')),'home')
}
/* ---------- the chapter map ---------- */
const icons={scene:'users',drill:'cone',match:'goal',pens:'hand'};
function hub(){
 const s=story();if(!s)return begin();
 scene='stories';const b=nextBeat(),n=b?b.ch:chapters.length;
 const card=(c,i)=>{
  const mine=c.beats.filter(wanted),done=mine.filter(x=>s.done[x.id]).length,open=i<=n;
  return '<article class="rsChapter '+(i===n?'now':open?'done':'shut')+'" style="--i:'+i+'">'+art(c.art)+'<div class="rsHead"><span class="tag">Chapter '+(i+1)+'</span><h3>'+c.n+'</h3><p>'+c.about+'</p></div>'+
  (open?'<div class="rsBeats">'+mine.map(x=>{const st=s.done[x.id],cur=x===b||b&&x.id===b.id;return '<button data-go="riseBeat:'+x.id+'" class="'+(st||'')+(cur?' cur':'')+'" '+(st||cur?'':'disabled')+'>'+ico(st==='win'?'circle-check':st?'check':x.icon||icons[x.kind],18)+'<span>'+x.t+'</span></button>'}).join('')+'</div>':'<div class="rsLock">'+ico('lock',18)+' Finish chapter '+i+'</div>')+(i<n?'<b class="rsDone">'+ico('circle-check',22)+'</b>':'')+'</article>'
 };
 const c=b&&chapters[b.ch];
 section('The Rise','<section class="rsNow">'+art(b?b.place||c.art:'cup')+'<div><div class="kicker">'+(b?'Chapter '+(b.ch+1)+' · '+c.n:'The end')+'</div><h2>'+(b?b.t:s.flags.cup==='gold'?'Golden Cup winners':'So close')+'</h2><p>'+(b?b.goal||c.about:s.flags.cup==='gold'?'{club} did it. Play any chapter again.'.replace('{club}',esc(profile.name)):'Play the final again and go for gold.')+'</p><div class="flex">'+(b?B(Object.keys(s.done).length?'Continue':'Start','riseBeat:'+b.id,'play','primary xl playicon'):B('Play the final','riseBeat:final','trophy','primary xl'))+'</div>'+meter(count(),1)+'</div><span class="rsYou">'+bust('you')+'</span></section><div class="rsChapters">'+chapters.map(card).join('')+'</div><div class="flex">'+B('Single missions','stories','flag','grow')+B('Start over','riseReset','rotate-ccw','grow')+'</div>','home')
}
/* ---------- scenes ---------- */
let play=null;
const passes=l=>!l[2]||l[2](story().flags);
function showScene(o){play={i:0,...o,lines:o.lines.filter(passes)};if(!play.lines.length)return play.then();o.phone?phone():stage()}
function skipScene(){const p=play;if(!p)return;if(p.pick&&!p.chosen){p.i=p.lines.length-1;(p.phone?phone:stage)()}else{play=null;p.then()}}
function step(){
 const p=play;if(!p)return;
 if(p.i<p.lines.length-1){p.i++;(p.phone?phone:stage)();return}
 if(p.pick&&!p.chosen)return;
 play=null;p.then()
}
function choose(i){
 const p=play,a=p?.pick?.[i+1];if(!a||p.chosen)return;
 Object.assign(story().flags,a[1]);save();
 p.said=(p.said||[]).concat(p.lines.map(l=>l));p.chosen=true;p.lines=[['you',a[0]],...a[2]].filter(passes);p.i=0;sfx('click');(p.phone?phone:stage)()
}
const options=p=>'<div class="rsPick"><b>'+p.pick[0]+'</b>'+p.pick.slice(1).map((a,i)=>'<button data-go="riseChoose:'+i+'">'+esc(a[0])+'</button>').join('')+'</div>';
const asking=p=>p.pick&&!p.chosen&&p.i===p.lines.length-1;
function stage(){
 const p=play,[who,text]=p.lines[p.i];closePop();clearView();scene='stories';
 // Whoever spoke last to you stays on the other side of the screen.
 const other=who!=='you'&&who!=='say'?who:(p.lines.slice(0,p.i).reverse().find(l=>!['you','say'].includes(l[0]))||p.lines.find(l=>!['you','say'].includes(l[0])))?.[0];
 const phoned=cast[who]?.phone,o=cast[other]?.phone?null:other,name=who==='you'?story().hero.name:cast[who]?.name;
 const fresh=p.shown!==(who+o);p.shown=who+o;
 club.innerHTML='<div class="rsStage '+(fresh?'':'same')+(asking(p)?' asks':'')+'"><i class="rsBack">'+art(p.place)+'</i><div class="rsTop"><span class="tag">'+esc(p.title||'')+'</span>'+B('Skip','riseSkip','','small trans')+'</div>'+
 '<div class="rsActors"><span class="you '+(who==='you'?'talks':'')+'">'+bust('you')+'</span>'+(o?'<span class="them '+(who===o?'talks':'')+'">'+bust(o)+'</span>':'')+'</div>'+
 '<div class="rsBox '+(who==='say'?'say':phoned?'ring':'')+'" '+(asking(p)?'':'data-go="riseStep" role="button" tabindex="0"')+'>'+(name?'<b class="rsWho '+(who==='you'?'me':'')+'">'+(phoned?ico('radio',17)+' ':'')+esc(name)+(cast[who]?.tag?'<small>'+cast[who].tag+'</small>':'')+'</b>':'')+'<p>'+esc(fill(text))+'</p>'+(asking(p)?options(p):'<span class="rsMore">'+ico('chevron-right',26)+'</span>')+'</div></div>';
 club.scrollTop=0
}
function phone(){
 const p=play;closePop();clearView();scene='stories';
 const face=w=>w==='you'?'':'<i class="rsPic '+w+'">'+(w==='mia'?ico('star',20):art('ball'))+'</i>';
 const all=(p.said||[]).concat(p.lines.slice(0,p.i+1));
 club.innerHTML='<div class="rsStage phone"><i class="rsBack">'+art(p.place)+'</i><div class="rsTop"><span class="tag">'+esc(p.title||'')+'</span>'+B('Skip','riseSkip','','small trans')+'</div>'+
 '<div class="rsPhone"><header>'+ico('users',18)+' Family</header><div class="rsChat">'+all.map(([w,t],i)=>'<div class="'+(w==='you'?'mine':'')+(i===all.length-1?' new':'')+'">'+face(w)+'<span>'+(w==='you'?'':'<b>'+cast[w].name+'</b>')+esc(fill(t))+'</span></div>').join('')+'</div>'+(asking(p)?options(p):'<button class="rsNext" data-go="riseStep">'+(p.i<p.lines.length-1?'Next':'Continue')+' '+ico('chevron-right',20)+'</button>')+'</div></div>';
 const chat=$('.rsChat');chat.scrollTop=chat.scrollHeight;club.scrollTop=0
}
/* ---------- playing a beat ---------- */
let live0=null; // the beat on screen
function open(id){
 const b=byId(id),s=story();if(!s||!b||!s.done[id]&&nextBeat()?.id!==id)return hub();
 live0=b;const title='Chapter '+(b.ch+1)+' · '+chapters[b.ch].n;
 if(b.kind==='scene')return showScene({title,place:b.place,phone:b.phone,lines:b.lines,pick:b.pick,then(){finishBeat(b,'win');b.ending?credits():after(b)}});
 showScene({title,place:b.place,lines:b.before,then:()=>brief(b)})
}
function brief(b){
 const s=story();scene='stories';
 section(b.t,'<section class="rsBrief">'+art(b.place)+'<div><span class="tag">'+ico(b.icon||'flag',20)+' '+({drill:'Training',pens:b.mode==='single'?'Penalty':'In goal'}[b.kind]||'Match')+'</span><h2>'+b.t+'</h2><p>'+b.goal+'.</p>'+(b.kind==='match'?'<div class="rsMeta"><span>'+ico('timer',18)+' '+(b.cfg.duration<60?b.cfg.duration+' seconds':b.cfg.duration/60+' min')+'</span><span>'+ico('flag',18)+' '+esc(rivals[b.cfg.id].name)+'</span><span>'+ico('gauge',18)+' '+levels[gameLevel(profile.level)]+'</span></div>':'')+B(b.kind==='drill'?'Start training':b.kind==='pens'?'I’m ready':'Kick off','riseGo','play','primary xl playicon')+'</div></section>'+(b.kind==='match'?panel('<span class="tag">Difficulty</span>'+segment('riseLevel',levels,gameLevel(profile.level))):''),'story')
}
// A match copy of a cast member: his face and hair, the numbers of a real player of that strength.
function actor(key,ovr,id){
 const c=cast[key],look=pool[c.look],base=pool.filter(p=>p.role===c.role&&p.id<144).sort((a,b)=>Math.abs(a.ovr-ovr)-Math.abs(b.ovr-ovr))[0],k=ovr-base.ovr;
 const p={...base,id,name:c.name,num:c.num,position:c.position,ovr,captain:key==='captain',skin:look.skin,hair:look.hair,hairStyle:look.hairStyle,beard:look.beard,build:key==='keeper'?'strong':look.build,height:key==='keeper'?200:look.height,celebration:look.celebration,trait:{captain:'The Wall',keeper:'Safe Hands',mate:'Playmaker',zane:'Rocket Shot'}[key]};
 for(const s in allStats)p[s]=capStat(base[s]+k);return p
}
function hero(ovr){
 const s=story(),look=pool[heroes[s.hero.face]?.[1]??35];
 if(profile.pro){const p=playerData(150),k=Math.max(0,ovr-p.ovr);p.ovr+=k;for(const x in allStats)p[x]=capStat(p[x]+k);return {...p,role:'FW',position:'ST',captain:false}}
 const base=pool.filter(p=>p.role==='FW'&&p.id<144).sort((a,b)=>Math.abs(a.ovr-ovr)-Math.abs(b.ovr-ovr))[0],k=ovr-base.ovr;
 const p={...base,id:900,name:s.hero.name,num:10,position:'ST',ovr,age:17,skin:look.skin,hair:look.hair,hairStyle:look.hairStyle,beard:false,build:'athletic',height:175,celebration:'slide',trait:'Golden Foot',captain:false};
 for(const x in allStats)p[x]=capStat(base[x]+k);return p
}
function go(){
 const b=live0,s=story();if(!b||!s)return hub();
 if(b.kind==='drill'){window.scDrillDone=(id,points)=>{window.scDrillDone=null;if(id!==b.drill)return false;settle(b,points>0);return true};window.trainingPlayer=profile.pro?150:null;return handlers.trial(b.drill)}
 if(b.kind==='pens'){
  const you=hero(80),k=actor('keeper',80,901);
  return shootout(b.mode,(x)=>settle(b,b.mode==='single'?x>0:x>=3),hub,{home:[b.mode==='single'?k:{...you,role:'GK',keep:78,reflex:80,diveRating:80},you],kits:[profile.kit],venue:b.mode==='single'?3:11})
 }
 const lv=gameLevel(profile.level),mine=[68,72,77,84][lv]+b.ch,f=s.flags,bonus=k=>f.seat===k?5:0;
 const pals=getSquad().filter(p=>p.role!=='GK'),df=pals.find(p=>p.role==='DF')||playerData(10),fw=pals.filter(p=>p.role==='FW')[0]||playerData(28);
 const level=p=>{const q={...p},k=mine-1-q.ovr;q.ovr+=k;for(const x in allStats)q[x]=capStat(q[x]+k);q.captain=false;return q};
 const home=[actor('keeper',mine+(b.id==='hold'?bonus('keeper'):0),901),actor('captain',mine+(b.id==='comeback'?bonus('captain'):0),902),level(df),actor('mate',mine+(['far','semi'].includes(b.id)?bonus('mate'):0),903),level(fw),hero(mine+2)];
 const away=opponentTeam(b.cfg.id,lv,roles,b.edge||0);
 if(b.final){const z=actor('zane',Math.min(97,away[4].ovr+6),away[4].id);away[4]=z}
 const you=home[5];
 window.playFixture({mode:'story',rise:b.id,tactics:[profile.tactics,M.get(b.cfg.id).style],label:b.final?'Golden Cup final':b.t,halftime:false,stoppage:false,extraTime:false,formation:'2-1-2',awayFormation:'2-1-2',...b.cfg,home:numberTeam(home),away:numberTeam(away),bench:[[],[]],lock:b.lock?you.id:null,championship:!!b.final,
  story:{chapter:chapters[b.ch].n,n:b.ch+1,beat:b.t,hero:you.name},stakes:b.final?'final':b.ch>3?'cup':null,rivalManager:{name:M.get(b.cfg.id).name,mood:M.mood(b.cfg.id),style:M.get(b.cfg.id).style}})
}
// Called by settleMatch (through finishStory) with the finished match.
window.riseMatch=(cfg,m,won)=>{
 const b=byId(cfg.rise),s=story();if(!b||!s)return {title:'Full time',line:'',button:'Story',action:'story'};
 const h=m.teams[0].concat(m.subs[0]).find(p=>p.id===900||p.id===150)||{goals:0,assists:0},draw=m.score[0]===m.score[1],ok=!!b.ok(m,won,h);
 live0=b;s.last={id:b.id,ok,draw};
 if(b.final){s.flags.final=ok?'win':draw?'draw':'loss';if(ok){s.flags.cup='gold'}else if(!s.done.final)s.flags.cup='silver'}
 const again=!!s.paid.cup,champ=!!b.final&&ok;
 if(champ&&!again){s.paid.cup=1;profile.cups++}
 if(ok)mission(b);save();
 return {title:champ?'Champions!':ok?'You did it!':b.final&&draw?'All square':'So close',line:ok?b.t+' · Complete':b.final&&draw?'It all comes down to one kick':b.goal,button:'Continue the story',action:'riseAfter',championship:champ,again}
};
// The same feat also counts in the list of single missions, once.
function mission(b){if(b.mission!=null&&!profile.stories.includes(b.mission))earnStory(b.mission,true)}
function settle(b,ok){
 const s=story();live0=b;s.last={id:b.id,ok,draw:false};
 if(b.id==='kick'){s.flags.cup=ok?'gold':'silver';if(ok&&!s.paid.cup){s.paid.cup=1;profile.cups++;profile.medals.push({name:'Golden Cup',score:'Penalties',season:played(),mvp:s.hero.name})}}
 if(ok)mission(b);save();result()
}
function result(){
 const s=story(),r=s?.last,b=r&&byId(r.id);if(!b)return hub();
 live0=b;closePop();clearView();scene='stories';live.hidden=true;club.hidden=false;
 if(r.ok)return carryOn(true);
 if(b.final&&r.draw){finishBeat(b,'win');return after(b)}
 club.innerHTML='<div class="rsStage"><i class="rsBack">'+art(b.place)+'</i><div class="rsMiss"><span class="rsYou">'+bust('coach')+'</span><div><div class="kicker">'+b.t+'</div><h2>So close</h2><p>'+(b.id==='kick'?'The keeper got a hand to it.':b.final?'Royal City were a bit better today.':'It didn’t work this time. That’s soccer.')+'</p><div class="flex">'+B('Try again','riseGo','rotate-ccw','primary xl')+B(b.final||b.id==='kick'?'Accept silver':'Carry on','riseCarry','chevron-right','trans xl')+'</div><small>'+(b.final||b.id==='kick'?'You can come back for the gold any time.':'The story goes on either way.')+'</small></div></div></div>'
}
function carryOn(ok){
 const b=live0||byId(story()?.last?.id);if(!b)return hub();
 finishBeat(b,ok===true?'win':'alt');
 const lines=ok===true?b.win:b.alt;
 if(lines?.length)showScene({title:'Chapter '+(b.ch+1)+' · '+chapters[b.ch].n,place:b.place,lines,then:()=>after(b)});else after(b)
}
// Straight into the next scene inside a chapter. A card between chapters.
function after(b){
 const n=nextBeat(),s=story(),end=!n||n.ch!==b.ch,replay=n&&(n.ch<b.ch||beats.indexOf(byId(n.id))<beats.indexOf(byId(b.id)));
 if(replay)return hub();
 if(!end){if(s.prize?.length)toast(s.prize.join(' · '));return open(n.id)}
 if(!n)return hub();
 const c=chapters[n.ch];
 club.innerHTML='<div class="rsStage"><i class="rsBack">'+art(c.art)+'</i><div class="rsCard"><div class="kicker">Chapter '+(b.ch+1)+' complete</div>'+(s.prize?.length?'<small>'+s.prize.map(esc).join(' · ')+'</small>':'')+'<span>Chapter '+(n.ch+1)+'</span><h2>'+c.n+'</h2><p>'+c.about+'</p><div class="flex">'+B('Next chapter','riseBeat:'+n.id,'play','primary xl playicon')+B('Later','story','','trans xl')+'</div></div></div>';club.scrollTop=0
}
function credits(){
 const s=story(),gold=s.flags.cup==='gold';sfx('applause');
 club.innerHTML='<div class="rsStage"><i class="rsBack">'+art('cup')+'</i><div class="rsEnd"><div class="rsTeam">'+['keeper','captain','you','mate','coach'].map((w,i)=>'<span style="--i:'+i+'">'+bust(w)+'</span>').join('')+'</div><div class="kicker">'+(gold?'Golden Cup winners':'Golden Cup finalists')+'</div><h2>The Rise</h2><p>'+(gold?'From sixty seconds in the park to the biggest cup in the country.':'Second place, first in every heart in town. The gold is still waiting.')+'</p>'+(s.prize?.length?'<small>'+s.prize.map(esc).join(' · ')+'</small>':'')+'<div class="flex">'+(gold?'':B('Play the final again','riseBeat:final','trophy','primary xl'))+B(gold?'What a story!':'Back to the chapters','story','check',(gold?'primary':'trans')+' xl')+'</div></div></div>';club.scrollTop=0
}
Object.assign(H,{
 story:hub,riseBegin(){const name=cleanLabel($('#rsName').value).slice(0,20)||'Sam Rivers';profile.rise={v:1,hero:{name,face:pickFace},done:{},flags:{},paid:{}};save();open('message')},
 riseFace(i){pickFace=i;document.querySelectorAll('.rsFaces button').forEach((b,j)=>b.classList.toggle('on',j===i))},
 riseBeat:open,riseGo:go,riseStep:step,riseSkip:skipScene,riseChoose:choose,riseAfter:result,riseCarry:()=>carryOn(false),
 riseLevel(i){profile.level=i;save();if(live0)brief(live0)},
 riseReset(){pop('Start the story again?','<p>You go back to trial day. Coins and cards you earned stay yours.</p>'+wrap(B('Keep my place','close','','primary')+B('Start over','riseWipe','rotate-ccw')))},
 riseWipe(){const s=story();closePop();profile.rise={v:1,hero:s.hero,done:{},flags:{},paid:s.paid};pickFace=s.hero.face;save();hub()}
});
document.addEventListener('keydown',e=>{if(play&&$('.rsStage')&&(e.key==='Enter'||e.key===' ')&&!asking(play)){e.preventDefault();step()}});
window.scRiseDebug={beats,byId,chapters,go,state:()=>play,hero};
})();
