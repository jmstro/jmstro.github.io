let context,music,enabled=localStorage.getItem('puddle.audio')!=='off'
export const voices=['Purr','Peep','Chirp','Mew','Chime','Quack','Bubble','Hoot','Squeak','Rumble','Tweet','Hum','Pip','Trill','Squeal']
export const personalities=['Curious','Cuddly','Silly','Sleepy','Brave','Bouncy','Shy','Mischief','Gentle','Sporty','Dreamy','Chatty','Sunny','Clever','Calm']
export const habits=['sniff','cuddle','roll','yawn','fly','jump','shy','spin','bow','race','sit','wave','happy','dig','stretch']
export function isSound(){return enabled}
export function toggleAudio(){enabled=!enabled;localStorage.setItem('puddle.audio',enabled?'on':'off');if(enabled)unlock();else music?.pause();return enabled}
function unlock(){
 if(!enabled||document.hidden)return
 try{
 if(!context)context=new (window.AudioContext||window.webkitAudioContext)()
 if(context.state==='suspended')context.resume().catch(()=>{})
 if(!music){music=new Audio('./assets/cove.mp3');music.loop=true;music.volume=.17}
 if(music.paused)music.play().catch(()=>{})
 }catch{}
}
document.addEventListener('pointerdown',unlock,{passive:true})
document.addEventListener('visibilitychange',()=>{if(document.hidden)music?.pause();else if(context)unlock()})
export function sound(name,voice=0){
 if(!context||!enabled||document.hidden)return
 const t=context.currentTime,ctx=context
 function pip(f,h,d=.11,v=.045,delay=0,wave='sine',vib=0){
 const osc=ctx.createOscillator(),gain=ctx.createGain(),n=t+delay
 osc.type=wave;osc.frequency.setValueAtTime(f,n);osc.frequency.exponentialRampToValueAtTime(h,n+d)
 if(vib){const m=ctx.createOscillator(),g=ctx.createGain();m.frequency.value=vib;g.gain.value=f*.12;m.connect(g);g.connect(osc.frequency);m.start(n);m.stop(n+d)}
 gain.gain.setValueAtTime(.0001,n);gain.gain.exponentialRampToValueAtTime(v,n+.012);gain.gain.exponentialRampToValueAtTime(.0001,n+d)
 osc.connect(gain);gain.connect(ctx.destination);osc.start(n);osc.stop(n+d+.01)
 }
 if(name==='voice'){
 const [lo,hi,d,v]=[[133,112,.66,27],[1130,816,.16,7],[711,1580,.19,19],[520,377,.45,6],[1214,1170,.45,4],[297,202,.18,40],[355,783,.27,18],[318,279,.5,7],[1353,1610,.23,10],[100,68,.7,35],[921,1590,.3,27],[239,285,.72,12],[795,715,.12,7],[651,781,.47,34],[791,1427,.46,8]][voice]||[624,843,.2,17]
 pip(lo,hi,d,.13,0,'triangle',v);pip(lo*2.01,hi*2,d,.026,0,'sine',v)
 if(voice%3!==0)pip(hi*.97,lo*1.18,d*.8,.09,d*.6,'sine',v)
 }else if(name==='splash'){for(let i=0;i<9;i++)pip(100+Math.random()*530,960,.14,.037,i*.038)}
 else if(name==='yay'){pip(480,960,.23,.062);pip(895,1450,.34,.063,.135)}
 else if(name==='pop')pip(361,984,.151,.09)
 else pip(489,295,.092,.047)
}
