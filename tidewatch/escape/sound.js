/* Single gesture-unlocked graph, independent volume and interruption recovery.
   The water and score loops use different lengths and room acoustics. */
let ctx, musicBus, ambience, sfx, scoreLP, seaLP, duck, noise, sleeping=false
let music=true, effects=true, place='home'
// Each part of the voyage has its own score.
const scores={cave:'voyage',ship:'voyage',island:'island',deep:'deep',ice:'ice',sky:'sky'}
const songs=new Set(['watch',...Object.values(scores)])
const song=()=>scores[place]||'watch'
const beds={}, loads=new Set(), recent=new Map()
const rooms={
  // score gain, waves gain, score lowpass, wave lowpass
  home:[.5,.41,14500,9200], cave:[.3,.5,6500,2600], ship:[.36,.46,10500,3600], island:[.44,.3,13000,6000], deep:[.36,.34,5200,900], ice:[.4,.2,12500,8000], sky:[.46,.2,15000,9500], study:[.3,.23,9000,1350],
  works:[.27,.35,7400,2850], crown:[.4,.36,14500,7100], end:[.61,.43,16200,10000]
}
function gain(out,value=1){
 const n=ctx.createGain()
 n.gain.value=value;n.connect(out);return n
}
function sweep(a,v,s=.05){
 a.cancelScheduledValues(ctx.currentTime)
 a.setTargetAtTime(v,ctx.currentTime,s)
}
function filter(out,hz,type='lowpass',Q=.25){
 const f=ctx.createBiquadFilter()
 f.type=type;f.frequency.value=Math.min(hz,ctx.sampleRate*.44);f.Q.value=Q;f.connect(out)
 return f
}
async function load(k){
 if(loads.has(k)||beds[k])return
 loads.add(k)
 try {
  const res=await fetch(new URL('../sound/'+k+'.mp3',import.meta.url))
  if(!res.ok)return
  const b=await ctx.decodeAudioData(await res.arrayBuffer())
  if(k==='latch'){beds[k]=b;return}
  if(songs.has(k)&&k!==song())return
  // A cosine splice in decoded audio removes encoder padding on iOS.
  const fade=Math.round(b.sampleRate*(k==='ocean'?1.85:1.15))
  const end=Math.floor(b.length-b.sampleRate*.17),start=Math.ceil(b.sampleRate*.12)
  for(let c=0;c<b.numberOfChannels;c++){
   const pcm=b.getChannelData(c)
   for(let j=0;j<fade;j++){
    const f=(.5-.5*Math.cos(Math.PI*j/(fade-1)))
    pcm[end-fade+j]=pcm[end-fade+j]*Math.sqrt(1-f)+pcm[start+j]*Math.sqrt(f)
   }
  }
  const n=ctx.createBufferSource()
  n.buffer=b;n.loop=true;n.loopStart=(start+fade)/b.sampleRate;n.loopEnd=end/b.sampleRate
  const attack=gain(songs.has(k)?scoreLP:seaLP,0)
  n.connect(attack);sweep(attack.gain,1,songs.has(k)?.7:.28);n.start()
  beds[k]={n,attack}
 }catch{/* Local touch sounds work even when an asset is offline. */}
 finally{loads.delete(k)}
}
function apply(){
 if(!ctx)return
 const [m,o,f,h]=rooms[place]
 if(music)load(song())
 for(const k of songs)if(beds[k]&&k!==song()){
  const {n,attack}=beds[k];delete beds[k]
  sweep(attack.gain,0,.4);n.stop(ctx.currentTime+2.4);n.onended=()=>attack.disconnect()
 }
 if(effects){load('ocean');load('latch')}
 sweep(musicBus.gain,music?m:0,music?.23:.018)
 sweep(ambience.gain,effects?o:0,effects?.27:.018)
 sweep(scoreLP.frequency,Math.min(f,ctx.sampleRate*.4),.33);sweep(seaLP.frequency,Math.min(h,ctx.sampleRate*.4),.35)
 sweep(sfx.gain,effects?.87:0,.006)
}
function wake(){
 if(ctx&&!sleeping&&!document.hidden&&ctx.state!=='running')ctx.resume().catch(()=>{})
}
function hide(){
 sleeping=true
 if(ctx?.state==='running')ctx.suspend().catch(()=>{})
}
function show(){
 if(document.hidden)return
 sleeping=false;wake()
}
export function unlock(){
 if(typeof window==='undefined')return
 if(ctx){wake();return}
 const Audio=window.AudioContext||window.webkitAudioContext
 if(!Audio)return
 try{
  ctx=new Audio({latencyHint:'interactive'})
  const boot=ctx.createBufferSource()
  boot.buffer=ctx.createBuffer(1,1,ctx.sampleRate)
  boot.connect(ctx.destination);boot.start();wake()
  const limiter=ctx.createDynamicsCompressor()
  limiter.threshold.value=-8;limiter.knee.value=5;limiter.attack.value=.003;limiter.release.value=.14;limiter.ratio.value=12
  limiter.connect(ctx.destination)
  const master=gain(limiter,.95)
  sfx=gain(master,effects?.87:0)
  musicBus=gain(master,0);ambience=gain(master,0);duck=gain(musicBus)
  scoreLP=filter(duck,12000);seaLP=filter(ambience,7800)
  noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate)
  const data=noise.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
  window.addEventListener('pagehide',hide)
  window.addEventListener('pageshow',show)
  document.addEventListener('visibilitychange',()=>document.hidden?hide():show())
  for(const e of ['pointerdown','touchend','keydown'])window.addEventListener(e,wake,{passive:true,capture:true})
  apply()
 } catch {ctx=null}
}
export function mix(a=true,b=true){music=!!a;effects=!!b;apply()}
export function scene(s){
 if(!Object.prototype.hasOwnProperty.call(rooms,s)||place===s)return
 place=s;apply()
}
function voice(start,len,vol,attack){
 const bus=gain(sfx,0),v=bus.gain
 v.setValueAtTime(0,start)
 v.linearRampToValueAtTime(vol,start+attack)
 v.exponentialRampToValueAtTime(.00002,start+len)
 v.setValueAtTime(0,start+len+.007)
 return bus
}
function wave(hz,to,len,vol,delay=0,type='sine',attack=.005){
 const start=ctx.currentTime+delay,n=ctx.createOscillator()
 n.type=type
 n.frequency.setValueAtTime(hz,start)
 n.frequency.exponentialRampToValueAtTime(to,start+len)
 n.connect(voice(start,len,vol,attack));n.start(start);n.stop(start+len+.015)
}
function rustle(hz,to,len,vol,delay=0,attack=.004,Q=1){
 const start=ctx.currentTime+delay,n=ctx.createBufferSource()
 n.buffer=noise;n.loop=true
 const f=filter(voice(start,len,vol,attack),hz,'bandpass',Q)
 f.frequency.setValueAtTime(hz,start)
 f.frequency.exponentialRampToValueAtTime(to,start+len)
 n.connect(f);n.start(start,.4*Math.random());n.stop(start+len+.015)
}
function sample(t,len,vol,delay=0,rate=1){
 if(!beds.latch)return false
 const start=ctx.currentTime+delay,n=ctx.createBufferSource()
 n.buffer=beds.latch;n.playbackRate.value=rate
 const g=gain(sfx,0)
 g.gain.setValueAtTime(0,start)
 g.gain.linearRampToValueAtTime(vol,start+.012)
 g.gain.setValueAtTime(vol,start+len/rate*.73)
 g.gain.linearRampToValueAtTime(0,start+len/rate)
 n.connect(g);n.start(start,t,len)
 return true
}
function bell(hz,len,vol,when=0){
 for(const [m,level,decay] of [[1,1,1],[2.011,.27,.61],[3.97,.16,.38],[5.24,.08,.24]]){
  wave(hz*m,hz*m*.998,len*decay,vol*level,when)
 }
 rustle(hz*4,hz*2,.06,.026,when)
}
function hush(amount,seconds){
 const v=duck.gain,t=ctx.currentTime
 sweep(v,amount,.013);v.setTargetAtTime(1,t+seconds,.27)
}
function canPlay(){return ctx&&sfx&&effects&&!sleeping&&!document.hidden}
export function tone(i){
 if(!canPlay()||!Number.isInteger(i)||i<0||i>5)return
 const hz=[293.665,369.994,440,554.365,659.255,880][i]
 hush(.21,.58);bell(hz,1.12,.208)
 wave(hz,hz,.57,.038,.036,'triangle',.075)
 rustle(800,2800,.21,.027,.012,.048)
}
export function fx(k){
 if(!canPlay())return
 const now=ctx.currentTime
 if(now-(recent.get(k)??-1)<({tap:.036,gear:.13,error:.21,win:1,door:.85}[k]||.065))return
 recent.set(k,now)
 const q=.96+.08*Math.random()
 switch(k){
 case 'tap':
  wave(735*q,270,.075,.091);rustle(3100,1200,.07,.07);break
 case 'click':
  rustle(4000,900,.048,.18);wave(690,240,.071,.1,0,'triangle')
  wave(970*q,610,.052,.058,.031);break
 case 'clink':
  wave(1380*q,1320*q,.25,.087);wave(3080*q,3070*q,.14,.044);rustle(4100,700,.08,.099);break
 case 'gear':
  sample(.16,.43,.48,0,q)
  for(let i=0;i<4;i++){rustle(830+i*215,440,.075,.14,i*.051);wave(256+i*48,100,.059,.072,i*.051,'triangle')}
  break
 case 'water':
  rustle(420,2230,.74,.109,0,.17)
  for(let i=0;i<4;i++){const a=202+Math.random()*310;wave(a,a*3,.126,.085,i*.107+.02)}
  break
 case 'error':
  wave(249,92,.242,.133,0,'triangle');rustle(892,325,.12,.077);wave(185,82,.2,.106,.097,'triangle');break
 case 'unlock':
  hush(.52,.48);sample(1.92,1.16,.8)
  wave(160,56,.22,.16);rustle(4500,220,.24,.196);bell(932,.95,.099,.22);break
 case 'magic':
  rustle(450,6100,.8,.089,0,.34);wave(550,2200,.38,.04,0,'sine',.11);bell(1320,.92,.09,.18);break
 case 'bell': bell(479,1.72,.155);break
 case 'spark': bell(1615*q,.54,.071);rustle(4200,8100,.16,.055);break
 case 'paper':
  rustle(880,4500,.28,.095,0,.068);rustle(5350,630,.24,.15,.09,.04);rustle(3000,1400,.086,.081,.207);break
 case 'whoosh':rustle(193,1840,.47,.135,0,.123);rustle(2100,289,.39,.146,.104,.059);break
 case 'win':
  hush(.36,1.01);rustle(310,5170,1.3,.11,0,.5)
  bell(440,2,.131,.21);bell(880,2.28,.077,.21);wave(1250,8120,.72,.047,.36,'sine',.13);break
 case 'door':
  hush(.46,1.6);sample(2.05,3.83,.77,0,.94)
  wave(115,42,1,.145);rustle(1150,125,.66,.164);rustle(387,198,1.42,.1,.32,.27);break
 case 'ping':bell(1070,.74,.096);break
 }
}
