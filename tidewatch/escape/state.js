// State transitions shared by solo play and the hosted game. IDs are stable
// seats, with room-wide finds recorded only once even on simultaneous taps.
export const ROOMS=23, PUZZLES=ROOMS*3
const blank=(n,a)=>Array.from({length:n},(_,i)=>a?.[i]||0)
// Saves from the first edition had three rooms. Their finds carry over.
export function upgrade(s){
 if(!s||!Array.isArray(s.locks))return s
 for(const k of ['locks','notes','hints'])s[k]=blank(PUZZLES,s[k])
 for(const k of ['relics','lights'])s[k]=blank(ROOMS,s[k])
 s.from=s.from||0
 if(s.chapter<ROOMS)s.ended=0
 return s
}
const reseed=n=>(n*229+1763)%999999+1
export function fresh(seed,token,now=Date.now()){
 return {seed,chapter:-1,from:0,started:0,ended:0,stageAt:now,litAt:0,host:0,members:[{key:token,seen:now,at:'',badge:0},null,null,null],
  locks:blank(PUZZLES),notes:blank(PUZZLES),hints:blank(PUZZLES),relics:blank(ROOMS),lights:blank(ROOMS),ping:null,events:[],serial:0}
}
export function record(s,type,id,n,now){
 s.events.push({seq:++s.serial,type,id,n,when:now})
 if(s.events.length>10)s.events.shift()
}
export function view(s,now){
 return {...s,members:s.members.map(m=>m?{badge:m.badge,here:now-m.seen<32000,at:m.at}:null)}
}
export function available(s){
 return s.members.map((m,i)=>m&&(m.here??true)?i:-1).filter(i=>i>=0)
}
export function allSolved(s){
 return s.chapter>=0&&s.chapter<ROOMS&&s.locks.slice(s.chapter*3,s.chapter*3+3).every(Boolean)
}
export function canOpen(s,now){
 const ch=s.chapter
 if(!allSolved(s)||!s.relics[ch]||!s.lights[ch])return false
 return s.members.every((m,i)=>!m||m.here===false||now-m.seen>32000||!!(s.lights[ch]&(1<<i)))||now-s.litAt>14000
}
export function transition(s,id,action,now=Date.now()){
 const {type,n}=action,me=s.members[id],ch=s.chapter,active=ch>=0&&ch<ROOMS
 if(!me)return false
 const num=Number.isInteger(n)?n:-1
 const here=num>=ch*3&&num<ch*3+3
 const host=s.host===id
 const stage=(i)=>{
  s.chapter=i;s.stageAt=now;s.ping=null;s.litAt=0
  for(const m of s.members)if(m)m.at=''
  if(!s.started)s.started=now
  if(i===ROOMS)s.ended=now
 }
 switch(type){
 case 'leave':
  s.members[id]=null
  if(host)s.host=s.members.findIndex(Boolean)
  break
 case 'profile':
  if(ch!==-1||num<0||num>7||s.members.some(m=>m?.badge===num))return false
  me.badge=num;break
 case 'start':
  if(!host||ch!==-1)return false
  s.from=0;stage(0);break
 case 'travel':
  // The host picks a room on the voyage map. A room played again gets new puzzles.
  if(!host||num<0||num>=ROOMS)return false
  if(ch!==-1){
   s.seed=reseed(s.seed);s.ended=0
   if(ch===ROOMS)s.started=0
   for(const k of ['locks','notes','hints'])s[k].fill(0,num*3)
   for(const k of ['relics','lights'])s[k].fill(0,num)
  }
  s.from=ch===-1||ch===ROOMS?num:Math.min(s.from||0,num)
  stage(num);break
 case 'focus':
  if(!active||action.ch!==ch||!(/^(?:[pc]\d{1,2}|r|d|)$/).test(String(action.at??'')))return false
  me.at=String(action.at||'');return true
 case 'ping':
  if(!active||action.ch!==ch||num<0||num>7)return false
  s.ping={id,n:num,when:now};break
 case 'note':
  if(!active||!here||s.notes[num])return false
  s.notes[num]=id+1;break
 case 'hint':
  if(!active||!here||s.locks[num]||s.hints[num]>=3)return false
  s.hints[num]=Math.max(s.hints[num],Math.min(3,Math.max(0,Number(action.level)||0)));return true
 case 'solve':
  if(!active||!here||s.locks[num])return false
  s.locks[num]=id+1;break
 case 'relic':
  if(!active||num!==ch||!allSolved(s)||s.relics[ch])return false
  s.relics[ch]=id+1;break
 case 'light':
  if(!active||num!==ch||!s.relics[ch]||s.lights[ch]&(1<<id))return false
  if(!s.lights[ch])s.litAt=now
  s.lights[ch]|=(1<<id);break
 case 'advance':
  if(num!==ch||!canOpen(s,now))return false
  stage(ch+1);break
 case 'again':{
  if(ch!==ROOMS||!host)return false
  const party=s.members
  const saved=s.serial
  Object.assign(s,fresh(reseed(s.seed),'',now),{host:id,members:party,serial:saved})
  stage(-1);break}
 default:return false
 }
 record(s,type,id,num,now);return true
}
