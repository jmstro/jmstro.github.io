// Puddlekin Cove • touch-first arcade. Games keep all transient state inside one session.
export const games = [
  ['Agility Course','footprints','Leap over the obstacles on the seaside trail.'],
  ['Hide and Seek','eye','Look for two ears peeking out of the bushes.'],
  ['Treasure Hunt','gem','Dig for buried treasure with hot and cold clues.'],
  ['Pet Racing','flag','Alternate paws to dash ahead of a tiny rival.'],
  ['Bubble Pop','bubbles','Pop the sparkling bubbles before they float away.'],
  ['Fishing','fish','Cast your line and wait for a bite.'],
  ['Cooking','chef-hat','Follow the recipe to mix a tasty fruit bowl.'],
  ['Pet Salon','bath','Shampoo, rinse and fluff your pet’s fur.'],
  ['Diving','waves','Swim after pearls and dodge the jellyfish.'],
  ['Balloon Adventure','wind','Steer your balloon through floating stars.'],
  ['Trick Training','paw-print','Watch the trick sequence and repeat it.'],
  ['Snowball Battle','snowflake','Tag snow friends before they duck.'],
  ['Gardening','sprout','Plant, water and harvest a rainbow garden.'],
  ['Photography','camera','Catch a perfect pose inside the viewfinder.'],
  ['Playground Builder','hammer','Pick six obstacles, then test your own course.']
].map(([name,icon,description])=>({name,icon,description}));

const ink='#164960', coral='#ff786d',sun='#ffce53',mint='#24baa7',ivory='#fffcee',sea='#40c7d1',purple='#a578e7',TAU=2*Math.PI;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), rnd=n=>Math.floor(Math.random()*n);
export function playGame(index,div,options={}){
  const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d');
  canvas.style.cssText='display:block;width:100%;height:100%;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;cursor:pointer;border-radius:inherit;outline-offset:-4px';
  canvas.tabIndex=0;canvas.setAttribute('aria-label',games[index].name+'. '+games[index].description);
  div.replaceChildren(canvas);
  let W=780,H=490,C=W/2,last=0,id,paused=false,done=false,finishAt=0,finalScore,caption;
  const {sin,cos,PI,hypot}=Math; let c=ctx;
  const level=clamp(Number(options.level)||1,1,6),speed=1+(level-1)*.055;
  const sound=(e='pop')=>options.sound?.(e);
  function size(){
    let w=canvas.clientWidth||div.clientWidth,h=canvas.clientHeight||div.clientHeight;
    if(!w||!h)return;
    let scale=Math.min(h/480,w/375);
    W=w/scale;H=h/scale;C=W/2;
    const ratio=Math.min(2,devicePixelRatio||1);
    canvas.width=w*ratio;canvas.height=h*ratio;c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  }
  const ro=new ResizeObserver(size);ro.observe(canvas);size();
  function fill(col,stroke,lw=2){if(col){c.fillStyle=col;c.fill()}if(stroke){c.lineWidth=lw;c.strokeStyle=stroke;c.stroke()}}
  function dot(x,y,r,col,stroke,lw){c.beginPath();c.arc(x,y,Math.max(.01,r),0,TAU);fill(col,stroke,lw)}
  function oval(x,y,w,h,col,a=0){c.beginPath();c.ellipse(x,y,w,h,a,0,TAU);fill(col)}
  function box(x,y,w,h,r,col,stroke,lw){c.beginPath();c.roundRect(x,y,w,h,r);fill(col,stroke,lw)}
  function line(x,y,X,Y,col,lw=3){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);fill(null,col,lw)}
  function poly(pts,col,stroke,lw){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();fill(col,stroke,lw)}
  function star(x,y,r,col=sun,n=5,rot=0){const a=[];for(let i=0;i<n*2;i++){const t=PI*i/n+rot,d=i%2?r*.5:r;a.push([x+d*sin(t),y-d*cos(t)])}poly(a,col)}
  function gradient(y,h,a,b){let f=c.createLinearGradient(0,y,0,y+h);f.addColorStop(0,a);f.addColorStop(1,b);return f}
  function txt(s,x,y,size=20,col=ink,max=W,align='center'){
    c.font='800 '+size+'px "Nunito", "Trebuchet MS", sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y,max)
  }
  function local(x,y,k,a,fn){c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);fn();c.restore()}
  function pet(x,y,r,a=0,flip=false){
    const p=options.portrait;
    local(x,y,1,a,()=>{
      if(flip)c.scale(-1,1);
      if(p&&p.width&&p.complete!==false&&p.naturalWidth!==0){c.drawImage(p,-r,-r,r*2,r*2);return}
      for(let s of [-1,1]){
        dot(r*.52*s,-r*.47,r*.32,options.color||coral);dot(r*.52*s,-r*.47,r*.21,'#ffc4aa')
      }
      oval(0,0,r*.83,r*.66,gloss(0,0,r,'#ffdc87',options.color||coral,'#c44862'));
      oval(0,.25*r,.52*r,.41*r,ivory);
      for(let s of [-1,1]){
        dot(s*r*.33,-r*.05,r*.125,ink);dot(s*r*.33-r*.039,-r*.1,r*.04,ivory);
        oval(s*r*.51,.11*r,.099*r,.061*r,'#ff9e8e');
        c.beginPath();c.arc(s*r*.081,r*.235,.081*r,0,Math.PI);fill(null,ink,.033*r);
      }
      oval(0,r*.18,r*.1,r*.06,ink)
    })
  }
  function paw(x,y,r,col=ink){oval(x,y+r*.31,r*.61,r*.48,col);for(let j=0;j<4;j++){let u=j-1.5;oval(x+u*r*.45,y-r*(.61-Math.abs(u)*.25),r*.19,r*.27,col,u*.26)}}
  function pill(x,y,w,h,col,title,fg=ink){
    box(x-w/2,y-h/2+5,w,h,h/2,'#15485e33');box(x-w/2,y-h/2,w,h,h/2,col,'#ffffffb3',2);
    line(x-w*.29,y-h*.39,x+w*.29,y-h*.39,'#ffffff84',3)
    if(title)txt(title,x,y+1,Math.min(23,h*.45),fg,w-14)
  }
  // Layered, hand-drawn town behind the playfield. Cache the town as a single
  // backing store so that high-DPI tablets only need to paint moving details.
  let backdrop,backdropKey;
  function gloss(x,y,r,light,body,shade){
    let a=c.createRadialGradient(x-r*.33,y-r*.51,r*.03,x,y,r);
    a.addColorStop(0,light);a.addColorStop(.62,body);a.addColorStop(1,shade);return a;
  }
  function glint(x,y,r){oval(x-r*.36,y-r*.49,r*.2,r*.092,'#fffef2c2',-.66);dot(x-r*.62,y-r*.24,.063*r,'#fff')}
  function cloud(x,y,k){local(x,y,k,0,()=>{
    for(let s=1;s>=0;s--){
      c.save();c.translate(0,6*s);
      c.fillStyle=s?'#b6e4ee':'#fffcf1';c.beginPath();c.moveTo(-43,19);
      c.bezierCurveTo(-67,17,-60,-17,-38,-14);c.bezierCurveTo(-26,-42,7,-38,14,-14);
      c.bezierCurveTo(24,-23,39,-15,39,-7);c.bezierCurveTo(63,-14,64,20,41,19);c.fill();c.restore();
    }
    dot(-73,17,5,'#fffcf1');dot(68,-2,5,'#fff');
  })}
  function flower(x,y,r,hue){
    for(let a=0;a<TAU-.01;a+=TAU/5)oval(x+r*.58*sin(a),y+r*.58*cos(a),r*.407,r*.5,hue,-a);
    dot(x,y+1,r*.42,'#d68529');dot(x,y,r*.37,sun);dot(x-r*.09,y-r*.12,r*.1,ivory)
  }
  function village(x,y,k){
    local(x,y,k,0,()=>{
      oval(7,1,143,20,'#52b3a0');oval(5,-6,135,18,'#a9d765');
      for(let j=0;j<8;j++){
        let X=j*31-100;
        box(X-4,-49,8,40,2,'#ab6b41');
        for(let b=0;b<3;b++)oval(X,-34-b*17,18-b*2,19,['#318e8d','#47ada1','#79c795'][b]);
      }
      for(let j=0;j<4;j++){
        local(-76+j*47,-6-7*sin(j),.89+cos(j)*.1,0,()=>{
          box(-22,-32,44,32,4,gradient(-32,29,'#f4af7c','#ffefc2'));
          box(7,-55,9,22,2,'#cc7559');box(5,-56,13,5,2,ivory);
          poly([[-29,-29],[0,-59],[29,-29]],['#ed7069','#ac6b89','#f6a458','#278f98'][j]);
          line(-27,-30,0,-57,ivory,3);line(27,-30,0,-57,ivory,3);
          box(-6,-18,12,18,[6,6,0,0],'#468f9a');dot(3,-8,1.3,ivory);
          for(let s of [-1,1]){box(s*14-4,-19,8,9,2,'#ffdc70','#b96e4e',2);line(s*14-5,-9,s*14+5,-9,'#d36c4e')}
          dot(0,-37,5,'#affafa',ivory,2);
        })
      }
      for(let j=0;j<12;j++)oval(j*20-100,-3,10,7,j%2?'#58c581':'#7bd458');
    })
  }
  function beacon(x,y,k){
    local(x,y,k,0,()=>{
      oval(-7,-1,81,16,'#418f98');oval(-8,-10,70,14,'#91ce71');
      poly([[-22,-12],[-12,-104],[12,-104],[22,-12]],'#fff8d3');
      for(let i=0;i<3;i++){let r=14+i*3,h=-96+i*32;poly([[-r,h],[r,h],[r+1.5,h+14],[-r-1.5,h+14]],'#f77559')}
      box(0,-101,12,88,0,'#a3465422');box(-6,-30,12,20,[6,6,0,0],'#34647a');
      for(let i=0;i<2;i++)dot(0,-74+i*30,4,'#306d84');
      box(-13,-124,26,22,3,'#ffda74','#376387',4);line(0,-122,0,-101,ivory,3);
      box(-22,-104,44,6,3,'#317385');poly([[-20,-125],[0,-141],[20,-125]],coral);dot(0,-141,4,'#ffcd51');
      for(let s of [-1,1])for(let i=0;i<3;i++)dot(s*(30+i*12),-13,16-i*3,i%2?'#74bb67':'#58af70')
    })
  }
  function backdropArt(theme){
    let snow=theme==='snow',warm=theme==='air'||theme==='sand';
    box(0,0,W,H,0,gradient(0,H*.54,snow?'#7996d6':warm?'#96baf6':'#50c6ea',warm?'#ffe8ad':snow?'#f8edff':'#e0fff2'));
    let x=W*.786,y=H*.245;
    dot(x,y,104,gloss(x,y,104,'#fff9b9ae','#fff3ac44','#fff9b900'));
    local(x,y,.86,0,()=>{for(let j=0;j<14;j++){c.rotate(TAU/14);line(0,53,0,59,'#fff8b9',4)}
      dot(0,0,43,gradient(-43,85,'#fff9be','#ffc964'),'#fff7d8',3);glint(0,0,43)});
    for(let i=0;i<6;i++)cloud((i*.243+.06)%1*W,94+i%3*27,.52+i%3*.21);
    if(theme==='air')return;
    for(let i=-1;i<Math.ceil(W/114)+1;i++){
      let x=i*114,y=H*.56;
      oval(x,y,152,91+31*cos(i*2.4),snow?'#c2dcf1':'#81d7cc');
      oval(x+33,y,117,75+23*sin(i*1.4),snow?'#e3f9ff':'#54b9ac');
      for(let j=0;j<5;j++)oval(x+j*15,y-40-j*4,15,24+j%3*6,snow?'#9fcae3':'#6ecaba');
    }
    box(0,H*.48,W,H,0,gradient(H*.48,H*.53,snow?'#b5e7f8':'#49d9d5',snow?'#77b1da':'#0876b7'));
    for(let i=0;i<80;i++){
      let X=(i*197.5+24)%(W+120)-70,Y=H*.49+i*79%(H*.51);
      oval(X,Y,7+i%4*19,2+i%4,i%2?'#bdfeec3e':'#196ea620')
    }
    let k=Math.min(W/680,H/550,1);
    village(.17*W,.49*H,k);beacon(.881*W,.508*H,k);
    for(let i=0;i<5;i++){
      const X=W*(.26+.068*i),Y=H*.265-22*sin(i*1.22);
      c.beginPath();c.moveTo(X-10,Y-2);c.quadraticCurveTo(X-3,Y-4,X,Y+4);c.quadraticCurveTo(X+3,Y-4,X+10,Y-2);fill(null,'#237b8c98',2)
    }
  }
  function sky(theme='grass',p=0){
    const snow=theme==='snow',key=[theme,canvas.width,canvas.height].join('-');
    if(backdropKey!==key){
      backdrop=document.createElement('canvas');backdrop.width=canvas.width;backdrop.height=canvas.height;
      c=backdrop.getContext('2d');c.scale(backdrop.width/W,backdrop.height/H);c.lineCap='round';c.lineJoin='round';
      backdropArt(theme);c=ctx;backdropKey=key
    }
    c.drawImage(backdrop,0,0,W,H);
    if(theme==='air')return;
    for(let i=0;i<(theme==='sea'?40:12);i++){
      let x=(i*143.4+t*(i%2?15:7))%(W+35)-20,Y=H*.51+(47*i)%(H*.46);
      line(x,Y,x+10+i%17,Y,'#ffffff6b',2);if(i%5===0)star(x,Y,4+2*sin(i+t*3),'#fffdeeb7',4)
    }
    if(!snow){
      local((t*8+W*.71)%(W+80)-40,H*.504+2*sin(t*2),.82,.08*sin(t*2),()=>{
        line(0,-36,0,0,ink,2);poly([[-3,-37],[-24,-6],[-3,-6]],ivory);poly([[3,-27],[20,-7],[3,-7]],sun);
        poly([[-27,-3],[25,-3],[17,6],[-18,6]],coral);line(-20,8,26,8,'#ffffffaa',3);
        poly([[0,-36],[0,-46],[17,-42]],coral);for(let i=-1;i<2;i++)dot(i*12,1,2,ivory)
      })
    }
    if(theme==='sea')return;
    const base=theme==='trail'?H*.72:H*.55;
    oval(C,H*1.22-8,W*1.31,H*1.22-base,snow?'#f1f9fe':'#fff8c3');
    oval(C,H*1.22,W*1.31,H*1.22-base,gradient(base,H-base,snow?'#f6ffff':theme==='sand'?'#ffecae':'#d3ee79',snow?'#a7d3ff':theme==='sand'?'#ffba76':'#4cba85'));
    if(theme==='grass'||theme==='snow'){
      for(let j of [-1,1]){
        local(j<0?8:W-8,H*.636,Math.min(W/760,1),j*.085,()=>{
          box(-15,-127,30,124,16,'#a36a4d');line(-7,-118,-7,-27,'#ecaa6e',6);
          for(let q=0;q<3;q++){
            const y=-97-q*34,r=77-q*12;
            oval(0,y,r,43,snow?'#679cb2':'#289577');
            oval(-6,y-13,r-6,34,gradient(y-46,62,snow?'#ffffff':'#caf36a',snow?'#bddeed':'#49bd72'));
            if(!snow)fruit((q%2?25:-30),y+6,14,q)
          }
        })
      }
    }
    for(let i=0;i<52;i++){
      const x=((i*132.4+i*i*35.53-p)%(W+85)+W+85)%(W+85)-45, y=base+21+i*43%(H-base);
      if(snow||theme==='sand')oval(x,y,i%8+2,2,snow?'#a8d8ed':'#f7c875');
      else if(i%5===0)flower(x,y,i%3+7,i%2?ivory:coral);
      else {oval(x-3,y,2,6,'#55aa65',-.6);oval(x+3,y,2.2,8,'#86d468',.43)}
    }
  }
  function bubble(x,y,r,col='#d4faff77'){
    dot(x,y,r,col);
    const f=c.createRadialGradient(x,y,r*.28,x,y,r);
    f.addColorStop(0,'#ffffff00');f.addColorStop(.66,'#87f8ff26');f.addColorStop(.94,'#ffe5fb8c');f.addColorStop(1,'#ffffffdd');
    dot(x,y,r,f,'#ffffffdb',Math.min(2.2,r*.18));
    if(r>10){
      c.beginPath();c.arc(x,y,r*.84,.26,1.55);fill(null,'#ffa7d885',r*.089);
      c.beginPath();c.arc(x,y,r*.84,3.65,4.65);fill(null,'#f8fffa',r*.093);
      dot(x+r*.51,y+r*.34,r*.075,'#fffdf6db')
    }
    glint(x,y,r)
  }
  function fruit(x,y,r,i){
    local(x,y,r/27,0,()=>{
      let sw=[['#ffba78','#ff5b5e','#c93157'],['#e0a4ff','#8964d3','#5d37a4'],['#fff9a2','#ffa434','#ff6b31'],['#edff7a','#8bd653','#37a661']][i%4];
      if(i===1){
        for(let [x,y] of [[0,14],[-6,3],[7,4],[-12,-7],[11,-7],[0,-9]]){
          dot(x,y,9,gloss(x,y,9,...sw));glint(x,y,9)}
      }else{
        let f=gloss(0,1,23,...sw);
        if(i===2){dot(0,2,20,f);for(let j=0;j<8;j++)dot(10*cos(j),4+10*sin(j),1,'#ffe188')}
        else {oval(-6,3,15,18,f,-.22);oval(6,3,15,18,f,.22)}
        glint(0,3,20);dot(9,7,1.5,'#fff0b8a0');dot(5,11,1,'#fff7d092')
      }
      line(0,-12,-4,-22,'#704936',3);
      oval(6,-20,10,5,gradient(-25,11,'#9bea47','#15946b'),-.57);line(0,-16,10,-22,'#337e36',1)
    })
  }
  function fish(x,y,k,hue,flip=false){
    local(x,y,k,.05*sin(t*5+x*.07),()=>{
      if(flip)c.scale(-1,1);
      const f=gloss(0,1,22,'#fff8de',hue,'#21477a');
      for(let s of [-1,1])oval(-25,s*6,11,5,hue,s*.64);
      oval(-2,-9,10,12,hue,-.37);oval(0,0,24,16,f);oval(-2,6,17,8,'#fff7d88a');
      for(let i=0;i<3;i++){c.beginPath();c.arc(-23+i*6,-3,10,0,1.34);fill(null,'#fff2e68f',2)}
      oval(-7,5,10,4,hue,-.63);dot(12,-3,6,ivory);dot(13,-3,4,ink);dot(12,-5,1.5,'white');
      c.beginPath();c.arc(17,3,3,.22,2.93);fill(null,ink,1.6);oval(9,4,3,1.6,'#ff9999')
    })
  }
  let t=0,dt=0,g=0,miss=0,pressed=false,down=false,move=false,px=0,py=0,particles=[],label='',goal='',hint='',hintUntil=0,activeId;
  function pointer(e){let b=canvas.getBoundingClientRect();px=(e.clientX-b.left)*W/b.width;py=(e.clientY-b.top)*H/b.height}
  canvas.onpointerdown=e=>{if(activeId!=null||done)return;e.preventDefault();activeId=e.pointerId;canvas.setPointerCapture(activeId);pointer(e);down=pressed=move=true};
  canvas.onpointermove=e=>{if(e.pointerId===activeId){pointer(e);move=true}};
  canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=e=>{if(activeId===e.pointerId){down=false;activeId=null}};
  const near=(x,y,r)=>hypot(x-px,y-py)<r;
  const within=(x,y,w,h)=>Math.abs(px-x)<w*.5&&Math.abs(py-y)<h*.5;
  function burst(x,y,col=sun,num=12){
    for(let i=0;i<num;i++)particles.push({x,y,vx:(Math.random()-.5)*225,vy:-30-Math.random()*190,a:Math.random()*TAU,k:Math.random()*6+4,col:i%3?col:ivory,l:.8})
  }
  function say(msg,s=.8){hint=msg;hintUntil=t+s}
  function got(x,y){g++;sound();burst(x,y)}
  function wrong(msg='Try again!'){miss++;sound('tap');say(msg)}
  function end(score,text){
    if(done)return;done=true;finishAt=t+.82;finalScore=clamp(Math.round(score),20,100);caption=text;
    sound('yay');burst(C,H*.55,sun,42)
  }
  function hud(){
    const w=Math.min(W-18,690),x=C-w/2;
    box(x,12,w,52,26,'#15485e1f');box(x,8,w,52,26,'#fffef6f7');
    dot(x+29,34,22,'#c5f1e8');pet(x+29,33,23);
    txt(t<hintUntil?hint:label,x+54+(w-149)/2,35,21,t<hintUntil?'#985218':ink,w-154);
    box(x+w-92,15,84,38,19,'#ffe8a1');txt(String(goal),x+w-50,35,20,ink,74)
  }
  // Seaside trail and player-built obstacle courses.
  let authored=Array.isArray(options.course)?options.course.slice(0,6).map(n=>clamp(Math.floor(Number(n)||0),0,3)):[];
  let course=index===14?authored:Array.from({length:8},(_,j)=>j===0?0:rnd(4)),edit=index===14,selected=0;
  while(course.length<6)course.push(course.length%4);
  function obstacle(type,x,y,k){
    local(x,y,k,0,()=>{
      oval(0,1,32,6,'#16496035');
      if(type===0){box(-25,-37,50,36,8,'#ba724d','#8c593f');box(-26,-39,52,12,4,'#f0ab64');line(-15,-6,15,-24,'#efa968',6);line(14,-6,-15,-24,'#efa968',6)}
      if(type===1){poly([[-35,0],[25,-37],[25,0]],'#ed854c','#ac6348');line(-34,-2,25,-39,sun,7);star(9,-12,8,ivory)}
      if(type===2){box(-26,-42,9,43,4,ivory);box(17,-42,9,43,4,ivory);box(-32,-39,64,15,6,coral);for(let i=-20;i<25;i+=16)line(i,-36,i-5,-28,ivory,5)}
      if(type===3){dot(0,-25,23,'#d4fcff8c','#6a54ce',9);dot(0,-25,23,null,'#ba97fe',5);star(-18,-42,9,sun)}
      if(type===0){
        for(let d of [-1,1]){for(let Y of [-33,-7])dot(d*19,Y,2,'#76452d');line(22*d,-26,22*d,-5,'#e39562',3)}
        line(-22,-37,22,-37,'#ffe9b5',2)
      }else if(type===1){
        for(let j=1;j<6;j++)line(-35+j*9,-j*5.6-4,-31+j*9,-j*5.6-1,ivory,2);dot(18,-24,2,'#984331')
      }else if(type===2){for(let d of [-1,1]){dot(d*21,-43,6,sun);box(d*21-9,-5,18,6,3,'#3b8296')}}
      else{for(let j=0;j<7;j++)dot(23*cos(j*.82),-25+23*sin(j*.82),2,'#fff6a1');glint(0,-25,23)}
    })
  }
  let run=0,jump=-10,passed=0,bumped=-10;
  function trail(){
    if(edit){
      sky();
      label='Pick a spot, then choose a toy';goal=(selected+1)+' / 6';
      const step=Math.min(115,(W-25)/6),x=j=>C+(j-2.5)*step;
      for(let j=0;j<6;j++){
        if(pressed&&within(x(j),H*.34,step,104))selected=j;
        box(x(j)-step*.46,H*.34-43,step*.92,86,16,selected===j?'#ffefae':ivory,selected===j?'#ffaa27':'white',3);
        obstacle(course[j],x(j),H*.34+15,Math.min(1.25,step/80));txt(j+1,x(j),H*.34+30,16)
      }
      for(let j=0;j<4;j++){
        const space=Math.min((W-25)/4,130),x=C+(j-1.5)*space;
        box(x-space*.45,H*.60-43,space*.9,87,19,'#fffcef');
        obstacle(j,x,H*.60+7,Math.min(1,space/89));txt(['Crate','Ramp','Fence','Hoop'][j],x,H*.60+26,18);
        if(pressed&&within(x,H*.60,space,90)){course[selected]=j;selected=(selected+1)%6;sound();burst(x,H*.60)}
      }
      pill(C,H*.85,225,60,sun,'Save & play');
      if(pressed&&within(C,H*.85,230,66)){edit=false;options.saveCourse?.(course.slice());sound('tap')}
      return
    }
    let x=Math.min(W*.23,185),y=H*.78,rate=Math.min(390,W*.6)*speed;
    if(pressed&&t-jump>.68){jump=t;sound('tap')}
    if(jump>-10)run+=dt;
    sky('trail',run*rate);box(0,y-20,W,48,18,'#ffe1a1');box(0,y+15,W,12,6,'#edbd7e');
    const lift=Math.max(0,sin(Math.min(1,(t-jump)/.73)*PI))*123;
    for(let j=0;j<course.length;j++){
      const pass=1.64+j*1.68,X=x+(pass-run)*rate;
      if(X>-50&&X<W+60)obstacle(course[j],X,y,1.2);
      if(j===passed&&run>=pass){
        if(lift>41)got(x,y-97);else{bumped=t;wrong('A little earlier!')}
        passed++
      }
    }
    oval(x,y+3,48-lift*.12,10,'#17486438');
    pet(x,y-53-lift+4*sin(run*20),62,t-bumped<.33?-.6:.09*sin(run*18));
    label=run?'Tap to jump over each toy':'Tap anywhere to start';goal=passed+' / '+course.length;
    if(!run)pill(C,H*.32,178,56,sun,'Tap to jump');
    if(passed===course.length)end(20+80*g/passed,g+' clean jumps!')
  }
  let target=rnd(index===2?12:6),foundUntil=0,holes=[],round=0;
  function search(){
    const hide=index===1;
    sky(hide?'grass':'sand');
    const ground=hide?H*.39:H*.31;
    oval(C,H*1.37-6,W*1.65,H*1.37-ground,hide?'#effaa5':'#fffefa');
    oval(C,H*1.37,W*1.65,H*1.37-ground,gradient(ground,H-ground,hide?'#d3eb80':'#ffe9b2',hide?'#65c38a':'#f6bc68'));
    for(let i=0;i<85;i++){
      let x=(i*197+i*i*.7)%W,Y=ground+24+i*73%(H-ground);
      if(hide){oval(x-4,Y,2,6,'#54985678',-.6);oval(x+4,Y,2,8,'#58ad5999',.57);if(i%7===3)flower(x,Y-5,5,ivory)}
      else{oval(x,Y,i%4+4,2,'#bf753237');dot(x+12,Y-4,1.7,'#fff6d4');if(i%8===1)local(x,Y,.75,i,()=>{
        for(let j=-2;j<=2;j++)oval(j*3,-4,3,6,j%2?'#fd9777':'#ffb98d',j*.31);
        oval(0,1,4,2,'#df6a58')
      })}
    }
    label=hide?'Tap the bush hiding your pet':'Dig in the sand for gems';goal=g+' / '+(hide?5:3);
    if(foundUntil&&t>foundUntil){
      foundUntil=0;holes=[];target=(target+1+rnd(hide?5:11))%(hide?6:12);round=t
    }
    const n=hide?3:4,s=Math.min((W-12)/n,H*(hide?.29:.22));
    for(let j=0;j<(hide?6:12);j++){
      const x=C+(j%n-(n-1)/2)*s,y=H*((hide?.51:.405)+Math.floor(j/n)*(hide?.30:.21));
      const test=pressed&&!foundUntil&&within(x,y-(hide?20:0),s*.95,H*(hide?.31:.20));
      if(test&&!holes.includes(j)){
        if(j===target){foundUntil=t+.93;got(x,y);if(g===(hide?5:3))end(Math.max(35,100-miss*2),hide?'Found all five hiding spots!':'Three sparkling gems!')}
        else{
          holes.push(j);
          const d=Math.abs(target%n-j%n)+Math.abs(Math.floor(j/n)-Math.floor(target/n));
          wrong(hide?'Peek behind another bush':d===1?'Hot! Try the next patch':d<=2?'Getting warmer!':'Cold! Try farther away')
        }
      }
      if(hide){
        const k=s/160,peek=Math.max(0,sin((t-round)*4))**2;
        local(x,y,k,0,()=>{
          oval(0,23,70,14,'#15485e30');
          if(j===target&&!foundUntil)pet(0,-19-30*peek,45,.13*sin(t*4));
          const dim=holes.includes(j);
          for(let i=-1;i<2;i++)dot(i*34,i?0:-15,i?31:43,dim?'#659674':'#248471');
          for(let i=-1;i<2;i++)dot(i*34,i?-8:-24,i?28:36,dim?'#81ae74':gradient(-61,75,'#aee55b','#28a76b'));
          if(!dim)for(let j=0;j<16;j++){let X=-54+j*21%94,Y=-(j*11%35)*(1-Math.abs(X)/65)-2;
            oval(X,Y,4,8,j%3?'#89d95e':'#389d52',j%2?.81:-.67)
          }
          flower(24,-25,10,j%2?sun:'#ffbbb4');flower(-29,-8,7,ivory);
          if(dim)txt('×',0,0,32,ivory);
          if(j===target&&foundUntil)pet(0,-39,73,.2*sin(t*10))
        })
      }else{
        const dug=holes.includes(j),r=s*.37;
        oval(x,y,r,r*.54,'#ffeecc');oval(x,y-4,r,r*.53,dug?gradient(y-r*.63,r,'#924f3b','#d49455'):gradient(y-r*.63,r,'#ffe796','#edac58'));
        for(let i=0;i<8;i++){let a=i*1.38;oval(x+cos(a)*r*.87,y-4+sin(a)*r*.43,2+i%2,1.5,i%2?'#b5704194':'#fff0bd')}
        if(j===target&&foundUntil){local(x,y-13,.84+sin(t*9)*.07,0,()=>{
          poly([[-32,-8],[-19,-25],[19,-25],[32,-8],[0,24]],'#bdaaee',ivory,5);
          poly([[-32,-8],[32,-8],[0,24]],'#733caf');poly([[-13,-8],[13,-8],[0,24]],'#cc6eff');
          poly([[-13,-8],[0,-25],[13,-8]],'#ffe2ff');star(-17,-17,13,ivory,4)
        })}
        else if(!dug){line(x-8,y-11,x+8,y+5,'#aa6651',5);line(x+8,y-11,x-8,y+5,'#aa6651',5)}
      }
    }
  }
  let next=0,rival=0;
  function race(){
    sky('trail',g*17);
    const count=22+level*2;label='Tap the glowing paws in turn';goal=g+' / '+count;
    if(g)rival=Math.min(1,rival+dt*speed/14);
    box(0,H*.34-4,W,H*.40+8,0,ivory);
    box(0,H*.34,W,H*.40,0,gradient(H*.34,H*.4,'#f4b472','#ffdf9e'));
    for(let j=0;j<W+32;j+=32){
      box(j,H*.34-7,30,9,2,j%64?ivory:coral);box(j,H*.74,30,8,2,j%64?ivory:coral);
      for(let z=0;z<2;z++)paw(j,H*(.435+.207*z)+5*sin(j*52),8,'#df9f6155')
    }
    for(let i=0;i<W;i+=33)line(i,H*.53,i+16,H*.53,ivory,4);
    const checks=Math.ceil(H*.4/12),tile=H*.4/checks;
    for(let j=0;j<checks;j++)for(let k=0;k<2;k++)box(W-57+k*12,H*.34+tile*j,12,tile+.2,0,(j+k)%2?ink:ivory);
    let x=43+(W-104)*g/count;
    pet(x,H*.405+sin(t*21)*3,47,.08*sin(t*22));
    let X=43+(W-104)*rival;
    local(X,H*.645+sin(t*23)*5,1,.07*sin(t*22),()=>{
      bubble(0,0,34);for(let z of [-1,1]){dot(z*16,-18,9,purple);dot(z*16,-18,6,'#ffc4df')}
      dot(0,0,24,gloss(0,0,24,'#dfbbff',purple,'#674fa5'));star(0,-23,12,sun);
      for(let z of [-1,1]){dot(z*11,-2,5,ink);dot(z*11-1,-4,1.6,ivory);oval(z*15,6,4,2.4,'#ff9bba')}oval(0,6,3,2,ink)
    });
    for(let j=0;j<2;j++){
      let x=C+(j?1:-1)*69,y=H*.86;
      dot(x,y,48,j===next?sun:ivory,'white',4);paw(x,y,27,j===next?ink:'#89aaa9');
      if(pressed&&near(x,y,61)&&j===next){got(x,y);next=1-j;if(g===count)end(rival===1?68:100,rival===1?'Across the finish line!':'First place!')}
    }
  }
  let drops=[],spawn=0;
  function popping(){
    sky('sea');label='Tap the bubbles with stars';goal=g+' / 15';
    if(t>=spawn){drops.push({x:.09+Math.random()*.82,y:spawn?H+40:H*.74,r:29+rnd(17),v:(64+rnd(44))*speed,seed:Math.random()*TAU,good:spawn===0||rnd(5)!==0});spawn=t+.55/speed}
    drops=drops.filter(o=>{
      o.y-=dt*o.v;
      const x=clamp(o.x*W+sin(o.seed+t*2)*22,o.r+2,W-o.r-2);
      bubble(x,o.y,o.r,o.good?'#fff1b674':'#b2e9ff77');if(o.good)star(x,o.y,o.r*.49,sun,5,t*.7);
      if(pressed&&near(x,o.y,o.r+9)){pressed=false;if(o.good){got(x,o.y);if(g===15)end(100-miss*3,'A sky full of stars!')}else wrong('Find the stars');return false}
      if(o.y<52){if(g&&o.good)miss++;return false}return true
    })
  }
  let bite=0,hooked=0;
  function fishing(){
    sky('sea');
    const x=W*.60,y=H*.62+sin(t*4)*5,ready=bite&&t>=bite;
    for(let X of [W*.06,W*.27]){
      box(X-10,H*.52,20,63,6,'#7a4947');line(X-5,H*.52+27,X-5,H*.52+54,'#be7c4b',5);
      oval(X,H*.52+63,21,4,'#abffff9b')
    }
    box(0,H*.52,W*.33,31,8,'#b27647');box(0,H*.52,W*.34,12,6,'#f9bb78');
    for(let i=12;i<W*.32;i+=29){line(i,H*.52,i-5,H*.52+10,'#ba6c3a',2);dot(i,H*.52+20,2,'#713945')}
    pet(W*.18,H*.52-56,66,.09*sin(t*3));
    line(W*.22,H*.48,W*.50,H*.245,'#a66138',7);
    line(W*.5,H*.245,x,bite?y:H*.36,ink,2);
    const Y=bite?y:H*.36;
    if(bite){oval(x,Y+10,26+sin(t*5)*5,6,'#ffffff87');oval(x,Y+10,20+sin(t*5)*5,4,'#58cbe1')}
    dot(x,Y,14,ivory);box(x-14,Y-3,28,13,[0,0,13,13],coral);
    for(let j=0;j<5;j++)fish((t*46+j*217)%(W+110)-55,H*(.73+.048*j),.8+j*.08,[purple,sun,mint,coral,ivory][j]);
    if(ready){fish(x,y+14,1.2,sun);dot(x,y-57,25,coral,'white',4);txt('!',x,y-56,34,'white')}
    if(t<hooked){fish(x,y-95,1.4,coral)}
    label=bite?ready?'Tap now!':'Wait for the bite…':'Tap anywhere to cast';goal=g+' / 4';
    if(pressed&&t>hooked){
      if(!bite){bite=t+1.25+Math.random()*1.7;sound('tap');burst(x,y,sea)}
      else if(ready){got(x,y);bite=0;hooked=t+.65;if(g===4)end(100-miss*4,'Four fresh catches!')}
      else {wrong('Wait for the !');bite=0}
    }
    if(bite&&t>bite+2/speed){wrong('It swam away!');bite=0}
  }
  const recipe=Array.from({length:12},()=>rnd(4)),buttons=[coral,purple,sun,mint];
  function cook(){
    sky();box(0,H*.55,W,H,0,'#edb781');
    for(let y=H*.55;y<H;y+=44){line(0,y,W,y,'#ce9966',2);line(0,y+2,W,y+2,'#ffe9b9',2)}
    const k=Math.min(1,W/460),Y=H*.59;
    label='Tap fruit in recipe order';goal=Math.min(3,1+Math.floor(g/4))+' / 3';
    pet(C,Y-61,91,.12*sin(3*t));
    box(C-128*k,H*.158,256*k,65,26,ivory);
    for(let j=0;j<4;j++){
      const x=C+(j-1.5)*62*k,y=H*.158+33;
      if(g%4===j&&g<12)dot(x,y,29*k,'#ffec94',sun);
      if(j<g%4||g===12){dot(x,y,19,mint);line(x-8,y,x-2,y+6,ivory,4);line(x-2,y+6,x+9,y-6,ivory,4)}
      else fruit(x,y,25*k,recipe[g-g%4+j]);
    }
    oval(C,Y+55,97,12,'#82553553');oval(C,Y,101,21,ivory);
    for(let j=0;j<g%4;j++)fruit(C+(j-1)*51,Y-4,35,recipe[g-g%4+j]);
    box(C-100,Y,200,59,[3,3,85,85],gradient(Y,60,'#3fdac0','#138888'));
    for(let s of [-1,1])for(let i=1;i<4;i++)oval(C+i*20*s,Y+32,4,8,'#8cebba',s*.6);box(C-103,Y,206,13,7,'#a9f5d3');flower(C,Y+33,13,ivory);
    const step=Math.min(102,(W-22)/4);
    for(let j=0;j<4;j++){
      const x=C+(j-1.5)*step,y=H*.855;
      dot(x,y+5,39,'#9d6e4c');dot(x,y,39,ivory,'#ffeab7',3);fruit(x,y,36,j);
      if(pressed&&near(x,y,step/2)){
        if(j===recipe[g]){got(x,y);if(g===12)end(100-miss*4,'Three tasty fruit bowls!');else if(g%4===0){burst(C,Y,ivory);say('Delicious!')}}
        else wrong('Match the gold circle');
      }
    }
  }
  let spots=Array.from({length:15},(_,i)=>({x:((i%5)-2)*.295,y:(Math.floor(i/5)-1)*.39}));
  const washed=new Set();
  function salon(){
    box(0,0,W,H,0,gradient(0,H,'#9b86e4','#ffeaf4'));
    for(let x=-30;x<W;x+=79)for(let y=-7;y<H;y+=79)box(x,y,76,76,11,'#ffffff21');
    const R=Math.min(H*.34,W*.395),y=H*.5,stage=Math.floor(g/15);
    label=['Rub away the mud','Rinse off the bubbles','Wipe the water drops'][Math.min(stage,2)];goal=Math.min(3,stage+1)+' / 3';
    
    for(let i=0;i<13;i++)bubble(i*173%W,H-(t*27+i*114)%H,11+i%4*4,'#bde8ff38');
    pet(C,y,R*1.28,.025*sin(t*4));
    for(let i=0;i<15;i++){
      const x=C+R*spots[i].x,Y=y+R*spots[i].y;
      if(washed.has(i))continue;
      if(stage===0){let k=R*.13;dot(x,Y,k,gloss(x,Y,k,'#c58b65','#9e6647','#724236'));dot(x+R*.11,Y+R*.063,R*.07,'#895134');dot(x-R*.11,Y-R*.14,R*.038,'#9d6549');oval(x-.41*k,Y-.43*k,.24*k,.12*k,'#ffe4bc99',-.52)}
      if(stage===1){bubble(x,Y,.155*R);bubble(x+R*.1,Y+R*.12,.071*R)}
      if(stage===2){poly([[x,Y-21],[x-12,Y],[x+12,Y]],'#48c5ef');dot(x,Y,12,'#48c5ef');dot(x-4,Y,4,ivory)}
      if((move||down)&&near(x,Y,Math.max(43,R*.32))){
        washed.add(i);g++;burst(x,Y,stage===2?sun:ivory,5);if(g%3===0)sound();
        if(g===45){end(100,'Sparkling clean!');break}
        if(washed.size===15){washed.clear();break}
      }
    }
    for(let i=0;i<16;i++)dot(C+(i-7.5)*R*.137,y+.71*R+6*sin(t*3+i),10+(i%4)*4,'#f4fffc');
    box(C-1.22*R,y+.77*R,R*2.44,H,39,gradient(y+.77*R,H*.24,'#259cc9','#9ce7f5'));box(C-1.24*R,y+.69*R,R*2.48,33,17,ivory);
    if(R>150)for(let s of [-1,1])flower(C+s*R*.91,H*.913,13,'#fffff0');
    box(C-118,H*.917,236,18,9,'#4293aa');if(g)box(C-118,H*.917,236*g/45,18,9,sun);
    const x=down?px:C+R*.74,Y=down?py:y+.54*R;
    local(x,Y,1,.18*sin(t*6),()=>{
      if(stage===1){box(-9,-13,18,54,9,ink);box(-32,-19,64,25,12,sea,ivory);for(let j=-2;j<=2;j++)line(j*12,10,j*15,24,ivory,4)}
      else{box(-33,-23,66,46,12,stage?coral:sun,ivory,3);if(!stage){for(let j=0;j<6;j++)dot(-20+j%3*19,-9+Math.floor(j/3)*18,4,'#e79d30')}else{line(-18,-20,-18,20,ivory,4);line(-11,-20,-11,20,ivory,3)}}
    })
  }
  let flyY=.5,dest=.5,flyStart=false,airTime=0;
  function travel(){
    const dive=index===8;
    if(dive){
      box(0,0,W,H,0,gradient(0,H,'#59deeb','#1562a0'));
      for(let j=0;j<12;j++){
        const x=j*137-51;poly([[x,0],[x+37,0],[x-110,H],[x-220,H]],'#ffffff14');
        const z=(j*119-airTime*25)%(W+122);
        for(let b=0;b<4;b++)oval(z+b*15,H,13,54+17*sin(j+b),'#329a98',sin(b+t)*.27)
      }
      for(let i=-1;i<7;i++){
        let x=((i*192-airTime*30)%(W+120)+W+120)%(W+120)-50;
        for(let j=-2;j<=2;j++){
          let X=x+j*9,Y=H-35-j*j*5;
          line(x,H,X,Y,i%2?'#eb7994':'#fca36f',6);dot(X,Y,4,'#ffe6ab')
        }
        oval(x,H-5,37,13,'#385da4');star(x+11,H-17,14,sun)
      }
      for(let j=0;j<25;j++)bubble(j*141.4%W,H-(j*37+t*23)%H,4+j%7,'#ffffff15')
    }else{
      sky('air');
      for(let j=0;j<8;j++)cloud(W-(217*j+t*45)%(W+145)+70,H*(.88-.18*(j%3)),.75+j%4*.43)
    }
    const x=Math.min(W*.217,167);
    if(down||move){flyStart=true;dest=clamp(py/H,.23,.87)}
    if(flyStart){
      airTime+=dt;flyY+=(dest-flyY)*(1-Math.exp(-dt*7));
      if(airTime>=spawn){
        const good=rnd(5)!==0||g===0;
        drops.push({x:W+42,y:.27+Math.random()*.55,seed:Math.random()*6,good});spawn=airTime+1.22/speed
      }
    }
    const Y=flyY*H;
    if(dive){bubble(x,Y,46,'#ffffff35');pet(x,Y,45,.12*sin(4*t));fish(x-59,Y+21,.65,sun)}
    else{
      line(x-28,Y-75,x-19,Y+8,ink,2);line(x+28,Y-75,x+19,Y+8,ink,2);
      dot(x,Y-85,44,gloss(x,Y-85,44,'#ffb58b',coral,'#be4266'),ivory,2);
      oval(x,Y-85,25,44,gradient(Y-129,88,'#fff5a0','#e48a23'));glint(x,Y-85,44);
      for(let i=-3;i<=3;i++)dot(x+i*12,Y-84+4*cos(i*3),3,ivory);
      star(x,Y-83,20,ivory);box(x-14,Y-48,28,10,4,'#be4266');
      pet(x,Y-5,40,.1*sin(t*4));box(x-25,Y+10,50,27,6,'#b6774a');for(let i=-2;i<=2;i++)line(x+i*10,Y+19,x+i*10,Y+32,'#e8a855',4);
      box(x-27,Y+8,54,10,4,sun);paw(x,Y+24,9,ivory)
    }
    drops=drops.filter(o=>{
      o.x-=dt*clamp((W-x)/3,139,320)*speed;const y=H*o.y+14*sin(t*2+o.seed);
      if(o.good&&dive){dot(o.x,y,20,'#fffbe9','#92efff',4);dot(o.x+3,y+4,12,'#edc6ed');star(o.x-8,y-10,8,'white',4)}
      if(o.good&&!dive){star(o.x,y,28,'white');star(o.x,y,24,sun)}
      if(!o.good&&dive){for(let j=-2;j<3;j++)line(o.x+j*8,y,o.x+j*8+sin(t*5)*7,y+21,'#fc94b0',5);box(o.x-24,y-25,48,32,[35,35,5,5],coral);dot(o.x-9,y-9,3,ink);dot(o.x+9,y-9,3,ink)}
      if(!o.good&&!dive){local(o.x,y,1,0,()=>{dot(0,0,25,'#7368a5');dot(-20,7,14,'#7368a5');dot(17,6,16,'#7368a5');poly([[2,-13],[-11,6],[-1,5],[-4,17],[11,-3],[2,-3]],sun)})}
      if(hypot(o.x-x,y-Y)<60){if(o.good){got(x,Y);if(g===8)end(100-miss*3,dive?'Eight ocean pearls!':'Eight stars collected!')}else wrong(dive?'Dodge the jellyfish':'Dodge the storm clouds');return false}
      if(o.x<-46){if(o.good)miss++;return false}return true
    });
    label=dive?'Drag up and down for pearls':'Drag up and down for stars';goal=g+' / 8';
    if(!flyStart)pill(C+W*.1,H*.69,174,53,sun,'Drag to start')
  }
  let pattern=[rnd(3),rnd(3)],showStart=.55,match=0,spark=-1,sparkUntil=0,lastNote=-1;
  function tricks(){
    sky();const dr=.86,beat=Math.floor((t-showStart)/dr),watch=beat<pattern.length,active=watch&&beat>=0&&(t-showStart)%dr<dr*.77?pattern[beat]:t<sparkUntil?spark:-1;
    if(watch&&beat!==lastNote){lastNote=beat;if(beat>=0)sound('tap')}
    label=watch?'Watch the tricks…':'Your turn! Repeat the moves';goal=g+' / 4';
    const y=H*.49;
    oval(C,y+68,126,24,'#15485e33');
    box(C-116,y+51,232,20,9,'#b5456b');
    for(let j=-5;j<=5;j++)dot(C+j*20,y+65,4,'#fff497');
    oval(C,y+51,116,17,'#ffc85b');oval(C,y+50,104,14,'#ff8e73');
    for(let j of [-1,1])for(let k=0;k<4;k++)star(C+j*(110+12*sin(k+t)),y-54-k*27,6+2*sin(k+t*4),ivory,4);
    let f=watch?((t-showStart)%dr)/(.77*dr):1-(sparkUntil-t)/.5;
    pet(C,y-36-(active===0?65*sin(f*PI):0),102,active===1?TAU*f:active===2?.55*sin(f*TAU*2):.05*sin(t*4));
    for(let j=0;j<pattern.length;j++)dot(C+(j-(pattern.length-1)/2)*29,H*.657,10,watch&&j<=beat||!watch&&j<match?buttons[pattern[j]]:'white',ivory);
    for(let j=0;j<3;j++){
      const w=Math.min(160,(W-29)/3),x=C+(j-1)*w,Y=H*.817;
      pill(x,Y,w*.91,active===j?82:65,active===j?buttons[j]:ivory,['Jump','Spin','Dance'][j],active===j&&j<2?'white':ink);
      if(!watch&&pressed&&within(x,Y,w,85)){
        if(pattern[match]!==j){wrong('Watch again');match=0;showStart=t+1;lastNote=-1;break}
        spark=j;sparkUntil=t+.5;sound();match++;
        if(match===pattern.length){
          got(x,Y);if(g===4){end(100-miss*5,'Four trick routines!');break}
          pattern.push(rnd(3));match=0;showStart=t+1.3;lastNote=-1;say('Great job!')
        }
      }
    }
  }
  let enemy=-1,appeared=0,swing=0,launch=null;
  function snow(){
    sky('snow');
    for(let i=0;i<44;i++)dot((i*37+t*17)%W,(i*113+t*41)%H,2+i%3,'#fffef9bf');
    if(enemy<0&&t>appeared){enemy=rnd(6);appeared=t;swing=1.72/speed}
    const step=Math.min(180,W*.307);
    for(let j=0;j<6;j++){
      let x=C+(j%3-1)*step,y=H*(.442+Math.floor(j/3)*.293);
      if(j===enemy){
        const rise=clamp(Math.min(t-appeared,appeared+swing-t)*6,0,1),Y=y-56*rise;
        dot(x,Y,34,gloss(x,Y,34,'white','#f5ffff','#a6ddec'),'#91c9dc',3);
        for(let s of [-1,1]){dot(x+s*13,Y-3,4.7,ink);dot(x+s*13-1,Y-5,1.6,ivory);oval(x+s*20,Y+6,6,4,'#ffa4aa')}
        c.beginPath();c.arc(x,Y+5,12,.7,2.44);fill(null,ink,2.5);
        box(x-27,Y-44,54,24,[22,22,2,2],'#bf3f62');
        poly([[x-4,Y+4],[x+19,Y+8],[x-4,Y+12]],'#f79042');
        box(x-31,Y-33,62,18,8,coral);for(let j=-3;j<=3;j++)line(x+j*8,Y-29,x+j*8,Y-20,'#ffa596',2);
        dot(x,Y-46,11,sun);star(x,Y-24,8,ivory);
        if(pressed&&near(x,Y,61)){launch={x,y:Y,at:t};got(x,Y);enemy=-1;appeared=t+.32;if(g===10)end(100-miss*3,'Ten snow friends tagged!')}
        else if(t>appeared+swing){enemy=-1;if(g)miss++;appeared=t+.12}
      }
      oval(x,y+12,step*.48,25,'#b3d9ec');oval(x,y+5,step*.48,24,'#fff')
    }
    pet(C,H*.93,54,.04*sin(t*3));
    if(launch){const f=(t-launch.at)/.18;if(f<1)dot(C+(launch.x-C)*f,H*.89+(launch.y-H*.89)*f-78*sin(f*PI),19,ivory,'#93bedf')}
    label='Tap the snow friend to throw';goal=g+' / 10'
  }
  const beds=Array.from({length:6},()=>({at:0,stage:0}));
  function garden(){
    sky();const step=Math.min(163,W*.309);
    let action=5;
    for(let j=0;j<6;j++){
      let b=beds[j],x=C+(j%3-1)*step,y=H*(.461+Math.floor(j/3)*.32),k=step/145;
      if(b.stage===1&&t>b.at+.84)b.stage=2;
      if(b.stage===3&&t>b.at+1.45)b.stage=4;
      if(b.stage%2===0&&b.stage<5&&pressed&&within(x,y-11,step,H*.29)){
        b.stage++;b.at=t;burst(x,y,b.stage===3?sea:sun);sound();
        if(b.stage===5){g++;if(g===6)end(100,'A full basket of fruit!')}
      }
      action=Math.min(action,b.stage);
      local(x,y,k,0,()=>{
        oval(0,8,66,33,'#be8251');oval(0,1,65,33,'#f1b575');oval(0,0,58,26,gradient(-25,51,'#754236','#b3724b'));
        for(let j=0;j<15;j++){let X=47*cos(j*2.33),Y=17*sin(j*2.33);oval(X,Y,4,2,j%2?'#e29359':'#683e35')}
        for(let d of [-1,1]){oval(d*55,20,7,14,'#268b5b',d*.76);flower(d*48,28,8,ivory)}
        if(b.stage===0){dot(0,0,19,sun);txt('+',0,1,27)}
        if(b.stage===1)oval(0,-6,9,15,'#f5e5ab',.35);
        if(b.stage>=2){
          line(0,0,0,-38,'#226b58',5);oval(-14,-21,18,9,'#4dcc75',.52);oval(14,-21,18,9,'#90df5f',-.5);
          if(b.stage===2){dot(0,-55,13,'#5ec8fc','white');poly([[-10,-63],[0,-79],[10,-63]],'#5ec8fc')}
          if(b.stage===3)flower(0,-45,19+4*sin(t*6),ivory);
          if(b.stage===4)fruit(0,-48+sin(t*4)*4,36,j%4);
          if(b.stage===5){dot(0,-42,18,mint);line(-8,-42,-2,-36,ivory,4);line(-2,-36,8,-47,ivory,4)}
        }
      })
    }
    label=['Tap + to plant fruit','Seeds are sprouting…','Tap blue drops to water','Your fruit is growing…','Tap the fruit to harvest','Garden complete!'][action];goal=g+' / 6'
  }
  let flash=-1;
  function photo(){
    sky();const x=C+sin(t*(1.3+.15*g)*speed-1.5)*W*.374,y=H*.5+sin(3*t)*22;
    oval(x,H*.654,66,13,'#17486436');pet(x,y,85,.22*sin(t*4));
    const tolerance=Math.max(63,Math.min(W*.135,182)),perfect=Math.abs(x-C)<tolerance;
    for(let i of [-1,1])for(let j of [-1,1]){
      const x=C+i*(tolerance+40),y=H*.5+j*102,col=perfect?'#fff272':ivory;
      line(x,y,x-i*47,y,col,9);line(x,y,x,y-j*47,col,9)
    }
    for(let s of [-1,1]){
      line(C+s*71,H*.85,C+s*125,H*.85,'#fff6dc',2);for(let j=0;j<6;j++)line(C+s*(74+j*10),H*.85-4,C+s*(74+j*10),H*.85+4,ivory,2)
    }
    dot(C,H*.85+5,42,'#24586a55');dot(C,H*.85,42,ivory);dot(C,H*.85,33,gloss(C,H*.85,33,'#ffadaa',coral,'#df4552'));
    box(C-18,H*.85-11,36,24,5,ivory);box(C-8,H*.85-16,16,8,3,ivory);dot(C,H*.85,8,coral);
    if(pressed&&t>flash+.35){
      flash=t;if(perfect){got(x,y);if(g===5)end(100-miss*4,'Five perfect portraits!')}
      else wrong('Aim for the center')
    }
    if(t<flash+.24)box(0,0,W,H,0,'#ffffff99');
    label='Tap when the frame turns gold';goal=g+' / 5'
  }
  const renderer=[trail,search,search,race,popping,fishing,cook,salon,travel,travel,tricks,snow,garden,photo,trail][index];
  function frame(now){
    if(paused)return;
    dt=last?Math.min(.05,(now-last)/1000):.016;last=now;t+=dt;
    c.lineCap='round';c.lineJoin='round';
    if(!done){renderer();hud()}
    else {
      if(t>=finishAt){options.onEnd?.(finalScore,caption);return}
      box(0,0,W,H,0,'#16496010');pill(C,H*.51,Math.min(W-32,380),74,ivory,caption)
    }
    particles=particles.filter(p=>{
      p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=450*dt;p.l-=dt;
      if(p.l<=0)return false;
      star(p.x,p.y,p.k*Math.min(1,p.l*4),p.col,4,t*4+p.a);return true
    });
    pressed=move=false;id=requestAnimationFrame(frame)
  }
  id=requestAnimationFrame(frame);
  return ()=>{paused=true;cancelAnimationFrame(id);ro.disconnect();canvas.remove()};
}
