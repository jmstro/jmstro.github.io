import {paintedFace,paintEye,faceGeometry} from './faces.js'
/* Puddlekin. Sockets, pose system and fur painter for the Blender sculpts in models/pets.py */
import * as T from './three.module.min.js';
export const traits={
 body:['Pip','Bean','Dumpling','Noodle','Panda','Pocket','Puffball','Biscuit','Puddle','Pear','Squirrel','Cocoa','Mochi','Otter','Cub'],
 ears:['Kitten','Bunny','Bear','Fennec','Puppy','Mouse','Lamb','Fold','Sprite','Lynx','Petal','Sprout','Cocker','Imp','Bat'],
 eyes:['Dewdrop','Boba','Starlight','Dreamy','Heart','Whisker','Curious','Sparkle','Crescent','Puppy','Gem','Doe','Mischief','Pip','Odd eyes'],
 tail:['Fox','Cotton','Cat','Cloud','Ringtail','Lion','Otter','Swirl','Mermaid','Bubble','Dragon','Corkscrew','Twin plume','Leaf','Comet'],
 coat:['Plush','Sleek','Fleece','Shaggy','Waves','Scales','Feathers','Floss','Lion mane','Spikes','Dappled','Satin','Moonsilk','Bloom','Shimmer'],
 markings:['Ginger','Freckles','Thunder','Mask','Stars','Blaze','Hearts','Spots','Tiger','Tuxedo','Daisies','Crown','Moon','Splash','Butterfly'],
 extras:['Forelock','Wings','Unicorn','Antlers','Sprout','Fangs','Blossom','Antennae','Halo','Whiskers','Dragon fins','Cloud fringe','Bow','Pearls','Comet'],
 eyeColor:['Maple','Lagoon','Meadow','Berry','Cocoa','Orchid','Honey','Sapphire','Mint','Sunset','Velvet','Mist','Rose','Melon','Twilight'],
 color:['Ginger','Strawberry','Lilac','Bluebell','Melon','Butter','Pistachio','Midnight','Cinnamon','Snow','Storm','Pebble','Coral','Pool','Grape'],
 accent:['Vanilla','Pink','Lavender','Ice','Peach','Lemon','Mint','Sky','Caramel','Snow','Denim','Cocoa','Flame','Sea','Plum']
};
export const palettes={
 color:['#fba05d','#fa84ad','#b59afb','#80c3ff','#ff8667','#ffd45b','#94dc93','#44426f','#ae6752','#fffbed','#7c869b','#dac4a7','#f55f61','#53d6cf','#9558d7'],
 accent:['#fff3d5','#ffc6dc','#e1d2ff','#bff4ff','#ffc99b','#fff19a','#b6ffe0','#89dafa','#d59a68','#fffefa','#546da9','#724134','#ff6846','#42c6b0','#9456a1'],
 eyeColor:['#a65a24','#2aa7b1','#4c9f66','#db4c7c','#6f3b2f','#9659d9','#e1a022','#2e6dc9','#49d2b3','#ff6434','#7c3880','#8297bb','#ff97ab','#9db632','#544bd7']
};
const PI=Math.PI,sin=Math.sin,cos=Math.cos,max=Math.max,min=Math.min,clamp=(a,l=0,h=1)=>max(l,min(a,h)),mix=(a,b,t)=>a*(1-t)+b*t;
const pieces={},C=c=>new T.Color(c),tint=(a,b,t)=>C(a).lerp(C(b),t),V=(...v)=>new T.Vector3(...v);
let loading;
export async function loadPets(){
 return loading??=(async()=>{
   const r=await fetch(new URL('assets/pets.json',import.meta.url));
   if(!r.ok)throw Error('Please reconnect to load pets.');
   const src=await r.json();
   for(const [name,[vs,fs]] of Object.entries(src)){
     let g=new T.BufferGeometry();
     g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setIndex(fs);g.computeVertexNormals();
     const pos=g.attributes.position,uv=[];
     for(let i=0;i<pos.count;i++)uv.push(.5+pos.getX(i)/1.8,.5+pos.getY(i)/1.52);
     g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));pieces[name]=g;
   }
   // Vary the cranium and jowls while leaving the muzzle and eyewear sockets rigid.
   const shapes=[
     [.082,.041,-.061],[-.047,.083,.028],[.147,-.019,-.114],[-.048,-.035,.08],
     [.081,.057,.067],[.104,.026,-.061],[.132,.126,.023],[-.014,.012,.138],
     [.193,-.076,-.129],[.161,-.094,-.108],[.171,.017,-.065],[.053,.074,.121],
     [.112,-.083,.073],[.069,-.049,.009],[.092,.021,.103]
   ]
   shapes.forEach(([cheek,temple,crown],i)=>{
     const geo=pieces.bean.clone(),p=geo.attributes.position
     for(let k=0;k<p.count;k++){
       const x=p.getX(k),y=p.getY(k),z=p.getZ(k)
       const blob=(a,r)=>Math.exp(-(((y-a)/r)**2))
       const strength=clamp((Math.abs(x)-.484)/.323)
       const jowl=cheek*blob(-.235,.211),ridge=temple*blob(.161,.187)+crown*blob(.423,.173)
       p.setXYZ(k,x*(1+strength*(jowl+ridge)),y+strength*ridge*.252,z*(1+strength*jowl*.48))
     }
     geo.computeVertexNormals()
     pieces['head'+i]=faceGeometry(geo)
   })
 })();
}
const ballGeo=new T.SphereGeometry(1,18,13),dotGeo=new T.SphereGeometry(1,10,7);
function add(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o;}
function group(p,...xyz){return add(p,new T.Group(),...xyz);}
function faceDepth(x,y){let Y=y/.73,r=Math.pow(max(.000001,1-Math.pow(Math.abs(Y),2.19)),.455),c=Math.sqrt(max(0,1-(x/(.84*r*(1-.065*Y-.025*Y*Y)))**2));return .67*r*c*(1-.024*Y+.036*c*c)}
// Proportions control socket frames rather than displacing individual accessories.
const proportions=[
 [1,1,1,1,1,1],[.91,.96,.86,.94,.89,.88],[1.047,.941,1.14,.84,1.12,.83],[.874,.957,.797,1.26,.875,1.27],
 [1.045,.971,1.159,1.05,1.16,1.02],[.87,.9,.749,.8,.76,.76],[1.064,1.096,1.11,.91,1.09,.88],
 [1.09,.85,1.09,.95,.967,1.05],[1.142,.882,1.31,.747,1.31,.788],[.99,.94,1.113,1.184,1.22,.925],
 [.924,1.02,.79,1.038,.91,1.057],[.943,.962,1.24,1.09,1.16,1.236],[1.104,1.013,1.19,.808,1.129,.669],
 [.893,.864,.865,1.27,1.02,.992],[1.047,.983,1.128,1.181,1.058,1.05]];
const eyeStyles=[
 [.15,.184,.334,.006],[.175,.174,.335,.006],[.168,.182,.333,.018],[.157,.125,.339,-.023],
 [.163,.182,.337,.005],[.141,.196,.343,.0],[.147,.166,.331,.05],[.184,.193,.328,.0],[.161,.116,.327,.006],
 [.165,.176,.312,-.026],[.15,.19,.344,-.003],[.15,.195,.35,.0],[.156,.141,.323,.0],[.099,.115,.356,.008],[.156,.182,.341,.0]];

export function makePet(style={}){
 const s={};for(let k in traits)s[k]=Number.isInteger(style[k])&&style[k]>=0&&style[k]<15?style[k]:0;
 if(!pieces.bean)throw Error('Call await loadPets() before makePet()');
 const root=new T.Group(),motion=group(root),head=group(motion),torso=group(motion);
 const [hx,hy,bx,by,bz,limb]=proportions[s.body],hz=Math.sqrt(hy*hx);
 const baseY=.125*limb+.56*by,headY=baseY+.448*by+.274*hy;
 let body=palettes.color[s.color],milk=palettes.accent[s.accent],iris=palettes.eyeColor[s.eyeColor],dark='#392536',nose='#54303b',pink='#ff9c99',shadow=tint(body,'#72313f',.255),rim=tint(body,'#fff2d6',.283),gold='#ffcc65';
 const clean=new Set(),matLib=new Map();
 function unique(g){clean.add(g);return g}
 function material(k){
   if(k?.isMaterial)return k;
   const key=C(k).getHexString();
   if(!matLib.has(key))matLib.set(key,unique(new T.MeshStandardMaterial({color:k,roughness:.78,metalness:0})));
   return matLib.get(key)
 }
 function mesh(p,g,k,...xyz){let m=add(p,new T.Mesh(g,material(k)),...xyz);m.castShadow=true;return m}
 function blob(p,k,x,y,z,a,b=a,c=a,spin=0){let m=mesh(p,max(a,b,c)<.112?dotGeo:ballGeo,k,x,y,z);m.scale.set(a,b,c);m.rotation.z=spin;return m}
 function sculpt(p,g,k,x,y,z,a=1,b=a,c=a,spin=0){let m=mesh(p,pieces[g],k,x,y,z);m.scale.set(a,b,c);m.rotation.z=spin;return m}
 function cord(p,k,pts,r=.014){let path=new T.CatmullRomCurve3(pts.map(a=>V(...a)));return mesh(p,unique(new T.TubeGeometry(path,max(6,pts.length*3),r,7,false)),k)}
 function star(p,k,x,y,z,r=.083,n=5){
   const shape=new T.Shape();for(let i=0;i<2*n;i++){let a=i*PI/n,R=i%2?r*.52:r;shape[i?'lineTo':'moveTo'](sin(a)*R,cos(a)*R)}shape.closePath();
   return mesh(p,unique(new T.ExtrudeGeometry(shape,{depth:r*.19,bevelThickness:r*.076,bevelSize:r*.073,bevelSegments:2})),k,x,y,z)
 }
 function flower(p,x,y,z,r){for(let i=0;i<5;i++){let a=i*PI*.4;blob(p,milk,x+r*.681*sin(a),y+r*.681*cos(a),z,r*.416,r*.561,r*.272,-a)}blob(p,gold,x,y,z+.039,r*.431)}
 head.scale.set(hx,hy,hz);torso.scale.set(bx,by,bz);
 const faceMap=unique(paintedFace(body,milk,s));
 let faceMat=unique(new T.MeshStandardMaterial({map:faceMap,roughness:[.72,.49,.88,.88,.66,.42,.82,.83,.79,.5,.82,.31,.43,.74,.36][s.coat]}));
 let face=mesh(head,pieces['head'+s.body],faceMat);face.name='face';
 const ears=[],eyes=[],paws=[],feet=[],wings=[],lids=[];
 const vmat=unique(new T.MeshStandardMaterial({vertexColors:true,roughness:.73}));
 function shadeShape(p,name,x,y,z,fn,segments=16){
   const geo=unique(pieces[name].clone()),color=[],pos=geo.attributes.position;
   for(let i=0;i<pos.count;i++){let c=C(fn(Math.floor(i/segments)/(pos.count/segments-1),i%segments,pos.getX(i),pos.getY(i),pos.getZ(i)));color.push(c.r,c.g,c.b)}
   geo.setAttribute('color',new T.Float32BufferAttribute(color,3));return mesh(p,geo,vmat,x,y,z)
 }
 // Scalloped breast markings, side stripes and a subtle contact shadow below the chin.
 const shape=[0,1,2,3,4,2,0,1,3,4,1,3,0,2,4][s.body]
 const cream=tint(milk,'#fff4dc',.105),honey=tint(body,'#a13c29',.294)
 const pastel=tint(body,milk,.42)
 shadeShape(torso,'pear',0,0,0,(t,i,x,y,z)=>{
   const theta=Math.atan2(x,y+.065)
   const sc=[.76,.68,.81,.566,.672][shape]
   const edge=1-Math.hypot(x/sc*2,(y+.068)*2.22)+.038*cos(theta*(shape+5))
   let k=C(body)
   if(z<.1){
     const back=Math.atan2(x,-z)
     if(s.markings===0||s.markings===8||s.body===10){
       const band=(y+.166*cos(1.5*back)+.25)*29
       k.lerp(honey,.877*clamp(sin(band)*2)*clamp(.27-z*1.98))
     }else if([1,2,4,10].includes(s.markings)||s.coat===10){
       k.lerp(cream,.763*clamp((sin(back*10+y*11)*cos(y*31)-.483)*3))
     }else k.lerp(honey,.25*clamp(-z*3))
   }
   if(z>.09)k.lerp(cream,clamp(.5+edge*6))
   return k.multiplyScalar(1-.425*clamp((y-.016)*3.65)-.23*clamp((-y-.32)*5))
 },36)
 // Feathered breast tufts on the longer coats.
 if([0,3,6,8].includes(s.coat))for(let j of [-1,1]){
   sculpt(torso,'lock',milk,.093*j,.093,.398,.531*j,.666,.486,-j*1.985)
 }
 const tail=group(torso,.265,-.366,-.224);
 shadeShape(tail,'tail'+s.tail,0,0,0,(t,i,x,y,z)=>{
   const twist=sin(i*PI*.625+t*6.32), edge=.622+.049*twist
   const graduated=[0,2,3,4,7,9,10,11,12,13,14].includes(s.tail)
   const stripe=s.tail===4?clamp(.44+.81*sin((t+.012*twist)*22-1)):
     s.tail===1?.835:graduated?clamp((t-edge)*37+.47):.16
   const k=tint(body,milk,stripe)
   if(s.tail===10&&z>.071)k.lerp(rim,.65)
   if(s.tail===0||s.tail===12)k.lerp(honey,.522*clamp(1-Math.abs(t-edge+.057)*22))
   if(s.tail===3||s.tail===6||s.tail===13)k.lerp(cream,.465*clamp(1-Math.abs(t-edge+.123)*10))
   return k.multiplyScalar(.794+.19*sin(PI*t*.829)+.136*y+.135*z+.061*twist)
 })
 if([0,3,4,7,12].includes(s.tail)){
   const p=pieces['tail'+s.tail].attributes.position
   for(let l=0;l<3;l++){
     const n=(l*3+15)*16
     const x=p.getX(n),y=p.getY(n),z=p.getZ(n)
     const angle=Math.atan2(p.getY(n+16)-p.getY(n),p.getX(n+16)-p.getX(n))
     sculpt(tail,'lock',l===2?cream:l===1?milk:rim,x,y,z-.1,.798-l*.064,.634,.597,angle-.913)
   }
 }
 if(s.tail===1||s.tail===9){
   const p=pieces['tail'+s.tail].attributes.position
   for(let l=0;l<6;l++){
     const n=(l*3+12)*16
     blob(tail,l%3?cream:milk,p.getX(n),p.getY(n),p.getZ(n)-.064,.119,.127,.137)
   }
 }
 if(s.tail===11||s.tail===2)for(let i=0;i<3;i++){
   const p=pieces['tail'+s.tail].attributes.position,n=16*(14+i*3)
   blob(tail,i===1?cream:pastel,p.getX(n),p.getY(n),p.getZ(n)-.067,.105,.092,.101)
 }
 if(s.tail===5)sculpt(tail,'quiff',milk,.655,.927,-.133,1.39,1.067,1.26,-.213);
 if(s.tail===8||s.tail===13){for(let j of [-1,1])sculpt(tail,'fin',j>0?milk:rim,s.tail===8?.881:.843,s.tail===8?.623:.41,-.1,1.21*j,.89,1.29,-.522)}
 if(s.tail===10){
   // Crescent fins follow the actual spine, with a row of raised scale dots.
   const p=pieces['tail10'].attributes.position
   for(let i=0;i<6;i++){
     const n=16*(12+i*3),x=p.getX(n+12),y=p.getY(n+12),z=p.getZ(n+12)
     sculpt(tail,'fin',i%2?milk:cream,x-.088,y-.073,z,.719,.591,.931,.167+i*.115)
     blob(tail,i%2?cream:milk,p.getX(n),p.getY(n),p.getZ(n),.038-i*.003,.027,.018)
   }
 }
 if(s.tail===12)sculpt(tail,'tail12',rim,0,.042,-.135,.901,.746,.72,.558);
 if(s.tail===14){star(tail,gold,1.18,.811,-.105,.226);star(tail,milk,.77,.617,.008,.082,4)}
 // Eyes use a curved cornea, scaled as a unit so every pupil and eye shine blinks.
 const eyeMaterials=new Map();
 function eyeMat(k){if(!eyeMaterials.has(k))eyeMaterials.set(k,unique(new T.MeshBasicMaterial({map:unique(paintEye(s.eyes,k)),toneMapped:false})));return eyeMaterials.get(k)}
 function capGeo(){
   let vertices=[],uv=[],ix=[];for(let i=0;i<7;i++)for(let j=0;j<32;j++){
    let a=2*PI*j/32,r=i/6,x=r*cos(a),y=r*sin(a);
    vertices.push(x,y,.059-.083*r*r);uv.push(.5+x*.5,.5+y*.5);
    if(i){let k=i*32+j,l=i*32+(j+1)%32;ix.push(k-32,k,l,l,l-32,k-32)}
   }
   const g=unique(new T.BufferGeometry());g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g
 }
 const cap=capGeo();
 for(let j of [-1,1]){
   let mirror=group(head,.493*j,.374,-.038);mirror.scale.x=j;
   let ear=group(mirror);
   ears.push(ear);
   const inner=tint('#f37b7b',body,.184)
   shadeShape(ear,'ear'+s.ears,0,0,0,(t,i)=>{
     const q=min(i,24-i)
     const shell=clamp((t-.581)*2.13),pale=[4,6,8,10,11,12].includes(s.ears)
     let k=tint(body,pale?milk:honey,.794*shell)
     const depth=clamp(1-((t-.521)/.331)**4)
     const edge=q===0?1:q===1?.988:q===2?.874:q===3?.135:0
     k.lerp(tint(inner,'#ffc8a4',.356*shell+.166),clamp(1.24*edge*depth))
     if(q===3||q===4)k.lerp(cream,(q===3?.463:.272)*depth)
     if(q===0)k.lerp(C('#ffdad2'),.18*depth)
     return k.multiplyScalar(.759+.223*clamp(t*3.61)+.159*depth*(q===3?1:0))
   },24)
   if([0,3,9,13,14].includes(s.ears)){
     const fur=group(ear,.091,.158,.083)
     sculpt(fur,'flame',cream,.003,.015,0,.611,.494,.684,.628)
     sculpt(fur,'flame',milk,.054,-.016,.043,.445,.475,.746,.178)
   }
   if(s.ears===9)for(let i=-1;i<=1;i++)blob(ear,shadow,.106+.034*i,.403,.0,.017,.123-i*.023,.016,-.221-i*.35);
   if(s.ears===10)sculpt(ear,'fin',rim,.03,.093,.032,.799,.499,.73,-.94);
   if(s.ears===14)for(let i=0;i<2;i++)sculpt(ear,'fin',rim,.135,.015+.124*i,-.098,.851,.476,.968,-.295+i*.55);
   let [a,b,x,y]=eyeStyles[s.eyes];
   if(s.eyes!==13){a*=1.047;b*=1.046}
   let eye=group(head,x*j,y,faceDepth(x,y)+.007);eye.rotation.y=j*.35;eye.rotation.x=-y*1.24;
   let blink=group(eye);eyes.push(blink);
   const lid=group(eye);lids.push(lid)
   cord(lid,dark,[[-a*.882,.001,-.008],[-a*.47,.037,.008],[0,.047,.016],[a*.47,.037,.008],[a*.882,.001,-.008]],.017)
   blob(lid,dark,-a*.882,.001,-.008,.017)
   blob(lid,dark,a*.882,.001,-.008,.017)
   let cornea=mesh(blink,cap,eyeMat(s.eyes===14&&j>0?palettes.eyeColor[(s.eyeColor+6)%15]:iris));cornea.scale.set(a,b,1);
   cornea.rotation.z=j*(s.eyes===12?.308:s.eyes===9?-.211:s.eyes===3?-.153:.0);
   if(s.eyes===11||s.eyes===8||s.eyes===5){for(let i=0;i<(s.eyes===11?3:1);i++)blob(blink,dark,j*(a*.98-i*.028),b*(.45+i*.197),-.008,.015,.053,.018,-j*(.94-i*.119))}
   if(s.eyes!==13){
     let x1=x-.067,x2=x+.064,u=y+b+.074;
     cord(head,shadeColor(),[[x1*j,u,faceDepth(x1,u)+.007],[x*j,u+.017,faceDepth(x,u+.017)+.01],[x2*j,u,faceDepth(x2,u)+.006]],.018);
   }
   function shadeColor(){return tint(body,'#522738',.437)}
   if(![1,11,5,14].includes(s.coat)){
     const side=group(head);side.scale.x=j
     const curl=[3,6,8,12].includes(s.coat)?.912:.685
     sculpt(side,'lock',body,.636,-.091,.161,curl,1.078,1.412,-.361)
     sculpt(side,'lock',pastel,.621,-.198,.189,curl*.99,.856,1.331,-.728)
     sculpt(side,'flame',milk,.614,-.299,.196,curl,.781,1.345,-.852)
   }
   const hand=group(torso,.457*j,.0,.158);paws.push(hand)
   const beans=tint('#f28b87',body,.162)
   const mitt=[1,.93,1.012,.86,1.09,.892,1.055,1.026,.873,1.073,.941,1.068,.981,.93,1.079][s.body]
   sculpt(hand,'mitten',s.body===4?honey:body,0,0,0,mitt,1,mitt)
   blob(hand,milk,0,-.276,.081,.165*mitt,.155,.166)
   for(let i=-1;i<=1;i++){
     const k=Math.abs(i)
     blob(hand,cream,i*.091*mitt,-.36+.027*k,.143-.012*k,.077*mitt,.092,.103,-.35*i)
     blob(hand,beans,i*.085*mitt,-.369+.029*k,.232-.012*k,.033,.037,.014,-.3*i)
   }
   for(let i of [-1,1])blob(hand,beans,i*.027*mitt,-.278,.239,.047,.039,.015,-i*.478)
   const foot=group(motion,.278*j,.128*limb,.09);feet.push(foot)
   foot.scale.set(limb,limb,limb)
   sculpt(foot,'sole',s.body===4?honey:body,0,.015,0)
   blob(foot,milk,0,.024,.15,.194,.141,.171)
   for(let i=-1;i<=1;i++){
     const k=Math.abs(i)
     blob(foot,cream,i*.102,.002+.008*k,.268-.031*k,.092-.01*k,.117-.008*k,.117-.008*k)
     blob(foot,beans,i*.094,-.096+.005*k,.263-.028*k,.043,.018,.055)
   }
   blob(foot,beans,0,-.112,.119,.09,.016,.068)
   if(s.extras===1||s.extras===10){
     let w=group(torso,.3*j,.096,-.203);w.scale.x=j;wings.push(w);
     for(let i=0;i<4;i++){
       const feathery=s.extras===1
       const angle=.151-i*.265, span=1.897-i*.161
       const plume=feathery?i%2?milk:cream:i%2?body:shadow
       sculpt(w,'fin',plume,.062,-i*.074,.017*i,span,1.233,1.84,angle)
       if(i<3){
         const f=group(w,.062,-i*.074,.017*i);f.rotation.z=angle
         cord(f,feathery?pastel:cream,[[.14,.061,.072],[.222*span,.143,.064],[.32*span,.287,.018]],.014)
       }
     }
     star(w,gold,.434,.018,.119,.073,4)
   }
   if(s.extras===3){
     let side=group(head);side.scale.x=j;
     cord(side,gold,[[.211,.569,.179],[.268,.882,.174],[.228,.977,.152]],.041);cord(side,gold,[[.256,.842,.173],[.356,.898,.169],[.399,1.025,.152]],.033);
     blob(side,milk,.228,.977,.152,.048);blob(side,milk,.399,1.025,.152,.044)
     sculpt(side,'flame',cream,.273,.795,.168,.435,.573,.528,-.244)
     blob(side,'#fff7c0',.27,.812,.216,.033)
   }
   if(s.extras===5){const tooth=mesh(head,unique(new T.ConeGeometry(.043,.114,14)),cream,.122*j,-.253,.704);tooth.rotation.z=PI;}
   if(s.extras===7){cord(head,shadow,[[.179*j,.669,.032],[.183*j,.998,.027],[.275*j,1.087,.04]],.022);blob(head,milk,.275*j,1.087,.04,.094)
     blob(head,'#fff8f4',.275*j-.031,1.122,.116,.024)
     star(head,gold,.275*j,1.057,.134,.041,4)}
   if(s.extras===9)for(let i=-1;i<=1;i++)cord(head,dark,[[.586*j,-.216+.057*i,.463],[.784*j,-.218+.084*i,.337],[.984*j,-.211+.139*i,.266]],.009);
   if(s.extras===13){for(let i=0;i<4;i++)blob(head,i%2?gold:milk,j*(.487+i*.063),.462-.036*i,.357-i*.024,.052)}
 }
 // Raised muzzle pillows, dimples and a little enamel button nose.
 const muzzle=[1.03,.892,1,.896,1.154,.89,.968,1.012,.889,1,.96,1.164,.922,1.064,1.123][s.body]
 const snout=tint(milk,'#fff7e6',.172)
 for(let j of [-1,1]){
   blob(head,snout,.073*j,-.172,.654,.118*muzzle,.1,.074,.186*j)
   let curve=[[0,-.151,.726],[.022*j,-.192,.729],[.078*j,-.213,.725],[.123*j,-.201,.721],[.145*j,-.174,.714]]
   cord(head,dark,curve,.0125);blob(head,dark,...curve[4],.014)
   if([0,3,8,13,14].includes(s.body)){
     blob(head,honey,.147*j,-.133,.705,.009)
     blob(head,honey,.172*j,-.149,.698,.009)
   }
 }
 const cocoa=[1,5,10,12].includes(s.body)?'#a34759':nose
 sculpt(head,'button',cocoa,0,-.104,.719,muzzle,.998,1)
 blob(head,'#ffb699',-.018,-.078,.766,.023,.009,.005,.211)
 const tongue=blob(head,'#ef7c8d',0,-.226,.723,.061,.074,.014)
 if(s.extras===0){
   sculpt(head,'quiff',rim,-.127,.586,.177,.939,.812,1.37,-.349);
   sculpt(head,'quiff',body,.002,.58,.206,.901,.651,1.225,-.615);
   sculpt(head,'flame',pastel,-.025,.702,.264,.527,.539,.811,-.31);
 }
 if(s.extras===2){
   const horn=mesh(head,unique(new T.ConeGeometry(.141,.513,22)),cream,0,.871,.196)
   horn.rotation.x=-.104
   const turns=[]
   for(let i=0;i<31;i++){
     const r=.14-.0044*i,y=.629+.0157*i
     turns.push([r*sin(i*.777),y,.222+r*cos(i*.777)-i*.0016])
   }
   cord(head,gold,turns,.02)
   star(head,gold,0,.673,.364,.082,4)
 }
 if(s.extras===4){cord(head,'#497d41',[[0,.63,.068],[.022,.823,.087],[.001,.912,.089]],.019);for(let j of [-1,1])blob(head,j>0?'#73bc56':'#badf68',j*.101,.938,.092,.134,.061,.057,j*.551)}
 if(s.extras===6){
   sculpt(head,'flame','#6abf5d',-.437,.492,.389,.734,.862,.554,-.266)
   sculpt(head,'flame','#a3d960',-.444,.503,.377,-.602,.931,.72,-.295)
   flower(head,-.433,.514,.416,.163)
   flower(head,-.288,.567,.427,.087)
 }
 if(s.extras===8){let ring=mesh(head,unique(new T.TorusGeometry(.421,.025,9,36)),gold,0,1.061,-.07);ring.rotation.x=PI*.43;star(head,milk,.293,1.119,.235,.076,4)
    for(let k=0;k<6;k++){
      const v=.637+k*.369
      blob(head,k%2?cream:'#fff9b8',.421*cos(v),1.061+.092*sin(v),-.07+.41*sin(v),.037)
    }}
 if(s.extras===11)for(let i=-2;i<=2;i++)blob(head,milk,.127*i,.647-.029*Math.abs(i),.226,.126,.132,.141);
 if(s.extras===12){for(let j of [-1,1])blob(head,'#f56f8d',-.436+.103*j,.571,.324,.133,.094,.09,-.262+.496*j);blob(head,gold,-.436,.57,.401,.068)
    blob(head,'#fffdeb',-.458,.596,.458,.017)
    for(let j of [-1,1])blob(head,'#fbc8ad',-.436+.131*j,.566+.038*j,.404,.059,.021,.016,-.262+.49*j)}
 if(s.extras===14){star(head,gold,-.392,.498,.418,.128);star(head,milk,-.215,.511,.501,.067,4);star(head,gold,-.131,.45,.575,.044,4)}
 // Structured coat details change the silhouette without moving the wear sockets.
 for(let j of [-1,1]){
   let h=group(head);h.scale.x=j;
   if([2,7,8].includes(s.coat))for(let i=0;i<6;i++){
     let a=i*.337-.984,r=s.coat===8?.19:s.coat===7?.148:.103;
     blob(h,s.coat===8?shadow:s.coat===7?i%2?rim:milk:body,.791*cos(a),.672*sin(a),-.081,r,.154,r*1.376,a)
   }
   if(s.coat===3||s.coat===6||s.coat===9)for(let i=0;i<5;i++){
     let a=i*.33-.743,b=s.coat===3?.59:s.coat===9?.89:.741;
     sculpt(h,'fin',s.coat===6?i%2?rim:milk:s.coat===9?shadow:body,.711*cos(a),.631*sin(a),-.047,b,b,1.362,a-(s.coat===6?1.547:s.coat===9?.641:1.18))
   }
   if(s.coat===12){for(let i=0;i<3;i++){let a=.234+i*.224;star(h,i%2?milk:gold,.657*cos(a),.553*sin(a),.406,.046+i*.009,4)}}
   if(s.coat===13){flower(h,.67,.25,.382,.094);flower(h,.702,.116,.381,.067)}
   if(s.coat===14)for(let i=0;i<5;i++){let x=.442+i*.065,y=.309-i*.091;star(h,'#fff0b8',x,y,faceDepth(x,y)+.025,.051-i*.004,4)}
 }
 // Bake non-articulated elements at each joint into a single vertex-coloured draw.
 function batch(parent,except=[]){
   const nodes=[];
   function visit(o){
     if(except.includes(o))return;
     if(o.isMesh){
       if(o.material.isMeshStandardMaterial&&!o.material.map&&!o.material.vertexColors)nodes.push(o);
     }else for(let child of o.children)visit(child)
   }
   visit(parent);
   if(nodes.length<2)return;
   parent.updateWorldMatrix(true,true);
   const inv=parent.matrixWorld.clone().invert(),M=new T.Matrix4(),N=new T.Matrix3(),v=new T.Vector3();
   const p=[],n=[],c=[],idx=[];
   for(let node of nodes){
     let g=node.geometry,pos=g.getAttribute('position'),norm=g.getAttribute('normal'),ix=g.index?.array,col=node.material.color,base=p.length/3;
     M.multiplyMatrices(inv,node.matrixWorld);N.getNormalMatrix(M);
     for(let i=0;i<pos.count;i++){
       v.fromBufferAttribute(pos,i).applyMatrix4(M);p.push(v.x,v.y,v.z);
       v.fromBufferAttribute(norm,i).applyMatrix3(N).normalize();n.push(v.x,v.y,v.z);
       c.push(col.r,col.g,col.b)
     }
     let neg=M.determinant()<0;
     for(let i=0;i<(ix?ix.length:pos.count);i+=3){
       let a=base+(ix?ix[i]:i),b=base+(ix?ix[i+1]:i+1),d=base+(ix?ix[i+2]:i+2);idx.push(a,neg?d:b,neg?b:d)
     }
     node.removeFromParent()
   }
   let geo=unique(new T.BufferGeometry());
   for(let [k,val] of [['position',p],['normal',n],['color',c]])geo.setAttribute(k,new T.Float32BufferAttribute(val,3));
   geo.setIndex(idx);mesh(parent,geo,vmat)
 }
 batch(head,[...ears,...eyes,...lids,tongue]);
 batch(torso,[...paws,...wings,tail]);batch(tail);
 for(let g of [...paws,...feet,...ears,...eyes,...lids,...wings])batch(g);
 let previousTime=-1,previousAction='',start=0,blinkAt=.92+(s.body%4)*.412;
 const mood=Number.isInteger(style.personality)?style.personality:0,tempo=1+((mood*17%7)-3)*.037;
 const fidgetOffset=(s.body*.1+s.eyes*.31+s.ears*.08+mood*.252);
 const aliases={run:'race',hug:'cuddle',belly:'roll',stroke:'pet',wash:'bath',feed:'eat',groom:'brush',nap:'sleep',rest:'sleep',hide:'shy',love:'cuddle',trick:'spin',zoomies:'race',tumble:'flip',bounce:'jump',play:'happy',flap:'fly',fetch:'race',smile:'happy',float:'fly',boop:'pet'};
 function animate(t,action='idle'){
   let a=aliases[action]||action;
   if(!Number.isFinite(t))return;
   if(previousAction!==a||t<previousTime){previousAction=a;start=t}
   let age=t-start,dt=previousTime<0||t<previousTime?1:t-previousTime;
   previousTime=t;
   if(blinkAt<t-.32||blinkAt>t+5.5)blinkAt=t+2.25+.65*cos(t*1.52+fidgetOffset);
   let blink=1-.987*clamp(1-Math.abs(t-blinkAt)/.101);
   let clock=t*tempo+fidgetOffset,breath=sin(clock*2.6),side=sin(clock*1.38),skip=sin(age*6),turn=sin(age*3.14);
   let tilt=.034*side,nod=.024*breath,look=.077*sin(clock*1.776),jump=0,sway=0,spin=0,lean=0,lower=0,squash=.013*breath,smile=false,tailSpeed=3.2,tailAmp=.156,earsDown=0,reach=0,arms=0,step=0,sit=0,flap=0,zPos=0,lift=0,headLift=0,drop=0,earTwitch=0,turnAround=0,glance=0,twirl=0,roll=0;
   // Additional pose channels for asymmetric paw, ear and footwork.
   let sideStep=0,handCenter=0,handUp=0,handFront=0,pump=0,toeLift=0,toeReach=0,
       wink=0,scratch=0,headSlide=0,tailLift=0,backstep=0,knee=0;
   const beat=(frequency=1,offset=0)=>.5-.5*cos(2*PI*(age*frequency+offset));
   const pulse=(center,halfWidth,period=2)=>clamp(1-Math.abs(age%period-center)/halfWidth)**2;
   switch(a){
     case 'sleep':lower=.145;headLift=-.226;nod=.17;tilt=.276;look=.08;arms=.23;blink=.013;sit=.94;tailSpeed=1.17;tailAmp=.039;earsDown=.211;break;
     case 'pet':case 'cuddle':nod=-.172-.08*skip;tilt=.19*turn;look=.106*side;blink=.012;earsDown=.19;reach=.35;arms=a==='pet'?.112:.779;smile=true;tailSpeed=7;break;
     case 'race':case 'walk':step=sin(age*(a==='walk'?9:14));jump=Math.abs(step)*(a==='walk'?.058:.132);lean=a==='walk'?.025:.151;tilt=.065*step;tailSpeed=6;sway=.078*step;smile=a==='race';break;
     case 'jump':case 'happy':{
       let q=sin(age*(a==='jump'?4.6:6.21));jump=max(0,q)*(a==='jump'?.536:.31);squash=.093*min(0,q);arms=jump*3;nod=-.1*q;sway=.053*turn;tailSpeed=8;smile=true;break}
     case 'eat':nod=.185+.121*skip;headLift=-.052-.04*skip;reach=.635;arms=.137;smile=skip>.0;blink=skip>.67?.075:blink;break;
     case 'shake':{let q=sin(age*23.78);nod=-.12;look=.396*q;tilt=.159*q;turnAround=.186*q;blink=.013;arms=.42;tailSpeed=15;smile=true;break}
     case 'sit':lower=.121;headLift=-.026;sit=.94;tilt=.081*side;nod=-.064;break;
     case 'shy':arms=.206;reach=1.053;earsDown=.43;nod=.147;tilt=.211;look=-.346;blink=.51;break;
     case 'spin':spin=PI*2*(age%1.04)/1.04;jump=.106*Math.abs(skip);arms=.879;lean=.106;tilt=.091;smile=true;break;
     case 'wave':smile=true;tilt=-.136;look=.085;glance=.2;break;
     case 'brush':tilt=.139;nod=-.117;blink=.031;smile=true;arms=.482+sin(age*4)*.267;earsDown=.236;break;
     case 'fly':case 'swim':jump=.216+.133*skip;arms=.784+.166*skip;lean=a==='fly'?.257:.718;nod=-lean*.781;step=.535*skip;flap=sin(age*11);smile=true;break;
     case 'dance':sway=.13*skip;turnAround=.33*skip;tilt=-.165*skip;arms=1.267+.679*turn;jump=.116*Math.abs(skip);step=sin(age*6.1);smile=true;break;
     case 'roll':case 'flip':{let q=(age%1.428)/1.428;twirl=2*PI*(q-sin(2*PI*q)/(2*PI));roll=a==='roll'?1:0;jump=.21*sin(q*PI);arms=.4;smile=true;break}
     case 'dig':lean=.445;nod=.179;step=sin(age*13);reach=.3;lower=.031;tailSpeed=7.5;break;
     case 'sniff':look=.243*turn;nod=.24+.051*sin(age*13);headLift=-.062;break;
     case 'yawn':blink=.013;smile=true;nod=-.236;arms=.823*(1+turn);earsDown=.21;break;
     case 'sad':earsDown=.381;nod=.135;headLift=-.066;lower=.033;tailAmp=.041;tilt=.109;look=.122;break;
     case 'curious':tilt=.296;look=-.213;nod=-.086;earTwitch=.101;break;
     case 'bow':nod=.459*Math.abs(turn);lean=.28*Math.abs(turn);headLift=-.095;blink=.036;break;
     case 'surprise':jump=.214*max(0,skip);earsDown=-.128;tilt=-.137;nod=-.11;arms=.749;break;
     // Tricks train separate timing and pose patterns.
     case 'balance':{
       let q=sin(age*4.12);
       sideStep=-.162;sway=.092+.066*q;tilt=-.134*q;look=.067;
       toeLift=.288+.04*q;toeReach=.155;arms=1.257;pump=.261*q;
       tailLift=.384;tailSpeed=2.44;earTwitch=.113*q;break
     }
     case 'clap':{
       let close=clamp(beat(2.22)*1.34),bounce=sin(age*13.95);
       handCenter=.352*close;handFront=.289;handUp=.071;
       arms=.314*(1-close)-.332*close;reach=.796;
       nod=.112*bounce;smile=true;earsDown=.106*close;squash=.049*bounce;break
     }
     case 'moonwalk':{
       let strut=sin(age*7.31);
       backstep=strut;lean=-.15;sway=.066*strut;turnAround=-.635;look=.477;
       zPos=.122*turn;sideStep=-.17*turn;nod=.065*skip;
       arms=.214;pump=.458*strut;tilt=.145;tailLift=.268;wink=.791*pulse(.61,.252);break
     }
     case 'peekaboo':{
       let hide=clamp((beat(.838)-.07)*1.79);
       handUp=.446*hide;handFront=.363*hide;handCenter=.106*hide;
       reach=1.825*hide;arms=1.017*(1-hide)-.211*hide;
       blink=mix(blink,.015,hide);nod=.26*hide;headLift=-.171*hide;
       earsDown=.351*hide;smile=hide<.3;jump=.14*(1-hide)**2;break
     }
     case 'twirl':{
       let u=(age%1.44)/1.44, q=sin(u*PI)**2;
       spin=-2*PI*(u-sin(2*PI*u)/(2*PI));arms=.274+1.898*q;
       toeLift=.213;toeReach=-.174;jump=.228*q;tilt=.203*cos(2*PI*u);
       squash=.1*q;flap=-.718*q;tailLift=.354;smile=true;break
     }
     case 'hop':{
       let q=age*5.12;
       sideStep=.178*cos(q);jump=.213*Math.abs(sin(q));step=.92*cos(q);
       sway=.14*cos(q);tilt=-.187*cos(q);arms=.743;pump=.463*cos(q);
       earsDown=.342*Math.abs(sin(q));smile=true;break
     }
     case 'cheer':{
       let q=clamp(beat(1.5)*1.43);
       arms=.374+1.724*q;pump=.398*sin(age*4.71);squash=.087*q;
       nod=-.23*q;blink=1-.966*q;smile=true;tailSpeed=9;earTwitch=.142*skip;break
     }
     case 'paw':case 'highfive':{
       let q=clamp(beat(.81)*1.69);
       scratch=q;handFront=.089*q;tilt=-.116*q;look=.089*q;
       nod=.068*q;smile=q>.4;tailAmp=.232;break
     }
     // Care actions have separate recovery, anticipation and contact phases.
     case 'drink':{
       let sip=beat(2.38),raise=beat(.697)**4;
       lean=.283*(1-raise);nod=.184+.105*sip-.432*raise;headLift=-.133*(1-raise);
       earsDown=.23*(1-raise);blink=1-.97*raise;reach=.56;smile=sip>.55;break
     }
     case 'lick':{
       let q=beat(3.01);
       smile=q>.23;nod=.106-.148*q;tilt=.179;lift=.092*q;
       blink=1-.917*q;earsDown=.191*q;tailSpeed=6.7;break
     }
     case 'bath':{
       let q=sin(age*7.42);
       lower=.127;sit=.967;step=.86*q;reach=.532;arms=.478;
       handUp=.077;tilt=.16*q;smile=true;nod=-.123;earTwitch=.195*q;break
     }
     case 'dry':{
       let breeze=sin(age*26);
       lean=-.183;tilt=.117+.065*breeze;earsDown=.388+.098*breeze;
       headSlide=.042*breeze;arms=.666+.127*breeze;tailLift=.56;blink=.079;break
     }
     case 'sneeze':{
       let intake=pulse(.65,.612),burst=pulse(.996,.203),echo=pulse(1.311,.183);
       nod=-.31*intake+.47*burst-.191*echo;lean=.221*burst;
       headLift=.098*intake-.157*burst;tilt=.079*echo;
       earsDown=.436*burst-.149*intake;arms=.847*burst;
       blink=1-.986*clamp((burst+echo)*3.8);smile=intake>.31||burst>.02;
       squash=.089*intake-.119*burst;break
     }
     case 'stretch':{
       let q=beat(.436);
       lean=.236*q;turnAround=-.089*q;nod=-.37*q;arms=2.072*q;
       headLift=.096*q;squash=.11*q;earsDown=.192*q;tailLift=.42*q;
       blink=1-.98*q;smile=q>.573;break
     }
     case 'scratch':{
       let q=sin(age*16.13);
       scratch=1+.118*q;tilt=-.273+.041*q;look=.193;blink=.029;
       earsDown=.203+.1*q;tailSpeed=5.3;lower=.063;sit=.893;break
     }
     case 'purr':{
       let q=sin(age*31.31);
       blink=.022;nod=-.198+.019*q;tilt=.113*side;lift=.011*q;
       earsDown=.197+.028*q;sit=1;lower=.09;squash=.026*breath+.009*q;
       tailSpeed=1.373;tailAmp=.271;break
     }
     case 'wiggle':{
       let q=sin(age*12.52);
       turnAround=.427*q;look=-.338*q;sideStep=.062*q;tilt=.093*q;
       tailAmp=.49;tailSpeed=12.52;arms=.437;pump=.485*q;smile=true;break
     }
     case 'listen':{
       let q=sin(age*3.238);
       earTwitch=.298*q;look=.217*q;tilt=-.23*q;nod=-.164;
       headLift=.047;tailAmp=.036;tailLift=.295;break
     }
     case 'blink':case 'wink':{
       let q=clamp(beat(1.177)*1.65);
       wink=.992*q;tilt=.242*q;look=-.121*q;earTwitch=-.145*q;
       smile=q>.412;break
     }
     case 'watch':{
       let q=sin(age*2.554),up=cos(age*2.554);
       look=.492*q;nod=-.103+.227*up;headSlide=.064*q;
       turnAround=.129*q;earTwitch=-.115*q;arms=.132;tailSpeed=1.74;break
     }
     case 'tiptoe':{
       let q=sin(age*4.918);
       knee=q;look=.342*turn;nod=.021;lean=.172;earsDown=.322;
       sway=.076*q;arms=.471;pump=-.673*q;tailLift=.226;break
     }
     case 'wag':{
       let q=sin(age*11.82);
       tailAmp=.613;tailSpeed=11.82;tailLift=.217;turnAround=.121*q;
       look=-.085*q;nod=-.097;smile=true;sit=.711;lower=.102;break
     }
     case 'nuzzle':{
       let q=beat(.906),side=sin(age*5.693);
       headSlide=.161*side;look=-.267*side;tilt=.221*side;
       lean=.107*q;lift=.127*q;blink=.033;earsDown=.184;reach=.927;break
     }
     case 'shiver':case 'scared':{
       let q=sin(age*32.1);
       sideStep=.017*q;tilt=.054*q;headLift=-.071;
       arms=-.277;reach=.827;handCenter=.122;handFront=.191;
       earsDown=.414;nod=.13;tailAmp=.044;lower=.069;break
     }
     case 'sway':{
       let q=sin(age*3.75);
       sway=.169*q;tilt=.206*q;sideStep=.082*q;arms=.972;
       pump=.583*q;nod=-.101;blink=.085;smile=true;break
     }
     case 'dream':{
       let twitch=pulse(1.68,.297,2.51);
       blink=.012;headLift=-.174;tilt=.34;nod=.16;lower=.113;sit=.974;
       earTwitch=.307*twitch;toeLift=.118*twitch;toeReach=.081*twitch;
       pump=.434*twitch;tailSpeed=.817;tailAmp=.053;smile=twitch>.23;break
     }
     case 'hatch':{
       let rise=clamp(age/.72),unfold=rise*rise*(3-2*rise);
       squash=-.301*(1-unfold);headLift=-.152*(1-unfold);
       earsDown=.591*(1-unfold);blink=.021+.979*unfold;
       arms=1.34*sin(rise*PI);jump=.173*sin(rise*PI);
       tilt=.221*sin(age*4.22)*unfold;smile=rise>.781;break
     }
     default: {
       let q=clock%10.82;
       if(q>6.94&&q<8.82){let f=sin(PI*(q-6.94)/1.88)**2;tilt+=.183*f;look-=.231*f;nod-=.069*f;earTwitch=.093*f}
       if(q>3.68&&q<4.86){let f=sin(PI*(q-3.68)/1.18)**2;nod=-.117*f;smile=f>.6}
     }
   }
   let w=clamp(1-Math.exp(-dt*18),.02,1);
   function smooth(o,k,b){o[k]+=w*(b-o[k])}
   // Keep ownership of world transforms with the scene. Spins pivot around the core.
   let pivot=baseY+.42,axis=twirl*(roll?1:0);
   motion.position.set(sideStep+sin(axis)*pivot,jump+lower*-.77+pivot*(1-cos(twirl)),zPos-(roll?0:sin(twirl)*pivot));
   motion.rotation.set(lean+(roll?0:twirl),turnAround+spin,sway+axis,'YXZ');
   motion.scale.set(1-squash*.396,1+squash,1-squash*.396);
   torso.position.set(0,baseY,.0);
   head.position.set(headSlide,headY+headLift+.012*breath,.051+lift);
   smooth(head.rotation,'z',tilt);smooth(head.rotation,'x',nod);smooth(head.rotation,'y',look);
   tongue.visible=smile;
   tongue.scale.y=.07+.015*skip;
   tail.rotation.z=.123+tailLift+tailAmp*sin(tailSpeed*clock);tail.rotation.y=.237+.19*cos(tailSpeed*.813*clock);
   for(let i=0;i<2;i++){
     let j=i?1:-1;
     eyes[i].scale.y=i?blink:blink*(1-wink);
     lids[i].visible=eyes[i].scale.y<.116;eyes[i].visible=!lids[i].visible
     lids[i].scale.y=a==='sleep'||a==='dream'?-.768:1
     ears[i].rotation.z=-earsDown+.04*sin(clock*3.7+j)-jump*.276+earTwitch*j;
     ears[i].rotation.x=.031*breath+.073*step*j;
     let paw=paws[i],foot=feet[i];
     let raised=glance&&i;
     let touch=i?scratch:0;
     smooth(paw.position,'x',j*(.457-handCenter+.079*touch));
     smooth(paw.position,'y',handUp+.245*touch);
     smooth(paw.position,'z',.158+handFront+.189*touch);
     smooth(paw.rotation,'z',j*(raised?2.033+.314*sin(age*11):.195+arms+.072*side*j+pump*j+2.34*touch));
     smooth(paw.rotation,'x',raised?-.312:-.296+step*j*.679-reach-.731*touch);
     smooth(paw.rotation,'y',j*(raised?.081*sin(age*11):.141-.547*reach));
     foot.position.y=.128*limb+max(0,step*j)*.123+sit*.071+toeLift*i+max(0,knee*j)*.189+max(0,backstep*j)*.082;
     foot.position.z=.09+step*j*.182+sit*.146+toeReach*i+knee*j*.128+backstep*j*.183;
     foot.rotation.x=-step*j*.334-sit*.26-toeLift*i*1.54+knee*j*.22+max(0,backstep*j)*.41;
     if(wings[i]){wings[i].rotation.y=.04+.41*flap+.12*breath;wings[i].rotation.z=.097+.113*skip}
   }
 }
 root.name='Puddlekin';
 root.userData={animate,head,torso,eyes,ears,tail,paws,feet,wings,style:s,dispose(){
   for(let x of clean)x.dispose();clean.clear();matLib.clear();
 }};
 animate(0);return root
}
