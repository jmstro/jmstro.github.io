// A continuous plush coat across both hemispheres. Duplicate only seam vertices,
// retaining Blender's smooth vertex normals along the edge of each hemisphere.
import * as T from './three.module.min.js';
const {cos,sin,PI}=Math;
export function faceGeometry(g){
 const p=g.attributes.position, n=g.attributes.normal, ix=g.index.array;
 const xyz=Array.from(p.array),normal=Array.from(n.array),uv=[],out=[],seam=new Map();
 for(let i=0;i<p.count;i++)uv.push((p.getZ(i)<0?.75:.25)+p.getX(i)/3.6,.5+p.getY(i)/1.52);
 for(let a=0;a<ix.length;a+=3){
  const rear=p.getZ(ix[a])+p.getZ(ix[a+1])+p.getZ(ix[a+2])<0;
  for(let i=a;i<a+3;i++){
   const k=ix[i];
   if((p.getZ(k)<0)===rear){out.push(k);continue}
   if(!seam.has(k)){
    seam.set(k,xyz.length/3);
    xyz.push(p.getX(k),p.getY(k),p.getZ(k));
    normal.push(n.getX(k),n.getY(k),n.getZ(k));
    uv.push((rear?.75:.25)+p.getX(k)/3.6,.5+p.getY(k)/1.52);
   }
   out.push(seam.get(k));
  }
 }
 for(let [key,array,size] of [['position',xyz,3],['normal',normal,3],['uv',uv,2]])
  g.setAttribute(key,new T.Float32BufferAttribute(array,size));
 g.setIndex(out);return g;
}
function mix(a,b,t){
 const x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);
 return '#'+[16,8,0].map(n=>Math.round(((x>>n)&255)*(1-t)+((y>>n)&255)*t).toString(16).padStart(2,'0')).join('')
}
function canvas(w,h){
 let c=document.createElement('canvas');c.width=w;c.height=h;
 return c
}
function texture(c){const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
function tools(ctx){
 const ellipse=(x,y,a,b,k,angle=0)=>{ctx.beginPath();ctx.ellipse(x,y,a,b,angle,0,PI*2);ctx.fillStyle=k;ctx.fill()};
 const line=(x,y,a,b,...stops)=>{
  let g=ctx.createLinearGradient(x,y,a,b);
  stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g
 };
 function glow(x,y,a,b,color,t,angle=0){
  ctx.save();ctx.globalAlpha*=t;ctx.translate(x,y);ctx.rotate(angle);ctx.scale(a,b);
  const g=ctx.createRadialGradient(0,0,.06,0,0,1);
  g.addColorStop(0,color);g.addColorStop(.55,color+'86');g.addColorStop(1,color+'00');
  ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore()
 }
 function star(x,y,r,k,n=4,f=.38){
  ctx.beginPath();
  for(let i=0;i<2*n;i++){let a=PI*i/n,t=r*(i%2?f:1);ctx.lineTo(x+t*sin(a),y+t*cos(a))}
  ctx.closePath();ctx.fillStyle=k;ctx.fill()
 }
 function heart(x,y,r,k){
  ctx.save();ctx.translate(x,y);ctx.scale(r,r);ctx.beginPath();ctx.moveTo(0,-.94);
  ctx.bezierCurveTo(-2,.47,-.69,1.42,0,.58);ctx.bezierCurveTo(.69,1.42,2,.47,0,-.94);
  ctx.fillStyle=k;ctx.fill();ctx.restore()
 }
 function curve(coords,k){
   ctx.beginPath();ctx.moveTo(coords[0],coords[1]);for(let i=2;i<coords.length;i+=6)ctx.bezierCurveTo(...coords.slice(i,i+6))
   ctx.closePath();ctx.fillStyle=k;ctx.fill()
 }
 return {ellipse,line,star,glow,heart,curve}
}
// Two cached coats of combed fibres. Fine translucent strokes retain the underlying
// designer palette, including bicolor coats and custom dark pigments.
let comb;
function fibres(){
 if(comb)return comb;
 comb=canvas(640,540);
 const ctx=comb.getContext('2d');let seed=812;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 ctx.lineCap='round';
 for(let layer=0;layer<4;layer++){
  ctx.beginPath();ctx.strokeStyle=['#692c4521','#fffadb24','#4c1a392a','#fffcdf4b'][layer];ctx.lineWidth=layer<2?.84:1.42;
  for(let i=0;i<(layer<2?11000:1600);i++){
   let x=rnd()*640,y=rnd()*540,a=2.9*(x/640-.5)+.68*(rnd()-.5),r=(1+4*rnd())*(layer<2?1.25:2.2);
   if(layer>1&&x>179&&x<461&&y>160&&y<396)continue;
   ctx.moveTo(x,y);ctx.lineTo(x+r*sin(a),y+r*cos(a));
  }
  ctx.stroke()
 }
 return comb
}
export function paintedFace(body,accent,s){
 const c=canvas(1280,540),ctx=c.getContext('2d'),{ellipse,line,star,glow,heart,curve}=tools(ctx);
 const shade=mix(body,'#601537',.39),deep=mix(body,'#411128',.56),light=mix(body,'#ffedba',.25);
 let m=s.markings,milk=accent;
 const contrast=(a,b)=>[1,3,5].reduce((t,i)=>t+Math.abs(parseInt(a.slice(i,i+2),16)-parseInt(b.slice(i,i+2),16)),0);
 const mark=contrast(body,milk)<100?mix(body,'#5d2144',.36):milk;
 const peak=mix(mark,'#fffae4',.4);
 for(let back of [false,true]){
  ctx.save();ctx.beginPath();ctx.rect(+back*640,0,640,540);ctx.clip();
  ctx.translate(back?960:320,270);ctx.scale(640/1.8,-540/1.52);
  ctx.fillStyle=line(0,-.73,0,.73,shade,mix(body,shade,.48),body,body,light);ctx.fillRect(-1,-1,2,2);
  glow(0,.255,.74,.45,'#fff5ca',.12);
  const tabby=line(0,.343,0,.72,deep,shade,mix(shade,body,.36));
  for(let j of [-1,1]){
   ctx.save();ctx.scale(j,1);
   glow(.63,.16,.16,.366,'#722540',.095,-.8);
   if(m===0||m===8){
    curve([.108,.73,.176,.733,.24,.674,.14,.442,.063,.55,.103,.623,.108,.73],tabby);
    curve([.234,.717,.278,.672,.357,.67,.232,.508,.209,.562,.259,.65,.234,.717],tabby);
    if(m===0)curve([.891,.315,.791,.267,.757,.312,.635,.183,.788,.205,.768,.135,.891,.126],mix(shade,body,.17));
   }
   if(m===2){
    curve([.557,.568,.489,.501,.459,.446,.376,.345,.42,.352,.516,.395,.5,.373,.472,.333,.451,.305,.421,.208,.48,.276,.565,.368,.606,.475,.54,.45,.502,.431,.485,.439,.53,.51,.537,.53,.557,.568],mark);
    star(.625,.288,.039,peak);star(.296,.428,.022,peak)
   }
   if(m===3)curve([0,-.069,.095,.248,.517,.368,.709,.272,.614,.236,.608,.21,.606,.186,.702,.188,.683,.163,.734,.157,.62,.11,.658,-.066,.531,-.155,.35,-.26,.154,-.243,0,-.069],line(0,-.154,0,.27,shade,deep,mix(shade,body,.27)));
   if(m===4){star(.214,.394,.102,mark,5,.53);star(.562,.237,.053,mark);star(.44,.388,.049,peak);star(.07,.53,.024,peak)}
   if(m===7){
    for(let [x,y,r] of [[.655,.299,.084],[.553,.44,.057],[.461,.338,.032],[.324,.485,.079],[.182,.391,.038],[.761,.022,.059]]){
     ellipse(x,y,r,.88*r,shade,.45);ellipse(x-r*.02,y+r*.11,r*.55,r*.46,mark,.45)
    }
   }
   if(m===8)for(let i=0;i<3;i++){
    let y=.429-.197*i;
    curve([.86,y+.016,.763,y+.043,.651,y+.032,.495,y-.104,.661,y-.092,.808,y-.034,.86,y-.12],shade)
   }
   if(m===9)curve([0,-.133,.095,.094,.246,.456,.492,.324,.804,.119,.552,-.305,.35,-.327,.19,-.398,.028,-.277,0,-.133],mark);
   if(m===10){
    for(let [x,y,r] of [[.422,.401,.067],[.188,.508,.036],[.586,.254,.028]]){
     for(let i=0;i<5;i++)ellipse(x+r*cos(i*PI*.4),y+r*sin(i*PI*.4),r*.85,r*.58,mark,i*PI*.4);
     ellipse(x,y,r*.71,r*.71,'#ed993f');ellipse(x-.004,y+.009,r*.566,r*.51,'#ffda65')
    }
   }
   if(m===13){ellipse(.687,.17,.156,.26,mark,.342);ellipse(.402,.421,.111,.135,mark,.339);ellipse(.172,.262,.035,.042,mark);ellipse(.576,.486,.034,.048,mark)}
   if(m===14){ellipse(.114,.438,.081,.164,mark,-.89);ellipse(.087,.304,.08,.055,mark,.49);ellipse(.152,.452,.035,.066,peak,-.94);ellipse(.111,.307,.029,.02,peak)}
   ctx.restore()
  }
  if(m===0||m===8)curve([-.044,.782,-.086,.592,-.027,.444,0,.361,.027,.444,.086,.592,.044,.782],tabby);
  if(back&&m===5)curve([-.134,.801,-.255,.556,-.011,.401,0,.366,.011,.401,.255,.556,.134,.801],mark);
  if(!back&&m===5)curve([-.134,.801,-.255,.556,-.011,.401,-.205,-.099,-.152,-.213,.152,-.213,.205,-.099,.011,.401,.255,.556,.134,.801],mark);
  if(m===6){heart(0,.399,.168,mark);ellipse(-.079,.46,.04,.023,peak,.56);star(.212,.341,.037,mark);star(-.203,.385,.022,mark)}
  if(m===11){
   curve([-.199,.461,-.145,.413,-.091,.409,0,.554,.091,.409,.145,.413,.199,.461,.181,.432,.142,.312,.133,.303,.024,.32,-.024,.32,-.133,.303,-.142,.312,-.181,.432,-.199,.461],mark);
   star(0,.404,.054,body);for(let i=-1;i<=1;i++)ellipse(i*.211,i?.487:.589,.025,.025,mark)
  }
  if(m===12){curve([.059,.554,-.228,.533,-.144,.162,.097,.304,-.014,.305,-.102,.473,.059,.554],mark);star(.131,.484,.06,mark);star(.103,.393,.022,peak)}
  if(m===14)ellipse(0,.361,.022,.111,shade);
  const bib=line(0,-.69,0,-.045,mix(milk,'#9c4f69',.22),milk,mix(milk,'#fff7df',.13));
  if(back){
   curve([-.9,-.334,-.779,-.389,-.655,-.41,-.533,-.397,-.387,-.395,-.22,-.594,0,-.594,.22,-.594,.387,-.395,.533,-.397,.655,-.41,.779,-.389,.9,-.334,1,-.994,-1,-.994,-.9,-.334],bib)
  }else{
   curve([-.9,-.334,-.656,-.444,-.405,-.416,-.255,-.209,-.186,-.114,-.148,-.049,0,-.049,.148,-.049,.186,-.114,.255,-.209,.405,-.416,.656,-.444,.9,-.334,1,-.994,-1,-.994,-.9,-.334],bib);
   glow(0,-.204,.24,.145,'#912348',.174);
   for(let j of [-1,1]){
    ctx.save();ctx.scale(j,1);
    glow(.354,.041,.272,.246,'#60253f',s.eyes===13?.11:.199);
    glow(.497,-.19,.232,.141,'#f53e62',.58,.16);
    glow(.495,-.195,.146,.08,'#ff928b',.65,.165);
    for(let i=0;i<3;i++)ellipse(.449+.046*i,-.214+i*.009,.0088,.022,'#ffeec18c',-.39);
    if(m===1){
     for(let [x,y] of [[.414,-.148],[.506,-.164],[.594,-.214],[.563,-.108],[.644,-.155]])ellipse(x,y,.02,.02,deep);
    }else{
     ellipse(.555,-.134,.017,.014,'#fff9dbd4');ellipse(.617,-.161,.01,.011,'#fff9dbc2')
    }
    ctx.restore()
   }
  }
  for(let j of [-1,1]){
   if(s.coat===5||s.coat===10)for(let i=0;i<7;i++){
    let a=.265+i*.172,x=.751*cos(a)*j,y=.671*sin(a);
    if(s.coat===10)ellipse(x,y,.035,.022,mark,a*j-PI/2);
    else{ctx.beginPath();ctx.moveTo(x-.038,y+.015);ctx.quadraticCurveTo(x,y-.039,x+.038,y+.015);ctx.lineWidth=.014;ctx.strokeStyle=mark;ctx.stroke()}
   }
   if(s.coat===4)for(let i=0;i<3;i++)ellipse(.74*j,(i-1)*.192,.075,.017,mark,.52*j)
  }
  if(![5,11].includes(s.coat)){
   ctx.globalAlpha=[1,.39,1,.95,.6,0,1,.8,1,.85,.77,0,.5,.85,.54][s.coat]??1;
   ctx.drawImage(fibres(),-.9,-.76,1.8,1.52)
  }
  ctx.restore()
 }
 return texture(c);
}
// A dark limbal ring, radial pigment, a larger dark pupil, reflected sky and
// bright caustics read as glassy eyes even at sticker scale.
export function paintEye(eye,iris){
 const c=canvas(224,224),ctx=c.getContext('2d'),{ellipse,line,star,glow,heart,curve}=tools(ctx);
 ctx.translate(112,112);ctx.scale(111,111);
 const indigo=mix(iris,'#18122d',.81),sun=mix(iris,'#ffeb93',.56),ice=mix(iris,'#affafa',.41);
 ctx.fillStyle=line(0,-.84,0,.984,'#221628','#25192e',mix(iris,'#3f2035',.69));ctx.fillRect(-1,-1,2,2);
 const water=ctx.createRadialGradient(-.041,-.229,.2,.02,.02,.933);
 [indigo,mix(iris,'#301e4d',.57),iris,sun,mix(iris,'#50213e',.48)].forEach((k,i)=>water.addColorStop([0,.33,.63,.83,1][i],k));
 ellipse(0,.029,.895,.904,water);
 for(let i=0;i<37;i++){
  const t=PI*2*i/37,r=.72+.041*sin(i*4.11);
  ellipse(sin(t)*r,.031+cos(t)*r,.015,.055+.09*cos(i*3.23)**2,i%2?'#ffffe039':'#3e235a31',-t)
 }
 const veil=line(0,-.854,0,.75,'#180f28','#24173eac','#2d0a4200');
 ellipse(0,.029,.91,.917,veil);
 const pw=[.63,.774,.652,.695,.716,.36,.54,.627,.699,.742,.696,.652,.556,.75,.62][eye]??.63;
 const pupil=line(0,-.61,0,.662,'#17142d','#140d21',mix(iris,'#201028',.82));
 ellipse(0,-.087,pw,.53+pw*.233,pupil);
 if(eye===4){ctx.save();ctx.scale(1,-1);heart(0,-.065,.468,line(0,-.366,0,.455,'#ff467e','#ff9fba','#ffebe8'));ctx.restore()}
 if(eye===2||eye===7)star(.04,.067,.486,line(0,-.36,0,.496,'#fffef6','#ffd687'),eye===7?5:4,eye===7?.526:.387);
 if(eye===10){
  curve([0,-.505,.076,-.31,.232,-.089,.355,.013,.19,.21,.106,.271,0,.489,-.145,.245,-.183,.211,-.348,.027,-.253,-.075,-.094,-.35,0,-.505],line(0,-.445,0,.48,'#afffff',iris,'#ffffda'));
  star(.324,.247,.107,'#ffec98')
 }
 if(eye===8)curve([.278,-.361,-.446,-.573,-.629,.49,.251,.427,-.318,.265,-.227,-.21,.278,-.361],'#ffebbc');
 glow(0,-.52,.8,.39,'#9ceaff',.21);
 glow(-.111,.756,.444,.127,sun,.46);
 glow(.336,.629,.201,.152,ice,.5);
 // A broad upper reflection and two sharp light sources on the curved surface.
 ellipse(-.148,-.54,.587,.232,line(0,-.81,0,-.31,'#cbf6ff4d','#9b94fc00'),-.099);
 const x=eye===3?-.425:-.346,y=eye===1?-.37:-.426,r=eye===9?.291:eye===11?.238:.214;
 glow(x,y,r*1.62,r*1.6,'#fffcff',.36);
 ellipse(x,y,r,r*.902,'#fffeff',-.4);
 ellipse(.341,.317,.087,.087,'#fffff1');ellipse(.524,.169,.042,.042,'#ffffffcf');
 if(eye!==13)ellipse(-.459,.599,.114,.041,'#fffdc393',.49);
 if([2,4,7,9,10,11].includes(eye))star(.513,-.373,.144,'#fff8dc');
 if(eye===6||eye===9||eye===14)ellipse(.086,-.628,.082,.078,'#ecfffcf2');
 return texture(c)
}
