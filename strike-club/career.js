/* Manager career. Its transfer budget and team are saved independently of quick play.
   Everything that changes a player for a match (form, fitness, mood) works on a copy: saved ratings never move. */
(()=>{
'use strict';
const H=handlers,S=window.SCSeason,M=window.SCManagers;
const divisions=['Premier League','National League','District League'];
const sponsors=[
 {name:'Tempo Boots',pay:3,goal:'Win the match',check:(x,y,win)=>win},
 {name:'Harbor Sports',pay:2,goal:'Score a goal',check:x=>x>0},
 {name:'Pine Athletics',pay:4,goal:'Keep a clean sheet',check:(x,y)=>y===0}
];
const clampTo=(v,a,b)=>Math.max(a,Math.min(b,v)),plural=(n,w)=>n+' '+w+(n===1?'':'s');
let recruiting=null,seasonTab='mine',pressReply='';
/* ---------- state ---------- */
// New in version 5. Older careers get these the first time they are opened.
const extras=()=>({fit:{},form:{},mood:{},hurt:{},since:{},at:{},from:{},tally:{},wear:{},bench:{},results:[],fans:55,board:60,physio:0,academy:0,games:0,streak:0,heat:0,nemesis:null,press:null,bid:null,race:null,report:null,prospects:[],goals:null,awards:null});
function tune(c){
 if(c.build===5)return c;
 c.build=5;
 for(const [k,v] of Object.entries(extras()))if(c[k]===undefined||c[k]===null&&v!==null)c[k]=v;
 for(const k of ['rivalries','youth','logs'])c[k]??={};
 for(const k of ['scouted','news','rotate-ccw','legends','honors','trophies','retired'])c[k]??=[];
 // An old career is in mid season. Count what its fixtures already tell us.
 for(const r of c.league.rounds)for(const [a,b,x,y] of r.results)if(a===-1||b===-1){
  const gf=a===-1?x:y,ga=a===-1?y:x;c.games++;c.streak=gf>ga?Math.max(1,c.streak+1):gf<ga?Math.min(-1,c.streak-1):0
 }
 for(const id of ids(c))c.since[id]??=-9;
 c.goals??=c.league.done?[]:objectives(c);
 if(!c.prospects.length)intake(c);
 return c
}
const career=()=>profile.career?tune(profile.career):null;
const ids=(c=career())=>c?[...c.xi,...c.reserves]:[];
const cash=c=>'<span class="wallet">'+ico('coins',20)+' '+c.funds+' cr</span>';
const current=c=>c.cup||c.league;
const story=(c,text)=>{c.news.unshift({season:c.year,text});c.news.length=Math.min(40,c.news.length)};
const pName=id=>esc(person(id).name),last=id=>person(id).name.split(' ').at(-1);
const active=(c,id)=>c.xi.includes(id);
const rec=(c,id)=>c.rivalries[id]??={w:0,d:0,l:0,gf:0,ga:0};
function person(id){
 const c=profile.career,base=playerData(id),rookie=c?.youth?.[id],wear=c?.wear?.[id]||0;
 if(!c)return base;
 if(!rookie&&!wear)return {...base,age:base.age+c.year-1};
 const p={...base,...rookie};
 const boost=rookie?Math.max(0,Math.floor(((profile.training[id]?.xp||0)-rookie.xp)/60)):0;
 const diff=(rookie?Math.min(p.potential,p.ovr+boost):p.ovr)-wear-base.ovr;
 p.age=rookie?rookie.age+c.year-rookie.year:base.age+c.year-1;p.ovr=capStat(base.ovr+diff);
 for(const k in allStats)p[k]=capStat(base[k]+diff);
 return p
}
window.careerPlayerData=person;window.careerIds=ids;
/* ---------- condition ---------- */
const fit=(c,id)=>Math.round(c.fit[id]??100),mood=(c,id)=>Math.round(c.mood[id]??65);
const average5=a=>a.reduce((n,v)=>n+v,0)/a.length;
function formOf(c,id){const a=c.form[id]||[];if(a.length<2)return 0;const v=average5(a);return v>=7.9?2:v>=7.2?1:v<5.9?-1:0}
// The whole effect on a match rating, in points. Small on purpose, and always shown to the player.
function effect(id){
 const c=career(),why=[],f=fit(c,id),m=mood(c,id),form=formOf(c,id);let d=form;
 if(form)why.push(form>1?'On fire':form>0?'In form':'Out of form');
 const tired=f>=72?0:f>=58?-1:f>=45?-2:-3;if(tired){d+=tired;why.push(tired<-1?'Very tired':'Tired')}
 if(m>=80){d++;why.push('Happy')}else if(m<=30){d--;why.push('Unhappy')}
 return {d:clampTo(d,-4,3),why}
}
function ready(id){
 const c=career(),p=person(id),{d}=effect(id),f=fit(c,id);
 if(d){p.ovr=capStat(p.ovr+d);for(const k in allStats)p[k]=capStat(p[k]+d)}
 p.staminaRating=capStat(p.staminaRating*(.74+.26*f/100));
 return p
}
const price=id=>{const p=person(id);return Math.max(3,valuation(p.ovr)+(p.age<=20?2:p.age>=33?-2:0))};
// An academy player who has hardly played is not a money machine.
const resale=id=>{const c=career(),y=c.youth[id],raw=Math.max(2,Math.floor(price(id)*.72));return y&&(c.logs[id]?.games||0)<5&&!c.paid?.[id]?Math.min(2,raw):raw};
const total=c=>ids(c).reduce((n,id)=>n+price(id),0);
const wages=c=>Math.round(total(c)/15);
const player=(id,action,text,end)=>playerLine(person(id),action,text,end||'');
const taken=(c,id)=>c.at[id]&&c.at[id].until>=c.year;
const transfers=c=>pool.filter(p=>!c.xi.includes(p.id)&&!c.reserves.includes(p.id)&&!c.retired.includes(p.id)&&!c.prospects.includes(p.id)&&!taken(c,p.id)).map(p=>p.id);
// Which club a listed player comes from. Half of them play in your own division, so deals are personal.
const seller=(c,id)=>c.at[id]?.club??(seedValue(id,c.division+3)%2?c.league.clubs.filter(v=>v>=0)[seedValue(id,11)%5]:seedValue(id,5)%rivals.length);
const freeAgent=id=>person(id).ovr<=66;
function windowState(c){
 if(c.league.done)return {open:true,text:'Open until the new season'};
 const i=c.league.index;
 if(i<=3)return {open:true,text:i===3?'Closes after the next match':'Closes in '+(4-i)+' matches'};
 if(i===4)return {open:false,text:'Opens after the next match'};
 if(i<=6)return {open:true,text:i===6?'Closes after the next match':'Closes in 2 matches'};
 return {open:false,text:'Opens at the end of the season'}
}
/* ---------- who walks out ---------- */
// Somebody always can: a fit reserve, then an academy player, then a free agent for the day.
function standIn(c,role,used){
 const pick=list=>list.filter(id=>!used.includes(id)&&!c.hurt[id]&&person(id).role===role);
 return pick(c.prospects).sort((a,b)=>person(b).ovr-person(a).ovr)[0]??pick(transfers(c)).filter(id=>id<144).sort((a,b)=>person(a).ovr-person(b).ovr)[0]??pool.find(p=>p.role===role&&!used.includes(p.id)).id
}
function lineup(c){
 const used=c.xi.filter(id=>!c.hurt[id]),cover=[];
 const xi=formationRoles(c.shape).map((role,i)=>{
  const id=c.xi[i];if(!c.hurt[id])return id;
  const sub=c.reserves.filter(r=>!c.hurt[r]&&!used.includes(r)&&person(r).role===role).sort((a,b)=>ready(b).ovr-ready(a).ovr)[0]??standIn(c,role,used);
  used.push(sub);cover.push({out:id,in:sub,guest:!ids(c).includes(sub)});return sub
 });
 return {xi,cover}
}
function reshape(c,form,all=ids(c)){
 const rank=id=>ready(id).ovr-(c.hurt[id]?200:0),group=all.slice(),next=[];
 for(const role of formationRoles(form)){
  const best=group.filter(id=>person(id).role===role).sort((a,b)=>rank(b)-rank(a))[0];if(best===undefined)return false;
  next.push(best);group.splice(group.indexOf(best),1)
 }
 c.shape=form;c.xi=next;c.reserves=group;
 if(!next.includes(c.captain))c.captain=next[3];return true
}
/* ---------- season set-up ---------- */
const aims={
 rank:{pay:8,icon:'trophy',text:g=>g.n===1?'Win the league':'Finish in the top '+g.n},
 derby:{pay:4,icon:'flag',text:()=>'Win a derby match'},
 goals:{pay:5,icon:'goal',text:g=>'Score '+g.n+' league goals'},
 clean:{pay:5,icon:'shield-check',text:g=>'Keep '+plural(g.n,'clean sheet')},
 youth:{pay:5,icon:'sparkles',text:g=>'Play an under-21 in '+plural(g.n,'match').replace('matchs','matches')},
 home:{pay:4,icon:'home',text:g=>'Win '+g.n+' home '+(g.n===1?'match':'matches')},
 squad:{pay:4,icon:'users',text:g=>'Use '+g.n+' different players'},
 nemesis:{pay:5,icon:'flame',text:g=>'Beat '+M.get(g.id).name}
};
function objectives(c){
 const left=10-c.league.index,part=n=>Math.max(1,Math.ceil(n*left/10));
 const list=[{k:'rank',n:c.division?2:c.reputation>90?1:c.reputation>45?2:3,v:0}];
 const rest=[{k:'goals',n:part([14,13,12][c.division]),v:0},{k:'clean',n:part(3),v:0},{k:'home',n:part(3),v:0},{k:'derby',n:1,v:0},{k:'youth',n:part(5),v:0},{k:'squad',n:8,v:0}].filter(g=>left>5||!['derby','home'].includes(g.k));
 if(c.nemesis!=null&&c.league.clubs.includes(c.nemesis)&&left>5)list.push({k:'nemesis',n:1,v:0,id:c.nemesis});
 for(let i=0;list.length<4&&rest.length;i++)list.push(rest.splice(seedValue(c.year*13+c.reputation+i,3)%rest.length,1)[0]);
 return list
}
// Two or three new teenagers each season. They wait in the academy, grow after every match and cost nothing to call up.
function intake(c){
 const count=2+(c.academy>1?1:0),young=transfers(c).filter(id=>id>35&&id<144&&!c.youth[id]&&!pool[id].beard&&person(id).ovr<80);
 const roles=['FW','MF','DF','GK'];
 for(let i=0;i<count;i++){
  const role=roles[(c.year+i+(seedValue(c.year,9)%3))%(i===2?4:3)],list=young.filter(id=>person(id).role===role&&!c.prospects.includes(id));
  const id=list[seedValue(c.year*7+i,17)%Math.max(1,list.length)];if(id===undefined)continue;
  graduate(c,id);const y=c.youth[id];
  y.age=16+seedValue(id,c.year)%2;y.ovr=55+c.academy*2+seedValue(id,c.year+5)%8;y.potential=Math.min(97,y.ovr+20+c.academy*2+seedValue(id,c.year+8)%12);y.start=y.ovr;
  c.prospects.push(id)
 }
 // The academy has room for five. The oldest makes space.
 while(c.prospects.length>5)c.prospects.shift()
}
function schedule(c){
 const base=c.division*7,clubs=Array.from({length:5},(_,i)=>(base+i)%rivals.length);
 let follows=false;
 if(c.nemesis!=null&&!clubs.includes(c.nemesis)){clubs[4]=c.nemesis;follows=true}
 c.derby=clubs[0];c.league=S.create({name:divisions[c.division],clubs,format:'league',kind:'career',level:profile.level});c.cup=null;
 c.sponsor=-1;c.tab='home';c.scouted=[];c.offer=null;
 if(c.build===5){
  c.tally={};c.fit={};c.hurt={};c.bench={};c.bid=c.race=null;c.awards=null;c.goals=objectives(c);
  for(const id in c.form)c.form[id]=c.form[id].slice(-2);
  for(const id in c.at)if(c.at[id].until<c.year-1)delete c.at[id]
 }
 story(c,profile.name+' opens season '+c.year+' in the '+divisions[c.division]+'. Watch for the derby against '+rivals[c.derby].name+'.');
 if(follows)story(c,M.get(c.nemesis).name+' and '+rivals[c.nemesis].name+' are in your league again. This is not over.')
}
/* ---------- a new career ---------- */
function draftCareer(){
 scene='career';recruiting=null;
 const m=M.get(14);
 section('Manager career','<div class="mcStart"><section class="mcWelcome">'+artCell('sunset')+'<div><div class="kicker">Season 1 · District League</div><h2>Your club.<br>Your story.</h2><p>Sign six players, climb three divisions and win the World Club Cup. Rival managers will remember every match.</p></div>'+M.portrait(m.id)+'</section>'+
 grid(panel('<div class="mcFields"><label class="fieldlabel">Club name<input id="mcName" maxlength="22" value="'+esc(profile.name)+'"></label><label class="fieldlabel">Hometown<input id="mcTown" maxlength="24" placeholder="Where are you from?" value="'+esc(profile.hometown||'')+'"></label>'+pick('Starting money','mcCredit',[[64,'64 credits · Challenge'],[82,'82 credits · Standard'],[105,'105 credits · Extra help']],82)+pick('Playing style','mcStyle',[['balanced','Balanced'],['attack','Attacking'],['defend','Defensive']],'balanced')+'</div><div class="mcRoad">'+roadmap(2)+'</div>')+panel('<div id="mcOffer"></div>'+B('Sign starting six','mcOpen','check','primary xl')),'two mcTwo')+'</div>');
 bindPick({mcCredit:0,mcStyle:''},showOffer);showOffer()
}
const roadmap=(d,cup)=>['District League','National League','Premier League','World Club Cup'].map((n,i)=>{const at=cup?3:2-d;return '<span class="'+(i<at?'done':i===at?'here':'')+'"><i>'+(i<at?ico('check',14):i===3?ico('trophy',14):i+1)+'</i>'+n+'</span>'}).join('');
function opening(){
 const budget=Number($('#mcCredit').value),style=$('#mcStyle').value;
 if(!recruiting||recruiting.style!==style||recruiting.budget!==budget){
  const youth=pool.filter(p=>p.id<144&&p.age<32);
  recruiting={budget,style,xi:draftPlan(roles,budget-18,style,[],youth)}
 }
 return recruiting
}
function showOffer(){
 const {xi,budget}=opening();
 $('#mcOffer').innerHTML='<div class="row"><h3>First contracts</h3><span class="mint">'+cost(xi)+' cr</span></div><small>Tap a player to choose someone else.</small>'+
 xi.map((id,i)=>playerLine(playerData(id),'mcFirst:'+i,pool[id].position+' · '+pool[id].trait,'<b>'+pool[id].price+' cr</b>')).join('')+'<small>'+(budget-cost(xi))+' credits left for substitutes.</small>'
}
function chooseContract(i){
 const {xi,budget}=opening(),old=pool[xi[i]],free=budget-cost(xi)+old.price;
 const choices=pool.filter(p=>p.id<144&&!xi.includes(p.id)&&p.role===old.role&&p.price<=free).sort((a,b)=>b.ovr-a.ovr);
 pop('Sign a '+roleName[old.role].toLowerCase(),'<p>Replace '+esc(old.name)+' · '+free+' credits to spend</p><div>'+
 (choices.map(p=>playerLine(playerData(p.id),'mcContract:'+i+'-'+p.id,p.position+' · '+p.age+' years','<b>'+p.price+' cr</b>')).join('')||'<p>No one fits the budget in this position.</p>')+'</div>')
}
function contract(arg){
 const [i,id]=arg.split('-').map(Number),{xi,budget}=opening();
 if(pool[id]?.role===pool[xi[i]]?.role&&!xi.includes(id)&&cost(xi)-pool[xi[i]].price+pool[id].price<=budget)xi[i]=id;
 closePop();showOffer()
}
function start(){
 if(career())return home();
 const {xi,budget}=opening();if(!xi)return toast('Try a different opening budget.');
 profile.name=$('#mcName').value.trim()||profile.name;profile.hometown=$('#mcTown').value.trim()||'City';
 const c=profile.career={year:1,division:2,xi,reserves:[],shape:'2-1-2',captain:xi[3],funds:budget-cost(xi),reputation:0,news:[],history:[],retired:[],legends:[],youth:{},honors:[],trophies:[],manager:false,scouts:[],logs:{},rosterFilter:'all',sort:'price'};
 schedule(c);career();save();home();sponsorship()
}
function sponsorship(){
 const c=career();if(c.sponsor>=0)return home();
 pop('Choose a sponsor','<p class="dim">They pay you after every match where you meet their goal.</p>'+sponsors.map((s,j)=>'<button class="comp-call" data-go="mcSponsor:'+j+'"><span><b>'+s.name+'</b><small>'+s.goal+'</small></span><b class="mint">+'+s.pay+' cr</b></button>').join(''))
}
/* ---------- what is at stake ---------- */
function stakes(c,d,next){
 if(next.round.ko)return next.championship?['final','Win and the '+d.name+' is yours!']:['cup','Win or go home.'];
 if(d.format==='groups')return ['cup','The top two reach the semifinals.'];
 const rem=d.rounds.length-d.index,t=S.standings(d),pos=1+t.findIndex(r=>r.id===-1),mine=t[pos-1].pts,rest=t.filter(r=>r.id!==-1);
 const can=rest.filter(r=>r.pts+3*rem>=mine+3).length;
 if(!can)return ['title','Win and you are champions!'];
 if(c.division&&can===1&&pos<=3)return ['promotion','Win and you are promoted!'];
 if(pos===1&&rem<=4)return ['title','You are top. Stay there.'];
 if(pos>1&&d.index>1&&rest[0].pts-mine<=2)return ['title','Win and you could go top.'];
 if(c.division&&pos<=4&&rem<=4)return ['promotion','The top two go up.'];
 if(c.division<2&&pos>=4&&rem<=4)return ['survival','You need points to stay up.'];
 return [null,c.division?'The top two go up.':'The top two play the World Club Cup.']
}
const outcome=(gf,ga,won)=>gf>ga||won?'W':gf<ga||won===false?'L':'D';
// Last five league and cup results of any club, newest last.
function guide(c,id){
 const out=[];
 for(const d of [c.league,c.cup])for(const r of d?.rounds||[])for(const [a,b,x,y,w] of r.results)if(a===id||b===id)out.push(x===y&&!r.ko?'D':(w===id||(a===id?x>y:y>x))?'W':'L');
 return out.slice(-5)
}
const chips=a=>'<span class="mcChips">'+(a.map(r=>'<i class="r'+r+'">'+r+'</i>').join('')||'<em>First match</em>')+'</span>';
const strength=(c,id)=>seedValue(id,7)%5-2+(id===c.nemesis?1:0);
// The better known you are, the stronger the team they send out.
const fame=c=>clampTo(Math.floor(c.reputation/22),0,8);
function opposition(c,next){
 const boost=c.cup?6+Math.round(strength(c,next.id)/2):[5,1,-3][c.division]+strength(c,next.id)+fame(c);
 const team=opponentTeam(next.id,gameLevel(profile.level),formationRoles(c.shape),boost);
 // Players who left you for this club, or were signed ahead of you, really turn out for it.
 let n=0;
 for(const key in c.at){
  const id=+key;if(c.at[key].club!==next.id||!taken(c,id)||n>1)continue;
  const q=person(id),i=team.findIndex(p=>p.role===q.role&&!p.known);if(i<0)continue;
  const ovr=Math.min(q.ovr,team[i].ovr+5),k=ovr-q.ovr,p={...q,id:team[i].id,face:id,known:true,ovr,captain:team[i].captain};
  for(const s in allStats)p[s]=capStat(q[s]+k);
  team[i]=p;n++
 }
 return numberTeam(team)
}
function memory(c,id){
 const r=c.rivalries[id]||{},mine=new Set(ids(c));
 const bought=Object.keys(c.from).map(Number).find(p=>c.from[p]===id&&mine.has(p)),sold=Object.keys(c.at).map(Number).find(p=>c.at[p].club===id&&c.at[p].sold&&taken(c,p));
 return {r,bought,sold}
}
function speech(c,next){
 const {r,bought,sold}=memory(c,next.id),salt=c.year*3+(r.w||0)+(r.d||0)*2+(r.l||0);
 const [stake]=stakes(c,current(c),next);
 return M.before(next.id,r,{salt,bought:bought!=null&&active(c,bought)&&salt%2?person(bought).name:'',sold:sold!=null&&salt%2===0?person(sold).name:'',nemesis:c.nemesis===next.id,derby:next.id===c.derby,big:['final','title','promotion'].includes(stake),streak:c.streak})
}
/* ---------- home ---------- */
const moodWord=v=>v>=80?'Buzzing':v>=68?'Happy':v>=45?'Okay':v>=25?'Grumbling':'Upset';
const miniTable=(c,d)=>{
 const table=d.groups&&d.format==='groups'?S.standings(d,d.groups.find(g=>g.includes(-1))):S.standings(c.league);
 return '<ol class="mcMini">'+table.map((r,i)=>'<li class="'+(r.id===-1?'mine ':'')+(i<2?'up ':c.division<2&&i>3&&d===c.league?'down ':'')+'"><i>'+(i+1)+'</i>'+S.crest(r.id,22)+'<b>'+esc(S.label(r.id))+'</b><span>'+r.p+'</span><strong>'+r.pts+'</strong></li>').join('')+'</ol>'
};
function heroCard(c){
 const d=current(c),next=S.fixture(d);
 if(!next){
  const win=d.champion===-1,h=c.history[0];
  return '<section class="mcHero done"><div class="mcHeroText"><div class="kicker">'+esc(d.name)+' · Season '+c.year+'</div><h2>'+(win?'Champions!':esc(S.label(d.champion))+' win it')+'</h2><p>'+esc(h?.summary||'')+(h?' · You finished #'+h.rank:'')+'</p><div class="flex">'+(c.awards?B('Awards night','mcAwards','award','primary xl'):'')+B('Next season','mcNext','chevron-right',(c.awards?'trans':'primary')+' xl')+'</div></div><span class="mcCup">'+ico('trophy',120)+'</span></section>'
 }
 const id=next.id,m=M.get(id),[stake,text]=stakes(c,d,next),derby=id===c.derby;
 const flag=c.nemesis===id?'<span class="mcFlag hot">'+ico('flame',15)+' Nemesis</span>':derby?'<span class="mcFlag">'+ico('flag',15)+' Derby</span>':stake?'<span class="mcFlag gold">'+ico('trophy',15)+' '+({title:'Title race',promotion:'Promotion race',survival:'Fight to stay up',final:'The final',cup:'Cup match'})[stake]+'</span>':'';
 return '<section class="mcHero" style="--club:'+rivals[id].primary+'"><div class="mcHeroText"><div class="kicker">'+esc(next.round.name)+' · '+(next.round.ko?esc(d.name):next.home?'Home':'Away')+' '+flag+'</div><h2>'+esc(rivals[id].name)+'</h2><p>'+(derby&&!stake?'It’s derby day! A win pays 3 extra credits.':text)+'</p>'+chips(guide(c,id))+'<div class="flex">'+B('Match day','mcDay','play','primary xl playicon')+'</div></div>'+M.portrait(id)+'<div class="mcName"><b>'+esc(m.name)+'</b><small>'+M.mood(id)+'</small></div></section>'
}
function notices(c){
 const out=[],w=windowState(c),card=(icon,title,text,btn,cls='')=>'<article class="mcNote '+cls+'"><span>'+(icon.startsWith('<')?icon:ico(icon,26))+'</span><div><b>'+title+'</b><p>'+text+'</p></div><div class="flex">'+btn+'</div></article>';
 if(c.sponsor<0&&!current(c).done)out.push(card('coins','Pick a sponsor','Get paid after every match.',B('Choose','mcSponsors','','small primary')));
 if(c.press)out.push(card('radio','The press want a word',esc(pressText(c).q),B('Answer','mcPress','','small primary')));
 if(c.bid&&ids(c).includes(c.bid.id)){const id=c.bid.id;out.push(card(M.portrait(c.bid.club),esc(rivals[c.bid.club].name)+' want '+esc(last(id)),esc(M.get(c.bid.club).name)+' offers '+c.bid.fee+' credits.',B('Reply','mcBidder','','small primary'),'who'))}
 if(c.race&&transfers(c).includes(c.race.id)){const id=c.race.id;out.push(card(M.portrait(c.race.club),esc(M.get(c.race.club).name)+' wants '+esc(person(id).name)+' too','Sign him before the next match, or he may go there.',B('View','mcBid:'+id,'','small primary'),'who'))}
 if(c.offer&&ids(c).includes(c.offer.out)&&transfers(c).includes(c.offer.add)){const t=c.offer;out.push(card(M.portrait(t.club),'Swap offer from '+esc(rivals[t.club].name),'Your '+esc(last(t.out))+' ('+person(t.out).ovr+') for '+esc(last(t.add))+' ('+person(t.add).ovr+')'+(t.bonus>0?' and '+t.bonus+' cr.':t.bonus<0?'. You add '+-t.bonus+' cr.':'.'),B('Yes','mcTrade:1','','small primary')+B('No','mcTrade:0','','small'),'who'))}
 const hurt=c.xi.filter(id=>c.hurt[id]);
 if(hurt.length)out.push(card('hand-heart',esc(last(hurt[0]))+' can’t play','Back in '+plural(c.hurt[hurt[0]].n,'match').replace('matchs','matches')+'. Pick your best team.',B('Best lineup','mcBest:home','','small primary')));
 else{const worn=c.xi.filter(id=>fit(c,id)<64);if(worn.length>1&&c.reserves.length)out.push(card('gauge',worn.length+' starters are tired','A rest brings their energy back.',B('Best lineup','mcBest:home','','small primary')))}
 const kid=c.prospects.map(id=>[id,person(id)]).filter(([,p])=>p.ovr>=65).sort((a,b)=>b[1].ovr-a[1].ovr)[0];
 if(kid&&c.reserves.length<10&&!c.youth[kid[0]].told)out.push(card(face(kid[0]),esc(kid[1].name)+' is ready','Your '+kid[1].age+'-year-old '+roleName[kid[1].role].toLowerCase()+' has grown to '+kid[1].ovr+'.',B('Academy','mcYouth','','small primary'),'who'));
 if(w.open&&c.funds>=20&&ids(c).length<8&&out.length<2)out.push(card('users','You need more players','A bench lets tired players rest. The transfer window is open.',B('Transfers','mcMarket','','small primary')));
 return out.length?'<div class="mcNotes">'+out.slice(0,3).join('')+'</div>':''
}
function home(){
 const c=career();if(!c)return draftCareer();
 scene='career';const d=current(c),table=S.standings(c.league),pos=1+table.findIndex(r=>r.id===-1),w=windowState(c);
 const done=c.goals.filter(g=>g.done).length,tired=ids(c).filter(id=>fit(c,id)<64).length,out=ids(c).filter(id=>c.hurt[id]).length;
 const tile=(a,n,icon,sub,cls='')=>'<button class="mcTile '+cls+'" data-go="'+a+'">'+ico(icon,26)+'<span><b>'+n+'</b><small>'+sub+'</small></span></button>';
 section(esc(profile.name),'<div class="mcTop">'+heroCard(c)+'<section class="panel mcSide"><div class="row"><span class="tag">'+(d===c.league?divisions[c.division]:esc(d.name))+'</span><small>Season '+c.year+'</small></div>'+miniTable(c,d)+'</section></div>'+notices(c)+
 '<div class="mcTiles">'+tile('mcSquad','Squad','users',ids(c).length+' players'+(out?' · '+out+' out':tired?' · '+tired+' tired':''))+tile('mcMarket','Transfers','hand-coins',w.open?'Window open':'Window closed',w.open?'on':'')+tile('mcYouth','Academy','sparkles',plural(c.prospects.length,'young star'))+tile('mcSeason','Season','calendar-days','Fixtures, table, scorers')+tile('mcRivals','Rivals','flame',c.nemesis!=null?'Nemesis: '+esc(M.get(c.nemesis).name.split(' ').at(-1)):'They remember you')+tile('mcClub','Club','shield-check',done+' of '+c.goals.length+' goals met')+'</div>'+
 '<div class="mcFoot"><button class="mcMeter" data-go="mcClub"><span>'+ico('hand-metal',18)+' Fans</span>'+meter(c.fans)+'<b>'+moodWord(c.fans)+'</b></button><button class="mcMeter" data-go="mcClub"><span>'+ico('badge-check',18)+' Board</span>'+meter(c.board)+'<b>'+moodWord(c.board)+'</b></button><button class="mcMeter news" data-go="mcNews"><span>'+ico('radio',18)+' News</span><em>'+esc(c.news[0]?.text||'')+'</em></button></div>','home',cash(c),'mcHome')
}
function subpage(title,content,back='career',cls=''){section(title,content,back,cash(career()),cls)}
/* ---------- match day ---------- */
const bar=(v,cls='')=>'<span class="mcBar '+(v<50?'low':v<72?'mid':'')+' '+cls+'"><i style="width:'+v+'%"></i></span>';
const arrow=id=>{const {d}=effect(id);return d>0?'<em class="mcUp">▲'+d+'</em>':d<0?'<em class="mcDown">▼'+-d+'</em>':'<em></em>'};
function battle(mine,theirs){
 // The closest attacker against defender duel, either way round.
 let best=null;
 const pair=(a,b,home)=>{for(const p of a.filter(p=>p.role==='FW'))for(const q of b.filter(q=>q.role==='DF')){const gap=Math.abs(p.ovr-q.ovr)-(p.ovr+q.ovr)/60;if(!best||gap<best.gap)best={gap,a:home?p:q,b:home?q:p,home}}};
 pair(mine,theirs,true);pair(theirs,mine,false);
 if(!best)return null;
 const n=p=>p.name.split(' ').at(-1),me=best.a,them=best.b;
 // Always from your side of the ball.
 return {...best,text:best.home?me.pace-them.pace>5?n(me)+' is faster. Run at '+n(them)+'!':me.shot>them.def?n(me)+' can beat him. Get close and shoot.':n(them)+' is strong. Pass around him.':them.pace-me.pace>5?n(them)+' is quick. Don’t dive in.':n(me)+' can handle him. Stay close.'}
}
function matchDay(){
 const c=career(),d=c&&current(c),next=S.fixture(d);if(!next)return home();
 scene='career';
 const id=next.id,m=M.get(id),plan=M.plan(id),{xi,cover}=lineup(c),mine=xi.map(i=>({...ready(i),face:i})),theirs=opposition(c,next),[,text]=stakes(c,d,next),r=c.rivalries[id];
 const avg=a=>Math.round(a.reduce((n,p)=>n+p.ovr,0)/a.length),b=battle(mine,theirs),table=S.standings(c.league),place=v=>{const i=table.findIndex(t=>t.id===v);return i<0?'':'#'+(i+1)};
 const best=bestCheck(c),used=plan.beat===profile.tactics;
 const news=[...cover.map(v=>'<li class="bad">'+ico('hand-heart',17)+esc(last(v.out))+' is out. '+esc(person(v.in).name)+' starts'+(v.guest?' as a stand-in':'')+'.</li>')];
 const hot=xi.filter(i=>formOf(c,i)>0).sort((a,b)=>formOf(c,b)-formOf(c,a))[0],worn=xi.filter(i=>fit(c,i)<64);
 if(hot!=null)news.push('<li class="good">'+ico('flame',17)+esc(last(hot))+' is '+(formOf(c,hot)>1?'on fire':'in good form')+'.</li>');
 if(worn.length)news.push('<li class="warn">'+ico('gauge',17)+esc(worn.slice(0,2).map(last).join(' and '))+(worn.length>1?' need':' needs')+' a rest.</li>');
 const known=theirs.find(p=>p.known);if(known)news.push('<li class="warn">'+ico('users',17)+esc(known.name)+' plays for them now.</li>');
 if(!news.length)news.push('<li class="good">'+ico('check',17)+'Everyone is fit and ready.</li>');
 const line=(p,i)=>'<button class="mcRow" data-go="mcRoster:'+xi[i]+'" '+(ids(c).includes(xi[i])?'':'disabled')+'>'+face(p.face)+'<span class="grow"><b>'+esc(p.name)+(xi[i]===c.captain?' <u>C</u>':'')+'</b><small>'+p.position+'</small></span>'+bar(fit(c,xi[i]))+arrow(xi[i])+'<strong>'+p.ovr+'</strong></button>';
 const h2h=r?'<div class="mcH2h"><span><b>'+r.w+'</b>You</span><span><b>'+r.d+'</b>Draws</span><span><b>'+r.l+'</b>Them</span></div>':'<div class="mcH2h new"><span>First meeting</span></div>';
 section('Match day','<div class="mcVersus" style="--club:'+rivals[id].primary+';--mine:'+profile.kit.primary+'"><div>'+S.crest(-1,64)+'<h2>'+esc(profile.name)+'</h2><small>'+place(-1)+' · '+avg(mine)+' OVR</small>'+chips(guide(c,-1))+'</div><div class="mid"><span>'+esc(next.round.name)+'</span><b>'+(next.round.ko?'Knockout':next.home?'Home':'Away')+'</b><p>'+(id===c.derby?'Derby day! ':'')+text+'</p></div><div>'+S.crest(id,64)+'<h2>'+esc(rivals[id].name)+'</h2><small>'+(place(id)?place(id)+' · ':'')+avg(theirs)+' OVR</small>'+chips(guide(c,id))+'</div></div>'+
 '<div class="mcDay"><section class="panel mcTalk">'+M.portrait(id)+'<div class="mcSay"><div class="row"><div><b>'+esc(m.name)+'</b><small>'+M.mood(id)+(c.nemesis===id?' · Your nemesis':'')+'</small></div>'+h2h+'</div><blockquote>'+esc(speech(c,next))+'</blockquote></div></section>'+
 '<section class="panel mcTeam"><div class="row"><h3>Your six</h3>'+(best?B('Best lineup','mcBest:day','zap','small primary'):'<span class="mint flex">'+ico('check',17)+' Best lineup</span>')+'</div>'+mine.map(line).join('')+'<ul class="mcNews">'+news.slice(0,3).join('')+'</ul></section>'+
 '<section class="panel mcPlan"><div><span class="tag">Their plan · '+plan.name+'</span><p>'+plan.see+' '+plan.tip+'</p>'+(used?'<span class="mint flex">'+ico('check',17)+' You are set to '+titlecase(profile.tactics)+'</span>':B('Play '+titlecase(plan.beat),'mcUse:'+plan.beat,'flag','small'))+'</div>'+(b?'<div class="mcBattle"><span class="tag">Key battle</span><div>'+[b.a,b.b].map((p,i)=>'<span class="'+(i?'away':'')+'">'+face(p.face??p.id%150)+'<b>'+esc(p.name.split(' ').at(-1))+'</b><strong>'+p.ovr+'</strong></span>').join('<em>v</em>')+'</div><small>'+esc(b.text)+'</small></div>':'')+'</section></div>'+
 '<div class="mcGo">'+choice('Watch as coach','mcWatch:day',c.manager)+'<span class="dim">'+levels[gameLevel(profile.level)]+' · '+profile.duration/60+' min · '+c.shape+'</span>'+B(c.manager?'Watch match':'Kick off','mcPlay','play','primary xl playicon')+'</div>','career',cash(c),'mcDayPage')
}
// True when a better six is sitting on the bench.
function bestCheck(c){
 const copy={...c,xi:c.xi.slice(),reserves:c.reserves.slice()};if(!reshape(copy,c.shape))return false;
 const sum=a=>a.reduce((n,id)=>n+(c.hurt[id]?0:ready(id).ovr),0);
 return sum(copy.xi)>sum(c.xi)
}
function fixture(){
 const c=career(),d=c&&current(c),next=S.fixture(d);if(!next)return;
 const {xi}=lineup(c),home=numberTeam(xi.map(id=>({...ready(id),captain:id===c.captain}))),out=xi.concat(c.xi);
 if(!home.some(p=>p.captain))home[3].captain=true;
 const reserve=c.reserves.filter(id=>!out.includes(id)&&!c.hurt[id]).map(id=>({...ready(id),captain:false}));
 const m=M.get(next.id),[stake,text]=stakes(c,d,next),r=c.rivalries[next.id];
 window.playFixture({mode:'career',id:next.id,label:d.name+' · '+next.round.name,formation:c.shape,awayFormation:c.shape,home,away:opposition(c,next),bench:[reserve,[]],venue:next.championship?3:next.home?12:next.id%12,shootout:next.round.ko,championship:next.championship,manager:c.manager,difficulty:gameLevel(profile.level),competitionKey:d.key,fixtureIndex:d.index,tactics:[profile.tactics,m.style],
  derby:next.id===c.derby,stakes:stake,stakesText:text,form:guide(c,-1),rivalManager:{name:m.name,mood:M.mood(next.id),style:m.style,nemesis:c.nemesis===next.id,w:r?.w||0,d:r?.d||0,l:r?.l||0}})
}
/* ---------- after the match ---------- */
const injuries=['Sore ankle','Tight hamstring','Bruised knee','Stiff back','Bad cold','Sore foot','Twisted knee'];
const statLess={goals:0,assists:0,completed:0,interceptions:0,tackles:0,saves:0,onTarget:0,dribbles:0,yellow:0,red:0};
const marked=p=>{const v=ratingFor({...statLess,...p});return Number.isFinite(v)?v:6};
function settle(cfg,m,won){
 const c=career(),d=c&&current(c),next=S.fixture(d);
 if(!next||d.key!==cfg.competitionKey||d.index!==cfg.fixtureIndex)return {title:'Saved result',button:'Club',action:'career',line:'Check your latest fixture.'};
 const [gf,ga]=m.score,draw=gf===ga&&!next.round.ko,id=next.id,luck=()=>S.tick(d);
 const before=1+S.standings(c.league).findIndex(r=>r.id===-1),wasFans=c.fans,wasBoard=c.board,mind=memory(c,id),stake=stakes(c,d,next)[0];
 const side=[...(m.teams?.[0]||[]),...(m.subs?.[0]||[])],mine=side.filter(p=>ids(c).includes(p.id));
 S.resolve(d,m,won);
 c.games++;c.streak=won?Math.max(1,c.streak+1):draw?0:Math.min(-1,c.streak-1);
 /* money */
 const income=[[won?'Win':draw?'Draw':'Match fee',won?5:draw?3:2]],sponsor=sponsors[c.sponsor];
 if(sponsor?.check(gf,ga,won))income.push([sponsor.name,sponsor.pay]);
 const title=d.done&&d.champion===-1,isDerby=id===c.derby;
 if(isDerby&&won)income.push(['Derby bonus',3]);
 if(next.home&&!next.round.ko&&c.fans>=60)income.push([c.fans>=80?'Full stadium':'Good crowd',c.fans>=80?2:1]);
 if(title)income.push(['Champions',12]);
 const coins=won?4:draw?3:2;
 c.reputation+=won?3:draw?2:1;profile.cash+=coins;
 if(title){profile.cups++;c.trophies.push('Season '+c.year+' · '+d.name);c.reputation+=9}
 /* the rivalry */
 const r=rec(c,id),scorers=side.filter(p=>p.goals>0).sort((a,b)=>b.goals-a.goals);
 r[won?'w':draw?'d':'l']++;r.gf+=gf;r.ga+=ga;
 r.run=won?Math.max(1,(r.run||0)+1):draw?0:Math.min(-1,(r.run||0)-1);
 r.last={gf,ga,won:won&&gf===ga,lost:!won&&!draw&&gf===ga,year:c.year,who:scorers[0]?.name||''};
 r.heat=clampTo((r.heat||0)+(won?5:draw?6:14)+(ga-gf>=3?8:0)+(isDerby?5:0)+(stake?4:0)+(Math.abs(gf-ga)===1?3:0),0,100);
 for(const k in c.rivalries)if(+k!==id&&c.rivalries[k].heat)c.rivalries[k].heat=Math.max(0,c.rivalries[k].heat-1);
 const ex=mine.find(p=>p.goals>0&&c.from[p.id]===id);
 const quote=M.after(id,{gf,ga,won,draw,who:scorers[0]?.name,ex:ex?.name,salt:c.games});
 /* players: ratings, energy, mood, growth */
 const lines=mine.map(p=>({id:p.id,r:marked(p),g:p.goals||0,a:p.assists||0})).sort((a,b)=>b.r-a.r),played=new Set(mine.map(p=>p.id)),level=profile.facility||0;
 for(const p of side){
  const log=c.logs[p.id]??={games:0,goals:0,assists:0};log.games++;log.goals+=p.goals||0;log.assists+=p.assists||0;
  window.trainXP?.(p.id,6+level*2+(person(p.id).age<22?3:0))
 }
 // Form compares a player with his teammates that day, so long and short matches count the same.
 const mean=lines.reduce((n,l)=>n+l.r,0)/Math.max(1,lines.length);
 for(const l of lines){
  (c.form[l.id]??=[]).push(+clampTo(6.7+(l.r-mean)*.8+(won?.5:draw?0:-.5),3,10).toFixed(1));c.form[l.id]=c.form[l.id].slice(-5);
  const t=c.tally[l.id]??={n:0,s:0,g:0,a:0};t.n++;t.s+=l.r;t.g+=l.g;t.a+=l.a
 }
 const recover=.35+c.physio*.045;
 for(const pid of ids(c)){
  const on=played.has(pid),p=person(pid),f=fit(c,pid);
  const after=on?f-(26-p.staminaRating*.11):f;
  c.fit[pid]=Math.round(clampTo(after+(100-after)*(on?recover:.82),20,100));
  c.bench[pid]=on?0:(c.bench[pid]||0)+1;
  const goals=lines.find(l=>l.id===pid)?.g||0;
  c.mood[pid]=clampTo(mood(c,pid)+(won?3:draw?0:-3)+(goals?3:0)-(c.bench[pid]>3&&!c.hurt[pid]?3:0)+(62-mood(c,pid))*.07,10,100)
 }
 /* injuries: rare, short, and never more than two at once */
 for(const k in c.hurt)if(--c.hurt[k].n<=0){delete c.hurt[k];c.fit[k]=Math.max(c.fit[k]||0,80)}
 let hurt=null;
 if(Object.keys(c.hurt).length<2&&ids(c).length>6){
  const rough=clampTo((m.stats?.[1]?.fouls||0)*.004,0,.02);
  for(const l of lines){
   const chance=(.015+rough+(fit(c,l.id)<55?.018:0))*(1-c.physio*.18);
   if(luck()<chance){const n=1+Math.floor(luck()**2*3);hurt={id:l.id,n,what:injuries[Math.floor(luck()*injuries.length)]};c.hurt[l.id]={n,what:hurt.what};break}
  }
 }
 /* academy: everyone there trains while you play */
 const grown=[];
 for(const pid of c.prospects){
  const y=c.youth[pid];if(y&&y.ovr<y.potential&&luck()<.34+c.academy*.1){y.ovr++;grown.push(pid)}
 }
 /* fans and board */
 // The happier they already are, the harder they are to impress.
 const lift=(v,n)=>n>0?n*Math.min(1,(106-v)/46):n;
 c.fans=clampTo(Math.round(c.fans+lift(c.fans,(won?4:0)+(isDerby&&won?5:0)+(gf>=3?2:0)+(title?12:0))-(won||draw?0:4)-(isDerby&&!won&&!draw?4:0)),5,100);
 c.board=clampTo(Math.round(c.board+lift(c.board,(won?3:0)+(title?10:0))-(won||draw?0:3)),10,100);
 /* season goals */
 const met=[];
 if(d===c.league)for(const g of c.goals){
  if(g.done||g.k==='rank')continue;
  if(g.k==='goals')g.v+=gf;
  if(g.k==='clean'&&!ga)g.v++;
  if(g.k==='home'&&won&&next.home)g.v++;
  if(g.k==='derby'&&won&&isDerby)g.v++;
  if(g.k==='nemesis'&&won&&id===g.id)g.v++;
  if(g.k==='youth'&&mine.some(p=>person(p.id).age<=21))g.v++;
  if(g.k==='squad')g.v=Object.keys(c.tally).length;
  if(g.v>=g.n){g.v=g.n;g.done=true;const a=aims[g.k];income.push(['Goal: '+a.text(g),a.pay]);met.push(a.text(g));c.board=Math.min(100,c.board+7);story(c,'Season goal met: '+a.text(g)+'.')}
 }
 // Wages follow the value of the squad, and never eat more than part of what a match brings in.
 const gross=income.reduce((n,[,v])=>n+v,0);income.push(['Wages',-Math.min(wages(c),Math.floor(gross*.7))]);
 const pay=income.reduce((n,[,v])=>n+v,0);c.funds+=pay;
 c.results.unshift({y:c.year,i:cfg.fixtureIndex,id,h:next.home?1:0,gf,ga,o:won?'W':draw?'D':'L',k:d===c.league?'l':'c',n:next.round.name,who:scorers.slice(0,4).map(p=>p.name.split(' ').at(-1)+(p.goals>1?' '+p.goals:'')),top:lines[0]?{id:lines[0].id,r:lines[0].r}:null});c.results.length=Math.min(90,c.results.length);
 if(d.done&&c.cup){
  c.history[0].world=S.label(d.champion);
  story(c,c.history[0].world+' won the World Club Cup.')
 }
 story(c,profile.name+(won?' beat ':draw?' drew with ':' lost to ')+S.label(id)+' '+gf+'–'+ga+'. '+(scorers[0]?scorers[0].name+' scored'+(scorers[0].goals>1?' '+scorers[0].goals:'')+'.':''));
 if(hurt)story(c,person(hurt.id).name+' has a '+hurt.what.toLowerCase()+' and misses '+plural(hurt.n,'match').replace('matchs','matches')+'.');
 const foe=findNemesis(c);
 if(d.done&&!c.cup)finishSeason(c);
 else if(!d.done)deals(c,d,luck);
 c.press=null;askPress(c,{won,draw,gf,ga,id,isDerby,scorer:scorers[0],kid:mine.find(p=>p.goals>0&&person(p.id).age<=20),hurt},luck);
 c.report={id,gf,ga,o:won?'W':draw?'D':'L',pens:next.round.ko&&gf===ga,name:next.round.name,income,coins,lines:lines.slice(0,11),hurt,grown,quote,met,foe,pos:[before,1+S.standings(c.league).findIndex(r=>r.id===-1)],fans:[wasFans,c.fans],board:[wasBoard,c.board],title,league:d===c.league,ex:!!ex||!!mind.sold};
 save();
 return {title:title?'Champions!':d.done?'Competition complete':won?'Victory':draw?'Draw':'Full time',line:'+'+pay+' transfer credits · +'+coins+' coins'+(hurt?' · '+last(hurt.id)+' is hurt':''),action:'mcAfter',button:'Match report',championship:title}
}
window.settleCareer=settle;
function findNemesis(c){
 const old=c.nemesis,heat=id=>c.rivalries[id]?.heat||0,near=c.league.clubs.filter(v=>v>=0).concat(old!=null?[old]:[]);
 const top=near.sort((a,b)=>heat(b)-heat(a))[0];
 if(top===undefined||top===old||heat(top)<36||old!=null&&heat(top)<heat(old)+10)return null;
 c.nemesis=top;story(c,'It’s official: '+M.get(top).name+' of '+rivals[top].name+' is your nemesis.');return top
}
/* ---------- deals ---------- */
function deals(c,d,luck){
 const w=windowState(c);
 if(c.race){
  const {id,club}=c.race;
  if(transfers(c).includes(id)&&luck()<.7){c.at[id]={club,until:c.year};story(c,person(id).name+' signed for '+rivals[club].name+'.');rec(c,club).heat=clampTo((rec(c,club).heat||0)+4,0,100)}
  c.race=null
 }
 c.bid=null;
 if(!w.open||c.cup)return;
 const league=c.league.clubs.filter(v=>v>=0),club=c.nemesis!=null&&luck()<.4?c.nemesis:league[Math.floor(luck()*league.length)],roll=luck();
 if(roll<.3&&ids(c).length>6){
  const pick=ids(c).filter(id=>c.games-(c.since[id]??-9)>=3&&!c.hurt[id]&&person(id).ovr>=68).sort((a,b)=>formOf(c,b)-formOf(c,a)||person(b).ovr-person(a).ovr)[Math.floor(luck()*3)];
  if(pick!==undefined)c.bid={id:pick,club,fee:Math.round(price(pick)*(1.02+luck()*.3)),asked:0}
 }else if(roll<.55){
  const liked=c.scouted.filter(id=>transfers(c).includes(id)),near=transfers(c).filter(id=>id<144&&price(id)<=c.funds+4&&price(id)>8);
  const id=liked[0]??near[Math.floor(luck()*near.length)];if(id!==undefined)c.race={id,club}
 }else if(d.index%2===1)makeOffer(c)
}
function makeOffer(c){
 const owned=ids(c).filter(id=>!c.hurt[id]),out=owned[(c.year*7+current(c).index)%Math.max(1,owned.length)];if(out===undefined)return;
 const p=person(out),target=p.ovr+(current(c).index%4===1?-3:2);
 const add=transfers(c).filter(id=>id<144&&person(id).role===p.role).sort((a,b)=>Math.abs(person(a).ovr-target)-Math.abs(person(b).ovr-target))[0];
 if(add!==undefined&&add!==out)c.offer={out,add,club:c.league.clubs.filter(v=>v>=0)[current(c).index%5],bonus:clampTo(resale(out)-price(add)+3,-12,8)}
}
/* ---------- the report ---------- */
function report(){
 const c=career(),r=c?.report;if(!r)return home();
 scene='career';const id=r.id,m=M.get(id),delta=([a,b])=>b-a,sign=n=>n>0?'<b class="mint">+'+n+'</b>':n<0?'<b class="danger">'+n+'</b>':'<b class="dim">0</b>';
 const word=r.title?'Champions!':r.o==='W'?'Victory':r.o==='D'?'Draw':'Defeat',pos=r.pos,move=pos[0]-pos[1];
 const pay=r.income.reduce((n,[,v])=>n+v,0);
 section('Match report','<div class="mcReport"><section class="mcScore o'+r.o+'" style="--club:'+rivals[id].primary+'"><div>'+S.crest(-1,58)+'<b>'+esc(profile.name)+'</b></div><div><span>'+esc(r.name)+'</span><strong>'+r.gf+' – '+r.ga+'</strong><h2>'+word+(r.pens?' on penalties':'')+'</h2></div><div>'+S.crest(id,58)+'<b>'+esc(rivals[id].name)+'</b></div></section>'+
 (r.foe!=null?'<section class="mcFoe">'+M.portrait(r.foe)+'<div><span class="tag">'+ico('flame',18)+' You have a nemesis</span><h2>'+esc(M.get(r.foe).name)+'</h2><p>'+esc(M.get(r.foe).about)+'</p></div></section>':'')+
 '<div class="mcCols"><section class="panel mcTalk">'+M.portrait(id)+'<div class="mcSay"><div><b>'+esc(m.name)+'</b><small>'+esc(rivals[id].name)+'</small></div><blockquote>'+esc(r.quote)+'</blockquote></div></section>'+
 '<section class="panel mcMoney"><div class="row"><h3>Earned</h3><b class="gold">+'+pay+' cr</b></div>'+r.income.map(([n,v],i)=>'<div class="mcLine" style="--i:'+i+'"><span>'+esc(n)+'</span><b class="'+(v<0?'danger':'')+'">'+(v<0?'−'+-v:'+'+v)+'</b></div>').join('')+'<div class="mcSwing"><span>Fans '+sign(delta(r.fans))+'</span><span>Board '+sign(delta(r.board))+'</span>'+(r.league?'<span>Table <b>#'+pos[1]+'</b>'+(move>0?'<em class="mcUp">▲'+move+'</em>':move<0?'<em class="mcDown">▼'+-move+'</em>':'')+'</span>':'')+'</div></section>'+
 '<section class="panel mcRatings"><h3>Ratings</h3>'+r.lines.map((l,i)=>'<div class="mcRow">'+face(l.id)+'<span class="grow"><b>'+esc(person(l.id).name)+(i?'':' '+ico('star',15))+'</b><small>'+([l.g?plural(l.g,'goal'):'',l.a?plural(l.a,'assist'):''].filter(Boolean).join(' · ')||person(l.id).position)+'</small></span>'+bar(fit(c,l.id))+'<strong class="'+(l.r>=7.5?'mint':l.r<6?'danger':'')+'">'+l.r.toFixed(1)+'</strong></div>').join('')+'</section>'+
 '<section class="mcMore">'+(r.hurt?'<div class="mcNote bad"><span>'+ico('hand-heart',26)+'</span><div><b>'+pName(r.hurt.id)+' is hurt</b><p>'+r.hurt.what+'. Back in '+plural(r.hurt.n,'match').replace('matchs','matches')+'.</p></div></div>':'')+
 r.met.map(t=>'<div class="mcNote good"><span>'+ico('badge-check',26)+'</span><div><b>Season goal met</b><p>'+esc(t)+'</p></div></div>').join('')+
 (r.grown.length?'<div class="mcNote"><span>'+ico('sparkles',26)+'</span><div><b>Academy</b><p>'+r.grown.map(i=>esc(last(i))+' is now '+person(i).ovr).join(', ')+'.</p></div></div>':'')+
 (c.press?pressPanel(c):pressReply?'<div class="mcNote good"><span>'+ico('radio',26)+'</span><div><b>Press</b><p>'+pressReply+'</p></div></div>':'')+'</section></div></div>'+
 '<div class="mcGo"><span></span>'+B('Continue',c.awards&&!c.awards.seen?'mcAwards':'career','chevron-right','primary xl')+'</div>','career',cash(c))
}
/* ---------- press: one short question, and the answer matters a little ---------- */
const questions={
 streak:{q:'{n} wins in a row. How far can this team go?',a:[['One match at a time.',{board:3,mood:2}],['All the way. Print that!',{fans:6,heat:6}],['Ask the players. It’s all them.',{mood:6}]]},
 slump:{q:'It has been a tough few weeks. What do you tell the fans?',a:[['Stay with us. We will fix it.',{fans:6}],['I believe in every player here.',{mood:7}],['We trained hard. Watch us next week.',{board:4,mood:2}]]},
 derbyWin:{q:'You won the derby! Any message for {rival}?',a:[['Same time next year?',{fans:7,heat:9}],['Great opponents. Respect.',{board:4,heat:-6}],['The fans won it with us.',{fans:4,mood:3}]]},
 derbyLoss:{q:'That derby must hurt. What went wrong?',a:[['I got it wrong. Blame me.',{mood:7}],['Nothing. We go again.',{board:3,mood:1}],['Wait until next time.',{fans:4,heat:8}]]},
 big:{q:'{score}! Did you expect that?',a:[['We can still play better.',{board:4}],['That one was for the fans.',{fans:6}],['The players were amazing.',{mood:6}]]},
 heavy:{q:'{score} is a heavy defeat. Is the team okay?',a:[['Heads up. We learn and move on.',{mood:6}],['Sorry, fans. You deserve better.',{fans:6}],['Extra training tomorrow.',{board:5,mood:-2}]]},
 star:{q:'{who} was brilliant today. Is he the best in the league?',a:[['Yes. No doubt.',{star:12,fans:2}],['He is one part of a great team.',{mood:4}],['He can be even better.',{board:3,star:-2}]]},
 kid:{q:'{who} is only {age} and he scored! Will he start every week?',a:[['He earned it. Yes.',{star:12,fans:3}],['Step by step. He is still learning.',{board:4}],['Our academy is the best around.',{fans:4,board:2}]]},
 rival:{q:'{rival} says he will beat you next time. Your reply?',a:[['I look forward to it.',{board:2,heat:-4}],['He said that last time.',{fans:6,heat:9}],['Let’s talk about my team instead.',{mood:4}]]},
 next:{q:'{club2} are up next. Are you worried?',a:[['We respect them. We’re ready.',{board:3,mood:1}],['They should worry about us.',{fans:5,heat2:6}],['My players can beat anyone.',{mood:5}]]},
 rest:{q:'Some players look tired. Will you change the team?',a:[['Yes. Everyone gets a chance.',{mood:5}],['The best six always play.',{board:3}],['They told me they feel great!',{fans:3,mood:1}]]}
};
function askPress(c,o,luck){
 if(current(c).done)return;
 const nextUp=S.fixture(current(c)),special=o.isDerby&&!o.draw?(o.won?'derbyWin':'derbyLoss'):o.kid?'kid':o.gf-o.ga>=4?'big':o.ga-o.gf>=3?'heavy':c.streak===3||c.streak===6?'streak':c.streak===-3?'slump':(o.scorer?.goals||0)>=3?'star':'';
 if(!special&&(c.games%3||luck()>.75))return;
 const tired=c.xi.filter(id=>fit(c,id)<64).length>2,heat=c.rivalries[o.id]?.heat||0;
 const k=special||(tired?'rest':heat>28?'rival':'next');
 const who=k==='kid'?o.kid:o.scorer;
 c.press={k,id:o.id,next:nextUp?.id??o.id,n:Math.abs(c.streak),score:Math.max(o.gf,o.ga)+'–'+Math.min(o.gf,o.ga),pid:who?.id??-1,who:who?.name||'',age:who&&k==='kid'?person(who.id).age:0}
}
function pressText(c){
 const p=c.press,q=questions[p.k]||questions.next,data={...p,rival:M.get(p.id).name,club2:rivals[p.next].name};
 return {q:q.q.replace(/\{(\w+)\}/g,(_,k)=>data[k]??''),a:q.a}
}
function pressPanel(c){
 const {q,a}=pressText(c);
 return '<section class="mcPress"><div class="row"><span class="tag">'+ico('radio',18)+' Press</span></div><b>'+esc(q)+'</b>'+a.map(([t],i)=>'<button data-go="mcAnswer:'+i+'">'+esc(t)+'</button>').join('')+'</section>'
}
function answer(i){
 const c=career(),p=c?.press;if(!p)return;
 const [text,e]=(questions[p.k]||questions.next).a[i]||[];if(!text)return;
 const out=[],show=(n,v)=>v&&out.push(n+' '+(v>0?'+':'')+v);
 if(e.fans){c.fans=clampTo(c.fans+e.fans,5,100);show('Fans',e.fans)}
 if(e.board){c.board=clampTo(c.board+e.board,10,100);show('Board',e.board)}
 if(e.mood){for(const id of ids(c))c.mood[id]=clampTo(mood(c,id)+e.mood,10,100);show('Team mood',e.mood)}
 if(e.star&&ids(c).includes(p.pid)){c.mood[p.pid]=clampTo(mood(c,p.pid)+e.star,10,100);show(last(p.pid)+' mood',e.star)}
 for(const [k,id] of [['heat',p.id],['heat2',p.next]])if(e[k]){const r=rec(c,id);r.heat=clampTo((r.heat||0)+e[k],0,100);show('Rivalry',e[k])}
 c.press=null;pressReply=esc('“'+text+'” '+out.join(' · '));save();
 if($('.mcReport'))keepScroll(report);else{closePop();home();toast(out.join(' · '))}
 pressReply=''
}
/* ---------- season end ---------- */
function finishSeason(c){
 const d=c.league,table=S.standings(d),rank=1+table.findIndex(r=>r.id===-1),club=table[rank-1];
 const movement=rank<=2&&c.division>0?-1:rank>4&&c.division<2?1:0;
 const boot=S.top(d.scorers)[0],glove=S.top(d.keepers)[0],prize=(7-rank)*3;
 c.funds+=prize;c.reputation+=Math.max(1,7-rank);
 const summary=movement<0?'Promoted to '+divisions[c.division-1]:movement>0?'Relegated to '+divisions[c.division+1]:'Staying in '+divisions[c.division];
 const record={year:c.year,division:c.division,rank,summary,champion:S.label(d.champion),pts:club.pts,gf:club.gf,ga:club.ga,boot:boot?.name||'—',glove:glove?.name||'—',value:total(c),prize};
 c.history.unshift(record);
 c.nextDivision=c.division+movement;
 if(boot?.id===-1)c.honors.push('Season '+c.year+' · Golden boot · '+boot.name);
 if(glove?.id===-1)c.honors.push('Season '+c.year+' · Clean sheets · '+glove.name);
 story(c,'Finished #'+rank+'. '+summary+'. Earned '+prize+' transfer credits.');
 const aim=c.goals.find(g=>g.k==='rank'&&!g.done);
 if(aim){
  aim.v=rank;
  if(rank<=aim.n){aim.done=true;c.funds+=aims.rank.pay;c.board=Math.min(100,c.board+10);story(c,'Season goal met: '+aims.rank.text(aim)+'. The board added '+aims.rank.pay+' credits.')}
  else c.board=clampTo(c.board-10,10,100)
 }
 // Whoever finished next to you will not forget it.
 const close=table[rank===1?1:rank-2];if(close){const r=rec(c,close.id);r.heat=clampTo((r.heat||0)+14,0,100);findNemesis(c)}
 awardsFor(c,{rank,boot,glove,aim,prize});
 if(c.division===0&&rank<=2){
  c.cup=S.create({name:'World Club Cup',format:'groups',size:8,kind:'world'});
  story(c,'An international invitation arrived. Win your group or finish second to qualify for the semifinals.')
 }
}
function awardsFor(c,{rank,boot,glove,aim,prize}){
 const mine=Object.entries(c.tally).filter(([id,t])=>t.n>=3&&ids(c).includes(+id)).map(([id,t])=>({id:+id,avg:t.s/t.n,...t})).sort((a,b)=>b.avg-a.avg),list=[];
 const champ=c.league.champion;
 list.push({k:'trophy',t:'League champions',n:S.label(champ),s:divisions[c.division],club:champ});
 if(boot)list.push({k:'goal',t:'Golden boot',n:boot.name,s:plural(boot.n,'goal'),club:boot.id});
 if(glove)list.push({k:'shield-check',t:'Golden glove',n:glove.name,s:plural(glove.n,'clean sheet'),club:glove.id});
 if(mine[0])list.push({k:'star',t:'Your player of the season',n:person(mine[0].id).name,s:mine[0].avg.toFixed(1)+' average rating',p:mine[0].id});
 const kid=mine.find(m=>person(m.id).age<=21&&m!==mine[0]);
 if(kid)list.push({k:'sparkles',t:'Young player of the season',n:person(kid.id).name,s:'Age '+person(kid.id).age,p:kid.id});
 const best=c.results.filter(r=>r.y===c.year&&r.o==='W').sort((a,b)=>(b.gf-b.ga)-(a.gf-a.ga)||(b.id===c.derby)-(a.id===c.derby))[0];
 if(best)list.push({k:'flame',t:'Match of the season',n:best.gf+'–'+best.ga+' v '+rivals[best.id].name,s:best.who.length?best.who.join(', '):'What a day',club:best.id});
 const you=rank===1||aim&&rank<=aim.n;
 list.push({k:'award',t:'Manager of the season',n:you?profile.name+' boss':M.get(champ>=0?champ:c.derby).name,s:you?'That’s you!':'You were in the running',club:you?-1:champ});
 for(const id of [mine[0]?.id,kid?.id])if(id!==undefined)c.mood[id]=clampTo(mood(c,id)+12,10,100);
 c.awards={year:c.year,seen:false,rank,prize,move:c.nextDivision-c.division,list}
}
function awardsNight(){
 const c=career(),a=c?.awards;if(!a)return c&&current(c).done?archive():home();
 a.seen=true;save();scene='career';
 const cup=c.cup&&!c.cup.done;
 section('Awards night','<div class="mcGala">'+artCell('cup')+'<header><span class="tag gold">Season '+a.year+'</span><h2>'+(a.rank===1?'Champions!':a.move<0?'Promoted!':a.move>0?'A new start':'Finished #'+a.rank)+'</h2><p>'+(a.move<0?'You are going up to the '+divisions[c.nextDivision]+'.':a.move>0?'Next season starts in the '+divisions[c.nextDivision]+'. You can climb back.':cup?'The World Club Cup is calling!':'Another season in the '+divisions[c.division]+'.')+' Prize money: '+a.prize+' credits.</p><div class="mcRoad">'+roadmap(cup?0:c.nextDivision,cup)+'</div></header><div class="mcPrizes">'+
 a.list.map((v,i)=>'<article style="--i:'+i+'"><span>'+(v.p!=null?face(v.p):v.club!=null?S.crest(v.club,54):ico(v.k,40))+'</span><div><small>'+ico(v.k,15)+' '+v.t+'</small><h3>'+esc(v.n)+'</h3><p>'+esc(v.s)+'</p></div></article>').join('')+'</div></div><div class="mcGo">'+B('Season history','mcHistory','rotate-ccw')+(cup?B('World Club Cup','career','map-pinned','primary xl'):B('Next season','mcNext','chevron-right','primary xl'))+'</div>','career',cash(c))
}
function newYear(){
 const c=career();if(!c||!current(c).done)return;
 c.year++;c.division=c.nextDivision??c.division;
 for(const id of ids(c))if(person(id).age>=33)c.wear[id]=(c.wear[id]||0)+1;
 const leaving=ids(c).filter(id=>person(id).age>=36);
 for(const id of leaving){
  const p=person(id);
  c.legends.unshift({name:p.name,ovr:p.ovr,year:c.year-1,goals:c.logs[id]?.goals||0});
  graduate(c,id);delete c.logs[id]
 }
 const open=transfers(c).sort((a,b)=>person(b).age-person(a).age);
 for(const [i,id] of open.entries()){
  if(i>=4&&person(id).age<36)break;
  graduate(c,id);delete c.logs[id]
 }
 // A prospect who turned 20 without a call-up looks for games elsewhere.
 c.prospects=c.prospects.filter(id=>person(id).age<20);
 c.funds+=clampTo(12+Math.round((c.board-55)/9),9,17);schedule(c);intake(c);c.report=null;
 if(leaving.length)story(c,plural(leaving.length,'veteran')+' retired. The academy replaced them at no cost. See your history.');
 save();home();sponsorship()
}
function graduate(c,id){
 const i=seedValue(id,c.year),ovr=57+i%14;
 delete c.wear?.[id];delete c.form?.[id];delete c.from?.[id];if(c.paid)delete c.paid[id];
 c.youth[id]={name:firsts[(i+id)%firsts.length]+' '+surnames[(c.year*17+id*13)%surnames.length],age:17,year:c.year,ovr,potential:Math.min(99,ovr+17+i%13),xp:profile.training[id]?.xp||0}
}
/* ---------- squad ---------- */
const tagOf=(c,id)=>c.hurt[id]?'<small class="danger">'+c.hurt[id].what+' · '+plural(c.hurt[id].n,'match').replace('matchs','matches')+'</small>':'<small>'+person(id).position+' · '+(effect(id).why[0]||moodWord(mood(c,id)))+'</small>';
const squadRow=(c,id)=>'<button class="mcRow '+(c.hurt[id]?'hurt':'')+'" data-go="mcRoster:'+id+'">'+face(id)+'<span class="grow"><b>'+pName(id)+(id===c.captain?' <u>C</u>':'')+'</b>'+tagOf(c,id)+'</span>'+bar(fit(c,id))+arrow(id)+'<strong>'+person(id).ovr+'</strong></button>';
function squad(){
 const c=career();if(!c)return home();
 const shapesList=shapes[6].map(f=>choice(f,'mcShape:'+f,c.shape===f)).join('');
 subpage('Squad','<div class="mcBarRow">'+shapesList+B('Tactics','mcTactics','sliders-horizontal')+B('Training','develop','gauge')+'</div>'+grid(panel('<div class="row"><h3>Starting six</h3>'+(bestCheck(c)?B('Best lineup','mcBest','zap','small primary'):'<span class="mint flex">'+ico('check',17)+' Best lineup</span>')+'</div><div>'+c.xi.map(id=>squadRow(c,id)).join('')+'</div>')+panel('<div class="row"><h3>Bench · '+c.reserves.length+' of 10</h3>'+B('Sign a player','mcMarket','plus','small')+'</div><div>'+(c.reserves.map(id=>squadRow(c,id)).join('')||'<div class="mcEmpty">'+ico('users',36)+'<b>Your bench is empty</b><p>With a few reserves, tired players can rest and injuries hurt less.</p></div>')+'</div>'),'two mcTwo')+
 '<p class="mcKey"><span>'+bar(90)+' Energy. It drops when you play and comes back with rest.</span><span><em class="mcUp">▲2</em> Match-day boost from form, mood and energy.</span></p>')
}
function viewPlayer(id){
 const c=career();if(!c||!ids(c).includes(id))return squad();
 const p=person(id),first=active(c,id),list=(first?c.reserves:c.xi).filter(i=>person(i).role===p.role),e=effect(id),t=c.tally[id],log=c.logs[id];
 const form=c.form[id]||[];
 const body='<div class="row profile">'+face(id)+'<div class="grow"><h2>'+esc(p.name)+'</h2><span class="dim">'+p.position+' · '+p.age+' years · '+p.trait+'</span></div><div class="ovr">'+p.ovr+'<small>OVR</small></div></div>'+
 '<div class="mcState"><div><span>Energy</span>'+bar(fit(c,id))+'<b>'+fit(c,id)+'%</b></div><div><span>Mood</span>'+bar(mood(c,id))+'<b>'+moodWord(mood(c,id))+'</b></div><div><span>Form</span><em class="mcForm">'+(form.map(v=>'<i style="height:'+clampTo((v-4)*17,12,100)+'%" class="'+(v>=7.2?'good':v<5.9?'bad':'')+'"></i>').join('')||'No matches yet')+'</em><b>'+(form.length?average5(form).toFixed(1):'–')+'</b></div></div>'+
 '<p class="dim">'+(c.hurt[id]?c.hurt[id].what+'. Back in '+plural(c.hurt[id].n,'match').replace('matchs','matches')+'.':e.d?'Next match: '+(e.d>0?'+':'')+e.d+' ('+e.why.join(', ').toLowerCase()+').':'Ready for the next match.')+' Potential '+p.potential+(t?' · '+t.n+' games, '+plural(t.g,'goal')+' this season':log?' · '+plural(log.goals,'goal')+' for the club':'')+'</p>'+
 (list.length?'<h3>Swap with</h3><div>'+list.map(i=>squadRow(c,i).replace('mcRoster:'+i,'mcSwap:'+id+'-'+i)).join('')+'</div>':'<small>Sign another '+roleName[p.role].toLowerCase()+' to swap this position.</small>')+
 wrap((first?choice('Club captain','mcCaptain:'+id,c.captain===id):'')+(first&&!list.length?'':B('Sell for '+resale(id)+' cr','mcSell:'+id,'coins')));
 pop(first?'Starter':'Reserve',body)
}
// Everyone who leaves goes through here, so six players and every position are always safe.
function release(c,id){
 const next=ids(c).filter(x=>x!==id),old=c.xi.slice();
 if(!ids(c).includes(id)||next.length<6)return false;
 if(!active(c,id)){c.reserves=c.reserves.filter(x=>x!==id);return true}
 const sub=c.reserves.filter(x=>person(x).role===person(id).role).sort((a,b)=>ready(b).ovr-ready(a).ovr)[0];
 if(sub===undefined)return false;
 c.xi=old.map(x=>x===id?sub:x);c.reserves=c.reserves.filter(x=>x!==sub);if(c.captain===id)c.captain=c.xi[3];
 return true
}
function forget(c,id){
 for(const k of ['fit','form','mood','hurt','since','from','bench'])delete c[k][id];
 if(c.offer?.out===id)c.offer=null;if(c.bid?.id===id)c.bid=null
}
function sell(id){
 const c=career(),fee=resale(id),name=person(id).name;
 if(!release(c,id))return toast('The team needs this position.');
 c.funds+=fee;story(c,name+' left for '+fee+' credits.');forget(c,id);save();squad()
}
/* ---------- transfers ---------- */
function tabs(on){return '<div class="mcTabs">'+[['mcMarket','Players','users'],['mcScout','Scouting','search'],['mcSquad','Sell','coins']].map(([a,n,i])=>B(n,a,i,'small '+(on===a?'selectedBtn':''))).join('')+'</div>'}
function windowBanner(c){const w=windowState(c);return '<div class="mcWindow '+(w.open?'open':'')+'">'+ico(w.open?'circle-check':'lock',18)+'<b>'+(w.open?'Transfer window open':'Window closed')+'</b><span>'+w.text+(w.open?'':'. Free agents rated 66 or less can still sign.')+'</span></div>'}
function market(){
 const c=career();if(!c)return home();
 const w=windowState(c),fee=id=>Math.max(2,price(id)-(c.scouted.includes(id)?2:0));
 const shortlist=transfers(c).filter(id=>(c.rosterFilter==='all'||person(id).role===c.rosterFilter)&&(!c.affordable||fee(id)<=c.funds)&&(w.open||freeAgent(id)));
 const num=id=>c.sort==='price'?-price(id):person(id)[c.sort];
 shortlist.sort((a,b)=>num(b)-num(a)||price(a)-price(b));
 const cards=shortlist.map(id=>{
  const p=person(id),club=seller(c,id);return player(id,'mcBid:'+id,p.position+' · '+p.age+' years · '+(c.sort in allStats?allStats[c.sort]+' '+p[c.sort]:rivals[club].name),'<b class="'+(fee(id)<=c.funds?'mint':'dim')+'">'+fee(id)+' cr</b>')
 }).join('');
 subpage('Transfers',windowBanner(c)+tabs('mcMarket')+'<div class="mcFilters">'+pick('Position','rosterFilter',[['all','All players'],...Object.entries(roleName)],c.rosterFilter)+pick('Sort by','sort',[['price','Lowest price'],['ovr','Rating'],['potential','Potential'],...Object.entries(allStats)],c.sort)+choice('I can afford','mcAffordable',c.affordable)+'</div>'+
 '<div class="comp-market">'+(cards||'<div class="mcEmpty panel">'+ico('search',36)+'<b>No one matches</b><p>Try another position or show every price.</p></div>')+'</div>');
 bindPick({rosterFilter:'',sort:''},(k,v)=>{c[k]=v;market()})
}
function scout(){
 const c=career();if(!c)return home();const watched=c.scouted.filter(id=>transfers(c).includes(id));
 const prospects=transfers(c).filter(i=>!watched.includes(i)).sort((a,b)=>person(b).potential-person(b).ovr-person(a).potential+person(a).ovr).slice(0,6);
 const row=id=>player(id,'mcBid:'+id,person(id).position+' · '+person(id).age+' years · Potential '+person(id).potential,'<b>'+price(id)+' cr</b>');
 subpage('Transfers',windowBanner(c)+tabs('mcScout')+grid(panel('<h3>Room to grow</h3><p class="dim">Scout a player for 1 credit. He then costs 2 less this season.</p><div>'+prospects.map(row).join('')+'</div>')+panel('<h3>Scouted this season</h3><div>'+(watched.map(row).join('')||'<div class="mcEmpty">'+ico('search',36)+'<b>No reports yet</b><p>Tap a player and ask for a scout report.</p></div>')+'</div>'),'two mcTwo'))
}
function bid(id){
 const c=career(),p=person(id),seen=c.scouted.includes(id),fee=Math.max(2,price(id)-(seen?2:0)),w=windowState(c),club=seller(c,id);
 const now=c.xi.filter(i=>person(i).role===p.role).sort((a,b)=>person(a).ovr-person(b).ovr)[0],gap=now===undefined?0:p.ovr-person(now).ovr;
 const keys=p.role==='GK'?['keep','diveRating','reflex','pass']:['pace','shot','pass','def','skill'];
 const body='<div class="row profile">'+face(id)+'<div class="grow"><h2>'+esc(p.name)+'</h2><span class="dim">'+p.position+' · '+p.age+' years · '+p.trait+'</span></div><div class="ovr">'+p.ovr+'<small>OVR</small></div></div>'+
 '<div class="mcFrom">'+S.crest(club,28)+'<span>From '+esc(rivals[club].name)+(c.league.clubs.includes(club)?' · <b>'+esc(M.get(club).name)+' will remember this</b>':'')+'</span></div>'+
 '<div class="mcCompare">'+(now===undefined?'':'<p>Your '+esc(last(now))+' is '+person(now).ovr+'. '+(gap>0?'<b class="mint">'+gap+' better</b>':gap<0?'<b class="danger">'+-gap+' lower</b>':'<b>The same rating</b>')+'</p>')+keys.map(k=>'<div><span>'+allStats[k]+'</span>'+bar(p[k],'flat')+'<b>'+p[k]+'</b></div>').join('')+'</div>';
 const buy=!w.open&&!freeAgent(id)?'<small>The transfer window is closed. '+w.text+'.</small>':c.reserves.length>=10?'<p>Your bench is full. Sell a reserve first.</p>':fee<=c.funds?B('Sign for '+fee+' cr','mcBuy:'+id,'check','primary xl'):'<small>You need '+(fee-c.funds)+' more credits.</small>';
 pop('Scout & compare',body+(seen?'<p class="dim">Scout report: potential '+p.potential+', '+p.personality.toLowerCase()+', '+(p.foot==='L'?'left':'right')+' foot. You save 2 credits.</p>':B('Scout report · 1 cr','mcReport:'+id,'search'))+buy)
}
function sign(id){
 const c=career(),fee=Math.max(2,price(id)-(c.scouted.includes(id)?2:0)),club=seller(c,id);
 if(!transfers(c).includes(id)||fee>c.funds||c.reserves.length>=10||!windowState(c).open&&!freeAgent(id))return;
 c.funds-=fee;c.reserves.push(id);c.scouted=c.scouted.filter(i=>i!==id);if(c.offer?.add===id)c.offer=null;if(c.race?.id===id)c.race=null;
 c.since[id]=c.games;(c.paid??={})[id]=1;delete c.at[id];c.fit[id]=100;c.mood[id]=75;
 if(c.league.clubs.includes(club)){c.from[id]=club;rec(c,club).heat=clampTo((rec(c,club).heat||0)+6,0,100)}
 story(c,person(id).name+' joins from '+rivals[club].name+' for '+fee+' credits.');
 save();squad();viewPlayer(id)
}
function bidder(){
 const c=career(),b=c?.bid;if(!b||!ids(c).includes(b.id))return home();
 const p=person(b.id),worth=price(b.id);
 pop('A bid for '+esc(p.name),'<div class="mcTalk pop">'+M.portrait(b.club)+'<div class="mcSay"><div><b>'+esc(M.get(b.club).name)+'</b><small>'+esc(rivals[b.club].name)+'</small></div><blockquote>'+(b.asked?'All right. '+b.fee+' credits. My last offer.':'I will give you '+b.fee+' credits for '+esc(last(b.id))+'. Deal?')+'</blockquote></div></div><p class="dim">'+p.ovr+' OVR · '+p.age+' years · worth about '+worth+' credits. '+(c.league.clubs.includes(b.club)?'He will play against you.':'')+'</p>'+
 wrap(B('Accept '+b.fee+' cr','mcDeal:yes','check','primary')+(b.asked?'':B('Ask for more','mcDeal:more','coins'))+B('He stays','mcDeal:no','x')))
}
function deal(kind){
 const c=career(),b=c?.bid;if(!b||!ids(c).includes(b.id))return home();
 const {id,club,fee}=b,name=person(id).name;
 if(kind==='more'){
  b.asked=1;if(S.tick(c.league)<.55){b.fee+=2+Math.floor(S.tick(c.league)*3);save();return bidder()}
  c.bid=null;save();closePop();home();return toast(M.get(club).name+' walked away.')
 }
 if(kind==='yes'){
  if(!release(c,id)){c.bid=null;save();home();return toast('You have no one else for that position. He stays.')}
  c.funds+=fee;forget(c,id);c.at[id]={club,until:c.year,sold:1};story(c,name+' moved to '+rivals[club].name+' for '+fee+' credits.')
 }else{
  c.mood[id]=clampTo(mood(c,id)+8,10,100);rec(c,club).heat=clampTo((rec(c,club).heat||0)+3,0,100);story(c,profile.name+' said no to '+rivals[club].name+'. '+name+' stays.')
 }
 c.bid=null;save();closePop();home();toast(kind==='yes'?name+' sold for '+fee+' credits':name+' is happy to stay')
}
/* ---------- academy ---------- */
function youth(){
 const c=career();if(!c)return home();
 const cards=c.prospects.map(id=>{
  const p=person(id),y=c.youth[id]||{},up=p.ovr-(y.start??p.ovr);y.told=p.ovr>=65;
  return '<article class="mcKid">'+face(id)+'<div class="grow"><h3>'+esc(p.name)+'</h3><small>'+p.position+' · '+p.age+' years · '+p.trait+'</small><div class="mcGrow"><i style="width:'+p.potential+'%"></i><b style="width:'+p.ovr+'%"></b></div><small>Now <strong>'+p.ovr+'</strong> · could reach '+p.potential+(up?' · <em class="mcUp">▲'+up+' here</em>':'')+'</small></div>'+B('Call up','mcCall:'+id,'chevron-right','small primary')+'</article>'
 }).join('');
 const lvl=c.academy;save();
 subpage('Academy','<section class="mcBanner kids">'+artCell('yard')+'<div><div class="kicker">Level '+lvl+' of 3</div><h2>Tomorrow’s stars</h2><p>They train while you play. Call them up when you like. It’s free, and there is always room to learn.</p></div>'+(lvl<3?B('Better academy · '+upgradeFee(lvl)+' cr','mcUp:academy','plus',c.funds>=upgradeFee(lvl)?'primary':''):'<b class="mint flex">'+ico('badge-check',20)+' Best in the country</b>')+'</section>'+
 (cards||'<div class="mcEmpty panel">'+ico('sparkles',36)+'<b>Everyone has been called up</b><p>New players arrive before next season.</p></div>')+'<small class="dim">Two or three new players arrive every season. They leave at 20 if you never call them.</small>')
}
function callUp(id){
 const c=career();if(!c?.prospects.includes(id))return;
 if(c.reserves.length>=10)return toast('Your bench is full. Sell a reserve first.');
 c.prospects=c.prospects.filter(i=>i!==id);c.reserves.push(id);c.since[id]=c.games;c.fit[id]=100;c.mood[id]=90;
 story(c,person(id).name+', '+person(id).age+', joins the first team from the academy.');save();youth();toast(person(id).name+' joins the squad!')
}
const upgradeFee=l=>[10,18,28][l]??99;
function upgrade(k){
 const c=career();if(!c||!['physio','academy'].includes(k)||c[k]>=3)return;
 const fee=upgradeFee(c[k]);if(c.funds<fee)return toast('You need '+(fee-c.funds)+' more transfer credits.');
 c.funds-=fee;c[k]++;story(c,k==='physio'?'A better physio room opened. Players recover faster.':'The academy got bigger and better.');save();k==='physio'?clubPage():youth()
}
/* ---------- season ---------- */
function seasonPage(tab){
 const c=career();if(!c)return home();if(typeof tab==='string')seasonTab=tab;
 const d=current(c),names=[['mine','My matches','calendar-days'],['table','Table','chart-no-axes-column'],['all','All results','list-filter'],['leaders','Top scorers','goal']];
 let html='';
 if(seasonTab==='table')html=S.ladder(c.league,{up:2,down:c.division<2?2:0,reward:c.division?'Go up':'World Club Cup'})+(c.cup?S.ladder(c.cup):'');
 else if(seasonTab==='leaders')html=S.leaders(d);
 else if(seasonTab==='all')html=S.bracket(d);
 else{
  const rows=[];
  for(const comp of [c.league,c.cup])if(comp)comp.rounds.forEach((r,i)=>{
   const pair=r.pairs.find(p=>p.includes(-1));if(!pair)return;
   const id=pair.find(v=>v!==-1),h=pair[0]===-1,res=r.results.find(x=>x.includes(-1)&&(x[0]===-1||x[1]===-1)),note=c.results.find(v=>v.y===c.year&&v.i===i&&v.id===id&&(v.k==='l')===(comp===c.league)),now=comp===d&&i===d.index&&!d.done;
   const gf=res&&(h?res[2]:res[3]),ga=res&&(h?res[3]:res[2]),o=res?note?.o||(gf>ga||r.ko&&res[4]===-1?'W':gf===ga&&!r.ko?'D':'L'):'';
   rows.push('<div class="mcFix '+(now?'now':res?'':'later')+'"><span class="n">'+(comp===c.league?i+1:ico('map-pinned',18))+'</span>'+S.crest(id,34)+'<div class="grow"><b>'+esc(S.label(id))+(id===c.derby&&comp===c.league?' <u>Derby</u>':c.nemesis===id?' <u class="hot">Nemesis</u>':'')+'</b><small>'+(comp===c.league?h?'Home':'Away':esc(r.name))+(note?.who.length?' · '+ico('goal',13)+' '+esc(note.who.join(', ')):'')+'</small></div>'+(res?'<strong>'+gf+' – '+ga+'</strong><i class="mcO r'+o+'">'+o+'</i>':now?B('Match day','mcDay','play','small primary'):'<small>To play</small>')+'</div>')
  });
  html='<div class="mcCal">'+rows.join('')+'</div>'
 }
 subpage('Season '+c.year,'<div class="mcTabs">'+names.map(([k,n,i])=>B(n,'mcSeason:'+k,i,'small '+(seasonTab===k?'selectedBtn':''))).join('')+'</div>'+html)
}
/* ---------- rivals ---------- */
const heatWord=v=>v>=60?'Boiling':v>=36?'Hot':v>=18?'Warm':'Cool';
function rivalsPage(){
 const c=career();if(!c)return home();
 const list=[...new Set([...(c.nemesis!=null?[c.nemesis]:[]),...c.league.clubs.filter(v=>v>=0),...Object.keys(c.rivalries).map(Number).sort((a,b)=>(c.rivalries[b].heat||0)-(c.rivalries[a].heat||0))])].slice(0,12);
 subpage('Rivals','<p class="dim">Every match adds to the story. Lose to someone often enough and they become your nemesis.</p><div class="mcRivals">'+list.map((id,i)=>{
  const m=M.get(id),r=c.rivalries[id],heat=r?.heat||0,l=r?.last;
  return '<article class="mcRival '+(id===c.nemesis?'nem':'')+'" style="--club:'+rivals[id].primary+';--i:'+i+'">'+M.portrait(id)+'<div><div class="row"><span class="tag">'+(id===c.nemesis?ico('flame',16)+' Nemesis':id===c.derby?ico('flag',16)+' Derby':M.mood(id))+'</span>'+S.crest(id,30)+'</div><h3>'+esc(m.name)+'</h3><small>'+esc(rivals[id].name)+' · '+M.plan(id).name+'</small><p>'+esc(m.about)+'</p>'+(r?'<div class="mcH2h"><span><b>'+r.w+'</b>Won</span><span><b>'+r.d+'</b>Drawn</span><span><b>'+r.l+'</b>Lost</span></div>'+(l?'<small>Last time: '+l.gf+'–'+l.ga+(l.who?' · '+esc(l.who)+' scored':'')+'</small>':'')+'<div class="mcHeat"><i style="width:'+heat+'%"></i><b>'+heatWord(heat)+'</b></div>':'<small class="mint">You have not met yet.</small>')+'</div></article>'
 }).join('')+'</div>')
}
/* ---------- club ---------- */
function clubPage(){
 const c=career();if(!c)return home();
 const sponsor=sponsors[c.sponsor],lvl=profile.facility||0,build=(k,icon,name,text,level,max,btn)=>'<div class="mcBuild"><span>'+ico(icon,26)+'</span><div class="grow"><b>'+name+'</b><small>'+text+'</small><em>'+Array.from({length:max},(_,i)=>'<i class="'+(i<level?'on':'')+'"></i>').join('')+'</em></div>'+btn+'</div>';
 subpage('Club',grid(panel('<h3>Season goals</h3><p class="dim">The board pays you for each one.</p>'+(c.goals.map(g=>{const a=aims[g.k],v=g.k==='rank'?0:g.v;return '<div class="mcAim '+(g.done?'done':'')+'"><span>'+ico(g.done?'circle-check':a.icon,24)+'</span><div class="grow"><b>'+esc(a.text(g))+'</b>'+(g.k==='rank'||g.done?'':meter(v,g.n))+'</div><small>'+(g.done?'Paid':g.k==='rank'?'+'+a.pay+' cr':v+' / '+g.n+' · +'+a.pay+' cr')+'</small></div>'}).join('')||'<p>New goals arrive with the new season.</p>'))+
 panel('<h3>Mood</h3><div class="mcState wide"><div><span>Fans</span>'+bar(c.fans)+'<b>'+moodWord(c.fans)+'</b></div><div><span>Board</span>'+bar(c.board)+'<b>'+moodWord(c.board)+'</b></div></div><small class="dim">'+(c.fans>=60?'Happy fans bring '+(c.fans>=80?'2 extra credits':'1 extra credit')+' to every home match.':'Happier fans would bring extra credits to home matches.')+' A happy board gives you more money each summer. Wages cost up to '+wages(c)+' a match.</small><div class="row mcSponsor"><div><h3>'+(sponsor?sponsor.name:'Sponsor')+'</h3><small>'+(sponsor?sponsor.goal+' · +'+sponsor.pay+' credits':'Get paid after every match.')+'</small></div>'+(sponsor?'':B('Choose','mcSponsors','coins','small primary'))+'</div>'),'two mcTwo')+
 grid(panel('<h3>Buildings</h3>'+build('t','goal','Training ground','More experience after every match.',lvl,5,lvl<5?B((8+lvl*7)+' coins','mcFacility','plus','small'):'')+build('p','hand-heart','Physio room','Faster rest and fewer injuries.',c.physio,3,c.physio<3?B(upgradeFee(c.physio)+' cr','mcUp:physio','plus','small'):'')+build('a','sparkles','Academy','Better young players.',c.academy,3,c.academy<3?B(upgradeFee(c.academy)+' cr','mcUp:academy','plus','small'):''))+
 panel('<h3>'+esc(profile.stadium.name)+'</h3>'+wrap(B('Stadium','groundBuild','map-pin')+B('Kit studio','kit','shirt')+B('Club history','mcHistory','rotate-ccw')+B('News','mcNews','radio'))+'<span class="tag">Difficulty</span>'+segment('mcLevel',levels,gameLevel(profile.level))+'<div class="mcRoad">'+roadmap(c.division,!!c.cup)+'</div>'),'two mcTwo'))
}
function archive(){
 const c=career();if(!c)return home();
 subpage('Club history','<div class="mcTotals">'+[[c.reputation,'Reputation'],[c.trophies.length,'Trophies'],[c.history.length,'Seasons'],[c.games,'Matches']].map(([v,n])=>'<div><b>'+v+'</b><span>'+n+'</span></div>').join('')+'</div>'+panel('<h3>Honors</h3>'+(c.trophies.concat(c.honors).map(x=>'<p class="flex">'+ico('trophy',18)+' '+esc(x)+'</p>').join('')||'<p class="dim">Win a league or a golden boot and it goes here forever.</p>'))+
 (c.history.map(x=>panel('<div class="row"><h3>Season '+x.year+' · '+divisions[x.division]+'</h3><b class="mint">#'+x.rank+'</b></div><b>'+esc(x.summary)+'</b><p>'+x.pts+' points · '+x.gf+' scored · '+x.ga+' conceded · squad worth '+x.value+' cr</p><small>Champions: '+esc(x.champion)+' · Golden boot: '+esc(x.boot)+' · Clean sheets: '+esc(x.glove)+(x.world?' · World Club Cup: '+esc(x.world):'')+'</small>')).join(''))+
 panel('<h3>Club legends</h3>'+(c.legends.map(p=>'<p>'+esc(p.name)+' · '+p.ovr+' OVR · '+p.goals+' goals · Retired in season '+p.year+'</p>').join('')||'<p class="dim">Players retire at 36. A young player takes each place.</p>')),'mcClub')
}
function facility(){
 const lvl=profile.facility||0,fee=8+lvl*7;
 pop('Training ground','<h3>Level '+lvl+' of 5</h3>'+meter(lvl,5)+'<p>Each level gives every player 2 more XP after a career match.</p><p>You have '+profile.cash+' club coins.</p>'+(lvl>=5?'<b>Fully built</b>':profile.cash>=fee?B('Upgrade for '+fee+' coins','mcBuild','coins','primary'):'<small>Earn '+(fee-profile.cash)+' more coins for the next level.</small>'))
}
/* The home screen card. Flow asks for it and draws it. */
window.scCareerCard=()=>{
 const c=career();
 if(!c)return {title:'Manager career',sub:'Build a club from the District League up',action:'career',progress:0};
 const d=current(c),next=S.fixture(d),table=S.standings(c.league),pos=1+table.findIndex(r=>r.id===-1);
 if(!next)return {title:'Season '+c.year+' is over',sub:c.history[0]?.summary||'Awards night',action:c.awards&&!c.awards.seen?'mcAwards':'career',progress:1};
 return {title:rivals[next.id].name+(next.home?' at home':' away'),sub:next.round.name+(d===c.league?' · You are #'+pos:'')+(c.nemesis===next.id?' · Nemesis':next.id===c.derby?' · Derby day':''),action:'career',progress:d.index/d.rounds.length,crest:next.id,manager:M.get(next.id).name}
};
Object.assign(H,{
 career:home,mcOpen:start,mcFirst:chooseContract,mcContract:contract,mcSquad:squad,mcMarket:market,mcSponsors:sponsorship,mcScout:scout,mcRoster:viewPlayer,mcBid:bid,mcBuy:sign,mcPlay:fixture,mcHistory:archive,mcNext:newYear,mcFacility:facility,
 mcDay:matchDay,mcAfter:report,mcAwards:awardsNight,mcYouth:youth,mcCall:callUp,mcUp:upgrade,mcSeason:seasonPage,mcRivals:rivalsPage,mcClub:clubPage,mcBidder:bidder,mcDeal:deal,mcAnswer:answer,
 mcPress(){const c=career();if(c?.press)pop('Press',pressPanel(c))},
 mcLevel(i){profile.level=i;save();keepScroll(clubPage)},
 mcUse(k){profile.tactics=k;save();keepScroll(matchDay);toast('Tactics: '+titlecase(k))},
 mcSponsor(i){const c=career();if(c.sponsor<0&&sponsors[i])c.sponsor=i;save();home()},
 mcNews(){subpage('Club news','<div class="mcFeed">'+career().news.map(n=>'<div><small>Season '+n.season+'</small><b>'+esc(n.text)+'</b></div>').join('')+'</div>')},
 mcTactics(){draft=career().xi.slice();handlers.tacticsMenu()},
 mcWatch(where){career().manager=!career().manager;save();where==='day'?keepScroll(matchDay):home()},
 mcAffordable(){career().affordable=!career().affordable;market()},
 mcShape(shape){const c=career();if(!shapes[6].includes(shape)||!reshape(c,shape))return toast('Sign players for these positions first.');save();squad()},
 mcBest(where){const c=career();reshape(c,c.shape);save();where==='day'?keepScroll(matchDay):where==='home'?(home(),toast('Best six picked')):squad()},
 mcSwap(arg){const c=career(),[a,b]=arg.split('-').map(Number);if(!ids(c).includes(a)||!ids(c).includes(b)||active(c,a)===active(c,b)||person(a).role!==person(b).role)return;
  const swap=id=>id===a?b:id===b?a:id;c.xi=c.xi.map(swap);c.reserves=c.reserves.map(swap);c.captain=swap(c.captain);save();squad()},
 mcCaptain(id){const c=career();if(active(c,id))c.captain=id;save();squad()},
 mcReport(id){const c=career();if(c.funds<1)return toast('Earn one transfer credit first.');if(!c.scouted.includes(id)){c.funds--;c.scouted.push(id);save()}bid(id)},
 mcSell(id){pop('Sell '+pName(id)+'?','<p>You get '+resale(id)+' transfer credits. Someone from the bench takes his place.</p>'+wrap(B('Keep him','close')+B('Sell','mcSold:'+id,'coins','primary')))},mcSold:sell,
 mcTrade(ok){const c=career(),t=c.offer;if(!t)return;
  if(ok&&ids(c).includes(t.out)&&transfers(c).includes(t.add)){
   if(t.bonus<0&&c.funds<-t.bonus)return toast('You need '+(-t.bonus)+' credits for this swap.');
   const replace=id=>id===t.out?t.add:id;
   c.xi=c.xi.map(replace);c.reserves=c.reserves.map(replace);c.captain=replace(c.captain);c.funds+=t.bonus;
   forget(c,t.out);c.at[t.out]={club:t.club,until:c.year,sold:1};c.since[t.add]=c.games;(c.paid??={})[t.add]=1;c.fit[t.add]=100;
   story(c,person(t.add).name+' signed in a trade with '+S.label(t.club)+'.')
  }
  c.offer=null;save();home()
 },
 mcTable(){seasonPage('table')},mcFixtures(){seasonPage('mine')},mcLeaders(){seasonPage('leaders')},
 mcBuild(){const lvl=profile.facility||0,fee=8+lvl*7;if(lvl<5&&profile.cash>=fee){profile.cash-=fee;profile.facility=lvl+1;save()}clubPage()}
});
window.scCareerDebug={ready,effect,lineup,opposition,stakes,windowState,transfers,person,price,resale,current,career,ids}
})();
