'use strict';
let offlineSeq=0;
function setStatus(t){
 offline=t;
 if(t!=='Ready offline')window.cachedFiles=0;
 document.querySelectorAll('.offline').forEach(el=>el.innerHTML=statusText())
}
async function checkOffline(notify=false){
 const seq=++offlineSeq;
 const report=t=>{if(seq===offlineSeq){setStatus(t);if(notify)toast(t)}};
 if(window.SC_PREVIEW){report('Online preview');return}
 if(!('serviceWorker' in navigator)||!window.isSecureContext){report('Use Safari online for setup');return}
 setStatus('Preparing offline play');
 let timer=setTimeout(()=>report('Check offline setup'),32000);
 try{
  const reg=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>navigator.serviceWorker.getRegistration('./'));
  if(!reg)throw Error('Needs first install');
  const ready=await navigator.serviceWorker.ready;
  const channel=new MessageChannel();
  channel.port1.onmessage=e=>{
   channel.port1.close();clearTimeout(timer);
   if(e.data?.ok){window.cachedFiles=e.data.count;report('Ready offline');if(e.data.version){const k='sc-offline-build',prev=getItem(k);if(prev&&prev!==e.data.version&&navigator.serviceWorker.controller){
     window.updateReady=true;showUpdate()
    }setItem(k,e.data.version)}}else report('Reconnect to finish setup')
  };
  (ready.active||reg.active).postMessage(notify?'audit':'check', [channel.port2]);
 }catch{
  clearTimeout(timer);report('Check offline setup')
 }
}
window.addEventListener('online',()=>checkOffline());
window.addEventListener('pageshow',e=>{if(e.persisted)checkOffline()});
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('controllerchange',()=>checkOffline());
checkOffline();

function showUpdate(){
 if(!window.updateReady||scene!=='home'||!$('#club .homepage')||$('#useVersion'))return;
 const region=document.createElement('div');region.id='useVersion';
 region.innerHTML='<span>Update ready</span>'+B('Reopen','installNow','refresh-cw','small primary')+C('Later','installLater','x');
 club.appendChild(region)
}
handlers.installNow=()=>{if(scene==='home'){save();location.reload()}};
handlers.installLater=()=>{window.updateReady=false;$('#useVersion')?.remove()};
