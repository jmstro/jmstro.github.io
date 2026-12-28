// Soft toy materials. All geometry remains attached to the pet's articulated parts.
import * as T from './three.module.min.js'
function randomStream(seed){
 return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
}
let fluff
function napMap(){
 if(fluff)return fluff
 // Tile fine tapered threads and flecks. Mip filtering prevents sparkling during motion.
 const c=document.createElement('canvas');c.width=c.height=256
 const a=c.getContext('2d'),rand=randomStream(4491)
 a.fillStyle='#808080';a.fillRect(0,0,256,256);a.lineCap='round'
 for(let i=0;i<20200;i++){
  const x=rand()*256,y=rand()*256,s=(rand()-.5)*1.25+.47*Math.cos(y*.047+x*.026),h=rand()*6+1
  a.strokeStyle=rand()>.495?'white':'black';a.globalAlpha=.22+rand()*.35;a.lineWidth=.59+rand()*.98
  for(let ox of [0,x<8?256:x>248?-256:0]){
   a.beginPath();a.moveTo(x+ox,y);a.lineTo(x+ox+h*s,y+h);a.stroke()
   if(y>247){a.beginPath();a.moveTo(x+ox,y-256);a.lineTo(x+ox+h*s,y+h-256);a.stroke()}
   if(x>=8&&x<=248)break
  }
 }
 fluff=new T.CanvasTexture(c);fluff.wrapS=fluff.wrapT=T.RepeatWrapping
 return fluff
}
const napped=[.94,.22,1.24,1.21,.57,.08,.61,1.03,1.13,.41,1,.16,.41,.92,.28]
function suede(mat,strength){
 if(!mat.isMeshStandardMaterial||mat.userData.velour||mat.metalness>.25)return
 mat.userData.velour=true
 const prev=mat.onBeforeCompile
 mat.customProgramCacheKey=()=> 'soft-brush-4'
 mat.onBeforeCompile=function(s,r){
  prev.call(this,s,r)
  s.uniforms.nap={value:napMap()};s.uniforms.amount={value:strength}
  s.vertexShader='varying vec3 toyCoord;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n toyCoord=position;')
  s.fragmentShader='varying vec3 toyCoord; uniform sampler2D nap; uniform float amount;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 p=toyCoord;
    vec2 st=p.xy + vec2(.42,.21)*p.z;
    st.x -= .43 * p.x * p.y;
    float fibre = texture2D(nap,st*1.56).r-.5;
    float bloom = texture2D(nap,st*.35+vec2(.29,.13)).r-.5;
    float facing=max(0.0,dot(normal,normalize(vViewPosition)));
    float velvet=pow(1.0-facing,2.45);
    float sunEdge=smoothstep(-.79,.74,dot(normal,vec3(.64,.69,-.1)));
    float change=amount*(fibre*.49+bloom*.075);
    outgoingLight *= vec3(1.+change);
    outgoingLight += velvet*(.38+sunEdge*.88+change*.82)*(.36+.62*amount)*(vec3(.155,.096,.057)+diffuseColor.rgb*.56);
    #include <opaque_fragment>
  `)
 }
}
// A groom of individually tapered, surface-coloured fibres. Barycentric sampling
// follows the Blender sculpt, including cheek proportions, instead of a sphere.
function groom(mesh,length,density){
 const source=mesh.geometry,idx=source.index?.array
 if(!idx||!source.attributes.uv)return
 const rand=randomStream(43859),vp=source.attributes.position,vn=source.attributes.normal,uv=source.attributes.uv
 const points=[],normals=[],coords=[],weights=[]
 const P=new T.Vector3(),N=new T.Vector3(),V=new T.Vector3(),A=new T.Vector3(),B=new T.Vector3(),C=new T.Vector3()
 const pt=(x,y,z,u,v,f)=>{points.push(x,y,z);normals.push(N.x,N.y,N.z);coords.push(u,v);weights.push(f,f,f)}
 for(let i=0;i<idx.length;i+=3){
  const a=idx[i],b=idx[i+1],c=idx[i+2]
  A.fromBufferAttribute(vp,a);B.fromBufferAttribute(vp,b);C.fromBufferAttribute(vp,c)
  const n=Math.floor(V.subVectors(B,A).cross(P.subVectors(C,A)).length()*density+rand())
  for(let k=0;k<n;k++){
   const m=Math.sqrt(rand()),w=1-m,h=m*rand(),l=m-h
   P.copy(A).multiplyScalar(w).addScaledVector(B,h).addScaledVector(C,l)
   if(P.z>.28&&Math.abs(P.x)<.63&&P.y>-.33&&P.y<.35)continue
   const interp=(attr,key)=>attr[key](a)*w+attr[key](b)*h+attr[key](c)*l
   N.set(interp(vn,'getX'),interp(vn,'getY'),interp(vn,'getZ')).normalize()
   let u=interp(uv,'getX'),v=interp(uv,'getY')
   const sx=P.x<0?-1:1,flank=Math.abs(P.x)
   V.set(-N.z+.55*(rand()-.5),rand()-.5,N.x).normalize().multiplyScalar(.002+rand()*.0035)
   const r=length*(.4+rand()*.67)*(.72+.5*flank)
   P.addScaledVector(N,-.0012)
   pt(P.x+V.x,P.y+V.y,P.z+V.z,u,v,.86)
   pt(P.x-V.x,P.y-V.y,P.z-V.z,u,v,.9)
   P.addScaledVector(N,r);P.x+=sx*(.16+rand()*.52)*r;P.y+=r*(rand()*.54-.57);P.z-=r*.42
   pt(P.x,P.y,P.z,u,v,1.04+rand()*.084)
  }
 }
 const g=new T.BufferGeometry()
 for(const [key,data,n]of [['position',points,3],['normal',normals,3],['color',weights,3],['uv',coords,2]])g.setAttribute(key,new T.Float32BufferAttribute(data,n))
 const mat=new T.MeshLambertMaterial({map:mesh.material.map,vertexColors:true,side:T.DoubleSide})
 mat.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n if(!gl_FrontFacing)normal=-normal;')}
 mat.customProgramCacheKey=()=> 'brush-tip'
 const fuzz=new T.Mesh(g,mat);fuzz.name='Silk tips';mesh.add(fuzz)
 return ()=>{g.dispose();mat.dispose()}
}
export function dressMaterial(node,style,hero){
 let face,fn
 const strength=napped[style.coat]??.88
 node.traverse(o=>{
  if(!o.isMesh)return
  if(o.name==='face')face=o
  if(o.material.isMeshStandardMaterial){
   o.receiveShadow=true
   if(o.geometry.attributes.position.count<74)o.castShadow=false
   suede(o.material,strength)
  }
 })
 if(hero&&face&&strength>.49){
  fn=groom(face,.014*strength,1160)
  const d=node.userData.dispose
  node.userData.dispose=()=>{fn?.();d?.()}
 }
}

