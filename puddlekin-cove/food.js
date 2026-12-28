import * as T from './three.module.min.js'
const {sin,cos,PI}=Math
const Tau=2*PI,red='#ff3c53',coral='#ff8068',leaf='#55b551',mint='#9ae96b',yellow='#ffda4c',cream='#fff3b5',milk='#fff8e8',brown='#854024',gold='#ef9138',berry='#5554c5',sky='#78defc',ink='#442d46',pink='#ff80a8',butter='#ffb444'
const v=(...n)=>new T.Vector3(...n),sphere=new T.SphereGeometry(1,20,12),small=new T.SphereGeometry(1,10,7)
function kit(){
 const pos=[],norm=[],rgb=[],index=[],p=v(),q=new T.Quaternion(),m=new T.Matrix4(),n=new T.Matrix3(),e=new T.Euler()
 const stamp=(g,color,x=0,y=0,z=0,w=1,h=1,d=1,roll=0,pitch=0,yaw=0)=>{
  const vert=g.attributes.position,normal=g.attributes.normal,start=pos.length/3,c=new T.Color(color)
  m.compose(v(x,y,z),q.setFromEuler(e.set(pitch,yaw,roll,'YXZ')),v(w,h,d));n.getNormalMatrix(m)
  for(let i=0;i<vert.count;i++){
   p.fromBufferAttribute(vert,i).applyMatrix4(m);pos.push(p.x,p.y,p.z)
   p.fromBufferAttribute(normal,i).applyMatrix3(n).normalize();norm.push(p.x,p.y,p.z)
   const ambient=.91+.1*p.y+.035*p.z
   rgb.push(c.r*ambient,c.g*ambient,c.b*ambient)
  }
  if(g.index)for(const k of g.index.array)index.push(k+start)
  else for(let i=0;i<vert.count;i++)index.push(i+start)
 }
 const dot=(c,x,y,z,a,b=a,d=a,...ang)=>stamp(Math.max(a,b,d)<.09?small:sphere,c,x,y,z,a,b,d,...ang)
 const disk=(c,y,r,h,base=r)=>stamp(new T.CylinderGeometry(r,base,h,30),c,0,y,0)
 const ring=(c,y,r,th,ang=PI/2,z=0)=>stamp(new T.TorusGeometry(r,th,8,28),c,0,y,z,1,1,1,0,ang)
 const band=(c,r,...pts)=>stamp(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>v(...a))),Math.min(72,pts.length*3),r,7,false),c)
 const plate=(c,a,z,th,bevel=.012,angle=0)=>{
  const s=new T.Shape(a.map(([x,y])=>new T.Vector2(x,y)));s.closePath()
  stamp(new T.ExtrudeGeometry(s,{depth:th,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3}),c,0,0,z-th*.5,1,1,1,0,0,angle)
 }
 const loaf=(c,y,w,h,d,angle=0,r=.014)=>{
  const x=w*.5-r,t=y+h*.5-r,b=y-h*.5+r
  plate(c,[[-x,b],[x,b],[x,t],[-x,t]],0,d-2*r,r,angle)
 }
 const petals=(y,k=3,r=.11)=>{
  for(let j=0;j<k;j++){
   const a=(j-(k-1)*.5)*.61
   dot(j%2?leaf:mint,.67*r*sin(a),y+.4*r*cos(a),.02*sin(3*a),r*.38,r,.029,-a)
  }
 }
 const daisy=(x,y,z,r)=>{
  for(let k=0;k<5;k++)dot(milk,x+.65*r*sin(k*Tau/5),y+.65*r*cos(k*Tau/5),z,.38*r,.52*r,.21*r,-k*Tau/5)
  dot(yellow,x,y,z+.153*r,.41*r,.41*r,.23*r)
 }
 const paw=(x,y,z,r,c=cream)=>{
  dot(c,x,y-.24*r,z,r*.6,r*.44,r*.18)
  for(let i=-1;i<=1;i++)dot(c,x+i*r*.53,y+(.56-.23*i*i)*r,z,.216*r,.266*r,.13*r,-i*.41)
 }
 const glint=(x,y,z,r,rot=.46)=>dot('#fff8d7',x,y,z,r*.55,r,r*.33,rot)
 const finish=()=>{
  const g=new T.BufferGeometry()
  for(const [key,a]of [['position',pos],['normal',norm],['color',rgb]])g.setAttribute(key,new T.Float32BufferAttribute(a,3))
  g.setIndex(index)
  const food=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.46}))
  food.castShadow=true;food.receiveShadow=true
  return food
 }
 return {stamp,dot,disk,ring,band,plate,loaf,petals,daisy,paw,glint,finish}
}
export function treat(i){
 const {stamp,dot,disk,ring,band,plate,loaf,petals,daisy,paw,glint,finish}=kit()
 const sides=[-1,1]
 function blueberry(x,y,z,r){
  dot(berry,x,y,z,r)
  dot('#31347a',x,y+r*.52,z+r*.77,r*.34,r*.23,r*.2,0,-.56)
  for(let k=0;k<5;k++)dot('#7875cc',x+r*.31*sin(k*Tau/5),y+r*(.52+.26*cos(k*Tau/5)),z+r*(.78-.18*cos(k*Tau/5)),r*.143)
  glint(x-.44*r,y+.3*r,z+.83*r,.19*r)
 }
 switch(i){
 case 0:case 8:{
  const c=i?'#ff996e':red
  for(const j of sides)dot(c,.06*j,.005,0,.161,.2,.184,-j*.19)
  band(brown,.016,[0,.162,0],[.009,.242,0],[.055,.292,0])
  dot(leaf,-.081,.25,0,.113,.048,.043,-.39)
  band(mint,.006,[.01,.217,.026],[-.072,.246,.044],[-.154,.279,.02])
  for(let k=0;k<5;k++)dot(i?cream:coral,.111+.038*sin(k*1.61),.025*cos(k*2.6)-.076,.166-.012*(k%2),.009)
  if(i===8){
   band('#ef724f',.006,[.022,.171,.093],[-.006,.094,.156],[-.014,0,.171],[.005,-.1,.142],[.016,-.161,.113])
   daisy(.093,.174,.101,.055)
  }
  glint(-.136,.098,.147,.047,-.44)
  break
 }
 case 1:
  dot('#1eb5b5',0,-.033,0,.275,.183,.275);disk('#00878d',-.192,.141,.031)
  ring(milk,.006,.27,.023);ring(yellow,-.023,.271,.01)
  for(let j=0;j<10;j++){
   let a=j*2.4,r=.21*Math.sqrt(j/10)
   dot([yellow,leaf,red,butter,berry][j%5],r*cos(a),.13-.01*j,r*sin(a),.077,.081,.075)
  }
  petals(.177,3,.072);daisy(0,-.099,.246,.058)
  break
 case 2:{
  stamp(new T.LatheGeometry([[-.0,-.293],[.038,-.262],[.069,-.189],[.119,.034],[.129,.124],[.096,.17],[.039,.182],[0,.182]].map(a=>new T.Vector2(...a)),24), '#ff8b2a')
  petals(.204,5,.124)
  for(let j=0;j<4;j++)dot('#c95522',j%2?.021:-.034,.069-.083*j,.124-.014*j-.011*Math.abs(j-1),.064-j*.008,.009,.01,.13)
  glint(-.076,.094,.094,.034,-.26)
  break
 }
 case 3:{
  for(const j of sides)dot(coral,-.244,.064*j,0,.109,.067,.044,-.58*j)
  dot('#358ec5',-.027,.117,0,.123,.071,.035,.32)
  dot('#25bfcb',0,0,0,.247,.148,.113)
  dot('#c6ffff',.034,-.071,.018,.187,.079,.092)
  for(let j=0;j<5;j++)dot(sky,-.137+.055*(j%3),.047*(j>2?0:1),.084+.012*(j%3),.028,.021,.011,.43)
  dot('#228ac3',-.04,-.038,.117,.089,.039,.015,.46)
  dot(milk,.125,.034,.089,.052,.052,.024);dot(ink,.129,.033,.107,.038,.038,.016)
  glint(.138,.05,.123,.012);dot(pink,.119,-.022,.1,.03,.016,.008)
  break
 }
 case 4:case 13:{
  const cake=i===4
  disk(cake?'#e8508b':'#cb7136',-.084,.184,.213,.143)
  for(let j=0;j<23;j++){const a=j*Tau/23;dot(cake?pink:butter,.167*sin(a),-.084,.167*cos(a),.018,.113,.018,-.185*sin(a),.185*cos(a))}
  ring(cream,.017,.182,.013);ring(cream,-.18,.147,.009)
  paw(0,-.089,.188,.071)
  if(cake){
   const path=Array.from({length:51},(_,j)=>{let a=j*.363,r=.149-.0028*j;return [r*cos(a),.048+.00354*j,r*sin(a)]})
   band('#ffefe8',.056,...path)
   for(let j=0;j<13;j++)dot([pink,mint,butter,sky][j%4],path[4*j][0]*1.33,path[4*j][1]+.028,path[4*j][2]*1.33,.01,.023,.009,j*.67)
   dot(red,0,.266,0,.062);glint(-.027,.281,.052,.015)
   band(brown,.008,[0,.296,0],[.011,.342,0],[.048,.366,0])
  }else{
   dot('#e89a4d',0,.045,0,.216,.15,.216)
   for(let j=0;j<8;j++)blueberry(.168*cos(j*2.29),.116+.032*sin(j*3.3),.168*sin(j*2.29),.044)
   for(let j=0;j<13;j++)dot(cream,.165*sin(j*2.43),.155+.026*sin(j*3.76),.082*cos(j*2.43),.014)
  }
  break
 }
 case 5:
  for(let j=0;j<7;j++)blueberry(.167*sin(j*Tau/7),-.077,.167*cos(j*Tau/7),.097)
  for(let j=0;j<4;j++)blueberry(.113*sin(j*PI/2),.05,.113*cos(j*PI/2),.103)
  blueberry(0,.16,0,.087);petals(.175,4,.079);break
 case 6:{
  for(const [color,r,y] of [[leaf,.288,.112],['#daffa0',.254,.121],[red,.231,.126]]){
   plate(color,Array.from({length:21},(_,k)=>[cos(k*PI/20)*r,y-r*sin(k*PI/20)]),0,.117+(y-.1)*3,.008)
  }
  for(let k=-2;k<=2;k++)dot(ink,k*.075,.051,-.0+.11,.014,.026,.006,.16*k)
  for(let j of sides)dot(ink,j*.045,-.024,.11,.013,.022,.006,-.17*j)
  break
 }
 case 7:{
  for(let j of sides){
   loaf('#d5773a',j*.119,.454,.096,.331,-j*.06,.024)
   loaf('#ffdd9c',j*.107,.459,.072,.335,-j*.06,.023)
  }
  for(let j=0;j<11;j++)dot(j%2?mint:leaf,.217*sin(j*Tau/11),.046,.161*cos(j*Tau/11),.075,.039,.077,.19*sin(j*6))
  disk(red,-.002,.204,.046);loaf(yellow,-.048,.452,.043,.36,.212,.014)
  for(let j=0;j<9;j++)dot(cream,.143*sin(j*1.63),.168,.111*cos(j*2.31),.01,.009,.023,.22*j)
  break
 }
 case 9:{
  const straw=new T.SphereGeometry(1,26,17),p=straw.attributes.position
  for(let j=0;j<p.count;j++){let w=1+.39*p.getY(j);p.setX(j,w*p.getX(j));p.setZ(j,w*p.getZ(j))}
  straw.computeVertexNormals();stamp(straw,red,0,0,0,.179,.231,.171)
  for(let k=0;k<4;k++){
   let y=.486-k*.367,r=Math.sqrt(1-y*y)*(1+.39*y),n=10-k
   for(let j=0;j<n;j++){let a=j*Tau/n+k*.43;dot(cream,r*.178*cos(a),.231*y,.171*r*sin(a),.013,.024,.013,.22*sin(a))}
  }
  for(let j=0;j<6;j++){let a=j*Tau/6;dot(j%2?mint:leaf,.075*cos(a),.187,.075*sin(a),.103,.03,.039,-.48,0,-a)}
  dot(leaf,0,.232,0,.022,.054,.018,-.3);glint(-.129,.073,.127,.034,-.5)
  break
 }
 case 10:
  for(let j=0;j<4;j++){let y=(j-1.5)*.078;dot('#e3934b',0,y,0,.234,.062,.23);ring('#ffc476',y,.228,.01)}
  dot('#be5d1d',0,.169,0,.186,.021,.185)
  for(const j of sides)dot('#c46820',.102*j,.095,j>0?.196:.202,.03,j>0?.091:.124,.029)
  loaf(yellow,.215,.157,.056,.145,.35,.014)
  blueberry(-.13,.201,.045,.055);blueberry(.108,.192,.076,.051)
  break
 case 11:
  plate(yellow,[[-.223,.137],[.224,-.02],[.224,-.14],[-.225,-.14]],0,.29,.017)
  for(const [x,y,r]of [[-.145,.045,.045],[-.078,-.074,.035],[.019,-.041,.049],[.151,-.085,.023],[-.186,-.091,.024]]){
   dot(gold,x,y,.162,r,r,.011);dot('#db7a27',x-.004,y+.008,.168,r*.72,r*.74,.009)
  }
  break
 case 12:
  {
   const arc=new T.CatmullRomCurve3(Array.from({length:23},(_,j)=>{let a=(j-11)*.097;return v(.33*sin(a),.33*(.73-cos(a)),0)}))
   const g=new T.TubeGeometry(arc,36,.084,12,false),p=g.attributes.position
   for(let k=0;k<p.count;k++){
    const t=Math.floor(k/13)/36,mid=arc.getPointAt(t),u=v().fromBufferAttribute(p,k).sub(mid).multiplyScalar(1-.66*(2*t-1)**2).add(mid)
    p.setXYZ(k,u.x,u.y,u.z)
   }
   g.computeVertexNormals();stamp(g,yellow)
   band('#ffeb8b',.006,...Array.from({length:15},(_,j)=>{
    const t=j/14,pt=arc.getPointAt(t);return [pt.x,pt.y+.016,.08*(1-.66*(2*t-1)**2)]
   }))
   for(const j of sides)dot(yellow,.289*j,.082,0,.032)
  }
  dot(brown,-.301,.1,0,.022,.027,.025,.94)
  band(leaf,.031,[.28,.078,0],[.311,.128,0],[.309,.201,0]);dot(brown,.31,.202,0,.033,.013,.034)
  break
 case 14:
  dot('#e87c1b',0,-.034,0,.206,.194,.199)
  ring('#ac4d22',-.19,.123,.013);disk(cream,.124,.164,.058)
  ring(red,.134,.161,.015);disk('#ad6437',.192,.154,.068);ring('#d18a53',.207,.148,.012)
  dot(milk,0,-.024,.182,.133,.102,.021)
  dot(yellow,0,-.024,.202,.084,.046,.018)
  for(let j of sides){dot(ink,j*.024,-.024,.218,.009,.043,.007);dot(sky,j*.027,.035,.218,.028,.042,.009,-j*.76)}
  dot(ink,.059,-.013,.216,.008)
  band('#e1a360',.017,[-.166,.159,-.064],[-.243,.228,-.04],[-.263,.307,0])
  for(let j=0;j<4;j++)dot(butter,-.26-j*.007,.276+j*.021,0,.059,.014,.052,.263)
  break
 }
 const mesh=finish()
 if(i===2||i===6||i===12)mesh.rotation.z=-.29
 return mesh
}
export function tool(type){
 const {dot,ring,band,loaf,glint,finish,daisy,paw}=kit()
 if(type==='brush'){
  dot('#a64574',0,-.213,0,.069,.174,.04);dot(pink,0,-.21,.021,.06,.166,.04)
  dot('#ffcb63',0,-.306,.061,.025,.025,.007)
  dot('#f3507e',0,.091,0,.151,.216,.071);dot('#ffc854',0,.091,.018,.134,.194,.069);dot('#ff846e',0,.091,.032,.12,.17,.064)
  for(let j=-3;j<=3;j++){
   let x=-.224+j*j*.009
   band('#ffa445',.017,[x+.105,.084+j*.044,.01],[x,.084+j*.044,.019])
   dot(milk,x,.084+j*.044,.019,.023)
  }
  paw(0,.09,.101,.101);glint(-.086,.205,.077,.031,-.39)
 }else if(type==='wash'){
  // Little porous sponge with scalloped edges, foam and a cloth tape handle.
  dot(yellow,0,0,0,.191,.125,.117)
  for(let i=0;i<8;i++)dot(i%2?yellow:'#ffcf51',.12*cos(i*PI/4),.059*sin(i*PI/4),0,.087,.081,.124)
  for(let i=0;i<12;i++)dot(gold,.127*cos(i*2.44),.068*sin(i*1.83),.12,.012,.009,.006)
  band('#1daeba',.028,[-.161,.059,.096],[-.092,.042,.144],[.079,-.039,.141],[.161,-.061,.086])
  daisy(0,.002,.17,.054)
  for(let i=0;i<8;i++){
   const x=i*.041-.17,y=.106+.021*cos(i*2.1),r=.035+.013*(i%3)
   dot(i%2?milk:'#ccf9ff',x,y,.04,r)
   glint(x-r*.34,y+r*.34,.04+r*.83,r*.31)
  }
 }else if(type==='dry'){
  dot('#ad346d',.047,-.148,0,.072,.212,.064,.18)
  dot('#ff7194',.047,-.14,.029,.068,.205,.055,.18)
  dot(milk,.025,-.164,.086,.029,.056,.012,.21)
  dot(leaf,.022,-.144,.099,.021)
  dot('#fb5f8d',.003,.083,0,.219,.147,.14);dot('#ffc76a',-.195,.083,0,.076,.107,.097)
  dot('#de436a',-.252,.083,0,.019,.099,.091)
  dot('#ffe193',.127,.085,.091,.076,.098,.035)
  for(let i=-2;i<=2;i++)dot('#be5b37',.127,.085+.026*i,.124,.054-.005*i*i,.007,.006)
  daisy(-.041,.086,.138,.061);glint(-.083,.164,.11,.028,-.91)
  for(let i=-1;i<=1;i++)band(milk,.006,[-.287,.081+i*.047,0],[-.341,.066+i*.054,.01],[-.385,.086+i*.054,.018],[-.443,.089+i*.063,.024])
 }else if(type==='duck'){
  dot('#ffc427',0,0,0,.116,.074,.082)
  dot(yellow,-.037,.087,.025,.078)
  dot(ink,-.074,.107,.09,.015);dot(ink,-.054,.107,-.046,.013)
  glint(-.081,.112,.102,.005)
  dot(coral,-.121,.075,.042,.047,.02,.037)
  dot(cream,.024,.014,.072,.061,.032,.019,.3)
  dot(cream,.086,.041,0,.036,.071,.032,-.85)
  dot(pink,-.053,.079,.1,.016,.009,.006)
 }else if(type==='blanket'){
  dot('#6659cb',0,0,0,.741,.236,.447)
  for(let j=-3;j<=3;j++)dot(j%2?'#8d83e9':'#958bf1',.188*j,-.014,0,.169,.256-.006*j*j,.449-.015*j*j)
  const trim=Array.from({length:15},(_,j)=>{let k=j-7;return [.091*k,.136-.0026*k*k,.382-.0031*k*k]})
  band('#ffb8a9',.039,...trim)
  for(let j=-2;j<=2;j++){
   const z=.445-.017*j*j
   if(j%2)daisy(j*.223,-.011,z,.062)
   else paw(j*.223,-.011,z,.081)
  }
 }else if(type==='bowl'){
  dot('#f26386',0,.058,0,.346,.073,.325)
  ring(cream,.085,.324,.021)
  dot(milk,0,.095,0,.303,.037,.305)
  for(let j=-2;j<=2;j++)dot(yellow,.102*j,.052,.328-.013*j*j,.017)
 }else if(type==='prize'){
  for(let i=0;i<2;i++)dot('#e7477e',i?.052:-.052,-.109,0,.052,.116,.014,i?.45:-.45)
  dot(gold,0,0,.023,.138,.138,.022)
  dot(yellow,0,0,.036,.116,.116,.024)
  paw(0,0,.061,.082,'#bc6118')
 }
 return finish()
}
