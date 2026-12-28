import * as T from './three.module.min.js'
import {craft} from './items.js'
import {palettes} from './pet.js'
const {PI,cos,sin,sqrt}=Math,full=2*PI
const swatches=['#ff865c','#41b781','#13bdcb','#a477e9','#54abf6','#fc6034','#8495ed','#f868a5','#395fa5','#593795']
const cream='#fff6d9',gold='#ffbf42',light='#fff4a6',leaf='#61cc87'
const blend=(a,b,f)=>'#'+new T.Color(a).lerp(new T.Color(b),f).getHexString()
function enamel(color,base,zone){
 const c=document.createElement('canvas');c.width=1024;c.height=640
 const a=c.getContext('2d'),grad=a.createLinearGradient(0,0,0,c.height)
 for(const [p,v]of [[0,base],[.19,blend(base,cream,.65)],[.47,base],[.78,blend(color,base,.37)],[1,color]])grad.addColorStop(p,v)
 a.fillStyle=grad;a.fillRect(0,0,1024,640)
 const fill=(k,x,y,rx,ry=rx,r=0)=>{a.beginPath();a.ellipse(x,y,rx,ry,r,0,full);a.fillStyle=k;a.fill()}
 const diamond=(x,y,r,k)=>{a.fillStyle=k;a.beginPath();a.moveTo(x,y-r);a.quadraticCurveTo(x+1,y-1,x+r*.72,y);a.quadraticCurveTo(x+1,y+1,x,y+r);a.quadraticCurveTo(x-1,y+1,x-r*.72,y);a.quadraticCurveTo(x-1,y-1,x,y-r);a.fill()}
 for(let i=0;i<2450;i++)fill(i%2?'#ffffff64':'#bd6a6723',i*132.827%1024,Math.abs(1440*sin(i*.24152))%640,.5+i%4*.34)
 for(const d of [1,-1]){
  a.save();a.translate(0,d>0?0:640);a.scale(1,d)
  for(let [f,y] of [[gold,198],[cream,195],[color,190]]){
   a.fillStyle=f;a.beginPath();a.moveTo(0,0)
   for(let i=0;i<=1024;i+=2)a.lineTo(i,y+15*cos(i*full/64))
   a.lineTo(1024,0);a.fill()
  }
  for(let i=-1;i<=16;i++){
   const x=i*64
   fill(blend(base,color,.34),x,166,19,26)
   fill(cream,x,179,9,10);fill(gold,x,179,5,6)
   diamond(x+32,137,20,light)
   fill(cream,x+32,207,3,3)
   diamond(x,248,11,light)
   fill(color,x+32,256,11,12);fill('#ffffffa8',x+28,251,3)
   fill('#ffa924',x+16,229,2,2)
   for(const side of [-1,1])fill(cream,x+side*14,105,4,13,.65*side)
  }
  a.restore()
 }
 for(let j=0;j<32;j++){
  const x=32*j
  if(j%2)diamond(x,320,15,cream)
  else{fill(color,x,320,6);fill(gold,x,320,3);for(const s of [-1,1])fill(cream,x,320+s*23,3)}
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping
 return t
}
function emblem(k,zone,fg){
 const {dot,sparkle,flower,cord,ring}=k,z=.868
 if(zone===0){
  dot(cream,0,0,z,.153,.159,.031)
  dot(fg,0,-.035,z+.025,.083,.065,.029)
  for(let i=-1;i<2;i++)dot(fg,.077*i,.079-.026*Math.abs(i),z+.023,.033,.043,.025,-i*.35)
 }else if(zone===1){
  cord(gold,.012,[0,-.118,z],[0,-.018,z],[.038,.067,z])
  for(let i of [-1,1])dot(i>0?'#c4ff85':leaf,i*.066,.026+i*.047,z,.049,.092,.035,-i*.81)
 }else if(zone===2){
  for(let i=-2;i<=2;i++)dot(i%2?cream:'#ffbba2',.046*i,.024,z-.006*Math.abs(i),.04,.121,.039,-i*.39)
  dot(light,0,-.088,z+.047,.049)
 }else if(zone===3){
  for(let i=-1;i<=1;i++)dot(i?'#f3cafc':'#9afcff',.068*i,-.017*Math.abs(i),z-.027*Math.abs(i),.046,.134-.02*Math.abs(i),.048,-i*.57)
  sparkle(cream,.047,.062,z+.056,.031)
 }else if(zone===4){
  for(let i=0;i<6;i++){
   const a=full*i/6
   dot(cream,.066*sin(a),.066*cos(a),z,.016,.084,.019,-a)
   dot(light,.132*sin(a),.132*cos(a),z,.022)
  }
  dot('#a5feff',0,0,z+.021,.054)
 }else if(zone===5){
  dot('#ff7645',-.007,.025,z,.08,.133,.03,-.33);dot('#ffd447',.019,-.043,z+.021,.085,.091,.026,.47)
  dot(cream,0,-.07,z+.045,.044,.056,.025)
 }else if(zone===6){
  for(let i=-1;i<=1;i++)dot(cream,i*.073,-.018-Math.abs(i)*.029,z,.072,.079,.044)
  sparkle(gold,.104,.098,z,.057)
 }else if(zone===7){
  flower('#ff90bc',0,0,z,.129);dot(light,0,0,z+.048,.036)
 }else if(zone===8){
  for(let i=-5;i<=5;i++)dot(light,-.094*cos(i*.43),.106*sin(i*.43),z,.039,.039-.005*Math.abs(i),.026,-i*.43)
  sparkle(cream,.072,.021,z+.025,.067)
 }else{
  dot('#ff979f',0,0,z,.094)
  ring(light,0,0,z+.061,.15,.015,false,.32)
  sparkle(cream,.1,.103,z,.042)
 }
}
export function makeEgg(s,zone=0){
 zone=zone>=0&&zone<10?zone:0
 const root=new T.Group(),pivot=new T.Group();root.add(pivot)
 const color=blend(swatches[zone],palettes.color[s.color]||'#ffa464',.34)
 const base=blend(palettes.accent[s.accent]||cream,cream,.43)
 const tex=enamel(color,base,zone)
 const geom=new T.SphereGeometry(1,56,40),vs=geom.attributes.position
 for(let i=0;i<vs.count;i++){
  const y=vs.getY(i),r=.78-y*.125
  vs.setXYZ(i,vs.getX(i)*r,y*1.08,vs.getZ(i)*r)
 }
 geom.computeVertexNormals()
 const mat=new T.MeshStandardMaterial({map:tex,roughness:.31,metalness:.035})
 const pearl=new T.Mesh(geom,mat);pearl.castShadow=true;pearl.receiveShadow=true;pivot.add(pearl)
 const kit=craft(pivot),{ring,dot,cord}=kit
 // Pearl filigree, a fired-enamel brooch and two graduated gold bezels.
 for(const h of [-.51,.58]){
  const y=h*1.08,r=(.78-.125*h)*sqrt(1-h*h)
  ring(gold,0,y,0,r,.017)
  for(let j=0;j<28;j++){
   const a=full*j/28
   dot(j%2?light:cream,r*sin(a),y,r*cos(a),j%2?.023:.035)
  }
 }
 const fg=blend(swatches[zone],'#2e123e',.42)
 dot(gold,0,0,.748,.24,.24,.091)
 dot(cream,0,0,.778,.213,.213,.065)
 dot(fg,0,0,.801,.188,.188,.053)
 ring(gold,0,0,.83,.19,.012,false)
 for(let i=0;i<12;i++)dot(light,.218*sin(i*PI/6),.218*cos(i*PI/6),.799,.019)
 emblem(kit,zone,fg);kit.finish()
 const seat=craft(root)
 // Tiny spring leaves support the shell while it rocks.
 for(let i=0;i<18;i++){
  const a=full*i/18
  seat.dot(i%2?leaf:'#429d72',.59*sin(a),.136,.59*cos(a),.123,.067,.308,0,a,-.336)
  if(i%3===0)seat.flower(i%2?cream:'#ff8c99',.667*sin(a),.152,.667*cos(a),.096)
 }
 seat.ring('#dd9049',0,.096,0,.583,.084);seat.finish()
 const cracks=[]
 for(let i=0;i<3;i++){
  const line=craft(pivot),path=[]
  for(let j=0;j<=6;j++){
   const y=.984-j*.097-i*.042,r=(.78-y*.125)*sqrt(1-y*y)+.008,a=(i-1)*.636+.132*(j%2)+.058*sin(i*13+j)
   path.push([r*sin(a),1.08*y,r*cos(a)])
  }
  line.cord('#944f48',.014,...path);line.cord('#ffffaf',.008,...path.map(([x,y,z])=>[x-.008,y+.008,z+.008]))
  line.finish().visible=false;cracks.push(line.node)
 }
 const stars=[]
 for(let j=0;j<8;j++){
  const fx=craft(root)
  fx.sparkle(j%2?light:cream,0,0,0,.078);stars.push(fx.finish())
 }
 let stage=0,hit=0,t0=0,last=''
 root.userData.tap=n=>{stage=n;hit=t0;cracks.forEach((c,i)=>c.visible=n>i)}
 root.userData.animate=(t,a='idle')=>{
  const shake=a==='shake'
  if(shake&&last!==a)hit=t
  last=a;t0=t
  const dt=t-hit,burst=stage?Math.max(0,1-dt/.68):0
  const amp=shake?.112+.033*stage:.033
  pivot.rotation.z=amp*sin(t*(shake?30:3))
  pivot.rotation.y=.081*sin(t*2.23)
  pivot.position.set(0,1.145+(shake?.122*Math.abs(sin(t*14)):0)+.019*sin(t*3.2),0)
  mat.emissive.setRGB(.36*burst,.18*burst,.034*burst)
  stars.forEach((o,i)=>{
   const a=i*full/8+t*.34,dist=.93+.107*sin(3*t+i)+burst*.327
   o.position.set(dist*sin(a),1.29+dist*.858*cos(a)+.132*sin(4*t+i),.34+.28*cos(2*a))
   o.rotation.z=t*.72+i*.39;o.scale.setScalar(.165+.67*(.5+.5*sin(4*t+i*5))**3+.625*burst)
  })
 }
 root.userData.animate(0)
 root.userData.dispose=()=>{tex.dispose();root.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})}
 return root
}
