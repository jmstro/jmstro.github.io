/* Each island's six native Puddlekins have hand-picked ears, tails, coats, faces and palettes. */
export const zones=['Puddlekin Village','Whispering Woods','Bubble Beach','Crystal Caverns','Frostbite Mountain','Ember Island','Cloud Kingdom','Sugar Meadow','Moonbeam Lagoon','Starlight Observatory']
const threshold=[0,0,2,4,7,10,13,16,19,22]
const kinds=['Common','Uncommon','Rare','Epic','Legendary','Mythical']
const types=['Meadow','Woodland','Ocean','Crystal','Frozen','Volcano','Sky','Candy','Moonlight','Galaxy']
const price=[250,425,650,950,1450,2100]
const colors=[
 ['#87dbf8','#b2db62','#e55c42'],['#62ccbf','#7ccc74','#277b61'],['#82def4','#ffdc91','#ef7f6a'],['#918bdb','#a4a4e6','#86defd'],['#99d0ea','#e4fbfc','#4c87cc'],
 ['#ff9e64','#916479','#ff5428'],['#7fcafb','#fcfdff','#ffd55c'],['#ffb6cb','#ffa0c7','#effbfb'],['#486696','#5aaabb','#fff2ab'],['#57468c','#9981d5','#ffd065']
]
const routes=['Garden bells','Foxglove trail','Shell pairs','Glowstone path','Snow lanterns','Lava crossing','Breeze chimes','Candy pairs','Moonbeam trail','Star charts']
const catalog=[
 [
 ['Biscuit Pup',7,4,2,0,1,0,0,0],['Puddle Cub',8,2,6,1,3,9,3,3],['Peach Pounce',0,0,0,7,6,6,4,0],
 ['Daisy Dot',4,5,3,2,10,12,5,9],['Honeyskip',5,1,1,0,11,1,5,4],['Clovercorn',11,10,12,13,14,2,6,5]
 ],[
 ['Moss Bunny',2,1,1,2,1,4,6,0],['Bramble Bear',14,2,3,3,7,0,8,8],['Flower Fox',0,3,0,13,10,6,1,0],
 ['Treetop Sprite',10,8,13,6,5,4,6,5],['Fern Fawn',11,11,13,13,7,3,8,6],['Willowglow',3,10,12,12,4,7,13,9]
 ],[
 ['Bubble Otter',13,2,6,1,13,9,3,0],['Coral Pup',7,4,9,4,7,6,12,4],['Pearlfin',9,8,8,5,5,13,13,3],
 ['Ripple Ray',8,12,8,11,13,1,10,3],['Reef Drake',3,13,10,5,2,10,6,7],['Tidal Crown',12,9,12,14,11,3,3,6]
 ],[
 ['Gem Kit',0,0,2,11,1,0,2,7],['Quartz Mouse',5,5,11,14,4,9,9,1],['Amethyst Bat',1,14,3,5,12,1,14,2],
 ['Opal Antler',11,8,4,0,7,3,3,2],['Prism Dragon',3,13,10,5,11,10,13,2],['Diamond Dream',6,10,14,14,14,2,9,3]
 ],[
 ['Snow Puff',6,2,1,2,6,11,9,3],['Ice Hopper',1,1,3,0,8,0,3,9],['Tundra Wolf',14,9,0,3,3,5,10,7],
 ['Polar Pocket',5,7,4,6,9,13,7,9],['Glacier Lynx',0,9,12,4,2,3,11,3],['Aurora Belle',12,11,3,14,13,8,13,2]
 ],[
 ['Ember Kit',0,0,0,3,8,0,4,5],['Cinder Puff',6,4,10,2,3,5,7,12],['Lava Lizard',3,13,10,9,13,10,12,5],
 ['Cocoa Coal',2,2,11,3,2,3,8,4],['Sun Phoenix',11,10,12,6,11,1,5,12],['Magma King',14,13,10,5,2,3,7,5]
 ],[
 ['Cloud Lamb',6,6,3,2,1,11,9,7],['Breezy Pup',5,12,1,0,5,1,3,9],['Gust Bunny',3,1,3,6,2,0,11,3],
 ['Rainbow Pip',0,8,12,6,14,1,1,7],['Nimbus Fox',10,3,0,12,4,8,2,9],['Thunder Cub',14,2,14,8,2,1,5,10]
 ],[
 ['Mallow Bear',2,2,1,2,6,6,9,1],['Taffy Tail',10,3,11,7,8,12,1,5],['Cupcake Bun',9,1,1,2,10,11,4,1],
 ['Gummy Drake',3,13,10,11,7,10,6,1],['Berry Swirl',12,10,7,7,13,13,14,1],['Sugar Plum',6,8,9,14,14,2,1,6]
 ],[
 ['Lunar Lynx',0,9,0,12,12,9,10,9],['Glitter Bat',5,14,2,14,4,1,14,7],['Dream Owl',2,8,3,6,3,0,2,3],
 ['Dusk Fawn',11,10,13,11,7,3,7,2],['Silver Fox',10,3,12,14,12,8,11,9],['Wishweaver',12,11,14,12,4,7,3,5]
 ],[
 ['Comet Cat',0,0,14,11,4,14,2,5],['Astro Pup',7,4,9,1,2,7,7,6],['Meteor Mole',1,5,11,9,3,9,10,4],
 ['Nebula Fin',8,12,8,14,13,1,14,7],['Star Dragon',3,13,10,5,4,10,7,5],['Orbit Keeper',6,8,7,12,11,8,7,2]
 ]]
export const species=catalog.flatMap((list,zone)=>list.map(([name,body,ears,tail,coat,markings,extras,color,accent],tier)=>{
 const id=6*zone+tier
 return {id,zone,name,tier,rarity:id===59?'Secret':kinds[tier],style:{body,ears,tail,coat,markings,extras,color,accent,eyes:(zone*4+tier*3)%15,eyeColor:(id*7+2)%15,voice:id%15,personality:(id*4+2)%15}}
}))
function state(g){
 const s=g.state
 s.routes??=zones.map(()=>0);s.nests??=[];s.discoveries??=[]
 for(let p of s.pets)if(species[p.species]&&!s.discoveries.includes(p.species))s.discoveries.push(p.species)
 return s
}
const opened=(s,z)=>s.stars>=threshold[z]
const count=(s,z)=>s.discoveries.filter(i=>species[i]?.zone===z).length
const nextEgg=(s,z)=>catalog[z].map((_,k)=>6*z+k).find(i=>!s.discoveries.includes(i)&&!s.nests.includes(i))
const current=(s)=>zones[s.zone]?s.zone:0
function banner(z){
 const [sky,land,accent]=colors[z]
 const stars='<path fill="#fff9be" d="M21 18l2 6 5 2-5 2-2 6-2-6-5-2 5-2zM139 8l2 6 5 2-5 2-2 6-2-6-5-2 5-2zM56 4l1 3 4 1-4 1-1 4-1-4-3-1 3-1z"/>'
 const house='<path fill="#ffeec1" d="M49 39h62v28H49z"/><path fill="#ff7756" d="M38 43q2-13 42-34 39 21 42 34z"/><path fill="#2d8586" d="M71 67V55a9 9 0 0118 0v12z"/><circle fill="#fff6c1" cx="80" cy="31" r="7"/><circle fill="#2d8586" cx="80" cy="31" r="4"/>'
 const fir=(x,y,c)=>'<g transform="translate('+x+' '+y+')"><path fill="#8e614c" d="M-4 0h8v-11h-8z"/><path fill="'+c+'" d="M0-43l-14 21h6L-19-7h38L8-22h6z"/></g>'
 const crystal=(x,y,c,a)=>'<g transform="translate('+x+' '+y+') rotate('+a+')"><path fill="'+c+'" d="M-13 0v-32L0-47l13 15V0z"/><path fill="white" opacity=".6" d="M-13 0v-32L0-47l-3 16V0z"/><path fill="#5444bf" opacity=".25" d="M13 0v-32L0-47l4 16V0z"/></g>'
 const icons=[
 house+fir(31,72,'#288467')+fir(137,75,'#61ac66'),
 fir(40,62,'#4f965b')+fir(123,66,'#27876b')+'<path d="M76 68V44h10v24" fill="#8a513d"/><circle cx="81" cy="33" r="26" fill="#e2a95b"/><circle cx="91" cy="31" r="21" fill="#efbd45"/><circle cx="100" cy="38" r="7" fill="#f66"/>',
 '<path fill="none" d="M88 70q0-29-15-37" stroke="#b66b37" stroke-width="8"/><path fill="#2b9b5d" d="M72 31Q60 10 32 32l32 2Q38 37 48 55l26-19 31 12Q103 30 84 32l27-10Q87 7 72 31z"/><circle cx="69" cy="38" r="6" fill="#8a492e"/>',
 crystal(60,65,'#ce87fe',-24)+crystal(106,70,'#f8b4ef',27)+crystal(84,61,'#76f8ff',3),
 '<path fill="#7696c4" d="M17 74L72 6l39 68M81 67l35-41 39 41"/><path fill="#fffcf5" d="M46 38L72 6l19 35-14-8-10 9-7-10zM103 41l13-15 14 16-12-5-6 6z"/>'+fir(37,72,'#44929b'),
 '<path fill="#774758" d="M25 68l38-46h32l38 46"/><path fill="#ff5236" d="M63 22l-21 26 21-12 3 23 11-25 20 12-9-12 31 18-24-30"/><path fill="#ffde50" d="M64 22l-8 13 12-9 1 14 6-15 14 9-5-9 17 6-6-9"/><circle cx="64" cy="12" r="4" fill="#ff4522"/><circle cx="93" cy="6" r="3" fill="#ffcf40"/>',
 '<path d="M34 60a46 46 0 0192 0" stroke="#f4798a" stroke-width="9" fill="none"/><path d="M43 60a37 37 0 0174 0" stroke="#ffeb85" stroke-width="9" fill="none"/><path d="M52 60a28 28 0 0156 0" stroke="#48caac" stroke-width="9" fill="none"/><circle cx="33" cy="59" r="16" fill="white"/><circle cx="125" cy="55" r="18" fill="white"/>',
 '<path d="M108 66v-26M57 65V37" stroke="#c16d7a" stroke-width="6"/><circle cx="108" cy="37" r="17" fill="#a680d6"/><circle cx="57" cy="28" r="24" fill="#f86879"/><path fill="none" stroke="white" stroke-linecap="round" stroke-width="5" d="M55 25q9-3 6 6c-4 7-14 4-13-5 0-14 21-15 24 1q0 18-19 18"/>',
 '<path fill="#fff5bf" d="M86 5a26 26 0 1017 40Q67 48 86 5"/>',
 '<g transform="translate(80 34) rotate(-25)"><circle r="24" fill="#f085b7"/><ellipse rx="47" ry="9" fill="none" stroke="#ffdb80" stroke-width="6"/><path fill="#f085b7" d="M-24 0a24 24 0 0148 0"/></g>'
 ]
 const id='zc'+z
 const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
 const cloud=(x,y,w)=>'<g opacity=".7" fill="white" transform="translate('+x+' '+y+') scale('+w+')"><rect x="-15" width="30" height="6" rx="3"/><circle cx="4" r="6"/><circle cx="-4" r="4"/></g>'
 const detail=[
  '<path d="M44 42q9 9 18-1 8 8 18-1 8 7 18 0 11 8 17 0" stroke="#fff6dc" fill="none" stroke-width="3"/><path d="M80 28v6m-3-3h6M73 66v-9a7 7 0 0114 0v9" fill="none" stroke="#fff4bf" stroke-width="2"/>'+[58,101].map(x=>circle(x,54,7,'#cf7144')+circle(x,54,5,'#87ddda')+'<path stroke="white" stroke-width="1.3" d="M'+x+' 49v10m-5-5h10"/>').join('')+circle(83,60,1.8,'#ffde77'),
  [65,83,103,112].map((x,i)=>circle(x,27+Math.sin(i*2)*13,5,'#eb5761')+circle(x-1,26+Math.sin(i*2)*13,1.5,'white')).join('')+'<path stroke="#fff1b7" stroke-width="2" d="M49 20q28 11 55-8" fill="none"/>',
  '<path fill="#fb8772" d="M112 52q18-18 34 3l-15-2-6-2z"/><path stroke="#724532" stroke-width="2" d="M129 43l-4 22"/><path fill="white" d="M23 56l10-12v12m2-8l7 8h-7z"/><path fill="#dc605a" d="M22 57h23l-4 5H26z"/>',
  stars+circle(73,38,3,'white')+circle(108,46,2,'white'),
  fir(130,68,'#267674')+Array.from({length:14},(_,i)=>circle(7+i*11,7+(13*i)%34,1.35,'white')).join(''),
  fir(136,70,'#4f8071')+circle(99,5,3,'#fff2a1')+circle(80,8,4,'#ff9c61')+circle(72,16,2,'white'),
  cloud(31,52,1.2)+cloud(123,54,1.25)+stars,
  [27,134].map(x=>'<path d="M'+(x-10)+' 57h20l-4 12h-12Z" fill="#e49a54"/>'+circle(x,55,10,'#fff0d3')+circle(x,46,4,'#e34b6c')).join(''),
  stars+fir(34,69,'#517a9c')+fir(126,67,'#684f99')+circle(98,28,3,'#fcda64'),
  stars+circle(126,45,6,'#fee8a7')+circle(44,30,4,'#9be4e2')
 ]
 let bloom='',grass=''
 for(let i=0;i<6;i++){
  const x=[15,27,46,113,131,145][i],y=[64,70,69,72,69,64][i],tint=['#f96668','#ffd451','#fff6d6'][i%3]
  grass+='<path d="M'+x+' '+y+'q-7 1-7-5 6 0 7 5 1-8 6-7 0 6-6 7" fill="#2c866c"/>'
  for(let k=0;k<5;k++)bloom+=circle(x+2.6*Math.sin(k*1.257),y-5+2.6*Math.cos(k*1.257),2.1,tint)
  bloom+=circle(x,y-5,1.8,'#ffce4b')
 }
 return '<svg aria-hidden="true" viewBox="0 0 160 85" style="height:auto;width:100%;max-height:121px;display:block;border-radius:15px" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="'+id+'" x2="0%" y2="100%"><stop stop-color="'+sky+'"/><stop offset=".69" stop-color="'+(z<8?'#fff7ce':'#9da1ed')+'"/><stop offset="1" stop-color="#5dcbd9"/></linearGradient></defs><rect width="160" height="85" fill="url(#'+id+')"/>'+(z>=8?stars:circle(127,19,15,'#fff7bb55')+circle(127,19,11,'#fff5b1')+cloud(25,15,.94)+cloud(132,28,.73))+'<path fill="'+land+'" opacity=".59" d="M0 37Q32 24 54 47Q98 24 115 45Q141 26 160 39V62H0Z"/><path fill="#48b3c6" opacity=".58" d="M0 48H160V85H0z"/><path d="M1 54h9m140 2h9M6 76h11m125 2h9M32 83h22m62-1h19" stroke-width="2" stroke="#fff" opacity=".78" stroke-linecap="round"/><ellipse cx="80" cy="68" rx="77" ry="16" fill="'+accent+'" opacity=".86"/><ellipse cx="80" cy="64" rx="77" ry="16" fill="'+land+'"/><ellipse cx="80" cy="66" rx="50" ry="8" fill="#392151" opacity=".16"/>'+icons[z]+detail[z]+grass+bloom+'<path d="M68 71h17m-7 5h14" stroke="#fff" stroke-width="3" opacity=".58" stroke-linecap="round"/></svg>'
}
function lock(g,z){g.toast('Earn '+(threshold[z]-state(g).stars)+' more stars by playing games or finding eggs.')}
function tabs(g,mode){
 const s=state(g)
 return '<div class="wrap" style="margin-bottom:15px">'+(mode==='map'?'<b>'+s.stars+' ★</b>':g.btn('Map','map',()=>explore(g)))+(mode==='book'?'<b>'+s.discoveries.length+' / 60</b>':g.btn('Egg book','book-open',()=>eggs(g)))+(mode==='shop'?'<b>'+s.coins+' coins</b>':g.btn('Egg shop','store',()=>eggShop(g)))+'</div>'
}
export function explore(g){
 const s=state(g)
 const next=zones.findIndex((_,z)=>!opened(s,z))
 const cards=zones.map((name,z)=>{
 const open=opened(s,z)
 return '<button class="card" style="'+(z===s.zone?'border-color:#12ac9b;background:#ddf9ed;':'')+'" '+g.click(()=>open?showZone(g,z):lock(g,z))+'><div style="width:100%;opacity:'+(open?1:.65)+'">'+banner(z)+'</div>'+name+'<small>'+(open?(z===s.zone?'Here · ':'')+count(s,z)+'/6 hatched':g.icon('lock-keyhole')+' '+threshold[z]+' stars')+'</small></button>'
 }).join('')
 g.dialog('Island map',tabs(g,'map')+'<p style="text-align:center;margin-bottom:12px">'+(next<0?'Every shore is open! Find all 60 friends.':zones[next]+' opens at '+threshold[next]+' stars.')+'</p><div class="grid">'+cards+'</div>')
}
function showZone(g,z){
 if(!opened(state(g),z))return lock(g,z)
 const wins=g.state.routes[z]
 g.dialog(zones[z],'<div class="stack">'+banner(z)+'<h2>'+routes[z]+'</h2><small>'+count(g.state,z)+' of 6 hatched · '+wins+' trips</small>'+g.btn('Find an egg','egg',()=>quest(g,z),'yellow wide')+g.btn('Visit','map-pin',()=>g.place(z),'green wide')+g.btn('Local pets','paw-print',()=>eggs(g,z))+'</div>','compact',()=>explore(g))
}
function hatch(g,i){
 const s=state(g),index=s.nests.indexOf(i)
 if(index===-1)return
 s.nests.splice(index,1)
 g.hatch(i,{...species[i].style})
}
function shelf(g,z,shop){
 const s=state(g),list=species.filter(p=>p.zone===z)
 const choices=zones.map((name,j)=>'<option value="'+j+'" '+(j===z?'selected':'')+'>'+name+' · '+count(s,j)+'/6</option>').join('')
 const cards=list.map(({id,name,tier,rarity})=>{
 const pet=s.pets.find(p=>p.species===id),ready=s.nests.includes(id)
 const text=pet?'Hatched':ready?'Ready to hatch':!opened(s,z)?threshold[z]+' stars':shop?price[tier]+' coins':nextEgg(s,z)===id?'Find this egg':'See clue'
 return '<button class="card" style="background:linear-gradient(158deg,'+colors[z][0]+'42,#fffcef 66%);border-color:'+colors[z][1]+'" '+g.click(()=>detail(g,id,shop))+'><small>'+rarity+'</small><img data-creature="'+id+'" alt=""/>'+name+'<small style="color:'+(ready?'#c75731':'#087767')+'">'+text+'</small></button>'
 }).join('')
 const waiting=!s.nests.length?'':'<div class="row" style="margin-bottom:14px">'+g.btn('Hatch '+species[s.nests[0]].name+(s.nests.length>1?' · '+s.nests.length+' waiting':''),'egg',()=>hatch(g,s.nests[0]),'yellow')+'</div>'
 const d=g.dialog(shop?'Egg shop':'Egg book',tabs(g,shop?'shop':'book')+waiting+'<div class="wrap" style="margin-bottom:15px"><select aria-label="Island" style="max-width:100%;font:800 17px Nunito;color:#164c57;border:2px solid #edd5a6;border-radius:16px;background:white;padding:12px">'+choices+'</select>'+(opened(s,z)?g.btn('Find an egg','egg',()=>quest(g,z),'green'):'')+'</div><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(182px,45%),1fr))">'+cards+'</div><p style="margin-top:14px;text-align:center">'+(shop?'Choose the exact egg you want, or find every egg by exploring.':count(s,z)===6?'Island mastered!':'Each adventure finds a new friend until all six hatch.')+'</p>')
 d.querySelector('select').onchange=e=>shelf(g,+e.target.value,shop)
 d.querySelectorAll('[data-creature]').forEach(img=>g.view.thumb(img,species[+img.dataset.creature].style))
}
export function eggs(g,z=current(g.state)){shelf(g,zones[z]?+z:0,false)}
export function eggShop(g,z=current(g.state)){shelf(g,zones[z]?+z:0,true)}
function detail(g,id,shop){
 const s=state(g),{name,zone:z,style,rarity,tier}=species[id],found=s.pets.findIndex(p=>p.species===id),ready=s.nests.includes(id),cost=price[tier]
 const behind=species.filter(p=>p.zone===z&&p.id<id&&!s.discoveries.includes(p.id)&&!s.nests.includes(p.id)).length
 let buttons
 if(found>=0)buttons=g.btn('Play with '+s.pets[found].name,'heart',()=>{s.active=found;g.save();g.home()},'green wide')
 else if(ready)buttons=g.btn('Hatch now','egg',()=>hatch(g,id),'yellow wide')
 else if(!opened(s,z))buttons=g.btn('Unlock at '+threshold[z]+' stars','lock-keyhole',()=>explore(g),'wide')
 else buttons='<p>'+(behind?'Find '+behind+' more '+types[z].toLowerCase()+' egg'+(behind===1?'':'s')+' first.':'The next '+types[z].toLowerCase()+' egg holds this friend!')+'</p>'+g.btn(routes[z],'map-pin',()=>quest(g,z),'green wide')+g.btn('Buy egg · '+cost+' coins','coins',()=>{if(!s.nests.includes(id)&&g.spend(cost)){s.nests.push(id);g.save();detail(g,id,shop)}},'yellow wide')+'<small>You have '+s.coins+' coins</small>'
 const d=g.dialog(name,'<div class="stack"><small>'+rarity+' · '+zones[z]+'</small><img alt="" style="height:min(24vh,190px)">'+buttons+'</div>','compact',()=>shelf(g,z,shop))
 g.view.thumb(d.querySelector('img'),style)
}

/* Five different puzzles. Higher ranks add steps, never a countdown. */
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const symbols=[
 ['flower-2','sprout','sun','heart','apple','cherry'],
 ['flower','leaf','flower-2','sprout','tree-pine','rabbit'],
 ['shell','fish','waves','sun','anchor','ship'],
 ['gem','diamond','triangle','star','sparkle','circle'],
 ['snowflake','moon','lightbulb','sun','star','cloud'],
 ['flame','sun','mountain','gem','cloud','sparkles'],
 ['cloud','sun','star','bird','wind','rainbow'],
 ['ice-cream-cone','cake-slice','candy','cherry','apple','cookie'],
 ['moon','star','sparkles','sun','cloud','bird'],
 ['star','moon','orbit','sun','rocket','satellite']
]
const swatches=['#ffaaa6','#bce894','#ffd66e','#b79ef3','#75dcf5','#ffa4d5']
const instructions=[
 'Ring the garden bells in this order.',
 'Tap each flower or leaf in the trail.',
 'Turn shells over to match the pairs.',
 'Join the gems from left to right. Tap a tile to turn it.',
 'Light every lantern. Tapping one flips its neighbors too.',
 'Build a path over lava. Tap to turn the stones.',
 'Play the breeze chimes in this order.',
 'Turn sweets over and match the pairs.',
 'Follow the trail to the moon.',
 'Light all the stars. Tapping one flips its neighbors too.'
]
function won(g,z){
 const s=state(g),id=nextEgg(s,z)
 s.routes[z]++
 const bonus=s.routes[z]===6?150:0,coins=25+z*3+Math.min(45,s.routes[z]*5)+bonus
 const before=zones.findIndex((_,n)=>!opened(s,n))
 s.stars++
 if(id!=null)s.nests.push(id)
 const note=before>=0&&opened(s,before)?zones[before]+' unlocked!':bonus?'Six adventures! Master bonus earned.':''
 if(id!=null)g.remember?.('Found the '+species[id].name+' egg in '+zones[z]+'.')
 if(bonus)g.remember?.('Mastered '+routes[z]+'!')
 g.earn(coins,10,'');g.sound('yay');g.view.act('dance',2)
 const title=id==null?'Trail complete!':types[z]+' egg!'
 const reward=id==null?'':('<div class="shell" style="width:79px;height:98px"></div><h2>'+species[id].name+'</h2><small>'+species[id].rarity+'</small>')
 const actions=id==null?g.btn('Play again','rotate-ccw',()=>quest(g,z),'green wide'):g.btn('Hatch now','egg',()=>hatch(g,id),'yellow wide')
 g.dialog(title,'<div class="stack">'+reward+'<p>+1 star · +'+coins+' coins</p>'+(note?'<p>'+note+'</p>':'')+actions+g.btn('Egg book','book-open',()=>eggs(g,z))+'</div>','compact',()=>g.home())
}
function square(g,z,i){
 return '<span style="display:inline-flex;background:'+swatches[i]+';border-radius:12px;padding:6px;align-items:center;justify-content:center">'+g.icon(symbols[z][i])+'</span>'
}
export function quest(g,zone=state(g).zone){
 const s=state(g),z=zones[zone]?+zone:current(s)
 if(!opened(s,z))return lock(g,z)
 g.place(z)
 const rank=Math.min(5,s.routes[z])
 const d=g.dialog(routes[z],'<div class="stack">'+banner(z)+'<p>'+instructions[z]+'</p><div data-clue class="wrap" style="gap:5px"></div><div data-puzzle style="display:grid;gap:8px;width:min(100%,365px)"></div><div class="between wide"><small data-goal></small>'+g.btn('Hint','lightbulb',()=>hint())+'</div></div>','compact')
 const grid=d.querySelector('[data-puzzle]'),clue=d.querySelector('[data-clue]'),goal=d.querySelector('[data-goal]')
 const make=(n,cols,fn)=>{
 grid.style.gridTemplateColumns='repeat('+cols+',minmax(0,1fr))'
 grid.innerHTML=Array.from({length:n},(_,i)=>'<button style="height:clamp(49px,9vmin,84px);padding:2px 0 4px;font-size:22px;min-width:0;border-radius:17px;box-shadow:inset 0 -4px #1b4f5920" '+g.click(()=>{if(!done)fn(i)})+'></button>').join('')
 return [...grid.children]
 }
 let hint=()=>{},done=false
 const delay=(f,t=650)=>setTimeout(()=>{if(d.isConnected)f()},t)
 const win=()=>{if(done)return;done=true;g.sound('yay');delay(()=>won(g,z),420)}
 const blink=(el,correct=true)=>{
 el.animate?.([{transform:'scale(1)'},{transform:'scale(.86)',outline:'4px solid '+(correct?'#06867d':'#eb705b')},{transform:'scale(1)'}],{duration:560})
 }
 if([0,1,6,8].includes(z)){
 const bells=z===0||z===6,n=bells?4:6,length=3+rank,order=Array.from({length},()=>Math.floor(Math.random()*n))
 let at=0,keys=shuffle([...Array(n).keys()])
 function show(){
 clue.innerHTML=order.map((x,i)=>'<span style="opacity:'+(i<at?.23:1)+';border-radius:12px;outline:'+(i===at?'3px solid #00675f':'none')+'">'+square(g,z,x)+'</span>').join('')
 goal.textContent=at+' / '+length+' steps'
 }
 const cells=make(n,bells?4:3,i=>{
 if(keys[i]!==order[at]){blink(cells[i],false);hint();return}
 blink(cells[i]);g.sound('voice',[1,2,4,6,7,14][keys[i]]);at++;show()
 if(at===order.length)return win()
 if(!bells){keys=shuffle(keys);draw()}
 })
 function draw(){cells.forEach((el,i)=>{
 el.innerHTML=g.icon(symbols[z][keys[i]]);el.style.background=swatches[keys[i]];el.setAttribute('aria-label',symbols[z][keys[i]])
 })}
 hint=()=>{if(!done)blink(cells[keys.indexOf(order[at])])}
 draw();show()
 }else if(z===2||z===7){
 const size=rank<2?3:rank<4?4:6
 const values=shuffle(Array.from({length:size*2},(_,i)=>i%size))
 const solved=new Set();let selected=null,busy=false
 const cells=make(values.length,size===3?3:4,i=>{
 if(busy||solved.has(i)||i===selected)return
 reveal(i);g.sound('pop')
 if(selected===null){selected=i;return}
 if(values[i]===values[selected]){
 solved.add(selected);solved.add(i);cells[selected].disabled=cells[i].disabled=true;selected=null;progress()
 if(solved.size===values.length)win()
 }else{busy=true;delay(()=>{hide(i);hide(selected);selected=null;busy=false},820)}
 })
 const reveal=i=>{cells[i].innerHTML=g.icon(symbols[z][values[i]]);cells[i].style.background=swatches[values[i]];cells[i].setAttribute('aria-label',symbols[z][values[i]])}
 const hide=i=>{cells[i].innerHTML=g.icon(z===2?'shell':'gift');cells[i].style.background=z===2?'#b2e9fa':'#ffd9ed';cells[i].setAttribute('aria-label','Turn over '+(i+1))}
 function progress(){goal.textContent=solved.size/2+' / '+size+' pairs'}
 hint=()=>{if(!busy&&!done){busy=true;cells.forEach((_,i)=>reveal(i));delay(()=>{cells.forEach((_,i)=>{if(!solved.has(i)&&i!==selected)hide(i)});busy=false},1550)}}
 cells.forEach((_,i)=>hide(i));progress()
 }else if(z===3||z===5){
 const n=rank<3?3:4
 const order=Array(n*3).fill(0)
 // A single unbroken track snakes through every row. Straight pieces have two valid angles.
 const target=order.map((_,i)=>{
 const x=i%n,y=Math.floor(i/n)
 if(y===0)return x===n-1?1:0
 if(y===1)return x===0?0:x===n-1?2:0
 return x===0?3:0
 })
 const corner=i=>i===n-1||i===n||i===2*n-1||i===2*n
 const turn=target.map((v,i)=>v+((i*3+rank)%5===0?0:1+Math.floor(Math.random()*(corner(i)?3:1))))
 const ok=i=>(turn[i]-target[i])%(corner(i)?4:2)===0
 const cells=make(n*3,n,i=>{turn[i]++;draw();g.sound('pop');if(turn.every((v,i)=>ok(i)))win()})
 function draw(){
 cells.forEach((el,i)=>{
 el.style.borderRadius='10px';el.style.background=ok(i)?'#bcebb9':z===3?'#ded4fe':'#ffd8b9'
 el.setAttribute('aria-label','Turn tile '+(i+1))
 el.innerHTML='<svg aria-hidden="true" style="width:100%;height:100%" viewBox="0 0 80 80" preserveAspectRatio="none"><g transform="rotate('+turn[i]*90+' 40 40)"><path d="'+(corner(i)?'M80 40H40V80':'M0 40H80')+'" fill="none" stroke="#288588" stroke-linejoin="round" stroke-width="14"/><circle cx="40" cy="40" r="10" fill="#ffcf47" stroke="#fff" stroke-width="3"/></g></svg>'
 })
 goal.textContent=turn.filter((v,i)=>ok(i)).length+' / '+turn.length+' connected'
 }
 hint=()=>{const i=turn.findIndex((_,i)=>!ok(i));if(i>=0){turn[i]=target[i];blink(cells[i]);draw();if(turn.every((v,i)=>ok(i)))win()}}
 draw()
 }else{
 const n=rank<3?6:9,pattern=Array.from({length:n},()=>true),changes=new Set()
 function flip(i){
 for(let j of [i,i-3,i+3,i%3===0?-1:i-1,i%3===2?-1:i+1])if(j>=0&&j<n)pattern[j]=!pattern[j]
 if(changes.has(i))changes.delete(i);else changes.add(i)
 }
 const cells=make(n,3,i=>{flip(i);draw();g.sound('pop');if(pattern.every(Boolean))win()})
 function draw(){
 cells.forEach((el,i)=>{
 el.innerHTML=g.icon(z===4?'lightbulb':'star');el.style.background=pattern[i]?'#ffdf67':'#64678a';el.style.color=pattern[i]?'#744916':'#ccd1ee'
 el.setAttribute('aria-label',(pattern[i]?'Bright ':'Dark ')+(i+1))
 })
 goal.textContent=pattern.filter(Boolean).length+' / '+n+' lit'
 }
 shuffle([...Array(n).keys()]).slice(0,1+rank).forEach(flip)
 if(pattern.every(Boolean))flip(0)
 hint=()=>{if(!done)blink(cells[changes.values().next().value])}
 draw()
 }
}
