'use strict';
let contest=null;
(()=>{
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const initials=s=>esc(s.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,3)||s.slice(0,3));
const short=p=>p?.name?.split(' ').at(-1)||'';
const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
/* Frame pacing. The match runs in fixed 1/60 s ticks, but a screen reports slightly uneven frame times. Fed raw, a
   steady 60 Hz display ran 0 ticks on some frames and 2 on others. Frame time therefore snaps to the nearest whole
   tick (or half tick at 120 Hz). Everything else, 90 Hz or a busy device, is drawn between the last two ticks. */
const TICK=1/60;
function snapTime(dt){
 const half=Math.round(dt*120),off=Math.abs(dt-half/120);
 return half&&off<(half%2?.0012:.0025)?half/120:dt
}
function pacer(){
 let queue=0,steps=0,shown=0,lag=0,lock=60;
 return {
  reset(){queue=steps=shown=lag=0;lock=60},
  // Returns how many ticks to run now. "rate" below 1 is slow motion.
  feed(raw,rate=1){
   const dt=snapTime(Math.min(.15,Math.max(0,raw))),half=dt*120;
   // Locked to whole ticks, the newest state is always the right picture and costs no delay.
   // Otherwise stay one tick behind, so there is always a next state to blend towards.
   lock=rate===1&&half>1.5&&Math.abs(half/2-Math.round(half/2))<1e-6?Math.min(60,lock+1):0;
   queue+=dt*rate;
   if(lock>20){const rest=queue/TICK-Math.round(queue/TICK);queue-=clamp(rest,-.02,.02)*TICK}
   let n=0;
   while(queue>=TICK-1e-6){queue-=TICK;n++}
   queue=Math.max(0,queue);steps+=n;
   lag=lock>20?Math.max(0,lag-.02):Math.min(1,lag+.1);
   // Never step the picture back when the delay changes.
   shown=Math.min(steps,Math.max(shown,steps+queue/TICK-lag));
   return n
  },
  // 1 is the newest tick, 0 the one before it.
  blend:(span=1)=>clamp(1-(steps-shown)/Math.max(1,span),0,1)
 }
}
// Positions between the last two ticks. The renderer, the rings and the camera all read the live match objects, so
// the blended values are written there for the length of one draw and then put back.
const glide='x y angle stride vx vy jump dive diveT stretch kick tackle cheer feint moveT slide fall receive head windup shield'.split(' ');
function tweener(){
 const F=glide.length;let past=new Float64Array(0),people=[],balls=[],real=new Float64Array(0),armed=false;
 const allBalls=m=>[m.ball,...(m.extraBalls||[])];
 return {
  reset(){armed=false},
  capture(m){
   const list=m.players;
   if(past.length<list.length*F){past=new Float64Array(list.length*F);real=new Float64Array(list.length*F)}
   people=list.slice();
   for(let i=0;i<list.length;i++)for(let j=0;j<F;j++)past[i*F+j]=list[i][glide[j]]||0;
   balls=allBalls(m).map(b=>[b,b.x,b.y,b.z]);armed=true
  },
  draw(m,u,paint){
   if(!armed||u>=.999)return paint();
   const list=m.players,put=[];
   for(let i=0;i<list.length;i++){
    const p=list[i];if(p!==people[i])continue;
    for(let j=0;j<F;j++){
     const k=glide[j],now=p[k],at=i*F+j;real[at]=now;
     if(!Number.isFinite(now))continue;
     let d=now-past[at];if(!d)continue;
     if(j===2||j===3)d=Math.atan2(Math.sin(d),Math.cos(d));
     // A restart or a new kick is a cut, not a movement.
     else if(Math.abs(d)>(j<2?2.5:j<6?6:.35))continue;
     p[k]=now-d*(1-u)
    }
   }
   for(const [b,x,y,z] of balls){
    if(b!==m.ball&&!m.extraBalls?.includes(b))continue;
    if(Math.hypot(b.x-x,b.y-y,b.z-z)>3)continue;
    put.push([b,b.x,b.y,b.z]);b.x-=(b.x-x)*(1-u);b.y-=(b.y-y)*(1-u);b.z-=(b.z-z)*(1-u)
   }
   try{return paint()}
   finally{
    for(let i=0;i<list.length;i++)if(list[i]===people[i])for(let j=0;j<F;j++){const v=real[i*F+j];if(Number.isFinite(v)&&list[i][glide[j]]!==v)list[i][glide[j]]=v}
    for(const [b,x,y,z] of put){b.x=x;b.y=y;b.z=z}
   }
  }
 }
}
window.SCPace={pacer,tweener,snapTime,TICK};
const defaults={left:false,floating:false,advanced:false,autoSprint:false,passing:true,shooting:true,defending:true,markers:true,passingLines:true,aimLines:true,facing:true,
 next:true,radar:true,trail:false,zoom:100,buttons:100,joystick:100,sensitivity:100,opacity:100,gestures:true,petals:true,fade:true,meter:true,deadzone:10,swipe:100,hold:100};
const getSettings=()=>({...defaults,...profile.controls});
const axes=()=>innerWidth>=innerHeight?'wide':'tall';
// Capture can fail if the OS has taken over an edge gesture.
function capture(el,id){
 try{el.setPointerCapture(id)}catch{}
}
const keys=['stick','major','minor','change','special','sprint'];
const padGlyph={major:'shoot',minor:'pass',change:'switch',special:'skill',sprint:'sprint'};
const padLabels=['Move','Shoot','Pass','Switch','Skill','Sprint'];
// Both the controller check and live game read the same profile and stick curve.
// The browser's gamepad index identifies a seat. Never filter then renumber it.
const padActions=['Pass / call','Shoot / tackle','Skill / press','Switch player','Follow ball','Sprint','Chip / slide','Lob / team press','Shield','Pause','Through ball','One-two','Move up','Move down','Move left','Move right'];
const padSymbols=['A · ×','B · ○','X · □','Y · △','LB · L1','RB · R1','LT · L2','RT · R2','Select','Start','L3','R3','↑','↓','←','→'];
let padBlocked=false;
function gamepads(){
 const connected=[];
 try{
  const slots=navigator.getGamepads?.()||[];
  padBlocked=!navigator.getGamepads;
  for(let n=0;n<slots.length;n++){
   const p=slots[n];if(!p||p.connected===false||!p.buttons?.length)continue;
   const index=p.index??n,standard=p.mapping==='standard',key='pad|'+(p.id||p.mapping||'gamepad').slice(0,96)+'|'+p.buttons.length+'|'+(p.axes?.length||0);
   // Identical pairs can have different centres and assignments.
   const twin=connected.some(q=>q.model===key);
   const saved=contest?.padKey?.(index,key);
   connected.push({p,index,standard,model:key,key:saved||(twin?key+'|'+index:key)})
  }
 }catch{padBlocked=true}
 return connected
}
window.padStatus=()=>gamepads().map(({p,index,standard})=>({index,standard,buttons:p.buttons.length,axes:p.axes?.length||0,team:contest?.padTeam?.(index)??null}));
const padButton=(pad,n)=>{
 const v=pad.p.buttons[n];
 return !!(v?.pressed||Number(v?.value??v)>.48)
};
const padAxis=(pad,n)=>clamp(Number(pad.p.axes?.[n])||0,-1,1);
function padOptions(pad){
 const p=profile.controls?.controllers?.[pad.key]||{};
 const axis=(n,d)=>Number.isInteger(n)&&n>=0&&n<(pad.p.axes?.length||0)?n:d;
 const buttons=padActions.map((_,i)=>Number.isInteger(p.buttons?.[i])&&p.buttons[i]>=0&&p.buttons[i]<pad.p.buttons.length?p.buttons[i]:i);
 return {buttons,dead:clamp(Number(p.dead)||15,3,40),x:axis(p.x,0),y:axis(p.y,1),flipX:!!p.flipX,flipY:!!p.flipY,
  cx:clamp(+p.cx||0,-.25,.25),cy:clamp(+p.cy||0,-.25,.25)}
}
function readStick(pad,o){
 const down=i=>+padButton(pad,o.buttons[i]);
 const x=(padAxis(pad,o.x)-o.cx)*(o.flipX?-1:1),y=(padAxis(pad,o.y)-o.cy)*(o.flipY?-1:1);
 const d=Math.hypot(x,y),dead=o.dead/100,scale=d>dead?Math.min(1,(d-dead)/(.95-dead))/d:0;
 const dx=down(15)-down(14),dy=down(13)-down(12),unit=Math.hypot(dx,dy);
 return unit?{x:dx/unit,y:dy/unit}:{x:x*scale,y:y*scale}
}
function padSetup(){
 pop('Controller check',`<div id="padLab"></div>
 <small>In Two players, one controller plays as P2 against touch. Connect both before kick-off for P1 and P2. Your changes save to this profile.</small>
 ${B('Done','controlSettings','check','primary')}`,'controlSettings',true);
 const lab=$('#padLab');
 let layout,device,pad,o,spot=-1,before=[],learning=-1,expires=0,measure,last=-100;
 function update(message){
  profile.controls={...profile.controls,controllers:{...profile.controls?.controllers,[pad.key]:o}};
  save();contest?.refresh();if(message)status(message)
 }
 function status(text){
  const label=lab.querySelector('.padNote');
  if(label&&label.textContent!==text)label.textContent=text
 }
 function labels(){
  lab.querySelectorAll('[data-bind]').forEach((el,i)=>{
   const n=o.buttons[i],name=n>=pad.p.buttons.length?'Unassigned':pad.standard&&padSymbols[n]||'B'+n;
   el.classList.toggle('waiting',learning===i);
   el.lastElementChild.textContent=learning===i?'Press…':name
  });
 }
 function build(pads){
  const use=pads.find(q=>q.index===spot)||pads[0];measure=null;learning=-1;before=[];
  if(!use){
   lab.innerHTML='<div class="padEmpty">'+ico('gamepad-2',40)+'<h3>'+ (padBlocked?'Controller access unavailable':'Waiting for a controller')+'</h3><p>'+(padBlocked?'Touch and keyboard still work. Try the Home Screen game or Safari.':'Pair it in the iPad’s Bluetooth settings. Return here and press a button to wake it.')+'</p></div>';
   return
  }
  pad=use;spot=pad.index;device=pad.key;o=padOptions(pad);
  const axes=Array.from(pad.p.axes||[]),opts=d=>axes.map((_,i)=>'<option '+(o[d]===i?'selected ':'')+'value="'+i+'">Axis '+i+'</option>').join('');
  const axis=(k,label)=>'<label>'+label+' <select aria-label="'+label+'" class="pick" data-axis="'+k+'">'+opts(k)+'</select></label>';
  const flip=(k,label)=>'<label><input type="checkbox" data-invert="'+k+'" '+(o[k]?'checked':'')+'> '+label+'</label>';
  const which=pads.map((q,i)=>'<button class="btn small grow '+(q===pad?'primary':'')+'" data-device="'+q.index+'">Controller '+(i+1)+'</button>').join('');
  lab.innerHTML=`<div class="flex">${which}</div>
  <small class="padModel">${esc((pad.p.id||'Gamepad').slice(0,84))} · ${pad.standard?'Standard layout':'Check the button numbers below'} · ${pad.p.buttons.length} buttons · ${axes.length} axes</small>
  <div class="padCheck"><div class="stickTest"><i></i></div><div><b class="mint" id="padVector"></b>
   <div id="padReadout" aria-label="Buttons pressed"></div>
   ${axes.length>=2?'<label class="padRange">Dead zone <input aria-label="Dead zone" type="range" min="3" max="40" value="'+o.dead+'" id="padDead"><output>'+o.dead+'%</output></label>':'<small>Use the direction buttons to move.</small>'}
  </div></div>
  ${axes.length>=2?`<div class="flex"><button class="btn small" id="padCentre">Calibrate stick</button>
   ${axis('x','Horizontal')}${axis('y','Vertical')}${flip('flipX','Flip X')}${flip('flipY','Flip Y')}</div>`:''}
  <div class="row"><h3>Button layout</h3><button class="btn small" id="padReset">Reset layout</button></div>
  <p class="padNote" role="status">Tap an action, then press a button. If it’s in use, the two buttons swap.</p>
  <div class="padBindings">${padActions.map((a,i)=>'<button data-bind="'+i+'"><span>'+a+'</span><b></b></button>').join('')}</div>`;
  const dead=$('#padDead');
  if(dead){
   dead.oninput=()=>{o.dead=+dead.value;dead.nextElementSibling.textContent=o.dead+'%';measure=null;update('Small movements inside the ring are ignored.')};
   $('#padCentre').onclick=()=>{
    learning=-1;labels();measure={start:performance.now(),values:[]};status('Let go of the stick and leave it still for one second…')
   }
  }
  lab.querySelectorAll('[data-axis]').forEach(el=>el.onchange=()=>{
   const axis=el.dataset.axis,other=axis==='x'?'y':'x';
   if(o[other]===+el.value){o[other]=o[axis];lab.querySelector('[data-axis="'+other+'"]').value=o[other]}
   o[axis]=+el.value;o.cx=o.cy=0;measure=null;update('Move the stick to check both directions.')
  });
  lab.querySelectorAll('[data-invert]').forEach(el=>el.onchange=()=>{o[el.dataset.invert]=el.checked;update('Check your direction on the circle.')});
  lab.querySelectorAll('[data-bind]').forEach((el,i)=>el.onclick=()=>{
   measure=null;learning=learning===i?-1:i;expires=performance.now()+9000;labels();
   before=Array.from(pad.p.buttons,(_,j)=>padButton(pad,j));
   status(learning<0?'Change cancelled.':'Press the new button for '+padActions[i]+'. Tap again to cancel.')
  });
  $('#padReset').onclick=()=>{
   const settings=profile.controls?.controllers;
   if(settings)delete settings[device];
   save();contest?.refresh();layout=null
  };
  lab.querySelectorAll('[data-device]').forEach(el=>el.onclick=()=>{spot=+el.dataset.device;layout=null});
  labels()
 }
 function sample(t){
  if(!lab.isConnected)return;
  requestAnimationFrame(sample);
  if(t-last<32||document.hidden)return;
  last=t;
  const pads=gamepads(),list=String(padBlocked)+pads.map(p=>p.index+p.key).join(',');
  if(list!==layout){layout=list;build(pads)}
  if(!pads.length)return;
  pad=pads.find(q=>q.index===spot);
  if(!pad)return;
  const buttons=Array.from(pad.p.buttons,(_,i)=>padButton(pad,i));
  if(learning>=0){
   const n=buttons.findIndex((b,j)=>b&&!before[j]);
   if(t>expires){learning=-1;labels();status('No button pressed. Tap an action to try again.')}
   else if(n!==-1){
    const old=o.buttons.indexOf(n),name=padActions[learning];
    if(old>=0)o.buttons[old]=o.buttons[learning];
    o.buttons[learning]=n;learning=-1;labels();update(name+' saved. Press it to check the new layout.')
   }
  }
  before=buttons;
  if(measure&&t-measure.start>180){
   const values=measure.values;values.push([padAxis(pad,o.x),padAxis(pad,o.y)]);
   if(t-measure.start>=1000){
    const mean=i=>values.reduce((sum,v)=>sum+v[i],0)/values.length,cx=mean(0),cy=mean(1);
    const drift=Math.max(...values.map(([x,y])=>Math.hypot(x-cx,y-cy)));
    measure=null;
    if(values.length<4||Math.hypot(cx,cy)>.25||drift>.1)status('Try again with the stick resting in the middle.')
    else{
     o.cx=cx;o.cy=cy;o.dead=clamp(Math.ceil(drift*100)+6,7,20);
     const dead=$('#padDead');dead.value=o.dead;dead.nextElementSibling.textContent=o.dead+'%';
     update('Calibrated. Move the stick, then check it returns to the middle.')
    }
   }
  }
  const {x,y}=readStick(pad,o),test=lab.querySelector('.stickTest');
  test.style.setProperty('--dead',o.dead+'%');test.firstElementChild.style.transform='translate('+x*42+'px,'+y*42+'px)';
  const text=(el,value)=>{if(el.textContent!==value)el.textContent=value};
  text($('#padVector'),'X '+Math.round(x*100)+'%    Y '+Math.round(y*100)+'%');
  const active=buttons.map((down,i)=>down?'B'+i:'').filter(Boolean);
  text($('#padReadout'),active.length?active.join(' · '):'Press any button to test');
  lab.querySelectorAll('[data-bind]').forEach((el,i)=>el.classList.toggle('testing',!!buttons[o.buttons[i]]))
 }
 sample(performance.now())
}
function controlSettings(){
 const c=getSettings(),back=contest?'pauseMenu':'settings';
 const toggle=(key,label)=>'<label><span>'+label+'</span><input type="checkbox" data-opt="'+key+'" '+(c[key]?'checked':'')+'></label>';
 const slider=(key,label,min=70,max=130)=>'<label><span>'+label+'</span><input type="range" data-opt="'+key+'" min="'+min+'" max="'+max+'" step="5" value="'+c[key]+'"><output>'+c[key]+'%</output></label>';
 pop('Game controls',`
 <div class="flex">${B('Move buttons','layoutPad','pointer','primary grow')}${B('Controllers','padSetup','gamepad-2','grow')}${B('How to play','matchHelp','gamepad-2','grow')}</div>
 <div class="tuning">
 ${toggle('left','Left-handed buttons')}${toggle('floating','Floating stick')}
 ${toggle('gestures','Swipe actions')}${toggle('advanced','Advanced moves menu')}
 ${toggle('petals','Show swipe hints')}${toggle('fade','Fade buttons when idle')}
 ${slider('buttons','Button size',80,120)}${slider('joystick','Stick size',80,125)}${slider('opacity','Opacity',40,100)}${slider('sensitivity','Sensitivity',55,155)}${slider('swipe','Swipe distance',60,160)}${slider('hold','Hold duration',65,160)}${slider('deadzone','Stick dead zone',5,30)}</div>
 <h3>Help on the pitch</h3><div class="tuning">
 ${toggle('autoSprint','Auto sprint')}${toggle('meter','Shot power meter')}${toggle('shooting','Shooting assist')}${toggle('passing','Passing assist')}${toggle('defending','Defending assist')}
 ${toggle('markers','Pass target')}${toggle('facing','Facing arrow')}${toggle('passingLines','Pass direction')}${toggle('aimLines','Shot direction')}${toggle('next','Show next player')}${toggle('radar','Radar')}${toggle('trail','Ball trail')}${slider('zoom','Camera zoom',75,145)}</div>
 <small>Raise the stick dead zone to ignore small movements. Lower swipe distance or hold duration for quicker moves.</small>
 <p class="dim">${gamepads().length} controllers detected. Press a button on a paired controller to connect.</p>
 <div class="flex">${B('Defaults','resetPad','rotate-ccw','grow')}${B('Done',back,'check','primary grow')}</div>`,back,true);
 overlay.querySelectorAll('[data-opt]').forEach(i=>i.oninput=()=>{
   c[i.dataset.opt]=i.type==='checkbox'?i.checked:+i.value;
   if(i.type==='range')i.nextElementSibling.textContent=i.value+'%';
   profile.controls=c;save();contest?.refresh()
 });
}
// Shared geometry keeps the editor and in-match hit areas identical.
function placePad(root,c){
 const w=root.clientWidth||innerWidth,h=root.clientHeight||innerHeight;
 // The notch and the home bar arrive as padding on the layer. Buttons stay clear of them.
 const edge=getComputedStyle(root),inset=side=>parseFloat(edge['padding'+side])||0;
 const near=c.left?inset('Left'):inset('Right'),far=c.left?inset('Right'):inset('Left');
 const u=clamp(Math.min(w*.074,h*.1),Math.min(60,w*.117,h*.133),104);
 const b=Math.max(44,Math.min(u*c.buttons/100,w*.15,h*.195)),s=Math.min(u*2*c.joystick/100,w*.32,h*.5);
 const rx=w-Math.max(14,.032*w,near+8),by=h-Math.max(20,h*.042,inset('Bottom')+6),o=c[axes()]||{};
 const layout=[[Math.max(.045*w,far+10)+s/2,by-s*.52,s],[rx-b*.61,by-b*1.98,b*1.22],[rx-b*1.86,by-b*.58,b*1.12],
 [rx-b*2.91,by-b*1.31,b*.92],[rx-b*2.02,by-b*2.15,b*.94],[rx-b*.53,by-b*.52,b]];
 keys.forEach((key,i)=>{
   const el=root.querySelector('[data-pad="'+key+'"]'),[x,y,d]=layout[i],box=Math.round(Math.max(44,d));
   const px=(o[key]?.x??x/w)*w,py=(o[key]?.y??y/h)*h;
   Object.assign(el.style,{left:clamp((c.left?w-px:px)-box/2,6,w-box-6)+'px',top:clamp(py-box/2,64,h-box-10)+'px',width:box+'px',height:box+'px',fontSize:clamp(box*.19,11,20)+'px'});el.style.setProperty('--op',c.opacity/100)
 });
}
let editPad;
function layoutPad(){
 let c=getSettings();
 const editor=document.createElement('div');
 editor.id='controlEditor';editor.innerHTML='<div class="padBar">'+B('Reset','defaultLayout','refresh-cw')+'<b>Drag controls</b>'+B('Done','finishLayout','check','primary')+'</div>'+keys.map((k,i)=>'<button class="action" data-pad="'+k+'">'+(padGlyph[k]?glyph(padGlyph[k]):'')+'<span>'+padLabels[i]+'</span></button>').join('');
 document.body.appendChild(editor);let grab;
 function layout(){placePad(editor,c)}
 editor.onpointerdown=e=>{
  const el=e.target.closest('[data-pad]');if(!el||grab)return;
  e.preventDefault();capture(el,e.pointerId);grab={el,id:e.pointerId,dx:e.clientX-el.offsetLeft,dy:e.clientY-el.offsetTop,axis:axes(),saved:c[axes()]}
 };
 editor.onpointermove=e=>{
  if(!grab||grab.id!==e.pointerId)return;
  const {el,dx,dy}=grab,r=el.offsetWidth/2;if(!r||!editor.clientWidth||grab.axis!==axes())return;
  const x=clamp(e.clientX-dx+r,6+r,editor.clientWidth-r-6)/editor.clientWidth;
  const y=clamp(e.clientY-dy+r,64+r,editor.clientHeight-r-10)/editor.clientHeight;
  c[axes()]={...c[axes()],[el.dataset.pad]:{x:c.left?1-x:x,y}};layout();
  const circle=b=>[b.offsetLeft+b.offsetWidth/2,b.offsetTop+b.offsetHeight/2,b.offsetWidth/2];
  const [mx,my]=circle(el);
  grab.blocked=[...editor.querySelectorAll('[data-pad]')].some(b=>{
   const [bx,by,r2]=circle(b);return b!==el&&Math.hypot(mx-bx,my-by)<r+r2+2
  });
  el.classList.toggle('overlap',grab.blocked)
 };
 function drop(e){
  if(!grab||e?.pointerId!=null&&e.pointerId!==grab.id)return;
  if(e?.type!=='pointerup'||grab.blocked)c[grab.axis]=grab.saved;
  grab.el.classList.remove('overlap');grab=null;layout()
 }
 const resize=()=>{drop();layout()};
 const endings=['pointerup','pointercancel','lostpointercapture','blur'];
 for(const type of endings)addEventListener(type,drop);
 editPad={
  reset(){drop();delete c[axes()];layout()},
  done(){
   drop();for(const type of endings)removeEventListener(type,drop);
   removeEventListener('resize',resize);editor.remove();editPad=null;profile.controls=c;save();contest?.refresh();controlSettings()
  }
 };
 lastDialogAction='finishLayout';addEventListener('resize',resize);layout()
}
function guide(){
 const line=(k,t)=>'<div><b>'+k+'</b><span>'+t+'</span></div>';
 pop('How to play',`<div class="coachBook">
 ${line('Run right','Drag the stick. Hold Sprint to burst past a defender. The lime arrow marks you.')}
 ${line('Pass','Point the stick toward the mint ring. Amber warns of pressure. Tap for feet, hold for space, swipe up to lob or sideways to cross.')}
 ${line('Shoot','Aim up or down with the stick. Hold to charge and let go in the lime zone. Red means too much power and the ball flies over. Swipe up for a chip, across to curl it, or down for a power shot.')}
 ${line('Switch','Tap to follow the dotted ring, or tap a teammate on the field or radar. Ball returns you to the action.')}
 ${line('Call','When a teammate has the ball, run free and tap Call. Hold for a through ball, swipe up to ask for a cross or sideways to request a shot.')}
 ${line('Skill','Tap to feint. Swipe up for a rainbow, down to drag back or sideways for a spin. Hold to shield.')}
 ${line('Power shot','Swipe down on Shoot and let go. The wind-up takes a moment, so find space first. On a controller hold LB while you shoot. On a keyboard hold Q.')}
 ${line('Defend','Tap Tackle or swipe it to slide. Hold Press to close down. As goalkeeper, aim and tap Dive or hold Rush.')}
 ${line('More moves','Turn on Advanced moves menu in Game controls. Tap the star in a match to freeze play and pick a move.')}
 ${line('Replays','Goals replay by themselves. Tap anywhere or press any button to skip.')}
 ${line('Controller','Default layout. Left stick to move, A to pass or call, B to shoot or tackle, X for skill or press, Y to switch. RB sprints, LB follows the ball, RT lobs, LT chips, LB with B is a power shot. Start pauses or resumes. Test or change the layout in Game controls → Controllers.')}
 ${line('Keyboard','Arrows or WASD to move. Shift sprints. Space shoots or tackles, Q with Space is a power shot, J passes or calls, K switches, L follows the ball, E uses skill or pressure. Esc pauses.')}
 </div>${B('Got it',contest?'pauseMenu':'controlSettings','check','primary')}`,contest?'pauseMenu':'controlSettings',true)
}
function power(ms){return Math.min(1,.34+Math.max(0,ms)*.001)}
// A quick tap is a low drive. Holding fills the meter through the sweet spot and, after two thirds of a second, into the red.
// Every kind of shot has its own sweet spot. The match reports it, and these are the values until it does.
const sweetSpots={shoot:[.62,.82],finesse:[.56,.78],chip:[.44,.66],power:[.7,.92]},tooMuch=kind=>kind==='power'?.95:.9;
function shotPower(ms,top=1){return Math.min(top,.4+Math.max(108,ms)*.00074)}
function command(h,c,t=performance.now()){
 const dx=h.dx||0,dy=h.dy||0,swipe=c.gestures&&Math.hypot(dx,dy)>=31*c.swipe/100;
 const up=swipe&&-dy>Math.abs(dx),side=swipe&&Math.abs(dx)>=Math.abs(dy),hold=t-h.start>=310*c.hold/100;
 switch(h.a){
 case 'shoot':return up?'chip':side?'finesse':swipe||h.heavy?'power':'shoot';
 case 'pass':return up?'lob':side?'cross':hold?'through':'pass';
 case 'call':return up?'askCross':side?'askShoot':hold?'callThrough':'call';
 case 'skill':return up?'rainbow':side?'roulette':swipe?'dragback':hold?'shield':'skill';
 case 'tackle':return swipe?'slide':'tackle';
 default:return h.a
 }
}

const moveNames={stepover:'Step over',feint:'Body feint',ballroll:'Ball roll',dragback:'Drag back',heel:'Heel flick',rainbow:'Rainbow',roulette:'Roulette',nutmeg:'Nutmeg',fakeShot:'Fake shot',fakePass:'Fake pass',stopgo:'Stop & go',insideCut:'Inside cut',outsideCut:'Outside cut',turn:'Turn',scoop:'Scoop',signature:'Signature',inside:'Inside foot',outside:'Outside foot',power:'Power shot',slidingShot:'Sliding shot',backheel:'Backheel pass',dummy:'Dummy',chest:'Chest trap',divingHeader:'Diving header',scissor:'Scissor kick',bicycle:'Bicycle',volley:'Volley',header:'Header',pass:'Short pass',through:'Through ball',oneTwo:'One-two',cross:'Cross',lob:'Lob',finesse:'Finesse shot',chip:'Chip',shoot:'Shoot',clear:'Clear',call:'Ask for ball',callOneTwo:'One-two',callThrough:'Through ball',askShoot:'Ask for shot',askCross:'Ask for cross',overlap:'Overlap',run:'Send runner',slide:'Slide',pressure:'Team press',tackle:'Tackle',dive:'Dive',rush:'Rush',throw:'Throw'};
const swipeWords={chip:'Chip',finesse:'Curl',power:'Power',lob:'Lob',cross:'Cross',through:'Through',askCross:'Cross',askShoot:'Shoot',callThrough:'Through',rainbow:'Rainbow',roulette:'Spin',dragback:'Drag back',shield:'Shield',slide:'Slide'};
// Up, sideways, down and hold for each button that has more than one move.
const petalSet={shoot:['chip','finesse','power'],pass:['lob','cross','','through'],call:['askCross','askShoot','','callThrough'],skill:['rainbow','roulette','dragback','shield'],tackle:['','slide','']};
const shotSet=['shoot','power','chip','finesse','bicycle','scissor','header','volley','divingHeader'];
// Positions are stored at 15 Hz, with player details and move names interned
// once. Each sparse pose stores only nonzero fields. The pitch uses 1/320 m
// precision. Keep a decoder for existing version 1 highlights on this iPad.
const legacyPose='x y angle vx vy stamina dive diveT jump stretch kick tackle cheer feint calling skillCD stride kickFoot tired moveT moveD shield slide fall receive head leg touchTick signatureT goals saveCelebration'.split(' ');
const poseFields=[...legacyPose,'windup'];
// Positions share a signed 16-bit range. 320 steps a metre reach past 100 m, the longest field. Clips saved before version 3 used 512.
const poseScale=poseFields.map(k=>k==='goals'||k==='leg'?1:k==='x'||k==='y'?320:k==='angle'||k==='stride'?4096:1024),oldScale=poseScale.map((v,j)=>j<2?512:v);
const fps=15,tapeLimit=20*1024*1024,clipLimit=12*1024*1024,liveSeconds=9;
// One pose reader per match. The 15 Hz tape, the 60 Hz buffer behind automatic replays and the saved clips
// share its frames, so a moment is only ever stored once.
function reader(){
 const faces=[],roster=new WeakMap(),moves=[''];let scratch=new Int16Array(0);
 function read(m){
  const size=m.players.length*(poseFields.length+4);
  if(scratch.length<size)scratch=new Int16Array(size);
  let offset=0;
  for(const p of m.players){
   if(!roster.has(p)){
    const face={};for(const [name,v] of Object.entries(p))if(['number','string','boolean'].includes(typeof v))face[name]=v;
    roster.set(p,faces.length);faces.push(face)
   }
   let move=moves.indexOf(p.move||'');
   if(move===-1)move=moves.push(p.move)-1;
   scratch[offset++]=roster.get(p)*8+!!p.celebrate+2*!!p.out+4*!!p.hands;
   scratch[offset++]=move;
   let mask=0;const pos=offset;offset+=2;
   for(let j=0;j<poseFields.length;j++){
    let v=p[poseFields[j]];if(!v)continue;
    if(j===16||j===2)v%=2*Math.PI;
    mask|=1<<j;scratch[offset++]=clamp(Math.round(v*poseScale[j]),-32767,32767)
   }
   scratch[pos]=mask;scratch[pos+1]=mask>>>16
  }
  const pose=scratch.slice(0,offset),extras=m.extraBalls?.length?m.extraBalls.map(b=>({...b,by:null})):null;
  const frame={pose,goalWidth:m.goalWidth,goalHeight:m.goalHeight,duration:m.duration,ball:{...m.ball,by:null},phase:m.phase,score:[...m.score],
   possession:m.possession,wait:m.wait,time:m.time,elapsed:m.elapsed,last:m.players.indexOf(m.ballTouch),own:m.players.indexOf(m.owner),net:m.net&&{...m.net},wind:m.wind&&{...m.wind},extraBalls:extras,obstacles:m.obstacles};
  frame.bytes=pose.byteLength+448+(extras?.length||0)*180;
  return frame
 }
 return {read,faces,moves}
}
function track(cfg,pitch,io=reader()){
 const frames=[],markers=[],{faces,moves}=io,ring=[],waiting=[];
 let bytes=0,kept=0,stride=1,count=0,serial=0;
 const {weather,stadium,timeOfDay,ballColor,venue,kits,arcade,homeName,awayName,label}=cfg;
 const opts={weather,stadium,timeOfDay,ballColor,venue,kits,arcade,homeName,awayName,label,pitch};
 const id=Date.now().toString(36)+'-'+Math.floor(Math.random()*1e6);
 // Every tick goes to the live buffer. Every fourth also goes to the tape.
 function record(m,whole=true){
  const frame=io.read(m);
  ring[serial++%(liveSeconds*60)]=frame;
  for(let i=waiting.length;i--;)if(serial>=waiting[i].due){keep(waiting[i].marker,waiting[i].at);waiting.splice(i,1)}
  if(!whole||(count++%stride)&&m.phase!=='end')return;
  frames.push(frame);bytes+=frame.bytes;
  if(bytes>tapeLimit){
   // Keep every event and the full match duration, even in long extra time.
   stride*=2;
   for(let i=0;i<frames.length;i+=2)frames[i/2]=frames[i];
   frames.length=Math.ceil(frames.length/2);bytes=Math.ceil(bytes/2);
   for(const e of markers)e.frame=Math.floor(e.frame/2)
  }
 }
 function span(from,to){
  const list=[],first=Math.max(0,serial-ring.length,Math.round(from));
  for(let n=first;n<Math.min(serial,Math.round(to));n++)list.push(ring[n%(liveSeconds*60)]);
  return {list,first}
 }
 // Smooth 30 Hz copy of a goal, save or shot off the frame for the highlight reel and the saved clips.
 function keep(marker,at){
  const {list,first}=span(at-270,at+(marker.type==='goal'?122:80));
  const half=list.filter((_,i)=>i%2===0);if(half.length<20)return;
  marker.clip={frames:half,mark:(at-first)/60};marker.size=half.reduce((n,f)=>n+f.bytes,0);kept+=marker.size;
  for(const worst of [['save','post'],['goal']])for(const old of markers){
   if(kept<=clipLimit)return;
   if(old!==marker&&old.clip&&worst.includes(old.type)){kept-=old.size;old.clip=null}
  }
 }
 function note(type,d,m,extra={}){
  const name=short(d.player);
  const title=type==='goal'?(d.ownGoal?'Own goal':d.player?.goals===3?'Hat trick':m.duration-m.time<=6?'Late drama':'Goal'):type==='save'?'Great save':'Off the post';
  const marker={frame:frames.length,title:title+' · '+name,tag:clock(m.time),team:d.team,type,who:d.player?.name||'',...extra};
  markers.push(marker);waiting.push({marker,at:serial,due:serial+(type==='goal'?122:80)});
  return marker
 }
 // The last seconds are about to be frozen (a replay, half time or the end): finish any clip still waiting for its tail.
 function settle(){for(const w of waiting.splice(0))keep(w.marker,w.at)}
 function clip(i){
  const marker=markers[i];
  if(marker?.clip)return {id:id+'-'+i,title:marker.title,tag:marker.tag,type:marker.type,team:marker.team,who:marker.who,kph:marker.kph,opts,faces,moves,hz:30,mark:marker.clip.mark,frames:marker.clip.frames,version:3};
  const hz=fps/stride;
  const start=marker?Math.max(0,marker.frame-Math.ceil(hz*4)):i===-2?Math.max(0,frames.length-Math.ceil(hz*9)):0;
  const end=marker?marker.frame+Math.ceil(hz*(marker.type==='goal'?2:1.2)):frames.length;
  return {id:id+'-'+i,title:marker?.title||(i===-2?'Instant replay':'Match replay'),tag:marker?.tag||'',type:marker?.type,team:marker?.team,who:marker?.who,kph:marker?.kph,mark:marker?(marker.frame-start)/hz:0,opts,faces,moves,hz,frames:frames.slice(start,end),version:3}
 }
 // Full-rate footage for the automatic replay. Times are ticks, as returned by now().
 function live(from,to){
  const {list,first}=span(from,to);
  return {clip:{opts,faces,moves,hz:60,frames:list,version:3},first}
 }
 return {record,note,settle,markers,frames,clip,live,now:()=>serial,megabytes:()=>Math.round(100*(bytes+kept)/(1024*1024))/100}
}
function unpack(clip,f){
 if(!f.pose)return f;
 const ids=[],flags=[],moves=[],coords=[],data=f.pose,scale=clip.version>2?poseScale:oldScale;
 for(let k=0;k<data.length;){
  const word=data[k++];ids.push(word>>3);flags.push(word&7);moves.push(clip.moves[data[k++]]);
  const mask=(data[k++]&65535)|(data[k++]<<16);
  for(let j=0;j<poseFields.length;j++)coords.push(mask&(1<<j)?data[k++]/scale[j]:0)
 }
 return {ids,flags,moves,coords}
}
function playbackFrame(clip,t,cache=[]){
 const n=clamp(t,0,clip.frames.length-1),i=Math.floor(n),f=clip.frames[i],b=clip.frames[i+1]||f,u=n-i;
 const decoded=frame=>{
  let item=cache.find(q=>q.frame===frame);if(item)return item.data;
  const data=unpack(clip,frame);cache.push({frame,data});if(cache.length>2)cache.shift();return data
 };
 const first=decoded(f),next=decoded(b),fields=f.pose?poseFields:legacyPose,cast=cache.cast||(cache.cast=[]);
 const players=first.ids.map((id,index)=>{
  // Reuse one object per shirt. A 22-player replay would otherwise create thousands of objects a second.
  const was=cast[index],p=was?.key===id&&was.clip===clip?was.p:{...clip.faces[id]};
  if(was?.p!==p)cast[index]={key:id,clip,p};
  p.move=first.moves[index];p.celebrate=!!(first.flags[index]&1);p.out=!!(first.flags[index]&2);p.hands=!!(first.flags[index]&4);
  for(let j=0;j<fields.length;j++){
   const k=index*fields.length+j,a=first.coords[k];let delta=next.coords[k]-a;
   if(j===2||j===16)delta=Math.atan2(Math.sin(delta),Math.cos(delta));
   // Positions glide between samples. A kick or a slide that starts between two of them is a cut.
   p[fields[j]]=a+((next.ids[index]===id&&Math.abs(delta)<(j<3?3.2:j===16?7:j<5?9:.5))?u*delta:0)
  }
  return p
 });
 const blend=(a,d)=>{
  const ball={...a};
  if(d)for(const k of ['x','y','z'])if(Math.abs(d[k]-ball[k])<5)ball[k]+=(d[k]-ball[k])*u;
  return ball
 };
 const mix=(a,z)=>Number.isFinite(a)&&Number.isFinite(z)&&Math.abs(z-a)<1?a+(z-a)*u:a;
 return {...f,wait:mix(f.wait,b.wait),time:mix(f.time,b.time),elapsed:mix(f.elapsed,b.elapsed),pitch:clip.opts.pitch||SCPitch.base,replay:true,
  net:f.net&&{...f.net,age:mix(f.net.age,b.net?.age)},
  ball:blend(f.ball,b.ball),extraBalls:f.extraBalls?.map((a,j)=>blend(a,b.extraBalls?.[j]))||[],players,teams:[0,1].map(side=>players.filter(p=>p.team===side)),
  ballTouch:players[f.last],owner:players[f.own]||null,selected:null}
}
// Archive the latest moments in a separate local database. A private browsing
// session can still use replays if storage is unavailable.
const transient=new Map();
let dbPromise,currentList=[],playing=null,archiveBusy=false;
function database(){
 if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
  const req=indexedDB.open('strike-club-video',1);
  req.onupgradeneeded=()=>{req.result.createObjectStore('catalog');req.result.createObjectStore('clips')};
  req.onsuccess=()=>resolve(req.result);req.onerror=req.onblocked=()=>reject(req.error)
 });
 return dbPromise
}
async function readDB(store,key){
 const db=await database();
 return new Promise((resolve,reject)=>{
  const r=db.transaction(store).objectStore(store).get(key);
  r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)
 })
}
function catalogEntry(clip){
 return {id:clip.id,title:clip.title,tag:clip.tag,teams:clip.opts.homeName+' v '+clip.opts.awayName}
}
async function patchArchive(key,add=[],remove=[]){
 const trash=new Set(remove),removeAll=remove===null;
 try{
  const db=await database();
  await new Promise((resolve,reject)=>{
   const tx=db.transaction(['catalog','clips'],'readwrite'),meta=tx.objectStore('catalog'),clips=tx.objectStore('clips'),request=meta.get(key);
   tx.oncomplete=()=>resolve(true);tx.onerror=tx.onabort=()=>reject(tx.error);
   request.onsuccess=()=>{
    const list=request.result||[],items=[...add.map(catalogEntry),...list.filter(q=>!removeAll&&!trash.has(q.id)&&!add.some(c=>q.id===c.id))].slice(0,18);
    for(const old of list)if(!items.some(a=>a.id===old.id))clips.delete([key,old.id]);
    for(const c of add.slice(0,18))clips.put(c,[key,c.id]);
    if(items.length)meta.put(items,key);else meta.delete(key)
   }
  });
  if(removeAll)transient.delete(key);
  else if(transient.has(key)){
   const keep=transient.get(key).filter(c=>!trash.has(c.id)&&!add.some(a=>a.id===c.id));
   if(keep.length)transient.set(key,keep);else transient.delete(key)
  }
  return true
 }catch{
  const items=[...add,...(transient.get(key)||[]).filter(c=>!removeAll&&!trash.has(c.id)&&!add.some(a=>a.id===c.id))];
  if(items.length)transient.set(key,items.slice(0,18));else transient.delete(key);
  return false
 }
}
window.removeClips=key=>patchArchive(key,[],null);
async function studio(){
 if(archiveBusy||playing)return;
 const key=window.matchSaveKey?.()||'home';archiveBusy=true;
 let rows=[],limited=false;
 try{rows=await readDB('catalog',key)||[]}catch{limited=true}
 archiveBusy=false;
 const temp=transient.get(key)||[];currentList=[...temp.map(catalogEntry),...rows.filter(r=>!temp.some(c=>c.id===r.id))];
 const items=currentList.map((item,i)=>`<div class="tacticsRow row"><button class="grow" data-go="savedReplay:${i}">${esc(item.title)} <span class="mint">${item.tag}</span><br><small>${esc(item.teams)}</small></button>${C('Play','savedReplay:'+i,'play')}${C('Remove','discardReplay:'+i,'x')}</div>`).join('');
 pop('Highlight studio','<p class="dim">'+(limited||temp.length?'Storage limited. Some clips only last for this session.':'The latest 18 saved moments stay on this device.')+'</p>'+(items||'<p>Play a match to start collecting your best goals and saves.</p>')+B('Done','close','check','primary'),'close',true)
}
async function savedReplay(i){
 if(playing||archiveBusy)return;
 const key=window.matchSaveKey?.()||'home';archiveBusy=true;
 let clip=transient.get(key)?.find(c=>c.id===currentList[i].id);
 try{clip=clip||await readDB('clips',[key,currentList[i].id])}catch{}
 archiveBusy=false;
 if(!clip?.frames?.length||![1,2,3].includes(clip.version)){toast('Could not open this highlight.');return}
 closePop();const prev=scene;scene='match';club.hidden=true;live.hidden=false;
 live.innerHTML='<canvas id="pitch" aria-label="Saved highlight"></canvas>';
 const opts={...clip.opts,quality:gameQuality()},canvas=$('#pitch');let renderer,el=canvas;
 try{
  if(gameQuality()!=='2d')renderer=new Stadium(el,opts)
 }catch{el=canvas.cloneNode();canvas.replaceWith(el)}
 if(!renderer)renderer=new FlatPitch(el,opts);
 renderer.resize();
 playReel([clip],()=>renderer,()=>el,()=>{
  renderer.dispose();live.innerHTML='';live.hidden=true;club.hidden=false;scene=prev;studio()
 })
}
function download(blob,name){
 if(!blob){toast('Could not prepare this file.');return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;
 a.textContent='Save '+name;a.target='_blank';document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function playReel(clips,renderer,source,done){
 if(playing)return;
 const layer=document.createElement('section');layer.id='film';live.append(layer);
 const canRecord=typeof MediaRecorder!=='undefined'&&typeof HTMLCanvasElement.prototype.captureStream==='function';
 layer.innerHTML=`<div class="filmTop"><div><b id="filmTitle"></b><small id="filmCaption"></small></div>${B('Done','stopReplay','check','primary')}</div>
 <div class="filmDeck"><input aria-label="Replay timeline" id="filmTime" type="range" min="0" max="1000" value="0">
 <div class="flex">${C('Play or pause','toggleReplay','pause')}
 <select aria-label="Camera angle" id="filmAngle" class="pick"><option value="normal">Broadcast</option><option value="replaySide">Pitch side</option><option value="replayNet">Behind the net</option><option value="replayHigh">High</option><option value="sideline">Sideline</option><option value="goal">Goal line</option><option value="follow">Follow ball</option></select>
 <select aria-label="Replay speed" id="filmSpeed" class="pick"><option value=".25">¼×</option><option value=".5" selected>½×</option><option value="1">1×</option><option value="2">2×</option></select>
 <label class="flex">Zoom <input id="filmZoom" aria-label="Zoom" type="range" min="75" max="165" value="100"></label>
 ${C('Save picture','snapFilm','camera')}${canRecord?B('Video','videoFilm','download','small'):''}</div></div>`;
 const time=$('#filmTime'),speed=$('#filmSpeed'),angle=$('#filmAngle'),zoom=$('#filmZoom'),toggle=layer.querySelector('[data-go="toggleReplay"]');
 const decoded=[];
 let i=0,t=0,clip,limit,paused=false,last=performance.now(),frame,recorder,dest,savedURL,stream,recording=false;
 function set(n){
  clip=clips[n];i=n;t=0;limit=clip.frames.length-1;decoded.length=0;decoded.cast=null;
  $('#filmTitle').textContent=clip.title+' '+clip.tag;
  $('#filmCaption').textContent=(n+1)+' / '+clips.length+' · '+clip.opts.homeName+' v '+clip.opts.awayName
 }
 function fit(){
  const canvas=source(),w=(canvas.width||1280)*Math.min(1,1280/Math.max(canvas.width||1280,canvas.height||720));
  dest=document.createElement('canvas');dest.width=(w>>1)*2;dest.height=Math.max(2,(Math.round(w*canvas.height/canvas.width)>>1)*2)
 }
 function copy(){
  const ctx=dest.getContext('2d');ctx.drawImage(source(),0,0,dest.width,dest.height);
  ctx.font='bold 18px sans-serif';ctx.fillStyle='#081427e8';ctx.fillRect(15,15,320,38);
  ctx.fillStyle='#d5ff48';ctx.fillText(clip.title+' '+clip.tag,26,41,296)
 }
 function draw(dt){
  const view=renderer();view.setCameraMode?.(angleFor(view,angle.value),t/Math.max(1,limit),+zoom.value/100);
  view.render(playbackFrame(clip,t,decoded),Math.max(dt,1e-4));time.value=1000*t/Math.max(1,limit)
 }
 function setPaused(value){paused=value;toggle.innerHTML=ico(paused?'play':'pause')}
 function tick(ts){
  if(!playing)return;
  if((profile.lowPower||recorder)&&ts-last<29){frame=requestAnimationFrame(tick);return}
  const dt=snapTime(clamp((ts-last)*.001,0,.14));last=ts;
  if(!paused){
   t=Math.min(limit,t+dt*(clip.hz||fps)*+speed.value);draw(dt*+speed.value);
   if(recorder)copy();
   if(t>=limit){
    if(recorder){setPaused(true);endCapture()}
    else if(i+1<clips.length)set(i+1);
    else setPaused(true)
   }
  }
  frame=requestAnimationFrame(tick)
 }
 time.oninput=()=>{t=+time.value*limit/1000;draw(0)};
 angle.onchange=zoom.oninput=()=>draw(0);
 function endCapture(){
  if(!recorder)return;
  const media=recorder;recorder=null;
  if(media.state!=='inactive')media.stop();
  stream?.getTracks().forEach(tr=>tr.stop());stream=null;
  layer.querySelector('[data-go="videoFilm"]').textContent='Video'
 }
 function video(){
  if(recorder){endCapture();return}
  if(recording)return;
  try{
   fit();stream=dest.captureStream(30);
   const type=['video/mp4','video/webm'].find(m=>MediaRecorder.isTypeSupported?.(m));
   const media=recorder=new MediaRecorder(stream,type?{mimeType:type}:undefined),chunks=[];
   let size=0;
   recording=true;
   media.ondataavailable=e=>{
    if(e.data.size){size+=e.data.size;chunks.push(e.data)}
    if(size>=40*1024*1024&&recorder===media){endCapture();toast('Video ready. Record another part to continue.')}
   };
   media.onstop=()=>{
    if(recorder===media)endCapture();
    recording=false;
    if(!chunks.length||!layer.isConnected)return;
    const mime=media.mimeType||chunks[0].type;
    if(savedURL)URL.revokeObjectURL(savedURL);
    savedURL=URL.createObjectURL(new Blob(chunks,{type:mime}));
    layer.querySelector('.saveFilm')?.remove();
    const a=document.createElement('a');a.download='StrikeClub.'+(mime.includes('mp4')?'mp4':'webm');a.href=savedURL;a.className='saveFilm btn primary';a.textContent='Save video';a.target='_blank';layer.querySelector('.filmTop').append(a)
   };
   media.onerror=()=>{endCapture();toast('Video unavailable on this device.')};
   if(t>=limit)t=0;draw(0);setPaused(false);media.start(1000);copy();layer.querySelector('[data-go="videoFilm"]').textContent='Finish'
  }catch{recording=false;endCapture();stream?.getTracks().forEach(tr=>tr.stop());stream=null;toast('This browser cannot record video. Use the camera for a picture.')}
 }
 function resize(){if(recorder)endCapture();renderer().resize();draw(0)}
 function key(e){if(e.key==='Escape')stop()}
 function visible(){if(document.hidden){setPaused(true);endCapture()}}
 function stop(){
  endCapture();decoded.length=0;dest=null;cancelAnimationFrame(frame);removeEventListener('resize',resize);removeEventListener('keydown',key);document.removeEventListener('visibilitychange',visible);
  if(savedURL)setTimeout(()=>URL.revokeObjectURL(savedURL),60000);
  playing=null;layer.remove();done()
 }
 addEventListener('resize',resize);addEventListener('keydown',key);document.addEventListener('visibilitychange',visible);
 playing={stop,video,toggle(){if(t>=limit&&paused)set(0);setPaused(!paused)},snap(){if(!recorder)fit();draw(0);copy();dest.toBlob(b=>download(b,'StrikeClub.png'))}};
 set(0);if(clips.length>1||limit>(clip.hz||fps)*15)speed.value='1';draw(0);frame=requestAnimationFrame(tick)
}
Object.assign(handlers,{
 studio,savedReplay,stopReplay:()=>playing?.stop(),toggleReplay:()=>playing?.toggle(),videoFilm:()=>playing?.video(),snapFilm:()=>playing?.snap(),
 discardReplay:i=>pop('Remove highlight?',B('Keep','studio','play')+B('Remove from this device','eraseClip:'+i,'x'),'studio'),
 async eraseClip(i){await patchArchive(window.matchSaveKey?.()||'home',[],[currentList[i].id]);studio()}
});

/* Broadcast graphics: one message board with fixed places, lower thirds, the crest wipe and the replay director. */
const glyphs={
 shoot:'<circle cx="7.2" cy="16.8" r="3.7"/><path d="M11.4 12.6 20 4M13.6 4H20v6.4M3.5 9.6 6 7.1M8.6 5.4l1.6-1.6"/>',
 pass:'<circle cx="6" cy="15.6" r="3.7"/><path d="M11.6 12.4 20.6 8.2M14.8 5.6l6.2 2.4-2.6 6.2"/>',
 through:'<circle cx="5" cy="17.4" r="2.6"/><path d="M8 15.4C12 13.4 15 10.4 19.6 6M14 5.4h6v6"/>',
 lob:'<circle cx="5" cy="17.4" r="2.6"/><path d="M6.6 13.2C8 6.6 14.6 5 18.6 14.4M20.6 9.6l-1.8 5.2-5-2"/>',
 cross:'<path d="M4 19V8.8C4 5 11.6 3.6 15.6 8.4L20 13.6M20.4 7.4v6.4H14"/>',
 sprint:'<path d="m4 6 6 6-6 6M12.4 6l6 6-6 6"/>',
 switch:'<path d="M4 9.4h14.6M15 5.4l4 4-4 4M20 14.6H5.4M9 18.6l-4-4"/>',
 skill:'<path d="M13.4 2.8 5.2 13.4h6L10 21.2l8.6-11.4h-6.2z"/>',
 tackle:'<path d="M12 3.2 5 5.8v5.4c0 4.6 3 7.7 7 9.6 4-1.9 7-5 7-9.6V5.8zM8.8 11.8l2.3 2.3 4.2-4.4"/>',
 press:'<path d="M12 3.4v4.8M12 15.8v4.8M3.4 12h4.8M15.8 12h4.8M9.6 6.2 12 8.6l2.4-2.4M9.6 17.8 12 15.4l2.4 2.4M6.2 9.6 8.6 12l-2.4 2.4M17.8 9.6 15.4 12l2.4 2.4"/>',
 ball:'<circle cx="12" cy="12" r="8.4"/><path d="m12 8.4 3.5 2.5-1.3 4.1H9.8l-1.3-4.1zM12 8.4V3.8M15.5 10.9l4.3-1.5M14.2 15l2.7 3.6M9.8 15l-2.7 3.6M8.5 10.9 4.2 9.4"/>',
 call:'<path d="M12 20.4v-6.2M8 14.4 6.6 8.6M16 14.4l1.4-5.8M12 3.2v2.4M4.6 5.4l1.6 1.8M19.4 5.4l-1.6 1.8"/><circle cx="12" cy="10.2" r="2.6"/>',
 run:'<path d="M3.6 18.4c4.6 0 4.2-9 9-9H19M15.4 5.6l4.2 3.8-4.2 3.8"/><path d="M3.6 6.4h3M3.6 10.4h1.6"/>',
 glove:'<path d="M7.2 20.6v-5L4.6 11.8c-.9-1.5.9-2.8 2.1-1.5l1.5 1.7V5.4c0-1.8 2.5-1.8 2.5 0V4.2c0-1.8 2.6-1.8 2.6 0v1.2c0-1.7 2.5-1.7 2.5 0v2c0-1.6 2.4-1.6 2.4 0v7.4l-1.7 3v2.8z"/>',
 lock:'<rect x="5.4" y="10.8" width="13.2" height="9.4" rx="2"/><path d="M8.4 10.8V7.6a3.6 3.6 0 0 1 7.2 0v3.2"/>',
 chip:'<circle cx="5.4" cy="18" r="2.6"/><path d="M7 14.4C8.4 5 16.4 4.4 19 13.4M20.8 8.6 19 13.8l-4.8-2.4"/>',
 moves:'<path d="M5 6.4h14M5 12h9M5 17.6h5"/><path d="m17.6 13.4 1.2 2.6 2.8.3-2.1 1.9.6 2.8-2.5-1.4-2.5 1.4.6-2.8-2.1-1.9 2.8-.3z"/>'
};
const glyph=name=>'<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(glyphs[name]||glyphs.ball)+'</svg>';
const luma=c=>/^#[0-9a-f]{6}$/i.test(c||'')?[.299,.587,.114].reduce((n,k,i)=>n+k*parseInt(c.slice(1+i*2,3+i*2),16),0):128;
// A kit colour that reads on the dark overlay. Navy and black shirts use their second colour.
function tint(kit){
 for(const c of [kit?.primary,kit?.secondary])if(luma(c)>74)return c;
 return '#9fb9d3'
}
const inkOn=c=>luma(c)>140?'#07131f':'#ffffff';
// Opponents are drawn from the same player pool under new ids, so look the portrait up by the traits they share.
function portrait(p){
 let id=p?.id;
 if(!(id>=0&&id<=150)){
  const twin=typeof pool!=='undefined'&&p&&pool.find(q=>q.town===p.town&&q.nation===p.nation&&q.skin===p.skin&&q.height===p.height&&q.trait===p.trait&&q.foot===p.foot);
  id=twin?.id
 }
 return Number.isInteger(id)&&typeof face==='function'?face(id):'<span class="face shirtFace">'+(p?.num??'')+'</span>'
}
// One message per place. A more important line replaces the current one, a lesser one waits its turn or expires.
function messageBoard(places){
 const slots={};
 for(const [name,el] of Object.entries(places))slots[name]={el,now:null,left:0,wait:[]};
 function put(s,msg){
  s.now=msg;s.left=msg?msg.time:0;
  if(!msg){s.el.classList.remove('show');return}
  s.el.className=(msg.cls||'')+' show';s.el.innerHTML=msg.html;msg.enter?.(s.el)
 }
 return {
  say(place,html,{time=1.2,pri=1,cls='',key=html,hold=1.6,enter}={}){
   const s=slots[place];if(!s||!html)return;
   const msg={html,time,pri,cls,key,enter,expires:hold};
   if(s.now?.key===key){s.left=Math.max(s.left,time);return}
   if(!s.now||pri>=s.now.pri){
    if(s.now&&s.now.pri===pri&&s.left>.7&&pri>1)s.wait.push({...s.now,time:s.left,expires:hold});
    put(s,msg)
   }else if(!s.wait.some(w=>w.key===key))s.wait.push(msg)
  },
  // A standing line, such as a set piece, has no timer. Anything important may cover it.
  clear(place,key){
   const s=slots[place];if(!s)return;
   if(key){s.wait=s.wait.filter(w=>w.key!==key);if(s.now?.key!==key)return}else s.wait=[];
   put(s,null)
  },
  tick(dt){
   for(const s of Object.values(slots)){
    if(s.now&&(s.left-=dt)<=0)put(s,null);
    for(const w of s.wait)w.expires-=dt;
    if(s.wait.length)s.wait=s.wait.filter(w=>w.expires>0);
    if(!s.now&&s.wait.length){const next=s.wait.sort((a,b)=>b.pri-a.pri).shift();put(s,next)}
   }
  },
  busy:place=>!!slots[place]?.now,
  showing:place=>slots[place]?.now?.key
 }
}
const lowerThird=({cls='',kit,who,tagline,name,detail='',end=''})=>{
 const c=tint(kit);
 return `<div class="lowerCard ${cls}" style="--kit:${c};--onKit:${inkOn(c)}">${who?'<div class="lowerFace">'+portrait(who)+(who.num!=null?'<i>'+who.num+'</i>':'')+'</div>':''}
  <div class="lowerText"><span>${tagline}</span><b>${name}</b>${detail?'<small>'+detail+'</small>':''}</div>${end}</div>`
};
// A sheet in the club's colours crosses the screen with its crest. The picture changes underneath at the halfway point.
function crestWipe(host,kit,away){
 const layer=document.createElement('div');layer.className='crestWipe';layer.setAttribute('aria-hidden','true');layer.style.setProperty('--kit',tint(kit));
 layer.innerHTML=`<i></i><div>${badge(kit,170,away)}</div>`;
 host.append(layer);
 const [sheet,crest]=layer.children;let p=0;
 function paint(){
  // Quick in, a held breath with the crest in the middle, quick out.
  const u=2*p-1,x=Math.sign(u)*Math.pow(Math.abs(u),2.1);
  sheet.style.transform='translate3d('+(x*84)+'%,0,0) skewX(-14deg)';
  const pop=clamp((p-.2)/.2,0,1),out=clamp((p-.68)/.16,0,1),back=1+1.7*Math.pow(pop-1,3)+.7*Math.pow(pop-1,2);
  crest.style.opacity=Math.min(pop*2,1)*(1-out);crest.style.transform='translate(-50%,-50%) translateX('+(u*5+out*26)+'vw) scale('+(.5+.5*back+out*.2)+')'
 }
 paint();
 return {
  step(dt,rate=1){p=Math.min(1,p+dt*rate/.84);paint();return p},
  get at(){return p},
  remove(){layer.remove()}
 }
}
const angleNames={replaySide:'Pitch side',replayNet:'Behind the net',replayHigh:'High camera',goal:'Goal line',sideline:'Sideline',follow:'Follow cam',normal:'Main camera'};
const angleBackup={replaySide:'sideline',replayNet:'goal',replayHigh:'follow'};
// The new angles arrive with the newer stadium. An older or flat renderer gets its closest match.
// Slow motion passes the renderer less time than really went by. Without this its frame counter would think
// the device had become faster and raise the resolution.
const restCounter=view=>{if(view&&'frames' in view&&'slow' in view)view.frames=view.slow=0};
const angleFor=(view,mode)=>angleBackup[mode]&&!view?.replayAngles&&typeof view?.setHud!=='function'?angleBackup[mode]:mode;
/* One cut: footage from "from" to "to" (seconds in the clip) with slow motion around the moments that matter.
   "beats" are [time, speed, half-width]. The whole cut is then scaled to last "length" seconds. */
function cutPlan({clip,from,to,mode,beats=[],base=1,length=3,zoom=1}){
 const last=(clip.frames.length-1)/clip.hz;from=clamp(from,0,Math.max(0,last-.2));to=clamp(to,from+.15,last);
 const speed=t=>{
  let v=base;
  for(const [at,slow,wide] of beats){
   const d=Math.abs(t-at)/wide;if(d>=1.8)continue;
   const u=d<=1?1:1-(d-1)/.8,s=u*u*(3-2*u);v=Math.min(v,base+(slow-base)*s)
  }
  return v
 };
 let total=0;const n=60,step=(to-from)/n;
 for(let i=0;i<n;i++)total+=step/speed(from+(i+.5)*step);
 const fit=clamp(total/length,.55,1.9);
 return {clip,from,to,mode,zoom,hits:beats.map(b=>b[0]),speed:t=>speed(t)*fit,length:total/fit}
}
/* Plays a list of cuts on the live renderer. The match loop drives it, so pausing the match pauses the replay. */
function director({host,view,cuts,wipeKit,wipeAway=0,onScreen,onCut,finish,calm=false,label='Replay'}){
 const cache=[];let i=-1,t=0,wipe=null,leaving=false,done=false,shown=false,clock=0;
 const board=document.createElement('div');board.id='reel';
 board.innerHTML=`<div class="reelBug"><i></i><b>${label}</b><span></span></div><div class="reelBase"></div><div class="reelSkip">Tap to skip</div>`;
 board.hidden=true;host.append(board);
 const angle=board.querySelector('.reelBug span'),base=board.querySelector('.reelBase');
 const swipe=()=>{wipe=calm?null:crestWipe(host,wipeKit,wipeAway);if(wipe)sfx('wipe')};
 function cut(n){
  i=n;const c=cuts[i];t=c.from;cache.length=0;cache.cast=null;
  if(!shown){shown=true;window.scReplay=true;board.hidden=false;onScreen?.()}
  angle.textContent=angleNames[angleFor(view(),c.mode)]||'';
  if(c.html!==undefined&&base.dataset.key!==String(c.key??n)){base.dataset.key=c.key??n;base.innerHTML=c.html}
  onCut?.(c,board);board.classList.remove('cutIn');void board.offsetWidth;board.classList.add('cutIn')
 }
 function end(){if(done)return;done=true;window.scReplay=false;board.remove();finish()}
 swipe();if(!wipe)cut(0);
 return {
  get done(){return done},get playing(){return shown&&!done},
  skip(){if(done||leaving)return;leaving=true;if(calm||!shown){wipe?.remove();wipe=null;end();return}if(!wipe||wipe.at>.5){wipe?.remove();swipe()}wipe.quick=true},
  resize(){if(shown&&!done)this.paint(0)},
  paint(dt){
   const c=cuts[i],v=view();if(!c)return;
   // A tall screen cuts the sides off, so step back until the shooter and the ball both fit.
   v.setCameraMode?.(angleFor(v,c.mode),clamp((t-c.from)/Math.max(.1,c.to-c.from),0,1),c.zoom*(host.clientWidth<host.clientHeight?.7:1));
   v.render(playbackFrame(c.clip,t*c.clip.hz,cache),Math.max(1e-4,dt));restCounter(v)
  },
  // Returns true while the replay owns the picture.
  tick(dt){
   clock+=dt;
   if(wipe){
    const before=wipe.at,after=wipe.step(dt,wipe.quick?1.45:1);
    if(before<.5&&after>=.5){if(leaving)end();else if(shown)cut(i+1);else cut(0)}
    if(after>=1){wipe.remove();wipe=null}
   }
   if(done)return !!wipe;
   if(!shown)return true;
   const c=cuts[i];
   if(t<c.to){const v=c.speed(t),was=t;t=Math.min(c.to,t+dt*v);if(!calm&&i<1&&c.hits?.length&&was<c.hits[0]&&t>=c.hits[0])sfx('impact');this.paint(dt*v)}
   else if(!wipe&&!leaving){
    // Angles of one moment cut straight. A new moment in a highlight reel gets a wipe.
    if(i+1<cuts.length&&(calm||cuts[i+1].join)){cut(i+1);this.paint(1e-4)}
    else if(i+1<cuts.length)swipe();
    else{leaving=true;if(calm)end();else swipe()}
   }
   return true
  },
  drop(){done=true;window.scReplay=false;wipe?.remove();wipe=null;board.remove()}
 }
}
// How a goal is best shown depends on how it was scored.
function goalAngles(info,turn){
 if(info.aerial)return ['replaySide','replayNet'];
 if(info.metres>=19)return turn%2?['replayNet','replaySide']:['replaySide','replayNet'];
 if(info.assisted)return ['replayHigh',turn%2?'replayNet':'replaySide'];
 if(info.metres<8.5)return ['replayNet','replaySide'];
 return [['replaySide','replayNet'],['replayHigh','replayNet'],['replayNet','replaySide']][turn%3]
}
function startMatch(isCup,lesson=null,net=null){
 if(contest)contest.stop();
 const cfg=net?.cfg||lesson?.cfg||(window.matchConfig||matchConfig)(isCup),{kits,venue,difficulty,homeName,awayName}=cfg;
 const local=net?.team??0,sharedDevice=cfg.duel&&!net;
 closePop();scene='match';club.hidden=true;live.hidden=false;
 let c=getSettings(),wide=profile.wide,stopping=false;
 const kickoffTeam=cfg.kickoffTeam??(cfg.intro&&!cfg.resume?Math.floor(Math.random()*2):0);
 const m=new SoccerMatch({...cfg,kickoffTeam,state:cfg.resume?.engineState,assists:net?undefined:c,onEvent:event});
 const pitch=SCPitch.of(m),{L,W,cx,cy}=pitch;
 // Both renderers follow and mark "selected". Give each device its local view
 // while the simulation keeps home and away in their original slots.
 const field=net?Object.create(m,{
  selected:{get:()=>local?m.selected2:m.selected},selected2:{value:null},
  locked:{get:()=>local?m.locked2:m.locked}
 }):m;
 const calm=!!(profile.lessMotion||cfg.reducedMotion||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
 const option=k=>profile[k]!==false;
 // Slow motion and replays need the clock to themselves, so linked games never use them.
 const cinematic=()=>!net&&!calm&&option('cinematic'),autoReplay=()=>!net&&!lesson&&option('autoReplay');
 const colors=kits.map(tint);
 const actionButton=(key,a,ic,label)=>`<button class="action" id="${key}" data-pad="${key}" data-input="${a}" aria-label="${label}">${key==='major'?`<svg id="charge" viewBox="0 0 120 120" aria-hidden="true"><circle class="chTrack" r="54" cx="60" cy="60"/><circle class="chSweet" r="54" cx="60" cy="60" pathLength="100"/><circle class="chOver" r="54" cx="60" cy="60" pathLength="100"/><circle class="chFill" r="54" cx="60" cy="60" pathLength="100"/></svg>`:''}${glyph(ic)}<span>${label}</span><div class="petals"><b></b><b></b><b></b><b></b></div></button>`;
 const bugSide=t=>`<div class="bugTeam ${t?'away':'home'}" style="--kit:${colors[t]}"><i></i>${badge(kits[t],26,t)}<b>${initials(t?awayName:homeName)}</b></div>`;
 live.innerHTML=`<canvas id="pitch" aria-label="Soccer match"></canvas>
 <section id="playHUD"><canvas id="guides"></canvas>
 <div class="playTop">
  <div class="bugColumn"><div class="score">${bugSide(0)}<div class="goals"><b>${m.score[0]}</b><b>${m.score[1]}</b></div>${bugSide(1)}<div class="bugClock"><time></time><small id="period"></small></div><div id="addedBoard" hidden></div></div>
   <div id="playsel"><b class="shirtNo" style="--kit:${colors[local]};--onKit:${inkOn(colors[local])}"></b><span></span><div class="energy"><i></i></div>${net?'<strong class="netSide">'+(local?'← Away':'Home →')+'</strong>':''}</div>
   <div id="coachTip"></div></div>
  <div class="flashSlot"><div id="matchTip" aria-live="polite" role="status"></div></div>
  <div class="tools"><span id="moreMoves">${net?'':C('Choose an action','moveBook','star')}</span>${net?'':C('Team tactics','touchTactics','users')}${C('Change camera','camera','camera')}${C('Pause game','pause','pause')}<div id="awaySel" hidden></div></div>
 </div>
 <div class="lowerSlot"><div id="lowerThird" role="status"></div></div>
 <div id="inplay"><div id="stick" data-pad="stick" role="group" aria-label="Move"><div id="knob"></div></div>
 <canvas id="map" aria-label="Tap your players to switch" width="360" height="${Math.round(16+340*W/L)}" style="aspect-ratio:360/${Math.round(16+340*W/L)}"></canvas>
 <div id="controls">${actionButton('change','switch','switch','Switch')}${actionButton('special','skill','skill','Skill')}${actionButton('major','shoot','shoot','Shoot')}${actionButton('minor','pass','pass','Pass')}${actionButton('sprint','sprint','sprint','Sprint')}</div></div></section>`;
 let canvas=$('#pitch'),view,paused=false,finished=false,now=performance.now(),frameID;
 const io=net?null:reader(),tape=net?null:track(cfg,pitch,io),pace=pacer(),tween=tweener();
 let intro=null,warned=false,shots=cfg.resume?.shots||[],momentum=cfg.resume?.momentum||[],subbed=cfg.resume?.subbed||[];
 let ticker=0,notes=cfg.resume?.notes||[],result,mode='';
 const root=$('#playHUD'),map=$('#map'),mg=map.getContext('2d'),score=$('.score'),goalsBox=$('.goals'),time=$('.score time'),selected=$('#playsel'),energy=$('#playsel .energy i');
 const stick=$('#stick'),knob=$('#knob'),major=$('#major'),minor=$('#minor'),special=$('#special'),charge=$('#charge'),bar=$('.chFill'),hud=$('#inplay'),guides=$('#guides'),g=guides.getContext('2d');
 const board=messageBoard({top:$('#matchTip'),lower:$('#lowerThird')});
 let finger=null,held={},pressed={},x=0,y=0,trail=[],padAxes=[{},{}],coachAt=0;
 let penaltyUntil=-1,celebratingKeeper,celebrationTime=0;
 const bindings=[];
 function on(el,k,f){el.addEventListener(k,f,{passive:false});bindings.push(()=>el.removeEventListener(k,f))}
 function reset(){
  x=y=0;pressed={};held={};finger=null;padAxes=[{},{}];major.classList.remove('charging');knob.style.transform='';stick.style.transform='';stick.classList.remove('held');
  for(const el of live.querySelectorAll('.action')){el.classList.remove('held');delete el.dataset.gesture}
 }
 // Lessons and older screens call this with plain text. Everything lands on the message board.
 function show(text,seconds=1.15,style='',pri=2){board.say('top',text,{time:seconds,pri,cls:style})}
 // Captions for the commentator use the same place and give way to anything about the match.
 const caption=text=>{if(text&&!reel)board.say('top',esc(text),{time:1.5,pri:0,cls:'caption',hold:.5})};
 const captions=new MutationObserver(list=>{
  for(const change of list)for(const el of change.addedNodes)if(el.classList?.contains('voice-line')){caption(el.textContent);captions.observe(el,{childList:true,characterData:true,subtree:true})}
  if(list.some(q=>q.target.classList?.contains('voice-line')))caption(list.at(-1).target.textContent)
 });
 captions.observe(root,{childList:true});window.scCaption=caption;
 const teamName=t=>esc(t?awayName:homeName);
 const minute=t=>clock(t);
 /* Feel. A strike, a save or the winning goal can hold the picture for a few hundredths of a second and then run
    briefly in slow motion. "beat" never stacks, and ordinary play is never touched. */
 let holdFor=0,slowFor=0,slowRate=1,nextBeat=0;
 function beat(hold,seconds=0,rate=.45,wait=5){
  if(!cinematic()||m.elapsed<nextBeat)return;
  nextBeat=m.elapsed+wait;holdFor=hold;slowFor=seconds;slowRate=rate
 }
 function tempo(dt){
  if(holdFor>0){holdFor-=dt;return .04}
  if(slowFor>0){slowFor-=dt;const u=clamp(slowFor/.3,0,1);return slowRate+(1-slowRate)*(1-u*u*(3-2*u))}
  return 1
 }
 const shake=v=>{if(cinematic())view?.shake?.(v)};
 function rumble(team,strong,weak,ms){
  const seat=seats[team];if(!seat||!option('rumble'))return;
  try{(navigator.getGamepads()[seat.index]||seat.p).vibrationActuator?.playEffect?.('dual-rumble',{duration:ms,strongMagnitude:strong,weakMagnitude:weak})?.catch?.(()=>{})}catch{}
 }
 const goalX=t=>t?0:L,toGoal=(p,t=p.team)=>Math.hypot(goalX(t)-p.x,cy-p.y);
 const leftToPlay=()=>m.duration-m.time;
 let strike=null,boot=null,touch=null,moment=null,replays=0,lastReplay=-99,reel=null,goalInfo=null,extraNotes=0,scoredAt=-9,missedAt=-9,showing=false;
 function event(type,d={}){
  if(stopping||!d)return;
  if(net&&!local)net.event(type,d);
  if(lesson)lesson.event?.(type,d,m);
  else window.commentate?.(type,local&&type==='goal'?{...d,team:1-d.team}:d);
  const mine=d.team===local,p=d.player;
  let marker;
  if(['goal','save','post'].includes(type))marker=tape?.note(type,d,m,{kph:strike&&m.elapsed-strike.at<4?strike.kph:0});
  switch(type){
   case 'shot':
    shots.push({team:d.team,id:p?.id,x:m.ball.x,y:m.ball.y,t:m.time});
    strike={team:d.team,player:p,kind:d.kind,power:d.power,at:m.elapsed,tick:tape?.now()||0,metres:p?toGoal(p):0,kph:0};
    // Headers and volleys leave the foot in the same instant, so their contact arrives first.
    if(boot&&boot.player===p&&m.elapsed-boot.at<.03)strike.kph=boot.kph;
    if(d.kind==='power')teach('power',9);if(d.kind==='finesse')teach('curl',9);
    break;
   case 'contact':
    sfx(d.type==='pass'?'pass':['header','divingHeader'].includes(d.kind)?'header':'kick');
    if(d.type==='shot'){
     boot={player:p,at:m.elapsed,kph:Math.round(d.speed*3.6)};
     if(strike&&strike.player===p&&m.elapsed-strike.at<.6){strike.kph=Math.round(d.speed*3.6);strike.tick=tape?.now()||0;strike.at=m.elapsed}
     if(d.speed>28)sfx('hit');
     const range=p?toGoal(p):99,big=d.speed>25&&range<pitch.box.d+5;
     if(big){shake(clamp((d.speed-20)/26,.15,.5));beat(.045,.34,.42,7)}
     else if(d.speed>27)shake(.22);
     if(p)rumble(p.team,clamp(d.speed/36,.25,1),.5,120)
    }
    break;
   case 'overhit':if(mine)board.say('top','Too much power<small>Let go in the lime zone</small>',{time:1.5,pri:3,cls:'warn'});break;
   case 'near':
    if(strike&&strike.team===d.team){
     if(mine)missedAt=m.elapsed;
     const gap=Number.isFinite(d.dist)?d.dist<.1?'by a whisker':'by '+d.dist.toFixed(1)+' m':'';
     board.say('top',(d.side==='over'?'Just over':'Just wide')+(gap?'<small>'+gap+(strike.kph?' · '+strike.kph+' km/h':'')+'</small>':''),{time:1.6,pri:3});
     moment={type:'near',tick:tape?.now()||0,at:m.elapsed,rank:clamp(1-(d.dist??1),0,.7),player:p,team:d.team}
    }
    break;
   case 'completed':
    if(p&&p===field.selected&&!lesson)touch={p,at:m.elapsed,long:d.from&&Math.hypot(d.from.x-p.x,d.from.y-p.y)>16?d.from:null,tight:m.teams[1-p.team].some(q=>!q.out&&Math.hypot(q.x-p.x,q.y-p.y)<1.9)};
    break;
   case 'card':{
    sfx('boo');
    const red=d.color==='red';
    board.say('lower',lowerThird({cls:'cardCard',kit:kits[d.team],who:p,tagline:red?'Red card':'Yellow card',name:esc(p?.name||''),detail:teamName(d.team),end:'<i class="refCard '+(red?'red':'')+'"></i>'}),{time:2.6,pri:4});break
   }
   case 'offside':case 'foul':sfx('whistle');show(type==='offside'?'Offside':'Foul'+(d.victim?'<small>on '+esc(short(d.victim))+'</small>':''),1.4);break;
   case 'advantage':show('Advantage · Play on');break;
   case 'slide':sfx('slide');break;
   case 'block':sfx('hit');if(d.deflected)board.say('top','Deflected!',{time:.8,pri:1});else if(!mine&&strike&&strike.team===local&&m.elapsed-strike.at<1.5)board.say('top','Blocked',{time:.8,pri:1});break;
   case 'halftime':sfx('whistle');break;
   case 'extraTime':sfx('whistle');show('Extra time<small>'+esc(d.seconds)+' seconds</small>',2.1,'',4);break;
   case 'stoppage':{
    const led=$('#addedBoard');led.hidden=false;led.textContent='+'+clock(d.seconds);
    show('Added time<small>'+esc(d.seconds)+' seconds</small>',1.9,'',3);break
   }
   case 'skill':if(d.signature||d.kind==='signature')show(esc(p?.trait||'Signature move'));break;
   case 'substitute':
    if(d.out)subbed.push({...d.out});
    board.say('lower',lowerThird({cls:'subCard',kit:kits[d.team??p?.team??0],who:p,tagline:'Substitution',name:'<em class="subIn">▲</em> '+esc(p?.name||''),detail:d.out?'<em class="subOut">▼</em> '+esc(d.out.name):teamName(d.team)}),{time:2.6,pri:3});break;
   case 'goal':{
    const lastShot=shots.at(-1);
    if(lastShot&&lastShot.team===d.team&&m.time-lastShot.t<4)lastShot.goal=true;
    sfx('net');sfx('goal');reset();penaltyUntil=-1;
    const who=p?p.name:'';
    notes.push({team:d.team,who,time:clock(m.time),own:d.ownGoal,assist:d.assist?.name});
    const own=strike&&strike.team===d.team&&m.elapsed-strike.at<5?strike:null;
    goalInfo={team:d.team,player:p,own:d.ownGoal,assist:d.assist,tick:tape?.now()||0,shot:d.ownGoal?0:own?.tick||0,kph:d.ownGoal?0:own?.kph||0,metres:own?.metres||0,aerial:['header','divingHeader','volley','bicycle','scissor'].includes(own?.kind),assisted:!!d.assist,kind:own?.kind};
    if(marker){marker.kph=goalInfo.kph;marker.metres=goalInfo.metres}
    moment=null;scoredAt=m.elapsed;
    const winner=leftToPlay()<20&&m.score[d.team]===m.score[1-d.team]+1;
    shake(winner?.8:.55);
    if(winner){nextBeat=0;beat(.06,.85,.3,1)}
    rumble(local,mine?1:.35,1,mine?420:160);
    board.clear('top');goalBanner(d);
    score.classList.remove('scored');void score.offsetWidth;score.classList.add('scored');score.style.setProperty('--flash',colors[d.team]);
    break
   }
   case 'restart':{
    sfx('whistle');penaltyUntil=d.kind==='Penalty'?m.time+2.1:-1;
    const shot=m.shotMap?.at(-1);
    if(profile.hints&&shot&&shot.team===local&&shot.result==='miss'&&m.time-shot.time<3.3&&d.kind==='Goal kick'){
     const info=placement(shot);
     if(m.elapsed-missedAt<3)board.say('top',esc(info.tip),{time:1.9,pri:2,cls:'shotHint',hold:2.4});
     else if(info.type!=='aim')board.say('top',esc(info.where)+'<small>'+esc(info.tip)+'</small>',{time:2.35,pri:3,cls:'shotHint'});
     else show('Goal kick<small>Try getting closer</small>',1.4)
    }else if(!m.manualRestarts)board.say('top',esc(d.kind)+'<small>'+teamName(d.team)+'</small>',{time:1.05,pri:1,hold:.8});
    if(moment&&m.elapsed-moment.at<3.6&&d.kind!=='Penalty')considerReplay();
    moment=null;break
   }
   case 'call':sfx('call');if(!net||mine)board.say('top',d.queued?'Pass requested':esc(d.text||'Here!'),{time:.5,pri:0,hold:.1});break;
   case 'save':{
    sfx(d.kind==='catch'?'catch':'save');
    const late=leftToPlay()<18&&Math.abs(m.score[0]-m.score[1])<2,range=strike?strike.metres:30;
    const rank=(d.kind==='tip'?.75:d.kind==='catch'?.1:.3)+clamp(((strike?.kph||0)-70)/90,0,.35)+(range<10?.25:0)+(late?.3:0);
    moment={type:'save',tick:tape?.now()||0,at:m.elapsed,rank,player:p,team:d.team};
    if(d.kind==='tip'||late&&strike)beat(.05,.5,.36,8);
    if(p)rumble(p.team,.5,.3,120);
    if(m.time<=penaltyUntil&&p){
     celebratingKeeper=p;celebrationTime=m.elapsed;penaltyUntil=-1;
     show('Penalty saved!',1.6,'',4)
    }else show((d.kind==='tip'?'Fingertip save!':'Saved!')+(!mine&&profile.hints?'<small>Aim away from the keeper</small>':'<small>'+esc(p?.name||'')+'</small>'),1.2);
    break
   }
   case 'post':
    sfx(d.bar?'wood':'post');shake(.5);beat(.06,.3,.45,6);rumble(p?.team??local,.8,.8,160);
    moment={type:'post',tick:tape?.now()||0,at:m.elapsed,rank:.85,player:p,team:d.team};
    show(d.bar?'Off the crossbar!':'Off the post!',1.1,'',3);break;
   case 'tackle':sfx('tackle');if(p)rumble(p.team,.35,.2,70);break;
   case 'kickoff':sfx('whistle');trail=[];moment=null;board?.clear('lower','goal');break;
   case 'end':sfx('end');break;
  }
 }
 // A word on the first touch, a moment after the ball arrives. Ordinary control says nothing.
 function judgeTouch(){
  const t=touch;touch=null;if(!t||!profile.hints||m.phase!=='play'||t.p!==field.selected)return;
  if(m.owner===t.p){if(t.tight)board.say('top','Great touch',{time:.8,pri:1,hold:.2});else if(t.long)board.say('top','Great ball, '+esc(short(t.long)),{time:.9,pri:1,hold:.2})}
  else if(!m.owner&&Math.hypot(m.ball.x-t.p.x,m.ball.y-t.p.y)>.7)board.say('top','Heavy touch',{time:.8,pri:1,hold:.2})
 }
 // The scorer's name goes in the lower third, below the celebration.
 function goalBanner(d){
  const p=d.player,hat=p?.goals===3&&!d.ownGoal,late=leftToPlay()<10&&m.score[d.team]>m.score[1-d.team];
  const head=d.ownGoal?'Own goal':hat?'Hat trick':late?'Late winner':d.team!==local&&!cfg.duel&&!cfg.manager?'They score':'Goal';
  board.say('lower',lowerThird({cls:'goalCard',kit:kits[d.ownGoal&&p?p.team:d.team],who:p,tagline:head,name:esc(p?.name||teamName(d.team)),
   detail:'<b>'+minute(m.time)+'</b>'+(d.ownGoal?' · '+teamName(p?.team??1-d.team):d.assist?' · Assist '+esc(d.assist.name):' · '+teamName(d.team)),
   end:'<div class="lowerScore"><span>'+initials(homeName)+'</span><b>'+m.score[0]+'–'+m.score[1]+'</b><span>'+initials(awayName)+'</span></div>'}),{time:9,pri:6,key:'goal'})
 }
 /* Replays. The clock and the engine stand still while the director shows recorded footage on the same renderer. */
 const cutHTML=(p,team,tagline,detail,kph,metres)=>lowerThird({cls:'replayCard',kit:kits[p?.team??team],who:p,tagline,name:esc(p?.name||teamName(team)),detail,
  end:(kph?'<div class="lowerStat"><b data-count="'+kph+'">'+kph+'</b><small>km/h</small></div>':'')+(metres>1?'<div class="lowerStat"><b data-count="'+Math.round(metres)+'">'+Math.round(metres)+'</b><small>meters</small></div>':'')});
 function openReel(cuts,{label='Replay',after}={}){
  if(reel||!cuts.length)return false;
  reset();board.clear('top');board.clear('lower');
  const zoom=c.zoom/100;
  reel=director({host:live,view:()=>view,cuts,label,calm,wipeKit:kits[cuts[0].team||0],wipeAway:cuts[0].team||0,
   onScreen(){root.classList.add('replaying')},
   onCut(cutNow,layer){countUp(layer)},
   finish(){
    root.classList.remove('replaying');view.setCameraMode?.('normal',0,zoom);
    lastReplay=m.elapsed;pace.reset();tween.reset();after?.()
   }});
  return true
 }
 function countUp(layer){
  if(calm)return;
  layer.querySelectorAll('[data-count]').forEach(el=>{
   if(el.dataset.done)return;el.dataset.done=1;
   const total=+el.dataset.count;let n=0;el.textContent=0;
   const id=setInterval(()=>{n++;el.textContent=Math.round(total*(1-Math.pow(1-n/16,3)));if(n>=16||!el.isConnected){el.textContent=total;clearInterval(id)}},34)
  })
 }
 function goalReplay(){
  const info=goalInfo;goalInfo=null;if(!info)return false;
  tape.settle();
  const hit=info.shot&&info.tick-info.shot<330?info.shot:info.tick-70,flight=(info.tick-hit)/60;
  const lead=info.assisted?2.3:1.7,{clip,first}=tape.live(Math.max(hit-lead*60,info.tick-480),info.tick+75);
  if(clip.frames.length<50)return false;
  const at=n=>(n-first)/60,kick=at(hit),line=at(info.tick),[a,b]=goalAngles(info,replays++);
  if(!info.kph&&info.shot)info.kph=Math.round(3.6*Math.max(0,...clip.frames.slice(Math.max(0,hit-first),info.tick-first).map(f=>Math.hypot(f.ball.vx||0,f.ball.vy||0,f.ball.vz||0))));
  const html=cutHTML(info.player,info.team,info.own?'Own goal':info.kind==='power'?'Power shot':info.kind==='chip'?'Chip':info.kind==='finesse'?'Curling finish':info.aerial?'Aerial finish':'Goal',info.own?teamName(info.player?.team??1-info.team):info.assist?'Assist '+esc(info.assist.name):teamName(info.team),info.own?0:info.kph,info.own?0:info.metres);
  const wide=['replayHigh','follow'].includes(a);
  const cuts=[{...cutPlan({clip,from:Math.max(0,kick-(wide?lead:1.05)),to:line+.42,mode:a,base:1.05,beats:[[kick,.3,.16],[line,.34,.12]],length:calm?2.6:2.9}),team:info.team,html,key:'goal'}];
  if(!calm)cuts.push({...cutPlan({clip,from:Math.max(kick-.34,line-1.5),to:line+.75,mode:b,base:.62,beats:[[kick,.26,.12],[line,.24,.2]],length:2.3}),team:info.team,html,key:'goal',join:true});
  return openReel(cuts)
 }
 // A great save or a shot off the frame earns a replay when the ball next goes dead, but not every time.
 function considerReplay(){
  const q=moment;
  if(!autoReplay()||reel||replays>40||m.elapsed-lastReplay<28||extraNotes>=3||Math.random()>q.rank*(window.scReplayOdds??.8))return;
  extraNotes++;pendingReplay=q
 }
 let pendingReplay=null;
 function momentReplay(q){
  const {clip,first}=tape.live(q.tick-150,q.tick+55);if(clip.frames.length<60)return false;
  const at=(q.tick-first)/60,kick=strike&&q.tick-strike.tick<150?(strike.tick-first)/60:at-.7;
  const words={save:['Great save',teamName(q.team)],post:['Off the woodwork',teamName(q.team)],near:['So close',teamName(q.team)]}[q.type];
  const html=cutHTML(q.player,q.team,words[0],words[1],strike?.kph||0,strike?.metres||0);
  return openReel([{...cutPlan({clip,from:Math.max(0,kick-.7),to:at+.7,mode:q.type==='save'?(q.rank>.7?'replayNet':'replaySide'):'replayNet',base:1,beats:[[kick,.4,.12],[at,.26,.2]],length:2.9}),team:q.team,html}])
 }
 // The best moments of the match with a crest wipe between them.
 function montage(label,after){
  if(!tape?.markers.length||playing||reel)return false;
  tape.settle();
  const worth={goal:3,post:1.6,save:1};
  const picks=tape.markers.map((q,i)=>({q,i})).sort((a,b)=>worth[b.q.type]-worth[a.q.type]||b.i-a.i).slice(0,6).sort((a,b)=>a.i-b.i);
  const modes=['replaySide','replayNet','replayHigh'];
  const cuts=picks.map(({q,i},n)=>{
   const clip=tape.clip(i);if(clip.frames.length<12)return null;
   const player=m.players.concat(subbed).find(p=>p.name===q.who&&p.team===q.team)||m.players.find(p=>p.name===q.who);
   const html=cutHTML(player,q.team,q.type==='goal'?q.title.split(' · ')[0]:q.type==='save'?'Great save':'Off the woodwork',q.tag+' · '+teamName(q.team),q.kph||0,q.metres||0);
   return {...cutPlan({clip,from:clip.mark-1.5,to:clip.mark+(q.type==='goal'?.8:.6),mode:modes[n%3],base:1,beats:[[clip.mark,.36,.22]],length:3}),team:q.team,html}
  }).filter(Boolean);
  return openReel(cuts,{label,after})
 }
 const renderOpts={...cfg,pitch,quality:gameQuality(),kits:[{...kits[0],logo:window.clubLogo?.(kits[0])},kits[1]]};
 function flat(){
  const old=canvas;canvas=old.cloneNode(false);old.replaceWith(canvas);
  view=new FlatPitch(canvas,renderOpts);view.wide=wide;view.resize();view.render(field,0)
 }
 // A lost graphics context (common when an iPad has been asleep) gets a fresh 3D view first. Repeated losses step down.
 let losses=0,lostAt=-1e9;
 function guard(el){
  on(el,'webglcontextlost',e=>{
   if(stopping||e.target!==canvas)return;
   e.preventDefault();losses=performance.now()-lostAt<90000?losses+1:0;lostAt=performance.now();
   retier(losses>1?'2d':losses?'low':gameQuality(),losses>1?'Switched to 2D':'')
  })
 }
 function retier(quality,note=''){
  const old=view,was=canvas;
  try{
   if(quality==='2d')flat();
   else{
    canvas=was.cloneNode(false);was.replaceWith(canvas);
    view=new Stadium(canvas,{...renderOpts,quality});view.wide=wide;view.resize();view.render(field,0);guard(canvas)
   }
  }catch(err){console.warn('3D view failed',err);window.scViewNote=String(err?.message||err).slice(0,80);flat()}
  old?.dispose();refresh();governor.reset();if(note)show(note,2.5)
 }
 // Judge real, steady play only. Loading, compiling, pausing and rotating cause long frames on any device, and a browser
 // slows a window that is covered or out of focus to about one frame a second. None of that says the device is weak.
 const governor={age:0,frames:0,time:0,bad:0,reset(){this.age=this.frames=this.time=this.bad=0},
  feed(ms){
   if(view.idle){this.frames=this.time=0;this.age=Math.min(this.age,4000);return}
   if((this.age+=ms)<7000)return;
   this.frames++;this.time+=ms;if(this.time<2000)return;
   const rate=this.frames*1000/this.time,low=!!view.low,least=!(view.adapt>.62);this.frames=this.time=0;
   this.bad=least&&rate<(low?12:23)?this.bad+1:0;if(this.bad<4)return;
   if(low){slowFalls++;slowDevice=slowFalls>1;retier('2d','Switched to 2D for smoother play')}
   else{slowTier=1;retier('low','Graphics adjusted for smoother play')}
  }};
 try{
  if(gameQuality()==='2d')flat();
  else{view=new Stadium(canvas,renderOpts);view.wide=wide;view.resize();view.render(field,0);guard(canvas)}
 }catch(err){console.warn('2D pitch selected',err);window.scViewNote=String(err?.message||err).slice(0,80);const old=view;flat();old?.dispose()}
 // Fit the lower third into the gap the controls leave, and hang the second player's tag under the radar.
 function fitSlots(){
  const w=root.clientWidth,h=root.clientHeight,at=el=>({l:el.offsetLeft,r:el.offsetLeft+el.offsetWidth,t:el.offsetTop,b:el.offsetTop+el.offsetHeight}),radar=map.hidden||hud.hidden?null:map.getBoundingClientRect(),box=root.getBoundingClientRect();
  const low=radar&&radar.top-box.top>h*.5,line=low?radar.top-box.top-10:h*(w<h?.66:.86);
  let left=0,right=w;
  if(!hud.hidden&&w>h)for(const key of keys){const r=at(hud.querySelector('[data-pad="'+key+'"]'));if(r.b<line-96||r.t>line)continue;if((r.l+r.r)/2<w/2)left=Math.max(left,r.r+8);else right=Math.min(right,r.l-8)}
  // Too narrow a gap: sit above the controls instead.
  let up=0;if(right-left<330&&(left||right<w)){for(const key of keys){const r=at(hud.querySelector('[data-pad="'+key+'"]'));up=Math.max(up,h-r.t+8)}left=0;right=w}
  root.style.setProperty('--lowL',left+'px');root.style.setProperty('--lowR',w-right+'px');root.style.setProperty('--lowB',Math.max(up,h-line)+'px');
  root.style.setProperty('--radarEnd',radar&&!low?radar.bottom-box.top+'px':'0px')
 }
 // The camera keeps the ball and your player out from under the controls. Tell it where they are.
 function shareHud(){
  if(!view.setHud)return;
  const base=canvas.getBoundingClientRect(),rects=[];
  const add=(id,el)=>{
   if(!el||!el.getClientRects().length)return;
   const r=el.getBoundingClientRect();if(r.width>1)rects.push({id,x:r.left-base.left,y:r.top-base.top,w:r.width,h:r.height})
  };
  if(!cfg.manager&&!hud.hidden)for(const [id,el] of [['stick',stick],['radar',map],['major',major],['minor',minor],['change',$('#change')],['special',special],['sprint',$('#sprint')]])add(id,el);
  add('score',score);add('player',selected);add('tools',$('.playTop .tools'));
  view.setHud(rects)
 }
 function refresh(){
  reset();c=getSettings();if(lesson?.gestures)c.gestures=true;
  for(const seat of seats)if(seat)seat.opts=padOptions(seat);
  if(net)Object.assign(c,m.assists);
  else{const {controllers,...assists}=c;m.assists=assists}
  hud.hidden=!!cfg.manager;placePad(hud,c);map.hidden=!c.radar;hud.classList.toggle('fades',!!c.fade&&!lesson);hud.classList.toggle('lefty',!!c.left);wake();
  guides.width=live.clientWidth||innerWidth;guides.height=live.clientHeight||innerHeight;
  $('#moreMoves').hidden=!!net||!(c.advanced||lesson?.advanced)||cfg.manager;
  if(!reel)view.setCameraMode?.('normal',0,c.zoom/100);
  fitSlots();shareHud()
 }
 // Controls are solid while a thumb is near them, then fade back so the pitch shows through.
 let awakeUntil=0;
 function wake(seconds=4){awakeUntil=Math.max(awakeUntil,performance.now()+seconds*1000);hud.classList.add('awake')}
 function context(team=local){
  const p=team?m.selected2:m.selected;
  if(m.phase==='restart'){if(m.restartPlayer?.team===team)return 'restart';if(m.resetKind==='Penalty')return 'defense'}
  if(p&&(p===m.owner||!m.owner&&m.target===p))return 'drive';
  return m.possession===team?'support':'defense'
 }
 function label(el,action,icon,word){
  if(el.dataset.input===action&&el.dataset.word===word)return;
  el.dataset.input=action;el.dataset.word=word;el.setAttribute('aria-label',word);el.querySelector(':scope>span').textContent=word;el.querySelector('.glyph').outerHTML=glyph(icon);
  const set=petalSet[action]||[],marks=el.querySelectorAll('.petals b');
  marks.forEach((b,i)=>{b.textContent=set[i]?(i===3?'Hold ':'')+swipeWords[set[i]]:'';b.dataset.move=set[i]||''})
 }
 // Rookies cannot overhit: their meter stops at the top of the sweet spot.
 const sweetOf=kind=>sweetSpots[kind]||sweetSpots.shoot,meterTop=kind=>lesson||!net&&(m.difficulty??difficulty)===0?sweetOf(kind)[1]:1;
 function details(h,team=h.team){
  const p=controlInput(team);
  const kind=command(h,c),held=performance.now()-h.start,strength=h.a==='shoot'?shotPower(held,meterTop(kind)):power(held);
  const options={power:strength};
  if(h.a==='skill'){
   const magnitude=Math.hypot(h.dx||0,h.dy||0);
   if(magnitude>28){options.x=h.dx/magnitude;options.y=h.dy/magnitude;options.side=Math.sign(h.dx||1)}
   else{options.x=p.x;options.y=p.y}
  }
  if(!c.shooting&&Math.abs(p.y)>.09)options.aim=clamp(p.y,-1,1);
  if(kind==='dive')options.aim=Math.sign(p.y||h.dy||0)*Math.max(.8,Math.abs(p.y));
  if(kind==='finesse')options.curve=Math.sign(h.dx||1)*.86;
  return {kind,strength,options}
 }
 // Short lessons that arrive when they are useful, a few times each, and stop once the move has been used.
 const lessonsGiven=()=>profile.taught&&typeof profile.taught==='object'?profile.taught:(profile.taught={});
 function teach(key,times=1){const t=lessonsGiven();t[key]=Math.min(9,(t[key]||0)+times)}
 let teachAt=12;
 function tipFor(player){
  const near=q=>Math.hypot(q.x-player.x,q.y-player.y);
  const dist=near(m.ball),marker=m.teams[1-local].some(r=>!r.out&&near(r)<2.25),ahead=local?L-player.x:player.x;
  const depth=L-ahead,tight=ahead>L*.7&&Math.abs(player.y-cy)>Math.max(4,depth*.85),t=lessonsGiven();
  if(!net&&!lesson&&mode==='drive'&&player.role!=='GK'&&m.time>teachAt&&!gamepads().length){
   const range=toGoal(player);
   if(range<pitch.box.d+9&&range>6&&!marker&&(t.power||0)<4){teach('power');teachAt=m.time+25;return 'Swipe down on Shoot for a Power shot'}
   if(range<pitch.box.d+2&&(t.curl||0)<3&&tight){teach('curl');teachAt=m.time+25;return 'Swipe sideways on Shoot to curl it'}
  }
  if(player.role==='GK')return mode==='drive'?'Distribute quickly':'Stay square to the ball';
  if(player.stamina<.28)return 'Low energy · Try a sub';
  if(mode==='support')return marker?'Run away from your marker before calling':dist<5?'Move wider to open a passing lane':m.locked?'Run to the dashed ring · Tap Call':'Find space · Tap Call';
  if(mode==='defense')return dist<3?'Tap Tackle':(local?player.x<m.ball.x-1:player.x>m.ball.x+1)?'Get between the ball and your goal':'Close the passing lane';
  return tight?'Cut inside for a better angle':marker?'Step around the defender or pass':ahead>L*.73?'Aim & shoot':''
 }
 let lastScore='',lastPrompt='';
 function controls(){
  const player=field.selected;
  mode=context();
  hud.hidden=!!cfg.manager||m.phase==='goal';root.classList.toggle('scoring',m.phase==='goal');$('#moreMoves').hidden=!!net||!!cfg.manager||!(c.advanced||lesson?.advanced)||m.phase==='goal';
  const gk=player?.gk||m.phase==='restart'&&m.resetKind==='Penalty'&&m.next!==local;
  if(net)hud.classList.toggle('autoRestart',m.phase==='restart');
  if(net&&m.phase==='restart'){
   // Discard old shot charges during the automatic restart, keeping movement.
   for(const id of Object.keys(held))if(held[id].a!=='sprint')release(id,true)
  }else if(mode==='restart'){
   if(m.resetKind==='Indirect kick')label(major,'cross','cross','Cross');
   else if(m.resetKind==='Penalty')label(major,'shoot','shoot','Shoot');
   else if(m.resetKind==='Throw-in')label(major,'lob','lob','Long');
   else if(m.resetKind==='Corner')label(major,'cross','cross','Cross');
   else if(m.resetKind==='Goal kick')label(major,'lob','lob','Lob');
   else label(major,'shoot','shoot','Shoot');
   if(m.resetKind==='Penalty')label(minor,'chip','chip','Chip');else label(minor,'pass','pass','Pass');
   label(special,'moves','moves','Set play')
  }else if(mode==='drive'&&gk){
   label(major,'lob','lob','Lob');label(minor,'pass','pass','Pass');label(special,'throw','glove','Throw')
  }else if(mode==='defense'&&gk){
   label(major,'dive','glove','Dive');label(minor,'ball','ball','Ball');label(special,'rush','sprint','Rush')
  }else if(mode==='drive'){
   label(major,'shoot','shoot','Shoot');label(minor,'pass','pass','Pass');label(special,'skill','skill','Skill')
  }else if(mode==='support'){
   label(major,'call','call','Call');label(minor,'ball','ball','Ball');label(special,'overlap','run','Run')
  }else{
   label(major,'tackle','tackle','Tackle');label(minor,'ball','ball','Ball');label(special,'press','press','Press')
  }
  if(field.locked){
   label($('#change'),'unlock','lock','Locked');
   if(minor.dataset.input==='ball')label(minor,'moves','moves','Actions')
  }else label($('#change'),'switch','switch','Switch');
  const h=Object.values(held).find(h=>h.a==='shoot'&&h.team===local),ms=performance.now();
  for(const heldButton of Object.values(held)){
   const btn=heldButton.btn;if(!btn)continue;
   const kind=command(heldButton,c);
   btn.classList.toggle('coaching',c.petals&&c.gestures&&!heldButton.done&&ms-heldButton.start>120);
   if(kind===heldButton.a||kind==='shoot')delete btn.dataset.gesture;
   else{
    const hint=swipeWords[kind]||moveNames[kind]||kind;
    if(btn.dataset.gesture!==hint){btn.dataset.gesture=hint;btn.querySelectorAll('.petals b').forEach(b=>b.classList.toggle('on',b.dataset.move===kind))}
   }
   if(!btn.dataset.gesture)btn.querySelectorAll('.petals b.on').forEach(b=>b.classList.remove('on'))
  }
  if(Object.keys(held).length||finger!==null)wake(2.5);
  else if(ms>awakeUntil&&m.phase==='play')hud.classList.remove('awake');
  else if(m.phase==='restart')wake(1.5);
  // Fill the ring around Shoot. It ticks into lime at the sweet spot and turns red past it.
  const loading=!!h&&c.meter&&ms-h.start>70;
  major.classList.toggle('charging',loading);
  if(loading){
   const kind=command(h,c),[low,high]=sweetOf(kind),red=tooMuch(kind),v=shotPower(ms-h.start,meterTop(kind)),zone=v>red?'over':v>=low&&v<=high+.001?'sweet':'';
   bar.style.strokeDasharray=v*100+' 100';
   if(charge.dataset.kind!==kind){
    charge.dataset.kind=kind;const lime=charge.querySelector('.chSweet').style,hot=charge.querySelector('.chOver').style;
    lime.strokeDasharray=(high-low)*100+' 100';lime.strokeDashoffset=-low*100;hot.strokeDasharray=(1-red)*100+' 100';hot.strokeDashoffset=-red*100
   }
   if(charge.dataset.zone!==zone)charge.dataset.zone=zone
  }
  selected.hidden=hud.hidden||!player;
  const away=$('#awaySel');
  away.hidden=hud.hidden||!field.selected2;
  if(!away.hidden){
   const text=seats[1]?'P2 · '+m.selected2.num+' '+short(m.selected2):'P2 · Press a button on a controller';
   if(text!==away.textContent)away.textContent=text
  }
  const period=$('#period');
  const periodText=m.period===3?'ET':cfg.halftime?(m.half||1)===1?'1st':'2nd':'';
  if(periodText!==period.textContent)period.textContent=periodText;
  // Set pieces keep one standing line at the bottom. Cards and substitutions may cover it.
  let prompt='';
  if(m.phase==='restart'&&m.restartPlayer&&(m.manualRestarts||m.resetKind==='Penalty')){
   const ours=m.restartPlayer.team===local,todo=!ours?m.resetKind==='Penalty'?'Pick a side and tap Dive':'Mark up':net?'Automatic':{'Throw-in':'Aim, then Pass or Long',Corner:'Aim, then Cross or Pass','Goal kick':'Aim, then Pass or Lob',Penalty:'Aim up or down, then Shoot'}[m.resetKind]||'Aim, then Pass or Shoot';
   prompt='<b>'+esc(m.resetKind)+'</b><span>'+esc(short(m.restartPlayer))+' · '+todo+'</span>'+(net?'':'<i>'+Math.max(1,Math.ceil(m.wait))+'</i>')
  }
  if(prompt!==lastPrompt){
   lastPrompt=prompt;
   if(prompt){if(board.showing('lower')==='setpiece')$('#lowerThird').innerHTML='<div class="setPiece">'+prompt+'</div>';else board.say('lower','<div class="setPiece">'+prompt+'</div>',{time:30,pri:1,key:'setpiece',hold:9})}
   else board.clear('lower','setpiece')
  }
  const tip=$('#coachTip');
  if(!profile.hints||!player||hud.hidden||m.phase!=='play'||m.duel){if(tip.textContent)tip.textContent=''}
  else if(m.time>=coachAt){
   const text=tipFor(player);
   if(tip.textContent!==text)tip.textContent=text;
   coachAt=m.time+(text.startsWith('Swipe')?3.4:1.5)
  }
  if(!selected.hidden){
   if(selected.dataset.player!==String(player.id)){selected.dataset.player=player.id;selected.children[0].textContent=player.num;selected.children[1].textContent=short(player)}
   energy.style.transform='scaleX('+player.stamina+')';energy.classList.toggle('tired',player.stamina<.3)
  }
  const left=Math.ceil(Math.max(0,m.duration-m.time)),text=clock(left);if(time.textContent!==text){time.textContent=text;time.classList.toggle('closing',left<=10&&left>0)}
  const now=m.score.join('-');
  if(lastScore!==now){
   const before=lastScore.split('-');lastScore=now;
   [...goalsBox.children].forEach((b,i)=>{if(b.textContent!==String(m.score[i])){b.textContent=m.score[i];if(before.length>1){b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}}})
  }
 }
 function mini(){
  if(!c.radar)return;
  const g=mg,H=map.height;g.clearRect(0,0,360,H);g.save();g.translate(10,8);const k=340/L;g.scale(k,k);
  const {box}=pitch;
  g.strokeStyle='#ffffff66';g.lineWidth=1.6/k;g.strokeRect(0,0,L,W);g.strokeRect(0,cy-box.w/2,box.d,box.w);g.strokeRect(L-box.d,cy-box.w/2,box.d,box.w);g.beginPath();g.arc(cx,cy,pitch.circle,0,Math.PI*2);g.moveTo(cx,0);g.lineTo(cx,W);g.stroke();
  const big=1/k*(m.players.length>16?.86:1);
  for(const p of [...m.players,...(m.extraBalls||[]),m.ball]){
   if(p.out)continue;
   const b=p.team==null,ch=p===field.selected||p===field.selected2;
   g.beginPath();g.arc(p.x,p.y,(ch?13:b?7.4:9)*big,0,Math.PI*2);g.fillStyle=b?'#fff':ch?p.team===local?'#caff32':'#ffb679':colors[p.team];g.fill();g.strokeStyle=ch?'#fff':'#06182a';g.lineWidth=(ch?3.4:2.4)*big;g.stroke()
  }
  g.restore()
 }
 function guidesFrame(){
  g.clearRect(0,0,guides.width,guides.height);
  function project(p,z=0){return view.project(p.x,p.y,z)}
  function line(a,b,color,dash=[]){
   g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.lineWidth=2.4;g.strokeStyle=color;g.setLineDash(dash);g.stroke();g.setLineDash([])
  }
  function mark(p,color,dashed=false){
   const u=project(p),r=clamp(Math.abs(project({x:p.x+1.04,y:p.y}).x-u.x),10,37);
   g.beginPath();g.ellipse(u.x,u.y,r,r*.52,0,0,Math.PI*2);g.lineWidth=dashed?2:3;g.strokeStyle=color;
   if(dashed)g.setLineDash([5,4]);g.stroke();g.setLineDash([])
  }
  if(c.trail){
   trail.push({...m.ball});if(trail.length>10)trail.shift();
   for(let i=1;i<trail.length;i++)line(project(trail[i-1],trail[i-1].z),project(trail[i],trail[i].z),'rgba(255,255,255,'+i*.06+')')
  }
  if(cfg.manager||!['play','restart'].includes(m.phase)||net&&m.phase==='restart')return;
  if(lesson?.target)mark(lesson.target,'#ffe25c');
  if(field.selected2)mark(field.selected2,'#ffad59');
  const p=field.selected;if(!p)return;
  const next=c.next&&m.preview?.('switch',{},local)?.target;
  if(next&&!field.locked)mark(next,'#ffffffb8',true);
  if(c.facing&&Number.isFinite(p.angle)){
   const a=project({x:p.x+Math.cos(p.angle)*1.3,y:p.y+Math.sin(p.angle)*1.3}),b=project({x:p.x+Math.cos(p.angle)*1.95,y:p.y+Math.sin(p.angle)*1.95});
   const angle=Math.atan2(b.y-a.y,b.x-a.x);
   line(a,b,'#ddff62');for(const k of [-.63,.63])line(b,{x:b.x-7*Math.cos(angle+k),y:b.y-7*Math.sin(angle+k)},'#ddff62')
  }
  if(!c.markers&&!c.passingLines&&!c.aimLines&&!c.meter&&!profile.hints)return;
  const h=Object.values(held).find(h=>h.team===local&&['shoot','pass','cross','lob','chip'].includes(h.a));
  const {kind,options}=h?details(h):{kind:'pass',options:{}};
  const a=project(m.phase==='restart'&&m.restartPlayer?m.restartPlayer:p),driving=mode==='drive'||mode==='restart';
  if(!driving){
   const target=profile.hints&&field.locked&&m.recommend?.(p);
   if(target&&Math.hypot(target.x-p.x,target.y-p.y)>1.4)mark(target,'#bdffa1d0',true);
   const u=controlInput();
   if(c.facing&&(u.x||u.y))line(a,project({x:p.x+u.x*2,y:p.y+u.y*2}),'#deff80');
   return
  }
  const hint=m.preview?.(kind,options,local);
  if(!hint)return;
  if(hint.sweet?.length===2&&h?.a==='shoot')sweetSpots[kind]=hint.sweet;
  const color=hint.blocked||hint.risk>.5?'#ffcc59':'#70ffeb';
  if(c.markers&&hint.target)mark(hint.target,lesson?.target===hint.target?'#aaff36':color);
  if(!h)return;
  const aim=shotSet.includes(kind),b=project(hint,hint.z||0);
  if(aim?c.aimLines:c.passingLines)line(a,b,aim?'#ffffffd0':color,[6,6]);
  if(aim&&c.aimLines){g.beginPath();g.arc(b.x,b.y,8,0,Math.PI*2);g.strokeStyle='#fff';g.lineWidth=3;g.stroke()}
  if(performance.now()-h.start<70)return;
  // The same meter under the player, for eyes that are on the pitch and for controllers.
  const word=(swipeWords[kind]||moveNames[kind]||kind).toUpperCase(),w=92,x=clamp(a.x-w/2,8,guides.width-w-8),y=a.y+20;
  const bar=(from,to,fill)=>{g.fillStyle=fill;g.beginPath();g.roundRect?g.roundRect(x+w*from,y,Math.max(2,w*(to-from)),7,3.5):g.rect(x+w*from,y,w*(to-from),7);g.fill()};
  g.textAlign='center';g.font='italic 800 17px "Barlow Condensed", sans-serif';g.lineWidth=3;g.lineJoin='round';g.strokeStyle='#04121fc7';
  if(h.a==='shoot'&&c.meter){
   const v=options.power,[low,high]=sweetOf(kind),red=tooMuch(kind),over=v>red,good=v>=low&&v<=high+.001;
   bar(-.02,1.02,'#04121fb8');bar(low,high,'#caff3266');bar(red,1,'#ff5a4f80');bar(0,v,over?'#ff5a4f':good?'#caff32':'#ffffff');
   g.strokeText(word,x+w/2,y+25);g.fillStyle=over?'#ff9d92':good?'#d6ff62':'#fff';g.fillText(word,x+w/2,y+25)
  }else{g.strokeText(word,a.x,y+10);g.fillStyle='#fff';g.fillText(word,a.x,y+10)}
 }
 const ready=()=>intro===null&&!(reel&&!reel.done)&&!stopping&&!finished&&!paused;
 function controlInput(team=local){
  const holding=a=>Object.values(held).some(h=>h.team===team&&(h.a===a||a==='shield'&&command(h,c)==='shield'));
  const ax=padAxes[team],keyboardX=+(!!(pressed.ArrowRight||pressed.KeyD))-(!!(pressed.ArrowLeft||pressed.KeyA)),
   keyboardY=+(!!(pressed.ArrowDown||pressed.KeyS))-(!!(pressed.ArrowUp||pressed.KeyW));
  // A drifting stick must never bias the other input's aim.
  const dir=team!==local?ax:finger!==null?{x,y}:keyboardX||keyboardY?{x:keyboardX,y:keyboardY}:ax;
  return {x:dir.x||0,y:dir.y||0,sprint:holding('sprint'),press:holding('press'),shield:holding('shield')}
 }
 function action(kind,power,opts,team){
  return net?net.action(kind,power,opts):m.action(kind,power,opts,team)
 }
 function press(id,a,team=local,btn,e){
  if(!ready()||!a||held[id]||cfg.manager||m.phase==='goal'||net&&m.phase!=='play')return;
  if(a==='moves'){if(!net)moveBook();return}
  if(!net&&!team&&m.locked&&['unlock','switch','ball'].includes(a)){
   pause();pop('Leave player lock?', '<p>'+esc(m.locked.name)+' will return to team control.</p>'+B('Stay locked','resume','lock','primary')+B('Control the team','unlockPlayer','repeat-2'),'resume');return
  }
  const h=held[id]={btn,a,team,start:performance.now(),x:e?.clientX,y:e?.clientY};
  // Power shots without a swipe: hold Q, or LB on a controller.
  if(a==='shoot')h.heavy=id==='Space'?!!pressed.KeyQ:id.startsWith?.('pad')?!!seats[team]?.down?.[4]:false;
  btn?.classList.add('held');
  if(['switch','ball','pressure','overlap','rush'].includes(a)){action(a,.6,{},team);h.done=true}
 }
 function release(id,cancel=false){
  const h=held[id];if(!h)return;
  delete held[id];
  if(h.btn){h.btn.classList.remove('held','coaching');delete h.btn.dataset.gesture;h.btn.querySelectorAll('.petals b.on').forEach(b=>b.classList.remove('on'))}
  if(cancel||!ready()||h.done)return;
  let {kind,strength,options}=details(h,h.team);
  if(['sprint','shield'].includes(kind))return;
  if(kind==='press')kind='pressure';
  if(!action(kind,strength,options,h.team)&&kind==='call')show('Wait for your teammate',.8)
 }
 function move(e){
  const h=held[e.pointerId];if(h){h.dx=e.clientX-h.x;h.dy=e.clientY-h.y}
  if(e.pointerId!==finger)return;
  let r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
  const len=Math.hypot(dx,dy),max=r.width*.33||50,dead=max*c.deadzone/100;
  const gain=len>dead?Math.min(1,(len-dead)/Math.max(1,max*100/c.sensitivity-dead))/len:0;
  x=dx*gain;y=dy*gain;knob.style.transform='translate('+x*max+'px,'+y*max+'px)'
 }
 function focusAt(e,radar){
  const r=(radar?map:canvas).getBoundingClientRect();
  let nearest=radar?Math.max(22,r.width*.128):Math.max(35,r.height*.052),who;
  for(const p of m.teams[local]){
   if(p.out)continue;
   const t=radar?{x:(10+340*p.x/L)/360*r.width,y:(8+340*p.y/L)/map.height*r.height}:view.project(p.x,p.y,.94);
   const d=Math.hypot(e.clientX-r.left-t.x,e.clientY-r.top-t.y);
   if(d<nearest){who=p;nearest=d}
  }
  if(who){
   if(net)net.select(who);
   else if(m.locked)show('Player locked · Tap Locked to leave');
   else if(m.phase==='restart'&&!m.next&&who!==m.restartPlayer){
    if(m.setTaker(who))show('New taker · '+esc(short(who)))
   }else m.select(who)
  }
 }
 // During a replay any tap or button skips it. During the celebration it jumps ahead to the replay.
 function skipAhead(){
  if(stopping||paused&&!showing)return false;
  if(reel&&!reel.done){reel.skip();return true}
  if(m.phase==='goal'&&!net&&!lesson&&m.wait>.06&&m.elapsed-scoredAt>.9){m.wait=.06;return true}
  return false
 }
 on(live,'pointerdown',e=>{
  if((reel&&!reel.done||m.phase==='goal')&&!e.target.closest('[data-go],input,select,#film')&&skipAhead()){e.preventDefault();return}
  if(!ready()||cfg.manager||e.button>0||e.target.closest('[data-go],input,select'))return;
  e.preventDefault();
  const btn=e.target.closest('[data-input]'),float=c.floating&&e.target===canvas&&e.clientY>innerHeight*.45&&(c.left?e.clientX>innerWidth*.58:e.clientX<innerWidth*.42);
  if(btn){
   if(btn.classList.contains('held'))return;
   capture(btn,e.pointerId);press(e.pointerId,btn.dataset.input,local,btn,e)
  }
  else if((stick.contains(e.target)||float)&&finger===null){
   finger=e.pointerId;capture(stick,finger);stick.classList.add('held');
   if(float){const r=stick.getBoundingClientRect();stick.style.transform='translate('+(e.clientX-r.left-r.width/2)+'px,'+(e.clientY-r.top-r.height/2)+'px)'}
   move(e)
  }else if(!float&&(e.target===canvas||e.target===map))focusAt(e,e.target===map)
 });
 on(window,'pointermove',move);
 on(live,'contextmenu',e=>{if(e.target.closest('#pitch,[data-pad],#map'))e.preventDefault()});
 function unpress(e){
  if(e.type==='lostpointercapture'){
   const target=e.pointerId===finger?stick:held[e.pointerId]?.btn;
   if(target&&target!==e.target)return
  }
  if(e.type==='pointerup')move(e);
  if(e.pointerId===finger){finger=null;stick.classList.remove('held');knob.style.transform='';stick.style.transform='';x=y=0}
  release(e.pointerId,e.type!=='pointerup')
 }
 for(const k of ['pointerup','pointercancel','lostpointercapture'])on(window,k,unpress);
 on(window,'keydown',e=>{
  if(e.key==='Escape'&&showing&&skipAhead())return;
  if(e.key==='Escape'&&overlay.hidden&&!playing){if(intro!==null)skipOpen();else pause();return}
  if((reel&&!reel.done||m.phase==='goal')&&['Space','Enter'].includes(e.code)&&!e.repeat&&overlay.hidden&&skipAhead()){e.preventDefault();return}
  if(!ready()||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
  const k=e.code;
  if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(k))e.preventDefault();
  let a=({Space:major.dataset.input,KeyJ:mode==='support'?'call':minor.dataset.input,KeyK:'switch',KeyL:'ball',KeyE:special.dataset.input,ShiftLeft:'sprint',ShiftRight:'sprint'})[k];
  pressed[k]=true;press(k,a)
 });
 on(window,'keyup',e=>{release(e.code);delete pressed[e.code]});
 function moveBook(){
  if(!ready()&&(!paused||finished||stopping))return;
  if(!paused)pause();
  const p=m.selected,available=!p?[]:mode==='restart'?(m.resetKind==='Penalty'?['shoot','chip','finesse']:['Throw-in','Indirect kick'].includes(m.resetKind)?['pass','lob','cross','through']:['pass','lob','cross','through','shoot','chip','finesse']):
   mode==='support'?['call','callThrough','askCross','askShoot','callOneTwo','overlap','run']:
   mode==='defense'?(p.gk||m.phase==='restart'&&m.resetKind==='Penalty'?['dive','rush','pressure']:['tackle','slide','pressure']):
   p.role==='GK'?['pass','lob','throw','clear']:
   ['pass','through','oneTwo','cross','lob','run','overlap','shoot','chip','finesse','header','volley','bicycle','scissor','divingHeader','chest','dummy','clear',...Object.keys(moveNames).slice(0,21)];
  const opts=(name,items,at)=>'<select class="pick" aria-label="'+name+'" id="move'+name+'">'+items.map(([value,text])=>'<option value="'+value+'" '+(value===at?'selected':'')+'>'+esc(text)+'</option>').join('')+'</select>';
  const targets=[['','Auto receiver'],...m.teams[0].filter(q=>q!==p&&!q.out).map(q=>[q.slot,'#'+q.num+' '+short(q)])];
  pop('Choose a move',`<p class="dim">Tap to play immediately. Aerial moves need a high ball.</p>
   <div class="flex">${opts('Target',targets,'')}${opts('Aim',[['','Auto aim'],[-.83,'Far post'],[0,'Middle'],[.83,'Near post']],'')}${opts('Power',[[.42,'Soft'],[.7,'Firm'],[1,'Max power']],.7)}</div>
   <div class="moveGrid">${available.map(a=>B(moveNames[a],'moveNow:'+a,'','small')).join('')}</div>
   ${B('Back to play','resume','play','primary')}`,'resume',true)
 }
 function moveNow(kind){
  const raw=$('#moveTarget').value,aim=$('#moveAim').value,opts={};
  if(raw!=='')opts.target=m.teams[0][+raw];
  if(aim!=='')opts.aim=+aim;
  const amount=+$('#movePower').value;
  resume();
  if(!m.action(kind,amount,opts))show('Wait for the right moment',.9);
  else show(esc(moveNames[kind]),.55)
 }
 // Keep live assignments by physical index through hot-plug events. A button
 // held across a pause, loss of focus or goal needs a fresh press to fire.
 const seats=[null,null];
 let padReason='',padTimer=null;
 function padTeam(index){
  const team=seats.findIndex(s=>s?.index===index);return team===-1?null:team
 }
 function padKey(index,model){
  const seat=seats.find(s=>s?.model===model);
  if(!seat)return;
  const assigned=seats.find(s=>s?.index===index&&s.model===model);
  return assigned?.key||(seat.key===model?model+'|'+index:model)
 }
 function disconnected(index){
  const team=padTeam(index);if(team===null)return;
  seats[team]=null;
  padAxes[team]={};
  for(const id of Object.keys(held))if(id.startsWith('pad'+team+'-'))release(id,true);
  if(stopping||finished||cfg.manager)return;
  padReason=(sharedDevice?'P'+(team+1)+' controller':'Controller')+' disconnected. Reconnect and press a button, or '+(sharedDevice?'use touch for P1 with one controller for P2.':'resume with touch.');
  if(!paused)pause()
 }
 function syncPads(pads,opening=false){
  for(const seat of seats){
   if(seat&&!pads.some(d=>d.index===seat.index&&d.model===seat.model))disconnected(seat.index)
  }
  for(const pad of pads){
   if(padTeam(pad.index)!==null)continue;
   const team=sharedDevice&&(pads.length===1||seats[0])?1:local;
   if(seats[team])continue;
   const seat=seats[team]={...pad,opts:padOptions(pad),down:[]};
   if(opening)seat.down=seat.opts.buttons.map(n=>padButton(pad,n))
  }
 }
 function padActionsFor(team){
  const ctx=context(team),gk=(team?m.selected2:m.selected)?.gk||m.phase==='restart'&&m.resetKind==='Penalty'&&m.next!==team;
  const attack=ctx==='drive'||ctx==='restart',help=ctx==='support';
  const outlet=ctx==='restart'?({'Throw-in':'lob','Corner':'cross','Indirect kick':'cross','Goal kick':'lob'}[m.resetKind]||'shoot'):gk?'lob':'shoot';
  const locked=team?m.locked2:m.locked;
  return [
   attack?m.phase==='restart'&&m.resetKind==='Penalty'?'chip':'pass':help?'call':locked?gk?'rush':'pressure':'ball',
   attack?outlet:help?'askShoot':gk?'dive':'tackle',
   attack?gk?'throw':ctx==='restart'?'cross':'skill':help?'overlap':gk?'rush':'press',
   'switch','ball','sprint',
   attack?'chip':help?'askCross':'slide',attack?'lob':help?'callThrough':'pressure','shield','pause',
   help?'callThrough':'through',help?'callOneTwo':'oneTwo'
  ]
 }
 function pollControllers(){
  const pads=gamepads();syncPads(pads);
  if(paused)return;
  for(let team=0;team<2;team++){
   const seat=seats[team];if(!seat)continue;
   const pad=pads.find(d=>d.index===seat.index),o=seat.opts;
   padAxes[team]=readStick(pad,o);
   for(let i=0;i<12;i++){
    const id='pad'+team+'-'+i,down=padButton(pad,o.buttons[i]);
    if(!!seat.down[i]===down)continue;
    seat.down[i]=down;
    if(!down)release(id);
    else if(i===9){if(intro!==null)skipOpen();else pause();return}
    else if((reel&&!reel.done||m.phase==='goal')&&skipAhead())continue;
    else press(id,padActionsFor(team)[i],team);
    if(paused)return
   }
  }
 }
 function pausePads(){
  const note=overlay.querySelector('#padPause');
  if(!note||!paused||stopping||finished||document.hidden)return;
  const pads=gamepads();syncPads(pads,true);
  let message=padReason;
  if(pads.length){
   message=(cfg.duel?pads.length===1?'P1 touch · P2 controller':'Two controllers connected':'Controller connected')+' · Press Pause to resume.'
  }else if(cfg.duel)message='Connect a controller for P2 and press any button.';
  if(note.textContent!==message)note.textContent=message;
  for(const seat of seats){
   if(!seat)continue;
   const pad=pads.find(d=>d.index===seat.index),down=padButton(pad,seat.opts.buttons[9]);
   if(down&&!seat.down[9]){resume();return}
   seat.down[9]=down
  }
 }
 function padPauseHint(){
  if(cfg.manager)return;
  const note=document.createElement('small');note.className='padPause';note.id='padPause';
  const title=overlay.querySelector('.dialog>.row');if(!title)return;
  title.after(note);pausePads();
  if(!padTimer&&paused)padTimer=setInterval(pausePads,85)
 }
 on(window,'gamepaddisconnected',e=>{if(e.gamepad)disconnected(e.gamepad.index)});
 function checkpoint(clear=false){
  if(!clear&&cfg.resume?.penalties)return;
  if(net||lesson||!m.exportState||(!window.checkpointMatch&&typeof checkpointMatch!=='function'))return;
  try{
   (window.checkpointMatch||checkpointMatch)(cfg,clear?null:{engineState:m.exportState(),notes,shots,momentum,subbed});
  }catch(err){
   if(!warned){warned=true;toast('Match could not be saved on this device.')}
  }
 }
 function beginIntro(){
  if(net||!cfg.intro||cfg.resume||cfg.reducedMotion||profile.lessMotion)return false;
  intro=0;
  $('#playHUD').hidden=true;
  const layer=document.createElement('div');
  layer.id='opening';
  layer.innerHTML='<div id="openingPanel"></div>'+B('Skip','skipOpen','skip-forward','small');
  live.appendChild(layer);
  sfx('chant');
  return true
 }
 function drawIntro(dt){
  intro+=dt;
  const stage=intro<2.8?0:intro<7.1?1:2;
  if(intro>10){curtain=calm?null:crestWipe(live,kits[m.kickoffTeam||0],m.kickoffTeam||0);if(curtain)while(curtain.at<.5)curtain.step(.03);skipOpen();return}
  const panel=$('#openingPanel');
  if(panel.dataset.stage!==String(stage)){
   panel.dataset.stage=stage;
   const venueName=cfg.venue===12?cfg.stadium?.name:venues[venue];
   const captains=m.teams.map(team=>team.find(p=>p.captain)||team.find(p=>!p.gk)||team[0]);
   const grade=(team,key)=>Math.round(team.reduce((sum,p)=>sum+(p[key]||p.ovr),0)/team.length);
   const bars=['ovr','pace','shot','pass','def'].map((k,i)=>statRow(['Overall','Speed','Shooting','Passing','Defense'][i],grade(m.teams[0],k),grade(m.teams[1],k),40)).join('');
   const club=(t,name)=>`<div class="openClub ${t?'away':''}" style="--kit:${colors[t]}">${badge(kits[t],86,t)}<h2>${esc(name)}</h2></div>`;
   // A small team sheet in formation, goalkeeper at the back.
   const sheet=(name,t)=>{
    const rows=[];for(const p of m.teams[t]){const line={GK:0,DF:1,MF:2,FW:3}[p.role]??2;(rows[line]??=[]).push(p)}
    return `<div class="teamSheet" style="--kit:${colors[t]};--onKit:${inkOn(colors[t])}"><header>${badge(kits[t],34,t)}<b>${esc(name)}</b><small>${esc(m.formation?.[t]||'')}</small></header>
     <div class="sheetPitch">${rows.filter(Boolean).reverse().map(row=>'<div>'+row.map(p=>'<span class="'+(p.captain?'captain':'')+'"><i>'+p.num+'</i>'+esc(short(p))+'</span>').join('')+'</div>').join('')}</div></div>`
   };
   panel.className='open'+stage;
   panel.innerHTML=stage===0?`<div class="openTag"><b>${esc(cfg.label||'Match day')}</b><span>${esc(venueName||'Home ground')}</span></div>
    <div class="openVersus">${club(0,homeName)}<em>v</em>${club(1,awayName)}</div>
    <div class="openBars">${bars}</div>`:stage===1?`<div class="teamSheets">${sheet(homeName,0)}${sheet(awayName,1)}</div>`:
    `<div class="openTag"><b>Coin toss</b><span>${esc(captains[0].name)} · ${esc(captains[1].name)}</span></div><div class="openToss"><b class="gameCoin">${m.kickoffTeam?'T':'H'}</b><div><h2>${esc(m.kickoffTeam?awayName:homeName)} kick off</h2><p>You attack to the right →</p></div></div>`;
   if(stage===0)window.speakGame?.(homeName+' versus '+awayName);
   if(stage===2)sfx('applause')
  }
  view.setCameraMode?.(stage===0?'flyover':'lineup',stage===0?intro/2.8:Math.min(1,(intro-2.8)/7.2),1);
  view.render(m,Math.max(1e-4,dt))
 }
 function skipOpen(){
  if(intro===null)return;
  const close=()=>{
   $('#opening')?.remove();$('#playHUD').hidden=false;
   view.setCameraMode?.('normal',0,c.zoom/100);view.render(m,0);shareHud();wake(6);welcome()
  };
  intro=null;resetTiming();close()
 }
 // The first thing a new match says, once the picture is live.
 function welcome(){
  if(lesson||net||!profile.hints)return;
  board.say('top',cfg.duel?'P1 attacks right<small>P2 attacks left</small>':cfg.manager?'You are the manager<small>Use Team tactics to coach your squad</small>':'Attack right →<small>Hold Sprint to run</small>',{time:2.6,pri:1,hold:4})
 }
 function rating(p){
  if(typeof ratingFor==='function')return ratingFor(p);
  return clamp(6+(p.goals||0)*1.1+(p.assists||0)*.79+(p.saves||0)*.35+(p.onTarget||0)*.16+(p.completed||0)*.055+
   (p.interceptions||0)*.19+(p.tackles||0)*.22+(p.dribbles||0)*.1+(p.blocks||0)*.12-(p.fouls||0)*.19-(p.red||0)*1.3-
   Math.max(0,(p.passes||0)-(p.completed||0))*.055+(m.score[p.team]>m.score[1-p.team]?.27:0),1,10)
 }
 function byRating(){
  return [...m.players,...(m.subs?.flat()||subbed)].sort((a,b)=>rating(b)-rating(a))
 }
 function st(p,k){
  const a=p[k]||0;
  if(k==='possession')return Math.round(a*100/Math.max(.01,m.stats[0].possession+m.stats[1].possession))+'%';
  if(k==='accuracy')return p.passes?Math.round((p.completed||0)/p.passes*100)+'%':'—';
  if(k==='distance')return Math.round(a)+' m';
  if(k==='maxSpeed')return (a*3.6).toFixed(1)+' km/h';
  return a
 }
 const metrics=[['Possession','possession'],['Goals','goals'],['Assists','assists'],['Shots','shots'],['On target','onTarget'],['Passes','passes'],['Completed','completed'],['Accuracy','accuracy'],['Dribbles','dribbles'],['Headers','headers'],['Interceptions','interceptions'],['Tackles','tackles'],['Blocks','blocks'],['Saves','saves'],['Corners','corners'],['Fouls','fouls'],['Offside','offsides'],['Yellow cards','yellow'],['Red cards','red'],['Distance','distance'],['Top speed','maxSpeed']];
 // Two bars that grow out from the label, in the colours of the two kits.
 function statRow(label,a,b,floor=0,left=a,right=b){
  const x=Math.max(0,a-floor),y=Math.max(0,b-floor),most=floor?99-floor:x+y||1;
  return `<div class="statRow"><b>${left}</b><div class="statBars"><span>${label}</span><i style="--v:${(x/most).toFixed(3)};--kit:${colors[0]}" class="${a>b?'lead':''}"></i><i style="--v:${(y/most).toFixed(3)};--kit:${colors[1]}" class="${b>a?'lead':''}"></i></div><b>${right}</b></div>`
 }
 const statValue=(p,k)=>k==='accuracy'?p.passes?(p.completed||0)/p.passes*100:0:p[k]||0;
 function statsTable(items){
  return '<div class="resultStats">'+items.map(([label,k])=>statRow(label,statValue(m.stats[0],k),statValue(m.stats[1],k),0,st(m.stats[0],k),st(m.stats[1],k))).join('')+'</div>'
 }
 function pitchMap(p,team){
  const heat=p.heat||[],max=Math.max(...heat,1);
  const H=300*W/L,k=300/L,rows=Math.max(1,Math.round(heat.length/10)),{box}=pitch;
  const cells=heat.map((value,i)=>'<rect x="'+i%10*30+'" y="'+(Math.floor(i/10)*H/rows).toFixed(1)+'" width="30.3" height="'+(H/rows+.3).toFixed(1)+'" fill="#ebff3b" opacity="'+Math.pow(value/max,.66)+'"/>').join('');
  const strikes=shots.filter(x=>x.team===team&&(p.id===undefined||p.id===x.id)).map(x=>'<circle cx="'+x.x*k+'" cy="'+x.y*k+'" r="4.8" fill="'+(x.goal?'#7cff8a':'#fff')+'" stroke="#102839" stroke-width="2"/>').join('');
  const top=(cy-box.w/2)*k,low=(cy+box.w/2)*k,d=box.d*k;
  return `<svg viewBox="0 0 300 ${H.toFixed(1)}" role="img" aria-label="Heat map with shot locations" class="heatPitch">${cells}<g fill="none" stroke="#ffffffa0" stroke-width="1.4"><path d="M150 0V${H} M0 ${top}H${d}V${low}H0 M300 ${top}H${300-d}V${low}H300"/><circle cx="150" cy="${H/2}" r="${pitch.circle*k}"/></g>${strikes}</svg>`
 }
 // Draw each goal from its shooter's perspective. A save or block is a
 // contact point, never a guessed continuation of the ball behind the player.
 const shotTypes={goal:['Goal','#caff32'],save:['Saved','#ffb65a'],block:['Blocked','#ff91ae'],post:['Frame','#68e8ff'],miss:['Miss','#f6f9fe'],aim:['Aim only','#99abc4']};
 function placement(r){
  const half=(m.goalWidth||8)/2,bar=m.goalHeight||2.6;
  const real=Number.isFinite(r.goalY??r.impactY)&&Number.isFinite(r.goalZ??r.impactZ);
  const side=((r.goalY??r.impactY??r.aim??cy)-cy)*(r.team?-1:1),height=r.goalZ??r.impactZ??r.height??0;
  const type=real&&Object.prototype.hasOwnProperty.call(shotTypes,r.result)?r.result:'aim';
  const end=r.team?0:L,depth=Math.abs(end-r.x),dist=Math.hypot(depth,r.y-cy);
  const direction=side<0?'left':'right',inside=Math.abs(side)<half*.32?'middle':direction;
  const over=height-bar,wide=Math.abs(side)-half;
  const margin=n=>n<.1?'Just':n.toFixed(1)+' m';
  const tight=Math.abs(r.y-cy)>Math.max(4,depth*.85);
  let where=(height>bar*.68?'High ':height<bar*.33?'Low ':'Mid-height ')+inside;
  let tip=tight?'Cut inside for a wider view of the goal.':dist>19?'Carry the ball closer before shooting.':'Face the goal before striking.';
  if(type==='aim')where='Target only · No impact recorded';
  else if(type==='block'){
   where=Number.isFinite(r.impactX)?'Stopped '+Math.abs(end-r.impactX).toFixed(1)+' m from goal':'Stopped by a defender';
   tip='Step sideways to open a lane or pass around the defender.'
  }else if(type==='save'){
   where='Keeper contact · '+inside;
   tip=inside==='middle'?'Aim inside a post, away from the keeper.':'Try the '+(side<0?'right':'left')+' corner next time.'
  }else if(type==='post'){
   where=Math.abs(over)<Math.abs(wide)?'Crossbar':side<0?'Left post':'Right post';
   tip=where==='Crossbar'?'Release Shoot a little earlier.':'Aim a little farther inside the post.'
  }else if(type==='goal')tip='Good finish. Look for that angle again.';
  else if(over>0){
   where=margin(over)+' over the bar'+(wide>0?' · Wide '+direction:'');
   tip=r.kind==='chip'?'Use a regular shot for a lower finish.':'Release Shoot earlier for a lower strike.'
  }else if(wide>0){
   where=margin(wide)+' wide '+direction;
   tip=tight?'Cut inside first to give yourself a better angle.':dist>19?'Get closer, then aim just inside the post.':'Aim a little closer to the middle.'
  }else where='Close to the goal line';
  return {type,where,tip,dist,x:150+side*106/half,y:106-height*71/bar}
 }
 function shotPanel(team,player=null){
  const title=player?player.name:team?awayName:homeName;
  const records=(m.shotMap||[]).filter(r=>r.team===team&&(!player||r.id===player.id));
  const rows=records.map(placement),who=r=>short(m.teams[team].find(p=>p.id===r.id)||m.subs?.[team]?.find(p=>p.id===r.id));
  const symbols=(r,i)=>{
   const x=clamp(r.x,12,288),y=clamp(r.y,12,108),[title,color]=shotTypes[r.type];
   const clip=x!==r.x||y!==r.y;
   const shape=r.type==='miss'?'<path d="M-4 -4L4 4M-4 4L4 -4" stroke-width="3" stroke-linecap="round"/>':r.type==='block'?'<rect x="-4" y="-4" width="8" height="8"/>':r.type==='save'?'<path d="M0 -6L6 0L0 6L-6 0Z"/>':'<circle r="5" '+(r.type==='goal'?'':'fill="none" stroke-width="2.5"')+'/>';
   return `<g class="shotPin" transform="translate(${x} ${y})" stroke="${color}" fill="${color}"><title>${title} · ${clock(records[i].time)} · ${r.where}</title>
    <circle r="7.2" fill="#061329" stroke="none"/>${shape}
    ${clip?'<path d="M7 -3L11 0L7 3Z" transform="rotate('+Math.atan2(r.y-y,r.x-x)*180/Math.PI+')"/>':''}
    <circle class="pinHalo" r="10" stroke="white" fill="none" stroke-width="1.7"/></g>`
  };
  const picks=records.map((r,i)=>'<option value="'+i+'">'+clock(r.time)+' · '+esc(who(r))+' · '+shotTypes[rows[i].type][0]+'</option>').reverse().join('');
  return `<div class="shotPanel">
   <div class="row"><b>${esc(title)}</b><small>${records.length} ${records.length===1?'shot':'shots'}</small></div>
   <svg class="heatPitch goalPlot" role="img" aria-label="${esc(title)} shot placement" viewBox="0 0 300 122">
    <path d="M0 106H300V122H0Z" fill="#124f48"/><path d="M44 106V35H256V106" fill="#18394c"/>
    <path d="M114.67 35V106M185.33 35V106M44 58.67H256M44 82.33H256" stroke="#b4dbea69" stroke-dasharray="4 3"/>
    <path d="M0 106H300" stroke="#e6fff2" stroke-width="1.4"/><path d="M44 106V35H256V106" stroke="white" stroke-width="3.5" stroke-linejoin="round" fill="none"/>
    ${rows.map(symbols).join('')}${rows.length?'':'<text x="150" y="75" text-anchor="middle" fill="white" font-size="14">No shots yet</text>'}
   </svg>
   ${rows.length?'<select class="pick shotChoice" aria-label="Review a shot for '+esc(title)+'">'+picks+'</select><div class="shotDetail" aria-live="polite"></div>':''}
  </div>`
 }
 function bindShots(panel,records){
  const select=panel.querySelector('.shotChoice');if(!select)return;
  const pins=panel.querySelectorAll('.shotPin'),detail=panel.querySelector('.shotDetail');
  select.onchange=()=>{
   const i=+select.value,r=records[i],p=placement(r);
   const label=shotTypes[p.type],strength=Number.isFinite(r.power)?' · '+Math.round(r.power*100)+'% power':'';
   pins.forEach((pin,n)=>pin.classList.toggle('focusShot',n===i));
   // Lift this shot above overlapping attempts without changing the index list.
   pins[i].parentNode.appendChild(pins[i]);
   detail.innerHTML='<small>'+esc(moveNames[r.kind]||'Shot')+' · '+p.dist.toFixed(1)+' m'+strength+'</small><div><b style="color:'+label[1]+'">'+label[0]+'</b> · '+p.where+'</div>'+(profile.hints&&p.type!=='aim'?'<p>'+p.tip+'</p>':'')
  };
  select.onchange()
 }
 function pressureChart(){
  // Use the engine's match-clock samples (3 s). Older checkpoints also have
  // a 2 s ball-position trace. Bound the number of bars on long matches.
  const fromEngine=m.momentum?.length,trace=fromEngine?m.momentum:momentum;
  if(!trace?.length)return '<small>Momentum appears after play starts.</small>';
  const span=Math.max(1,m.time),bins=Math.max(1,Math.min(68,Math.ceil(span/3)));
  const events=(m.shotMap||[]).map(r=>({time:r.time,team:r.team,type:placement(r).type}));
  const goals=notes.map(n=>{const [mins,sec]=n.time.split(':');return {time:+mins*60+Number(sec),team:n.team}});
  const sideColor=t=>t?'#ffaf71':'#49efd9',width=600/bins;
  const values=Array.from({length:bins},(_,i)=>{
   const start=i*span/bins,end=(i+1)*span/bins,scale=trace.length/bins;
   const sample=trace.slice(Math.floor(i*scale),Math.max(Math.floor(i*scale)+1,Math.floor((i+1)*scale)));
   const territory=sample.reduce((a,b)=>a+b,0)/(sample.length*(fromEngine?1:12));
   const shots=events.filter(e=>e.time>=start&&(e.time<end||i===bins-1));
   const weight=shots.reduce((total,e)=>total+(e.team?-1:1),0);
   const value=clamp(territory*.68+weight*.44,-1,1);
   return {value,start,end,shots}
  });
  const rect=values.map(({value,start,end,shots},i)=>{
   const height=Math.abs(value)*47;
   const lead=Math.abs(value)<.075?'Even':(value>0?homeName:awayName)+' pressing';
   const attempts=shots.map(e=>(e.team?awayName:homeName)+' · '+shotTypes[e.type][0]).join(', ');
   const caption=clock(start)+' – '+clock(end)+' · '+lead+(attempts?' · '+attempts:'');
   return '<rect data-caption="'+esc(caption)+'" x="'+(i*width+.4)+'" y="'+(value>0?57-height:57)+'" width="'+(width-.8)+'" height="'+height+'" fill="'+sideColor(value<0)+'" rx="1.5"/>'
  }).join('');
  const markers=goals.map(g=>'<circle cx="'+clamp(g.time*600/span,6,594)+'" cy="'+(g.team?106:8)+'" r="5" fill="#fff" stroke="#061428" stroke-width="1.8"/>').join('');
  const names=[homeName,awayName].map((n,i)=>'<b style="color:'+sideColor(i)+'">'+(i?'↓ ':'↑ ')+esc(n)+'</b>').join('');
  return `<section class="pressureReview"><h3>Match momentum</h3><div class="row">${names}</div>
  <svg class="momentum" role="img" aria-label="Momentum over match time" viewBox="0 0 600 114" preserveAspectRatio="none">
   <path d="M150 0V114M300 0V114M450 0V114M0 31H600M0 83H600" stroke="#aecadc3d" stroke-dasharray="4 3"/>
   ${rect}<path d="M0 57H600" stroke="#d2e5fa99" stroke-width="1.4"/>${markers}
   <path class="pressureCursor" fill="#ffffff1f" stroke="#ffffffad" stroke-width="1.6" d="M1 1H${width-1}V113H1Z"/>
  </svg>
  <div class="row">${(span<4?[0,1]:[0,.25,.5,.75,1]).map(v=>'<small>'+clock(v*span)+'</small>').join('')}</div>
  <input aria-label="Review match pressure over time" type="range" id="pressureTime" min="0" max="${bins-1}" step="1" value="${bins-1}" ${bins===1?'disabled':''}>
  <output for="pressureTime" class="pressureDetail"></output>
  <small>Bars show how close the ball was to each goal, with extra weight for shots. White dots mark goals.</small></section>`
 }
 function bindPressure(){
  const slider=$('#pressureTime');if(!slider)return;
  const graph=$('.pressureReview .momentum'),bars=graph.querySelectorAll('[data-caption]');
  slider.oninput=()=>{
   const i=+slider.value;
   graph.querySelector('.pressureCursor').setAttribute('transform','translate('+600*i/bars.length+' 0)');
   $('.pressureDetail').textContent=bars[i].dataset.caption;
   slider.setAttribute('aria-valuetext',bars[i].dataset.caption)
  };
  graph.onclick=e=>{
   const box=graph.getBoundingClientRect();
   slider.value=clamp(Math.floor((e.clientX-box.left)*bars.length/box.width),0,bars.length-1);
   slider.oninput()
  };
  slider.oninput()
 }
 function analysis(tab='teams'){
  const root=finished?'matchResult':'pauseMenu';
  const back=tab==='teams'||tab==='players'||tab==='maps'?root:'matchAnalysis:players';
  const tabs='<div class="flex">'+[['teams','Teams'],['players','Players'],['maps','Pitch maps']].map(([value,text])=>B(text,'matchAnalysis:'+value,'','small grow '+(tab===value?'primary':''))).join('')+'</div>';
  const roster=byRating();
  const heading='<div class="row"><b>'+esc(homeName)+'</b><b class="lime">'+m.score.join(' – ')+'</b><b>'+esc(awayName)+'</b></div>';
  let html;
  const legend='<div class="shotLegend">'+Object.values(shotTypes).map(([name,color],i)=>'<span><b style="color:'+color+'">'+['●','◆','■','○','×','○'][i]+'</b> '+name+'</span>').join('')+'</div>';
  const plots='<small>View from the shooter. Saves and blocks show contact. Arrows mark shots beyond the chart. Choose a shot below either goal to review it.</small>';
  if(tab==='teams')html=statsTable(metrics);
  else if(tab==='players')html=roster.map((p,i)=>`<button class="row tacticsRow" data-go="matchAnalysis:${i}"><b class="${p.team?'gold':'mint'}">${initials(p.team?awayName:homeName)}</b><span class="grow">${esc(p.name)} · ${esc(p.role)}</span><b>${rating(p).toFixed(1)}</b>${ico('chevron-right')}</button>`).join('');
  else if(tab==='maps'){
   html='<h3>Shot placement</h3>'+legend+'<div class="pitchGrid">'+shotPanel(0)+shotPanel(1)+'</div>'+plots+pressureChart()+
    '<h3>Movement &amp; shot locations</h3><div class="pitchGrid">'+m.stats.map((p,t)=>'<div class="heatTeam"><b>'+esc(t?awayName:homeName)+'</b>'+pitchMap(p,t)+'</div>').join('')+'</div><small>Brighter areas show where players spent more time. Green dots are goals. White dots are other shots.</small>'
  }
  else{
   const p=roster[+tab]||roster[0];
   html='<h3>'+esc(p.name)+' · <b class="lime">'+rating(p).toFixed(1)+'</b></h3><div class="pitchGrid">'+pitchMap(p,p.team)+shotPanel(p.team,p)+'</div><div class="resultStats">'+metrics.slice(1).map(([name,k])=>'<div class="row"><span>'+name+'</span><b>'+st(p,k)+'</b></div>').join('')+'</div>'
  }
  pop('Match centre',tabs+heading+html+B('Back',back,'chevron-left'),back,true);
  if(tab==='maps')bindPressure();
  overlay.querySelectorAll('.shotPanel').forEach((panel,t)=>{
   const player=tab==='maps'?null:roster[+tab]||roster[0];
   bindShots(panel,(m.shotMap||[]).filter(r=>r.team===(player?.team??t)&&(!player||r.id===player.id)))
  })
 }
 function reviewTip(){
  if(!profile.hints||cfg.duel)return '';
  const yours=m.stats[0],theirs=m.stats[1],who=m.locked;
  const message=who?.gk?(who.saves?'Nice stops. Distribute early before their forwards arrive.':'Try staying between the ball and the centre of goal.'):
    who&&who.stamina<.24?'Save some energy by sprinting only when there is space ahead.':
    yours.passes>=4&&yours.completed/yours.passes<.56?'Look for the mint pass target. Amber means a defender could cut out the pass.':
    theirs.onTarget>=yours.onTarget+3?'Cover the middle. Stay between the striker and goal before tackling.':
    !yours.shots?'Switch to a forward, find space and call for a pass.':
    yours.shots>=3&&yours.onTarget/yours.shots<.5?'Take an extra step toward goal and aim inside a post before shooting.':
    theirs.saves>=2?'Their keeper reads your shots. Change corners or swipe up for a chip.':
    yours.completed>5?'Your passing is working. Try a one-two near the box.':'Try a through ball. Hold Pass when a teammate starts a run.';
  return '<p class="reviewCoach"><b class="mint">Coach</b> '+message+'</p>'
 }
 function starPlayer(title='Player of the match'){
  const p=byRating()[0];if(!p)return '';
  const facts=[[p.goals,'goal'],[p.assists,'assist'],[p.saves,'save'],[p.tackles,'tackle'],[p.interceptions,'interception'],[p.completed,'pass']].filter(([n])=>n>0).slice(0,3).map(([n,w])=>'<span><b>'+n+'</b> '+(n===1?w:w==='pass'?'passes':w+'s')+'</span>').join('');
  return `<div class="playerStar" style="--kit:${colors[p.team]};--onKit:${inkOn(colors[p.team])}"><div class="starFace">${portrait(p)}<i>${p.num}</i></div><div class="grow"><small>${title}</small><b>${esc(p.name)}</b><div class="starFacts">${facts}</div></div><strong>${rating(p).toFixed(1)}</strong></div>`
 }
 // Who had the better of each spell. Tall bars are pressure near a goal.
 function flowChart(){
  const trace=m.momentum?.length?m.momentum:momentum;if(!trace?.length||trace.length<3)return '';
  const own=m.momentum?.length?1:12,bins=Math.min(36,trace.length),span=Math.max(1,m.time);
  const bars=Array.from({length:bins},(_,i)=>{
   const part=trace.slice(Math.floor(i*trace.length/bins),Math.max(Math.floor(i*trace.length/bins)+1,Math.floor((i+1)*trace.length/bins)));
   const v=clamp(part.reduce((n,x)=>n+x,0)/part.length/own,-1,1);
   return '<i style="--v:'+Math.max(.05,Math.abs(v)).toFixed(2)+';--kit:'+colors[+(v<0)]+'" class="'+(v<0?'down':'')+'"></i>'
  }).join('');
  const goals=notes.map(n=>{const [a,b]=n.time.split(':');return '<em style="left:'+clamp((+a*60+ +b)/span*100,2,98)+'%;--kit:'+colors[n.team]+'" class="'+(n.team?'down':'')+'"></em>'}).join('');
  return '<div class="flowChart" role="img" aria-label="Match momentum"><small>Momentum</small><div>'+bars+goals+'</div></div>'
 }
 const scoreHead=(tag,end='')=>`<div class="boardHead"><div class="boardClub" style="--kit:${colors[0]}">${badge(kits[0],58)}<b>${esc(homeName)}</b></div><div class="boardScore"><small>${tag}</small><strong><b>${m.score[0]}</b><i></i><b>${m.score[1]}</b></strong>${end}</div><div class="boardClub away" style="--kit:${colors[1]}">${badge(kits[1],58,1)}<b>${esc(awayName)}</b></div></div>`;
 function scorers(){
  if(!notes.length)return '';
  const list=t=>notes.filter(n=>n.team===t).map(n=>'<span>'+esc(n.who)+(n.own?' (OG)':'')+' <b>'+n.time+'</b></span>').join('');
  return '<div class="scorers"><div>'+list(0)+'</div>'+ico('goal',16)+'<div>'+list(1)+'</div></div>'
 }

 // Ticks stay fixed at 1/60 s on every screen. The picture is drawn as often as the screen asks for one.
 // Poll every frame so short button presses still register in Low power.
 let measuredFPS=0,draws=0,measureAt=0,radarAt=0,netTime=0,drawn=0,late=0,quick=0,ceiling=0;
 function resetTiming(){
  draws=0;governor.reset();netTime=now=measureAt=performance.now();drawn=radarAt=0;late=quick=0;pace.reset();tween.reset()
 }
 function telemetry(){
  return {fps:measuredFPS,renderer:view.renderer?'3d':'2d',width:canvas.width,height:canvas.height,paused,replayMB:tape?.megabytes()||0,seconds:m.time,lowPower:!!profile.lowPower}
 }
 // 0 means every refresh. A 90 or 120 Hz screen that keeps missing its slots settles on 60.
 function frameLimit(gap){
  if(profile.lowPower)return 30;
  if(!option('fullRate')||ceiling)return 60;
  if(gap<.0125)quick++;else if(gap<.03&&quick>40)late++;
  if(late>26){if(late>quick*.22){ceiling=60;return 60}late=quick=0}
  return 0
 }
 let loop=0;
 function schedule(){const id=loop;frameID=requestAnimationFrame(t=>{if(id===loop)animate(t)})}
 function animate(t){
  if(stopping||paused)return;
  schedule();
  // Behind the loading cover, draw real frames so shaders and textures are ready, but hold the clock.
  if(covered()){
   if(t-drawn>60){drawn=t;if(intro!==null)view.setCameraMode?.('flyover',0,1);view.render(field,1e-3)}
   now=netTime=t;pace.reset();return
  }
  pollControllers();if(paused||stopping)return;
  // Exchange inputs even on frames skipped by the low-power renderer.
  if(net){
   const dt=snapTime(clamp((t-netTime)/1000,0,.15)),before=m.elapsed;netTime=t;
   if(!local){
    // The host hands over whole ticks, so both sides keep the same clock and neither runs an uneven number per frame.
    const due=pace.feed(dt);if(due)tween.capture(m);
    net.advance(due*TICK,controlInput());spanTicks=due||spanTicks
   }else net.advance(dt,controlInput());
   ticker++;
   if(paused||stopping||before===undefined)return
  }
  const limit=frameLimit((t-now)/1000);
  if(limit&&t-drawn<1000/limit-4&&m.phase!=='end')return;
  drawn=t;
  if(t-measureAt>=1000){
   measuredFPS=Math.round(1000*draws/(t-measureAt));draws=0;measureAt=t
  }
  draws++;
  view.idle=t-now>600||document.hidden||!document.hasFocus();
  if(profile.quality==='auto'&&view.renderer&&intro===null&&!reel)governor.feed(t-now);
  const elapsed=snapTime(Math.min(.15,Math.max(0,(t-now)/1000)));now=t;
  if(intro!==null){drawIntro(elapsed);return}
  if(curtain&&curtain.step(elapsed)>=1){curtain.remove();curtain=null}
  if(reel){
   const busy=reel.tick(elapsed);
   if(!reel?.done){now=t;return}
   if(!busy)reel=null;
   if(m.phase==='end'){finish();return}
  }
  const rate=net?1:tempo(elapsed);
  if(!net){
   const input=controlInput(),second=controlInput(1);
   let due=pace.feed(elapsed,rate);spanTicks=1;
   while(due-->0){
    if(!due)tween.capture(m);
    m.step(TICK,input,second);ticker++;
    if(lesson){
     const outcome=lesson.tick(m,input);
     if(outcome){stop();lesson.finish(outcome);return}
    }else tape.record(m,ticker%(60/fps)===1||m.phase==='end');
    if(celebratingKeeper){
     const value=(m.elapsed-celebrationTime-.5)/.84;
     celebratingKeeper.saveCelebration=value>0&&value<=1?value:0;
     if(value>1)celebratingKeeper=null
    }
    if(ticker%120===0)momentum.push(clamp((m.ball.x-cx)*24/L,-12,12));
    if(ticker%300===0&&m.phase!=='end')checkpoint();
    if(goalInfo&&autoReplay()&&(m.phase!=='goal'||m.wait<=.06)&&m.phase!=='end'){if(goalReplay())break}
    if(pendingReplay){const q=pendingReplay;pendingReplay=null;if(m.phase==='restart'&&momentReplay(q))break}
    if(m.phase==='break'||m.phase==='end')break
   }
  }
  const dt=Math.max(1e-4,elapsed*rate);
  tween.draw(m,net&&local||reel||m.phase==='end'||m.phase==='break'?1:pace.blend(spanTicks),()=>{view.render(field,dt);if(rate<1)restCounter(view);guidesFrame()});
  if(reel&&!reel.done)return;
  controls();if(touch&&m.elapsed-touch.at>.24)judgeTouch();
  if(t>=radarAt){mini();radarAt=t+31}
  board.tick(elapsed);
  if(m.phase==='end'){
   if(net){freeze();finished=true;net.finished();return}
   if(lesson){stop();lesson.finish({points:0});return}
   finish();return
  }
  if(m.phase==='break')pause()
 }
 let spanTicks=1,curtain=null;
 // A wipe that is still leaving the screen must not stay behind when the clock stops.
 function tidyScreen(){if(reel?.done){reel.drop();reel=null}curtain?.remove();curtain=null}
 function freeze(){
  if(stopping||paused)return;
  tidyScreen();paused=true;loop++;cancelAnimationFrame(frameID);reset();audioGame.stadium(false)
 }
 function pause(){
  if(stopping||paused||finished)return;
  if(net){net.pause();return}
  skipOpen();checkpoint();freeze();pauseMenu()
 }
 function formationChoices(n){
  if(typeof shapes!=='undefined'&&shapes[n])return shapes[n];
  const choices={2:['1'],3:['1-1','2'],4:['1-1-1','2-1','1-2'],5:['2-1-1','1-2-1','2-2'],6:['2-1-2','2-2-1','1-3-1','3-1-1'],7:['2-2-2','3-2-1','2-3-1'],8:['2-3-2','3-3-1'],9:['3-3-2','2-4-2'],10:['3-3-3','4-3-2'],11:['4-3-3','4-4-2','3-5-2','4-2-3-1']};
  return choices[n]||[]
 }
 let bench=0;
 function tactics(team=0){
  if(finished||stopping)return;
  if(!paused)pause();
  bench=team;
  const roster=m.teams[team],tactic=m.tactics?.[team],shape=m.formation?.[team];
  const list=['balanced','attack','defend','press','counter','possession','wide'];
  const pick=(val,sel,action)=>B(val[0].toUpperCase()+val.slice(1),action+':'+val,'','small '+(sel===val?'primary':''));
  const available=m.bench?.[team]?.length;
  const canSet=m.phase==='restart'&&m.next===team;
  const rosterHTML=roster.map(p=>{
   const out=p.out;
   return `<div class="row tacticsRow"><span class="dim">#${p.num}</span><b class="grow">${esc(p.name)} <small>${esc(p.role)} · ${p.ovr}</small></b>
    <span class="${out?'danger':p.stamina<.35?'gold':'mint'}">${out?'OFF':Math.round(p.stamina*100)+'%'}</span>
    ${!out&&!cfg.manager&&!team?B(m.locked===p?'Unlock':'Lock','lockOn:'+p.slot,'','small') :''}
    ${!out&&canSet?B(m.restartPlayer===p?'Taking':'Take','taker:'+p.slot,'','small'):''}
    ${!out&&available?B('Sub','subOut:'+p.slot,'','small'):''}</div>`
  }).join('');
  pop('Team tactics',`<div class="row"><h3 class="mint">${esc(team?awayName:homeName)}</h3>${cfg.duel?B('Switch team','otherTeam','repeat-2','small'):''}</div>
  <div class="flex">${list.map(v=>pick(v,tactic,'setStyle')).join('')}</div>
  <div class="flex">${formationChoices(roster.length).map(v=>pick(v,shape,'setShape')).join('')}</div>
  <div>${rosterHTML}</div>
  <p class="dim">${cfg.manager?'Manage the lineup while your team plays.':'Lock a player to stay with them throughout the match. Tap Locked to return to team play.'}</p>
  ${B(m.phase==='break'?'Start second half':'Resume','resume','play','primary')}`,'pauseMenu',true)
 }
 let slot;
 function subOut(i){
  slot=i;
  pop('Replace '+esc(short(m.teams[bench][i])),m.bench[bench].map((p,j)=>B(esc(p.name)+' · '+p.role+' · '+p.ovr,'subIn:'+j,'replace')).join('')+B('Back','sameTeam','chevron-left'),'sameTeam')
 }
 function tacticalChange(kind,v){
  const player=m.teams[bench][v];
  let ok;
  switch(kind){
  case 'style':ok=m.setTactic(v,bench);break;
  case 'shape':ok=m.setFormation(String(v),bench);break;
  case 'lock':ok=m.setLock(m.locked===player?null:player,bench);break;
  case 'taker':ok=m.setTaker(player,bench);break;
  case 'sub':ok=m.substitute(slot,v,bench);break
  }
  tactics(bench);if(ok===false)toast('Change unavailable. Check position and substitutes.')
 }
 function pauseMenu(){
  if(lesson){
   pop('Training paused',B('Resume','resume','play','primary')+B('Retry','againLesson','rotate-ccw')+B('Game controls','controlSettings','gamepad-2')+B(lesson.skip||'End training','leaveLesson','home'),'resume');
   padPauseHint();return
  }
  const half=m.phase==='break',clips=tape.markers.length;
  if(half){
   pop('Half time',scoreHead(esc(cfg.venue===12?cfg.stadium?.name:venues[venue]))+scorers()+'<div class="boardGrid"><div>'+statsTable([metrics[0],metrics[3],metrics[4],metrics[7],metrics[11]])+'</div><div>'+starPlayer('Best so far')+flowChart()+reviewTip()+'</div></div>'+
    '<div class="flex boardGo">'+B('Start second half','resume','play','primary xl playicon grow')+'</div><div class="flex">'+(clips?B('Highlights','autoReel','clapperboard','grow'):'')+B('Tactics & subs','touchTactics','users','grow')+B('Match centre','matchAnalysis','chart-column','grow')+'</div><div class="flex">'+B('Controls','controlSettings','gamepad-2','grow')+B(profile.sound?'Mute sound':'Enable sound','gameSound',profile.sound?'volume-2':'volume-x','grow')+B('Quit match','quit','home','grow')+'</div>','resume',true)
  }else pop('Match paused',`<div class="row pauseScore"><b>${esc(homeName)}</b><strong>${m.score.join(' – ')}</strong><b>${esc(awayName)}</b><span class="mint">${clock(Math.ceil(m.duration-m.time))}</span></div>${B('Resume','resume','play','primary xl playicon')}<div class="flex">${B('Tactics & subs','touchTactics','users','grow')}${B('Match centre','matchAnalysis','chart-column','grow')}</div>${!cfg.manager&&m.phase==='play'?B('Choose a move','moveBook','star'):''}${tape.frames.length?B('Highlights & replay','replayList','clapperboard'):''}${B('Controls','controlSettings','gamepad-2')}<div class="flex">${B(profile.sound?'Mute sound':'Enable sound','gameSound',profile.sound?'volume-2':'volume-x','grow')}${B(option('autoReplay')?'Goal replays on':'Goal replays off','replaySwitch','rotate-ccw','grow')}</div>${B('Quit match','quit','home')}`,'resume');
  padPauseHint()
 }
 function resume(){
  if(!paused||finished||stopping)return;
  if(m.phase==='break')m.resumeHalf();
  clearInterval(padTimer);padTimer=null;padReason='';
  const pads=gamepads();syncPads(pads,true);
  if(sharedDevice&&pads.length===1&&seats[0]){seats[1]=seats[0];seats[0]=null}
  for(const seat of seats){
   if(!seat)continue;
   const pad=pads.find(d=>d.index===seat.index);
   seat.down=seat.opts.buttons.map(n=>padButton(pad,n))
  }
  if(!net)closePop();
  paused=false;resetTiming();audioGame.stadium(true);wake(5);loop++;schedule()
 }
 function replayList(){
  const items=tape.markers.map((event,i)=>`<button class="row tacticsRow" data-go="watchClip:${i}"><b class="${event.team?'gold':'mint'}">${event.tag}</b><span class="grow">${esc(event.title)}</span>${ico('circle-play')}</button>`).join('');
  pop('Highlights',`<div class="flex">${B('Instant replay','recentClip','rotate-ccw','grow')}${B(finished?'Match replay':'Replay so far','allClip','clapperboard','grow')}</div>
   ${items?B('Play highlights','autoReel','play','primary')+items:'<p class="dim">Every goal, save and shot off the post appears here.</p>'}
   ${B('Back',finished?'matchResult':'pauseMenu','chevron-left')}`,finished?'matchResult':'pauseMenu',true)
 }
 function replay(i=-2){
  if(stopping||playing||!paused||!tape.frames.length)return;
  const clips=(i==='all'?tape.markers.map((v,j)=>tape.clip(j)):[tape.clip(i)]).filter(v=>v.frames.length);
  if(!clips.length)return;
  closePop();$('#playHUD').hidden=true;
  const cover=$('#reel');if(cover)cover.hidden=true;
  playReel(clips,()=>view,()=>canvas,()=>{
   view.setCameraMode?.('normal',0,c.zoom/100);view.render(m,0);
   refresh();$('#playHUD').hidden=false;if(cover)cover.hidden=false;finished?results():pauseMenu()
  })
 }
 // Half-time and full-time highlights run by themselves, so they need their own clock while the match is stopped.
 function autoReel(){
  if(stopping||playing||reel||!paused)return;
  const back=()=>{showing=false;finished?results():pauseMenu()};
  closePop();
  if(!montage(finished?'Highlights':m.phase==='break'?'First half':'So far',back)){back();return}
  showing=true;clearInterval(padTimer);padTimer=null;audioGame.stadium(true);
  let last=performance.now(),down=true;
  const step=t=>{
   if(stopping||!reel)return;
   requestAnimationFrame(step);
   const dt=snapTime(clamp((t-last)/1000,0,.15));if(profile.lowPower&&dt<.03)return;last=t;
   const any=gamepads().some(pad=>pad.p.buttons.some((_,i)=>padButton(pad,i)));
   if(any&&!down)skipAhead();down=any;
   const busy=reel.tick(dt);
   if(reel?.done&&!busy){reel=null;if(paused)audioGame.stadium(false)}
  };
  requestAnimationFrame(step)
 }
 let photoFrame,photoTime;
 function ceremony(){
  closePop();$('#playHUD').hidden=true;
  const layer=document.createElement('div');layer.id='ceremony';
  view.championship=!!result.championship;view.winningTeam=result.championIndex>=0?result.championIndex:view.championship?0:result.winningTeam??+(m.score[1]>m.score[0]);
  const title=view.championship?'Champions':m.score[0]===m.score[1]&&result.winningTeam==null?'Full time':'Victory';
  const team=view.winningTeam?awayName:homeName;
  const colors=['#caff32','#ffbe3e','#fff4be','#71ede9','#ef7697'];
  layer.innerHTML='<div class="trophyHead">'+ico('trophy',53)+'<div><b>'+esc(team)+'</b><h2>'+title+'</h2></div></div><div class="confetti">'+Array.from({length:65},(_,i)=>'<i style="left:'+(i*37%100)+'%;background:'+colors[i%5]+';animation-delay:'+((i*13%35)/18)+'s"></i>').join('')+'</div><div class="flex">'+B('Save team photo','saveTeamPhoto','camera')+B('Continue','matchResult','check','primary')+'</div>';
  live.append(layer);photoTime=performance.now();sfx('applause');
  if(profile.lessMotion||cfg.reducedMotion){layer.querySelector('.confetti').remove();photoTick(photoTime+5000)}
  else photoTick(photoTime)
 }
 function photoTick(t){
  view.setCameraMode?.('victory',Math.min(1,(t-photoTime)/2500),1);view.render(m,.03);
  if(t-photoTime<5000)photoFrame=requestAnimationFrame(photoTick)
 }
 function saveTeamPhoto(){
  view.setCameraMode?.('victory',1,1);view.render(m,0);const out=document.createElement('canvas');out.width=canvas.width;out.height=canvas.height;
  const ctx=out.getContext('2d'),w=out.width,h=out.height;
  ctx.drawImage(canvas,0,0);ctx.fillStyle='#061526d9';ctx.fillRect(0,0,w,h*.16);
  ctx.fillStyle='#caff32';ctx.textAlign='center';ctx.font='bold '+Math.floor(h*.063)+'px Barlow, sans-serif';
  ctx.fillText(homeName+'   '+m.score.join(' – ')+'   '+awayName,w/2,h*.102,w*.92);
  out.toBlob(blob=>download(blob,'StrikeClub-Team.png'))
 }
 function closePhoto(){
  cancelAnimationFrame(photoFrame);
  if($('#ceremony')){$('#ceremony').remove();$('#playHUD').hidden=false;view.setCameraMode?.('normal',0,c.zoom/100);view.render(m,0)}
 }

 function finish(){
  if(finished)return;
  tidyScreen();finished=paused=true;loop++;cancelAnimationFrame(frameID);tape.settle();scene='result';reset();audioGame.stadium(false);
  if(cfg.shootout&&m.score[0]===m.score[1]){
   if(!cfg.resume?.penalties)cfg.resume={engineState:m.exportState(),notes,shots,momentum,subbed,penalties:null};
  }else checkpoint(true);
  const best=tape.markers.map((_,i)=>i).reverse().slice(0,18).map(i=>tape.clip(i));
  if(best.length)patchArchive(cfg.saveKey||'home',best);
  (window.settleMatch||settleMatch)(cfg,m,data=>{result=data;if(data.championship)ceremony();else results()})
 }
 function results(){
  closePhoto();
  const again=esc(result.button||'Rematch');
  // The board above already shows the score, so keep only what the line adds to it.
  const extra=String(result.line||'').replace(homeName+' '+m.score[0]+' – '+m.score[1]+' '+awayName,'').replace(/^ · | · $/g,'').replace(' ·  · ',' · ').trim();
  pop('Full time',scoreHead(esc(result.title))+scorers()+(extra?'<p class="resultLine">'+esc(extra)+'</p>':'')+
   '<div class="boardGrid"><div>'+statsTable([metrics[0],metrics[3],metrics[4],metrics[7],metrics[11]])+'</div><div>'+starPlayer()+flowChart()+reviewTip()+'</div></div>'+
   '<div class="flex boardGo resultGo">'+B(again,'matchContinue',result.action&&result.action!=='quick'?'chevron-right':'rotate-ccw','primary xl grow')+B('Home','endHome','home','xl')+'</div>'+
   '<div class="flex">'+(tape.markers.length?B('Highlights','autoReel','clapperboard','grow'):'')+B('All replays','replayList','rotate-ccw','grow')+B('Match centre','matchAnalysis','chart-column','grow')+B('Team photo','victoryPhoto','camera','grow')+'</div>','endHome',true);
  overlay.querySelector('.dialog').classList.add('fullTime')
 }
 function stop(){
  if(stopping)return;
  clearInterval(padTimer);padTimer=null;
  if(!net)try{window.scFinishTelemetry?.(telemetry())}catch{}
  if(!finished)checkpoint(true);stopping=true;reel?.drop();reel=null;curtain?.remove();captions.disconnect();if(window.scCaption===caption)window.scCaption=null;closePhoto();cancelAnimationFrame(frameID);bindings.forEach(f=>f());reset();audioGame.stadium(false);view.dispose();live.innerHTML='';live.hidden=true;club.hidden=false;contest=null;closePop()
 }
 function camera(){
  view.wide=wide=!wide;
  if(!net){profile.wide=wide;save()}
  show(wide?'Wide camera':'Action camera')
 }
 let orientation=axes();
 function relayout(){
  const rotated=axes()!==orientation;orientation=axes();
  if(playing)return;
  // A replay carries on in the new shape. Live play stops so nobody loses the ball to a turning screen.
  if(rotated&&ready()&&!cfg.manager){padReason='Screen rotated. Your controls are ready.';pause()}
  refresh();view.resize();
  if(reel&&!reel.done&&reel.playing)reel.resize();
  else if(paused)view.render(field,0);
  shareHud()
 }
 on(window,'resize',relayout);
 on(window,'orientationchange',()=>{reset();if(ready()&&!cfg.manager){padReason='Screen rotated. Your controls are ready.';pause()}});
 on(document,'visibilitychange',()=>{if(document.hidden)pause()});
 on(window,'pagehide',pause);on(window,'blur',()=>{if(!document.hidden&&ready())pause()});
 contest=net?{m,padTeam,padKey,telemetry,pause,stop:()=>net.exit(),camera,refresh}:
  {m,padTeam,padKey,telemetry,leaveLesson(){stop();lesson.exit()},againLesson(){stop();lesson.retry()},ceremony,saveTeamPhoto,replay,replayList,autoReel,skipAhead,proceed(){stop();route(result.action||'quick')},skipOpen,analysis,pause,resume,stop,camera,pauseMenu,refresh,results,moveBook,moveNow,tactics,subOut,tacticalChange,otherTeam:()=>tactics(1-bench),sameTeam:()=>tactics(bench),unlock(){m.setLock(null);resume()}};
 syncPads(gamepads(),true);refresh();controls();mini();
 if(!net){audioGame.stadium(true);beginIntro();checkpoint()}
 if(lesson){
  const panel=document.createElement('div');panel.id='trainingCoach';
  panel.innerHTML='<div class="lessonBrief"><b></b><span></span></div>'+B(lesson.skip||'End','leaveLesson','','small');
  $('#playHUD').append(panel);
  const brief=(title,copy,focus)=>{
   panel.querySelector('.lessonBrief b').textContent=title;panel.querySelector('.lessonBrief span').textContent=copy;
   hud.querySelectorAll('.learning').forEach(b=>b.classList.remove('learning'));
   if(focus)$('#'+focus)?.classList.add('learning')
  };
  $('#coachTip').hidden=true;$('#playHUD [data-go="touchTactics"]').hidden=true;if(m.duration>1500)$('.bugClock').hidden=true;
  lesson.start(m,brief,show);controls();mini()
 }else if(net){
  $('#playHUD').classList.add('netMatch');
  score.querySelectorAll('.bugTeam')[local].classList.add('localClub');
  show((local?'← Attack left':'Attack right →')+'<small>'+esc(local?awayName:homeName)+' · Lime ring</small>',2.7);
  net.bind(m,{event,freeze,resume,stop});
  if(paused||stopping||frameID!=null)return;
  audioGame.stadium(true)
 }else if(intro===null)welcome();
 resetTiming();schedule()
}
window.startMatch=startMatch;
window.startPractice=lesson=>startMatch(false,lesson);
Object.assign(handlers,{
 controlSettings,padSetup,layoutPad,defaultLayout:()=>editPad?.reset(),finishLayout:()=>editPad?.done(),
 resetPad(){profile.controls={};save();contest?.refresh();controlSettings()},
 pause:()=>contest?.pause(),resume:()=>contest?.resume(),pauseMenu:()=>contest?.pauseMenu(),camera:()=>contest?.camera(),
 leaveLesson:()=>contest?.leaveLesson(),againLesson:()=>contest?.againLesson(),matchContinue:()=>contest?.proceed(),victoryPhoto:()=>contest?.ceremony(),saveTeamPhoto:()=>contest?.saveTeamPhoto(),
 replayList:()=>contest?.replayList(),recentClip:()=>contest?.replay(-2),allClip:()=>contest?.replay(-1),bestClips:()=>contest?.replay('all'),autoReel:()=>contest?.autoReel(),replaySwitch(){profile.autoReplay=profile.autoReplay===false;save();contest?.pauseMenu()},watchClip:i=>contest?.replay(i),
 skipOpen:()=>contest?.skipOpen(),matchAnalysis:k=>contest?.analysis(k),matchResult:()=>contest?.results(),
 matchHelp:guide,moveBook:()=>contest?.moveBook(),moveNow:k=>contest?.moveNow(k),unlockPlayer:()=>contest?.unlock(),
 touchTactics:()=>contest?.tactics(),sameTeam:()=>contest?.sameTeam(),otherTeam:()=>contest?.otherTeam(),
 setStyle:v=>contest?.tacticalChange('style',v),setShape:v=>contest?.tacticalChange('shape',v),lockOn:i=>contest?.tacticalChange('lock',i),
 taker:i=>contest?.tacticalChange('taker',i),subOut:i=>contest?.subOut(i),subIn:i=>contest?.tacticalChange('sub',i),
 gameSound(){profile.sound=!profile.sound;save();audioGame.activate();contest.pauseMenu()},
 quit(){pop('Quit match?','<p>Leaving ends this match. Your club record and cup progress will stay the same.</p>'+B('Keep playing','resume','play','primary')+B('Quit match','endHome','home'),'pauseMenu')},
 endHome(){contest?.stop();backHome()}
});
})();
