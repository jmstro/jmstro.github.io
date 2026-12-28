/* Snack Stampede • all original vector art, drawn locally in the browser.
 * Food IDs 0, 1, 2, 3, 6 are toast, doughnut, shake, gold star and frost bug.
 * Bake the illustrated surfaces once. Only the limbs, expressions and light
 * effects move each frame, to keep a crowded round light on tablet GPUs. */
(() => {
  'use strict';
  const ink='#3e2038', cream='#fff8e7', tau=2*Math.PI, both=[-1,1];
  function layer(w,h) {
    const c=document.createElement('canvas');
    c.width=w; c.height=h;
    return c;
  }
  function style(g) {g.lineJoin='round'; g.lineCap='round'}
  function shade(g,y,h,...colors){
    const p=g.createLinearGradient(0,y,0,y+h);
    colors.forEach((c,i)=>p.addColorStop(i/(colors.length-1),c));
    return p;
  }
  function paint(g,p,c,l=0,s=ink){
    if(c){g.fillStyle=c; g.fill(p)}
    if(l){g.lineWidth=l;g.strokeStyle=s;g.stroke(p)}
  }
  function path(g,d,...args){paint(g,new Path2D(d),...args)}
  function dot(g,x,y,r,c,h=r,l=0,s=ink,angle=0){
    g.beginPath();g.ellipse(x,y,r,h,angle,0,tau);
    if(c){g.fillStyle=c;g.fill()}
    if(l){g.lineWidth=l;g.strokeStyle=s;g.stroke()}
  }
  function box(g,x,y,w,h,r,c,l=0,s=ink){
    const p=new Path2D();
    if(p.roundRect)p.roundRect(x,y,w,h,r);
    else {
      r=Math.min(r,w/2,h/2);p.moveTo(x+r,y);
      p.arcTo(x+w,y,x+w,y+h,r);p.arcTo(x+w,y+h,x,y+h,r);
      p.arcTo(x,y+h,x,y,r);p.arcTo(x,y,x+w,y,r);p.closePath()
    }
    paint(g,p,c,l,s);
  }
  function line(g,x,y,u,v,w,c=ink){
    g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.lineWidth=w;g.strokeStyle=c;g.stroke()
  }
  function shine(g,x,y,r,c=cream){
    g.beginPath();g.moveTo(x,y-r);g.quadraticCurveTo(x,y,x+r*.8,y);
    g.quadraticCurveTo(x,y,x,y+r);g.quadraticCurveTo(x,y,x-r*.8,y);
    g.quadraticCurveTo(x,y,x,y-r);g.fillStyle=c;g.fill()
  }
  function toast(g){
    path(g,'M-37 -13 C-51 -21 -45 -39 -33 -42 Q-18 -48 -2 -42 Q13 -36 25 -40 C45 -46 52 -20 37 -11 L37 22 Q37 34 25 34 L-26 34 Q-37 34 -37 22Z',shade(g,-44,82,'#ffce66','#d77a28','#b44c24'),4);
    path(g,'M-31 -16 C-42 -23 -38 -33 -29 -36 Q-18 -41 -3 -35 Q11 -30 25 -34 C39 -37 43 -23 31 -15 L31 19 Q31 27 24 27 L-24 27 Q-31 27 -31 19Z',shade(g,-39,67,'#fff4cd','#ffeabc','#ffc86e'),2,'#b75a2e');
    path(g,'M-36 -26 Q-32 -39 -12 -34',null,3.5,'#fff9e0');
    for(const [x,y,r] of [[-25,-23,2.2],[-18,-20,1.3],[26,-14,1.6],[-15,20,1.7],[13,22,1],[21,-24,1.8],[-28,-13,.9]]){
      dot(g,x,y+1,r,'#fffbd67a');dot(g,x,y,r,'#df873d73')
    }
    g.save();g.translate(0,-21);g.rotate(.16);
    path(g,'M-12 -5 Q-14 -1 -14 6 Q-15 13 -10 11 Q-7 10 -7 7 H10 Q17 7 12 -3Z','#e78a27');
    box(g,-11,-8,23,14,4,shade(g,-8,13,'#fff66f','#ffce16'),1.8,'#c3761d');
    line(g,-7,-5,3,-5,2.5,'#fffbd1');g.restore()
  }
  function doughnut(g){
    dot(g,0,-1,41,shade(g,-26,65,'#ffd794','#f9b056','#bb532b'),40,4);
    path(g,'M-38 -6 Q-37 -34 -11 -38 C15 -45 39 -29 39 -5 C39 7 35 10 32 12 Q29 14 28 20 Q26 29 19 24 Q13 20 7 27 Q-2 35 -11 26 Q-17 19 -23 22 C-31 26 -34 19 -33 13 Q-39 9 -38 -6Z',shade(g,-38,70,'#ffb7cc','#ff7cb7','#f74989'),2.2,'#a0354d');
    path(g,'M-33 -13 Q-22 -37 5 -34',null,4.5,'#ffdeea');
    dot(g,0,-14,10,'#ffc1c8',8);dot(g,0,-15,10.5,'#932f46',7.7,2);
    dot(g,0,-13,8.9,'#ffa24b',4.7);dot(g,0,-12,6,'#532233',3.3);
    const sprinkles=['#0dbaae','#ffffdf','#ffe145','#7044ba','#fff'];
    for(const [i,[x,y,a]] of [[-28,-15,1.8],[-19,-25,-.9],[-7,-29,.1],[4,-29,-.7],[16,-27,.8],[25,-18,-.5],[30,-7,1.4],[31,4,.7],[20,17,-.7],[1,23,.3],[-19,17,.6],[-31,3,-.8],[-21,-10,.2],[16,-10,1.4]].entries()){
      const dx=2.5*Math.cos(a),dy=2.5*Math.sin(a);
      line(g,x-dx,y-dy+1,x+dx,y+dy+1,3.4,'#b7276860');
      line(g,x-dx,y-dy,x+dx,y+dy,3.2,sprinkles[i%5])
    }
  }
  function shake(g){
    const straw='M12 -26 L20 -49 L32 -51';
    path(g,straw,null,10);path(g,straw,null,4.8,'#ff6487');
    line(g,19,-42,17,-43,2,cream);line(g,25,-49,25,-51,2,cream);
    path(g,'M-33 -26 C-33 -53 30 -52 33 -26Z',shade(g,-45,23,'#fff','#c5f6fd'),3.5);
    path(g,'M-25 -25 Q-21 -38 -14 -33 Q-10 -44 2 -37 Q12 -40 19 -33 Q25 -35 27 -25Z','#8fddff');
    dot(g,-10,-41,7.5,'#ff4473',7.5,2.6);dot(g,-12,-43,2,'#ffdddd');
    path(g,'M-11 -49 Q-11 -54 -6 -56',null,2.7);
    path(g,'M-33 -23 L-27 26 Q-27 34 -20 34 H20 Q27 34 27 26 L33 -23Z',shade(g,-18,52,'#259be3','#7de6ff','#41c6f0','#3585df'),4);
    path(g,'M-24 20 Q-16 15 -9 20 T8 20 T24 20 L23 27 Q22 31 18 31 H-18 Q-22 31 -23 27Z','#2379c6');
    path(g,'M-24 20 Q-16 15 -9 20 T8 20 T24 20',null,3.5,'#ceffff');
    box(g,-37,-29,74,12,5,shade(g,-29,12,'#fff','#d6f8ff','#b4dfee'),3.5);
    line(g,-29,-25,-10,-25,3,'#fff');line(g,-26,-10,-25,-4,2.8,'#d6fcff');
    for(const [x,y,r] of [[-16,26,2],[4,26,1.6],[15,26,2.2]])dot(g,x,y,r,'#90d7ff');
  }
  function star(g){
    const outline='M-6 -43 Q0 -55 6 -43 L17 -22 L41 -19 Q53 -17 45 -7 L27 10 L31 32 Q33 45 21 39 L0 28 L-21 39 Q-33 45 -31 32 L-27 10 L-45 -7 Q-53 -17 -41 -19 L-17 -22Z';
    path(g,outline,shade(g,-48,90,'#ffcd16','#ffaf12','#ff7621'),4);
    g.save();g.translate(0,-3);g.scale(.87,.85);
    path(g,outline,shade(g,-46,81,'#fffbc4','#fff145','#ffdb12'),1.8,'#fff586');g.restore();
    path(g,'M-36 -11 L-13 -15 L-3 -35',null,3.7,cream);
    shine(g,20,-12,6,'#fff');
  }
  function frost(g){
    for(const j of both){
      const x=j*24;
      line(g,j*12,-28,x,-40,5.5);
      dot(g,x,-42,6,'#b182ff',6,3.2);dot(g,x-1,-44,2,'#ffe8ff');
    }
    path(g,'M-36 -5 C-36 -41 36 -41 36 -5 Q43 12 33 26 Q26 36 18 30 Q2 40 -16 31 Q-28 38 -35 27 Q-43 15 -36 -5Z',shade(g,-31,66,'#cc96ff','#8343ca','#461179'),4);
    path(g,'M-30 -9 Q-21 -31 5 -25',null,3.4,'#e5caff');
    path(g,'M-29 14 Q-17 18 -8 16 T15 16 Q27 16 33 12 Q32 23 22 24 Q2 33 -22 25 Q-30 24 -29 14Z','#55218f');
    for(const j of both){
      g.save();g.scale(j,1);g.translate(15,0);g.rotate(-.27);
      dot(g,0,0,9,'#f1ffff',10,2.8);dot(g,-2,-1,4.5,'#30113c',6);
      line(g,-9,-3,9,-12,5);g.restore()
    }
    path(g,'M-7 11 Q0 5 7 11',null,3.2);
    for(let k=0;k<6;k++){
      g.save();g.translate(0,23);g.rotate(k*tau/6);
      line(g,0,0,0,-8,2.1,'#c7ffff');line(g,0,-4,-2,-6,1.9,'#c7ffff');line(g,0,-4,2,-6,1.9,'#c7ffff');
      g.restore();
    }
  }
  function face(g,id,blink){
    g.save();g.translate(2,id===1?5:id===0?3:0);
    for(const j of both){
      const x=j*14;
      dot(g,j*20,7,6,id===1?'#d7376c':'#ff747e',3.7);
      dot(g,j*20-1,6,1.6,'#ffeada',.9);
      if(blink||id===1&&j===-1) {
        g.beginPath();g.arc(x,2,5,Math.PI+.38,tau-.38);g.lineWidth=3.8;g.strokeStyle=ink;g.stroke()
      } else {
        dot(g,x,-1,5.2,ink,7.3);dot(g,x-1.4,-4,1.85,'white');dot(g,x+1.5,2,1,'#efc3cc')
      }
    }
    if(id===2)path(g,'M-8 5 Q-5 12 0 6 Q5 12 8 5',null,3);
    else {
      path(g,'M-7 5 Q0 7 7 5 C7 17 -7 17 -7 5Z','#811e45',2.7);
      dot(g,0,10.5,4.4,'#ff7684',2.1)
    }
    g.restore()
  }
  const bodies=[toast,doughnut,shake,star,,,frost],cache=new Map();
  function baked(id,blink){
    const key=id*2+Number(blink);
    let c=cache.get(key);
    if(!c){
      c=layer(360,360);
      const g=c.getContext('2d');style(g);g.scale(3,3);g.translate(60,60);
      bodies[id](g);if(id!==6)face(g,id,blink);cache.set(key,c);
    }
    return c;
  }
  function snack(g,x,y,size,type,t=0,dir=1,reduceMotion=false){
    const id=bodies[type]?type:3,bug=id===6,gold=id===3;
    if(reduceMotion)t=.56;
    const stride=Math.sin(t),jump=Math.abs(stride),spring=1-jump;
    g.save();style(g);g.translate(x,y);g.scale((dir<0?-1:1)*size/100,size/100);
    dot(g,0,47,36-jump*6,'#69203d26',6+spring*2);
    dot(g,0,47,25-jump*4,'#69203d25',4+spring);
    if(gold){
      for(let i=0;i<5;i++){
        const a=t*.1+tau*i/5;
        shine(g,54*Math.cos(a),50*Math.sin(a),6+4*Math.sin(t*.72+i),'#fffdf0');
      }
    }
    if(bug){
      for(const j of both){
        dot(g,j*38,-4,11,'#c8f9ff',20,3,ink,j*(.6+.38*Math.sin(t*2)));
        dot(g,j*40,-6,4,'#ffffff',6);
        for(let i=-1;i<=1;i++){
          const x=j*(14+i*8),y=36+5*Math.sin(t+2*i+j);
          line(g,x,25,x+5*j,y,5);line(g,x+5*j,y,x+j*10,y,5);
        }
      }
    } else {
      for(const j of both){
        const swing=j*stride, knee=j*13+swing*5, foot=j*18+swing*7;
        const lift=Math.max(0,j*Math.cos(t))*8+4*Math.max(0,-swing);
        line(g,j*12,22-jump*5,knee+4,34-jump*5,6);
        line(g,knee+4,34-jump*5,foot,43-lift,6);
        g.save();g.translate(foot+3,44-lift);g.rotate(-swing*.32-.08);
        dot(g,0,0,9,'#fff8df',5,3.2);line(g,-5,1,5,1,2.3,'#fc8560');g.restore();
      }
    }
    g.translate(0,-jump*5);
    g.rotate(bug ? .07*stride : .07+.08*stride);
    g.scale(1+.038*spring,1-.057*spring);
    if(!bug){
      for(const j of both){
        const handY=7+j*12*stride, handX=j*(48-spring*2);
        line(g,j*27,3,handX,handY,6.5);
        dot(g,handX,handY,7,cream,7.5,3.3);
        dot(g,handX-j*1.7,handY-2,2.7,'white');
      }
    }
    const blink=!reduceMotion&&!bug&&Math.cos(.18*t+id*1.9)>.995;
    g.drawImage(baked(id,blink),-60,-60,120,120);
    g.restore();
  }

  // Side shelves use subdued edges so only the running characters look tappable.
  const edge='#387e82';
  function jar(g,x,y,color,h){
    g.save();g.translate(x,y);
    dot(g,0,2,27,'#23515d28',4.5);
    box(g,-18,-h,36,h,10,'#cff9f1',2.4,edge);
    box(g,-14,-h+12,28,h-16,6,color);
    for(let i=0;i<11;i++){
      const a=(i*7)%19-10,b=-6-(i*13)%(h-20);
      line(g,a,b,a+3,b-1,2.9,['#fff6ad','#fff','#ff8582'][i%3]);
    }
    box(g,-19,-h-4,38,9,4,'#fff6cb',2.5,edge);
    line(g,-11,-h+8,-11,-h+19,3.5,'#fff');
    box(g,-11,-h*.56,22,12,5,'#fff1cf');
    line(g,-5,-h*.56+6,5,-h*.56+6,2.5,'#e8a970');g.restore()
  }
  function props(g,w,h,u){
    // Home coordinates keep the middle 60% quiet in both orientations.
    const f=Math.min(w/740,u/517);
    g.save();g.translate(0,h);g.scale(f,f);
    dot(g,42,-5,96,'#2d828538',11);
    // Terracotta utensil crock, wooden spoon and wire whisk.
    g.save();g.translate(64,-53);g.rotate(-.32);
    line(g,0,-4,0,-55,10,edge);line(g,0,-4,0,-55,5.5,'#fcb968');
    dot(g,0,-63,12,'#ffcf7e',17,2.4,edge);dot(g,-2,-66,6,'#e7985d',9);g.restore();
    g.save();g.translate(76,-49);g.rotate(.27);
    for(const k of [15,7])dot(g,0,-36,k,null,26,2.6,edge);
    line(g,0,0,0,-13,10,edge);line(g,0,0,0,-13,5,'#ffe987');g.restore();
    path(g,'M34 -65H99L95 -14Q95 -6 85 -6H47Q38 -6 38 -14Z',shade(g,-65,63,'#ffca94','#ef8669'),3,edge);
    box(g,31,-69,71,13,6,'#fff0d4',3,edge);
    for(let i=0;i<3;i++)line(g,51+i*15,-46,52+i*15,-18,5,'#ffedd3');
    jar(g,118,-4,'#ee8b9a',44);
    g.restore();
    g.save();g.translate(w,h);g.scale(-f,f);
    // Cake stand with mint and raspberry macarons under the glass.
    dot(g,77,-5,71,'#246e793d',8);
    path(g,'M20 -39 C20 -127 134 -127 134 -39Z','#ccfff2ad',3,edge);
    dot(g,77,-110,7,'#ffeeb9',7,3,edge);
    for(const [x,y,col] of [[47,-48,'#fd976f'],[102,-48,'#69beb1'],[75,-72,'#ea95ac']]){
      box(g,x-26,y-11,52,22,10,col,2.4,edge);
      box(g,x-27,y-2,54,5,2,'#fff6da');
      line(g,x-14,y-6,x-5,y-6,3,'#ffffffad')
    }
    path(g,'M26 -59Q31 -85 55 -93',null,4,'#ffffff');
    path(g,'M67 -34 Q72 -15 45 -12 Q38 -8 46 -5 H108 Q115 -8 108 -12 Q81 -15 87 -34 Z','#fff2c6',3,edge);
    box(g,11,-40,132,10,5,'#fff5d1',3,edge);g.restore();
    for(const j of both){
      g.save();g.translate(j===1?0:w,h-Math.min(185*f,h*.54));g.scale(f*j,f);
      if(h/f>405){
        box(g,-15,-4,165,12,5,'#2b828637');
        box(g,-12,-14,160,12,4,'#fff2cf',2.6,edge);
        jar(g,23,-15,j>0?'#8cc1ef':'#ffc97a',50);
        jar(g,67,-15,j>0?'#ff8a76':'#a48cea',64);
        jar(g,111,-15,j>0?'#ffc252':'#ff9898',39);
      }
      g.restore()
    }
  }
  function home(g,w,h) {
    const u=Math.min(w,h), y=h*.53, tile=u*.116;
    g.fillStyle=shade(g,0,y,'#51bab9','#9ce7d9','#52c6bc');g.fillRect(0,0,w,h);
    for(let x=w/2-Math.ceil(w/2/tile)*tile;x<w;x+=tile){
      for(let k=y-tile;k>-tile;k-=tile){
        box(g,x+1,k+1,tile-2,tile-2,tile*.12,'#f4ffea27',1.7,'#f6ffdd44');
        line(g,x+tile*.15,k+4,x+.82*tile,k+4,2,'#ffffff34')
      }
    }
    g.fillStyle='#fffbd623';
    for(const x of [.13,.29,.81]){
      g.beginPath();g.moveTo(w*x,0);g.lineTo(w*(x+.1),0);g.lineTo(w*(x-.15),y);g.lineTo(w*(x-.25),y);g.fill()
    }
    const glow=g.createRadialGradient(w/2,y*.72,u*.09,w/2,y*.72,u*.58);
    glow.addColorStop(0,'#fffacf80');glow.addColorStop(1,'#fffacf00');g.fillStyle=glow;g.fillRect(0,0,w,y);
    props(g,w,y,u);
    // Curved bakery awning.
    const piece=u*.111;
    for(let i=-Math.ceil(w/2/piece);i<=w/2/piece+.5;i++){
      g.save();g.translate(w/2+i*piece,0);g.scale(piece/100,piece/100);
      path(g,'M-50 0 H50 V33 C50 101 -50 101 -50 33Z','#197e8633');
      path(g,'M-50 -2 H50 V22 C50 90 -50 90 -50 22Z',i%2?shade(g,0,73,'#fff4d2','#fffde9','#f9d69e'):shade(g,0,73,'#ff7e72','#ff9e81','#e66963'),1.7,'#b152534d');
      path(g,'M-38 28 Q-37 54 -13 59',null,4,'#ffffff62');g.restore()
    }
    g.fillStyle=shade(g,y,h-y,'#ffb384','#ff8369','#f57060');g.fillRect(0,y,w,h-y);
    const p=u*.112;
    g.fillStyle='#fff8cd38';
    for(let x=w/2-p*2*Math.ceil(w/4/p)-p/2;x<w;x+=p*2)g.fillRect(x,y,p,h-y);
    for(let k=y;k<h;k+=p*2)g.fillRect(0,k,w,p);
    g.fillStyle='#f15f5436';g.fillRect(0,y,w,12);
    g.fillStyle='#fff7d5';g.fillRect(0,y,w,6);
    for(let i=0;i<24;i++){
      const x=w*((i*.618+.11)%1),k=y+u*.047+(h-y-u*.05)*(i*.293%1);
      if(Math.abs(x-w/2)<Math.min(w*.34,u*.5))continue;
      g.save();g.translate(x,k);g.rotate(i*5.1);
      line(g,0,2,u*.018,2,u*.009,'#b4404638');
      line(g,0,0,u*.018,0,u*.009,['#d5ffeb','#ffe160','#f76b77','#fff1cf'][i%4]);g.restore()
    }
  }
  function lanes(g,w,h,top,n){
    const dy=(h-top)/n;
    g.fillStyle=shade(g,0,top,'#4bbfb8','#79e4cd');g.fillRect(0,0,w,h);
    for(let i=0;i<n;i++){
      const y=top+dy*i;
      g.fillStyle=i%2?shade(g,y,dy,'#ffdb9c','#ffdfac','#ffd69b'):shade(g,y,dy,'#ffe3b4','#ffe9be','#ffe1ad');
      g.fillRect(0,y,w,dy+.6);
      // Stitched seams and flour flecks sit behind the moving treats.
      g.save();g.setLineDash([7,8]);line(g,0,y,w,y,2,'#b7542e31');g.restore();
      for(let k=0;k<w/36;k++){
        const x=(k*137+100*i)%w,yy=y+dy*(.12+.76*((.373*k+i*.54)%1));
        dot(g,x,yy,1.9,'#be652a24');dot(g,x+4,yy+4,1.2,'#be652a24')
      }
    }
    const vignette=g.createLinearGradient(0,0,w,0);
    for(const stop of [0,.07,.93,1])vignette.addColorStop(stop,stop%1?'#e5894200':'#de723e40');
    g.fillStyle=vignette;g.fillRect(0,top,w,h-top);
    line(g,0,top,w,top,6,'#fffbe1')
  }
  // Cache one background. Match the screen pixel grid where possible to avoid resampling.
  let back=null;
  function kitchen(g,W,H,t=0,play=false,reduceMotion=false,top=72,n=5){
    if(W<=0||H<=0)return;
    if(!back||back.w!==W||back.h!==H||back.play!==play||back.top!==top||back.n!==n){
      const ratio=Math.min(g.canvas.width/W,2,Math.sqrt(3800000/(W*H)),4096/W,4096/H);
      const c=back?back.canvas:layer(1,1);
      c.width=Math.max(1,Math.round(W*ratio));c.height=Math.max(1,Math.round(H*ratio));
      const a=c.getContext('2d');style(a);a.scale(c.width/W,c.height/H);
      if(play)lanes(a,W,H,top,n);else home(a,W,H);
      back={canvas:c,w:W,h:H,top,n,play};
    }
    g.drawImage(back.canvas,0,0,W,H);
    if(!play){
      const u=Math.min(W,H);
      for(let i=0;i<12;i++){
        const x=(.075+i*.793%.85)*W;
        const y=H*(.1+.37*(i*.617%1));
        if(Math.abs(x-W/2)<u*.27)continue;
        shine(g,x,y,u*(.012+(reduceMotion?0:.005*Math.sin(t*.003+i*4))),'#ffffecbd')
      }
    }
  }
  window.Art={snack,kitchen};
})();
