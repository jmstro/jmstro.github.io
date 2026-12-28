/**
 * Puddlekin Cove
 * The compact asset pack is built from the Blender environment collection.
 * All placements are deterministic. One draw per model regardless of the number
 * of instances keeps the trees, leaves and flowers inexpensive on mobile.
 */
import * as T from './three.module.min.js';

let pack,ready;
const C=h=>new T.Color(h), attrib=(a,n=3)=>new T.BufferAttribute(a,n),TAU=2*Math.PI;
export function loadWorld(){
  if(!ready)ready=fetch(new URL('./assets/world.bin',import.meta.url)).then(r=>{
    if(!r.ok)throw Error('Could not load the island');
    return r.arrayBuffer();
  }).then(bin=>{
    const v=new DataView(bin),len=v.getUint32(0,true);
    const {palette,models}=JSON.parse(new TextDecoder().decode(new Uint8Array(bin,4,len)));
    pack={};
    let o=4+len;
    for(const [id,n,count] of models){
      const p=new Float32Array(n*3),normal=new Int8Array(n*3),swatch=new Uint8Array(n),value=new Uint8Array(n);
      for(let i=0;i<n;i++,o+=12){
        for(let k=0;k<3;k++){
          p[i*3+k]=v.getInt16(o+k*2,true)*.001;
          normal[i*3+k]=v.getInt8(o+6+k);
        }
        swatch[i]=v.getUint8(o+9);value[i]=v.getUint8(o+10);
      }
      const index=new Uint16Array(bin,o,count);
      o+=count*2;
      pack[id]=(repaint={})=>{
        const g=new T.BufferGeometry(),colors=new Float32Array(n*3);
        const tones=palette.map(c=>C('#'+(repaint[c]||c)));
        for(let i=0;i<n;i++){
          const col=tones[swatch[i]], b=(value[i]/255)**1.45;
          colors[i*3]=col.r*b;colors[i*3+1]=col.g*b;colors[i*3+2]=col.b*b;
        }
        g.setAttribute('position',attrib(p));
        g.setAttribute('normal',new T.BufferAttribute(normal,3,true));
        g.setAttribute('color',attrib(colors));
        g.setIndex(attrib(index,1));
        return g;
      };
    }
  }).catch(err=>{ready=null;throw err});
  return ready;
}
const zones=[
  // grass / light / shore / deep water / shallows / tree / unique decoration / canopy / distant meadow
  ['77c856','c9ea77','efbc83','21abbf','7feeda','oak','toad','65be64','5eb999'],
  ['65ca67','afd953','e0c46c','22a3ac','8be6bb','fir','toad','3ba466','3db392'],
  ['fdd584','ffedb1','ffd7a2','0d9ddb','72eee9','palm','rock','4eca70','4ac49e'],
  ['69c5b6','a2ddc0','b1b1ef','3750b2','73d9fb','fir','crystal','40a7a6','7c8bc9'],
  ['d5edfe','f9fcff','a1cff0','73add8','ade3fe','fir','crystal','9dcfe7','99cae1'],
  ['b36455','f8a453','693a54','ed4a37','ffbe46','fir','crystal','f58f35','9d4c57'],
  ['c4c5ec','fff6fe','c1e3ff','88c1ff','e1f3ff','blossom','cloud','f59dbc','a3b3ea'],
  ['ff9fc2','ffcfbc','fff5cd','cf76d1','fbb8e5','blossom','pop','ef6f9d','ff9fbd'],
  ['516795','799acc','80aeef','273977','51acda','blossom','toad','7154b6','5651a2'],
  ['654696','b079d2','efa2e8','301a59','7853db','fir','crystal','794cc1','704ca7']
];
function paintFor(i,z){
  if(i===0)return {};
  const night=i>=8,fire=i===5,snow=i===4,soft=i===6||i===7;
  const dark=({5:'93254c',4:'539fc0',8:'534194',9:'5732a2'})[i]||z[8];
  const tint={
    '67bd48':z[7],'aad746':z[1],'349363':dark,'6bc35a':z[7],
    '2f8663':dark,'339c64':dark,'51b45c':z[7],'86ce55':snow?'f8fdff':z[1],
    '78c941':z[7],'62b759':z[7],'93da4c':z[1],
    'a5db42':z[1],'77cb39':z[7],'5dba4c':z[0],
    '86e1ff':fire?'ff6a39':snow?'ffffff':'77dafa',
    'b984ff':fire?'ffa22b':snow?'88cdf8':'ff7fc9',
    '878eff':fire?'ff525f':snow?'a7f5fc':'a175f9',
    '94f5ee':fire?'ffdf4d':'89ebef',
    'abb8b2':dark,'cbd0b1':z[1]
  };
  if(night||soft)Object.assign(tint,{'fb7ba5':z[7],'ffb5bd':i===8?'b096ff':z[1],'ef6243':night?'62f8f9':'ffa6cc','fffdf6':night?'a692de':'ffffff'});
  return tint;
}

export function makeWorld(index=0){
  const zone=Number(index)|0;
  if(!pack)throw Error('Call loadWorld before makeWorld');
  const root=new T.Group(),inside=zone===10,z=zones[zone]||zones[0],paint=paintFor(zone,z);
  root.name='Island '+zone;
  let state=411+zone*139;
  const rng=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
  const rand=(a,b)=>a+(b-a)*rng();
  const place=new T.Object3D(), draw={},shadowList=[],ticks=[],extras={};
  const surface=new T.MeshLambertMaterial({vertexColors:true});
  function batch(geometry,material,items){
    const m=new T.InstancedMesh(geometry,material,items.length);
    for(let i=0;i<items.length;i++)set(m,i,...items[i]);
    root.add(m);
    return m;
  }
  function set(mesh,i,x,y,d,s=1,a=0,h=s,l=s,tilt=0,col){
    place.position.set(x,y,d);
    place.rotation.set(tilt,a,0,'YXZ');
    place.scale.set(s,h,l);
    place.updateMatrix();
    mesh.setMatrixAt(i,place.matrix);
    if(col)mesh.setColorAt(i,col);
  }
  function put(key,x,y,d,s=1,a=0,h=s,l=s,col=null){
    (draw[key]??=[]).push([x,y,d,s,a,h,l,0,col]);
  }
  function shadow(x,d,w,l=w*.62,y=.008){shadowList.push([x,y,d,w,0,1,l])}
  const sphere=new T.SphereGeometry(1,16,10);
  extras.hill=[sphere,new T.MeshLambertMaterial({color:0xffffff})];
  if(inside){
    put('room',0,0,0);
    const wall=new T.Mesh(new T.PlaneGeometry(48,24),new T.MeshLambertMaterial({color:0xffe3be}))
    wall.position.set(0,9,-4.26);root.add(wall);
    const floor=new T.Mesh(new T.PlaneGeometry(48,40).rotateX(-Math.PI/2),new T.MeshLambertMaterial({color:0xeda873}))
    floor.position.y=-.06;root.add(floor);
  }else{
    const [meadow,sun,sand,water,shallow,tree,signature,canopy,far]=z,night=zone>=8;
    const edge=x=>-4.31+1.201*Math.tanh(x*.75)+.15*Math.sin(2.11*x)-.55*Math.exp(-((x+3.52)**2)/2);
    // Soft, curving outer lip of the island and a path to the front door.
    const N=121,M=65,positions=[],colors=[],indices=[];
    const g=new T.BufferGeometry();
    const base=C('#'+meadow),warm=C('#'+sun),soil=C('#'+sand),trail=C('#f3ce88');
    const bump=(x,d)=>.33*Math.sin(x*2+d)+.37*Math.sin(x*3.1-d*2)+.24*Math.cos(1.3*x+d*4.51);
    for(let k=0;k<M;k++)for(let j=0;j<N;j++){
      const x=j/(N-1)*18-9;
      const y=k===0?-.69:k===1?-.253:k===2?-.091:k===3?-.029:0;
      const d=edge(x)+(k<4?[0,.074,.18,.297][k]:.4+(k-4)*.205);
      const n=k*N+j;
      positions.push(x,y,d);
      const b=bump(x,d),col=base.clone().lerp(warm,.48+b*.49);
      col.lerp(soil,T.MathUtils.clamp((.505-(d-edge(x))+b*.142)*6,0,1));
      if(!zone&&x<.05){
        const center=-1.955+.30*Math.sin(1.58*x+.7);
        const dist=Math.abs(d-center);
        col.lerp(trail,T.MathUtils.clamp((.54-dist+.073*b)*6,0,1)*T.MathUtils.clamp((-x)*1.6,0,1)*T.MathUtils.clamp((x+4.677)*1.7,0,1));
      }
      // Soft, dappled bands of skylight at the tree line and a clear central lawn.
      const rim=T.MathUtils.smoothstep(Math.hypot(x,.9*d),.91,4.18)
      const light=.07*Math.cos(5.2*x+Math.sin(4.3*d))+.068*Math.cos(6.4*d+Math.sin(x*4))+.06*b;
      col.multiplyScalar(1-rim*(.215-light)+.027*b);
      if(y<0)col.multiplyScalar(.63+.114*k);
      colors.push(col.r,col.g,col.b);
      if(j&&k)indices.push(n-N-1,n-1,n,n-N-1,n,n-N);
    }
    g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    g.setIndex(indices);g.computeVertexNormals();
    const garden=new T.Mesh(g,surface);
    garden.receiveShadow=true;garden.name='Garden';root.add(garden);
    // Turquoise lagoon with a drifting field of tapered glints.
    const seaGeo=new T.PlaneGeometry(90,70,45,70).rotateX(-Math.PI/2);
    const seaColors=[],seaPos=seaGeo.attributes.position,deep=C('#'+water),pale=C('#'+shallow);
    for(let i=0;i<seaPos.count;i++){
      const x=seaPos.getX(i),d=seaPos.getZ(i)-9;
      const t=.91-Math.abs(edge(x)-d)*.109+.069*bump(x*.3,d*.21);
      const c=deep.clone().lerp(pale,T.MathUtils.clamp(t,0,1));
      seaColors.push(c.r,c.g,c.b);
    }
    seaGeo.setAttribute('color',new T.Float32BufferAttribute(seaColors,3));
    const sea=new T.Mesh(seaGeo,new T.MeshBasicMaterial({vertexColors:true}));
    sea.position.set(0,-.252,-9);root.add(sea);
    const waves=Array.from({length:90},()=>[rand(-12,12),-.235,rand(-16,-3.8),rand(.12,.51),0,.007,rand(.013,.064)]);
    const streaks=batch(new T.SphereGeometry(1,6,3),new T.MeshBasicMaterial({color:night?'#b2d8ff':'#fffef0',transparent:true,opacity:.688,depthWrite:false}),waves);
    ticks.push(t=>{
      waves.forEach(([x,y,d,w,a,h,l],j)=>set(streaks,j,x+.29*Math.sin(.39*t+j),y,d,w*(.61+.427*Math.sin(1.52*t+j*3.43)),a,h,l));
      streaks.instanceMatrix.needsUpdate=true;
    });
    // Far shore. Keep a low horizon behind the creature's face.
    for(let i=0;i<18;i++){
      const x=(i-8.5)*2.8,d=rand(-22,-16),s=rand(2.35,5.01);
      const y=rand(.95,2.65)+Math.min(1.7,Math.abs(x)*.128);
      put('hill',x,-.529,d,s,0,y,s*.85,C('#'+far).lerp(C('#'+canopy),rand(0,.44)));
      if(i%3!==1)put(zone===2?'palm':'fir',x,y-.97,d,rand(.292,.575),rand(-1,1));
    }
    for(let i=0;i<10;i++){
      const x=(i-4.5)*3.737;
      put('cloud',x,rand(3.09,4.69),rand(-16.32,-9.918),rand(.482,1.321),0,rand(.431,.854),.78);
    }
    // Small, moving point of interest beyond the bridge.
    if(![4,5,6,9].includes(zone)){
      const boat=new T.Mesh(pack.sloop(paint),surface);
      boat.scale.setScalar(.639);
      boat.userData.liveSet=true;root.add(boat);
      ticks.push(t=>{
        boat.position.set(.282+.326*Math.sin(.226*t),-.244+.017*Math.sin(t*1.235),-9.16);
        boat.rotation.set(.033*Math.sin(1.174*t),-.421+.081*Math.cos(t*.287),.042*Math.sin(t*1.447));
      });
    }
    for(let j=0;j<9;j++){
      const x=(j-4)*3.331;
      const y=.852+.734*Math.cos(3.417*j);
      put('hill',x,-.292,-14.757,2.108,0,y+.287,2.188,C('#'+far).lerp(C('#'+canopy),.543));
      put('fir',x+.316,y-.303,-14.714,.184+.092*(j%3));
    }
    put('hill',4.47,-.845,-10.29,3.562,.3,1.652,3.96,C('#'+far));
    for(let i=0;i<5;i++)put(i%2?tree:zone===2?'palm':'fir',2.651+i*.932,.23,-10.1-rng()*2.162,rand(.445,.932),rand(-.354,.474));
    put('bridge',3.968,-.027,-5.095,.904,-.061,1,1.061);
    for(const x of [1.72,2.972,4.943,5.886,-.884,-1.771]){
      const d=edge(x)-.037;
      put('rock',x,-.165,d,rand(.313,.621),rand(-1,1));
    }
    const grove=(x,d,s,key=tree)=>{
      put(key,x,0,d,s,rand(-.148,.147));shadow(x,d,s*2.65,s*1.48);
    };
    if(!zone){
      put('cottage',-2.335,0,-4.253,.897,.358);
      shadow(-2.335,-4.253,4.176,3.277);
      grove(-4.612,-3.478,1.14,'blossom');
      grove(-.908,-4.562,.732,'fir');
      grove(-3.865,-4.994,.736,'fir');
      grove(5.482,-2.341,1.078,'oak');
      for(let i=0;i<2;i++)put('fence',-.592+1.317*i,0,-3.377+i*.792,1.149,-.541);
      put('fence',2.466,0,-2.614,.806,-.094);
      put('fence',4.974,0,-2.531,.76,-.049);
      for(const [x,d,s] of [[-3.36,-2.933,.813],[-5.052,-2.514,.829],[-.85,-3.513,.554],[1.863,-2.504,.641],[4.477,-2.409,.794]])grove(x,d,s,'shrub');
      put('post',-.617,0,-2.897,.671,-.514);
      shadow(-.617,-2.897,.86,.547);
      // A few slow chimney puffs, translucent so the roof retains its silhouette.
      const steam=batch(new T.SphereGeometry(1,8,5),new T.MeshBasicMaterial({color:'#fff8ea',transparent:true,opacity:.447,depthWrite:false}),Array.from({length:5},()=>[0,0,0]));
      steam.frustumCulled=false;
      ticks.push(t=>{
        for(let i=0;i<5;i++){
          const age=(t*.203+i*.2)%1,sz=.201*Math.sin(age*Math.PI)**.56;
          set(steam,i,-3.263-.426*age+.056*Math.sin(t*1.1+i),2.91+1.26*age,-4.182,sz*1.32,0,sz,sz);
        }
        steam.instanceMatrix.needsUpdate=true;
      });
      for(let j=0;j<7;j++){
        const x=-3.257+j*.421,d=-1.962+.33*Math.sin(1.58*x+.7)+.12*(j%2);
        put('slab'+[1,0,1,2,1,0,1][j],x,.005,d,.207,.62*Math.sin(j*3.6),.252,.267);
        shadow(x,d,.578,.487);
      }
    }else{
      for(const [x,d,s] of [[-5.16,-3.31,1.244],[-3.896,-4.511,.918],[-.867,-4.475,.581],[5.176,-2.462,1.135]]){
        grove(x,d,s);
      }
      for(const [x,d,s] of [[-4.183,-2.561,1.058],[-3.427,-2.685,.639],[2.512,-2.446,.87],[4.957,-2.208,1.112],[-.992,-3.681,.619]]){
        grove(x,d,s,signature);
      }
      const landmark=['','treehouse','parasol','geode','igloo','caldera','mill','cupcake','crescent','observatory'][zone];
      const size=[1,.861,1.065,.848,.909,.933,.903,.824,.971,.905][zone];
      put(landmark,-2.487,0,-4.094,size,.215);
      shadow(-2.487,-4.094,3.61,2.709);
      if(zone===6){
        const sails=new T.Mesh(pack.sails(),surface);
        sails.position.set(-2.487+.81*size*Math.sin(.215),2.536*size,-4.094+.81*size*Math.cos(.215));
        sails.scale.setScalar(size);sails.rotation.y=.215;
        sails.userData.liveSet=true;root.add(sails);ticks.push(t=>sails.rotation.z=-t*.56);
      }
      if(zone===3||zone===5||zone===9){
        for(const x of [-6,-4,-1.2,2.7,7.1])put('crystal',x,.15,-9.71,rand(.83,1.65),rand(-1,1));
      }
      if(zone===6){
        for(let j=0;j<15;j++)put('cloud',j*1.356-9,-.194,edge(j*1.356-9)-1.312,.861);
      }
    }
    const blooms=zone===3||zone===4||zone>=8?['frost','frost','daisy']:zone===2||zone===5?['bell','daisy','bell']:['daisy','daisy','bell'];
    for(const s of [-1,1]){
      grove(s*6.331,-.249,1.314);
      grove(s*5.763,1.324,.854,zone===0?'shrub':signature);
      for(let j=0;j<5;j++){
        const x=s*rand(1.188,3.27),d=rand(-3.149,-2.32);
        const size=rand(.52,.84),angle=rand(-.274,.294);
        if(!zone&&s<0&&x>-2.46&&x< -1.05)continue;
        put(blooms[j%3],x,0,d,size,angle);shadow(x,d,.56,.211);
      }
      const row=[[1.421,.716,.548],[1.872,.913,.752],[2.452,.305,.921],[2.668,1.314,.72],[2.931,-.613,.858],[3.821,-1.21,1.01],[4.37,.712,1.21]];
      row.forEach(([x,d,r],i)=>{
        put(blooms[(i+(s===1?1:0))%3],s*x,0,d,r,rand(-.61,.334));shadow(s*x,d,.679,.291);
        put('clover',s*(x-.088),.007,d+.168,.617,i*.749);
        put('petals',s*(x-.244),.008,d+.222,.864,i*1.432);
        shadow(s*(x-.088),d+.168,.511,.299);
        if(i%3===2)put('plant',s*x+.305,0,d-.037,r*.56,rand(-1,1));
      });
      for(let i=0;i<34;i++){
        const x=s*rand(.982,5.217),d=rand(-2.817,1.787);
        if(s<0&&d< -1.353&&!zone)continue;
        put('grass',x,0,d,rand(.228,.783),rand(-2,2));
      }
    }
    // Flowering borders and fallen petals on the verge.
    for(let i=0;i<24;i++){
      const x=(i%2?-1:1)*rand(.651,4.815),d=rand(-2.118,1.68);
      if(!zone&&x<0&&d< -1.496)continue;
      put(i%3?'clover':'petals',x,.008,d,rand(.43,.944),rand(-3,3));
    }
    if(zone===0||zone===1||zone===7||zone>=8){
      put('toad',-4.134,0,-1.77,.679,.007);
      put('toad',4.079,0,-1.819,.562,.117);
      shadow(-4.134,-1.77,1.446,.686);shadow(4.079,-1.819,1.207,.608);
    }
    // Lightweight flutter animation with two independently hinged wings.
    const colorsWing=['#ffc341','#ff788a','#8ee9ff','#fff0ac'];
    const wings=batch(new T.SphereGeometry(1,7,5),new T.MeshBasicMaterial({color:0xffffff}),Array.from({length:8},(_,i)=>[0,0,0,1,0,1,1,0,C(colorsWing[i>>1])]));
    wings.frustumCulled=false;
    ticks.push(t=>{
      for(let j=0;j<4;j++){
        const x=(j%2?-1:1)*(1.79+j*.414)+.642*Math.sin(t*.69+j);
        const y=.825+.482*Math.cos(.834*t+j*4.457)+.059*Math.sin(t*4.99+j);
        const d=-.473-j*.651+.321*Math.cos(t*.393+j);
        const flap=.86*Math.sin(t*14.848+j);
        for(let k=0;k<2;k++){
          const sign=k?1:-1;
          place.position.set(x+sign*.057*Math.cos(flap),y+.051*Math.sin(flap),d);
          place.rotation.set(.13,0,sign*flap);
          place.scale.set(.059,.019,.082);
          place.updateMatrix();wings.setMatrixAt(j*2+k,place.matrix);
        }
      }
      wings.instanceMatrix.needsUpdate=true;
    });
  }
  if(shadowList.length){
    const a=new Uint8Array(32*32*4);
    for(let j=0;j<1024;j++){
      const x=(j%32-15.5)/15.5,y=((j>>5)-15.5)/15.5;
      a.set([255,255,255,Math.round(255*Math.max(0,1-x*x-y*y)**1.75)],j*4);
    }
    const tex=new T.DataTexture(a,32,32);tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
    batch(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:tex,color:'#395139',transparent:true,opacity:.39,depthWrite:false}),shadowList);
  }
  for(const [key,items]of Object.entries(draw)){
    const [geo,mat]=extras[key]||[pack[key](paint),surface];
    const mesh=batch(geo,mat,items);
    mesh.name=key;
    mesh.castShadow=['fir','oak','cottage','post','shrub','fence','bridge','palm','blossom','treehouse','parasol','geode','igloo','caldera','mill','cupcake','crescent','observatory'].includes(key);
    mesh.receiveShadow=['cottage','room','bridge'].includes(key);
  }
  if(inside){sphere.dispose();extras.hill[1].dispose()}
  const snow=zone===4,stars=zone===8||zone===9;
  const motes=Array.from({length:inside?22:snow||stars?110:37},()=>[rand(-6,6),rand(0,4.531),rand(-6,.4),rand(.009,.028)]);
  const lights=batch(new T.SphereGeometry(1,5,3),new T.MeshBasicMaterial({color:snow?'#ffffff':stars?'#a0ffff':'#fff4b7',transparent:true,opacity:inside?.476:.786,depthWrite:false}),motes);
  lights.frustumCulled=false;
  ticks.push(t=>{
    motes.forEach(([x,y,d,s],j)=>{
      const p=(y+t*(snow?-.55:.094))%4.531;
      set(lights,j,x+.291*Math.sin(j+t*.79),p<0?p+4.531:p,d,s*(.687+.302*Math.sin(j+t*2)));
    });
    lights.instanceMatrix.needsUpdate=true;
  });
  root.userData.animate=t=>{for(let i=0;i<ticks.length;i++)ticks[i](t)};
  root.userData.dispose=()=>{
    const used=new Set();
    root.traverse(o=>{
      if(o.isInstancedMesh)o.dispose();
      if(o.geometry)used.add(o.geometry);
      if(o.material){if(o.material.map)used.add(o.material.map);used.add(o.material)}
    });
    for(const item of used)item.dispose();
  };
  root.userData.animate(0);
  return root;
}
