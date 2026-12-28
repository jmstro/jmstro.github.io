// The cove workshops. Skin colors and models are shared across the shop, rooms and peer visits.
import * as T from './three.module.min.js'
const themes=[
 ['Berry','#f46483','#ffb795','#be355f','#6eaf96','#ffd554'],
 ['Lagoon','#11bbbb','#8aebdf','#256895','#f49969','#fff1a3'],
 ['Sunset','#ff9854','#ffdf79','#b95741','#73bfc5','#f25565'],
 ['Lilac','#a483f0','#e8b6ff','#66449e','#7ad9b4','#ffc783'],
 ['Clover','#6ec670','#c9e88d','#30816d','#ff9476','#ffde6e']
]
const collection=[
 ['Ball',75,'race','Toys'],['Bed',250,'sleep','Home'],['Slide',610,'flip','Toys'],['Trampoline',750,'jump','Toys'],
 ['Pool',2500,'swim','Garden'],['TV',475,'dance','Home'],['Sofa',420,'sit','Home'],['Beanbag',185,'roll','Home'],
 ['Table',160,'eat','Home'],['Plant',95,'sniff','Garden'],['Xylophone',280,'dance','Toys'],['Teddy',190,'cuddle','Toys'],
 ['Bookcase',525,'curious','Home'],['Lamp',145,'yawn','Home'],['Aquarium',680,'wave','Home'],['Rocking Horse',450,'happy','Toys'],
 ['Tent',600,'shy','Garden'],['Cupcake Stand',345,'eat','Home'],['Bath',325,'bath','Home'],['Windmill',225,'spin','Garden']
]
const outfits=[
 ['Bow tie',100,'Neck'],['Scarf',150,'Neck'],['Bell',140,'Neck'],['Star medal',275,'Neck'],
 ['Crown',520,'Head'],['Party hat',190,'Head'],['Beret',220,'Head'],['Daisies',175,'Head'],['Specs',250,'Head'],
 ['Sailor suit',350,'Outfit'],['Star tunic',400,'Outfit'],['Pinafore',390,'Outfit'],['Duffle coat',460,'Outfit'],
 ['Rain boots',175,'Feet'],['Bunny slippers',225,'Feet']
]
export const furniture=themes.flatMap(([prefix],t)=>collection.map(([n,price,act,category],type)=>({name:prefix+' '+n,price,act,category,type,theme:t})))
export const clothes=[null,...themes.flatMap(([prefix],t)=>outfits.map(([n,price,category],type)=>({name:prefix+' '+n,price,category,type,theme:t})))]
const PI=Math.PI,sin=Math.sin,cos=Math.cos,ivory='#fff5d8',white='#fffdfa',gold='#ffbb39',wood='#c97747',oak='#f4b878',ink='#593a42',sky='#8ce6f4',sea='#1f9fcf',rose='#ff7f84',leaf='#459c65',mint='#8cd675'
const v=(...p)=>new T.Vector3(...p)
const sphere=new T.SphereGeometry(1,14,10),small=new T.SphereGeometry(1,9,6),unit=new T.BoxGeometry(1,1,1,5,5,5)
const star=(()=>{
 const s=new T.Shape()
 for(let i=0;i<10;i++){let a=i*PI/5,r=i%2?.54:1;s[i?'lineTo':'moveTo'](sin(a)*r,cos(a)*r)}
 s.closePath()
 return new T.ExtrudeGeometry(s,{depth:.18,bevelEnabled:true,bevelThickness:.104,bevelSize:.096,bevelSegments:2})
})()
// Bake fixed pieces into one vertex-colored draw per moving assembly.
export function craft(parent,x=0,y=0,z=0){
 const node=new T.Group(),xyz=[],normals=[],rgb=[],ix=[]
 node.position.set(x,y,z);parent.add(node)
 const m=new T.Matrix4(),n=new T.Matrix3(),p=v(),q=new T.Quaternion(),e=new T.Euler()
 function piece(g,c,x,y,z,w=1,h=1,d=1,roll=0,yaw=0,pitch=0){
  const col=new T.Color(c),pos=g.attributes.position,normal=g.attributes.normal,base=xyz.length/3
  m.compose(v(x,y,z),q.setFromEuler(e.set(pitch,yaw,roll,'YXZ')),v(w,h,d));n.getNormalMatrix(m)
  for(let i=0;i<pos.count;i++){
    p.fromBufferAttribute(pos,i).applyMatrix4(m);xyz.push(p.x,p.y,p.z)
    p.fromBufferAttribute(normal,i).applyMatrix3(n).normalize();normals.push(p.x,p.y,p.z)
    rgb.push(col.r,col.g,col.b)
  }
  if(g.index){for(let i of g.index.array)ix.push(i+base)}else for(let i=0;i<pos.count;i++)ix.push(i+base)
 }
 function dot(c,x,y,z,w,h=w,d=w,r=0,a=0,t=0){piece(Math.max(w,h,d)<.087?small:sphere,c,x,y,z,w,h,d,r,a,t)}
 function box(c,x,y,z,w,h,d,r=0,a=0,t=0){
   let g=unit.clone(),s=g.attributes.position,N=g.attributes.normal,L=v(),b=Math.min(w,h,d)*.24
   // Rounded wooden blocks with a flat front face and a soft edge.
   const lo=v(-w/2+b,-h/2+b,-d/2+b),hi=v(w/2-b,h/2-b,d/2-b)
   for(let i=0;i<s.count;i++){
     p.set(s.getX(i)*w,s.getY(i)*h,s.getZ(i)*d)
     L.copy(p).clamp(lo,hi);p.sub(L).normalize()
     N.setXYZ(i,p.x,p.y,p.z);p.multiplyScalar(b).add(L);s.setXYZ(i,p.x,p.y,p.z)
   }
   piece(g,c,x,y,z,1,1,1,r,a,t)
 }
 function cyl(c,x,y,z,w,h,b=w,r=0,a=0,t=0){piece(new T.CylinderGeometry(w,b,h,22),c,x,y,z,1,1,1,r,a,t)}
 function ring(c,x,y,z,r,t,flat=true,aspect=1,yaw=0){piece(new T.TorusGeometry(r,t,8,28),c,x,y,z,1,aspect,1,0,yaw,flat?PI/2:0)}
 function cord(c,rad,...path){piece(new T.TubeGeometry(new T.CatmullRomCurve3(path.map(a=>v(...a))),Math.max(6,path.length*3),rad,7,false),c,0,0,0)}
 function sparkle(c,x,y,z,r,a=0){piece(star,c,x,y,z,r,r,r,a)}
 function flower(c,x,y,z,r){for(let i=0;i<6;i++){let a=i*PI/3;dot(c,x+sin(a)*r*.55,y+cos(a)*r*.55,z,r*.292,r*.533,r*.31,-a)}dot(gold,x,y,z+r*.17,r*.395)}
 function finish(){
  const g=new T.BufferGeometry(),mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.65})
  for(const [k,a] of [['position',xyz],['normal',normals],['color',rgb]])g.setAttribute(k,new T.Float32BufferAttribute(a,3))
  g.setIndex(ix);const mesh=new T.Mesh(g,mat);mesh.castShadow=true;mesh.receiveShadow=true;node.add(mesh)
  return node
 }
 return {node,dot,box,ring,cyl,cord,sparkle,flower,finish}
}
function destroy(root){
 root.removeFromParent()
 root.traverse(n=>{n.geometry?.dispose();n.material?.dispose()})
}
// Embroidered crests for the five workshops. Small meshes are batched with the host toy.
function pattern(kit,theme,primary,secondary,metal){
 const {dot,sparkle}=kit
 return (x,y,z,r,flat=false)=>{
  const shape=(c,i,j,w,h=w,a=0,layer=0)=>{
   if(flat)dot(c,x+i*r,y+layer*r,z-j*r,w*r,.12*r,h*r,0,a)
   else dot(c,x+i*r,y+j*r,z+layer*r,w*r,h*r,.12*r,a)
  }
  if(theme===0){
   shape('#dc3055',0,-.11,.72,.75)
   for(let s of [-1,1])shape('#ff536a',s*.23,.06,.57,.64,-s*.35,.09)
   for(let s=-1;s<=1;s++)shape('#439767',s*.34,.585,.213,.392,-s*1.03,.18)
   for(let s of [-1,1])for(let j=0;j<2;j++)shape(ivory,s*(.346-.16*j),.109-.44*j,.072,.101,.1*s,.23)
  }else if(theme===1){
   for(let s=-2;s<=2;s++)shape(s%2?'#ffc583':'#fff2c7',s*.267,.189-.091*Math.abs(s),.257,.772-.036*Math.abs(s),-s*.418,.18-Math.abs(s)*.085)
   shape('#f38969',0,-.60,.444,.198,0,.215);shape('#fffef0',0,-.467,.231,.231,0,.309)
  }else if(theme===2){
   for(let i=0;i<8;i++){const a=i*PI*.25;shape('#f87740',sin(a)*.763,cos(a)*.763,.125,.242,-a)}
   shape('#ffd23f',0,0,.578,.578,0,.12);shape(ivory,-.21,.197,.122,.198,-.62,.26)
  }else if(theme===3){
   for(let i=-4;i<=4;i++){const a=i*.49;shape('#ffe684',.234-.684*cos(a),.654*sin(a),.261-.031*Math.abs(i),.307,-a,.043)}
   if(flat)shape(ivory,.392,0,.174,.225)
   else sparkle(ivory,x+r*.381,y,z+r*.09,.31*r)
  }else{
   for(let i=0;i<4;i++){const a=i*PI/2+.58;shape(i%2?'#3e9d65':'#64c66a',sin(a)*.485,cos(a)*.485,.359,.516,-a)}
   shape('#ffe891',0,0,.28,.28,0,.152)
  }
 }
}
export function object(i){
 const item=furniture[i]||furniture[0],group=new T.Group()
 group.name=item.name
 const [,A,B,C,D,E]=themes[item.theme]
 const kit=craft(group),{dot,box,ring,cyl,cord,sparkle,flower,finish}=kit
 let animate=()=>{}
 const sides=[-1,1]
 function legs(dx,dz,y=.17){
  for(let x of sides)for(let z of sides)cyl(wood,dx*x,y/2,dz*z,.073,y,.051,-x*.09,0,z*.09)
 }
 switch(item.type){
 case 0:{
  const k=craft(group,0,.351,0)
  k.dot(A,0,0,0,.352);k.ring(B,0,0,0,.323,.042)
  for(let j of sides){k.ring(C,0,j*.129,0,.313,.023);k.dot(B,0,j*.296,0,.206,.067,.206)}
  k.dot(ivory,0,.005,.351,.163,.16,.026);pattern(k,item.theme,A,B,E)(0,.005,.377,.121);k.dot(white,-.144,.18,.257,.054,.026,.032,-.5)
  k.finish();animate=t=>{k.node.rotation.z=.195*cos(t*2);k.node.rotation.y=.438*sin(t*1.4)}
  break
 }
 case 1:{
  legs(.592,.38)
  box(C,0,.209,0,1.45,.167,1.025);box(oak,-.653,.426,0,.14,.722,1.049)
  for(let j of sides){dot(E,-.657,.793,j*.438,.086);dot(wood,-.66,.481,j*.442,.09,.341,.09)}
  box(ivory,0,.359,0,1.388,.193,.99)
  box(A,.216,.458,0,.936,.173,1.034);box(B,-.153,.528,0,.217,.121,1.066)
  dot(white,-.416,.511,0,.227,.124,.42,-.304)
  for(let j=-1;j<=1;j++)sparkle(E,.249+j*.23,.457,.52,.062)
  break
 }
 case 2:{
  const ramp=new T.CatmullRomCurve3([[-.612,1,0],[-.376,.954,0],[.008,.522,0],[.394,.163,0],[.744,.132,0]].map(a=>v(...a)))
  const points=ramp.getPoints(15)
  points.slice(1).forEach((p,i)=>{let l=points[i];box(B,(p.x+l.x)/2,(p.y+l.y)/2,0,p.distanceTo(l)+.033,.082,.562,Math.atan2(p.y-l.y,p.x-l.x))})
  for(let j of sides){
   cord(A,.069,...points.filter((p,i)=>!(i%3)).map(p=>[p.x,p.y+.044,j*.29]))
   cord(C,.056,[-.704,.038,.248*j],[-.536,1.172,.248*j],[-.376,1.154,.248*j],[-.303,.887,.248*j])
   dot(E,-.511,1.197,.248*j,.078)
  }
  for(let k=0;k<4;k++)box(oak,-.683+k*.042,.145+.23*k,0,.142,.065,.527)
  break
 }
 case 3:{
  for(let j=0;j<7;j++){const a=j*PI*2/7;cyl(C,.593*sin(a),.178,.593*cos(a),.04,.327);dot(B,.593*sin(a),.044,.593*cos(a),.069,.043,.069)}
  cyl(ink,0,.339,0,.636,.054)
  ring(A,0,.375,0,.64,.097)
  ring(E,0,.376,0,.36,.016)
  for(let j=0;j<12;j++)dot(B,.643*sin(j*PI/6),.449,.643*cos(j*PI/6),.064,.024,.054)
  break
 }
 case 4:{
  cyl(B,0,.053,0,.79,.088)
  for(let j=0;j<3;j++)ring([C,A,B][j],0,.088+j*.116,0,.729,.091)
  cyl(sky,0,.236,0,.678,.092)
  ring(white,.19,.282,.095,.17,.012,true,.56)
  const duck=craft(group,.21,.288,.06)
  duck.dot(gold,0,.044,0,.141,.096,.11);duck.dot(E,-.069,.158,.024,.091);duck.dot(rose,-.156,.14,.049,.064,.032,.042)
  duck.dot(ink,-.101,.186,.106,.018);duck.finish()
  animate=t=>{duck.node.position.y=.298+.013*sin(2*t);duck.node.rotation.y=.25+.48*sin(t)}
  break
 }
 case 5:{
  legs(.467,.175)
  box(C,0,.521,0,1.317,.832,.467);box(A,0,.55,.05,1.301,.8,.445)
  box(ink,-.084,.544,.283,1.02,.669,.088)
  box('#28598d',-.084,.545,.312,.936,.581,.064)
  dot('#41629b',-.109,.524,.351,.358,.24,.018)
  dot(B,-.098,.538,.365,.182,.182,.02)
  ring(E,-.097,.536,.397,.299,.021,false,.229)
  for(let j of sides){dot(ivory,.531,.521+j*.129,.295,.067,.067,.047);cord(ink,.019,[.02,.923,0],[j*.233,1.184,0]);dot(E,j*.233,1.184,0,.053)}
  break
 }
 case 6:{
  legs(.517,.287)
  box(C,0,.217,0,1.44,.188,.852);box(A,0,.556,-.298,1.421,.765,.299,0,0,-.096)
  for(let j of sides){box(B,j*.27,.368,.035,.532,.228,.654);box(A,j*.627,.471,.031,.223,.413,.759);box(j>0?E:ivory,j*.317,.642,-.046,.36,.33,.166,-j*.229,0,-.164);dot(j>0?C:A,.311*j,.644,.042,.035)}
  break
 }
 case 7:{
  dot(A,0,.325,-.098,.62,.39,.479);dot(B,0,.244,.161,.576,.225,.409)
  dot(A,0,.498,-.278,.513,.397,.359);dot(C,0,.868,-.29,.081,.055,.068)
  cord(ivory,.014,[-.54,.208,.262],[0,.204,.571],[.54,.208,.262])
  flower(white,.337,.61,.011,.118)
  break
 }
 case 8:{
  legs(.463,.32,.572);box(wood,0,.568,0,1.27,.15,.89);box(oak,0,.647,0,1.313,.073,.918)
  box(A,.051,.694,.003,.363,.03,.937)
  cyl(C,.026,.756,0,.228,.126,.137);ring(B,.029,.815,0,.213,.027)
  for(let j=-1;j<=1;j++)dot([rose,E,D][j+1],j*.102,.834,.021+.041*j,.099)
  dot(ivory,-.369,.687,.051,.174,.021,.174);cyl(B,-.363,.774,.058,.094,.172,.075);ring(A,-.461,.787,.058,.054,.018,false)
  break
 }
 case 9:{
  cyl(A,0,.232,0,.336,.458,.221);cyl(ink,0,.454,0,.312,.03);ring(B,0,.431,0,.312,.052)
  flower(ivory,0,.261,.28,.1)
  for(let j=-2;j<=2;j++){
   let x=.195*j,y=1.16-.095*Math.abs(j),z=.147*cos(j*4)
   cord(leaf,.026,[0,.455,0],[x*.61,.734,z*.59],[x,y,z])
   dot(j%2?mint:leaf,x,y-.114,z,.136,.261,.11,-j*.434)
   if(j%2)flower(j<0?E:B,x,y+.156,z+.044,.171)
  }
  break
 }
 case 10:{
  for(let j of sides)box(oak,0,.083,j*.151,1.347,.115,.115)
  for(let j=0;j<8;j++){
   let x=-.569+.162*j
   box([A,rose,gold,E,mint,D,B,C][j],x,.187,0,.148,.078,.823-.05*j)
   for(let k of sides)dot(ink,x,.225,k*.145,.019)
  }
  for(let j of sides){cord(wood,.022,[j*.419,.276,.3],[j*.101,.259,-.141]);dot(C,j*.101,.273,-.141,.072)}
  break
 }
 case 11:{
  for(let j of sides){dot(A,j*.286,.924,0,.152);dot(B,j*.286,.928,.083,.09);dot(A,j*.318,.413,0,.134,.221,.142,j*.697);dot(A,j*.244,.173,.154,.177,.177,.205);dot(B,j*.244,.172,.331,.128,.109,.047)}
  dot(A,0,.397,0,.325,.379,.303);dot(B,0,.379,.167,.254,.266,.158)
  dot(A,0,.775,.018,.417,.344,.355);dot(ivory,0,.696,.32,.151,.119,.077)
  for(let j of sides)dot(ink,.153*j,.805,.352,.031,.042,.026)
  dot(ink,0,.731,.388,.067,.047,.033);sparkle(E,0,.417,.322,.098,.191)
  break
 }
 case 12:{
  box(C,0,.705,-.175,1.18,1.398,.102)
  for(let j of sides)box(oak,j*.536,.706,0,.097,1.412,.45)
  for(let j=0;j<4;j++)box(A,0,.063+j*.437,0,1.194,.099,.509)
  for(let k=0;k<3;k++)for(let j=0;j<6;j++){
   let x=-.387+j*.151,h=.231+.036*((k*3+j*5)%4),y=.114+k*.437+h/2
   box([B,E,D,rose,ivory,mint][(j+2*k)%6],x,y,.027,.135,h,.298)
   box(C,x,y+h*.177,.175,.102,.019,.02)
  }
  break
 }
 case 13:{
  cyl(C,0,.053,0,.223,.102,.276);cyl(oak,0,.564,0,.042,.986,.056)
  dot(B,0,.235,0,.131);dot(E,0,1.049,0,.247)
  cyl(A,0,1.129,0,.251,.386,.41)
  ring(B,0,.94,0,.402,.03);ring(B,0,1.315,0,.246,.024)
  for(let j=0;j<7;j++)dot(E,.315*sin(j*.898),1.112,.315*cos(j*.898),.067)
  cord(ink,.01,[.219,1.05,.039],[.219,.718,.039]);dot(gold,.219,.711,.039,.046)
  break
 }
 case 14:{
  box(C,0,.09,0,1.314,.179,.621);box(A,0,.889,0,1.312,.126,.623)
  box(sea,0,.503,-.102,1.254,.681,.332)
  box(sky,0,.505,.074,1.189,.618,.066)
  box(oak,0,.223,.159,1.19,.103,.274)
  for(let j=0;j<5;j++)dot(j%2?leaf:mint,-.466+.167*(j%2)+.168*j,.337,.132,.064,.19,.054,(j-2)*.221)
  for(let j=0;j<2;j++){
    let k=craft(group,0,.56,.223),co=j?E:A
    k.dot(co,0,0,0,.14,.095,.064);k.dot(j?B:D,-.144,0,0,.051,.078,.039);k.dot(ink,.084,.014,.057,.018)
    k.finish();const other=animate;animate=t=>{other(t);k.node.position.x=(j?1:-1)*.307*sin(t);k.node.position.y=(j?.677:.466)+.038*sin(t*3);k.node.rotation.y=PI/2*(1-(j?1:-1)*Math.tanh(cos(t)*5))}
  }
  break
 }
 case 15:{
  for(let j of sides){
   cord(wood,.054,[-.611,.222,j*.235],[0,.058,j*.235],[.626,.222,j*.235])
   for(let k of sides)cyl(C,j*.276,.339,k*.225,.066,.443,.045,-j*.175)
  }
  dot(B,0,.581,0,.484,.238,.293);dot(A,.014,.721,0,.241,.123,.309)
  dot(B,-.357,.873,0,.152,.36,.135,.394);dot(B,-.469,1.064,0,.244,.165,.167)
  for(let j of sides){dot(C,-.417,1.196,.079*j,.043,.119,.059,.24);dot(ink,-.511,1.094,j*.147,.029)}
  cord(A,.058,[.365,.684,0],[.532,.653,0],[.591,.442,0])
  break
 }
 case 16:{
  box(oak,0,.056,0,1.44,.094,1.144);box(C,0,.119,0,1.25,.068,1)
  for(let j of sides){
   box(j<0?A:B,j*.331,.624,0,.091,1.339,1.087,j*.545)
   for(let k of sides)cord(wood,.046,[j*.663,.082,k*.529],[-j*.094,1.357,k*.529])
   dot(E,j*.093,1.357,.529,.055)
  }
  cord(C,.018,[-.481,.421,.568],[0,.295,.572],[.481,.421,.568])
  for(let j=-2;j<=2;j++)dot(j%2?gold:rose,j*.216,.294+j*j*.029,.579,.042)
  break
 }
 case 17:{
  cyl(C,0,.067,0,.163,.132,.291);cyl(oak,0,.47,0,.046,.811)
  for(let k=0;k<2;k++){
   cyl(B,0,.244+k*.393,0,.486-k*.169,.079)
   let n=k?4:7
   for(let i=0;i<n;i++){
    let x=(.347-k*.149)*sin(i*PI*2/n),z=(.347-k*.149)*cos(i*PI*2/n),y=.366+k*.393
    cyl(i%2?A:C,x,y,z,.105,.139,.079);dot(i%2?ivory:E,x,y+.087,z,.115,.098,.114);dot(rose,x,y+.183,z,.042)
   }
  }
  sparkle(gold,0,1.052,0,.113)
  break
 }
 case 18:{
  legs(.46,.211)
  box(A,0,.334,0,1.323,.398,.749);box(B,0,.526,0,1.412,.13,.827)
  dot(sky,0,.559,0,.623,.067,.341)
  cord(gold,.042,[-.522,.53,-.21],[-.527,.846,-.19],[-.433,.869,-.119],[-.399,.775,-.098])
  for(let j=0;j<12;j++)dot(j%2?white:ivory,.364*sin(j*5)+.051,.637+.069*cos(j*2.3),.214*cos(j),.087+.021*(j%3))
  break
 }
 case 19:{
  cyl(A,0,.512,0,.263,1.021,.407);ring(C,0,.096,0,.381,.04)
  cyl(B,0,1.212,0,.031,.446,.391);dot(E,0,1.441,0,.066)
  box(oak,0,.258,.354,.213,.417,.101);dot(C,.066,.248,.414,.025)
  const k=craft(group,0,.95,.421)
  for(let i=0;i<4;i++){
   let a=i*PI*.5
   k.box(wood,.297*sin(a),.297*cos(a),0,.054,.668,.052,-a)
   k.box(i%2?ivory:E,.42*sin(a)+.061*cos(a),.42*cos(a)-.061*sin(a),.025,.157,.383,.045,-a)
  }
  k.dot(C,0,0,.042,.103);k.finish();animate=t=>{k.node.rotation.z=-t*.707}
  break
 }
 }
 // Crafted edging, soft trim, stamped decoration and personal touches.
 const crest=pattern(kit,item.theme,A,B,E)
 function dotRow(x,y,z,step,c,n=5){for(let k=0;k<n;k++)dot(c,x+k*step,y,z,.016,.012,.013)}
 function cookie(x,y,z,c){
   cyl(c,x,y,z,.099,.031);for(let r=0;r<4;r++)dot('#905138',x+.049*sin(r*1.57),y+.018,z+.048*cos(r*1.57),.013)
 }
 switch(item.type){
 case 1:{
  // The blanket folds over a quilt. Appliqué and trim stay below the sleeping pet.
  for(let k=0;k<3;k++)for(let j=0;j<4;j++)dot((k+j)%2?A:B,.014+k*.245,.538,-.362+j*.239,.124,.031,.118)
  for(let j of sides){
   cord(ivory,.012,[-.139,.552,.509*j],[.254,.521,.523*j],[.61,.525,.514*j])
   dot(A,-.407,.641,j*.215,.057,.014,.047)
   cyl(gold,-.653,.71,j*.444,.097,.042)
  }
  dotRow(-.529,.204,.518,.099,oak,12)
  crest(.267,.573,.001,.199,true)
  break
 }
 case 2:{
  for(let s of sides){
   cord(ivory,.016,[-.54,1.048,.356*s],[-.26,.938,.356*s],[.216,.358,.356*s],[.47,.211,.356*s],[.741,.176,.356*s])
   dot(C,.687,.125,.286*s,.096,.092,.095)
   cyl(B,-.675,.039,.248*s,.088,.045)
  }
  dot(C,-.462,.818,.302,.158,.15,.044);crest(-.462,.819,.341,.121)
  break
 }
 case 3:{
  crest(0,.374,0,.24,true)
  for(let i=0;i<16;i++){const a=i*PI/8;dot(ivory,sin(a)*.452,.372,cos(a)*.452,.035,.012,.011,0,a)}
  ring(C,0,.303,0,.622,.034)
  break
 }
 case 4:{
  for(let j=0;j<6;j++){
   const a=j*.354+2.34
   ring(ivory,.49*sin(a),.284,.49*cos(a),.029+.007*(j%3),.006)
  }
  dot(white,0,.215,.825,.124,.105,.023);crest(0,.215,.846,.088)
  ring(ivory,-.338,.29,-.141,.149,.031);ring(A,-.338,.286,-.141,.104,.022)
  break
 }
 case 5:{
  for(let j=0;j<5;j++)dot(ink,.452+j*.037,.271,.278,.01,.043,.01)
  for(let j of sides){dot(E,.521,.533+j*.129,.334,.014,.025,.012,-.58);sparkle(ivory,j*.337-.082,.681+j*.067,.361,.046)}
  dotRow(-.423,.379,.354,.045,white,4)
  crest(-.095,.537,.393,.135)
  break
 }
 case 6:{
  for(let s of sides){
   cord(ivory,.012,[.569*s,.3,.418],[.639*s,.286,.418],[.699*s,.302,.418])
   for(let i=0;i<2;i++)dot(C,s*(.12+.252*i),.838,-.164,.031,.03,.018)
   dotRow(s*.27-.183,.347,.364,.074,ivory,6)
  }
  dot(C,.311,.644,.047,.116,.115,.026);crest(.311,.644,.075,.086)
  cord(E,.014,[-.548,.931,-.268],[0,.931,-.268],[.548,.931,-.268])
  break
 }
 case 7:{
  for(let s of sides)cord(ivory,.013,[.607*s,.25,.002],[.538*s,.376,.094],[.432*s,.698,-.11],[.23*s,.835,-.183],[0,.886,-.278])
  dot(C,-.214,.585,.022,.162,.151,.044);crest(-.214,.585,.064,.129)
  for(let j=-4;j<=4;j++)dot(ivory,j*.095,.254,.562-j*j*.0059,.026,.008,.014)
  break
 }
 case 8:{
  for(let j of sides){
   cord(ivory,.012,[.182*j+.051,.713,-.456],[.182*j+.051,.713,.033],[.182*j+.051,.713,.456])
   dot(gold,j*.474,.574,.446,.029,.026,.017)
  }
  box(A,.051,.598,.459,.362,.196,.022);crest(.051,.595,.474,.078)
  cyl(ivory,.422,.709,-.033,.173,.032)
  cookie(.38,.743,-.062,'#d98f47');cookie(.456,.77,.038,'#f4bd64')
  cyl('#793924',-.363,.862,.058,.083,.005)
  break
 }
 case 9:{
  ring(C,0,.087,0,.244,.019)
  for(let s of sides)for(let j=0;j<3;j++){dot(B,s*(.157+.039*j),.224+.035*j,.227-.034*j,.027)}
  crest(0,.261,.346,.088)
  for(let s of sides){
   const a=.235*s
   for(let j=0;j<3;j++)dot(j===1?leaf:mint,a,.613+.172*j,.105,.063,.128,.032,-s*.84)
   dot(oak,a,.466,.09,.065,.043,.044)
  }
  break
 }
 case 10:{
  for(let j=0;j<8;j++)dot(ivory,-.569+.162*j,.231,.317-.025*j,.029,.007,.029)
  for(let s of sides)dot(A,.55*s,.081,.217,.099,.078,.037)
  crest(-.543,.086,.25,.061)
  break
 }
 case 11:{
  for(let s of sides){
   for(let j=-1;j<=1;j++)dot(ivory,s*.244+j*.064,.221,.369,.022,.024,.019)
   dot(rose,.211*s,.728,.32,.054,.027,.012)
   dot(white,.153*s-.01,.82,.375,.011)
   dot(C,.067*s,.518,.312,.09,.058,.035,.431*s)
   cord(ink,.008,[0,.716,.393],[.036*s,.664,.405],[.071*s,.685,.393])
  }
  dot(E,0,.52,.335,.045);crest(0,.414,.345,.094)
  break
 }
 case 12:{
  for(let k=0;k<3;k++)for(let j=0;j<6;j++)dot(ivory,-.387+j*.151,.17+k*.437,.18,.041,.014,.012)
  for(let j of sides)dot(oak,j*.52,1.433,0,.093,.085,.131)
  dot(C,0,1.368,.268,.152,.132,.023);crest(0,1.368,.291,.104)
  break
 }
 case 13:{
  for(let j=0;j<10;j++){const a=j*.6283;dot(ivory,.397*sin(a),.923,.397*cos(a),.037,.061,.037)}
  ring(E,0,.13,0,.145,.019)
  ring(ivory,0,.359,0,.074,.019)
  crest(0,1.143,.37,.114)
  break
 }
 case 14:{
  for(let k of sides){box(A,.611*k,.493,.25,.051,.669,.084);dot(oak,.422*k,.908,.32,.035,.024,.019)}
  for(let j=0;j<8;j++){
   dot(j%2?ivory:oak,-.479+j*.142,.286+.012*sin(j),.25,.061,.046,.052)
   ring(ivory,.378*cos(j*3.07),.41+j*.049,.195,.02+j%3*.008,.006,false)
  }
  crest(0,.093,.316,.071)
  break
 }
 case 15:{
  for(let j=0;j<6;j++)dot(j%2?A:C,-.245+j*.019,1.136-j*.069,.009,.08,.072,.134)
  for(let s of sides){dot(rose,-.457,1.034,.157*s,.047,.025,.015);dot(C,-.639,1.081,.102*s,.02)}
  cord(wood,.022,[-.528,1.17,.139],[-.524,1.133,.164],[-.519,.97,.151],[-.431,.865,.116])
  dot(A,.046,.612,.288,.182,.143,.035);crest(.046,.612,.324,.105)
  break
 }
 case 16:{
  dot(ivory,0,.164,.339,.373,.049,.15)
  for(let s of sides){
   dot(B,s*.246,.277,-.191,.213,.112,.186,.33*s)
   cord(E,.013,[s*.612,.164,.567],[s*.32,.724,.567],[s*.085,1.128,.567])
  }
  dot(A,0,1.08,.559,.15,.14,.029);crest(0,1.08,.589,.109)
  break
 }
 case 17:{
  for(let k=0;k<2;k++){
   ring(gold,0,.245+k*.393,0,.486-k*.169,.016)
   const m=k?4:7
   for(let j=0;j<m;j++){
    const a=j*PI*2/m
    dot(ivory,(.347-k*.149)*sin(a),.448+k*.393,(.347-k*.149)*cos(a),.077,.093,.078)
   }
  }
  crest(0,.977,.041,.109)
  break
 }
 case 18:{
  for(let s of sides){
   for(let j=0;j<3;j++)ring(ivory,s*(.243+j*.088),.325,.381,.024+.011*j,.009,false)
   dot(gold,s*.469,.143,.214,.091,.059,.089)
  }
  dot(white,0,.324,.378,.153,.15,.016);crest(0,.325,.399,.11)
  box(ivory,.343,.62,-.306,.209,.036,.159);dot(rose,.343,.658,-.31,.083,.05,.058)
  break
 }
 case 19:{
  for(let s of sides){
   dot(ink,.186*s,.545,.268,.069,.069,.031)
   dot(E,.186*s,.545,.291,.051,.051,.018)
   flower(rose,.209*s,.168,.312,.071)
  }
  ring(white,0,1.005,0,.388,.021)
  crest(0,.612,.348,.077)
  break
 }
 }
 if(item.type!==0){const base=finish();base.position.y=([1,5,6,8,18].includes(item.type)?.006:({2:-.027,7:.057,10:-.025,15:-.004,16:-.009}[item.type]||0))}
 group.userData.animate=animate;group.userData.dispose=()=>destroy(group)
 return group
}

export function wear(pet,id){
 const data=pet.userData
 data.unwear?.()
 const item=clothes[id]
 if(!item)return pet
 const {head,torso,feet,eyes,paws,style}=data,roots=[],dispose=data.dispose
 const [,A,B,C,D,E]=themes[item.theme],sides=[-1,1],type=item.type
 // A full garment replaces the pear and chest bib shell at this joint.
 // Leave the limbs, wings and tail untouched so all animations keep their sockets.
 const covered=type>=9&&type<=12?torso.children.filter(o=>o.isMesh&&o.visible):[]
 if(type>=13)for(const foot of feet)for(const node of foot.children)if(node.isMesh&&node.visible)covered.push(node)
 for(const mesh of covered)mesh.visible=false
 // Embroidered signatures, each sculpted in the local plane of the garment.
 function applique(dot,x,y,z,r){
   const bead=(c,u,w,a,b,t=0,d=0)=>dot(c,x+u*r,y+w*r,z+d*r,a*r,b*r,.205*r,t)
   switch(item.theme){
    case 0:
     for(const j of sides){
      bead('#d52a5e',j*.325,-.096,.427,.702,-j*.44)
      bead('#56b361',j*.289,.553,.215,.46,-j*1,.14)
      bead('#ffdcab',j*.354,-.186,.07,.126,0,.075)
     }
     bead('#ff96b7',-.245,.12,.129,.171,0,.132)
     break
    case 1:
     for(let j=-2;j<=2;j++)bead(j%2?'#fac4a6':ivory,.25*j,.01-.047*j*j,.235,.82-.068*Math.abs(j),-.36*j,.064-.04*Math.abs(j))
     bead(B,0,-.484,.459,.258,0,.12)
     bead(white,-.123,-.394,.109,.083,0,.176)
     break
    case 2:
     for(let j=0;j<8;j++){let a=j*PI/4;bead('#ffcf4a',.71*sin(a),.71*cos(a),.116,.23,-a)}
     bead(E,0,0,.521,.521);bead('#fff1a7',-.145,.149,.15,.115,0,.095)
     break
    case 3:
     for(let j=0;j<4;j++){let a=j*PI/2;bead(j%2?B:ivory,.423*sin(a),.423*cos(a),.224,.47,-a)}
     bead('#ffbf50',0,0,.305,.305,0,.19);bead(white,.592,.56,.151,.151)
     break
    case 4:
     for(let j=0;j<4;j++){let a=(j+.5)*PI/2;bead(j%2?'#4fb968':'#82dc65',.442*sin(a),.442*cos(a),.339,.483,-a)}
     bead(ivory,0,0,.203,.203,0,.21)
   }
 }
 function hem(dot,col,y,width,depth,dz,total,step=.018){
   for(let k=0;k<total;k++){
    let a=2*PI*k/total
    dot(col,width*sin(a),y,dz+depth*cos(a),step,.0065,.007,.04,a)
   }
 }
 function attach(parent,x=0,y=0,z=0){
   const kit=craft(parent,x,y,z);roots.push(kit.node);kit.node.name=item.name;return kit
 }
 data.unwear=()=>{for(const mesh of covered)mesh.visible=true;for(const root of roots)destroy(root);roots.length=0;data.dispose=dispose;delete data.unwear}
 data.dispose=()=>{data.unwear?.();dispose()}
 if(type<=3){
   // The neckline sits below the lowest chin pose, anchored to the upper belly.
   const {dot,ring,box,cord,sparkle,finish}=attach(torso)
   ring(type===1?A:C,0,.069,.019,.53,type===1?.092:.048,true,.873)
   if(type===0){
    for(let j of sides){
     dot(A,.145*j,.023,.542,.135,.117,.061,.292*j)
     dot(B,.132*j,.013,.586,.092,.037,.027,.292*j)
     box(C,.086*j,-.082,.542,.107,.164,.047,j*.447)
    }
    for(let j of sides){
      cord(ivory,.008,[j*.054,.071,.581],[j*.183,.135,.57],[j*.257,.11,.572],[j*.264,.033,.572],[j*.213,-.048,.578],[j*.083,-.019,.584])
      for(let k=0;k<3;k++)dot(white,j*(.178+k*.032),.063-k*.011,.597,.009)
    }
    dot(gold,0,.023,.597,.092,.092,.065)
    dot(C,0,.023,.651,.078,.078,.018)
    applique(dot,0,.023,.672,.072)
   }
   if(type===1){
    ring(B,0,.022,.053,.514,.051,true,.869)
    box(A,.171,-.077,.504,.169,.367,.067,.26)
    for(let j=0;j<2;j++)box(B,.204+j*.012,-.154-j*.049,.541,.166,.029,.016,.26)
    dot(C,.129,.048,.536,.112,.084,.075)
    hem(dot,ivory,.056,.619,.55,.019,38,.024)
    for(let k=-2;k<=2;k++){
     const x=.22+.03*k
     cord(k%2?B:A,.012,[x,-.237+.008*k,.503],[x+.007,-.281+.008*k,.513],[x+.018,-.306+.008*k,.528])
    }
    applique(dot,.128,.048,.614,.071)
   }
   if(type===2){
    ring(A,0,.037,.533,.063,.021,false)
    hem(dot,ivory,.069,.577,.51,.018,32,.021)
    for(let j of sides){
     dot(C,j*.144,.054,.516,.061,.062,.036)
     ring(gold,j*.144,.054,.528,.053,.009,false)
     applique(dot,j*.144,.054,.551,.05)
    }
    dot(gold,0,-.095,.545,.152,.152,.122)
    ring(E,0,-.082,.548,.143,.014)
    ring(B,0,-.19,.547,.112,.012)
    for(let j=-2;j<=2;j++)dot(white,.048*j,-.079,.672-.01*j*j,.009)
    dot(C,0,-.132,.659,.031)
    cord(C,.011,[0,-.148,.657],[0,-.209,.611]);dot(ivory,-.054,-.049,.646,.026,.019,.014)
   }
   if(type===3){
    for(let j of sides)cord(gold,.021,[j*.405,.089,.367],[j*.297,.023,.452],[0,-.095,.563])
    for(let j of sides)for(let k=0;k<6;k++){
     const u=k/6
     dot(k%2?ivory:B,j*(.371-.322*u),.062-.148*u,.413+.153*u,.026)
    }
    const medal=attach(torso,0,-.12,.557)
    // Round medals should stay round on the long and squat bodies.
    const diameter=Math.min(torso.scale.x,torso.scale.y)*1.025
    medal.node.scale.set(diameter/torso.scale.x,diameter/torso.scale.y,1)
    medal.dot(C,0,0,0,.157,.157,.058);medal.ring(gold,0,0,.036,.153,.018,false)
    medal.sparkle(B,0,.007,.06,.112)
    for(let j=0;j<12;j++){const a=j*PI/6;medal.dot(E,.136*sin(a),.136*cos(a),.057,.011)}
    applique(medal.dot,0,.007,.099,.058);medal.finish()
   }
   finish()
 }
 if(type>=4&&type<=6){
   // Fascinators mount in front of the ear roots. Swap sides around bows and horns.
   const right=[6,12,14].includes(style.extras),side=right?1:-1
   const busy=[2,3,7,8].includes(style.extras)
   const {node,dot,ring,cyl,sparkle,finish}=attach(head,side*(busy?.406:.335),busy?.495:.557,busy?.371:.335)
   node.rotation.z=-side*(busy?.451:.36);node.rotation.x=busy?.516:.418
   if(type===4){
    cyl(A,0,.093,0,.218,.176,.177)
    ring(gold,0,.036,0,.192,.028)
    for(let i=0;i<7;i++){let a=i*2*PI/7
     cyl(gold,.224*sin(a),.223,.224*cos(a),.012,.164,.094,-.171*sin(a),0,.171*cos(a))
     dot(B,.238*sin(a),.315,.238*cos(a),.041)
    }
    ring(gold,0,.154,0,.214,.013)
    for(let j=1;j<12;j++){
      let a=j*PI/6
      dot(j%2?B:ivory,.209*sin(a),.098,.209*cos(a),.023,.033,.023)
    }
    dot(gold,0,.096,.222,.082,.079,.026)
    dot(C,0,.096,.239,.071,.067,.021)
    applique(dot,0,.098,.266,.068)
   }
   if(type===5){
    cyl(A,0,.247,0,.023,.471,.214)
    ring(B,0,.031,0,.202,.041)
    for(let j=1;j<4;j++)ring(j===2?E:B,0,j*.103,0,.216-j*.042,.018)
    dot(E,0,.477,0,.082);dot(white,-.033,.507,.058,.023)
    for(let j=0;j<8;j++){
      let a=j*PI/4
      dot(j%2?B:E,.046*sin(a),.483,.046*cos(a),.046)
      if(j>0)dot(ivory,.153*sin(a),.155,.153*cos(a),.018)
    }
    for(let j=0;j<20;j++){const a=j*PI/10;dot(white,.239*sin(a),.031,.239*cos(a),.012)}
    applique(dot,0,.151,.164,.049)
   }
   if(type===6){
    cyl(C,0,.069,0,.237,.136,.221)
    dot(A,0,.163,-.021,.32,.139,.292)
    dot(B,-.056,.289,-.016,.057,.072,.056,.295)
    ring(B,0,.049,0,.232,.012)
    hem(dot,ivory,.08,.235,.235,0,26)
    for(let j=0;j<8;j++){
      const a=j*PI/4
      dot(C,.19*sin(a),.269,-.021+.17*cos(a),.009,.006,.034,0,a,.35)
    }
    dot(gold,.081,.166,.258,.092,.092,.035)
    dot(C,.081,.166,.276,.081,.081,.03)
    applique(dot,.081,.166,.306,.08)
   }
   finish()
 }
 if(type===7){
   const {flower,dot,cord,finish}=attach(head)
   const arc=[]
   for(let j=-4;j<=4;j++){
    const x=j*.155,y=.458-.0072*j*j,z=.584-.0106*j*j
    arc.push([x,y,z-.038])
    dot(j%2?leaf:mint,x,y+.04,z-.022,.051,.104,.031,j%2?.81:-.75)
    flower(j%3===0?A:j%2?B:ivory,x,y,z,j===0?.118:.088)
    dot(white,x-.01,y+.01,z+.045,.008)
    if(j<4)dot(E,x+.074,y+.052,z-.018,.023)
    if(j===0)applique(dot,x,y,z+.061,.057)
    if(Math.abs(j)===4){
      const dir=Math.sign(j)
      cord(gold,.008,[x,y,z],[x+.038*dir,y-.062,z],[x+.048*dir,y-.122,z])
      dot(ivory,x+.048*dir,y-.14,z,.03,.041,.028)
    }
   }
   cord(C,.022,...arc);finish()
 }
 if(type===8){
   // Glasses follow eye socket positions but remain rigid when the eyelids blink.
   const {dot,ring,cord,finish}=attach(head),y=eyes[1].parent.position.y,x=eyes[1].parent.position.x
   for(let j of sides){
    let z=eyes[1].parent.position.z+.095
    ring(C,j*x,y,z,.242,.022,false,.968,j*.35)
    ring(A,j*x,y,z+.013,.242,.014,false,.968,j*.35)
    dot(C,j*(x+.235),y,z-.074,.059)
    applique(dot,j*(x+.235),y,z-.016,.05)
    // Reflected light follows the lens plane and stays clear of the pupil.
    cord(ivory,.009,[j*(x+.089),y+.208,z-.016],[j*(x+.148),y+.174,z-.037],[j*(x+.19),y+.114,z-.05])
    dot(white,j*(x+.205),y+.074,z-.052,.012)
    for(let k=-1;k<=1;k++)dot(gold,j*(x+k*.047),y-.231+.005*k*k,z-.017*k+.019,.011)
    cord(C,.021,[j*(x+.235),y,z-.074],[j*.782,y+.055,.385],[j*.849,y+.059,.021])
   }
   cord(C,.021,[-x+.224,y+.027,.784],[0,y+.081,.797],[x-.224,y+.027,.784])
   finish()
 }
 if(type>=9&&type<=12){
   const {dot,box,ring,cyl,sparkle,cord,finish}=attach(torso)
   dot(A,0,-.036,.024,.588,.553,.485)
   for(let j=0;j<2;j++){
    const cuff=attach(paws[j])
    cuff.dot(type===11?B:A,0,-.064,0,.186,.218,.203)
    cuff.ring(type===9?ivory:B,0,-.195,.018,.168,.026,true,1.096)
    cuff.ring(C,0,-.157,.022,.17,.011,true,1.096)
    cuff.dot(E,0,-.142,.208,.023)
    cuff.finish()
   }
   if(type===9){
    for(let j of sides)cord(ivory,.054,[j*.423,.116,.298],[j*.256,.047,.478],[0,-.107,.526])
    for(let j of sides)box(C,j*.056,-.192,.51,.085,.225,.054,j*.274)
    dot(B,0,-.114,.541,.065)
    ring(ivory,0,-.289,.034,.516,.028,true,.836)
    for(let j of sides){
     cord(B,.014,[j*.396,.16,.343],[j*.231,.095,.49],[0,-.061,.548])
     for(let k=0;k<3;k++)dot(gold,j*(.14+.05*k),-.151,.516-.013*k,.014)
    }
    hem(dot,C,-.24,.548,.463,.031,32)
    applique(dot,0,-.114,.61,.058)
   }
   if(type===10){
    sparkle(C,0,-.111,.508,.211,.14);sparkle(E,0,-.103,.545,.146,.14)
    for(let j of sides){
     dot(B,j*.257,-.084,.465,.041)
     sparkle(ivory,j*.291,.027,.455,.045)
     sparkle(B,j*.223,-.214,.444,.039)
    }
    ring(B,0,-.323,.024,.506,.029,true,.835)
    hem(dot,ivory,-.273,.534,.448,.024,32,.022)
    applique(dot,0,-.102,.592,.072)
   }
   if(type===11){
    cyl(A,0,-.265,0,.428,.266,.637)
    ring(B,0,-.397,0,.621,.028)
    box(D,0,-.1,.516,.384,.227,.044)
    for(let j of sides){box(D,j*.193,.054,.496,.084,.204,.033,-j*.32);dot(E,j*.137,-.026,.548,.031)}
    dot(ivory,0,-.113,.542,.071,.071,.021)
    applique(dot,0,-.116,.567,.061)
    for(let k=-3;k<=3;k++)dot(B,.048*k,-.183,.543,.014,.006,.007)
    for(let k=0;k<12;k++){
     const a=k*PI/6
     cord(B,.012,[.452*sin(a),-.159,.452*cos(a)],[.53*sin(a),-.26,.53*cos(a)],[.628*sin(a),-.387,.628*cos(a)])
    }
    hem(dot,ivory,-.351,.603,.603,0,32,.031)
   }
   if(type===12){
    for(let j of sides){
     box(C,j*.257,-.204,.426,.198,.133,.051,j*.225,j*.419)
     dot(B,j*.161,.073,.49,.147,.055,.058,j*.642)
    }
    cord(C,.018,[0,.106,.512],[0,-.119,.528],[0,-.396,.394])
    for(let k=0;k<3;k++){
     const y=.006-.111*k,z=.539-k*.011
     box(E,0,y,z,.138,.042,.035)
     for(let j of sides)dot(C,j*.041,y,z+.018,.007)
    }
    for(let j of sides){
     cord(B,.01,[j*.173,-.151,.494],[j*.25,-.135,.464],[j*.339,-.118,.423])
     dot(gold,j*.25,-.202,.459,.046,.046,.026)
     applique(dot,j*.25,-.202,.49,.038)
     for(let k=0;k<6;k++)dot(B,j*.04,-.05*k-.003,.523-.0017*k*k,.005,.014,.006)
    }
    ring(C,0,-.345,.024,.496,.022,true,.839)
   }
   finish()
 }
 if(type>=13)for(let foot of feet){
   const {dot,ring,cyl,cord,finish}=attach(foot)
   dot(A,0,.023,.111,.221,.153,.283)
   dot(C,0,-.076,.118,.219,.052,.274)
   hem(dot,ivory,-.058,.219,.276,.118,24,.015)
   ring(type===13?B:ivory,0,-.077,.118,.219,.008,true,1.25)
   if(type===13){
    cyl(A,0,.105,.023,.209,.225,.197)
    ring(B,0,.206,.026,.196,.032)
    ring(C,0,.153,.025,.208,.012)
    for(let j of sides){
     dot(B,j*.206,.074,.069,.029,.064,.077)
     dot(gold,j*.223,.074,.067,.021,.043,.044)
     cord(white,.008,[j*.149,.047,.309],[j*.119,.074,.339],[j*.091,.078,.35])
    }
    dot(C,0,.063,.38,.071,.071,.024)
    applique(dot,0,.063,.409,.065)
   }else{
    dot(B,0,.081,.297,.161,.139,.119)
    for(let j of sides){
     dot(A,.062*j,.206,.282,.042,.116,.032,-j*.185)
     dot(ivory,.062*j,.207,.301,.027,.076,.023,-j*.185)
     dot(ink,.064*j,.091,.409,.018)
     dot(white,.064*j-.005,.096,.425,.005)
     dot(rose,.079*j,.059,.404,.023,.011,.006)
     cord(ink,.005,[0,.053,.417],[.015*j,.036,.413],[.036*j,.044,.41])
    }
    dot(rose,0,.062,.415,.022,.016,.014)
    applique(dot,.098,.184,.369,.048)
    for(let k=0;k<12;k++){let a=k*PI/6;dot(ivory,.153*sin(a),.118,.132*cos(a),.054,.049,.051)}
   }
   finish()
 }
 return pet
}
