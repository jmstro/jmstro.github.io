import {fresh,transition,view,upgrade,ROOMS} from './state.js'
import {Radio} from './radio.js'
const pass=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('')
const tag='tw-v1.'
function get(k){try{return JSON.parse(localStorage.getItem(tag+k))}catch{return null}}
function put(k,v){try{if(v==null)localStorage.removeItem(tag+k);else localStorage.setItem(tag+k,JSON.stringify(v))}catch{}}
const expire=86400*1000
export const saved=()=>{const v=get('room');return v?.ts>Date.now()-expire&&/^\d{5}$/.test(v.code)?v:null}
export const hasSolo=()=>get('solo')?.chapter>=0&&get('solo')?.chapter<ROOMS
// The furthest room this device has seen. Every room up to it stays open on the map.
export const reach=()=>Math.max(0,Math.min(ROOMS-1,get('reach')|0),Math.min(ROOMS-1,get('solo')?.chapter|0))
// For grown-ups who want to look around: opening the page with #all at the end unlocks the map.
if(typeof location!=='undefined'&&location.hash==='#all')put('reach',ROOMS-1)
const reached=n=>{if(n>reach()&&n<ROOMS)put('reach',n)}
export const soloRoom=()=>get('solo')?.chapter
export class GameRoom{
 constructor(change,failure,signal){
  this.change=change;this.failure=failure;this.signal=signal;this.code='';this.solo=false;this.id=0;this.token=pass();this.pending=[];this.version=0;this.offset=0;this.last=Date.now()
 }
 get now(){return Date.now()+this.offset}
 get owner(){return this.state?.host===this.id}
 async enter(which,code='',recover=true,to=-1){
  this.solo=which==='solo'
  if(this.solo){
   this.raw=upgrade(hasSolo()?get('solo'):fresh(Math.ceil(Math.random()*999999),this.token))
   if(to>=0)transition(this.raw,0,{type:'travel',n:to})
   else if(this.raw.chapter<0)transition(this.raw,0,{type:'start'})
   this.raw.members[0].at='';this.raw.members[0].seen=Date.now()
   this.local()
   return
  }
  const keep=saved()
  if(recover&&keep&&keep.code===code)this.token=keep.token
  this.radio=new Radio(this.token,v=>{if(this.code)this.update(v)})
  let payload
  try{payload=await this.radio.post({op:which,code})}
  catch(e){if(e.status===404&&keep?.code===code)put('room',null);this.radio.close();throw e}
  this.code=payload.code;this.id=payload.id
  if(this.dead){this.exit(true);return}
  this.update(payload);this.loop()
 }
 local(){
  put('solo',this.raw);reached(this.raw.chapter)
  const previous=this.state
  this.state=view(JSON.parse(JSON.stringify(this.raw)),Date.now())
  this.change(previous)
 }
 update(v){
  if(this.dead||v.rev<this.version)return
  this.last=Date.now();this.offset=v.now-this.last;this.version=v.rev
  this.signal(!!v.weak)
  const previous=this.state
  this.state=v.state;reached(v.state.chapter)
  if(this.id!==v.id)this.id=v.id
  if(!previous||!this.stored||this.last-this.stored>60000){
   put('room',{code:this.code,token:this.token,ts:this.last});this.stored=this.last
  }
  this.change(previous)
 }
 send(type,n=-1,extra={}){
  if(this.dead||!this.state)return
  const action={type,n,ch:this.state.chapter,...extra}
  if(this.solo){
   if(transition(this.raw,this.id,action))this.local()
   return
  }
  if(type==='focus')this.pending=this.pending.filter(a=>a.type!=='focus'||a===this.inFlight)
  this.pending.push(action);this.wake?.()
 }
 async loop(){
  let errors=0
  while(!this.dead){
   const next=this.pending[0]
   this.inFlight=next
   try{
    const v=await this.radio.post({op:next?'act':'sync',code:this.code,action:next})
    if(next===this.pending[0]&&next)this.pending.shift()
    if(this.dead)break
    errors=0;this.inFlight=null;this.update(v)
   }catch(e){
    this.inFlight=null;if(this.dead)return
    if(e.status===404||e.status===403||e.status===400){
     put('room',null);this.failure(e.message);return
    }
    if(++errors>=2||Date.now()-this.last>4000)this.signal(true)
   }
   if(!this.dead&&(!this.pending.length||errors)){
    const delay=errors?Math.min(3800,errors*600):document.hidden?3900:2400
    await new Promise(done=>{const t=setTimeout(done,delay);this.wake=()=>{clearTimeout(t);done()}})
   }
  }
 }
 exit(release=false){
  this.dead=true;this.wake?.()
  if(!this.solo&&this.code&&release&&saved()?.code===this.code)put('room',null)
  this.radio?.close(release)
 }
}
