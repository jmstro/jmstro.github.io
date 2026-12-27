'use strict';
const names=['Theo Beck','Niko Vale','Jalen Cross','Finn Mercer','Ezra Khalil','Ken Mori','Rafa Costa','Hugo Santos','Malik Cole','Amir Sadiq','Lars Holm','Dante King','Marco Cruz','Riku Ito','Jonas Wolf','Zion Reed','Ali Khan','Leo Hayes','Luis Vega','Felix Frost','Mateo Sol','Max Bauer','Enzo Silva','Kofi Grant','Luca Rossi','Dayo Fox','Sami Noor','Remy West','Kai Chen','Diego Vidal','Jun Park','Milo Hart','Ike Stone','Toni Rios','Arlo Finn','Otto Nash'];
const skin=['#e4a274','#ac6946','#60321e','#f2b88c','#aa6436','#e6aa7e','#b87651','#d89969','#622f1f','#c58455','#ecb78b','#a15a37','#be8059','#e2a677','#cc8655','#693220','#bb744a','#e1a778','#b67247','#edad78','#bd7752','#cb8967','#a05c3f','#66351e','#dda27d','#572d20','#be7645','#d8996e','#e9a570','#de885a','#c58159','#cf8f60','#632f1c','#ae6944','#ae6b46','#f6b378'];
const roles=['GK','DF','DF','MF','FW','FW'],roleName={GK:'Goalkeeper',DF:'Defender',MF:'Midfielder',FW:'Forward'}, cap=100;
const ratings=[
[62,72,75,83,88,94],[60,64,67,69,73,76,79,81,84,87,90,94],[63,69,74,79,86,93],[61,64,67,70,72,75,77,81,83,86,91,95]];
const statsLabels={pace:'Speed',shot:'Shooting',pass:'Passing',def:'Defense',skill:'Dribble',keep:'Keeping'};
const pool=names.map((name,id)=>{
 const r=id<6?0:id<18?1:id<24?2:3,role=['GK','DF','MF','FW'][r],i=id-[0,6,18,24][r],ovr=ratings[r][i],
 pack=[[ -17,-42,-5,-13,-22,2],[-1,-25,-2,5,-14,-53],[0,-1,6,-6,0,-58],[3,4,-9,-35,0,-56]][r],
 stats=Object.fromEntries(Object.keys(statsLabels).map((s,k)=>[s,Math.max(9,Math.min(99,ovr+pack[k]+((i*13+k*7+r*11+i*k*3)%17-8)*(s==='keep'?.32:1)))]));
 for(const key of Object.keys(stats))stats[key]=Math.round(stats[key]);
 const price=valuation(ovr);
 return {id,name,role,num:id+1,ovr,price,skin:skin[id],hair:[0,10,19,30,35].includes(id)?'#b88b53':id===6?'#c3bfb7':[1,7,14,17,24,27,29,31].includes(id)?'#45271b':'#1a1515',...stats};
});
const venues=['Grand Park','Neon Arena','Sunset Bay','Champions Bowl','Harbor Field','Mountain Peak','City Lights','Riverside Park','Backyard Arena','Street Kings','Winter Stadium','Indoor Arena','Home stadium'],lights=['Daylight','Night','Golden hour','Finals','Coast','Alpine','Night','Park','Garden','Street','Snow','Futsal','Custom'],levels=['Rookie','Semi-Pro','Pro','All-Star'], rivals=[
 ['Metro United','#f33f49','#fff6db','#f6f4ef','solid'],['Royal City','#3856eb','#ffffff','#202963','stripes'],['Solar SC','#ffab19','#26253a','#1f2134','sash'],['Aurora FC','#913ed4','#f1c3ff','#321e4c','band'],['Summit AC','#f8fafb','#123554','#143457','halves'],['Harbor Rovers','#eb3b89','#17162b','#17162b','solid']
].map(([name,primary,secondary,shorts,pattern])=>({name,primary,secondary,shorts,pattern}));
const defaultSquad=[2,10,13,21,28,33];
const initial={name:'Bolt FC',kit:{primary:'#00bbbe',secondary:'#caff32',shorts:'#0d2140',pattern:'solid'},squad:defaultSquad,level:0,levelScheme:4,venue:0,opponent:0,duration:120,sound:true,quality:'auto',wide:false,help:true,hints:true,records:[0,0,0],tried:[0,0,0],won:0,drawn:0,lost:0,goals:0,passes:0,saves:0,cups:0,cup:0,seen:false,assists:0};

function valuation(r){return Math.max(3,Math.round(5+(r-60)*.34+Math.max(0,r-74)*.45+Math.max(0,r-86)*.7))}
const shapes={1:['1'],2:['0-0-1'],3:['1-0-1','0-1-1'],5:['1-2-1','2-1-1','1-1-2'],6:['2-1-2','1-2-2','2-2-1','1-3-1'],7:['2-3-1','3-1-2','2-2-2'],9:['3-3-2','2-4-2','3-2-3'],11:['4-3-3','4-4-2','3-5-2','4-2-3-1','3-4-3','5-3-2']};
function formationRoles(s){if(s==='1')return ['FW'];let n=s.split('-').map(Number);return ['GK',...Array(n[0]).fill('DF'),...Array(n.slice(1,-1).reduce((a,b)=>a+b,0)).fill('MF'),...Array(n.at(-1)).fill('FW')]}
const bioTowns='Lyon,France|Faro,Portugal|Lima,Peru|Accra,Ghana|Pisa,Italy|Tokyo,Japan|Miami,USA|Leeds,England|Seoul,Korea|Berlin,Germany|Bristol,England|Lagos,Nigeria|Melbourne,Australia|Dakar,Senegal|Quito,Ecuador|Madrid,Spain|Cork,Ireland|Kyoto,Japan|Toronto,Canada|Bogotá,Colombia|Delft,Netherlands|Rosario,Argentina|Pune,India|Tunis,Tunisia|Bern,Switzerland|Recife,Brazil|Cairo,Egypt|Oslo,Norway|Fes,Morocco|Busan,Korea|Glasgow,Scotland'.split('|');
const celebrations='arms slide dance heart salute flip cartwheel point jump fist sprint camera'.split(' '),hairCuts='crop buzz waves curls bun fade mohawk braids sweep bald'.split(' ');
const moreStats={acceleration:'Acceleration',agility:'Agility',balance:'Balance',strength:'Strength',staminaRating:'Stamina',control:'Control',touch:'First touch',power:'Shot power',longShot:'Distance',curve:'Curve',longPass:'Long pass',cross:'Crossing',heading:'Heading',jumpRating:'Jump',intercept:'Intercept',awareness:'Awareness',positioning:'Position',reflex:'Reflexes',diveRating:'Diving',weakFoot:'Weak foot'};
Object.assign(moreStats,{finish:'Finishing',shortPass:'Short passing',tackling:'Tackling',handling:'Handling'});
const allStats={...statsLabels,...moreStats};
const roleGroups={GK:'GK',CB:'DF',LB:'DF',RB:'DF',DM:'MF',CM:'MF',AM:'MF',LW:'FW',RW:'FW',ST:'FW'};
let counts={GK:15,CB:20,LB:10,RB:10,DM:15,CM:20,AM:15,LW:10,RW:10,ST:25};
const firsts='Aleksi Jude August Thiago Ilyas Samson Nicco Eliot Parker Alvaro Milan Mason Declan Karim Tariq Claudio Joel Xavier Erik David Raj Luis Beau Saul Micah Tomas Anton Davi Cai Marco Jonah Blaise Jean Casey Nolan Byron Amir Tyler'.split(' ');
const surnames='Rivas Atto Kay Brown Burns Aubry Dubois Adler Onana Roy Nadim Peres Bridges Tan Coletti Mendes Frost Hahn Wilde Rune Patel Moreno Elia Greer Toma Ugo Quill Ahmed Diaz Gray Kato Pires Yusuf Drake Fjord Luna Mejia Blair Callan Ayala Toure Bell Snow Salem Han Ramos Gale Rocha Wong Duff Cole Foster Moss Rose Gallagher Keller Santos'.split(' ');
const seedValue=(i,s)=>Math.abs(Math.floor(Math.sin(i*1187+s*79.4)*2192331));
const capStat=x=>Math.min(99,Math.max(8,Math.round(x)));
pool.forEach((p,i)=>{p.position=({GK:['GK'],DF:['CB','LB','CB','RB'],MF:['DM','CM','AM'],FW:['ST','LW','RW','ST']})[p.role][i%({GK:1,DF:4,MF:3,FW:4})[p.role]];counts[p.position]--});
const positions=Object.entries(counts).flatMap(([p,n])=>Array(n).fill(p));

for(let j=0;j<114;j++){
 const id=36+j,position=positions[j*31%114],role=roleGroups[position],ovr=id>=144?95+(j%5):55+((j*17+4)%40);
 const p={id,role,position,ovr,name:firsts[j%38]+' '+surnames[(j*13+Math.floor(j/38)*7)%surnames.length],price:valuation(ovr)};
 const bias={GK:[-21,-44,-9,-20,-23,4],CB:[-6,-23,-4,5,-16,-53],LB:[6,-14,2,2,-2,-53],RB:[7,-15,3,1,0,-50],DM:[-3,-9,4,4,-4,-51],CM:[-2,-5,6,-5,1,-49],AM:[3,1,4,-16,5,-55],LW:[8,0,-3,-33,5,-52],RW:[8,-1,-2,-33,5,-51],ST:[2,6,-9,-35,1,-56]};
 Object.keys(statsLabels).forEach((k,t)=>p[k]=capStat(ovr+bias[position][t]+(seedValue(id,t)%19-9)*(k==='keep'?.45:1)));
 pool.push(p);
}
for(const p of pool){
 const i=p.id,r=(s,m)=>seedValue(i,s)%m;const [town,nation]=bioTowns[r(6,bioTowns.length)].split(',');
 const talent=i>35&&i<144&&i%13===0;
 let base=[p.pace,p.pace,p.skill,p.ovr,p.ovr,p.skill,p.skill,p.shot,p.shot,p.shot,p.pass,p.pass,p.ovr,p.ovr,p.def,p.ovr,p.ovr,p.role==='GK'?p.keep:p.ovr-9,p.keep,p.ovr-14,p.shot,p.pass,p.def,p.keep];
 Object.keys(moreStats).forEach((k,j)=>p[k]=capStat(base[j]+r(80+j,21)-10));
 const trait=p.role==='GK'?['Safe Hands','Clutch Player'][r(9,2)]:({DF:['The Wall','Iron Lungs','Air King','Speed Demon'],MF:['Playmaker','Magician','Iron Lungs','Golden Foot'],FW:['Rocket Shot','Golden Foot','Speed Demon','Clutch Player','Air King']})[p.role][r(9,p.role==='FW'?5:4)];
 Object.assign(p,{trait,town,nation,foot:r(15,3)?'R':'L',age:talent?17:18+r(13,16),personality:['Fearless','Creative','Composed','Tireless','Vocal','Unselfish'][r(12,6)],num:p.num||1+r(19,98),height:(p.role==='GK'?182:163)+r(10,p.role==='GK'?19:31),build:['lean','athletic','strong'][r(21,3)],beard:r(14,6)===0,hairStyle:hairCuts[r(11,9)],skin:p.skin||skin[r(37,36)],hair:p.hair||['#29170f','#171313','#3b241a','#c58f54'][r(100,4)],wrist:r(5,6)?null:'#ffffff',celebration:celebrations[r(45,celebrations.length)],potential:Math.min(99,p.ovr+(talent?23:3+r(4,10))),special:['Roulette','Nutmeg','Ball roll','Heel flick','Rainbow','Stepover'][r(7,6)]});
 if(talent)p.price=Math.max(3,p.price-3);
}
const extraClubs='Pacific Comets|Old Town|Atlas City|Kingsport|Palm Athletic|Northbank|Dragon SC|Eagle Park|Lakeside|Violet Stars|Lionheart|Orchard United|Capital Athletic|Snow Caps|Galaxy Rovers|High Street|Nova City|Royal Sharks|Oceanside|Emerald AC|Skyline|Western Wolves|Central Saints|Falcon United|Neptune|Thunder FC|Lightning SC|Crown Club|United Juniors|East Coast|Union Blue|South Bay|Wave United|Delta Athletic|Coral SC|Marble City'.split('|');
extraClubs.forEach((name,i)=>rivals.push({...rivals[(i*5+3)%6],name,pattern:['hoops','pinstripes','checks','halves','sash','solid','stripes'][i%7],badge:i%6+1}));
function cost(ids){return ids.reduce((a,b)=>a+(pool[b]?.price||0),0)}
function average(ids=profile.squad){return Math.round(ids.reduce((a,id)=>a+(pool[id]?playerData(id).ovr:0),0)/Math.max(1,ids.length))}
function playerData(id,club=profile){
 const p={...(id===150?club.pro:pool[id]),...club.looks?.[id]},train=club.training?.[id]||{};
 const gain=Math.min((p.potential||99)-p.ovr,Math.floor((train.xp||0)/60));
 p.ovr+=gain;for(const k in allStats)p[k]=capStat(p[k]+gain+(train[k]||0));
 return p
}
function numberTeam(a){
 let taken=new Set();
 for(const p of a){let n=p.num||1;while(taken.has(n))n=n%99+1;taken.add(n);p.num=n}
 return a
}
function getSquad(ids=profile.squad,club=profile){
 return numberTeam(ids.map((id,i)=>({...playerData(id,club),captain:ids.includes(club.captain)?id===club.captain:i===Math.floor(ids.length/2)})))
}
function opponentTeam(id,level,shape=roles,boost=0){
 const base=([67,72,77,82][level]??77)+boost,used=[];
 return numberTeam(shape.map((role,i)=>{
 const grade=Math.min(97,base+((id*17+i*13)%11)-5);
 let best=pool.filter(p=>p.role===role&&!used.includes(p.id)).sort((a,b)=>Math.abs(a.ovr-grade)-Math.abs(b.ovr-grade))[0];used.push(best.id);
 const copy={...best,id:500+id*13+i,ovr:grade,captain:i===1,name:firsts[(i+id*7)%38]+' '+surnames[(i*7+id*3)%surnames.length]};
 for(let k in allStats)copy[k]=capStat(copy[k]+grade-best.ovr);return copy;
 }));
}

function contrast(a,b){const rgb=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const A=rgb(a),B=rgb(b);return Math.hypot(...A.map((v,i)=>v-B[i]))}
function awayKit(id,home=profile.kit){
 let k={...rivals[id]};

 if(contrast(home.primary,k.primary)<145||(home.pattern!=='solid'&&contrast(home.secondary,k.primary)<100)){
 k.primary=['#fcfcf5','#151732','#ffc714','#eb3574','#2789ff'].sort((a,b)=>contrast(home.primary,b)-contrast(home.primary,a))[0];
 k.shorts=k.primary;k.pattern='solid';k.secondary=contrast(k.primary,'#10152c')<115?'#eeeeee':'#141728';
 }
 return k;
}

const clone=x=>JSON.parse(JSON.stringify(x)),key='sc-club-1',indexKey='strikeProfiles2';
let localOK=true,profiles={current:0,names:['Player 1']},profile,recovered=false;
function getItem(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
function setItem(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
function matchSaveKey(i=profiles.current){return 'sc2-'+i}
function defaults(){return {...clone(initial),v:2,cash:20,budget:100,formation:'2-1-2',bench:[],looks:{},favs:[],lineups:[],cards:defaultSquad.slice(),training:{},log:[],medals:[],goalsBy:{},archive:[],xp:0,stars:[],stories:[],kitIndex:0,kits:[],stadium:{name:'Bolt Park',level:0,seats:'#1688ac',net:'#ffffff',grass:'stripes',roof:false,screen:false,lights:false},tactics:'balanced',takers:{},rules:'arcade',weather:'clear',timeOfDay:'auto',intro:true,ballColor:'#ffffff',vol:{field:80,crowd:70,music:20,voice:75,menu:60},coach:true,commentary:true,voice:false,announcer:true,history:[],issued:[],leaderboard:{},challenges:{},achievements:[],budgetStats:{},offside:true,fouls:true,cardsRule:true,stoppage:true,halftime:true,manualRestarts:true}}
function safePalette(obj){
 const color=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);
 if(!obj||typeof obj!=='object')return false;
 for(let k of ['primary','secondary','shorts','socks','trim','keeper','boots','gloves','wrist','headband','hair','skin','net','seats','border','c1','c2'])if(obj[k]!=null&&!color(obj[k]))return false;
 return !obj.crest||safePalette(obj.crest)&&Number.isInteger(obj.crest.stars)&&obj.crest.stars>=0&&obj.crest.stars<=3
}
function validSave(s){
 if(!s||!Array.isArray(s.squad)||!s.kit||typeof s.name!=='string'||new Set(s.squad).size!==s.squad.length)return false;
 if(!(shapes[s.squad.length]||[]).includes(s.formation||'2-1-2'))return false;
 if(s.v){
  const ids=a=>Array.isArray(a)&&a.every(i=>Number.isInteger(i)&&i>=0&&i<150);
  if(s.v!==2||!['cards','bench','favs'].every(k=>ids(s[k]))||!['kits','records','tried','stars','log','stories','medals','lineups','archive','achievements'].every(k=>Array.isArray(s[k])))return false;
  if(!['looks','training','takers','budgetStats','goalsBy','challenges','leaderboard','vol'].every(k=>s[k]&&typeof s[k]==='object'))return false;
  if(!s.kits[s.kitIndex]||!s.kits.every(safePalette)||!s.archive.every(safePalette)||!safePalette(s.stadium)||!Object.values(s.looks).every(safePalette))return false;
  if(!venues[s.venue]||!rivals[s.opponent]||!levels[s.level]||s.pro&&(!safePalette(s.pro)||typeof s.pro.name!=='string'))return false;
  if(s.career&&(!ids(s.career.xi)||!ids(s.career.reserves)||!s.career.league?.rounds?.length))return false;
  if(s.tour&&(!ids(s.tour.squad)||!s.tour.rounds?.length))return false
 }
 const form=formationRoles(s.formation||'2-1-2');
 return s.squad.every((id,i)=>Number.isInteger(id)&&pool[id]?.role===form[i])&&[s.kit.primary,s.kit.secondary,s.kit.shorts].every(v=>/^#[0-9a-f]{6}$/i.test(v))
}
// Version 4 had three levels: Rookie, Pro, All-Star. Semi-Pro now sits between the first two.
// Everything that remembers a level moves up once, then the profile is marked.
function migrateLevels(p,saved=p){
 if(saved?.levelScheme===4)return p;
 const up=v=>[0,2,3][v]??0;
 p.level=up(p.level);
 for(const d of [p.career?.league,p.career?.cup,p.tour])if(d&&Number.isInteger(d.level))d.level=up(d.level);
 p.levelScheme=4;return p
}
function loadProfile(i){
 let cur=getItem(matchSaveKey(i)),other=getItem(matchSaveKey(i)+'-last');
 if(!validSave(cur)){recovered=!!cur||!!other;cur=validSave(other)?other:i===0?getItem(key):null}
 const fresh=defaults(),p=validSave(cur)?migrateLevels({...fresh,...cur},cur):fresh;
 if(!cur?.v)p.cards=p.squad.slice();
 if(!p.kits?.length)p.kits=[p.kit,{...p.kit,primary:'#f0f7ff',secondary:'#045993',pattern:'sash'},{...p.kit,primary:'#541bd1',secondary:'#ffbb39',pattern:'hoops'}];
 p.kit=p.kits[p.kitIndex]||p.kit;
 for(let i=0;i<25;i++){p.records[i]??=0;p.tried[i]??=0;p.stars[i]??=0}
 return p
}
function save(){
 const k=matchSaveKey(),prev=getItem(k);
 if(validSave(prev))setItem(k+'-last',prev);
 profile.kits[profile.kitIndex]=profile.kit;
 localOK=setItem(k,profile)&&setItem(indexKey,profiles);
 if(!localOK&&typeof toast==='function')toast('Storage full. Export a backup in Profiles.')
}
const storedIndex=getItem(indexKey);
if(Array.isArray(storedIndex?.names)&&Number.isInteger(storedIndex.current)&&storedIndex.names[storedIndex.current])profiles=storedIndex;
profile=loadProfile(profiles.current);
if(typeof window!=='undefined')window.matchSaveKey=matchSaveKey;
