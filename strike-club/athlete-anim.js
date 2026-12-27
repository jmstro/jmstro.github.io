/* STRIKE CLUB 5 • player animation: captured motion, saves, celebrations and ceremony staging */
(() => {
'use strict';
if(!window.THREE)return;
const SCG=window.SCG;
const {T,sin,cos,hypot,PI,abs,sqrt,min,max,exp,pow,TAU,clamp,ramp,V,unit,smooth,pulse,angular,agedCloth}=SCG;
SCG.SCAssets?.add('motion','./assets/motion.bin',buf=>parse(buf));
// ---------------------------------------------------------------------------------------------------------
// Captured motion. assets/motion.bin holds 30 Hz clips cut from the CMU motion capture archive plus key-posed
// saves and slides (build/motion). Every frame: pick clips from the player fields, blend them into a control
// pose (torso and arms as joint rotations, legs as boot targets), smooth over any switch, keep planted boots
// where they stand on the pitch, then solve legs and arms against the real ball.
// Object space: x to the player's left, y up, z forward, in metres before the object scale.
const J=19,SIZE=J*4+3,NQ=15,VEC=NQ*4,CTRL=VEC+15,ROOT=VEC,TOE=VEC+3,POLE=VEC+9;
const RAWQ=[0,1,2,3,4,5,6,7,8,-1,12,13,14,15,-1];     // control joint -> clip joint (boots are solved)
const swapped=i=>i<5?i:i<12?i+7:i-7;
const BALL_R=.11;
let LIB=null,noLib=false;
let X=0,Y=0,Z=0;                                       // result of rot()
const rot=(q,i,x,y,z)=>{const a=q[i],b=q[i+1],c=q[i+2],w=q[i+3],u=2*(b*z-c*y),v=2*(c*x-a*z),t=2*(a*y-b*x);X=x+w*u+b*t-c*v;Y=y+w*v+c*u-a*t;Z=z+w*t+a*v-b*u};
const unrot=(q,i,x,y,z)=>{const a=-q[i],b=-q[i+1],c=-q[i+2],w=q[i+3],u=2*(b*z-c*y),v=2*(c*x-a*z),t=2*(a*y-b*x);X=x+w*u+b*t-c*v;Y=y+w*v+c*u-a*t;Z=z+w*t+a*v-b*u};
function mul(o,k,p,i,q,j){
  const a=p[i],b=p[i+1],c=p[i+2],w=p[i+3],x=q[j],y=q[j+1],z=q[j+2],v=q[j+3];
  o[k]=w*x+a*v+b*z-c*y;o[k+1]=w*y-a*z+b*v+c*x;o[k+2]=w*z+a*y-b*x+c*v;o[k+3]=w*v-a*x-b*y-c*z
}
function mulInv(o,k,p,i,q,j){                          // conj(p) * q
  const a=-p[i],b=-p[i+1],c=-p[i+2],w=p[i+3],x=q[j],y=q[j+1],z=q[j+2],v=q[j+3];
  o[k]=w*x+a*v+b*z-c*y;o[k+1]=w*y-a*z+b*v+c*x;o[k+2]=w*z+a*y-b*x+c*v;o[k+3]=w*v-a*x-b*y-c*z
}
function norm(q,i){const n=1/(sqrt(q[i]*q[i]+q[i+1]*q[i+1]+q[i+2]*q[i+2]+q[i+3]*q[i+3])||1);q[i]*=n;q[i+1]*=n;q[i+2]*=n;q[i+3]*=n}
function mix(o,k,q,j,w){                               // o toward q, normalised lerp
  const s=o[k]*q[j]+o[k+1]*q[j+1]+o[k+2]*q[j+2]+o[k+3]*q[j+3]<0?-w:w,u=1-w;
  o[k]=o[k]*u+q[j]*s;o[k+1]=o[k+1]*u+q[j+1]*s;o[k+2]=o[k+2]*u+q[j+2]*s;o[k+3]=o[k+3]*u+q[j+3]*s;norm(o,k)
}
const E=new Float64Array(64);                          // small quaternion scratch
function euler(o,k,p,y,r){                             // yaw * pitch * roll
  const a=sin(p*.5),A=cos(p*.5),b=sin(y*.5),B=cos(y*.5),c=sin(r*.5),C=cos(r*.5);
  o[k]=B*a*C+b*A*c;o[k+1]=b*A*C-B*a*c;o[k+2]=B*A*c-b*a*C;o[k+3]=B*A*C+b*a*c
}
function bend(q,i,p,y,r){euler(E,0,p,y,r);mul(E,4,q,i,E,0);q[i]=E[4];q[i+1]=E[5];q[i+2]=E[6];q[i+3]=E[7]}     // after q, in its own frame
function lean(q,i,p,y,r){euler(E,0,p,y,r);mul(E,4,E,0,q,i);q[i]=E[4];q[i+1]=E[5];q[i+2]=E[6];q[i+3]=E[7]}     // before q, in the parent frame
// Rotation with local -Y along (dx,dy,dz) and local +X along the unit hinge axis (xx,xy,xz) of the limb.
function hinge(o,k,dx,dy,dz,xx,xy,xz){
  const n=1/(hypot(dx,dy,dz)||1),yx=-dx*n,yy=-dy*n,yz=-dz*n,zx=xy*yz-xz*yy,zy=xz*yx-xx*yz,zz=xx*yy-xy*yx,t=xx+yy+zz;
  if(t>0){const s=.5/sqrt(t+1);o[k+3]=.25/s;o[k]=(yz-zy)*s;o[k+1]=(zx-xz)*s;o[k+2]=(xy-yx)*s}
  else if(xx>yy&&xx>zz){const s=2*sqrt(1+xx-yy-zz);o[k+3]=(yz-zy)/s;o[k]=.25*s;o[k+1]=(yx+xy)/s;o[k+2]=(zx+xz)/s}
  else if(yy>zz){const s=2*sqrt(1+yy-xx-zz);o[k+3]=(zx-xz)/s;o[k]=(yx+xy)/s;o[k+1]=.25*s;o[k+2]=(zy+yz)/s}
  else{const s=2*sqrt(1+zz-xx-yy);o[k+3]=(xy-yx)/s;o[k]=(zx+xz)/s;o[k+1]=(zy+yz)/s;o[k+2]=.25*s}
}
const yawOf=(q,i)=>{rot(q,i,1,0,0);return Math.atan2(-Z,X)};      // by the side axis, so a boot standing on its toes still has a heading
const wrap=x=>x-TAU*Math.floor((x+PI)/TAU);

// ---- library
function parse(buf){
  const n=new DataView(buf).getUint32(0,true),head=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n))),src=new Int16Array(buf,4+n),clips={};
  const total=src.length/80,data=new Float32Array(total*SIZE),touch=new Uint8Array(total);
  for(let f=0;f<total;f++){
    const a=f*80,b=f*SIZE;for(let j=0;j<76;j++)data[b+j]=src[a+j]/32767;
    for(let j=76;j<79;j++)data[b+j]=src[a+j]/8192;touch[f]=src[a+79]
  }
  for(const c of head.clips)clips[c.n]={...c,time:(c.f-1)/c.r,loop:!!c.loop||!!c.gait};
  const lib={clips,data,touch,leg:head.rig[1]+head.rig[2]};
  // Where the boots stand in each gait: middle of the stance and how far they travel through it.
  const off=offsets(SCG.RIG),s=new Float64Array(SIZE),k=new Float64Array(CTRL);
  for(const c of Object.values(clips)){
    if(!c.gait)continue;
    const ux=sin(c.dir),uz=cos(c.dir),g=c.mid=[0,0,0,0];let travel=0;
    for(let side=0;side<2;side++){
      let a=0,b=0,m=0;
      for(let i=0;i<=8;i++){
        const f=((c.duty*i/8+side*.5)%1)*c.f;take(lib,c,f,f,f,false,s);control(s,k,off,1);
        const x=k[TOE+side*3],z=k[TOE+side*3+2],e=x*ux+z*uz;if(!i)a=e;b=e;g[side*2]+=x/9;g[side*2+1]+=z/9
      }
      travel+=(a-b)*.5
    }
    c.travel=max(.08,travel)
  }
  // Where a struck ball sits in each kick, relative to the pelvis.
  return lib
}
function offsets(R){
  const o=new Float64Array(J*3),put=(j,x,y,z)=>{o[j*3]=x;o[j*3+1]=y;o[j*3+2]=z};
  put(2,...R.chest);put(3,...R.neck);put(4,...R.head);
  for(let k=0;k<2;k++){const s=k?1:-1,b=5+7*k,m=a=>[s*a[0],a[1],a[2]];put(b,...m(R.clav));put(b+1,...m(R.arm));put(b+2,...m(R.fore));put(b+3,...m(R.hand));put(b+4,...m(R.thigh));put(b+5,...m(R.shin));put(b+6,...m(R.foot))}
  return finishOffsets(o)
}
function finishOffsets(o){o.sole=SCG.RIG.sole||.101;o.l1=-o[31];o.l2=-o[34];o.a1=-o[22];o.a2=-o[25];return o}
function rigOffsets(r){
  const o=new Float64Array(J*3),put=(j,b)=>{o[j*3]=b.position.x;o[j*3+1]=b.position.y;o[j*3+2]=b.position.z};
  put(1,r.trunk);put(2,r.chest);put(3,r.neck);put(4,r.head);
  for(const l of r.sides){const b=l.s<0?5:12;put(b,l.clav);put(b+1,l.arm);put(b+2,l.fore);put(b+3,l.hand);put(b+4,l.thigh);put(b+5,l.shin);put(b+6,l.foot)}
  return finishOffsets(o)
}
// Read one pose. Torso, right leg and left leg may use different frames, so gaits with other stance times line up.
function take(lib,c,fb,fr,fl,flip,o){
  const d=lib.data,n=c.f;
  for(let j=0;j<J;j++){
    const src=flip?swapped(j):j,leg=src>8&&src<12?1:src>15?2:0;let f=leg===1?fr:leg===2?fl:fb;
    if(c.loop){f%=n;if(f<0)f+=n}else f=f<0?0:f>n-1?n-1:f;
    const i=f|0,u=f-i,e=c.loop?(i+1)%n:min(i+1,n-1),a=(c.o+i)*SIZE+src*4,b=(c.o+e)*SIZE+src*4,k=j*4;
    const s=d[a]*d[b]+d[a+1]*d[b+1]+d[a+2]*d[b+2]+d[a+3]*d[b+3]<0?-u:u,v=1-u,m=flip?-1:1;
    o[k]=d[a]*v+d[b]*s;o[k+1]=(d[a+1]*v+d[b+1]*s)*m;o[k+2]=(d[a+2]*v+d[b+2]*s)*m;o[k+3]=d[a+3]*v+d[b+3]*s;norm(o,k)
  }
  let f=fb;if(c.loop){f%=n;if(f<0)f+=n}else f=f<0?0:f>n-1?n-1:f;
  const i=f|0,u=f-i,e=c.loop?(i+1)%n:min(i+1,n-1),a=(c.o+i)*SIZE+76,b=(c.o+e)*SIZE+76;
  o[76]=(d[a]*(1-u)+d[b]*u)*(flip?-1:1);o[77]=d[a+1]*(1-u)+d[b+1]*u;o[78]=d[a+2]*(1-u)+d[b+2]*u
}
function touching(lib,c,f,flip){f=c.loop?((f%c.f)+c.f)%c.f:f<0?0:f>c.f-1?c.f-1:f;const b=lib.touch[c.o+(f+.5|0)%c.f];return flip?(b&1)<<1|b>>1:b}
// Clip pose -> control pose: joints for the torso and arms; boot rotation, toe joint position and knee axis for the legs.
const TOEY=-.072,TOEZ=.12;
function control(s,o,off,scale){
  for(let j=0;j<NQ;j++){const r=RAWQ[j];if(r<0)continue;const a=j*4,b=r*4;o[a]=s[b];o[a+1]=s[b+1];o[a+2]=s[b+2];o[a+3]=s[b+3]}
  const x0=o[ROOT]=s[76]*scale,y0=o[ROOT+1]=s[77]*scale,z0=o[ROOT+2]=s[78]*scale;
  for(let k=0;k<2;k++){
    const t=9+7*k,h=t*3,q=(k?14:9)*4;
    rot(s,0,off[h],off[h+1],off[h+2]);let x=x0+X,y=y0+Y,z=z0+Z;
    mul(E,8,s,0,s,t*4);rot(E,8,1,0,0);o[POLE+k*3]=X;o[POLE+k*3+1]=Y;o[POLE+k*3+2]=Z;
    rot(E,8,0,-off.l1,0);x+=X;y+=Y;z+=Z;mul(E,12,E,8,s,t*4+4);rot(E,12,0,-off.l2,0);x+=X;y+=Y;z+=Z;
    mul(o,q,E,12,s,t*4+8);rot(o,q,0,TOEY,TOEZ);o[TOE+k*3]=x+X;o[TOE+k*3+1]=y+Y;o[TOE+k*3+2]=z+Z
  }
}
// ---- per-player state
const S1=new Float64Array(SIZE),S2=new Float64Array(SIZE),K=new Float64Array(CTRL),G=new Float64Array(J*4),W=new Float64Array(J*3);
function setup(r){
  const id=Math.abs(Number(r.id)||0),h=n=>{const x=sin((id+1)*n)*43758.5453;return x-Math.floor(x)};
  const s={off:rigOffsets(r),C:new Float64Array(CTRL),O:new Float64Array(CTRL),P:new Float64Array(CTRL),Q:new Float64Array(CTRL),
    dev:new Float64Array(54),rate:new Float64Array(54),live:false,soft:12,dt1:.016,new:true,t:-9,x:0,y:0,stride:0,turn:r.turn,
    vx:0,vy:0,ax:0,ay:0,spin:0,stand:true,hip:0,side:1,back:false,phase:h(12.99)*TAU,offset:(h(78.2)-.5)*2.4,
    // act: the running full-body move
    act:'',clip:null,at:0,flip:false,rateA:1,from:'',goalAt:-1,moveQ:0,kickK:0,windup:0,swing:0,
    R:new Float64Array(J*4),rawT:new Float64Array(6),qs:new Float64Array(4),toe:[0,0],grip:[.3,.3],grip2:-1,wide:0,gw:1,engRate:0,clockPhase:0,rateNow:0,duty:.6,cad:6,alert:0,mood:0,dribble:0,airK:1,sw:0,swF:0,koT:0,a0:-.12,jumpK:0,warp:0,eta:9,want:0,gx:0,gy:0,gz:0,sx:0,sy:0,sz:0,hx:0,hy:0,hz:0,bx:0,by:1,bz:.5,reachT:0,reachT0:0,volley:false,timed:0,lift:0,lat:0,last:new Float64Array(48),lastOk:false,stepDt:0,one:0,tipHand:0,px6:0,py6:1.3,pz6:0,dirW:[1,0,0,0],late:false,punt:false,heavy:0,diveFlip:false,diveSide:1,diveLife:.68,dove:0,tip:0,shx:0,shz:0,free:0,strike:'side',leap:0,reachK:1,wasHold:0,mateT:-9,mate:null,ballH:0,turnNow:r.turn,turnTo:r.turn,fallK:0,slideK:0,tackleK:0,diveA:0,diveT:0,
    drop:0,look:0,nod:0,lean:0,roll:0,brake:0,call:0,shield:0,low:0,hold:0,reachR:0,reachL:0,tired:0,
    foot:[0,1].map(()=>({q:new Float64Array([0,0,0,1]),st:0,px:0,py:0,pz:0,ax:0,ay:0,yaw:0,rx:0,ry:0,rz:0,rw:0,w0:0,h:0,y:0,low:0,u:0,T:.28,x0:0,y0:0,z0:0,skip:false,on:true})),
    // personal style: arm carriage, posture, tempo
    arms:(h(3.1)-.5)*2,elbow:(h(5.7)-.5)*2,post:(h(9.3)-.5)*2,head:(h(1.7)-.5)*2,idle:h(4.4),clock:h(6.6)*40,gaitB:h(8.8),seed:id};
  s.stepSide=h(8.1)-.5;s.scale=(s.off.l1+s.off.l2)/LIB.leg;return r.mo=s
}
// ---- frame transforms: pitch (engine x,y) <-> object space
let oc=1,os=0,ox=0,oy=0,oz=0,kx=1,ky=1,kz=1;
function frame(r){const o=r.object;oc=cos(r.turn);os=sin(r.turn);ox=o.position.x;oy=o.position.y;oz=o.position.z;kx=o.scale.x;ky=o.scale.y;kz=o.scale.z}
function toObj(wx,wh,wy){const x=wx-ox,z=wy-oz;X=(x*oc-z*os)/kx;Y=(wh-oy)/ky;Z=(x*os+z*oc)/kz}
function toPitch(x,z){const a=x*kx,b=z*kz;X=ox+a*oc+b*os;Z=oz-a*os+b*oc}

// ---- smoothing across switches (critically damped, keeps some of the old speed so limbs follow through)
function cut(s,soft){
  const {P,Q,C,dev,rate}=s;if(s.new)return;s.soft=soft;s.live=true;const inv=.55/max(.008,s.dt1);
  for(let j=0;j<NQ;j++){
    const a=j*4,b=j*3;logDiff(P,a,C,a);dev[b]=X;dev[b+1]=Y;dev[b+2]=Z;
    logDiff(P,a,Q,a);let vx=X*inv,vy=Y*inv,vz=Z*inv;const n=hypot(vx,vy,vz),m=n>9?9/n:1;rate[b]=vx*m;rate[b+1]=vy*m;rate[b+2]=vz*m
  }
  for(let i=0;i<3;i++){dev[45+i]=P[ROOT+i]-C[ROOT+i];rate[45+i]=clamp((P[ROOT+i]-Q[ROOT+i])*inv,-1.6,1.6)}
  for(let i=0;i<6;i++){dev[48+i]=P[POLE+i]-C[POLE+i];rate[48+i]=0}
}
function logDiff(p,i,q,j){                               // rotation vector of p * conj(q)
  E[20]=-q[j];E[21]=-q[j+1];E[22]=-q[j+2];E[23]=q[j+3];mul(E,16,p,i,E,20);const w=E[19]<0?-1:1,n=hypot(E[16],E[17],E[18]);
  const k=n<1e-6?2:2*Math.atan2(n,E[19]*w)/n;X=E[16]*w*k;Y=E[17]*w*k;Z=E[18]*w*k
}
function settle(s,dt){
  const {C,O,dev,rate}=s;O.set(C);if(!s.live)return;
  const l=s.soft,e=exp(-l*dt);let big=0;
  for(let i=0;i<54;i++){const x=dev[i],v=rate[i],q=v+l*x;dev[i]=(x+q*dt)*e;rate[i]=(v-q*l*dt)*e;big=max(big,abs(dev[i]))}
  for(let j=0;j<NQ;j++){
    const a=j*4,b=j*3,x=dev[b],y=dev[b+1],z=dev[b+2],n=hypot(x,y,z);if(n<1e-5)continue;const k=sin(n*.5)/n;
    E[24]=x*k;E[25]=y*k;E[26]=z*k;E[27]=cos(n*.5);mul(O,a,E,24,C,a)
  }
  for(let i=0;i<3;i++)O[ROOT+i]+=dev[45+i];for(let i=0;i<6;i++)O[POLE+i]+=dev[48+i];
  if(big<.0015)s.live=false
}

// ---- gait
const speedOf=[0,1.35,3.25,4.8,7.9],W5=new Float64Array(5);
const engineGait=v=>4.4*min(1,v/2.8)+6.6*min(1,v/5.9)+max(0,v-5.9)*.9;
const natural=v=>v<2.9?3.7+1.5*v:engineGait(v);
const duties=v=>v<1.4?.62-.04*v:v<3.2?.564-.164*(v-1.4):max(.19,.269-.017*(v-3.2));
const warp=(p,d,c)=>p<d?p/d*c:c+(p-d)/(1-d)*(1-c);     // stance and swing of a clip stretched to the wanted split
let accW=0;
function add(c,ph,phR,phL,w,flip,part){                  // part 1 torso, 2 legs, 3 all
  take(LIB,c,ph,phR,phL,flip,S2);
  const first=accW===0;accW+=w;
  for(let j=0;j<J;j++){
    if(!(part&(j>8&&j<12||j>15?2:1)))continue;const k=j*4;
    const s=S1[k]*S2[k]+S1[k+1]*S2[k+1]+S1[k+2]*S2[k+2]+S1[k+3]*S2[k+3]<0?-w:w;
    S1[k]+=S2[k]*s;S1[k+1]+=S2[k+1]*s;S1[k+2]+=S2[k+2]*s;S1[k+3]+=S2[k+3]*s
  }
  if(part&1){S1[76]+=S2[76]*w;S1[77]+=S2[77]*w;S1[78]+=S2[78]*w}
}
// Legs and torso of a cyclic gait at phase ph (0 right boot lands, .5 left boot lands).
function addGait(c,ph,d,w,flip,part=3){
  if(w<.004)return;const n=c.f;let r=ph,l=(ph+.5)%1;
  if(flip){r=warp(r,d,c.duty);l=warp(l,d,c.duty);add(c,((ph+.5)%1)*n,((r+.5)%1)*n,l*n,w,true,part)}   // mirrored clips trade sides half a cycle later
  else add(c,ph*n,warp(r,d,c.duty)*n,((warp(l,d,c.duty)+.5)%1)*n,w,false,part)
}
let tvx=0,tvz=0,mR0=0,mR1=0,mL0=0,mL1=0;                // blended stance travel and middles
function geo(c,w,flip){
  const g=c.mid,x=sin(c.dir)*c.travel*w,m=flip?-1:1;tvx+=x*m;tvz+=cos(c.dir)*c.travel*w;
  if(flip){mR0-=g[2]*w;mR1+=g[3]*w;mL0-=g[0]*w;mL1+=g[1]*w}else{mR0+=g[0]*w;mR1+=g[1]*w;mL0+=g[2]*w;mL1+=g[3]*w}
}
function gaitPose(s,p,v,vx,vz,dt,cad,keep,alert){
  const clips=LIB.clips,C=s.C,ph=s.phase/TAU;S1.fill(0);accW=0;tvx=tvz=mR0=mR1=mL0=mL1=0;
  // Direction of travel against the shoulders. Hips turn into the run, the chest keeps facing the ball.
  const dir=v>.15?Math.atan2(vx,vz):0,far=abs(dir);
  if(v>.6){
    if(far<2.5)s.side=dir<0?-1:1;
    const lim=s.back?1.55:2.05;s.back=far>lim&&v<(s.back?4.4:3.7)
  }
  let want=0;
  if(v>.6)if(s.back)want=wrap(dir-PI*s.side)*.75;
  else{const d=far>2.5?s.side*far:dir;want=clamp(d,-2.35,2.35)*(alert&&v<2.6?.28:unit((v-1)/1.7)*.55+.45*unit((v-2.4)/1.6))}
  s.hip+=clamp(want-s.hip,-9*dt,9*dt)*(1-exp(-dt*16)+.35*(dt>0));if(s.new)s.hip=want;
  const rest=wrap(dir-s.hip),q=abs(rest);
  let fw=smooth((1.35-q)/.75),bk=smooth((q-1.75)/.7),sd=max(0,1-fw-bk);const nn=1/(fw+bk+sd);fw*=nn;bk*=nn;sd*=nn;
  // legs follow a change of direction at once, the torso takes a moment
  const g=s.dirW,ez=s.snap?1:1-exp(-dt*9),flip=rest<0;g[0]+=(fw-g[0])*ez;g[1]+=(bk-g[1])*ez;g[2]+=((flip?0:sd)-g[2])*ez;g[3]+=((flip?sd:0)-g[3])*ez;const tf=g[0],tb=g[1];
  // speed nodes
  W5.fill(0);let i=0;while(i<3&&v>speedOf[i+1])i++;const u=unit((v-speedOf[i])/(speedOf[i+1]-speedOf[i]));W5[i]=1-u;W5[i+1]=u;
  const d=duties(v),b=s.gaitB,legW=W5[0]+W5[1];
  const idle=1-smooth((v-.15)/.95);
  const w1=s.mood?clips.sad:clips.walk,w2=s.mood?clips.sad:clips.walk2,up=1-idle,wk=legW*tf*up;
  addGait(w1,ph,d,legW*(1-b)*fw,false,2);geo(w1,legW*(1-b)*fw,false);addGait(w2,ph,d,legW*b*fw,false,2);geo(w2,legW*b*fw,false);
  if(wk>.004)addGait(b<.5?w1:w2,ph,d,wk,false,1);
  const J1=W5[2]*fw,R1=W5[3]*fw,jt=W5[2]*tf*up,rt=W5[3]*tf*up,st=W5[4]*tf;
  if(J1>.004){addGait(clips.jog,ph,d,J1*(1-b),false,2);addGait(clips.jog2,ph,d,J1*b,false,2);geo(clips.jog,J1*(1-b),false);geo(clips.jog2,J1*b,false);}addGait(b<.5?clips.jog:clips.jog2,ph,d,jt,false,1);
  if(R1>.004){addGait(clips.run,ph,d,R1*(1-b),false,2);addGait(clips.run2,ph,d,R1*b,false,2);geo(clips.run,R1*(1-b),false);geo(clips.run2,R1*b,false);}addGait(b<.5?clips.run2:clips.run,ph,d,rt,false,1);
  if(W5[4]*fw>.004){addGait(clips.sprint,ph,d,W5[4]*fw,false,2);geo(clips.sprint,W5[4]*fw,false)}addGait(clips.sprint,ph,d,st,false,1);
  if(bk>.004){addGait(clips.back,ph,d,bk,false,2);geo(clips.back,bk,false)}addGait(clips.back,ph,d,tb*up,false,1);
  if(sd>.004){addGait(clips.shuf,ph,d,sd,flip,2);geo(clips.shuf,sd,flip)}
  const low=alert?unit((v-.9)/1.2):unit((v-1.7)/1.2);
  for(let k=2;k<4;k++){const w=g[k]*up;if(w<.004)continue;addGait(clips.side,ph,d,w*(1-low),k===3,1);addGait(clips.shuf,ph,d,w*low,k===3,1)}
  if(idle>.004)idleTorso(s,idle,1);
  for(let j=0;j<J;j++)norm(S1,j*4);
  control(S1,C,s.off,s.scale);
  // Stretch and turn the steps so that a planted boot moves back exactly as fast as the body moves on.
  const T=TAU/max(.4,cad),wantT=v*d*T/((kx+kz)*.5),n=hypot(tvx,tvz)||.001,ux=tvx/n,uz=tvz/n,k=clamp(wantT/n,.0,3),lx=v>.05?sin(rest):0,lz=v>.05?cos(rest):1;
  // Running boots land just beside the middle line and swing through under their own hip. Side steps stay wide enough not to cross.
  const track=ramp(.058,.042,unit((v-1)/4)),spread=.9*ramp(1,ramp(.7,.26,unit((v-1.2)/3)),fw),wide=min(.34,(.5*min(wantT,n*3)+.06)*abs(lx));
  s.lat+=((v>.3?abs(lx)*(1-unit((v-2.6)/1.6)):0)-s.lat)*(s.snap?1:1-exp(-dt*7));
  for(let f=0;f<2;f++){
    const o=TOE+f*3,e=f?1:-1,mx=f?mL0:mR0,m1=f?mL1:mR1,x=C[o]-mx,z=C[o+2]-m1,a=x*ux+z*uz,c=(z*ux-x*uz)*spread,m0=e*max(min(ramp(mx*e,track,fw),.17+.035*v),wide);
    const far=abs(a*k)-.5*wantT,go=a*k-(far>0?Math.sign(a)*far*.65*abs(lx):0);C[o]=m0+go*lx-c*lz;C[o+2]=m1+go*lz+c*lx;lean(C,f?56:36,0,e*.085*fw,0);
    if(k<.6){const g=TOEY+s.off.sole;C[o+1]=g+(C[o+1]-g)*(.45+.55*k/.6)}
  }
  if(abs(s.hip)>.001)turnHips(C,s.hip,.86);
  s.duty=d;s.cad=cad
}
// Rotate pelvis and legs by yaw, then wind the spine back so that the chest keeps `hold` of the old facing.
function turnHips(C,yaw,hold){
  E[28]=0;E[29]=sin(yaw*.5);E[30]=0;E[31]=cos(yaw*.5);const c=cos(yaw),n=sin(yaw);
  for(const a of BOOTS){mul(E,32,E,28,C,a);C[a]=E[32];C[a+1]=E[33];C[a+2]=E[34];C[a+3]=E[35]}
  for(const o of SPINS){const x=C[o],z=C[o+2];C[o]=x*c+z*n;C[o+2]=z*c-x*n}
  const back=-clamp(yaw,-1.5,1.5)*hold;lean(C,4,0,back*.48,0);lean(C,8,0,back*.52,0)
}
const BOOTS=[0,36,56],SPINS=[ROOT,TOE,TOE+3,POLE,POLE+3];
function idleTorso(s,w,part){                             // weight shifts, tired and alert stances
  const c=LIB.clips,t=s.clock,tired=s.tired,ready=s.alert,A=s.idle<.36?c.idle1:s.idle<.7?c.idle2:c.idle3,a=w*(1-ready)*(1-tired);
  if(a>.004){const f=t*A.r*.92;add(A,f,f,f,a,s.seed%2===1,part)}
  if(ready*w>.004){const f=t*c.ready.r;add(c.ready,f,f,f,ready*w,s.seed%3===1,part)}
  if(tired*w*(1-ready)>.004){const H=s.idle>.55?c.knees:c.hips,f=t*H.r;add(H,f,f,f,tired*w*(1-ready),false,part)}
}
function standPose(s){S1.fill(0);accW=0;idleTorso(s,1,3);for(let j=0;j<J;j++)norm(S1,j*4);control(S1,s.C,s.off,s.scale)}
// ---- full-body moves
const kickClips={shoot:['drive','drive2'],power:['drive'],slidingShot:['drive2'],pass:['pass1','pass2'],through:['pass1','curl'],oneTwo:['pass2'],inside:['pass2'],outside:['pass1'],cross:['lob'],lob:['lob','curl'],clear:['drive2'],finesse:['curl'],chip:['lob'],backheel:['heel'],heelPass:['heel']};
// How the boot meets the ball: yaw (toe out) and pitch (toe down) of the boot, contact point on it from the ankle.
const strikes={shoot:[.12,.62,0,-.02,.085],side:[1.12,-.02,.046,-.055,.05],curl:[.6,.34,.038,-.042,.08],chip:[.1,.12,0,-.088,.165],lob:[.45,.42,.02,-.055,.105],out:[-.5,.5,-.04,-.04,.08],heel:[0,-.12,0,-.055,-.078]};
const strikeOf={shoot:'shoot',power:'shoot',slidingShot:'shoot',clear:'shoot',pass:'side',through:'side',oneTwo:'side',inside:'curl',finesse:'curl',cross:'lob',lob:'lob',chip:'chip',outside:'out',backheel:'heel',heelPass:'heel'};
const airMoves={header:1,divingHeader:1,bicycle:1,scissor:1,volley:1,chest:1};
const fakes={fake:1,fakeShot:1,fakePass:1};
const timing=()=>window.SCPitch?.timing||{kick:.46,contactK:.74,shotContact:.12};
let nName='',nClip=null,nAt=0,nFlip=false,nNew=false,nSoft=20,nPart=1;
function want(name,clip,at,flip,fresh=false,soft=20){nName=name;nClip=clip;nAt=at;nFlip=flip;nNew=fresh;nSoft=soft}
function chooseMove(s,p,m,v,dt,sec){
  const c=LIB.clips,k=p.kick||0,q=1-(p.moveT||0),move=p.move||'',flip=p.kickFoot<0,T=timing();
  nName='';nClip=null;
  const rising=k>s.kickK+.02,freshKick=k>s.kickK+.15,freshMove=(p.moveT||0)>s.moveQ+.2;
  // ground and body contact first
  if(p.fall>0){const t0=s.act==='trip'?s.at:0;want('trip',c.trip,t0,s.seed%2===1,s.fallK<p.fall-.2,26);return}
  if((p.slide||0)>0){want('slide',c.slide,max((1-p.slide)*.72,0),flip&&move!=='slide',p.slide>s.slideK+.2,30);return}
  if(diving(s,p,m,dt)){return}
  // out of the hands: overarm, whatever the ball does next
  if(freshKick)s.punt=p.role==='GK'&&s.wasHold>.25&&!(p.windup>0);
  if(k>0&&!fakes[move]&&!airMoves[move]&&move!=='throw'&&!s.punt){
    const list=kickClips[move]||kickClips.pass,clip=c[list[s.seed%list.length]];
    want('kick',clip,clip.tc+(rising&&k<T.contactK-.09?-T.shotContact:(T.contactK-k)*T.kick),flip,freshKick,34);s.strike=strikeOf[move]||'side';return
  }
  if((move==='throw'||s.punt)&&k>0){const clip=p.role==='GK'&&s.wasHold>0?c.throwGK:c.throwIn;want('throw',clip,clip.tc+(T.contactK-k)*T.kick,p.role==='GK'&&flip,freshKick,30);return}
  if(airMoves[move]&&(k>0||p.moveT>0)&&move!=='chest'){
    const clip=c[move],side=move==='volley'?s.act==='air'&&s.clip===clip?s.flip:BX>0:flip;           // volleys use the boot that is nearer
    want('air',clip,clip.tc+(T.contactK-k)*T.kick,side,freshKick&&s.act!=='air',30);return
  }
  if(move==='chest'&&p.moveT>0){want('chest',c.chest,c.chest.tc*.6+q*(p.moveD||.46),false,freshMove,26);return}
  if(fakes[move]&&p.moveT>0){
    // full back-swing, then the boot stops over the ball
    const clip=c[move==='fakePass'?'pass1':'drive'],u=q<.42?smooth(q/.42)*.30:.30-.16*smooth((q-.42)/.58);want('fake',clip,clip.tc-.34+u,flip,freshMove,24);return
  }
  if((p.tackle||0)>0){want('tackle',c.tackle,(1-p.tackle)*.35,s.stepSide>0,p.tackle>s.tackleK+.2,28);return}
  if(p.role==='GK'&&(move==='catch'||move==='punch'||move==='parry')&&p.moveT>0&&!s.dove){
    const high=s.ballH>1.55||s.act==='claim',clip=move==='punch'?c.punch:high?c.claim:s.ballH<.55&&move==='catch'?c.smother:null;
    if(clip){want(move,clip,(move==='punch'?.17:high?.26:.10)+q*(p.moveD||.5),flip,freshMove,26);return}
  }
  anticipate(s,p,m)
}
// Load the jump or the swing before an airborne ball arrives. The engine predicts where it drops (m.air) and starts
// the leap itself. Replays only carry the leap, so a rising p.jump under a high ball counts too.
function anticipate(s,p,m){
  if(!m||m.owner||!m.ball||p.hands)return false;
  const c=LIB.clips,b=m.ball,keep=p.role==='GK',a=m.air,near=hypot(b.x-p.x,b.y-p.y);let left=9;
  if(a&&Number.isFinite(m.elapsed)&&(keep||a.who?.[p.team]?.includes(p.slot))&&hypot(a.x-p.x,a.y-p.y)<1.7)left=a.at-m.elapsed;
  else if(s.act==='air'||s.act==='claim')return false;
  else if((p.jump||0)>s.jumpK+.004&&b.z>1.5&&near<3.2)left=.23;
  if(left<.27&&left>-.1&&(p.jump||0)>.01){
    if(keep){want('claim',c.claim,.30-left,false,false,24);return true}
    want('air',c.header,c.header.tc-left,p.kickFoot<0,false,24);return true
  }
  if(m.target!==p||keep||!m.flight||b.z>2.6)return false;
  // a volley needs the leg cocked in time
  const sp=hypot(b.vx||0,b.vy||0);if(sp<3)return false;const eta=(near-1.3)/sp;if(eta>.18||eta<0)return false;
  const h=b.z+(b.vz||0)*eta-4.9*eta*eta,cmd=[m.pending,m.pending2].find(x=>x?.p===p),L=window.SCPitch?.of?.(m).L||60,u=p.team?L-p.x:p.x;
  if(h<.56||h>1.36||!(cmd?airMoves[cmd.kind]||cmd.kind==='shoot':m.selected!==p&&u>L-15))return false;
  const kind=cmd&&/scissor|bicycle/.test(cmd.kind)?cmd.kind:'volley',clip=c[kind];if(kind==='volley'){toObj(b.x+((b.vx||0)-(p.vx||0))*eta,h,b.y+((b.vy||0)-(p.vy||0))*eta);if(s.act!=='air')s.volley=X>0}
  want('air',clip,clip.tc-eta,kind==='volley'?s.volley:p.kickFoot<0,false,30);return true
}
function diving(s,p,m,sec){
  const c=LIB.clips,d=p.dive||0,timed=p.diveT>0,a=abs(d);
  if(!(timed||a>.03)||p.role!=='GK'&&!p.gk&&!a)return false;
  if(!timed&&s.act==='dive'&&s.at>.36&&a<=s.diveA+.001)return false;          // drills: the reach is falling, get up
  const fresh=s.act!=='dive'&&(timed?p.diveT>.3:a>s.diveA)||timed&&p.diveT>s.diveT+.2;
  if(s.act!=='dive'&&!fresh)return false;
  if(timed)s.timed=1;else if(fresh)s.timed=0;
  if(fresh){s.diveLife=timed?max(.68,p.diveT):.68;s.leap=0;s.dove=1}
  const at=timed?s.diveLife-p.diveT:.34*unit(p.stretch||a);
  if(timed&&at>.045&&at<.4)s.leap+=(unit((p.jump||0)/max(.12,sin(at*PI/.44)))-s.leap)*(s.snap?1:.3);else if(!timed)s.leap=unit((p.jump||0)/.5);
  s.reachK=timed?unit(p.stretch||a):unit(a/max(.2,p.stretch||1));
  const side=d?Math.sign(d):timed&&p.diveSide||s.diveSide||1;s.diveSide=side;
  if(fresh)s.warp=0;if(fresh||at<.07){toObj(p.x,0,p.y+side);s.diveFlip=X<0}
  // Reach full stretch when the ball does.
  if(timed&&s.eta<.3&&!fresh&&!s.snap){const now=at+s.warp;if(now<.22)s.warp+=(clamp((.22-now)/max(.02,s.eta),1,2.6)-1)*sec}
  want('dive',p.move==='tip'||s.tip?c.tip:c.diveHigh,at+s.warp,s.diveFlip,fresh,26);if(p.move==='tip')s.tip=1;return true
}
function begin(s,p){
  s.act=nName;s.clip=nClip;s.at=nAt;s.flip=nFlip;s.free=0;s.sway=0;s.fresh=true;
  if(nName!=='dive'){s.tip=0;if(nName!=='')s.dove=0}
  if(nName==='kick'||nName==='air'){s.koT=0;s.late=nAt>nClip.tc-.025;s.a0=min(-.03,nAt-nClip.tc-.016)}
}
function finish(s,soft=11){
  if(s.act==='kick'&&!s.owner){                          // the kicking boot is the next one to land
    const ph=(s.flip?PI:0)-1.35;s.offset=wrap(ph-s.clockPhase);s.phase=((ph%TAU)+TAU)%TAU
  }
  s.act='';s.clip=null;s.fresh=true;s.soft2=soft;s.tip=0;s.dove=0
}
// Advance or replace the current move. Returns true while a full-body clip plays.
function runMove(s,p,m,v,dt,sec){
  chooseMove(s,p,m,v,dt,sec);
  if(nName){
    if(s.act!==nName||nNew||s.clip!==nClip&&s.act!=='dive'&&s.act!=='trip'){if(!(s.act==='trip'&&nName==='trip'&&!nNew)){begin(s,p);cutNext=nSoft}}
    if(nName==='trip')s.at+=dt;else if(nName==='tackle'||nName==='slide'||nName==='dive'||nName==='kick'||nName==='air'&&p.kick>0||nName==='chest'||nName==='fake')s.at=s.snap?nAt:max(s.at-.02,nAt);else s.at=max(s.at+dt,nAt);
    s.flip=nFlip;s.free=0
  }else if(s.act){
    s.free+=dt;const lying=s.act==='dive'||s.act==='trip'||s.act==='slide'||s.act==='smother';
    // Getting up is quicker when the player already has to run again.
    s.at+=dt*(lying?1+.9*unit((v-.8)/3)+(p.hands?.6:0):1);
    let end=s.clip.time;
    if(s.act==='kick'||s.act==='throw')end=min(end,s.clip.tc+ramp(.62,.17,unit((v-.8)/3.4)));
    else if(s.act==='air')end=min(end,ramp(end,s.clip.n==='header'||s.clip.n==='volley'?s.clip.tc+.26:end-.18,unit((v-1)/3)));
    else if(s.act==='tackle')end=min(end,.55-.2*unit(v/4));
    else if(s.act==='chest'||s.act==='fake')end=min(end,s.at);
    else if(lying){end-=.22*unit((v-1)/3);if(s.act==='dive'&&s.reachK<.55)end=min(end,.62+.5*s.reachK)}
    if(s.at>=end||lying&&s.at>end-.3&&v>4){finish(s,lying?9:11);cutNext=s.soft2}
  }
  return !!s.clip
}
let cutNext=0;
// ---- boots on the pitch
const MOVE=0,STAND=1,ACT=2;
const Lmax=s=>(s.off.l1+s.off.l2)*.994;
function soleDrop(q,i){                                   // how far the lowest part of the sole hangs below the toe joint
  rot(q,i,0,-.029,-.165);const h=Y;rot(q,i,0,-.029,.022);return -min(h,Y)
}
// A step that a move asks for. The standing boot of a kick has to be down before the ball is struck.
const stepTime=(s,mode,far)=>mode!==ACT?.2+.14*min(1,far):s.act==='kick'&&s.at<s.clip.tc-.03?max(.045,s.clip.tc-s.at-.022):.09+.12*min(1,far);
function feet(s,p,dt,mode,flags,v,switched){
  const O=s.O,ground=(0-oy)/ky,air=oy>.03;let busy=false;
  for(let f=0;f<2;f++)if(s.foot[f].st===2)busy=true;
  // while standing, step with the boot that is further from home
  let order=0;if(mode===STAND){toObj(s.foot[0].ax,0,s.foot[0].ay);const a=hypot(X-O[TOE],Z-O[TOE+2]);toObj(s.foot[1].ax,0,s.foot[1].ay);order=hypot(X-O[TOE+3],Z-O[TOE+5])>a?1:0}
  for(let n=0;n<2;n++){
    const f=n?1-order:order,F=s.foot[f],o=TOE+f*3,q=f?56:36,hx=O[o],hy=O[o+1],hz=O[o+2];
    let on=!air&&!!(flags>>f&1);if(!on)F.skip=false;if(F.skip)on=false;
    const low=ground+soleDrop(O,q),ry=yawOf(O,q);
    if(s.snap){F.st=on?0:1;F.rx=F.ry=F.rz=F.rw=0;if(on){toPitch(hx,hz);F.ax=X;F.ay=Z;F.yaw=s.turnNow+ry}}
    else{
      // another move took over: a boot in the air sets off from where it was drawn last
      if(switched&&F.st!==0){F.rx=F.px-hx;F.ry=F.py-hy;F.rz=F.pz-hz;F.rw=0;F.st=1}
      if(F.st===0&&!on){toObj(F.ax,0,F.ay);F.rx=X-hx;F.rz=Z-hz;F.ry=F.y-hy;F.rw=wrap(F.yaw-s.turnNow-ry);F.st=1}
      if(F.st===1&&on){
        const far=hypot(F.rx,F.rz);
        if(mode===MOVE||far<.045){toPitch(hx+F.rx,hz+F.rz);F.ax=X;F.ay=Z;F.yaw=s.turnNow+ry+F.rw;F.ry=max(hy,low)+F.ry-low;F.st=0}
        else{F.st=2;F.u=0;F.T=stepTime(s,mode,far);F.x0=F.rx;F.z0=F.rz;F.w0=F.rw;F.h=.02+.05*min(1,far*2)}
      }
      if(F.st===0&&mode!==MOVE&&!busy){
        toObj(F.ax,0,F.ay);const ex=X-hx,ez=Z-hz,ew=wrap(F.yaw-s.turnNow-ry),far=hypot(ex,ez)+.16*max(0,abs(ew)-.25);
        if(far>(mode===STAND?.13:.17)){F.st=2;F.u=0;F.T=stepTime(s,mode,far);F.x0=ex;F.z0=ez;F.w0=ew;F.h=.03+.07*min(1,far*1.6);busy=true}
      }
    }
    let x=hx,y=max(hy,low),z=hz,w=0;
    if(F.st===0){
      toObj(F.ax,0,F.ay);x=X;z=Z;w=wrap(F.yaw-s.turnNow-ry);
      if(abs(w)>.62){const d=w-Math.sign(w)*.62;F.yaw-=d;w-=d}                 // pivot on the ball of the foot
      F.ry*=exp(-dt*26);y=low+F.ry
    }else if(F.st===2){
      F.u+=dt/F.T;const k=1-smooth(F.u);x+=F.x0*k;z+=F.z0*k;w=F.w0*k;y=max(y,low)+sin(PI*unit(F.u))*F.h;
      F.rx=F.x0*k;F.rz=F.z0*k;F.ry=y-hy;F.rw=w;
      if(F.u>=1){toPitch(x,z);F.ax=X;F.ay=Z;F.yaw=s.turnNow+ry;F.st=0;F.ry=0}
      else if(!on)F.st=1
    }else{
      // swing: lose the difference to the clip before the next landing
      const u=((s.phase/TAU+(f?.5:0))%1-s.duty)/(1-s.duty),left=mode===MOVE?max(.05,(1-u)*(1-s.duty)*TAU/max(3,s.cad)):s.act==='kick'?.13:.26,l=clamp(3.6/left,9,34),e=exp(-l*dt);
      F.rx*=e;F.rz*=e;F.ry*=e;F.rw*=e;
      // a boot in the air has a top speed: whatever is left over is made up during the rest of the swing
      const gx=hx+F.rx-F.px,gy=hy+F.ry-F.py,gz=hz+F.rz-F.pz,go=hypot(gx,gy,gz),top=(s.act==='kick'||s.act==='air'?16:6+2.1*v)*dt;
      if(go>top&&!s.snap&&!s.new){const k=1-top/go;F.rx-=gx*k;F.ry-=gy*k;F.rz-=gz*k}
      x+=F.rx;z+=F.rz;w=F.rw;y=max(hy+F.ry,low)
    }
    if(w)lean(O,q,0,w,0);
    // no boot turns faster than an ankle can
    {const c=abs(F.q[0]*O[q]+F.q[1]*O[q+1]+F.q[2]*O[q+2]+F.q[3]*O[q+3]),a=2*Math.acos(min(1,c)),lim=(s.act==='kick'||s.act==='air'?34:17)*dt;if(!s.snap&&!s.new&&a>lim&&F.st!==0){E[0]=O[q];E[1]=O[q+1];E[2]=O[q+2];E[3]=O[q+3];for(let i=0;i<4;i++)O[q+i]=F.q[i];mix(O,q,E,0,lim/a)}for(let i=0;i<4;i++)F.q[i]=O[q+i]}
    O[o]=x;O[o+1]=y;O[o+2]=z;F.y=y;F.low=low
  }
}
// Lower the pelvis when a planted boot is out of reach, then solve both legs.
function legs(s,dt,mode){
  const O=s.O,off=s.off,L=Lmax(s);let need=0;
  for(let f=0;f<2;f++){
    const F=s.foot[f],o=TOE+f*3,q=f?56:36,h=(9+7*f)*3;
    rot(O,q,0,TOEY,TOEZ);const ax=O[o]-X,ay=O[o+1]-Y,az=O[o+2]-Z;rot(O,0,off[h],off[h+1],off[h+2]);
    const dx=ax-O[ROOT]-X,dz=az-O[ROOT+2]-Z,hy=O[ROOT+1]+Y,flat=hypot(dx,dz);
    const w=F.st?1-unit((O[o+1]-F.low)/.09):1;if(w<=0)continue;
    const reach=flat>L*.94?L*.34:sqrt(L*L-flat*flat),d=(hy-ay-reach)*w;
    if(F.st===0&&(d>(s.act==='kick'&&s.at>s.clip.tc?.07:.17)||flat>L*.94)&&mode!==STAND&&!s.snap){             // cannot hold on: let the boot go
      F.st=1;F.skip=true;F.rx=O[o]-s.rawT[f*3];F.ry=.0;F.rz=O[o+2]-s.rawT[f*3+2];F.rw=0;continue
    }
    need=max(need,min(d,.2))
  }
  s.drop=need>s.drop?need:max(need,s.drop-(.35+s.drop*3)*dt);
  O[ROOT+1]-=s.drop;for(let f=0;f<2;f++){const F=s.foot[f],o=TOE+f*3;F.px=O[o];F.py=O[o+1];F.pz=O[o+2]}
  for(let f=0;f<2;f++){
    const o=TOE+f*3,q=f?56:36,t=9+7*f,h=t*3,l1=off.l1,l2=off.l2,pl=POLE+f*3;
    rot(O,q,0,TOEY,TOEZ);let ax=O[o]-X,ay=O[o+1]-Y,az=O[o+2]-Z;rot(O,0,off[h],off[h+1],off[h+2]);
    const hx=O[ROOT]+X,hy=O[ROOT+1]+Y,hz=O[ROOT+2]+Z;let dx=ax-hx,dy=ay-hy,dz=az-hz;const n=hypot(dx,dy,dz)||.001,d=clamp(n,.12,(l1+l2)*.9985);
    dx/=n;dy/=n;dz/=n;let ux=O[pl],uy=O[pl+1],uz=O[pl+2];const c=ux*dx+uy*dy+uz*dz;ux-=dx*c;uy-=dy*c;uz-=dz*c;const m=hypot(ux,uy,uz)||1;ux/=m;uy/=m;uz/=m;const px=dy*uz-dz*uy,py=dz*ux-dx*uz,pz=dx*uy-dy*ux;
    const a=(l1*l1-l2*l2+d*d)/(2*d),b=sqrt(max(0,l1*l1-a*a)),kxx=dx*a+px*b,kyy=dy*a+py*b,kzz=dz*a+pz*b;
    hinge(G,36,kxx,kyy,kzz,ux,uy,uz);hinge(G,40,dx*d-kxx,dy*d-kyy,dz*d-kzz,ux,uy,uz);
    mulInv(s.R,t*4,O,0,G,36);mulInv(s.R,t*4+4,G,36,G,40);mulInv(s.R,t*4+8,G,40,O,q);
    rot(O,q,0,0,1);const down=Math.asin(clamp(-Y,-1,1)),near=1-unit((O[o+1]-s.foot[f].low)/.07);s.toe[f]=-clamp(down,0,.95)*near
  }
}
// ---- torso and arms
const N=new Float64Array(20),PX=new Float64Array(15);      // global rotations and places: 0 pelvis 1 trunk 2 chest 3 neck 4 head
function torso(s){
  const O=s.O,off=s.off;for(let i=0;i<4;i++)N[i]=O[i];PX[0]=O[ROOT];PX[1]=O[ROOT+1];PX[2]=O[ROOT+2];
  for(let j=1;j<5;j++){const a=(j-1)*4,b=(j-1)*3;rot(N,a,off[j*3],off[j*3+1],off[j*3+2]);PX[j*3]=PX[b]+X;PX[j*3+1]=PX[b+1]+Y;PX[j*3+2]=PX[b+2]+Z;mul(N,j*4,N,a,O,j*4)}
}
function gaze(s,tx,ty,tz,w,dt,rate){
  const O=s.O,off=s.off;rot(N,8,off[9],off[10],off[11]);const x=tx-PX[6]-X,y=ty-PX[7]-Y-.2,z=tz-PX[8]-Z;unrot(N,8,x,y,z);
  const far=hypot(X,Z),want=clamp(Math.atan2(X,Z),-1.22,1.22),down=clamp(-Math.atan2(Y,far),-.62,.82),k=s.snap?1:1-exp(-dt*rate);
  s.look+=(want-s.look)*k;s.nod+=(down-s.nod)*k;if(w<=.004)return;
  euler(E,40,s.nod*.35,s.look*.42,0);mix(O,12,E,40,w);euler(E,40,s.nod*.65,s.look*.58,-s.look*.06);mix(O,16,E,40,w)
}
// Turn q the shortest way so that its -Y axis points along (x,y,z). Leaves the twist alone.
function aim(q,i,x,y,z){
  rot(q,i,0,-1,0);const n=1/(hypot(x,y,z)||1);x*=n;y*=n;z*=n;const w=1+X*x+Y*y+Z*z;if(w<1e-4)return;
  E[36]=Y*z-Z*y;E[37]=Z*x-X*z;E[38]=X*y-Y*x;E[39]=w;norm(E,36);mul(E,40,E,36,q,i);q[i]=E[40];q[i+1]=E[41];q[i+2]=E[42];q[i+3]=E[43]
}
// Bring a wrist to a point in object space. k: 0 right, 1 left. The elbow points toward (px,py,pz) in chest space.
function arm(s,k,tx,ty,tz,px,py,pz,w,hand=1){
  if(w<=.004)return;const O=s.O,off=s.off,c=(k?10:5)*4,ci=(k?12:5)*3,l1=off.a1,l2=off.a2;
  rot(N,8,off[ci],off[ci+1],off[ci+2]);let x=PX[6]+X,y=PX[7]+Y,z=PX[8]+Z;
  // raise the collar bone a little for reaches above the shoulder
  unrot(N,8,tx-x,ty-y,tz-z);const up=unit((Y-.02)/.42)*.36*(k?1:-1);euler(E,44,0,0,up);mix(O,c,E,44,w);
  mul(E,48,N,8,O,c);rot(E,48,off[ci+3],off[ci+4],off[ci+5]);x+=X;y+=Y;z+=Z;
  // Blend places, not rotations: start from the wrist and elbow of the clip, so no weight can send the arm the long way round
  mul(E,56,E,48,O,c+4);rot(E,56,0,-l1,0);const qx=X,qy=Y,qz=Z;mul(E,60,E,56,O,c+8);rot(E,60,0,-l2,0);const wx=qx+X,wy=qy+Y,wz=qz+Z,u1=1-w;
  let dx=wx*u1+(tx-x)*w,dy=wy*u1+(ty-y)*w,dz=wz*u1+(tz-z)*w;const n=hypot(dx,dy,dz)||.001,d=clamp(n,.13,(l1+l2)*.996);dx/=n;dy/=n;dz/=n;
  rot(N,8,k?px:-px,py,pz);const pn=1/(hypot(X,Y,Z)||1);px=X*pn*w;py=Y*pn*w;pz=Z*pn*w;
  {const m=(qx*wx+qy*wy+qz*wz)/(wx*wx+wy*wy+wz*wz||1),ex=qx-wx*m,ey=qy-wy*m,ez=qz-wz*m,en=u1/(hypot(ex,ey,ez)+.02);px+=ex*en;py+=ey*en;pz+=ez*en}
  const e=px*dx+py*dy+pz*dz;px-=dx*e;py-=dy*e;pz-=dz*e;const m=hypot(px,py,pz)||1;px/=m;py/=m;pz/=m;
  const a=(l1*l1-l2*l2+d*d)/(2*d),b=sqrt(max(0,l1*l1-a*a)),ex=dx*a+px*b,ey=dy*a+py*b,ez=dz*a+pz*b;
  const ux=pz*dy-py*dz,uy=px*dz-pz*dx,uz=py*dx-px*dy;hinge(G,0,ex,ey,ez,ux,uy,uz);hinge(G,4,dx*d-ex,dy*d-ey,dz*d-ez,ux,uy,uz);
  mulInv(G,8,E,48,G,0);mulInv(G,12,G,0,G,4);const tw=smooth(w*2.5);mix(O,c+4,G,8,tw);mul(E,56,E,48,O,c+4);aim(E,56,ex,ey,ez);mulInv(O,c+4,E,48,E,56);mulInv(G,12,E,56,G,4);mix(O,c+8,G,12,tw);mul(E,60,E,56,O,c+8);aim(E,60,dx*d-ex,dy*d-ey,dz*d-ez);mulInv(O,c+8,E,56,E,60);
  if(hand>0){E[52]=E[53]=E[54]=0;E[55]=1;mix(O,c+12,E,52,w*hand)}
}
// No joint turns faster than a real one can. Catches the odd leap between two targets.
function limit(s,q,i,k,most){
  const L=s.last,j=k*4;
  if(!s.snap&&s.lastOk&&s.dt1>0){
    const d=abs(L[j]*q[i]+L[j+1]*q[i+1]+L[j+2]*q[i+2]+L[j+3]*q[i+3]),g=2*Math.acos(min(1,d)),m=most*max(s.stepDt,.004);
    if(g>m){mix(L,j,q,i,sin(m*.5)/max(.05,sin(g*.5)));q[i]=L[j];q[i+1]=L[j+1];q[i+2]=L[j+2];q[i+3]=L[j+3];return}
  }
  L[j]=q[i];L[j+1]=q[i+1];L[j+2]=q[i+2];L[j+3]=q[i+3]
}
// ---- write the bones
// Straight into the quaternion: set() would also work out Euler angles that nobody reads, for 500 bones a frame.
function put(b,q,i){const o=b.quaternion;o._x=q[i];o._y=q[i+1];o._z=q[i+2];o._w=q[i+3]}
const BONE=new Float64Array(12);BONE[11]=1;
function write(r,s){
  const O=s.O,R=s.R,fast=s.reachR>.3?44:31;
  r.root.position.set(O[ROOT],O[ROOT+1],O[ROOT+2]);r.body.position.set(0,0,0);put(r.root,BONE,8);put(r.hip,BONE,8);
  put(r.body,O,0);put(r.trunk,O,4);put(r.chest,O,8);put(r.neck,O,12);put(r.head,O,16);
  for(const l of r.sides){
    const k=l.s<0?0:1,c=(k?10:5)*4,t=(9+7*k)*4;
    if(O[c+8]*O[c+11]>0){O[c+8]=0;norm(O,c+8)}                    // elbows do not bend backwards
    if(s.stepDt>0){limit(s,O,c+4,k*5,fast);limit(s,O,c+8,k*5+1,fast);if(s.foot[k].st){const g=s.late&&s.swF>.5&&k===(s.flip?1:0)?35:0;limit(s,R,t,k*5+2,46+g);limit(s,R,t+4,k*5+3,50+g);limit(s,R,t+8,k*5+4,40)}else{limit(s,R,t,k*5+2,99);limit(s,R,t+4,k*5+3,99);limit(s,R,t+8,k*5+4,60)}}
    put(l.clav,O,c);put(l.arm,O,c+4);put(l.fore,O,c+8);put(l.hand,O,c+12);put(l.thigh,R,t);put(l.shin,R,t+4);put(l.foot,R,t+8);
    const half=s.toe[k]*.5,g=-l.s*s.grip[k]*.5;BONE[0]=sin(half);BONE[3]=cos(half);put(l.toe,BONE,0);BONE[4+2]=sin(g);BONE[4+3]=cos(g);put(l.fing,BONE,4)
  }
  if(s.stepDt>0||s.snap)s.lastOk=true
}
// ---- touches, tricks and duels laid over the gait
let BX=0,BY=0,BZ=0,BD=9,flags=3;
function guide(C,f,x,y,z,w,pitch=0,yaw=0){               // steer a boot (toe joint) to a point
  if(w<=.003)return;const o=TOE+f*3,q=f?56:36;C[o]=ramp(C[o],x,w);C[o+1]=ramp(C[o+1],y,w);C[o+2]=ramp(C[o+2],z,w);
  if(pitch)bend(C,q,pitch*w,0,0);if(yaw)lean(C,q,0,(f?1:-1)*yaw*w,0);if(w>.25)flags&=~(1<<f)
}
function sway(C,x,roll,yaw,pitch,low){C[ROOT]+=x;C[ROOT+1]-=low;lean(C,0,pitch*.4,yaw*.3,-roll*.45);bend(C,4,pitch*.3,yaw*.35,-roll*.28);bend(C,8,pitch*.3,yaw*.35,-roll*.27)}
function whole(C,yaw){                                   // turn everything, boots included
  E[28]=0;E[29]=sin(yaw*.5);E[30]=0;E[31]=cos(yaw*.5);const c=cos(yaw),n=sin(yaw);
  for(const a of BOOTS){mul(E,32,E,28,C,a);C[a]=E[32];C[a+1]=E[33];C[a+2]=E[34];C[a+3]=E[35]}
  for(const o of SPINS){const x=C[o],z=C[o+2];C[o]=x*c+z*n;C[o+2]=z*c-x*n}
}
function tricks(s,p,m,v){
  const C=s.C,move=p.move||'',q=1-(p.moveT||0),own=m?.owner===p,f=p.kickFoot<0?1:0,o=f?1:-1,g=1-f;
  if(p.moveT>0&&!s.clip)switch(move){
    case 'stepover':{
      // boot rolls round the front of the ball, plants outside it, then the other way
      const a=PI*smooth(q/.5),w=smooth(q/.07)*(1-smooth((q-.5)/.2));guide(C,f,BX-o*cos(a)*.23,.10+.13*sin(a),BZ-.02+.25*sin(a),w,-.1);
      const b=smooth(q/.3)-smooth((q-.42)/.3)*2+smooth((q-.8)/.2);sway(C,o*.09*b,o*.22*b,o*.24*b,.08,.05*sin(PI*q));break}
    case 'feint':case 'dummy':case 'skill':{
      const b=smooth(q/.26)-smooth((q-.38)/.28)*1.9+smooth((q-.76)/.24)*.9;sway(C,o*.13*b,o*.34*b,o*.38*b,.1,.07*sin(PI*q));
      if(move!=='dummy'){const w=pulse(q,0,.22,.5);guide(C,f,C[TOE+f*3]+o*.2,TOEY+s.off.sole+.03*w,C[TOE+f*3+2]+.1,w*.8,0,.3)}
      break}
    case 'cut':case 'insideCut':case 'outsideCut':case 'fake':{
      const d=move==='outsideCut'?o:-o,b=pulse(q,0,.34,1);sway(C,-d*.10*b,-d*.05*b+d*.26*smooth((q-.3)/.4)*(1-q),d*.4*b,.13,.10*b);
      const w=pulse(q,.05,.3,.62);guide(C,f,BX-d*.14,.07+.03*w,BZ+.02,w,.05,move==='outsideCut'?-.5:.95);break}
    case 'roulette':case 'signature':{
      const a=(f?-1:1)*TAU*smooth(q);const w=pulse(q,0,.18,.42),w2=pulse(q,.3,.52,.78);
      sway(C,0,0,0,.14,.07*sin(PI*q));whole(C,a);guide(C,f,BX,.27,BZ,w,-.22);guide(C,g,BX,.27,BZ,w2,-.22);s.wide=max(s.wide,sin(PI*q));break}
    case 'turn':{const b=sin(PI*q);sway(C,0,o*.28*b,-o*.5*b,.12,.09*b);guide(C,f,BX-o*.12,.08,BZ+.04,pulse(q,0,.25,.6),0,.9);s.wide=max(s.wide,b*.8);break}
    case 'dragback':{const w=pulse(q,0,.16,.6);sway(C,-o*.04*w,0,-o*.2*w,-.12*w+.1*smooth((q-.5)*2),.06*sin(PI*q));guide(C,f,BX,.275,BZ+.02,w,-.24);s.wide=max(s.wide,w*.7);break}
    case 'ballroll':{const w=pulse(q,0,.2,.85);sway(C,-o*.10*sin(PI*q),-o*.10*w,0,.05,.05*w);guide(C,f,BX,.27,BZ+.02,w,-.2);s.wide=max(s.wide,w*.7);break}
    case 'stopgo':{const w=pulse(q,0,.14,.42);sway(C,0,0,0,-.20*w+.26*pulse(q,.4,.62,1),.05*w);guide(C,f,BX,.27,BZ,w,-.24);break}
    case 'nutmeg':{const w=pulse(q,0,.2,.5);sway(C,-o*.05*w,-o*.12*w,o*.2*w,.14*w,.06*w);guide(C,f,BX,.08,BZ-.1,w,0,.95);break}
    case 'heel':case 'rainbow':case 'scoop':{
      // trap it behind the standing heel and flick it up and over
      const w=pulse(q,.0,.2,.62),up=smooth((q-.1)/.22),lift=move==='scoop'?.2:.52;
      sway(C,0,0,0,(move==='scoop'?-.05:.34)*pulse(q,0,.24,.7)-.14*pulse(q,.5,.75,1),.05*w);
      if(move==='scoop')guide(C,f,BX,.05+.3*up,.32+.24*up,w,.1);else guide(C,f,o*.05,.10+lift*up,-.18-.30*up,w,.6);
      s.wide=max(s.wide,w*.8);break}
  }
  // cushion a pass with the inside of the boot
  if(p.receive>0&&BD<1.4&&!p.hands&&!s.clip&&v<5){
    const w=sin(PI*unit(p.receive))*.85,k=BX>0?1:0,e=k?1:-1;
    if(BY<.75)guide(C,k,clamp(BX,-.34,.34)-e*.02,max(.09,BY*.9),clamp(BZ-.13,.02,.62),w,-.12,1.0)
  }
  if(own&&!p.hands&&!s.clip&&!(p.moveT>0&&p.feint>0)){
    const next=(s.phase+.42)%PI;                         // just before a landing the swinging boot brushes the ball
    s.dribble=1;
    if(v>1&&BD<1.15&&BY<.4){
      const k=s.phase+.42>TAU||s.phase+.42<PI?0:1,sw=((s.phase/TAU+(k?.5:0))%1-s.duty)/(1-s.duty);
      const w=smooth((sw-.62)/.3)*(sw<1?1:0),t=TOE+k*3,dx=clamp(BX+(k?.03:-.03)-C[t],-.15,.15),dz=clamp(BZ-BALL_R-.09-C[t+2],-.12,.16);
      if(w>0&&sw>0){C[t]+=dx*w;C[t+2]+=dz*w;C[t+1]+=.012*w}
    }else if(v<=1&&BD<1){
      const tick=pulse(p.touchTick||0,0,.05,.12);const k=BX>0?1:0;if(tick>0)guide(C,k,clamp(BX,-.3,.3),.05,BZ-.2,tick*.6)
    }
  }
  const sh=s.shield;
  if(sh>.01){C[ROOT+1]-=.07*sh;lean(C,0,.05*sh,0,0);bend(C,4,.12*sh,0,0)}
}
// ---- the ball and the hands
function lookTarget(s,p,m,v,dt){
  // Mostly the ball. Now and then a glance at a team mate, longer when far from play.
  let tx=.0,ty=1.45,tz=8,w=1;
  if(m?.ball){
    toObj(m.ball.x,m.ball.z||.1,m.ball.y);tx=X;ty=Y;tz=Z;
    const own=m.owner===p,beat=(s.clock+s.idle*5)%(own?2.3:5.1);
    if(own&&!p.hands){if(beat>.75){const a=.45*sin(s.clock*.9+s.seed);tx=sin(a)*9+s.look*2;ty=1.35;tz=9}else{tz=max(tz,.45)}}
    else if(beat>4.35&&BD>4&&p.role!=='GK'){
      if(!s.mate||s.mateT<s.clock-3){s.mateT=s.clock;let best=1e9;s.mate=null;for(const q of m.players||[]){if(q===p||q.out)continue;const d=abs(hypot(q.x-p.x,q.y-p.y)-9);if(d<best){best=d;s.mate=q}}}
      if(s.mate){toObj(s.mate.x,1.3,s.mate.y);tx=X;ty=Y;tz=Z}
    }
  }else if(p.look){toObj(p.look[0],p.look[1],p.look[2]);tx=X;ty=Y;tz=Z}
  s.lx=tx;s.ly=ty;s.lz=tz;return w
}
function hands(s,p,m,dt,v){
  const ball=m?.ball;
  const t=s.clock,O=s.O;let gr=.34,gl=.34;
  // keeper with the ball: both gloves round it, tucked in on the run
  const has=p.hands&&m?.owner===p;s.hold+=((has?1:0)-s.hold)*(s.snap?1:1-exp(-dt*(has?22:12)));if(has)s.wasHold=.5;else s.wasHold=max(0,s.wasHold-dt);
  if(s.hold>.01&&m?.ball&&BD<1.6){
    const w=s.hold,x=clamp(BX,-.5,.5);arm(s,0,x-.125,BY-.045,BZ-.07,.75,-.5,-.45,w,.4);arm(s,1,x+.125,BY-.045,BZ-.07,.75,-.5,-.45,w,.4);gr=gl=.35
  }
  if(s.lift>.02&&ball){const w=s.lift;for(let k=0;k<2;k++)arm(s,k,BX+(k?.12:-.12),BY-.05,BZ-.06,1,.25,.35,w,.4);gr=gl=.15}
  // Saves: both gloves behind the ball, or the near one alone at full stretch
  const rc=s.reachR;
  if(rc>.01&&ball){
    let dx=s.bx-PX[6],dy=s.by-PX[7]-.2,dz=s.bz-PX[8];const n=hypot(dx,dy,dz)||1;dx/=n;dy/=n;dz/=n;
    const cx=s.bx-dx*.19,cy=s.by-dy*.19,cz=s.bz-dz*.19,low=s.act==='dive',one=low&&s.tip||s.act==='punch',flat=abs(dx)>.62;let near=s.flip?1:0;
    // the hand whose shoulder is closer makes a fingertip save
    if(low){if(!s.one){rot(N,8,.19,.22,0);s.tipHand=(s.bx-PX[6])*X+(s.by-PX[7])*Y+(s.bz-PX[8])*Z>0?1:0}near=s.tipHand}
    s.one+=((one?1:0)-s.one)*(s.snap||s.act==='punch'?1:1-exp(-dt*9));if(!one&&s.one<.05)s.one=0;
    for(let k=0;k<2;k++){
      const e=(k?1:-1)*.07*(1-s.one),wk=k===near?rc:rc*(1-s.one);
      arm(s,k,cx+(flat?0:e),cy+(flat?(k===(dx>0?1:0)?-.07:.07)*(1-s.one):0),cz,low?.5:.8,low?-.2:-.5,-.4,wk,.9)
    }
    gr=gl=s.act==='punch'?1.2:ramp(gr,.05,rc)
  }
  // shout for it: a raised arm, or a point into the space ahead
  const c=s.call;
  if(c>.01){
    const k=p.role==='OFF'?1:s.seed%2,e=k?1:-1,wave=sin(t*13)*.05;rot(N,8,0,0,1);
    if(v>2.4&&s.idle>.45){arm(s,k,PX[6]+X*.36+e*.30,PX[7]+.12,PX[8]+Z*.44,.8,-.6,.1,c);if(k)gl=.2;else gr=.2}
    else{arm(s,k,PX[6]+e*(.30+wave),PX[7]+.70,PX[8]+.10,.9,.0,.35,c);if(k)gl=.05;else gr=.05}
  }
  // shield: forearm out against the nearest opponent
  if(s.shield>.01){
    const e=s.guard||1,k=e>0?1:0;arm(s,k,PX[6]+e*.56,PX[7]+.10,PX[8]+.05,.4,-.4,-.7,s.shield*.9);arm(s,1-k,PX[6]-e*.42,PX[7]-.05,PX[8]+.20,.6,-.7,-.4,s.shield*.6)
  }
  if(s.wide>.01){for(let k=0;k<2;k++){const e=k?1:-1;arm(s,k,PX[6]+e*.52,PX[7]+.10,PX[8]+.12,.5,-.7,-.4,s.wide*.75)}}
  if(s.grip2>=0){gr=gl=s.grip2}
  const k=s.snap?1:1-exp(-dt*16);s.grip[0]+=(gr-s.grip[0])*k;s.grip[1]+=(gl-s.grip[1])*k
}
// ---- goals
const celeClip={arms:'arms',slide:'slide_c',dance:'dance',heart:'heart',salute:'salute',flip:'flip',cartwheel:'cartwheel',point:'point',jump:'jump',fist:'fist',sprint:'plane',camera:'camera',cyclone:'cyclone',triple:'triple',winner:'winner'};
function scored(p,m){return !!m&&m.phase==='goal'&&!!m.ballTouch&&m.ballTouch.team===m.possession&&(m.ballTouch===p||m.ballTouch.id===p.id&&p.team===m.possession)}
let goalFrom=2.25;                                       // the pause after a goal may be longer in some modes
const goalAge=m=>Number.isFinite(m.net?.age)?m.net.age:max(0,(goalFrom=max(goalFrom,m.wait||0))-(m.wait??goalFrom));
const dancer=s=>LIB.clips[s.seed%2?'dance2':'dance'];
function celebration(p,m){
  if(m.time>=m.duration-10&&m.score?.[p.team]===m.score?.[1-p.team]+1)return 'winner';
  return p.goals===3?'triple':celeClip[p.celebration]?p.celebration:'arms'
}
function overlay(C,s,c,at,flip,w,arms=1){                // torso and arms of a clip over running legs
  if(w<=.004)return;const f=at*c.r;take(LIB,c,f,f,f,flip,S2);
  for(let j=1;j<NQ;j++){const r=RAWQ[j];if(r>=0)mix(C,j*4,S2,r*4,j<3?w*.7:j<5?w*.5:w*arms)}
}
// ---- one frame of one player
function pose(r,p,dt,t,manual,m){
  if(!LIB&&!noLib){const buf=SCG.SCAssets?.get('motion');if(buf)LIB=buf}
  if(!LIB||!r.chest)return plain.pose(r,p,dt,t,manual,m);
  if(r.mob&&m?.phase!=='goal')r.mob=null;if(r.mob&&!r.mob.own&&m?.phase==='goal'&&abs(t-r.mob.t)<.2)return;     // groupCelebration moves this one
  const s=r.mo||setup(r);face(r,p,t);if(m&&m.phase!=='goal')goalFrom=2.25;
  // time, jumps and scrubbing
  const move=hypot(p.x-s.x,p.y-s.y),gap=t-s.t,sp0=hypot(p.vx||0,p.vy||0);
  const snap=s.snap=s.new||gap>.34||gap<-.05||move>.75+sp0*dt*2.6||dt===0&&move>.03;
  s.clock+=dt;s.stepDt=dt;const {object}=r,hop=p.jump||0;
  // facing
  const target=PI/2-(p.angle||0),diff=wrap(target-r.turn),was=r.turn;s.turnTo=target;
  // nobody spins while he lies on the grass: hold the heading, then come round while getting up
  const lying=s.act==='dive'?s.at<1.02&&s.reachK>.35:s.act==='trip'?s.at<.9:s.act==='air'&&/bicycle|scissor|diving/.test(s.clip.n)&&s.at<1;
  s.heavy=lying?1:s.heavy*exp(-dt*3);
  r.turn+=diff*(manual&&!lying||snap||dt===0&&move>0?1:lying&&!manual?0:1-exp(-(p.kick>.6?34:17-11*s.heavy)*dt));s.turnNow=r.turn;
  s.spin=snap||!dt?s.spin*(snap?0:1):ramp(s.spin,clamp(wrap(r.turn-was)/dt,-9,9),1-exp(-dt*12));
  // velocity: from the fields, or from the path when a scene moves the player by hand
  let vx=p.vx||0,vy=p.vy||0;const moved=manual||m?.phase==='goal';if(moved&&!snap&&dt>0){vx=(p.x-s.x)/dt;vy=(p.y-s.y)/dt;const n=hypot(vx,vy);if(n>8.5){vx*=8.5/n;vy*=8.5/n}}
  else if(moved&&dt===0){vx=s.vx;vy=s.vy}
  const a=snap?1:1-exp(-(moved?11:20)*dt),pvx=s.vx,pvy=s.vy;s.vx=ramp(s.vx,vx,a);s.vy=ramp(s.vy,vy,a);const v=r.speed=hypot(s.vx,s.vy);
  if(dt>0&&!snap){const b=1-exp(-dt*11);s.ax=ramp(s.ax,clamp((s.vx-pvx)/dt,-24,24),b);s.ay=ramp(s.ay,clamp((s.vy-pvy)/dt,-24,24),b)}else if(snap)s.ax=s.ay=0;
  s.x=p.x;s.y=p.y;s.t=t;
  object.position.set(p.x,hop,p.y);object.rotation.set(0,r.turn,0);frame(r);
  const lvx=(s.vx*oc-s.vy*os),lvz=(s.vx*os+s.vy*oc),ball=m?.ball;
  if(ball){toObj(ball.x,ball.z??BALL_R,ball.y);BX=X;BY=Y;BZ=Z;BD=hypot(BX,BZ)}else{BX=0;BY=.1;BZ=9;BD=9}
  s.ballH=ball?ball.z-hop:0;s.ballNear=BD<7;const own=s.owner=!!m&&m.owner===p,keep=p.role==='GK';
  // slow signals
  const ease=x=>snap?1:1-exp(-dt*x),live=m?.phase==='play'||m?.phase==='restart';
  let alert=0;if(live&&!own)alert=keep?(m.possession!==p.team&&BD<34?1:BD<17?.8:0):(m.possession!==p.team&&BD<8.5?1:0);
  s.alert+=(alert-s.alert)*ease(alert>s.alert?5:2.2);s.tired+=((live||!m?0:.0)+smooth(((p.tired||0)-.42)/.3+((p.stamina??1)<.16?.5:0))*(v<.4?1:0)-s.tired)*ease(2);
  s.call+=(smooth((p.calling||0)*3.2)-s.call)*ease(14);s.shield+=(unit(p.shield||0)-s.shield)*ease(12);s.wide*=snap?0:exp(-dt*9);s.dribble=0;s.grip2=-1;
  if(s.shield>.05&&m?.players){let best=9;for(const q of m.players){if(q.team===p.team||q.out)continue;const d=hypot(q.x-p.x,q.y-p.y);if(d<best){best=d;toObj(q.x,1,q.y);s.guard=X<0?-1:1}}}
  saveAim(s,p,m);
  // step clock: the engine's own stride when it matters, a natural walk otherwise
  clockStep(s,p,m,v,dt,own);r.phase=s.phase;
  // who is doing what
  cutNext=0;const goal=scored(p,m),beaten=m?.phase==='goal'&&!goal&&p.team!==m.possession,mate=m?.phase==='goal'&&!goal&&p.team===m.possession;
  s.mood=beaten?1:0;const sec=m?.phase==='goal'?goalAge(m):0;let cele=null;
  if(goal){const n=celebration(p,m);cele=LIB.clips[celeClip[n]]||LIB.clips.arms;if(n==='dance')cele=dancer(s)}
  let full=false,upper=null,uAt=0,uW=1;const play=p.play&&LIB.clips[p.play.n];
  const settled=s.act==='kick'||s.act==='air'?s.at>s.clip.tc+.2||sec>.4:true;
  if(play){
    if(p.play.upper||play.upper){if(s.clip)finish(s);upper=play;uAt=p.play.at;uW=p.play.w??1}
    else{if(s.act!=='cele'||s.clip!==play){want('cele',play,0,false,true);begin(s,p);cutNext=11}s.at=p.play.at;full=true}
  }else if(goal&&settled&&sec>.12){
    if(cele.upper){if(s.clip)finish(s);upper=cele;uAt=sec-.12;uW=smooth((sec-.12)/.3);full=false}
    else{const at=sec-.12;if(s.act!=='cele'||s.clip!==cele){want('cele',cele,at,false,true);begin(s,p);cutNext=15}s.at=max(s.snap?0:s.at,min(at,cele.time));if(!m.net&&dt===0||s.snap)s.at=min(at,cele.time);full=true}
    object.position.y=0;frame(r);s.grip2=cele.n==='fist'||cele.n==='jump'||cele.n==='winner'?1.35:.1
  }else if(p.saveCelebration>0&&keep){const c=LIB.clips.roar;if(s.act!=='roar'){want('roar',c,0,false,true);begin(s,p);cutNext=14}s.at=max(s.at,p.saveCelebration*1.3);full=true;s.grip2=1.2;object.position.y=0;frame(r)}
  else if(beaten&&sec>.25+s.idle*.7&&(!s.clip||s.act==='sad'||s.act!=='dive'&&s.act!=='trip'&&s.act!=='slide'||s.at>.9)){
    const c=LIB.clips,own=m.ballTouch===p,n=keep?(s.seed%2?'sit':'kneelPunch'):own?'handsHead':['handsHead','gutted','face','handsHead','hips'][s.seed%5],k=c[n];
    if(keep||v<.5&&!k.gait){if(s.act!=='sad'){want('sad',k,0,s.seed%2===1&&!keep,true);begin(s,p);cutNext=keep?9:7}s.at+=dt;full=true}
    else{if(s.act==='sad')finish(s);full=runMove(s,p,m,v,dt,sec);if(!full&&n==='handsHead'){upper=c.handsHead;uAt=min(1.9,sec-.25-s.idle*.7);uW=smooth(uAt/.4)}}
  }else{
    if(s.act==='cele'||s.act==='roar'||s.act==='sad'){finish(s,8);cutNext=8}
    full=runMove(s,p,m,v,dt,sec);
    if(mate&&!full&&!keep&&sec>.2&&(p.cheer||0)>0){upper=LIB.clips[s.seed%3?'arms':'fist'];uAt=.35+sec;uW=smooth((sec-.2)/.35)*.9}
    else if(mate&&keep&&!full&&sec>.3){upper=LIB.clips.arms;uAt=.35+sec;uW=smooth((sec-.3)/.4)}
  }
  // throw-in: the ball waits overhead in both hands until it is released
  const held=ball&&!keep&&ball.z>1.5&&BD<.75&&abs(ball.vx||0)+abs(ball.vy||0)+abs(ball.vz||0)<.5;s.lift+=((held?1:0)-s.lift)*ease(held?9:30);
  if(s.lift>.02&&!full&&!upper){upper=LIB.clips.throwIn;uAt=0;uW=s.lift}
  // base pose
  let mode;const C=s.C;flags=3;
  if(full&&s.clip){
    mode=ACT;const c=s.clip,f=c.loop?s.at*c.r:min(s.at*c.r,c.f-1);take(LIB,c,f,f,f,s.flip,S1);
    if(s.act==='dive')diveMix(s,f,p);
    control(S1,C,s.off,s.scale);flags=touching(LIB,c,f,s.flip);if(s.act==='cele'&&c.n==='slide_c'||s.act==='slide'||s.act==='trip'||s.act==='dive'&&s.at>.1&&s.at<1.05)flags=0;
    s.stand=false
  }else{
    const walking=s.stand?v>.3:v>.2;if(walking===s.stand){s.stand=!walking;if(!snap)cutNext=max(cutNext,s.stand?9:13);if(walking)startStep(s,p,lvx/(v||1),lvz/(v||1))}
    if(s.stand){mode=STAND;standPose(s);s.hip*=exp(-dt*8);if(abs(s.hip)>.01)turnHips(C,s.hip,.86);if(keep&&s.alert>.3)bounce(s,p,m)}
    else{mode=MOVE;const cad=natural(v);gaitPose(s,p,v,lvx,lvz,dt,s.rateNow||cad,keep,s.alert>.4);const ph=s.phase/TAU,d=s.duty;flags=(ph<d?1:0)|((ph+.5)%1<d?2:0)}
    if(upper)overlay(C,s,upper,uAt,false,uW);
    tricks(s,p,m,v);
    // wind-up while the shot button is held: shoulders open, arm out, leg loaded when standing
    s.windup+=((p.windup||0)-s.windup)*ease(14);
    if(s.windup>.02){
      const flip=p.kickFoot<0,c=LIB.clips.drive,w=s.windup*(v>1.4?.55:.95),f=(c.tc-.17)*c.r;overlay(C,s,c,c.tc-.17,flip,w);
      if(v<1.4){take(LIB,c,f,f,f,flip,S1);control(S1,K,s.off,s.scale);const g=flip?1:0,o=TOE+g*3;guide(C,g,K[o],K[o+1],K[o+2],w,.3)}
    }
  }
  // personal posture and breathing on top of everything that is not a stunt
  styleOf(s,p,v,full?.35:1);
  if(s.over){s.over=0;cutNext=9}if(cutNext&&!snap)cut(s,cutNext);if(snap)s.live=false;
  settle(s,dt);const O=s.O;s.Q.set(s.P);s.P.set(O);if(dt>0)s.dt1=dt;
  // lean into acceleration and turns
  balance(s,p,dt,v,mode,lvx,lvz,full);
  if(s.act==='kick'||s.act==='air')strikeShift(s,p,m);if(s.act==='air'&&ball&&(s.clip.n==='header'||s.clip.n==='divingHeader'))headShift(s);if(keep)gloveShift(s,dt,hop);
  if(dt>0){limit(s,O,0,10,24);limit(s,O,4,11,24)}
  for(let i=0;i<6;i++)s.rawT[i]=O[TOE+i];feet(s,p,dt,mode,flags,v,cutNext>0);
  if(s.act==='kick'||s.act==='air')strikeBoot(s,p,m);
  legs(s,dt,mode);torso(s);
  // eyes on the ball, or straight ahead
  const lw=lookTarget(s,p,m,v,dt);let gw=lw;
  if(full)gw=s.act==='kick'?.85:s.act==='dive'?(s.at<.5?.75:.3):s.act==='air'?(s.at<s.clip.tc?.45:.25):s.act==='cele'||s.act==='roar'?0:s.act==='sad'?.0:s.act==='trip'?.15:.6;
  if(upper)gw*=goal||mate?.35:.1;s.gw=ramp(s.gw,gw,ease(9));gaze(s,s.lx,s.ly,s.lz,s.gw,dt,own?11:7.5);torso(s);
  s.px6=PX[6];s.py6=PX[7];s.pz6=PX[8];hands(s,p,m,dt,v);write(r,s);s.new=false;s.snap=false;
  s.jumpK=p.jump||0;s.kickK=p.kick||0;s.moveQ=p.moveT||0;s.fallK=p.fall||0;s.slideK=p.slide||0;s.tackleK=p.tackle||0;s.diveA=abs(p.dive||0);s.diveT=p.diveT||0;
  agedCloth(r,p,t,m)
}
function clockStep(s,p,m,v,dt,own){
  const use=Number.isFinite(p.stride),nat=natural(v)*(1+.95*s.lat);let rate=0;       // side steps are short and quick
  if(use){
    const d=s.new||s.snap?0:wrap(p.stride-s.clockPhase);s.clockPhase=wrap(p.stride);const eng=dt>0?clamp(d/dt,0,26):0;s.engRate=s.snap?engineGait(v):ramp(s.engRate,eng||engineGait(v),dt>0?1-exp(-dt*14):0);
    const lock=own||m?.target===p?smooth((v-1.5)/1):0,moving=v>.2?1:0,extra=max(0,nat-max(.01,s.engRate))*(1-lock)*moving*(v<2.9||s.lat>.1?1:0);
    let fix=extra*dt;if(lock>0){const c=max(4,s.engRate);fix+=clamp(-s.offset*6,-.36*c,.55*c)*dt*lock}
    if(s.snap&&lock>.5)s.offset=0;
    s.offset=wrap(s.offset+fix);const ph=((p.stride+s.offset)%TAU+TAU)%TAU;s.phase=ph;rate=max(nat*(1-lock),s.engRate)*(v>.2?1:0)
  }else{s.clockPhase=0;s.phase=(s.phase+nat*dt*(v>.2?1:0))%TAU;rate=nat}
  s.rateNow=max(2.6,rate)
}
// Leave a stand with the boot that is further back along the run.
function startStep(s,p,dx,dz){
  const O=s.O,a=O[TOE]*dx+O[TOE+2]*dz,b=O[TOE+3]*dx+O[TOE+5]*dz,d=duties(1),ph=((a<b?d:d+.5)%1)*TAU+.12;
  const n=wrap(ph-s.phase);s.offset=wrap(s.offset+n);s.phase=((s.phase+n)%TAU+TAU)%TAU
}
function diveMix(s,f,p){
  // low or high by the leap, and a shorter reach stays closer to a set stance
  const c=LIB.clips,low=(1-smooth(s.leap/.42))*(s.tip?0:1),half=1-smooth(s.reachK/.62);
  if(low>.01){take(LIB,c.diveLow,f,f,f,s.flip,S2);for(let j=0;j<J;j++)mix(S1,j*4,S2,j*4,low);for(let i=76;i<79;i++)S1[i]=ramp(S1[i],S2[i],low)}
  if(half>.02){const g=s.clock*c.ready.r,k=c.ready.f;take(LIB,c.ready,g%k,g%k,g%k,false,S2);const w=half*(s.timed?.72:.95);for(let j=0;j<J;j++)mix(S1,j*4,S2,j*4,w);S1[76]=ramp(S1[76],S2[76],w);S1[77]=ramp(S1[77],S2[77]-.16,w);S1[78]=ramp(S1[78],S2[78],w)}
}
function bounce(s,p,m){                                  // keeper on his toes
  const C=s.C,w=(s.alert-.3)*(BD<26?1:.4),b=sin(s.clock*8.2);C[ROOT+1]+=(b*.016-.012)*w;C[ROOT]+=sin(s.clock*2.3)*.03*w;
  for(let f=0;f<2;f++)bend(C,f?56:36,.16*w*max(0,b),0,0)
}
function styleOf(s,p,v,w){
  const C=s.C,t=s.clock,puff=.4+s.tired+unit(p.tired||0)*.8+(v>4?.3:0),br=sin(t*(2.1+puff*1.6)+s.seed)*.012*(1+puff);
  bend(C,8,-br*w,0,0);bend(C,4,(s.post*.035+.03*unit(p.tired||0))*w,0,0);
  const out=(.03*s.arms+.05*s.dribble*unit(v/3)+(p.role==='GK'?.05:0))*w,el=.10*s.elbow*w;
  lean(C,24,0,0,-out);lean(C,44,0,0,out);bend(C,28,-el-.04*w,0,0);bend(C,48,-el*.7-.04*w,0,0);bend(C,20,0,0,-br*.8);bend(C,40,0,0,br*.8);
  bend(C,16,0,0,s.head*.03*w)
}
function balance(s,p,dt,v,mode,lvx,lvz,full){
  const O=s.O,g=9.81,ax=s.ax*oc-s.ay*os,az=s.ax*os+s.ay*oc,k=full?.25:1;
  // sideways acceleration includes the pull of a curve
  let pitch=clamp(az*.021,-.24,.27)*k,roll=clamp(-ax*.017,-.30,.30)*k;const e=s.snap?1:1-exp(-dt*10);
  s.lean+=(pitch-s.lean)*e;s.roll+=(roll-s.roll)*e;
  const brake=max(0,-(az*lvz+ax*lvx)/max(1,v)-5)/14*unit(v/2);s.brake=s.snap?0:max(min(1,brake),s.brake*exp(-dt*7));
  const h=O[ROOT+1];
  if(abs(s.lean)+abs(s.roll)>.002){
    lean(O,0,s.lean*.55,0,s.roll*.62);bend(O,4,s.lean*.3,0,s.roll*.25);O[ROOT]-=sin(s.roll)*h*.34;O[ROOT+2]+=sin(s.lean)*h*.30
  }
  if(s.brake>.01&&!full)O[ROOT+1]-=.06*s.brake;
  if(s.brake>.02&&mode===MOVE){for(let f=0;f<2;f++){O[TOE+f*3+2]+=.10*s.brake*(lvz>0?1:-1)*unit(abs(lvz)/2)}}
}
// ---- boot meets ball
function strikeShift(s,p,m){
  const c=s.clip;if(!c.tc||s.act==='air'&&(c.n==='header'||c.n==='divingHeader'||c.n==='chest')){s.sw=0;return}
  const a=s.at-c.tc,type=strikes[s.act==='air'?'shoot':s.strike||'side'],f=s.flip?1:0,o=f?1:-1,q=f?56:36,O=s.O;
  const run=max(.02,-s.a0-.014);s.sw=a<=0?smooth((a-s.a0)/run):1-smooth(a/.2);s.swF=a<=.012?smooth((a-s.a0)/run):1-smooth((a-.012)/.11);
  // a kick without a back-swing (a ball that is already in the air) goes straight to the ball in its first frame
  const now=a<.09&&(s.late&&s.koT===0||s.act==='air'&&p.kick>s.kickK+.15);if((a>.02&&!now||!m?.ball)&&s.koT!==1){s.sw=s.swF=0;return}
  if(now){s.sw=max(s.sw,.5);s.swF=1}
  if(m?.ball&&(a<=.02&&!(s.late&&s.koT)||now)){
    const high=s.act==='air'||now&&BY>.4;
    // where the ankle has to be for this part of the boot to touch the ball
    const heel=s.strike==='heel'&&s.act==='kick',d=high?0:heel?wrap(Math.atan2(BX,BZ)+PI):wrap(s.turnTo-s.turnNow),dx=heel?-sin(d):sin(d),dz=heel?-cos(d):cos(d);
    if(high){for(let i=0;i<4;i++)s.qs[i]=O[q+i]}else euler(s.qs,0,type[1],d+o*type[0],0);
    rot(s.qs,0,-o*type[2],type[3],type[4]);
    const low=s.strike==='chip'||s.strike==='lob'?.035:0;let ux=dx,uy=0,uz=dz;
    if(high){const x=BX-O[ROOT],y=BY-O[ROOT+1],z=BZ-O[ROOT+2],n=hypot(x,y,z)||1;ux=x/n;uy=y/n;uz=z/n;rot(s.qs,0,-o*type[2],type[3],type[4])}
    const ax=BX-ux*BALL_R/kx-X,ay=BY-uy*BALL_R/ky-low-Y,az=BZ-uz*BALL_R/kz-Z;rot(s.qs,0,0,TOEY,TOEZ);
    s.kox=ax+X;s.koy=ay+Y;s.koz=az+Z;s.koT=1;
    const t=TOE+f*3,ex=s.kox-O[t],ez=s.koz-O[t+2],n=hypot(ex,ez);
    if(n>(s.act==='air'||s.late?1.5:1.25)||abs(s.koy-O[t+1])>1.1){s.koT=s.late?-1:0;s.sw=s.swF=0;return}
    const lim=.46/max(.46,n*.78);s.shx=ex*.78*lim;s.shz=ez*.78*lim
  }
  if(s.late)s.sw*=.5;const w=s.sw;O[ROOT]+=s.shx*w;O[ROOT+2]+=s.shz*w;
  const g=TOE+(1-f)*3;O[g]+=s.shx*w;O[g+2]+=s.shz*w;if(s.act==='kick')O[ROOT+1]-=.035*w
}
function strikeBoot(s,p,m){
  if(!s.swF||s.koT!==1||!s.clip.tc)return;const f=s.flip?1:0,q=f?56:36,o=TOE+f*3,O=s.O,w=s.swF,F=s.foot[f];
  O[o]=ramp(O[o],s.kox,w);O[o+1]=ramp(O[o+1],s.koy,w);O[o+2]=ramp(O[o+2],s.koz,w);if(s.act==='kick')mix(O,q,s.qs,0,w);
  if(w>.2&&F.st!==1){F.st=1;F.rx=F.ry=F.rz=F.rw=0}
}
// Where and when the ball crosses the keeper's front. The gloves wait there.
function saveAim(s,p,m){
  const ball=m?.ball;s.want=0;s.eta=9;if(p.role!=='GK'||!ball)return;
  let gx=BX,gy=BY,gz=BZ;
  if(m.owner===p&&p.hands){if(s.reachR>.02&&BD<1.7&&s.hold<.95)s.want=1-s.hold*.9}
  else{
    const vx=((ball.vx||0)*oc-(ball.vy||0)*os)/kx,vz=((ball.vx||0)*os+(ball.vy||0)*oc)/kz,vy=(ball.vz||0)/ky,busy=p.moveT>.45&&/^(catch|parry|tip|punch)$/.test(p.move||'');
    if(vz<-5&&BZ>-.25){
      const eta=max(0,(BZ-.32)/-vz);if(eta<.6)s.eta=eta;if(eta>0&&eta<.3){gx=BX+vx*eta;gy=max(.12,BY+vy*eta-4.9*eta*eta);gz=.32}
      const d=hypot(gx,gy-1,gz);if(eta<.3)s.want=smooth((.22-eta)/.14)*smooth(((s.act==='dive'?2.5:1.95)-d)/.35)
    }else if(busy||s.act==='claim'||s.act==='punch'||s.act==='smother'||s.act==='dive'&&s.at<.6)s.want=smooth((1.35-hypot(BX-s.px6,BY-s.py6-.2,BZ-s.pz6))/.4);
    if(busy&&p.moveT>.8)s.want=max(s.want,smooth((2.3-hypot(BX,BY-1,BZ))/.3))
  }
  s.gx=gx;s.gy=gy;s.gz=gz
}
// What the arms cannot reach, the whole body does: a lunge, a crouch, or more flight.
function gloveShift(s,dt,hop){
  const snap=s.snap,rise=s.want>s.reachR;s.reachR+=(s.want-s.reachR)*(snap?1:1-exp(-dt*(rise?55:9)));const w=s.reachR,O=s.O;
  if(w<.01){s.reachT=s.one=0;s.sx=s.sy=s.sz=0;return}
  if(s.want>.02){const k=s.reachT&&!snap?1-exp(-dt*60):1;s.bx+=(s.gx-s.bx)*k;s.by+=(s.gy-s.by)*k;s.bz+=(s.gz-s.bz)*k;s.reachT=1;
    torso(s);let x=s.bx-PX[6],y=s.by-PX[7]-.2,z=s.bz-PX[8];const n=hypot(x,y,z)||1,air=s.act==='dive'||s.act==='claim',one=s.act==='punch'||s.tip,go=max(0,n-.19-s.off.a1-s.off.a2+.02-abs(x/n)*(one||air?.2:.05))/n;
    const q=s.reachT0&&!snap?1-exp(-dt*45):1,m=air?.75:.5;s.reachT0=1;s.sx+=(clamp(x*go,-m,m)-s.sx)*q;s.sy+=(clamp(y*go,-.5,air?.5:.12)-s.sy)*q;s.sz+=(clamp(z*go,-.25,.4)-s.sz)*q
  }
  O[ROOT]+=s.sx*w;O[ROOT+1]=max(.16,O[ROOT+1]+s.sy*w);O[ROOT+2]+=s.sz*w;
  const g=s.act==='dive'?w:w*smooth(hop/.14);              // boots in the air go with him
  if(g>.01)for(let o=TOE;o<=TOE+3;o+=3){O[o]+=s.sx*g;O[o+1]=max(.05,O[o+1]+s.sy*g);O[o+2]+=s.sz*g}
}
// Forehead to the ball: lift and shift the whole body in the air so that a header really connects.
function headShift(s){
  const c=s.clip,a=s.at-c.tc;if(a<-.16||a>.16||s.late&&a>.06)return;const w=a<=0?smooth((a+.16)/.14):1-smooth(a/.16),O=s.O;torso(s);
  if(a<=.02){rot(N,16,0,.085,.105);let x=BX-PX[12]-X,y=BY-PX[13]-Y,z=BZ-PX[14]-Z;const n=hypot(x,y,z)||1,go=max(0,n-BALL_R),k=min(go,s.late?.32:.62)/n;if(n>1.5){s.hx=s.hy=s.hz=0;return}s.hx=x*k;s.hy=y*k;s.hz=z*k}
  for(let o=ROOT;o<=TOE+3;o+=3){O[o]+=s.hx*w;O[o+1]+=s.hy*w;O[o+2]+=s.hz*w}
}
// ---- blink, breath, smile
function face(r,p,t){
  const blink=(t+r.blinkOffset)%4.7,smile=p.celebrate||p.saveCelebration?1:0,effort=min(1,(p.tired||0)+(p.kick||0)+abs(p.dive||0)+(r.speed>6?.3:0));
  r.eyes.scale.y=(blink<.13?max(.035,1-sin(blink*PI/.13)):1)*(1-.18*effort);
  r.lip.scale.set(1+.12*smile-.041*effort,1+.64*smile+.41*effort+.17*effort*sin(t*6),1);r.lip.rotation.z=smile*.11*(r.runner||1)
}
// The dressing room calls this after pose(): show a celebration at a given second, whatever came before.
function goalPose(r,p,m){
  if(!LIB||!r.mo)return plain.goalPose(r,p,m);if(!scored(p,m))return;
  const s=r.mo,c=LIB.clips[celeClip[celebration(p,m)]],clip=p.celebration==='dance'?dancer(s):c,sec=goalAge(m),w=smooth(sec/.28),C=s.C,O=s.O;
  r.object.position.y=0;frame(r);
  if(clip.upper){O.set(s.P);overlay(O,s,clip,sec,false,w)}
  else{const f=min(sec*clip.r,clip.f-1);take(LIB,clip,f,f,f,false,S1);control(S1,C,s.off,s.scale);O.set(s.P);for(let j=0;j<NQ;j++)mix(O,j*4,C,j*4,w);for(let i=VEC;i<CTRL;i++)O[i]=ramp(O[i],C[i],w)}
  for(let f=0;f<2;f++){const F=s.foot[f],o=TOE+f*3;F.st=1;F.rx=F.ry=F.rz=F.rw=0;F.low=soleDrop(O,f?56:36);O[o+1]=max(O[o+1],F.low)}
  s.rawT.set(O.subarray(TOE,TOE+6));s.drop=0;legs(s,0,ACT);torso(s);s.grip[0]=s.grip[1]=/fist|jump|winner/.test(clip.n)?1.2:.12;write(r,s);s.P.set(O);s.over=1
}
// Team mates run in and mob the scorer. They are moved here, on top of the paused engine.
const slots=[[-.60,-.06,'hug'],[.66,-.10,'five'],[-.34,-.66,'hug'],[.46,-.70,'arms'],[-1.12,-.42,'fist'],[1.18,-.46,'jump']];
function groupCelebration(scene,m,scorer,players,dt,age){
  if(!LIB)return plain.groupCelebration(scene,m,scorer,players,dt,age);
  const captain=scene.rigs[players.indexOf(scorer)];if(!captain?.mo)return;
  const sec=goalAge(m),wild=/flip|cartwheel|dance|slide|cyclone/.test(scorer.celebration||'')&&sec<1.5?.9:0;
  if(scene.lastScorer!==scorer){
    scene.lastScorer=scorer;
    scene.mates=players.filter(p=>p!==scorer&&!p.out&&p.role!=='GK'&&p.team===scorer.team&&hypot(p.x-scorer.x,p.y-scorer.y)<16)
      .sort((a,b)=>hypot(a.x-scorer.x,a.y-scorer.y)-hypot(b.x-scorer.x,b.y-scorer.y)).slice(0,slots.length);
    // everyone takes the free place nearest to where he comes from
    const free=slots.map((_,i)=>i);
    scene.mates.forEach(q=>{let best=1e9,at=0;for(const i of free){const d=hypot(scorer.x+slots[i][0]-q.x,scorer.y+slots[i][1]-q.y)+i*.35;if(d<best){best=d;at=i}}free.splice(free.indexOf(at),1);
      const r=scene.rigs[players.indexOf(q)];if(r?.mo)r.mob={t:age,slot:at,at:0,g:{...q,play:null}}})
  }
  for(const q of scene.mates){
    const r=scene.rigs[players.indexOf(q)];if(!r?.mob)continue;
    const b=r.mob,g=b.g,[sx,sy,what]=slots[b.slot],ex=scorer.x+sx*(1+wild),ey=scorer.y+sy*(1+wild)-wild*.4,dx=ex-g.x,dy=ey-g.y,d=hypot(dx,dy)||.001;
    const sp=min(6.6,d*4.2+(scorer.celebration==='sprint'||scorer.celebration==='camera'?1.8:0),d/max(dt,.016)),k=1-exp(-dt*9);
    g.vx=ramp(g.vx||0,dx/d*sp,k);g.vy=ramp(g.vy||0,dy/d*sp,k);g.x+=g.vx*dt;g.y+=g.vy*dt;
    const close=smooth((1.5-d)/.9),run=Math.atan2(g.vy,g.vx),face_=Math.atan2(scorer.y+.25-g.y,scorer.x-g.x);
    g.angle=run+wrap(face_-run)*close;g.stride=(g.stride||0)+dt*engineGait(hypot(g.vx,g.vy));g.cheer=.8;g.kick=0;g.move='';g.moveT=0;g.jump=0;
    if(d<.55){b.at+=dt;g.play={n:what,at:b.at}}else g.play=null;
    b.t=age;b.own=true;r.object.visible=true;pose(r,g,dt,age,false,m);b.own=false
  }
}
// Presentation uses copies of player state. Everything is placed from the middle of the actual field.
function stagePlayers(m,mode,u,championship=false,winningTeam){
  if(mode!=='lineup'&&mode!=='victory')return null;
  const field=window.SCPitch?.of?.(m)||{cx:30,cy:19},cx=field.cx,cy=field.cy;
  const list=m.players||[],captains=[],sizes=[],index=[0,0],win=winningTeam??(m.score?.[1]>m.score?.[0]?1:0);
  for(const team of [0,1]){const side=list.filter(p=>p.team===team&&!p.out);sizes[team]=side.length;captains[team]=side.find(p=>p.captain)||side.find(p=>p.role!=='GK')||side[0]}
  const act=mode==='victory'?'victory':u<.32?'tunnel':u<.59?'handshake':u<.826?'coin':'warmup';
  const q=act==='tunnel'?u/.32:act==='handshake'?(u-.32)/.27:act==='coin'?(u-.59)/.236:act==='warmup'?(u-.826)/.174:u;
  const cup=act==='victory'&&championship&&!!captains[win],leaderScale=clamp(Number(captains[win]?.height)||179,154,205)*1.09/173;
  const raise=smooth((q-.25)/.345),hold=smooth((q-.74)/.25);
  let next=0,lo=0,hi=0,photoHeight=2.42;
  const people=list.map(p=>{
    const team=p.team,s=team?1:-1,size=sizes[team];
    // the captain leads his team out
    const first=p===captains[team];let j=p.out?0:first?0:++index[team];const center=j-(size-1)*.5;
    let x=p.x,y=p.y,angle=PI/2,jump=0,vx=0,vy=0,skip=!!p.out,play=null,look=null,clasp,leader=false,row=0,spot=0;
    if(act==='tunnel'){
      // two files, side by side, spreading as they step on the grass
      y=-2.1+q*4.4-j*1.08-(team?.12:0);x=cx+s*(.74+.30*smooth((y+.6)/2.4))+.035*sin(j*2.4+team);vy=1.92;skip=skip||y<-3.24;look=[cx+s*1.6*sin(j*1.7+2*q),1.62,y+9]
    }else if(act==='handshake'){
      const n=min(sizes[0],sizes[1]),line=cy-6.9+(j-(n-1)*.5)*1.21,contact=smooth(q/.24)*smooth((1-q)/.2);
      // right shoulder opposite right shoulder, an arm's length and a half between the chests
      angle=team?PI:0;x=cx+s*(1.02-.55*contact);y=line+s*.11;
      if(j<n)clasp={x:cx,line,contact,handY:1.12+.05*sin(max(0,q-.22)*8*PI+.5*j)*smooth((q-.2)/.1)};look=[cx-s*.5,1.62,line]
    }else if(act==='coin'){
      skip=skip||!first;x=cx+s*1.13;y=cy+.33;angle=team?PI*.94:PI*.06;look=[cx-.44+.84*q,1.27+sin(q*PI)*1.08,cy+.42]
    }else if(act==='warmup'){
      const side=j%3===1,run=3.1*q;x=cx+s*(3.75+run);y=cy-7+center*1.07;vx=s*2.5;angle=side?PI/2:team?0:PI;if(j%4===2)play={n:'arms',at:.4+q,upper:1,w:.55}
    }else{
      skip=skip||team!==win;
      if(!skip){
        leader=first;const order=leader?0:++next,front=size<3?size:size<=7?3:5;row=order>=front?1:0;
        const position=row?order-front:order-1;spot=leader?0:(position%2?1:-1)*(.93*(Math.floor(position/2)+(row?.5:1)));lo=min(lo,spot);hi=max(hi,spot);
        x=cx+spot;y=cy-.86*row-.13*abs(spot);angle=PI/2+spot*.113;
        const cheer=cup?smooth((q-.36-abs(spot)*.017)/.17):1;
        jump=(cup?.012+.37*row:0)+cheer*(1-hold)*max(0,sin((q-.45)*20+(leader?0:j*.91)))*(leader?0:.15);
        const height=clamp(Number(p.height)||179,154,205)*1.09/173;photoHeight=max(photoHeight,(leader&&cup?2.115:1.9)*height+.37*row);look=[cx+spot*.4,1.5,cy+7]
      }
    }
    return {...p,x,y,angle,jump,vx,vy,stride:undefined,out:skip,move:'',moveT:0,kick:0,calling:0,cheer:0,fall:0,dive:0,diveT:0,tackle:0,celebrate:false,
      hands:false,slide:0,receive:0,head:0,feint:0,shield:0,saveCelebration:0,windup:0,tired:0,clasp,leader,row,spot,play,look,floor:row&&cup?.382:0}
  });
  return {act,q,people,size:max(1,...sizes),cup,win,leaderScale,raise,hold,photoHeight,width:hi-lo+1.53,center:cx+.5*(hi+lo),cx,cy}
}
// Hands of a scene: handshake, coin, trophy. Runs straight after pose().
const partyClips=['arms','fist','arms','jump','heart','arms','fist'];
function gesture(r,p,stage){
  if(!LIB||!r.mo)return plain.gesture(r,p,stage);
  const s=r.mo,O=s.O,{act,q}=stage;frame(r);
  if(act==='handshake'&&p.clasp){
    const {x,line,contact,handY}=p.clasp;bend(O,4,.09*contact,0,0);bend(O,8,.07*contact,.20*contact,0);torso(s);toObj(x,handY,line);
    const tx=X,ty=Y,tz=Z;arm(s,0,tx-.01,ty-.01,tz-.085,.55,-.8,-.35,contact,.8);s.grip[0]=.35+.5*contact
  }else if(act==='coin'){
    torso(s);if(!p.team){const w=pulse(q,-.2,.05,.55);toObj(stage.cx-.44,1.16+.30*pulse(q,.0,.08,.3),stage.cy+.40);arm(s,0,X,Y,Z-.12,.6,-.7,-.4,w,.7);s.grip[0]=.9*(1-smooth(q/.06))}
    else{const w=smooth((q-.55)/.3);toObj(stage.cx+.42,1.2,stage.cy+.42);arm(s,0,X,Y-.02,Z-.12,.6,-.7,-.4,w,.7);s.grip[0]=.1+.8*smooth((q-.95)/.05)}
  }else if(act==='victory'){
    const {raise,hold,cup}=stage,beat=sin(q*17+(p.num||0)*.3)*(1-hold),cheer=cup?smooth((q-.3-.024*abs(p.spot))/.25):1;
    r.lip.scale.set(1+.17*cheer,1.34+.61*cheer,1);
    if(cup&&p.leader){
      const dip=pulse(q,.06,.22,.4),jolt=pulse(q,.5,.61,.78),sw=sin(q*18)*(1-hold)*raise;
      bend(O,4,.06+.22*dip-.10*raise,.05*sw,.05*sw);bend(O,16,.18-.42*raise+.2*hold,0,0);torso(s);
      // A short gather, then the cup travels clear of the face and up
      const y=.276-.068*dip+.721*raise+.018*jolt-.013*hold,z=.42-.27*raise+.15*sin(raise*PI);
      for(let k=0;k<2;k++){rot(N,4,(k?1:-1)*.205,y-.045,z-.02);arm(s,k,PX[3]+X,PX[4]+Y,PX[5]+Z,.8,-.35,-.3,1,.5)}
      s.grip[0]=s.grip[1]=1;stage.grip={r,y,z}
    }else{
      const c=LIB.clips[partyClips[(s.seed+(p.row||0))%partyClips.length]],side=Math.sign(p.spot)||1;
      overlay(O,s,c,.55+q*2.4,s.seed%2===1,cheer*.95);if(!p.row)bend(O,4,.05,0,0);bend(O,16,.10+.04*beat,-.09*side*(1-hold),0);torso(s);
    }
  }else torso(s);
  write(r,s)
}

// ---------------------------------------------------------------------------------------------------------
// Fallback without the motion file: the poses are written by hand.
const plain=(()=>{
  function motion(r,p,dt,t,m){
    const {object,head,trunk,hip,body,root,sides,keep}=r;
    const speed=r.speed,run=unit(speed/6),weight=unit(speed/2.1),momentum=unit((speed-2.5)/4);
    const fatigue=unit(p.tired??(1-(p.stamina??1))),a=p.angle||0,move=p.move||'',left=r.kickSide;
    const k=unit(p.kick||0),q=1-unit(p.moveT||0),phase=sin(PI*q),wave=sin(TAU*q),fall=sin(PI*unit(p.fall||0));
    const slide=max(p.slide||0,move==='slide'?1-q:0);
    const slidePose=pulse(1-slide,0,.25,1);
    const control=sin(PI*unit(p.receive||0)),load=unit(p.shield||0);
    const awake=1-min(1,abs(p.dive||0)+(p.cheer||0)*6+fall);
    // The gaze leads the turn. Athletes can shuffle or run backwards while
    // watching a pass. Counter-rotate shoulders so the hips track the stride.
    const b=m?.ball,look=b?angular(a-Math.atan2(b.y-p.y,b.x-p.x)):0;
    const velocity=speed>.18?angular(a-Math.atan2(p.vy||0,p.vx||0)):0;
    const turn=angular(r.turn-(r.lastTurn??r.turn));r.lastTurn=r.turn;
    const accel=clamp((speed-(r.priorSpeed??speed))/max(dt,.012),-15,15);r.priorSpeed=speed;
    r.lean=ramp(r.lean||0,.011*accel,1-exp(-dt*7));
    r.bank=ramp(r.bank||0,clamp(-turn/max(.015,dt)*.047,-.28,.28)*weight,1-exp(-dt*8));
    const fatigueDrop=fatigue**2*(.18+.033*sin(t*5.5));
    let glancing=b&&m.owner!==p?clamp(look,-.82,.82)*(.73+.23*cos(t*1.8+r.blinkOffset)):0;
    const scan=pulse((t+r.blinkOffset)%4.2,0,.4,.86);
    if(b&&scan&&m.players&&p.role!=='OFF'){
      let best=Infinity;
      for(const mate of m.players){
        if(mate.team!==p.team||mate===p||mate.out)continue;
        const dx=mate.x-p.x,dy=mate.y-p.y,d=dx*dx+dy*dy;
        if(d<best&&d>1){best=d;r.scan=clamp(angular(a-Math.atan2(dy,dx)),-.76,.76)}
      }
      if(best<Infinity)glancing=ramp(glancing,r.scan,scan)
    }
    r.gaze=ramp(r.gaze||0,glancing,1-exp(-dt*9));
    head.rotation.y+=awake*r.gaze;
    head.rotation.x+=awake*(b&&m.owner===p?.11+.11*sin(r.phase*1.8):.04)+fatigueDrop*.31;
    trunk.rotation.x+=awake*(r.lean+fatigueDrop+.074*momentum+load*.14);
    trunk.rotation.z+=awake*(r.bank+load*.16*left);
    trunk.rotation.y+=awake*load*.54*left;
  
    body.rotation.set(0,0,0);body.position.set(0,0,0);root.rotation.x=0;root.rotation.y=0;
    const aerial=['bicycle','scissor','volley','header','divingHeader','chest'].includes(move);
    const strike=pulse(1-k,-.092,.153,1);
    const turnKick=pulse(1-k,0,.42,1),windup=unit(p.windup||0),sideFoot=['cross','pass','inside','through','finesse'].includes(move);
    const swing=move==='chip'||move==='lob'?1.2:sideFoot?.83:1.08;
    const sideways=sin(velocity);
    const face=unit(abs(p.dive||0)),arms=keep&&p.hands?1:0;
    if(!aerial&&k>0){
      trunk.rotation.x+=.16*turnKick-.35*(swing>1.12?strike:0);
      hip.rotation.y+=.29*left*turnKick;trunk.rotation.z+=.156*left*strike
    }
    if(move==='header'||p.head>0){
      const nod=max(pulse(q,0,.32,.9),sin(PI*unit(p.head||0)));
      head.rotation.x+=.65*nod-.23*phase;trunk.rotation.x+=.37*nod-.22*wave;
      body.position.z+=.19*nod
    }
    if(move==='chest'){trunk.rotation.x-=.44*phase;head.rotation.x+=.31*phase}
    if(move==='divingHeader'){
      body.rotation.x=phase*1.22;body.position.z=phase*.61;
      head.rotation.x-=phase*.46;root.position.y-=phase*.42
    }
    if(move==='bicycle'||move==='scissor'){
      const spin=pulse(q,0,.48,1);
      body.rotation.x=-(move==='bicycle'?1.95:1.08)*spin;
      body.rotation.z=left*(move==='scissor'?1.36:.4)*spin;
      body.position.y=phase*(.19-.24*q);head.rotation.x+=.35*spin
    }
    if(slidePose||fall){
      const side=left*(fall+.6*slidePose);
      root.position.y-=.59*max(slidePose,fall);trunk.rotation.x+=.41*fall-.65*slidePose;
      body.rotation.z=side*1.08;trunk.rotation.z-=side*.26
    }
    if(move==='roulette'||move==='signature'||move==='turn')body.rotation.y=(move==='turn'?.52:1)*TAU*smooth(q)*left;
    if(['fake','fakeShot','fakePass','feint','cut','insideCut','outsideCut','nutmeg','stopgo'].includes(move)){
      body.position.x=left*wave*.14;trunk.rotation.z+=wave*.34;trunk.rotation.y+=wave*.41;
    }
    if(move==='stepover'||move==='ballroll'){trunk.rotation.z+=.18*wave;hip.rotation.y-=wave*.21}
    if(move==='rainbow'||move==='heel'||move==='scoop'){trunk.rotation.x+=phase*.32;root.position.y+=phase*.125}
    if(move==='throw'){trunk.rotation.x+=wave*.37}
    // Track the planted boot in ground coordinates through contact. Relax
    // the anchor progressively if the carrier is still moving fast.
    const plant=k>.35&&!aerial&&!slidePose&&!fall&&move!=='throw';
    if(!plant)r.anchor=null;
    if(plant&&(!r.anchor||r.anchor.foot!==left||k>r.anchor.k)){
      const u=-left*.14,v=.15;
      r.anchor={foot:left,x:p.x+u*cos(r.turn)+v*sin(r.turn),y:p.y-u*sin(r.turn)+v*cos(r.turn),k}
    }
    if(plant)r.anchor.k=k;
    for(const s of sides){
      const f=s.s,theta=r.phase+(f<0?PI:0),drive=cos(theta)*weight;
      const {arm,fore,hand,thigh,shin,foot}=s;
      hand.rotation.set(.06+.16*run,0,-f*.07);fore.rotation.z=0;fore.rotation.y=0;
      arm.rotation.x+=.08*drive*(r.runner||0);arm.rotation.z+=f*(.16*load+.07*momentum);
      if(awake&&weight>.01){
        foot.rotation.y=sideways*.27*weight;
      }else foot.rotation.y=0;
      if(windup&&f===left){thigh.rotation.x+=.52*windup;shin.rotation.x+=.61*windup}
      if(k>0&&!aerial){
        if(f===left){
          thigh.rotation.x=ramp(thigh.rotation.x,-1.02*swing,strike);
          shin.rotation.x=ramp(shin.rotation.x,.2+.2*sideFoot,strike);
          foot.rotation.x=ramp(foot.rotation.x,.21*swing,strike);
          foot.rotation.y+=left*(sideFoot?.89:move==='outside'?-.63:.09)*strike;
          thigh.rotation.z-=f*turnKick*.18
        }else{
          if(plant){
            const still=smooth((k-.35)/.27),dx=r.anchor.x-p.x,dz=r.anchor.y-p.y;
            const z=clamp((dx*sin(r.turn)+dz*cos(r.turn))/r.scale,-.32,.26);
            const x=clamp((dx*cos(r.turn)-dz*sin(r.turn))/r.scale-f*.087,-.24,.24);
            const height=clamp(root.position.y-.116,.46,.822);
            const half=Math.acos(clamp(hypot(z,x,height)/.832,.05,.999));
            const pitch=-Math.atan2(z,height)-half;
            thigh.rotation.x=ramp(thigh.rotation.x,pitch,still);thigh.rotation.z=ramp(thigh.rotation.z,Math.atan2(x,height),still);
            shin.rotation.x=ramp(shin.rotation.x,2*half,still);
            foot.rotation.x=ramp(foot.rotation.x,-pitch-2*half,still)
          }
          arm.rotation.z+=f*.68*turnKick;
        }
      }
      if(m?.owner===p&&f===left&&!k&&!slidePose&&!fall&&!aerial&&move!=='throw'){
        const brush=pulse(p.touchTick||0,0,.11,.28);
        thigh.rotation.x-=brush*.091;shin.rotation.x+=brush*.045;
        foot.rotation.y+=brush*f*.28;foot.rotation.x-=brush*.12
      }
      if(control&&f===left){thigh.rotation.x-=control*.32;foot.rotation.y+=control*f*.83;shin.rotation.x+=control*.14}
      if(keep){
        const catchBall=move==='catch'?phase:0;
        if(arms||catchBall){
          // Cup the ball between the palms at the height used by the engine.
          const hold=max(arms,catchBall);
          arm.rotation.x=ramp(arm.rotation.x,.22,hold);arm.rotation.z=ramp(arm.rotation.z,-f*.04,hold);
          fore.rotation.x=ramp(fore.rotation.x,-1.81,hold);fore.rotation.z=-f*.33*hold;
          hand.rotation.x=-.59*hold;hand.rotation.z=-f*.17*hold
        }
        if(face){
          // Dive toward the ball with the leading arm reaching low, the top
          // glove following across the chest and the trailing knee tucked.
          const high=f===Math.sign(root.rotation.z),extension=smooth(face*1.14);
          const grip=arms?1:0;
          arm.rotation.z=ramp(arm.rotation.z,f*(high?3.04:2.92),extension*(1-.61*grip));
          arm.rotation.x=ramp(arm.rotation.x,.34,extension*(1-grip));
          fore.rotation.x=ramp(fore.rotation.x,high?-.44:-.2,extension*(1-grip))-.59*sin(face*PI);
          fore.rotation.z=ramp(fore.rotation.z,f*.21,extension*(1-grip));
          hand.rotation.z+=f*face*.28;
          thigh.rotation.x=ramp(thigh.rotation.x,high?-.42:.06,extension);
          thigh.rotation.z=ramp(thigh.rotation.z,f*(high?.49:.098),extension);
          shin.rotation.x=ramp(shin.rotation.x,high?1.26:.44,extension);
          foot.rotation.x=ramp(foot.rotation.x,.16,extension)
        }
        if(move==='punch'&&f===left)arm.rotation.x-=phase*2.62*(1-face)
      }
      if(move==='throw'){
        arm.rotation.x-=phase*2.43+.66*wave;fore.rotation.x-=phase*.87;arm.rotation.z*=1-.68*phase
      }
      if(slidePose||fall){
        thigh.rotation.x=ramp(thigh.rotation.x,f===left?-1.55:-1.03,slidePose);
        shin.rotation.x=ramp(shin.rotation.x,f===left?.12:1.07,slidePose);
        arm.rotation.z+=f*(fall*.87+slidePose*.43);shin.rotation.x+=.35*fall
      }
      if(aerial){
        arm.rotation.z+=f*.83*phase;
        if(move==='bicycle'||move==='scissor'||move==='volley'){
          thigh.rotation.x-=(f===left?1.54*pulse(q,.07,.41,.82):1.14*pulse(q,0,.21,.73));
          shin.rotation.x=ramp(shin.rotation.x,f===left?.13:.61,phase)
        }
      }
      if(move==='stepover'){
        const around=pulse(q,f===left?0:.35,f===left?.29:.71,f===left?.62:1);
        thigh.rotation.x-=.44*around;thigh.rotation.z+=.47*f*sin(q*TAU*1.86)*around;
        foot.rotation.y-=f*.58*around
      }
      if((move==='ballroll'||move==='dragback')&&f===left){
        thigh.rotation.x-=.54*phase;thigh.rotation.z-=f*.31*phase;foot.rotation.y+=f*.73*phase
      }
      if((move==='rainbow'||move==='heel'||move==='scoop')&&f===left){shin.rotation.x+=phase*1.32;thigh.rotation.x+=wave*.58}
      if(move==='power'&&f===left)thigh.rotation.x-=.34*strike;
      if(move==='dummy'||move==='backheel'){thigh.rotation.x+=phase*.62;shin.rotation.x+=phase*.85}
    }
  }
  
  function goalPose(r,p,m){
    const active=m.phase==='goal'&&m.ballTouch&&m.ballTouch.team===m.possession&&(m.ballTouch===p||m.ballTouch.id===p.id&&p.team===m.possession);
    if(!active)return;
    const hat=p.goals===3,winner=m.time>=m.duration-10&&m.score?.[p.team]===m.score?.[1-p.team]+1;
    const action=winner?'winner':hat?'triple':p.celebration||'arms',sec=clamp(2.25-(m.wait??2.25),0,2.25);
    const {body,head,trunk,root,sides,object}=r;
    const shape=smooth(sec/.32),wind=sin(sec*8),beat=sin(sec*13);
    const jump=pulse(sec,.25,.72,1.3);
    body.position.y=0;
    root.position.y=ramp(root.position.y,.938,shape);object.position.y*=1-shape;
    trunk.rotation.set(-.08*shape,.051*beat,.055*wind);
    head.rotation.x=-.125;head.rotation.y=.12*wind;
    if(action==='point'){
      let best=Infinity;
      for(const mate of m.players||[]){
        if(mate.team!==p.team||mate===p||mate.out)continue;
        const dx=mate.x-p.x,dz=mate.y-p.y,d=dx*dx+dz*dz;
        if(d<best&&d>.12){best=d;r.pointTo=Math.atan2(dx,dz)}
      }
      if(best<Infinity){
        object.rotation.y+=angular(r.pointTo-object.rotation.y)*shape;
        head.rotation.y=.04*wind;head.rotation.x=.02
      }
    }
    const triple=action==='triple'?max(0,sin((sec-.25)*TAU/.63)):0;
    const winnerJump=action==='winner'?pulse(sec,.45,.91,1.4):0;
    if(action==='triple'){
      object.position.y+=triple*.22;head.rotation.x-=.28*triple;
      trunk.rotation.y=.34*sin(sec*5.4)
    }
    if(action==='winner'){
      object.position.y+=winnerJump*.64;head.rotation.x-=.35*winnerJump;
      trunk.rotation.x=.28*pulse(sec,.15,.38,.58)-.38*winnerJump;
      body.rotation.y=.69*sin(sec*5.5)*winnerJump
    }
    if(action==='flip'||action==='cartwheel'){
      const air=unit((sec-.22)/1.1),rotation=TAU*smooth(air),leap=sin(PI*air);
      object.position.y=.69*leap;
      body.rotation.x=action==='flip'?-rotation:0;
      body.rotation.z=action==='cartwheel'?rotation:0;head.rotation.x+=leap*.39
    }
    const cyclone=action==='cyclone',flight=cyclone?pulse(sec,.27,.71,1.13):0;
    const bow=cyclone?pulse(sec,1.15,1.61,2.23):0;
    if(cyclone){
      // A wind-up, full aerial turn, then a low theatrical bow.
      body.rotation.y=TAU*smooth((sec-.27)/.86)-.54*pulse(sec,.02,.27,.58);
      const dip=pulse(sec,.02,.22,.36)+pulse(sec,1.04,1.17,1.38);
      object.position.y+=.54*flight;
      root.position.y-=.11*dip+.039*bow;
      trunk.rotation.x=.23*dip-.12*flight+.92*bow;
      head.rotation.x=trunk.rotation.x*.23;
      trunk.rotation.z=.16*flight
    }
    if(action==='dance'){body.rotation.y=.7*wind;trunk.rotation.z=.21*wind;body.position.y=-.084+.07*beat}
    if(action==='slide'){
      const drop=pulse(sec,.05,.57,1.98);root.position.y-=.47*drop;
      trunk.rotation.x=-.38*drop;body.position.z=smooth(sec/1.16)*.96
    }
    if(action==='jump'||action==='fist'){object.position.y+=jump*(action==='jump'?.67:.43);head.rotation.x-=jump*.17}
    if(action==='sprint'||action==='camera'){
      object.position.x+=.18*wind;trunk.rotation.x=.15;
      if(action==='camera'){head.rotation.x=.175;head.rotation.y=.05*cos(sec*4)}
    }
    for(const part of sides){
      const {s,arm,fore,hand,thigh,shin,foot}=part;
      let ax=-.19,az=2.32+.103*wind,fx=-.42,fz=0;
      if(action==='winner'){
        ax=s===-1?-.53:-.05;az=s===-1?2.95:1.43+winnerJump*.65;
        fx=s===-1?-.34-.97*abs(beat):-.76
      }else if(action==='triple'){
        az=1.26+triple*1.47;ax=-.17;fx=-1.23+triple*.96
      }else if(action==='point'){
        if(s===-1){ax=-1.56;fx=-.05;az=.09}else{ax=.04;az=.29}
      }else if(action==='heart'){
        ax=-1.06;az=.633;fx=-1.16;fz=-1.355;hand.rotation.z=s*.82;head.rotation.x=.22
      }else if(action==='salute'||action==='fist'){
        if(s===-1){
          ax=action==='salute'?-1.33:-.41;az=action==='salute'?.966:2.85;
          fx=action==='salute'?-2.14:-1.03-.64*beat;
          fz=action==='salute'?-.94:0
        }else {ax=.09;az=.25}
      }else if(cyclone){
        ax=-.17+.42*flight+(s===1?.89:-.6)*bow;
        az=1.24+flight*.65-(s===1?.57:.86)*bow;
        fx=-.59+flight*.51-(s===1?.08:1.41)*bow;
        fz=s===1?0:-1.38*bow
      }else if(action==='dance'){ax=wind*.73*s;az=1.15+.82*beat*s;fx=-1.36}
      else if(action==='flip'){ax=-.93;az=2.65*(1-jump)+jump*.24;fx=-1.48*jump}
      else if(action==='cartwheel'){az=2.88;fx=-.15}
      else if(action==='slide'){az=1.68;ax=.32}
      else if(action==='sprint'){az=1.54;ax=.19;fx=-.21}
      else if(action==='camera'){ax=-1.45;az=.17;fx=-.32;hand.rotation.x=.35*wind}
      arm.rotation.set(ramp(arm.rotation.x,ax,shape),0,ramp(arm.rotation.z,s*az,shape));
      fore.rotation.x=ramp(fore.rotation.x,fx,shape);fore.rotation.z=fz*s*shape;
      let leg=-.1,knee=.18,split=.16;
      if(action==='winner'){leg-=winnerJump*(s===-1?1.43:.29);knee+=winnerJump*(s===-1?1.15:1.68)}
      if(action==='triple'){leg-=triple*.38;knee+=triple*.71}
      if(action==='flip'){leg-=1.68*jump;knee+=1.83*jump}
      if(action==='cartwheel'){split+=1.02*jump}
      if(action==='slide'){leg-=.09;knee+=1.34*pulse(sec,.05,.57,1.98)}
      if(cyclone){
        const crouch=pulse(sec,.02,.22,.36)+pulse(sec,1.04,1.17,1.38);
        leg-=.53*crouch+(s===1?.26:1.09)*flight+.21*bow;
        knee+=.91*crouch+(s===1?1.65:1.12)*flight+.36*bow;
        split+=.38*flight
      }
      if(action==='dance'){leg+=s*beat*.34-.28;knee+=.63-.19*beat*s}
      if(action==='sprint'||action==='camera'){const v=1-smooth((sec-1.02)/.27);leg+=v*(-.39-s*beat*.62);knee+=v*(.62+.44*s*beat)}
      if(action==='jump'||action==='fist'){leg-=s===-1?jump*1.31:.14*jump;knee+=jump*1.06}
      thigh.rotation.set(ramp(thigh.rotation.x,leg,shape),0,s*split);shin.rotation.x=ramp(shin.rotation.x,knee,shape);
      foot.rotation.x=ramp(foot.rotation.x,-.1,shape)
    }
  }
  function groupCelebration(scene,m,scorer,players,dt,age){
    if(scene.lastScorer!==scorer){
      scene.lastScorer=scorer;
      scene.mates=players.filter(p=>p!==scorer&&!p.out&&p.role!=='GK'&&p.team===scorer.team&&hypot(p.x-scorer.x,p.y-scorer.y)<9.8)
        .sort((a,b)=>hypot(a.x-scorer.x,a.y-scorer.y)-hypot(b.x-scorer.x,b.y-scorer.y)).slice(0,2)
    }
    const captain=scene.rigs[players.indexOf(scorer)];
    if(!captain)return;
    const sec=2.25-m.wait;
    scene.mates.forEach((mate,n)=>{
      const rig=scene.rigs[players.indexOf(mate)];if(!rig)return;
      const dir=n===0?-1:1;
      const endX=captain.object.position.x+dir*(n===0?.61:.79),endZ=captain.object.position.z+(n===0?-.31:.09);
      const distance=hypot(endX-mate.x,endZ-mate.y);
      const progress=unit((sec-.39)/(distance/6.7+.175)),reach=smooth((progress-.65)/.35);
      const sx=ramp(mate.x,endX,progress),sz=ramp(mate.y,endZ,progress);
      const heading=Math.atan2(endZ-mate.y,endX-mate.x);
      const p={...mate,x:sx,y:sz,angle:heading+angular(PI*.5+dir*.52-heading)*reach,vx:cos(heading)*(1-reach)*6,vy:sin(heading)*(1-reach)*6,stride:undefined};
      rig.object.visible=true;
      pose(rig,p,dt,age,false,null);
      const a=rig.sides[n===0?1:0];
      a.arm.rotation.z=ramp(a.arm.rotation.z,-dir*(n===0?1.61:2.41),reach);
      a.fore.rotation.x=ramp(a.fore.rotation.x,-.37,reach);
      rig.head.rotation.y=-dir*.68*reach;
      if(n===1){
        const touch=reach*pulse(sec,.84,1.65,2.25),other=captain.sides[1];
        for(const [limb,sign] of [[a,-1],[other,1]]){
          limb.arm.rotation.z=ramp(limb.arm.rotation.z,sign*2.61,touch);
          limb.arm.rotation.x=ramp(limb.arm.rotation.x,-.1,touch);
          limb.fore.rotation.z=ramp(limb.fore.rotation.z,sign*.52,touch);
          limb.fore.rotation.x=ramp(limb.fore.rotation.x,-.08,touch);
          limb.hand.rotation.z=sign*.17*touch
        }
      }
    })
  }
  
  // Solve landing height from the final pose, after the keeper bank, reach
  // and knee fold. The line between heel and toe bounds the underside of
  // each boot. Transform just its two endpoints, without updating the rig.
  const soleProbe=V();
  function groundActor(r){
    let floor=0;
    for(const limb of r.sides){
      for(let i=0;i<2;i++){
        const probe=soleProbe.set(0,-.101,i?.136:-.041);
        for(let part=limb.foot;part!==r.object;part=part.parent)
          probe.applyQuaternion(part.quaternion).add(part.position);
        floor=min(floor,probe.y)
      }
    }
    const lift=max(0,-floor-r.object.position.y/r.object.scale.y);
    r.root.position.y+=lift
  }
  function pose(r,p,dt,t,manual,m) {
    const {body,root,trunk,head,hip,object,sides,keep}=r;
    const blink=(t+r.blinkOffset)%4.7;
    r.eyes.scale.y=blink<.13?max(.035,1-sin(blink*PI/.13)):1;
    const smile=p.celebrate||p.saveCelebration?1:0,effort=min(1,(p.tired||0)+(p.kick||0)+abs(p.dive||0));
    r.lip.scale.set(1+.12*smile-.041*effort,1+.64*smile+.41*effort+.17*effort*sin(t*6),1);
    r.lip.rotation.z=smile*.11*(r.runner||1);
    r.eyes.scale.y*=1-.18*effort;
    const speed=Math.hypot(p.vx||0,p.vy||0),kick=p.kick||0;
    const action=p.tackle||0,call=p.calling||0,celebrate=min(1,(p.cheer||0)*4);
    const hop=p.jump||0,dive=p.dive||0,reach=abs(dive);
    if(kick>r.lastKick+.15)r.kickSide=sin(r.phase)>0?1:-1;
    r.lastKick=kick;if(p.kickFoot)r.kickSide=-p.kickFoot;
    const swing=sin(pow(kick,1.43)*PI),challenge=sin(PI*action);
    const evade=sin(PI*(p.feint||0));
    const target=PI/2-(p.angle||0),diff=target-r.turn;
    r.turn+=Math.atan2(sin(diff),cos(diff))*(manual||kick>.85||reach>.1||dt===0?1:1-exp(-17*dt));
    object.position.set(p.x,hop,p.y);
    object.rotation.set(0,r.turn,0);
    r.speed=ramp(r.speed,speed,1-exp(-18*dt));
    const run=unit(r.speed/6),walk=unit(r.speed/2.8),stride=unit(r.speed/1.45)*(1-reach);
    const cadence=4.4*walk+6.6*unit(r.speed/5.9)+max(0,r.speed-5.9)*.9;
    const useClock=Number.isFinite(p.stride);
    // Match the simulation's contact phases. Below jogging pace, use short
    // steps and a quicker cadence instead of half-speed running.
    const steps=max(cadence,unit(r.speed/.88)*(4.26+.41*walk));
    const correction=(steps-cadence)*dt;
    if(!useClock)r.phase=(r.phase+steps*dt)%TAU;
    else {
      r.offset=angular((r.offset||0)+correction);
      if(run>.48||m?.owner===p)r.offset*=exp(-dt*3.9);
      r.phase=((p.stride+r.offset)%TAU+TAU)%TAU
    }
    const phase=r.phase,cycle=cos(phase+.24),sway=sin(phase);
    const defend=keep&&!p.hands&&!p.cheer&&!p.saveCelebration;
    const crouch=defend?(.115-.048*run)*(1-reach):0;
    const jumpCheer=max(0,sin(t*11))*.145*celebrate;
    const bank=reach?dive*(sin(r.turn)>=0?1:-1):0;
    root.rotation.z=bank*1.36;
    body.position.y=0;
    const stance=.485-.269*sqrt(run),stanceStep=(phase/TAU)%.5;
    const localSpeed=r.speed/max(.8,object.scale.z);
    const strideDist=min(.39,PI*stance*localSpeed/max(.3,steps))*stride;
    const air=stanceStep>stance?sin(PI*(stanceStep-stance)/(.5-stance)):0;
    const compress=stanceStep<=stance?sin(PI*stanceStep/stance):0;
    const ceiling=sqrt(.829*.829-strideDist*strideDist)+.116;
    const contact=ceiling-.019-compress*(.009+.021*run);
    const breathing=sin(t*(3.3+abs(r.runner)*.66)+r.blinkOffset);
    const pelvis=.93-crouch+stride*(contact-.93+air*(.033+.046*run))+
      breathing*.003-challenge*.101-evade*.046-.58*reach+jumpCheer;
    root.position.y=pelvis;
    const idle=1-stride,idleShift=.024*idle*sin(t*1.26+r.blinkOffset);
    root.position.x=idleShift*(1-reach);
    const localVX=((p.vx||0)*cos(r.turn)-(p.vy||0)*sin(r.turn))/max(.024,speed);
    const localVZ=((p.vx||0)*sin(r.turn)+(p.vy||0)*cos(r.turn))/max(.024,speed);
    const heading=localVZ<-.4?-1:1;
    const upper=cycle*stride;
    trunk.rotation.set(.049+run*.184+crouch*1.69-.17*swing-.114*celebrate+.011*breathing,-.164*upper-.41*swing*r.kickSide,-.055*sway*stride+evade*.28+.075*cycle*celebrate+idleShift);
    head.rotation.set(-trunk.rotation.x*.76-.21*celebrate,-trunk.rotation.y*.79+.079*sin(t*1.7+phase),-.47*trunk.rotation.z);
    hip.rotation.y=upper*.12+localVX*stride*.29;
    if(reach){
      trunk.rotation.z+=bank*.116;
      trunk.rotation.x=ramp(trunk.rotation.x,.087,reach);
      head.rotation.z-=bank*.32;head.rotation.x-=reach*.123
    }
    // Inverse kinematics in the direction of travel. Transform the ankle
    // target back through the hip yaw to keep the support foot steady.
    const ch=cos(hip.rotation.y),sh=sin(hip.rotation.y);
    for(const part of sides){
      const {s,arm,fore,thigh,shin,foot}=part;
      const show=s===1?call:0;
      const hit=s===r.kickSide?swing:0,stop=s===-1?challenge:0,guard=crouch*1.55;
      const u=(phase/TAU+(s===-1?0:.5))%1;
      const lift=max(0,(u-stance)/(1-stance)),sweep=sin(PI*lift);
      const roll=sweep*(.21+.61*run)*(.92+.44*cos(PI*lift))*stride;
      const ahead=strideDist*(lift?2*smooth(lift)-1-.402*sin(TAU*lift):1-2*u/stance);
      const heel=pow(sweep,1.15)*(.13+.286*run+.136*cos(lift*PI))*stride;
      const wide=defend?.123:.067;
      const lateral=localVX*ahead*min(1,.134/max(.01,abs(localVX*ahead)));
      const across=s*(.084+wide-.025*run)+lateral-idleShift;
      const along=localVZ*ahead+idle*(defend?.051:.03)*s;
      const x=ch*across-sh*along-s*.084,z=sh*across+ch*along;
      const drop=max(.265,pelvis-.119-heel+.58*reach);
      const knee=Math.acos(clamp(hypot(drop,x,z)/.832,.04,.9999));
      let thighPitch=-Math.atan2(z,hypot(drop,x))-knee,shinPitch=2*knee;
      if(hit+stop>0){
        thighPitch=ramp(thighPitch,-1.32,hit+stop*.8);
        shinPitch=ramp(shinPitch,.19,hit+stop*.8);
      }
      const rollLeg=Math.atan2(x,drop);
      thigh.rotation.set(thighPitch+.26*reach-.29*hop,0,rollLeg+s*(.23*reach+.055*swing),'ZXY');
      shin.rotation.x=shinPitch+.42*hop;
      foot.rotation.set(clamp(roll+.12*hit-thighPitch-shinPitch,-1.13,1.24),0,-rollLeg);
      const drive=-s*stride*cos(phase-.04)*heading;
      const stroke=drive*(.29+.43*run+.068*r.runner);
      arm.rotation.set(.079+stroke-.19*swing+.22*show-.31*reach-guard+.028*breathing,
        -s*(.075+.28*run),s*(.101+.098*stride+.4*swing+.62*challenge+guard*2.03+celebrate*2.22+show*2.43+reach*2.57));
      fore.rotation.x=-.285-(.34+.62*run)*stride-.28*call-.6*guard+drive*.13+.19*reach;
    }
    motion(r,p,dt,t,m);
    if(m)goalPose(r,p,m);
    if(keep&&p.saveCelebration){
      const q=unit(p.saveCelebration),air=pulse(q,.13,.49,.81),pose=pulse(q,0,.3,1);
      object.position.y+=air*.44;trunk.rotation.y-=air*.39;
      head.rotation.x-=pose*.42;
      for(const {s,arm,fore,thigh,shin} of sides){
        arm.rotation.z=ramp(arm.rotation.z,s*(s===1?2.91:1.17),pose);
        fore.rotation.x=ramp(fore.rotation.x,-1.3+.81*sin(q*11),pose);
        thigh.rotation.x-=air*(s===1?1.24:.34);shin.rotation.x+=air*1.04
      }
    }
    if(reach||p.fall||p.slide||kick||p.tackle||p.receive)groundActor(r);
    agedCloth(r,p,t,m);
  }
  // Two-link shoulder and elbow solve. The end point is the centre of the
  // palm, so an exact grip works across all builds, heights and both hands.
  const reachEuler=new T.Euler(),reachQuat=new T.Quaternion(),reachPoint=V();
  function presentationReach(limb,x,y,z,blend=1){
    const {arm,fore,hand}=limb,a=.282,b=.258+.078;
    const o=limb.shoulder,dx=x-o.x,dy=y-o.y,dz=z-o.z;
    const length=clamp(hypot(dx,dy,dz),.098,a+b-.002);
    const elbow=Math.acos(clamp((length*length-a*a-b*b)/(2*a*b),-1,1));
    const shoulder=-Math.atan2(hypot(dx,dz),-dy)+Math.atan2(b*sin(elbow),a+b*cos(elbow));
    reachEuler.set(shoulder,Math.atan2(dx,dz),0,'YXZ');
    arm.quaternion.slerp(reachQuat.setFromEuler(reachEuler),blend);
    fore.rotation.set(ramp(fore.rotation.x,-elbow,blend),0,0);
    hand.rotation.set(0,0,0)
  }
  function gesture(r,p,stage){
    const {act,q}=stage;
    if(act==='handshake'&&p.clasp){
      const {x,line,contact,handY}=p.clasp;
      r.trunk.rotation.x=.072+.097*contact;r.head.rotation.x=.023+.135*contact;
      r.head.rotation.y=(p.team?1:-1)*.179;
      r.object.updateMatrixWorld();
      r.trunk.worldToLocal(reachPoint.set(x,handY,line));
      const palm=r.sides[0];
      presentationReach(palm,reachPoint.x,reachPoint.y,reachPoint.z,contact);
      palm.hand.rotation.y=.13*contact
    }else if(act==='coin'){
      r.head.rotation.x=-sin(q*PI)*.43;r.head.rotation.y=p.team?.13:-.13;
      if(!p.team){
        const a=r.sides[1];a.arm.rotation.x=-.71-.55*pulse(q,.05,.26,.91);
        a.fore.rotation.x=-1.12-.62*pulse(q,.05,.26,.84);a.hand.rotation.x=.64
      }
    }else if(act==='victory'){
      const {raise,hold,cup}=stage,beat=sin(q*17+(p.num||0)*.3)*(1-hold);
      const cheer=cup?smooth((q-.3-.024*abs(p.spot))/.25):1;
      r.head.rotation.x=.11-.28*cheer+.042*beat;r.head.rotation.y=0;
      r.lip.scale.set(1+.17*cheer,1.34+.61*cheer,1);
      if(cup&&p.leader){
        const dip=pulse(q,.06,.22,.4),bounce=pulse(q,.5,.61,.78),sway=sin(q*18)*(1-hold)*raise;
        r.trunk.rotation.set(.061+.11*dip-.105*raise,.083*sway,.07*sway);
        r.head.rotation.x=.22-.51*raise+.246*hold;
        r.root.position.x=0;
        // A short gather, then arc the handles clear of the face and lift.
        const y=.276-.068*dip+.691*raise+.018*bounce-.013*hold;
        const z=.469-.298*raise+.144*sin(raise*PI);
        for(const part of r.sides) presentationReach(part,part.s*.193,y,z);
        stage.grip={r,y,z}
      }else{
        const facing=Math.sign(p.spot);
        r.trunk.rotation.x=(!p.row?.082:0)+.032*beat;
        r.head.rotation.y=-.09*facing*(1-hold);
        for(const part of r.sides){
          const raised=part.s===facing||p.leader||p.row;
          const spread=raised?(p.row?2.65:2.39):1.21;
          part.arm.rotation.set(-.073+beat*.15,0,part.s*(.26+cheer*(spread-.26+.137*beat)));
          part.fore.rotation.set(-.42-.34*cheer+.17*beat,0,part.s*(raised?.32:.055))
        }
      }
    }
  }
  return {motion,goalPose,groupCelebration,soleProbe,groundActor,pose,reachEuler,reachQuat,reachPoint,presentationReach,gesture}
})();
const {motion,groundActor,presentationReach,soleProbe,reachEuler,reachQuat,reachPoint}=plain;
Object.assign(SCG,{motion,goalPose,groupCelebration,soleProbe,groundActor,pose,stagePlayers,reachEuler,reachQuat,reachPoint,presentationReach,gesture});
})();
