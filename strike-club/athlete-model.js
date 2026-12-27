/* STRIKE CLUB 5 • player mesh, kit, face and ball */
(() => {
'use strict';
if(!window.THREE)return;
const SCG=window.SCG;
const {T,sin,cos,PI,abs,sqrt,min,max,exp,pow,TAU,clamp,ramp,seedRandom,col,V,offwhite,isLight,double,paint,fill,path,text,mesh,panel,basic,Batch,unit,smooth,pulse}=SCG;
// Joint offsets in metres, each from its parent. All bones rest unrotated: Y up, facing +Z,
// arms hanging straight down, palms toward the thighs. Side is s = -1 or +1 (mirror x). Animation reads this table too.
// Bend signs: fore.rotation.x<0 and shin.rotation.x>0 flex. fing.rotation.z=-s*curl closes the hand (0 relaxed, about
// 1.3 a fist, the finger tips and thumb follow by themselves). toe.rotation.x<0 bends the toes up.
// eyes.scale.y 1 open to 0 shut. lip.scale.y 1 closed to 2 open, lip.scale.x and lip.rotation.z shape a smile.
const RIG={root:[0,0,0],body:[0,0,0],hip:[0,0,0],trunk:[0,0,0],chest:[0,.2,0],neck:[0,.296,-.014],head:[0,.1,.029],
 clav:[.022,.245,.012],arm:[.166,-.022,-.006],fore:[0,-.282,0],hand:[0,-.258,0],fing:[0,-.092,0],
 thigh:[.094,-.016,0],shin:[0,-.416,0],foot:[0,-.416,0],toe:[0,-.072,.12],eyes:[0,.056,0],lip:[0,-.013,0],sole:.101,pelvis:.93};
// Joints of the built-in stand-in below, used only when the athlete files are missing.
const PLAIN={chest:[0,.2,0],neck:[0,.262,-.008],head:[0,.065,.038],clav:[.022,.215,.012],arm:[.171,-.022,-.01],thigh:.084};
const shoulderAt=(s,R=RIG)=>({x:s*(R.clav[0]+R.arm[0]),y:R.chest[1]+R.clav[1]+R.arm[1],z:R.chest[2]+R.clav[2]+R.arm[2]});
function kitTexture(p,k,low){
  const primary=k.primary,accent=k.secondary,trim=k.trim||accent;
  const print=isLight(primary)?'#111b30':'#faffff';
  return paint(512,256,(g,w,h)=>{
    fill(g,'#ffffff',0,0,w,h);faceAtlas(g,p);g.scale(.72,1);fill(g,primary,0,0,w,236);
    if(k.pattern==='stripes'||k.pattern==='pinstripes'){
      const step=k.pattern==='stripes'?64:32;
      for(let i=0;i<w;i+=step)fill(g,accent,i+step*.25,0,step===64?33:4,236)
    }else if(k.pattern==='sash'){
      path(g,accent,[0,15,0,84,228,218,256,218,256,167]);path(g,accent,[512,15,512,84,284,218,256,218,256,167])
    }else if(k.pattern==='band')fill(g,accent,0,64,w,60);
    else if(k.pattern==='halves'){fill(g,accent,0,0,128,236);fill(g,accent,384,0,128,236)}
    else if(k.pattern==='hoops'){for(let j=24;j<236;j+=62)fill(g,accent,0,j,w,31)}
    else if(k.pattern==='checks'){for(let j=0;j<7;j++)for(let i=0;i<14;i++)if((i+j)%2)fill(g,accent,-8+i*38,j*33,38,33)}
    else if(k.pattern==='chevron'){for(let i=0;i<2;i++)path(g,accent,[256*i,13,256*i+128,91,256*i+256,13],42)}
    else if(k.pattern==='gradient'){
      const dye=g.createLinearGradient(0,19,0,210);dye.addColorStop(0,primary);dye.addColorStop(1,accent);fill(g,dye,0,0,w,236)
    }else if(k.pattern==='lightning'){
      for(let x=0;x<512;x+=256)path(g,accent,[x+166,0,x+213,0,x+142,103,x+202,92,x+59,226,x+122,123,x+65,136])
    }else if(k.pattern==='aurora'){
      for(const x of [0,256]){
        g.save();g.translate(x,0);
        path(g,accent,[0,5,128,54,256,5,256,35,128,68,0,35]);
        path(g,accent,[0,236,24,111,74,187,128,142,182,187,232,111,256,236]);
        const glow=g.createLinearGradient(0,144,0,232);
        glow.addColorStop(0,'#9851ff');glow.addColorStop(1,'#4626bb');
        path(g,glow,[0,236,24,136,92,235,128,163,164,235,232,136,256,236]);
        for(const side of [-1,1]){
          const px=128+side*98;
          path(g,'#ffce52',[px,155,px-side*29,191,px-side*19,221,px-side*21,192])
        }
        path(g,'#ffce52',[124,57,128,43,132,57,146,61,132,65,128,79,124,65,110,61]);
        for(let n=0;n<24;n++){
          const u=n*71%192+32,v=n*41%117+53;
          fill(g,'#ffffffb0',u,v,n%3+1,n%3+1)
        }
        g.restore()
      }
    }else if(k.pattern==='geometry'){
      for(let j=0;j<7;j++)for(let i=0;i<15;i++)if((i+2*j)%4!==2){
        const x=i*35,y=j*34;path(g,accent,[x,y,x+34,y,x+34,y+33])
      }
    }
    const weave=g.createLinearGradient(0,0,0,235);
    weave.addColorStop(0,'#ffffff40');weave.addColorStop(.34,'#ffffff00');
    weave.addColorStop(.9,'#00102025');weave.addColorStop(1,'#00102058');fill(g,weave,0,0,w,235);
    for(let x=0;x<w;x+=5)fill(g,'#0000000b',x,0,1,235);
    for(let y=0;y<230;y+=4)fill(g,'#ffffff0d',0,y,w,1);
    for(let x=0;x<512;x+=256){
      if(k.collar==='v')path(g,trim,[x+77,0,x+128,53,x+179,0],10);
      else {g.strokeStyle=trim;g.lineWidth=9;g.beginPath();g.ellipse(x+128,-2,46,32,0,0,PI);g.stroke()}
      if(k.collar==='polo'){
        path(g,trim,[x+50,0,x+90,0,x+126,32,x+80,44]);path(g,trim,[x+206,0,x+166,0,x+130,32,x+176,44])
      }
      fill(g,trim,x+7,0,22,230);fill(g,trim,x+227,0,22,230);
      for(const side of [1,-1]){
        const u=x+(side===1?25:231);
        for(let y=136;y<224;y+=25){
          path(g,'#09153130',[u,y,u+side*78,y+9,u+side*12,y+10]);
          path(g,'#ffffff30',[u,y+12,u+side*83,y+10,u+side*18,y+17])
        }
      }
    }
    if(k.pattern!=='solid')fill(g,primary,307,43,154,156);
    const name=(p.name||'').split(' ').pop().toUpperCase(),n=p.role==='OFF'?'':String(p.num||1);
    text(g,name,384,63,'bold 25px Arial',print,'center',144);
    text(g,n,384,137,'900 137px Arial',print,'center',138);
    g.lineWidth=7;g.strokeStyle=primary;g.font='900 62px Arial';g.strokeText(n,128,127);
    text(g,n,128,127,'900 62px Arial',print);
    if(k.logo?.width&&k.logo?.height)g.drawImage(k.logo,145,42,56,56);
    else{
      path(g,print,[151,48,189,48,187,76,170,88,153,76]);
      path(g,accent,[157,53,183,53,181,72,170,81,159,72]);
      if(k.badge)text(g,String(k.badge).slice(0,1).toUpperCase(),170,65,'900 19px Arial',print)
    }
    path(g,print,[76,57,98,57,88,68,71,68]);
  },false,low?.5:1);
}
function makerKit(p,k){
  if(p.role!=='GK')return k;
  const primary=k.keeper||(p.team?'#9156ff':'#cbf134');
  return {...k,primary,secondary:'#18303a',shorts:'#132230',socks:primary,pattern:'band'}
}
function agedCloth(r,p,t,m){
  if(r.uniforms)return wearCloth(r,p,t,m);
  const mat=r.object.material,energy=unit(p.tired||0);
  mat.shininess=19+energy*21;
  mat.specular?.setScalar(.015+energy*.085);
  const wet=m&&['rain','storm'].includes(m.weather),wear=!!(m?.phase==='play'&&((p.slide||0)>.35||(p.fall||0)>.23));
  if(wear&&!r.dirty&&r.stains<3){
    const rng=seedRandom(113+r.stains*611+(Number(p.id)||0)),g=mat.map.image.getContext('2d');
    const x=48+rng()*120;
    for(let j=0;j<37;j++){
      const u=x+rng()*49,v=139+rng()*71;
      g.beginPath();g.ellipse(u,v,1+rng()*4,1+rng()*12,-.38,0,TAU);
      g.fillStyle=wet?'#5d331d50':'#4c5f263c';g.fill()
    }
    r.stains++;mat.map.needsUpdate=true
  }
  r.dirty=wear;
  if((r.clothTick||-1)>t||!r.fold?.length)return;
  r.clothTick=t+.078;
  const attrib=r.object.geometry.attributes.position;
  for(let i=0;i<r.fold.length;i+=3){
    const a=r.fold[i],x=r.fold[i+1],z=r.fold[i+2];
    const pulse=1+sin(t*(4+r.speed)+x*22+z*13)*(.019+r.speed*.0026);
    attrib.array[a]=x*pulse;attrib.array[a+2]=z*pulse
  }
  attrib.clearUpdateRanges?.();attrib.addUpdateRange?.(r.fold[0],r.fold.length);
  attrib.needsUpdate=true
}
// All player surfaces use one texture and one draw. The right hand strip is
// a portrait atlas. Its shading follows the player's facial proportions and
// a separate eye patch is stretched by an eyelid bone.
function faceAtlas(g,p){
  const rng=seedRandom(6137+Number(p.id||0)*47),hair=p.hair||'#35201a',skin=p.skin||'#ba7450';
  g.save();g.beginPath();g.rect(376,0,136,194);g.clip();fill(g,skin,376,0,136,194);
  g.translate(444,185);g.scale(.71,-.71);
  function wash(x,y,w,h,c){
    g.save();g.translate(x,y);g.scale(w,h);const grad=g.createRadialGradient(0,0,0,0,0,1);
    grad.addColorStop(0,c);grad.addColorStop(1,c.slice(0,7)+'00');
    fill(g,grad,-1,-1,2,2);g.restore()
  }
  wash(0,158,77,114,'#ffedc53d');wash(0,0,60,23,'#461f1e44');
  const slope=5*rng(),height=140+rng()*4;
  for(const s of [-1,1]){
    g.save();g.scale(s,1);
    wash(34,125,28,20,'#41110d8c');wash(32,114,20,10,'#36151950');
    wash(46,93,31,26,'#d3543f30');wash(41,103,20,13,'#fff6dd45');
    wash(12,104,11,23,'#53312562');wash(10,83,9,4,'#55231bb9');
    wash(65,65,26,29,'#6e35313e');
    path(g,'#3b22164d',[14,120,30,126,50,123],2);
    g.globalAlpha=.9;
    path(g,hair,[11,height-1,22,height+3,42,height+5+slope,54,height+slope,61,height-5+slope,45,height-.4+slope,19,height-5]);
    for(let j=0;j<37;j++){
      const x=rng()*39,y=height+sin(x*.053)*slope+rng()*4-4;
      path(g,'#1a110faa',[13+x,y-1,16+x,y+4-5*x/39],.97)
    }
    g.globalAlpha=1;
    if(p.beard){
      const tint=col(hair).lerp(col(skin),.18);
      g.globalAlpha=.84;
      const c='#'+tint.getHexString();
      path(g,c,[0,32,22,32,34,47,52,51,64,62,74,86,84,101,99,-12,0,-12]);
      path(g,c,[1,69,13,68,26,64,33,54,19,60,3,62]);
      for(let j=0;j<320;j++){
        const x=rng()*88,y=rng()*(34+x*x*.006);
        path(g,hair,[x,y,x-1-rng()*3,y-5],1.19)
      }
    }
    g.restore()
  }
  wash(0,80,18,5,'#310e1189');wash(0,94,6,11,'#fff7df63');
  wash(0,45,27,7,'#91262249');wash(0,36,20,6,'#3518115c');
  for(let j=0;j<290;j++){
    const x=rng()*130-65,y=68+rng()*96;
    fill(g,rng()>.5?'#fff5dd30':'#2a150f15',x,y,.65,.85)
  }
  g.restore();
  g.save();g.translate(444,222);
  const iris=['#523c26','#435866','#513728','#26473c','#241814'][abs(Number(p.id)||0)%5];
  const sclera=g.createLinearGradient(0,-17,0,18);
  sclera.addColorStop(0,'#271517');sclera.addColorStop(.31,'#a89787');sclera.addColorStop(.69,'#ebe3d5');sclera.addColorStop(1,'#8c6658');
  fill(g,sclera,-68,-24,136,49);
  const irisFill=g.createRadialGradient(1,9,1,0,-1,24);
  irisFill.addColorStop(0,iris);irisFill.addColorStop(.72,iris);irisFill.addColorStop(.87,'#161518');irisFill.addColorStop(1,'#161518');
  for(const [x,y,r,c] of [[0,-1,22,irisFill],[0,-1,11,'#08090b'],[-6,-6,4,'#fffbee'],[5,-5,2,'#a8ccdf']]){
    g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=c;g.fill()
  }
  g.restore()
}
function makeFace(shape,bone,head,p,skin,hair,rng,low){
  const base=shape.bone,faceId=abs(Number(p.id)||0);
  const white=col('#ffffff'),flushed=col(skin).multiply(col('#ffcab2')),rim=col(skin).multiplyScalar(.57);
  const jaw=.88+rng()*.19,cheek=.96+rng()*.065,nose=.91+rng()*.23;
  // Each horizontal section describes half-width, front plane, nape, nose
  // projection and the inset of the eye sockets. Coordinates are millimetres.
  const sections=[
    [-3,22,80,39,0],[5,39*jaw,90,10,0],[19,53*jaw,95,-18,0],
    [36,64*jaw,95,-40,0],[49,68*jaw,98,-53,0],[61,72*jaw,96,-65,0],
    [78,76*cheek,96,-82,0],[84,78*cheek,96,-88,12],
    [91,79*cheek,95,-91,21],[100,80*cheek,94,-94,18],
    [110,81*cheek,92,-99,13,1],[117,81,91,-103,10,3],
    [124,81,91,-106,8,3.8],[131,81,93,-108,5,2],
    [142,81,96,-110,1],[152,81,96,-111,0],[170,80,94,-110,0],
    [187,79,89,-108,0],[204,74,78,-99,0],[220,62,60,-86,0],
    [232,45,38,-69,0],[240,25,17,-46,0],[243,0,-14,-14,0]
  ];
  const cols=low?[0,.122,.29,.47,.68,.88,1]:[0,.105,.208,.31,.437,.62,.79,.935,1];
  const front=cols.slice(1).reverse().map(x=>-x).concat(cols),rear=low?6:8;
  const n=front.length+rear-1;
  function contour(row,x){
    const [y,w,z,b,depth,inset=0]=row;
    const s=min(1,abs(x)/w||0),q=1-s*s;
    const bulb=depth?nose*depth*exp(-pow(abs(x)/(y===84||y===91?12:9),2)):0;
    return .5*(z+b)+.5*(z-b)*sqrt(q)*(1+.334*s*s)+bulb-inset*exp(-(((abs(x)-33)/17)**2))
  }
  function surface(x,y){
    let j=1;while(j<sections.length-1&&sections[j][0]<y)j++;
    const a=sections[j-1],b=sections[j];
    return ramp(contour(a,x),contour(b,x),(y-a[0])/(b[0]-a[0]))
  }
  let layer=0;
  for(const row of sections){
    const [y,w,z,b]=row;
    if([5,110,152].includes(y)||low&&[49,84,131,232].includes(y))continue;
    const tint=white.clone().multiplyScalar(y<=5?.79:1);
    for(let k=0;k<n;k++){
      const a=(k-front.length+1)*PI/rear;
      const x=k<front.length?w*front[k]:w*cos(a);
      const depth=k<front.length?contour(row,x):.5*(z+b)-.5*(z-b)*sin(a);
      const projected=k<front.length?x:(x>0?83:-83);
      const i=shape.vert(x*.001,y*.001,depth*.001,tint,(444+projected*.71)/512,1-(185-y*.71)/256);
      if(layer){const u=k?i-1:i+n-1;shape.indices.push(u-n,i-n,i,u-n,i,u)}
    }
    layer++
  }
  for(const s of [-1,1]){
    shape.form([[.082,.006,.009,.003,s*.076,.73],[.092,.009,.013,.003,s*.081],[.12,.012,.016,.003,s*.083],[.139,.007,.011,0,s*.082],[.142,.001,.003,0,s*.081]],skin,low?5:7);
    if(!low)shape.orb(s*.092,.112,.007,.003,.017,.008,flushed,4);
  }
  const lip=bone(head,0,.05,0);
  const upper=col(skin).multiply(col('#aa7872')),lower=col(skin).multiply(col('#f69c96')),inside=col(skin).multiply(col('#5e3525'));
  for(let j=-5;j<=5;j++){
    const u=j/5,x=u*25,bend=1-u*u,z=(surface(x,50)+.81)*.001,dy=.0011*cos(u*PI*2);
    const y=.0028*u*u;
    for(const [i,delta,tint] of [[0,-.0052,lower],[1,-.00067,inside],[2,.00065,inside],[3,.0047-dy,upper]]){
      const a=shape.vert(x*.001,y+bend*delta,z+bend*.001,tint);
      if(i&&j>-5)shape.indices.push(a-5,a-1,a,a-5,a,a-4)
    }
  }
  const eyes=bone(head,0,.122,0);
  for(const s of [-1,1]){
    for(let j=-5;j<=5;j++){
      const u=j/5,x=s*33+u*15.7,f=1-u*u,h=4.67*f;
      const mid=.53*s*u+.18;
      for(const [i,offset,light] of [[0,-.9,rim],[1,-.68,white],[2,1,white],[3,1.35,col('#291d18')]]){
        const y=mid+h*offset,z=max(surface(x,122),surface(x,122+y))+1.35+f*.39;
        const a=shape.vert(x*.001,y*.001,z*.001,light,(444+56*u)/512,1-(222-3*y)/256);
        if(i&&j>-5)shape.indices.push(a-5,a-1,a,a-5,a,a-4)
      }
    }
  }
  shape.bone=base;
  const cuts=['crop','buzz','waves','curls','bun','fade','mohawk','braids','sweep'];
  const style=typeof p.hairStyle==='number'?cuts[p.hairStyle%cuts.length]:(p.hairStyle||cuts[(faceId*11+3)%cuts.length]);
  if(style!=='bald'){
    const thin=['buzz','fade','mohawk'].includes(style),long=['sweep','waves','curls'].includes(style);
    const h=col(hair),shadow=h.clone().multiplyScalar(.65),crest=style==='mohawk';
    const sides=low?20:36,rings=low?6:9;
    const headAt=(x,y)=>{let j=1;while(j<sections.length-1&&sections[j][0]<y)j++;const a=sections[j-1],b=sections[j];return ramp(a[x],b[x],unit((y-a[0])/(b[0]-a[0])))};
    for(let j=0;j<=rings;j++)for(let k=0;k<sides;k++){
      const a=TAU*k/sides,t=j/rings,dx=sin(a),dz=cos(a);
      const line=dz>.59?184+13*dx*dx-4*cos(5*a):dz>.26?134+87*(dz-.26):82+59*(dz+.67);
      const y=line+(243-line)*sin(t*PI*.5),w=headAt(1,y),frontZ=headAt(2,y),backZ=headAt(3,y);
      const strand=sin(a*14+t*3)*.5+.5;
      const curl=style==='waves'?4*sin(a*6+t*9):0;
      const lift=(long?25:style==='crop'?14:style==='fade'?9:crest?5:3)+curl;
      const bulk=j===0?-2:(thin?3:6)+(long?11:4)*sin(t*PI*.86)*(.6+.4*dz)+strand*2;
      const end=1-t**5;
      const capY=y+t*(lift+3*strand*end)+(style==='sweep'?12*dx*dz*end:0)+end*(rng()-.5)*2;
      const x=dx*(w+bulk*end)+(style==='sweep'?t*t*11:0);
      const z=dz>0?contour([y,w,frontZ,backZ,0],dx*w)+dz*end*(bulk+(j===0?-2:3)):.5*(frontZ+backZ)+dz*(.5*(frontZ-backZ)+bulk*end);
      const tone=h.clone().multiplyScalar(.62+.41*strand+.32*t+rng()*.2);
      if(thin)tone.lerp(col(skin),pow(1-t,3)*.52);
      const v=shape.vert(x*.001,capY*.001,z*.001,tone);
      if(j){const prev=k?v-1:v+sides-1;shape.indices.push(prev-sides,v-sides,v,prev-sides,v,prev)}
    }
    if(style==='curls'||style==='waves'||style==='sweep'||style==='crop'){
      const count=style==='curls'?(low?9:18):low?5:9;
      for(let j=0;j<count;j++){
        const t=(j+.5+.18*(rng()-.5))/count,a=t*PI*2,curled=style==='curls';
        const x=curled?.073*sin(a):.144*(t-.5);
        const y=curled?.206+.019*rng():.208+sqrt(1-(t*2-1)**2)*(long?.017:.008);
        const z=curled?.08*cos(a):.074-.34*abs(x);
        const hue=h.clone().multiplyScalar(.63+rng()*.53);
        if(curled)shape.orb(x,y,z,.027,.028+.01*rng(),.026,hue,low?4:5);
        else {
          const s=style==='sweep'?.41+.79*rng():.34*sin(t*10);
          const depth=(long?.031:.022)*(.83+rng()*.34);
          shape.form([[y-depth*.87,.005,.009,z+.009,x-.008*s,.63],[y-depth*.41,.017,.018,z+.014,x-.005*s],[y+depth*.35,.022,.032,z,x+.009*s,1.21],[y+depth*.86,.018,.026,z-.018,x+.019*s],[y+depth*1.15,.002,.005,z-.037,x+.026*s,.68]],hue,low?4:6)
        }
      }
    }
    if(style==='bun'){
      shape.orb(0,.213,-.105,.059,.051,.06,shadow,8);
      shape.orb(0,.237,-.109,.052,.046,.053,hair,7)
    }
    if(crest)for(let j=0;j<7;j++){
      const a=j*.39-.17;shape.orb(0,.194+sin(a)*.067,.082*cos(a),.027,.044,.034,hair,5)
    }
    if(style==='braids')for(let j=-3;j<=3;j++){
      const x=j*.02,side=abs(j)*.008,drape=.03+.044*rng();
      shape.strut(x,.188,.084-side,x,.251-side,-.021,.011,hair,5);
      shape.strut(x,.251-side,-.021,x,.181,-.111+side,.012,hair,5);
      shape.strut(x,.181,-.111+side,x*1.08,.05-drape,-.102+side,.011,shadow,5);
      shape.orb(x*1.08,.05-drape,-.102+side,.012,.016,.012,hair,4)
    }
  }
  if(p.headband&&p.headband!=='none')shape.form([[.155,.088,.108,-.006],[.176,.09,.113,-.006]],p.headband===true?offwhite:p.headband,16);
  return {eyes,lip,blinkOffset:rng()*4}
}
// The built-in stand-in, drawn from code. Used only when the athlete files could not be loaded.
function plainAthlete(scene,p,kit,quality) {
  const k=makerKit(p,kit), keep=p.role==='GK',skin=p.skin||'#ba7450',hair=p.hair||'#35201a';
  const detail=quality==='low'?7:10;
  const sleeve=keep||p.sleeves==='long'||(!p.sleeves&&kit.sleeves==='long'),trim=k.trim||k.secondary;
  const sock=k.socks||k.primary;
  const handTape=keep?'#13253e':p.wrist&&p.wrist!=='none'?p.wrist===true?'#ffffff':p.wrist:sleeve?k.primary:skin;
  const bodyType=({'lean':.904,'athletic':1,'strong':1.114,'slim':.9,'stocky':1.16})[p.build]||1;
  const rng=seedRandom(418+Number(p.id||0)*16421);
  const shape=new Batch(),bones=[],blends=[];
  // Describe a continuous shell in the parent's local coordinates. Blend
  // its middle rings at the knee or elbow to avoid disconnected cylinders.
  function joint(parent,child,offset,profile,tone){
    shape.bone=parent.slot;
    const start=shape.pos.length/3;
    shape.form(profile,tone,detail);
    blends.push({start,end:shape.pos.length/3,child:child.slot,offset});
    shape.bone=child.slot;
  }
  const bone=(parent,x=0,y=0,z=0)=>{
    const b=new T.Bone();b.anchor=[x,y,z];b.slot=bones.length;
    b.position.set(x,y,z);
    b.origin=V(x,y,z);if(parent)b.origin.add(parent.origin);
    if(parent)parent.add(b);shape.bone=bones.length;bones.push(b);return b
  };
  const root=bone(),body=bone(root);
  const trunk=bone(body);
  shape.form([[-.029,.181,.127,0,0,.69],[.001,.18,.123,-.001,0,.89],[.048,.165,.109],[.107,.156,.105],[.171,.158,.098],[.23,.173,.105],[.291,.187,.116,.006],[.343,.201,.125,.008],[.395,.212,.108,.004],[.429,.206,.094,.003],[.447,.17,.083],[.462,.109,.071],[.469,.065,.066]],'#ffffff',16,true);
  // Subtle rib and collar shaping, plus baked occlusion under the arms.
  for(let i=0;i<shape.pos.length;i+=3){
    const x=shape.pos[i],y=shape.pos[i+1],z=shape.pos[i+2];
    const light=1-.35*smooth((abs(x)-.125)/.066)*smooth((y-.16)/.19);
    const fold=max(0,1-abs(y-.089)*6)*(.006*sin(y*80+x*31)+.004*sin(y*44-x*38));
    shape.pos[i+2]+=Math.sign(z)*fold;
    if(y>.41)shape.pos[i+1]-=.031*smooth((abs(x)-.118)/.106);
    for(let c=0;c<3;c++)shape.colors[i+c]*=light
  }
  // Neck, head, cheeks and haircut with separate articulation.
  shape.form([[.405,.088,.068,.008,0,.65],[.46,.069,.064,.009],[.51,.057,.056,.02,0,.8],[.577,.046,.045,.024,0,.51]],skin,detail);
  shape.form([[.447,.099,.076,.001],[.463,.086,.074,.004],[.472,.071,.068,.005]],trim,detail);
  const chest=bone(trunk,...PLAIN.chest),neck=bone(chest,...PLAIN.neck),head=bone(neck,...PLAIN.head);
  const face=makeFace(shape,bone,head,p,skin,hair,rng,quality==='low');
  const hip=bone(body);
  shape.form([[-.126,.108,.094,-.015,0,.49],[-.082,.174,.116,-.012,0,.83],[-.035,.181,.12,-.006],[.018,.166,.11],[.035,.15,.093,0,0,.84]],k.shorts,12);
  const sides=[];
  const solar=(p.bootStyle&&p.bootStyle!=='team'?p.bootStyle:kit.bootStyle)==='solar';
  const standard=p.boots||kit.boots||['#ff5635','#f7fbff','#edf634','#191625','#63e6ff'][Math.floor(rng()*5)];
  for(const s of [-1,1]){
    const clav=bone(chest,s*PLAIN.clav[0],PLAIN.clav[1],PLAIN.clav[2]),arm=bone(clav,s*PLAIN.arm[0],PLAIN.arm[1],PLAIN.arm[2]);
    shape.form([[-.186,.06,.071,0,0,.81],[-.15,.065,.079],[-.11,.064,.078],[-.059,.071,.083],[-.018,.069,.076],[.023,.058,.063,0,-s*.016],[.045,.028,.032,0,-s*.045]],k.primary,detail);
    shape.form([[-.192,.063,.073],[-.18,.064,.074],[-.17,.065,.075]],trim,detail);
    if(p.captain&&s===1){
      shape.form([[-.15,.072,.084],[-.084,.076,.086]],'#fff4a0',detail);
      shape.form([[-.133,.074,.085],[-.108,.077,.087]],'#12346a',detail)
    }
    const fore=bone(arm,0,-.282,0);
    joint(arm,fore,-.282,[[-.56,.023,.027],[-.506,.023,.032],[-.453,.028,.036],[-.377,.039,.05,-.003],[-.335,.043,.05,-.004],[-.303,.038,.043,-.003],[-.282,.04,.041,-.004],[-.265,.039,.044],[-.234,.046,.052,.006],[-.201,.055,.067,.001],[-.177,.054,.066,0,0,.72],[-.143,.052,.063]],sleeve?k.primary:skin);
    if(keep||p.wrist||sleeve)shape.form([[-.265,.028,.036],[-.253,.03,.035],[-.212,.032,.038]],handTape,detail);
    const hand=bone(fore,0,-.258,0),glove=p.gloves&&p.gloves!=='none'?p.gloves:keep?offwhite:skin;
    shape.form([[-.082,.016,.038,.007],[-.061,.021,.044,.006],[-.03,.023,.041],[-.008,.02,.031],[.015,.023,.026]],glove,7);
    if(keep)shape.form([[-.071,.036,.056],[-.04,.039,.061],[-.014,.038,.046],[.011,.031,.041]],glove,8);
    if(keep)shape.orb(s*.035,-.039,.005,.015,.046,.042,trim);
    if(quality!=='low'||keep)for(let finger=0;finger<4;finger++){
      const z=(-.027+finger*.019)*(keep?1.36:1),tip=-.131+.009*abs(finger-1.7);
      shape.strut(0,-.056,z,-s*.008,tip,z+.007,keep?.015:.009,glove,5);
      shape.strut(-s*.008,tip,z+.007,-s*(keep?.013:.025),tip-.021,z+.007,keep?.014:.0085,keep?trim:glove,5)
    }else shape.orb(0,-.083,.006,keep?.041:.021,.039,.04,glove,6);
    shape.orb(-s*.021,-.041,.044,.015,.027,.015,glove,6);
    const fing=bone(hand,...RIG.fing);
    const thigh=bone(hip,s*PLAIN.thigh,-.016,0);
    shape.form([[-.245,.081,.099,-.001,0,.65],[-.234,.093,.108],[-.188,.09,.104],[-.144,.098,.107],[-.081,.093,.109,-.006],[-.021,.074,.089,-.004],[.004,.051,.064]],k.shorts,detail);
    shape.form([[-.239,.095,.108],[-.226,.096,.109]],trim,detail);
    shape.strut(s*.09,-.222,0,s*.099,-.054,0,.007,trim);
    const shin=bone(thigh,0,-.416,0);
    joint(thigh,shin,-.416,[[-.577,.045,.053,-.014],[-.531,.051,.059,-.008],[-.488,.05,.055,-.003],[-.45,.046,.052,.003],[-.432,.05,.052,.004],[-.415,.054,.057,.006],[-.395,.054,.058,.008],[-.369,.053,.063,.009],[-.342,.059,.069,.012],[-.294,.066,.078,.01],[-.248,.072,.084,.009,0,.83],[-.215,.081,.088,.007,0,.5]],skin);
    shape.form([[-.429,.035,.043,0,0,.7],[-.377,.034,.04],[-.337,.032,.039,-.004],[-.288,.039,.048,-.006],[-.227,.047,.064,-.012],[-.178,.053,.069,-.013],[-.138,.053,.066,-.011],[-.099,.052,.059,-.009]],sock,detail);
    shape.form([[-.34,.027,.013,.035,0,.86],[-.307,.032,.018,.037],[-.185,.038,.018,.041],[-.163,.029,.01,.043]],col(sock).multiplyScalar(.89),7);
    shape.form([[-.137,.055,.069,-.011],[-.108,.055,.064,-.009]],trim,detail);
    const foot=bone(shin,0,-.416,0);
    const boots=solar?(s>0?'#ff3652':'#06e6e5'):standard;
    shape.form([[-.084,.05,.131,.057,0,.77],[-.069,.054,.137,.059],[-.047,.053,.132,.058],[-.027,.049,.102,.034],[-.004,.046,.076,.014],[.023,.043,.054,.003],[.032,.038,.042,.004,0,.64]],boots,10);
    shape.form([[-.094,.049,.127,.056],[-.083,.053,.135,.059]],solar?'#ffc63a':'#151d29',10);
    if(solar){
      shape.form([[-.012,.048,.082,.014],[.026,.044,.055,.003],[.037,.037,.046,.004]],'#27153e',9);
      for(let j=0;j<3;j++){
        const z=.006+j*.029;
        shape.strut(s*.052,-.077,z,s*.051,-.031,z+.037,.0095,j===2?'#ffdc53':'#251534',5)
      }
    }
    // Curved contrasting boot panel and exposed laces on the instep.
    shape.strut(s*.046,-.061,-.016,s*.053,-.045,.047,.007,offwhite,5);
    shape.strut(s*.053,-.045,.047,s*.045,-.042,.112,.007,offwhite,5);
    if(quality!=='low'){
      for(let q=0;q<3;q++){
        const y=.01-.013*q,z=.065+q*.021;
        shape.strut(-.022,y,z,.022,y,z+.009,.004,offwhite,4);
        for(const side of [-1,1])shape.strut(.029*side,-.092,-.028+.071*q,.029*side,-.102,-.028+.071*q,.008,boots,4)
      }
    }
    const toe=bone(foot,...RIG.toe);
    sides.push({s,clav,arm,fore,hand,fing,thigh,shin,foot,toe,shoulder:shoulderAt(s,PLAIN)})
  }
  // Pose all vertices in the same bind space before skinning. Soft rings
  // split influence across the joint over roughly 6 cm above and below it.
  const geo=shape.build(),fold=[];
  const weights=geo.attributes.skinWeight.array,indices=geo.attributes.skinIndex.array;
  for(const {start,end,child,offset} of blends){
    for(let j=start;j<end;j++){
      const w=Math.round(255*smooth(.5+(offset-shape.pos[3*j+1])/.124));
      if(w===255){indices[4*j]=child;continue}
      if(w){indices[4*j+1]=child;weights[4*j]=255-w;weights[4*j+1]=w}
    }
  }
  const skinBase=col(skin),positions=geo.attributes.position.array,tones=geo.attributes.color.array;
  for(let i=0;i<positions.length;i+=3){
    const pivot=bones[shape.bones[(i/3)*4]].origin;
    positions[i]+=pivot.x;positions[i+1]+=pivot.y;positions[i+2]+=pivot.z;
    if(tones[i]===Math.fround(skinBase.r)&&tones[i+1]===Math.fround(skinBase.g)){
      const variation=.962+.068*rng();
      tones[i]*=variation;tones[i+1]*=variation;tones[i+2]*=variation
    }
    if(i>=51&&i<306&&quality!=='low')fold.push(i,positions[i],positions[i+2])
  }
  const object=new T.SkinnedMesh(geo,new T.MeshPhongMaterial({vertexColors:true,map:kitTexture(p,k,quality==='low'),specular:0x161616,shininess:26}));
  object.add(root);object.bind(new T.Skeleton(bones));object.frustumCulled=false;

  scene.add(object);
  const height=Number(p.height);const scale=height?clamp(height,154,205)/173:(.97+rng()*.1)*(keep?1.052:1);
  object.scale.set(scale*1.04*bodyType,scale,scale*1.056*sqrt(bodyType));
  head.scale.set(1/bodyType,.977,1/sqrt(bodyType));
  return {object,body,trunk,chest,neck,head,hip,root,sides,keep,scale,fold,stains:0,...face,runner:(rng()-.5)*1.9,turn:PI/2-(p.angle||0),phase:rng()*TAU,speed:0,kickSide:rng()>.5?1:-1,lastKick:0,id:p.id};
}
// ---- Scanned athlete ---------------------------------------------------------------------------------------
// One body, kit, boots and ten haircuts live in assets/athlete.bin. All pieces share two texture sheets, so a
// player is one skinned mesh and one draw (two in close-ups, where hair cards need both sides). The head is
// reshaped per player, and the face comes from the player's own card portrait.
const FILES={kitN:'athlete-kit-n',kitM:'athlete-kit-m',skin:'athlete-skin',skinN:'athlete-skin-n',skinM:'athlete-skin-m',hair:'athlete-hair',face1:'athlete-face1',face2:'athlete-face2',face3:'athlete-face3'};
const picture=buf=>{
  const blob=new Blob([buf],{type:'image/webp'});
  if(window.createImageBitmap)return createImageBitmap(blob,{premultiplyAlpha:'none',colorSpaceConversion:'none'}).catch(()=>createImageBitmap(blob));
  return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=URL.createObjectURL(blob)})
};
async function unpack(buf){
  const M=T.MeshoptDecoder;await M.ready;if(!M.supported)throw Error('no decoder');
  const n=new DataView(buf).getUint32(0,true),j=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n))),b=4+n,out={};
  const types={pos:Int16Array,nrm:Int8Array,uv:Uint16Array,basis:Int8Array,coef:Int8Array,bverts:Int16Array,idx:Uint16Array};
  for(const k in j.s){const [o,l,c,s]=j.s[k],raw=new Uint8Array(c*s);M.decodeVertexBuffer(raw,c,s,new Uint8Array(buf,b+o,l));out[k]=new (types[k]||Uint8Array)(raw.buffer)}
  return Object.assign(j,out)
}
SCG.SCAssets?.add('athlete','./assets/athlete.bin',unpack);
for(const k in FILES)SCG.SCAssets?.add('athlete-'+k,'./assets/'+FILES[k]+'.webp',picture);
const item=k=>SCG.SCAssets?.get(k),hasModel=()=>item('athlete')&&Object.keys(FILES).every(k=>item('athlete-'+k));
// Shared sheets stay alive while any player does. The last one to go frees them, so no closed arena is kept in memory.
const sheets={};let alive=0;
function sheet(k,srgb){
  if(sheets[k])return sheets[k];
  const t=new T.Texture(item('athlete-'+k));t.flipY=false;t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;t.anisotropy=k==='hair'?2:4;t.userData.shared=true;t.needsUpdate=true;
  return sheets[k]=t
}
function leave(){if(--alive<=0){alive=0;for(const k in sheets){sheets[k].dispose();delete sheets[k]}}}
// ---- Kit sheet: drawn in real metres on the cut pattern of the shirt, so stripes run on across the seams.
const kitCache=new Map(),logoIds=new WeakMap();let logoCount=0;
const face3d=()=>document.fonts?.check?.('800 40px "Barlow Condensed"')?'"Barlow Condensed",Arial':'"Arial Narrow",Arial';
function kitSheet(k,scale=1){
  const D=item('athlete'),X=D.xf,E=D.edges,c=document.createElement('canvas');c.width=c.height=Math.round(1024*scale);
  const g=c.getContext('2d');g.scale(scale,scale);
  const primary=k.primary||'#2288cc',accent=k.secondary||'#ffffff',trim=k.trim||accent,shorts=k.shorts||'#14203a',socks=k.socks||primary,print=isLight(primary)?'#10182b':'#fbffff';
  const line=(pts,color,w)=>{g.strokeStyle=color;g.lineWidth=w;g.lineJoin='round';g.lineCap='butt';g.beginPath();for(let i=0;i<pts.length;i+=2)g[i?'lineTo':'moveTo'](pts[i],pts[i+1]);g.stroke()};
  // origin of a chart in pixels, then metres
  const chart=(n,x,y,w,h,fn)=>{const [s,px,py,lo]=X[n];g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.translate(px-lo[0]*s,py-lo[1]*s);g.scale(s,s);fn(g);g.restore()};
  const R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},P=(c,p)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](p[i],p[i+1]);g.closePath();g.fill()};
  const L=(c,w,p)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](p[i],p[i+1]);g.stroke()};
  // v runs down from the top of the shoulder. drop lines sleeves up with the chest.
  const pattern=(part,drop=0)=>{
    const back=part==='back',slv=part==='sleeve',m=back?-1:1;R(primary,-1,-1,2,3);
    switch(k.pattern){
      case 'stripes':for(let i=-5;i<=5;i++)R(accent,i*.104-.026,-1,.052,3);break;
      case 'pinstripes':for(let i=-12;i<=12;i++)R(accent,i*.044-.0028,-1,.0056,3);break;
      case 'sash':if(!slv)P(accent,[m*-.30,-.02,m*-.17,-.12,m*.32,.46,m*.32,.66]);break;
      case 'band':if(!slv)R(accent,-1,.185,2,.125);else R(accent,-1,.112,2,.05);break;
      case 'halves':if(!slv)R(accent,back?-1:0,-1,1,3);else R(accent,-1,.0,2,.6);break;
      case 'hoops':for(let i=-2;i<9;i++)R(accent,-1,i*.124+.062-drop,2,.062);break;
      case 'checks':for(let j=-2;j<14;j++)for(let i=-8;i<8;i++)if((i+j)&1)R(accent,i*.062,j*.062-drop,.062,.062);break;
      case 'chevron':if(!slv)for(const y of [.14,.235])L(accent,.045,[-.40,y-.17,0,y+.10,.40,y-.17]);else R(accent,-1,.10,2,.045);break;
      case 'gradient':{const d=g.createLinearGradient(0,slv?.05:.10,0,slv?.5:.62);d.addColorStop(0,primary);d.addColorStop(1,accent);g.fillStyle=d;g.fillRect(-1,-1,2,3);break}
      case 'lightning':if(!slv)P(accent,[m*.06,-.1,m*.18,-.1,m*.045,.23,m*.16,.20,m*-.14,.70,m*-.035,.33,m*-.15,.36]);else P(accent,[.03,.0,.09,.0,.03,.12,.075,.11,-.06,.34,-.02,.18,-.07,.19]);break;
      case 'aurora':{
        if(slv){const d=g.createLinearGradient(0,0,0,.5);d.addColorStop(0,primary);d.addColorStop(.35,accent);d.addColorStop(1,'#4626bb');g.fillStyle=d;g.fillRect(-1,-1,2,3);break}
        g.save();g.translate(-.27,-.02);g.scale(.54/256,.66/236);
        P(accent,[0,5,128,54,256,5,256,35,128,68,0,35]);P(accent,[0,236,24,111,74,187,128,142,182,187,232,111,256,236]);
        const d=g.createLinearGradient(0,144,0,232);d.addColorStop(0,'#9851ff');d.addColorStop(1,'#4626bb');g.fillStyle=d;P(d,[0,236,24,136,92,235,128,163,164,235,232,136,256,236]);R(d,-20,234,300,60);
        for(const s of [-1,1]){const x=128+s*98;P('#ffce52',[x,155,x-s*29,191,x-s*19,221,x-s*21,192])}
        P('#ffce52',[124,57,128,43,132,57,146,61,132,65,128,79,124,65,110,61]);
        for(let n=0;n<34;n++)R('#ffffffb0',n*71%212+22,n*41%117+53,n%3*.6+.8,n%3*.6+.8);
        g.restore();break}
      case 'geometry':for(let j=-2;j<13;j++)for(let i=-7;i<7;i++){const q=(i*7+j*3+70)%5;if(q!==2){const x=i*.058,y=j*.058-drop;g.globalAlpha=q===1?.45:q===3?.7:1;P(accent,q&1?[x,y,x+.056,y,x+.056,y+.056]:[x,y,x,y+.056,x+.056,y+.056])}}g.globalAlpha=1;break
    }
  };
  fill(g,primary,0,0,1024,1024);
  chart('front',0,0,359,470,()=>pattern('front'));chart('back',359,0,347,470,()=>pattern('back'));chart('sleeve',706,0,318,404,()=>pattern('sleeve',.087));
  // sock and shorts
  chart('shortsfront',0,470,346,216,()=>R(shorts,-1,-1,2,2));chart('shortsback',346,470,414,216,()=>R(shorts,-1,-1,2,2));
  chart('sock',760,404,264,282,()=>{R(socks,-1,-1,2,2);if(k.pattern==='hoops')for(let i=0;i<7;i++)R(accent,-1,.13+i*.05,2,.025);R(trim,-1,-1,2,1.0962);R(socks,-1,.0730,2,.0045);if(k.pattern!=='hoops')R(trim,-1,.108,2,.006)});
  // number panel so digits stay readable on busy shirts
  const busy=['stripes','pinstripes','hoops','checks','geometry','lightning','halves','aurora','sash'].includes(k.pattern);
  if(busy)chart('back',359,0,347,470,()=>{g.fillStyle=primary;g.beginPath();const r=.022,x=-.155,y=.095,w=.31,h=.40;g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.fill()});
  // trims follow the real openings and seams
  for(const e of E.sideF.concat(E.sideB))line(e,trim,15);for(const e of E.sideSF.concat(E.sideSB))line(e,trim,14);
  for(const e of E.hemF.concat(E.hemB))line(e,trim,9);for(const e of E.legF.concat(E.legB))line(e,trim,15);
  for(const e of k.sleeves==='long'?E.cuffL:E.cuffS)line(e,trim,k.sleeves==='long'?34:22);
  const v=k.collar==='v';
  if(v)chart('front',0,0,359,470,()=>{L(trim,.028,[-.10,-.06,-.045,.075,0,.140,.045,.075,.10,-.06]);g.globalCompositeOperation='destination-out';P('#000',[-.094,-.10,-.036,.068,0,.120,.036,.068,.094,-.10]);g.globalCompositeOperation='source-over'});
  for(const e of v?E.neckB:E.neckF.concat(E.neckB))line(e,trim,v?14:3);
  // rib strip around the neck, open at the front for a V
  fill(g,trim,706,808,230,46);if(v)g.clearRect(706+114-27,808,54,46);
  if(k.collar==='polo')chart('front',0,0,359,470,()=>{R(trim,-.013,.06,.026,.105);for(const y of [.095,.13]){g.fillStyle=print;g.beginPath();g.arc(0,y,.0042,0,TAU);g.fill()}});
  // crest over the heart, maker mark opposite, both a little under the collar bone
  chart('front',0,0,359,470,()=>{
    if(k.logo?.width&&k.logo?.height)g.drawImage(k.logo,.052,.125,.066,.0704);
    else{P(print,[.055,.13,.115,.13,.112,.165,.085,.195,.058,.165]);P(accent,[.0605,.1355,.1095,.1355,.107,.163,.085,.187,.063,.163]);if(k.badge){g.save();g.translate(.085,.158);g.scale(.001,.001);text(g,String(k.badge).slice(0,1).toUpperCase(),0,0,'900 30px Arial',print);g.restore()}}
    P(print,[-.112,.146,-.074,.146,-.086,.158,-.118,.158]);P(print,[-.104,.163,-.066,.163,-.078,.175,-.110,.175])});
  chart('shortsfront',0,470,346,216,()=>{if(k.logo?.width)g.drawImage(k.logo,.165,.215,.045,.048);const pc=isLight(shorts)?'#10182b':'#fbffff';P(pc,[-.205,.232,-.178,.232,-.187,.241,-.210,.241])});
  // captain's band and fold-over collar strips
  fill(g,'#ffe07a',706,694,230,52);fill(g,'#12346a',706,706,230,7);fill(g,'#12346a',706,728,230,7);text(g,'C',820,721,'900 24px Arial','#12346a');text(g,'C',767,721,'900 24px Arial','#12346a');text(g,'C',873,721,'900 24px Arial','#12346a');
  fill(g,trim,706,746,230,62);
  const t=new T.CanvasTexture(c);t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.userData.shared=true;t.generateMipmaps=true;return t
}
function kitFor(k,scale){
  let id='';if(k.logo){id=logoIds.get(k.logo);if(!id)logoIds.set(k.logo,id=++logoCount)}
  const key=[k.primary,k.secondary,k.trim,k.shorts,k.socks,k.pattern,k.collar,k.sleeves,k.badge,id,scale,face3d()].join('|');
  let e=kitCache.get(key);if(!e)kitCache.set(key,e={t:kitSheet(k,scale),n:0,key});e.n++;return e
}
function kitDone(e){if(--e.n<=0){kitCache.delete(e.key);e.t.dispose();e.t.image.width=e.t.image.height=1}}
// ---- Which portrait belongs to a player. Rivals are copies of squad players under other ids, found by their colours.
let byLook=null;
function portraitOf(p){
  const id=Number(p.id),all=typeof pool!=='undefined'?pool:[],n=min(150,all.length||150);if(id>=0&&id<n&&id!==150)return id;
  const key=q=>[q.skin,q.hair,q.hairStyle].join();
  if(!byLook){byLook=new Map();for(let i=0;i<n&&all.length;i++)if(!byLook.has(key(all[i])))byLook.set(key(all[i]),i)}
  const hit=byLook.get(key(p));if(hit!==undefined)return hit;
  // someone with a made-up look: a face from the same tone range, always the same one
  const s=col(p.skin||'#ba7450'),near=[];for(let i=0;i<n;i++){const q=col(all[i]?.skin||'#ba7450');near.push([abs(s.r-q.r)+abs(s.g-q.g)+abs(s.b-q.b),i])}
  near.sort((a,b)=>a[0]-b[0]);return near[(abs(id)||0)%8]?.[1]||0
}
const natural=i=>typeof pool!=='undefined'?!!pool[i]?.beard:item('athlete').faces.full[i]>.6;
function drawFace(g,i,x,y,w,h){const s=item('athlete-face'+(1+Math.floor(i/50))),j=i%50;g.drawImage(s,j%10*192+.5,Math.floor(j/10)*256+.5,191,255,x,y,w,h)}
// Name, numbers and face on one small sheet per player: back print left, face top right, chest number below it.
function playerSheet(p,k,scale){
  const c=document.createElement('canvas');c.width=c.height=Math.round(512*scale);const g=c.getContext('2d');g.scale(scale,scale);
  const primary=k.primary||'#2288cc',print=isLight(primary)?'#10182b':'#fbffff',edge=isLight(primary)?'#ffffffcc':'#0b1220cc',f=face3d(),D=item('athlete').faces;
  const busy=k.pattern&&!['solid','gradient','band','halves','sash'].includes(k.pattern);
  const name=(p.name||'').trim().split(' ').pop().toUpperCase(),n=p.role==='OFF'?'':String(p.num||1);
  const put=(s,x,y,size,w,stroke)=>{g.font=`800 ${size}px ${f}`;g.textAlign='center';g.textBaseline='alphabetic';g.lineJoin='round';const q=min(1,w/max(1,g.measureText(s).width));g.save();g.translate(x,y);g.scale(q,1);if(stroke){if(busy){g.strokeStyle=primary;g.lineWidth=stroke*3.4;g.strokeText(s,0,0)}g.strokeStyle=edge;g.lineWidth=stroke;g.strokeText(s,0,0)}g.fillStyle=print;g.fillText(s,0,0);g.restore()};
  if(name){g.strokeStyle=print;put(name,144,54,58,262,busy?5:0);g.lineWidth=2.6;g.save();g.translate(144,54);g.scale(min(1,262/max(1,g.measureText(name).width)),1);g.strokeStyle=print;g.strokeText(name,0,0);g.restore()}if(n){put(n,144,322,336,n.length>1?250:150,9);put(n,400,392,132,118,5)}
  const i=portraitOf(p),want=!!p.beard,has=natural(i);drawFace(g,i,320,0,192,256);let full=D.full[i];
  if(want!==has){
    // borrow the lower face of someone with the right amount of beard and a close skin tone
    const s=col(p.skin||'#ba7450'),all=typeof pool!=='undefined'?pool:[];let best=0,score=9;
    for(let j=36;j<144;j++){const ok=want?D.full[j]>.62&&D.beard[j]>.6:D.full[j]<.30&&D.beard[j]<.36;if(!ok||j===i)continue;const q=col(all[j]?.skin||'#ba7450'),d=abs(s.r-q.r)+abs(s.g-q.g)+abs(s.b-q.b)+(j*37%11)*.012;if(d<score){score=d;best=j}}
    const m=document.createElement('canvas');m.width=192;m.height=256;const q=m.getContext('2d');drawFace(q,best,0,0,192,256);q.globalCompositeOperation='destination-in';const d=q.createLinearGradient(0,136,0,166);d.addColorStop(0,'#0000');d.addColorStop(1,'#000');q.fillStyle=d;q.fillRect(0,0,192,256);g.drawImage(m,320,0);m.width=m.height=1;full=D.full[best]
  }
  const t=new T.CanvasTexture(c);t.flipY=false;t.premultiplyAlpha=true;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return {t,face:i,full:want||has?full:min(full,.35)}
}
// ---- Shader ------------------------------------------------------------------------------------------------
const VERT=`attribute vec2 aKit;attribute vec2 aFace;attribute vec4 aPart;varying vec2 vKit;varying vec2 vFace;varying vec4 vPart;uniform vec4 uSway;uniform float uLift;`;
const VERT_MAIN=`vKit=aKit;vFace=aFace;vPart=vec4(aPart.x,aPart.y/255.,aPart.z/255.,aPart.w/255.);
 {float hem=aPart.x>.5&&aPart.x<1.5?(vKit.y<.46&&vKit.x<.69?smoothstep(.16,.45,vKit.y):vKit.y<.4?smoothstep(.02,.17,vKit.y)*.5:vKit.y<.67&&vKit.x<.7?smoothstep(.52,.66,vKit.y)*.75:0.):0.;
 transformed+=hem*(vec3(uSway.x,0.,uSway.y)+objectNormal*uSway.z*(sin(uSway.w*13.+position.x*34.+position.y*21.)+.6*sin(uSway.w*21.-position.x*51.+position.z*30.)));
 if(aPart.x>.5&&aPart.x<1.5&&vKit.x<.7&&vKit.y>.46&&vKit.y<.67)transformed.xz*=1.-.13*smoothstep(.89,.98,position.y);
 if(aPart.x>.5&&aPart.x<1.5&&vKit.x<.69&&vKit.y<.46){float w=smoothstep(.88,1.07,position.y)*(1.-smoothstep(1.13,1.24,position.y));transformed.x*=1.+.17*w;float g=smoothstep(1.30,.98,position.y)*uLift;transformed.y+=.026*g;transformed.xz*=1.+.075*g*smoothstep(.86,1.02,position.y);}}`;
const FRAG=`varying vec2 vKit;varying vec2 vFace;varying vec4 vPart;
uniform sampler2D tKit,tKitN,tKitM,tSkin,tSkinN,tSkinM,tHair,tMan;
uniform vec3 uSkin,uHair,uIris,uTint[8];uniform vec4 uHead;uniform vec4 uWear;
float gKind,gAO,gShift;vec3 gGlow,gStrand;
vec2 athTile(float i,vec2 q){vec2 f=i>1.5&&i<2.5?fract(q):abs(fract(q*.5)*2.-1.);return vec2(i*.25,.75)+(f*.95+.025)*.25;}
mat3 athFrame(vec3 p,vec3 N,vec2 uv){vec3 q0=dFdx(p),q1=dFdy(p);vec2 s0=dFdx(uv),s1=dFdy(uv);vec3 a=cross(q1,N),b=cross(N,q0),X=a*s0.x+b*s1.x,Y=a*s0.y+b*s1.y;float d=max(dot(X,X),dot(Y,Y));float k=d==0.?0.:inversesqrt(d);return mat3(X*k,Y*k,N);}
`;
const SURFACE=`
float part=floor(vPart.x+.5),tone=vPart.y;vec3 alb=vec3(1.);float rough=.7;vec3 tn=vec3(0.,0.,1.);gKind=1.;gAO=tone;gGlow=vec3(0.);
float headY=1.6623-vFace.y*.2133;
if(part<.5){
 gKind=0.;vec3 ratio=texture2D(tSkin,vKit).rgb*2.;vec4 m=texture2D(tSkinM,vKit);vec3 n=texture2D(tSkinN,vKit).rgb;
 bool head=vKit.x<.53;float f=head?m.r:0.;
 if(f>.004){vec3 q=texture2D(tMan,vec2(.627,.002)+clamp(vFace,0.,1.)*vec2(.371,.496)).rgb*2.;ratio=mix(ratio,q,f);}
 alb=uSkin*ratio;float lum=dot(uSkin,vec3(.3,.6,.1));
 if(vKit.x>.8&&vKit.y>.61)alb=mix(alb,alb*.7+vec3(.30,.17,.12)*(.35+lum),m.g*.55);
 else if(vKit.y<.3||head)alb=mix(alb,uHair*.45+uSkin*.08,m.g*uHead.y*(1.-f)*.88);
 float sc=head?m.b*uHead.x*smoothstep(uHead.z,uHead.w,headY):0.;if(sc>.01)alb=mix(alb,uHair*.62*(.6+.8*texture2D(tHair,athTile(3.,vKit*26.)).r)+uSkin*.05,sc*.92);
 float oily=head?f*smoothstep(.035,.0,abs(vFace.x-.5)*.16-.012):0.;
 rough=mix(.56-.10*oily+.10*sc,.27,uWear.z*(.55+.45*f));gAO*=n.b;tn=vec3(n.rg*2.-1.,0.);
 float mud=uWear.x*smoothstep(.45,.75,texture2D(tKitM,vKit*1.7+.1).g+.25)*(vKit.y>.6?1.:.35)*(head?.0:1.);alb=mix(alb,vec3(.10,.07,.035),mud*.6);
}else if(part<1.5){
 vec4 k=texture2D(tKit,vKit);vec3 n=texture2D(tKitN,vKit).rgb;vec2 px=vKit*1024.;alb=k.rgb;tn=vec3(n.rg*2.-1.,0.);gAO*=n.b;
 vec2 bk=(px-vec2(PBACK))/vec2(SBACK),ch=(px-vec2(PCHEST))/vec2(SCHEST);
 vec4 d=vec4(0.);if(bk.x>0.&&bk.x<1.&&bk.y>0.&&bk.y<1.)d=texture2D(tMan,bk*vec2(.5625,.664)+vec2(.0,.0));else if(ch.x>0.&&ch.x<1.&&ch.y>0.&&ch.y<1.)d=texture2D(tMan,vec2(.664,.56)+ch*vec2(.234,.215));
 float ink=d.a*step(.5,vPart.w);alb=alb*(1.-ink)+d.rgb*step(.5,vPart.w);
 rough=.80-.16*ink;
 if(k.a<.5){if(vKit.y>.785)discard;gKind=0.;alb=uSkin*.94;rough=.55;gAO*=.86;}else{
  // knitted mesh, only where the eye could see it
  vec2 q=px*vec2(1.55);float w=max(fwidth(q.x),fwidth(q.y)),fade=clamp(1.2-w*.8,0.,1.);if(fade>.01){vec2 z=vec2(sin(q.x*3.1416+step(.5,fract(q.y*.25))*3.1416),sin(q.y*1.5708));tn.xy+=z*.13*fade;alb*=1.-.07*fade*(1.-z.x*z.y);}
  float dirt=texture2D(tKitM,vKit).g;float mud=smoothstep(1.-uWear.x,1.35-uWear.x*.6,dirt+.35*uWear.x)*step(.001,uWear.x);alb=mix(alb,mix(vec3(.085,.105,.022),vec3(.13,.075,.035),uWear.y),mud*.78);
  alb*=1.-.34*uWear.y;rough=mix(rough,.46,uWear.y);
  float damp=uWear.z*smoothstep(.45,.75,dirt*.4+.5-abs(vKit.y-.16)*1.6)*(vKit.y<.46?1.:0.);alb*=1.-.20*damp;}
}else if(part<5.5){
 vec4 m=texture2D(tKitM,vKit);vec3 n=texture2D(tKitN,vKit).rgb;tn=vec3(n.rg*2.-1.,0.);gAO*=n.b;gKind=2.;
 if(part<2.5){alb=mix(uTint[0],uTint[1],m.r);rough=.36;}else if(part<3.5){alb=uTint[2];rough=.42;}else if(part<4.5){alb=uTint[3];rough=.8;}else{alb=mix(uTint[4],uTint[5],m.r);rough=.62;gKind=1.;}
 float mud=uWear.x*m.g;alb=mix(alb,vec3(.10,.09,.03),clamp(mud*1.1,0.,.75));
}else if(part<6.5||part>13.5){alb=part>13.5?uTint[7]:uTint[6];rough=.86;}
else if(part<7.5){
 // eyeball: dark ring, fibres, wet highlight
 gKind=4.;vec2 q=(vKit-vec2(.5,.515))*2.;float r=length(q)/.44,a=atan(q.y,q.x);
 vec3 white=vec3(.56,.51,.48)*(1.-.35*smoothstep(1.4,2.6,r));white=mix(white,vec3(.55,.30,.26),.35*smoothstep(1.7,2.7,r));
 float fib=.72+.28*sin(a*23.+sin(a*9.)*2.)*sin(r*6.);vec3 ir=uIris*fib*mix(1.25,.75,r)+uIris*.35*smoothstep(.55,.30,abs(r-.42));
 alb=mix(ir,white,smoothstep(.93,1.06,r));alb*=mix(1.,.28,smoothstep(.70,.95,r)*smoothstep(1.10,.98,r));alb=mix(vec3(.004),alb,smoothstep(.36,.42,r));
 float lid=smoothstep(-.62,-.10,q.y);alb*=.38+.62*lid;rough=.09;gAO=.55+.45*lid;gGlow=vec3(.55)*smoothstep(.13,.05,length(q-vec2(.13,-.20)))*lid+vec3(.12)*smoothstep(.09,.03,length(q-vec2(-.15,.12)));
}else if(part<8.5){
#ifdef ATH_CARDS
 vec4 h=texture2D(tHair,vKit);float cut=h.g;
 vec2 tx=vec2(textureSize(tHair,0));float lod=max(0.,log2(max(length(dFdx(vKit*tx)),length(dFdy(vKit*tx)))));cut*=1.+lod*.10;cut*=smoothstep(uHead.z-.004,uHead.w+.004,headY+.004*h.r);if(cut<.45)discard;
 gKind=3.;alb=uHair*(.22+1.35*h.r)*(.30+.90*tone);gShift=h.r;rough=.62;gAO=.45+.55*tone;
#else
 discard;
#endif
}else if(part<9.5){gKind=4.;alb=vec3(.74,.70,.63);rough=.55;gAO=.55;gGlow=vec3(.24,.222,.198);if(tone<.5){alb=vec3(.050,.012,.010);rough=.6;gGlow=vec3(0.);gKind=2.;}}
else{
 float ti=part-10.;vec2 q=vKit*16.;vec2 uv=athTile(ti,q);vec2 gx=dFdx(q)*.246,gy=dFdy(q)*.246;float gl=min(1.,.0036/max(max(length(gx),length(gy)),1e-6));gx*=gl;gy*=gl;vec4 h=textureGrad(tHair,uv,gx,gy);gKind=3.;gShift=h.r;
 float r=h.r;if(ti<.5)r=.25+.8*h.r;alb=uHair*(.26+.98*r)*(.22+1.0*tone);rough=.55;gAO=.45+.55*clamp(tone,0.,1.);
 float band=smoothstep(uHead.z,uHead.w,headY),grain=textureGrad(tHair,athTile(3.,q*2.7),gx,gy).r;
 float edge=smoothstep(.06,.95,vPart.z*1.12-.34*grain*(1.-vPart.z));
#ifdef ATH_CARDS
 if(edge<.05+.20*(grain-.35))discard;
#else
 // from the stands: a thin shaded rim instead of a hard line
 if(edge<.22)discard;alb*=1.+.35*(1.-edge);
#endif
 float cover=band*mix(.42,1.,edge);if(ti>2.5){cover*=.72+.27*smoothstep(.355,.50,grain);alb=uHair*(.55+.45*r);}
 if(band<.05)discard;
 if(cover<.999){alb=mix(uSkin*texture2D(tSkin,vec2(.3,.2)).rgb*2.,alb,cover);rough=mix(.56,rough,cover);gAO=mix(1.,gAO,cover);if(cover<.55)gKind=0.;}
}
diffuseColor.rgb=max(alb,vec3(.0015));
`;
const NORMAL=`{vec3 N0=normalize(vNormal);
#ifdef ATH_CARDS
 normal=part>7.5&&part<8.5?N0:N0*faceDirection;
#endif
 if(part<5.5){tn.xy*=NSCALE;mat3 F=athFrame(-vViewPosition,normal,vKit);tn.z=sqrt(max(.04,1.-dot(tn.xy,tn.xy)));normal=normalize(F*tn);}
 else if(gKind>2.5&&gKind<3.5){vec3 p=-vViewPosition;vec2 s0=dFdx(vKit),s1=dFdy(vKit);vec3 q0=dFdx(p),q1=dFdy(p);float det=s0.x*s1.y-s1.x*s0.y;vec3 V=(q1*s0.x-q0*s1.x)*sign(det+1e-12);gStrand=normalize(V-normal*dot(V,normal)+vec3(1e-6,1e-5,0.));normal=normalize(normal+gStrand*(gShift-.5)*.35);}
}`;
const LIGHT=`
void RE_Direct_Ath(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){
 vec3 L=directLight.direction,N=geometryNormal,V=geometryViewDir,C=directLight.color;float nl=dot(N,L);
 if(gKind<.5){
  // light bleeds under skin: red reaches furthest past the terminator
  vec3 w=vec3(.34,.13,.07),d=clamp((vec3(nl)+w)/(1.+w),0.,1.);d*=d*(3.-2.*d)*.35+.65;
  reflectedLight.directDiffuse+=C*d*BRDF_Lambert(material.diffuseColor);
  PhysicalMaterial soft=material;soft.roughness=min(1.,material.roughness*1.55);
  reflectedLight.directSpecular+=saturate(nl)*C*(BRDF_GGX(L,V,N,material)*.75+BRDF_GGX(L,V,N,soft)*.45)*(.35+.65*gAO);
 }else if(gKind>2.5&&gKind<3.5){
  float d=clamp((nl+.38)/1.38,0.,1.);reflectedLight.directDiffuse+=C*d*BRDF_Lambert(material.diffuseColor)*(.30+.70*gAO);
  vec3 H=normalize(L+V);float s=smoothstep(-.25,.35,nl);
  vec3 a=normalize(gStrand+N*(-.10+.16*(gShift-.5))),b=normalize(gStrand+N*(.12+.20*(gShift-.5)));float ta=dot(a,H),tb=dot(b,H);
  float sa=pow(max(0.,sqrt(max(0.,1.-ta*ta))),110.),sb=pow(max(0.,sqrt(max(0.,1.-tb*tb))),22.);
  reflectedLight.directSpecular+=C*s*(sa*(vec3(.034)+material.diffuseColor*.25)+sb*(material.diffuseColor*.55+.0075))*(.2+.8*gShift)*(.25+.75*gAO);
 }else{
  float w=gKind<1.5?.12:0.;float d=clamp((nl+w)/(1.+w),0.,1.);
  reflectedLight.directDiffuse+=C*d*BRDF_Lambert(material.diffuseColor);
  reflectedLight.directSpecular+=saturate(nl)*C*BRDF_GGX(L,V,N,material);
  if(gKind<1.5){float f=1.-saturate(dot(N,V));reflectedLight.directDiffuse+=C*d*(material.diffuseColor*.8+.035)*f*f*f*.30;}
 }
}
#undef RE_Direct
#define RE_Direct RE_Direct_Ath
`;
const OCCLUDE=`
 {float o=gAO;float nv=saturate(dot(normal,normalize(vViewPosition)));reflectedLight.indirectDiffuse*=gKind<.5?mix(vec3(o),vec3(1.),vec3(.22,.08,.04)*(1.-o)*2.):vec3(o);
 reflectedLight.directDiffuse*=mix(1.,o,.35);reflectedLight.indirectSpecular*=computeSpecularOcclusion(nv,o,material.roughness);
 if(gKind>2.5&&gKind<3.5){float f=1.-nv;reflectedLight.indirectSpecular*=.16+.55*gShift*gShift;reflectedLight.indirectDiffuse*=1.12;}
 if(gKind<.5){float f=1.-nv;reflectedLight.indirectDiffuse+=material.diffuseColor*reflectedLight.indirectDiffuse*vec3(.30,.10,.05)*f*f;}
 if(gKind>3.5)reflectedLight.directDiffuse+=gGlow*(reflectedLight.indirectDiffuse+.12);}`;
function skinMaterial(u,cards,low){
  const D=item('athlete'),X=D.xf,m=new T.MeshStandardMaterial({roughness:.7,metalness:0,side:cards?double:T.FrontSide}),org=n=>[X[n][1]-X[n][3][0]*X[n][0],X[n][2]-X[n][3][1]*X[n][0],X[n][0]];
  const b=org('back'),c=org('front'),v2=(x,y)=>x.toFixed(2)+','+y.toFixed(2);
  if(cards)m.defines={...m.defines,ATH_CARDS:''};
  m.onBeforeCompile=s=>{
    Object.assign(s.uniforms,u);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VERT).replace('#include <begin_vertex>','#include <begin_vertex>\n'+VERT_MAIN);
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+FRAG).replace('#include <map_fragment>',SURFACE
      .replace('PBACK',v2(b[0]-.17*b[2],b[1]+.072*b[2])).replace('SBACK',v2(.34*b[2],.40*b[2])).replace('PCHEST',v2(c[0]-.062*c[2],c[1]+.222*c[2])).replace('SCHEST',v2(.124*c[2],.114*c[2])))
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=rough;').replace('#include <normal_fragment_maps>',NORMAL.replace('NSCALE',low?'.8':'1.'))
      .replace('#include <lights_physical_pars_fragment>','#include <lights_physical_pars_fragment>\n'+LIGHT).replace('#include <aomap_fragment>',OCCLUDE)
  };
  m.customProgramCacheKey=()=>'athlete'+(cards?1:0)+(low?1:0);return m
}
// ---- Geometry ----------------------------------------------------------------------------------------------
const bodyBulk={armhand:.75,arms:.75,legs:1,jersey_short:1.25,jersey_long:1.25,rib:.4,shorts:1.1,socks:.6,band_short:1.25,band_long:1.25,wrist:.6};
let headWeld=null;
function welded(D){
  if(headWeld)return headWeld;
  const g=D.groups.head,m=new Map(),w=new Uint16Array(g.n[0]);let c=0;
  for(let i=0;i<g.n[0];i++){const a=(g.v+i)*4,k=D.pos[a]+','+D.pos[a+1]+','+D.pos[a+2];if(!m.has(k))m.set(k,c++);w[i]=m.get(k)}
  const idx=D.idx.subarray(g.i[0][0],g.i[0][0]+g.i[0][1]);headWeld={w,c,idx};headWeld.base=smoothNormals(headWeld,i=>D.pos[(g.v+i)*4]/16384,i=>D.pos[(g.v+i)*4+1]/16384,i=>D.pos[(g.v+i)*4+2]/16384);return headWeld
}
function smoothNormals(W,X,Y,Z){
  const n=new Float32Array(W.c*3),I=W.idx;
  for(let t=0;t<I.length;t+=3){
    const a=I[t],b=I[t+1],c=I[t+2],ax=X(a),ay=Y(a),az=Z(a),ux=X(b)-ax,uy=Y(b)-ay,uz=Z(b)-az,vx=X(c)-ax,vy=Y(c)-ay,vz=Z(c)-az,nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
    for(const q of [a,b,c]){const k=W.w[q]*3;n[k]+=nx;n[k+1]+=ny;n[k+2]+=nz}
  }
  for(let i=0;i<n.length;i+=3){const l=1/max(1e-12,sqrt(n[i]*n[i]+n[i+1]*n[i+1]+n[i+2]*n[i+2]));n[i]*=l;n[i+1]*=l;n[i+2]*=l}
  return n
}
// Shape offsets of the head for one portrait, in metres per basis vertex.
function headShape(D,face){
  const {K,nb,basis,coef,bmax,cmax}=D,o=new Float32Array(nb*3);
  for(let k=0;k<K;k++){const w=coef[face*K+k]*cmax*bmax[k];if(!w)continue;let a=k*nb*4;for(let i=0;i<nb;i++,a+=4){o[i*3]+=w*basis[a];o[i*3+1]+=w*basis[a+1];o[i*3+2]+=w*basis[a+2]}}
  return o
}
// Height above the hairline, as laid out on the average head. Edges of the hair shell thin out with it.
const LINE=[[0,1.639],[18,1.641],[32,1.6425],[44,1.637],[54,1.618],[64,1.6],[72,1.578],[78,1.56],[86,1.56],[92,1.593],[104,1.594],[113,1.575],[125,1.535],[150,1.505],[181,1.5]];
function hairline(x,y,z){const a=Math.atan2(abs(x),z-.045)*180/PI;let i=1;while(LINE[i][0]<a)i++;const p=LINE[i-1],q=LINE[i];return y-ramp(p[1],q[1],(a-p[0])/(q[0]-p[0]))}
const bandPlane=(y,z)=>y-(1.649+(z-.12)*.20);
function buildGeometry(D,r,L){
  const names=r.pieces.filter(n=>D.groups[n]);if(r.hairCut)names.push('hair_'+r.hairCut+(L?1:0));
  let nv=0,ni=0;for(const n of names){const g=D.groups[n];nv+=g.n[L];ni+=g.i[L][1]}
  const pos=new Float32Array(nv*3),nrm=new Float32Array(nv*3),kit=new Uint16Array(nv*2),face=new Uint16Array(nv*2),part=new Uint8Array(nv*4),si=new Uint8Array(nv*4),sw=new Uint8Array(nv*4),idx=nv>65535?new Uint32Array(ni):new Uint16Array(ni),S=r.shape,W=welded(D),B=D.faceBox;
  if(!r.headN){const g=D.groups.head,at=(i,c)=>{const a=(g.v+i)*4,q=D.mi[a+2]|D.mi[a+3]<<8;return D.pos[a+c]/16384+(q<D.nb?S[q*3+c]:0)};r.headN=smoothNormals(W,i=>at(i,0),i=>at(i,1),i=>at(i,2))}
  let v=0,o=0,cards=0,start=0;
  for(const n of names){
    const g=D.groups[n],hair=n.startsWith('hair_'),head=n==='head',eyes=n==='eyes',bulk=(bodyBulk[n]||0)*r.bulk,tape=n==='wrist'&&r.long?.0055:0,pidTo=n==='headband'?14:0,num=n.startsWith('jersey')?255:0;
    if(hair&&!L){start=o;cards=1}
    for(let i=0;i<g.n[L];i++){
      const a=(g.v+i)*4,b=v+i,q=D.mi[a+2]|D.mi[a+3]<<8,x=D.pos[a]/16384,y=D.pos[a+1]/16384,z=D.pos[a+2]/16384;let nx=D.nrm[a]/127,ny=D.nrm[a+1]/127,nz=D.nrm[a+2]/127,X=x,Y=y,Z=z;
      if(q<D.nb){
        if(eyes){const e=x>0?r.eyeL:r.eyeR;X+=e[0];Y+=e[1];Z+=e[2]}else{X+=S[q*3];Y+=S[q*3+1];Z+=S[q*3+2]}
        // a headband presses the hair down
        if(hair&&r.band){const f=1-smooth((abs(bandPlane(y,z))-.015)/.020);if(f>0){const w=q*4,k=f*.88;X+=(D.bverts[w]/16384+S[q*3]-X)*k;Y+=(D.bverts[w+1]/16384+S[q*3+1]-Y)*k;Z+=(D.bverts[w+2]/16384+S[q*3+2]-Z)*k}}
      }
      if(head){const k=W.w[i]*3;nx+=r.headN[k]-W.base[k];ny+=r.headN[k+1]-W.base[k+1];nz+=r.headN[k+2]-W.base[k+2];const l=1/max(1e-6,sqrt(nx*nx+ny*ny+nz*nz));nx*=l;ny*=l;nz*=l}
      let e=bulk+tape;if(head&&y<1.46&&r.bulk)e=r.bulk*.6*smooth((1.46-y)/.05);if(e){X+=nx*e;Y+=ny*e*.5;Z+=nz*e}
      pos[b*3]=X;pos[b*3+1]=Y;pos[b*3+2]=Z;nrm[b*3]=nx;nrm[b*3+1]=ny;nrm[b*3+2]=nz;
      kit[b*2]=D.uv[(g.v+i)*2];kit[b*2+1]=D.uv[(g.v+i)*2+1];
      face[b*2]=65535*unit((x-B[0])/(B[1]-B[0]));face[b*2+1]=65535*unit((B[3]-y)/(B[3]-B[2]));
      part[b*4]=pidTo||D.mi[a];part[b*4+1]=D.mi[a+1];part[b*4+3]=num;if(hair)part[b*4+2]=D.mi[a]===12?255:255*smooth((hairline(x,y,z)+.004)/.016);
      for(let c=0;c<4;c++){si[b*4+c]=D.si[a+c];sw[b*4+c]=D.sw[a+c]}
    }
    const [f,c]=g.i[L];for(let i=0;i<c;i++)idx[o+i]=D.idx[f+i]+v;
    v+=g.n[L];o+=c
  }
  const g=new T.BufferGeometry(),A=(n,a,s,norm)=>g.setAttribute(n,new T.BufferAttribute(a,s,norm));
  A('position',pos,3);A('normal',nrm,3);A('aKit',kit,2,true);A('aFace',face,2,true);A('aPart',part,4);A('skinIndex',si,4);A('skinWeight',sw,4,true);g.setIndex(new T.BufferAttribute(idx,1));
  if(cards){g.addGroup(0,start,0);g.addGroup(start,ni-start,1)}else g.addGroup(0,ni,0);
  g.boundingSphere=new T.Sphere(V(0,.95,0),1.6);g.userData.triangles=ni/3;return g
}
// ---- Skeleton ----------------------------------------------------------------------------------------------
function buildSkeleton(D,r){
  const bones=[],by={},make=(n,parent,p)=>{const b=new T.Bone();b.name=n;b.position.set(...p);if(parent)parent.add(b);by[n]=b;return b};
  const root=make('root',null,RIG.root),body=make('body',root,RIG.body),hip=make('hip',body,RIG.hip),trunk=make('trunk',body,RIG.trunk),chest=make('chest',trunk,RIG.chest),neck=make('neck',chest,RIG.neck),head=make('head',neck,RIG.head);
  const eyes=make('eyes',head,[0,D.eyeC[1]+r.eyeY-D.bind.head[13],0]),lip=make('lip',head,RIG.lip),jaw=make('jaw',head,[0,.012,.035]),smile=make('smile',head,RIG.lip),sides=[],inv={};
  const M=a=>new T.Matrix4().fromArray(a),bind={};for(const n in D.bind)bind[n]=M(D.bind[n]);
  const hx=D.bind.head[12],hy=D.bind.head[13],hz=D.bind.head[14];
  // relaxed lids: the upper one rests over the top of the iris, the lower one barely moves
  bind.eyes=new T.Matrix4().makeTranslation(hx,hy+eyes.position.y,hz).multiply(new T.Matrix4().makeScale(1,.79,1).setPosition(0,-.00065,0).invert());bind.lip=new T.Matrix4().makeTranslation(hx,hy+RIG.lip[1],hz);bind.jaw=new T.Matrix4().makeTranslation(hx,hy+.012,hz+.035);
  const frame=(p,q,xh)=>{const y=p.clone().sub(q).normalize(),z=xh.clone().cross(y).normalize(),x=y.clone().cross(z);return new T.Matrix4().makeBasis(x,y,z).setPosition(p)};
  // finger links copy the knuckle's own rotation, so one bone closes the whole hand
  const share=(b,src)=>Object.defineProperty(b,'quaternion',{configurable:true,enumerable:true,value:src.quaternion});
  for(const s of [-1,1]){
    const S=s>0?'L':'R',at=(n,p)=>make(n+S,p,[s*RIG[n][0],RIG[n][1],RIG[n][2]]),clav=at('clav',chest),arm=at('arm',clav),fore=at('fore',arm),hand=at('hand',fore),fing=at('fing',hand),thigh=at('thigh',hip),shin=at('shin',thigh),foot=at('foot',shin),toe=at('toe',foot);
    const F=D.fingers[S],v=a=>V(...a),k1=v(F.k1),k2=v(F.k2),k3=v(F.k3),hx=V().setFromMatrixColumn(bind['hand'+S],0),hz=V().setFromMatrixColumn(bind['hand'+S],2),curl=a=>new T.Matrix4().makeRotationZ(s*a);
    const f2=make('fing2'+S,fing,[0,-k1.distanceTo(k2),0]),f3=make('fing3'+S,f2,[0,-k2.distanceTo(k3),0]);share(f2,fing);share(f3,fing);
    bind['fing'+S]=frame(k1,k2,hx).multiply(curl(r.keep?.06:.07));bind['fing2'+S]=frame(k2,k3,hx).multiply(curl(r.keep?.18:.20));bind['fing3'+S]=frame(k3,k3.clone().multiplyScalar(2).sub(k2),hx).multiply(curl(r.keep?.24:.26));
    // thumb: its own resting angle, bending across the palm with the same turn
    const t1=v(F.t1),t2=v(F.t2),t3=v(F.t3),dir=t2.clone().sub(t1).normalize(),palm=hx.clone().multiplyScalar(-s*.55).addScaledVector(hz,-.85).normalize(),zz=dir.clone().cross(palm).multiplyScalar(-s).normalize();
    const tb=new T.Matrix4().makeBasis(dir.clone().negate().cross(zz),dir.clone().negate(),zz).setPosition(t1),tc=new T.Matrix4().makeBasis(dir.clone().negate().cross(zz),dir.clone().negate(),zz).setPosition(t2);
    const rel=bind['hand'+S].clone().invert().multiply(tb),base=new T.Object3D();base.applyMatrix4(rel);hand.add(base);const th=make('thumb'+S,base,[0,0,0]),th2=make('thumb2'+S,th,[0,-t1.distanceTo(t2),0]);share(th,fing);share(th2,fing);
    bind['thumb'+S]=tb.multiply(curl(.22));bind['thumb2'+S]=tc.multiply(curl(.30));
    sides.push({s,clav,arm,fore,hand,fing,thigh,shin,foot,toe,shoulder:shoulderAt(s)})
  }
  const inverses=[];for(const n of D.bones){bones.push(n==='lip'?smile:by[n]);inverses.push((bind[n]||new T.Matrix4()).clone().invert())}
  return {root,body,hip,trunk,chest,neck,head,eyes,lip,jaw,smile,sides,skeleton:new T.Skeleton(bones,inverses)}
}
const CUTS=['crop','buzz','waves','curls','bun','fade','mohawk','braids','sweep'];
// scalp shade, beard shade, and the height band over which hair fades into skin
const cutLook={bald:[.16,1.0,1.02],buzz:[.86,1.0,1.02],fade:[.80,1.556,1.632],crop:[.94,1.505,1.575],waves:[.95,1.0,1.02],curls:[.95,1.0,1.02],bun:[.92,1.0,1.02],mohawk:[.66,1.55,1.63],braids:[.35,1.0,1.02],sweep:[.92,1.530,1.598]};
const dot3=c=>{const q=col(c);return q.r*.3+q.g*.6+q.b*.1};
const V3=c=>{const q=col(c);return V(q.r,q.g,q.b)};
function athlete(scene,p,kit,quality){
  const D=hasModel()&&item('athlete');if(!D)return plainAthlete(scene,p,kit,quality);
  const k={...makerKit(p,kit)},keep=p.role==='GK',low=quality==='low',faceId=portraitOf(p),rng=seedRandom(418+Number(p.id||0)*16421);
  const long=keep||p.sleeves==='long'||(!p.sleeves&&kit.sleeves==='long');k.sleeves=long?'long':'short';
  const style=typeof p.hairStyle==='number'?CUTS[p.hairStyle%CUTS.length]:(p.hairStyle||CUTS[((abs(Number(p.id))||0)*11+3)%CUTS.length]);
  const pick=(v,d)=>v&&v!=='none'?(v===true?'#ffffff':v):d,glove=pick(p.gloves,keep?'#f4f7fa':null),band=pick(p.headband,null),wrist=pick(p.wrist,null);
  const build=({lean:-1,slim:-1.1,athletic:0,strong:1.05,stocky:1.35})[p.build]||0;
  const r={keep,long,bulk:build*.0062,hairCut:style!=='bald'&&cutLook[style]?style:null,band:!!band,lod:-1,geos:[],id:p.id,low};
  r.shape=headShape(D,faceId);const S=r.shape,mean=side=>{const m=[0,0,0];let n=0;for(const i of D.eye)if(D.bverts[i*4]*side>0){n++;for(let c=0;c<3;c++)m[c]+=S[i*3+c]}return m.map(x=>x/max(1,n))};
  r.eyeL=mean(1);r.eyeR=mean(-1);r.eyeY=(r.eyeL[1]+r.eyeR[1])/2;
  r.pieces=['head',glove?(long?null:'arms'):long?'hands':'armhand','legs',long?'jersey_long':'jersey_short','shorts','rib','socks','boots','studs','eyes','lashes','teeth','teeth2','gullet',glove&&'gloves',p.captain&&(long?'band_long':'band_short'),wrist&&'wrist',band&&'headband',k.collar==='polo'&&'collar'].filter(Boolean);
  // colours
  const solar=(p.bootStyle&&p.bootStyle!=='team'?p.bootStyle:kit.bootStyle)==='solar',boots=p.boots||kit.boots||['#ff5a3c','#f7fbff','#e6f23a','#1d1b28','#5fdcf6'][Math.floor(rng()*5)];
  const contrast=isLight(boots)?'#1b2436':'#f4f8fb',tint=[solar?'#f2385a':boots,solar?'#ffd23f':contrast,solar?'#241338':isLight(boots)?'#20283a':'#dfe5ea',solar?'#0fe0dd':contrast,glove||'#ffffff',k.trim&&k.trim!==glove?k.trim:'#18303a',wrist||'#ffffff',band||'#ffffff'].map(V3);
  const D3=D.faces.iris,ic=V((D3[faceId*3]/255)**2.2,(D3[faceId*3+1]/255)**2.2,(D3[faceId*3+2]/255)**2.2),light=max(ic.x,ic.y,ic.z),fairSkin=dot3(p.skin||'#ba7450')>.36,blue=fairSkin&&ic.z>ic.x*.86,iris=blue?V(.13,.24,.36):fairSkin&&light>.16&&ic.y>ic.x*.66?V(.17,.17,.07):fairSkin&&light>.12?V(.17,.085,.03):V(.075,.034,.014);
  const scale0=low?.5:quality==='high'?1.5:1,sheetScale=low?.5:1,man=playerSheet(p,k,sheetScale),look=cutLook[style]||cutLook.crop;let kitRef=kitFor(k,scale0),manTex=man.t;
  const u={tKit:{value:kitRef.t},tKitN:{value:sheet('kitN')},tKitM:{value:sheet('kitM')},tSkin:{value:sheet('skin',true)},tSkinN:{value:sheet('skinN')},tSkinM:{value:sheet('skinM')},tHair:{value:sheet('hair')},tMan:{value:manTex},
    uSkin:{value:V3(p.skin||'#ba7450')},uHair:{value:V3(p.hair||'#35201a').max(V(.0165,.0135,.0125))},uIris:{value:iris},uTint:{value:tint},uHead:{value:new T.Vector4(look[0],unit((man.full-.34)/.4)*(p.beard?1:.55),look[1],look[2])},uWear:{value:new T.Vector4(0,0,0,0)},uSway:{value:new T.Vector4(0,0,0,0)},uLift:{value:0}};
  const mats=[skinMaterial(u,false,low),skinMaterial(u,true,low)];alive++;
  Object.assign(r,buildSkeleton(D,r));
  const object=new T.SkinnedMesh(new T.BufferGeometry(),mats);object.add(r.root);object.bindMode='attached';object.bind(r.skeleton,new T.Matrix4());object.frustumCulled=false;object.name='player';
  r.uniforms=u;r.object=object;r.fold=[];r.stains=0;r.paint={p,k,man,done:false};
  // everything this player owns goes with the first material that is released
  let gone=false;const free=mats[0].dispose.bind(mats[0]);
  mats[0].dispose=()=>{free();if(gone)return;gone=true;for(const g of r.geos)if(g&&g!==object.geometry)g.dispose();const t=u.tMan.value;t.dispose();t.image.width=t.image.height=1;kitDone(kitRef);leave()};
  const height=Number(p.height),scale=height?clamp(height,154,205)/173:(.97+rng()*.1)*(keep?1.052:1);
  object.scale.setScalar(scale);r.head.scale.setScalar(pow(scale,-.45));
  Object.assign(r,{scale,blinkOffset:rng()*4,runner:(rng()-.5)*1.9,turn:PI/2-(p.angle||0),phase:rng()*TAU,speed:0,kickSide:rng()>.5?1:-1,lastKick:0});
  const update=object.updateMatrixWorld;object.updateMatrixWorld=function(f){secondary(r);update.call(this,f)};
  setLod(r,low?2:1);scene.add(object);return r
}
function setLod(r,L){
  if(r.lod===L)return;const D=item('athlete');if(!D)return;
  if(!r.geos[L])r.geos[L]=buildGeometry(D,r,L);
  r.object.geometry=r.geos[L];r.lod=L;
  if(!L&&!r.paint.done&&!r.low){r.paint.done=true;const m=playerSheet(r.paint.p,r.paint.k,2),t=r.uniforms.tMan.value;r.uniforms.tMan.value=m.t;t.dispose();t.image.width=t.image.height=1}
}
// Called every frame with the player's height on screen in pixels. Building a level costs a few milliseconds, so close
// ups are made one per frame, and the limits overlap a little to stop flicker.
let built=0;
function athleteLod(r,px){
  if(!r?.geos||!r.uniforms)return;
  const L=r.lod,want=r.low?(px>(L<2?95:115)?1:2):px>(L===0?270:310)?0:px>(L<2?84:96)?1:2;if(want===L)return;
  if(!r.geos[want]){const t=performance.now();if(t-built<14&&want===0&&L>=0&&L<2)return;setLod(r,want);built=performance.now();return}
  setLod(r,want)
}
// Small motion the animation does not know about: jaw from the lip bone, lids over the eyeball, cloth lag at the hems.
const swayQ=new T.Quaternion(),swayV=V();
function secondary(r){
  // the animation shapes one lip bone. Wide means a grin: corners out and up, cheeks lifted, jaw a little less open
  const now=r.clock??performance.now()/1000,gap=now-(r.easeAt??-9),ease=k=>gap<0||gap>.3?1:1-exp(-gap*k),eJ=ease(26),eG=ease(14),eL=ease(16);r.easeAt=now;
  const {x:lx,y:ly}=r.lip.scale,grin=unit((lx-1.015)/.085),open=clamp((ly-1)*.16*(1-.50*grin),0,.22);r.jaw.rotation.x+=(open-r.jaw.rotation.x)*eJ;
  const e0=r.smile,k0=(r.grin||0)+(grin-(r.grin||0))*eG;r.grin=k0;e0.position.y=RIG.lip[1]+.0085*k0;e0.position.z=-.0028*k0;e0.scale.x=1+.42*k0;
  // raised arms take the shirt up with them
  let up=0;for(const l of r.sides){const q=l.arm.quaternion;up+=unit((2*(q.x*q.x+q.z*q.z)-1.05)/.85)*.5}
  const lift=r.uniforms.uLift;lift.value+=(up-lift.value)*eL;
  const shut=1-unit(r.eyes.scale.y);r.eyes.position.z=.0012*shut;
  const o=r.object,t=r.clock||0,q=r.trail||(r.trail={x:o.position.x,z:o.position.z,t,vx:0,vz:0,y:o.position.y,sx:0,sz:0});const dt=t-q.t;
  if(dt>.001){
    const k=1/max(dt,.008);let vx=(o.position.x-q.x)*k,vz=(o.position.z-q.z)*k;if(vx*vx+vz*vz>150){vx=q.vx;vz=q.vz}
    const e=1-exp(-dt*7);q.vx+=(vx-q.vx)*e;q.vz+=(vz-q.vz)*e;q.x=o.position.x;q.z=o.position.z;q.t=t;
    // air pushes the loose hem against the run, seen from the body
    swayV.set(-q.vx,0,-q.vz).applyQuaternion(swayQ.copy(o.quaternion).invert());const u=r.uniforms.uSway.value,s=min(1,sqrt(q.vx*q.vx+q.vz*q.vz)/7);
    u.x+=(clamp(swayV.x*.0022,-.014,.014)-u.x)*e;u.y+=(clamp(swayV.z*.0024,-.018,.014)-u.y)*e;u.z=.0007+.0035*s;u.w=t%600
  }
}
function wearCloth(r,p,t,m){
  r.clock=t;const w=r.uniforms.uWear.value,wet=m&&['rain','storm'].includes(m.weather)?1:0,energy=unit(p.tired||0),wear=!!(m?.phase==='play'&&((p.slide||0)>.35||(p.fall||0)>.23));
  if(wear&&!r.dirty&&r.stains<3){r.stains++;r.mud=.30+.22*r.stains}
  r.dirty=wear;w.x+=((r.mud||0)-w.x)*.12;w.y+=(wet-w.y)*(m?.phase==='play'?.004:.02);if(wet&&w.y<.35)w.y=.35;w.z+=(max(energy*.85,wet*.9)-w.z)*.05
}
// ---- Match ball --------------------------------------------------------------------------------------------
// Eight thermo-bonded panels with curved seams, a fine grip texture, and four-blade marks where they meet.
// The art is worked out once on a sphere map; the ball colour tints the panels.
function ballArt(){
  if(sheets.ballN)return;
  const w=1024,h=512,H=new Float32Array(w*h),mk=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},A=mk(),B=mk(),K=mk(),N=mk(),ctx=c=>c.getContext('2d'),a=ctx(A).createImageData(w,h),b=ctx(A).createImageData(w,h),k0=ctx(A).createImageData(w,h),n=ctx(A).createImageData(w,h);
  const st=(x,p,q)=>smooth((x-p)/(q-p));
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const th=PI*(j+.5)/h,ph=TAU*(i+.5)/w,s=sin(th),x=-cos(ph)*s,y=cos(th),z=sin(ph)*s,o=j*w+i,k=.62;
    const fx=abs(x+k*y*z*(1-x*x)),fy=abs(y+k*z*x*(1-y*y)),fz=abs(z+k*x*y*(1-z*z)),d=min(fx,fy,fz);
    // blades around the six axis points
    let blade=0,rimB=0;
    for(const [u,p,q] of [[x,y,z],[y,z,x],[z,x,y]]){
      const c=abs(u);if(c<.72)continue;const r=Math.acos(min(1,c)),t=Math.atan2(q*Math.sign(u),p*Math.sign(u)),v=cos(4*t+r*5.2+.6)-(.10+r*1.05);
      blade=max(blade,st(v,.0,.05)*st(r,.70,.66)*st(r,.055,.075));rimB=max(rimB,st(v,-.20,-.16)*st(v,-.07,-.11)*st(r,.62,.56)*st(r,.12,.17))
    }
    const seam=exp(-pow(d/.0135,2)),grip=sin(x*150)*sin(y*150)*sin(z*150);
    H[o]=-seam*1.0+grip*.055*(1-seam)-blade*.02;
    const grime=.985-.05*st(d,.05,.0)+.012*sin(x*9+y*7)*sin(z*8),q=o*4,e=1-.62*seam,ink=[20,28,52],teal=[52,196,178],rim=rimB*(1-blade);
    for(let m=0;m<3;m++){const v=250*grime;a.data[q+m]=ramp(ramp(v,ink[m],blade),teal[m],rim)*e;b.data[q+m]=v*e;k0.data[q+m]=ramp(238,teal[m],rim)*e}
    a.data[q+3]=b.data[q+3]=255;k0.data[q+3]=255*max(blade,rim)
  }
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const s=max(.12,sin(PI*(j+.5)/h)),q=(j*w+i)*4,l=H[j*w+(i+w-1)%w],r=H[j*w+(i+1)%w],u=H[max(0,j-1)*w+i],d=H[min(h-1,j+1)*w+i],nx=-(r-l)*1.15/s,ny=(d-u)*1.15,m=1/sqrt(nx*nx+ny*ny+1);
    n.data[q]=127.5+127.5*nx*m;n.data[q+1]=127.5+127.5*ny*m;n.data[q+2]=127.5+127.5*m;n.data[q+3]=255
  }
  ctx(A).putImageData(a,0,0);ctx(B).putImageData(b,0,0);ctx(K).putImageData(k0,0,0);ctx(N).putImageData(n,0,0);
  for(const [k,c,srgb] of [['ballA',A,1],['ballN',N,0]]){const t=new T.CanvasTexture(c);t.wrapS=T.RepeatWrapping;t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;t.anisotropy=4;t.userData.shared=true;sheets[k]=t}
  sheets.ballA.userData.plain=B;sheets.ballA.userData.marks=K
}
function soccerBall(tint="#ffffff"){
  ballArt();alive++;
  const light=isLight(tint);let map=sheets.ballA,own=null;
  if(!light){
    // a dark ball keeps its marks bright: paint the colour in and lay the marks on top
    const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d');fill(g,tint,0,0,1024,512);g.globalCompositeOperation='multiply';g.drawImage(sheets.ballA.userData.plain,0,0);g.globalCompositeOperation='source-over';g.drawImage(sheets.ballA.userData.marks,0,0);
    map=own=new T.CanvasTexture(c);own.wrapS=T.RepeatWrapping;own.colorSpace=T.SRGBColorSpace;own.anisotropy=4;own.userData.shared=true
  }
  const m=new T.MeshStandardMaterial({map,normalMap:sheets.ballN,roughness:.36,metalness:0,color:col(light?tint:'#ffffff')});
  m.normalScale.set(.9,.9);const free=m.dispose.bind(m);let gone=false;m.dispose=()=>{free();if(!gone){gone=true;if(own){own.dispose();own.image.width=own.image.height=1}leave()}};
  const obj=new T.Group();mesh(obj,new T.SphereGeometry(1,40,28),m);return obj
}
Object.assign(SCG,{RIG,shoulderAt,kitTexture,makerKit,agedCloth,faceAtlas,makeFace,athlete,plainAthlete,athleteLod,kitSheet,playerSheet,soccerBall});
})();
