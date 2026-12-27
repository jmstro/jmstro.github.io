/* STRIKE CLUB 5 • match camera, render loop and dressing-room preview */
(() => {
'use strict';
if(!window.THREE)return;
const SCG=window.SCG;
const {T,sin,cos,hypot,PI,abs,sqrt,min,max,exp,clamp,ramp,V,col,backgrounds,mesh,unit,smooth,release,athlete,soccerBall,goalPose,groupCelebration,pose,stagePlayers,gesture,groundSpec,climate,skyLight,linear,weatherFX,turf,goalNets,ballFrame,ballTrail,particles,barriers,surroundings,contact,officials,selector,trophyScene,clock,lookOf,Lens,basic,panel}=SCG;
const pitchOf=o=>o?.pitch?.L?o.pitch:window.SCPitch?.base||{L:60,W:38,cx:30,cy:19,box:{d:10.5,w:21},six:{d:4,w:12},spot:8,circle:5.6,corner:.85};
const PERSON=1.95;            // drawn height of an average player with hair, metres
// Critically damped follow. Weighty, no overshoot, no steady lag when the speed is fed in.
function damp(s,key,target,time,dt,lead=0){
  const v=key+'V';if(s[key]===undefined||dt===0){s[key]=target;s[v]=0;return target}
  const w=2/max(.0001,time),x=w*dt,e=1/(1+x+.48*x*x+.235*x*x*x),d=s[key]-(target+lead),t=(s[v]+w*d)*dt;
  s[v]=(s[v]-w*t)*e;s[key]=target+lead+(d+t)*e-lead*0;return s[key]
}
// ---- Fixed cameras ----------------------------------------------------------------------------------------
function cameraCut(view,m,stage,dt){
  const c=view.camera,u=view.progress,mode=view.mode,zoom=view.zoom,P=view.P,{L,W,cx,cy}=P;
  const a=c.aspect,vertical=1/min(1,max(.69,a)),b=m.ball||{x:cx,y:cy,z:.1},f=view.rail;
  let x,y,h,tx,ty,th,fov=38;
  if(mode==='flyover'){
    // Open on the far stand and the sky, then sink toward the centre circle.
    const q=smooth(u),phase=-1.25+q*1.45,open=view.arena.plan.plan==='bowl'?.40:.46;
    x=cx+L*open*sin(phase);y=cy+W*.46*cos(phase);h=view.spec.covered?11.5-q*5.6:ramp(15.5,7.6,q);
    tx=ramp(cx+L*.16,cx,q);ty=ramp(-6,cy-3.5,q);th=ramp(view.arena.plan.plan==='bowl'?7.4:4.6,.7,q);fov=ramp(58,48,q)
  }else if(stage){
    const {act,q,size}=stage,seen=stage.people.filter(p=>!p.out),mean=k=>seen.length?seen.reduce((s,p)=>s+p[k],0)/seen.length:k==='x'?cx:cy,sx=act==='victory'?30:mean('x');
    if(act==='tunnel'){
      x=sx+1.1-1.2*q;y=5.33+q*3.7;h=1.42;tx=sx;ty=-1.25+3.3*q;th=.86;fov=29
    }else if(act==='handshake'){
      const my=mean('y');tx=sx;ty=my+min(3.8,(size-1)*.63)*(q-.5);th=.86;x=tx+5.1;y=ty+4.92;h=2.0;fov=29
    }else if(act==='coin'){
      const my=mean('y');x=sx+.61-q*.88;y=my+5.53;h=1.5;tx=sx;ty=my-.33;th=.99;fov=32
    }else if(act==='warmup'){
      const my=mean('y');tx=sx-3.75-3.1*q;ty=my;th=.98;x=sx-10-2*q;y=my+6.2;h=2.0;fov=33
    }else{
      const {center,leaderScale,cup,photoHeight,width}=stage,reveal=cup?smooth((q-.19)/.56):1,lead=seen.find(p=>p.leader)||seen[0],ly=lead?lead.y:19;
      fov=32;const span=2*Math.tan(fov*vertical*PI/360),end=max((photoHeight*1.61)/span,(width+(cup?1.55:.4))/(a*span)),lx=lead?lead.x:center;
      tx=ramp(lx,center,reveal);ty=ly+.05;th=ramp((1.38+.18*stage.raise)*leaderScale,photoHeight*.576,reveal);
      x=tx+(1-reveal)*(.68-.83*q);y=ly+.05+ramp(.42+leaderScale*2.92,end,reveal);h=ramp(1.25*leaderScale,cup?1.55:2.2,reveal)
    }
  }else if(mode==='sideline'){
    x=damp(f,'x',clamp(b.x,8,L-8),.55,dt,0);y=W+3.4;h=3.1;tx=damp(f,'tx',b.x,.28,dt);ty=min(W-3,b.y);ty=damp(f,'ty',ty,.35,dt);th=.95;fov=clamp(46-hypot(y-b.y,3)*.62,22,40)
  }else if(['goal','follow','replaySide','replayNet','replayHigh'].includes(mode)){
    if(!view.goalSide){const o=m.owner||m.selected,dir=b.x>L*.60?1:b.x<L*.40?-1:(m.possession??o?.team)===1?-1:1;view.goalSide=dir}
    if(b.x>L*.90)view.goalSide=1;else if(b.x<L*.10)view.goalSide=-1;
    const s=view.goalSide,gx=s>0?L:0,far=abs(gx-b.x);
    const bx=damp(f,'bx',b.x,.16,dt),by=damp(f,'by',b.y,.16,dt),bz=damp(f,'bz',min(3,b.z||.1),.18,dt);
    if(mode==='goal'){
      x=gx+s*3.4;y=damp(f,'cam',cy+(b.y>cy?-1:1)*5.2,1.6,dt);h=3.5;tx=ramp(bx,gx-s*8,.25);ty=clamp(by,cy-9,cy+9);th=.9+bz*.3;fov=clamp(54-far*.55,30,52)
    }else if(mode==='replayNet'){
      // Low behind the net, looking out at the shot.
      x=gx+s*4.35;y=damp(f,'cam',cy+clamp((cy-b.y)*.22,-2.4,2.4),1.2,dt);h=1.9;tx=ramp(bx,gx-s*3,unit(1-far/9)*.6);ty=by;th=.75+bz*.55;fov=clamp(46-far*.62,26,46)
    }else if(mode==='replaySide'){
      // A tracking dolly just off the touchline side of the move, a little ahead of the ball.
      const gap=clamp(6.4+far*.10,6.4,10.5);x=damp(f,'cam',b.x+s*1.6,.5,dt);y=damp(f,'cy2',min(W+2.6,b.y+gap),.7,dt);h=1.35+unit((y-W)/3)*.5;const pull=unit(1.15-far/20)*.42;tx=ramp(bx+s*.9,gx,pull);ty=ramp(by,cy,pull*.7);th=.92+bz*.45;fov=ramp(35,41,pull*2)
    }else if(mode==='replayHigh'){
      x=damp(f,'cam',clamp(b.x-s*13,-2,L+2),1.1,dt);y=damp(f,'cy2',cy+(b.y-cy)*.55+7.5,1.1,dt);h=13.5;tx=bx+s*4.5;ty=ramp(by,cy,.25);th=0;fov=40
    }else{
      const p=m.owner||m.selected||b,d=p.team===1?-1:1;x=clamp(damp(f,'cam',b.x-d*6.6,.45,dt),-2.6,L+2.6);y=clamp(damp(f,'cy2',b.y+3.7,.45,dt),1,W+2.4);h=2.7;tx=bx+d*2.4;ty=by;th=1.0+bz*.3;fov=43
    }
  }else return false;
  view.shift(0,0);
  c.fov=clamp(fov*vertical/zoom,15,82);c.updateProjectionMatrix();
  c.position.set(x,h,y);c.lookAt(tx,th,ty);view.nudge(m);return true
}
let arenaCount=0;
class Stadium {
  constructor(canvas,opts={}){
    const {venue=0,kits,quality='auto',ballColor='#ffffff',stadium={},weather='clear',timeOfDay='auto',arcade='classic',reducedMotion=false}=opts;
    this.canvas=canvas;this.venue=venue;this.kits=kits;this.quality=quality;const P=this.P=pitchOf(opts);
    const spec=this.spec=groundSpec(venue,weather,timeOfDay,arcade,stadium||{}),light=this.light=climate(spec);
    this.manual=false;this.wide=false;this.age=0;this.rigs=[];this.hud=[];this.rail={};this.jolt=0;this.goalAge=0;
    this.cinematic=!reducedMotion&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const low=this.low=quality==='low',high=quality==='high';
    const R=this.renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:!low,powerPreference:low?'low-power':'high-performance',stencil:false});
    R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.CustomToneMapping;R.toneMappingExposure=lookOf(light.look,light.exposure);R.setClearColor(col(light.fog),1);
    const scene=this.scene=new T.Scene();
    this.camera=new T.PerspectiveCamera(36,1,.12,460);this.follow=null;
    // One key light with a tight shadow. The sky picture supplies the rest of the light on players, the hemisphere light the
    // rest on simple surfaces.
    const key=this.key=new T.DirectionalLight(col(light.sunCol),light.sunI);key.position.copy(light.sun).multiplyScalar(80);
    this.shadowed=!low;R.shadowMap.enabled=this.shadowed;R.shadowMap.type=T.PCFSoftShadowMap;
    if(this.shadowed){key.castShadow=true;const s=key.shadow;s.mapSize.set(2048,2048);s.bias=-.0003;s.normalBias=.016;s.radius=spec.cloudy||spec.mist?3.4:spec.night?2.2:1.7;s.camera.near=4;s.camera.far=134}
    scene.add(key,key.target);
    const fill=this.fill=new T.DirectionalLight(col(light.fillCol),light.fillI);fill.position.copy(light.fill).multiplyScalar(50);scene.add(fill);
    const hemi=this.hemi=new T.HemisphereLight(col(light.top).lerp(col(light.hor),.5),col(light.ground).lerp(col('#a9b0a4'),.35),light.amb*2.3);scene.add(hemi);
    for(const l of[key,fill,hemi])l.layers.enable(1);
    scene.fog=new T.FogExp2(col(light.fog),light.dens);
    this.env=skyLight(R,spec,light,scene);
    this.baseRatio=high?2.1:low?1:1.7;this.adapt=1;this.slow=0;this.frames=0;this.projector=V();this.stable=0;this.warm=6;
    this.cropBall=new T.Sphere(V(),3.85);this.frustum=new T.Frustum();this.pv=new T.Matrix4();this.focus=V(P.cx,0,P.cy);
    this.turf=turf(this,scene,spec,P,light,low);
    this.weather=weatherFX(scene,spec,low,light,P);
    this.net=goalNets(scene,spec,P,spec.own?stadium?.net:undefined,low);
    this.barriers=barriers(scene);
    this.arena=surroundings(this,scene,spec,P,light,kits,low);
    this.officials=officials(scene,kits,quality,P);
    this.dust=particles(scene,spec,light,low);
    this.ball=soccerBall(ballColor);this.balls=[this.dress(this.ball)];this.ballColor=ballColor;scene.add(this.ball);this.trail=ballTrail(scene);
    this.shadows=contact(scene,light,this.shadowed,spec.night);
    this.mark=selector(scene);
    this.coin=mesh(scene,new T.CylinderGeometry(.108,.108,.014,28),new T.MeshStandardMaterial({color:'#ffd048',metalness:.9,roughness:.25,envMapIntensity:1.6}));this.coin.visible=false;this.coin.castShadow=true;
    if(high&&!low)this.lens=new Lens(R);
    this.resize();this.setCameraMode();arenaCount++
  }
  // Every mesh of a player or ball takes part in light and shadow.
  dress(o){if(this.shadowed)o.traverse(q=>{if(q.isMesh){q.castShadow=true;q.receiveShadow=true}});return o}
  setCameraMode(mode='normal',progress=0,zoom=1){
    if(mode!==this.mode){this.goalSide=0;this.follow=null;this.rail={};this.closeCam=null}
    this.mode=mode;this.progress=unit(progress);this.zoom=clamp(Number(zoom)||1,.67,1.78)
  }
  // Screen rectangles in CSS pixels that cover the pitch.
  setHud(rects){this.hud=(rects||[]).filter(r=>r&&r.w>4&&r.h>4).map(r=>({x:r.x,y:r.y,w:r.w,h:r.h}));this.free=null}
  shake(amount=.4){if(this.cinematic)this.jolt=max(this.jolt,unit(amount))}
  resize(){
    const w=this.width=max(1,this.canvas.clientWidth),h=this.height=max(1,this.canvas.clientHeight);
    const cap=this.low?1100000:this.quality==='high'?3500000:2350000;
    const dpr=min(window.devicePixelRatio||1,this.baseRatio,sqrt(cap/(w*h)))*this.adapt;
    if(this.ratio===dpr&&w===this.prevWidth&&h===this.prevHeight)return;
    if(this.ratio!==dpr)this.renderer.setPixelRatio(dpr);
    this.ratio=dpr;this.prevWidth=w;this.prevHeight=h;this.free=null;
    this.renderer.setSize(w,h,false);
    this.camera.aspect=w/h;this.camera.updateProjectionMatrix();this.arena?.resize(h*dpr)
  }
  // Slide the picture without turning the camera. dx, dy in CSS pixels: where the focus point moves to.
  shift(dx,dy){
    const c=this.camera;this.sx=dx;this.sy=dy;
    if(abs(dx)<.5&&abs(dy)<.5){if(c.view?.enabled)c.clearViewOffset();return}
    c.setViewOffset(this.width,this.height,-dx,-dy,this.width,this.height)
  }
  // Small hand movement, plus knocks from big moments.
  nudge(){
    if(!this.cinematic||this.manual)return;const c=this.camera,t=this.age,k=this.jolt*this.jolt,s=.0009+.0004*min(1,(this.pace||0)/8);
    c.rotateX(sin(t*.71)*s+sin(t*1.93+1)*s*.5+sin(t*37)*k*.011);c.rotateY(sin(t*.53+2)*s+sin(t*1.41)*s*.5+sin(t*41+1)*k*.011);c.rotateZ(sin(t*33+2)*k*.006)
  }
  // The part of the screen that touch controls and score boxes leave open.
  open(){
    if(this.free)return this.free;const w=this.width,h=this.height;let top=0,bot=h,wide=0;
    for(const r of this.hud){const my=r.y+r.h/2;if(my<h*.32)top=max(top,(r.y+r.h)*min(1,.45+r.w/w));else if(my>h*.45){bot=min(bot,r.y);wide+=r.w}}
    // Controls sit in the corners, so the middle stays usable part of the way down.
    const low=bot+(h-bot)*(w>h?.62:.34);return this.free={cy:this.hud.length?clamp((top*.55+low)/2,h*.36,h*.52):h*.5,top,bot}
  }
  // Broadcast camera.
  frame(m,dt){
    const P=this.P,{L,W,cx,cy}=P,b=m.ball||m.selected||{x:cx,y:cy},p=m.selected||b,c=this.camera,w=this.width,h=this.height,aspect=w/h,wide=this.wide;
    const f=this.follow||(this.follow={}),fresh=dt===0||f.x===undefined||hypot((f.lx??b.x)-b.x,(f.lz??b.y)-b.y)>9;if(fresh){for(const k in f)delete f[k]}
    f.lx=b.x;f.lz=b.y;const step=fresh?0:dt;
    const n=(m.teams?.[0]?.length)||max(1,(m.players?.length||12)/2),bvx=b.vx||0,bvz=b.vy||0,speed=hypot(bvx,bvz),loose=!m.owner,bz=b.z||0;
    const goalNear=min(b.x,L-b.x),inBox=smooth(1-(goalNear-P.box.d*.6)/(P.box.d*1.1))*smooth(1.6-abs(b.y-cy)/(P.box.w*.5)),duel=(m.players||[]).some(q=>!q.out&&q.team!==p.team&&hypot(q.x-b.x,q.y-b.y)<2.4)?1:0;
    const long=loose&&(bz>1.4||speed>15)?1:0,goal=m.phase==='goal',dead=m.phase==='restart';
    // How tall a player should be on this screen.
    let frac=(h<520&&aspect>1?.128:.102)*(1+.13*inBox+.05*duel*(1-inBox)-.17*long)*(n>=9?.88:n>=7?.95:1);
    if(goal)frac*=1.2;if(wide)frac=(h<520&&aspect>1?.078:.060)*(n>=9?.88:1);if(dead&&!inBox)frac*=.95;
    this.pace=ramp(this.pace||0,hypot(p.vx||0,p.vy||0),min(1,dt*3));if(!wide&&this.cinematic)frac*=1+.035*unit((this.pace-4.5)/3);
    const tilt=wide?.70:ramp(.497,.455,inBox)+clamp(1-aspect,0,.55)*.30+(n>=9?.03:0);
    let vis=PERSON*cos(tilt)/frac;                                          // metres of upright picture at the focus
    vis=max(vis,(wide?25:aspect<.8?13.6:17)/aspect);
    // Keep both the ball and your player in the picture, also a second player on the same screen.
    let x0=min(b.x,p.x),x1=max(b.x,p.x),z0=min(b.y,p.y),z1=max(b.y,p.y),fx=ramp(b.x,p.x,aspect<.8?.42:.34),fz=ramp(b.y,p.y,.30);
    const two=m.selected2;if(two&&!two.out){x0=min(x0,two.x);x1=max(x1,two.x);z0=min(z0,two.y);z1=max(z1,two.y);fx=(x0+x1)/2;fz=(z0+z1)/2}
    vis=max(vis,((x1-x0)*1.26+7.5)/aspect,(z1-z0)*sin(tilt)*1.62+7,bz>2?bz*1.75+7:0)/this.zoom;
    vis=min(vis,aspect<.8?82:50);
    // Look ahead: with the ball, and toward the goal the side in possession attacks.
    const side=m.owner?m.owner.team:m.possession,dir=side===1?-1:1,ahead=goal||dead?0:min(3.4,vis*aspect*.085)*(aspect<.8?.5:1);
    fx+=clamp(bvx*.30,-4.2,4.2)+dir*ahead*(m.owner?1:.4);fz+=clamp(bvz*.20,-2.4,2.4);
    const vw=vis*aspect,hx=vw*.5,past=goal?6:min(7.5,vw*.30);
    fx=2*(hx-past)>L?cx:clamp(fx,hx-past,L-hx+past);
    const reach=vis*.5/sin(tilt),zTop=min(cy,reach*.60),zBot=max(cy,W-reach*.36);fz=clamp(fz,zTop,max(zTop,zBot));
    // Damped, with the target's own speed as lead so fast breaks are not left behind.
    const tx=damp(f,'x',fx,long||goal?.34:.46,step),tz=damp(f,'z',fz,.52,step),size=damp(f,'size',vis,vis>(f.size||0)?f.out?.26:.55:1.25,step),tl=damp(f,'tilt',tilt,1.3,step);
    const fov=clamp(aspect<.8?40:wide?34:31,20,60)+(this.cinematic&&!wide?1.0*unit((this.pace-4.5)/3):0);f.fov=damp(f,'fv',fov,.8,step);
    const D=size/(2*Math.tan(f.fov*PI/360));
    c.fov=f.fov;c.near=.5;const yaw=wide?0:clamp((tx-cx)/L,-.5,.5)*-.10;
    this.shift(0,0);c.updateProjectionMatrix();
    c.position.set(tx+D*cos(tl)*sin(yaw),.85+D*sin(tl),tz+D*cos(tl)*cos(yaw));c.lookAt(tx,.85,tz);this.focus.set(tx,0,tz);
    // Slide the picture so that the ball and your player stay clear of thumbs and score boxes.
    const o=this.open(),base=o.cy-h*.5;c.updateMatrixWorld();c.matrixWorldInverse.copy(c.matrixWorld).invert();
    let sx=0,sy=base,hit=0;f.out=0;const pts=[],add=(x,y,z,k)=>{const top=this.project(x,y,z+(k?2.5:.35)),foot=this.project(x,y,max(0,z-(k?.1:.2))),r=h/size*(k?.72:.42);pts.push({x0:foot.x-r,x1:foot.x+r,y0:top.y,y1:foot.y+r*.45,k:k?1.0:1})};
    if(!goal){add(b.x+bvx*.10,b.y+bvz*.10,bz,0);if(m.selected){add(p.x+(p.vx||0)*.12,p.y+(p.vy||0)*.12,p.jump||0,1)}if(two&&!two.out)add(two.x,two.y,0,1)}
    const pad=10;
    for(let it=0;it<7;it++){
      let moved=false;
      for(const q of pts){
        if(!it&&(q.x0<0||q.x1>w||q.y0+sy<0||q.y1+sy>h))f.out=1;
        for(const r of this.hud){
          const ax0=q.x0+sx-pad,ax1=q.x1+sx+pad,ay0=q.y0+sy-pad,ay1=q.y1+sy+pad;if(ax1<=r.x||ax0>=r.x+r.w||ay1<=r.y||ay0>=r.y+r.h)continue;
          const lower=r.y+r.h/2>h*.45,up=ay1-r.y,down=r.y+r.h-ay0,left=ax1-r.x,right=r.x+r.w-ax0;
          // Move out along the cheapest way that is not off the screen.
          const ways=[lower?[up,0,-1]:[down,0,1],[left*1.12+(ax0-left<4?9e3:0),-1,0],[right*1.12+(ax1+right>w-4?9e3:0),1,0]].sort((a,b)=>a[0]-b[0])[0];
          if(ways[1])sx+=ways[1]*(ways[1]<0?left:right)*.72;else sy+=ways[2]*(lower?up:down)*1.02;moved=true;hit=1
        }
        const e=pad+4;if(q.x0+sx<e){sx+=e-q.x0-sx;moved=true;hit=1}else if(q.x1+sx>w-e){sx-=q.x1+sx-w+e;moved=true;hit=1}if(q.y0+sy<e){sy+=e-q.y0-sy;moved=true;hit=1}else if(q.y1+sy>h-e){sy-=q.y1+sy-h+e;moved=true;hit=1}
      }
      if(!moved)break
    }
    sx=clamp(sx,-w*.42,w*.42);sy=clamp(sy,-h*.44,h*.34);
    const quick=hit?.17:.85;damp(f,'sx',sx,quick,step);damp(f,'sy',sy,quick,step);this.shift(f.sx,f.sy);this.nudge()
  }
  // Tight shot of the scorer. The camera stands in front of the face and swings round with it.
  portrait(p,r,dt){
    const c=this.camera,a=c.aspect,P=this.P,f=V(),q=V();r.object.updateMatrixWorld(true);const head=r.head||r.object;head.getWorldDirection?.(f);
    if(!isFinite(f.x)||hypot(f.x,f.z)<.2)f.set(cos(p.angle||0),0,sin(p.angle||0));q.setFromMatrixPosition(head.matrixWorld);
    const face=Math.atan2(f.x,f.z),s=this.closeCam,turn=(x,y)=>Math.atan2(sin(y-x),cos(y-x));
    if(!s)this.closeCam={yaw:face+.30*(q.x>P.cx?-1:1),y:q.y,x:q.x,z:q.z,t:0};
    const k=this.closeCam;k.t+=dt;const off=turn(k.yaw,face);
    if(abs(off)>1.25)k.yaw=face-Math.sign(off)*.35;else if(abs(off)>.42)k.yaw+=(off-Math.sign(off)*.42)*min(1,dt*7);
    k.yaw+=dt*.05;k.y+=(q.y-k.y)*min(1,dt*6);k.x+=(q.x-k.x)*min(1,dt*12);k.z+=(q.z-k.z)*min(1,dt*12);
    // Stay in front of the boards. If there is no room, step closer and widen.
    let D=ramp(4.5,3.3,smooth(k.t/2.2))*max(1,.80/a);const dx=sin(k.yaw),dz=cos(k.yaw),room=(o,d,lo,hi)=>d>0?(hi-o)/d:d<0?(lo-o)/d:99;D=min(D,max(1.6,room(k.x,dx,-3.7,P.L+3.7)),max(1.6,room(k.z,dz,-3.6,P.W+3.4)));
    const span=2.22*max(1,.80/a);c.fov=clamp(Math.atan(span/2/D)*360/PI,18,60);this.shift(0,-this.height*.052);c.updateProjectionMatrix();
    c.position.set(k.x+dx*D,k.y-.16,k.z+dz*D);c.lookAt(k.x,k.y-.30,k.z);this.nudge()
  }
  // Fit the shadow box to the grass that is in view and lock it to whole texels, so edges do not crawl.
  fitShadow(){
    if(!this.shadowed)return;const c=this.camera,P=this.P,S=this.light.sun,s=this.key.shadow,v=this.tmp||(this.tmp=V()),d=V();
    const X=V(0,1,0).cross(S).normalize(),Y=V(0,0,0).crossVectors(S,X);let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;const far=c.position.y<4?26:70;
    for(const i of[-1,1])for(const j of[-1,-.2,.5,1]){
      v.set(i,j,.5).unproject(c);d.subVectors(v,c.position).normalize();let t=d.y<-.02?c.position.y/-d.y:far;t=min(t,far);
      const x=clamp(c.position.x+d.x*t,-7,P.L+7),z=clamp(c.position.z+d.z*t,-6,P.W+5),u=X.x*x+X.z*z,w=Y.x*x+Y.z*z;a0=min(a0,u);a1=max(a1,u);b0=min(b0,w);b1=max(b1,w)
    }
    let half=max(a1-a0,b1-b0)*.5+2.4;half=Math.ceil(half/2)*2;if(this.half&&half<this.half&&half>this.half-4)half=this.half;half=min(half,60);this.half=half;
    const texel=2*half/2048,cu=Math.round((a0+a1)/2/texel)*texel,cv=Math.round((b0+b1)/2/texel)*texel,t=-(Y.y*cv+X.y*cu)/S.y;
    this.key.target.position.set(X.x*cu+Y.x*cv+S.x*t,0,X.z*cu+Y.z*cv+S.z*t);this.key.position.copy(this.key.target.position).addScaledVector(S,76);this.key.target.updateMatrixWorld();this.key.updateMatrixWorld();
    const q=s.camera;if(q.right!==half){q.left=q.bottom=-half;q.right=q.top=half;q.updateProjectionMatrix()}
  }
  // Everything that depends on where the camera ended up.
  prepare(){
    const c=this.camera,A=this.arena;c.updateMatrixWorld();
    this.sky(c);A.showNear(c.position.z<A.border);this.turf.update(c,!this.stageCup);
    this.weather(c,this.last||{},this.focus);this.fitShadow()
  }
  // Final draw of the current camera.
  draw(){
    const R=this.renderer,S=this.scene,c=this.camera;this.prepare();
    if(this.lens&&this.closeup&&this.rigs[this.star]?.object.visible){
      // Background first, blur it, then the scorer and friends on top with their own sharp edges.
      const o=this.rigs[this.star].object.position,list=this.rigs.filter(r=>r?.object.visible&&hypot(r.object.position.x-o.x,r.object.position.z-o.z)<3).map(r=>r.object);
      const layer=n=>{for(const o of list)o.traverse(q=>q.layers.set(n))},auto=R.shadowMap.autoUpdate,k=this.closeCam;
      layer(1);c.layers.set(0);R.shadowMap.autoUpdate=!this.softOnce;R.render(S,c);
      const dx=k.x-c.position.x,dz=k.z-c.position.z,l=hypot(dx,dz),ndc=d=>{const p=this.project(k.x+dx/l*d,k.z+dz/l*d,0);return 1-p.y/this.height};
      this.lens.background(ndc(12),ndc(.9));
      c.layers.set(1);R.shadowMap.autoUpdate=true;R.autoClear=false;R.render(S,c);R.autoClear=true;R.shadowMap.autoUpdate=auto;c.layers.set(0);layer(0);this.softOnce=true;
      this.lens.bloom(this.spec.night?.42:.20,.30,this.spec.night?.80:.90);return
    }
    // When a slow device has already lost resolution, refresh the shadow on every second frame only.
    const q=this.key.shadow;if(this.shadowed){const half=this.quality==='auto'&&this.adapt<.85&&!this.manual;q.autoUpdate=!half;if(half)q.needsUpdate=this.odd=!this.odd}
    if(!this.primed){this.primed=true;if(this.lens)this.lens.background(.6,.2);R.compile(S,c)}
    this.softOnce=false;R.render(S,c);
    if(this.lens&&!this.manual)this.lens.bloom(this.spec.night?.50:.20,.24,this.spec.night?.80:.92)
  }
  render(m,dt=.016){
    dt=clamp(dt,0,.12);this.age+=dt;clock.value=this.age;this.last=m;this.jolt=max(0,this.jolt-dt*1.9);
    const progress=this.mode==='victory'&&!this.cinematic?1:this.progress,P=this.P;
    const stage=this.manual?null:stagePlayers(m,this.mode,progress,this.championship,this.winningTeam);
    if(stage&&(stage.act==='tunnel'||stage.act==='coin')&&abs(P.cx-30)>2){
      // The staging may still use the middle of the old field. Walk everybody over to this one.
      const s=stage.people.filter(p=>!p.out),mx=s.reduce((a,p)=>a+p.x,0)/(s.length||1);
      if(s.length&&abs(mx-30)<2)for(const p of stage.people){p.x+=P.cx-30;if(stage.act==='coin')p.y+=P.cy-19}
    }
    const c=this.camera;if(!this.manual&&c.near!==.12){c.near=.12}
    const special=!this.manual&&cameraCut(this,m,stage,dt),goal=m.phase==='goal';
    this.goalAge=goal?this.goalAge+dt:0;if(goal&&this.goalAge===dt&&dt)this.shake(.35);
    // Net in frame through the impact first, then the scorer.
    const scorer=!special&&!this.manual&&this.cinematic&&goal&&m.ballTouch,ready=scorer&&(m.wait<1.35&&m.wait>=0||this.goalAge>.8);
    this.closeup=!!(ready&&scorer.team===m.possession&&!scorer.out);if(!this.closeup)this.closeCam=null;
    if(!this.manual&&!special&&!this.closeup)this.frame(m,dt);
    c.updateMatrixWorld();
    const clip=!this.manual&&!special&&!this.closeup&&!stage;
    if(clip){c.matrixWorldInverse.copy(c.matrixWorld).invert();this.frustum.setFromProjectionMatrix(this.pv.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse))}
    this.shadows.start();
    const arr=stage?.people||m.players||[];this.coin.visible=stage?.act==='coin';
    if(this.coin.visible){const q=stage.q,s=stage.people.filter(p=>!p.out),x=s.length?s.reduce((a,p)=>a+p.x,0)/s.length:P.cx,y=s.length?s[0].y:P.cy;this.coin.position.set(x-.44+.84*q,1.27+sin(q*PI)*1.08,y+.09);this.coin.rotation.x=PI*q*9}
    const tall=this.height*this.ratio/(2*Math.tan(c.fov*PI/360)),lod=(r,p)=>{if(SCG.athleteLod)SCG.athleteLod(r,PERSON*tall/max(.5,hypot(c.position.x-p.x,c.position.y-1,c.position.z-p.y)))};
    for(let i=0;i<max(arr.length,this.rigs.length);i++){
      const p=arr[i];let r=this.rigs[i];
      if(!p||p.out){if(r)r.object.visible=false;continue}
      if(!r||r.id!==p.id||r.team!==p.team){
        if(r){this.scene.remove(r.object);release(r.object)}
        r=this.rigs[i]=athlete(this.scene,p,this.kits[p.team],this.quality);r.team=p.team;this.dress(r.object);
        if(!this.manual)r.object.scale.multiplyScalar(1.09)
      }
      // Skip skinning and shadow updates well outside the camera. Keep a generous margin for dives and long shadows.
      if(clip&&p!==m.selected&&p!==m.selected2){
        this.cropBall.center.set(p.x,1+(p.jump||0),p.y);
        if(!this.frustum.intersectsSphere(this.cropBall)){r.object.visible=false;continue}
      }
      r.object.visible=true;lod(r,p);pose(r,p,dt,this.age,this.manual||!!stage,stage?null:m);
      if(stage)gesture(r,p,stage)
    }
    if(this.closeup){
      const i=this.star=arr.indexOf(scorer)>=0?arr.indexOf(scorer):arr.findIndex(p=>p.id===scorer.id&&p.team===scorer.team),r=this.rigs[i];
      if(r){r.object.visible=true;groupCelebration(this,m,arr[i],arr,dt,this.age);this.portrait(arr[i],r,dt);
        // Nobody walks through the shot.
        const k=this.closeCam,ax=c.position.x,az=c.position.z,bx=k.x-ax,bz=k.z-az,l2=bx*bx+bz*bz;
        for(let j=0;j<arr.length;j++){const o=this.rigs[j],p=arr[j];if(j===i||!o?.object.visible)continue;const x=o.object.position.x,z=o.object.position.z,t=((x-ax)*bx+(z-az)*bz)/l2;if(t<.93&&t>-.4&&hypot(ax+bx*t-x,az+bz*t-z)<.95)o.object.visible=false}
      }else this.closeup=false
    }else this.lastScorer=null;
    for(let j=0;j<arr.length;j++){const r=this.rigs[j];if(r?.object.visible)this.shadows.player(r,arr[j])}
    this.stageCup=!!stage?.cup;
    if(stage?.cup){if(!this.prize)this.prize=trophyScene(this.scene,this.kits[stage.win]);this.prize.update(stage)}else if(this.prize)this.prize.root.visible=false;
    this.net(m,dt,this.mode==='replayNet'?1:0);this.barriers(stage?[]:m.obstacles||[]);
    const extras=m.extraBalls||[];
    for(let i=0;i<max(this.balls.length,extras.length+1);i++){
      if(!this.balls[i]){this.balls[i]=this.dress(soccerBall(this.ballColor));this.scene.add(this.balls[i])}
      ballFrame(this.balls[i],stage?null:i?extras[i-1]:m.ball,dt,this.manual,this.wide,this.shadows,this.closeup||special?.78:1)
    }
    this.trail(stage||this.closeup?null:m.ball,c,dt);
    if(this.cinematic||!stage)this.dust.update(m,stage?[]:arr,dt);
    const won=stage?.act==='victory',party=won&&progress>.12||goal&&this.closeup&&m.possession===0&&this.cinematic;
    this.arena.confetti(party,won?stage.center:c.position.x*.5+this.focus.x*.5,won?(stage.people.find(p=>p.leader)?.y??P.cy)-1:c.position.z-3,dt,!dt);
    this.arena.update(m,dt,won);
    this.officials(m,this.age,dt,!this.manual&&!this.closeup&&arr.length>=4&&!stage,this.shadows,lod);
    // Nobody wants the back of the referee in a replay.
    if(special||String(this.mode).startsWith('replay'))for(const r of this.officials.rigs()){const o=r.object.position;if(hypot(o.x-c.position.x,o.z-c.position.z)<8)r.object.visible=false}
    this.shadows.finish();
    const pin=this.closeup||special||this.hideSelection||this.manual&&!m.selected?null:m.selected;
    this.mark(pin,this.age,pin?hypot(c.position.x-pin.x,c.position.y-1,c.position.z-pin.y)*2*Math.tan(c.fov*PI/360)/this.height:0);
    this.draw();
    if((this.quality==='auto'||this.low)&&!this.idle&&dt>0&&dt<.22&&!this.manual&&!stage){
      if(this.warm>0){this.warm--;return}
      // Hysteresis prevents a changing resolution every time the ball moves.
      this.slow+=dt;this.frames++;
      if(this.slow>=.96&&this.frames>=9){
        const fps=this.frames/this.slow,old=this.adapt;
        this.frames=0;this.slow=0;
        this.stable=fps>54?this.stable+1:0;
        if(fps<27)this.adapt=max(.56,old*.76);
        else if(fps<39)this.adapt=min(old,max(.65,old*.9));
        else if(fps<50&&old>.8)this.adapt=max(.8,old*.95);
        else if(this.stable>=4){this.adapt=min(1,old+.08);this.stable=0}
        if(this.adapt!==old){this.resize();this.warm=4}
      }
    }
  }
  project(x,y,z=0){
    const v=this.projector.set(x,z,y).project(this.camera);
    return {x:(v.x+1)*this.width*.5,y:(1-v.y)*this.height*.5}
  }
  dispose(){
    if(this.closed)return;
    this.closed=true;this.lens?.dispose();this.turf.dispose();this.arena.dispose();this.env.dispose();this.key.shadow.map?.dispose();
    release(this.scene);this.scene.environment=null;this.scene.clear();this.rigs.length=0;
    this.renderer.dispose();
    // Reclaim texture canvases when leaving the last active arena. Holding
    // several detached 2K surfaces can exhaust iPadOS's canvas memory pool.
    if(--arenaCount===0)for(const key in backgrounds){
      const image=backgrounds[key].image;image.width=image.height=1;
      delete backgrounds[key]
    }
    // Do not retain WebGL contexts on detached canvases on iPad.
    if(this.renderer.forceContextLoss)this.renderer.forceContextLoss();
  }
}
// ---- Dressing room ----------------------------------------------------------------------------------------
// The same player model under studio lamps, with a soft box reflection and a real shadow on a clear floor.
function studioLight(renderer,scene){
  const s=new T.Scene(),box=(x,y,z,w,h,d,c,k)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:col(c).multiplyScalar(k),toneMapped:false,side:T.DoubleSide}));m.position.set(x,y,z);s.add(m);return m};
  box(0,2,0,14,8,14,'#3a4658',1).material.side=T.BackSide;box(-4.5,4,3.6,.2,3.4,3.2,'#fff6e6',9);box(5.2,3,1.4,.2,3.6,2,'#cfe4ff',6);box(0,5.7,-1,6,.2,3,'#ffffff',4.5);box(0,-1.9,0,14,.2,14,'#4a5866',1);box(3,2.4,-5.8,1.4,4,.2,'#9fd6ff',8);
  const pm=new T.PMREMGenerator(renderer),rt=pm.fromScene(s,.02,.1,40);scene.environment=rt.texture;pm.dispose();s.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});return rt
}
window.previewTeam=function(canvas,opts,players){
  const low=opts.quality==='low';
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:!low,stencil:false,powerPreference:'low-power'});
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(28,1,.05,40),sun=V(-.42,.80,.62).normalize(),shadows=contact(scene,{sun},!low,false);
  renderer.outputColorSpace=T.SRGBColorSpace;renderer.setClearColor?.(0,0);renderer.toneMapping=T.CustomToneMapping;renderer.toneMappingExposure=lookOf('studio',1.02);
  const env=studioLight(renderer,scene),key=new T.DirectionalLight(0xfff1dc,2.9),rim=new T.DirectionalLight(0x9fd4ff,3.0),front=new T.DirectionalLight(0xf2f6ff,.35);
  key.position.copy(sun).multiplyScalar(12);rim.position.set(3.4,3.2,-4);front.position.set(1.5,1.5,6);scene.add(key,key.target,rim,front,new T.HemisphereLight(0xeaf2ff,0x5a6674,.32));
  if(!low){
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;key.castShadow=true;const s=key.shadow;s.mapSize.set(1024,1024);s.bias=-.0006;s.normalBias=.014;s.radius=3;s.camera.near=1;s.camera.far=30;
    const floor=panel(scene,new T.ShadowMaterial({opacity:.36,color:0x04080f}),24,16,0,.004,0,-PI/2);floor.receiveShadow=true;floor.renderOrder=-8
  }
  let rigs=[],lastTime=0,width=0,height=0,closed=false,kits=opts.kits;
  function setPlayers(next,newKits=kits){
    if(closed)return;
    for(const r of rigs){scene.remove(r.object);release(r.object)}
    kits=newKits;players=next.slice(0,11);
    rigs=players.map(p=>{const r=athlete(scene,p,kits[p.team||0]||kits[0],low?'low':'high');if(!low)r.object.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});return r})
  }
  function render(angle=0,dance=null){
    if(closed)return;
    const t=performance.now()/1000,dt=lastTime?min(.09,t-lastTime):0;lastTime=t;
    const w=max(1,canvas.clientWidth),h=max(1,canvas.clientHeight);
    if(w!==width||h!==height){
      width=w;height=h;
      renderer.setPixelRatio(min(low?1.24:2,window.devicePixelRatio||1,sqrt(1700000/(w*h))));
      renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
    }
    const count=players.length,rows=count>5?2:1,cols=Math.ceil(count/rows),widthM=(cols-1)*.91+1;
    const tallest=rigs.reduce((v,r)=>max(v,r.scale||1),.96);
    const showcase=dance!==null&&count===1;
    const dist=showcase?max(6.25*tallest,1.97/(.45*camera.aspect)):max(rows===1?4.19*tallest:7.02,widthM/(.457*camera.aspect));
    camera.position.set(0,rows===1?1.25:2.83,dist);camera.lookAt(0,showcase?1.29*tallest:rows===1?.897*tallest:1.28,0);
    const half=max(1.6,widthM*.6+.7);if(!low&&key.shadow.camera.right!==half){const q=key.shadow.camera;q.left=q.bottom=-half;q.right=q.top=half;q.updateProjectionMatrix()}
    const px=1.8*renderer.getPixelRatio()*h/(2*dist*Math.tan(camera.fov*PI/360));
    shadows.start();
    for(let i=0;i<count;i++){
      const row=Math.floor(i/cols),size=row===0?cols:count-cols;
      const x=(i%cols-(size-1)*.5)*.91,z=rows===1?.026:.39-row*.93;
      const p={...players[i],x,y:z,vx:0,vy:0,angle:PI/2-angle,team:0};
      SCG.athleteLod?.(rigs[i],px);
      if(showcase){
        p.celebrate=true;p.cheer=1;
        pose(rigs[i],p,dt,t,true);
        goalPose(rigs[i],p,{phase:'goal',possession:0,ballTouch:p,wait:2.25-dance,time:0,duration:90});
      }else pose(rigs[i],p,dt,t,true);
      rigs[i].object.position.y+=row*.46;
      shadows.player(rigs[i],p)
    }
    shadows.finish();renderer.render(scene,camera)
  }
  setPlayers(players);
  return {render,setPlayers,dispose(){
    if(closed)return;closed=true;env.dispose();key.shadow.map?.dispose();release(scene);scene.environment=null;scene.clear();renderer.dispose();renderer.forceContextLoss?.()
  }}
};
window.strikeStage=stagePlayers;
window.Stadium=Stadium;
Object.assign(SCG,{cameraCut,Stadium});
})();
