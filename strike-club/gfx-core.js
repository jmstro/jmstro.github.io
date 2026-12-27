/* STRIKE CLUB 5 • shared 3D helpers. Every graphics file reads its helpers from window.SCG. */
(() => {
'use strict';
window.SCG=window.SCG||{};
if(!window.THREE)return;
const T=window.THREE;
if (!T) return;
const {sin,cos,hypot,PI,abs,sqrt,min,max,exp,pow}=Math, TAU=PI*2;
const clamp=(x,a,b)=>min(b,max(a,x));
const rgba=(color,opacity)=>'rgba('+color+','+opacity+')';
const ramp=(a,b,s)=>a+(b-a)*s;
const seedRandom=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const col=n=>new T.Color(n);
const V=(x,y,z)=>new T.Vector3(x,y,z);
const XAXIS=V(1,0,0),YAXIS=V(0,1,0),ZAXIS=V(0,0,1);
const offwhite='#f7fcff';
const isLight=n=>{let x=col(n);return x.r*.25+x.g*.65+x.b*.1>.36};
const double=T.DoubleSide;
const backgrounds={};
function remembered(key,venue,create){
  const last=backgrounds[key];
  if(last&&last.venue===venue){
    const t=new T.CanvasTexture(last.image);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
    if(last.wrap)t.wrapS=t.wrapT=T.RepeatWrapping;
    return t
  }
  const t=create();
  backgrounds[key]={venue,image:t.image,wrap:t.wrapS===T.RepeatWrapping};return t
}
function paint(w,h,fn,repeat=false,scale=1) {
  const c=document.createElement('canvas'); c.width=w*scale; c.height=h*scale;
  const g=c.getContext('2d');if(scale!==1)g.scale(scale,scale);
  fn(g,w,h);
  const t=new T.CanvasTexture(c); t.colorSpace=T.SRGBColorSpace;
  if(repeat)t.wrapS=t.wrapT=T.RepeatWrapping;
  t.anisotropy=4;
  return t;
}
function fill(g,color,x,y,w,h){g.fillStyle=color;g.fillRect(x,y,w,h)}
function path(g,color,pts,line) {
  g.beginPath();g.moveTo(pts[0],pts[1]);
  for(let j=2;j<pts.length;j+=2)g.lineTo(pts[j],pts[j+1]);
  if(line){g.strokeStyle=color;g.lineWidth=line;g.stroke()}
  else {g.closePath();g.fillStyle=color;g.fill()}
}
function text(g,s,x,y,f,c,align='center',width=1000){
  g.font=f;g.textAlign=align;g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y,width)
}
function mesh(parent,geo,mat,x=0,y=0,z=0){
  const obj=new T.Mesh(geo,mat);obj.position.set(x,y,z);parent.add(obj);return obj
}
function panel(parent,mat,w,h,x,y,z,rx=0,ry=0) {
  const obj=mesh(parent,new T.PlaneGeometry(w,h),mat,x,y,z);
  obj.rotation.order='YXZ';obj.rotation.set(rx,ry,0);
  return obj;
}
function basic(p){return new T.MeshBasicMaterial(p)}
function matte(p){return new T.MeshLambertMaterial(p)}
// Vertex-color geometry batches. For players the vertices are authored in each
// joint's local space, then combined in their common bind pose.
class Batch {
  constructor(){this.pos=[];this.indices=[];this.colors=[];this.uv=[];this.bones=[];this.bone=-1}
  vert(x,y,z,c,u=.01,v=.01){
    this.pos.push(x,y,z);this.colors.push(c.r,c.g,c.b);
    if(this.bone>=0){this.uv.push(u,v);this.bones.push(this.bone,0,0,0)}
    return this.pos.length/3-1
  }
  quad(vs,c) {
    const i=this.pos.length/3;
    for(let j=0;j<12;j+=3)this.vert(vs[j],vs[j+1],vs[j+2],c);
    this.indices.push(i,i+1,i+2,i,i+2,i+3);
  }
  box(x,y,z,w,h,d,color) {
    const c=col(color),l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2,n=z-d/2,f=z+d/2;
    this.quad([l,b,f,r,b,f,r,t,f,l,t,f],c);
    this.quad([r,b,n,l,b,n,l,t,n,r,t,n],c);
    this.quad([r,b,f,r,b,n,r,t,n,r,t,f],c);
    this.quad([l,b,n,l,b,f,l,t,f,l,t,n],c);
    this.quad([l,t,f,r,t,f,r,t,n,l,t,n],c);
    this.quad([l,b,n,r,b,n,r,b,f,l,b,f],c)
  }
  // Rings of [height, half width, half depth, z center, x center, shade].
  form(profile,color,n=10,map=false){
    const c=col(color);
    for(let j=0;j<profile.length;j++) {
      const [h,w,d=w,z=0,x=0,shade=1]=profile[j];
      const tint=c.clone().multiplyScalar(shade);
      for(let k=0;k<=n;k++){
        const a=TAU*k/n-PI/2;
        const i=this.vert(x+w*sin(a),h,z+d*cos(a),tint,map?.72*k/n:.01,map?.13+.86*j/(profile.length-1):.01);
        if(k&&j)this.indices.push(i-n-2,i-n-1,i,i-n-2,i,i-1);
      }
    }
  }
  orb(x,y,z,w,h,d,color,n=8){
    this.form([[-1,.05],[-.75,.69],[-.22,.98],[.36,.94],[.8,.6],[1,.05]].map(([a,b])=>[y+a*h,b*w,b*d,z,x]),color,n);
  }
  strut(x1,y1,z1,x2,y2,z2,r,color,sides=5){
    const axis=V(x2-x1,y2-y1,z2-z1).normalize(),a=V(0,1,0);
    if(abs(axis.y)>.9)a.set(1,0,0);
    a.cross(axis).normalize();
    const b=V(0,0,0).crossVectors(axis,a),c=col(color);
    for(let j=0;j<=sides;j++){
      const t=j*TAU/sides,ca=cos(t)*r,sa=sin(t)*r;
      const x=ca*a.x+sa*b.x,y=ca*a.y+sa*b.y,z=ca*a.z+sa*b.z;
      const i=this.vert(x1+x,y1+y,z1+z,c);
      this.vert(x2+x,y2+y,z2+z,c);
      if(j)this.indices.push(i-2,i,i+1,i-2,i+1,i-1)
    }
  }
  build(){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(this.pos,3));
    g.setAttribute('color',new T.Float32BufferAttribute(this.colors,3));
    if(this.bones.length){
      g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2));
      // Two compact normalized byte influences are enough for a soft elbow or knee.
      g.setAttribute('skinIndex',new T.Uint8BufferAttribute(this.bones,4));
      const weights=new Uint8Array(this.bones.length);
      for(let n=0;n<weights.length;n+=4)weights[n]=255;
      g.setAttribute('skinWeight',new T.BufferAttribute(weights,4,true))
    }
    g.setIndex(this.indices);g.computeVertexNormals();return g
  }
  add(parent,mat=matte({vertexColors:true})){return mesh(parent,this.build(),mat)}
}
const unit=x=>clamp(x,0,1);
function smooth(x){x=unit(x);return x*x*(3-2*x)}
function pulse(x,a,b,c){return x<a||x>c?0:x<b?smooth((x-a)/(b-a)):smooth((c-x)/(c-b))}
const angular=x=>Math.atan2(sin(x),cos(x));
// Meshes, materials and textures flagged userData.shared belong to a cache that outlives one arena.
function release(root){
  const disposed=new Set();
  const free=x=>{
    if(!x||disposed.has(x)||x.userData?.shared||!x.dispose)return;
    disposed.add(x);x.dispose();
    if(x.isCanvasTexture&&x.image?.getContext&&!Object.values(backgrounds).some(b=>b.image===x.image))
      x.image.width=x.image.height=1
  };
  root.traverse(obj=>{
    if(obj.userData?.shared)return;
    if(obj.skeleton)free(obj.skeleton);
    if(obj.geometry)free(obj.geometry);
    if(obj.isInstancedMesh)free(obj);
    const mats=Array.isArray(obj.material)?obj.material:[obj.material];
    for(const mat of mats)if(mat&&!mat.userData?.shared){
      for(const key in mat)if(mat[key]&&mat[key].isTexture)free(mat[key]);
      for(const key in mat.uniforms||{}){const v=mat.uniforms[key].value;if(v?.isTexture)free(v)}
      free(mat)
    }
    for(const m of [obj.customDepthMaterial])if(m&&!m.userData?.shared)free(m)
  })
}
function blotTexture() {
  return paint(64,64,(g,w,h)=>{
    const grad=g.createRadialGradient(32,32,0,32,32,32);
    grad.addColorStop(0,'#ffffffea');grad.addColorStop(.31,'#ffffffb9');grad.addColorStop(.71,'#ffffff43');grad.addColorStop(1,'#ffffff00');
    fill(g,grad,0,0,w,h);
  })
}
// ---- Look -------------------------------------------------------------------------------------------------
// Film curve and colour grade run inside every material, so the picture keeps the browser's own multisampling
// and needs no extra full-screen pass. The mood number travels in the exposure uniform: mood*16 + exposure.
const moods={day:0,night:1,dusk:2,grey:3,studio:4,snow:5};
const grades=[ // saturation, contrast pivot gain, shadow tint, light tint
  [1.10,1.03,[-.004,.000,.010],[1.015,1.0,.975]],
  [1.12,1.05,[-.006,-.001,.016],[.985,1.0,1.03]],
  [1.12,1.04,[.008,-.003,.012],[1.055,1.0,.92]],
  [1.02,1.02,[-.004,.001,.008],[.985,1.0,1.015]],
  [1.06,1.03,[-.002,.000,.008],[1.01,1.0,.99]],
  [1.02,1.03,[-.006,.000,.012],[.99,1.0,1.02]]];
const vec=a=>'vec3('+a.map(x=>(+x).toFixed(4)).join(',')+')';
const filmGLSL=`
vec3 scFilm(vec3 x){x=max(x,vec3(0.));return x*(1.9*x+.12)/(x*(1.9*x+.62)+.18);}
vec3 scGrade(vec3 c,float mood){
 float s=1.,k=1.;vec3 lo=vec3(0.),hi=vec3(1.);
 ${grades.map(([s,k,lo,hi],i)=>`${i?'else ':''}if(mood<${i}.5){s=${s.toFixed(3)};k=${k.toFixed(3)};lo=${vec(lo)};hi=${vec(hi)};}`).join('\n ')}
 float l=dot(c,vec3(.2126,.7152,.0722));
 c=max(mix(vec3(l),c,s),0.);
 c=c*hi+lo*(1.-l);
 return clamp((c-.16)*k+.16,0.,1.);
}
`;
if(T.ShaderChunk)T.ShaderChunk.tonemapping_pars_fragment=T.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',
  filmGLSL+'vec3 CustomToneMapping( vec3 color ){float mood=floor(toneMappingExposure/16.);return scGrade(scFilm(color*(toneMappingExposure-mood*16.)),mood);}');
// Soft shadow with nine taps on a rotating disc plus bilinear weights on the middle one. Softer and cheaper than the stock filter.
if(T.ShaderChunk)T.ShaderChunk.shadowmap_pars_fragment=T.ShaderChunk.shadowmap_pars_fragment.replace('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )',`#elif defined( SHADOWMAP_TYPE_PCF_SOFT ) && defined( SC_SOFT )
   vec2 texel=1./shadowMapSize;float ang=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832;
   vec2 e=vec2(cos(ang),sin(ang))*texel*shadowRadius;vec2 g=vec2(-e.y,e.x);float sum=0.;
   sum+=texture2DCompare(shadowMap,shadowCoord.xy+e*.35,shadowCoord.z);sum+=texture2DCompare(shadowMap,shadowCoord.xy-e*.35,shadowCoord.z);
   sum+=texture2DCompare(shadowMap,shadowCoord.xy+g*.62,shadowCoord.z);sum+=texture2DCompare(shadowMap,shadowCoord.xy-g*.62,shadowCoord.z);
   sum+=texture2DCompare(shadowMap,shadowCoord.xy+(e+g)*.62,shadowCoord.z);sum+=texture2DCompare(shadowMap,shadowCoord.xy-(e+g)*.62,shadowCoord.z);
   sum+=texture2DCompare(shadowMap,shadowCoord.xy+(e-g)*.75,shadowCoord.z);sum+=texture2DCompare(shadowMap,shadowCoord.xy-(e-g)*.75,shadowCoord.z);
   shadow=sum*.125;
  #elif defined( SHADOWMAP_TYPE_PCF_SOFT )`);
const lookOf=(mood,exposure)=>(moods[mood]??0)*16+clamp(exposure,.02,15);
// One clock for every animated shader.
const clock={value:0};
const noiseGLSL=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
`;
// Patch helper: add uniforms and replace shader chunks in a stock material.
function patch(mat,uniforms,edit,key){
  mat.onBeforeCompile=s=>{Object.assign(s.uniforms,uniforms);
    const swap=(which,from,to)=>{if(!s[which].includes(from))console.warn('Shader part missing',from);s[which]=s[which].replace(from,to)};
    edit((a,b)=>swap('vertexShader',a,b),(a,b)=>swap('fragmentShader',a,b),s)};
  mat.customProgramCacheKey=()=>key;return mat
}
// A picture from an asset file. The returned texture is shared and stays usable when an arena closes.
function decoded(name,{srgb=true,repeat=false,aniso=4,mip=true,flip=true}={}){
  const bmp=SCAssets.get(name);if(!bmp)return null;
  const t=new T.Texture(bmp);t.flipY=false;t.premultiplyAlpha=false;t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;
  if(repeat)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=aniso;t.generateMipmaps=mip;t.minFilter=mip?T.LinearMipmapLinearFilter:T.LinearFilter;t.needsUpdate=true;return t
}
const toBitmap=b=>createImageBitmap(new Blob([b]),{premultiplyAlpha:'none',colorSpaceConversion:'none'}).catch(()=>createImageBitmap(new Blob([b])));
// Four grey tiles in one picture become one RGBA data texture (lossy alpha would hurt the normals).
async function toPlanes(b){
  const bmp=await toBitmap(b),n=bmp.width>>1,c=document.createElement('canvas');c.width=c.height=n*2;
  const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(bmp,0,0);bmp.close?.();
  const s=g.getImageData(0,0,n*2,n*2).data,d=new Uint8Array(n*n*4);c.width=c.height=1;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const o=(y*n+x)*4,p=(y*2*n+x)*4,q=((y+n)*2*n+x)*4;d[o]=s[p];d[o+1]=s[p+n*4];d[o+2]=s[q];d[o+3]=s[q+n*4]}
  return {data:d,size:n}
}
function planes(name,aniso=8){
  const p=SCAssets.get(name);if(!p)return null;
  const t=new T.DataTexture(p.data,p.size,p.size,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=aniso;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true;return t
}
// ---- Lens -------------------------------------------------------------------------------------------------
// Runs on the finished picture on the high tier. The canvas is copied, blurred at a quarter size and laid back
// over it: a soft glow round lamps and a light vignette in play, or a blurred background behind the scorer.
class Lens{
  constructor(renderer){
    this.r=renderer;this.cam=new T.OrthographicCamera(-1,1,1,-1,0,1);this.scene=new T.Scene();
    this.quad=new T.Mesh(new T.PlaneGeometry(2,2));this.quad.frustumCulled=false;this.scene.add(this.quad);this.w=this.h=0;this.at=new T.Vector2();
    const vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
    const mat=(u,f,o={})=>new T.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:'varying vec2 v;'+f,depthTest:false,depthWrite:false,toneMapped:false,...o});
    this.down=mat({t:{value:null},px:{value:new T.Vector2()},cut:{value:.8}},'uniform sampler2D t;uniform vec2 px;uniform float cut;void main(){vec3 c=(texture2D(t,v+px*vec2(-1,-1)).rgb+texture2D(t,v+px*vec2(1,-1)).rgb+texture2D(t,v+px*vec2(-1,1)).rgb+texture2D(t,v+px).rgb)*.25;float l=max(c.r,max(c.g,c.b));c*=smoothstep(cut,cut+.22,l+.0001);gl_FragColor=vec4(c,1.);}');
    this.blur=mat({t:{value:null},d:{value:new T.Vector2()}},'uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.2270;c+=(texture2D(t,v+d*1.3846).rgb+texture2D(t,v-d*1.3846).rgb)*.3162;c+=(texture2D(t,v+d*3.2308).rgb+texture2D(t,v-d*3.2308).rgb)*.0703;gl_FragColor=vec4(c,1.);}');
    this.glow=mat({a:{value:null},b:{value:null},k:{value:.5},vig:{value:.24},asp:{value:1.4}},'uniform sampler2D a,b;uniform float k,vig,asp;void main(){vec2 q=(v-.5)*vec2(min(asp,1.6)/1.4,1.);float d=smoothstep(.34,.95,length(q));gl_FragColor=vec4((texture2D(a,v).rgb*.55+texture2D(b,v).rgb*.7)*k,1.-d*vig);}',{transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.SrcAlphaFactor,blendEquation:T.AddEquation});
    // Focus: everything is behind the scorer. Ground rows blur by their distance, all rows above the horizon fully.
    this.focus=mat({a:{value:null},b:{value:null},hor:{value:.6},near:{value:.2}},'uniform sampler2D a,b;uniform float hor,near;void main(){float s=smoothstep(near,hor,v.y);vec3 c=mix(texture2D(a,v).rgb,texture2D(b,v).rgb,smoothstep(.35,1.,s)*.55);gl_FragColor=vec4(c,smoothstep(.02,.4,s));}',{transparent:true})
  }
  size(w,h){
    if(w===this.w&&h===this.h)return;this.drop();this.w=w;this.h=h;
    this.src=new T.FramebufferTexture(w,h);this.src.minFilter=this.src.magFilter=T.LinearFilter;
    const rt=k=>new T.WebGLRenderTarget(max(2,w>>k),max(2,h>>k),{depthBuffer:false,type:T.UnsignedByteType});
    this.a=[rt(2),rt(2)];this.b=[rt(4),rt(4)]
  }
  pass(mat,to){this.quad.material=mat;this.r.setRenderTarget(to);this.r.render(this.scene,this.cam)}
  soften(set,rounds){for(let i=0;i<rounds;i++){const [p,q]=set,u=this.blur.uniforms;u.t.value=p.texture;u.d.value.set((1+i)/p.width,0);this.pass(this.blur,q);u.t.value=q.texture;u.d.value.set(0,(1+i)/p.height);this.pass(this.blur,p)}}
  grab(cut,rounds){
    const r=this.r,s=r.getDrawingBufferSize(this.at);this.size(s.x,s.y);
    r.copyFramebufferToTexture(this.zero||(this.zero=new T.Vector2()),this.src);
    const d=this.down.uniforms;d.cut.value=cut;d.t.value=this.src;d.px.value.set(1/this.w,1/this.h);this.pass(this.down,this.a[0]);
    this.soften(this.a,rounds);d.cut.value=-1;d.t.value=this.a[0].texture;d.px.value.set(1/this.a[0].width,1/this.a[0].height);this.pass(this.down,this.b[0]);this.soften(this.b,2)
  }
  bloom(k,vig,cut=.8){
    const r=this.r,auto=r.autoClear;r.autoClear=false;this.grab(cut,1);const u=this.glow.uniforms;u.a.value=this.a[0].texture;u.b.value=this.b[0].texture;u.k.value=k;u.vig.value=vig;u.asp.value=this.w/this.h;
    this.pass(this.glow,null);r.autoClear=auto
  }
  background(horizon,near){
    const r=this.r,auto=r.autoClear;r.autoClear=false;this.grab(-1,2);const u=this.focus.uniforms;u.a.value=this.a[0].texture;u.b.value=this.b[0].texture;u.hor.value=horizon;u.near.value=near;
    this.pass(this.focus,null);r.autoClear=auto
  }
  drop(){for(const t of [...(this.a||[]),...(this.b||[]),this.src])t?.dispose();this.a=this.b=this.src=null}
  dispose(){this.drop();for(const m of [this.down,this.blur,this.glow,this.focus])m.dispose();this.quad.geometry.dispose()}
}
// Files that must be in memory before the first 3D frame. Each graphics file registers what it needs at load
// time. The launch screen waits on SCAssets.ready() and shows SCAssets.progress. A failed file resolves to null, so every
// user must keep a working fallback.
const jobs={},SCAssets=window.SCAssets={progress:0,items:{},
  add(name,url,parse=b=>b){
    if(jobs[name])return jobs[name];
    const run=()=>fetch(url).then(r=>{if(!r.ok)throw Error(url);return r.arrayBuffer()}).then(parse);
    return jobs[name]=run().catch(()=>run()).catch(e=>{console.warn('Asset skipped',name,e?.message);return null}).then(v=>{SCAssets.items[name]=v;const all=Object.keys(jobs).length;SCAssets.progress=Object.keys(SCAssets.items).length/all;return v})
  },
  get:name=>SCAssets.items[name]||null,
  ready:()=>Promise.all(Object.values(jobs)).then(()=>SCAssets)
};
Object.assign(window.SCG,{SCAssets,T,sin,cos,hypot,PI,abs,sqrt,min,max,exp,pow,TAU,clamp,rgba,ramp,seedRandom,col,V,XAXIS,YAXIS,ZAXIS,offwhite,isLight,double,backgrounds,remembered,paint,fill,path,text,mesh,panel,basic,matte,Batch,unit,smooth,pulse,angular,release,blotTexture,moods,lookOf,filmGLSL,noiseGLSL,clock,patch,decoded,toBitmap,toPlanes,planes,Lens});
})();
