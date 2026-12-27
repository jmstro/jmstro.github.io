/* Local signaling. A QR is a short, one-use description of a data channel.
   We construct the remote SDP from validated fields, never accept raw SDP,
   media tracks, STUN, TURN, public IP addresses or a rendezvous service. */
(()=>{
'use strict';
const label='strike-club-4';
const ip=a=>{
 if(typeof a!=='string'||a.length>80)return false;
 if(/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.local\.?$/i.test(a))return true;
 if(/^(?:f[cd][0-9a-f]{2}|fe[89ab][0-9a-f]):[0-9a-f:]+$/i.test(a)&&a.includes(':')){
  try{return !!new URL('https://['+a+']/').hostname}catch{return false}
 }
 if(!/^(?:[1-9]\d{0,2}\.)(?:(?:0|[1-9]\d{0,2})\.){2}(?:0|[1-9]\d{0,2})$/.test(a))return false;
 const [x,y,z,t]=a.split('.').map(Number);
 return y<=255&&z<=255&&t<=255&&(x===10||x===192&&y===168||x===172&&y>=16&&y<=31||x===169&&y===254||x===100&&y>=64&&y<128)
};
const port=n=>Number.isInteger(n)&&n>=1024&&n<=65535;
const token=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),n=>n.toString(16).padStart(2,'0')).join('');
function unpack(text,replyTo){
 const code=String(text).replace(/\s/g,'');
 let a;
 try{
  if(code.length>2200||!/^SC4\.[A-Za-z0-9_-]+$/.test(code))throw Error();
  a=JSON.parse(atob(code.slice(4).replaceAll('-','+').replaceAll('_','/')));
  if(!Array.isArray(a)||a.length!==9)throw Error();
  const [id,act,u,p,f,s,mid,session,hosts]=a;
  if(![id,act,u,p,f,mid,session].every(v=>typeof v==='string')||!/^[\da-f]{16}$/.test(id)||
   !['actpass','passive','active'].includes(act)||!(/^[\w+\/-]{4,128}$/.test(u)&&/^[\w+\/-]{22,160}$/.test(p))||
   !/^[\da-f]{64}$/i.test(f)||!port(s)||!/^[\w-]{1,20}$/.test(mid)||!/^\d{1,20}$/.test(session)||
   !Array.isArray(hosts)||!hosts.length||hosts.length>12||!hosts.every(h=>Array.isArray(h)&&h.length===2&&ip(h[0])&&port(h[1])))throw Error();
 }catch{throw Error('Use a fresh Wi-Fi code from Strike Club 4. Make sure both games are updated.')}
 const [id,act,u,p,f,s,mid,session,hosts]=a,offer=act==='actpass';
 if(offer===!!replyTo)throw Error(offer?'Scan the reply on the second device.':'Scan the invite on the host device.');
 if(replyTo&&replyTo!==id)throw Error('That reply is from another match. Scan the latest invite again.');
 const lines=['v=0','o=- '+session+' 2 IN IP4 127.0.0.1','s=-','t=0 0','a=group:BUNDLE '+mid,
  'm=application 9 UDP/DTLS/SCTP webrtc-datachannel','c=IN IP4 0.0.0.0','a=ice-ufrag:'+u,'a=ice-pwd:'+p,
  'a=fingerprint:sha-256 '+f.match(/../g).join(':'),'a=setup:'+act,'a=mid:'+mid,'a=sctp-port:'+s,'a=max-message-size:65536',
  ...hosts.map(([address,n],i)=>'a=candidate:'+(i+1)+' 1 UDP '+(2122260223-i*256)+' '+address+' '+n+' typ host'),
  'a=end-of-candidates',''];
 return {id,description:{type:offer?'offer':'answer',sdp:lines.join('\r\n')}}
}
function pack(description,candidates,id){
 const sdp=description.sdp;
 const get=k=>sdp.split(/\r?\n/).find(v=>v.startsWith(k))?.slice(k.length).trim()||'';
 const hosts=[];
 for(let line of [...candidates,...sdp.split(/\r?\n/)]){
  const m=line.match(/^(?:a=)?candidate:\S+ 1 udp \d+ (\S+) (\d+) typ host(?: |$)/i);
  if(!m||!ip(m[1])||!port(+m[2])||hosts.some(([a,p])=>a===m[1]&&p===+m[2]))continue;
  hosts.push([m[1],+m[2]])
 }
 if(!hosts.length)throw Object.assign(Error('No local connection found. Check Wi-Fi, allow local network access if asked and try again.'),{noLan:true});
 hosts.sort(([a],[b])=>+a.includes(':')- +b.includes(':'));
 const data=[id,get('a=setup:'),get('a=ice-ufrag:'),get('a=ice-pwd:'),get('a=fingerprint:sha-256 ').replaceAll(':',''),
  Number(get('a=sctp-port:')),get('a=mid:'),get('o=').split(' ')[1],hosts.slice(0,12)];
 const code='SC4.'+btoa(JSON.stringify(data)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
 unpack(code,description.type==='answer'?id:null);
 return code
}
function open(offer,onChannel,onFail){
 const pc=new RTCPeerConnection({iceServers:[],bundlePolicy:'max-bundle'});
 const id=offer?.id||token(),candidates=new Set();
 let end,timer,closed=false,channel;
 const gathering=new Promise(done=>{end=done});
 pc.onicecandidate=e=>{if(e.candidate)candidates.add(e.candidate.candidate);else end()};
 pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')end()};
 pc.onconnectionstatechange=()=>{if(!closed&&['closed','failed'].includes(pc.connectionState))onFail()};
 function accept(ch){
  if(closed||channel||ch.label!==label){ch.close();return}
  channel=ch;onChannel(ch)
 }
 if(offer)pc.ondatachannel=e=>accept(e.channel);
 else accept(pc.createDataChannel(label,{ordered:true}));
 return {
  async create(){
   if(offer)await pc.setRemoteDescription(offer.description);
   const d=offer?await pc.createAnswer():await pc.createOffer();
   await pc.setLocalDescription(d);
   if(!closed&&pc.iceGatheringState!=='complete'){
    timer=setTimeout(end,3500);
    await gathering;clearTimeout(timer)
   }
   if(!closed)return pack(pc.localDescription,candidates,id)
  },
  decode:text=>unpack(text,id),
  connect:reply=>pc.setRemoteDescription(reply.description),
  close(){
   closed=true;clearTimeout(timer);end();
   if(channel){channel.onopen=channel.onmessage=channel.onclose=channel.onerror=null;channel.close()}
   pc.close()
  }
 }
}
window.WifiPair=Object.freeze({invite:text=>unpack(text),open})
})();
