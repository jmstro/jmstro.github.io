// View coordinates are the original concept plates scaled to 860 units.
// Only the film of drifting light, foam, embers, and airborne spray moves.
const W=860,H=484,pi=Math.PI,turn=2*pi
const {sin,cos,max,min}=Math
const fract=n=>n-Math.floor(n)
const amber='#ffae40',sun='#ffdc7b',cream='#fff9dd',ice='#90eeff',aqua='#5fffea'
const lamps={
  tide:[[615,62,39],[613,154,14],[584,185,22],[644,203,25],[541,247,23],[754,332,22]],
  study:[[164,84,53],[308,106,39],[673,101,46],[612,269,70]],
  works:[[452,32,61],[40,269,58],[381,160,32],[545,159,33],[529,271,34],[637,309,13]],
  crown:[[20,109,51],[712,162,38],[674,300,36],[195,271,22],[85,292,25]],
  dawn:[[160,58,32],[526,226,84]]
}
function makeSpot(color) {
 const c=document.createElement('canvas')
 c.width=c.height=128
 const p=c.getContext('2d'),g=p.createRadialGradient(64,64,0,64,64,63)
 g.addColorStop(0,cream);g.addColorStop(.14,color+'b0');g.addColorStop(.38,color+'62')
 g.addColorStop(.65,color+'25');g.addColorStop(1,color+'00')
 p.fillStyle=g;p.fillRect(0,0,128,128)
 return c
}
export function air(root,name,spec){
 const glow0=lamps[name]||spec?.lamps||(spec&&[])
 if(!root||!glow0)return ()=>{}
 let seed=17223231
 const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 const field=Array.from({length:154},()=>({x:rand(),y:rand(),z:rand(),p:rand(),s:rand()}))
 const glows=new Map()
 const image=root.querySelector('img')
 const c=document.createElement('canvas')
 c.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;display:block;'
 c.setAttribute('aria-hidden','true')
 const ctx=c.getContext('2d')
 if(!ctx)return ()=>{}
 root.appendChild(c)
 const motion=window.matchMedia?.('(prefers-reduced-motion: reduce)')
 let dead=false,raf=0,last=-1e6,t=0,sx=1,sy=1,ox=0,oy=0
 function size(){
  if(dead)return
  const w=root.clientWidth,h=root.clientHeight
  if(!w||!h)return
  const k=Math.min(window.devicePixelRatio||1,1.7,Math.sqrt(1570000/(w*h)))
  c.width=Math.round(w*k);c.height=Math.round(h*k)
  sx=c.width/W;sy=c.height/H;ox=oy=0
  if(image&&(name==='tide'||name==='dawn')){
   const style=getComputedStyle(image),iw=image.clientWidth,ih=image.clientHeight
   const [x,y]=style.objectPosition.split(' ').map(n=>parseFloat(n)/100)
   const fit=style.objectFit
   const scale=fit==='cover'?max(iw/W,ih/H):min(iw/W,ih/H)
   const ww=fit==='fill'?iw:scale*W,hh=fit==='fill'?ih:scale*H
   sx=ww*k/W;sy=hh*k/H;ox=(iw-ww)*(x||0)*k;oy=(ih-hh)*(y||0)*k
  }
  paint()
 }
 function glow(x,y,r,color,a){
  if(a<.01)return
  if(!glows.has(color))glows.set(color,makeSpot(color))
  ctx.globalAlpha=min(1,a)
  ctx.drawImage(glows.get(color),x-r,y-r,r*2,r*2)
 }
 function stroke(x,y,X,Y,w,col,a){
  if(a<.025)return
  ctx.strokeStyle=col;ctx.lineWidth=w;ctx.globalAlpha=min(a,1)
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()
 }
 function glitter(x,y,r,col,a){
  if(a<.03)return
  glow(x,y,r*1.7,col,.77*a)
  stroke(x-r,y,x+r,y,.59,cream,a);stroke(x,y-r*1.23,x,y+r*1.23,.59,cream,a)
  glow(x,y,r*.65,cream,a)
 }
 // Airborne haze and soft shafts of light. The light tapers across the shaft.
 function beam(x,y,length,width,angle,col,a){
  ctx.save();ctx.translate(x,y);ctx.rotate(angle)
  const fog=ctx.createLinearGradient(0,0,length,0)
  fog.addColorStop(0,col);fog.addColorStop(.4,col+'96');fog.addColorStop(1,col+'00')
  ctx.fillStyle=fog
  for(let i=1;i<6;i++){
   const v=width*i/5
   ctx.globalAlpha=a/5
   ctx.beginPath();ctx.moveTo(0,-1);ctx.lineTo(length,-v);ctx.lineTo(length,v);ctx.lineTo(0,1);ctx.fill()
  }
  ctx.restore()
 }
 function stars(x,y,w,h,n){
  for(let i=0;i<n;i++){
   const f=field[80+i],X=x+w*f.x,Y=y+h*f.y
   const a=max(0,sin(f.p*turn+t*(.6+1.2*f.z)))**6
   if(f.s>.65)glitter(X,Y,1.5+f.s*2,ice,.82*a)
   else glow(X,Y,1+f.s*3,ice,.15+.75*a)
  }
 }
 function comet(x,y,rate,len,angle){
  const v=fract((t+1.25)/rate)*rate
  if(v>1.22)return
  const p=sin(v*pi/1.22),X=x+len*v*cos(angle),Y=y+len*v*sin(angle)
  beam(X,Y,len*.44,1.9,angle+pi,ice,p*.84);glow(X,Y,4,cream,p)
 }
 function ripple(x,y,w,h,n,sz,col){
  for(let i=0;i<n;i++){
   const f=field[i+7]
   const a=max(0,sin(f.p*turn+t*(1.3+2.5*f.s)))
   if(a<.21)continue
   const X=x+w*f.x+sz*4*sin(t*1.2+f.x*turn),Y=y+h*f.y+sz*1.6*sin(f.y*turn-1.47*t)
   const r=(1+5*f.z)*sz*a
   stroke(X,Y,X+r,Y-.42*sz,.83*sz,col,a**3*.79)
   if(i%8===0)glitter(X,Y,3*sz,col,a**5*.8)
  }
 }
 function spray(x,y,w,height,period,offset){
  const v=fract((t+offset)/period)*period
  if(v>1.6)return
  for(let i=0;i<38;i++){
   const f=field[i],u=v/1.6-.25*f.s
   if(u<=0||u>1)continue
   const X=x+w*((f.x-.5)*(.35+.74*u)-.15*u),Y=y-height*(.15+.85*f.y)*4*u*(1-u)
   const a=.72*(1-u)**2
   glow(X,Y,1+f.z*2,ice,a)
   if(!(i%6))glow(X,Y,8+f.x*12,ice,a*.34)
  }
 }
 function motes(x,y,w,h,n,col,drift){
  for(let i=0;i<n;i++){
   const f=field[i],v=fract(f.p+t*.019*(.42+f.s))
   const a=sin(pi*v)*(.52+.48*sin(f.x*turn+t*(.72+f.y*1.7)))
   const X=x+w*f.x+drift*(sin(v*turn+f.z*turn)+cos(.53*t+i)*.31)
   const Y=y+h*(1-v)+drift*.19*sin(t*.7+f.y*turn)
   glow(X,Y,1.5+f.z*2.9,col,a*.88)
   if(i%3===1)glow(X,Y,5+f.z*5,col,a*.25)
  }
 }
 function engine(){
  // Bubbles follow the elliptical boundary of the porthole.
  for(let i=0;i<23;i++){
   const f=field[i],v=fract(t*(.13+.19*f.z)+f.p)
   const X=658+76*(f.x-.5)+1.7*sin(i+t*2.2),Y=261-v*120
   if(((X-656)/48)**2+((Y-206)/51)**2>.91)continue
   const r=.7+f.s*2.3
   ctx.beginPath();ctx.arc(X,Y,r,0,turn);ctx.strokeStyle=aqua
   ctx.lineWidth=.52;ctx.globalAlpha=.55;ctx.stroke()
   glow(X-r*.28,Y-r*.47,1.4,cream,.8)
  }
  glow(661,206,63,aqua,.22+.07*cos(t*1.79))
  for(let i=0;i<32;i++){
   const f=field[i],v=fract(t*(1.4+f.z*.7)+f.p)
   const b=692+32*(f.x-.5),a=245+41*(f.x-.5),l=2+f.y*6
   let y=315+v*52
   stroke(b,y,b-.3,y+l,.5+f.z*.6,ice,.36*sin(pi*v))
   y=154+v*68
   stroke(a+13-28*Math.sqrt(v),y,a+11-28*Math.sqrt(v),y+l,.46+f.y*.47,ice,.4*sin(pi*v))
  }
  for(let i=0;i<10;i++){
   const s=field[i],v=fract(t*.3+s.p)
   glow(196-18*v+7*sin(t*1.1+i),224-52*v,10+13*v,ice,.19*sin(pi*v))
  }
  ripple(654,381,151,23,34,.85,aqua)
  ripple(258,327,77,13,28,.68,ice)
  spray(690,372,45,14,2.5,1)
  glitter(529,272,6,sun,.62+.37*cos(t*1.9))
 }
 function snow(x,y,w,h,n,sz,col,wind){
  for(let i=0;i<n;i++){
   const f=field[i%154],v=fract(f.p+t*(.03+.06*f.s)),X=x+w*fract(f.x+v*(wind||0)+.02*sin(t*.8+f.z*turn)),Y=y+h*v
   glow(X,Y,(.8+2.2*f.z)*(sz||1),col||cream,.85*sin(pi*min(1,v*1.02)))
  }
 }
 function rain(x,y,w,h,n,col){
  for(let i=0;i<n;i++){const f=field[i%154],v=fract(f.p+t*(1.1+f.s)),X=x+w*fract(f.x-.12*v),Y=y+h*v;stroke(X,Y,X-3,Y+9+8*f.z,.6,col||ice,.34*sin(pi*v))}
 }
 function bubbles(x,y,w,h,n,col){
  for(let i=0;i<n;i++){
   const f=field[(i+31)%154],v=fract(f.p+t*(.05+.1*f.s)),X=x+w*f.x+4*sin(t*1.6+i),Y=y+h*(1-v),r=.8+f.z*2.8
   ctx.beginPath();ctx.arc(X,Y,r,0,turn);ctx.strokeStyle=col||aqua;ctx.lineWidth=.6;ctx.globalAlpha=.6*sin(pi*v);ctx.stroke();glow(X-r*.3,Y-r*.4,1.5,cream,.6*sin(pi*v))
  }
 }
 function embers(x,y,w,h,n,col){
  for(let i=0;i<n;i++){const f=field[(i+57)%154],v=fract(f.p+t*(.16+.25*f.s)),X=x+w*(.5+(f.x-.5)*(.4+v))+6*sin(t*2+i),Y=y+h*(1-v);glow(X,Y,1+1.6*f.z,col||amber,(1-v)*.95);if(!(i%4))glow(X,Y,6,col||amber,(1-v)*.3)}
 }
 function steam(x,y,w,h,n,col){
  for(let i=0;i<n;i++){const f=field[(i+11)%154],v=fract(f.p+t*(.09+.1*f.s));glow(x+w*(f.x-.5)*(.4+v)+5*sin(t+i),y-h*v,9+22*v,col||'#cfe6ee',.17*sin(pi*v))}
 }
 function flash(x,y,r,every,col){
  const v=fract(t/(every||9))*(every||9);if(v>.5)return
  glow(x,y,r,col||ice,(v<.08||v>.16&&v<.24?.9:.25)*(1-v*2))
 }
 // [kind, ...numbers] straight from the room's file
 const kinds={motes,ripple,spray,stars,comet,snow,rain,bubbles,embers,steam,flash,
  glow:(x,y,r,col,a,speed)=>glow(x,y,r,col,a*(1+.3*sin(t*(speed||1)))),
  glitter:(x,y,r,col,speed)=>glitter(x,y,r,col,max(0,sin(t*(speed||1)+x))**8),
  beam:(x,y,len,w,angle,col,a,sway)=>beam(x,y,len,w,angle+(sway||0)*sin(t*.5),col,a*(1+.25*sin(t*.7)))}
 function paint(){
  if(dead||!c.width||!c.height)return
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,c.width,c.height)
  ctx.setTransform(sx,0,0,sy,ox,oy)
  ctx.save();ctx.beginPath();ctx.rect(0,0,W,H);ctx.clip()
  ctx.globalCompositeOperation='lighter';ctx.lineCap='round'
  for(const [x,y,r] of glow0){
   const a=.58+.075*sin(3.73*t+x)+.044*sin(8.52*t+y)+.042*cos(t*11+x)
   glow(x,y,r,amber,a*.67);glow(x,y,r*.42,sun,a*.73)
  }
  for(const [k,...a] of spec?.fx||[])kinds[k]?.(...a)
  switch(name){
   case 'tide':{
    const phase=t*.69
    beam(615,62,330,31,-.195+.13*sin(phase),sun,.31+.22*cos(phase))
    if(cos(phase)<0)beam(615,62,410,43,pi-.025+.14*sin(phase),sun,.13*(-cos(phase)))
    glow(615,62,77,sun,.16+.2*max(0,cos(phase))**14)
    glitter(615,62,11,cream,.85*max(0,cos(phase))**16)
    stars(4,1,487,150,60);stars(663,0,193,137,30);comet(438,6,12.8,111,2.72)
    motes(424,110,421,257,47,sun,17)
    ripple(174,350,277,48,64,1.23,ice);ripple(239,416,313,65,72,1.31,aqua)
    ripple(778,318,81,51,28,1,cream)
    spray(469,394,100,35,3.4,.26);spray(392,338,70,25,4.9,2.76)
    spray(827,372,76,36,4.3,1.96)
    break
   }
   case 'study':
    beam(463,100,334,83,2.07,ice,.066+.018*sin(t*.69))
    beam(455,96,313,28,1.92,ice,.055)
    glow(459,97,63,ice,.14+.04*sin(.78*t))
    motes(38,59,783,361,74,sun,13)
    ripple(356,214,173,24,35,.82,ice)
    glitter(109,334,6,sun,.86*max(0,cos(t*.99))**24)
    glitter(432,311,6,sun,.8*max(0,sin(t*.95))**20)
    break
   case 'works':engine();motes(20,88,772,300,53,sun,9);break
   case 'crown':
    stars(39,64,107,138,22);stars(259,9,330,86,33);stars(555,64,136,102,22)
    comet(677,68,10.6,75,2.7)
    beam(630,106,305,70,2.04,ice,.075+.023*cos(t*.83))
    beam(807,126,335,49,2.57,aqua,.061+.027*cos(t*.49))
    ripple(534,222,132,21,20,.7,ice)
    glow(433,142,77,aqua,.13+.063*sin(t*.8))
    motes(83,52,701,352,73,ice,14)
    for(let i=0;i<4;i++)glitter(432+cos(i*pi*.5+t*.27)*54,135+sin(i*pi*.5+t*.27)*52,6,ice,max(0,sin(t*1.6+i))**10)
    break
   case 'dawn':
    for(let i=0;i<6;i++)beam(526,225,325,30,2.67+.44*i+.08*sin(t*.36+i),sun,.11+.05*sin(i+t*.5))
    ripple(356,295,234,117,91,1.7,cream);ripple(683,353,149,52,51,1.1,ice)
    glow(160,58,78,sun,.37+.14*sin(.8*t))
    motes(0,100,859,366,87,sun,20)
    spray(402,402,110,21,3.3,1.1);break
  }
  ctx.restore()
 }
 function run(ms){
  if(dead||document.hidden||motion?.matches)return
  if(ms-last>=32){
   t+=min(75,ms-last)/1000;last=ms;paint()
  }
  raf=requestAnimationFrame(run)
 }
 function resume(){
  cancelAnimationFrame(raf)
  if(dead||document.hidden)return
  last=performance.now()
  if(!motion?.matches)raf=requestAnimationFrame(run)
  else paint()
 }
 const ob=typeof ResizeObserver==='function'?new ResizeObserver(size):null
 ob?.observe(root);if(image)ob?.observe(image)
 window.addEventListener('resize',size)
 motion?.addEventListener?.('change',resume)
 document.addEventListener('visibilitychange',resume)
 size();resume()
 return ()=>{
  dead=true;cancelAnimationFrame(raf);ob?.disconnect()
  window.removeEventListener('resize',size);motion?.removeEventListener?.('change',resume)
  document.removeEventListener('visibilitychange',resume)
  glows.clear();c.width=c.height=1;c.remove()
 }
}
