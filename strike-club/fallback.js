/* STRIKE CLUB • lightweight Canvas match view for devices without WebGL.
   The simulation and input coordinates stay identical across renderers. */
(() => {
'use strict';
const {min,max,sin,cos,abs,PI,exp,hypot,sqrt}=Math,TAU=PI*2;
const clamp=(v,l,h)=>min(h,max(l,v)),mix=(x,y,t)=>x+(y-x)*t;
const ink='#071b31',line='#f5fff8',accent='#ccff34';
const cg=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')};
const rect=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const dot=(g,c,x,y,r,h=r)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,h,0,0,TAU);g.fill()};
const segment=(g,c,w,a,b)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()};
const shape=(g,c,...pts)=>{g.fillStyle=c;g.beginPath();g.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)g.lineTo(...pts[i]);g.closePath();g.fill()};
const title=(g,t,x,y,f,c)=>{g.font=f;g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(t,x,y)};
const arc=(g,x,y,r,a=0,b=TAU)=>{g.beginPath();g.arc(x,y,r,a,b);g.stroke()};
// The field is painted once at up to 28 pixels a metre with 10 m of ground at each end and 13 m on each side.
const PX=28,EX=10,EY=13;
function field(v,spec,scale=1,pitch=SCPitch.base){
  const {L,W,box,six,spot,circle}=pitch,BW=(L+2*EX)*PX,BH=(W+2*EY)*PX;
  const g=cg(BW*scale,BH*scale),main=spec.seats,bands=[1,.89].map(f=>'rgb('+spec.pitch.map(c=>Math.round(c*f)).join(',')+')');
  g.scale(scale,scale);
  let seed=37417;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  rect(g,'#203349',0,0,BW,BH);
  const kits=[main,main,main,'#c7d2da','#0f213f','#fc7e50','#334862','#f4e195'];
  const art=document.getElementById?.('stands');
  if(!art?.naturalWidth||!art.complete)for(let y=0;y<BH;y+=20)for(let x=0;x<BW;x+=16){
    if(x>170&&x<BW-170&&y>340&&y<BH-342)continue;
    if(x%320<22||y%220<4){rect(g,'#727b91',x,y,16,16);continue}
    const a=x+8+rand()*3,b=y+rand()*5;
    dot(g,kits[Math.floor(rand()*kits.length)],a,b+10,7.6,8.3);
    dot(g,rand()<.5?'#b07155':'#e8ad76',a,b+4,4.5);
    dot(g,'#341e20',a,b+2,4.5,2.7)
  }
  if(art?.complete&&art.naturalWidth>0){
    for(let y=0;y<BH;y+=256)for(let x=0;x<BW;x+=748){
     if(y>256&&y<BH-512&&x>160&&x+748<BW-160)continue;
     g.drawImage(art,x,y,748,256);
    }
    rect(g,v===1?'#0d154066':'#04133144',0,0,BW,BH);
  }
  g.translate(280,364);
  const PW=L*PX,PH=W*PX;
  rect(g,'#244654',-119,-121,PW+238,PH+240);
  const label=spec.label;
  for(let i=0;i<2;i++){
    g.save();if(i){g.translate(PW,PH);g.rotate(PI)}
    rect(g,ink,-112,-100,PW+224,44);
    const boards=2*Math.round((PW+224)/476),wide=(PW+224)/boards;
    for(let j=0;j<boards;j++){
      const x=-112+wide*j;
      rect(g,j%2?main:'#d9f93f',x,-100,wide,41);
      title(g,j%2?'STRIKE CLUB':label,x+wide/2,-78,'italic 900 24px Arial',j%2?line:ink)
    }
    g.save();g.translate(-77,PH/2);g.rotate(-PI/2);
    rect(g,main,-PH/2-60,-20,PH+120,40);
    for(let k=-2;k<3;k++)title(g,k%2?label:'STRIKE CLUB',k*232,0,'italic 900 23px Arial',line);
    g.restore();g.restore()
  }
  g.scale(PX,PX);
  rect(g,bands[1],-2,-2,L+4,W+4);
  const stripes=2*Math.round(L/10),band=L/stripes;
  for(let i=0;i<stripes;i++)rect(g,bands[i%2],i*band,0,band+.02,W);
  if(spec.grass==='rings'){
    g.strokeStyle='#defbe831';g.lineWidth=3.28;for(let r=2;r<hypot(L,W)/2+4;r+=6.4)arc(g,L/2,W/2,r)
  }
  if(spec.grass==='diagonal')for(let i=-W;i<L+14;i+=11)segment(g,'#ebffea29',4.32,[i,-1],[i+W*.77,W+1]);
  const rows=2*Math.round(W/7.6);
  for(let i=0;i<rows;i++)if(i%2)rect(g,spec.grass==='check'?'#faffed22':'#faffed08',0,i*W/rows,L,W/rows);
  if(spec.snow)rect(g,'#eaf7ff63',-2,-2,L+4,W+4);
  if(spec.night||spec.storm)rect(g,'#09052c32',-2,-2,L+4,W+4);
  for(let i=0;i<30000*scale;i++)rect(g,i%2?'#d3ffbe19':'#0734211a',rand()*(L+4)-2,rand()*(W+4)-2,.045+rand()*.095,.042);
  const grad=g.createLinearGradient(0,-1,0,W+4);
  grad.addColorStop(0,'#05234460');grad.addColorStop(.19,'#05234400');grad.addColorStop(.75,'#05234400');grad.addColorStop(1,'#04162935');
  rect(g,grad,-2,-2,L+4,W+4);
  g.lineWidth=.142;g.strokeStyle=line;g.strokeRect(0,0,L,W);
  segment(g,line,.142,[L/2,0],[L/2,W]);arc(g,L/2,W/2,circle);dot(g,line,L/2,W/2,.18);
  for(const x of [0,L]){
    g.save();g.translate(x,0);if(x)g.scale(-1,1);
    g.strokeRect(0,(W-box.w)/2,box.d,box.w);g.strokeRect(0,(W-six.w)/2,six.d,six.w);
    const a=Math.acos(clamp((box.d-spot)/circle,-1,1));arc(g,spot,W/2,circle,-a,a);dot(g,line,spot,W/2,.18);
    arc(g,0,0,pitch.corner||.85,0,PI/2);arc(g,0,W,pitch.corner||.85,-PI/2,0);
    g.restore()
  }
  return g.canvas
}
function keeperKit(team){return {primary:team?'#9156ff':'#cbf134',secondary:'#203252',shorts:'#151f35',pattern:'band'}}
function player(g,p,k,t,r,selected,venue) {
  const keep=p.role==='GK',a=p.angle||0,ux=cos(a),uy=sin(a),heading=ux>=0?1:-1;
  const solar=(p.bootStyle&&p.bootStyle!=='team'?p.bootStyle:k.bootStyle)==='solar';
  if(keep)k={...keeperKit(p.team),boots:k.boots,primary:k.keeper||keeperKit(p.team).primary};
  const speed=clamp(hypot(p.vx,p.vy)/5,0,1),run=sin(r.phase)*speed;
  const kx=sin(PI*(p.kick||0)),tackle=sin(PI*(p.tackle||0)),dive=p.dive||0;
  const sprint=run*.365,hop=p.jump||0,celebrate=min(1,4*(p.cheer||0));
  const skin=p.skin||'#d89163',hair=p.hair||'#29191a';
  const spin=p.celebrate&&p.celebration==='cyclone'&&p.cheer>0?1-p.cheer:0;
  const air=sin(PI*clamp((spin-.12)/.51,0,1)),bow=sin(PI*clamp((spin-.63)/.37,0,1));
  const rise=.025*speed+.044*sin(2*r.phase)*speed+(spin?air*.48:hop+max(0,sin(t*12))*.15*celebrate);
  if(selected){
    dot(g,'#caff3326',0,0,.77,.47);
    g.save();g.scale(1,.63);
    g.strokeStyle='#05202dcf';g.lineWidth=.21;arc(g,0,0,.81);
    g.strokeStyle=accent;g.lineWidth=.129;arc(g,0,0,.81);g.restore();
  }
  g.save();const unit=1.12*clamp((p.height||177)/177,.87,1.16);g.scale(unit*(p.build==='lean'?.92:p.build==='strong'?1.13:1),unit);g.translate(0,-rise+.4*abs(dive));
  if(spin){
    const turn=cos(clamp((spin-.12)/.51,0,1)*2*PI);
    g.translate(0,-.79);g.scale((turn<0?-1:1)*max(.29,abs(turn)),1);
    g.rotate(.55*bow*heading);g.translate(0,.79)
  }
  const action=sin(PI*(p.moveT||0));const tilt=(p.fall||0)*1.33+(p.slide||0)*.7+action*({bicycle:1.67,scissor:1.21,divingHeader:-1.35,header:-.32,cut:.26}[p.move]||0);
  if(tilt){g.translate(0,-.48);g.rotate(heading*tilt);g.translate(0,.64)}
  if(dive){g.translate(0,-.7);g.rotate(dive*1.25);g.translate(0,.7)}
  const side=l=>l*.13*(abs(uy)+.28),lean=.14*ux*speed;
  const bend=keep?.12:0;
  const h=-.79+bend;
  const far=heading;
  g.lineCap='round';g.lineJoin='round';
  for(const s of [far,-far]){
    const forward=s*sprint+(s===1?kx*.58:tackle*.48);
    const a=[side(s)*.77,h],b=[side(s)+(.085+forward*.65)*ux,h+.345+(.085+forward*.62)*uy*.6-.06*speed];
    const swing=forward*ux,step=forward*uy;
    const foot=[side(s)*1.12+swing,-.087+step*.55-max(0,-s*cos(r.phase))*.22*speed-(s===1?kx*.48:tackle*.27)];
    segment(g,skin,.142,a,b);segment(g,skin,.12,b,foot);
    segment(g,k.shorts,.226,a,[mix(a[0],b[0],.57),mix(a[1],b[1],.57)]);
    segment(g,k.socks||k.primary,.126,[mix(b[0],foot[0],.26),mix(b[1],foot[1],.26)],foot);
    segment(g,solar?'#ffce53':'#151829',.134,foot,[foot[0]+ux*.168,foot[1]+uy*.081]);
    segment(g,solar?(s>0?'#ff3652':'#06e6e5'):p.boots||k.boots||(p.num%2?'#fff5bf':'#ff7c3a'),.076,foot,[foot[0]+ux*.18,foot[1]+uy*.081-.02])
  }
  dot(g,k.shorts,0,h+.048,.222,.111);
  const shoulderY=h-.44,tw=.194+.091*abs(uy),arm=s=>{
    const width=s*(tw-.045),ext=abs(dive)+celebrate+(s===1?p.calling||0:0);
    const a=[lean+width,shoulderY+.097],b=[lean+width*1.49-s*run*.15*ux,shoulderY+.34-ext*.34-s*run*uy*.097];
    const hand=[lean+width*1.73+ux*(.09-s*run*.34),shoulderY+.56-ext*1.04-s*run*.112*uy-.11*speed];
    segment(g,keep?k.primary:skin,.104,a,b);segment(g,keep||k.sleeves==='long'||p.sleeves==='long'?k.primary:skin,.088,b,hand);
    if(p.wrist&&p.wrist!=='none')dot(g,p.wrist,mix(b[0],hand[0],.74),mix(b[1],hand[1],.74),.053);
    segment(g,k.primary,.158,a,[mix(a[0],b[0],.6),mix(a[1],b[1],.6)]);
    dot(g,keep?line:skin,...hand,keep?.105:.057)
  };
  arm(far);
  g.save();g.beginPath();
  g.moveTo(lean-tw,shoulderY+.045);g.quadraticCurveTo(lean,shoulderY-.08,lean+tw,shoulderY+.045);
  g.lineTo(tw*.8,h+.022);g.lineTo(-tw*.8,h+.022);g.closePath();g.clip();
  rect(g,k.primary,-.6,h-.59,1.2,.71);
  if(k.pattern==='stripes')for(let i=-1;i<=1;i++)segment(g,k.secondary,.072,[i*.18,h+.03],[lean+i*.21,h-.5]);
  if(k.pattern==='sash')segment(g,k.secondary,.124,[lean-tw,h-.46],[tw,h]);
  if(k.pattern==='halves')rect(g,k.secondary,lean*.6,h-.59,.7,.71);
  if(k.pattern==='band')rect(g,k.secondary,-.5,h-.341,1,.157);
  if(k.pattern==='hoops')for(let j=1;j<=3;j++)rect(g,k.secondary,-.52,h-.135*j,1,.071);
  if(k.pattern==='pinstripes')for(let j=-3;j<4;j++)segment(g,k.secondary,.02,[j*.087,h+.03],[lean+j*.087,h-.5]);
  if(k.pattern==='checks'||k.pattern==='geometry')for(let j=-3;j<4;j++)for(let i=1;i<=5;i++)if((i+j)%2)rect(g,k.secondary,j*.12,h-i*.114,.12,.114);
  if(k.pattern==='lightning'||k.pattern==='chevron'){segment(g,k.secondary,.09,[lean-tw,h-.36],[0,h-.15]);segment(g,k.secondary,.09,[0,h-.15],[lean+tw,h-.37])}
  if(k.pattern==='aurora'){
    for(const d of [-1,1]){
      segment(g,k.secondary,.051,[lean+d*tw,h-.45],[lean,h-.35]);
      shape(g,k.secondary,[d*tw,h-.273],[0,h],[d*tw,h+.02]);
      shape(g,'#7b4eff',[d*tw,h-.198],[d*.085,h+.03],[d*tw,h+.04])
    }
    shape(g,k.secondary,[-.1,h+.03],[0,h-.181],[.1,h+.03]);
    dot(g,'#ffce52',lean,h-.346,.035)
  }
  if(k.pattern==='gradient'){const l=g.createLinearGradient(0,h-.46,0,h+.02);l.addColorStop(0,k.primary);l.addColorStop(1,k.secondary);rect(g,l,-.5,h-.55,1,.62)}
  const grad=g.createLinearGradient(-tw,0,tw,0);grad.addColorStop(0,'#ffffff49');grad.addColorStop(.53,'#ffffff00');grad.addColorStop(1,'#06183866');
  rect(g,grad,-.6,h-.59,1.2,.71);
  if(k.logo?.width&&uy>.1)g.drawImage(k.logo,lean+.064,h-.422,.124,.124);
  if(abs(uy)>.44){
    g.save();g.translate(lean*.56,h-.205);g.scale(.01,.01);
    g.lineWidth=4;g.strokeStyle=ink;g.textAlign='center';g.textBaseline='middle';g.font='900 26px Arial';
    g.strokeText(String(p.num),0,0);title(g,String(p.num),0,0,'900 26px Arial',line);g.restore()
  }
  g.restore();
  arm(-far);
  const hx=lean+ux*.037,hy=shoulderY-.118;
  dot(g,skin,hx,hy,.139,.16);
  if(p.hairStyle!=='bald')dot(g,hair,hx-ux*.037,hy-.07+(uy<0?.05:0),.149,uy<-.35?.155:p.hairStyle==='buzz'?.059:.105);
  if(p.hairStyle==='bun')dot(g,hair,hx-ux*.146,hy-.18,.076);
  if(p.hairStyle==='curls')for(let i=-2;i<3;i++)dot(g,hair,hx+i*.064,hy-.129,.066);
  if(p.headband&&p.headband!=='none')segment(g,p.headband,.041,[hx-.132,hy-.056],[hx+.13,hy-.056]);
  if(uy>-.6)dot(g,'#37221c',hx+ux*.099,hy+.016,.015);
  g.restore();
  if(selected){
    const y=-2.23-rise+.039*sin(t*5);
    shape(g,ink,[-.38,y-.21],[.38,y-.21],[0,y+.25]);
    shape(g,accent,[-.282,y-.181],[.282,y-.181],[0,y+.167])
  }
}
class FlatPitch {
  constructor(canvas,{kits,venue=0,quality='auto',weather='clear',timeOfDay='auto',stadium={},arcade='classic',ballColor='#ffffff',pitch}={}){
    this.canvas=canvas;this.pitch=pitch?.L?pitch:SCPitch.base;this.quake=0;this.rects=[];this.g=canvas.getContext('2d',{alpha:false});
    this.kits=kits;this.venue=venue;this.quality=quality;this.wide=false;
    this.ballColor=ballColor;this.spec=window.strikeGround?.(venue,weather,timeOfDay,arcade,stadium)||{pitch:[58,133,66],seats:'#215693',label:'STRIKE CLUB',mood:0};
    this.adapt=1;this.timing=[];// Bigger fields use fewer pixels a metre, so an 11-a-side pitch costs no more memory than a small one.
    this.paper=(['auto','low','2d'].includes(quality)?.75:1)*min(1,2240/((this.pitch.L+2*EX)*PX));this.field=field(this.spec.mood,this.spec,this.paper,this.pitch);this.setCameraMode();this.time=0;this.ballTurn=0;this.follow=null;this.data=[];
    this.resize()
  }
  setCameraMode(mode='normal',progress=0,zoom=1){this.mode=mode;this.progress=progress;this.factor=clamp(zoom,.7,1.72)}
  resize(){
    this.w=max(1,this.canvas.clientWidth);this.h=max(1,this.canvas.clientHeight);
    this.dpr=min(window.devicePixelRatio||1,this.quality==='low'?1.15:1.66,sqrt((this.quality==="high"?2150000:1400000)/(this.w*this.h)))*this.adapt;
    const w=Math.round(this.w*this.dpr),h=Math.round(this.h*this.dpr);
    if(this.canvas.width!==w||this.canvas.height!==h){this.canvas.width=w;this.canvas.height=h}
  }
  project(x,y,z=0){
    const f=this.follow||{x:this.pitch.cx,y:this.pitch.cy};
    return {x:this.w*.5+(x-f.x)*this.zoom+(this.jolt?.x||0),y:this.h*.512+((y-f.y)*.63-z*.872)*this.zoom+(this.jolt?.y||0)}
  }
  // Screen areas under the controls. The follow point moves so the ball stays clear of them.
  setHud(rects=[]){this.rects=rects.filter(r=>r.y>this.h*.4&&r.id!=='player')}
  shake(amount=.3){this.quake=max(this.quake,clamp(amount,0,1))}
  clearOf(ball,x,y){
    // Where would the ball land with this follow point? Lift it above any control it would hide behind.
    const z=this.zoom;if(!z||!this.rects.length)return 0;
    const sx=this.w*.5+(ball.x-x)*z,sy=this.h*.512+(ball.y-y)*.63*z;
    let push=0;for(const r of this.rects)if(sx>r.x-16&&sx<r.x+r.w+16&&sy>r.y-14)push=max(push,sy-(r.y-14));
    return min(push,this.h*.2)/(.63*z)
  }
  render(m,dt=.016){
    const {L,W,cx:CX,cy:CY}=this.pitch,g=this.g,b=m.ball||m.selected||{x:CX,y:CY},p=m.selected||b,v=this.spec.mood;
    const stage=window.strikeStage?.(m,this.mode,this.progress),players=stage?.people||m.players;
    if(dt>0&&this.quality!=='high'&&this.mode==='normal'&&this.adapt>.57){
      this.timing.push(dt);
      if(this.timing.length>=12){
        const slow=this.timing.filter(t=>t>.055).length;
        if(slow>=10){this.adapt=max(.57,this.adapt*.77);this.resize()}
        this.timing.length=0
      }
    }
    dt=min(.1,max(0,dt));this.time+=dt;
    const dx=p.x-b.x,dy=p.y-b.y,s=min(.49,.125+hypot(dx,dy)*.021);
    let span=max((this.wide?49:38)*clamp(sqrt(this.w/this.h/1.32),.67,1.08),(this.wide?31:22)*this.w/this.h,abs(dx)*1.23+5,abs(dy)*.9*this.w/this.h+8);
    span=max(span/this.factor,abs(dx)*1.27+6,abs(dy)*this.w/this.h*.91+7);
    const zBound=min(15,span*.31*this.h/this.w/.63),xBound=min(20,span*.32);
    let x=clamp(b.x+dx*s+(b.vx||0)*.115,xBound,L-xBound),y=clamp(b.y+dy*s+(b.vy||0)*.11,zBound,W-zBound);
    if(this.mode==='normal')y+=this.clearOf(b,x,y);
    if(m.selected2){
      const p2=m.selected2,dx=max(p.x,p2.x,b.x)-min(p.x,p2.x,b.x),dy=max(p.y,p2.y,b.y)-min(p.y,p2.y,b.y);
      span=max(span,dx*1.29+6,dy*.99*this.w/this.h+9);
      x=min(p.x,p2.x,b.x)+dx*.5;y=min(p.y,p2.y,b.y)+dy*.5
    }
    if(this.mode==='flyover'){span=L+5-this.progress*16;x=CX-9+this.progress*9;y=CY-4+this.progress*4}
    if(stage){
      const {act,q,size}=stage;
      x=act==='warmup'?CX-4-3*q:CX;
      y=act==='coin'?CY-1.3:act==='handshake'||act==='warmup'?CY-8.2:act==='victory'?CY-1.84:-3.25+4.3*q;
      span=act==='victory'?max(8,size*.89):act==='coin'?6:act==='handshake'?8.72:act==='warmup'?13:8
    }
    const tight={goal:19,sideline:24,follow:14,replaySide:15,replayNet:12,replayHigh:30}[this.mode];
    if(tight){
      // Replays start on the shooter and drift to the goal. Portrait screens need a wider view for the same action.
      span=tight/this.factor*clamp(1.3/(this.w/this.h),.8,1.5);x=b.x;y=b.y-(b.z||0)*.6;
      if(this.mode==='replayNet'){x=mix(b.x,b.x>CX?L:0,.55);y=mix(b.y,CY,.4)}
    }
    if(!this.follow||!dt||hypot(this.follow.x-x,this.follow.y-y)>20)this.follow={x,y,span};
    const a=1-exp(-6.2*dt),f=this.follow;
    f.x=mix(f.x,x,a);f.y=mix(f.y,y,a);f.span=mix(f.span,span,a*.77);this.zoom=this.w/f.span;
    this.quake=max(0,this.quake-dt*2.4);
    const kick=this.quake*this.quake*min(this.w,this.h)*.016;this.jolt=kick>.05?{x:sin(this.time*71)*kick,y:cos(this.time*83)*kick}:null;
    const z=this.zoom,d=this.dpr,origin=this.project(0,0),FW=this.field.width,fanH0=252*this.paper;
    g.setTransform(d,0,0,d,0,0);
    rect(g,'#102032',0,0,this.w,this.h);
    const x0=origin.x-EX*z,y0=origin.y-EY*.63*z,fh=z*(W+2*EY)*.63,fw=z*(L+2*EX);
    const fanH=9*z*.63;
    for(let y=y0-fanH;y>-fanH;y-=fanH)g.drawImage(this.field,0,0,FW,fanH0,x0,y,fw,fanH+.5);
    for(let y=y0+fh;y<this.h;y+=fanH)g.drawImage(this.field,0,0,FW,fanH0,x0,y-.25,fw,fanH+.5);
    // Clip the source as well as the destination on mobile Canvas implementations.
    const l=max(0,x0),t0=max(0,y0),r0=min(this.w,x0+fw),b0=min(this.h,y0+fh);
    if(r0>l&&b0>t0){
      const tw=this.field.width/fw,th=this.field.height/fh;
      g.drawImage(this.field,(l-x0)*tw,(t0-y0)*th,(r0-l)*tw,(b0-t0)*th,l,t0,r0-l,b0-t0)
    }
    const inView=(x,y)=>x>-z*2&&x<this.w+2*z&&y>-z*3&&y<this.h+3*z;
    const items=[];
    const local=(x,y,h=0)=>{const pt=this.project(x,y,h);g.setTransform(d*z,0,0,d*z,d*pt.x,d*pt.y)};
    for(const x of [0,L]){
      const gx=origin.x+x*z;
      if(gx< -3*z||gx>this.w+3*z)continue;
      local(x,CY-(m.goalWidth||8)*.5);
      g.save();g.scale(x?1:-1,1);
      const hit=m.net&&m.net.team===(x===0?0:1)?m.net.force:0;
      const d=(m.goalWidth||8)*.63,H=(m.goalHeight||2.6)*.872,W=1.85+.28*(hit||0)*sin(22*this.time);
      shape(g,'#d6e8fa32',[0,-H],[.87,-H],[W,0],[W,d],[0,d]);
      for(let j=0;j<=30;j++){
        const t=j*d/30;
        segment(g,'#f2fbff8c',.022,[0,t-H],[.87,t-H]);
        segment(g,'#f2fbff8c',.022,[.87,t-H],[W,t]);
      }
      for(let j=0;j<=12;j++){
        const a=j/12,z=.87+(W-.87)*a;
        segment(g,'#f7fcff90',.024,[z,-H+H*a],[z,d-H+H*a])
      }
      segment(g,line,.137,[0,0],[0,-H]);segment(g,line,.146,[0,-H],[0,d-H]);
      segment(g,line,.133,[0,d-H],[0,d]);segment(g,line,.095,[W,0],[W,d]);
      g.restore();
      for(const y of [0,W]){local(x,y);segment(g,line,.052,[0,0],[0,-1.27]);shape(g,'#ff543b',[0,-1.27],[.58,-1.18],[0,-.89])}
    }
    for(const a of m.obstacles||[]){
      local(a.x,a.y);dot(g,ink,0,0,a.radius,a.radius*.55);rect(g,'#e69028',-a.radius,-.9,2*a.radius,.95);
      rect(g,line,-a.radius,-.6,2*a.radius,.179);dot(g,ink,0,-.91,a.radius,a.radius*.53)
    }
    for(let j=0;j<players.length;j++){
      const u=players[j];if(u.out)continue;
      const pos=this.project(u.x,u.y);
      const r=this.data[j]||(this.data[j]={phase:j*.762});
      r.phase+=dt*min(12,hypot(u.vx,u.vy)*2.24);
      if(Number.isFinite(u.stride))r.phase=u.stride;
      if(stage?.act==='victory')u.cheer=1;
      if(!inView(pos.x,pos.y))continue;
      local(u.x,u.y);
      const dist=[1,.56,1.65][v];
      g.save();g.rotate(.355);dot(g,'#041d3366',.63*dist,0,.98*dist,.216);dot(g,'#04152865',0,0,.41,.16);g.restore();
      items.push({y:u.y,draw:()=>{local(u.x,u.y);player(g,u,this.kits[u.team],this.time,r,u===m.selected&&!this.hideSelection&&this.mode==='normal',v)}})
    }
    if(!stage)for(const b of [m.ball,...(m.extraBalls||[])])if(b){
      const ratio=clamp((b.radius||.11)/.11,.56,2.3);
      this.ballTurn+=dt*((b.vx||0)+(b.vy||0)*.49)*4.7;
      local(b.x,b.y);dot(g,'#08183487',.06,0,.258*ratio,.14*ratio);
      items.push({y:b.y+.31+(b.z||0),draw:()=>{
        local(b.x,b.y,max(.19*ratio,b.z||0));
        g.save();g.globalAlpha=b.opacity??1;g.scale(ratio,ratio);g.rotate(this.ballTurn);dot(g,ink,0,0,.224);dot(g,this.ballColor,0,0,.198);dot(g,ink,0,0,.065);
        for(let j=0;j<5;j++){const a=TAU*j/5;dot(g,ink,.175*cos(a),.175*sin(a),.043)}g.restore()
      }})
    }
    items.sort((a,b)=>a.y-b.y);for(const entry of items)entry.draw();
    g.setTransform(d,0,0,d,0,0);
    if(this.spec.mist)rect(g,'#c7ddeb42',0,0,this.w,this.h);
    if(this.spec.snow||this.spec.wet)for(let j=0;j<184;j++){
      const x=(this.time*34+j*113.8)%this.w,y=(this.time*(this.spec.snow?74:591)+j*67.4)%this.h;
      if(this.spec.snow)dot(g,'#ffffffec',x,y,1.76);
      else segment(g,'#c7dff989',1.36,[x,y],[x+2.51,y+9.27])
    }
  }
  dispose(){if(!this.field)return;this.data.length=0;this.field.width=this.field.height=1;this.field=null}
}
window.FlatPitch=FlatPitch;
})();
