/* Match sound. Four layers meet here: the pitch (field), the stand (crowd), menus and music. The commentary box in voice.js is the fifth.
   Short sounds live in packs of small MP3s and are cut out by the table below, which build/audio/pack.py writes. */
'use strict';
const audioGame=(()=>{
 const bank=/*bank*/{"F":{"bar1":[0,45,154],"bar2":[45,47,161],"body1":[92,7,18],"body2":[99,7,18],"body3":[106,7,18],"bounce1":[113,6,14],"bounce2":[119,6,14],"bounce3":[125,6,14],"bounce4":[131,6,14],"bounceHard1":[137,14,45],"bounceHard2":[151,14,45],"catch1":[165,7,20],"catch2":[172,7,18],"chest1":[179,8,24],"chest2":[187,8,24],"clack1":[195,8,22],"clack2":[203,8,21],"clean1":[211,12,35],"clean2":[223,14,42],"crunch1":[237,16,50],"crunch2":[253,15,46],"crunch3":[268,15,46],"fall1":[283,15,49],"fall2":[298,18,57],"fanfare":[316,146,520],"glove1":[462,11,32],"glove2":[473,12,35],"glove3":[485,11,33],"grass1":[496,5,10],"grass2":[501,5,11],"grass3":[506,5,12],"grass4":[511,5,10],"grass5":[516,5,11],"grass6":[521,5,12],"hard1":[526,8,22],"hard2":[534,8,22],"hard3":[542,8,22],"hard4":[550,8,22],"header1":[558,10,30],"header2":[568,10,30],"header3":[578,10,30],"heart":[588,16,52],"kickFirm1":[604,11,33],"kickFirm2":[615,11,35],"kickFirm3":[626,11,34],"kickFirm4":[637,12,38],"kickHard1":[649,13,41],"kickHard2":[662,13,42],"kickHard3":[675,13,42],"kickSoft1":[688,11,34],"kickSoft2":[699,11,34],"kickSoft3":[710,11,32],"kickSoft4":[721,11,33],"kickThunder1":[732,17,56],"kickThunder2":[749,17,56],"net1":[766,25,82],"net2":[791,23,76],"net3":[814,22,71],"post1":[836,46,160],"post2":[882,45,154],"roll1":[927,16,50],"sand1":[943,8,22],"sand2":[951,8,23],"sand3":[959,8,21],"scuff1":[967,9,25],"scuff2":[976,8,23],"scuff3":[984,8,21],"slide1":[992,19,61],"slide2":[1011,19,61],"slide3":[1030,19,62],"snow1":[1049,7,18],"snow2":[1056,7,18],"snow3":[1063,7,18],"snow4":[1070,7,18],"splash1":[1077,8,24],"splash2":[1085,10,29],"splash3":[1095,11,34],"squeak1":[1106,12,37],"squeak2":[1118,13,40],"squeak3":[1131,14,43],"stingGoal":[1145,82,289],"stingStart":[1227,77,270],"subdrop":[1304,30,100],"thud1":[1334,14,44],"thud2":[1348,13,39],"thunder1":[1361,128,455],"tip1":[1489,4,7],"tip2":[1493,4,7],"touch1":[1497,4,9],"touch2":[1501,4,9],"touch3":[1505,4,9],"uiBack":[1509,18,59],"uiCard":[1527,35,118],"uiConfirm":[1562,19,60],"uiReward":[1581,34,115],"uiTick":[1615,3,5],"whistleEnd":[1618,92,323],"whistleHalf":[1710,63,221],"whistleLong1":[1773,42,146],"whistleLong2":[1815,48,165],"whistleShort1":[1863,27,92],"whistleShort2":[1890,25,83],"whistleShort3":[1915,33,111],"wipe":[1948,33,112],"call1":[1981,18,60],"call10":[1999,24,80],"call11":[2023,24,79],"call12":[2047,17,57],"call2":[2064,28,95],"call3":[2092,22,74],"call4":[2114,37,129],"call5":[2151,22,73],"call6":[2173,22,72],"call7":[2195,21,70],"call8":[2216,23,77],"call9":[2239,25,85],"coach1":[2264,36,124],"coach2":[2300,27,93],"coach3":[2327,29,99],"coach4":[2356,48,168],"coach5":[2404,38,133]},"S":{"applause1":[0,130,462],"applause2":[130,127,453],"applause3":[257,127,451],"awayGoal1":[384,108,384],"awayGoal2":[492,108,384],"boo1":[600,90,320],"boo2":[690,93,331],"cheer1":[783,116,412],"cheer2":[899,119,424],"final1":[1018,216,772],"gasp1":[1234,44,151],"gasp2":[1278,44,153],"goal1":[1322,179,638],"goal2":[1501,179,641],"goal3":[1680,182,649],"groan1":[1862,82,291],"groan2":[1944,83,292],"groan3":[2027,87,308],"horn1":[2114,75,265],"ooh1":[2189,78,276],"ooh2":[2267,80,281],"ooh3":[2347,79,280],"ooh4":[2426,81,286],"saved1":[2507,80,283],"saved2":[2587,85,299],"slowclap":[2672,229,820]},"B":{"awaySong":[0,569,1984],"buzz":[569,907,3200],"calm":[1476,1018,3600],"drums":[2494,463,1600],"park":[2957,851,3000],"rain":[3808,685,2400],"roar":[4493,796,2800],"songA":[5289,551,1920],"songB":[5840,463,1600],"tense":[6303,740,2600],"wind":[7043,740,2600]}}/*end*/;
 const packs={F:['sound-field',288],S:['sound-stand',252],B:['sound-loops',216]},RATE=32000;
 let ctx,G,theme,stadiumOn=false,preview,slot='',lastMatch,readTimer;
 let ground={size:.4,roof:false,covered:false,wet:false},roomKey='',heat=.2,bump=0,hush=0,threat=0,flat=1,replaying=false,awaySince=0;
 let lastTime=-1,lastElapsed=-1,lastBounce=-1,lastRoll=-1,lastRoar=-9,lastWhistle=-9,penalty=0,lastEvent={type:'',at:-9},lastGoal=0,nextThunder=0,nextCoach=0,nextSong=0,song=null,heartAt=0,clapNode=null;
 const buffers=new Map(),beds={},playing=new Set(),steps=new Map(),turn={},samples={};
 const takes=Object.create(null),family=['chant','applause','count','call'];
 const secs=()=>performance.now()/1000,rand=(s=.05)=>1+(Math.random()*2-1)*s,clamp01=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp01(x);return x*x*(3-2*x)};
 const vol=k=>Math.max(0,Math.min(1,(profile.vol?.[k]??75)/100));
 const match=()=>typeof contest==='undefined'?null:contest?.m,field=m=>window.SCPitch?.of?.(m)||{L:60,W:38,cx:30,cy:19};
 const pan=x=>{const c=field(match()).cx;return Math.min(.78,Math.max(-.78,((x??c)-c)/(c*1.27)))};
 const localSide=()=>/Away/.test(document.querySelector('#playHUD .netSide')?.textContent||'')?1:0;
 const shared=()=>{const c=window.liveCfg||{};return !!c.duel&&c.mode!=='wifi'||c.familyMode==='coach'};
 const ours=t=>shared()||t===localSide();

 // ------------------------------------------------------------------ graph
 function build(){
  const gain=(v,to)=>{const g=ctx.createGain();g.gain.value=v;if(to)g.connect(to);return g},low=to=>{const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=20000;f.Q.value=.4;f.connect(to);return f};
  G={};
  let end=ctx.destination;
  if(ctx.createDynamicsCompressor){
   // The desk: a gentle squeeze on the ground, then one limiter over everything so a goal never clips.
   const lim=ctx.createDynamicsCompressor();lim.threshold.value=-2.5;lim.knee.value=2;lim.ratio.value=20;lim.attack.value=.002;lim.release.value=.12;lim.connect(end);G.limit=end=lim;
   const glue=ctx.createDynamicsCompressor();glue.threshold.value=-15;glue.knee.value=12;glue.ratio.value=2.6;glue.attack.value=.008;glue.release.value=.22;glue.connect(end);end=glue
  }
  G.main=gain(1,end);G.limit||=G.main;
  G.fieldLow=low(G.main);G.field=gain(vol('field'),G.fieldLow);
  G.crowdLow=low(G.main);G.crowdDip=gain(1,G.crowdLow);G.crowdTalk=gain(1,G.crowdDip);G.crowd=gain(vol('crowd'),G.crowdTalk);
  G.voice=gain(vol('voice'),G.fieldLow);G.menu=gain(vol('menu'),G.main);G.music=gain(vol('music'),G.main);
  if(ctx.createConvolver){G.room=ctx.createConvolver();G.roomOut=gain(.5,G.main);G.room.connect(G.roomOut);G.crowdSend=gain(.3,G.room);G.crowdDip.connect(G.crowdSend);G.fieldSend=gain(.14,G.room);G.fieldLow.connect(G.fieldSend)}
  roomKey='';shapeRoom()
 }
 // The ground sets the space: how many people, how far away the walls are, and whether there is a lid on it.
 function shapeRoom(){
  const cfg=window.liveCfg||{},training=typeof scene!=='undefined'&&scene==='drill'&&!match();
  const s=training?null:window.strikeGround?.(cfg.venue??profile.venue,cfg.weather??profile.weather,cfg.timeOfDay??profile.timeOfDay,cfg.arcade,cfg.stadium||profile.stadium);
  const full=s?Math.pow(Math.max(1,s.rows*s.tiers)/33,.55):.1,size=clamp01(full+(cfg.championship?.15:0));
  ground={size,roof:!!s?.roof,covered:!!s?.covered,wet:!!s?.wet,snow:!!s?.snow||s?.id===10,storm:!!s?.storm,mist:!!s?.mist,night:!!s?.night,turf:s?.covered||s?.grass==='asphalt'?'hard':s?.grass==='sand'?'sand':s?.snow||s?.id===10?'snow':'grass',open:!s||[2,4,5,7,8].includes(s.id)||s.id===12&&s.rows<4,id:s?.id??7,training};
  const key=[size.toFixed(2),ground.roof,ground.covered].join();if(!ctx||!G?.room||key===roomKey)return;roomKey=key;
  const sec=ground.covered?1.9:.35+size*(ground.roof?1.9:1.35),n=Math.floor(ctx.sampleRate*sec),ir=ctx.createBuffer(2,n,ctx.sampleRate),gap=.006+.055*size;
  for(const c of [0,1]){
   const d=ir.getChannelData(c);let a=0,b=0;
   for(let i=0;i<n;i++){const t=i/ctx.sampleRate,w=Math.random()*2-1,cut=.42*Math.exp(-t/(sec*.35))+.05;a+=(w-a)*cut;b+=(a-b)*.012;d[i]=(a-b)*Math.exp(-6.2*t/sec)*Math.min(1,t/gap)}
   for(const [t,g] of [[gap*(c?1.1:.9),.5],[gap*2.3+c*.004,.34],[gap*3.7-c*.006,.2]]){const i=Math.floor(t*ctx.sampleRate);if(i<n)d[i]+=g*.4}
  }
  G.room.buffer=ir;G.roomOut.gain.value=ground.covered?.85:.3+.4*size+(ground.roof?.12:0)
 }
 function unlock(){
  if(!ctx||ctx.state==='closed'){ctx=new (window.AudioContext||window.webkitAudioContext)();G=null;buffers.clear();for(const k in beds)delete beds[k];theme=null}
  if(!G)build();
  if(ctx.state!=='running')ctx.resume().catch(()=>{});
  return ctx
 }
 function activate(){
  if(!profile.sound){if(ctx&&(playing.size||Object.keys(beds).length||theme||window.speechSynthesis?.speaking))hushAll();else window.broadcast?.('stop');return}
  try{
   unlock();window.broadcast?.('init',ctx,G.limit);
   if(!document.hidden){warm('F');mix();if(!activate.later)activate.later=setTimeout(()=>{scBank.load(packs.S[0]).catch(()=>{});scBank.load(packs.B[0]).catch(()=>{})},1800)}
   loadSlot()
  }catch{}
 }
 // ------------------------------------------------------------------ clips
 const find=id=>{for(const k in packs)if(bank[k][id])return k};
 function buffer(id){
  let job=buffers.get(id);if(job)return job;
  const k=find(id);if(!k)return Promise.reject(Error(id));
  const [f,n]=bank[k][id];job=scBank.decode(ctx,packs[k][0],f,n,RATE,packs[k][1]).then(b=>{
   // Decoders disagree about the silence an MP3 starts with, so find the first sound by ear.
   if(k!=='B'){const d=b.getChannelData(0),end=Math.min(d.length,b.sampleRate*.12);let i=0;while(i<end&&Math.abs(d[i])<.0015)i++;job.at=Math.max(0,i/b.sampleRate-.0015)}
   job.done=b;return b});
  job.catch(()=>setTimeout(()=>buffers.delete(id),4000));buffers.set(id,job);return job
 }
 let warming={};
 async function warm(k){
  if(warming[k])return;warming[k]=true;const c=ctx;
  try{for(const id in bank[k]){if(c!==ctx||k==='S'&&!stadiumOn)break;await buffer(id)}}catch{}
  warming[k]=k==='F'&&c===ctx&&Object.keys(bank.F).every(i=>buffers.has(i))
 }
 function stop(s,fade=.03){
  if(!s)return;playing.delete(s);s.dead=true;
  if(s.src)try{const t=ctx.currentTime;s.level.gain.cancelScheduledValues(t);s.level.gain.setTargetAtTime(0,t,fade/3);s.src.stop(t+fade+.02)}catch{try{s.src.stop()}catch{}}
 }
 function hushAll(){
  for(const s of playing)stop(s);for(const k in beds)dropBed(k);stop(theme);theme=preview=song=clapNode=null;
  window.broadcast?.('stop');window.speechSynthesis?.cancel()
 }
 /* One sound. o: rate, x (metres along the pitch), delay, start, len, cat, late (how long it may wait to be decoded), spread. */
 function emit(id,gain=1,o={}){
  const cat=o.cat||'field';if(!ctx||!G||!profile.sound||document.hidden||!vol(cat))return;
  const node={id,cat,gain,loop:!!o.loop},asked=ctx.currentTime,own=samples[id],job=own?null:buffer(id);
  const go=b=>{
   if(node.dead||!playing.has(node)||ctx.currentTime-asked>(o.late??(cat==='crowd'?.7:.12))){playing.delete(node);return}
   const src=node.src=ctx.createBufferSource(),level=node.level=ctx.createGain(),when=Math.max(ctx.currentTime,asked+(o.delay||0)),slow=replaying&&cat!=='menu'&&cat!=='music'&&!o.free?.62:1,rate=(o.rate||1)*slow,off=(own?0:job.at||0)+(o.start||0);
   src.buffer=b;src.playbackRate.value=rate;level.gain.value=gain;src.connect(level);
   let to=G[cat]||G.main;if(o.x!=null&&ctx.createStereoPanner){const p=ctx.createStereoPanner();p.pan.value=pan(o.x);p.connect(to);to=p}level.connect(to);
   const long=own?b.duration:bank[find(id)][id][2]/100+.06,len=Math.min(o.len||long,b.duration-off);
   if(o.len){const end=when+len/rate;level.gain.setValueAtTime(gain,Math.max(when,end-Math.min(.5,len/3)));level.gain.linearRampToValueAtTime(0,end)}
   src.onended=()=>{playing.delete(node);src.disconnect();level.disconnect();if(to!==G[cat])to.disconnect();if(preview===node){preview=null;mix()}};
   src.start(when,off,len+.02)
  };
  playing.add(node);const b=own||job.done;
  if(b)go(b);else job.then(go).catch(()=>playing.delete(node));
  return node
 }
 // Variations of one sound are played in turn from a random start, so the same take never comes twice running.
 function hit(name,gain,o={}){
  const all=takes[name]??=['F','S'].flatMap(k=>Object.keys(bank[k])).filter(k=>k.replace(/\d+$/,'')===name);if(!all.length)return;
  turn[name]=((turn[name]??Math.floor(Math.random()*all.length))+1+(all.length>3&&Math.random()<.3?1:0))%all.length;
  return emit(all[turn[name]],gain*rand(.08),{...o,rate:(o.rate||1)*rand(o.vary??.045)})
 }
 // Big moments push the stand back for an instant.
 function dip(a,s=.2){if(!G)return;const g=G.crowdDip.gain,t=ctx.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(1-a,t,.012);g.setTargetAtTime(1,t+.09,s)}

 // ------------------------------------------------------------------ the stand
 const lone={songA:-.4,songB:-.4,drums:-.45,awaySong:.55};       // supporters sit together. Everything else is all round
 function dropBed(k,fade=.2){const b=beds[k];if(!b)return;delete beds[k];b.dead=true;if(b.src)for(const s of b.src)try{b.g.gain.cancelScheduledValues(ctx.currentTime);b.g.gain.setTargetAtTime(0,ctx.currentTime,fade/3);s.stop(ctx.currentTime+fade+.1)}catch{}}
 function bed(k,level,time=.5,cat='crowd'){
  let b=beds[k];const on=level>.004&&profile.sound&&!document.hidden&&vol(cat);
  if(!on){if(b){b.level=0;if(b.src)b.g.gain.setTargetAtTime(0,ctx.currentTime,k in lone?time:Math.min(time,.4));b.idle??=secs();if(secs()-b.idle>(k in lone?6:2.5)||!stadiumOn)dropBed(k)}return}
  if(!b){
   b=beds[k]={level:0};const c=ctx;
   buffer(k).then(buf=>{
    if(b.dead||c!==ctx)return;
    b.g=ctx.createGain();b.g.gain.value=0;b.g.connect(G[cat]);const len=bank.B[k][2]/100,at=.1;
    // Two readings of the same loop from different places make a wide stand that never lines up with itself again.
    b.src=(k in lone?[[lone[k],0,1]]:[[-.62,0,1],[.62,.46,.983]]).map(([p,off,rate])=>{
     const s=ctx.createBufferSource();s.buffer=buf;s.loop=true;s.loopStart=at;s.loopEnd=at+len;s.playbackRate.value=rate*(replaying?.8:1);s.rate=rate;let to=b.g;
     if(ctx.createStereoPanner){const q=ctx.createStereoPanner();q.pan.value=p*(.35+.65*ground.size);q.connect(b.g);to=q}
     s.connect(to);s.start(ctx.currentTime,k in lone?.334:at+(off+Math.random()*.4)*len);return s});
    b.g.gain.setTargetAtTime(b.level,ctx.currentTime,b.time)
   }).catch(()=>{if(beds[k]===b)delete beds[k]})
  }
  b.idle=null;b.time=time;if(Math.abs(b.level-level)<.004)return;b.level=level;if(b.src)b.g.gain.setTargetAtTime(level,ctx.currentTime,time)
 }
 function stand(m,quiet=1){
  // heat 0..1 crossfades murmur, buzz, tension and roar. A small ground is closer, thinner and has the outdoors in it.
  const s=ground.size,e=heat,L=(.34+.66*s)*quiet*(1-.6*hush),busy=m?.phase==='restart'&&['Corner','Penalty'].includes(m.resetKind)?.55:0,pen=m?.phase==='restart'&&m.resetKind==='Penalty';
  const roar=ease((e-.56)/.44);
  bed('calm',(.36-.16*e)*L*(pen?.5:1),.7);
  bed('buzz',(.03+.44*ease((e-.1)/.5)*(1-.45*roar))*L*(pen?.35:1),.5);
  bed('tense',Math.max(busy,ease((threat-.3)/.6)*.55*(1-.6*roar))*L*.95,.45);
  bed('roar',roar*1.0*L*(s<.22?.55:1),e>.7?.18:.6);
  for(const k of ['songA','songB','drums','awaySong'])bed(k,song?.k===k?song.g*L*(1-.5*threat)*(1-.55*roar):0,1.3);
  const wet=ground.wet?(ground.storm?.72:.44)*(ground.roof?.7:1):ground.covered&&['rain','storm'].includes(window.liveCfg?.weather)?.2:0;
  bed('rain',wet,.8,'field');bed('wind',ground.covered?0:ground.storm?.75:ground.snow||ground.mist||ground.id===5?.42:ground.open?.16:0,.8,'field');
  bed('park',ground.open&&!ground.night&&!ground.wet&&!ground.snow?.9*(1-.5*e):0,.9,'field')
 }
 // Singing comes and goes. The home end sings when things are calm, late when winning, and after goals. The away end answers.
 function singer(m,t){
  if(song&&t>song.until){song=null;nextSong=t+14+Math.random()*24}
  if(song||ground.size<.3||t<nextSong||samples['fan-chant']&&t<8)return;
  const me=localSide(),x=m?m.score[me]-m.score[1-me]:0;
  if(heat>.62||hush>.25){nextSong=t+3;return}
  const away=x<0&&Math.random()<.65||x===0&&Math.random()<.22,k=away?'awaySong':['songA','songB','drums'][singer.n=((singer.n??Math.floor(Math.random()*3))+1)%3];
  song={k,g:(away?.3:.4)*rand(.12),until:t+bank.B[k]?.[2]/100*(Math.random()<.5?1:2)}
 }
 function sing(k,wait,g=.5){song=null;nextSong=secs()+wait;sing.next=k;setTimeout(()=>{if(stadiumOn&&!song&&ground.size>=.3&&bank.B[k])song={k,g,until:secs()+bank.B[k][2]/100*2}},wait*1000)}
 const cheer=(name,g=1,o={})=>hit(name,g*(.5+.5*ground.size),{cat:'crowd',vary:.03,...o});

 function mix(){
  if(!ctx||!G)return;
  if(!profile.sound||document.hidden){hushAll();return}
  for(const k of ['field','crowd','menu','music','voice'])G[k].gain.setTargetAtTime(vol(k),ctx.currentTime,.03);
  const clubOn=document.querySelector('#club')?.hidden===false,on=!stadiumOn&&clubOn&&!profile.noMusic&&vol('music');
  if(on){
   if(!theme){
    const node=theme={id:'theme',cat:'music'};
    (buffers.get('theme')||(buffers.set('theme',scBank.load('theme').then(b=>new Promise((ok,no)=>{const p=ctx.decodeAudioData(b.slice(0),ok,no);p?.catch?.(no)}))),buffers.get('theme'))).then(b=>{if(buffers.get('theme'))buffers.get('theme').done=b;
     if(node.dead||theme!==node)return;const src=node.src=ctx.createBufferSource(),level=node.level=ctx.createGain();level.gain.value=0;src.buffer=b;src.loop=true;src.loopStart=.2;src.loopEnd=.2+THEME;src.connect(level);level.connect(G.music);src.start(0,.425);mix()
    }).catch(()=>{buffers.delete('theme');if(theme===node)theme=null})
   }else theme.level?.gain.setTargetAtTime(preview?.06:.45,ctx.currentTime,.25)
  }else if(theme){stop(theme,.5);theme=null;if(stadiumOn)buffers.delete('theme')}
  if(!stadiumOn)for(const k in beds)bed(k,0,.2);
  for(const s of playing)if(!s.loop&&!vol(s.cat))stop(s)
 }
 const THEME=24;
 function stadium(on){
  if(!on&&stadiumOn)for(const s of playing)if(!s.loop&&!(typeof scene!=='undefined'&&scene==='result'))stop(s,.12);
  stadiumOn=on;
  if(on){awaySince=0;shapeRoom();heat=.22;nextSong=secs()+9;song=null;if(profile.sound)activate();if(ctx)warm('S')}
  else{
   if(typeof scene==='undefined'||scene!=='result')window.broadcast?.('stop');
   awaySince=secs();lastTime=lastElapsed=-1;lastBounce=lastRoll=-1;window.speechSynthesis?.cancel();steps.clear();song=clapNode=null
  }
  mix();if(ctx&&slot!==matchSaveKey())loadSlot();if(!on)lastMatch=null
 }

 // ------------------------------------------------------------------ named sounds. Every screen calls sfx(id)
 const kick=(v,x,g=1)=>{const n=v<11?'kickSoft':v<18?'kickFirm':v<27?'kickHard':'kickThunder';hit(n,(.42+.58*clamp01(v/30))*g,{x});if(ground.wet&&stadiumOn)hit('splash',.16+.3*clamp01(v/30),{x});if(v>24)dip(.2+.012*(v-24),.18)};
 const button=()=>{const e=globalThis.event?.target?.closest?.('[data-go]');if(!e)return 'uiTick';const go=e.dataset.go||'';return /^(back|home|leave|closePop|checkBack|endHome|resume$)/i.test(go)?'uiBack':e.classList.contains('primary')?'uiConfirm':'uiTick'};
 function sound(id,o={}){
  if(!profile.sound||!ctx)return;
  const m=match(),b=m?.ball,x=o.x??b?.x,e=lastEvent,near=secs()-e.at<.2,p=near?e.d?.player:null;
  if(samples['fan-'+id]&&family.includes(id)){if(id==='chant'&&stadiumOn)window.broadcast?.intro?.();return emit('fan-'+id,.78,{cat:id==='call'?'voice':'crowd',x:id==='call'?m?.selected?.x:undefined,late:3})}
  switch(id){
   case 'click':return emit(button(),.9,{cat:'menu',late:.2});
   case 'tick':return emit('uiTick',.9,{cat:'menu',late:.2});case 'confirm':return emit('uiConfirm',.9,{cat:'menu',late:.2});case 'back':return emit('uiBack',.9,{cat:'menu',late:.2});
   case 'card':return emit('uiCard',.9,{cat:'menu',late:.4});case 'reward':return emit('uiReward',.9,{cat:'menu',late:.4});
   case 'wipe':dip(.35,.4);return emit('wipe',.8,{free:true});
   case 'impact':dip(.55,.32);return emit('subdrop',.9,{free:true,x});
   case 'sting':return emit('stingGoal',.5,{cat:'crowd',late:.5});case 'start':return emit('stingStart',.55,{cat:'crowd',late:1});
   case 'fanfare':return emit('fanfare',.75,{cat:'crowd',late:1.5});
   case 'heart':return emit('heart',.8);case 'horn':return cheer('horn',.5);case 'gasp':return cheer('gasp',.8);
   case 'pass':case 'kick':{const v=o.speed??(near&&e.type==='contact'?e.d.speed:id==='pass'?14:24);if(near&&e.d?.kind==='throw')return hit('touch',.7,{x});return kick(v,x,o.gain)}
   case 'header':return hit('header',.55+.35*clamp01((e.d?.speed||14)/24),{x});
   case 'touch':return hit('touch',.6,{x});case 'chest':return hit('chest',.7,{x});
   case 'hit':if(near&&e.type==='contact')return dip(.3,.2);if(near&&e.type==='block'){dip(.12);hit('body',.6,{x,delay:.012})}return hit(near&&e.type==='block'?'kickFirm':'kickHard',.75,{x});
   case 'net':dip(.15,.15);return hit('net',.75,{x});
   case 'post':case 'wood':dip(.42,.3);if(m)cheer(near&&!ours(e.d.team)?'gasp':'ooh',.95,{delay:.16});return hit(id==='wood'?'bar':'post',.95,{x});
   case 'catch':if(m)cheer('applause',p&&ours(p.team)?.34:.16,{len:2.4,delay:.35});return hit('catch',.8,{x});
   case 'save':{
    hit(near&&e.d?.kind==='tip'?'tip':'glove',.95,{x});dip(.2);
    if(p&&(Math.abs(p.dive)>.13||e.d.kind!=='catch'))hit('thud',.75,{x:p.x,delay:near&&e.d.kind==='tip'?.36:.24});
    if(m&&secs()-lastRoar>1.6){lastRoar=secs();bump=Math.max(bump,.35);if(samples['fan-applause'])sound('applause');else p&&ours(p.team)?cheer('saved',e.d?.kind==='tip'?1:.85,{delay:.1}):cheer('ooh',.85,{delay:.08})}
    else if(!m&&stadiumOn)cheer('saved',.9,{delay:.15});
    return
   }
   case 'slide':if(ground.wet)hit('splash',.5,{x:p?.x??x});return hit('slide',.72,{x:p?.x??x});
   case 'tackle':{const rough=near&&e.d?.loose;dip(.12);hit(rough?'crunch':'clean',rough?.9:.75,{x:p?.x??x});if(Math.random()<.45)hit('clack',.4,{x:p?.x??x,delay:.02});return}
   case 'step':return hit(ground.turf,.4,{x});
   case 'whistle':{
    if(secs()-lastWhistle<.9)return;const k=near?e.type:'',r=near?e.d?.kind:'';if(r==='Throw-in')return;lastWhistle=secs();
    if(k==='halftime')return emit('whistleHalf',.62,{late:.4});if(k==='extraTime'||k==='kickoff'||r==='Penalty')return hit('whistleLong',r==='Penalty'?.7:.5,{late:.4,vary:.012});
    return hit('whistleShort',k==='foul'?.62:/^(Free|Indirect)/.test(r)?.5:r?.24:.5,{late:.3,vary:.02})
   }
   case 'end':{
    if(m){const me=localSide(),d=m.score[me]-m.score[1-me];bump=1;song=null;if(shared()||d>0)cheer('final',1,{delay:.9});else if(d<0){cheer('groan',.8,{delay:.8});cheer('applause',.55,{delay:2.2})}else cheer('applause',.95,{delay:.9})}
    return emit('whistleEnd',.62,{late:.4})
   }
   case 'goal':return eruption(m);
   case 'boo':{if(near&&e.type==='card'){const mine=ours(p?.team);return cheer(mine||shared()?'boo':'cheer',mine?.6:.4,{delay:.25})}return cheer('boo',.6)}
   case 'miss':return cheer(Math.random()<.5?'groan':'ooh',.75);
   case 'close':return cheer('ooh',.95);
   case 'applause':{
    const c=document.querySelector('#ceremony');
    if(c){const won=/champion/i.test(c.textContent);if(won){emit('fanfare',.75,{cat:'crowd',late:2});cheer('final',1,{delay:.5,late:2});if(typeof contest!=='undefined'&&contest?.view?.winningTeam!==1)window.broadcast?.say?.('champions',9,{lock:true,wait:4})}else cheer('final',.8,{late:2});return}
    return hit('applause',.8*(stadiumOn?.45+.55*ground.size:.7),{cat:'crowd',late:3})
   }
   case 'chant':
    if(!stadiumOn)return emit('songA',.7,{cat:'crowd',len:7,late:4});
    bump=.8;emit('stingStart',.5,{cat:'crowd',late:1.2});cheer('cheer',.9,{delay:1,late:1.5});if(ground.size>=.3)sing(Math.random()<.5?'drums':'songA',1.6,.6);window.broadcast?.intro?.();return;
   case 'call':return hit('call',.62,{cat:'voice',x:m?.selected?.x,late:.3,vary:.03})
  }
  if(find(id))return emit(id,o.gain??.8,o);return hit(id,o.gain??.8,o)
 }
 // The whole ground, or one corner of it.
 function eruption(m){
  const s=ground.size,cfg=window.liveCfg||{},mine=!m||lastGoal===0||shared();
  if(!mine){hush=1;song=null;bump=.2;cheer('awayGoal',.95,{x:field(m).L*.92});cheer('groan',.85,{delay:.22});if(s>=.3)sing('awaySong',5.5,.45);return}
  const last=m&&m.duration-m.time<20&&Math.abs(m.score[0]-m.score[1])<2;hush=0;bump=1.15;
  const k=s<.3?'cheer':'goal';cheer(k,last||cfg.championship?1.1:1,{late:1});if(s<.3)cheer('applause',.8,{delay:.8});
  if(s>.45&&Math.random()<(last?.6:.18))cheer('horn',.42,{delay:1.3});
  if(m&&(cfg.championship||cfg.shootout))emit('stingGoal',.34,{cat:'crowd',delay:.35});
  if(m&&s>=.3)sing(['songB','songA','drums'][Math.floor(Math.random()*3)],6.5,.62)
 }

 // ------------------------------------------------------------------ spoken coaching from the device
 function say(text,force=true){
  if(!profile.voice||!profile.sound||!vol('voice')||!window.speechSynthesis)return;
  if(/ versus /.test(text)&&profile.announcer&&profile.commentary)return;       // the commentators introduce the teams
  const v=speechSynthesis.getVoices().find(v=>v.localService&&/^en/.test(v.lang));if(!v)return;
  if(!force&&speechSynthesis.speaking)return;
  const a=new SpeechSynthesisUtterance(text);a.voice=v;a.volume=vol('voice');a.rate=1.06;if(force)speechSynthesis.cancel();speechSynthesis.speak(a)
 }
 // ------------------------------------------------------------------ match events
 function commentate(type,d={}){
  const m=match();
  if(type==='bounce'){
   if(m&&m.time-lastBounce>.085){
    lastBounce=m.time;const v=d.speed||2,x=d.ball?.x;
    hit(ground.turf==='hard'?'bounceHard':'bounce',Math.min(.75,.1+v*.062),{x,rate:1.12-Math.min(.2,v*.016)});if(ground.wet&&v>2.2)hit('splash',Math.min(.4,.06+v*.035),{x})
   }
   return
  }
  lastEvent={type,d,at:secs()};
  const p=d.player,mine=p&&ours(p.team);
  switch(type){
   case 'goal':lastGoal=shared()?0:d.team;break;
   case 'shot':bump=Math.max(bump,.3);if(m&&Math.random()<.4&&Math.abs(p.x-(p.team?0:field(m).L))<field(m).L*.24)cheer('gasp',.4);if(p&&!p.head&&Math.random()<.5)hit('scuff',.3,{x:p.x});break;
   case 'near':cheer(mine?'ooh':'gasp',1,{delay:.05});if(!mine)cheer('applause',.3,{delay:.7,len:2});bump=Math.max(bump,.4);break;
   case 'completed':case 'intercept':if(p&&(p.gk&&p.hands))break;hit(p?.move==='chest'?'chest':'touch',p===m?.selected?.7:.42,{x:p?.x});break;
   case 'block':bump=Math.max(bump,.2);if(m&&!mine&&Math.random()<.5)cheer('groan',.35);break;
   case 'tackle':if(mine&&Math.random()<.5)cheer('applause',.3,{len:1.8,delay:.1});break;
   case 'skill':if(mine&&Math.random()<.45)cheer(Math.random()<.5?'ooh':'cheer',.4,{delay:.15});break;
   case 'foul':{const v=d.victim;hit('fall',.75,{x:v?.x,delay:.09});hit('crunch',.7,{x:p?.x});if(v&&ours(v.team))cheer('boo',.5,{delay:.3});break}
   case 'restart':{
    const us=d.team!=null&&ours(d.team);
    if(d.kind==='Penalty'){cheer(us?'cheer':'boo',us?.9:.75,{delay:.2});song=null;heartAt=secs()+1.6}
    else if(d.kind==='Corner'&&us&&ground.size>.28&&Math.random()<.7&&m?.wait>1.5)clapNode=emit('slowclap',.6*(.4+.6*ground.size),{cat:'crowd',delay:.5});
    else if(d.kind==='Goal kick'&&us&&Math.random()<.25&&m)hit('coach',.42,{cat:'voice',x:field(m).cx,delay:.8});
    break
   }
   case 'kickoff':if(m?.time<1){penalty=0;hush=0;cheer('cheer',.85,{delay:.25})}break;
   case 'run':if(mine&&Math.random()<.35)hit('call',.4,{cat:'voice',x:p?.x,late:.3});break;
   case 'stoppage':cheer('cheer',.35);break
  }
  window.broadcast?.event?.(type,d)
 }
 window.speakGame=say;window.commentate=(type,d)=>{try{commentate(type,d)}catch(e){console.warn('Commentary skipped',type,e?.message)}};
 window.scVoiceDuck=(seconds,depth=.66)=>{if(!ctx||!G)return;const g=G.crowdTalk.gain,t=ctx.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(depth,t,.07);g.setTargetAtTime(1,t+Math.max(.1,seconds-.05),.35)};

 function replayFilter(on){
  replaying=on;if(!G)return;const t=ctx.currentTime;
  G.crowdLow.frequency.setTargetAtTime(on?780:20000,t,on?.06:.12);G.fieldLow.frequency.setTargetAtTime(on?1500:20000,t,on?.06:.12);
  for(const k in beds)for(const s of beds[k].src||[])s.playbackRate.setTargetAtTime(s.rate*(on?.8:1),t,.12)
 }
 let clock=secs();
 setInterval(()=>{
  const t0=secs(),dt=Math.min(.3,t0-clock);clock=t0;
  if(!profile?.sound||document.hidden||!ctx||!G){if(profile?.commentary&&stadiumOn&&!document.hidden&&match())window.broadcast?.tick?.(match(),.3);return}
  if(!!window.scReplay!==replaying)replayFilter(!!window.scReplay);
  if(!stadiumOn){window.broadcast?.pump?.();for(const k in beds)bed(k,0,.2);if(awaySince&&t0-awaySince>25){awaySince=0;for(const k of [...buffers.keys()])if(find(k)&&find(k)!=='F')buffers.delete(k)}return}
  const m=match();bump*=Math.exp(-dt/2.6);hush*=Math.exp(-dt/6.5);
  if(!m){
   // Training and shoot-outs have no match engine behind them.
   const pens=typeof scene!=='undefined'&&scene==='penalties';threat=pens?.55:0;heat+=((pens?.4:.12)+.6*bump-heat)*(1-Math.exp(-dt/.6));stand(null);window.broadcast?.pump?.();return
  }
  const P=field(m),b=m.ball,me=m.selected||m.owner||m.teams[0][0],t=m.time,moving=m.elapsed!==lastElapsed;lastElapsed=m.elapsed;
  if(m!==lastMatch){lastMatch=m;lastTime=-1;penalty=0;lastBounce=-1;steps.clear();shapeRoom()}
  const roll=Math.hypot(b.vx,b.vy),left=m.duration-t,home=m.possession===0,adv=(home?b.x-P.cx:P.cx-b.x)/P.cx,tight=Math.abs(m.score[0]-m.score[1])<2,late=tight?ease(1-left/Math.max(20,m.duration*.2)):0;
  const want=m.phase==='play'||m.phase==='restart'?ease((adv-.2)/.7)*(1-.3*Math.abs(b.y-P.cy)/P.cy):0;threat+=(want-threat)*(1-Math.exp(-dt/(want>threat?.35:1.1)));
  const cfg=window.liveCfg||{},goal=.14+.46*threat*(ours(m.possession)?1:.72)+.1*clamp01(roll/24)+.17*late+(cfg.championship?.1:0)+.62*bump;
  heat+=(clamp01(goal)-heat)*(1-Math.exp(-dt/(goal>heat?.32:1.9)));
  stand(m);singer(m,t0);
  if(ground.storm&&t0>nextThunder){if(nextThunder)emit('thunder1',.5+.4*Math.random(),{rate:rand(.15),late:1});nextThunder=t0+22+Math.random()*38}
  if(t0>nextCoach){if(nextCoach&&heat<.5)hit('coach',.3+.25*(1-ground.size),{cat:'voice',x:P.cx,late:.4});nextCoach=t0+24+Math.random()*34}
  if(m.phase==='restart'&&m.resetKind==='Penalty'&&t0>heartAt){heartAt=t0+.95;emit('heart',.55)}
  if(clapNode&&m.phase!=='restart'){stop(clapNode,.5);clapNode=null}
  if(!moving||!me){window.broadcast?.tick?.(m,heat);return}
  // Boots. Yours are close, the players around you further off.
  let nearby=0;const run=ground.turf;
  for(const q of [me,...m.players]){
   const d=Math.hypot(q.x-me.x,q.y-me.y),v=Math.hypot(q.vx,q.vy),leg=Math.floor(q.stride/Math.PI),prev=steps.get(q);steps.set(q,leg);
   if(!Number.isFinite(leg)||prev===undefined||leg===prev||v<1||q.out||q.diveT||q.jump>.09||q.slide>.01||q.fall>.01||d>6.5||q!==me&&nearby++>1)continue;
   hit(run,(v>5?.4:.24)*(q===me?1:.42*(1-d/8)),{x:q.x,rate:1.14-.022*v,vary:.07});
   if(ground.wet&&Math.random()<.4)hit('splash',.1,{x:q.x});
   if(run==='hard'&&ground.covered&&v>4.6&&Math.random()<.09)hit('squeak',.32,{x:q.x})
  }
  if(roll>2.7&&b.z<.23&&t-lastRoll>.34&&Math.abs(b.vz)<1&&!m.owner){hit('roll',Math.min(.5,.05+roll*.026),{x:b.x,rate:.8+roll*.018});lastRoll=t}
  const n=Math.ceil(left);
  if(t!==lastTime&&n>0&&n<6&&n!==penalty&&!(m.stoppage&&!m.stoppageDone&&(m.lostTime||0)*.53>.5)){
   penalty=n;
   if(samples['fan-count']&&vol('crowd')){const length=samples['fan-count'].duration,rate=length/5;emit('fan-count',.82,{rate,start:(5-n)*rate,len:rate,cat:'crowd'})}
   else if(profile.commentary&&profile.announcer&&!window.broadcast?.(String(n)))say(String(n),false)
  }
  lastTime=t;window.broadcast?.tick?.(m,heat)
 },70);
 document.addEventListener('visibilitychange',()=>{
  mix();if(document.hidden){lastTime=-1;ctx?.suspend?.().catch(()=>{})}
  else if(profile.sound&&ctx)activate()
 });
 for(const e of ['pointerdown','touchend','click','keydown'])document.addEventListener(e,activate,{capture:true,passive:true});

 // Personal clips live only in a separate per-profile device store.
 const clipNames={chant:['Supporters','During the walkout · up to 8 seconds'],applause:['Applause','After a save · up to 5 seconds'],count:['Final countdown','Count from five to one in 4–6 seconds'],call:['Call for a pass','When you ask for the ball · up to 2 seconds']};
 function dbAction(key,op='get',value){
  return new Promise((ok,no)=>{
   if(!window.indexedDB)return no(Error('No storage'));
   const open=indexedDB.open('sc-stadium-clips',1);
   open.onupgradeneeded=()=>open.result.createObjectStore('clips');
   open.onerror=open.onblocked=()=>no(Error('Storage unavailable'));
   open.onsuccess=()=>{
    const db=open.result;
    try{
     const tx=db.transaction('clips',op==='get'?'readonly':'readwrite'),s=tx.objectStore('clips'),r=op==='put'?s.put(value,key):s[op](key);
     tx.oncomplete=()=>{ok(r.result);db.close()};
     tx.onerror=tx.onabort=()=>{no(Error('Unable to save'));db.close()}
    }catch(e){db.close();no(e)}
   }
  })
 }
 let gen=0,job;
 function loadSlot(){
  const s=matchSaveKey();
  if(slot===s)return job;
  slot=s;const version=++gen;
  for(const item of playing)if(item.id.startsWith('fan-'))stop(item);
  for(const id of family)delete samples['fan-'+id];
  job=Promise.all(family.map(async id=>{
   try{
    const data=await dbAction(s+'-'+id);
    if(!data||data.byteLength>2000000)return;
    const b=await ctx.decodeAudioData(data);
    if(version===gen&&allowed(id,b))samples['fan-'+id]=b
   }catch{}
  }));
  return job
 }
 function allowed(id,b){
  return b.numberOfChannels<=2&&b.duration>=(id==='count'?4:.2)&&b.duration<={count:6.08,call:2.08,chant:8.08,applause:5.08}[id]
 }
 async function fanPanel(){
  try{unlock()}catch{return toast('Audio is unavailable in this browser')}
  const key=matchSaveKey();
  pop('Club sounds','<p id="scReading">Reading this player’s clips…</p>','leaveSounds');
  await loadSlot();if(!document.querySelector('#scReading')||key!==matchSaveKey())return;
  const html=family.map(id=>{
   const b=samples['fan-'+id];
   return `<div class="fanCard"><h3>${clipNames[id][0]}</h3><small>${clipNames[id][1]}</small><small class="mint">${b?'Personal clip · '+b.duration.toFixed(1)+'s':'Game sound'}</small><div class="flex wrap">${B(b?'Replace':'Add clip','addClip:'+id,'file-up','small')}${B('Listen','playClip:'+id,'play','small')}${b?B('Remove','removeClip:'+id,'','small'):''}</div></div>`
  }).join('');
  pop('Club sounds',`<p>Use short recordings from Files. Choose MP3, M4A or WAV under 2 MB. Clips stay on this device for <b>${esc(profiles.names[profiles.current])}</b> and are left out of backups.</p><input type="file" id="scFile" accept="audio/*,.mp3,.m4a,.wav" hidden>${html}<small>Enable the opening ceremony to hear the walkout. Personal countdown clips use Crowd volume.</small>`,'leaveSounds');
  const file=document.querySelector('#scFile');
  file.onchange=async()=>{
   const f=file.files?.[0],id=file.dataset.clip;
   if(!f||!family.includes(id))return;
   file.value='';
   if(!f.size||f.size>2000000||!(/^audio\//.test(f.type)||/\.(mp3|m4a|wav)$/i.test(f.name)))return toast('Choose an audio clip under 2 MB');
   const bytes=await f.arrayBuffer().catch(()=>null);
   if(!bytes)return toast('Choose a file saved on this device');
   const b=await ctx.decodeAudioData(bytes.slice(0)).catch(()=>null);
   if(!b||!allowed(id,b))return toast('Check clip length. '+clipNames[id][1]);
   if(key!==matchSaveKey()||!file.isConnected)return;
   try{await dbAction(key+'-'+id,'put',bytes)}
   catch{return toast('Could not save. Check available space.')}
   if(key!==matchSaveKey())return;
   endPreview();samples['fan-'+id]=b;
   if(file.isConnected){await fanPanel();toast('Clip saved for this player')}
  }
 }
 function endPreview(){stop(preview);preview=null;window.broadcast?.('stop');mix()}
 function playClip(id){
  if(!profile.sound)return toast('Turn on Sound in Settings');
  if(!vol(id==='call'||id==='count'&&!samples['fan-count']?'voice':'crowd'))return toast('Raise the volume in Audio');
  endPreview();activate();
  if((id==='count'||id==='call')&&!samples['fan-'+id]){if(id==='call')sound('call');window.broadcast?.(id==='count'?'countdown':'call');return}
  preview=sound(id);mix();if(!preview)toast('Loading audio. Tap Listen again.')
 }
 Object.assign(handlers,{
  fanPanel,playClip,addClip(id){endPreview();const f=document.querySelector('#scFile');f.dataset.clip=id;f.click()},
  leaveSounds(){endPreview();handlers.audio()},
  removeClip(id){endPreview();pop('Remove recording?',`<p>Switch ${clipNames[id][0]} back to the game sound? Your original file in Files will stay there.</p>${B('Remove from this player','dropClip:'+id,'check','primary')}`,'fanPanel')},
  async dropClip(id){
   const s=matchSaveKey();
   try{await dbAction(s+'-'+id,'delete');if(matchSaveKey()===s){delete samples['fan-'+id];fanPanel()}}
   catch{toast('Could not remove this clip')}
  }
 });
 return {activate,stadium,sound,mix,
  // For tests: what is loaded and what is sounding.
  state:()=>({heat,threat,hush,song:song?.k||null,ground,beds:Object.fromEntries(Object.entries(beds).map(([k,b])=>[k,+b.level.toFixed(3)])),playing:[...playing].map(s=>s.id),decodedMB:[...buffers.values()].reduce((n,j)=>n+(j.done?j.done.length*j.done.numberOfChannels*4/1048576:0),0)})};
})();
// A sound that fails must never stop the game.
const sfx=(id,o)=>{try{return audioGame.sound(id,o)}catch(e){console.warn('Sound skipped',id,e?.message)}};
