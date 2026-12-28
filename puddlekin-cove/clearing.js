import {craft} from './items.js'
import * as T from './three.module.min.js'
const {sin,cos,PI}=Math
// A circle of meadow on a live-edge slice of cedar. The rotating pet rests on moss.
export function makeClearing(){
 const el=new T.Group(),q=craft(el),{dot,ring,cyl,flower,finish}=q
 cyl('#ad6237',0,.056,0,1.215,.088,1.23)
 ring('#87482c',0,.014,0,1.226,.017)
 ring('#edab56',0,.087,0,1.216,.016)
 ring('#5ba347',0,.104,0,1.167,.045)
 cyl('#9cdd62',0,.121,0,1.16,.031,1.16)
 let seed=223
 function noise(){seed=seed*16807%2147483647;return seed/2147483647}
 for(let i=0;i<45;i++){
  const a=i*.13962,r=1.14+.038*noise(),x=sin(a)*r,z=cos(a)*r
  dot(i%2?'#9bdb44':'#75c944',x,.13,z,.117,.044,.093,0,a)
  if(i%2===0)dot('#ffa953',sin(a)*1.224,.055,cos(a)*1.224,.026,.024,.014,0,a)
  if(i%3===0){
   dot('#dfef72',x*.91,.14,z*.91,.042,.004,.021,0,a+.9)
   dot('#dfef72',x*.87,.14,z*.87,.021,.004,.03,0,a-.54)
  }
 }
 for(let side of [-1,1]){
  for(let j=0;j<9;j++){
   const x=(1.08+j*.061)*side,z=.53-j*.105,h=.11+.24*noise()
   dot(['#2ea76d','#54be54','#aade47'][j%3],x,.075,z,.067,h,.117,-(.18+noise()*.88)*side,0,.42*noise()-.21)
   if(j%2===0)dot('#99df45',x+.138*side,.032,z+.06,.139,.064,.099,.46*side)
  }
  for(let j=0;j<3;j++){
   const x=side*(1.11+j*.18),z=.63-.26*j,y=[.217,.18,.331][j],r=[.088,.072,.102][j]
   flower([side>0?'#fffdf4':'#ff7d92','#ffd257',side>0?'#ff839e':'#fff9f2'][j],x,y,z,r)
   dot('#47af4a',x,y/2,z-.01,.015,y/2,.015)
  }
  const x=side*1.536
  for(let j=0;j<2;j++){
   const r=j?.091:.142,d=j?.23:0,u=x+d*side,z=j?.48:.33,h=r*1.06
   cyl('#fff3d6',u,h/2,z,r*.32,h,r*.45)
   dot('#ffddb8',u,h*.89,z,r,.022,r)
   dot(j?'#ff805c':'#f4583e',u,h,z,r,r*.73,r)
   for(let a of [-1,0,1])dot('#fff4de',u+sin(a*.72)*r*.8,h+r*(a?.355:.57),z+cos(a*.72)*r*(a?.82:.61),.146*r,.119*r,.151*r)
  }
 }
 finish()
 const shadow=new T.Mesh(new T.CircleGeometry(1.257,56),new T.MeshBasicMaterial({color:0x3c6632,transparent:true,opacity:.49,depthWrite:false}))
 shadow.rotation.x=-PI/2;shadow.position.set(.012,.012,.018);el.add(shadow)
 return el
}
