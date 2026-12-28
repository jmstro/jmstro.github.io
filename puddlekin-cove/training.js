export const tricks=['wave','spin','roll','dance','fly','jump','bow','flip','balance','clap','moonwalk','peekaboo','twirl','hop','cheer']
const paths=[
 [3,0,1,4,5,2],[0,1,2,5,8,7,6,3,4],[6,7,8,5,2],[6,3,1,5,8],[6,0,4,2,8],
 [6,4,2],[0,4,8,7,6],[6,3,0,1,2,5,4],[3,4,5],[0,4,2],[8,7,6,3,4,5],
 [0,1,2,5,4,3],[4,5,8,7,6,3,0,1,2],[6,3,1,5,8,7],[0,3,7,5,2]
]
function word(t){return t[0].toUpperCase()+t.slice(1)}
export function practice(g,back){
 const p=g.pet()
 const buttons=tricks.map((t,i)=>{
 const known=p.tricks.includes(t)
 return g.btn(word(t),known?'check':'sparkles',()=>draw(g,i,back),known?'green':'')
 }).join('')
 g.dialog('Paw school','<div class="stack"><p>Choose a move. Trace its shape to teach '+g.esc(p.name)+'!</p><div class="wrap">'+buttons+'</div><small>'+tricks.filter(t=>p.tricks.includes(t)).length+' of 15 tricks learned</small></div>','compact',back)
}
function draw(g,i,back){
 const p=g.pet(),route=paths[i],t=tricks[i]
 const d=g.dialog(word(t),'<div class="stack"><p>Trace from the gold paw. You can also tap each dot.</p><canvas width="660" height="660" style="max-width:100%;width:min(100%,340px,50vh);touch-action:none;aspect-ratio:1;background:#e1f6e4;border-radius:28px"></canvas><b data-steps></b></div>','compact',()=>practice(g,back))
 const surface=d.querySelector('canvas'),c=surface.getContext('2d'),point=v=>[108+222*(v%3),108+222*Math.floor(v/3)]
 let n=0
 function paint(){
 c.clearRect(0,0,660,660)
 for(let j=1;j<route.length;j++){
 c.strokeStyle=j<n?'#10ab96':'#96c4b8';c.lineCap='round';c.lineWidth=20
 c.beginPath();c.moveTo(...point(route[j-1]));c.lineTo(...point(route[j]));c.stroke()
 }
 for(let j=0;j<9;j++){
 const [x,y]=point(j),idx=route.indexOf(j),next=idx===n
 c.beginPath();c.arc(x,y,idx<0?17:next?66:48,0,Math.PI*2)
 c.fillStyle=idx<0?'#b4d9ce':next?'#ffca44':idx<n?'#079f90':'white';c.fill()
 if(idx<0)continue
 c.lineWidth=7;c.strokeStyle=next?'#ed9422':'#72c6b6';c.stroke()
 c.fillStyle=idx<n?'white':'#175560';c.textAlign='center';c.textBaseline='middle';c.font='800 52px "Baloo 2",sans-serif'
 if(!next)c.fillText(idx<n?'✓':idx+1,x,y+5)
 else {for(let k=0;k<4;k++){const a=(k-1.5)*.76;c.beginPath();c.ellipse(x+39*Math.sin(a),y+5-38*Math.cos(a),8.5,11,a,0,Math.PI*2);c.fill()}c.beginPath();c.ellipse(x,y+14,23,18,0,0,Math.PI*2);c.fill()}
 }
 d.querySelector('[data-steps]').textContent=n+' / '+route.length
 }
 function trace(e){
 if(n===route.length)return
 const r=surface.getBoundingClientRect(),[x,y]=point(route[n])
 if(Math.hypot((e.clientX-r.left)*660/r.width-x,(e.clientY-r.top)*660/r.height-y)>99)return
 ++n;g.sound('pop');paint()
 if(n===route.length){
 const fresh=!p.tricks.includes(t)
 if(fresh){
 p.tricks.push(t);g.state.stars++;g.remember(p.name+' learned '+t+' at Paw school!');g.earn(24,12,'New trick!')
 }else g.sound('voice')
 setTimeout(()=>{
 if(!d.isConnected)return
 g.enter('training');g.view.setMode('home');g.showPet()
 const show=()=>{g.sound('voice');g.view.act(t,3);g.fx(innerWidth/2,innerHeight*.4,'✦')}
 const again=()=>{p.favoriteTrick=t;g.save();show()}
 g.hud.innerHTML='<div class="tleft">'+g.circle('x','Back to the cove',g.home)+'</div><div class="floatbar stack" style="width:max-content"><h2>'+g.esc(p.name)+' · '+word(t)+'</h2><div class="row">'+g.btn('Again!','heart',again,'yellow')+g.btn('More','paw-print',()=>{g.home();practice(g,back)},'green')+'</div></div>'
 show()
 },270)
 }
 }
 let active
 surface.onpointerdown=e=>{active=e.pointerId;surface.setPointerCapture(e.pointerId);trace(e)}
 surface.onpointermove=e=>{if(active===e.pointerId)trace(e)}
 surface.onpointerup=surface.onpointercancel=()=>active=null
 paint()
}
export function badges(g){
 const s=g.state,p=g.pet()
 const goals=[
 ['A warm welcome','Hatch a pet','egg',s.pets.length,1],
 ['Best friends','Raise a bond to 100','heart',Math.max(...s.pets.map(q=>q.needs[5])),100],
 ['Snack expert','Find a favorite food','apple',+s.pets.some(q=>q.favoriteSnack!=null),1],
 ['Closet full','Own 8 accessories','shirt',s.owned.length,8],
 ['Playroom','Collect 10 furnishings','house',s.inventory.length,10],
 ['Party time','Try all 4 festivals','sparkles',s.festival?.counts.filter(Boolean).length||0,4],
 ['Picture day','Take 5 pictures','camera',s.shots||0,5],
 ['Little family','Raise 3 pets','paw-print',s.pets.length,3],
 ['Explorer','Unlock all the islands','map',s.stars,22],
 ['Game time','Try all the mini-games','gamepad-2',s.plays.filter(Boolean).length,15],
 ['Paw scholar','Teach one pet all 15 moves','graduation-cap',Math.max(...s.pets.map(q=>tricks.filter(t=>q.tricks.includes(t)).length)),15],
 ['Master builder','Open all 12 home areas','hammer',s.rooms.filter(Boolean).length,12],
 ['Local legend','Raise a magical pet','wand-sparkles',Math.max(...s.pets.map(q=>g.phase(q))),4],
 ['Island champion','Win 6 quests at each stop','flag',s.routes?.filter(v=>v>=6).length||0,10],
 ['Full nest','Hatch all 60 island pets','crown',new Set(s.pets.map(q=>q.species).filter(v=>v>=0)).size,60]]
 s.badges??=[]
 const cards=goals.map(([name,label,ic,value,total],i)=>{
 const ready=value>=total,claimed=s.badges.includes(i),prize=40+i*15
 return '<button class="card '+(ready&&!claimed?'chosen':'')+'" '+g.click(()=>{
 if(claimed)return g.toast('You earned '+name+'!')
 if(!ready)return g.toast(label)
 s.badges.push(i);g.remember(p.name+' earned '+name+'!');g.earn(prize,12,'Badge earned!');g.sound('yay');badges(g)
 })+'>'+g.icon(claimed?'check':ic)+name+'<small>'+label+'</small><b>'+(claimed?'Collected':ready?'Get '+prize+' coins':value+' / '+total)+'</b></button>'
 }).join('')
 g.dialog('Cove badges · '+s.badges.length+' / 15','<div class="grid">'+cards+'</div>')
}
