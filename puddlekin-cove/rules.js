// The family room's rules, the same ones the original server used. A room is plain
// data: who is here, which stars are caught, and the race. The device that keeps the
// room runs these. Anything that arrives from another device goes through clean().
export const STALE=75000
const num=(n,min,max)=>Math.min(max,Math.max(min,Number(n)||0))
const int=(n,max=14)=>Math.floor(num(n,0,max))
const traits='body ears eyes tail coat markings extras eyeColor color accent personality voice'.split(' ')
const aliases=['Peach','Berry','Mint','Honey']
const actions='idle walk pet dance jump roll spin wave happy sleep bath eat sit shake fly cuddle flip swim race bow stretch yawn'.split(' ')
const toyKinds=[0,2,3,4,10,11,15,16]
export const whole=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b
export const time=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0
const token=k=>typeof k==='string'&&/^[0-9a-f]{32}$/.test(k)
const no=(error,status=400,changed=false)=>({error,status,changed})
function parse(x){
 const me={style:Object.fromEntries(traits.map(k=>[k,int(x.style?.[k])])),x:num(x.x,-4,4),z:num(x.z,-2,2),act:actions.includes(x.act)?x.act:'idle',wear:int(x.wear,75),zone:int(x.zone,10),activity:int(x.activity,3)}
 if(Array.isArray(x.home))me.home=x.home.slice(0,24).map(a=>[int(a?.[0],99),num(a?.[1],-4,4),num(a?.[2],-2,2),num(a?.[3],-7,7)])
 return me
}
export const fresh=(x,now)=>({players:[{...parse(x),id:0,key:x.token,stamp:now,gifts:0}],stars:[],round:0,race:null})
export const seat=(data,key)=>data.players.find(p=>p.key===key)
/* What one player is told. Never includes anyone else's key. */
export function view(data,key,code,now){
 const self=seat(data,key)
 return {code,token:key,id:self?.id,host:data.players[0]?.id,players:data.players.map(({id,style,x,z,act,zone,home,wear,gifts,activity=0,toys=[],cheers=0})=>({id,name:aliases[id],style,x,z,act,zone,home,wear,gifts,activity,toys,cheers})),stars:data.stars,round:data.round,race:data.race,now}
}
export function run(data,x,now){
 if(!x||!['join','update','leave'].includes(x.cmd)||!token(x.token))return no('Check your connection.')
 const before=data.players.length
 data.players=data.players.filter(p=>p.stamp>=now-STALE)
 const players=data.players,me=parse(x)
 if(!players.length)return no('Room closed. Make another!',404)
 let p=seat(data,x.token)
 if(x.cmd==='join'&&!p){
  if(players.length>=4)return no('All four spots are taken.',409,before!==players.length)
  const id=[0,1,2,3].find(id=>!players.some(a=>a.id===id))
  p={id,key:x.token,gifts:0};players.push(p)
 }
 if(!p)return no('Join again with the room code.',403,before!==players.length)
 if(x.cmd==='leave'){players.splice(players.indexOf(p),1);return {empty:!players.length}}
 Object.assign(p,me,{stamp:now})
 // Each visitor owns only their own temporary play set. Departure drops their toys.
 p.toys??=[]
 if(x.clearToys===true)p.toys=[]
 else if(Number.isInteger(x.removeToy)&&x.removeToy>=0&&x.removeToy<p.toys.length)p.toys.splice(x.removeToy,1)
 else if(Array.isArray(x.addToy)&&p.toys.length<3&&whole(x.addToy[0],0,99)&&toyKinds.includes(x.addToy[0]%20)){
  const toy=[x.addToy[0],num(x.addToy[1],-3.3,3.3),num(x.addToy[2],-1.85,1.55),0]
  if(players.every(a=>!(a.toys||[]).some(t=>Math.hypot(t[1]-toy[1],t[2]-toy[2])<1.08)))p.toys.push(toy)
 }
 if(x.cheer===true&&(!p.lastCheer||now-p.lastCheer>1300)){p.cheers=(p.cheers||0)+1;p.lastCheer=now}
 const to=players.find(a=>a.id===x.gift)
 if(to&&to!==p&&(!p.given||now-p.given>5000)){to.gifts++;p.given=now}
 if(whole(x.star,0,7)&&x.round===data.round&&!data.stars.includes(x.star)){
  data.stars.push(x.star);if(data.stars.length===8){data.round++;data.stars=[]}
 }
 if(x.race==='start'&&p===players[0]&&(!data.race||data.race.start<now-23000))data.race={start:now+4500,scores:{},water:x.water===true,zone:p.zone<10?p.zone:0}
 if(data.race&&now>=data.race.start&&now<data.race.start+18000&&x.race==='run')data.race.scores[p.id]=Math.max(data.race.scores[p.id]||0,int(x.score,100))
 return {}
}
/* Rebuild a room from known fields only. Anything odd is refused whole. */
export function clean(r){
 try{
  if(!whole(r.round,0,1e6)||!Array.isArray(r.players)||r.players.length<1||r.players.length>4)return null
  if(!Array.isArray(r.stars)||r.stars.length>7||!r.stars.every(s=>whole(s,0,7)))return null
  const players=r.players.map(p=>{
   if(!whole(p.id,0,3)||!token(p.key)||!time(p.stamp)||!whole(p.gifts,0,1e5)||!whole(p.cheers??0,0,1e6)||!time(p.lastCheer??0)||!time(p.given??0))throw 0
   const toys=(p.toys??[]).map(t=>{if(!whole(t[0],0,99)||!toyKinds.includes(t[0]%20))throw 0;return [t[0],num(t[1],-3.3,3.3),num(t[2],-1.85,1.55),0]})
   if(toys.length>3)throw 0
   return {...parse(p),id:p.id,key:p.key,stamp:p.stamp,gifts:p.gifts,toys,cheers:p.cheers||0,lastCheer:p.lastCheer||0,given:p.given||0}
  })
  if(new Set(players.map(p=>p.id)).size!==players.length||new Set(players.map(p=>p.key)).size!==players.length)return null
  let race=null
  if(r.race){
   if(!time(r.race.start))return null
   race={start:r.race.start,scores:{},water:r.race.water===true,zone:int(r.race.zone,9)}
   for(const i of [0,1,2,3])if(r.race.scores?.[i]!==undefined)race.scores[i]=int(r.race.scores[i],100)
  }
  return {players,stars:[...new Set(r.stars)],round:r.round,race}
 }catch{return null}
}
/* Two devices both kept the room for a moment. Keep what either of them knew. */
export function merge(a,b,now){
 const was=JSON.stringify(a)
 if(b.round>a.round){a.round=b.round;a.stars=b.stars}
 else if(b.round===a.round)for(const s of b.stars)if(!a.stars.includes(s)&&a.stars.length<7)a.stars.push(s)
 for(const q of b.players){
  const p=seat(a,q.key)
  if(p){p.gifts=Math.max(p.gifts,q.gifts);continue}
  if(now-q.stamp>12000||a.players.length>=4)continue
  if(a.players.some(o=>o.id===q.id))continue
  a.players.push(q)
 }
 if(b.race&&(!a.race||b.race.start>a.race.start))a.race=b.race
 return JSON.stringify(a)!==was
}
