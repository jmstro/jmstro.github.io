// Finish the cottage with a stitched, scallop-border rug, pots of flowers,
// two little landscape paintings and a clock that follows local time.
import {craft} from './items.js'
import * as T from './three.module.min.js'
export function decorateRoom(land){
 const warm='#deb479',brass='#ffc366',white='#fff5d5',wood='#ac6441',red='#e75854',leaf='#66ae65',mint='#9ce49b',teal='#2f9d9a',ink='#55414a'
 const {dot,ring,box,cyl,sparkle,cord,flower,finish}=craft(land)
 const {cos,sin,PI}=Math
 const sides=[-1,1],c=1.912
 // Choose low segments on the small fabric stitches and keep the rug under the contact shadows.
 const rug=new T.Mesh(new T.CircleGeometry(c,84),new T.MeshStandardMaterial({color:'#73cac0',roughness:.95}))
 rug.rotation.x=-PI*.5;rug.position.set(0,.004,.07);rug.scale.y=.688;rug.receiveShadow=true;rug.name='Braided rug';land.add(rug)
 for(let j=0;j<4;j++){
  const line=new T.Mesh(new T.RingGeometry(c-.04-j*.073,c-.005-j*.073,84),new T.MeshStandardMaterial({color:[teal,white,teal,white][j]}))
  line.rotation.x=-PI*.5;line.position.copy(rug.position);line.position.y+=.001;line.scale.y=.688;line.receiveShadow=true;land.add(line)
 }
 for(let j=0;j<52;j++){
  let a=j*PI/26
  dot(j%2?teal:white,1.55*sin(a),.005,.07+1.075*cos(a),.054,.003,.022,0,a+.328)
  if(!(j%4)){
   const x=1.35*sin(a),z=.07+.922*cos(a)
   for(let k=0;k<5;k++)dot(white,x+.068*sin(k*PI*.4),.006,z+.068*cos(k*PI*.4),.031,.002,.052,0,k*PI*.4)
   dot('#ffbc56',x,.006,z,.044,.0022,.044)
  }
 }
 for(let j of sides){
  const x=3.164*j
  // Glazed pots, florets, bows and daylight clouds.
  for(let p of sides){
   const u=x+p*1.041
   dot(brass,u,1.898,-3.36,.095)
   cord('#fed881',.018,[u,1.911,-3.34],[u+.18*p,1.805,-3.32],[u+p*.233,1.66,-3.319])
   dot(brass,u+p*.233,1.619,-3.319,.046,.094,.044)
   dot('#ffffff',x+p*.441,2.62+p*.154,-3.593,.153,.174,.052)
   dot('#bce26f',x+p*.44,1.331,-3.535,.29,.184,.043)
  }
  const u=x+j*.433
  cyl(red,u,1.19,-3.377,.164,.218,.126)
  ring(white,u,1.273,-3.377,.16,.023)
  for(let p=-1;p<=1;p++){
   let a=u+.138*p, y=1.621-.087*Math.abs(p)
   cord(leaf,.015,[u,1.285,-3.379],[a,1.387,-3.379],[a,y,-3.379])
   dot(p?leaf:mint,a+.032,1.408,-3.345,.062,.092,.05,-.614)
   flower(p?white:'#f6817d',a,y,-3.352,.11)
  }
  const dx=x-.333*j
  for(let p=0;p<3;p++)box([teal,'#e68b53',brass][p],dx+.0127*p,1.125+.094*p,-3.405,.487-.055*p,.092,.215)
  box(white,dx,1.221,-3.292,.334,.044,.011)
  // Framed island paintings have different palettes, horizons and details.
  const px=1.241*j,py=1.967
  box(wood,px,py,-3.85,.934,1.047,.118)
  box(brass,px,py,-3.789,.865,.981,.055)
  box(white,px,py,-3.75,.827,.934,.057)
  box(j>0?'#7abfea':'#9d84d7',px,py,-3.716,.726,.825,.03)
  dot(j>0?'#ffcf6a':white,px+.143,py+.167,-3.698,.134,.134,.024)
  if(j<0)dot('#9d84d7',px+.091,py+.211,-3.671,.11,.111,.01)
  for(let side of sides){
   dot(j>0?'#7dba63':'#6d75ab',px+.167*side,py-.143+side*.066,-3.68,.196,.191,.031)
   sparkle(white,px-.198,py+.209+.082*side,-3.665,.046)
  }
  box(j>0?'#54bfc6':'#535997',px,py-.287,-3.637,.728,.25,.041)
  for(let p=-2;p<=2;p++)dot(white,px+.104*p,py-.287+.067*sin(p*5),-3.607,.065,.014,.011)
  cord(ink,.013,[px-.308,2.433,-3.848],[px,2.67,-3.887],[px+.308,2.433,-3.848])
  dot(brass,px,2.678,-3.838,.057)
 }
 // Clock with a swinging pendulum sits behind the play area.
 const y=2.095
 dot(wood,0,y,-3.768,.505,.505,.151)
 dot(white,0,y,-3.683,.45,.45,.13)
 ring(brass,0,y,-3.637,.458,.045,false)
 for(let j=0;j<12;j++){
  const a=j*PI/6
  dot(j%3?wood:red,.357*sin(a),y+.357*cos(a),-3.565,.019,j%3?.04:.053,.026,-a)
 }
 dot(red,0,y,-3.459,.053)
 const fixed=finish();fixed.name='Cottage keepsakes';fixed.children[0].castShadow=false
 const hand=(r,color,dir=1)=>{
  const k=craft(land,0,y,-3.489+dir*.016)
  k.box(color,0,dir*r/2,0,.038,r,.031)
  if(dir<0)k.dot(brass,0,-r,0,.112,.136,.062)
  return k.finish()
 }
 const hours=hand(.197,ink),minutes=hand(.289,teal),pendulum=hand(.803,wood,-1)
 pendulum.position.z=-3.806
 for(const o of [pendulum,hours,minutes]){let r=o;while(r.parent&&r.parent!==land)r=r.parent;r.userData.liveSet=true}
 const previous=land.userData.animate
 let tick=0
 land.userData.animate=t=>{
  previous?.(t)
  pendulum.rotation.z=.244*sin(3.32*t)
  if(t<tick)return
  tick=t+10
  const now=new Date()
  hours.rotation.z=-(now.getHours()+now.getMinutes()/60)*PI/6
  minutes.rotation.z=-now.getMinutes()*PI/30
 }
}
