/* Local diagnostics: no identifier, network test, reporting or permanent setting change. */
(()=>{
'use strict';
const key='sc-lab-3',lastKey='sc-match-rate-3';
const layout=()=>innerWidth>innerHeight?'landscape':'portrait';
const speechReady=()=>window.speechSynthesis?.getVoices?.().some(v=>v.localService&&/^en/.test(v.lang));
const installed=()=>!!(navigator.standalone||window.matchMedia?.('(display-mode: standalone)').matches);
const pickMode=q=>({auto:'Auto 3D',low:'Low power 3D','2d':'2D'})[q]||'Auto 3D';
function apply(){
 const result=getItem(key);
 if(!result||!['2d','auto','low'].includes(result.pick))return;
 profile.quality=result.pick;profile.lowPower=result.pick==='low';slowDevice=false;slowTier=slowFalls=0;save();
 device();toast('Graphics set to '+pickMode(result.pick))
}
function localSave(){
 try{
  let k='sc-check-tmp',x=String(Date.now());
  localStorage.setItem(k,x);const v=localStorage.getItem(k);localStorage.removeItem(k);
  return v===x&&localOK
 }catch{return false}
}
function device(){
 scene='check';
 const test=getItem(key),recent=getItem(lastKey);
 const result=test?`<div class="scResult"><b>${Number(test.fps)||"Under 1"} FPS</b><div>${test.renderer==='3d'?'3D':'2D'} · ${+test.players} a side · ${test.w>test.h?'Landscape':'Portrait'}<small>${+test.w} × ${+test.h} · Slowest 5% averaged ${+test.slow||'under 1'} FPS</small></div></div><p>Suggested setting &nbsp; <strong class="mint">${pickMode(test.pick)}</strong></p>${test.fps<20?'<p>Close other apps and try again. This device was slow during the test.</p>':''}${B('Use '+pickMode(test.pick),'useTest','check','selectedBtn')}`:'';
 section('iPad check',grid(
 panel(`<div class="row"><h2>Match speed</h2>${ico('gauge',26)}</div>${result}<p>A short practice match tests this screen in 3D. Your team and records stay as they are.</p>${B(test?'Test again':'Run a speed test','benchmark','play','primary xl')}${recent?'<small>Last match · '+(+recent.fps)+' FPS · '+(recent.renderer==='3d'?'3D':'2D')+' · '+(+recent.replayMB).toFixed(1)+' MB replay</small>':''}${wrap(B('Test 2D only','benchmark:flat','play')+choice('Show FPS in matches','meterFPS',profile.fpsMeter))}`)
 +panel(`<h2>Two-thumb test</h2><p>Hold Move and Shoot together. Slide your thumbs around while you hold.</p><div class="scThumbs"><div data-touch="0">Move</div><div data-touch="1">Shoot</div></div><b id="scThumbReport" role="status">Waiting for both thumbs</b>${B('Controller setup','padSetup','gamepad-2')}`)
 +panel(`<h2>Ready for a trip?</h2><b class="offline flex mint">${statusText()}</b>${rows([['Opened from',installed()?'Home Screen':'Browser'],['Local saves',localSave()?'Working':'Check storage'],['Files checked','<span id="cacheSize">—</span>']])}<small>Open the Home Screen icon while connected. Once ready, close it and try again with Wi-Fi off.</small>${B('Check game files','checkNow','refresh-cw')}`)
 +panel(`<h2>Sound & video</h2>${rows([['Sound',profile.sound?'On':'Off'],['English coaching','<span id="coachVoice">Checking</span>'],['Video capture',window.MediaRecorder&&HTMLCanvasElement.prototype.captureStream?'Available to try':'Replay only']])}<small>Match calls are included. Spoken lessons use an English voice installed on this device.</small>${wrap(B('Test sound','trySound','volume-2')+B('Club sounds','fanPanel','users'))}`),'two scChecks'),'checkBack');
 const thumb=$('.scThumbs'),hint=$('#scThumbReport'),seen=new Map();
 let ok=false;
 function show(){
  const sides=new Set(seen.values());
  for(let pad of thumb.children)pad.classList.toggle('scHeld',sides.has(pad.dataset.touch));
  if(sides.size===2)ok=true;
  hint.textContent=ok?'Two touches detected':seen.size?'Hold the other side too':'Waiting for both thumbs';
  hint.classList.toggle('mint',ok)
 }
 thumb.onpointerdown=e=>{
  if(!e.target.dataset.touch)return;
  e.preventDefault();thumb.setPointerCapture?.(e.pointerId);seen.set(e.pointerId,e.target.dataset.touch);show()
 };
 thumb.onpointerup=thumb.onpointercancel=thumb.onlostpointercapture=e=>{seen.delete(e.pointerId);show()};
 function refresh(){
  if(!$('#cacheSize'))return;
  $('#cacheSize').textContent=offline==='Ready offline'&&window.cachedFiles?window.cachedFiles:'—';
  $('#coachVoice').textContent=speechReady()?'Installed':'Text tips'
 }
 refresh();const timer=setInterval(refresh,850);
 viewRelease=()=>clearInterval(timer)
}
function benchmark(force){
 scene='speedtest';clearView();closePop();
 club.innerHTML=`<div class="scSpeed"><canvas aria-label="Speed test match"></canvas><div><div><strong id="scTestTime">Preparing the pitch</strong><small id="scFrame">No scores saved</small></div>${B('Cancel','device','','trans')}</div></div>`;
 const pace=SCPace.pacer(),tween=SCPace.tweener();
 let blank=[],baseline=0,warm=3,view,canvas=$('.scSpeed canvas'),text=$('#scTestTime'),summary=$('#scFrame'),raf,active=true,first=0,prev=0,readings=[],which='3d',cpu;
 const opts={venue:profile.venue,kits:[profile.kit,awayKit(0)],weather:profile.weather,stadium:profile.stadium,quality:'auto',timeOfDay:profile.timeOfDay};
 let arena;
 function abort(){if(active){device();toast('Test interrupted. Run it again when ready.')}}
 function stop(){
  active=false;cancelAnimationFrame(raf);
  document.removeEventListener('visibilitychange',abort);window.removeEventListener('resize',abort);
  canvas.removeEventListener('webglcontextlost',abort);
  view?.dispose();canvas.width=canvas.height=1
 }
 function flat(){
  const old=canvas;canvas=old.cloneNode();old.replaceWith(canvas);
  old.removeEventListener('webglcontextlost',abort);view?.dispose();view=null;old.width=old.height=1;
  which='2d';view=new FlatPitch(canvas,{...opts,pitch:arena,quality:'2d'});view.resize();view.render(cpu,0);readings=[];prev=first=0;warm=4
 }
 function frame(t){
  if(!active)return;
  if(document.hidden)return abort();
  try{
   if(!cpu&&blank.length<10){
    // Compare scheduling on an empty screen before blaming the renderer.
    blank.push(t);
    if(blank.length>=4){
     const span=t-blank[0];baseline=Math.round((blank.length-1)*10000/Math.max(1,span))/10;
     if(baseline<8&&blank.slice(1).every((v,i)=>v-blank[i]>125)){
      device();
      pop('Screen updates are limited','<p>The browser sent '+baseline+' frames per second even before drawing the field. Keep the game open in front and try again. The last completed result and your settings are unchanged.</p>'+B('Done','close','check','primary'));return
     }
    }
    raf=requestAnimationFrame(frame);return
   }
   if(!cpu){
    cpu=new SoccerMatch({home:getSquad(),away:opponentTeam(0,1,formationRoles(profile.formation)),formation:profile.formation,manager:true,duration:120,difficulty:1});
    arena=SCPitch.of(cpu);pace.reset();
    try{if(force==='flat')throw Error('2D selected');view=new Stadium(canvas,{...opts,pitch:arena});view.render(cpu,0);canvas.addEventListener('webglcontextlost',abort)}
    catch{flat()}
   }else if(prev){
    const ms=Math.max(1,t-prev),dt=Math.min(.15,ms/1000);
    // Same pacing as a real match, so the test measures what a match will feel like.
    for(let n=pace.feed(dt);n--;){if(!n)tween.capture(cpu);cpu.step(1/60,{})}
    tween.draw(cpu,pace.blend(),()=>view.render(cpu,SCPace.snapTime(dt)));
    if(warm>0){warm--;first=t}
    else if(t-first>=450)readings.push(ms);
    if(which==='2d'&&readings.length===3&&readings.every(d=>d>140)&&view.adapt===1){view.adapt=.57;view.resize();first=t;readings=[];warm=1}
    if(which==='3d'&&(readings.length>=3&&ms>450&&readings.slice(-3).every(d=>d>330)||readings.length>=10&&readings.slice(-10).every(d=>d>90))){
     flat();text.textContent='Checking 2D instead'
    }else{
     const secs=(t-first)/1000;
     text.textContent='Testing '+which.toUpperCase()+' · '+Math.max(1,Math.ceil(6-secs))+'s';
     summary.textContent=cpu.teams[0].length+' a side · '+layout();
     if(secs>6&&readings.length>=6){
      const avg=list=>Math.round(list.length*10000/list.reduce((a,b)=>a+b,0))/10,fps=avg(readings),slow=avg(readings.sort((a,b)=>b-a).slice(0,Math.ceil(.05*readings.length)));
      const pick=which==='2d'||fps<10?'2d':fps<42||slow<22?'low':'auto';
      const stored=setItem(key,{fps,slow,baseline,renderer:which,pick,w:canvas.width,h:canvas.height,players:cpu.teams[0].length});
      device();if(!stored)toast(fps+' FPS · Try '+pickMode(pick));return
     }
    }
   }
   if(!first)first=t;prev=t;raf=requestAnimationFrame(frame)
  }catch(err){abort()}
 }
 viewRelease=stop;
 window.addEventListener('resize',abort);document.addEventListener('visibilitychange',abort);
 raf=requestAnimationFrame(frame)
}
Object.assign(handlers,{
 device,checkBack(){backHome();settings()},benchmark,useTest:apply,checkNow:()=>window.checkOffline?.(true),
 meterFPS(){profile.fpsMeter=!profile.fpsMeter;save();device()},
 trySound(){if(!profile.sound)return toast('Turn on Sound in Settings first');if(!profile.vol.voice&&!profile.vol.field)return toast('Raise Voice or Field in Audio');audioGame.activate();if(profile.vol.voice)window.broadcast?.('kickoff');else sfx('whistle')}
});
window.scFinishTelemetry=info=>{if(info?.fps&&info.seconds>=2)setItem(lastKey,{fps:Math.round(info.fps),renderer:info.renderer,replayMB:info.replayMB||0})};
setInterval(()=>{
 if(document.hidden||typeof contest==='undefined'||!contest||!profile.fpsMeter||live.hidden)return;
 const info=contest.telemetry?.();if(!info)return;
 let el=$('#scRate');
 if(!el){el=document.createElement('small');el.id='scRate';live.appendChild(el)}
 el.hidden=info.paused;
 el.textContent=Math.round(info.fps)+' FPS · '+info.renderer.toUpperCase()
},800);
})();

// Opt-in live stadium backdrop. It uses this club's current squad and kit,
// never changes the saved fixture, and shuts down before the next screen.
window.scHomeMatch=()=>{
 window.showUpdate?.();
 const el=$('.hero');
 if(!el)return;
 const toggle=document.createElement('button');
 toggle.className='scBackdrop';
 toggle.dataset.go='backdrop';
 const enabled=!!profile.liveMenu&&!profile.lessMotion&&!profile.lowPower;
 toggle.innerHTML=ico(enabled?'pause':'play',17)+'<span>'+(enabled?'Still cover':'Live squad')+'</span>';toggle.setAttribute('aria-label',enabled?'Show the still cover':'Show my squad live');
 el.appendChild(toggle);
 if(!enabled)return;
 if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){toggle.hidden=true;return}
 const canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true');canvas.className='scPitch';
 el.prepend(canvas);
 let closed=false,view,raf,frames=0,started=0,cpu;
 function turnOff(){closed=true;cancelAnimationFrame(raf);view?.dispose();view=null;canvas.width=canvas.height=1;canvas.remove();el.classList.remove('scOnAir')}
 function draw(t){
  if(closed||!canvas.isConnected)return;
  if(document.hidden||!overlay.hidden){started=0;raf=requestAnimationFrame(draw);return}
  if(started&&t-started<75){raf=requestAnimationFrame(draw);return}
  try{
   if(!view){
    const opts={venue:profile.venue,kits:[{...profile.kit,logo:clubLogo(profile.kit)},awayKit(1)],stadium:profile.stadium,weather:profile.weather,timeOfDay:profile.timeOfDay,quality:'low',ballColor:profile.ballColor};
    cpu=new SoccerMatch({home:getSquad(),away:opponentTeam(1,1,formationRoles(profile.formation)),manager:true,duration:120,difficulty:1,formation:profile.formation});opts.pitch=SCPitch.of(cpu);
    if(gameQuality()==='2d')view=new FlatPitch(canvas,opts);
    else view=new Stadium(canvas,opts);
    view.resize();el.classList.add('scOnAir')
   }
   const dt=started?Math.min(.13,(t-started)/1000):0;
   for(let f=0;f<Math.round(dt*60);f++)cpu.step(1/60,{});
   if(frames++%14===0)view.resize();
   const u=(cpu.elapsed%32)/32;
   if(view.setCameraMode){
    if(u<.22)view.setCameraMode('lineup',.04+u*.9,1);
    else if(u<.4)view.setCameraMode('lineup',.83+(u-.22)*.91,1);
    else view.setCameraMode('normal',0,1.56);
   }
   view.render(cpu,dt);started=t;
   if(cpu.phase==='end')cpu=new SoccerMatch({home:getSquad(),away:opponentTeam(1,1,formationRoles(profile.formation)),manager:true,duration:120,difficulty:1,formation:profile.formation});
   raf=requestAnimationFrame(draw)
  }catch{turnOff();profile.liveMenu=false;save();toggle.innerHTML=ico('play',17)+'<span>Live squad</span>';toast('Try 2D in Graphics to see your squad.')}
 }
 viewRelease=turnOff;
 raf=requestAnimationFrame(draw)
};
handlers.backdrop=()=>{
 if(profile.lowPower||profile.lessMotion||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return toast('Turn off Low power and Reduced motion for a live cover');
 profile.liveMenu=!profile.liveMenu;save();backHome()
};
