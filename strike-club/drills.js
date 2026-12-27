/* STRIKE CLUB | training ground. Uses the same pitch, players and camera units as match play. */
(function (global) {
'use strict';
const { PI, sin, cos, floor, min, max, abs, hypot, atan, sign }=Math;
const clamp=(n,a,b)=>min(b,max(a,n)), lerp=(a,b,t)=>a+(b-a)*t;
const ease=n=>n*n*(3-2*n), TAU=PI*2;
const lime='#ccff32', ink='#071622', teal='#48f1cb', red='#ff7257';
const go=(ctx,x,y,r,a=0,b=TAU)=>{ctx.beginPath();ctx.arc(x,y,r,a,b);};
const names=['Penalty Shootout','Moving Targets','Dribble Rush','Free Kick Master','Crossbar Challenge','Goalkeeper Hero','One-on-One','Passing Challenge','Keepy-Uppy','Long Shot Challenge','Corner King','Volley Challenge','Header Challenge','Speed Trial','Skill School','Beat the Clock','Defender Challenge','Precision Passing','Soccer Bowling','Sudden Death','Last Man Standing','Crazy Goalkeeper','Three Lives','Golden Goal','Impossible Shot'];
global.skillGames=names;
const badges=['Rounds','Kicks','Gates'];
const caps=global.skillCaps=[10,24,10,6,6,8,3,10,20,6,6,6,6,10,6,10,6,6,10,10,6,6,12,1,5];
const ranges=[5,8,10,6,6,8,3,10,20,6,6,6,6,10,6,10,6,6,3,10,6,6,12,1,5];
global.penalties=(options,finish,exit)=>global.startDrill(options.root,{...options,id:0,finish,exit});

global.startDrill=function(container,options) {
  const {id,kit,player,record=0,venue=0,quality="auto"}=options, ico=global.ico||(()=>''), T=global.THREE;
  const kind=options.mode, family=kind==='family',single=kind==='single',saves=kind==='threeSaves'||id===5;
  const penalty=id===0,targets=id===1,rush=id===2||id===13, wall=id===3||id===24, air=id>=10&&id<=12, bowling=id===18,juggle=id===8;
  const n=single?1:kind==='threeSaves'?3:ranges[id],cap=kind?n:caps[id],easy=!!options.easy;
  const title=kind?({family:'Family shootout',single:'Deciding kick',threeSaves:'Save the shots',shootout:'Tiebreaker'})[kind]:names[id];
  let lives=3,clock=easy?33:26,clockStarted=false,bend=0,drag,volleyPhase=0,airMiss=false,pins=[],jongleV=0,gravity=8.6,runnerBoost=0;
  const barrier=[];
  const sound=name=>{if(options.sfx)options.sfx(name)};
  const root=document.createElement('section');
  root.className='sc-training'; root.setAttribute('aria-label',title);
  root.innerHTML=`
    <canvas class="dt-world" aria-hidden="true"></canvas>
    <canvas class="dt-overlay ${rush?'dt-steer':''}" aria-label="${rush?'Drag to steer':'Tap to aim and release to shoot or save'}"></canvas>
    <div class="dt-topbar">
      <div class="dt-readout"><div><span class="dt-label">${kind?'Match day':'Best '+record+' / '+cap}</span><strong class="dt-head">${title}</strong></div></div>
      <div class="dt-score" aria-live="polite"></div>
      <button type="button" aria-label="Pause training" class="dt-break">${ico('pause',24)}</button>
    </div>
    <div class="dt-tip"><span class="dt-step"></span><span class="dt-hint"></span></div>
    <div class="dt-result" aria-live="polite" hidden></div>
    <div class="dt-handoff" hidden><div class="dt-window"><div class="dt-title dt-next"></div><p>Choose a spot in the goal without showing the other player.</p><button type="button" class="dt-ready">Ready</button></div></div>
    <div class="dt-dialog" role="dialog" aria-modal="true" aria-label="Training paused" hidden>
      <div class="dt-window">
        <div class="dt-label">${title}</div><div class="dt-title">Paused</div>
        <button type="button" class="dt-go">${ico('play',22)} Resume</button>
        <button type="button" class="dt-quit">${ico('home',22)} Quit drill</button>
      </div>
    </div>`;
  container.appendChild(root);
  const get=cls=>root.querySelector('.dt-'+cls);
  const overlay=get('overlay'), c=overlay.getContext('2d'), dialog=get('dialog');
  const heading=get('step'), hint=get('hint'), scoreBox=get('score'), result=get('result');
  const away={primary:'#fe583a',secondary:'#f1f4ff',shorts:'#25163d',pattern:'band'};
  let field, canvas=get('world');
  if(quality!=='2d'&&global.Stadium) {
    try {
      field=new global.Stadium(canvas,{venue,kits:[kit,away],quality,stadium:options.stadium,weather:options.weather,ballColor:options.ballColor});
      field.manual=true;
    } catch(e) {
      console.warn('Training using canvas pitch',e);
      const alt=canvas.cloneNode(false); canvas.replaceWith(alt); canvas=alt;
    }
  }
  if(!field)field=new CanvasPitch(canvas,kit,venue);
  let camera=field.camera,slowFrames=0,settled=0;
  function useCanvas(){
    if(!field.renderer||dead)return;
    const old=field, alt=canvas.cloneNode(false);canvas.replaceWith(alt);canvas=alt;
    field=new CanvasPitch(canvas,kit,venue);camera=field.camera;size();old.dispose();options.onSlow?.();
  }
  const ball={x:52,y:19,z:.16,vx:0,vy:0,vz:0};
  const makePlayer=(data,team,slot)=>Object.assign({kick:0,jump:0,dive:0,stretch:0,feint:0,cheer:0,celebrate:false,stamina:1,vx:0,vy:0,x:59.5,y:19,angle:PI,team,slot},data);
  const homeGK=makePlayer({...options.keeper||player,role:'GK',num:options.keeper?.num||1},0,0);
  const awayGK=makePlayer({...player,role:'GK',num:1,id:-78,skin:'#985432',hair:'#281818'},1,0);
  const runner=makePlayer({...player,angle:0,x:3.6,y:19},0,3);
  const m={time:0,phase:'play',ball,players:[],selected:null,owner:null};
  const marks=[],cpu=[],vector=new T.Vector3();
  let w=0,h=0,dpr=1,frame=0,prev=0,paused=false,dead=false,done=false;
  let stage='ready', time=0, points=0, round=0, defending=saves, keeper=awayGK;
  let target, targetPhase=0, targetAtKick=0, timer=0, cam={};
  let aim=null,pointer=null,shot=null,goals=0,misses=0,pointsThis=0;
  const prior=options.progress;
  if(kind==='shootout'&&prior){
    ({points,round,defending,goals,misses}=prior);
    marks.push(...prior.marks);cpu.push(...prior.cpu);
  }
  let lastSide=0, sameSide=0, runnerY=19, gateIndex=0, gates=[],walk=0,feedback=0;
  let keyLeft=false,keyRight=false,courseBands=null;
  const smallMotion=!!global.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const project=(x,y,z=0)=>{
    vector.set(x,z,y).project(camera);
    return {x:(vector.x+1)*w*.5, y:(1-vector.y)*h*.5};
  };
  function prompt(step,copy) { heading.textContent=step; hint.textContent=copy }
  function pips(arr,active) {
    return '<div class="dt-pips">'+Array.from({length:n},(_,i)=>{
      const val=arr[i], mark=val===undefined?(active===i?'now':'future'):
        !val?'fail':!targets||val===3?'done':val===2?'medium':'single';
      return '<i class="dt-'+mark+'"></i>';
    }).join('')+'</div>';
  }
  function refresh() {
    if(family||penalty&&!saves&&!single)scoreBox.innerHTML=`<div><div class="dt-label">${family?'P1':'You'}</div>${pips(marks,defending?-1:round)}</div>
      <div class="dt-points">${goals} <span class="dt-total">–</span> ${misses}</div>
      <div><div class="dt-label">${family?'P2':'CPU'}</div>${pips(cpu,defending?round:-1)}</div>`;
    else scoreBox.innerHTML=`<div><div class="dt-label">${badges[id]||(saves?'Saves':juggle?'Touches':bowling?'Rolls':'Tries')} · ${min(n,marks.length+1)} / ${n}</div>
      ${n>12?'':pips(marks,marks.length)}</div><div class="dt-points">${points}<span class="dt-total"> / ${cap}</span></div>`;
  }
  function flash(copy,good=true) {
    result.textContent=copy; result.classList.toggle('dt-light',!good); result.hidden=false;
  }
  function phase(next) {stage=next;time=0}
  function end() {
    if(done||dead)return;
    done=true;
    const details=penalty?
      (goals>misses?'You win ':goals===misses?'Draw ':'CPU wins ')+goals+'–'+misses+' · '+goals+' '+(goals===1?'goal':'goals')+' · '+(5-misses)+' '+(misses===4?'save':'saves'):
      targets?marks.filter(v=>v===3).length+(marks.filter(v=>v===3).length===1?' bull’s-eye · ':' bull’s-eyes · ')+marks.filter(Boolean).length+' of 8 on target':
      points+' gates cleared · '+longest(marks)+' in a row';
    if(kind)return options.finish(saves?points:goals,misses);
    const report=saves?points+' saves · '+misses+' conceded':juggle?points+' touches':bowling?points+' pins down':id===4?points+' crossbars':rush||id<3?details:points+' goals from '+marks.length+' kicks';
    options.finish(points,report);
  }
  function longest(arr) {
    let count=0,best=0;
    for(const hit of arr) {count=hit?count+1:0;best=max(best,count)}
    return best;
  }

  // Frame both the goal and the spot inside the playable area, in either orientation.
  function size() {
    if(dead)return;
    w=max(1,overlay.clientWidth); h=max(1,overlay.clientHeight);
    dpr=min(2,global.devicePixelRatio||1);
    overlay.width=Math.round(w*dpr); overlay.height=Math.round(h*dpr);
    c.setTransform(dpr,0,0,dpr,0,0);
    field.resize();
    const a=w/h,distance=juggle?5:baseDistance();
    if(rush) {
      const width=18.8;
      const behind=clamp(10.1/a+3.1,9,16);
      const height=behind*.68, fov=2*atan(width/(2*a*hypot(behind,height)));
      cam={behind,height,pitch:atan(height/behind)-atan(.34*Math.tan(fov/2)),fov};
    } else {
      const gh=h<520?.423:.4, bh=h<520?.72:.753;
      const span=8/min(.848*a,1.14), height=targets||distance>13?1.96:1.45;
      const ratio=((bh-gh)*span-1.30+height)/(height-.16);
      const dist=distance*(1+1/(ratio-1));
      cam={height,x:60-dist,pitch:atan((height-1.30)/dist)+atan((.5-gh)*span/dist),fov:2*atan(span/(2*dist))};
    }
    camera.aspect=a; camera.fov=cam.fov*180/PI; camera.updateProjectionMatrix();
    setCamera();
  }
  function setCamera() {
    const push=smallMotion||rush||juggle?0:stage==='flight'?ease(clamp(time/shot.duration,0,1))*.77:stage==='rebound'?.77:0;
    const x=rush?runner.x-cam.behind:cam.x+push;
    camera.position.set(x,cam.height,19);
    camera.lookAt(x+10,cam.height-10*Math.tan(cam.pitch),19);
    camera.updateMatrixWorld(true);
  }
  function fromTap(x,y) {
    const a=project(60,15,2.6), b=project(60,23,0);
    const v=clamp((y-a.y)/(b.y-a.y),0,1), mid=project(60,23,2.6*(1-v));
    return {y:19+clamp((x-w*.5)/(mid.x-w*.5)*4,-3.74,3.74),z:id===4?clamp((b.y-y)*2.6/(b.y-a.y),.19,3.2):clamp(2.6*(1-v),.19,2.38)};
  }
  function roll(x,y,z,dt) {
    ball.vx=(x-ball.x)/dt;ball.vy=(y-ball.y)/dt;ball.vz=(z-ball.z)/dt;
    ball.x=x;ball.y=y;ball.z=z;
  }
  function baseDistance(){return targets||wall?17:id===4?8+round*2:id===9?18+round*2.1:air?10:8}
  let secret=null;
  function handoff(text){
    get('next').textContent=text;get('handoff').hidden=false
  }
  function beginKick() {
    if(kind==='shootout')options.onProgress?.({points,round,defending,goals,misses,marks:marks.slice(),cpu:cpu.slice()});
    phase('ready'); shot=null; pointer=null; aim=null; result.hidden=true;
    bend=0;airMiss=false;volleyPhase=0;secret=null;
    if(id===4||id===9)size();
    Object.assign(ball,{x:60-baseDistance(),y:19,z:.16,vx:0,vy:0,vz:0});
    keeper=defending?homeGK:awayGK;
    m.players=targets?[]:[keeper];
    Object.assign(keeper,{x:59.58,y:19,dive:0,jump:0,stretch:0,cheer:0,celebrate:false,saveCelebration:0});
    if(juggle){
      m.players=[];ball.x=55;ball.z=.95;ball.y=19;jongleV=0;phase('juggle');
      prompt('Keepy-Uppy','Tap the ball. Hit near its centre to keep it steady.');
    }else if(bowling){
      m.players=[];
      if(!pins.length)for(let i=0;i<4;i++)for(let j=0;j<=i;j++)pins.push({x:58.5+i*.42,y:19+(j-i*.5)*.68,out:false});
      prompt('Roll '+(round+1),'Aim along a row. Knock all ten pins down in three rolls.');
    }else if(family){
      handoff((defending?'P2':'P1')+' · Shoot');prompt('Your shot','Tap a spot in the net.');
    }else if(wall){
      barrier.length=0;
      const center=19+(round%2?-.45:.45);
      for(let i=0;i<(id===24?5:3);i++){
       barrier.push(makePlayer({...player,id:-100-i,num:i+2,role:'DF',x:52,y:center+(i-(id===24?2:1))*.63},1,i+1));
      }
      m.players=[keeper,...barrier];
      prompt('Bend it','Drag sideways across the net to curl around the wall. Release to shoot.');
    }else if(id===4){
      m.players=[];prompt(baseDistance()+' m','Aim at the white bar across the top of the goal.');
    }else if(air){
      prompt(id===10?'Corner':id===11?'Volley':'Header','Aim in the net and release when the cross enters the ring.');
    }else if(id===9){
      prompt(baseDistance()+' m','Aim for the top corners. Longer shots can dip.');
    }else if(id===15){
      prompt(Math.ceil(clock)+' seconds','Score as many as you can. Time starts when you shoot.');
    }else if(id===19){
      prompt('Sudden death','One save ends your run. Mix up your aim.');
    }else if(id===21){
      prompt('Crazy keeper','Wait for an opening and hit the other side.');
    }else if(id===22){
      prompt(lives+' lives','Every save costs a life. Aim for the corners.');
    }else if(targets) {
      targetAtKick=0; targetPhase=Math.random()*TAU;
      target=movingTarget(0);
      prompt('Free kick '+(round+1),'Tap just ahead of the target. Center hits earn 3.');
    } else if(defending) {
      target={y:19+(Math.random()<.5?-1:1)*(1.45+1.92*Math.random()),z:.46+Math.random()*1.64};
      timer=max(.76,2.25-round*.204)*(easy?1.4:1);
      prompt('Your save','Tap the ring to dive!');
    } else {
      prompt('Your shot','Tap a corner of the net. Hold to aim.');
    }
    refresh(); setCamera();
  }
  function movingTarget(t) {
    const phi=targetPhase+t*(.31+round*.038);
    return {y:19+sin(phi)*2.92,z:1.3+.32*sin(phi*2.11)};
  }
  function flyPoint(s,u) {
    return {x:lerp(s.x,60,u),y:lerp(s.startYPos??19,s.y,u)+s.bend*sin(PI*u),
            z:lerp(s.startZ??.16,s.z,u)+4*s.arch*u*(1-u)};
  }
  function kick(to) {
    if(stage!=='ready'||rush)return;
    sound('kick');
    const dest=family?secret:defending?target:to;
    const duration=bowling?1.08:wall?.77:id===9?baseDistance()/26:targets?.72-(player.shot||70)*.0012:.565;
    clockStarted=true;
    if(air)airMiss=abs(sin(volleyPhase))>(easy?.51:.31);
    shot={x:ball.x,startYPos:ball.y,startZ:ball.z,y:dest.y,z:bowling?.16:dest.z,duration,bend:wall?bend:targets?(dest.y<19?-.5:.5):0,arch:bowling?0:9.81*duration*duration/8};
    if(id===9)shot.z=max(.2,shot.z-(baseDistance()-17)*.042);
    if(air&&airMiss)shot.z=3.5;
    if(targets)targetAtKick=time;
    else {
      shot.startY=keeper.y;
      if(defending||family) {
        shot.saved=!!to && hypot(to.y-dest.y,(to.z-dest.z)*.76)<1.22+(options.keeper?.keep||76)*.005;
        shot.reach=shot.saved?dest.y:to?.y??19;
        shot.high=shot.saved?dest.z:to?.z??1.1;
      } else {
        const side=abs(dest.y-19)<1.25?0:sign(dest.y-19);
        sameSide=lastSide===side?sameSide+1:1;lastSide=side;
        const reads=.215+min(.42,(sameSide-1)*.14);
        const choose=Math.random()<reads?side:Math.random()<.24?0:Math.random()<.5?-1:1;
        shot.reach=choose===0?19:19+choose*(2.32+Math.random()*.62);
        shot.high=choose===0?1.2:.55+Math.random()*1.38;
        if(id===21){shot.reach=19+sin((m.time+duration)*3.4)*3.4;shot.high=1.2}
        shot.saved=hypot(dest.y-shot.reach,(dest.z-shot.high)*.71)<(easy?.9:1.20)||
          (abs(dest.y-keeper.y)<.63 && dest.z<1.93);
        if(shot.saved){shot.reach=dest.y;shot.high=dest.z}
      }
    }
    if(id===4||bowling||airMiss)shot.saved=false;
    if(wall){
      const q=flyPoint(shot,(52-shot.x)/(60-shot.x));
      const moving=id===24?sin((m.time+duration*.53)*2.3)*1.12:0;
      shot.block=barrier.some(p=>abs(p.y-(p.offset||0)+moving-q.y)<.42&&q.z<(id===24?2.83:2.17));
      if(shot.block)shot.saved=true
    }
    if(bowling)for(const p of pins){p.vx=p.vy=0}
    aim=null;pointer=null;phase('flight');
  }
  function dive(u) {
    const d=ease(clamp((u-.11)/.77,0,1));
    const diff=shot.reach-shot.startY;
    const reach=clamp(diff/1.6,-1,1);
    keeper.y=lerp(shot.startY,shot.reach-reach*1.02,d);
    keeper.dive=reach*d;
    keeper.jump=max(0,shot.high-(1.55-.88*abs(reach)))*d;
    keeper.stretch=d;
  }
  function hit() {
    phase('rebound');
    if(bowling){
      const total=pins.filter(p=>p.out).length;pointsThis=total-points;points=total;marks.push(pointsThis);
      flash(total===10?'All down!':'+'+pointsThis+' pins');refresh();return
    }else if(family){
      pointsThis=+!shot.saved;
      if(defending){cpu.push(pointsThis);misses+=pointsThis}else{marks.push(pointsThis);goals+=pointsThis}
      flash(shot.saved?'Saved!':'Goal!',!shot.saved);sound(shot.saved?'save':'goal')
    }else if(id===4){
      pointsThis=+(abs(shot.z-2.6)<(easy?.25:.16));marks.push(pointsThis);
      flash(pointsThis?'Crossbar!':shot.z>2.6?'Too high':'Too low',!!pointsThis);sound(pointsThis?'post':'miss')
    }else if(targets) {
      const delta=hypot(shot.y-target.y,shot.z-target.z);
      pointsThis=delta<.41?3:delta<.73?2:delta<1.064?1:0;
      marks.push(pointsThis);
      flash(['Just wide','+1 point','+2 points','Bull’s-eye! +3'][pointsThis],!!pointsThis);
      sound(pointsThis===3?'goal':pointsThis?'hit':'miss');
    } else if(defending) {
      pointsThis=+shot.saved;if(saves)marks.push(pointsThis);cpu.push(+!shot.saved);misses+=+!shot.saved;
      flash(shot.saved?'Great save!':'CPU goal',shot.saved);sound(shot.saved?'save':'miss');
    } else {
      pointsThis=+(!shot.saved&&!airMiss);marks.push(pointsThis);goals+=pointsThis;
      if(!pointsThis&&id===22)lives--;
      flash(airMiss?'Missed it!':shot.block?'Wall block':shot.saved?'Saved!':'Goal!',!!pointsThis);sound(pointsThis?'goal':'miss');
    }
    points+=pointsThis;refresh();
    ball.vx=shot.saved||id===4&&pointsThis?-6.5:9;
    ball.vy=-(shot.y-19)*.62;
    ball.vz=shot.saved?1.9:.32;
  }
  function updateKick(dt) {
    if(juggle){
      if(stage==='finish'){if(time>.83)end();return}
      if(!marks.length)return;
      ball.z+=jongleV*dt;jongleV-=gravity*dt;ball.y+=ball.vy*dt;
      if(abs(ball.y-19)>1.68)ball.vy*=-1;
      if(ball.z<.15||points>=cap){ball.z=max(.15,ball.z);phase('finish');flash(points>=cap?'Perfect!':'Down!',points>=cap)}
      return
    }
    if(id===15&&clockStarted){
      clock=max(0,clock-dt);heading.textContent=Math.ceil(clock)+'s';
      if(!clock&&stage==='ready')return end()
    }
    if(wall){
      for(const [i,p] of barrier.entries()){
        const offset=id===24?sin(m.time*2.3)*1.12:0;
        p.y=p.y-(p.offset||0)+offset;p.offset=offset;
        p.jump=stage==='flight'?max(0,sin(time*3.8))*(id===24?.92:.29):0;
      }
    }
    if(stage==='ready') {
      if(air){
        volleyPhase=time*(id===10?1.58:id===11?2:2.46)-PI/2;
        const d=sin(volleyPhase),timed=id===12?1.84:id===11?.77:1.44;
        const projected=project(ball.x,20,timed),extent=min(4.8,w*.43/max(1,projected.x-w*.5));
        ball.y=19+d*extent;ball.z=timed+(id===12?.16:.52)*d*d;
      }
      if(targets)target=movingTarget(time);
      else if(defending&&!family) {
        // Keep the first save untimed so a new player can learn the cue.
        if(round>0&&time>timer+.55)kick(null);
      }else keeper.y=id===21?19+3.4*sin(m.time*3.4):19+.44*sin(m.time*1.92);
    } else if(stage==='flight') {
      const u=min(1,time/shot.duration);
      if(targets)target=movingTarget(targetAtKick+time);
      else dive(u);
      const contact=shot.block?(52-shot.x)/(60-shot.x):shot.saved?.949:1;
      const p=flyPoint(shot,min(u,contact));
      roll(p.x,p.y,p.z,dt);
      if(bowling)for(const pin of pins){
       if(pin.out||hypot(ball.x-pin.x,ball.y-pin.y)>.45)continue;
       pin.out=true;sound('hit');
       for(const other of pins)if(!other.out&&other.x>pin.x&&other.x-pin.x<.6&&abs(pin.y-other.y)<.43)other.out=true
      }
      if(u>=contact)hit();
    } else if(stage==='rebound') {
      ball.vz-=9.81*dt;ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;ball.z+=ball.vz*dt;
      if(ball.x>61.18){ball.x=61.18;ball.vx*=-.19;ball.vy*=.48}
      if(ball.z<.16){ball.z=.16;ball.vz=abs(ball.vz)*.41;ball.vx*=.85;ball.vy*=.85}
      if(!targets)keeper.jump=max(0,keeper.jump-dt*(.32+9.81*time));
      if((penalty||saves)&&shot.saved){
       keeper.dive*=Math.exp(-8*dt);keeper.stretch*=Math.exp(-8*dt);
       keeper.saveCelebration=clamp((time-.27)/.84,0,1);keeper.cheer=keeper.saveCelebration>0?1:0;keeper.celebrate=!!keeper.cheer
      }
      if(time>(id===15?.44:1.14)) {
        if(!penalty||defending||single)round++;
        if(round===n||id===19&&!pointsThis||id===22&&!lives||bowling&&points===10||id===15&&!clock)return end();
        if(penalty&&!saves)defending=!defending;
        beginKick();
      }
    }
  }

  // The dribbler keeps running. A touch chooses a lane, then dragging changes lanes.
  function buildCourse() {
    const flip=Math.random()<.5?1:-1;
    const path=[0,-2.6,.6,3.65,1.18,-2.04,-4.26,-1.22,2.02,-.66];
    gates=path.map((v,i)=>({x:20.9+i*3.8,y:19+v*flip,r:2.27-i*.061}));
    if(id===13)for(const g of gates){g.y=19+(g.y-19)*.69;g.r=1.86}
    runner.x=16.4; runner.y=18.54; ball.x=runner.x+.61; m.players=[runner];
    if(field.scene) {
      const transform=new T.Matrix4(),count=gates.length*2;
      // Flush strips remain behind the runner when passing through a gate.
      courseBands=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({color:0xffffff}),gates.length);
      gates.forEach((g,i)=>{
        courseBands.setMatrixAt(i,transform.makeScale(.285,.026,g.r*2).setPosition(g.x,.024,g.y));
        courseBands.setColorAt(i,new T.Color(i===0?lime:'#e6eced'));
      });
      field.scene.add(courseBands);
      const parts=[
        [new T.BoxGeometry(.54,.068,.54),.034,0x1e2a3c],
        [new T.CylinderGeometry(.035,.208,.68,12),.403,0xff5c1f],
        [new T.CylinderGeometry(.089,.116,.10,12),.477,0xfffefa],
        [new T.CylinderGeometry(.14,.164,.091,12),.277,0xfffefa]
      ];
      for(const [geo,z,col] of parts) {
        const mesh=new T.InstancedMesh(geo,new T.MeshLambertMaterial({color:col}),count);
        gates.forEach((gate,i)=>{
          mesh.setMatrixAt(i*2,transform.makeTranslation(gate.x,z,gate.y-gate.r));
          mesh.setMatrixAt(i*2+1,transform.makeTranslation(gate.x,z,gate.y+gate.r));
        });
        field.scene.add(mesh);
      }
    }
    prompt(id===13?'Speed trial':'Dribble rush',id===13?'Race through the gates in 7 seconds. Drag up to accelerate.':'Touch and drag left or right to start.');
    refresh();
  }
  function startRun() {
    if(stage!=='ready')return;
    phase('run'); sound('whistle');
    prompt('Keep going','Guide the ball between the cones.');
  }
  function steer(x) {
    const unit=project(runner.x,20).x-w*.5;
    runnerY=clamp(19+(x-w*.5)/unit,12.2,25.8);
  }
  function run(dt) {
    if(stage==='ready')return;
    if(stage==='finish') { if(time>.97)return end(); return }
    if(keyLeft||keyRight)runnerY=clamp(runnerY+(+keyRight-keyLeft)*6.6*dt,12.2,25.8);
    runner.vx=id===13?4.46+runnerBoost*3.6:(easy?.89:1)*(3.04+clamp((runner.x-16.4)/38,0,1)*2.46);
    if(id===13)heading.textContent=max(0,7-time).toFixed(1)+'s';
    const quick=7.7+(player.pace||70)*.005+(player.skill||70)*.007;
    runner.vy=clamp((runnerY-.46-runner.y)/.098,-quick,quick);
    runner.x+=runner.vx*dt; runner.y+=runner.vy*dt;
    runner.angle=Math.atan2(runner.vy,runner.vx)*.66;
    walk+=dt*runner.vx*2.42;
    const lift=abs(sin(walk*.52));
    roll(runner.x+.61+.15*lift,runner.y+.46+.22*sin(runner.angle)+.08*sin(walk*.52),.16+.05*lift,dt);
    const oldFeedback=feedback; feedback=max(0,feedback-dt);
    if(oldFeedback>0&&feedback===0)prompt('Gate '+(gateIndex+1),'Guide the ball between the cones.');
    const g=gates[gateIndex];
    if(ball.x>=g.x) {
      const clean=abs(ball.y-g.y)<g.r-.14&&(id!==13||time<=7);
      points+=+clean; marks.push(+clean); gateIndex++;refresh();
      if(courseBands) {
        courseBands.setColorAt(gateIndex-1,new T.Color(clean?teal:red));
        if(gateIndex<n)courseBands.setColorAt(gateIndex,new T.Color(lime));
        courseBands.instanceColor.needsUpdate=true;
      }
      sound(clean?'hit':'miss');
      feedback=.5;
      prompt(clean?'+1 gate':'Missed',clean?'Nice touch!':'Go for the next one!');
      if(gateIndex===gates.length) {
        phase('finish');
        runner.vx=runner.vy=ball.vx=ball.vy=ball.vz=0;
        runner.cheer=points>=6?1:0;
        flash(points===10?'Perfect!':'Finish!');
        sound('whistle');
      }
    }
  }
  function line(x1,y1,x2,y2,color,width) {
    c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.lineWidth=width;c.strokeStyle=color;c.stroke();
  }
  function circle(x,y,r,fill,border,width=2) {
    go(c,x,y,r);
    if(fill) {c.fillStyle=fill;c.fill()}
    if(border){c.strokeStyle=border;c.lineWidth=width;c.stroke()}
  }
  function drawCourse() {
    for(let i=min(gates.length-1,gateIndex+5);i>=max(0,gateIndex-1);i--) {
      const g=gates[i],next=i===gateIndex,passed=i<gateIndex;
      if(passed&&runner.x-g.x>2.85)continue;
      const a=project(g.x,g.y-g.r,.04), b=project(g.x,g.y+g.r,.04);
      const mid=project(g.x,g.y,1.08);
      const col=passed?(marks[i]?teal:red):next?lime:'#ffffff9c';
      c.globalAlpha=passed?.69:1;
      const thick=max(3,abs(b.x-a.x)*.037);
      if(!field.scene) {
        if(!passed&&g.x-runner.x>1.9) {
          line(a.x,a.y,b.x,b.y,'#081a2588',thick+2);
          line(a.x,a.y,b.x,b.y,col,thick);
        }
        for(const p of [a,b]) {
          const h=abs(a.x-b.x)*.175;
          c.beginPath();c.moveTo(p.x-h*.32,p.y);c.lineTo(p.x,p.y-h);c.lineTo(p.x+h*.32,p.y);c.closePath();
          c.fillStyle='#fa5e17';c.fill();line(p.x-h*.16,p.y-h*.42,p.x+h*.16,p.y-h*.42,'#fff',h*.12);
        }
      }
      if(next) {
        const x=mid.x,y=min(h*.473,mid.y)+(smallMotion?0:sin(m.time*5)*3);
        const rad=clamp((b.x-a.x)*.11,14,25);
        c.beginPath();c.moveTo(x-rad*.42,y+rad*.65);c.lineTo(x,y+rad*1.37);c.lineTo(x+rad*.42,y+rad*.65);
        c.fillStyle=lime;c.fill();
        circle(x,y,rad,lime,ink,2);
        c.font='italic 800 '+floor(rad*1.35)+'px "Barlow Condensed",sans-serif';
        c.textAlign='center';c.textBaseline='middle';c.fillStyle=ink;c.fillText(i+1,x,y);
      }
    }
    c.globalAlpha=1;
    if(stage==='finish')return;
    const p=project(runner.x,runnerY,.04);
    const r=clamp(h*.025,13,22);
    if(pointer!==null) {
      const y=h*.797;
      line(w*.17,y,w*.83,y,'#ffffff52',4);
      circle(p.x,y,r,'#071622cc',lime,3);
      line(p.x-r*.57,y,p.x+r*.57,y,'#fff',2);
      for(const s of [-1,1]) {
        line(p.x+s*r*.29,y-r*.3,p.x+s*r*.57,y,'#fff',2);
        line(p.x+s*r*.29,y+r*.3,p.x+s*r*.57,y,'#fff',2);
      }
    }
  }
  function drawKicks() {
    if(stage==='rebound')return;
    const left=project(60,15,2.6), right=project(60,23,0), scale=(right.x-left.x)/8;
    if(bowling){
      for(const pin of pins.filter(p=>!p.out).reverse()){
       const a=project(pin.x,pin.y,.1),b=project(pin.x,pin.y,.91),r=scale*.14;
       line(a.x,a.y,b.x,b.y,ink,r*2.38);line(a.x,a.y,b.x,b.y,'#e3ecff',r*2.01);
       circle(b.x,b.y,r,'white',ink,1);line(b.x-r*.75,b.y+r,b.x+r*.75,b.y+r,'#f54f57',r*.65)
      }
    }else if(air&&stage==='ready'){
      const centre=project(ball.x,19,id===12?1.84:id===11?.77:1.44);
      circle(centre.x,centre.y,scale*.9,null,abs(sin(volleyPhase))<.31?lime:'#ffffffae',5)
    }else if(juggle){
      const p=project(ball.x,ball.y,ball.z);circle(p.x,p.y,max(26,scale*.37),null,lime,2);return
    }else if(targets) {
      const p=project(60,target.y,target.z);
      c.globalAlpha=stage==='flight'?max(.23,1-time/shot.duration):.94;
      circle(p.x,p.y,.97*scale,ink,'#fff',max(2,.035*scale));
      circle(p.x,p.y,.90*scale,'#11bfa8');
      circle(p.x,p.y,.65*scale,'#f7fbff',ink,max(1,.024*scale));
      circle(p.x,p.y,.336*scale,lime,ink,max(2,.03*scale));
      circle(p.x,p.y,.092*scale,ink);
      c.globalAlpha=1;
    } else if(defending&&!family&&stage==='ready') {
      const p=project(60,target.y,target.z), rad=max(24,scale*.555);
      const pct=round===0?1:clamp(1-(time-.55)/timer,0,1);
      const tint=pct<.29?'#ffe06a':lime;
      const pulse=smallMotion?0:(m.time*1.25)%1;
      c.globalAlpha=1-pulse;
      circle(p.x,p.y,rad*(1+pulse*.69),null,tint,3);
      c.globalAlpha=1;
      circle(p.x,p.y,rad,'#071622c9',ink,6);
      if(pct===1)go(c,p.x,p.y,rad);
      else go(c,p.x,p.y,rad,-PI*.5,-PI*.5+TAU*pct);
      c.lineWidth=5;c.strokeStyle=tint;c.stroke();
      circle(p.x,p.y,rad*.52,'#ffffff35','#fff',2);
      circle(p.x,p.y,rad*.20,'#fff');
    }
    if(stage!=='ready'||defending&&!family)return;
    if(aim) {
      const d=targets?.72-(player.shot||70)*.0012:.565;
      const example={x:ball.x,y:aim.y,z:bowling?.16:aim.z,duration:d,bend:wall?bend:targets?(aim.y<19?-.5:.5):0,arch:bowling?0:9.81*(wall?.77:d)**2/8};
      const n=15;
      for(let i=1;i<=n;i++) {
        const t=(i+(smallMotion?.5:(m.time*4)%1))/(n+1);
        const q=flyPoint(example,t), p=project(q.x,q.y,q.z);
        circle(p.x,p.y,clamp(scale*.056,2,7)*(1-t*.55),'white','#04142387',1);
      }
      const p=project(60,aim.y,aim.z);
      circle(p.x,p.y,max(15,scale*.24),null,ink,5);
      circle(p.x,p.y,max(15,scale*.24),null,lime,3);
      circle(p.x,p.y,max(4,scale*.06),lime,ink,1.5);
    } else if(!targets) {
      // Four subtle broadcast-style corner guides mark the tappable area.
      const len=scale*.45, gap=scale*.21;
      c.globalAlpha=smallMotion?.78:.77+.18*sin(m.time*4);
      for(const dx of [-1,1])for(const dy of [-1,1]) {
        const x=(dx>0?left.x:right.x)+dx*gap, y=(dy>0?left.y:right.y)+dy*gap;
        c.beginPath();c.moveTo(x+dx*len,y);c.lineTo(x,y);c.lineTo(x,y+dy*len);
        c.lineWidth=6;c.strokeStyle='#0716229e';c.stroke();
        c.lineWidth=3;c.strokeStyle=lime;c.stroke();
      }
      c.globalAlpha=1;
    }
  }
  function active() {return !dead&&!done&&!paused}
  function frameTick(stamp) {
    if(!active())return;
    if(options.lowPower&&prev&&stamp-prev<31){frame=requestAnimationFrame(frameTick);return}
    if(prev&&field.renderer&&quality==='auto'){
      // The first seconds load textures and compile shaders on every device. Only a long run of slow frames counts.
      const gap=stamp-prev;if(gap<600&&!document.hidden&&document.hasFocus()&&(settled+=gap)>5000){slowFrames=gap>95?slowFrames+1:max(0,slowFrames-3);if(slowFrames>=45)useCanvas()}
    }
    const dt=prev?clamp((stamp-prev)/1000,.0001,.065):1/60;prev=stamp;
    m.time+=dt;time+=dt;
    if(rush)run(dt); else updateKick(dt);
    if(!active())return;
    setCamera();field.render(m,dt);
    c.clearRect(0,0,w,h); c.lineJoin=c.lineCap='round';
    if(rush)drawCourse();else drawKicks();
    frame=requestAnimationFrame(frameTick);
  }
  function pause() {
    if(!active())return;
    paused=true;cancelAnimationFrame(frame);dialog.hidden=false;
    pointer=null;aim=null;keyLeft=false;keyRight=false;
    get('break').disabled=true;
  }
  function resume() {
    if(!paused||dead||done)return;
    dialog.hidden=true;get('break').disabled=false;
    paused=false;prev=0;frame=requestAnimationFrame(frameTick);
  }
  function dispose() {
    if(dead)return;
    dead=true;
    cancelAnimationFrame(frame); observer?.disconnect();
    for(const remove of cleaners)remove();
    field.dispose();
    overlay.width=overlay.height=1;
    root.remove();
  }
  const cleaners=[];
  function on(el,type,fn) {
    el.addEventListener(type,fn);
    cleaners.push(()=>el.removeEventListener(type,fn));
  }
  function coords(e) {
    const rect=overlay.getBoundingClientRect();
    return {x:(e.clientX-rect.left)*w/rect.width,y:(e.clientY-rect.top)*h/rect.height};
  }
  function down(e) {
    if(!active()||pointer!==null||e.button!==0||!['ready','run','juggle'].includes(stage))return;
    e.preventDefault();
    const p=coords(e);
    if(juggle){
      const pt=project(ball.x,ball.y,ball.z),dist=hypot(p.x-pt.x,p.y-pt.y);
      if(dist<max(34,min(w,h)*.093)&&(time>.16||!points)){
       points++;marks.push(1);jongleV=min(4.85,max(1.3,(2.08-ball.z)*2.9));ball.vy=clamp((pt.x-p.x)*.042,-1.38,1.38);
       sound('pass');refresh();time=0;prompt('Touch '+points,'Keep it up. Wait for the ball to drop.')
      }return
    }
    if(defending&&!family){kick(fromTap(p.x,p.y));return}
    drag=p;
    pointer=e.pointerId;
    try {overlay.setPointerCapture(pointer)}catch{}
    if(rush){startRun();steer(p.x)}
    else aim=fromTap(p.x,p.y);
  }
  function move(e) {
    if(!active()||pointer!==e.pointerId)return;
    e.preventDefault();
    const p=coords(e);
    if(rush){steer(p.x);runnerBoost=clamp(1-p.y/h,0,1)}
    else{aim=fromTap(p.x,p.y);if(wall)bend=clamp((p.x-drag.x)*5/w,-3.6,3.6)}
  }
  function release(e) {
    if(!active()||pointer!==e.pointerId)return;
    move(e);pointer=null;
    if(!rush&&aim){
     if(family&&!secret){secret=aim;aim=null;handoff((defending?'P1':'P2')+' · Dive');prompt('Your save','Tap to choose where to dive.');return}
     kick(aim)
    }
  }
  function cancel(e) {
    if(e.pointerId===pointer) {pointer=null; aim=null}
  }
  function keys(e) {
    if(dead||done)return;
    const down=e.type==='keydown';
    if(e.key==='Escape'&&down&&!e.repeat){e.preventDefault();paused?resume():pause();return}
    if(!active()||!rush)return;
    if(e.key==='ArrowLeft'||e.key==='a')keyLeft=down;
    else if(e.key==='ArrowRight'||e.key==='d')keyRight=down;
    else return;
    e.preventDefault(); if(down)startRun();
  }
  if(field.renderer)on(canvas,'webglcontextlost',e=>{if(e.target===canvas&&!dead){e.preventDefault();useCanvas()}});
  on(global,'keydown',keys);on(global,'keyup',keys);
  on(overlay,'pointerdown',down);on(overlay,'pointermove',move);on(overlay,'pointerup',release);
  on(overlay,'pointercancel',cancel);on(overlay,'lostpointercapture',cancel);
  on(overlay,'contextmenu',e=>e.preventDefault());
  on(get('ready'),'click',()=>{get('handoff').hidden=true});
  on(get('break'),'click',()=>{sound('click');pause()});
  on(get('go'),'click',()=>{sound('click');resume()});
  on(get('quit'),'click',()=>{sound('click');dispose();options.exit()});
  on(global,'pagehide',pause);on(global,'blur',pause);
  on(document,'visibilitychange',()=>{if(document.hidden)pause()});
  const observer=global.ResizeObserver?new ResizeObserver(size):null;
  observer?.observe(root);
  if(!observer)on(global,'resize',size);
  size();
  if(rush)buildCourse();else beginKick();
  frame=requestAnimationFrame(frameTick);
  return {dispose,pause,resume};
};

// Lower-power fallback keeps the same perspective, animation timing, targets and touch controls.
function CanvasPitch(canvas,kit,venue) {
  const ctx=canvas.getContext('2d'),camera=new global.THREE.PerspectiveCamera(36,1,.1,130);
  let w,h,dpr;
  const backing=document.createElement('canvas');
  backing.width=1400;backing.height=576;
  function paintStands() {
    const b=backing.getContext('2d'),night=venue===1;
    const sky=b.createLinearGradient(0,0,0,576);
    sky.addColorStop(0,night?'#101941':venue===2?'#779ac8':'#5ca9d7');
    sky.addColorStop(1,night?'#3b6c98':venue===2?'#ffb180':'#d3eeff');
    b.fillStyle=sky;b.fillRect(0,0,1400,576);
    b.fillStyle='#102739';b.fillRect(0,127,1400,449);
    b.fillStyle='#0a1825';b.fillRect(0,122,1400,10);
    for(let i=0;i<66;i++) {
      b.fillStyle=night?'#fffde3':'#7e93a3';
      b.fillRect(i*22+1,140,18,7);
    }
    let seed=19080;
    const rand=()=>{seed=Math.imul(seed,1664525)+1013904223;return (seed>>>0)/4294967296};
    const shirts=['#134c8b','#ece8e4','#145d9a','#648395','#14538c','#bd3421','#cad1e6','#9fa6b4','#ffd04a'];
    const skin=['#ac684b','#efba87','#de9961','#804729','#884f33'];
    for(let row=0;row<15;row++) {
      b.fillStyle='#011322';b.fillRect(0,167+row*24,1400,3);
      for(let i=0;i<80;i++) {
        const x=i*18+rand()*2,y=168+row*24+rand()*4;
        if((i+2)%18===0){b.fillStyle='#455662';b.fillRect(x,y-6,16,21);continue}
        if(rand()<.13)continue;
        b.fillStyle=skin[floor(rand()*skin.length)];
        b.fillRect(x+4,y-1,7,8);
        b.fillStyle=rand()<.74?'#221d24':'#8a5e3e';b.fillRect(x+3,y-2,9,4);
        b.fillStyle=shirts[floor(rand()*shirts.length)];
        b.fillRect(x+2,y+7,11,12);b.fillRect(x,y+8,15,5);
      }
      if(row===6||row===14){b.fillStyle='#587890';b.fillRect(0,189+row*24,1400,5)}
    }
    const art=document.getElementById?.('stands');
    if(art?.complete&&art.naturalWidth>0)b.drawImage(art,0,157,1400,378);
    const shade=b.createLinearGradient(0,147,0,540);
    shade.addColorStop(0,'#031328aa');shade.addColorStop(.48,'#10243b22');shade.addColorStop(1,'#05111877');
    b.fillStyle=shade;b.fillRect(0,147,1400,392);
    b.fillStyle='#0a213e';b.fillRect(0,535,1400,41);
    b.font='italic 800 27px "Barlow Condensed",sans-serif';
    b.textAlign='center';
    for(let i=0;i<7;i++) {
      b.fillStyle=i%2===0?'#ccff32':'#ffffff';
      b.fillText('STRIKE CLUB',i*200+100,565);
    }
  }
  paintStands();
  const v=new global.THREE.Vector3();
  const p=(x,y,z=0)=>{v.set(x,z,y).project(camera);return [(v.x+1)*w*.5,(1-v.y)*h*.5]};
  function poly(color,...pts) {
    ctx.fillStyle=color;ctx.beginPath();
    pts.forEach(([x,y],i)=>{if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)});
    ctx.closePath();ctx.fill();
  }
  function path(width,color,...pts) {
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();
    pts.forEach(([x,y],i)=>{if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)});
    ctx.stroke();
  }
  function spot(x,y,r,color) {go(ctx,x,y,r);ctx.fillStyle=color;ctx.fill()}
  function resize() {
    w=max(1,canvas.clientWidth);h=max(1,canvas.clientHeight); dpr=min(global.devicePixelRatio||1,2);
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function render(m) {
    const night=venue===1, horizon=p(65,19)[1];
    ctx.drawImage(backing,0,0,w,horizon+1);
    const turf=ctx.createLinearGradient(0,horizon,0,max(horizon+1,h));
    turf.addColorStop(0,night?'#468966':'#66a944');
    turf.addColorStop(1,night?'#115445':'#238334');
    ctx.fillStyle=turf;ctx.fillRect(0,horizon,w,h);
    ctx.lineJoin=ctx.lineCap='round';
    const start=camera.position.x;
    for(let x=62;x>start+3;x-=6)poly('#082e251a',p(x,-32),p(x,68),p(x-3,68),p(x-3,-32));
    path(3,'#ffffffc2',p(60,0),p(60,38));
    for(const d of [5,12])if(60-d>start+1)
      path(2,'#ffffffbb',p(60,14-d*.56),p(60-d,14-d*.56),p(60-d,24+d*.56),p(60,24+d*.56));
    const a=p(60,15),b=p(60,23),c=p(60,23,2.6),d=p(60,15,2.6),r=(b[0]-a[0])/8;
    const left=p(61.65,15),right=p(61.65,23),topL=p(61.65,15,2.6),topR=p(61.65,23,2.6);
    poly('#03152c46',left,right,topR,topL);
    for(let i=0;i<=14;i++){
      let z=2.6*i/14;
      path(.9,'#d7ebfb8c',p(60,15,z),p(61.65,15,z),p(61.65,23,z),p(60,23,z))
    }
    for(let i=0;i<=42;i++){
      const side=15+8*i/42;
      path(.95,'#eaf5ff88',p(60,side,2.6),p(61.65,side,2.6),p(61.65,side))
    }
    path(r*.026,'#d8f2fa',a,left,right,b);
    path(r*.024,'#fff8',left,topL,topR,right);


    path(r*.12,'#faffff',a,d,c,b);
    function shadow(item,width) {
      const [x,y]=p(item.x,item.y);
      ctx.fillStyle='#00122955';ctx.beginPath();ctx.ellipse(x,y,width,width*.24,0,0,TAU);ctx.fill();
    }
    for(const a of m.players) {
      const [x,y]=p(a.x,a.y,a.jump+.85),unit=y-p(a.x,a.y,a.jump+1.85)[1];
      const keep=a.role==='GK',shirt=keep?(a.team?'#ffb722':kit.keeper||'#a876ff'):a.team?'#e74637':kit.primary;
      const kick=clamp(hypot(a.vx,a.vy)/4,0,1);
      shadow(a,unit*.44);
      ctx.save();ctx.translate(x,y);ctx.scale(unit,unit);ctx.rotate(a.dive*1.45);
      const cycle=sin(m.time*11)*kick;
      const front=keep||!!a.team,skin=a.skin||'#a66840',hair=a.hair||'#1e2024',trim=keep?'#182642':a.team?'#fff':kit.secondary;
      const legs=keep?'#16243c':a.team?'#fcfcfc':kit.shorts,bob=keep?.016*sin(m.time*4.6)*(1-abs(a.dive)):0;
      const oval=(x,y,rx,ry,col,t=0)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,t,0,TAU);ctx.fillStyle=col;ctx.fill()};
      const grad=(x1,y1,x2,y2,...colors)=>{let g=ctx.createLinearGradient(x1,y1,x2,y2);colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g};
      const shadowSide=grad(-.21,0,.21,0,'#020e2e88','#ffffff12','#fff0','#00072e55');
      const kitSide=grad(-.23,-.42,.2,.12,'#ffffff56','#fff0','#141b3844','#00052388');
      const stretch=abs(a.dive),rise=a.cheer?1:stretch;
      ctx.save();ctx.translate(0,bob);
      for(const s of [-1,1]){
        ctx.save();ctx.scale(s,1);
        const f=keep?.299+.027*sin(m.time*3.2)*s:.17, calf=.025*cycle*s, toe=.772-bob-Math.max(0,cycle*s*.204), knee=.4+cycle*s*.053;
        const shin=[[.185,knee],[f+calf,toe]];
        path(.137,skin,[.092,.064],[.185,knee]);path(.103,skin,...shin);
        path(.11,shirt,[.2,knee+.072],[.227,knee+.15]);path(.088,shirt,[.227,knee+.15],shin[1]);
        path(.019,trim,[.155,knee+.08],[.247,knee+.065]);path(.009,trim,[.166,knee+.115],[.255,knee+.102]);
        path(.018,'#020d3533',[.218,knee+.096],[f+calf+.026,toe]);
        ctx.save();ctx.translate(f+calf,toe);ctx.rotate(-.11+.13*cycle*s);
        oval(.027,.026,.102,.045,ink);
        oval(.031,.01,.099,.043,a.boots||'#172238');
        path(.014,'#eefaff',[-.03,.01],[.001,.019],[.059,-.003]);
        path(.013,'#cafe30',[-.049,.048],[.03,.056],[.116,.039]);ctx.restore();
        poly(legs,[-.01,.016],[.167,-.008],[.245,.274],[.071,.301],[-.023,.152]);
        poly('#02092055',[.001,.099],[.123,.284],[.071,.301],[-.021,.168]);
        path(.015,shirt,[.176,.044],[.23,.261]);
        const ex=.322+rise*.053,ey=-.221-rise*.21,hx=.48+.018*sin(m.time*3.3)-rise*.205,hy=.018-rise*.812;
        path(.123,keep?shirt:skin,[.18,-.399],[ex,ey]);path(.115,keep?shirt:skin,[ex,ey],[hx,hy]);
        path(.033,'#100d2844',[.15,-.367],[ex-.04,ey+.018],[hx-.035,hy]);
        path(.144,shirt,[.18,-.395],[.271,-.276-rise*.11]);
        path(.026,trim,[.201,-.466],[.291,-.356-rise*.116]);
        ctx.save();ctx.translate(hx,hy);ctx.rotate(-.46+rise*.62);ctx.scale(1,1-2*(rise>.65));
        if(keep){
         const glove=a.gloves||'#f2f8ff';
         path(.112,trim,[0,-.044],[0,-.021]);path(.021,'#ff5733',[-.044,-.043],[.043,-.043]);
         oval(0,.047,.062,.074,glove);oval(-.056,.057,.025,.055,glove,.55);
         for(let k=0;k<4;k++)path(.025,glove,[(k-1.5)*.029,.08],[(k-1.5)*.033,.132-.012*abs(1-k)]);
         oval(.016,.041,.048,.021,'#7190a166');
        }else oval(0,.021,.04,.068,skin,-.3);
        ctx.restore();ctx.restore()
      }
      const body=[[-.06,-.489],[-.225,-.443],[-.196,-.272],[-.154,-.141],[-.178,.039],[.173,.039],[.156,-.135],[.197,-.282],[.227,-.441],[.06,-.489]];
      poly(shirt,...body);poly(kitSide,...body);poly(shadowSide,...body);
      path(.019,trim,[-.205,-.439],[-.081,-.473]);path(.019,trim,[.205,-.439],[.081,-.473]);
      for(let j=0;j<3;j++)path(.012,'#ffffff44',[-.14,-.11+j*.048],[-.05,-.083+j*.047]);
      poly('#0e173b33',[.163,-.127],[.028,-.091],[.151,-.099]);
      ctx.save();ctx.scale(.001,.001);ctx.textAlign='center';ctx.fillStyle=trim;ctx.font='900 '+(front?108:221)+'px sans-serif';ctx.fillText(String(a.num||1),0,front?-145:-125);ctx.restore();
      if(front){poly(trim,[.08,-.373],[.153,-.373],[.143,-.308],[.115,-.28],[.085,-.31]);path(.009,'#fff',[.099,-.353],[.138,-.353],[.106,-.309])}
      oval(0,-.463,.095,.065,trim);path(.126,skin,[0,-.526],[0,-.479]);
      ctx.translate(.024*sin(m.time*2.6)*(1-stretch),-.607);ctx.rotate(.056*sin(m.time*2.1));
      oval(0,-.05,.118,.127,hair);
      if(front){
        for(const s of [-1,1])oval(.105*s,.006,.023,.04,skin);
        const face=[[-.105,-.083],[-.066,-.122],[.061,-.123],[.11,-.068],[.098,.045],[.064,.107],[.021,.136],[-.027,.136],[-.076,.097],[-.103,.027]];
        poly(skin,...face);poly(grad(-.1,-.053,.104,.05,'#fff5','#fff1','#17092855'),...face);
        poly(hair,[-.108,-.002],[-.12,-.104],[-.087,-.166],[.053,-.186],[.107,-.12],[.112,-.024],[.081,-.092],[-.064,-.078],[-.093,-.04]);
        for(let j=0;j<11;j++)oval(-.092+.018*j,-.129-.022*sin(j*.45),.037,.039,hair);
        const blink=(m.time%3.82)<.065;
        for(const s of [-1,1]){
         path(.015,hair,[.024*s,-.022],[.068*s,-.037],[.083*s,-.032]);
         oval(.051*s,-.004,.024,blink?.002:.01,'#eee9d6');spot(.05*s,-.003,blink?.003:.011,ink);
        }
        poly('#32132166',[.005,.002],[.021,.043],[-.014,.043]);path(.009,'#351824',[-.03,.078],[.024,.076]);
        path(.006,'#fff3',[-.017,.091],[.017,.093]);
      }else oval(0,-.015,.12,.14,hair);
      ctx.restore();ctx.restore();
    }
    const ball=m.ball,[x,y]=p(ball.x,ball.y,ball.z),radius=p(ball.x,ball.y+.16,ball.z)[0]-x;
    shadow(ball,radius*.96);
    const mat=ctx.createRadialGradient(x-radius*.3,y-radius*.48,0,x,y,radius*1.15);
    mat.addColorStop(0,'#ffffff');mat.addColorStop(.64,'#e6eff5');mat.addColorStop(1,'#819097');
    spot(x,y,radius,mat);
    for(let i=0;i<6;i++) {
      const t=i*TAU/5+ball.x*.6;
      const ax=x+(i?cos(t)*radius*.79:0),ay=y+(i?sin(t)*radius*.79:0);
      const size=radius*(i?.20:.29);
      poly(ink,...Array.from({length:5},(_,i)=>[ax+cos(i*TAU/5+t)*size,ay+sin(i*TAU/5+t)*size]));
    }
  }
  return {camera,render,resize,dispose(){backing.height=backing.width=canvas.height=canvas.width=1}};
}
})(window);
