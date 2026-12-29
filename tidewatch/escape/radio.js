// The room without a server. GitHub Pages only hands out files, so the crew's own
// devices keep the room: one of them (the keeper) runs the rules that the hosted
// edition ran on its server, and tells the others what changed. If the keeper goes
// quiet, the next device takes over from its own copy. Notes travel through free
// public MQTT relays, several at once, scrambled with a key made from the room code.
import {fresh,transition,view,record,ROOMS,PUZZLES} from './state.js'
const net=(typeof window!=='undefined'&&window.TW_NET)||{}
const relays=net.brokers||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt']
const TTL=24*3600*1000
const enc=new TextEncoder(),dec=new TextDecoder()
const hex=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),v=>v.toString(16).padStart(2,'0')).join('')
const rand=n=>crypto.getRandomValues(new Uint32Array(1))[0]%n
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const oops=(m,status)=>Object.assign(Error(m),status?{status}:{})
const away='Can’t reach the lighthouse. Check your connection and try again.'
const missing='Room not found. Check the code or create a room.'

/* One relay. The smallest useful part of MQTT 3.1.1: one topic, no receipts. */
class Relay{
 constructor(url,topic,got,ready){Object.assign(this,{url,topic,got,ready,up:false,fails:0});this.open()}
 open(){
  if(this.dead)return
  clearTimeout(this.again)
  let ws
  try{ws=new WebSocket(this.url,'mqtt')}catch{return this.lost()}
  this.ws=ws;ws.binaryType='arraybuffer';this.buf=new Uint8Array(0);this.heard=Date.now()
  this.limit=setTimeout(()=>{if(!this.up)this.lost(ws)},6000)
  ws.onopen=()=>{
   const id=enc.encode('tw'+hex(8))
   this.write(0x10,[0,4,77,81,84,84,4,2,0,40,0,id.length,...id])
  }
  ws.onclose=ws.onerror=()=>this.lost(ws)
  ws.onmessage=e=>{if(ws===this.ws)this.read(new Uint8Array(e.data))}
  clearInterval(this.pulse)
  this.pulse=setInterval(()=>{
   if(!this.up)return
   if(Date.now()-this.heard>26000)this.lost(ws)
   else this.write(0xc0,[])
  },10000)
 }
 write(type,body){
  if(this.ws?.readyState!==1)return
  const len=[];let n=body.length
  do{const b=n%128;n=n>>7;len.push(n?b|128:b)}while(n)
  const out=new Uint8Array(1+len.length+body.length)
  out[0]=type;out.set(len,1);out.set(body,1+len.length)
  try{this.ws.send(out)}catch{}
 }
 publish(bytes,keep){
  if(!this.up)return
  const t=enc.encode(this.topic),b=new Uint8Array(2+t.length+bytes.length)
  b[1]=t.length;b.set(t,2);b.set(bytes,2+t.length)
  this.write(keep?0x31:0x30,b)
 }
 read(add){
  this.heard=Date.now()
  let b=new Uint8Array(this.buf.length+add.length)
  b.set(this.buf);b.set(add,this.buf.length)
  while(b.length>1){
   let n=0,i=1,k=0
   for(;;i++){
    if(i>=b.length||i>4){if(i>4)return this.lost(this.ws);this.buf=b;return}
    n+=(b[i]&127)<<k;k+=7
    if(!(b[i]&128))break
   }
   i++
   if(n>65536)return this.lost(this.ws)
   if(b.length<i+n)break
   this.packet(b[0],b.subarray(i,i+n))
   b=b.subarray(i+n)
  }
  this.buf=b.slice()
 }
 packet(head,b){
  const kind=head>>4
  if(kind===2){
   if(b[1])return this.lost(this.ws)
   const t=enc.encode(this.topic)
   this.write(0x82,[0,1,0,t.length,...t,0])
  }else if(kind===9){
   if(b[2]>2)return this.lost(this.ws)
   clearTimeout(this.limit);this.up=true;this.fails=0;this.ready()
  }else if(kind===3){
   const skip=2+(b[0]<<8|b[1])+((head>>1&3)?2:0)
   this.got(b.slice(skip),!!(head&1))
  }
 }
 lost(ws){
  if(this.dead||ws!==this.ws)return
  this.drop()
  this.again=setTimeout(()=>this.open(),Math.min(20000,700*2**Math.min(5,this.fails++)))
 }
 drop(){
  clearTimeout(this.limit);clearInterval(this.pulse);clearTimeout(this.again)
  const ws=this.ws;this.ws=null;this.up=false
  if(ws){ws.onopen=ws.onclose=ws.onerror=ws.onmessage=null;try{ws.close()}catch{}}
 }
 fresh(){if(!this.dead){this.drop();this.fails=0;this.open()}}
 close(){this.dead=true;this.drop()}
}

/* Rebuild a room from known fields. Anything that arrived over the air and does
   not look exactly like a room is thrown away before it can reach the screen. */
const whole=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b
const time=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0
const kinds=['join','leave','profile','start','travel','ping','note','solve','relic','light','advance','again']
export function clean(r,shift=0){
 const at=v=>v?v+shift:0
 const list=(a,n,m)=>{if(!Array.isArray(a)||a.length!==n||!a.every(v=>whole(v,0,m)))throw 0;return a.slice()}
 try{
  if(!whole(r.seed,1,1e6)||!whole(r.chapter,-1,ROOMS)||!whole(r.from||0,0,ROOMS-1)||!whole(r.host,0,3)||!whole(r.serial,0,1e7))return null
  if(![r.started,r.ended,r.stageAt,r.litAt||0].every(time)||r.members.length!==4||!Array.isArray(r.events)||r.events.length>10)return null
  const members=r.members.map(m=>{
   if(!m)return null
   if(!/^[0-9a-f]{32}$/.test(m.key)||!time(m.seen)||!whole(m.badge,0,7)||typeof m.at!=='string'||!/^(?:[pc]\d{1,2}|r|d|)$/.test(m.at))throw 0
   return {key:m.key,seen:at(m.seen),at:m.at,badge:m.badge}
  })
  if(!members.some(Boolean))return null
  const events=r.events.map(e=>{
   if(!whole(e.seq,0,1e7)||!kinds.includes(e.type)||!whole(e.id,0,3)||!whole(e.n,-1,PUZZLES-1)||!time(e.when)||(['note','solve'].includes(e.type)&&e.n<0)||(e.type==='ping'&&!whole(e.n,0,7)))throw 0
   return {seq:e.seq,type:e.type,id:e.id,n:e.n,when:at(e.when)}
  })
  const p=r.ping
  if(p&&(!whole(p.id,0,3)||!whole(p.n,0,7)||!time(p.when)))return null
  return {seed:r.seed,chapter:r.chapter,from:r.from||0,started:at(r.started),ended:at(r.ended),stageAt:at(r.stageAt),litAt:at(r.litAt),host:r.host,members,
   locks:list(r.locks,PUZZLES,4),notes:list(r.notes,PUZZLES,4),hints:list(r.hints,PUZZLES,3),relics:list(r.relics,ROOMS,4),lights:list(r.lights,ROOMS,15),
   ping:p?{id:p.id,n:p.n,when:at(p.when)}:null,events,serial:r.serial}
 }catch{return null}
}
/* Two devices both kept the room for a while. Finds only ever add up, so keep
   everything that either of them found. */
export function merge(a,b,now){
 if(a.seed!==b.seed)return false
 const before=JSON.stringify(a)
 if(b.chapter>a.chapter){a.chapter=b.chapter;a.stageAt=b.stageAt;a.ended=b.ended;a.ping=null;a.litAt=b.litAt}
 else if(b.chapter===a.chapter&&!a.litAt)a.litAt=b.litAt
 a.started=a.started||b.started
 for(const k of ['locks','notes','relics'])a[k]=a[k].map((v,i)=>v||b[k][i])
 a.hints=a.hints.map((v,i)=>Math.max(v,b.hints[i]))
 a.lights=a.lights.map((v,i)=>v|b.lights[i])
 for(const m of b.members){
  if(!m||now-m.seen>30000||a.members.some(x=>x?.key===m.key))continue
  const i=a.members.findIndex(x=>!x)
  if(i<0)continue
  let badge=m.badge
  while(a.members.some(x=>x?.badge===badge))badge=(badge+1)%8
  a.members[i]={...m,badge}
 }
 a.serial=Math.max(a.serial,b.serial)
 return JSON.stringify(a)!==before
}

const KEEP='tw-v2.crew'
const stored=code=>{
 try{
  const v=JSON.parse(localStorage.getItem(KEEP)),raw=v?.code===code&&Date.now()-v.ts<TTL?clean(v.raw):null
  return raw&&whole(v.term,1,1e6)&&whole(v.rev,0,1e8)?{raw,term:v.term,rev:v.rev,ts:v.ts}:null
 }catch{return null}
}

export class Radio{
 constructor(token,push){
  Object.assign(this,{token,push,peer:hex(6),lines:[],calls:new Map(),seen:new Set(),code:'',raw:null,term:0,rev:0,stamp:0,keeper:'',seat:-1,keeping:false,hold:0,off:false})
 }
 /* --- the air --- */
 async tune(code){
  this.hush();this.code=code
  const base=await crypto.subtle.importKey('raw',enc.encode('tidewatch-2.'+code),'PBKDF2',false,['deriveBits'])
  const bits=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode('lost-lighthouse'),iterations:60000},base,384))
  this.key=await crypto.subtle.importKey('raw',bits.slice(0,32),'AES-GCM',false,['encrypt','decrypt'])
  if(this.dead)throw oops(away)
  const topic='tidewatch/2/'+Array.from(bits.slice(32),v=>v.toString(16).padStart(2,'0')).join('')
  this.memo=null;this.traffic=0;this.live=0;this.echo=0;this.start=Date.now()
  const up=new Promise(done=>{this.first=done})
  this.lines=relays.map(u=>new Relay(u,topic,(b,kept)=>this.hear(b,kept),()=>{this.first();if(this.keeping&&!this.hold)this.tell();if(typeof location!=='undefined'&&location.hash==='#net')document.title='Relays '+this.links+'/'+relays.length}))
  await Promise.race([up,sleep(9000)])
  if(this.dead||!this.links)throw oops(away)
  this.last=Date.now()
  if(!this.clock){
   this.clock=setInterval(()=>this.tick(),400)
   this.eye=()=>this.look()
   if(typeof document!=='undefined'){document.addEventListener('visibilitychange',this.eye);window.addEventListener('pagehide',this.gone=()=>{if(this.keeping&&!this.hold)this.tell({bye:1})})}
  }
 }
 get links(){return this.lines.filter(l=>l.up).length}
 async cast(msg,keep=false){
  if(!this.key)return
  const lines=this.lines,iv=crypto.getRandomValues(new Uint8Array(12))
  const text=enc.encode(JSON.stringify({m:hex(5),p:this.peer,now:Date.now(),...msg}))
  const body=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},this.key,text))
  const out=new Uint8Array(12+body.length);out.set(iv);out.set(body,12)
  for(const l of lines)l.publish(out,keep)
 }
 async hear(bytes,kept){
  if(bytes.length<30||bytes.length>12000)return
  let v
  try{v=JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},this.key,bytes.slice(12))))}catch{return}
  if(this.dead||!v||typeof v.m!=='string'||typeof v.p!=='string'||!time(v.now))return
  if(v.p===this.peer){if(!kept)this.echo=Date.now();return}
  const now=Date.now()
  if(kept){
   // The room as it was last left at the relay. Only used if nobody answers.
   const raw=v.t==='s'&&now-v.now<TTL?clean(v.raw):null
   if(raw&&whole(v.term,1,1e6)&&whole(v.rev,0,1e8)&&(!this.memo||v.term>this.memo.term||v.term===this.memo.term&&v.now>this.memo.ts))this.memo={raw,term:v.term,rev:v.rev,ts:v.now}
   return
  }
  if(this.seen.has(v.m))return
  this.seen.add(v.m);if(this.seen.size>500)this.seen=new Set([...this.seen].slice(-200))
  this.traffic=now
  if(v.t==='s')this.news(v,now)
  else if(v.t==='q')this.asked(v)
  else if(v.t==='e'){
   const c=this.calls.get(v.r)
   if(c&&whole(v.status,400,599)){this.calls.delete(v.r);c.no(oops(String(v.error).slice(0,90).replace(/[<>&]/g,''),v.status))}
  }
 }
 /* --- keeping the room --- */
 tell(extra){
  if(!this.raw)return
  this.sent=Date.now();this.seat=this.raw.members.findIndex(m=>m?.key===this.token)
  this.cast({t:'s',term:this.term,rev:this.rev,ks:this.seat,raw:this.raw,...extra},true)
 }
 store(){
  if(!this.raw)return
  try{localStorage.setItem(KEEP,JSON.stringify({code:this.code,term:this.term,rev:this.rev,ts:Date.now(),raw:this.raw}))}catch{}
 }
 payload(){
  const id=this.raw.members.findIndex(m=>m?.key===this.token),now=Date.now()
  if(id<0)return null
  return {code:this.code,id,now,rev:this.term*1e6+this.rev,state:view(JSON.parse(JSON.stringify(this.raw)),now),weak:now-Math.max(this.echo,this.start)>9000}
 }
 show(){const v=this.payload();if(v)this.push(v)}
 take(from){
  this.raw=from.raw;this.term=from.term+1;this.rev=from.rev+1;this.keeping=true;this.keeper=this.peer;this.hold=0;this.live=Date.now()
 }
 news(v,now){
  if(!whole(v.term,1,1e6)||!whole(v.rev,0,1e8)||!whole(v.ks,-1,3))return
  const raw=clean(v.raw,now-v.now)
  if(!raw)return
  if(this.keeping){
   if(v.term>this.term||v.term===this.term&&v.p<this.peer){
    const mine={term:this.term,rev:this.rev,ks:this.seat,raw:this.raw}
    this.keeping=false;this.hold=0;this.keeper=''
    // Hand over anything only this device knew.
    this.cast({t:'s',...mine,last:1})
   }else{
    const more=merge(this.raw,raw,now)
    if(v.term===this.term)this.term++
    if(more){this.rev++;this.store();this.show()}
    if(!this.hold)this.tell()
    return
   }
  }
  if(v.last)return
  const known=this.raw&&this.live
  if(known&&(v.term<this.term||v.term===this.term&&(v.p===this.keeper?v.now<this.stamp:this.keeper&&v.p>this.keeper&&now-this.live<4000)))return
  const changed=v.rev!==this.rev||v.term!==this.term
  this.raw=raw;this.term=v.term;this.rev=v.rev;this.keeper=v.p;this.ks=v.ks;this.stamp=v.now;this.live=now;this.bye=!!v.bye
  if(changed||now-(this.saved||0)>15000){this.saved=now;this.store()}
  const c=v.r&&this.calls.get(v.r)
  if(c){
   const p=this.payload()
   this.calls.delete(v.r)
   if(p||c.body.op==='leave')c.yes(p);else c.no(oops('Your spot has closed. Rejoin using the room code.',404))
  }
  this.show()
 }
 asked(v){
  const b=v.b
  if(typeof v.r!=='string'||!b||typeof b!=='object')return
  if(!this.keeping||this.hold)return
  const r=this.run(b)
  if(r.error)this.cast({t:'e',r:v.r,error:r.error,status:r.status})
  else{
   if(r.closed)return
   this.tell({r:v.r})
   if(r.changed){this.store();this.show()}
  }
 }
 /* The hosted edition's room endpoint, rule for rule. */
 run({op,token,action}){
  const now=Date.now(),s=this.raw,no=(error,status=400)=>({error,status})
  if(typeof token!=='string'||!/^[0-9a-f]{32}$/.test(token))return no('Open the game again.')
  if(!['sync','join','act','leave'].includes(op))return no('Bad request.')
  let id=s.members.findIndex(m=>m?.key===token),changed=false
  if(id<0){
   if(op!=='join')return no('Your spot has closed. Rejoin using the room code.',404)
   id=s.members.findIndex(m=>!m)
   if(id<0)id=s.members.findIndex(m=>m&&now-m.seen>95000)
   if(id<0)return no('All four spots are taken.',409)
   let badge=0
   while(s.members.some(m=>m?.badge===badge))badge++
   s.members[id]={key:token,badge,seen:now,at:''}
   if(s.chapter>=0&&s.chapter<ROOMS)s.lights[s.chapter]&=~(1<<id)
   changed=true;record(s,'join',id,-1,now)
  }
  if(!s.members[s.host]||now-s.members[s.host].seen>42000){s.host=id;changed=true}
  if(now-s.members[id].seen>8500)changed=true
  s.members[id].seen=now
  if(op==='leave'||op==='act'){
   const move=op==='leave'?{type:'leave'}:action
   if(!move||typeof move.type!=='string')return no('Bad action.')
   changed=transition(s,id,move,now)||changed
  }
  if(!s.members.some(Boolean)){this.shut();return {closed:true}}
  if(changed)this.rev++
  return {changed}
 }
 shut(){
  // Nobody is left. Take the note down from the relays too.
  for(const l of this.lines)l.publish(new Uint8Array(0),true)
  this.keeping=false;this.raw=null
  try{localStorage.removeItem(KEEP)}catch{}
 }
 tick(){
  const now=Date.now(),gap=now-this.last;this.last=now
  if(gap>5000){this.wake();return}
  if(this.keeping){
   if(this.hold&&now>this.hold){this.hold=0;this.tell();this.show()}
   else if(!this.hold&&now-(this.sent||0)>2000)this.tell()
   return
  }
  if(!this.raw||!this.live)return
  const here=this.raw.members.map((m,i)=>m&&i!==this.ks&&now-m.seen<32000?i:-1).filter(i=>i>=0)
  const me=this.raw.members.findIndex(m=>m?.key===this.token)
  if(me<0)return
  const rank=here.indexOf(me)<0?3:here.indexOf(me)
  // Only step up while this device can really be heard.
  if(now-this.live>(this.bye?250:6500)+rank*2200&&now-this.echo<4500&&this.links){
   this.take({raw:this.raw,term:this.term,rev:this.rev});this.bye=false
   this.raw.members[me].seen=now
   this.tell();this.store();this.show()
  }
 }
 wake(){
  // Back from a locked screen or another app. Listen before speaking.
  this.last=Date.now()
  if(this.keeping)this.hold=Date.now()+3000
  this.live=this.live&&Date.now();this.start=Date.now();this.bye=false
  for(const l of this.lines)l.fresh()
 }
 look(){
  const off=typeof document!=='undefined'&&document.hidden
  if(off===this.off)return
  this.off=off
  if(!off){this.wake();return}
  if(this.keeping&&!this.hold){this.tell({bye:1});this.hold=Date.now()+4000}
 }
 /* --- what the game asks for --- */
 ask(body,wait=6000){
  return new Promise((yes,no)=>{
   const r=hex(6)
   const send=()=>this.cast({t:'q',r,b:body})
   const c={body,yes:v=>{stop();yes(v)},no:e=>{stop();no(e)}}
   const every=setInterval(send,1300)
   const end=setTimeout(()=>{this.calls.delete(r);c.no(oops(away))},wait)
   const stop=()=>{clearInterval(every);clearTimeout(end)}
   this.calls.set(r,c);send()
  })
 }
 async mine(body){
  const until=Date.now()+6000
  while(this.hold){if(Date.now()>until||this.dead)throw oops(away);await sleep(120)}
  if(!this.keeping)return this.post(body)
  const r=this.run(body)
  if(r.error)throw oops(r.error,r.status)
  if(r.closed)return null
  if(r.changed){this.store();this.tell()}
  return this.payload()
 }
 async post({op,code,action}){
  if(this.dead&&op!=='leave')throw oops(away)
  const body={op,token:this.token,action}
  if(op==='create')return this.create()
  if(op==='join'&&!this.raw)return this.join(code)
  return this.keeping?this.mine(body):this.ask(body)
 }
 async create(){
  for(let i=0;i<5;i++){
   await this.tune(String(10000+rand(90000)))
   await sleep(1100)
   if(this.dead)throw oops(away)
   if(this.memo||this.traffic)continue
   const now=Date.now()
   this.take({raw:{...fresh(1+rand(999999),this.token,now),litAt:0},term:0,rev:0})
   this.store();this.tell()
   return this.payload()
  }
  throw oops('The harbor is busy. Try again.',409)
 }
 async join(code){
  await this.tune(code)
  const body={op:'join',token:this.token},began=Date.now()
  let result,problem
  this.ask(body,19000).then(v=>{result=v},e=>{problem=e})
  for(;;){
   await sleep(60)
   if(result)return result
   if(problem)throw problem
   if(this.dead)throw oops(away)
   const quiet=Date.now()-Math.max(began,this.traffic)
   if(quiet>4400){
    // Nobody is keeping this room. Pick it up where it was left.
    const own=stored(code),memo=this.raw?{raw:this.raw,term:this.term,rev:this.rev}:this.memo
    const best=own&&(!memo||own.term>memo.term||own.term===memo.term&&own.rev>memo.rev)?own:memo
    for(const c of this.calls.values())c.no(oops('',499))
    this.calls.clear()
    if(!best)throw oops(missing,404)
    this.take(best)
    try{return await this.mine(body)}catch(e){this.keeping=false;this.raw=null;throw e}
   }
  }
 }
 hush(){
  for(const l of this.lines)l.close()
  this.lines=[]
 }
 /* Leave for good, or just put the device down. */
 async close(release){
  if(this.dead)return
  this.dead=true
  clearInterval(this.clock)
  if(this.eye){document.removeEventListener('visibilitychange',this.eye);window.removeEventListener('pagehide',this.gone)}
  for(const c of this.calls.values())c.no(oops(away))
  this.calls.clear()
  if(this.links){
   if(this.keeping){
    this.hold=0
    if(release)this.run({op:'leave',token:this.token})
    if(this.keeping)this.tell({bye:1})
   }else if(release)this.cast({t:'q',r:hex(6),b:{op:'leave',token:this.token}})
  }
  if(release)try{localStorage.removeItem(KEEP)}catch{}
  await sleep(700)
  this.hush()
 }
}
