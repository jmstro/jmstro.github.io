/* STRIKE CLUB 5 • pitch, stands, crowd, weather, goals and props */
(() => {
'use strict';
if(!window.THREE)return;
const SCG=window.SCG,SCAssets=window.SCAssets;
const {T,XAXIS,YAXIS,ZAXIS,sin,cos,hypot,PI,abs,sqrt,min,max,exp,pow,TAU,clamp,ramp,seedRandom,col,V,offwhite,isLight,double,paint,fill,path,text,mesh,panel,basic,Batch,unit,smooth,blotTexture,athlete,pose,noiseGLSL,clock,patch,toBitmap,toPlanes,planes}=SCG;
// Pictures stay packed until an arena needs them. Only the turf detail is unpacked at launch.
const files={};
for(const [k,url,parse] of [
  ['arena-grass','assets/arena-grass.webp',toPlanes],['arena-grain','assets/arena-grain.webp',toPlanes],
  ['crowd-atlas','assets/crowd-atlas.webp',b=>b],['arena-trees','assets/arena-trees.webp',b=>b],['arena-people','assets/arena-people.bin',b=>b],
  ['arena-sky-day','assets/arena-sky-day.webp',b=>b],['arena-sky-dusk','assets/arena-sky-dusk.webp',b=>b],
  ['arena-sky-night','assets/arena-sky-night.webp',b=>b],['arena-sky-grey','assets/arena-sky-grey.webp',b=>b]])files[k]=SCAssets.add(k,url,parse);
// Unpack one picture into a texture. "done" runs when it is on hand, unless the arena has closed by then.
function picture(name,arena,o,done){
  files[name].then(b=>b&&toBitmap(b)).then(bmp=>{
    if(!bmp)return;if(arena.closed){bmp.close?.();return}
    const t=new T.Texture(bmp);t.flipY=false;t.premultiplyAlpha=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=o.aniso||4;
    if(o.repeatX)t.wrapS=T.RepeatWrapping;t.generateMipmaps=o.mip!==false;t.minFilter=o.mip===false?T.LinearFilter:T.LinearMipmapLinearFilter;t.needsUpdate=true;
    t.onUpdate=()=>{bmp.close?.();t.onUpdate=null};done(t)
  }).catch(e=>console.warn('Picture skipped',name,e?.message))
}
// Stadium data stays local. A custom ground grows with club facilities.
const grounds=[
 ['Grand Park',0,'#124fba','#ccfc41',[47,133,65],10,2,true,'stripes'],
 ['Neon Arena',1,'#482487','#3ef5ed',[33,124,80],10,2,true,'check'],
 ['Sunset Bay',2,'#126075','#ffc253',[88,145,62],4,1,false,'horizontal'],
 ['Champions Bowl',1,'#153769','#ffce64',[33,117,70],11,3,true,'rings'],
 ['Harbor Field',0,'#006078','#fa9a50',[56,136,82],4,1,false,'diagonal'],
 ['Mountain Peak',0,'#2e5161','#d9f9fb',[64,135,76],4,1,false,'check'],
 ['City Lights',1,'#24203d','#ff81be',[32,121,87],5,1,false,'diagonal'],
 ['Riverside Park',0,'#13614c','#fbec90',[66,143,60],3,1,false,'horizontal'],
 ['Backyard Arena',2,'#7b4730','#f8da91',[99,141,56],1,1,false,'natural'],
 ['Street Kings',1,'#23242f','#ff9d42',[87,108,123],2,1,false,'asphalt'],
 ['Winter Stadium',0,'#126c98','#b2f2f9',[72,127,109],6,1,true,'check'],
 ['Indoor Arena',1,'#154475','#55d5f7',[37,126,117],7,1,true,'indoor'],
 ['Home Ground',0,'#174498','#d2fb4e',[52,137,63],6,1,false,'stripes']
];
function groundSpec(id,weather,day,arcade,custom={}){
  if(!grounds[id])id=0;
  const [label,scene,color,accent,turf,rows,tiers,roof,pattern]=grounds[id];
  const own=id===12,level=clamp(Number(custom.level)||0,0,5),covered=id===11;
  const mood=covered?1:day==='night'?1:weather==='sunset'?2:day==='day'?0:scene;
  const snow=weather==='snow',wet=['rain','storm'].includes(weather),cold=snow||id===10;
  const grass=arcade==='beach'?'sand':arcade==='ice'?'ice':own?custom.grass||pattern:pattern;
  const pitch={sand:[201,164,100],ice:[134,178,201],asphalt:[83,96,105]}[grass]||turf;
  const night=mood===1;
  return {id,label:own?String(custom.name||label).slice(0,24).toUpperCase():label.toUpperCase(),mood,night,own,level,covered,grass,
    weather,day,wet:wet&&!covered,cold,snow:snow&&!covered,storm:weather==='storm'&&!covered,mist:weather==='fog'&&!covered,cloudy:(['cloudy','overcast'].includes(weather)||wet||snow)&&!covered,
    seats:own?custom.seats||color:color,accent,pitch,rows:own?level*2+1:rows,tiers:own&&level>3?2:tiers,
    roof:own?!!custom.roof:roof,lights:own?!!custom.lights:night||roof,screen:own?!!custom.screen:![7,8,9].includes(id),
    cups:own?custom.cups||0:0,key:[id,mood,weather,grass].join(':')}
}
window.strikeGround=groundSpec;
const linear=h=>{const c=col(h);return V(c.r,c.g,c.b)};
// Light for one mood. sun: direction to the key light. amb: mean radiance of the sky dome.
function climate(spec){
  const k=spec.covered?'hall':spec.night?'night':spec.mood===2?'dusk':spec.snow||spec.id===10&&spec.cloudy?'snow':spec.cloudy||spec.mist?'grey':'day';
  const c={
    day:{look:'day',exposure:.94,sun:[-.56,.80,.36],sunCol:'#fff3dd',sunI:4.3,fill:[.5,.5,.7],fillCol:'#bcd8ff',fillI:.55,top:'#5c93d6',hor:'#bfd9ec',amb:.50,ground:'#35522b',fog:'#bcd6e8',dens:.0021,sky:'day'},
    dusk:{look:'dusk',exposure:1.10,sun:[-.84,.44,.12],sunCol:'#ffcd97',sunI:4.6,fill:[.6,.55,.6],fillCol:'#a9a4e8',fillI:.95,top:'#7f86b8',hor:'#efbf9a',amb:.54,ground:'#3d4427',fog:'#dba98c',dens:.0030,sky:'dusk'},
    night:{look:'night',exposure:1.04,sun:[-.50,.82,.42],sunCol:'#f1f6ff',sunI:2.75,fill:[.55,.74,.30],fillCol:'#d5e3ff',fillI:1.25,top:'#121b3a',hor:'#3c4a7c',amb:.30,ground:'#24402a',fog:'#1a2447',dens:.0034,sky:'night'},
    hall:{look:'night',exposure:1.02,sun:[-.34,.88,.30],sunCol:'#fff8ec',sunI:2.9,fill:[.5,.8,.25],fillCol:'#e5eeff',fillI:1.5,top:'#4a5367',hor:'#55607a',amb:.36,ground:'#28433f',fog:'#1b2338',dens:.0016,sky:null},
    grey:{look:'grey',exposure:1.0,sun:[-.34,.90,.28],sunCol:'#f2f6fa',sunI:1.75,fill:[.4,.6,.6],fillCol:'#dbe6f0',fillI:.45,top:'#93a3b4',hor:'#c0cbd4',amb:.72,ground:'#3a5231',fog:'#b4c0ca',dens:.0036,sky:'grey'},
    snow:{look:'snow',exposure:.92,sun:[-.42,.84,.34],sunCol:'#f6faff',sunI:1.9,fill:[.4,.6,.6],fillCol:'#d9e8fa',fillI:.5,top:'#9fb2c8',hor:'#d3dfe9',amb:.80,ground:'#9fb0b8',fog:'#cbd9e4',dens:.0050,sky:'grey'}}[k];
  c.kind=k;c.sun=V(...c.sun).normalize();c.fill=V(...c.fill).normalize();
  if(spec.mist){c.dens=.0125;c.sunI*=.62;c.fog=spec.night?'#38456a':spec.mood===2?'#d9b7a6':'#c3cfd8';c.amb*=1.1}
  if(spec.storm){c.sunI*=.74;c.amb*=.80;c.dens*=1.7}
  if(spec.wet&&spec.night){c.sunI*=.92;c.dens*=1.9}
  if(spec.id===10&&k==='day'){c.fog='#cfe0ee';c.dens=.0032}
  return c
}
// A small scene of sky, lamps, stands and grass. It is blurred into the environment light that all glossy and
// skin surfaces read, so players sit in this ground and not in a generic studio.
function skyLight(renderer,spec,lit,scene){
  const s=new T.Scene(),night=spec.night;
  const dome=new T.Mesh(new T.SphereGeometry(20,40,24),new T.ShaderMaterial({side:T.BackSide,toneMapped:false,uniforms:{
    top:{value:linear(lit.top)},hor:{value:linear(lit.hor)},gnd:{value:linear(lit.ground)},seat:{value:linear(spec.seats)},sun:{value:lit.sun},sunC:{value:linear(lit.sunCol)},
    k:{value:lit.amb/.42},sunK:{value:night?0:lit.kind==='grey'||lit.kind==='snow'?.8:lit.sunI*1.6},lamp:{value:spec.covered?2:night?1:0},wall:{value:spec.rows>3?1:.35}},
    vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 d;uniform vec3 top,hor,gnd,seat,sun,sunC;uniform float k,sunK,lamp,wall;${noiseGLSL}
    void main(){vec3 n=normalize(d);float e=n.y;vec3 c=mix(hor,top,smoothstep(0.,.7,e))*k;
     float mu=max(0.,dot(n,sun));c+=sunC*sunK*(pow(mu,60.)*1.4+pow(mu,6.)*.10);
     float st=smoothstep(.02,.03,e)*(1.-smoothstep(.30,.34,e))*wall;float g=vnoise(vec2(atan(n.z,n.x)*30.,e*70.));
     c=mix(c,(seat*.35+vec3(.10,.10,.11)+g*.10)*(.35+k*.4),st);
     float a=atan(n.z,n.x);float bank=smoothstep(.93,.97,abs(cos(a*2.+.35)))*smoothstep(.40,.43,e)*(1.-smoothstep(.52,.55,e));
     if(lamp<1.5)c+=vec3(1.,1.02,1.08)*lamp*(bank*13.+smoothstep(.36,.38,e)*(1.-smoothstep(.40,.42,e))*2.2);
     else if(e>.05){vec2 q=n.xz/e;vec2 f=abs(fract(q*vec2(.85,1.25))-.5);c+=vec3(9.)*smoothstep(.12,.17,f.x)*(1.-smoothstep(.07,.10,f.y))*(1.-smoothstep(1.6,3.2,length(q)));}
     c=mix(gnd*(.30+k*.7),c,smoothstep(-.03,.02,e));gl_FragColor=vec4(c,1.);}`}));
  s.add(dome);
  const pm=new T.PMREMGenerator(renderer),rt=pm.fromScene(s,0,.1,50);scene.environment=rt.texture;
  // A sharper copy for wet grass, ice and the polished hall floor.
  let cube=null;
  if(spec.wet||spec.grass==='ice'||spec.grass==='indoor'){
    cube=new T.WebGLCubeRenderTarget(128,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
    const cc=new T.CubeCamera(.1,50,cube);cc.update(renderer,s)
  }
  pm.dispose();dome.geometry.dispose();dome.material.dispose();
  return {cube:cube?.texture||null,dispose(){rt.dispose();cube?.dispose()}}
}
// Lambert surface with the sky's fill added. "add" extends the shader.
function lit(params,ambient=1,add,key='lit'){
  const m=new T.MeshLambertMaterial(params);
  return patch(m,{uAmb:{value:ambient}},(v,f,s)=>{
    f('void main() {','uniform float uAmb;\nvoid main() {');f('#include <lights_fragment_maps>','irradiance*=uAmb;\n#include <lights_fragment_maps>');add?.(v,f,s)},key)
}
// ---- Pitch ------------------------------------------------------------------------------------------------
// The field is one plane. Lines, mowing and wear are worked out per pixel from the field table, so they stay
// sharp from the flyover down to boot height and fit every field size. Blade detail comes from a baked tile.
const patterns=['stripes','check','horizontal','rings','diagonal','natural','asphalt','indoor','sand','ice'];
const pitchGLSL=`
uniform vec2 uP,uBox,uSix;uniform vec3 uMark;uniform float uCorner,uBand,uLean;uniform vec3 uG0,uG1,uSoil;uniform float uSnow;
#define HALF .062
float cover(float d){float w=max(fwidth(d),1e-4);return max(0.,min(d+HALF,w*.5)-max(d-HALF,-w*.5))/w;}
float sq(float x,float w){return clamp(sin(x*3.14159265)/(3.14159265*w),-1.,1.);}
// Paint on the field: 0..1.
float marks(vec2 p){
 vec2 q=uP*.5-abs(p-uP*.5);float ay=abs(p.y-uP.y*.5),L=0.;
 float inx=step(-HALF,q.x),iny=step(-HALF,q.y);
 L=max(cover(q.x)*iny,cover(q.y)*inx);
 L=max(L,cover(p.x-uP.x*.5)*step(0.,q.y));
 float r=length(p-uP*.5);L=max(L,cover(r-uMark.y));L=max(L,1.-smoothstep(.13,.15+fwidth(r),r));
 L=max(L,cover(q.x-uBox.x)*step(ay,uBox.y*.5+HALF));L=max(L,cover(ay-uBox.y*.5)*step(q.x,uBox.x)*step(0.,q.x));
 L=max(L,cover(q.x-uSix.x)*step(ay,uSix.y*.5+HALF));L=max(L,cover(ay-uSix.y*.5)*step(q.x,uSix.x)*step(0.,q.x));
 float d=length(vec2(q.x-uMark.x,ay));L=max(L,cover(d-uMark.y)*step(uBox.x,q.x));L=max(L,1.-smoothstep(.12,.14+fwidth(d),d));
 L=max(L,cover(length(q)-uCorner)*step(0.,q.x)*step(0.,q.y));return L;}
// Mown grass lies toward or away from the camera. xy = lean direction, z = plain light/dark share.
vec3 mown(vec2 p,float aa){
 vec2 c=p-uP*.5;float w=aa/uBand*.9+.010;
#if PATTERN==0
 float s=sq(c.x/uBand,w);return vec3(0.,s,s);
#elif PATTERN==1
 float s=sq(c.x/uBand,w),t=sq(c.y/uBand,w);return vec3(t*.62,s*.75,s*.6+t*.5);
#elif PATTERN==2
 float s=sq(c.y/uBand,w);return vec3(s*.5,s*.75,s);
#elif PATTERN==3
 float s=sq(length(c)/uBand,w);return vec3(0.,s*.95,s);
#elif PATTERN==4
 float s=sq((c.x+c.y)*.7071/uBand,w),t=sq((c.x-c.y)*.7071/uBand,w);return vec3(vec2(.7,-.7)*s,s*.9+t*.25);
#else
 return vec3(0.,.15,0.);
#endif
}
float wearAt(vec2 p){
 vec2 q=uP*.5-abs(p-uP*.5);float ay=abs(p.y-uP.y*.5);
 float w=(1.-smoothstep(.0,1.,length(vec2((q.x-1.1)/2.5,ay/3.9))))*.95;
 w=max(w,.7*(1.-smoothstep(0.,1.,length(vec2(q.x-uMark.x,ay))/.8)));
 w=max(w,.5*(1.-smoothstep(0.,1.,length(p-uP*.5)/1.7)));
 w=max(w,.22*(1.-smoothstep(.2,1.1,abs(q.y+.9)))*step(0.,q.x)*step(p.y,uP.y*.5));return w;}
`;
const srgb=(r,g,b)=>{const c=new T.Color().setRGB(r/255,g/255,b/255,T.SRGBColorSpace);return V(c.r,c.g,c.b)};
function turfUniforms(spec,P,light){
  const g=spec.grass,hard=['asphalt','indoor','sand','ice'].includes(g);
  // The venue table holds display colours. Pull them to a believable grass albedo and keep the venue's hue.
  const base=srgb(...spec.pitch);
  if(!hard){const l=base.x*.21+base.y*.72+base.z*.07;base.multiplyScalar(.112/l);base.lerp(V(.060,.126,.034),.72)}
  const dry=hard?base.clone().multiplyScalar(1.12):base.clone().lerp(V(.17,.195,.06),.30);
  const bands=g==='rings'?max(3,Math.round(P.L/2/5.2)):g==='check'?max(3,Math.round(P.L/2/4.4)):max(3,Math.round(P.L/2/5));
  return {uP:{value:new T.Vector2(P.L,P.W)},uBox:{value:new T.Vector2(P.box.d,P.box.w)},uSix:{value:new T.Vector2(P.six.d,P.six.w)},
    uMark:{value:V(P.spot,P.circle,0)},uCorner:{value:P.corner},uBand:{value:g==='horizontal'?P.W/2/Math.max(3,Math.round(P.W/2/4)):P.L/2/bands},uLean:{value:1},
    uG0:{value:base},uG1:{value:dry},uSoil:{value:g==='asphalt'?V(.06,.06,.065):V(.115,.090,.045)},uSnow:{value:spec.snow?1:spec.cold?.34:0},
    uSun:{value:light.sun},uSunC:{value:linear(light.sunCol).lerp(V(1,1,1),light.kind==='dusk'?.45:0).multiplyScalar(light.sunI/PI*(light.kind==='dusk'?1.55:light.kind==='night'?1.32:1))},uFill:{value:light.fill},uFillC:{value:linear(light.fillCol).multiplyScalar(light.fillI/PI)},
    uSky:{value:linear(light.top).lerp(linear(light.hor),.45).multiplyScalar(light.amb/.42*(hard?1:1.12))},uWet:{value:spec.wet?1:0},uGloss:{value:g==='indoor'?1:g==='ice'?.8:0},
    uLine:{value:spec.snow||g==='ice'?V(.74,.20,.02):g==='sand'?V(.12,.20,.46):V(.80,.83,.78)},uApron:{value:apronColor(spec)},uTime:clock,uSpill:{value:linear(spec.accent).multiplyScalar(spec.night?.10:0)},uGap:{value:2.35}}
}
const apronColor=s=>s.grass==='sand'?V(.50,.36,.18):s.grass==='ice'?V(.33,.42,.50):s.grass==='asphalt'?V(.052,.054,.060):s.grass==='indoor'?V(.045,.075,.15):s.id===9?V(.055,.055,.06):s.id===6?V(.05,.055,.075):s.id===1?V(.035,.055,.075):V(.040,.092,.034);
function turf(arena,scene,spec,P,light,low){
  const u=turfUniforms(spec,P,light),hard=['asphalt','indoor','sand','ice'].includes(spec.grass),k=patterns.indexOf(spec.grass);
  Object.assign(u,{tDet:{value:null},tGrain:{value:null},tCube:{value:arena.env.cube}});
  // The detail tiles are normally in memory by now. If not, start plain and swap them in.
  for(const [key,name,a] of [['tDet','arena-grass',low?2:arena.quality==='high'?8:4],['tGrain','arena-grain',low?2:4]]){
    const t=planes(name,a);u[key].value=t||plainPlanes();
    if(!t)files[name].then(()=>{const late=!arena.closed&&planes(name,a);if(late){u[key].value.dispose();u[key].value=late}})
  }
  const mat=new T.MeshLambertMaterial({color:'#ffffff'});mat.defines={PATTERN:k<0?0:k};if(hard)mat.defines.HARD=1;if(arena.env.cube)mat.defines.MIRROR=1;if(low)mat.defines.LITE=1;if(!low)mat.defines.SC_SOFT=1;
    patch(mat,u,(v,f)=>{
    v('void main() {','varying vec3 vW;\nvoid main() {');v('#include <fog_vertex>','#include <fog_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;');
    f('void main() {',`varying vec3 vW;uniform sampler2D tDet,tGrain;uniform vec3 uSun,uSunC,uFill,uFillC,uSky,uLine,uApron,uSpill;uniform float uWet,uGloss,uTime,uGap;
#ifdef MIRROR
uniform samplerCube tCube;
#endif
${noiseGLSL}${pitchGLSL}
void main() {`);
    // Replace the stock light loop: one shadowed key, one plain fill and an even sky term.
    f('#include <lights_lambert_fragment>','');f('#include <lights_fragment_begin>','');f('#include <lights_fragment_maps>','');f('#include <lights_fragment_end>','');f('#include <aomap_fragment>','');
    f('vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;',`
 vec2 p=vW.xz;vec3 eye=cameraPosition-vW;float dist=length(eye);vec3 E=eye/dist;float px=sqrt(length(dFdx(p))*length(dFdy(p)))*1.4;
 vec2 q=uP*.5-abs(p-uP*.5);float inside=min(q.x,q.y);
 vec4 mott=texture2D(tGrain,p*.043),fine=texture2D(tGrain,p*.31+.37);
 float macro=(mott.g-.5)*.50+(texture2D(tGrain,p*.0117+.2).g-.5)*.45;
 float tuft=(fine.g-.5);
 float near=1.-smoothstep(.004,.030,px);   // blade scale is only visible up close
 vec3 N=vec3(0.,1.,0.),C;float gloss=0.,hgt=.5,sh=1.,t1=0.,t2=0.;
#ifdef HARD
 #if PATTERN==6
  vec4 g=texture2D(tGrain,p*.9);float crack=smoothstep(.985,1.,1.-abs(vnoise(p*.55+mott.g*2.)-.5)*2.)*.5;
  C=uG0*(1.+(g.r-.5)*.55*(.35+.65*near)+macro*.35)*(1.-crack*.5);N.xz+=(g.ba-.5)*.5*near;hgt=g.r;
  // Painted court: coloured key areas and centre circle.
  float ay=abs(p.y-uP.y*.5);float key=step(q.x,uBox.x)*step(ay,uBox.y*.5)*step(0.,q.x);float mid=step(length(p-uP*.5),uMark.y);
  float worn=.82+.18*smoothstep(.25,.6,g.r+macro*.3);C=mix(C,vec3(.23,.055,.035)*(1.+macro*.3),key*worn*.86);C=mix(C,vec3(.42,.17,.025)*(1.+macro*.3),mid*worn*.86);gloss=.10;
 #elif PATTERN==7
  // Maple strips with painted goal areas and a clear varnish.
  vec4 g=texture2D(tGrain,p*vec2(.35,2.6));vec2 pl=vec2(p.x/1.7,p.y/.105);float row=floor(pl.y);pl.x+=h21(vec2(row,3.7))*7.;vec2 id=vec2(floor(pl.x),row);float tn=h21(id);
  float lw=clamp(1.-px/.05,0.,1.);float gap=max(1.-smoothstep(.0,.05+px*9.,min(fract(pl.y),1.-fract(pl.y))),1.-smoothstep(0.,.006+px*.6,min(fract(pl.x),1.-fract(pl.x))))*lw;
  C=mix(vec3(.40,.235,.105),vec3(.54,.345,.17),tn*mix(.45,1.,lw)+(g.r-.5)*.6*lw+(1.-lw)*.27)*(1.+macro*.12)*(1.-gap*.45);
  float ay=abs(p.y-uP.y*.5);float key=step(q.x,uBox.x)*step(ay,uBox.y*.5)*step(0.,q.x);C=mix(C,vec3(.030,.115,.27)*(1.+(tn-.5)*.10*lw),key*.93);
  float ring=step(length(p-uP*.5),uMark.y);C=mix(C,vec3(.030,.115,.27)*(1.+(tn-.5)*.10*lw),ring*.93);N.xz+=(g.ba-.5)*.012;gloss=1.;
 #elif PATTERN==8
  vec4 g=texture2D(tGrain,p*.75);float dune=vnoise(p*vec2(.9,2.6)+macro*2.)*.6+vnoise(p*vec2(2.3,6.1))*.4;
  C=uG0*(1.+(g.r-.5)*.35*(.4+.6*near)+(fine.r-.5)*.42+(dune-.5)*.30+macro*.26);N.xz+=(g.ba-.5)*.55*near+vec2(dFdx(dune),0.)*0.;N.x+=(vnoise(p*2.2)-.5)*.32;N.z+=(vnoise(p*2.2+9.)-.5)*.32;
 #else
  vec4 g=texture2D(tGrain,p*vec2(.35,2.1));float cut=smoothstep(.72,.80,vnoise(p*vec2(.7,9.)+macro*4.))+smoothstep(.74,.82,vnoise(p.yx*vec2(.6,8.)));
  C=vec3(.42,.58,.70)*(1.+macro*.22)+cut*.10;N.xz+=(g.ba-.5)*.03;gloss=.85;
 #endif
#else
 vec3 mw=mown(p,px);float dirn=mw.y+mw.x<0.?-1.:1.;
 bool side=abs(mw.x)>abs(mw.y);vec2 pr=side?p.yx:p;pr.y*=dirn;vec2 dx=dFdx(p),dy=dFdy(p);if(side){dx=dx.yx;dy=dy.yx;}dx.y*=dirn;dy.y*=dirn;
 vec4 det=textureGrad(tDet,pr/1.5,dx/1.5,dy/1.5);float lum=pow(det.r,1.6)*2.25;
 // Tufts: the same blades read at larger sizes, so the turf keeps its grain at every distance.
 t1=texture2D(tDet,p.yx*.217+.13).r-.60;t2=texture2D(tDet,vec2(p.x*.829-p.y*.559,p.x*.559+p.y*.829)*.405).r-.60;
 vec2 nn=(det.ba-.5)*2.;if(side)nn=nn.yx;N.xz+=nn*dirn*.62*(.25+.75*near);
 float rough=t1*.80+t2*.85;lum=1.+(lum-1.)*mix(1.45,1.,near)+rough*mix(1.,.45,near);lum*=1.+tuft*.10;hgt=det.r;
 C=mix(uG0,uG1,clamp(.30+macro*.75+rough*.9+(det.g-.5)*.8*near,0.,1.))*max(.25,lum)*(1.+macro*.24);
 // Blades that lie away from the viewer shine, blades toward the viewer show their dark side.
 vec2 vd=normalize(-E.xz+1e-4),sd=normalize(uSun.xz+1e-4);
 float stripe=dot(mw.xy,vd)*.175*uLean+dot(mw.xy,-sd)*.045-mw.z*.050;C*=1.+stripe;C=mix(C,C*vec3(1.06,1.02,.86),clamp(stripe*1.6,0.,1.));
 float wr=wearAt(p);wr=smoothstep(.30,.95,wr*1.25+macro*.5+(det.r-.55)*.35*near+(fine.g-.5)*.4)*step(0.,q.x+.4);
 C=mix(C,mix(uG1*1.05,uSoil,.42)*(.72+.5*lum*.6),wr*.62);
#endif
 // Outside the mown field: darker service strip, then the ground under the stands.
 float out1=smoothstep(uGap,uGap+max(px,.03),-inside);C=mix(C,uApron*(.86+.28*fine.r+macro*.22),out1);
 float L=marks(p);
#ifndef HARD
 L*=mix(1.,smoothstep(.22,.52,hgt+(L-.5)*.45),near);L*=.97-.22*smoothstep(.45,.75,fine.g+macro*.3);
#else
 L*=.94-.34*smoothstep(.55,.80,fine.g+macro*.3);
#endif
 // Snow settles between the blades and piles up outside the lines.
 float white=0.;
#ifndef LITE
 if(uSnow>0.){float n=vnoise(p*.55)*.5+vnoise(p*1.7)*.3+fine.g*.35;float deep=uSnow>.9?.42:.0;white=smoothstep(.34,1.02,n*.72+.17+deep*.60-t1*.55-t2*.45-hgt*.30*near+smoothstep(-.6,2.6,-inside)*.55*uSnow);white*=1.-.8*smoothstep(.45,.0,abs(inside))*step(-.5,inside);
  C=mix(C,vec3(.55,.61,.69)*(.88+.20*fine.r),white*.92);N=normalize(mix(N,vec3((fine.ba-.5).x*.5,1.,(fine.ba-.5).y*.5),white));}
#endif
 C=mix(C,uLine*(.86+.22*hgt),L);
 float pool=0.;
 if(uWet>0.){pool=smoothstep(.56,.74,vnoise(p*.55+3.)*.45+vnoise(p*1.9)*.17+mott.g*.42+wearAt(p)*.22);C*=mix(.74,.58,pool);}
 N=normalize(N);
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS>0
 DirectionalLightShadow dl=directionalLightShadows[0];sh=getShadow(directionalShadowMap[0],dl.shadowMapSize,dl.shadowBias,dl.shadowRadius,vDirectionalShadowCoord[0]);
#endif
 float nl=max(0.,dot(N,uSun));
 vec3 light=uSunC*nl*sh+uFillC*max(0.,dot(N,uFill))*(.55+.45*sh)+uSky*(.80+.20*N.y);
 vec3 outgoingLight=C*light;
#ifndef HARD
 // Light through the blades when looking toward the sun, and a dry sheen.
 float back=pow(max(0.,dot(-E,uSun)),3.);outgoingLight+=C*uSunC*sh*back*vec3(.75,.80,.25)*.8;
 vec3 H=normalize(E+uSun);outgoingLight+=uSunC*sh*pow(max(0.,dot(normalize(vec3(N.x*.6,1.,N.z*.6)),H)),18.)*(.030+.10*uWet)*(.6+hgt);
#endif
 if(uSpill.r+uSpill.g+uSpill.b>0.)outgoingLight+=C*uSpill*9.*exp(-max(0.,inside+2.6)*.42);
#ifdef MIRROR
 {vec3 Nr=normalize(vec3(N.x*mix(.22,.04,max(pool,gloss)),1.,N.z*mix(.22,.04,max(pool,gloss))));vec3 R=reflect(-E,Nr);float fr=.03+.97*pow(1.-max(0.,dot(Nr,E)),5.);
  float k=max(uWet*mix(.20,.30,pool),gloss*.55)*(1.-white);vec3 env=textureLod(tCube,vec3(-R.x,R.y,R.z),mix(4.2,2.2,max(pool,gloss*.6))).rgb;env=min(env,vec3(1.5));env*=mix(vec3(1.),vec3(.72,.80,.86),uWet);
  outgoingLight=mix(outgoingLight,env,clamp(fr*k,0.,.9));outgoingLight+=env*k*.02;}
#else
 if(gloss>0.){vec3 H2=normalize(E+uSun);outgoingLight+=uSunC*sh*gloss*pow(max(0.,dot(N,H2)),60.)*.5;}
#endif
`)},'turf'+k+hard+low+!!arena.env.cube);
  const m=panel(scene,mat,P.L+44,P.W+40,P.cx,0,P.cy,-PI/2);m.receiveShadow=!low;m.renderOrder=-20;m.name='turf';
  const cover=low||hard?null:grassNear(scene,u,spec,k<0?0:k);
  return {mat,uniforms:u,update(c,on){cover?.(c,on)},dispose(){u.tDet.value.dispose();u.tGrain.value.dispose()}}
}
function plainPlanes(){const d=new Uint8Array(4).fill(128);d[0]=148;const t=new T.DataTexture(d,1,1,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true;return t}
// Real blades round the point a low camera looks at. They read the same field colours as the plane below, and
// shrink to nothing at the rim, so there is no visible edge.
function grassNear(scene,u,spec,pattern){
  const N=70,cell=.088,R=N*cell*.5,g=new T.InstancedBufferGeometry(),v=[],idx=[],rand=seedRandom(3810);
  for(let b=0;b<5;b++){
    const x=(rand()-.5)*.11,z=(rand()-.5)*.11,a=rand()*TAU,h=.026+rand()*.018,w=.0034+rand()*.0018,le=.35+rand()*.5,o=v.length/4,dx=cos(a)*w,dz=sin(a)*w,lx=(rand()-.5)*.018,lz=.02*le;
    v.push(x-dx,0,z-dz,b, x+dx,0,z+dz,b, x-dx*.75+lx*.35,h*.55,z-dz*.75+lz*.35,b, x+dx*.75+lx*.35,h*.55,z+dz*.75+lz*.35,b, x+lx,h,z+lz,b);
    idx.push(o,o+1,o+3,o,o+3,o+2,o+2,o+3,o+4)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(v,4));g.setIndex(idx);
  const at=[];for(let i=0;i<N*N;i++){const x=i%N,z=Math.floor(i/N);if(hypot(x-N/2+.5,z-N/2+.5)<N/2)at.push(x-N/2,z-N/2)}
  g.setAttribute('cell',new T.InstancedBufferAttribute(new Float32Array(at),2));g.instanceCount=at.length/2;
  const mat=new T.MeshLambertMaterial({side:double});mat.defines={PATTERN:pattern,SC_SOFT:1};
  const own={uAt:{value:new T.Vector2()},uCell:{value:cell},uR:{value:R},uTall:{value:1}};
  patch(mat,{...u,...own},(vs,f)=>{
    vs('void main() {',`attribute vec2 cell;uniform vec2 uAt;uniform float uCell,uR,uTall;varying vec3 vW,vC;varying float vH;uniform sampler2D tGrain;\n${noiseGLSL}
#define fwidth(x) .01
${pitchGLSL}
void main() {`);
    vs('#include <begin_vertex>',`vec2 id=floor(uAt/uCell)+cell;vec2 rnd=vec2(h21(id*.731+3.1),h21(id*1.37+7.7));vec2 o=(id+rnd)*uCell;
 float far=length(o-uAt)/uR;float keep=1.-smoothstep(.62,1.,far);vec3 mw=mown(o,.05);float ang=rnd.x*6.283;vec2 q=position.xz;q=vec2(q.x*cos(ang)-q.y*sin(ang),q.x*sin(ang)+q.y*cos(ang));
 float h=position.y;vec2 lean=(mw.xy*1.1+(rnd-.5)*.9)*h*.75;float wr=wearAt(o);float tall=keep*uTall*(.75+.5*rnd.y)*(1.-wr*.55);
 vec3 transformed=vec3(o.x+q.x+lean.x,h*tall-.001,o.y+q.y+lean.y);float macro=(texture2D(tGrain,o*.043).g-.5)*.50+(texture2D(tGrain,o*.0117+.2).g-.5)*.45;
 vec2 vd=normalize(o-cameraPosition.xz),sd=normalize(vec2(.1,.1));float stripe=dot(mw.xy,vd)*.175-mw.z*.050;
 vC=mix(uG0,uG1,clamp(.30+macro*.75+(rnd.x-.5)*.5,0.,1.))*(1.+macro*.24)*(1.+stripe);vC=mix(vC,mix(uG1*1.05,uSoil,.35),wr*.6);
 float L=marks(o);if(L>.4)vC=mix(vC,vec3(.80,.83,.78),.88);if(uSnow>0.)vC=mix(vC,vec3(.66,.72,.80),.55*uSnow*smoothstep(.0,.03,h));
 vH=h/.044;vC*=.62+1.05*vH;vC*=1.+(rnd.y-.5)*.30;vec2 qq=uP*.5-abs(o-uP*.5);if(min(qq.x,qq.y)<-2.35)transformed.y=-.05;`);
    vs('#include <beginnormal_vertex>','vec3 objectNormal=vec3(0.,1.,0.);');vs('#include <fog_vertex>','#include <fog_vertex>\nvW=transformed;');
    f('void main() {','varying vec3 vW,vC;varying float vH;uniform vec3 uSun,uSunC,uFill,uFillC,uSky;uniform float uWet;\nvoid main() {');
    f('#include <lights_lambert_fragment>','');f('#include <lights_fragment_begin>','');f('#include <lights_fragment_maps>','');f('#include <lights_fragment_end>','');f('#include <aomap_fragment>','');
    f('vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;',`float sh=1.;
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS>0
 DirectionalLightShadow dl=directionalLightShadows[0];sh=getShadow(directionalShadowMap[0],dl.shadowMapSize,dl.shadowBias,dl.shadowRadius,vDirectionalShadowCoord[0]);
#endif
 vec3 E=normalize(cameraPosition-vW);float back=pow(max(0.,dot(-E,uSun)),3.);vec3 c=vC*(1.-.25*uWet);
 vec3 outgoingLight=c*(uSunC*(uSun.y*sh)+uFillC*uFill.y*(.55+.45*sh)+uSky)+c*uSunC*sh*back*vec3(.75,.80,.25)*vH;outgoingLight+=uSunC*sh*pow(max(0.,dot(normalize(E+uSun),vec3(0.,1.,0.))),14.)*(.02+.12*uWet)*vH;`)},'blades'+pattern);
  const m=mesh(scene,g,mat);m.frustumCulled=false;m.receiveShadow=true;m.visible=false;m.name='blades';const dir=V();
  return (c,on)=>{
    m.visible=on&&c.position.y<3.4;if(!m.visible)return;
    c.getWorldDirection(dir);const s=clamp(c.position.y/max(.16,-dir.y),1.2,R*.95+c.position.y*.9);const l=hypot(dir.x,dir.z)||1;
    own.uAt.value.set(c.position.x+dir.x/l*s,c.position.z+dir.z/l*s);own.uTall.value=1-smooth((c.position.y-2.3)/1.1)
  }
}
// ---- Goals ------------------------------------------------------------------------------------------------
// A spring disturbance runs across the net from the impact point. Corners, post joins and rear frame are fixed.
function netTexture(){
  const n=128,t=paint(n,n,(g,w)=>{
    g.clearRect(0,0,w,w);g.lineCap='round';
    // The cord is densest in the middle, so the shader can thin it when the camera is close.
    for(const [lw,c] of [[9,'#dfe5ea55'],[6,'#eef2f588'],[3,'#ffffffff']])for(let i=0;i<=2;i++)for(const v of [0,1]){
      const a=i*64;g.beginPath();if(v){g.moveTo(a,-4);g.lineTo(a,w+4)}else{g.moveTo(-4,a);g.lineTo(w+4,a)}g.strokeStyle=c;g.lineWidth=lw;g.stroke()
    }
    for(let i=0;i<=2;i++)for(let j=0;j<=2;j++){g.beginPath();g.arc(i*64,j*64,5,0,TAU);g.fillStyle='#ffffffb0';g.fill()}
  },true);
  t.anisotropy=8;return t
}
function goalNets(scene,spec,P,netColor,low){
  const goals=[],map=netTexture(),veil={value:0},post=new T.MeshStandardMaterial({color:'#f4f6f8',roughness:.32,metalness:.0}),steel=new T.MeshStandardMaterial({color:'#aeb6be',roughness:.45,metalness:.55});
  const tint=netColor||(['sand','ice'].includes(spec.grass)||spec.snow?'#30465c':'#f2f7fa');
  const tube=(parent,mat,pts,r,sides=14)=>{const c=pts.length>2?new T.CatmullRomCurve3(pts.map(p=>V(...p)),false,'catmullrom',.12):new T.LineCurve3(V(...pts[0]),V(...pts[1]));const m=mesh(parent,new T.TubeGeometry(c,pts.length>2?36:1,r,sides,false),mat);m.castShadow=!low;m.receiveShadow=!low;return m};
  for(const x of [0,P.L]){
    const d=x?1:-1,base=[],uv=[],idx=[],weights=[];
    const root=new T.Group();root.position.set(x,0,P.cy);scene.add(root);
    const r=.062,at=.062*d;
    for(const z of [-4.06,4.06]){
      tube(root,post,[[at,0,z],[at,2.66,z]],r);const cap=mesh(root,new T.SphereGeometry(r,12,8),post,at,2.66,z);cap.castShadow=!low;
      // Side frame: from the bar back, down to the ground and along it.
      tube(root,steel,[[at,2.64,z],[d*.55,2.62,z],[d*.98,2.50,z],[d*1.18,2.20,z],[d*1.72,.28,z],[d*1.80,.04,z]],.024,8);
      tube(root,steel,[[at,.03,z],[d*1.80,.03,z]],.022,8)
    }
    tube(root,post,[[at,2.66,-4.06],[at,2.66,4.06]],r);tube(root,steel,[[d*1.80,.03,-4.06],[d*1.80,.03,4.06]],.024,8);
    const M=.24;   // two meshes per picture tile, 12 cm each
    function patchNet(nx,ny,make){
      const first=base.length/3;
      for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
        const [a,b,c,w,s,t]=make(i/nx,j/ny),k=base.length/3;base.push(a*d,b,c);uv.push(s/M,t/M);weights.push(w);
        if(i&&j)idx.push(k-nx-2,k-nx-1,k,k-nx-2,k,k-1)
      }
      return first
    }
    // Profile of the net from the ground at the back up to the bar.
    const prof=[[1.80,.03],[1.72,.30],[1.44,1.25],[1.18,2.20],[.98,2.50],[.55,2.62],[.06,2.66]],len=[0];
    for(let i=1;i<prof.length;i++)len.push(len[i-1]+hypot(prof[i][0]-prof[i-1][0],prof[i][1]-prof[i-1][1]));
    const total=len[len.length-1],along=t=>{const s=t*total;let i=1;while(i<len.length-1&&len[i]<s)i++;const k=(s-len[i-1])/(len[i]-len[i-1]);return [ramp(prof[i-1][0],prof[i][0],k),ramp(prof[i-1][1],prof[i][1],k),s]};
    patchNet(low?24:40,low?12:22,(a,b)=>{const [u,v,s]=along(b),free=sin(a*PI)*sin(min(1,b*1.12)*PI);return [u+.05*free*(v<2.2?1:.2),v-.07*free*(v>2.2?1:.25),-4.06+8.12*a,free*(v>2.3?.55:1),-4.06+8.12*a,s]});
    for(const z of [-4.06,4.06])patchNet(9,12,(a,b)=>{const y=b*2.62,back=y>2.2?ramp(1.18,.5,(y-2.2)/.42):ramp(1.80,1.18,y/2.2),u=.06+a*(back-.06);return [u,y,z,sin(a*PI)*sin(b*PI)*.3,u,y]});
    const g=new T.BufferGeometry(),vtx=new T.Float32BufferAttribute(base,3);vtx.setUsage(T.DynamicDrawUsage);
    g.setAttribute('position',vtx);g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
    const mat=lit({map,color:tint,side:double,transparent:true,depthWrite:false},2.1,(v,f,sh)=>{
      sh.uniforms.uVeil=veil;f('void main() {','uniform float uVeil;\nvoid main() {');
      // Keep the cord readable when the picture shrinks it to a grey veil, and let light through it.
      f('#include <map_fragment>','vec4 cord=texture2D(map,vMapUv);float far=clamp(length(fwidth(vMapUv))*3.,0.,1.);diffuseColor.rgb*=.72+.28*cord.rgb;float close=1.-smoothstep(2.2,8.,length(vViewPosition));diffuseColor.a*=mix(mix(cord.a,smoothstep(.62,1.,cord.a)*.62,close),min(1.,cord.a*1.5+.03),far)*(1.-uVeil*(.35+.45*close));');
      f('#include <lights_lambert_fragment>','#include <lights_lambert_fragment>\n normal=normalize(mix(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz,.55));')},'net');
    const net=new T.Mesh(g,mat);net.frustumCulled=false;net.renderOrder=3;root.add(net);
    const shade=paint(256,128,(c,w,h)=>{c.filter='blur(3px)';for(let i=0;i<=26;i++)path(c,'#00000030',[10+i*9,6,14+i*9,118],1.2);for(let i=0;i<=9;i++)path(c,'#00000030',[8,10+i*12,246,10+i*12],1.2);path(c,'#00000050',[8,117,248,117],3)});
    const sh=panel(root,basic({map:shade,transparent:true,depthWrite:false,opacity:.75,toneMapped:false}),8.4,2.1,d*.98,.012,0,-PI/2);sh.rotation.set(-PI/2,0,d*PI/2);sh.renderOrder=-10;
    goals.push({root,vtx,base,weights,d,age:9,last:0,power:0,y:0,z:1,dirty:true})
  }
  let past=P.cx;
  // fade 0..1: see through the net when the camera stands behind it.
  return (m,dt,fade=0)=>{
    veil.value+=(fade-veil.value)*min(1,dt?dt*8:1);
    const w=(m.goalWidth||8)/8,h=(m.goalHeight||2.6)/2.6,n=m.net,b=m.ball;
    for(const goal of goals){
      const {root,vtx,base,weights,d}=goal;root.scale.set(1,h,w);
      const hit=n&&n.team===(d===1?1:0)?Number(n.force||0):0;
      const crossed=b&&abs(b.y-P.cy)<4*w&&b.z<2.6*h&&(d===1&&b.x>=P.L&&past<P.L||d===-1&&b.x<=0&&past>0);
      if(hit>goal.last+.08||crossed&&goal.age>.45){
        goal.y=((hit?n.y:b.y)??P.cy)-P.cy;goal.z=(hit?n.z:b.z)??.67;goal.age=.018;goal.power=clamp(hit||hypot(b.vx||0,b.vy||0)*.055,.42,1)
      }
      goal.last=hit;
      // A ball that rests in the net keeps pushing it out a little.
      const lying=b&&(d===1?b.x-P.L:-b.x),rest=lying>1.0&&abs(b.y-P.cy)<4.2*w?clamp((lying-1.0)*.5,0,.3):0;
      if(goal.age>1.6&&!rest&&!goal.dirty)continue;
      goal.age+=dt;goal.dirty=goal.age<1.6||rest>0;
      for(let i=0;i<weights.length;i++){
        const u=i*3,dy=base[u+2]*w-goal.y,dz=base[u+1]*h-goal.z,r=hypot(dy,dz),t=goal.age-r*.036;
        const push=t<=0||goal.age>1.6?0:goal.power*weights[i]*(exp(-r*r*.62-t*3.1)*sin(min(t*9,PI*.5+t*4.2))*.95+exp(-r*.55-t*3.6)*sin(t*17)*.34);
        const dent=rest?rest*weights[i]*exp(-((base[u+2]*w-(b.y-P.cy))**2+(base[u+1]*h-(b.z||.1))**2)*2.4):0;
        vtx.array[u]=base[u]+d*(push+dent);vtx.array[u+1]=base[u+1]+push*dz*.16;vtx.array[u+2]=base[u+2]-push*dy*.14
      }
      vtx.needsUpdate=true
    }
    past=b?b.x:P.cx
  }
}
// ---- Ball -------------------------------------------------------------------------------------------------
function ballFrame(obj,b,dt,manual,wide,shadows,ratio=1){
  obj.visible=!!b;if(!b)return;
  const radius=clamp((manual?.150:wide?.205:.158)*ratio*(b.radius||.11)/.11,.105,.48);
  const opacity=clamp(b.opacity??1,.12,1);
  const bounce=unit(((obj.userData.vz||0)-(b.vz||0))/-10-.08);
  obj.userData.impact=max(bounce,(obj.userData.impact||0)-dt*9);obj.userData.vz=b.vz||0;
  const squash=unit(obj.userData.impact)*.11;
  obj.scale.set(radius*(1+squash*.5),radius*(1-squash),radius*(1+squash*.5));
  // The drawn ball is a little larger than life. Lift it so that it rests on the grass and not in it.
  const lift=max(0,radius-.11)*clamp(1-((b.z||.11)-.11)/.6,0,1);
  obj.position.set(b.x,max((b.z||.11)+lift,radius*(1-squash)),b.y);
  if(obj.userData.opacity!==opacity){
    obj.traverse(child=>{for(const mat of child.material?[].concat(child.material):[]){
      if(mat.transparent!==(opacity<1)){mat.transparent=opacity<1;mat.needsUpdate=true}
      mat.opacity=opacity;mat.depthWrite=opacity===1}});
    obj.userData.opacity=opacity
  }
  const ground=(b.z||0)<.23,rr=radius;
  const wx=-(b.spinX??-(b.vy||0)/rr),wy=-(b.spinY??(b.vx||0)/rr),wz=-(b.spinZ??b.spin??0);
  obj.rotateOnWorldAxis(XAXIS,dt*clamp(ground?.6*(b.vy||0)/rr+.4*wx:wx,-87,87));
  obj.rotateOnWorldAxis(YAXIS,dt*clamp(wz,-90,90));
  obj.rotateOnWorldAxis(ZAXIS,dt*clamp(ground?-.6*(b.vx||0)/rr+.4*wy:wy,-87,87));
  obj.quaternion.normalize();shadows.ball(b,radius)
}
// A short ribbon behind hard shots. It faces the camera and fades along its length.
function ballTrail(scene){
  const N=22,pos=new Float32Array(N*2*3),al=new Float32Array(N*2),idx=[],pts=[];for(let i=1;i<N;i++)idx.push(i*2-2,i*2-1,i*2+1,i*2-2,i*2+1,i*2);
  const g=new T.BufferGeometry(),pa=new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage),aa=new T.BufferAttribute(al,1).setUsage(T.DynamicDrawUsage);g.setAttribute('position',pa);g.setAttribute('alpha',aa);g.setIndex(idx);
  const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:double,toneMapped:false,vertexShader:'attribute float alpha;varying float a;void main(){a=alpha;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:'varying float a;void main(){gl_FragColor=vec4(.96,.98,1.,a);}'});
  const m=mesh(scene,g,mat);m.frustumCulled=false;m.renderOrder=5;const d=V(),s=V(),e=V();let heat=0;
  return (b,camera,dt)=>{
    const v=b?hypot(b.vx||0,b.vy||0,b.vz||0):0;
    if(!b||pts.length&&hypot(b.x-pts[0].x,b.y-pts[0].z)>5){pts.length=0;heat=0}
    if(dt>0&&b){heat+=((v>17?unit((v-17)/11):0)-heat)*min(1,dt*(v>17?16:5));pts.unshift(V(b.x,max(.12,b.z||.12)+.04,b.y));if(pts.length>N)pts.length=N}
    m.visible=heat>.03&&pts.length>3;if(!m.visible)return;
    for(let i=0;i<N;i++){
      const p=pts[min(i,pts.length-1)],q=pts[min(i+1,pts.length-1)],k=1-i/(N-1);d.subVectors(p,q);if(d.lengthSq()<1e-6)d.set(1,0,0);e.subVectors(camera.position,p);s.crossVectors(d,e).normalize().multiplyScalar(.115*(.25+.75*k));
      pos[i*6]=p.x+s.x;pos[i*6+1]=p.y+s.y;pos[i*6+2]=p.z+s.z;pos[i*6+3]=p.x-s.x;pos[i*6+4]=max(.02,p.y-s.y);pos[i*6+5]=p.z-s.z;al[i*2]=al[i*2+1]=.34*heat*k*k*(i<2?.35:1)
    }
    pa.needsUpdate=aa.needsUpdate=true
  }
}
// ---- Particles --------------------------------------------------------------------------------------------
// Every speck flies on its own path in the vertex shader. The page only writes a birth record.
// kind 0 turf shred, 1 dust, 2 water, 3 snow
function particles(scene,spec,light,low){
  const N=low?96:320,g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);
  const A=n=>new T.InstancedBufferAttribute(new Float32Array(N*4),4).setUsage(T.DynamicDrawUsage),a=A(),b=A(),c=A();a.array.fill(-99);
  g.setAttribute('from',a);g.setAttribute('go',b);g.setAttribute('look',c);g.instanceCount=N;
  const tone=V(.75,.75,.75).multiplyScalar(light.sunI*.24+light.amb);
  const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:clock,tone:{value:tone}},vertexShader:`attribute vec4 from,go,look;uniform float t;varying vec2 v;varying vec4 k;varying float kind;
void main(){float age=t-from.w,life=go.w;kind=floor(look.w);float q=age/life;v=position.xy;
 if(age<0.||q>1.){gl_Position=vec4(2.,2.,2.,1.);return;}
 float drag=kind==1.||kind==3.?2.6:.7,gr=kind==1.?-.25:kind==3.?2.4:9.;float s=(1.-exp(-drag*age))/drag;vec3 p=from.xyz+go.xyz*s-vec3(0.,gr*.5*age*age,0.);p.y=max(p.y,.012);
 float size=look.x*(kind==1.?1.+q*2.6:kind==3.?1.+q*1.2:1.);vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),U=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
 float an=look.y*6.283+(kind==0.?age*look.z*9.:0.);vec2 c=mat2(cos(an),sin(an),-sin(an),cos(an))*(position.xy*(kind==0.?vec2(1.,.32):kind==2.?vec2(.45,1.):vec2(1.)));
 k=vec4(fract(look.w)*10.,look.y,look.z,1.-q);gl_Position=projectionMatrix*viewMatrix*vec4(p+(R*c.x+U*c.y)*size,1.);}`,
  fragmentShader:`varying vec2 v;varying vec4 k;varying float kind;uniform vec3 tone;
void main(){float r=length(v),a;vec3 c;
 if(kind<.5){a=1.;c=mix(vec3(.035,.09,.018),vec3(.13,.20,.05),k.y);if(k.z>.62)c=vec3(.11,.075,.04);}
 else if(kind<1.5){a=(1.-smoothstep(.1,1.,r))*.34*k.w;c=vec3(.42,.35,.24);}
 else if(kind<2.5){a=(1.-smoothstep(.4,1.,r))*.75*k.w;c=vec3(.80,.90,1.);}
 else{a=(1.-smoothstep(.2,1.,r))*.8*k.w;c=vec3(.86,.92,1.);}
 gl_FragColor=vec4(c*tone*(kind<.5?1.7:1.5),a*k.x);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`});
  const m=mesh(scene,g,mat);m.frustumCulled=false;m.renderOrder=6;let next=0,lo=N,hi=-1;
  const hard=['asphalt','indoor'].includes(spec.grass),pale=spec.snow||spec.grass==='ice',sand=spec.grass==='sand';
  function add(kind,x,y,z,vx,vy,vz,life,size,opacity=.9){
    const i=next;next=(next+1)%N;a.array.set([x,y,z,clock.value],i*4);b.array.set([vx,vy,vz,life],i*4);c.array.set([size,Math.random(),Math.random(),kind+min(.099,opacity*.1)],i*4);lo=min(lo,i);hi=max(hi,i)
  }
  // Turf, dust, spray or snow, whatever this ground gives. dir: travel direction, force 0..1
  function burst(x,z,dx,dz,force,big=1){
    const n=Math.round((low?3:8)*big*(.4+force)),R=Math.random;
    for(let i=0;i<n;i++){
      const s=(.8+2.8*R())*force*1.6,px=x+(R()-.5)*.28*big,pz=z+(R()-.5)*.28*big,vx=dx*s+(R()-.5)*1.3*force,vz=dz*s+(R()-.5)*1.3*force,up=.6+R()*2.5*force;
      if(pale)add(3,px,.04,pz,vx,up*.8,vz,.55+R()*.4,.05+R()*.08);
      else if(sand)add(1,px,.05,pz,vx*.8,up*.6,vz*.8,.5+R()*.4,.07+R()*.1);
      else{
        if(spec.wet)add(2,px,.04,pz,vx*1.3,up*1.15,vz*1.3,.34+R()*.3,.014+R()*.02);
        if(!hard&&(i%2||big>1))add(0,px,.04,pz,vx,up,vz,.45+R()*.45,.010+R()*.016,1);
        if(!spec.wet&&i%3===0)add(1,px,.05,pz,vx*.5,.3+R()*.4,vz*.5,.5+R()*.5,.07+R()*.09,hard?.35:.55)
      }
    }
  }
  const memo=new Map();let lastV=0,lastZ=0,tick=0;
  return {burst,add,update(m,arr,dt){
    if(dt>0&&m){
      tick+=dt;const step=tick>.045;if(step)tick=0;
      for(const p of arr){
        if(p.out)continue;const s=memo.get(p.id+'-'+p.team)||{};memo.set(p.id+'-'+p.team,s);const v=hypot(p.vx||0,p.vy||0),ux=v>.1?p.vx/v:cos(p.angle||0),uz=v>.1?p.vy/v:sin(p.angle||0);
        const sl=p.slide||0;if(sl>.25&&v>1.4&&step)burst(p.x+ux*.55,p.y+uz*.55,ux*.7,uz*.7,min(1,v/7),1.4);
        if((p.kick||0)>0&&(s.kick||0)<=0)s.struck=false;
        if((p.kick||0)>0&&!s.struck&&p.kick<=(window.SCPitch?.timing?.contactK||.74)){s.struck=true;const b=m.ball||p;if((b.z||0)<.6)burst(b.x-ux*.1,b.y-uz*.1,cos(p.angle||0),sin(p.angle||0),.55,.7)}
        s.kick=p.kick||0;
        if((p.fall||0)>.3&&(s.fall||0)<=.3)burst(p.x,p.y,ux,uz,.7,1.2);s.fall=p.fall||0;
        // Feet that dig in: a sharp cut or a full sprint on wet grass.
        if(step&&v>5.2&&Math.random()<(spec.wet||pale||sand?.30:.05))burst(p.x-ux*.2,p.y-uz*.2,-ux*.35,-uz*.35,.32,.3)
      }
      const b=m.ball;
      if(b){const vz=b.vz||0;if(lastV<-2.2&&vz>=lastV+2.4&&(b.z||0)<.5)burst(b.x,b.y,(b.vx||0)*.03,(b.vy||0)*.03,min(1,-lastV/9),.7);
        if(spec.wet&&step&&(b.z||0)<.16&&hypot(b.vx||0,b.vy||0)>6)burst(b.x,b.y,-(b.vx||0)*.03,-(b.vy||0)*.03,.4,.35);lastV=vz}
    }
    if(hi>=lo){for(const q of [a,b,c]){q.addUpdateRange?.(lo*4,(hi-lo+1)*4);q.needsUpdate=true}lo=N;hi=-1}
  }}
}
// ---- Weather ----------------------------------------------------------------------------------------------
// Drops and flakes fill a box that moves with the camera. All motion is in the shader.
function weatherFX(scene,spec,low,light,P){
  if(!spec.wet&&!spec.snow)return ()=>{};
  const rain=spec.wet,n=low?260:rain?(spec.storm?1500:950):1300,rand=seedRandom(3761),g=new T.InstancedBufferGeometry(),at=new Float32Array(n*4);
  for(let i=0;i<n*4;i++)at[i]=rand();
  g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);g.setAttribute('seed',new T.InstancedBufferAttribute(at,4));g.instanceCount=n;
  const u={t:clock,eye:{value:V()},wind:{value:V(-1.4,0,.4)},tone:{value:linear(rain?'#cfe2f2':'#f6fbff').multiplyScalar(spec.night?.95:.85)},k:{value:spec.storm?.42:rain?.30:.92},rain:{value:rain?1:0},box:{value:V(34,17,30)}};
  const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:u,vertexShader:`attribute vec4 seed;uniform float t,rain;uniform vec3 eye,wind,box;varying vec2 v;varying float f;
void main(){v=position.xy;float sp=rain>.5?15.+6.*seed.w:1.3+1.1*seed.w;vec3 fall=vec3(wind.x*(rain>.5?1.2:.8),-sp,wind.z*(rain>.5?1.2:.8));
 vec3 p=seed.xyz*box+fall*t;if(rain<.5){p.x+=sin(t*1.3+seed.w*40.)*.4;p.z+=cos(t*1.1+seed.x*30.)*.4;}
 vec3 o=vec3(eye.x-box.x*.5,0.,eye.z-box.z*.5);p.xz=o.xz+mod(p.xz-o.xz,box.xz);p.y=mod(p.y,box.y);
 vec3 view=normalize(eye-p);float d=distance(eye,p);vec3 q;
 if(rain>.5){vec3 dir=normalize(fall),s=normalize(cross(dir,view));q=p+s*position.x*(.0055+.0006*d)+dir*position.y*(.26+.2*seed.w);}
 else{vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),U=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);q=p+(R*position.x+U*position.y)*(.020+.026*seed.w);}
 f=smoothstep(.6,2.5,d)*(1.-smoothstep(box.x*.42,box.x*.56,d));gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,
  fragmentShader:`uniform vec3 tone;uniform float k,rain;varying vec2 v;varying float f;void main(){float a=rain>.5?(1.-abs(v.x))*(1.-v.y*v.y):1.-smoothstep(.25,1.,length(v));gl_FragColor=vec4(tone,a*k*f);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`});
  const m=mesh(scene,g,mat);m.frustumCulled=false;m.renderOrder=9;
  // Rain also rings on the wet ground.
  let ring=null;
  if(rain&&!low){
    const h=new T.InstancedBufferGeometry(),k=220,s=new Float32Array(k*4);for(let i=0;i<k*4;i++)s[i]=rand();
    h.setAttribute('position',new T.Float32BufferAttribute([-1,0,-1,-1,0,1,1,0,1,1,0,-1],3));h.setIndex([0,1,2,0,2,3]);h.setAttribute('seed',new T.InstancedBufferAttribute(s,4));h.instanceCount=k;
    ring=mesh(scene,h,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:clock,at:{value:new T.Vector2()},tone:u.tone},vertexShader:`attribute vec4 seed;uniform float t;uniform vec2 at;varying vec2 v;varying float a;
void main(){v=position.xz;float q=t*(1.6+seed.z)+seed.w,i=floor(q);q-=i;vec2 h=fract(sin(vec2(dot(seed.xy+i,vec2(12.98,78.2)),dot(seed.yx+i,vec2(39.3,11.1))))*4375.5);vec2 p=at+(h-.5)*vec2(30.,22.);a=1.-q;gl_Position=projectionMatrix*viewMatrix*vec4(p.x+position.x*(.03+.13*q),.018,p.y+position.z*(.03+.13*q),1.);}`,
      fragmentShader:'uniform vec3 tone;varying vec2 v;varying float a;void main(){float r=length(v);float k=smoothstep(.62,.80,r)*(1.-smoothstep(.86,1.,r));gl_FragColor=vec4(tone,k*a*.42);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}));
    ring.frustumCulled=false;ring.renderOrder=-4
  }
  return (camera,m,at)=>{
    u.wind.value.set(clamp(m.wind?.x??-1.4,-4,4),0,clamp(m.wind?.y??.45,-4,4));u.eye.value.copy(camera.position);
    // The box sits between the camera and the play, where drops can be seen.
    const dir=camera.getWorldDirection(V());u.eye.value.addScaledVector(dir,10);u.box.value.set(34,17,30);if(ring)ring.material.uniforms.at.value.set(at.x,at.z)
  }
}
// ---- Ground contact ---------------------------------------------------------------------------------------
// Dark, soft patches where feet, bodies and ball press on the grass. On the low tier, and for the extra
// floodlights at night, whole limbs are projected as well. One instanced draw for everybody.
function contact(scene,light,shadowed,night){
  const map=blotTexture(),blobs=new T.InstancedMesh(new T.PlaneGeometry(1,1),basic({map,transparent:true,depthWrite:false,color:'#04100a',toneMapped:false}),420);
  blobs.instanceColor=null;blobs.frustumCulled=false;blobs.instanceMatrix.setUsage(T.DynamicDrawUsage);blobs.renderOrder=-6;blobs.count=0;scene.add(blobs);
  const alpha=new T.InstancedBufferAttribute(new Float32Array(420),1).setUsage(T.DynamicDrawUsage);blobs.geometry.setAttribute('dark',alpha);
  patch(blobs.material,{},(v,f)=>{v('void main() {','attribute float dark;varying float vDark;\nvoid main() {vDark=dark;');f('void main() {','varying float vDark;\nvoid main() {');f('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.a*=vDark;')},'blot');
  const stamp=new T.Matrix4(),a=V(),b=V();
  function dab(x,z,wx,wz,dark,dx=0,dz=0){
    if(blobs.count>=420)return;const l=hypot(dx,dz)||1,tx=dx/l,tz=dz/l;
    if(!tx&&!tz)stamp.set(wx,0,0,x,0,0,1,.013,0,-wz,0,z,0,0,0,1);else stamp.set(wx*tx,wz*tz,0,x,0,0,1,.013,wx*tz,-wz*tx,0,z,0,0,0,1);
    alpha.array[blobs.count]=dark;blobs.setMatrixAt(blobs.count++,stamp)
  }
  const cast=(sun)=>({x:-sun.x/max(.25,sun.y),z:-sun.z/max(.25,sun.y)});
  const dirs=shadowed?(night?[{...cast(V(.62,.62,.38)),k:.20},{...cast(V(-.55,.62,-.52)),k:.15},{...cast(V(.55,.62,-.55)),k:.13}]:[]):[{...cast(light.sun),k:.52}];
  function limb(start,end,w,d){
    a.setFromMatrixPosition(start.matrixWorld);b.setFromMatrixPosition(end.matrixWorld);a.x+=a.y*d.x;b.x+=b.y*d.x;a.z+=a.y*d.z;b.z+=b.y*d.z;const dx=b.x-a.x,dz=b.z-a.z;
    dab((a.x+b.x)*.5,(a.z+b.z)*.5,w+hypot(dx,dz)*1.42,w,d.k,dx,dz)
  }
  return {
    start(){blobs.count=0},
    player(r){
      r.object.updateMatrixWorld();a.setFromMatrixPosition((r.hip||r.object).matrixWorld);const hx=a.x,hy=a.y,hz=a.z;
      dab(hx,hz,1.15,.95,.26*clamp(1.5-hy,.2,1));if(hy<.55)dab(hx,hz,1.0,.8,.5);
      for(const s of r.sides||[]){a.setFromMatrixPosition((s.toe||s.foot).matrixWorld);b.setFromMatrixPosition(s.foot.matrixWorld);const h=min(a.y,b.y);
        if(h<.34)dab((a.x+b.x)*.5,(a.z+b.z)*.5,.44,.26,.72*unit(1-(h-.05)/.28),a.x-b.x,a.z-b.z)}
      for(const d of dirs){
        limb(r.hip,r.head,shadowed?.62:.6,d);
        if(!shadowed){for(const s of r.sides){limb(s.thigh,s.shin,.34,d);limb(s.shin,s.foot,.27,d);limb(s.arm,s.fore,.26,d)}}
        else limb(r.sides[0].thigh,r.sides[0].foot,.42,d)
      }
    },
    ball(b,r){const h=max(0,(b.z||.11)-.11);dab(b.x,b.y,r*2.5+h*.35,r*2.5+h*.35,.75/(1+h*9));for(const d of dirs)dab(b.x+(h+.1)*d.x,b.y+(h+.1)*d.z,r*2.4+.04*h,r*2.4+.04*h,d.k)},
    finish(){blobs.instanceMatrix.needsUpdate=true;alpha.needsUpdate=true}
  }
}
function barriers(scene){
  const group=new T.Group();scene.add(group);
  const tile=paint(256,128,(g,w,h)=>{
    fill(g,'#142136',0,0,w,h);fill(g,'#f79522',0,7,w,114);
    for(let i=-1;i<6;i++)path(g,'#fff5cb',[i*64,87,i*64+32,87,i*64+60,38,i*64+28,38]);
    fill(g,'#fdf7d9',0,13,w,5)
  },true);
  const mat=new T.MeshStandardMaterial({map:tile,roughness:.45}),cap=new T.MeshStandardMaterial({color:'#162037',roughness:.6});
  const geo=new T.CylinderGeometry(1,1,1.15,24),base=new T.CylinderGeometry(1.08,1.08,.085,24);
  return (obs=[])=>{
    for(let j=0;j<max(group.children.length,obs.length);j++){
      let bar=group.children[j];const b=obs[j];
      if(!bar){bar=new T.Group();group.add(bar);for(const m of [mesh(bar,geo,mat,0,.577,0),mesh(bar,base,cap,0,.055,0),mesh(bar,base,cap,0,1.131,0)])m.castShadow=m.receiveShadow=true}
      bar.visible=!!b;
      if(b){bar.position.set(b.x,0,b.y);bar.scale.set(b.radius||.89,1,b.radius||.89)}
    }
  }
}
// ---- Building kit -----------------------------------------------------------------------------------------
// All fixed architecture shares one material. A layered picture holds the surfaces (seats, brick, glass ...) and
// its alpha says which parts glow at night. So a whole ground costs two or three draws.
const PLAIN=0,SEATS=1,CONCRETE=2,CLAD=3,BRICK=4,GLASS=5,WOOD=6,SHEET=7,BOXES=8,CITY=9,CITY2=10,HEDGE=11;
const tiles=[[4,4],[2.24,.62],[4,4],[2,2],[2,2],[6,4],[2,2],[3,3],[7.2,3],[12,12],[14,14],[2,2]];
let archData=null;
function archTexture(){
  const n=256,L=tiles.length;
  if(!archData){
    archData=new Uint8Array(n*n*4*L);const rand=seedRandom(88),grit=(g,k,c1='#000000',c2='#ffffff')=>{for(let i=0;i<5200;i++){g.globalAlpha=k*rand();fill(g,rand()<.5?c1:c2,rand()*n,rand()*n,1+rand()*2,1+rand()*2)}g.globalAlpha=1};
    const draw=[
      [g=>fill(g,'#ffffff',0,0,n,n),g=>fill(g,'#ffffff',0,0,n,n)],
      [g=>{fill(g,'#23262b',0,0,n,n);for(let i=0;i<4;i++){const x=i*64+5;const s=g.createLinearGradient(0,0,0,n);s.addColorStop(0,'#ffffff');s.addColorStop(.25,'#e4e4e4');s.addColorStop(1,'#8b8b8b');g.fillStyle=s;g.beginPath();g.roundRect?.(x,10,54,n,[18,18,2,2]);if(!g.roundRect)g.rect(x,10,54,n);g.fill();fill(g,'#ffffff55',x+6,16,42,7);fill(g,'#00000030',x+23,52,8,120)}}],
      [g=>{fill(g,'#dcdcdc',0,0,n,n);grit(g,.16);for(let i=0;i<4;i++)fill(g,'#00000022',0,i*64,n,2);for(let i=0;i<14;i++){g.globalAlpha=.05+.05*rand();fill(g,'#30322c',rand()*n,0,3+rand()*16,n)}g.globalAlpha=1}],
      [g=>{for(let i=0;i<16;i++){fill(g,i%2?'#c8c8c8':'#f2f2f2',i*16,0,16,n);fill(g,'#00000040',i*16,0,2,n);fill(g,'#ffffff',i*16+3,0,2,n)}fill(g,'#00000030',0,0,n,3)}],
      [g=>{fill(g,'#9b948c',0,0,n,n);for(let j=0;j<16;j++)for(let i=-1;i<8;i++){const v=170+rand()*85|0;fill(g,`rgb(${v},${v*.96|0},${v*.92|0})`,i*32+(j%2)*16+1,j*16+1,30,14)}grit(g,.14)}],
      [g=>{for(let j=0;j<4;j++)for(let i=0;i<6;i++){const v=62+rand()*46|0;const s=g.createLinearGradient(0,j*64,0,j*64+64);s.addColorStop(0,`rgb(${v+58},${v+76},${v+94})`);s.addColorStop(1,`rgb(${v},${v+14},${v+28})`);g.fillStyle=s;g.fillRect(i*42.7,j*64,42.7,64)}for(let i=0;i<=6;i++)fill(g,'#d5dade',i*42.7-2,0,4,n);for(let j=0;j<=4;j++)fill(g,'#e6eaed',0,j*64-4,n,9)},
        g=>{fill(g,'#000000',0,0,n,n);for(let j=0;j<4;j++)for(let i=0;i<6;i++){if(rand()<.62){const v=70+rand()*150|0;fill(g,`rgb(${v},${v},${v})`,i*42.7+3,j*64+6,37,54)}}}],
      [g=>{for(let i=0;i<8;i++){const v=178+rand()*66|0;fill(g,`rgb(${v},${v*.95|0},${v*.88|0})`,i*32,0,32,n);fill(g,'#00000066',i*32,0,2,n);for(let k=0;k<9;k++){g.globalAlpha=.10+.1*rand();fill(g,'#3a2412',i*32+4+rand()*25,rand()*n,1.4,60+rand()*140)}g.globalAlpha=1}}],
      [g=>{fill(g,'#f4f4f4',0,0,n,n);for(let i=0;i<8;i++){fill(g,'#00000026',i*32,0,3,n);fill(g,'#ffffff',i*32+4,0,3,n)}for(let j=0;j<2;j++)fill(g,'#0000001c',0,j*128,n,3);grit(g,.04)}],
      [g=>{fill(g,'#3b4450',0,0,n,n);for(let i=0;i<4;i++){const x=i*64+3;const s=g.createLinearGradient(0,20,0,220);s.addColorStop(0,'#fff0cf');s.addColorStop(.6,'#e4b878');s.addColorStop(1,'#7c5b39');g.fillStyle=s;g.fillRect(x,26,58,176);for(let k=0;k<3;k++){const px=x+10+k*18+rand()*5,h=52+rand()*18;g.fillStyle=['#2a2f3a','#4a3a32','#39424e'][k];g.beginPath();g.arc(px,202-h,8,0,TAU);g.fill();g.fillRect(px-11,202-h+7,22,h)}}fill(g,'#e8edf1',0,202,n,8);fill(g,'#dfe5ea',0,16,n,10)},
        g=>{fill(g,'#000000',0,0,n,n);for(let i=0;i<4;i++){const v=150+rand()*100|0;fill(g,`rgb(${v},${v},${v})`,i*64+3,26,58,176)}}],
      ...[0,1].map(q=>[g=>{fill(g,q?'#b9b6b1':'#a7adb4',0,0,n,n);grit(g,.08);for(let j=0;j<4;j++)for(let i=0;i<4;i++){const x=i*64+(q?6:14),y=j*64+(q?12:14),w=q?52:36,h=q?30:40,v=46+rand()*44|0;fill(g,'#00000033',x-3,y-3,w+6,h+6);const s=g.createLinearGradient(0,y,0,y+h);s.addColorStop(0,`rgb(${v+70},${v+92},${v+112})`);s.addColorStop(1,`rgb(${v},${v+10},${v+20})`);g.fillStyle=s;g.fillRect(x,y,w,h);fill(g,'#d8dbde',x+w/2-1,y,2,h)}},
        g=>{fill(g,'#000000',0,0,n,n);for(let j=0;j<4;j++)for(let i=0;i<4;i++)if(rand()<.55){const v=90+rand()*165|0;fill(g,`rgb(${v},${v},${v})`,i*64+(q?6:14),j*64+(q?12:14),q?52:36,q?30:40)}}]),
      [g=>{fill(g,'#8f9a86',0,0,n,n);for(let i=0;i<2600;i++){const v=120+rand()*135|0;g.globalAlpha=.7;g.fillStyle=`rgb(${v*.86|0},${v},${v*.74|0})`;g.beginPath();g.ellipse(rand()*n,rand()*n,3+rand()*4,2+rand()*3,rand()*3,0,TAU);g.fill()}g.globalAlpha=1}]];
    const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d',{willReadFrequently:true});
    draw.forEach(([rgb,glow],i)=>{
      const o=i*n*n*4;rgb(g);const a=g.getImageData(0,0,n,n).data;archData.set(a,o);
      if(glow){glow(g);const b=g.getImageData(0,0,n,n).data;for(let k=0;k<n*n;k++)archData[o+k*4+3]=b[k*4]}else for(let k=0;k<n*n;k++)archData[o+k*4+3]=0
    });
    c.width=c.height=1
  }
  const t=new T.DataArrayTexture(archData,n,n,L);t.format=T.RGBAFormat;t.type=T.UnsignedByteType;t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t
}
const tints={};
const tint=(c,k=1)=>{const v=tints[c]||(tints[c]=(q=>[q.r,q.g,q.b])(col(c)));return k===1?v:[v[0]*k,v[1]*k,v[2]*k]};
class Arch{
  constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.l=[];this.i=[];this.at(0,0,0)}
  // Local frame: origin (x,z), turned so that local -z looks along angle "a" (0 = straight).
  at(x,z,a=0){this.x=x;this.z=z;this.co=cos(a);this.si=sin(a);return this}
  v(q,n,u,v,c,l,e){
    const {co,si}=this;this.p.push(this.x+q[0]*co+q[2]*si,q[1],this.z-q[0]*si+q[2]*co);this.n.push(n[0]*co+n[2]*si,n[1],-n[0]*si+n[2]*co);
    this.u.push(u,v);this.c.push(c[0],c[1],c[2]);this.l.push(l,e);return this.p.length/3-1
  }
  quad(a,b,c,d,color,l=0,e=0,o){
    const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2];
    let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const k=hypot(nx,ny,nz)||1,n=[nx/k,ny/k,nz/k],t=tiles[l],w=o?.w??hypot(ux,uy,uz)/t[0],h=o?.h??hypot(vx,vy,vz)/t[1],u0=o?.u||0,v0=o?.v||0;
    const C=typeof color==='string'?tint(color):color,D=o?.top?typeof o.top==='string'?tint(o.top):o.top:C;
    const i=this.v(a,n,u0,v0+h,C,l,e);this.v(b,n,u0+w,v0+h,C,l,e);this.v(c,n,u0+w,v0,D,l,e);this.v(d,n,u0,v0,D,l,e);this.i.push(i,i+1,i+2,i,i+2,i+3);return this
  }
  tri(a,b,c,color,l=0){return this.quad(a,b,c,c,color,l)}
  box(x,y,z,w,h,d,color,l=0,e=0,o){
    const x0=x-w/2,x1=x+w/2,y0=y-h/2,y1=y+h/2,z0=z-d/2,z1=z+d/2,q=(a,b,c,d2,k=1)=>this.quad(a,b,c,d2,typeof color==='string'?tint(color,k):color.map(v=>v*k),l,e,o);
    q([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);q([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);q([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);q([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);
    q([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);if(y0>.06)q([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],.6);return this
  }
  tube(a,b,r,color,sides=5,e=0){
    const ax=V(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize(),s=abs(ax.y)>.9?V(1,0,0):V(0,1,0);s.cross(ax).normalize();const q=V(0,0,0).crossVectors(ax,s),C=typeof color==='string'?tint(color):color,first=this.p.length/3;
    for(let k=0;k<=sides;k++){const t=k/sides*TAU,n=[s.x*cos(t)+q.x*sin(t),s.y*cos(t)+q.y*sin(t),s.z*cos(t)+q.z*sin(t)];
      this.v([a[0]+n[0]*r,a[1]+n[1]*r,a[2]+n[2]*r],n,0,0,C,0,e);this.v([b[0]+n[0]*r,b[1]+n[1]*r,b[2]+n[2]*r],n,0,0,C,0,e);if(k){const i=first+k*2;this.i.push(i-2,i,i+1,i-2,i+1,i-1)}}
    return this
  }
  cone(x,y0,y1,z,r0,r1,color,sides=8,l=0,e=0,cap=true){
    const C=typeof color==='string'?tint(color):color;for(let k=0;k<sides;k++){const a=k/sides*TAU,b=(k+1)/sides*TAU;this.quad([x+cos(b)*r0,y0,z+sin(b)*r0],[x+cos(a)*r0,y0,z+sin(a)*r0],[x+cos(a)*r1,y1,z+sin(a)*r1],[x+cos(b)*r1,y1,z+sin(b)*r1],C,l,e);if(cap&&r1>.02)this.quad([x,y1,z],[x+cos(b)*r1,y1,z+sin(b)*r1],[x+cos(a)*r1,y1,z+sin(a)*r1],[x,y1,z],C)}return this
  }
  ball(x,y,z,rx,ry,rz,color,n=8,m=5,l=0){
    const C=typeof color==='string'?tint(color):color,f=this.p.length/3;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const t=j/m*PI,a=i/n*TAU,k=[sin(t)*cos(a),cos(t),sin(t)*sin(a)];this.v([x+k[0]*rx,y+k[1]*ry,z+k[2]*rz],k,i/n*2,j/m,C,l,0);if(i&&j){const q=f+j*(n+1)+i;this.i.push(q-n-2,q-n-1,q,q-n-2,q,q-1)}}return this
  }
  add(scene,mat){
    if(!this.i.length)return null;const g=new T.BufferGeometry(),F=T.Float32BufferAttribute;
    g.setAttribute('position',new F(this.p,3));const n=new Int8Array(this.n.length);for(let i=0;i<n.length;i++)n[i]=Math.round(this.n[i]*127);g.setAttribute('normal',new T.BufferAttribute(n,3,true));
    g.setAttribute('uv',new F(this.u,2));g.setAttribute('color',new F(this.c,3));g.setAttribute('lay',new F(this.l,2));g.setIndex(this.i);const m=mesh(scene,g,mat);m.matrixAutoUpdate=false;return m
  }
}
const archMaterial=(tex,night)=>lit({vertexColors:true,side:double},2.1,(v,f,s)=>{
  s.uniforms.tArch={value:tex};s.uniforms.uNight={value:night};
  v('void main() {','attribute vec2 lay;varying vec2 vA;varying vec2 vL;\nvoid main() {vA=uv;vL=lay;');
  f('void main() {','uniform sampler2DArray tArch;uniform float uNight;varying vec2 vA;varying vec2 vL;\nvoid main() {');
  f('#include <color_fragment>','#include <color_fragment>\nvec4 art=texture(tArch,vec3(vA,floor(vL.x+.5)));diffuseColor.rgb*=art.rgb;');
  f('#include <emissivemap_fragment>',`{float kind=floor(vL.x+.5);if(kind<.5||kind>6.5&&kind<7.5)totalEmissiveRadiance+=diffuseColor.rgb*vL.y;
 else if(art.a>.02&&uNight>.01){vec2 wn=floor(vA*4.);float hh=fract(sin(dot(wn,vec2(12.9898,78.233)))*43758.5);vec3 lamp=kind>7.5&&kind<8.5?vec3(1.,.74,.42):mix(vec3(1.,.66,.30),vec3(.62,.82,1.),step(.68,hh));totalEmissiveRadiance+=lamp*(kind>8.5?step(.30,hh)*(.35+.9*fract(hh*7.)):1.)*art.a*vL.y*uNight*.62;}}`)},'arch');
// ---- Lamp glow --------------------------------------------------------------------------------------------
function glows(scene,list,night){
  if(!list.length)return null;
  const g=new T.BufferGeometry(),p=[],s=[],c=[];for(const [x,y,z,size,color,k=1] of list){p.push(x,y,z);s.push(size,k);const q=tint(color);c.push(...q)}
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('size',new T.Float32BufferAttribute(s,2));g.setAttribute('tone',new T.Float32BufferAttribute(c,3));
  const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,uniforms:{h:{value:800},k:{value:night?1:.35}},vertexShader:'attribute vec2 size;attribute vec3 tone;uniform float h;varying vec4 c;void main(){vec4 q=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(420.,size.x*h*projectionMatrix[1][1]/max(1.,-q.z));c=vec4(tone,size.y);}',
    fragmentShader:'uniform float k;varying vec4 c;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p);float a=(exp(-r*r*4.5)*.62+exp(-r*r*46.)*.55)*max(0.,1.-r)+pow(max(0.,1.-abs(p.y)*11.),3.)*pow(max(0.,1.-abs(p.x)),2.)*.20;gl_FragColor=vec4(c.rgb*a*c.a*k,1.);}'}));
  m.frustumCulled=false;m.renderOrder=8;scene.add(m);return m
}
// ---- Advertising boards -----------------------------------------------------------------------------------
// Made-up sponsors. Every 8 m of board is one screen. All screens turn together with a light sweep.
const sponsors=[
  ['STRIKE CLUB','#0c1c3c','#ccfc41','bolt'],['ROCKET OATS','#d8402c','#fff3d6','star'],['WOBBLE JELLY','#6b2fa8','#ffd84d','drop'],['TURBO SNAIL','#0f7a5c','#eaffd0','swirl'],['MOONCOW MILK','#1f5fc4','#ffffff','moon'],['PANDA PAINTS','#f2b51d','#1b1d28','dots']];
function boardArt(spec,kits){
  return paint(1024,1024,(g,w)=>{
    const row=(i,name,bg,fg,mark)=>{
      const y=i*128;g.save();g.beginPath();g.rect(0,y,w,128);g.clip();fill(g,bg,0,y,w,128);
      g.globalAlpha=.16;for(let k=-1;k<9;k++)path(g,fg,[k*150,y+128,k*150+64,y,k*150+104,y,k*150+40,y+128]);g.globalAlpha=1;
      g.font="italic 900 92px 'Barlow Condensed',Arial";g.textBaseline='middle';g.textAlign='center';const tw=min(760,g.measureText(name).width);g.fillStyle=fg;g.fillText(name,w/2+48,y+68,760);
      const x=w/2+48-tw/2-74,cy=y+64;g.fillStyle=fg;g.beginPath();
      if(mark==='bolt')path(g,fg,[x+8,cy-42,x-24,cy+8,x-2,cy+8,x-12,cy+42,x+26,cy-10,x+3,cy-10,x+18,cy-42]);
      else if(mark==='star'){for(let k=0;k<10;k++){const a=k*PI/5-PI/2,r=k%2?17:40;g.lineTo(x+cos(a)*r,cy+sin(a)*r)}g.fill()}
      else if(mark==='drop'){g.moveTo(x,cy-42);g.bezierCurveTo(x+44,cy+4,x+30,cy+40,x,cy+40);g.bezierCurveTo(x-30,cy+40,x-44,cy+4,x,cy-42);g.fill()}
      else if(mark==='swirl'){g.lineWidth=11;g.strokeStyle=fg;for(let a=0;a<TAU*2.1;a+=.1){const r=4+a*2.8;g.lineTo(x+cos(a)*r,cy+sin(a)*r)}g.stroke()}
      else if(mark==='moon'){g.arc(x,cy,38,0,TAU);g.fill();g.fillStyle=bg;g.beginPath();g.arc(x+18,cy-10,32,0,TAU);g.fill()}
      else for(const [dx,dy,r] of [[-14,-14,20],[18,-10,14],[-4,18,16],[24,20,10]]){g.beginPath();g.arc(x+dx,cy+dy,r,0,TAU);g.fill()}
      g.restore()
    };
    sponsors.forEach((s,i)=>row(i,...s));
    row(6,spec.label,spec.seats,isLight(spec.seats)?'#0a1a33':spec.accent,'star');
    fill(g,kits[0].primary,0,896,w,128);const on=isLight(kits[0].primary)?'#0b1830':'#ffffff';for(let k=0;k<4;k++){g.font="italic 900 112px 'Barlow Condensed',Arial";g.textAlign='center';g.textBaseline='middle';g.fillStyle=on;g.fillText('GOAL!',128+k*256,964,236)}
  })
}
function boards(scene,runs,spec,kits,low,shared){
  const art=shared||boardArt(spec,kits);art.anisotropy=low?2:8;art.minFilter=T.LinearMipmapLinearFilter;const p=[],u=[],idx=[],A=new Arch();
  let base=0;
  for(const [x0,z0,x1,z1,y=0,h=.92] of runs){
    const len=hypot(x1-x0,z1-z0),k=p.length/3,nx=-(z1-z0)/len,nz=(x1-x0)/len;p.push(x0,y+.04,z0,x1,y+.04,z1,x1-nx*.10,y+.04+h,z1-nz*.10,x0-nx*.10,y+.04+h,z0-nz*.10);
    const n=max(1,Math.round(len/8));u.push(base,0,base+n,0,base+n,1,base,1);base+=n;idx.push(k,k+1,k+2,k,k+2,k+3);
    // Housing behind the screen.
    const X=(t,b)=>t?x1-nx*b:x0-nx*b,Z=(t,b)=>t?z1-nz*b:z0-nz*b;
    A.quad([X(1,.42),y,Z(1,.42)],[X(0,.42),y,Z(0,.42)],[X(0,.13),y+h+.06,Z(0,.13)],[X(1,.13),y+h+.06,Z(1,.13)],'#14181f');A.quad([X(0,.09),y+h+.05,Z(0,.09)],[X(1,.09),y+h+.05,Z(1,.09)],[X(1,.15),y+h+.06,Z(1,.15)],[X(0,.15),y+h+.06,Z(0,.15)],'#2a313c')
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(idx);
  const un={map:{value:art},t:clock,goal:{value:0},gain:{value:spec.night?1.25:1.0},fogColor:{value:col('#fff')},fogDensity:{value:0}};
  const m=mesh(scene,g,new T.ShaderMaterial({side:double,uniforms:un,vertexShader:'varying vec2 v;varying float vD;void main(){v=uv;vec4 q=viewMatrix*vec4(position,1.);vD=-q.z;gl_Position=projectionMatrix*q;}',fragmentShader:`uniform sampler2D map;uniform float t,goal,gain;varying vec2 v;varying float vD;
vec3 ad(float n,vec2 q){return texture2D(map,vec2(q.x,1.-(floor(n)+.02+(1.-q.y)*.96)/8.)).rgb;}
void main(){float slot=floor(v.x),c=t/9.,page=floor(c),f=fract(c);vec2 q=vec2(fract(v.x),v.y);float i=mod(slot*3.+page,7.),j=mod(slot*3.+page+1.,7.);
 float edge=(f-.93)/.07*1.25-.12;float s=step(q.x+(q.y-.5)*.12,edge);vec3 a=ad(i,q),b=f>.93?ad(j,q):a;vec3 k=mix(a,b,s);k+=vec3(.55,.75,1.)*exp(-abs(q.x+(q.y-.5)*.12-edge)*26.)*step(.93,f);
 if(goal>0.){vec3 w=ad(7.,vec2(fract(q.x+t*.22),q.y));k=mix(k,w*(.75+.35*sin(t*9.)),goal);}
 // Diode grid, only when close enough to see it.
 vec2 d=vec2(v.x*8.,v.y*.92)/.018;float w2=max(fwidth(d.x),fwidth(d.y));vec2 e=abs(fract(d)-.5);float dot1=1.-smoothstep(.30,.46,max(e.x,e.y));k*=mix(1.,.62+.55*dot1,1.-smoothstep(.25,.55,w2));
 k*=.94+.06*sin(v.y*40.);gl_FragColor=vec4(k*gain*(gl_FrontFacing?1.:.03),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`}));
  return {mesh:m,uniforms:un,housing:A}
}
// ---- Crowd ------------------------------------------------------------------------------------------------
// Each fan is one card. The shader picks the person, view and pose from the picture, using the mood of the
// fan's own end, the ball and a slow wave. The page sends a handful of numbers per frame.
class Crowd{
  constructor(){this.seats={}}
  // face: direction the seat looks. light: 0 shade .. 1 sun. end: 0 home, 1 away section
  sit(group,x,y,z,face,light,end){(this.seats[group]||(this.seats[group]=[])).push(x,y,z,face,light,end)}
  build(arena,scene,spec,kits,light,P,fillRate,low){
    const rand=seedRandom(590+spec.id),civil=['#2b3442','#4d5663','#8d2f2c','#e8e4da','#35557d','#6c7a52','#b98d4e','#d7dde2','#3f3140','#7fa3b8','#23262c','#c9b28d'].map(c=>tint(c));
    const team=kits.map(k=>[tint(k.primary),tint(k.secondary)]);
    const amb=linear(light.top).lerp(linear(light.hor),.5).multiplyScalar(light.amb/.42*.62),sun=linear(light.sunCol).multiplyScalar(light.sunI/PI*(spec.night?.42:.60));if(spec.night)amb.add(V(.12,.13,.17));
    const u=this.u={tFan:{value:null},t:clock,mood:{value:new T.Vector4(.15,.15,0,0)},wave:{value:new T.Vector2(0,0)},mid:{value:new T.Vector2(P.cx,P.cy)},amb:{value:amb},sun:{value:sun},second:{value:[V(...team[0][1]),V(...team[1][1])]},seat:{value:V(...tint(spec.seats))},fogC:{value:linear(light.fog)},fogK:{value:light.dens},side:{value:light.sun.x}};
    this.meshes={};let total=0;
    const mat=new T.ShaderMaterial({uniforms:u,side:double,alphaToCoverage:!low,vertexShader:`attribute vec4 at,who;attribute vec4 tone;uniform float t;uniform vec4 mood;uniform vec2 wave,mid;uniform vec3 second[2];
varying vec2 vU;varying vec4 vT;varying vec3 vS;varying vec3 vK;varying float vD;${noiseGLSL}
void main(){
 float r1=who.y,r2=who.z;bool away=who.w>.5;float hype=away?mood.y:mood.x,groan=away?mood.w:mood.z;
 float ang=atan(at.z-mid.y,at.x-mid.x),dw=abs(mod(ang-wave.x+3.14159,6.28318)-3.14159),wv=wave.y*(1.-smoothstep(.10,.34,dw));
 float act=hype+(r1-.5)*.34,beat=t*(1.5+r2*1.0)+r1*17.,fr,lift=0.,sway=sin(t*(1.1+r2)+r1*30.)*.02;
 if(wv>.22+r1*.45){fr=7.;lift=.10*wv;}
 else if(groan>.22+r1*.65)fr=r2<.5?9.:r2<.8?11.:0.;
 else if(act>.78){fr=r2<.15?10.:fract(beat)<.5?7.:8.;lift=abs(sin(beat*3.14159))*(r1>.25?.24:.05);sway*=2.;}
 else if(act>.52){fr=r2<.62?(fract(beat*1.7)<.5?5.:6.):r2<.72?10.:r2<.84?8.:11.;}
 else if(act>.36&&r1>.42)fr=r2<.35?(fract(beat*1.7)<.5?5.:6.):11.;
 else{float q=floor(t*(.09+.11*r2)+r1*9.),h=h21(vec2(q*.37+r2,r1*91.+q));fr=h<.44?0.:h<.70?1.:h<.86?4.:fract(beat*1.7)<.5?2.:3.;}
 vec2 f=vec2(sin(at.w),cos(at.w)),c=normalize(cameraPosition.xz-at.xz);float s=c.x*f.y-c.y*f.x,d=dot(c,f);float view=d<.88?1.:0.;float flip=view>.5&&s<0.?-1.:1.;
 bool sit=fr<4.5;float hw=sit?(view>.5?.62:.47):.775,y0=0.,y1=sit?1.52:2.295;vec2 q=vec2(position.x*hw,mix(y0,y1,position.y));
 float n=who.x*24.+fr*2.+view,cx=mod(n,21.),cy=floor(n/21.);vU=(vec2(cx,cy)*vec2(96.,144.)+vec2((q.x*flip/1.55+.5)*96.,(1.-(q.y+.03)/2.325)*144.))/2048.;
 float size=.93+.12*r2;vec3 R=vec3(c.y,0.,-c.x);vec3 p=at.xyz+R*(q.x*size+sway*q.y)+vec3(0.,q.y*size+lift,0.);
 vT=tone;vS=second[away?1:0];vK=vec3(q.y,position.x,fr);vec4 e=viewMatrix*vec4(p,1.);vD=-e.z;gl_Position=projectionMatrix*e;}`,
      fragmentShader:`uniform sampler2D tFan;uniform vec3 amb,sun,fogC;uniform float fogK,side;varying vec2 vU;varying vec4 vT;varying vec3 vS;varying vec3 vK;varying float vD;
void main(){vec4 s=texture2D(tFan,vU);float w=max(fwidth(s.a),.0001);float a=clamp((s.a-.45)/w+.5,0.,1.);if(a<.08)discard;
 float rb=min(s.r,s.b),mx=max(s.r,s.b),gb=min(s.g,s.b),my=max(s.g,s.b);float m1=clamp((rb-s.g)/max(mx,.03)*1.3,0.,1.),m2=clamp((gb-s.r)/max(my,.03)*1.3-.25,0.,1.);
 vec3 c=s.rgb;c=mix(c,vT.rgb*mx*1.55,m1);c=mix(c,vS*my*1.5,m2);
 float low=smoothstep(-.1,1.0,vK.x);vec3 l=amb+sun*vT.a*(1.+side*vK.y*-.30);c*=l*mix(.38,1.08,low);
 float fg=1.-exp(-fogK*fogK*vD*vD);c=mix(c,fogC*.8,fg);gl_FragColor=vec4(c,a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`});
    this.mat=mat;
    for(const key in this.seats){
      const s=this.seats[key],n=s.length/6,at=[],who=[],tone=[];
      for(let i=0;i<n;i++){
        if(rand()>fillRate)continue;const o=i*6,end=s[o+5],r1=rand(),r2=rand(),r3=rand(),person=Math.floor(rand()*12),k=team[end];
        const c=r3<(end?.80:.66)?k[0]:r3<.84?k[1]:civil[Math.floor(rand()*civil.length)];
        at.push(s[o]+(rand()-.5)*.10,s[o+1],s[o+2]+(rand()-.5)*.08,s[o+3]+(rand()-.5)*.3);who.push(person,r1,r2,end);const j=.82+.30*rand();for(let q=0;q<3;q++)tone.push(Math.round(255*min(1,sqrt(c[q]*j))));tone.push(Math.round(255*s[o+4]))
      }
      const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,0,0,1,0,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);
      g.setAttribute('at',new T.InstancedBufferAttribute(new Float32Array(at),4));g.setAttribute('who',new T.InstancedBufferAttribute(new Float32Array(who),4));
      const tn=new Uint8Array(tone);for(let q=0;q<tn.length;q++)if(q%4!==3)tn[q]=Math.round((tn[q]/255)**2*255);
      g.setAttribute('tone',new T.InstancedBufferAttribute(tn,4,true));g.instanceCount=at.length/4;total+=g.instanceCount;
      let bx=new T.Box3();for(let q=0;q<at.length;q+=4)bx.expandByPoint(V(at[q],at[q+1],at[q+2]));bx.expandByScalar(1.8);g.boundingSphere=bx.getBoundingSphere(new T.Sphere());g.boundingBox=bx;
      const m=mesh(scene,g,mat);m.visible=false;m.name='crowd-'+key;this.meshes[key]=m
    }
    this.count=total;this.ready=false;
    picture('crowd-atlas',arena,{aniso:2},t=>{u.tFan.value=t;this.ready=true;for(const k in this.meshes)this.meshes[k].visible=true});
    this.state={hype:[.15,.15],groan:[0,0],waveAt:28+rand()*20,wave:-1,past:null};return this
  }
  // Read the match and settle the mood of both ends.
  update(m,dt,P){
    if(!this.u)return;const s=this.state,b=m.ball,want=[.17,.17];if(dt<=0&&s.past)return;
    const goal=m.phase==='goal',side=m.possession===1?1:0,done=m.phase==='victory'||m.phase==='end';
    if(b){
      for(const t of [0,1]){const d=t?b.x:P.L-b.x,near=smooth(1-d/(P.L*.36)),own=m.owner?m.owner.team===t:m.possession===t;want[t]=.17+(own?.44:.16)*near*(1-.5*abs(b.y-P.cy)/P.cy)+(b.z>2&&own?.05:0)}
      // A hard ball past the end line without a goal draws a groan from the side that shot.
      const v=hypot(b.vx||0,b.vy||0);if(!goal&&s.past&&v>8){if(s.past.x<=P.L&&b.x>P.L&&abs(b.y-P.cy)<9)s.groan[0]=1;if(s.past.x>=0&&b.x<0&&abs(b.y-P.cy)<9)s.groan[1]=1}
      s.past={x:b.x}
    }
    if(goal){want[side]=1.06;want[1-side]=.05;s.groan[1-side]=max(s.groan[1-side],.75)}
    if(done)want[m.score?.[1]>m.score?.[0]?1:0]=.95;
    for(const t of [0,1]){s.hype[t]+=(want[t]-s.hype[t])*min(1,dt*(want[t]>s.hype[t]?(goal?9:2.4):1.0));if(!goal)s.groan[t]=max(0,s.groan[t]-dt*.62);else if(t===side)s.groan[t]=0}
    s.waveAt-=dt;if(s.waveAt<0&&s.wave<0&&!goal&&max(...s.hype)<.4){s.wave=0;s.waveAt=60+Math.random()*50}
    if(s.wave>=0){s.wave+=dt;if(s.wave>9.5)s.wave=-1}
    const w=this.u.wave.value;w.set(-2.4+s.wave*1.15,s.wave<0?0:smooth(s.wave*1.4)*smooth((9.5-s.wave)*1.4));this.u.mood.value.set(s.hype[0],s.hype[1],s.groan[0],s.groan[1])
  }
}
// ---- Modelled people --------------------------------------------------------------------------------------
// Benches, coaches, ball kids, photographers and the first row. Poses are stored in a picture of positions, and
// the shader blends between two of them. Four body types, one draw each.
class Cast{
  constructor(){this.list=[[],[],[],[]]}
  // poses: [calm a, calm b, excited a, excited b]
  add(model,x,y,z,face,top,legs,poses,end=0,scale=1,speed=1){this.list[model].push({x,y,z,face,top,legs,poses,end,scale,speed})}
  build(arena,scene,light,shadow){
    this.u=this.u||{t:clock,hype:{value:new T.Vector2(.1,.1)}};this.meshes=[];
    files['arena-people'].then(buf=>{
      if(!buf||arena.closed)return;const dv=new DataView(buf),n=dv.getUint32(0,true),head=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n))),o0=4+n,F=head.frames.length,fi=k=>max(0,head.frames.indexOf(k));
      const rand=seedRandom(77);
      head.models.forEach((M,k)=>{
        const L=this.list[k];if(!L.length)return;
        const pos=new Int16Array(buf,o0+M.pos,M.verts*F*3),nor=new Int8Array(buf,o0+M.nor,M.verts*F*4),data=new Float32Array(M.verts*F*4);
        for(let i=0;i<M.verts*F;i++){data[i*4]=pos[i*3]/8192;data[i*4+1]=pos[i*3+1]/8192;data[i*4+2]=pos[i*3+2]/8192;data[i*4+3]=(nor[i*4]+128)+(nor[i*4+1]+128)*256+(nor[i*4+2]+128)*65536}
        const tex=new T.DataTexture(data,M.verts,F,T.RGBAFormat,T.FloatType);tex.needsUpdate=true;
        const g=new T.InstancedBufferGeometry(),ids=new Float32Array(M.verts*3);for(let i=0;i<M.verts;i++)ids[i*3]=i;
        g.setAttribute('position',new T.BufferAttribute(ids,3));g.setAttribute('skinTone',new T.BufferAttribute(new Uint8Array(buf,o0+M.col,M.verts*4).slice(),4));g.setIndex(new T.BufferAttribute(new Uint16Array(buf,o0+M.idx,M.tris*3).slice(),1));
        const at=[],how=[],top=[],legs=[],pp=[];for(const p of L){at.push(p.x,p.y,p.z,p.face);how.push(p.scale,rand()*9,p.speed*(.8+.4*rand()),p.end);top.push(...tint(p.top));legs.push(...tint(p.legs));pp.push(...p.poses.map(fi))}
        const I=(a,s)=>new T.InstancedBufferAttribute(new Float32Array(a),s);g.setAttribute('at',I(at,4));g.setAttribute('how',I(how,4));g.setAttribute('top',I(top,3));g.setAttribute('legs',I(legs,3));g.setAttribute('poses',I(pp,4));g.instanceCount=L.length;
        const place=`attribute vec4 skinTone,at,how,poses;attribute vec3 top,legs;uniform sampler2D tPose;uniform float t;uniform vec2 hype;
vec3 un(float w){float b=floor(w/65536.),g=floor((w-b*65536.)/256.),r=w-b*65536.-g*256.;return vec3(r,g,b)/127.-128./127.;}
vec3 turnY(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);}
void posed(out vec3 p,out vec3 n){float h=how.w>.5?hype.y:hype.x;float up=step(.55,h);float ph=t*how.z*mix(.55,5.5,up)+how.y;float k=smoothstep(.15,.85,.5+.5*sin(ph));int id=int(position.x+.5);
 int a=int(mix(poses.x,poses.z,up)+.5),b=int(mix(poses.y,poses.w,up)+.5);vec4 A=texelFetch(tPose,ivec2(id,a),0),B=texelFetch(tPose,ivec2(id,b),0);p=mix(A.xyz,B.xyz,k)*how.x;p.y+=up*max(0.,sin(ph*2.))*.10*step(.5,abs(poses.z-poses.x));n=normalize(mix(un(A.w),un(B.w),k));p=turnY(p,at.w)+at.xyz;n=turnY(n,at.w);}`;
        const mat=new T.MeshStandardMaterial({roughness:.82,envMapIntensity:.95});
        patch(mat,{...this.u,tPose:{value:tex}},(v,f)=>{v('void main() {',place+'\nvarying vec3 vTone;\nvoid main() {vec3 qp,qn;posed(qp,qn);float mk=skinTone.a;vec3 sc=skinTone.rgb/255.;sc=sc*sc*(sc*.3+.7);vTone=mk>150.?legs:mk>50.?top:sc;vTone*=.72+.28*smoothstep(-.6,.5,qn.y);');v('#include <beginnormal_vertex>','vec3 objectNormal=qn;');v('#include <begin_vertex>','vec3 transformed=qp;');
          f('void main() {','varying vec3 vTone;\nvoid main() {');f('#include <color_fragment>','diffuseColor.rgb*=vTone;')},'cast');
        const m=mesh(scene,g,mat),box=new T.Box3();for(const p of L)box.expandByPoint(V(p.x,p.y+1,p.z));g.boundingSphere=box.getBoundingSphere(new T.Sphere());g.boundingSphere.radius+=2.2;m.castShadow=m.receiveShadow=shadow;
        if(shadow){const d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});patch(d,{...this.u,tPose:{value:tex}},v=>{v('void main() {',place+'\nvoid main() {vec3 qp,qn;posed(qp,qn);');v('#include <begin_vertex>','vec3 transformed=qp;')},'castdepth');m.customDepthMaterial=d}
        this.meshes.push(m);this.textures=(this.textures||[]).concat(tex)
      });this.tris=this.meshes.reduce((s,m)=>s+m.geometry.index.count/3*m.geometry.instanceCount,0)
    });return this
  }
  dispose(){for(const t of this.textures||[])t.dispose()}
}
// ---- Stands -----------------------------------------------------------------------------------------------
// A stand is a cross-section swept along a line round the pitch. Closed lines with round corners make a bowl,
// single straight lines make separate stands. Points carry the outward direction.
const SIDES=['far','right','near','left'];
function bowlLine(P,gx,gz,gn,R){
  const pts=[],x0=-gx,x1=P.L+gx,z0=-gz,z1=P.W+gn,run=(ax,az,bx,bz,nx,nz,g)=>{const n=max(1,Math.round(hypot(bx-ax,bz-az)/11.5));for(let i=0;i<n;i++)pts.push({x:ramp(ax,bx,i/n),z:ramp(az,bz,i/n),nx,nz,g,aisle:true})},
    arc=(cx,cz,a0,g)=>{const n=5;for(let i=0;i<n;i++){const a=a0+i/n*PI/2;pts.push({x:cx+cos(a)*R,z:cz+sin(a)*R,nx:cos(a),nz:sin(a),g,aisle:i===0||i===3,arc:true})}};
  run(x0+R,z0,x1-R,z0,0,-1,0);arc(x1-R,z0+R,-PI/2,1);run(x1,z0+R,x1,z1-R,1,0,1);arc(x1-R,z1-R,0,2);run(x1-R,z1,x0+R,z1,0,1,2);arc(x0+R,z1-R,PI/2,2);run(x0,z1-R,x0,z0+R,-1,0,3);arc(x0+R,z0+R,PI,3);
  return {pts,closed:true}
}
function straightLine(P,side,gap,len){
  const n=max(1,Math.round(len/11.5)),pts=[],h=len/2;
  for(let i=0;i<=n;i++){const u=-h+len*i/n;pts.push(side===0?{x:P.cx+u,z:-gap,nx:0,nz:-1}:side===1?{x:P.L+gap,z:P.cy+u,nx:1,nz:0}:side===2?{x:P.cx-u,z:P.W+gap,nx:0,nz:1}:{x:-gap,z:P.cy-u,nx:-1,nz:0})}
  for(const p of pts){p.g=side;p.aisle=true}return {pts,closed:false}
}
// o: tiers [{rows,base,rise,tread,back}], roof {kind,front,rise,color}, seats, accent, wall, glow, windows
function stand(near,far,crowd,line,o,ctx){
  const {spec,light,P,low}=ctx,{pts,closed}=line,n=pts.length,night=spec.night,segs=closed?n:n-1,at=(p,d,y)=>[p.x+p.nx*d,y,p.z+p.nz*d];
  const conc=night?'#8d929c':'#b4b4ae',dark='#22262e',seat=o.seats||spec.seats,last=o.tiers[o.tiers.length-1],backD=last.back+last.rows*last.tread,topY=last.base+last.rows*last.rise,roof=o.roof,S=light.sun;
  const roofY=topY+(roof?.lift??3.4),rFront=roof?(roof.front??-1.2):0,rRise=roof?.rise??.8;
  const lights=[];
  for(let i=0;i<segs;i++){
    const p=pts[i],q=pts[(i+1)%n],L0=hypot(q.x-p.x,q.z-p.z)||1,g=p.g,A=g===2?near:far,group=SIDES[g],mx=(p.nx+q.nx)/2,mz=(p.nz+q.nz)/2,face=Math.atan2(-mx,-mz);
    const sunIn=-(S.x*mx+S.z*mz),end=g===1?1:g===3?0:(p.x+q.x)/2>P.L*.70?1:0;
    const lightAt=(d,y,r,rows)=>{if(night)return .95-.42*(r/rows)*(roof?1:.4);if(!roof){if(sunIn<0&&S.y/-sunIn*(backD-d)<topY+1.6-y)return .28;return 1}if(sunIn<=0)return .24;return S.y/sunIn*(d-rFront)<roofY-y?1:.26};
    o.tiers.forEach((t,ti)=>{
      // Front of the tier.
      if(ti===0){
        const w=t.base;A.quad(at(p,0,0),at(q,0,0),at(q,0,w),at(p,0,w),o.wall||tint(seat,.7),CONCRETE);A.quad(at(p,0,w),at(q,0,w),at(q,.22,w+.02),at(p,.22,w+.02),'#d9dfe4');A.quad(at(p,-.012,w-.30),at(q,-.012,w-.30),at(q,-.012,w-.16),at(p,-.012,w-.16),spec.accent,PLAIN,night?1.3:0)
      }else{
        const b=t.back,prev=o.tiers[ti-1],pd=prev.back+prev.rows*prev.tread,py=prev.base+prev.rows*prev.rise;
        A.quad(at(p,b,t.base-1.25),at(q,b,t.base-1.25),at(q,b-.12,t.base+.5),at(p,b-.12,t.base+.5),o.fascia||tint(seat,.55),CLAD);
        A.quad(at(p,b-.13,t.base-.72),at(q,b-.13,t.base-.72),at(q,b-.14,t.base-.40),at(p,b-.14,t.base-.40),o.glow?.[ti%2]||spec.accent,PLAIN,night?2.4:.25);
        if(o.glow)A.quad(at(p,b-.10,t.base-1.16),at(q,b-.10,t.base-1.16),at(q,b-.10,t.base-1.02),at(p,b-.10,t.base-1.02),o.glow[(ti+1)%2],PLAIN,night?2.8:.2);
        A.quad(at(p,b,t.base-1.25),at(q,b,t.base-1.25),at(q,pd,t.base-.9),at(p,pd,t.base-.9),dark);
        A.quad(at(p,pd+.02,py),at(q,pd+.02,py),at(q,pd+.02,t.base-.9),at(p,pd+.02,t.base-.9),o.boxes?'#e9e4da':tint(conc,.45),o.boxes?BOXES:CONCRETE,o.boxes?1.15:0,o.boxes?{h:1}:undefined)
      }
      A.tube(at(p,ti?t.back-.10:.05,t.base+(ti?.98:.72)),at(q,ti?t.back-.10:.05,t.base+(ti?.98:.72)),.028,'#c9d2d8',4);
      for(let k=0,c=max(1,Math.round(L0/(low?5.8:2.9)));k<c;k++){const u=k/c,b=ti?t.back-.10:.05;A.tube([ramp(p.x+p.nx*b,q.x+q.nx*b,u),t.base,ramp(p.z+p.nz*b,q.z+q.nz*b,u)],[ramp(p.x+p.nx*b,q.x+q.nx*b,u),t.base+(ti?.98:.72),ramp(p.z+p.nz*b,q.z+q.nz*b,u)],.02,'#aeb9c1',3)}
      const gate=ti===0&&t.rows>7&&!p.arc&&i%2===0&&L0>8;
      for(let r=0;r<t.rows;r++){
        const y=t.base+r*t.rise,d=t.back+r*t.tread,dim=lightAt(d,y,r,t.rows),shade=.30+.70*dim,tr=t.tread;
        A.quad(at(p,d,y),at(q,d,y),at(q,d+tr,y),at(p,d+tr,y),tint(conc,.50*shade),CONCRETE);
        A.quad(at(p,d+tr,y),at(q,d+tr,y),at(q,d+tr,y+t.rise),at(p,d+tr,y+t.rise),tint(conc,.34*shade),CONCRETE);
        const len=hypot(q.x+q.nx*d-p.x-p.nx*d,q.z+q.nz*d-p.z-p.nz*d)||1,mix=(u,o2,yy)=>[ramp(p.x+p.nx*(d+o2),q.x+q.nx*(d+o2),u),yy,ramp(p.z+p.nz*(d+o2),q.z+q.nz*(d+o2),u)];
        const a0=(p.aisle?.62:.05)/len,a1=1-(q.aisle?.62:.05)/len,mid=gate&&r>=3&&r<=6?1.5/len:0,spans=mid?[[a0,.5-mid],[.5+mid,a1]]:[[a0,a1]];
        for(const [s0,s1] of spans){
          if(s1<=s0)continue;
          A.quad(mix(s0,.52,y+.36),mix(s1,.52,y+.36),mix(s1,.60,y+.84),mix(s0,.60,y+.84),tint(seat,.95*shade),SEATS,0,{w:(s1-s0)*len/2.24});
          if(!low)A.quad(mix(s0,.24,y+.42),mix(s1,.24,y+.42),mix(s1,.52,y+.40),mix(s0,.52,y+.40),tint(seat,.62*shade));
          const count=Math.floor((s1-s0)*len/.57);for(let k=0;k<count;k++){const u=s0+(k+.5)/count*(s1-s0),c=mix(u,.44,y);crowd.sit(group,c[0],y-.02,c[2],face,unit(dim),end)}
        }
        if(p.aisle){const w=.55/len,step=(y2,d2,k)=>{A.quad(mix(0,d2,y2),mix(w,d2,y2),mix(w,d2+tr*.5,y2),mix(0,d2+tr*.5,y2),tint('#cfcdbf',k*shade),CONCRETE);A.quad(mix(0,d2+tr*.5,y2),mix(w,d2+tr*.5,y2),mix(w,d2+tr*.5,y2+t.rise*.5),mix(0,d2+tr*.5,y2+t.rise*.5),tint('#d8b84a',.55*shade))};step(y+.03,0,.62);step(y+t.rise*.5+.03,tr*.5,.70)}
        if(q.aisle){const w=1-.55/len;A.quad(mix(w,0,y+.04),mix(1,0,y+.04),mix(1,tr,y+t.rise+.02),mix(w,tr,y+t.rise+.02),tint('#cfcdbf',.62*shade),CONCRETE)}
        if(mid&&r===3){const h=t.rise*4+.35,u0=.5-mid,u1=.5+mid;A.quad(mix(u0,.62,y),mix(u1,.62,y),mix(u1,.62,y+h*.86),mix(u0,.62,y+h*.86),'#07090c');A.quad(mix(u0+mid*.2,.61,y),mix(u1-mid*.2,.61,y),mix(u1-mid*.2,.61,y+h*.74),mix(u0+mid*.2,.61,y+h*.74),'#5a452b',PLAIN,.35);
          A.quad(mix(u0-.1/len,.60,y+h*.80),mix(u1+.1/len,.60,y+h*.80),mix(u1+.1/len,.60,y+h),mix(u0-.1/len,.60,y+h),spec.accent,PLAIN,night?.5:0)}
      }
    });
    // Back wall, outer face, roof.
    A.quad(at(p,backD,topY-.1),at(q,backD,topY-.1),at(q,backD,roof?roofY-.1:topY+1.25),at(p,backD,roof?roofY-.1:topY+1.25),tint(o.back||conc,roof?.42:.8),roof&&o.windows?GLASS:CONCRETE,roof&&o.windows?.8:0);
    const outH=roof?roofY+.3:topY+1.3;(g===2?near:far).quad(at(q,backD+.7,0),at(p,backD+.7,0),at(p,backD+.7,outH),at(q,backD+.7,outH),o.facade||'#c9d2d9',o.facadeLayer??GLASS,1.1);
    if(!roof)A.quad(at(p,backD,topY+1.25),at(q,backD,topY+1.25),at(q,backD+.72,topY+1.3),at(p,backD+.72,topY+1.3),conc);
    if(roof){
      const B=A,bd=backD+1.6,yb=roofY,yf=roofY+rRise,col2=roof.color||'#e9eef2',und=roof.under||'#6f7b88';
      B.quad(at(p,rFront,yf+.42),at(q,rFront,yf+.42),at(q,bd,yb+.42),at(p,bd,yb+.42),col2,SHEET);B.quad(at(p,rFront+.2,yf),at(q,rFront+.2,yf),at(q,bd,yb),at(p,bd,yb),tint(und,night?.8:1),SHEET,night?.10:.42);
      B.quad(at(p,rFront,yf-.28),at(q,rFront,yf-.28),at(q,rFront,yf+.52),at(p,rFront,yf+.52),roof.edge||'#f4f7f9');
      if(roof.strip)B.quad(at(p,rFront-.03,yf-.02),at(q,rFront-.03,yf-.02),at(q,rFront-.03,yf+.20),at(p,rFront-.03,yf+.20),roof.strip,PLAIN,night?3.0:.35);
      const L1=hypot(q.x+q.nx*rFront-p.x-p.nx*rFront,q.z+q.nz*rFront-p.z-p.nz*rFront);
      const ribs=max(1,Math.round(L1/(low?11:5.6)));
      for(let k=0;k<ribs;k++){
        const u=k/ribs,m={x:ramp(p.x,q.x,u),z:ramp(p.z,q.z,u),nx:ramp(p.nx,q.nx,u),nz:ramp(p.nz,q.nz,u)},steel=roof.steel||'#dfe5ea',N=low?3:5,dd=bd-rFront;
        // Trussed rib: top and bottom chord with a zigzag, on a rear column.
        B.tube(at(m,rFront+.4,yf-.05),at(m,bd-.4,yb-1.15),.085,steel,4);B.tube(at(m,bd-.5,0),at(m,bd-.5,yb),.17,steel,5);
        for(let j=0;j<N;j++){const a=rFront+.4+dd*(j/N),b=rFront+.4+dd*((j+.5)/N),c=rFront+.4+dd*((j+1)/N)-.8*(j===N-1),lowY=x=>ramp(yf-.05,yb-1.15,(x-rFront-.4)/(dd-.8)),hiY=x=>ramp(yf,yb,(x-rFront)/dd);B.tube(at(m,a,hiY(a)),at(m,b,lowY(b)),.05,steel,3);B.tube(at(m,b,lowY(b)),at(m,c,hiY(c)),.05,steel,3)}
        if(roof.mast)B.tube(at(m,bd-.5,yb),at(m,bd+1.2,yb+5.4),.13,steel,5).tube(at(m,bd+1.2,yb+5.4),at(m,rFront+3,yf+.4),.035,steel,3)
      }
      if(spec.lights){
        const lamps=max(2,Math.round(L1/(low?3:1.25)));
        for(let k=0;k<lamps;k++){if(k%4===3)continue;const u=(k+.5)/lamps,x=ramp(p.x+p.nx*(rFront+.5),q.x+q.nx*(rFront+.5),u),z=ramp(p.z+p.nz*(rFront+.5),q.z+q.nz*(rFront+.5),u);
          const hx=(q.x-p.x)/L0*.42,hz=(q.z-p.z)/L0*.42;B.quad([x-hx-mx*.18,yf-.62,z-hz-mz*.18],[x+hx-mx*.18,yf-.62,z+hz-mz*.18],[x+hx,yf-.16,z+hz],[x-hx,yf-.16,z-hz],'#f4f8ff',PLAIN,night?9:1.0);
          if(k%2===0)lights.push([x-mx*.3,yf-.4,z-mz*.3,night?6.2:1.6,roof.lamp||'#dfeaff',night?.40:.16,g])}
      }
    }
  }
  if(!closed)for(const [p,s] of [[pts[0],-1],[pts[n-1],1]])o.tiers.forEach(t=>{const A=p.g===2?near:far;for(let r=0;r<t.rows;r++){const d=t.back+r*t.tread,y=t.base+(r+1)*t.rise+.9;A.quad(at(p,d,0),at(p,d+t.tread,0),at(p,d+t.tread,y),at(p,d,y),o.side||'#aab2b8',o.sideLayer??CLAD)}});
  return {topY,backD,roofY,rFront,rRise,lights,night}
}
// Shadow blocks: the outline of one roof or stand, seen only by the sun.
function shadeCaster(scene,line,s,side){
  const A=new Arch(),{pts,closed}=line,n=pts.length,at=(p,d,y)=>[p.x+p.nx*d,y,p.z+p.nz*d];
  for(let i=0;i<(closed?n:n-1);i++){const p=pts[i],q=pts[(i+1)%n];if(!side.includes(p.g))continue;A.quad(at(p,s.rFront+4.2,s.roofY+s.rRise),at(q,s.rFront+4.2,s.roofY+s.rRise),at(q,s.backD+1.6,s.roofY),at(p,s.backD+1.6,s.roofY),'#fff');A.quad(at(p,s.backD,0),at(q,s.backD,0),at(q,s.backD,s.roofY),at(p,s.backD,s.roofY),'#fff')}
  const m=A.add(scene,new T.MeshBasicMaterial({colorWrite:false,depthWrite:false,side:double}));if(m){m.castShadow=true;m.renderOrder=-30;m.frustumCulled=false}return m
}
const TR=(rows,base,back,rise=.40,tread=.80)=>({rows,base,back,rise,tread});
// What makes each ground its own place.
function venuePlan(spec,P,low){
  const id=spec.id,big=P.L>70?1:0,cut=low?.7:1,r=n=>max(2,Math.round((n+big*2)*cut)),night=spec.night;
  const two=(a,b,gap=2.9)=>{const A=r(a),B=r(b),t0=TR(A,1.25,.35,.38);const h=t0.base+A*t0.rise;return [t0,TR(B,h+gap,t0.back+A*t0.tread-1.9,.50,.80)]};
  if(spec.own){
    const L=spec.level,seats=spec.seats,roof=spec.roof?{color:'#eef2f5',rise:.7,strip:spec.accent}:null;
    if(L<1)return {plan:'park',far:{tiers:[TR(2,.9,.3)]},pylons:spec.lights,trees:'mixed',hills:true,houses:true,seats};
    if(L<3)return {plan:'four',far:{tiers:[TR(L*2+3,1.1,.3)],roof},ends:{tiers:[TR(L*2+1,1.1,.3)]},pylons:spec.lights,trees:'mixed',hills:true,houses:true,seats};
    return {plan:'bowl',R:7,tiers:L>3?two(6+L,L+2):[TR(r(9),1.25,.35)],roof,pylons:spec.lights&&!roof,trees:'mixed',hills:true,town:L>4,seats,windows:true,boxes:L>4}
  }
  return [
    {plan:'bowl',R:7.5,tiers:two(11,9),roof:{color:'#f1f5f8',rise:1.1,front:-1.6,mast:true,steel:'#f4f7f9',strip:spec.accent},boxes:true,windows:true,trees:'mixed',hills:true,town:true},
    {plan:'bowl',R:11,tiers:two(10,9),roof:{color:'#23283a',under:'#1b2032',edge:'#10131f',rise:.3,front:-2.2,strip:'#3ef5ed',steel:'#4a4f74',lamp:'#d9f4ff'},glow:['#ff4fd0','#3ef5ed'],facade:'#6f63c9',fascia:'#1b1838',boxes:true,city:1},
    {plan:'four',far:{tiers:[TR(r(6),1.1,.3)]},ends:{tiers:[TR(r(4),1.1,.3)]},wall:'#f3e7cf',side:'#d8b98a',sideLayer:WOOD,facade:'#c99a66',facadeLayer:WOOD,sea:true,palms:true,parasols:true,lighthouse:true,pylons:night,bunting:true},
    {plan:'bowl',R:9,tiers:(()=>{const t=two(12,6);const h=t[1].base+t[1].rows*t[1].rise;return low?t:[...t,TR(r(9),h+2.8,t[1].back+t[1].rows*.8-1.8,.56)]})(),roof:{color:'#e8e3d2',under:'#43506b',edge:'#ffce64',rise:1.7,front:-3.2,strip:'#ffce64',steel:'#c9d2dd'},glow:['#ffce64','#6fa8ff'],fascia:'#0f2a55',boxes:true,city:2},
    {plan:'four',far:{tiers:[TR(r(9),1.2,.3)],roof:{kind:'shed',color:'#c5563b',under:'#8b8f92',edge:'#e8ecee',rise:1.5,front:-.6,steel:'#e4e9ec'}},ends:{tiers:[TR(r(6),1.1,.3)]},facade:'#4d7f93',facadeLayer:CLAD,side:'#3f7288',sea:true,harbour:true,pylons:true},
    {plan:'four',far:{tiers:[TR(r(6),1.2,.3)],roof:{kind:'chalet',color:'#6e4a30',under:'#8a6240',edge:'#a87848',rise:-1.4,front:-1.0,lift:4.3,steel:'#7a5434'}},ends:{tiers:[TR(r(3),1.0,.3)]},wall:'#8a6a48',facade:'#a27a50',facadeLayer:WOOD,side:'#8b6743',sideLayer:WOOD,mountains:true,conifers:true,chalets:true,pylons:night},
    {plan:'four',far:{tiers:[TR(r(6),1.1,.3)]},ends:{tiers:[TR(r(4),1.1,.3)]},wall:'#1b1d2e',side:'#3a3d55',facade:'#2c2f45',facadeLayer:CLAD,rooftop:true,city:3,pylons:true,glow:['#ff81be','#7fd0ff']},
    {plan:'park',far:{tiers:[TR(r(4),1.0,.3)],roof:{kind:'chalet',color:'#2f6b57',under:'#efe6cf',edge:'#f7f1dd',rise:-1.0,front:-.7,lift:3.5,steel:'#f3ecd8'}},bank:true,river:true,trees:'broad',hills:true,pylons:night,clock:true,wall:'#f1ead6',side:'#e2d7ba',sideLayer:WOOD,facade:'#efe4c8',facadeLayer:WOOD},
    {plan:'yard',far:{tiers:[TR(3,.8,.3,.36)]},fence:true,houses:true,trees:'broad',strings:true,wall:'#8a5a38',side:'#a9764a',sideLayer:WOOD,facade:'#a9764a',facadeLayer:WOOD},
    {plan:'cage',far:{tiers:[TR(3,.6,1.4,.42)]},city:4,cage:true,wall:'#3a3f4a',side:'#4a4f5c',facade:'#4a4f5c',facadeLayer:CLAD,pylons:true},
    {plan:'bowl',R:6,tiers:[TR(r(10),1.25,.35,.42)],roof:{color:'#f4f9fd',under:'#7f97a8',edge:'#bfe6f5',rise:.6,front:-1.4,strip:'#9be8ff',steel:'#dfeaf1'},windows:true,mountains:true,conifers:true,snowbanks:true},
    {plan:'bowl',R:5,tiers:two(8,6),hall:true,boxes:true,glow:['#55d5f7','#ffffff'],fascia:'#0d2138'}
  ][id]
}
const ctxSun=spec=>climate(spec).sun;
// ---- Horizon ----------------------------------------------------------------------------------------------
function horizon(A,cards,glow,plan,spec,P,reach,low){
  const rand=seedRandom(65094+spec.id),night=spec.night,cx=P.cx,cz=P.cy,E=night?1.6:0,R=max(P.L,P.W)*.5+reach;
  // Rounded rectangle, so nothing lands inside a corner stand.
  const spot=(a,d)=>{const c=cos(a),s=sin(a),k=pow(c**6+s**6,-1/6);return [cx+c*k*(P.L*.5+d),cz+s*k*(P.W*.5+d)]};
  const tree=(x,z,h,k)=>cards.push([x,z,h,k,.8+.35*rand()]);
  if(plan.hills)for(let ring=0;ring<2;ring++){
    // Rolling ground with a soft, uneven crest.
    const n=low?28:48,d=reach+(ring?95:38),h=ring?17:7.5,c=ring?tint('#4f7f63',.8):tint('#476f38',.8),y=i=>h*(.45+.35*sin(i*1.1+ring*2)+.3*sin(i*2.7+1)+.2);
    for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,p=spot(a,d-22),q=spot(b,d-22),s=spot(a,d),t=spot(b,d),y0=max(1,y(i%n)),y1=max(1,y((i+1)%n)),u=spot(a,d+40),v=spot(b,d+40);A.quad([p[0],-.3,p[1]],[q[0],-.3,q[1]],[t[0],y1,t[1]],[s[0],y0,s[1]],c,HEDGE,0,{w:9,h:4,top:c.map(v=>v*1.25)});A.quad([s[0],y0,s[1]],[t[0],y1,t[1]],[v[0],y1*.6,v[1]],[u[0],y0*.6,u[1]],c.map(v=>v*1.25),HEDGE,0,{w:9,h:6})}
  }
  if(plan.mountains){
    // Ridged height field, rock below and snow on what faces up.
    const nx=low?72:150,nd=low?8:13,near=reach+70,noise=(x,y)=>{let v=0,a=1,f=1;for(let o=0;o<5;o++){const i=Math.floor(x*f),j=Math.floor(y*f),h=(p,q)=>{const s=sin((((p%(9*f))+9*f)%(9*f))*127.1+q*311.7+o*17)*43758.5;return s-Math.floor(s)},u=x*f-i,w=y*f-j,U=u*u*(3-2*u),W=w*w*(3-2*w);v+=a*(1-abs(2*ramp(ramp(h(i,j),h(i+1,j),U),ramp(h(i,j+1),h(i+1,j+1),U),W)-1));a*=.5;f*=2}return v/1.94};
    const pt=[],C=[],S=ctxSun(spec);for(let j=0;j<=nd;j++)for(let i=0;i<=nx;i++){const a=i/nx*TAU,t=j/nd,q=spot(a,near+t*150),h=pow(noise(i/nx*9,t*2.6),1.55)*128*smooth(t*1.5)*(1-.30*t)-1.5;pt.push([q[0],h,q[1]])}
    const N=(i,j)=>{const g=(a,b)=>pt[clamp(b,0,nd)*(nx+1)+(a+nx)%nx],l=g(i-1,j),r=g(i+1,j),d=g(i,j-1),u=g(i,j+1),e1=V(r[0]-l[0],r[1]-l[1],r[2]-l[2]),e2=V(u[0]-d[0],u[1]-d[1],u[2]-d[2]);const n=e1.cross(e2).normalize();return n.y<0?n.negate():n};
    // Rock and snow are mixed per corner, with light painted in, so the slopes read as one mountain.
    for(let j=0;j<=nd;j++)for(let i=0;i<=nx;i++){const p=pt[j*(nx+1)+i],n=N(i,j),line=spec.cold?6:34,snow=smooth((p[1]-line+18*(n.y-.5)+7*sin(i*2.1+j))/16)*smooth((n.y-.20)/.30),r=tint(p[1]<12?'#47664c':'#6a7078',.85+.2*sin(i*3.7+j*2.3)*.5),w=tint('#f3f8ff'),k=.42+.75*max(0,n.dot(S));C.push([0,1,2].map(q=>ramp(r[q],w[q],snow)*k))}
    for(let j=0;j<nd;j++)for(let i=0;i<nx;i++){const k=j*(nx+1)+i,m=A.p.length/3,up=[0,1,0];for(const q of[k,k+1,k+nx+2,k+nx+1])A.v(pt[q],up,pt[q][0]/9,pt[q][2]/9,C[q],CONCRETE,0);A.i.push(m,m+1,m+2,m,m+2,m+3)}
  }
  const wood=(kind,n,d0,d1,h0,h1)=>{for(let i=0;i<n*(low?.5:1);i++){const a=rand()*TAU,p=spot(a,reach+d0+rand()*(d1-d0));if(plan.sea&&sin(a)<-.1)continue;tree(p[0],p[1],h0+rand()*(h1-h0),typeof kind==='number'?kind:kind[Math.floor(rand()*kind.length)])}};
  if(plan.trees==='mixed'){wood([0,1,0,1,2],70,5,22,10,17);wood([0,1],50,24,60,12,19)}
  if(plan.trees==='broad'){wood([0,1,0],90,3,16,9,16);wood([0,1],50,18,50,12,19)}
  if(plan.conifers){wood(2,120,3,30,9,20);wood(2,60,30,56,14,24)}
  const tower=(x,z,w,d,h,c,l,neon)=>{
    A.box(x,h/2-1,z,w,h+2,d,c,l,E);A.box(x,h+.25,z,w+.5,.6,d+.5,'#3a404b');if(rand()<.6)A.box(x+w*.18,h+1.3,z,w*.35,2,d*.35,'#4b5360',CLAD);if(rand()<.4){A.tube([x-w*.2,h,z],[x-w*.2,h+5+rand()*5,z],.09,'#808a96',3);if(night)glow.push([x-w*.2,h+7,z,2.2,'#ff5a4a',.7])}
    if(neon&&night){A.box(x,h*.78,z,w+.12,.35,d+.12,neon,PLAIN,3);if(rand()<.5)for(const s of[-1,1])A.box(x+s*w*.5,h*.4,z+d*.5+.06,.22,h*.76,.1,neon,PLAIN,3)}
  };
  if(plan.city||plan.town){
    const far=plan.town?1:plan.city,n=(plan.town?26:far===4?46:62)*(low?.5:1),cs=night?['#5a6078','#4c5670','#6b6274','#566a80']:['#b9b1a6','#a9b3bd','#c4b8a4','#98a5b2'];
    for(let i=0;i<n;i++){
      const a=(i+rand()*.7)/n*TAU,d=reach+(plan.town?44+rand()*46:far===3?16+rand()*50:far===4?16+rand()*30:30+rand()*60),p=spot(a,d),w=9+rand()*9,h=plan.town?6+rand()*13:far===3?14+rand()*48:far===4?12+rand()*18:20+rand()*46;
      tower(p[0],p[1],w,9+rand()*8,h,cs[i%4],far===4&&i%2?BRICK:i%3?CITY:CITY2,far!==2&&far!==4&&i%4===0?plan.glow?.[i%2]||spec.accent:null)
    }
  }
  if(plan.sea){
    // Headland, islands and boats on the far side.
    for(let k=0;k<3;k++){const x=cx+(k-1)*95+20*k,z=-reach-150-30*k,n=16;for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,f=t=>max(0,sin(t*PI)*(11+7*sin(t*9+k)));A.quad([x-60+120*u,-1,z],[x-60+120*v,-1,z],[x-60+120*v,f(v),z-9],[x-60+120*u,f(u),z-9],spec.mood===2?'#5a5a86':'#5f8590',HEDGE)}}
    for(let k=0;k<(low?5:11);k++){const x=cx+(rand()-.5)*170,z=-reach-24-rand()*85,s=1+rand()*.9;A.box(x,.2,z,4.6*s,.9*s,1.5*s,['#f4f1ea','#c9503f','#2f6f92'][k%3]);A.tube([x,.5,z],[x,7*s,z],.06,'#d8dde0',3);A.tri([x+.15,1.1,z],[x+2.4*s,1.2,z],[x+.15,6.6*s,z],'#fffaf0');A.tri([x-.15,1.1,z],[x-1.7*s,1.2,z],[x-.15,5.6*s,z],['#f3a24a','#fffaf0','#6fc0c9'][k%3])}
  }
  if(plan.lighthouse){const x=cx-P.L*.5-20,z=-reach-22;A.cone(x,-1,2,z,7,5,'#8b8378',9,CONCRETE);for(let k=0;k<5;k++)A.cone(x,2+k*2.6,4.6+k*2.6,z,2-.16*k,1.84-.16*k,k%2?'#d9473a':'#f7f4ec',14);A.cone(x,15,15.3,z,1.9,1.9,'#30353c',14);A.cone(x,15.3,17,z,.9,.9,'#ffe9b0',10,PLAIN,3);A.cone(x,17,18.4,z,1.3,.05,'#d9473a',12);glow.push([x,16.2,z,9,'#ffdf9c',.9])}
  if(plan.palms)for(let i=0;i<(low?14:30);i++){const a=rand()*TAU,p=spot(a,reach+1+rand()*9);tree(p[0],p[1],8.5+rand()*5,3)}
  if(plan.harbour){
    const hues=['#c8553d','#2f6f92','#e0a33a','#4c8a5f','#8b8f96'];for(let k=0;k<3;k++){const x=cx-34+k*36,z=-reach-14-k*3;
      for(const [a,b] of [[-4,-3],[4,-3],[-4,3],[4,3]])A.tube([x+a,0,z+b],[x+a*.8,19,z+b*.8],.34,'#d35d33',5);for(const y of [7,13,19])for(const b of[-1,1])A.tube([x-4+y*.03,y,z+b*2.7],[x+4-y*.03,y,z+b*2.7],.2,'#d35d33',4);
      A.box(x+6,20.2,z,36,1.4,1.7,'#e06c3c',CLAD);A.tube([x,19,z],[x,29,z],.32,'#d35d33',5);A.tube([x,29,z],[x+23,21,z],.09,'#4b545c',3);A.tube([x,29,z],[x-11,21,z],.09,'#4b545c',3);A.box(x+3,17.8,z,2.6,2.6,2.6,'#eef1f3',GLASS,E);A.tube([x+15,19.5,z],[x+15,8+k*2,z],.05,'#3a4148',3);A.box(x+15,7+k*2,z,6,2.4,2.4,hues[k],CLAD)}
    for(let k=0;k<(low?16:44);k++){const x=cx-P.L*.62+(k%15)*6.4+rand(),z=-reach-6-Math.floor(k/15)*3.4,y=1.25+(k%4===1?2.5:0);if(y>2)A.box(x,1.25,z,6,2.5,2.45,hues[(k+2)%5],CLAD);A.box(x,y,z,6,2.5,2.45,hues[k%5],CLAD)}
    const sx=cx+24,sz=-reach-46;A.box(sx,2.6,sz,64,6,9,'#23435c');A.box(sx,-.2,sz,64.4,1.6,9.3,'#a53a2c');A.box(sx-22,10,sz,11,9,8,'#f2f2ec',CITY,E);A.box(sx-22,16.4,sz,4,4,4,'#d35d33');for(let k=0;k<18;k++)A.box(sx-10+(k%9)*4.9,7+Math.floor(k/9)*2.5,sz,4.7,2.4,7.6,hues[(k*7)%5],CLAD)
  }
  if(plan.houses){
    const n=low?8:16;for(let i=0;i<n;i++){const a=(i+.3*rand())/n*TAU,p=spot(a,reach+(plan.fence?7:24)+rand()*7);if(plan.sea)continue;const w=9+rand()*3,d=8,h=5.6,c=['#e7d3b1','#d98f63','#cfd8d4','#b9553f','#e9e2d0'][i%5];
      A.at(p[0],p[1],-a+PI/2);A.box(0,h/2,0,w,h,d,c,i%5===3?BRICK:WOOD);const e=.6,rh=3.1,rc=['#7b3a2c','#4a4f58','#8a5a3a'][i%3];A.quad([-w/2-e,h-.2,d/2+e],[w/2+e,h-.2,d/2+e],[w/2+e,h+rh,0],[-w/2-e,h+rh,0],rc,CLAD);A.quad([w/2+e,h-.2,-d/2-e],[-w/2-e,h-.2,-d/2-e],[-w/2-e,h+rh,0],[w/2+e,h+rh,0],rc,CLAD);for(const s of[-1,1])A.tri([s*w/2,h,d/2],[s*w/2,h,-d/2],[s*w/2,h+rh-.3,0],c);
      for(const s of[-1,1])for(const y of [1.5,4.1])for(const f of[-1,1]){A.box(s*w*.27,y,f*(d/2+.03),1.7,1.35,.08,'#f7f3e8');A.box(s*w*.27,y,f*(d/2+.07),1.4,1.05,.06,'#ffd48a',PLAIN,night||spec.mood===2?1.5:.08)}A.box(0,1.1,d/2+.05,1.1,2.2,.1,'#5a3626');A.box(w*.3,h+rh*.8,-1,.9,2.4,.9,'#8d4a38',BRICK);A.at(0,0,0)}
  }
  if(plan.chalets)for(let i=0;i<5;i++){const a=-.6-i*.52,p=spot(a,reach+20+rand()*10);A.at(p[0],p[1],-a+PI/2);A.box(0,2.6,0,10,5.2,8,'#8a5e3a',WOOD);A.quad([-6,4.4,5.4],[6,4.4,5.4],[6,8.4,0],[-6,8.4,0],spec.cold?'#eef4fa':'#5c4030',spec.cold?PLAIN:WOOD);A.quad([6,4.4,-5.4],[-6,4.4,-5.4],[-6,8.4,0],[6,8.4,0],spec.cold?'#eef4fa':'#5c4030',spec.cold?PLAIN:WOOD);for(const s of[-1,1])A.tri([s*5,5.1,4],[s*5,5.1,-4],[s*5,8.2,0],'#8a5e3a');for(const s of[-2.6,0,2.6])A.box(s,2.6,4.05,1.5,1.4,.1,'#ffd48a',PLAIN,night?1.8:.15);A.at(0,0,0)}
  return R
}
// ---- Sky, water, trees, cloth, confetti -------------------------------------------------------------------
function skyDome(arena,scene,spec,light){
  if(!light.sky){scene.background=col('#0c111d');return ()=>{}}
  const flat=paint(4,64,(g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,light.top);s.addColorStop(.75,light.hor);s.addColorStop(1,light.fog);fill(g,s,0,0,w,h)});
  const u={map:{value:flat},az:{value:Math.atan2(light.sun.z,light.sun.x)},fog:{value:col(light.fog)},haze:{value:spec.mist?1:0},dark:{value:spec.night?.75:0},gain:{value:spec.storm?.62:spec.mist?.9:spec.wet&&!spec.night?.84:1}};
  // Shown exactly as painted, like the fog colour, so the horizon meets the haze without a seam.
  const m=mesh(scene,new T.SphereGeometry(300,48,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:false,toneMapped:false,uniforms:u,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform sampler2D map;uniform float az,haze,gain,dark;uniform vec3 fog;varying vec3 d;void main(){vec3 n=normalize(d);float e=asin(clamp(n.y,-1.,1.)),a=atan(n.z,n.x)-az;vec2 q=vec2(fract(.5+a/6.28318531),1.-pow(max(0.,e)/1.5707963,.625));vec4 c=texture2D(map,q);vec3 k=pow(c.rgb,vec3(1./2.2))*gain;k=mix(k,k*k*vec3(1.1,1.35,2.3)+vec3(.0,.008,.035),dark);vec3 f=pow(fog,vec3(1./2.2));k=mix(k,f,max(exp(-max(0.,e)*13.)*.9,haze*exp(-max(0.,e)*1.6)));gl_FragColor=vec4(k,1.);}'}));
  m.renderOrder=-100;m.frustumCulled=false;m.name='sky';scene.background=null;
  picture('arena-sky-'+light.sky,arena,{mip:false},t=>{t.wrapS=T.RepeatWrapping;t.needsUpdate=true;const old=u.map.value;u.map.value=t;old.dispose()});
  return c=>m.position.copy(c.position)
}
function water(scene,spec,light,x,z,w,d,y){
  const u={t:clock,sun:{value:light.sun},sunC:{value:linear(light.sunCol).multiplyScalar(light.sunI*.35)},deep:{value:spec.night?V(.006,.014,.035):spec.mood===2?V(.05,.055,.10):V(.015,.085,.13)},sky:{value:linear(light.hor).multiplyScalar(light.amb*(spec.mood===2?.85:1.35))},fog:{value:linear(light.fog)},k:{value:light.dens}};
  const m=mesh(scene,new T.PlaneGeometry(w,d),new T.ShaderMaterial({uniforms:u,vertexShader:'varying vec3 p;void main(){vec4 q=modelMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',fragmentShader:`uniform float t,k;uniform vec3 sun,sunC,deep,sky,fog;varying vec3 p;${noiseGLSL}
void main(){vec3 E=cameraPosition-p;float D=length(E);E/=D;vec2 q=p.xz;float a=vnoise(q*.55+t*.35)+vnoise(q*1.3-t*.5)*.6+vnoise(q*3.1+t*.9)*.3,b=vnoise(q.yx*.6-t*.3)+vnoise(q.yx*1.45+t*.55)*.6+vnoise(q.yx*3.3-t*.8)*.3;
 vec3 n=normalize(vec3((a-.95)*.16,1.,(b-.95)*.16));float f=.04+.96*pow(1.-max(0.,dot(n,E)),4.);vec3 c=mix(deep,sky,clamp(f,0.,1.));c+=sunC*pow(max(0.,dot(normalize(E+sun),n)),240.)*3.;
 c=mix(c,fog,1.-exp(-k*k*D*D*.6));gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`}));m.rotation.x=-PI/2;m.position.set(x,y,z);m.name='water';return m
}
const treeSize=[[4.6,.46],[4.6,.68],[4.6,.76],[4.6,.76]];   // picture share used by each tree
function forest(arena,scene,cards,light,low){
  if(!cards.length)return;const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3));g.setIndex([0,1,2,0,2,3]);
  const a=[],b=[];for(const [x,z,h,k,s] of cards){const f=h/treeSize[k][1];a.push(x,z,f*.5*(k===2?1.05:1),f);b.push(k,s,(x*7.3+z*3.1)%1>.5?1:-1)}
  g.setAttribute('at',new T.InstancedBufferAttribute(new Float32Array(a),4));g.setAttribute('kind',new T.InstancedBufferAttribute(new Float32Array(b),3));g.instanceCount=cards.length;
  const lightC=linear(light.sunCol).multiplyScalar(light.sunI/PI*.62).add(linear(light.top).lerp(linear(light.hor),.6).multiplyScalar(light.amb/.42*.75));
  const u={map:{value:null},t:clock,light:{value:lightC},fog:{value:linear(light.fog)},k:{value:light.dens},cold:{value:light.kind==='snow'||arena.spec.id===10?1:0}};
  const m=mesh(scene,g,new T.ShaderMaterial({uniforms:u,side:double,alphaToCoverage:!low,vertexShader:`attribute vec4 at;attribute vec3 kind;uniform float t;varying vec2 v;varying float D,s,h;void main(){vec2 c=normalize(cameraPosition.xz-at.xy);vec3 R=vec3(c.y,0.,-c.x);float sw=sin(t*.9+at.x)*.012*position.y*position.y*at.w;vec3 p=vec3(at.x,-.15,at.y)+R*(position.x*at.z+sw)+vec3(0.,position.y*at.w,0.);v=vec2((kind.x+.5+position.x*kind.z*.995)/4.,1.-position.y);s=kind.y;h=position.y;vec4 q=viewMatrix*vec4(p,1.);D=-q.z;gl_Position=projectionMatrix*q;}`,
    fragmentShader:`uniform sampler2D map;uniform vec3 light,fog;uniform float k,cold;varying vec2 v;varying float D,s,h;void main(){vec4 c=texture2D(map,v);float w=max(fwidth(c.a),1e-4),a=clamp((c.a-.42)/w+.5,0.,1.);if(a<.1)discard;vec3 x=c.rgb*light*s*1.25;float lum=dot(c.rgb,vec3(.3,.6,.1));x=mix(x,light*.62,cold*smoothstep(.05,.13,lum)*.75);x=mix(x,fog,1.-exp(-k*k*D*D));gl_FragColor=vec4(x,a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`}));m.frustumCulled=false;m.visible=false;m.name='trees';picture('arena-trees',arena,{},t=>{u.map.value=t;m.visible=true})
}
// Every flag and banner is one mesh. The wind lives in the shader.
class Cloth{
  constructor(){this.p=[];this.u=[];this.f=[];this.d=[];this.i=[]}
  // cell: picture cell. dir: angle the cloth flies to. stiff 0 flag .. 1 hung banner. fan: waved by a fan
  add(x,y,z,w,h,cell,dir=0,stiff=0,fan=0){
    const n=stiff?4:9,m=stiff?1:4,k=this.p.length/3,ph=(x*1.7+z*2.3)%6.28,cx=cell%4,cy=Math.floor(cell/4);
    for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){this.p.push(x,y,z);this.u.push((cx+.01+.98*i/n)/4,(cy+.01+.98*j/m)/2);this.f.push(w*i/n,-h*j/m,i/n,ph);this.d.push(cos(dir),sin(dir),stiff,fan);if(i&&j){const q=k+j*(n+1)+i;this.i.push(q-n-2,q-1,q,q-n-2,q,q-n-1)}}
  }
  build(scene,kits,spec,light){
    const art=paint(1024,512,(g)=>{
      const cell=(i,f)=>{g.save();g.translate(i%4*256,Math.floor(i/4)*256);g.beginPath();g.rect(0,0,256,256);g.clip();f();g.restore()},[a,b]=kits,ink=c=>isLight(c)?'#0b1830':'#ffffff',big=(s,c,y=128,size=84,f='')=>{g.font="italic 900 "+size+"px 'Barlow Condensed',Arial";g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(s,128,y,236)};
      cell(0,()=>{fill(g,a.primary,0,0,256,256);fill(g,a.secondary,0,0,256,30);fill(g,a.secondary,0,226,256,30);if(a.logo?.width)g.drawImage(a.logo,58,44,140,168);else big('★',a.secondary,132,150)});
      cell(1,()=>{fill(g,b.primary,0,0,256,256);fill(g,b.secondary,0,86,256,84)});
      cell(2,()=>{fill(g,'#ffd83d',0,0,256,256);path(g,'#e9482f',[0,0,256,0,0,256])});
      cell(3,()=>{for(let k=0;k<4;k++)for(let j=0;j<4;j++)fill(g,(k+j)%2?a.primary:a.secondary,k*64,j*64,64,64)});
      cell(4,()=>{fill(g,a.primary,0,0,256,256);big('WE BELIEVE',ink(a.primary),130,96)});cell(5,()=>{fill(g,a.secondary,0,0,256,256);big('GO GO GO!',ink(a.secondary),130,104)});
      cell(6,()=>{fill(g,b.primary,0,0,256,256);big('ALL TOGETHER',ink(b.primary),130,84)});cell(7,()=>{fill(g,a.primary,0,0,86,256);fill(g,'#ffffff',86,0,84,256);fill(g,a.secondary,170,0,86,256)})
    });
    art.flipY=false;art.needsUpdate=true;
    const g=new T.BufferGeometry(),F=T.Float32BufferAttribute;g.setAttribute('position',new F(this.p,3));g.setAttribute('uv',new F(this.u,2));g.setAttribute('off',new F(this.f,4));g.setAttribute('fly',new F(this.d,4));g.setIndex(this.i);if(!this.i.length)return null;
    this.u2={t:clock,wind:{value:.6},cheer:{value:.2}};
    const mat=lit({map:art,side:double},2.1,(v,f,s)=>{Object.assign(s.uniforms,this.u2);v('void main() {','attribute vec4 off,fly;uniform float t,wind,cheer;\nvoid main() {');
      v('#include <begin_vertex>',`vec3 transformed;float q=off.z,a=t*(3.2+2.2*wind)-q*4.6+off.w,free=1.-fly.z;float wv=sin(a)*.11*q*free+sin(a*1.9+1.)*.035*q*free;float th=fly.w*(sin(t*(2.2+3.*cheer)+off.w)*(.25+.55*cheer));
 vec2 dir=vec2(fly.x*cos(th)-fly.y*sin(th),fly.x*sin(th)+fly.y*cos(th));transformed=position+vec3(dir.x*off.x-dir.y*wv*2.,off.y-free*(1.-wind)*q*q*.55*max(.4,off.x)+free*cos(a)*.03*q,dir.y*off.x+dir.x*wv*2.);transformed.y+=fly.w*cheer*.25*sin(t*4.+off.w);`);
      v('#include <beginnormal_vertex>','float na=t*(3.2+2.2*wind)-off.z*4.6+off.w;vec3 objectNormal=normalize(vec3(-fly.y,0.,fly.x)+vec3(fly.x,0.,fly.y)*cos(na)*.55*(1.-fly.z));')},'cloth');
    const m=mesh(scene,g,mat);m.frustumCulled=false;m.name='flags';m.receiveShadow=false;this.mesh=m;return this
  }
}
function confetti(scene,kits,low){
  const n=low?180:620,rand=seedRandom(28175),g=new T.InstancedBufferGeometry(),s=new Float32Array(n*4),c=new Float32Array(n*3),tone=[kits[0].primary,kits[0].secondary,'#ffffff','#ffcd45','#ffd98a'];
  for(let i=0;i<n;i++){s.set([rand(),rand(),rand(),rand()],i*4);c.set(tint(tone[i%5]),i*3)}
  g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);g.setAttribute('seed',new T.InstancedBufferAttribute(s,4));g.setAttribute('tone',new T.InstancedBufferAttribute(c,3));g.instanceCount=n;
  const u={t:clock,at:{value:V()},on:{value:0},size:{value:V(15,8,11)}};
  const m=mesh(scene,g,new T.ShaderMaterial({uniforms:u,side:double,transparent:true,vertexShader:`attribute vec4 seed;attribute vec3 tone;uniform float t,on;uniform vec3 at,size;varying vec4 c;void main(){float sp=.9+.7*seed.w;vec3 p=vec3((seed.x-.5)*size.x,mod(seed.y*size.y-t*sp,size.y),(seed.z-.5)*size.z);p.x+=sin(t*1.4+seed.w*20.)*.35;p.z+=cos(t*1.2+seed.x*20.)*.3;
 float a=t*(3.+4.*seed.x)+seed.y*20.,b=t*(2.+3.*seed.z)+seed.w*9.;vec3 q=vec3(position.x*.028,position.y*.045,0.);q=vec3(q.x*cos(b)-q.y*sin(b),q.x*sin(b)+q.y*cos(b),0.);q=vec3(q.x,q.y*cos(a),q.y*sin(a));c=vec4(tone*(.55+.6*abs(cos(a))),smoothstep(0.,.35,on-seed.w*.2)*smoothstep(size.y,size.y-1.,p.y));gl_Position=projectionMatrix*viewMatrix*vec4(p+q+vec3(at.x,0.,at.z),1.);}`,
    fragmentShader:'varying vec4 c;void main(){if(c.a<.02)discard;gl_FragColor=c;\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}));
  m.frustumCulled=false;m.visible=false;m.renderOrder=7;
  return (on,x,z,dt,snap)=>{u.on.value=snap&&on?1:clamp(u.on.value+(on?dt*.9:-dt*.5),0,1);m.visible=u.on.value>.02;if(on)u.at.value.set(x,0,z)}
}
// ---- Everything round the pitch ---------------------------------------------------------------------------
function surroundings(arena,scene,spec,P,light,kits,low){
  const plan=venuePlan(spec,P,low),night=spec.night,{L,W,cx,cy}=P,rand=seedRandom(590+spec.id),shadow=!low;
  const small=plan.plan!=='bowl',GX=small?5.2:5.8,GZ=5.3,GN=4.8,ctx={spec,light,P,low};
  const near=new Arch(),far=new Arch(),props=new Arch(),sky=new Arch(),crowd=new Crowd(),cast=new Cast(),front=new Cast(),cloth=new Cloth(),lamps=[],trees=[],casters=[];
  arena.sky=skyDome(arena,scene,spec,light);
  // The middle of the first row is modelled, since the camera gets close to it by the tunnel.
  const sit=crowd.sit.bind(crowd);let reach=26,frontRow=0;
  const heads=[['#2b3442','#4d5663'],['#e8e4da','#35557d'],['#8d2f2c','#30343c']];
  crowd.sit=(g,x,y,z,face,l,end)=>{
    if(!low&&g==='far'&&z>-GZ-1.0&&abs(x-cx)<9.5&&abs(x-cx)>2.9&&frontRow<30){frontRow++;const k=kits[end],r=rand(),q=heads[frontRow%3];front.add(frontRow*7%4,x,y-.05,z,face,r<.7?k.primary:q[0],q[1],[frontRow%3?'sit0':'sit1','sit0','up0','up1'],end,1,.8);return}
    sit(g,x,y,z,face,l,end)};
  let main=null,ends=null;const opt=o=>({glow:plan.glow,seats:plan.seats||spec.seats,wall:plan.wall,fascia:plan.fascia,boxes:plan.boxes,windows:plan.windows,facade:plan.facade,facadeLayer:plan.facadeLayer,side:plan.side,sideLayer:plan.sideLayer,...o});
  if(plan.plan==='bowl'){
    const line=bowlLine(P,GX,GZ,GN,plan.R);main=stand(near,far,crowd,line,opt({tiers:plan.tiers,roof:plan.roof}),ctx);lamps.push(...main.lights);reach=main.backD+GX+3;
    if(shadow&&main.roofY&&plan.roof&&!night&&light.sunI>2)casters.push(shadeCaster(scene,line,main,[3]))
  }else{
    const len=L+(small?0:8),sides=[[0,plan.far,GZ,plan.plan==='yard'?L*.55:plan.plan==='park'?L*.62:plan.plan==='cage'?L*.6:len],[1,plan.ends,GX,W+1],[3,plan.ends,GX,W+1],[2,plan.plan==='four'?plan.ends:null,GN,len*.9]];
    for(const [s,o,gap,l] of sides)if(o){const line=straightLine(P,s,gap,l),r=stand(near,far,crowd,line,opt(o),ctx);if(s===0){main=r}else ends=r;lamps.push(...r.lights);reach=max(reach,r.backD+gap+3)}
  }
  const A=props,steel='#c8d0d6',white='#f3f6f8';
  // Ground under and beyond the stands.
  const land=plan.rooftop?null:plan.sea?'#b9a98c':spec.id===9?'#3c4048':spec.cold?'#dfe8f0':plan.city?'#454b56':plan.mountains?'#55784a':'#4c7440';
  if(land){const z0=plan.sea?-reach-1:-260;sky.quad([-260,-.09,W+260],[L+260,-.09,W+260],[L+260,-.09,z0],[-260,-.09,z0],land,spec.cold||plan.sea||plan.city||spec.id===9?CONCRETE:HEDGE);
    if(plan.sea){sky.quad([-260,-1.4,z0],[L+260,-1.4,z0],[L+260,-.09,z0],[-260,-.09,z0],'#8f7f66',CONCRETE)}}
  if(plan.sea)water(scene,spec,light,cx,-reach-1-150,900,302,-.9);
  if(plan.river){water(scene,spec,light,cx,-reach-12,520,17,-.06);for(let k=0;k<7;k++){const x=cx+24+k*2.6;sky.box(x,1.6+1.5*sin((k+.5)/7*PI),-reach-12,2.7,.5,3.4,'#a9a294',CONCRETE)}for(const s of[-1,1])for(let k=0;k<8;k++)sky.tube([cx+23+k*2.6,1.9+1.5*sin(k/7*PI),-reach-12+s*1.6],[cx+23+k*2.6,2.9+1.5*sin(k/7*PI),-reach-12+s*1.6],.05,white,3)}
  if(plan.rooftop){
    const b=reach+5;sky.quad([-b,-.09,W+b],[L+b,-.09,W+b],[L+b,-.09,-b],[-b,-.09,-b],'#4a4f60',CONCRETE);for(const [x,z,w,d] of [[cx,-b,L+2*b,.5],[-b,cy,.5,W+2*b],[L+b,cy,.5,W+2*b]]){sky.box(x,.55,z,w,1.3,d,'#6a7085',CONCRETE);sky.box(x,1.26,z,w,.12,d+.1,'#ff81be',PLAIN,night?2.4:.2)}
    for(let k=0;k<7;k++)sky.box(-b+6+k*17+rand()*4,1.2,-b+3,3.2,2.4,2.2,'#7c8496',CLAD)
  }
  const R=horizon(sky,trees,lamps,plan,spec,P,reach,low);
  // Boards. The far run leaves room for the tunnel.
  const runs=[],bz=-GZ+.62,be=GX-1.0,open=2.75;
  if(plan.plan!=='yard'){runs.push([-GX+2.2,bz,cx-open,bz],[cx+open,bz,L+GX-2.2,bz],[L+be,-3.0,L+be,W+3.0],[-be,W+3.0,-be,-3.0]);}
  if(plan.plan==='bowl'&&plan.tiers.length>1&&!low){const t=plan.tiers[1];runs.push([plan.R-GX+1,-GZ-t.back+.20,L+GX-plan.R-1,-GZ-t.back+.20,t.base-1.22,.80])}
  const ads=boards(scene,runs,spec,kits,low);let nearAds=null;if(!small){nearAds=boards(scene,[[L+2,W+3.5,-2,W+3.5]],spec,kits,true,ads.uniforms.map.value);nearAds.mesh.material.uniforms=nearAds.uniforms}ads.uniforms.fogColor.value.copy(col(light.fog));
  // Tunnel with a canopy.
  const tz=-GZ;
  if(!['park','yard','cage'].includes(plan.plan)||spec.own){
    A.box(cx,1.35,tz+.08,5.0,2.7,.10,'#05070b');A.quad([cx-1.95,.05,tz+.14],[cx+1.95,.05,tz+.14],[cx+1.95,2.5,tz+.14],[cx-1.95,2.5,tz+.14],'#0d0f14',PLAIN,.3,{top:'#40372a'});for(const q of[-.9,.9])A.box(cx+q,2.34,tz+.18,.9,.07,.06,'#fff0d0',PLAIN,2.5);
    for(const s of[-1,1]){A.box(cx+s*2.55,1.42,tz+.75,.16,2.84,1.6,spec.seats);A.box(cx+s*2.45,1.42,tz+1.56,.09,2.84,.06,spec.accent,PLAIN,night?1.6:0);for(let k=0;k<4;k++)A.box(cx+s*2.46,1.3,tz+.2+k*.38,.03,2.5,.10,white)}
    A.quad([cx-2.8,2.80,tz+1.75],[cx+2.8,2.80,tz+1.75],[cx+2.8,3.12,tz-.1],[cx-2.8,3.12,tz-.1],spec.seats);A.box(cx,2.86,tz+1.72,5.6,.42,.10,spec.accent);A.quad([cx-1.7,.02,tz+3.6],[cx+1.7,.02,tz+3.6],[cx+1.7,.02,tz+.1],[cx-1.7,.02,tz+.1],tint(spec.seats,.8))
  }
  // Dugouts: a curved shell in team colours with seven padded seats.
  const dug=clamp(L*.16,7.2,11),benches=plan.plan==='cage'?0:1;
  if(benches)for(const s of[-1,1]){
    const k=kits[s<0?0:1],x=cx+s*dug,z=tz+.95,w=6.6,arc=[[-.18,.10],[-.24,1.35],[-.10,1.95],[.35,2.26],[.98,2.30]];
    for(let i=1;i<arc.length;i++){const [a0,y0]=arc[i-1],[a1,y1]=arc[i];A.quad([x-w/2,y0,z+a0],[x+w/2,y0,z+a0],[x+w/2,y1,z+a1],[x-w/2,y1,z+a1],i<2?'#26303c':i<3?'#9fb7c6':k.primary,i===2?GLASS:PLAIN)}
    A.box(x,2.28,z+1.0,w+.1,.12,.08,k.secondary);
    for(const q of[-1,1]){for(let i=1;i<arc.length;i++){const [a0,y0]=arc[i-1],[a1,y1]=arc[i];A.quad([x+q*w/2,y0,z+a0],[x+q*w/2,y0,z+.62],[x+q*w/2,y1,z+(i===4?.98:.62)],[x+q*w/2,y1,z+a1],'#b9ccd8',PLAIN)}A.tube([x+q*w/2,0,z+.62],[x+q*w/2,2.26,z+.95],.035,'#dfe5ea',5)}
    A.box(x,.10,z+.45,w,.12,1.5,'#3a424c',CONCRETE);
    for(let j=0;j<7;j++){const sx=x+(j-3)*.88;A.box(sx,.56,z+.28,.56,.12,.52,'#1b222c');A.box(sx,.96,z+.02,.56,.78,.12,k.primary);A.box(sx,1.22,z+.09,.50,.16,.03,k.secondary);
      if(j!==2+(s>0?1:0))cast.add((j*3+(s>0?1:0))%3,sx,.12,z+.40,0,j%3===1?'#f0852c':k.primary,j%2?'#1a2330':k.shorts||'#1a2330',[['sit0','sit1','sitfold','sit0','sit4','sit1','sitfold'][j],['sit1','sit0','sitfold','sit4','sit0','sit1','sit0'][j],'up0','up1'],s<0?0:1,1,.7)}
    cast.add(s<0?0:1,x-s*(w/2+1.1),0,tz+2.75,.15*s,'#1b2433','#1b2433',s<0?['folded','folded','up1','fist']:['hips','point','up1','clap1'],s<0?0:1,1.02,.5);
    A.box(x+s*(w/2+.75),.26,z+.6,.62,.42,.42,'#e8533f');A.box(x+s*(w/2+.75),.50,z+.6,.66,.08,.46,white);for(let j=0;j<5;j++)A.cone(x+s*(w/2+1.5)+(j%3)*.13,.0,.24,z+.55+Math.floor(j/3)*.14,.045,.03,j%2?'#5ec8f2':'#f6f6f6',6)
  }
  // Ball kids, photographers and stewards.
  const kid='#28c3a8';
  for(const [x,z,f] of [[-2.7,cy-7.6,PI/2],[-2.7,cy+7.8,PI/2],[L+2.7,cy-7.8,-PI/2],[L+2.7,cy+7.6,-PI/2],[cx-L*.34,tz+1.9,0],[cx+L*.34,tz+1.9,0]]){cast.add(3,x,0,z,f,kid,'#1c2836',['behind','idle','clap0','up0'],0,1,.6);A.ball(x+.32*cos(f)+.1,.11,z+.3,.11,.11,.11,white,8,6)}
  if(plan.plan!=='yard'&&plan.plan!=='cage')for(const s of[-1,1])for(let k=0;k<(low?2:4);k++){const x=s<0?-be+.85:L+be-.85,z=cy+(k<2?-1:1)*(5.6+k%2*1.25+(k%2)*.3);cast.add((k+(s>0?1:0))%3,x,0,z,-s*PI/2,['#e6573d','#2f6f92','#d8dde2'][k%3],'#22282f',['kneel','kneel','kneel','kneel'],0,1,.4);
    const cxp=x-s*.42;A.box(cxp,1.02,z,.17,.13,.15,'#15181d');A.tube([cxp-s*.06,1.02,z],[cxp-s*.38,1.0,z],.062,'#1b1f26',8);A.tube([cxp-s*.36,1.0,z],[cxp-s*.40,1.0,z],.074,'#e4e8ea',8)}
  if(!small&&!low)for(const x of [cx-L*.24,cx+L*.24,cx-L*.44,cx+L*.44])cast.add(1,x,0,tz+.32,PI,'#d8f23c','#20262e',['behind','behind','behind','behind'],0,1.02,.3);
  // Corner flags.
  for(const x of[0,L])for(const z of[0,W]){A.tube([x,0,z],[x,1.55,z],.018,'#fff3c4',6);cloth.add(x,1.54,z,.46,.34,2,x?-.4:PI+.4)}
  // Team flags on the back of the far side, and flags waved in the ends.
  if(main){
    const top=main.topY,y=plan.roof?0:top+3.4,z=-GZ-main.backD+.2;
    if(!plan.roof&&!plan.far?.roof&&!plan.hall)for(let k=0,n=max(3,Math.round(L*.6/9));k<=n;k++){const x=cx+(k/n-.5)*(plan.plan==='four'?L*.9:L*.5);A.tube([x,top,z],[x,top+3.5,z],.04,steel,5);cloth.add(x,top+3.45,z,1.9,1.15,k%2?spec.own?0:7:0,-.2)}
    const n=low?8:22;for(let k=0;k<n;k++){const e=k%2,side=k%4<2?(e?1:3):0;let x,z2,r=1+k%5,t=(plan.tiers||[plan.ends?.tiers?.[0]||plan.far.tiers[0]])[0],fy=t.base+min(r,t.rows-1)*t.rise+1.7,d=t.back+min(r,t.rows-1)*t.tread;
      if(side===0){x=e?ramp(L*.74,L,rand()):ramp(0,L*.6,rand());z2=-GZ-d;if(plan.plan!=='bowl'&&plan.plan!=='four')x=cx+(rand()-.5)*L*.4}else{if(!plan.ends&&plan.plan!=='bowl')continue;x=side===1?L+GX+d:-GX-d;z2=ramp(3,W-3,rand())}
      A.tube([x,fy-.8,z2],[x,fy+1.15,z2],.02,'#dfe5e9',4);cloth.add(x,fy+1.12,z2,1.25,.82,e?1:k%3?0:3,side===0?.1:side===1?PI/2:-PI/2,0,1)}
    // Cloth banners along the front wall, above the boards.
    if(small===false||plan.plan==='four'){const f=plan.tiers?.[0]||plan.far.tiers[0];for(const [x,c] of [[cx-L*.31,4],[cx+L*.31,6]])cloth.add(x-1.5,f.base+.62,-GZ+.07,3.0,.62,c,0,1);for(const [x,z2,c,dir] of [[-GX+.07,cy+9,5,-PI/2],[L+GX-.07,cy-9,6,PI/2]])cloth.add(x,f.base+.62,z2,3.0,.62,c,dir,1)}
  }
  // Floodlight masts.
  if(plan.pylons){
    const h=plan.plan==='cage'?9:17+(L-60)*.12,ox=small?reach*.38+GX:reach*.5+GX;
    for(const sx of[-1,1])for(const sz of[-1,1]){
      const x=sx<0?-ox:L+ox,z=sz<0?-GZ-(plan.plan==='cage'?1.5:5.5):W+GN+7,q=sz>0?sky:sky,y=h;for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]])q.tube([x+a*.62,0,z+b*.62],[x+a*.26,y,z+b*.26],.07,'#aab4bd',4);
      for(let k=0;k<6;k++){const y0=y*k/6,y1=y*(k+1)/6,w0=.62-.36*k/6,w1=.62-.36*(k+1)/6;for(const [a,b,c,d] of [[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])q.tube([x+a*w0,y0,z+b*w0],[x+c*w1,y1,z+d*w1],.03,'#98a3ad',3)}
      const an=Math.atan2(cx-x,cy-z);q.at(x,z,an);q.box(0,y+.9,.2,4.4,2.5,.25,'#59636f');for(let i=0;i<6;i++)for(let j=0;j<3;j++)q.quad([-1.95+i*.70,y-.05+j*.72,.36],[-1.95+i*.70+.56,y-.05+j*.72,.36],[-1.95+i*.70+.56,y+.52+j*.72,.36],[-1.95+i*.70,y+.52+j*.72,.36],'#f3f7ff',PLAIN,night?10:.6);q.at(0,0,0);
      if(night||light.kind==='dusk'||light.kind==='grey')for(let k=-1;k<=1;k++)lamps.push([x+cos(an)*k*1.3+sin(an)*.6,y+.9,z-sin(an)*k*1.3+cos(an)*.6,night?13:5,'#e0ebff',night?.55:.28])
    }
  }
  // Place props.
  if(plan.bank)for(const s of[-1,1]){
    const x0=s<0?-GX-.6:L+GX+.6,c='#4c7f3c';far.quad([x0,0,s<0?-3:W+3],[x0,0,s<0?W+3:-3],[x0+s*11,3.4,s<0?W+3:-3],[x0+s*11,3.4,s<0?-3:W+3],c,HEDGE);far.quad([x0+s*11,3.4,-3],[x0+s*11,3.4,W+3],[x0+s*16,0,W+3],[x0+s*16,0,-3],c,HEDGE);
    for(let k=0;k<(low?50:130);k++){const t=.10+.85*rand(),z=rand()*W;sit(s<0?'left':'right',x0+s*11*t,3.4*t-.33,z,-s*PI/2,1,s<0?0:1);if(k%6===0)far.box(x0+s*11*t+s*.2,3.4*t+.05,z,1.3,.04,1.5,['#d9553f','#3f7fc0','#f0c24a','#f4efe2'][k/6%4|0])}
  }
  if(plan.fence){for(const [x0,z0,x1,z1] of [[-7.5,-GZ-4.4,L+7.5,-GZ-4.4],[-7.5,W+9,-7.5,-GZ-4.4],[L+7.5,-GZ-4.4,L+7.5,W+9]]){far.quad([x0,0,z0],[x1,0,z1],[x1,2.3,z1],[x0,2.3,z0],'#b07a4a',WOOD);const n=Math.round(hypot(x1-x0,z1-z0)/2.4);for(let k=0;k<=n;k++)far.box(ramp(x0,x1,k/n),1.25,ramp(z0,z1,k/n),.18,2.5,.18,'#8a5a34',WOOD)}
    for(let k=0;k<(low?14:34);k++){const s=k%2?1:-1,x=s<0?-5.6-rand():L+5.6+rand(),z=3+rand()*(W-6);sit(s<0?'left':'right',x,.02,z,-s*PI/2,1,s<0?0:1);far.box(x+s*.12,.42,z,.62,.06,.62,['#f4efe2','#3f7fc0','#e8693f'][k%3]);far.box(x+s*.42,.76,z,.05,.66,.62,['#f4efe2','#3f7fc0','#e8693f'][k%3])}
    A.box(cx+L*.40,.95,-GZ-1.6,1.5,.1,.9,'#c98d55',WOOD);A.box(cx+L*.40,.5,-GZ-1.6,1.2,.9,.7,'#3a3f45');A.ball(cx+L*.40,1.25,-GZ-1.6,.4,.3,.4,'#2a2d32',10,6)}
  if(plan.strings||plan.bunting){
    const pts=[];for(let k=0;k<=8;k++)pts.push([ramp(-6,L+6,k/8),-GZ-(plan.strings?3.9:2.4)-(plan.bunting?1.6:0)]);
    pts.forEach(([x,z],k)=>{far.tube([x,0,z],[x,4.9,z],.06,plan.strings?'#6d4a2c':white,5);if(k){const [a,b]=pts[k-1];let px=a,py=4.8,pz=b;for(let j=1;j<=8;j++){const t=j/8,y=4.8-1.1*sin(t*PI),qx=ramp(a,x,t),qz=ramp(b,z,t);far.tube([px,py,pz],[qx,y,qz],.012,'#2b2b2b',3);
      if(plan.strings||night||spec.mood===2){far.ball(qx,y-.09,qz,.06,.08,.06,'#ffe2a3',6,4);lamps.push([qx,y-.09,qz,.85,'#ffc870',.75])}else if(j<8)far.tri([qx-.2,y,qz],[qx+.2,y,qz],[qx,y-.42,qz],[kits[0].primary,'#fff8e8',spec.accent][j%3]);px=qx;py=y;pz=qz}}})
  }
  if(plan.parasols)for(let k=0;k<(low?6:14);k++){const x=(k/13)*(L+16)-8,z=-GZ-main.backD-2.6-rand()*1.6,c=['#e9583d','#f6c544','#2fa3a8','#ffffff'][k%4];far.tube([x,0,z],[x,2.5,z],.04,white,4);far.cone(x,2.25,2.85,z,1.45,.03,c,10);far.box(x+1.4,.4,z+.3,.7,.12,1.9,'#f2ead6',WOOD)}
  if(plan.clock){const x=cx,y=main.roofY+.9,z=-GZ-1.6;far.box(x,y+.8,z,2.4,2.2,1.6,'#f7f1dd',WOOD);far.quad([x-1.5,y+1.9,z+1.1],[x+1.5,y+1.9,z+1.1],[x,y+3.2,z],[x,y+3.2,z],'#2f6b57',CLAD);far.quad([x+1.5,y+1.9,z-1.1],[x-1.5,y+1.9,z-1.1],[x,y+3.2,z],[x,y+3.2,z],'#2f6b57',CLAD);far.tube([x,y+.9,z+.80],[x,y+.9,z+.86],.72,'#ffffff',20);far.quad([x-.62,y+.28,z+.87],[x+.62,y+.28,z+.87],[x+.62,y+1.52,z+.87],[x-.62,y+1.52,z+.87],'#fffdf4');far.box(x,y+1.12,z+.89,.06,.5,.02,'#1c2430');far.box(x+.16,y+.9,z+.89,.36,.06,.02,'#1c2430')}
  if(plan.cage){
    const link=paint(64,64,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#cfd6dc';g.lineWidth=4;for(const q of[-64,0,64]){g.beginPath();g.moveTo(q,0);g.lineTo(q+64,64);g.moveTo(q+64,0);g.lineTo(q,64);g.stroke()}},true);link.anisotropy=8;
    const cm=lit({map:link,transparent:true,depthWrite:false,side:double},2.1),fence=(x0,z0,x1,z1,h)=>{const len=hypot(x1-x0,z1-z0),g=new T.PlaneGeometry(len,h),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*len/.16,u.getY(i)*h/.16);const m=mesh(scene,g,cm,(x0+x1)/2,h/2,(z0+z1)/2);m.rotation.y=-Math.atan2(z1-z0,x1-x0);m.renderOrder=4;const n=Math.round(len/3.2);for(let k=0;k<=n;k++)far.tube([ramp(x0,x1,k/n),0,ramp(z0,z1,k/n)],[ramp(x0,x1,k/n),h,ramp(z0,z1,k/n)],.05,'#7d8894',5);far.tube([x0,h,z0],[x1,h,z1],.04,'#7d8894',5);far.tube([x0,1.4,z0],[x1,1.4,z1],.03,'#7d8894',4)};
    fence(-4.6,-GZ-.5,L+4.6,-GZ-.5,4.4);fence(-4.6,W+3.4,-4.6,-GZ-.5,5.2);fence(L+4.6,-GZ-.5,L+4.6,W+3.4,5.2);
    // Murals on the walls behind.
    const mural=paint(1024,256,(g,w,h)=>{fill(g,'#262b36',0,0,w,h);const c=['#ff7a3c','#28c7b7','#ffd23f','#e6447d','#4d7dff'];for(let i=0;i<26;i++){g.globalAlpha=.85;g.fillStyle=c[i%5];g.beginPath();const x=i*42;g.moveTo(x-60,256);g.bezierCurveTo(x-20,40+(i*53)%120,x+70,220-(i*37)%140,x+90,(i*61)%90);g.lineTo(x+140,256);g.fill()}g.globalAlpha=1;g.font="italic 900 190px 'Barlow Condensed',Arial";g.textAlign='center';g.textBaseline='middle';g.lineWidth=16;g.strokeStyle='#12161f';g.strokeText('STREET KINGS',512,136,930);g.fillStyle='#fff6e0';g.fillText('STREET KINGS',512,136,930)});
    const mm=lit({map:mural},night?2.6:2.1);far.box(cx,3.4,-GZ-9,L*.86,6.8,.5,'#8d5a48',BRICK);panel(scene,mm,L*.74,5.4,cx,3.2,-GZ-8.7)
    for(const s of[-1,1]){const x=s<0?-9.5:L+9.5;far.box(x,3.6,cy,.5,7.2,W+12,'#7c5346',BRICK);const m=panel(scene,mm,W*.7,4.4,x-s*.3,3,cy,0,-s*PI/2)}
  }
  if(plan.snowbanks||spec.snow)for(let k=0;k<(low?20:56);k++){const s=k%4,t=rand(),x=s<2?ramp(-3,L+3,t):s===2?-GX+1.6+rand()*.5:L+GX-1.6-rand()*.5,z=s<2?(k%2?tz+1.0+rand()*.4:W+3.0):ramp(-2,W+2,t);if(abs(x-cx)<dug+4.6&&z<0)continue;A.ball(x,-.05,z,.8+rand()*1.1,.22+rand()*.26,.45+rand()*.4,'#e9f1f8',7,4)}
  if(plan.hall){
    // Barrel roof with arched trusses, banners and rows of lamps.
    const H=main.topY+3.0,X=main.backD+GX+1.5,Z=main.backD+GZ+1.5,n=low?8:14,arc=(t)=>[H+8.5*sin(t*PI),ramp(-Z,W+Z,t)];
    const cols=Math.round((L+2*X)/(low?16:9));
    for(let i=0;i<=cols;i++){const x=ramp(-X,L+X,i/cols);for(let j=0;j<n;j++){const [y0,z0]=arc(j/n),[y1,z1]=arc((j+1)/n);far.tube([x,y0,z0],[x,y1,z1],.14,'#8e9bab',4);far.tube([x,y0-1.2,z0],[x,y1-1.2,z1],.09,'#8e9bab',4);far.tube([x,y0,z0],[x,y1-1.2,z1],.05,'#8e9bab',3);
      if(i<cols)far.quad([x,y0+.2,z0],[x+(L+2*X)/cols,y0+.2,z0],[x+(L+2*X)/cols,y1+.2,z1],[x,y1+.2,z1],'#54688c',SHEET,.16)}}
    for(const [x,s] of[[-X,1],[L+X,-1]])for(let j=0;j<n;j++){const [y0,z0]=arc(j/n),[y1,z1]=arc((j+1)/n);far.quad([x,0,z0],[x,0,z1],[x,y1,z1],[x,y0,z0],'#5a6d92',CLAD)}
    for(let k=0;k<4;k++){const z=ramp(-1,W+1,(k+.5)/4),t=(z+Z)/(W+2*Z),y=H+8.5*sin(t*PI)-1.9;for(let i=0,m=Math.round((L+8)/6);i<m;i++){const x=ramp(-4,L+4,(i+.5)/m);far.box(x,y,z,2.6,.12,.55,'#f4f8ff',PLAIN,8);lamps.push([x,y-.2,z,5.2,'#eaf2ff',.26])}}
    for(let k=0;k<8;k++){const x=ramp(3,L-3,k/7);cloth.add(x-.65,H+3.6,-GZ-main.backD*.62,1.3,2.5,k%2?7:0,0,1)}
  }
  // Big screens show the score and the live clock.
  let board=null,scoreKey='';
  if(spec.screen){
    const banner=paint(1024,448,(g,w,h)=>fill(g,'#0a1428',0,0,w,h)),mat=basic({map:banner,color:night?0xd9d9d9:0xffffff}),spots=[],sw=plan.plan==='bowl'?8.6:6.4,sh=sw*.4375;
    if(plan.plan==='bowl'&&(plan.roof||plan.hall)){const y=plan.hall?main.topY+2.2:main.roofY+(main.rRise||0)-sh/2-1.0,d=plan.hall?main.backD-1.4:max(.5,main.rFront+1.3);spots.push([-GX-d,y,cy,PI/2],[L+GX+d,y,cy,-PI/2])}
    else spots.push([L+GX+1.5,5.7,-GZ-2.2,-.62],[-GX-1.5,5.7,-GZ-2.2,.62]);
    for(const [x,y,z,a] of spots){const m=panel(scene,mat,sw,sh,x,y,z,.07,a);far.at(x,z,a);far.box(0,y,-.22,sw+.4,sh+.4,.36,'#171c25');if(plan.plan!=='bowl')for(const s of[-1,1])far.tube([s*sw*.36,0,-.3],[s*sw*.36,y-sh/2,-.3],.14,'#8b96a1',6);else for(const s of[-1,1])far.tube([s*sw*.36,y+sh/2,-.3],[s*sw*.36,y+sh/2+2.4,-.5],.05,'#8b96a1',4);far.at(0,0,0)}
    board=(m,photo)=>{
      const t=max(0,Math.floor(m.time||0)),home=m.score?.[0]||0,away=m.score?.[1]||0,goal=m.phase==='goal',key=[t,home,away,m.phase,photo].join('/');if(key===scoreKey)return;scoreKey=key;
      const g=banner.image.getContext('2d'),F="'Barlow Condensed',Arial",s=g.createLinearGradient(0,0,0,448);s.addColorStop(0,'#0c1c3c');s.addColorStop(1,'#060d1d');fill(g,s,0,0,1024,448);
      for(const [i,x] of[[0,0],[1,984]])fill(g,kits[i].primary,x,0,40,448);
      if(photo){for(let i=0;i<12;i++)text(g,'★',70+i*80,224,'bold 90px Arial',i%2?'#ffcd45':'#ffffff');banner.needsUpdate=true;return}
      text(g,goal?'GOAL!':spec.label,512,70,'italic 900 '+(goal?120:74)+'px '+F,goal?'#d9ff4f':'#ffffff','center',880);text(g,home+' – '+away,512,232,'900 220px '+F,'#ffffff','center',600);
      text(g,'HOME',160,238,'900 64px '+F,'#cfdcf0');text(g,'AWAY',864,238,'900 64px '+F,'#cfdcf0');text(g,Math.floor(t/60)+':'+String(t%60).padStart(2,'0'),512,388,'800 86px '+F,'#ccff36');if(kits[0].logo?.width)g.drawImage(kits[0].logo,110,76,100,110);banner.needsUpdate=true
    }
  }
  if(spec.own)for(let j=0;j<min(8,spec.cups);j++){const x=cx-1.86+j*.53;A.cone(x,3.14,3.22,tz+1.3,.12,.09,'#ffd14a',10);A.cone(x,3.22,3.36,tz+1.3,.03,.03,'#ffd14a',8);A.cone(x,3.36,3.62,tz+1.3,.07,.17,'#ffd14a',12)}
  // Upload. One material for all architecture.
  const tex=archTexture(),mat=archMaterial(tex,night?1:spec.mood===2?.45:.05);const M={};M.far=far.add(scene,mat);M.near=near.add(scene,mat);M.props=props.add(scene,mat);M.sky=sky.add(scene,mat);const house=ads.housing.add(scene,mat);
  if(M.props&&shadow){M.props.castShadow=true;M.props.receiveShadow=true}if(M.far)M.far.name='stands';
  forest(arena,scene,trees,light,low);
  crowd.build(arena,scene,spec,kits,light,P,plan.plan==='yard'?.8:spec.own?.62+spec.level*.07:.95,low);cast.build(arena,scene,light,shadow);front.u=cast.u;front.build(arena,scene,light,false);cloth.build(scene,kits,spec,light);
  const nearLamps=lamps.filter(l=>l[6]===2),glow=glows(scene,lamps.filter(l=>l[6]!==2),night||light.kind==='dusk'),glowNear=glows(scene,nearLamps,night);
  let sparks=null;
  if(night&&!low&&crowd.count>800){
    // Phone and camera flashes.
    const s=Object.values(crowd.seats).flatMap(a=>{const o=[];for(let i=0;i<70;i++){const k=Math.floor(rand()*a.length/6)*6;o.push([a[k],a[k+1]+1.15,a[k+2]])}return o}),g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(s.flat(),3));
    sparks=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,uniforms:{t:clock,rate:{value:.006},h:{value:800}},vertexShader:`uniform float t,rate,h;varying float a;${noiseGLSL}void main(){float k=floor(t*9.+position.x*3.);float r=h21(vec2(k*.317,position.z*7.1+position.x));a=step(1.-rate,r);vec4 q=viewMatrix*vec4(position,1.);gl_Position=a>.5?projectionMatrix*q:vec4(2.,2.,2.,1.);gl_PointSize=min(90.,1.1*h*projectionMatrix[1][1]/max(1.,-q.z));}`,fragmentShader:'varying float a;void main(){float r=length(gl_PointCoord*2.-1.);gl_FragColor=vec4(vec3(.9,.95,1.)*(pow(max(0.,1.-r),4.)+.6*pow(max(0.,1.-r*3.),2.)),1.);}'}));
    sparks.frustumCulled=false;sparks.renderOrder=8;scene.add(sparks)
  }
  const kaboom=confetti(scene,kits,low),nearHouse=nearAds?.housing.add(scene,mat),nearGroup=[M.near,crowd.meshes.near,glowNear,nearAds?.mesh,nearHouse].filter(Boolean),border=W+GN-1.0;let goalGlow=0;
  return {plan,crowd,cast,reach,main,tex,meshes:M,GX,GZ,GN,confetti:kaboom,
    showNear(on){for(const m of nearGroup)m.visible=on&&(m!==crowd.meshes.near||crowd.ready)},border,
    resize(h){for(const g of[glow,glowNear])if(g)g.material.uniforms.h.value=h*.5;if(sparks)sparks.material.uniforms.h.value=h*.5},
    update(m,dt,photo){
      board?.(m,photo);crowd.update(m,dt,P);const s=crowd.state,goal=m.phase==='goal';goalGlow=clamp(goalGlow+(goal?dt*3:-dt*1.2),0,1);ads.uniforms.goal.value=goal?1:0;if(nearAds)nearAds.uniforms.goal.value=goal?1:0;
      cast.u.hype.value.set(s.hype[0],s.hype[1]);if(cloth.u2){cloth.u2.wind.value=clamp(.45+hypot(m.wind?.x||0,m.wind?.y||0)*.12,.3,1);cloth.u2.cheer.value=max(...s.hype)}if(sparks)sparks.material.uniforms.rate.value=goal?.06:.004+.012*max(...s.hype)
    },
    dispose(){tex.dispose();cast.dispose();front.dispose()}}
}
// ---- Officials --------------------------------------------------------------------------------------------
function officials(scene,kits,quality,P){
  const states=[];
  function create(j){
    // Pick a shirt that neither team wears.
    const near=c=>{const q=col(c);return min(...kits.slice(0,2).map(k=>{const p=col(k.primary);return abs(p.r-q.r)+abs(p.g-q.g)+abs(p.b-q.b)}))},shirt=['#f2d021','#20242c','#e8573d','#35c0b0'].sort((a,b)=>near(b)-near(a))[0];
    const uniform={primary:shirt,secondary:'#25242c',shorts:'#18212c',socks:'#171e28',pattern:'solid'};
    const p={id:900+j,x:[P.cx-7,P.cx*.6,P.cx*1.4][j],y:[P.cy+6,-.84,P.W+.84][j],vx:0,vy:0,name:'',role:'OFF',num:0,hairStyle:j===0?'fade':'buzz',hair:'#241916',skin:['#936141','#e2a471','#bd8953'][j],boots:'#222533',angle:0};
    const rig=athlete(scene,p,uniform,quality==='high'?'auto':quality);let flag;
    if(j){const g=new Batch();g.strut(0,0,0,0,-.53,0,.012,'#151d27');g.box(.104,-.389,0,.29,.275,.014,'#ff6a1c');g.box(.164,-.326,.012,.14,.14,.014,'#ffef5b');flag=g.add(scene,lit({vertexColors:true},2.1));flag.castShadow=true}
    return {p,rig,flag}
  }
  const tmp=V();
  const run=function(m,t,dt,visible,shadow,each){
    for(let j=0;j<3;j++){
      if(!visible&&!states[j])continue;
      if(!states[j])states[j]=create(j);
      const {p,rig,flag}=states[j];rig.object.visible=visible;if(flag)flag.visible=visible;
      if(!visible)continue;
      const b=m.ball||{x:P.cx,y:P.cy};
      const tx0=j===0?clamp(b.x*.64+P.L*.09,6,P.L-6):j===1?clamp(b.x-4,0,P.cx):clamp(b.x+4,P.cx,P.L),ty0=j===0?clamp(P.cy+5+(b.y-P.cy)*.72,5,P.W-4):p.y;
      let tx=tx0,ty=ty0;
      if(!j)for(const q of m.players||[])if(!q.out&&hypot(p.x-q.x,p.y-q.y)<2.6){tx+=p.x-q.x;ty+=p.y-q.y}
      const dist=max(1,hypot(tx-p.x,ty-p.y));
      p.vx=(tx-p.x)*min(2.25,5.5/dist);p.vy=(ty-p.y)*min(2.25,5.5/dist);
      p.x+=p.vx*dt;p.y+=p.vy*dt;p.angle=Math.atan2(b.y-p.y,b.x-p.x);
      p.calling=m.phase==='restart'?.76:0;
      each?.(rig,p);pose(rig,p,dt,t,false,m);shadow.player(rig,p);
      if(flag){tmp.setFromMatrixPosition(rig.sides[1].hand.matrixWorld);flag.position.copy(tmp);flag.rotation.z=m.phase==='restart'?2.75:.38+.37*sin(t*8)}
    }
  };
  run.rigs=()=>states.filter(Boolean).map(s=>s.rig);return run
}
function selector(scene){
  const map=paint(256,256,(g)=>{
    const arc=(radius,color,width,a=0,b=TAU)=>{g.beginPath();g.arc(128,128,radius,a,b);g.lineWidth=width;g.strokeStyle=color;g.stroke()};
    const s=g.createRadialGradient(128,128,40,128,128,112);s.addColorStop(0,'#c2ff3600');s.addColorStop(1,'#c2ff3640');g.fillStyle=s;g.beginPath();g.arc(128,128,108,0,TAU);g.fill();
    arc(110,'#0b332d8c',20);arc(110,'#ccff34',12);arc(101,'#ffffffa0',3)
  });
  const ring=panel(scene,basic({map,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),1.62,1.62,0,.016,0,-PI/2);ring.renderOrder=-3;
  const badge=paint(128,108,(g)=>{path(g,'#0c2a22',[4,4,124,4,64,104]);path(g,'#ccff39',[16,11,112,11,64,91]);path(g,'#f0ffa8',[16,11,112,11,101,28,27,28])});
  const arrow=new T.Sprite(new T.SpriteMaterial({map:badge,transparent:true,depthWrite:false,depthTest:false,toneMapped:false}));
  arrow.renderOrder=12;scene.add(arrow);
  return (p,t,px=.02)=>{
    ring.visible=arrow.visible=!!p;if(!p)return;
    // The pointer keeps one size on the screen. px: metres per CSS pixel at the player.
    const s=clamp(px*24,.36,1.2);ring.position.set(p.x,.016,p.y);ring.scale.setScalar(clamp(px*28,1,1.5));
    arrow.scale.set(s,s*.84,1);arrow.position.set(p.x,2.18+s*.42+(p.jump||0)+.05*sin(t*5),p.y)
  }
}
// Constructed only for a championship. The gold bowl, handles, plinth,
// ribbons and team platform are ordinary depth-tested stadium geometry.
function trophyScene(scene,k){
  const root=new T.Group(),mount=new T.Group(),cup=new T.Group();
  scene.add(root);root.add(mount);mount.add(cup);mount.matrixAutoUpdate=false;
  const metal=new Batch(),base=new Batch(),set=new Batch();
  const gold='#ffcd45',light='#fff3ac',bronze='#965327',navy='#15264a';
  // Hollow turned bowl with fluting and a polished rolled lip.
  const sections=[[-.126,.091,.47],[-.117,.094,1],[-.105,.087,.81],[-.092,.036,.61],[-.081,.028,1],
    [-.069,.045,1],[-.054,.042,.59],[-.046,.039,.78],[-.029,.044,1],[-.015,.091,.69],
    [.012,.125,.89],[.063,.15,1],[.126,.155,.97],[.165,.159,1],[.172,.17,.59],[.184,.173,1.4],
    [.189,.165,1.18],[.184,.152,.88],[.122,.144,.41],[.035,.112,.36],[.003,.073,.7],[-.003,.001,.41]];
  const n=48,tint=col(gold);
  sections.forEach(([y,r,shade],j)=>{
    for(let i=0;i<n;i++){
      const a=i*TAU/n;
      const radius=r+(j>=9&&j<=11?.0036*cos(12*a):0);
      const glint=.64+.19*cos(8*a+.14*j)+.37*pow(.5+.5*cos(5*a-.83),6);
      const hue=tint.clone().multiplyScalar(shade*glint);
      if(j===15||i===3||i===44)hue.lerp(col(light),.62);
      const v=metal.vert(radius*sin(a),y,radius*cos(a),hue);
      if(j){const prev=i?v-1:v+n-1;metal.indices.push(prev-n,v-n,v,prev-n,v,prev)}
    }
  });
  for(const s of [-1,1]){
    const arc=new T.CatmullRomCurve3([[.146,.124],[.207,.153],[.243,.128],[.231,.085],[.193,0],[.129,-.019],[.093,-.014]].map(([x,y])=>V(x*s,y,0)));
    const samples=arc.getPoints(24);
    for(let j=1;j<samples.length;j++){
      const a=samples[j-1],b=samples[j];
      metal.strut(a.x,a.y,0,b.x,b.y,0,.014,j%7===0?light:gold,8)
    }
    metal.orb(s*.208,.148,0,.022,.022,.022,light,7)
  }
  for(const y of [.121,.131,.145])metal.form([[y,.157],[y+.004,.158]],y===.131?bronze:light,36);
  base.form([[-.184,.094],[-.179,.101],[-.131,.101],[-.122,.098]],navy,18);
  metal.form([[-.186,.101],[-.181,.105],[-.174,.105]],gold,18);
  metal.box(0,-.15,.101,.104,.031,.008,light);
  // Raised five-point star on a cobalt medallion.
  base.orb(0,.063,.15,.044,.044,.007,navy,14);
  for(let i=0;i<10;i++){
    const a=i*PI*.2,b=(i+1)*PI*.2,r=i%2?.017:.032,d=i%2?.032:.017;
    const v=metal.vert(0,.063,.16,col(light));metal.vert(sin(a)*r,.063+cos(a)*r,.16,col(gold));
    metal.vert(sin(b)*d,.063+cos(b)*d,.16,col(gold));metal.indices.push(v,v+2,v+1)
  }
  metal.add(cup,new T.MeshStandardMaterial({vertexColors:true,metalness:.92,roughness:.24,emissive:0x2a1602,envMapIntensity:1.7,side:double}));
  base.add(cup,new T.MeshStandardMaterial({vertexColors:true,roughness:.35}));
  const foil=new Batch(),tails=new Batch(),pieces=[];
  for(const s of [-1,1])for(const back of [0,1]){
    for(let j=0;j<15;j++){
      const t=j/14,x=s*(.215+.045*t+.031*sin(PI*t)),y=.156-t*(back?.341:.293),z=back?-.026:.018;
      const tone=col(back?k.secondary:k.primary).multiplyScalar(.79+.17*sin(t*16));
      const v=tails.vert(x-.018,y,z,tone);tails.vert(x+.018,y,z+.018*sin(t*9),tone);
      if(j)tails.indices.push(v-2,v-1,v+1,v-2,v+1,v)
    }
  }
  const fabric=tails.add(cup,lit({side:double,vertexColors:true},2.1)),cloth=fabric.geometry.attributes.position;
  const rand=seedRandom(28175),colors=[k.primary,k.secondary,offwhite,gold,'#ffbe2d','#fff2b9'];
  for(let j=0;j<184;j++){
    const x=(rand()-.5)*8.5,y=rand()*5.65,z=16.1+rand()*1.42;
    const i=foil.pos.length;foil.quad([x,y,z,x+.038,y,z,x+.038,y+.076,z,x,y+.076,z],col(colors[j%colors.length]));
    pieces.push({x,y,z,i,delay:rand()*.31,twist:rand()*TAU})
  }
  const glints=foil.add(root,basic({vertexColors:true,side:double})),bits=glints.geometry.attributes.position;
  glints.position.x=30;glints.frustumCulled=false;
  cloth.setUsage(T.DynamicDrawUsage);bits.setUsage(T.DynamicDrawUsage);
  set.box(0,.175,18.07,1,.37,1.21,navy);set.box(0,.36,18.07,1.01,.022,1.23,gold);
  set.box(0,.089,18.679,1,.054,.018,k.primary);
  const step=set.add(root,new T.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.25,envMapIntensity:.9}));step.receiveShadow=true;
  // Floor runner and flanking standards, shown in the saved photo too.
  const runner=new Batch();runner.box(0,.004,18.61,1,.012,3.58,navy);
  for(const z of [16.86,20.34])runner.box(0,.012,z,1,.012,.059,gold);
  const carpet=runner.add(root,new T.MeshStandardMaterial({vertexColors:true,roughness:.8})),banners=[];
  const clothArt=paint(256,512,(g,w,h)=>{
    fill(g,navy,0,0,w,h);fill(g,k.primary,8,0,240,497);
    path(g,k.secondary,[8,0,248,0,248,129,8,214]);
    path(g,navy,[8,328,128,381,248,328,248,497,8,497]);
    if(k.logo?.width)g.drawImage(k.logo,44,119,168,174);
    else text(g,'★',128,211,'bold 161px Arial',light);
    text(g,'★  ★  ★',128,420,'bold 47px Arial',gold);
    fill(g,gold,0,482,w,9)
  });
  for(const s of [-1,1])banners.push(panel(root,lit({map:clothArt,side:double},2.3),.91,2.84,30,1.43,17.24,0,-s*.22));
  return {root,mount,cup,update(stage){
    const {grip,q,raise,width,center}=stage;
    // The ceremony is staged round the captain, wherever this field puts him.
    const lead=stage.people.find(p=>p.leader&&!p.out);root.position.z=lead?lead.y-19:0;glints.position.x=center;
    root.visible=!!grip;if(!grip)return;
    // Grip matrix follows torso twists, player height, build and jump.
    mount.matrix.copy(grip.r.trunk.matrixWorld);mount.matrix.elements[14]-=root.position.z;mount.matrixWorldNeedsUpdate=true;
    cup.position.set(0,grip.y,grip.z);
    step.visible=stage.people.some(p=>!p.out&&p.row);
    step.scale.x=width;step.position.x=carpet.position.x=center;
    carpet.scale.x=width+.92;
    for(let i=0;i<2;i++)banners[i].position.x=center+(i?1:-1)*(.5*width+.41);
    for(let i=0;i<cloth.count;i++){
      const j=3*i,v=Math.floor((i%30)/2)/14;
      cloth.array[j]=tails.pos[j]+v*.038*sin(11*v+q*12);
      cloth.array[j+2]=tails.pos[j+2]+v*(.066*sin(12*v-q*15)-.12*sin(raise*PI))
    }
    cloth.needsUpdate=true;
    glints.visible=q>.33;
    for(const o of pieces){
      const k=max(0,q-.33-o.delay),a=k*19+o.twist;
      const x=o.x+.29*sin(a*.48),y=(o.y+5.65-k*6.94)%5.65,l=.023*cos(a),z=o.z;
      const p=o.i;
      for(let j=0;j<4;j++){
        bits.array[p+j*3]=x+(j===1||j===2?l:-l);
        bits.array[p+j*3+1]=y+(j>1?.039:-.039)+.011*sin(a+j*PI*.5);
        bits.array[p+j*3+2]=z+.1*cos(a*.68)
      }
    }
    bits.needsUpdate=true
  }}
}
Object.assign(SCG,{grounds,groundSpec,climate,skyLight,lit,linear,turf,goalNets,ballFrame,ballTrail,particles,weatherFX,contact,barriers,surroundings,officials,selector,trophyScene});
})();
