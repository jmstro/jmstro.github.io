/*! Capy Dash. 3D drawing by three.js, Copyright 2010-2026 three.js authors, MIT License. */
(()=>{var Jd=0,kh=1,Kd=2;var Fs=1,jd=2,wr=3,ms=0,_n=1,Yn=2,Os=0,gs=1,Co=2,zh=3,Hh=4,Qd=5;var Bs=100,tf=101,ef=102,nf=103,sf=104,rf=200,of=201,af=202,lf=203,Gh=204,Vh=205,cf=206,hf=207,uf=208,df=209,ff=210,pf=211,mf=212,gf=213,xf=214,ka=0,za=1,Ha=2,hr=3,Ga=4,Va=5,Wa=6,Xa=7,Ml=0,_f=1,yf=2,Qn=0,Wh=1,Xh=2,qh=3,Yh=4,$h=5,Zh=6,Jh=7;var Kh=300,$i=301,xs=302,Po=303,Io=304,ur=1e3,Zn=1001,qa=1002,Ye=1003,Sl=1004;var jh=1005;var Ln=1006,vf=1007;var Zi=1008;var kn=1009,Qh=1010,tu=1011,Tr=1012,wl=1013,di=1014,Nn=1015,fi=1016,Tl=1017,El=1018,ks=1020,eu=35902,nu=35899,iu=1021,su=1022,pi=1023,Ti=1026,Ii=1027,Al=1028,Rl=1029,_s=1030,Cl=1031;var Pl=1033,Lo=33776,Do=33777,No=33778,Uo=33779,Il=35840,Ll=35841,Dl=35842,Nl=35843,Ul=36196,Fl=37492,Ol=37496,Bl=37488,kl=37489,Fo=37490,zl=37491,Hl=37808,Gl=37809,Vl=37810,Wl=37811,Xl=37812,ql=37813,Yl=37814,$l=37815,Zl=37816,Jl=37817,Kl=37818,jl=37819,Ql=37820,tc=37821,ec=36492,nc=36494,ic=36495,sc=36283,rc=36284,Oo=36285,oc=36286;var Zr=2300,Ya=2301,Oa=2302,Rh=2303,Ch=2400,Ph=2401,Ih=2402;var bf=3200;var Bo=0,Mf=1,mi="",on="srgb",Jr="srgb-linear",Kr="linear",Le="srgb";var Ba=7680;var Sf=519,wf=512,Tf=513,Ef=514,ru=515,Af=516,Rf=517,ou=518,au=519,Cf=35044,zs=35048;var lu="300 es",Jn=2e3,dr=2001;function M0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var S0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(S0.Float16Array=Float16Array);function w0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pf(){let i=jr("canvas");return i.style.display="block",i}var pd={},fr=null;function cu(...i){let t="THREE."+i.shift();fr?fr("log",t,...i):console.log(t,...i)}function If(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=If(i);let t="THREE."+i.shift();if(fr)fr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=If(i);let t="THREE."+i.shift();if(fr)fr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function wi(...i){let t=i.join(" ");t in pd||(pd[t]=!0,Jt(...i))}function Lf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Df={[ka]:ka,[Ha]:Wa,[Ga]:Ga,[hr]:Va,[za]:za,[Wa]:Ha,[Xa]:Xa,[Va]:hr},Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var eh=Math.PI/180,$a=180/Math.PI;function Er(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function T0(i,t){return(i%t+t)%t}function nh(i,t,e){return(1-e)*i+e*t}function ac(i){return Math.pow(2,Math.floor(Math.log2(i)))}function hu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function E0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function A0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var gu=class gu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gu.prototype.isVector2=!0;var ot=gu,Kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),T=Math.sin(y);g=Math.sin(g*y)/T,a=Math.sin(a*y)/T,l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+x*a}else{l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xu=class xu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(md.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(md.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ih.copy(this).projectOnVector(t),this.sub(ih)}reflect(t){return this.sub(ih.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xu.prototype.isVector3=!0;var D=xu,ih=new D,md=new Kn,_u=class _u{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],y=s[1],T=s[4],v=s[7],E=s[2],M=s[5],_=s[8];return r[0]=o*x+a*y+l*E,r[3]=o*m+a*T+l*M,r[6]=o*g+a*v+l*_,r[1]=c*x+h*y+d*E,r[4]=c*m+h*T+d*M,r[7]=c*g+h*v+d*_,r[2]=u*x+f*y+p*E,r[5]=u*m+f*T+p*M,r[8]=u*g+f*v+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sh.makeScale(t,e)),this}rotate(t){return wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sh.makeRotation(-t)),this}translate(t,e){return wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};_u.prototype.isMatrix3=!0;var ne=_u,sh=new ne,gd=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function R0(){let i={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jr]:{primaries:t,whitePoint:n,transfer:Kr,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var ye=R0();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,Za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zs===void 0&&(Zs=jr("canvas")),Zs.width=t.width,Zs.height=t.height;let s=Zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},C0=0,pr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(rh(s[o].image)):r.push(rh(s[o]))}else r=rh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function rh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var P0=0,oh=new D,Dn=class i extends Ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=Ln,o=Zi,a=pi,l=kn,c=i.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Er(),this.name="",this.source=new pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oh).x}get height(){return this.source.getSize(oh).y}get depth(){return this.source.getSize(oh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ur:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ur:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Kh;Dn.DEFAULT_ANISOTROPY=1;var yu=class yu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,v=(f+1)/2,E=(g+1)/2,M=(h+u)/4,_=(d+x)/4,S=(p+m)/4;return T>v&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=M/n,r=_/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yu.prototype.isVector4=!0;var Oe=yu,Ja=class extends Ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new pr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Ja{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qr=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var bl=class bl{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,m)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Js.setFromMatrixColumn(t,0).length(),r=1/Js.setFromMatrixColumn(t,1).length(),o=1/Js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(I0,t,L0)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),ns.crossVectors(n,Hn),ns.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),ns.crossVectors(n,Hn)),ns.normalize(),aa.crossVectors(Hn,ns),s[0]=ns.x,s[4]=aa.x,s[8]=Hn.x,s[1]=ns.y,s[5]=aa.y,s[9]=Hn.y,s[2]=ns.z,s[6]=aa.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],T=n[7],v=n[11],E=n[15],M=s[0],_=s[4],S=s[8],P=s[12],A=s[1],F=s[5],k=s[9],U=s[13],z=s[2],I=s[6],C=s[10],N=s[14],q=s[3],W=s[7],tt=s[11],ft=s[15];return r[0]=o*M+a*A+l*z+c*q,r[4]=o*_+a*F+l*I+c*W,r[8]=o*S+a*k+l*C+c*tt,r[12]=o*P+a*U+l*N+c*ft,r[1]=h*M+d*A+u*z+f*q,r[5]=h*_+d*F+u*I+f*W,r[9]=h*S+d*k+u*C+f*tt,r[13]=h*P+d*U+u*N+f*ft,r[2]=p*M+x*A+m*z+g*q,r[6]=p*_+x*F+m*I+g*W,r[10]=p*S+x*k+m*C+g*tt,r[14]=p*P+x*U+m*N+g*ft,r[3]=y*M+T*A+v*z+E*q,r[7]=y*_+T*F+v*I+E*W,r[11]=y*S+T*k+v*C+E*tt,r[15]=y*P+T*U+v*N+E*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*f-c*u,T=a*f-c*d,v=a*u-l*d,E=o*f-c*h,M=o*u-l*h,_=o*d-a*h;return e*(x*y-m*T+g*v)-n*(p*y-m*E+g*M)+s*(p*T-x*E+g*_)-r*(p*v-x*M+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*a-n*o,T=e*l-s*o,v=e*c-r*o,E=n*l-s*a,M=n*c-r*a,_=s*c-r*l,S=h*x-d*p,P=h*m-u*p,A=h*g-f*p,F=d*m-u*x,k=d*g-f*x,U=u*g-f*m,z=y*U-T*k+v*F+E*A-M*P+_*S;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/z;return t[0]=(a*U-l*k+c*F)*I,t[1]=(s*k-n*U-r*F)*I,t[2]=(x*_-m*M+g*E)*I,t[3]=(u*M-d*_-f*E)*I,t[4]=(l*A-o*U-c*P)*I,t[5]=(e*U-s*A+r*P)*I,t[6]=(m*v-p*_-g*T)*I,t[7]=(h*_-u*v+f*T)*I,t[8]=(o*k-a*A+c*S)*I,t[9]=(n*A-e*k-r*S)*I,t[10]=(p*M-x*v+g*y)*I,t[11]=(d*v-h*M-f*y)*I,t[12]=(a*P-o*F-l*S)*I,t[13]=(e*F-n*P+s*S)*I,t[14]=(x*T-p*E-m*y)*I,t[15]=(h*E-d*T+u*y)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,x=o*h,m=o*d,g=a*d,y=l*c,T=l*h,v=l*d,E=n.x,M=n.y,_=n.z;return s[0]=(1-(x+g))*E,s[1]=(f+v)*E,s[2]=(p-T)*E,s[3]=0,s[4]=(f-v)*M,s[5]=(1-(u+g))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(p+T)*_,s[9]=(m-y)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Js.set(s[0],s[1],s[2]).length(),a=Js.set(s[4],s[5],s[6]).length(),l=Js.set(s[8],s[9],s[10]).length();r<0&&(o=-o),oi.copy(this);let c=1/o,h=1/a,d=1/l;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=d,oi.elements[9]*=d,oi.elements[10]*=d,e.setFromRotationMatrix(oi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Jn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Jn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===dr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Jn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Jn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===dr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};bl.prototype.isMatrix4=!0;var Re=bl,Js=new D,oi=new Re,I0=new D(0,0,0),L0=new D(1,1,1),ns=new D,aa=new D,Hn=new D,_d=new Re,yd=new Kn,jn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _d.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_d,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yd.setFromEuler(this),this.setFromQuaternion(yd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},D0=0,vd=new D,Ks=new Kn,Oi=new Re,la=new D,zr=new D,N0=new D,U0=new Kn,bd=new D(1,0,0),Md=new D(0,1,0),Sd=new D(0,0,1),wd={type:"added"},F0={type:"removed"},js={type:"childadded",child:null},ah={type:"childremoved",child:null},lh=!0,ch=!0,sn=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new jn,n=new Kn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new ne}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=lh,this.matrixWorldAutoUpdate=ch,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.premultiply(Ks),this}rotateX(t){return this.rotateOnAxis(bd,t)}rotateY(t){return this.rotateOnAxis(Md,t)}rotateZ(t){return this.rotateOnAxis(Sd,t)}translateOnAxis(t,e){return vd.copy(t).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bd,t)}translateY(t){return this.translateOnAxis(Md,t)}translateZ(t){return this.translateOnAxis(Sd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?la.copy(t):la.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(zr,la,this.up):Oi.lookAt(la,zr,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Oi),this.quaternion.premultiply(Ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wd),js.child=t,this.dispatchEvent(js),js.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(F0),ah.child=t,this.dispatchEvent(ah),ah.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wd),js.child=t,this.dispatchEvent(js),js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,N0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,U0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ch}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ch=t}};sn.DEFAULT_UP=new D(0,1,0);var Me=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},O0={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(O0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function hh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=T0(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=hh(o,r,t+1/3),this.g=hh(o,r,t),this.b=hh(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=Nf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return ye.workingToColorSpace(Tn.copy(this),t),Math.round(de(Tn.r*255,0,255))*65536+Math.round(de(Tn.g*255,0,255))*256+Math.round(de(Tn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(Tn.copy(this),e);let n=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=on){ye.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,n=Tn.g,s=Tn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(Rs),ai.s===0&&(ai.h=Rs.h),Rs.s===0&&(Rs.h=ai.h);let n=nh(ai.h,Rs.h,e),s=nh(ai.s,Rs.s,e),r=nh(ai.l,Rs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new xt;xt.NAMES=Nf;var eo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new xt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},os=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new D,Bi=new D,uh=new D,ki=new D,Qs=new D,tr=new D,Td=new D,dh=new D,fh=new D,ph=new D,mh=new Oe,gh=new Oe,xh=new Oe,no=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),Bi.subVectors(n,e),uh.subVectors(t,e);let o=li.dot(li),a=li.dot(Bi),l=li.dot(uh),c=Bi.dot(Bi),h=Bi.dot(uh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(o,ki.y),l.addScaledVector(a,ki.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return mh.setScalar(0),gh.setScalar(0),xh.setScalar(0),mh.fromBufferAttribute(t,e),gh.fromBufferAttribute(t,n),xh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(mh,r.x),o.addScaledVector(gh,r.y),o.addScaledVector(xh,r.z),o}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),Bi.subVectors(t,e),li.cross(Bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),li.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Qs.subVectors(s,n),tr.subVectors(r,n),dh.subVectors(t,n);let l=Qs.dot(dh),c=tr.dot(dh);if(l<=0&&c<=0)return e.copy(n);fh.subVectors(t,s);let h=Qs.dot(fh),d=tr.dot(fh);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Qs,o);ph.subVectors(t,r);let f=Qs.dot(ph),p=tr.dot(ph);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(tr,a);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Td.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Td,a);let g=1/(m+x+u);return o=x*g,a=u*g,e.copy(n).addScaledVector(Qs,o).addScaledVector(tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ai=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Hr),ha.subVectors(this.max,Hr),er.subVectors(t.a,Hr),nr.subVectors(t.b,Hr),ir.subVectors(t.c,Hr),!_h(B0,er,nr,ir,ha)))return!1;is.subVectors(nr,er),ss.subVectors(ir,nr),Cs.subVectors(er,ir);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Cs.z,Cs.y,is.z,0,-is.x,ss.z,0,-ss.x,Cs.z,0,-Cs.x,-is.y,is.x,0,-ss.y,ss.x,0,-Cs.y,Cs.x,0];return _h(e,er,nr,ir,ha)?(ua.crossVectors(is,ss),e=[ua.x,ua.y,ua.z],_h(e,er,nr,ir,ha)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new D,new D,new D,new D,new D,new D,new D,new D],ci=new D,ca=new Ai,er=new D,nr=new D,ir=new D,is=new D,ss=new D,Cs=new D,Hr=new D,ha=new D,ua=new D,Ps=new D,B0=[1,0,0,0,1,0,0,0,1];function _h(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ps.fromArray(i,r);let a=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=t.dot(Ps),c=e.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var nn=new D,da=new ot,k0=0,gn=class extends Ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:k0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cf,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=t!==void 0?hu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)da.fromBufferAttribute(this,e),da.applyMatrix3(t),this.setXY(e,da.x,da.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):E0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):A0(t,this.array)}};var gr=class extends gn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xr=class extends gn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends gn{constructor(t,e,n){super(new Float32Array(t),e,n)}},z0=new Ai,Gr=new D,yh=new D,Vi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):z0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);let e=Gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(yh)),this.expandByPoint(Gr.copy(t.center).sub(yh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},H0=0,$n=new Re,vh=new sn,sr=new D,Gn=new Ai,Vr=new Ai,Mi=new D,fa=new D,pa=new D,Ne=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(M0(t)?xr:gr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return vh.lookAt(t),vh.updateMatrix(),this.applyMatrix4(vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(fa.addVectors(this.boundingBox.min,Gn.min),pa.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(fa),this.boundingBox.expandByPoint(pa)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(fa.addVectors(Gn.min,Vr.min),pa.addVectors(Gn.max,Vr.max),Gn.expandByPoint(fa),Gn.expandByPoint(pa)):(Gn.expandByPoint(Vr.min),Gn.expandByPoint(Vr.max))}Gn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Mi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Mi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Mi.fromBufferAttribute(a,c),l&&(sr.fromBufferAttribute(t,c),Mi.add(sr)),s=Math.max(s,n.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new D,l[P]=new D;let h=new D,d=new D,u=new D,f=new ot,p=new ot,x=new ot,m=new D,g=new D;function y(P,A,F){c[P]=c[A]=c[F]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,F),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,F),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let k=1/(p.x*x.y-x.x*p.y);isFinite(k)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(k),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(k),a[P].add(m),a[A].add(m),a[F].add(m),l[P].add(g),l[A].add(g),l[F].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let P=0,A=T.length;P<A;++P){let F=T[P],k=F.start,U=F.count;for(let z=k,I=Math.min(t.count,k+U);z<I;z+=3)y(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new D,E=new D,M=new D,_=new D;function S(P){M.fromBufferAttribute(s,P),_.copy(M);let A=a[P];v.copy(A),v.sub(M.multiplyScalar(M.dot(A))).normalize(),v.lengthSq()===0&&(Math.abs(_.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(_,v).normalize()),E.crossVectors(_,A);let k=E.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,k)}for(let P=0,A=n.count;P<A;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new gn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mi.fromBufferAttribute(t,e),Mi.normalize(),t.setXYZ(e,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new gn(u,h,d)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var bh=new D,G0=new D,V0=new ne,hi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bh.subVectors(n,e).cross(G0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(bh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||V0.getNormalMatrix(t),s=this.coplanarPoint(bh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},W0=0,Ri=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Er(),this.name="",this.type="Material",this.blending=gs,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gh,this.blendDst=Vh,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Hi=new D,Mh=new D,ma=new D,ga=new D,io=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mh.copy(t).add(e).multiplyScalar(.5),ma.copy(e).sub(t).normalize(),ga.copy(this.origin).sub(Mh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ma),a=ga.dot(this.direction),l=-ga.dot(ma),c=ga.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Mh).addScaledVector(ma,u),f}intersectSphere(t,e){if(t.radius<0)return null;Hi.subVectors(t.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,T=n.z-o.z,v=Math.abs(l),E=Math.abs(c),M=Math.abs(h),_,S,P,A,F,k,U,z,I,C,N,q;if(v>=E&&v>=M?(P=l,k=d,I=p,q=g,l>=0?(_=c,S=h,A=u,F=f,U=x,z=m,C=y,N=T):(_=h,S=c,A=f,F=u,U=m,z=x,C=T,N=y)):E>=M?(P=c,k=u,I=x,q=y,c>=0?(_=h,S=l,A=f,F=d,U=m,z=p,C=T,N=g):(_=l,S=h,A=d,F=f,U=p,z=m,C=g,N=T)):(P=h,k=f,I=m,q=T,h>=0?(_=l,S=c,A=d,F=u,U=p,z=x,C=g,N=y):(_=c,S=l,A=u,F=d,U=x,z=p,C=y,N=g)),P===0)return null;let W=_/P,tt=S/P,ft=1/P,Rt=A-W*k,ie=F-tt*k,$=U-W*I,bt=z-tt*I,It=C-W*q,Gt=N-tt*q,Mt=It*bt-Gt*$,Vt=Rt*Gt-ie*It,He=$*ie-bt*Rt;if(s){if(Mt<0||Vt<0||He<0)return null}else if((Mt<0||Vt<0||He<0)&&(Mt>0||Vt>0||He>0))return null;let Xt=Mt+Vt+He;if(Xt===0)return null;let ue=ft*(Mt*k+Vt*I+He*q);return(Xt>0?ue<0:ue>0)?null:this.at(ue/Xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},as=class extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ed=new Re,Is=new io,xa=new Vi,Ad=new D,_a=new D,ya=new D,va=new D,Rd=new D,Cd=new D,Pd=new D,ba=new ot,Ma=new ot,Sa=new ot,Sh=new Oe,wa=new Oe,Id=new D,Ta=new D,le=class extends sn{constructor(t=new Ne,e=new as){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){wa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Sh.fromBufferAttribute(o[c],e),a?wa.addScaledVector(Sh,d):wa.addScaledVector(Sh.sub(n),d))}n.add(wa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),Is.copy(t.ray).recast(t.near),!(xa.containsPoint(Is.origin)===!1&&(Is.intersectSphere(xa,Ad)===null||Is.origin.distanceToSquared(Ad)>(t.far-t.near)**2))&&(Ed.copy(r).invert(),Is.copy(t.ray).applyMatrix4(Ed),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,E=T;v<E;v+=3){let M=a.getX(v),_=a.getX(v+1),S=a.getX(v+2);s=Ea(this,g,t,n,c,h,d,M,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),T=a.getX(m+1),v=a.getX(m+2);s=Ea(this,o,t,n,c,h,d,y,T,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,E=T;v<E;v+=3){let M=v,_=v+1,S=v+2;s=Ea(this,g,t,n,c,h,d,M,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=m,T=m+1,v=m+2;s=Ea(this,o,t,n,c,h,d,y,T,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function X0(i,t,e,n,s,r,o,a){let l;if(t.side===_n?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ms,a),l===null)return null;Ta.copy(a),Ta.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ta);return c<e.near||c>e.far?null:{distance:c,point:Ta.clone(),object:i}}function Ea(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,_a),i.getVertexAttribute("position",l,ya),i.getVertexAttribute("position",c,va);let h=X0(i,t,e,n,_a,ya,va,Id);if(h){let d=new D;no.getBarycoord(Id,_a,ya,va,d),s&&(i.getVertexAttribute("uv",a,ba),i.getVertexAttribute("uv",l,Ma),i.getVertexAttribute("uv",c,Sa),h.uv=new ot().addScaledVector(ba,d.x).addScaledVector(Ma,d.y).addScaledVector(Sa,d.z)),r&&(i.getVertexAttribute("uv1",a,ba),i.getVertexAttribute("uv1",l,Ma),i.getVertexAttribute("uv1",c,Sa),h.uv1=new ot().addScaledVector(ba,d.x).addScaledVector(Ma,d.y).addScaledVector(Sa,d.z)),o&&(i.getVertexAttribute("normal",a,Rd),i.getVertexAttribute("normal",l,Cd),i.getVertexAttribute("normal",c,Pd),h.normal=new D().addScaledVector(Rd,d.x).addScaledVector(Cd,d.y).addScaledVector(Pd,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new D,materialIndex:0};no.getNormal(_a,ya,va,u.normal),h.face=u,h.barycoord=d}return h}var so=class extends Dn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ye,h=Ye,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _r=class extends gn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rr=new Re,Ld=new Re,Aa=[],Dd=new Ai,q0=new Re,Wr=new le,Xr=new Vi,ro=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,q0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),Dd.copy(t.boundingBox).applyMatrix4(rr),this.boundingBox.union(Dd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),Xr.copy(t.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(n),t.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rr),Ld.multiplyMatrices(n,rr),Wr.matrixWorld=Ld,Wr.raycast(t,Aa);for(let o=0,a=Aa.length;o<a;o++){let l=Aa[o];l.instanceId=r,l.object=this,e.push(l)}Aa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new so(new Float32Array(s*this.count),s,this.count,Al,Nn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ls=new Vi,Y0=new ot(.5,.5),Ra=new D,ls=class{constructor(t=new hi,e=new hi,n=new hi,s=new hi,r=new hi,o=new hi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],T=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-o,f-h,g-p,E-y).normalize(),s[1].setComponents(c+o,f+h,g+p,E+y).normalize(),s[2].setComponents(c+a,f+d,g+x,E+T).normalize(),s[3].setComponents(c-a,f-d,g-x,E-T).normalize(),n)s[4].setComponents(l,u,m,v).normalize(),s[5].setComponents(c-l,f-u,g-m,E-v).normalize();else if(s[4].setComponents(c-l,f-u,g-m,E-v).normalize(),e===Jn)s[5].setComponents(c+l,f+u,g+m,E+v).normalize();else if(e===dr)s[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(t){Ls.center.set(0,0,0);let e=Y0.distanceTo(t.center);return Ls.radius=.7071067811865476+e,Ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ra.x=s.normal.x>0?t.max.x:t.min.x,Ra.y=s.normal.y>0?t.max.y:t.min.y,Ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nd=new Re,ja=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ls),n[s].setFromProjectionMatrix(Nd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ls),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Qa=class extends Ri{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ud=new Re,Lh=new io,Ca=new Vi,Pa=new D,oo=class extends sn{constructor(t=new Ne,e=new Qa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,t.ray.intersectsSphere(Ca)===!1)return;Ud.copy(s).invert(),Lh.copy(t.ray).applyMatrix4(Ud);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,x=f;p<x;p++){let m=c.getX(p);Pa.fromBufferAttribute(d,m),Fd(Pa,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,x=f;p<x;p++)Pa.fromBufferAttribute(d,p),Fd(Pa,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fd(i,t,e,n,s,r,o){let a=Lh.distanceSqToPoint(i);if(a<e){let l=new D;Lh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ao=class extends Dn{constructor(t=[],e=$i,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wi=class extends Dn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends Dn{constructor(t,e,n=di,s,r,o,a=Ye,l=Ye,c,h=Ti,d=1){if(h!==Ti&&h!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new pr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},lo=class extends Xi{constructor(t,e=di,n=$i,s,r,o=Ye,a=Ye,l,c=Ti){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},co=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ci=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2));function p(x,m,g,y,T,v,E,M,_,S,P){let A=v/_,F=E/S,k=v/2,U=E/2,z=M/2,I=_+1,C=S+1,N=0,q=0,W=new D;for(let tt=0;tt<C;tt++){let ft=tt*F-U;for(let Rt=0;Rt<I;Rt++){let ie=Rt*A-k;W[x]=ie*y,W[m]=ft*T,W[g]=z,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=M>0?1:-1,h.push(W.x,W.y,W.z),d.push(Rt/_),d.push(1-tt/S),N+=1}}for(let tt=0;tt<S;tt++)for(let ft=0;ft<_;ft++){let Rt=u+ft+I*tt,ie=u+ft+I*(tt+1),$=u+(ft+1)+I*(tt+1),bt=u+(ft+1)+I*tt;l.push(Rt,ie,bt),l.push(ie,$,bt),q+=6}a.addGroup(f,q,P),f+=q,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ho=class i extends Ne{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,p=n*2+r,x=s+1,m=new D,g=new D;for(let y=0;y<=p;y++){let T=0,v=0,E=0,M=0;if(y<=n){let P=y/n,A=P*Math.PI/2;v=-h-t*Math.cos(A),E=t*Math.sin(A),M=-t*Math.cos(A),T=P*d}else if(y<=n+r){let P=(y-n)/r;v=-h+P*e,E=t,M=0,T=d+P*u}else{let P=(y-n-r)/n,A=P*Math.PI/2;v=h+t*Math.sin(A),E=t*Math.cos(A),M=t*Math.sin(A),T=d+u+P*d}let _=Math.max(0,Math.min(1,T/f)),S=0;y===0?S=-.5/s:y===p&&(S=.5/s);for(let P=0;P<=s;P++){let A=P/s,F=A*Math.PI*2,k=Math.sin(F),U=Math.cos(F);g.x=-E*U,g.y=v,g.z=E*k,a.push(g.x,g.y,g.z),m.set(-E*U,M,E*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+S,_)}if(y>0){let P=(y-1)*x;for(let A=0;A<s;A++){let F=P+A,k=P+A+1,U=y*x+A,z=y*x+A+1;o.push(F,k,U),o.push(k,z,U)}}}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var qi=class i extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],m=n/2,g=0;y(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(f,2));function y(){let v=new D,E=new D,M=0,_=(e-t)/n;for(let S=0;S<=r;S++){let P=[],A=S/r,F=A*(e-t)+t;for(let k=0;k<=s;k++){let U=k/s,z=U*l+a,I=Math.sin(z),C=Math.cos(z);E.x=F*I,E.y=-A*n+m,E.z=F*C,d.push(E.x,E.y,E.z),v.set(I,_,C).normalize(),u.push(v.x,v.y,v.z),f.push(U,1-A),P.push(p++)}x.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let A=x[P][S],F=x[P+1][S],k=x[P+1][S+1],U=x[P][S+1];(t>0||P!==0)&&(h.push(A,F,U),M+=3),(e>0||P!==r-1)&&(h.push(F,k,U),M+=3)}c.addGroup(g,M,0),g+=M}function T(v){let E=p,M=new ot,_=new D,S=0,P=v===!0?t:e,A=v===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*A,0),u.push(0,A,0),f.push(.5,.5),p++;let F=p;for(let k=0;k<=s;k++){let z=k/s*l+a,I=Math.cos(z),C=Math.sin(z);_.x=P*C,_.y=m*A,_.z=P*I,d.push(_.x,_.y,_.z),u.push(0,A,0),M.x=I*.5+.5,M.y=C*.5*A+.5,f.push(M.x,M.y),p++}for(let k=0;k<s;k++){let U=E+k,z=F+k;v===!0?h.push(z,z+1,U):h.push(z+1,z,U),S+=3}c.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yi=class i extends qi{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tl=class i extends Ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let T=new D,v=new D,E=new D;for(let M=0;M<e.length;M+=3)f(e[M+0],T),f(e[M+1],v),f(e[M+2],E),l(T,v,E,y)}function l(y,T,v,E){let M=E+1,_=[];for(let S=0;S<=M;S++){_[S]=[];let P=y.clone().lerp(v,S/M),A=T.clone().lerp(v,S/M),F=M-S;for(let k=0;k<=F;k++)k===0&&S===M?_[S][k]=P:_[S][k]=P.clone().lerp(A,k/F)}for(let S=0;S<M;S++)for(let P=0;P<2*(M-S)-1;P++){let A=Math.floor(P/2);P%2===0?(u(_[S][A+1]),u(_[S+1][A]),u(_[S][A])):(u(_[S][A+1]),u(_[S+1][A+1]),u(_[S+1][A]))}}function c(y){let T=new D;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(y),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function h(){let y=new D;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let v=m(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;o.push(v,1-E)}p(),d()}function d(){for(let y=0;y<o.length;y+=6){let T=o[y+0],v=o[y+2],E=o[y+4],M=Math.max(T,v,E),_=Math.min(T,v,E);M>.9&&_<.1&&(T<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,T){let v=y*3;T.x=t[v+0],T.y=t[v+1],T.z=t[v+2]}function p(){let y=new D,T=new D,v=new D,E=new D,M=new ot,_=new ot,S=new ot;for(let P=0,A=0;P<r.length;P+=9,A+=6){y.set(r[P+0],r[P+1],r[P+2]),T.set(r[P+3],r[P+4],r[P+5]),v.set(r[P+6],r[P+7],r[P+8]),M.set(o[A+0],o[A+1]),_.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),E.copy(y).add(T).add(v).divideScalar(3);let F=m(E);x(M,A+0,y,F),x(_,A+2,T,F),x(S,A+4,v,F)}}function x(y,T,v,E){E<0&&y.x===1&&(o[T]=y.x-1),v.x===0&&v.z===0&&(o[T]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ot:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new Re;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(de(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(de(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},yr=class extends Wn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},el=class extends yr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Od=new D,Bd=new D,wh=new uu,Th=new uu,Eh=new uu,vr=class extends Wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Bd.subVectors(s[0],s[1]).add(s[0]),c=Bd);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Od.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Od),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),wh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,m),Th.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,m),Eh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(wh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Th.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Eh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(wh.calc(l),Th.calc(l),Eh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function $0(i,t){let e=1-i;return e*e*t}function Z0(i,t){return 2*(1-i)*i*t}function J0(i,t){return i*i*t}function Yr(i,t,e,n){return $0(i,t)+Z0(i,e)+J0(i,n)}function K0(i,t){let e=1-i;return e*e*e*t}function j0(i,t){let e=1-i;return 3*e*e*i*t}function Q0(i,t){return 3*(1-i)*i*i*t}function tm(i,t){return i*i*i*t}function $r(i,t,e,n,s){return K0(i,t)+j0(i,e)+Q0(i,n)+tm(i,s)}var uo=class extends Wn{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($r(t,s.x,r.x,o.x,a.x),$r(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nl=class extends Wn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($r(t,s.x,r.x,o.x,a.x),$r(t,s.y,r.y,o.y,a.y),$r(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fo=class extends Wn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},il=class extends Wn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends Wn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(t,s.x,r.x,o.x),Yr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends Wn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(t,s.x,r.x,o.x),Yr(t,s.y,r.y,o.y),Yr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(kd(a,l.x,c.x,h.x,d.x),kd(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},sl=Object.freeze({__proto__:null,ArcCurve:el,CatmullRomCurve3:vr,CubicBezierCurve:uo,CubicBezierCurve3:nl,EllipseCurve:yr,LineCurve:fo,LineCurve3:il,QuadraticBezierCurve:po,QuadraticBezierCurve3:mo,SplineCurve:go}),rl=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new sl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},xo=class extends rl{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fo(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new po(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new uo(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new go(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new yr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},br=class extends xo{constructor(t){super(t),this.uuid=Er(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new xo().fromJSON(s))}return this}};function em(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Uf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=om(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let u=e;u<s;u+=e){let f=i[u],p=i[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return _o(r,o,e,a,l,c,0),o}function Uf(i,t,e,n,s){let r;if(s===xm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=zd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=zd(o/n|0,i[o],i[o+1],r);return r&&Mr(r,r.next)&&(vo(r),r=r.next),r}function Ns(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Mr(e,e.next)||qe(e.prev,e,e.next)===0)){if(vo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function _o(i,t,e,n,s,r,o){if(!i)return;!o&&r&&um(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?im(i,n,s,r):nm(i)){t.push(l.i,i.i,c.i),vo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=sm(Ns(i),t),_o(i,t,e,n,s,r,2)):o===2&&rm(i,t,e,n,s,r):_o(Ns(i),t,e,n,s,r,1);break}}}function nm(i){let t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&qr(s,a,r,l,o,c,p.x,p.y)&&qe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function im(i,t,e,n){let s=i.prev,r=i,o=i.next;if(qe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),x=Math.max(a,l,c),m=Math.max(h,d,u),g=Dh(f,p,t,e,n),y=Dh(x,m,t,e,n),T=i.prevZ,v=i.nextZ;for(;T&&T.z>=g&&v&&v.z<=y;){if(T.x>=f&&T.x<=x&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&qr(a,h,l,d,c,u,T.x,T.y)&&qe(T.prev,T,T.next)>=0||(T=T.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&qr(a,h,l,d,c,u,v.x,v.y)&&qe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=x&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&qr(a,h,l,d,c,u,T.x,T.y)&&qe(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&qr(a,h,l,d,c,u,v.x,v.y)&&qe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function sm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Mr(n,s)&&Of(n,e,e.next,s)&&yo(n,s)&&yo(s,n)&&(t.push(n.i,e.i,s.i),vo(e),vo(e.next),e=i=s),e=e.next}while(e!==i);return Ns(e)}function rm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&pm(o,a)){let l=Bf(o,a);o=Ns(o,o.next),l=Ns(l,l.next),_o(o,t,e,n,s,r,0),_o(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function om(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Uf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(fm(c))}s.sort(am);for(let r=0;r<s.length;r++)e=lm(s[r],e);return e}function am(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function lm(i,t){let e=cm(i,t);if(!e)return t;let n=Bf(e,i);return Ns(n,n.next),Ns(e,e.next)}function cm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Mr(i,e))return e;do{if(Mr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ff(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);yo(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&hm(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function hm(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function um(i,t,e,n){let s=i;do s.z===0&&(s.z=Dh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dm(s)}function dm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Dh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function fm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ff(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function qr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Ff(i,t,e,n,s,r,o,a)}function pm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!mm(i,t)&&(yo(i,t)&&yo(t,i)&&gm(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||Mr(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Mr(i,t){return i.x===t.x&&i.y===t.y}function Of(i,t,e,n){let s=La(qe(i,t,e)),r=La(qe(i,t,n)),o=La(qe(e,n,i)),a=La(qe(e,n,t));return!!(s!==r&&o!==a||s===0&&Ia(i,e,t)||r===0&&Ia(i,n,t)||o===0&&Ia(e,i,n)||a===0&&Ia(e,t,n))}function Ia(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function La(i){return i>0?1:i<0?-1:0}function mm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Of(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function yo(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function gm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bf(i,t){let e=Nh(i.i,i.x,i.y),n=Nh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zd(i,t,e,n){let s=Nh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function vo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Uh=class{static triangulate(t,e,n=2){return em(t,e,n)}},Ds=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Hd(t),Gd(n,t);let o=t.length;e.forEach(Hd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Gd(n,e[l]);let a=Uh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Hd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Gd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var bo=class i extends Ne{constructor(t=new br([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:_m,T,v=!1,E,M,_,S;if(g){T=g.getSpacedPoints(h),v=!0,u=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,Q),M=new D,_=new D,S=new D}u||(m=0,f=0,p=0,x=0);let P=a.extractPoints(c),A=P.shape,F=P.holes;!Ds.isClockWise(A)&&(A=A.reverse());for(let Q=0,ut=F.length;Q<ut;Q++){let lt=F[Q];Ds.isClockWise(lt)&&(F[Q]=lt.reverse())}function U(Q){let lt=10000000000000001e-36,Ct=Q[0];for(let _t=1;_t<=Q.length;_t++){let se=_t%Q.length,zt=Q[se],fe=zt.x-Ct.x,xe=zt.y-Ct.y,Te=fe*fe+xe*xe,B=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(Ct.x),Math.abs(Ct.y)),tn=lt*B*B;if(Te<=tn){Q.splice(se,1),_t--;continue}Ct=zt}}U(A),F.forEach(U);let z=F.length,I=A;for(let Q=0;Q<z;Q++){let ut=F[Q];A=A.concat(ut)}function C(Q,ut,lt){return ut||$t("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ut,lt)}let N=A.length;function q(Q,ut,lt){let Ct,_t,se,zt=Q.x-ut.x,fe=Q.y-ut.y,xe=lt.x-Q.x,Te=lt.y-Q.y,B=zt*zt+fe*fe,tn=zt*Te-fe*xe;if(Math.abs(tn)>Number.EPSILON){let pe=Math.sqrt(B),Ue=Math.sqrt(xe*xe+Te*Te),ct=ut.x-fe/pe,Je=ut.y+zt/pe,qt=lt.x-Te/Ue,te=lt.y+xe/Ue,R=((qt-ct)*Te-(te-Je)*xe)/(zt*Te-fe*xe);Ct=ct+zt*R-Q.x,_t=Je+fe*R-Q.y;let b=Ct*Ct+_t*_t;if(b<=2)return new ot(Ct,_t);se=Math.sqrt(b/2)}else{let pe=!1;zt>Number.EPSILON?xe>Number.EPSILON&&(pe=!0):zt<-Number.EPSILON?xe<-Number.EPSILON&&(pe=!0):Math.sign(fe)===Math.sign(Te)&&(pe=!0),pe?(Ct=-fe,_t=zt,se=Math.sqrt(B)):(Ct=zt,_t=fe,se=Math.sqrt(B/2))}return new ot(Ct/se,_t/se)}let W=[];for(let Q=0,ut=I.length,lt=ut-1,Ct=Q+1;Q<ut;Q++,lt++,Ct++)lt===ut&&(lt=0),Ct===ut&&(Ct=0),W[Q]=q(I[Q],I[lt],I[Ct]);let tt=[],ft,Rt=W.concat();for(let Q=0,ut=z;Q<ut;Q++){let lt=F[Q];ft=[];for(let Ct=0,_t=lt.length,se=_t-1,zt=Ct+1;Ct<_t;Ct++,se++,zt++)se===_t&&(se=0),zt===_t&&(zt=0),ft[Ct]=q(lt[Ct],lt[se],lt[zt]);tt.push(ft),Rt=Rt.concat(ft)}let ie;if(m===0)ie=Ds.triangulateShape(I,F);else{let Q=[],ut=[];for(let lt=0;lt<m;lt++){let Ct=lt/m,_t=f*Math.cos(Ct*Math.PI/2),se=p*Math.sin(Ct*Math.PI/2)+x;for(let zt=0,fe=I.length;zt<fe;zt++){let xe=C(I[zt],W[zt],se);Vt(xe.x,xe.y,-_t),Ct===0&&Q.push(xe)}for(let zt=0,fe=z;zt<fe;zt++){let xe=F[zt];ft=tt[zt];let Te=[];for(let B=0,tn=xe.length;B<tn;B++){let pe=C(xe[B],ft[B],se);Vt(pe.x,pe.y,-_t),Ct===0&&Te.push(pe)}Ct===0&&ut.push(Te)}}ie=Ds.triangulateShape(Q,ut)}let $=ie.length,bt=p+x;for(let Q=0;Q<N;Q++){let ut=u?C(A[Q],Rt[Q],bt):A[Q];v?(_.copy(E.normals[0]).multiplyScalar(ut.x),M.copy(E.binormals[0]).multiplyScalar(ut.y),S.copy(T[0]).add(_).add(M),Vt(S.x,S.y,S.z)):Vt(ut.x,ut.y,0)}for(let Q=1;Q<=h;Q++)for(let ut=0;ut<N;ut++){let lt=u?C(A[ut],Rt[ut],bt):A[ut];v?(_.copy(E.normals[Q]).multiplyScalar(lt.x),M.copy(E.binormals[Q]).multiplyScalar(lt.y),S.copy(T[Q]).add(_).add(M),Vt(S.x,S.y,S.z)):Vt(lt.x,lt.y,d/h*Q)}for(let Q=m-1;Q>=0;Q--){let ut=Q/m,lt=f*Math.cos(ut*Math.PI/2),Ct=p*Math.sin(ut*Math.PI/2)+x;for(let _t=0,se=I.length;_t<se;_t++){let zt=C(I[_t],W[_t],Ct);Vt(zt.x,zt.y,d+lt)}for(let _t=0,se=F.length;_t<se;_t++){let zt=F[_t];ft=tt[_t];for(let fe=0,xe=zt.length;fe<xe;fe++){let Te=C(zt[fe],ft[fe],Ct);v?Vt(Te.x,Te.y+T[h-1].y,T[h-1].x+lt):Vt(Te.x,Te.y,d+lt)}}}It(),Gt();function It(){let Q=s.length/3;if(u){let ut=0,lt=N*ut;for(let Ct=0;Ct<$;Ct++){let _t=ie[Ct];He(_t[2]+lt,_t[1]+lt,_t[0]+lt)}ut=h+m*2,lt=N*ut;for(let Ct=0;Ct<$;Ct++){let _t=ie[Ct];He(_t[0]+lt,_t[1]+lt,_t[2]+lt)}}else{for(let ut=0;ut<$;ut++){let lt=ie[ut];He(lt[2],lt[1],lt[0])}for(let ut=0;ut<$;ut++){let lt=ie[ut];He(lt[0]+N*h,lt[1]+N*h,lt[2]+N*h)}}n.addGroup(Q,s.length/3-Q,0)}function Gt(){let Q=s.length/3,ut=0;Mt(I,ut),ut+=I.length;for(let lt=0,Ct=F.length;lt<Ct;lt++){let _t=F[lt];Mt(_t,ut),ut+=_t.length}n.addGroup(Q,s.length/3-Q,1)}function Mt(Q,ut){let lt=Q.length;for(;--lt>=0;){let Ct=lt,_t=lt-1;_t<0&&(_t=Q.length-1);for(let se=0,zt=h+m*2;se<zt;se++){let fe=N*se,xe=N*(se+1),Te=ut+Ct+fe,B=ut+_t+fe,tn=ut+_t+xe,pe=ut+Ct+xe;Xt(Te,B,tn,pe)}}}function Vt(Q,ut,lt){l.push(Q),l.push(ut),l.push(lt)}function He(Q,ut,lt){ue(Q),ue(ut),ue(lt);let Ct=s.length/3,_t=y.generateTopUV(n,s,Ct-3,Ct-2,Ct-1);be(_t[0]),be(_t[1]),be(_t[2])}function Xt(Q,ut,lt,Ct){ue(Q),ue(ut),ue(Ct),ue(ut),ue(lt),ue(Ct);let _t=s.length/3,se=y.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);be(se[0]),be(se[1]),be(se[3]),be(se[1]),be(se[2]),be(se[3])}function ue(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function be(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ym(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new sl[s.type]().fromJSON(s)),new i(n,t.options)}},_m={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ot(r,o),new ot(a,l),new ot(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ot(o,1-l),new ot(c,1-d),new ot(u,1-p),new ot(x,1-g)]:[new ot(a,1-l),new ot(h,1-d),new ot(f,1-p),new ot(m,1-g)]}};function ym(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Mo=class i extends tl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},So=class i extends Ne{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new D,u=new ot,f=new D,p=new D,x=new D,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=e;y++){let T=n+y*h*s,v=Math.sin(T),E=Math.cos(T);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*v,d.y=t[M].y,d.z=t[M].x*E,o.push(d.x,d.y,d.z),u.x=y/e,u.y=M/(t.length-1),a.push(u.x,u.y);let _=l[3*M+0]*v,S=l[3*M+1],P=l[3*M+0]*E;c.push(_,S,P)}}for(let y=0;y<e;y++)for(let T=0;T<t.length-1;T++){let v=T+y*t.length,E=v,M=v+t.length,_=v+t.length+1,S=v+1;r.push(E,M,S),r.push(_,S,M)}this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("uv",new ee(a,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Xn=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*u-o;for(let T=0;T<c;T++){let v=T*d-r;p.push(v,-y,0),x.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let T=y+c*g,v=y+c*(g+1),E=y+1+c*(g+1),M=y+1+c*g;f.push(T,v,M),f.push(v,E,M)}this.setIndex(f),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ui=class i extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new D,u=new D,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],T=g/n,v=o+T*a,E=t*Math.cos(v),M=Math.sqrt(t*t-E*E),_=0;g===0&&o===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let P=S/e,A=s+P*r;d.x=-M*Math.cos(A),d.y=E,d.z=M*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(P+_,1-T),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let T=h[g][y+1],v=h[g][y],E=h[g+1][y],M=h[g+1][y+1];(g!==0||o>0)&&f.push(T,v,M),(g!==n-1||l<Math.PI)&&f.push(v,E,M)}this.setIndex(f),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Us=class i extends Ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new D,f=new D,p=new D;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,T=(s+1)*(x-1)+m,v=(s+1)*x+m;l.push(g,y,v),l.push(y,T,v)}this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var wo=class i extends Ne{constructor(t=new mo(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new ot,h=new D,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(f,2));function x(){for(let T=0;T<e;T++)m(T);m(r===!1?e:0),y(),g()}function m(T){h=t.getPointAt(T/e,h);let v=o.normals[T],E=o.binormals[T];for(let M=0;M<=s;M++){let _=M/s*Math.PI*2,S=Math.sin(_),P=-Math.cos(_);l.x=P*v.x+S*E.x,l.y=P*v.y+S*E.y,l.z=P*v.z+S*E.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let T=1;T<=e;T++)for(let v=1;v<=s;v++){let E=(s+1)*(T-1)+(v-1),M=(s+1)*T+(v-1),_=(s+1)*T+v,S=(s+1)*(T-1)+v;p.push(E,M,S),p.push(M,_,S)}}function y(){for(let T=0;T<=e;T++)for(let v=0;v<=s;v++)c.x=T/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new sl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Vd(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Vd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function En(i){let t={};for(let e=0;e<i.length;e++){let n=Hs(i[e]);for(let s in n)t[s]=n[s]}return t}function Vd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function du(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var lc={clone:Hs,merge:En},bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bm,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=vm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ol=class extends xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pi=class extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var cs=class extends Ri{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Ml,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},al=class extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ll=class extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function or(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Da(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ph:r=t,a=2*e-n;break;case Ih:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ph:o=t,l=2*n-e;break;case Ih:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,y=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,T=(-1-f)*m+(1.5+f)*x+.5*p,v=f*m-f*x;for(let E=0;E!==a;++E)r[E]=g*o[h+E]+y*o[c+E]+T*o[l+E]+v*o[d+E];return r}},hl=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},ul=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},dl=class extends hs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*u+p*2,y=d[g],T=d[g+1],v=t*u+p*2,E=h[v],M=h[v+1],_=wm(n,e,y,E,s);r[p]=kf(_,x,T,M,m)}return r}};function kf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Sm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function wm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=kf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Sm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=or(e,this.TimeBufferType),this.values=or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:or(t.times,Array),values:or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Da(t.settings)&&(n.settings={inTangents:or(t.settings.inTangents,Array),outTangents:or(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new dl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zr:e=this.InterpolantFactoryMethodDiscrete;break;case Ya:e=this.InterpolantFactoryMethodLinear;break;case Oa:e=this.InterpolantFactoryMethodSmooth;break;case Rh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Oa;case this.InterpolantFactoryMethodBezier:return Rh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Da(this.settings)&&(Wd(this.settings.inTangents,t),Wd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Da(this.settings)&&(Xd(this.settings.inTangents,t),Xd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$t("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&w0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Xd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Ya;var us=class extends qn{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Zr;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};fl.prototype.ValueTypeName="color";var pl=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};pl.prototype.ValueTypeName="number";var ml=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Kn.slerpFlat(r,0,o,c-a,o,c,l);return r}},To=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}};To.prototype.ValueTypeName="quaternion";To.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends qn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Zr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};gl.prototype.ValueTypeName="vector";var xl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zf=new xl,_l=class{constructor(t){this.manager=t!==void 0?t:zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_l.DEFAULT_MATERIAL_NAME="__DEFAULT";var Eo=class extends sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},fs=class extends Eo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ah=new Re,qd=new D,Yd=new D,yl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qd.setFromMatrixPosition(t.matrixWorld),e.position.copy(qd),Yd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ah,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===dr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Ah)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Na=new D,Ua=new Kn,Si=new D,Ao=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Na,Ua,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Na,Ua,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,Si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},rs=new D,$d=new ot,Zd=new ot,dn=class extends Ao{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$a*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(eh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $a*2*Math.atan(Math.tan(eh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,$d,Zd),e.subVectors(Zd,$d)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(eh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ro=class extends Ao{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fh=class extends yl{constructor(){super(new Ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ps=class extends Eo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Fh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ar=-90,lr=1,Sr=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(ar,lr,t,e);s.layers=this.layers,this.add(s);let r=new dn(ar,lr,t,e);r.layers=this.layers,this.add(r);let o=new dn(ar,lr,t,e);o.layers=this.layers,this.add(o);let a=new dn(ar,lr,t,e);a.layers=this.layers,this.add(a);let l=new dn(ar,lr,t,e);l.layers=this.layers,this.add(l);let c=new dn(ar,lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vl=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fu="\\[\\]\\.:\\/",Tm=new RegExp("["+fu+"]","g"),pu="[^"+fu+"]",Em="[^"+fu.replace("\\.","")+"]",Am=/((?:WC+[\/:])*)/.source.replace("WC",pu),Rm=/(WCOD+)?/.source.replace("WCOD",Em),Cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),Im=new RegExp("^"+Am+Rm+Cm+Pm+"$"),Lm=["material","materials","bones","map"],Fa=["__proto__","constructor","prototype"],Oh=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tm,"")}static parseTrackName(t){let e=Im.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fa.includes(n)||Fa.includes(e.objectIndex)||Fa.includes(s)||Fa.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Oh;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lv=new Float32Array(1);var vu=class vu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};vu.prototype.isMatrix2=!0;var Bh=vu;function mu(i,t,e,n){let s=Dm(n);switch(e){case iu:return i*t;case Al:return i*t/s.components*s.byteLength;case Rl:return i*t/s.components*s.byteLength;case _s:return i*t*2/s.components*s.byteLength;case Cl:return i*t*2/s.components*s.byteLength;case su:return i*t*3/s.components*s.byteLength;case pi:return i*t*4/s.components*s.byteLength;case Pl:return i*t*4/s.components*s.byteLength;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case No:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:case Nl:return Math.max(i,16)*Math.max(t,8)/4;case Il:case Dl:return Math.max(i,8)*Math.max(t,8)/2;case Ul:case Fl:case Bl:case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ol:case Fo:case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ec:case nc:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sc:case rc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oo:case oc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dm(i){switch(i){case kn:case Qh:return{byteLength:1,components:1};case Tr:case tu:case fi:return{byteLength:2,components:1};case Tl:case El:return{byteLength:2,components:4};case di:case wl:case Nn:return{byteLength:4,components:1};case eu:case nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function lp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hm(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let x=u[f],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$m=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,eg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ng=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ug=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,dg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",_g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Dg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ug=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,kg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,zg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Kg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ex=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ix=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ox=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,px=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ex=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Px=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ux=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Fx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$x=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Jx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,t_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,e_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,n_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,s_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,r_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,o_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,l_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,c_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,h_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,u_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,d_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,p_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,g_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,x_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,__=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,y_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,v_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,he={alphahash_fragment:Gm,alphahash_pars_fragment:Vm,alphamap_fragment:Wm,alphamap_pars_fragment:Xm,alphatest_fragment:qm,alphatest_pars_fragment:Ym,aomap_fragment:$m,aomap_pars_fragment:Zm,batching_pars_vertex:Jm,batching_vertex:Km,begin_vertex:jm,beginnormal_vertex:Qm,bsdfs:tg,iridescence_fragment:eg,bumpmap_pars_fragment:ng,clipping_planes_fragment:ig,clipping_planes_pars_fragment:sg,clipping_planes_pars_vertex:rg,clipping_planes_vertex:og,color_fragment:ag,color_pars_fragment:lg,color_pars_vertex:cg,color_vertex:hg,common:ug,defaultnormal_vertex:dg,displacementmap_pars_vertex:fg,displacementmap_vertex:pg,emissivemap_fragment:mg,emissivemap_pars_fragment:gg,colorspace_fragment:xg,colorspace_pars_fragment:_g,envmap_fragment:yg,envmap_common_pars_fragment:vg,envmap_pars_fragment:bg,envmap_pars_vertex:Mg,envmap_physical_pars_fragment:Dg,envmap_vertex:Sg,fog_vertex:wg,fog_pars_vertex:Tg,fog_fragment:Eg,fog_pars_fragment:Ag,gradientmap_pars_fragment:Rg,lightmap_pars_fragment:Cg,lights_lambert_fragment:Pg,lights_lambert_pars_fragment:Ig,lights_pars_begin:Lg,lights_toon_fragment:Ng,lights_toon_pars_fragment:Ug,lights_phong_fragment:Fg,lights_phong_pars_fragment:Og,lights_physical_fragment:Bg,lights_physical_pars_fragment:kg,lights_fragment_begin:zg,lights_fragment_maps:Hg,lights_fragment_end:Gg,lightprobes_pars_fragment:Vg,logdepthbuf_fragment:Wg,logdepthbuf_pars_fragment:Xg,logdepthbuf_pars_vertex:qg,logdepthbuf_vertex:Yg,map_fragment:$g,map_pars_fragment:Zg,map_particle_fragment:Jg,map_particle_pars_fragment:Kg,metalnessmap_fragment:jg,metalnessmap_pars_fragment:Qg,morphinstance_vertex:tx,morphcolor_vertex:ex,morphnormal_vertex:nx,morphtarget_pars_vertex:ix,morphtarget_vertex:sx,normal_fragment_begin:rx,normal_fragment_maps:ox,normal_pars_fragment:ax,normal_pars_vertex:lx,normal_vertex:cx,normalmap_pars_fragment:hx,clearcoat_normal_fragment_begin:ux,clearcoat_normal_fragment_maps:dx,clearcoat_pars_fragment:fx,iridescence_pars_fragment:px,opaque_fragment:mx,packing:gx,premultiplied_alpha_fragment:xx,project_vertex:_x,dithering_fragment:yx,dithering_pars_fragment:vx,roughnessmap_fragment:bx,roughnessmap_pars_fragment:Mx,shadowmap_pars_fragment:Sx,shadowmap_pars_vertex:wx,shadowmap_vertex:Tx,shadowmask_pars_fragment:Ex,skinbase_vertex:Ax,skinning_pars_vertex:Rx,skinning_vertex:Cx,skinnormal_vertex:Px,specularmap_fragment:Ix,specularmap_pars_fragment:Lx,tonemapping_fragment:Dx,tonemapping_pars_fragment:Nx,transmission_fragment:Ux,transmission_pars_fragment:Fx,uv_pars_fragment:Ox,uv_pars_vertex:Bx,uv_vertex:kx,worldpos_vertex:zx,background_vert:Hx,background_frag:Gx,backgroundCube_vert:Vx,backgroundCube_frag:Wx,cube_vert:Xx,cube_frag:qx,depth_vert:Yx,depth_frag:$x,distance_vert:Zx,distance_frag:Jx,equirect_vert:Kx,equirect_frag:jx,linedashed_vert:Qx,linedashed_frag:t_,meshbasic_vert:e_,meshbasic_frag:n_,meshlambert_vert:i_,meshlambert_frag:s_,meshmatcap_vert:r_,meshmatcap_frag:o_,meshnormal_vert:a_,meshnormal_frag:l_,meshphong_vert:c_,meshphong_frag:h_,meshphysical_vert:u_,meshphysical_frag:d_,meshtoon_vert:f_,meshtoon_frag:p_,points_vert:m_,points_frag:g_,shadow_vert:x_,shadow_frag:__,sprite_vert:y_,sprite_frag:v_},Ho=class extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ao(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ci(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Os});r.uniforms.tEquirect.value=e;let o=new le(s,r),a=e.minFilter;return e.minFilter===Zi&&(e.minFilter=Ln),new Sr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},uc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Sr(1,10,null),this._boxMesh=new le(new Ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===$i||t.mapping===xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dc(i,t,e){return new Ho(i,{minFilter:Zi,generateMipmaps:t,type:fi,colorSpace:Jr,depthBuffer:e})}function Rr(i,t,e){return new xn({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:_n,blending:Os,depthTest:!1,depthWrite:!1})}function Hf(i){return Rr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Gf(i){return Rr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var b_=256,Vf=256,M_=512,Su=class{constructor(t){this._cubeMapGenerator=new uc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ac(6/r),16),b_),a=Math.min(2*o,Vf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=dc(o,!1,!1),n.texture.minFilter=Ln);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=S_());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===$i||t.mapping===xs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ac(s),Vf),M_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function S_(){return Rr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var St={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Di={basic:{uniforms:En([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:En([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:En([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:En([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:En([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new xt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:En([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:En([St.points,St.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:En([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:En([St.common,St.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:En([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:En([St.sprite,St.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:En([St.common,St.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:En([St.lights,St.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Di.physical={uniforms:En([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var cc={r:0,b:0,g:0},w_=new Re,cp=new ne;cp.set(-1,0,0,0,1,0,0,0,1);function T_(i,t,e,n,s,r){let o=new xt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function x(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let _=M.mapping;(_===$i||_===xs||_===Po||_===Io)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(E):M=t.get(M)}return M}function m(E){let M=E.background,_=f.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(E,_));let S=E.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==S){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Su(i)),_.renderTarget=p.fromTexture(M,S,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function g(E){let M=!1,_=x(E);_===null?T(o,a):_&&_.isColor&&(T(_,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,M){let _=x(M);_&&_.isCubeTexture?(c===void 0&&(c=new le(new Ci(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Hs(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(w_.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cp),c.material.toneMapped=ye.getTransfer(_.colorSpace)!==Le,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new le(new Xn(2,2),new xn({name:"BackgroundMaterial",uniforms:Hs(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ye.getTransfer(_.colorSpace)!==Le,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function T(E,M){E.getRGB(cc,du(i)),e.buffers.color.setClear(cc.r,cc.g,cc.b,M,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,T(o,a)},render:g,addToRenderList:y,dispose:v}}function E_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(F,k,U,z,I){let C=!1,N=d(F,z,U,k);r!==N&&(r=N,c(r.object)),C=f(F,z,U,I),C&&p(F,z,U,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(C||o)&&(o=!1,v(F,k,U,z),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function d(F,k,U,z){let I=z.wireframe===!0,C=n[k.id];C===void 0&&(C={},n[k.id]=C);let N=F.isInstancedMesh===!0?F.id:0,q=C[N];q===void 0&&(q={},C[N]=q);let W=q[U.id];W===void 0&&(W={},q[U.id]=W);let tt=W[I];return tt===void 0&&(tt=u(l()),W[I]=tt),tt}function u(F){let k=[],U=[],z=[];for(let I=0;I<e;I++)k[I]=0,U[I]=0,z[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:z,object:F,attributes:{},index:null}}function f(F,k,U,z){let I=r.attributes,C=k.attributes,N=0,q=U.getAttributes();for(let W in q)if(q[W].location>=0){let ft=I[W],Rt=C[W];if(Rt===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(Rt=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(Rt=F.instanceColor)),ft===void 0||ft.attribute!==Rt||Rt&&ft.data!==Rt.data)return!0;N++}return r.attributesNum!==N||r.index!==z}function p(F,k,U,z){let I={},C=k.attributes,N=0,q=U.getAttributes();for(let W in q)if(q[W].location>=0){let ft=C[W];ft===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(ft=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(ft=F.instanceColor));let Rt={};Rt.attribute=ft,ft&&ft.data&&(Rt.data=ft.data),I[W]=Rt,N++}r.attributes=I,r.attributesNum=N,r.index=z}function x(){let F=r.newAttributes;for(let k=0,U=F.length;k<U;k++)F[k]=0}function m(F){g(F,0)}function g(F,k){let U=r.newAttributes,z=r.enabledAttributes,I=r.attributeDivisors;U[F]=1,z[F]===0&&(i.enableVertexAttribArray(F),z[F]=1),I[F]!==k&&(i.vertexAttribDivisor(F,k),I[F]=k)}function y(){let F=r.newAttributes,k=r.enabledAttributes;for(let U=0,z=k.length;U<z;U++)k[U]!==F[U]&&(i.disableVertexAttribArray(U),k[U]=0)}function T(F,k,U,z,I,C,N){N===!0?i.vertexAttribIPointer(F,k,U,I,C):i.vertexAttribPointer(F,k,U,z,I,C)}function v(F,k,U,z){x();let I=z.attributes,C=U.getAttributes(),N=k.defaultAttributeValues;for(let q in C){let W=C[q];if(W.location>=0){let tt=I[q];if(tt===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(tt=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(tt=F.instanceColor)),tt!==void 0){let ft=tt.normalized,Rt=tt.itemSize,ie=t.get(tt);if(ie===void 0)continue;let $=ie.buffer,bt=ie.type,It=ie.bytesPerElement,Gt=bt===i.INT||bt===i.UNSIGNED_INT||tt.gpuType===wl;if(tt.isInterleavedBufferAttribute){let Mt=tt.data,Vt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,He=tt.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Xt=0;Xt<W.locationSize;Xt++)g(W.location+Xt,Mt.meshPerAttribute);F.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Xt=0;Xt<W.locationSize;Xt++)m(W.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Xt=0;Xt<W.locationSize;Xt++)T(W.location+Xt,Rt/W.locationSize,bt,ft,Vt*It,(He+Rt/W.locationSize*Xt)*It,Gt)}else{if(tt.isInstancedBufferAttribute){for(let Mt=0;Mt<W.locationSize;Mt++)g(W.location+Mt,tt.meshPerAttribute);F.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Mt=0;Mt<W.locationSize;Mt++)m(W.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Mt=0;Mt<W.locationSize;Mt++)T(W.location+Mt,Rt/W.locationSize,bt,ft,Rt*It,Rt/W.locationSize*Mt*It,Gt)}}else if(N!==void 0){let ft=N[q];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(W.location,ft);break;case 3:i.vertexAttrib3fv(W.location,ft);break;case 4:i.vertexAttrib4fv(W.location,ft);break;default:i.vertexAttrib1fv(W.location,ft)}}}}y()}function E(){P();for(let F in n){let k=n[F];for(let U in k){let z=k[U];for(let I in z){let C=z[I];for(let N in C)h(C[N].object),delete C[N];delete z[I]}}delete n[F]}}function M(F){if(n[F.id]===void 0)return;let k=n[F.id];for(let U in k){let z=k[U];for(let I in z){let C=z[I];for(let N in C)h(C[N].object),delete C[N];delete z[I]}}delete n[F.id]}function _(F){for(let k in n){let U=n[k];for(let z in U){let I=U[z];if(I[F.id]===void 0)continue;let C=I[F.id];for(let N in C)h(C[N].object),delete C[N];delete I[F.id]}}}function S(F){for(let k in n){let U=n[k],z=F.isInstancedMesh===!0?F.id:0,I=U[z];if(I!==void 0){for(let C in I){let N=I[C];for(let q in N)h(N[q].object),delete N[q];delete I[C]}delete U[z],Object.keys(U).length===0&&delete n[k]}}}function P(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function A_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function R_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==pi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==kn&&_!==Nn&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:v,maxSamples:E,samples:M}}function C_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new hi,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,T=y*4,v=g.clippingState||null;l.value=v,v=h(p,u,T,f);for(let E=0;E!==T;++E)v[E]=e[E];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,v=f;T!==x;++T,v+=4)o.copy(d[T]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Wf=256,P_=3,I_=20,hp=256,up=16,L_=3,D_=new D,N_=new xt,fc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=D_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(N_));let m=new Sr(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wf,ac(t))}_fromTexture(t,e){t.mapping===$i||t.mapping===xs?this._setSize(t.image.length===0?Wf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=dc(t,!1,!1),n=Math.log2(t)-P_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=U_(),this._integrationMaterial=F_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/up);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-L_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(hp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=O_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function U_(){return Rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function F_(){return Rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:up}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function O_(){return Rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${I_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function B_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Po||f===Io)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Ho(p.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Po||f===Io,x=f===$i||f===xs;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new fc(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new fc(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===Po?u.mapping=$i:f===Io&&(u.mapping=xs),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function k_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&wi("WebGLRenderer: "+n+" extension not supported."),s}}}function z_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,T=m.count>=65535?xr:gr,v=new T(Math.ceil(y/3)*6,1),E=v.array;if(x!==null){let _=x.array;g=x.version;for(let S=0,P=0;S<y;S+=3){let A=_[S+0],F=_[S+1],k=_[S+2];E[P++]=A,E[P++]=F,E[P++]=F,E[P++]=k,E[P++]=k,E[P++]=A}}else{g=m.version;for(let _=0,S=0;_<y;_+=3){let P=_+0,A=_+1,F=_+2;E[S++]=P,E[S++]=A,E[S++]=A,E[S++]=F,E[S++]=F,E[S++]=P}}v.version=g;let M=r.get(p);M&&t.remove(M),r.set(p,v)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function H_(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function G_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function V_(i,t,e){let n=new WeakMap,s=new Oe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let P=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let v=a.attributes.position.count*T,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*E*4*d),_=new Qr(M,v,E,d);_.type=Nn,_.needsUpdate=!0;let S=T*4;for(let A=0;A<d;A++){let F=m[A],k=g[A],U=y[A],z=v*E*4*A;for(let I=0;I<F.count;I++){let C=I*S;f===!0&&(s.fromBufferAttribute(F,I),M[z+C+0]=s.x,M[z+C+1]=s.y,M[z+C+2]=s.z,M[z+C+3]=0),p===!0&&(s.fromBufferAttribute(k,I),M[z+C+4]=s.x,M[z+C+5]=s.y,M[z+C+6]=s.z,M[z+C+7]=0),x===!0&&(s.fromBufferAttribute(U,I),M[z+C+8]=s.x,M[z+C+9]=s.y,M[z+C+10]=s.z,M[z+C+11]=U.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new ot(v,E)},n.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function W_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var X_={[Wh]:"LINEAR_TONE_MAPPING",[Xh]:"REINHARD_TONE_MAPPING",[qh]:"CINEON_TONE_MAPPING",[Yh]:"ACES_FILMIC_TONE_MAPPING",[Zh]:"AGX_TONE_MAPPING",[Jh]:"NEUTRAL_TONE_MAPPING",[$h]:"CUSTOM_TONE_MAPPING"};function q_(i,t,e,n,s,r){let o=new Vn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ne;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));let d=new ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new le(h,d),f=new Ro(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,T=[],v=!1,E=performance.now();this.setSize=function(M,_){o.setSize(M,_),a!==null&&a.setSize(M,_),l!==null&&l.setSize(M,_);for(let S=0;S<T.length;S++){let P=T[S];P.setSize&&P.setSize(M,_)}},this.setEffects=function(M){T=M,v=T.length>0&&T[0].isRenderPass===!0;let _=o.width,S=o.height;T.length>0&&a===null&&(a=new Vn(_,S,{type:fi,depthBuffer:!1,stencilBuffer:!1}),l=new Vn(_,S,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&T.some(A=>A.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new Xi(_,S),r===!0&&(c.format=Ii,c.type=ks)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let A=0;A<T.length;A++){let F=T[A];F.setSize&&F.setSize(_,S),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(M,_){if(m||M.toneMapping===Qn&&T.length===0)return!1;if(y=_,_!==null){let S=_.width,P=_.height;(o.width!==S||o.height!==P)&&this.setSize(S,P)}return v===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=Qn,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=g,m=!0;let _=performance.now(),S=(_-E)/1e3;E=_;let P=o,A=a;for(let F=0;F<T.length;F++){let k=T[F];k.enabled!==!1&&(k.render(M,A,P,S),k.needsSwap!==!1&&(P=A,A=A===a?l:a))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,d.defines={},ye.getTransfer(p)===Le&&(d.defines.SRGB_TRANSFER="");let F=X_[x];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(y),M.render(u,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var dp=new Dn,fp=new Xi(1,1),pp=new lo(1),mp=new Qr,gp=new Ka,xp=new ao,Xf=[],qf=[],Yf=new Float32Array(16),$f=new Float32Array(9),Zf=new Float32Array(4);function Cr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xf[s];if(r===void 0&&(r=new Float32Array(s),Xf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function mc(i,t){let e=qf[t];e===void 0&&(e=new Int32Array(t),qf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function K_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;Zf.set(n),i.uniformMatrix2fv(this.addr,!1,Zf),ln(e,n)}}function j_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;$f.set(n),i.uniformMatrix3fv(this.addr,!1,$f),ln(e,n)}}function Q_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;Yf.set(n),i.uniformMatrix4fv(this.addr,!1,Yf),ln(e,n)}}function t1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function n1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function s1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function gc(i){return i.version===0&&(i.compareFunction=au,i.needsUpdate=!0),i}function l1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=gc(fp):r=dp,e.setTexture2D(t||r,s)}function c1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gp,s)}function h1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=gc(pp):r=xp,e.setTextureCube(t||r,s)}function u1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mp,s)}function d1(i){switch(i){case 5126:return Y_;case 35664:return $_;case 35665:return Z_;case 35666:return J_;case 35674:return K_;case 35675:return j_;case 35676:return Q_;case 5124:case 35670:return t1;case 35667:case 35671:return e1;case 35668:case 35672:return n1;case 35669:case 35673:return i1;case 5125:return s1;case 36294:return r1;case 36295:return o1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return h1;case 36289:case 36303:case 36311:case 36292:return u1}}function f1(i,t){i.uniform1fv(this.addr,t)}function p1(i,t){let e=Cr(t,this.size,2);i.uniform2fv(this.addr,e)}function m1(i,t){let e=Cr(t,this.size,3);i.uniform3fv(this.addr,e)}function g1(i,t){let e=Cr(t,this.size,4);i.uniform4fv(this.addr,e)}function x1(i,t){let e=Cr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _1(i,t){let e=Cr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function y1(i,t){let e=Cr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function v1(i,t){i.uniform1iv(this.addr,t)}function b1(i,t){i.uniform2iv(this.addr,t)}function M1(i,t){i.uniform3iv(this.addr,t)}function S1(i,t){i.uniform4iv(this.addr,t)}function w1(i,t){i.uniform1uiv(this.addr,t)}function T1(i,t){i.uniform2uiv(this.addr,t)}function E1(i,t){i.uniform3uiv(this.addr,t)}function A1(i,t){i.uniform4uiv(this.addr,t)}function R1(i,t,e){let n=this.cache,s=t.length,r=mc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=gc(fp):o=dp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function C1(i,t,e){let n=this.cache,s=t.length,r=mc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gp,r[o])}function P1(i,t,e){let n=this.cache,s=t.length,r=mc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=gc(pp):o=xp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function I1(i,t,e){let n=this.cache,s=t.length,r=mc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mp,r[o])}function L1(i){switch(i){case 5126:return f1;case 35664:return p1;case 35665:return m1;case 35666:return g1;case 35674:return x1;case 35675:return _1;case 35676:return y1;case 5124:case 35670:return v1;case 35667:case 35671:return b1;case 35668:case 35672:return M1;case 35669:case 35673:return S1;case 5125:return w1;case 36294:return T1;case 36295:return E1;case 36296:return A1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return I1}}var wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=d1(e.type)}},Tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L1(e.type)}},Eu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},bu=/(\w+)(\])?(\[|\.)?/g;function Jf(i,t){i.seq.push(t),i.map[t.id]=t}function D1(i,t,e){let n=i.name,s=n.length;for(bu.lastIndex=0;;){let r=bu.exec(n),o=bu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Jf(e,c===void 0?new wu(a,i,t):new Tu(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Eu(a),Jf(e,d)),e=d}}}var Ar=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);D1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Kf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var N1=37297,U1=0;function F1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var jf=new ne;function O1(i){ye._getMatrix(jf,ye.workingColorSpace,i);let t=`mat3( ${jf.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case Kr:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+F1(i.getShaderSource(t),a)}else return r}function B1(i,t){let e=O1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var k1={[Wh]:"Linear",[Xh]:"Reinhard",[qh]:"Cineon",[Yh]:"ACESFilmic",[Zh]:"AgX",[Jh]:"Neutral",[$h]:"Custom"};function z1(i,t){let e=k1[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hc=new D;function H1(){ye.getLuminanceCoefficients(hc);let i=hc.x.toFixed(4),t=hc.y.toFixed(4),e=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function V1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function W1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function zo(i){return i!==""}function tp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ep(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var X1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(i){return i.replace(X1,q1)}function q1(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Au(e)}var Y1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function np(i){return i.replace(Y1,$1)}function $1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ip(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Z1={[Fs]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function J1(i){return Z1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var K1={[xs]:"ENVMAP_MODE_REFRACTION"};function j1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":K1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Q1={[Ml]:"ENVMAP_BLENDING_MULTIPLY",[_f]:"ENVMAP_BLENDING_MIX",[yf]:"ENVMAP_BLENDING_ADD"};function ty(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Q1[i.combine]||"ENVMAP_BLENDING_NONE"}function ey(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=J1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=j1(e),d=ty(e),u=G1(e),f=V1(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(zo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(zo).join(`
`),m.length>0&&(m+=`
`)):(x=[ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),m=[ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?he.tonemapping_pars_fragment:"",e.toneMapping!==Qn?z1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,B1("linearToOutputTexel",e.outputColorSpace),H1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zo).join(`
`)),o=Au(o),o=tp(o,e),o=ep(o,e),a=Au(a),a=tp(a,e),a=ep(a,e),o=np(o),a=np(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,T=g+m+a,v=Kf(s,s.VERTEX_SHADER,y),E=Kf(s,s.FRAGMENT_SHADER,T);s.attachShader(p,v),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(A){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(v)||"",U=s.getShaderInfoLog(E)||"",z=F.trim(),I=k.trim(),C=U.trim(),N=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,E);else{let W=Qf(s,v,"vertex"),tt=Qf(s,E,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+W+`
`+tt)}else z!==""?Jt("WebGLProgram: Program Info Log:",z):(I===""||C==="")&&(q=!1);q&&(A.diagnostics={runnable:N,programLog:z,vertexShader:{log:I,prefix:x},fragmentShader:{log:C,prefix:m}})}s.deleteShader(v),s.deleteShader(E),_=new Ar(s,p),S=W1(s,p)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,N1)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=E,this}var ny=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cu(t),e.set(t,n)),n}},Cu=class{constructor(t){this.id=ny++,this.code=t,this.usedTimes=0}};function iy(i){return i===_s||i===Fo||i===Oo}function sy(i,t,e,n,s,r){let o=new to,a=new Ru,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,P,A,F,k){let U=A.fog,z=F.geometry,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,C=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,N=t.get(_.envMap||I,C),q=u[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&Jt("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let tt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ft=tt!==void 0?tt.length:0,Rt=0;z.morphAttributes.position!==void 0&&(Rt=1),z.morphAttributes.normal!==void 0&&(Rt=2),z.morphAttributes.color!==void 0&&(Rt=3);let ie,$,bt,It;if(q){let Tt=Di[q];ie=Tt.vertexShader,$=Tt.fragmentShader}else{ie=_.vertexShader,$=_.fragmentShader;let Tt=a.getVertexShaderStage(_),ce=a.getFragmentShaderStage(_);a.update(_,Tt,ce),bt=Tt.id,It=ce.id}let Gt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Vt=F.isInstancedMesh===!0,He=F.isBatchedMesh===!0,Xt=!!_.map,ue=!!_.matcap,be=!!N,Q=be&&N.isPMREMTexture===!0,ut=!!_.aoMap,lt=!!_.lightMap,Ct=!!_.bumpMap&&_.wireframe===!1,_t=!!_.normalMap,se=!!_.displacementMap,zt=!!_.emissiveMap,fe=!!_.metalnessMap,xe=!!_.roughnessMap,Te=_.anisotropy>0,B=_.clearcoat>0,tn=_.diffuseRoughness>0,pe=_.dispersion>0,Ue=_.retroreflectivity>0,ct=_.iridescence>0,Je=_.sheen>0,qt=_.transmission>0,te=Te&&!!_.anisotropyMap,R=B&&!!_.clearcoatMap,b=B&&!!_.clearcoatNormalMap,H=B&&!!_.clearcoatRoughnessMap,it=tn&&!!_.diffuseRoughnessMap,j=ct&&!!_.iridescenceMap,ht=ct&&!!_.iridescenceThicknessMap,pt=Je&&!!_.sheenColorMap,Z=Je&&!!_.sheenRoughnessMap,J=!!_.specularMap,dt=!!_.specularColorMap,Lt=!!_.specularIntensityMap,L=qt&&!!_.transmissionMap,Y=qt&&!!_.thicknessMap,st=!!_.gradientMap,at=!!_.alphaMap,yt=_.alphaTest>0,wt=!!_.alphaHash,Zt=!!_.extensions,rt=Qn;_.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(rt=i.toneMapping);let ae=Q?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Bt={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:ie,fragmentShader:$,defines:_.defines,customVertexShaderID:bt,customFragmentShaderID:It,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:He,batchingColor:He&&F._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&F.instanceColor!==null,instancingMorph:Vt&&F.morphTexture!==null,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Xt,matcap:ue,envMap:be,envMapMode:be&&N.mapping,envMapPMREM:Q,envMapMaxLod:Q?ae.length-1:null,envMapSize:Q?ae[0].width:null,aoMap:ut,lightMap:lt,bumpMap:Ct,normalMap:_t,displacementMap:se,emissiveMap:zt,normalMapObjectSpace:_t&&_.normalMapType===Mf,normalMapTangentSpace:_t&&_.normalMapType===Bo,packedNormalMap:_t&&_.normalMapType===Bo&&iy(_.normalMap.format),metalnessMap:fe,roughnessMap:xe,anisotropy:Te,anisotropyMap:te,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:H,diffuseRoughness:tn,diffuseRoughnessMap:it,dispersion:pe,retroreflection:Ue,iridescence:ct,iridescenceMap:j,iridescenceThicknessMap:ht,sheen:Je,sheenColorMap:pt,sheenRoughnessMap:Z,specularMap:J,specularColorMap:dt,specularIntensityMap:Lt,transmission:qt,transmissionMap:L,thicknessMap:Y,gradientMap:st,opaque:_.transparent===!1&&_.blending===gs&&_.alphaToCoverage===!1,alphaMap:at,alphaTest:yt,alphaHash:wt,combine:_.combine,mapUv:Xt&&f(_.map.channel),aoMapUv:ut&&f(_.aoMap.channel),lightMapUv:lt&&f(_.lightMap.channel),bumpMapUv:Ct&&f(_.bumpMap.channel),normalMapUv:_t&&f(_.normalMap.channel),displacementMapUv:se&&f(_.displacementMap.channel),emissiveMapUv:zt&&f(_.emissiveMap.channel),metalnessMapUv:fe&&f(_.metalnessMap.channel),roughnessMapUv:xe&&f(_.roughnessMap.channel),anisotropyMapUv:te&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(_.sheenRoughnessMap.channel),specularMapUv:J&&f(_.specularMap.channel),specularColorMapUv:dt&&f(_.specularColorMap.channel),specularIntensityMapUv:Lt&&f(_.specularIntensityMap.channel),transmissionMapUv:L&&f(_.transmissionMap.channel),thicknessMapUv:Y&&f(_.thicknessMap.channel),alphaMapUv:at&&f(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(_t||Te),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!z.attributes.uv&&(Xt||at),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&_t===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Mt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Rt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Xt&&_.map.isVideoTexture===!0&&ye.getTransfer(_.map.colorSpace)===Le,decodeVideoTextureEmissive:zt&&_.emissiveMap.isVideoTexture===!0&&ye.getTransfer(_.emissiveMap.colorSpace)===Le,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Yn,flipSided:_.side===_n,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Zt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&_.extensions.multiDraw===!0||He)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)S.push(P),S.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(S,_),g(S,_)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let S=u[_.type],P;if(S){let A=Di[S];P=lc.clone(A.uniforms)}else P=_.uniforms;return P}function T(_,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new ey(i,S,_,s),c.push(P),h.set(S,P)),P}function v(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:T,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:M}}function ry(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function oy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function sp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,x,m,g){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},i[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=p,y.materialVariant=o(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=m,y.group=g),t++,y}function l(u,f,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let T=a(u,f,p,x,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):e.push(T)}function c(u,f,p,x,m,g){let y=a(u,f,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,f){e.length>1&&e.sort(u||oy),n.length>1&&n.sort(f||sp),s.length>1&&s.sort(f||sp)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function ay(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new rp,i.set(n,[o])):s>=r.length?(o=new rp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ly(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new xt};break;case"SpotLight":e={position:new D,direction:new D,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function cy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var hy=0;function uy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dy(i){let t=new ly,e=cy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Re,o=new Re;function a(c){let h=0,d=0,u=0,f=0,p=0,x=0,m=0,g=0,y=0,T=0,v=0,E=0,M=0,_=0,S=0,P=0;c.sort(uy);for(let F=0,k=c.length;F<k;F++){let U=c[F],z=U.color,I=U.intensity,C=U.distance,N=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===_s?N=U.shadow.map.texture:N=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=z.r*I,d+=z.g*I,u+=z.b*I;else if(U.isSunLight){let q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let W=U.shadow,tt=e.get(U);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=tt,n.sunShadowMap[p]=N;let ft=W.getViewportCount();for(let Rt=0;Rt<ft;Rt++)n.sunShadowMatrix[x+Rt]=W.getMatrix(Rt),n.sunShadowCascade[x+Rt]=W._cascadeData[Rt];x+=ft,p++}n.sun[f]=q,f++}else if(U.isDirectionalLight){let q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let W=U.shadow,tt=e.get(U);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=N,n.directionalShadowMatrix[m]=U.shadow.matrix,E++}n.directional[m]=q,m++}else if(U.isSpotLight){let q=t.get(U);q.position.setFromMatrixPosition(U.matrixWorld),q.color.copy(z).multiplyScalar(I),q.distance=C,q.coneCos=Math.cos(U.angle),q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),q.decay=U.decay,n.spot[y]=q;let W=U.shadow;if(U.map&&(n.spotLightMap[S]=U.map,S++,W.updateMatrices(U),U.castShadow&&P++),n.spotLightMatrix[y]=W.matrix,U.castShadow){let tt=e.get(U);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,n.spotShadow[y]=tt,n.spotShadowMap[y]=N,_++}y++}else if(U.isRectAreaLight){let q=t.get(U);q.color.copy(z).multiplyScalar(I),q.halfWidth.set(U.width*.5,0,0),q.halfHeight.set(0,U.height*.5,0),n.rectArea[T]=q,T++}else if(U.isPointLight){let q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),q.distance=U.distance,q.decay=U.decay,U.castShadow){let W=U.shadow,tt=e.get(U);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,tt.shadowCameraNear=W.camera.near,tt.shadowCameraFar=W.camera.far,n.pointShadow[g]=tt,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=U.shadow.matrix,M++}n.point[g]=q,g++}else if(U.isHemisphereLight){let q=t.get(U);q.skyColor.copy(U.color).multiplyScalar(I),q.groundColor.copy(U.groundColor).multiplyScalar(I),n.hemi[v]=q,v++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==T||A.hemiLength!==v||A.numSunShadows!==p||A.numDirectionalShadows!==E||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=T,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=y,A.rectAreaLength=T,A.hemiLength=v,A.numSunShadows=p,A.numDirectionalShadows=E,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=S,n.version=hy++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let v=c[y];if(v.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(v.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function op(i){let t=new dy(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function fy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new op(i),t.set(s,[a])):r>=o.length?(a=new op(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,my=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,gy=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],xy=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],ap=new Re,ko=new D,Mu=new D;function _y(i,t,e){let n=new ls,s=new ot,r=new ot,o=new Oe,a=new al,l=new ll,c={},h=e.maxTextureSize,d={[ms]:_n,[_n]:ms,[Yn]:Yn},u=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:py,fragmentShader:my}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ne;p.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new le(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fs;let g=this.type;this.render=function(M,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===jd&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fs);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Os),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=g!==this.type;U&&_.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(I=>I.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,I=M.length;z<I;z++){let C=M[z],N=C.shadow;if(N===void 0){Jt("WebGLShadowMap:",C,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let q=N.getFrameExtents();s.multiply(q),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,N.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=W,N.map===null||U===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===wr){if(C.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Vn(s.x,s.y,{format:_s,type:fi,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),N.map.texture.name=C.name+".shadowMap",N.map.depthTexture=new Xi(s.x,s.y,Nn),N.map.depthTexture.name=C.name+".shadowMapDepth",N.map.depthTexture.format=Ti,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Ye,N.map.depthTexture.magFilter=Ye}else C.isPointLight?(N.map=new Ho(s.x),N.map.depthTexture=new lo(s.x,di)):(N.map=new Vn(s.x,s.y),N.map.depthTexture=new Xi(s.x,s.y,di)),N.map.depthTexture.name=C.name+".shadowMap",N.map.depthTexture.format=Ti,this.type===Fs?(N.map.depthTexture.compareFunction=W?ou:ru,N.map.depthTexture.minFilter=Ln,N.map.depthTexture.magFilter=Ln):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Ye,N.map.depthTexture.magFilter=Ye);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let tt=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();C.isPointLight!==!0&&N.updateMatrices(C,S);let ft=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:S.layers;for(let Rt=0;Rt<tt;Rt++){let ie=N.getCamera(Rt);if(C.isPointLight){let $=N.camera,bt=N.matrix,It=C.distance||$.far;It!==$.far&&($.far=It,$.updateProjectionMatrix()),ko.setFromMatrixPosition(C.matrixWorld),$.position.copy(ko),Mu.copy($.position),Mu.add(gy[Rt]),$.up.copy(xy[Rt]),$.lookAt(Mu),$.updateMatrixWorld(),bt.makeTranslation(-ko.x,-ko.y,-ko.z),ap.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),N._frustum.setFromProjectionMatrix(ap,$.coordinateSystem,$.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,Rt),i.clear();else{Rt===0&&(i.setRenderTarget(N.map),i.clear());let $=N.getViewport(Rt);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),k.viewport(o)}n=N.getFrustum(Rt),v(_,S,ie,C,ft,this.type)}N.isPointLightShadow!==!0&&this.type===wr&&y(N,S),N.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,A,F)};function y(M,_){let S=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Vn(s.x,s.y,{format:_s,type:fi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,S,u,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,S,f,x,null)}function T(M,_,S,P){let A=null,F=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(F!==void 0)A=F;else if(A=S.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let k=A.uuid,U=_.uuid,z=c[k];z===void 0&&(z={},c[k]=z);let I=z[U];I===void 0&&(I=A.clone(),z[U]=I,_.addEventListener("dispose",E)),A=I}if(A.visible=_.visible,A.wireframe=_.wireframe,P===wr?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:d[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let k=i.properties.get(A);k.light=S}return A}function v(M,_,S,P,A,F){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&F===wr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let z=t.update(M),I=M.material;if(Array.isArray(I)){let C=z.groups;for(let N=0,q=C.length;N<q;N++){let W=C[N],tt=I[W.materialIndex];if(tt&&tt.visible){let ft=T(M,tt,P,F);M.onBeforeShadow(i,M,_,S,z,ft,W),i.renderBufferDirect(S,null,z,ft,M,W),M.onAfterShadow(i,M,_,S,z,ft,W)}}}else if(I.visible){let C=T(M,I,P,F);M.onBeforeShadow(i,M,_,S,z,C,null),i.renderBufferDirect(S,null,z,C,M,null),M.onAfterShadow(i,M,_,S,z,C,null)}}let U=M.children;for(let z=0,I=U.length;z<I;z++)v(U[z],_,S,P,A,F)}function E(M){M.target.removeEventListener("dispose",E);for(let S in c){let P=c[S],A=M.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function yy(i,t){function e(){let L=!1,Y=new Oe,st=null,at=new Oe(0,0,0,0);return{setMask:function(yt){st!==yt&&!L&&(i.colorMask(yt,yt,yt,yt),st=yt)},setLocked:function(yt){L=yt},setClear:function(yt,wt,Zt,rt,ae){ae===!0&&(yt*=rt,wt*=rt,Zt*=rt),Y.set(yt,wt,Zt,rt),at.equals(Y)===!1&&(i.clearColor(yt,wt,Zt,rt),at.copy(Y))},reset:function(){L=!1,st=null,at.set(-1,0,0,0)}}}function n(){let L=!1,Y=!1,st=null,at=null,yt=null;return{setReversed:function(wt){if(Y!==wt){let Zt=t.get("EXT_clip_control");wt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),Y=wt;let rt=yt;yt=null,this.setClear(rt)}},getReversed:function(){return Y},setTest:function(wt){wt?Mt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(wt){st!==wt&&!L&&(i.depthMask(wt),st=wt)},setFunc:function(wt){if(Y&&(wt=Df[wt]),at!==wt){switch(wt){case ka:i.depthFunc(i.NEVER);break;case za:i.depthFunc(i.ALWAYS);break;case Ha:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case Ga:i.depthFunc(i.EQUAL);break;case Va:i.depthFunc(i.GEQUAL);break;case Wa:i.depthFunc(i.GREATER);break;case Xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=wt}},setLocked:function(wt){L=wt},setClear:function(wt){yt!==wt&&(yt=wt,Y&&(wt=1-wt),i.clearDepth(wt))},reset:function(){L=!1,st=null,at=null,yt=null,Y=!1}}}function s(){let L=!1,Y=null,st=null,at=null,yt=null,wt=null,Zt=null,rt=null,ae=null;return{setTest:function(Bt){L||(Bt?Mt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(Bt){Y!==Bt&&!L&&(i.stencilMask(Bt),Y=Bt)},setFunc:function(Bt,Tt,ce){(st!==Bt||at!==Tt||yt!==ce)&&(i.stencilFunc(Bt,Tt,ce),st=Bt,at=Tt,yt=ce)},setOp:function(Bt,Tt,ce){(wt!==Bt||Zt!==Tt||rt!==ce)&&(i.stencilOp(Bt,Tt,ce),wt=Bt,Zt=Tt,rt=ce)},setLocked:function(Bt){L=Bt},setClear:function(Bt){ae!==Bt&&(i.clearStencil(Bt),ae=Bt)},reset:function(){L=!1,Y=null,st=null,at=null,yt=null,wt=null,Zt=null,rt=null,ae=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,T=null,v=null,E=null,M=null,_=null,S=new xt(0,0,0),P=0,A=!1,F=null,k=null,U=null,z=null,I=null,C=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),N=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),N=q>=2);let tt=null,ft={},Rt=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),$=new Oe().fromArray(Rt),bt=new Oe().fromArray(ie);function It(L,Y,st,at){let yt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(L,wt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<st;Zt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(Y+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return wt}let Gt={};Gt[i.TEXTURE_2D]=It(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=It(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=It(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=It(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(i.DEPTH_TEST),o.setFunc(hr),_t(!1),se(kh),Mt(i.CULL_FACE),lt(Os);function Mt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Vt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function He(L,Y){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[L]===Y?!1:(i.bindFramebuffer(L,Y),u[L]=Y,!0)}function Xt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function ue(L,Y){let st=p,at=!1;if(L){st=f.get(Y),st===void 0&&(st=[],f.set(Y,st));let yt=L.textures;if(st.length!==yt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Zt=yt.length;wt<Zt;wt++)st[wt]=i.COLOR_ATTACHMENT0+wt;st.length=yt.length,at=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,at=!0);at&&i.drawBuffers(st)}function be(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let Q={[Bs]:i.FUNC_ADD,[tf]:i.FUNC_SUBTRACT,[ef]:i.FUNC_REVERSE_SUBTRACT};Q[nf]=i.MIN,Q[sf]=i.MAX;let ut={[rf]:i.ZERO,[of]:i.ONE,[af]:i.SRC_COLOR,[Gh]:i.SRC_ALPHA,[ff]:i.SRC_ALPHA_SATURATE,[uf]:i.DST_COLOR,[cf]:i.DST_ALPHA,[lf]:i.ONE_MINUS_SRC_COLOR,[Vh]:i.ONE_MINUS_SRC_ALPHA,[df]:i.ONE_MINUS_DST_COLOR,[hf]:i.ONE_MINUS_DST_ALPHA,[pf]:i.CONSTANT_COLOR,[mf]:i.ONE_MINUS_CONSTANT_COLOR,[gf]:i.CONSTANT_ALPHA,[xf]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(L,Y,st,at,yt,wt,Zt,rt,ae,Bt){if(L===Os){m===!0&&(Vt(i.BLEND),m=!1);return}if(m===!1&&(Mt(i.BLEND),m=!0),L!==Qd){if(L!==g||Bt!==A){if((y!==Bs||E!==Bs)&&(i.blendEquation(i.FUNC_ADD),y=Bs,E=Bs),Bt)switch(L){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Co:i.blendFunc(i.ONE,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",L);break}else switch(L){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Co:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zh:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",L);break}T=null,v=null,M=null,_=null,S.set(0,0,0),P=0,g=L,A=Bt}return}yt=yt||Y,wt=wt||st,Zt=Zt||at,(Y!==y||yt!==E)&&(i.blendEquationSeparate(Q[Y],Q[yt]),y=Y,E=yt),(st!==T||at!==v||wt!==M||Zt!==_)&&(i.blendFuncSeparate(ut[st],ut[at],ut[wt],ut[Zt]),T=st,v=at,M=wt,_=Zt),(rt.equals(S)===!1||ae!==P)&&(i.blendColor(rt.r,rt.g,rt.b,ae),S.copy(rt),P=ae),g=L,A=!1}function Ct(L,Y){L.side===Yn?Vt(i.CULL_FACE):Mt(i.CULL_FACE);let st=L.side===_n;Y&&(st=!st),_t(st),L.blending===gs&&L.transparent===!1?lt(Os):lt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let at=L.stencilWrite;a.setTest(at),at&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),fe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(L){F!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),F=L)}function se(L){L!==Jd?(Mt(i.CULL_FACE),L!==k&&(L===kh?i.cullFace(i.BACK):L===Kd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),k=L}function zt(L){L!==U&&(N&&i.lineWidth(L),U=L)}function fe(L,Y,st){L?(Mt(i.POLYGON_OFFSET_FILL),(z!==Y||I!==st)&&(z=Y,I=st,o.getReversed()&&(Y=-Y,st=-st),i.polygonOffset(Y,st))):Vt(i.POLYGON_OFFSET_FILL)}function xe(L){L?Mt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function Te(L){L===void 0&&(L=i.TEXTURE0+C-1),tt!==L&&(i.activeTexture(L),tt=L)}function B(L,Y,st){st===void 0&&(tt===null?st=i.TEXTURE0+C-1:st=tt);let at=ft[st];at===void 0&&(at={type:void 0,texture:void 0},ft[st]=at),(at.type!==L||at.texture!==Y)&&(tt!==st&&(i.activeTexture(st),tt=st),i.bindTexture(L,Y||Gt[L]),at.type=L,at.texture=Y)}function tn(){let L=ft[tt];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function pe(){try{i.compressedTexImage2D(...arguments)}catch(L){$t("WebGLState:",L)}}function Ue(){try{i.compressedTexImage3D(...arguments)}catch(L){$t("WebGLState:",L)}}function ct(){try{i.texSubImage2D(...arguments)}catch(L){$t("WebGLState:",L)}}function Je(){try{i.texSubImage3D(...arguments)}catch(L){$t("WebGLState:",L)}}function qt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){$t("WebGLState:",L)}}function te(){try{i.compressedTexSubImage3D(...arguments)}catch(L){$t("WebGLState:",L)}}function R(){try{i.texStorage2D(...arguments)}catch(L){$t("WebGLState:",L)}}function b(){try{i.texStorage3D(...arguments)}catch(L){$t("WebGLState:",L)}}function H(){try{i.texImage2D(...arguments)}catch(L){$t("WebGLState:",L)}}function it(){try{i.texImage3D(...arguments)}catch(L){$t("WebGLState:",L)}}function j(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function ht(L,Y){d[L]!==Y&&(i.pixelStorei(L,Y),d[L]=Y)}function pt(L){$.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function Z(L){bt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),bt.copy(L))}function J(L,Y){let st=c.get(Y);st===void 0&&(st=new WeakMap,c.set(Y,st));let at=st.get(L);at===void 0&&(at=i.getUniformBlockIndex(Y,L.name),i.uniformBlockBinding(Y,at,at),st.set(L,at))}function dt(L,Y,st){let yt=c.get(Y).get(L);l[yt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,st),l[yt]=st)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,ft={},u={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,T=null,v=null,E=null,M=null,_=null,S=new xt(0,0,0),P=0,A=!1,F=null,k=null,U=null,z=null,I=null,$.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Mt,disable:Vt,bindFramebuffer:He,getBoundFramebuffer:Xt,drawBuffers:ue,useProgram:be,setBlending:lt,setMaterial:Ct,setFlipSided:_t,setCullFace:se,setLineWidth:zt,setPolygonOffset:fe,setScissorTest:xe,activeTexture:Te,bindTexture:B,unbindTexture:tn,compressedTexImage2D:pe,compressedTexImage3D:Ue,texImage2D:H,texImage3D:it,pixelStorei:ht,getParameter:j,updateUBOMapping:J,uniformBlockBinding:dt,texStorage2D:R,texStorage3D:b,texSubImage2D:ct,texSubImage3D:Je,compressedTexSubImage2D:qt,compressedTexSubImage3D:te,scissor:pt,viewport:Z,reset:Lt}}function vy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return m?new OffscreenCanvas(R,b):jr("canvas")}function y(R,b,H){let it=1,j=te(R);if((j.width>H||j.height>H)&&(it=H/Math.max(j.width,j.height)),it<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ht=Math.floor(it*j.width),pt=Math.floor(it*j.height);u===void 0&&(u=g(ht,pt));let Z=b?g(ht,pt):u;return Z.width=ht,Z.height=pt,Z.getContext("2d").drawImage(R,0,0,ht,pt),Jt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ht+"x"+pt+")."),Z}else return"data"in R&&Jt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function T(R){return R.type===Nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function v(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,b,H,it,j,ht=!1){if(R!==null){if(i[R]!==void 0)return i[R];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pt;it&&(pt=t.get("EXT_texture_norm16"),pt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===i.RED&&(H===i.FLOAT&&(Z=i.R32F),H===i.HALF_FLOAT&&(Z=i.R16F),H===i.UNSIGNED_BYTE&&(Z=i.R8),H===i.UNSIGNED_SHORT&&pt&&(Z=pt.R16_EXT),H===i.SHORT&&pt&&(Z=pt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.R8UI),H===i.UNSIGNED_SHORT&&(Z=i.R16UI),H===i.UNSIGNED_INT&&(Z=i.R32UI),H===i.BYTE&&(Z=i.R8I),H===i.SHORT&&(Z=i.R16I),H===i.INT&&(Z=i.R32I)),b===i.RG&&(H===i.FLOAT&&(Z=i.RG32F),H===i.HALF_FLOAT&&(Z=i.RG16F),H===i.UNSIGNED_BYTE&&(Z=i.RG8),H===i.UNSIGNED_SHORT&&pt&&(Z=pt.RG16_EXT),H===i.SHORT&&pt&&(Z=pt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RG8UI),H===i.UNSIGNED_SHORT&&(Z=i.RG16UI),H===i.UNSIGNED_INT&&(Z=i.RG32UI),H===i.BYTE&&(Z=i.RG8I),H===i.SHORT&&(Z=i.RG16I),H===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),H===i.UNSIGNED_INT&&(Z=i.RGB32UI),H===i.BYTE&&(Z=i.RGB8I),H===i.SHORT&&(Z=i.RGB16I),H===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),H===i.UNSIGNED_INT&&(Z=i.RGBA32UI),H===i.BYTE&&(Z=i.RGBA8I),H===i.SHORT&&(Z=i.RGBA16I),H===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&(H===i.UNSIGNED_SHORT&&pt&&(Z=pt.RGB16_EXT),H===i.SHORT&&pt&&(Z=pt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),b===i.RGBA){let J=ht?Kr:ye.getTransfer(j);H===i.FLOAT&&(Z=i.RGBA32F),H===i.HALF_FLOAT&&(Z=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Z=J===Le?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&pt&&(Z=pt.RGBA16_EXT),H===i.SHORT&&pt&&(Z=pt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(R,b){let H;return R?b===null||b===di||b===ks?H=i.DEPTH24_STENCIL8:b===Nn?H=i.DEPTH32F_STENCIL8:b===Tr&&(H=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===di||b===ks?H=i.DEPTH_COMPONENT24:b===Nn?H=i.DEPTH_COMPONENT32F:b===Tr&&(H=i.DEPTH_COMPONENT16),H}function S(R,b){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ye&&R.minFilter!==Ln?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function P(R){let b=new WeakRef(R);n.get(R).__ref=b,p.add(b),x.register(R,b,b)}function A(R){let b=n.get(R).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function F(R){U(R.target)}function k(R){z(R.target)}function U(R){R.removeEventListener("dispose",F),A(R),C(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function z(R){R.removeEventListener("dispose",k),A(R),q(R)}function I(){for(let R of p){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?z(b):U(b))}p.clear(),d.clear()}function C(R){let b=n.get(R);if(b.__webglInit===void 0)return;let H=R.source,it=f.get(H);if(it){let j=it[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&N(R),Object.keys(it).length===0&&f.delete(H)}n.remove(R)}function N(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let H=R.source,it=f.get(H);delete it[b.__cacheKey],o.memory.textures--}function q(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&U(H),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let ht=0;ht<b.__webglFramebuffer[j].length;ht++)i.deleteFramebuffer(b.__webglFramebuffer[j][ht]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let it=R.textures;for(let j=0,ht=it.length;j<ht;j++){let pt=n.get(it[j]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),o.memory.textures--),n.remove(it[j])}n.remove(R)}let W=0;function tt(){W=0}function ft(){return W}function Rt(R){W=R}function ie(){let R=W;return R>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function $(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function bt(R,b){let H=n.get(R);if(R.isVideoTexture&&Je(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let it=R.image;if(it===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(H,R,b);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function It(R,b){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){lt(H,R,b);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function Gt(R,b){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){lt(H,R,b);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function Mt(R,b){let H=n.get(R);if(R.version>0&&H.__version!==R.version){Ct(H,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}let Vt={[ur]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},He={[Ye]:i.NEAREST,[Sl]:i.NEAREST_MIPMAP_NEAREST,[jh]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[vf]:i.LINEAR_MIPMAP_NEAREST,[Zi]:i.LINEAR_MIPMAP_LINEAR},Xt={[wf]:i.NEVER,[au]:i.ALWAYS,[Tf]:i.LESS,[ru]:i.LEQUAL,[Ef]:i.EQUAL,[ou]:i.GEQUAL,[Af]:i.GREATER,[Rf]:i.NOTEQUAL};function ue(R,b){let H=b.magFilter,it=b.minFilter;if(b.type===Nn&&b.format!==Ti&&b.format!==Ii&&t.has("OES_texture_float_linear")===!1&&((H!==Ye||it!==Ye&&it!==Sl)&&wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Ye,it=it!==Ye&&it!==Ln&&b.mipmaps.length>0?Sl:Ye),i.texParameteri(R,i.TEXTURE_WRAP_S,Vt[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Vt[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Vt[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,He[H]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,He[it]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Xt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ye||b.minFilter!==jh&&b.minFilter!==Zi||b.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function be(R,b){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",F),P(b));let it=b.source,j=f.get(it);j===void 0&&(j={},f.set(it,j));let ht=$(b);if(ht!==R.__cacheKey){j[ht]===void 0&&(j[ht]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),j[ht].usedTimes++;let pt=j[R.__cacheKey];pt!==void 0&&(j[R.__cacheKey].usedTimes--,pt.usedTimes===0&&N(b)),R.__cacheKey=ht,R.__webglTexture=j[ht].texture}return H}function Q(R,b,H){return Math.floor(Math.floor(R/H)/b)}function ut(R,b,H,it){let ht=R.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,H,it,b.data);else{ht.sort((Lt,L)=>Lt.start-L.start);let pt=0;for(let Lt=1;Lt<ht.length;Lt++){let L=ht[pt],Y=ht[Lt],st=L.start+L.count,at=Q(Y.start,b.width,4),yt=Q(L.start,b.width,4);Y.start<=st+1&&at===yt&&Q(Y.start+Y.count-1,b.width,4)===at?L.count=Math.max(L.count,Y.start+Y.count-L.start):(++pt,ht[pt]=Y)}ht.length=pt+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Lt=0,L=ht.length;Lt<L;Lt++){let Y=ht[Lt],st=Math.floor(Y.start/4),at=Math.ceil(Y.count/4),yt=st%b.width,wt=Math.floor(st/b.width),Zt=at,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(i.TEXTURE_2D,0,yt,wt,Zt,rt,H,it,b.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function lt(R,b,H){let it=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(it=i.TEXTURE_3D);let j=be(R,b),ht=b.source;e.bindTexture(it,R.__webglTexture,i.TEXTURE0+H);let pt=n.get(ht);if(ht.version!==pt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let rt=ye.getPrimaries(ye.workingColorSpace),ae=b.colorSpace===mi?null:ye.getPrimaries(b.colorSpace),Bt=b.colorSpace===mi||rt===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let J=y(b.image,!1,s.maxTextureSize);J=qt(b,J);let dt=r.convert(b.format,b.colorSpace),Lt=r.convert(b.type),L=M(b.internalFormat,dt,Lt,b.normalized,b.colorSpace,b.isVideoTexture);ue(it,b);let Y,st=b.mipmaps,at=b.isVideoTexture!==!0,yt=pt.__version===void 0||j===!0,wt=ht.dataReady,Zt=S(b,J);if(b.isDepthTexture)L=_(b.format===Ii,b.type),yt&&(at?e.texStorage2D(i.TEXTURE_2D,1,L,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,L,J.width,J.height,0,dt,Lt,null));else if(b.isDataTexture)if(st.length>0){at&&yt&&e.texStorage2D(i.TEXTURE_2D,Zt,L,st[0].width,st[0].height);for(let rt=0,ae=st.length;rt<ae;rt++)Y=st[rt],at?wt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Y.width,Y.height,dt,Lt,Y.data):e.texImage2D(i.TEXTURE_2D,rt,L,Y.width,Y.height,0,dt,Lt,Y.data);b.generateMipmaps=!1}else at?(yt&&e.texStorage2D(i.TEXTURE_2D,Zt,L,J.width,J.height),wt&&ut(b,J,dt,Lt)):e.texImage2D(i.TEXTURE_2D,0,L,J.width,J.height,0,dt,Lt,J.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){at&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,L,st[0].width,st[0].height,J.depth);for(let rt=0,ae=st.length;rt<ae;rt++)if(Y=st[rt],b.format!==pi)if(dt!==null)if(at){if(wt)if(b.layerUpdates.size>0){let Bt=mu(Y.width,Y.height,b.format,b.type);for(let Tt of b.layerUpdates){let ce=Y.data.subarray(Tt*Bt/Y.data.BYTES_PER_ELEMENT,(Tt+1)*Bt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,Tt,Y.width,Y.height,1,dt,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,J.depth,dt,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,L,Y.width,Y.height,J.depth,0,Y.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,J.depth,dt,Lt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,L,Y.width,Y.height,J.depth,0,dt,Lt,Y.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{at&&yt&&e.texStorage2D(i.TEXTURE_2D,Zt,L,st[0].width,st[0].height);for(let rt=0,ae=st.length;rt<ae;rt++)Y=st[rt],b.format!==pi?dt!==null?at?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,Y.width,Y.height,dt,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,L,Y.width,Y.height,0,Y.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?wt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Y.width,Y.height,dt,Lt,Y.data):e.texImage2D(i.TEXTURE_2D,rt,L,Y.width,Y.height,0,dt,Lt,Y.data)}else if(b.isDataArrayTexture)if(at){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,L,J.width,J.height,J.depth),wt)if(b.layerUpdates.size>0){let rt=mu(J.width,J.height,b.format,b.type);for(let ae of b.layerUpdates){let Bt=J.data.subarray(ae*rt/J.data.BYTES_PER_ELEMENT,(ae+1)*rt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,J.width,J.height,1,dt,Lt,Bt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,dt,Lt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,J.width,J.height,J.depth,0,dt,Lt,J.data);else if(b.isData3DTexture)at?(yt&&e.texStorage3D(i.TEXTURE_3D,Zt,L,J.width,J.height,J.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,dt,Lt,J.data)):e.texImage3D(i.TEXTURE_3D,0,L,J.width,J.height,J.depth,0,dt,Lt,J.data);else if(b.isFramebufferTexture){if(yt)if(at)e.texStorage2D(i.TEXTURE_2D,Zt,L,J.width,J.height);else{let rt=J.width,ae=J.height;for(let Bt=0;Bt<Zt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,L,rt,ae,0,dt,Lt,null),rt>>=1,ae>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==rt){rt.appendChild(J),d.add(b),rt.onpaint=ce=>{let en=ce.changedElements;for(let si of d)en.includes(si.image)&&(si.needsUpdate=!0)},rt.requestPaint();return}let ae;try{ae=rt.getElementImageDefaultSize(J)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;rt.requestPaint();return}let Bt=Math.ceil(ae.width),Tt=Math.ceil(ae.height);if(Bt===0||Tt===0)return;(yt||R.__width!==Bt||R.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Bt,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Bt,R.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Bt,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(st.length>0){if(at&&yt){let rt=te(st[0]);e.texStorage2D(i.TEXTURE_2D,Zt,L,rt.width,rt.height)}for(let rt=0,ae=st.length;rt<ae;rt++)Y=st[rt],at?wt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,dt,Lt,Y):e.texImage2D(i.TEXTURE_2D,rt,L,dt,Lt,Y);b.generateMipmaps=!1}else if(at){if(yt){let rt=te(J);e.texStorage2D(i.TEXTURE_2D,Zt,L,rt.width,rt.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Lt,J)}else e.texImage2D(i.TEXTURE_2D,0,L,dt,Lt,J);T(b)&&b.mipmapsAutoUpdate===!0&&v(it),pt.__version=ht.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Ct(R,b,H){if(b.image.length!==6)return;let it=be(R,b),j=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);let ht=n.get(j);if(j.version!==ht.__version||it===!0){e.activeTexture(i.TEXTURE0+H);let pt=ye.getPrimaries(ye.workingColorSpace),Z=b.colorSpace===mi?null:ye.getPrimaries(b.colorSpace),J=b.colorSpace===mi||pt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let dt=b.isCompressedTexture||b.image[0].isCompressedTexture,Lt=b.image[0]&&b.image[0].isDataTexture,L=[];for(let Tt=0;Tt<6;Tt++)!dt&&!Lt?L[Tt]=y(b.image[Tt],!0,s.maxCubemapSize):L[Tt]=Lt?b.image[Tt].image:b.image[Tt],L[Tt]=qt(b,L[Tt]);let Y=L[0],st=r.convert(b.format,b.colorSpace),at=r.convert(b.type),yt=M(b.internalFormat,st,at,b.normalized,b.colorSpace),wt=b.isVideoTexture!==!0,Zt=ht.__version===void 0||it===!0,rt=j.dataReady,ae=S(b,Y);ue(i.TEXTURE_CUBE_MAP,b);let Bt;if(b.isDepthTexture){if(yt=_(b.format===Ii,b.type),Zt)if(wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,Y.width,Y.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,yt,Y.width,Y.height,0,st,at,null)}else if(dt){wt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,yt,Y.width,Y.height);for(let Tt=0;Tt<6;Tt++){Bt=L[Tt].mipmaps;for(let ce=0;ce<Bt.length;ce++){let en=Bt[ce];b.format!==pi?st!==null?wt?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce,0,0,en.width,en.height,st,en.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce,yt,en.width,en.height,0,en.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce,0,0,en.width,en.height,st,at,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce,yt,en.width,en.height,0,st,at,en.data)}}}else{if(Bt=b.mipmaps,wt&&Zt){Bt.length>0&&ae++;let Tt=te(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,yt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Lt){wt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,L[Tt].width,L[Tt].height,st,at,L[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,yt,L[Tt].width,L[Tt].height,0,st,at,L[Tt].data);for(let ce=0;ce<Bt.length;ce++){let si=Bt[ce].image[Tt].image;wt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce+1,0,0,si.width,si.height,st,at,si.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce+1,yt,si.width,si.height,0,st,at,si.data)}}else{wt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,st,at,L[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,yt,st,at,L[Tt]);for(let ce=0;ce<Bt.length;ce++){let en=Bt[ce];wt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce+1,0,0,st,at,en.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce+1,yt,st,at,en.image[Tt])}}}T(b)&&b.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ht.__version=j.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function _t(R,b,H,it,j,ht){let pt=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),J=M(H.internalFormat,pt,Z,H.normalized,H.colorSpace),dt=n.get(b),Lt=n.get(H);if(Lt.__renderTarget=b,!dt.__hasExternalTextures){let L=Math.max(1,b.width>>ht),Y=Math.max(1,b.height>>ht);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ht,J,L,Y,b.depth,0,pt,Z,null):e.texImage2D(j,ht,J,L,Y,0,pt,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ct(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,j,Lt.__webglTexture,0,Ue(b)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,j,Lt.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(R,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let it=b.depthTexture,j=it&&it.isDepthTexture?it.type:null,ht=_(b.stencilBuffer,j),pt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(b),ht,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(b),ht,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ht,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,R)}else{let it=b.textures;for(let j=0;j<it.length;j++){let ht=it[j],pt=r.convert(ht.format,ht.colorSpace),Z=r.convert(ht.type),J=M(ht.internalFormat,pt,Z,ht.normalized,ht.colorSpace);ct(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(b),J,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(b),J,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,J,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(R,b,H){let it=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(b.depthTexture);j.__renderTarget=b;let ht=it?b.depthTexture.image[0]:b.depthTexture.image;(!j.__webglTexture||ht.width!==b.width||ht.height!==b.height)&&(ht.width=b.width,ht.height=b.height,b.depthTexture.needsUpdate=!0),it?Mt(b.depthTexture,0):bt(b.depthTexture,0);let pt=j.__webglTexture,Z=Ue(b),J=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,dt=b.depthTexture.format===Ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ti)ct(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,J,pt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,dt,J,pt,0);else if(b.depthTexture.format===Ii)ct(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,J,pt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,dt,J,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(R){let b=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let it=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),it){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,it.removeEventListener("dispose",j)};it.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=it}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let it=0;it<6;it++)zt(b.__webglFramebuffer[it],R,it);else R.texture.mipmaps.length>0?zt(b.__webglFramebuffer[0],R,0):zt(b.__webglFramebuffer,R,0);else if(H){b.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[it]),b.__webglDepthbuffer[it]===void 0)b.__webglDepthbuffer[it]=i.createRenderbuffer(),se(b.__webglDepthbuffer[it],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ht)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),se(b.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(R,b,H){let it=n.get(R);b!==void 0&&_t(it.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&fe(R)}function Te(R){let b=R.texture,H=n.get(R),it=n.get(b);R.addEventListener("dispose",k),P(R);let j=R.textures,ht=R.isWebGLCubeRenderTarget===!0,pt=j.length>1;if(pt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=b.version,o.memory.textures++),ht){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let J=0;J<b.mipmaps.length;J++)H.__webglFramebuffer[Z][J]=i.createFramebuffer()}else H.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(b.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)H.__webglFramebuffer[Z]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(pt)for(let Z=0,J=j.length;Z<J;Z++){let dt=n.get(j[Z]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ct(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let J=j[Z];H.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let dt=r.convert(J.format,J.colorSpace),Lt=r.convert(J.type),L=M(J.internalFormat,dt,Lt,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),Y=Ue(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,L,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),se(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),ue(i.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)_t(H.__webglFramebuffer[Z][J],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else _t(H.__webglFramebuffer[Z],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);T(b)?v(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let Z=0,J=j.length;Z<J;Z++){let dt=j[Z],Lt=n.get(dt),L=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Lt.__webglTexture),ue(L,dt),_t(H.__webglFramebuffer,R,dt,i.COLOR_ATTACHMENT0+Z,L,0),T(dt)&&v(L)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,it.__webglTexture),ue(Z,b),b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)_t(H.__webglFramebuffer[J],R,b,i.COLOR_ATTACHMENT0,Z,J);else _t(H.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,Z,0);T(b)?v(Z):b.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&fe(R)}function B(R){let b=R.textures;for(let H=0,it=b.length;H<it;H++){let j=b[H];if(T(j)&&j.mipmapsAutoUpdate===!0){let ht=E(R),pt=n.get(j).__webglTexture;e.bindTexture(ht,pt),v(ht),e.unbindTexture()}}}let tn=[];function pe(R){if(R.samples>0){if(ct(R)===!1){let b=R.textures,H=R.width,it=R.height,j=i.COLOR_BUFFER_BIT,ht=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(R),Z=b.length>1;if(Z)for(let dt=0;dt<b.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let dt=0;dt<b.length;dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Lt=n.get(b[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Lt,0)}i.blitFramebuffer(0,0,H,it,0,0,H,it,j,i.NEAREST),l===!0&&(tn.length=0,tn.push(i.COLOR_ATTACHMENT0+dt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&tn.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let dt=0;dt<b.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Lt=n.get(b[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ue(R){return Math.min(s.maxSamples,R.samples)}function ct(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Je(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function qt(R,b){let H=R.colorSpace,it=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Jr&&H!==mi&&(ye.getTransfer(H)===Le?(it!==pi||j!==kn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",H)),b}function te(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ie,this.resetTextureUnits=tt,this.getTextureUnits=ft,this.setTextureUnits=Rt,this.setTexture2D=bt,this.setTexture2DArray=It,this.setTexture3D=Gt,this.setTextureCube=Mt,this.rebindTextures=xe,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ct,this.dispose=I}function by(i,t){function e(n,s=mi){let r,o=ye.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===Tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===El)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qh)return i.BYTE;if(n===tu)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===wl)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===fi)return i.HALF_FLOAT;if(n===iu)return i.ALPHA;if(n===su)return i.RGB;if(n===pi)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Ii)return i.DEPTH_STENCIL;if(n===Al)return i.RED;if(n===Rl)return i.RED_INTEGER;if(n===_s)return i.RG;if(n===Cl)return i.RG_INTEGER;if(n===Pl)return i.RGBA_INTEGER;if(n===Lo||n===Do||n===No||n===Uo)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Il||n===Ll||n===Dl||n===Nl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl||n===kl||n===Fo||n===zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ul||n===Fl)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ol)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bl)return r.COMPRESSED_R11_EAC;if(n===kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fo)return r.COMPRESSED_RG11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===Zl||n===Jl||n===Kl||n===jl||n===Ql||n===tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ql)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$l)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ql)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ec||n===nc||n===ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ec)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sc||n===rc||n===Oo||n===oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var My=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xn({vertexShader:My,fragmentShader:Sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new Xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Iu=class extends Ei{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Pu,g={},y=e.getContextAttributes(),T=null,v=null,E=[],M=[],_=new ot,S=null,P=null,A=new dn;A.viewport=new Oe;let F=new dn;F.viewport=new Oe;let k=[A,F],U=new vl,z=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let bt=E[$];return bt===void 0&&(bt=new mr,E[$]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function($){let bt=E[$];return bt===void 0&&(bt=new mr,E[$]=bt),bt.getGripSpace()},this.getHand=function($){let bt=E[$];return bt===void 0&&(bt=new mr,E[$]=bt),bt.getHandSpace()};function C($){let bt=M.indexOf($.inputSource);if(bt===-1)return;let It=E[bt];It!==void 0&&(It.update($.inputSource,$.frame,c||o),It.dispatchEvent({type:$.type,data:$.inputSource}))}function N(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",q);for(let $=0;$<E.length;$++){let bt=M[$];bt!==null&&(M[$]=null,E[$].disconnect(bt))}z=null,I=null,m.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(T),f=null,u=null,d=null,s=null,v=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",N),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Gt=null,Mt=null;y.depth&&(Mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=y.stencil?Ii:Ti,Gt=y.stencil?ks:di);let Vt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Vn(u.textureWidth,u.textureHeight,{format:pi,type:kn,depthTexture:new Xi(u.textureWidth,u.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let It={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Vn(f.framebufferWidth,f.framebufferHeight,{format:pi,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q($){for(let bt=0;bt<$.removed.length;bt++){let It=$.removed[bt],Gt=M.indexOf(It);Gt>=0&&(M[Gt]=null,E[Gt].disconnect(It))}for(let bt=0;bt<$.added.length;bt++){let It=$.added[bt],Gt=M.indexOf(It);if(Gt===-1){for(let Vt=0;Vt<E.length;Vt++)if(Vt>=M.length){M.push(It),Gt=Vt;break}else if(M[Vt]===null){M[Vt]=It,Gt=Vt;break}if(Gt===-1)break}let Mt=E[Gt];Mt&&Mt.connect(It)}}function W($,bt){bt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(bt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let bt=$.near,It=$.far;m.texture!==null&&(m.depthNear>0&&(bt=m.depthNear),m.depthFar>0&&(It=m.depthFar)),U.near=F.near=A.near=bt,U.far=F.far=A.far=It,(z!==U.near||I!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),z=U.near,I=U.far),U.layers.mask=$.layers.mask|6,A.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;let Gt=$.parent,Mt=U.cameras;W(U,Gt);for(let Vt=0;Vt<Mt.length;Vt++)W(Mt[Vt],Gt);U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),tt($,U,Gt)};function tt($,bt,It){It===null?$.matrix.copy(bt.matrixWorld):($.matrix.copy(It.matrixWorld),$.matrix.invert(),$.matrix.multiply(bt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(bt.projectionMatrix),$.projectionMatrixInverse.copy(bt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=$a*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function($){return g[$]};let ft=null;function Rt($,bt){if(h=bt.getViewerPose(c||o),p=bt,h!==null){let It=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Gt=!1;It.length!==U.cameras.length&&(U.cameras.length=0,Gt=!0);for(let Xt=0;Xt<It.length;Xt++){let ue=It[Xt],be=null;if(f!==null)be=f.getViewport(ue);else{let ut=d.getViewSubImage(u,ue);be=ut.viewport,Xt===0&&(t.setRenderTargetTextures(v,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(v))}let Q=k[Xt];Q===void 0&&(Q=new dn,Q.layers.enable(Xt),Q.viewport=new Oe,k[Xt]=Q),Q.matrix.fromArray(ue.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(ue.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(be.x,be.y,be.width,be.height),Xt===0&&(U.matrix.copy(Q.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Gt===!0&&U.cameras.push(Q)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Xt=d.getDepthInformation(It[0]);Xt&&Xt.isValid&&Xt.texture&&m.init(Xt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Xt=0;Xt<It.length;Xt++){let ue=It[Xt].camera;if(ue){let be=g[ue];be||(be=new co,g[ue]=be);let Q=d.getCameraImage(ue);be.sourceTexture=Q}}}}for(let It=0;It<E.length;It++){let Gt=M[It],Mt=E[It];Gt!==null&&Mt!==void 0&&Mt.update(Gt,bt,c||o)}ft&&ft($,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),p=null}let ie=new lp;ie.setAnimationLoop(Rt),this.setAnimationLoop=function($){ft=$},this.dispose=function(){}}},wy=new Re,_p=new ne;_p.set(-1,0,0,0,1,0,0,0,1);function Ty(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,du(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,T,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===_n&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===_n&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),T=y.envMap,v=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(wy.makeRotationFromEuler(v)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(_p),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===_n&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ey(i,t,e,n){let s={},r={};function o(y,T){let v=T.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,T){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",m));let E=T.program;n.updateUBOMapping(y,E);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let T=i.createBuffer(),v=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],v=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let M=0,_=v.length;M<_;M++){let S=v[M];if(Array.isArray(S))for(let P=0,A=S.length;P<A;P++)h(S[P],M,P,E);else h(S,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,T,v,E){if(u(y,T,v,E)===!0){let M=y.__offset,_=y.value;if(Array.isArray(_)){let S=0;for(let P=0;P<_.length;P++){let A=_[P],F=x(A,!0);d(A,y.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function d(y,T,v){typeof y=="number"||typeof y=="boolean"?T[v]=y:y.isMatrix3?(T[v]=y.elements[0],T[v+1]=y.elements[1],T[v+2]=y.elements[2],T[v+3]=0,T[v+4]=y.elements[3],T[v+5]=y.elements[4],T[v+6]=y.elements[5],T[v+7]=0,T[v+8]=y.elements[6],T[v+9]=y.elements[7],T[v+10]=y.elements[8],T[v+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-v),v):y.toArray(T,v)}function u(y,T,v,E){let M=y.value,_=T+"_"+v;if(Array.isArray(M)){E[_]===void 0&&(E[_]=[]);let S=E[_],P=!1;for(let A=0;A<M.length;A++)f(M[A],S,A)===!0&&(P=!0);return P}return f(M,E,_)}function f(y,T,v){if(T[v]===void 0)return typeof y=="number"||typeof y=="boolean"?T[v]=y:ArrayBuffer.isView(y)?T[v]=y.slice():T[v]=y.clone(),!0;{let E=T[v];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return T[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function p(y){let T=y.uniforms,v=0,E=16;for(let _=0,S=T.length;_<S;_++){let P=Array.isArray(T[_])?T[_]:[T[_]];for(let A=0,F=P.length;A<F;A++){let k=P[A],U=Array.isArray(k.value)?k.value:[k.value],z=Array.isArray(T[_])||Array.isArray(k.value),I=v;for(let N=0,q=U.length;N<q;N++){let W=U[N],tt=x(W,z),ft=v%E,Rt=ft%tt.boundary,ie=ft+Rt;v+=Rt,ie!==0&&E-ie<tt.storage&&(v+=E-ie),N===0&&(I=v),v+=tt.storage}let C=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new C((v-I)/Float32Array.BYTES_PER_ELEMENT),k.__offset=I}}let M=v%E;return M>0&&(v+=E-M),y.__size=v,y.__cache={},this}function x(y,T){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let T=y.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var Ay=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function Ry(){return Li===null&&(Li=new so(Ay,16,16,_s,fi),Li.name="DFG_LUT",Li.minFilter=Ln,Li.magFilter=Ln,Li.wrapS=Zn,Li.wrapT=Zn,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var pc=class{constructor(t={}){let{canvas:e=Pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=kn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([Pl,Cl,Rl]),g=new Set([kn,di,Tr,ks,Tl,El]),y=new Uint32Array(4),T=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,_=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,F=!1,k=null,U=null,z=null,I=null;this._outputColorSpace=on;let C=0,N=0,q=null,W=-1,tt=null,ft=new Oe,Rt=new Oe,ie=null,$=new xt(0),bt=0,It=e.width,Gt=e.height,Mt=1,Vt=null,He=null,Xt=new Oe(0,0,It,Gt),ue=new Oe(0,0,It,Gt),be=!1,Q=new ls,ut=new ja,lt=!1,Ct=!1,_t=new Re,se=new D,zt=new Oe,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Te(){return q===null?Mt:1}let B=n;function tn(w,O){return e.getContext(w,O)}let pe,Ue,ct,Je,qt,te,R,b,H,it,j,ht,pt,Z,J,dt,Lt,L,Y,st,at,yt,wt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),B===null){let O="webgl2";if(B=tn(O,w),B===null)throw tn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(w){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),$t("WebGLRenderer: "+w.message),w}function Zt(){pe=new k_(B),pe.init(),at=new by(B,pe),Ue=new R_(B,pe,t,at),ct=new yy(B,pe),Ue.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),U=B.createFramebuffer(),z=B.createFramebuffer(),I=B.createFramebuffer(),Je=new G_(B),qt=new ry,te=new vy(B,pe,ct,qt,Ue,at,Je),R=new B_(A),b=new Hm(B),yt=new E_(B,b),H=new z_(B,b,Je,yt),it=new W_(B,H,b,yt,Je),L=new V_(B,Ue,te),J=new C_(qt),j=new sy(A,R,pe,Ue,yt,J),ht=new Ty(A,qt),pt=new ay,Z=new fy(pe),Lt=new T_(A,R,ct,it,p,l),dt=new _y(A,it,Ue),wt=new Ey(B,Je,Ue,ct),Y=new A_(B,pe,Je),st=new H_(B,pe,Je),Je.programs=j.programs,A.capabilities=Ue,A.extensions=pe,A.properties=qt,A.renderLists=pt,A.shadowMap=dt,A.state=ct,A.info=Je}x!==kn&&(P=new q_(x,e.width,e.height,a,s,r));let rt=new Iu(A,B);this.xr=rt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=pe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=pe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(w){w===void 0||w===Mt||(Mt=w,this.setSize(It,Gt,!1))},this.getSize=function(w){return w.set(It,Gt)},this.setSize=function(w,O,X=!0){if(rt.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}It=w,Gt=O,e.width=Math.floor(w*Mt),e.height=Math.floor(O*Mt),X===!0&&(e.style.width=w+"px",e.style.height=O+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(It*Mt,Gt*Mt).floor()},this.setDrawingBufferSize=function(w,O,X){It=w,Gt=O,Mt=X,e.width=Math.floor(w*X),e.height=Math.floor(O*X),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(x===kn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ft)},this.getViewport=function(w){return w.copy(Xt)},this.setViewport=function(w,O,X,G){w.isVector4?Xt.set(w.x,w.y,w.z,w.w):Xt.set(w,O,X,G),ct.viewport(ft.copy(Xt).multiplyScalar(Te()).round())},this.getScissor=function(w){return w.copy(ue)},this.setScissor=function(w,O,X,G){w.isVector4?ue.set(w.x,w.y,w.z,w.w):ue.set(w,O,X,G),ct.scissor(Rt.copy(ue).multiplyScalar(Te()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(w){ct.setScissorTest(be=w)},this.setOpaqueSort=function(w){Vt=w},this.setTransparentSort=function(w){He=w},this.getClearColor=function(w){return w.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,X=!0){let G=0;if(w){let V=!1;if(q!==null){let mt=q.texture.format;V=m.has(mt)}if(V){let mt=q.texture.type,Dt=g.has(mt),gt=Lt.getClearColor(),Et=Lt.getClearAlpha(),Ht=gt.r,Qt=gt.g,_e=gt.b;Dt?(y[0]=Ht,y[1]=Qt,y[2]=_e,y[3]=Et,B.clearBufferuiv(B.COLOR,0,y)):(T[0]=Ht,T[1]=Qt,T[2]=_e,T[3]=Et,B.clearBufferiv(B.COLOR,0,T))}else G|=B.COLOR_BUFFER_BIT}O&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),k=w},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),P!==null&&P.dispose(),Lt.dispose(),pt.dispose(),Z.dispose(),te.dispose(),qt.dispose(),R.dispose(),it.dispose(),H.dispose(),yt.dispose(),wt.dispose(),j.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",sd),rt.removeEventListener("sessionend",rd),Ts.stop()};function ae(w){w.preventDefault(),cu("WebGLRenderer: Context Lost."),F=!0}function Bt(){cu("WebGLRenderer: Context Restored."),F=!1;let w=Je.autoReset,O=dt.enabled,X=dt.autoUpdate,G=dt.needsUpdate,V=dt.type;Zt(),Je.autoReset=w,dt.enabled=O,dt.autoUpdate=X,dt.needsUpdate=G,dt.type=V}function Tt(w){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ce(w){let O=w.target;O.removeEventListener("dispose",ce),en(O)}function en(w){si(w),qt.remove(w)}function si(w){let O=qt.get(w).programs;O!==void 0&&(O.forEach(function(X){j.releaseProgram(X)}),(w.isShaderMaterial||w.isNodeMaterial)&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,X,G,V,mt){O===null&&(O=fe);let Dt=V.isMesh&&V.matrixWorld.determinantAffine()<0,gt=y0(w,O,X,G,V);ct.setMaterial(G,Dt);let Et=X.index,Ht=1;if(G.wireframe===!0){if(Et=H.getWireframeAttribute(X),Et===void 0)return;Ht=2}let Qt=X.drawRange,_e=X.attributes.position,Ft=Qt.start*Ht,me=(Qt.start+Qt.count)*Ht;mt!==null&&(Ft=Math.max(Ft,mt.start*Ht),me=Math.min(me,(mt.start+mt.count)*Ht)),Et!==null?(Ft=Math.max(Ft,0),me=Math.min(me,Et.count)):_e!=null&&(Ft=Math.max(Ft,0),me=Math.min(me,_e.count));let Ke=me-Ft;if(Ke<0||Ke===1/0)return;yt.setup(V,G,gt,X,Et);let ke,Fe=Y;if(Et!==null&&(ke=b.get(Et),Fe=st,Fe.setIndex(ke)),V.isMesh)G.wireframe===!0?(ct.setLineWidth(G.wireframeLinewidth*Te()),Fe.setMode(B.LINES)):Fe.setMode(B.TRIANGLES);else if(V.isLine){let Mn=G.linewidth;Mn===void 0&&(Mn=1),ct.setLineWidth(Mn*Te()),V.isLineSegments?Fe.setMode(B.LINES):V.isLineLoop?Fe.setMode(B.LINE_LOOP):Fe.setMode(B.LINE_STRIP)}else V.isPoints?Fe.setMode(B.POINTS):V.isSprite&&Fe.setMode(B.TRIANGLES);if(V.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))Fe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Mn=V._multiDrawStarts,Nt=V._multiDrawCounts,In=V._multiDrawCount,Ae=Et?b.get(Et).bytesPerElement:1,Es=qt.get(G).currentProgram.getUniforms();for(let Sn=0;Sn<In;Sn++)Es.setValue(B,"_gl_DrawID",Sn),Fe.render(Mn[Sn]/Ae,Nt[Sn])}else if(V.isInstancedMesh)Fe.renderInstances(Ft,Ke,V.count);else if(X.isInstancedBufferGeometry){let Mn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Nt=Math.min(X.instanceCount,Mn);Fe.renderInstances(Ft,Ke,Nt)}else Fe.render(Ft,Ke)};function id(w,O,X,G){k!==null&&w.isNodeMaterial&&k.setObject(G,w),lt===!0&&J.setState(w,X,!1),w.transparent===!0&&w.side===Yn&&w.forceSinglePass===!1?(w.side=_n,w.needsUpdate=!0,kr(w,O,G),w.side=ms,w.needsUpdate=!0,kr(w,O,G),w.side=Yn):kr(w,O,G)}this.compile=function(w,O,X=null){X===null&&(X=w),k!==null&&k.renderStart(w,O,X),M=Z.get(X),M.init(O),S.push(M),X.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),w!==X&&w.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),M.setupLights(),k!==null&&k.updateLights(M.state.lightsArray),Ct=this.localClippingEnabled,lt=J.init(this.clippingPlanes,Ct),lt===!0&&J.setGlobalState(this.clippingPlanes,O),k!==null&&dt.render(M.state.shadowsArray,X,O);let G=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let mt=V.material;if(mt)if(Array.isArray(mt))for(let Dt=0;Dt<mt.length;Dt++){let gt=mt[Dt];id(gt,X,O,V),G.add(gt)}else id(mt,X,O,V),G.add(mt)}),M=S.pop(),k!==null&&k.renderEnd(),G},this.compileAsync=function(w,O,X=null){let G=this.compile(w,O,X);return new Promise(V=>{function mt(){if(G.forEach(function(Dt){let Et=qt.get(Dt).currentProgram;(Et===void 0||Et.isReady())&&G.delete(Dt)}),G.size===0){V(w);return}setTimeout(mt,10)}pe.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Qc=null;function x0(w){Qc&&Qc(w)}function sd(){Ts.stop()}function rd(){Ts.start()}let Ts=new lp;Ts.setAnimationLoop(x0),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(w){Qc=w,rt.setAnimationLoop(w),w===null?Ts.stop():Ts.start()},rt.addEventListener("sessionstart",sd),rt.addEventListener("sessionend",rd),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;k!==null&&k.renderStart(w,O);let X=rt.enabled===!0&&rt.isPresenting===!0,G=P!==null&&(q===null||X)&&P.begin(A,q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(O),O=rt.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,O,q),M=Z.get(w,S.length),M.init(O),M.state.textureUnits=te.getTextureUnits(),S.push(M),_t.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ut.setFromArrayCamera(O):Q.setFromProjectionMatrix(_t,Jn,O.reversedDepth),Ct=this.localClippingEnabled,lt=J.init(this.clippingPlanes,Ct),E=pt.get(w,_.length),E.init(),_.push(E),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Dt=A.xr.getDepthSensingMesh();Dt!==null&&th(Dt,O,-1/0,A.sortObjects)}th(w,O,0,A.sortObjects),E.finish(),k!==null&&k.updateLights(M.state.lightsArray),A.sortObjects===!0&&E.sort(Vt,He),xe=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,xe&&Lt.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),lt===!0&&J.beginShadows();let V=M.state.shadowsArray;if(dt.render(V,w,O),lt===!0&&J.endShadows(),(G&&P.hasRenderPass())===!1){let Dt=E.opaque,gt=E.transmissive;if(M.setupLights(),O.isArrayCamera){let Et=O.cameras;if(gt.length>0)for(let Ht=0,Qt=Et.length;Ht<Qt;Ht++){let _e=Et[Ht];ad(Dt,gt,w,_e)}xe&&Lt.render(w);for(let Ht=0,Qt=Et.length;Ht<Qt;Ht++){let _e=Et[Ht];od(E,w,_e,_e.viewport)}}else gt.length>0&&ad(Dt,gt,w,O),xe&&Lt.render(w),od(E,w,O)}q!==null&&N===0&&(te.updateMultisampleRenderTarget(q),te.updateRenderTargetMipmap(q)),G&&P.end(A),w.isScene===!0&&w.onAfterRender(A,w,O),yt.resetDefaultState(),W=-1,tt=null,S.pop(),S.length>0?(M=S[S.length-1],te.setTextureUnits(M.state.textureUnits),lt===!0&&J.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,k!==null&&k.renderEnd()};function th(w,O,X,G){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let Dt=O.isArrayCamera?ut:Q;if(!w.frustumCulled||w.intersectsFrustum(Dt)){G&&zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(_t);let gt=it.update(w),Et=w.material;Et.visible&&E.push(w,gt,Et,X,zt.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Dt=O.isArrayCamera?ut:Q;if(!w.frustumCulled||w.intersectsFrustum(Dt)){let gt=it.update(w),Et=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),zt.copy(w.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),zt.copy(gt.boundingSphere.center)),zt.applyMatrix4(w.matrixWorld).applyMatrix4(_t)),Array.isArray(Et)){let Ht=gt.groups;for(let Qt=0,_e=Ht.length;Qt<_e;Qt++){let Ft=Ht[Qt],me=Et[Ft.materialIndex];me&&me.visible&&E.push(w,gt,me,X,zt.z,Ft,O)}}else Et.visible&&E.push(w,gt,Et,X,zt.z,null,O)}}}let mt=w.children;for(let Dt=0,gt=mt.length;Dt<gt;Dt++)th(mt[Dt],O,X,G)}function od(w,O,X,G){let{opaque:V,transmissive:mt,transparent:Dt}=w;M.setupLightsView(X),lt===!0&&J.setGlobalState(A.clippingPlanes,X),G&&ct.viewport(ft.copy(G)),V.length>0&&ra(V,O,X),mt.length>0&&ra(mt,O,X),Dt.length>0&&ra(Dt,O,X),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function ad(w,O,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[G.id]===void 0){let Ft=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[G.id]=new Vn(1,1,{generateMipmaps:!0,type:Ft?fi:kn,minFilter:Zi,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let mt=M.state.transmissionRenderTarget[G.id],Dt=G.viewport||ft;mt.setSize(Dt.z*A.transmissionResolutionScale,Dt.w*A.transmissionResolutionScale);let gt=A.getRenderTarget(),Et=A.getActiveCubeFace(),Ht=A.getActiveMipmapLevel();A.setRenderTarget(mt),A.getClearColor($),bt=A.getClearAlpha(),bt<1&&A.setClearColor(16777215,.5),A.clear(),xe&&Lt.render(X);let Qt=A.toneMapping;A.toneMapping=Qn;let _e=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),M.setupLightsView(G),lt===!0&&J.setGlobalState(A.clippingPlanes,G),ra(w,X,G),te.updateMultisampleRenderTarget(mt),te.updateRenderTargetMipmap(mt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let me=0,Ke=O.length;me<Ke;me++){let ke=O[me],{object:Fe,geometry:Mn,material:Nt,group:In}=ke;if(Nt.side===Yn&&Fe.layers.test(G.layers)){let Ae=Nt.side;Nt.side=_n,Nt.needsUpdate=!0,ld(Fe,X,G,Mn,Nt,In),Nt.side=Ae,Nt.needsUpdate=!0,Ft=!0}}Ft===!0&&(te.updateMultisampleRenderTarget(mt),te.updateRenderTargetMipmap(mt))}A.setRenderTarget(gt,Et,Ht),A.setClearColor($,bt),_e!==void 0&&(G.viewport=_e),A.toneMapping=Qt}function ra(w,O,X){let G=O.isScene===!0?O.overrideMaterial:null;for(let V=0,mt=w.length;V<mt;V++){let Dt=w[V],{object:gt,geometry:Et,group:Ht}=Dt,Qt=Dt.material;Qt.allowOverride===!0&&G!==null&&(Qt=G),gt.layers.test(X.layers)&&ld(gt,O,X,Et,Qt,Ht)}}function ld(w,O,X,G,V,mt){k!==null&&V.isNodeMaterial&&k.setObject(w,V),w.onBeforeRender(A,O,X,G,V,mt),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(A,O,X,G,w,mt),V.transparent===!0&&V.side===Yn&&V.forceSinglePass===!1?(V.side=_n,V.needsUpdate=!0,A.renderBufferDirect(X,O,G,V,w,mt),V.side=ms,V.needsUpdate=!0,A.renderBufferDirect(X,O,G,V,w,mt),V.side=Yn):A.renderBufferDirect(X,O,G,V,w,mt),w.onAfterRender(A,O,X,G,V,mt)}function cd(w){let O=0;for(let X of w)X.texture!==null&&O++;return O}function kr(w,O,X){O.isScene!==!0&&(O=fe);let G=qt.get(w),V=M.state.lights,mt=M.state.shadowsArray,Dt=V.state.version,gt=j.getParameters(w,V.state,mt,O,X,M.state.lightProbeGridArray),Et=j.getProgramCacheKey(gt),Ht=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,G.fog=O.fog;let Qt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=R.get(w.envMap||G.environment,Qt),G.envMapRotation=G.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Ht===void 0&&(w.addEventListener("dispose",ce),Ht=new Map,G.programs=Ht,G.programVariants=new Map);let _e=Ht.get(Et);if(_e!==void 0){if(G.currentProgram===_e&&G.lightsStateVersion===Dt)return ud(w,gt),_e}else gt.uniforms=j.getUniforms(w),k!==null&&w.isNodeMaterial&&k.build(w,X,gt),w.onBeforeCompile(gt,A),_e=j.acquireProgram(gt,Et),Ht.set(Et,_e),G.uniforms=gt.uniforms;let Ft=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ft.clippingPlanes=J.uniform),ud(w,gt),G.needsLights=b0(w),G.lightsStateVersion=Dt,G.needsLights&&(Ft.ambientLightColor.value=V.state.ambient,Ft.sunLights.value=V.state.sun,Ft.sunLightShadows.value=V.state.sunShadow,Ft.directionalLights.value=V.state.directional,Ft.directionalLightShadows.value=V.state.directionalShadow,Ft.spotLights.value=V.state.spot,Ft.spotLightShadows.value=V.state.spotShadow,Ft.rectAreaLights.value=V.state.rectArea,Ft.ltc_1.value=V.state.rectAreaLTC1,Ft.ltc_2.value=V.state.rectAreaLTC2,Ft.pointLights.value=V.state.point,Ft.pointLightShadows.value=V.state.pointShadow,Ft.hemisphereLights.value=V.state.hemi,Ft.sunShadowMatrix.value=V.state.sunShadowMatrix,Ft.sunShadowCascade.value=V.state.sunShadowCascade,Ft.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ft.spotLightMatrix.value=V.state.spotLightMatrix,Ft.spotLightMap.value=V.state.spotLightMap,Ft.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=cd(M.state.lightProbeGridArray),G.currentProgram=_e,G.uniformsList=null,_e}function _0(w,O,X,G,V){let mt=qt.get(w),Dt=mt.currentProgram.id+","+G+","+V,gt=mt.programVariants.get(Dt);return gt===void 0?(gt=kr(w,O,X),mt.programVariants.set(Dt,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=G,mt.toneMapping=V),gt}function hd(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Ar.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function ud(w,O){let X=qt.get(w);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function y0(w,O,X,G,V){O.isScene!==!0&&(O=fe),te.resetTextureUnits();let mt=O.fog,Dt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?O.environment:null,gt=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ye.workingColorSpace,Et=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ht=R.get(G.envMap||Dt,Et),Qt=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,_e=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ft=!!X.morphAttributes.position,me=!!X.morphAttributes.normal,Ke=!!X.morphAttributes.color,ke=Qn;G.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ke=A.toneMapping);let Fe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Mn=Fe!==void 0?Fe.length:0,Nt=qt.get(G),In=M.state.lights;if(lt===!0&&(Ct===!0||w!==tt)){let Ge=w===tt&&G.id===W;J.setState(G,w,Ge)}let Ae=!1,Es=!1;G.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==In.state.version||V.isBatchedMesh&&Nt.batching===!1||!V.isBatchedMesh&&Nt.batching===!0||V.isBatchedMesh&&Nt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Nt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Nt.instancing===!1||!V.isInstancedMesh&&Nt.instancing===!0||V.isSkinnedMesh&&Nt.skinning===!1||!V.isSkinnedMesh&&Nt.skinning===!0||V.isInstancedMesh&&Nt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Nt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Nt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Nt.instancingMorph===!1&&V.morphTexture!==null||Nt.envMap!==Ht||G.fog===!0&&Nt.fog!==mt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==J.numPlanes||Nt.numIntersection!==J.numIntersection)||Nt.vertexAlphas!==Qt||Nt.vertexTangents!==_e||Nt.morphTargets!==Ft||Nt.morphNormals!==me||Nt.morphColors!==Ke||Nt.morphTargetsCount!==Mn||Nt.numLightProbeGrids!==cd(M.state.lightProbeGridArray)?Ae=!0:(Nt.outputColorSpace!==gt||Nt.toneMapping!==ke)&&(Es=!0):(Ae=!0,Nt.__version=G.version);let Sn=Nt.currentProgram;(Ae===!0||Es===!0)&&(Sn=Es===!0?_0(G,O,V,gt,ke):kr(G,O,V),k&&G.isNodeMaterial&&k.onUpdateProgram(G,Sn,Nt));let oa=!1,es=!1,As=!1,we=Sn.getUniforms(),un=Nt.uniforms;if(ct.useProgram(Sn.program)&&(oa=!0,es=!0,As=!0),G.id!==W&&(W=G.id,es=!0),oa||tt!==w){ct.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),we.setValue(B,"projectionMatrix",w.projectionMatrix),we.setValue(B,"viewMatrix",w.matrixWorldInverse);let rn=we.map.cameraPosition;rn!==void 0&&rn.setValue(B,se.setFromMatrixPosition(w.matrixWorld)),Ue.logarithmicDepthBuffer&&we.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&we.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),tt!==w&&(tt=w,es=!0,As=!0)}if(Nt.needsLights&&(In.state.sunShadowMap.length>0&&we.setValue(B,"sunShadowMap",In.state.sunShadowMap,te),In.state.directionalShadowMap.length>0&&we.setValue(B,"directionalShadowMap",In.state.directionalShadowMap,te),In.state.spotShadowMap.length>0&&we.setValue(B,"spotShadowMap",In.state.spotShadowMap,te),In.state.pointShadowMap.length>0&&we.setValue(B,"pointShadowMap",In.state.pointShadowMap,te)),V.isSkinnedMesh){we.setOptional(B,V,"bindMatrix"),we.setOptional(B,V,"bindMatrixInverse");let Ge=V.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),we.setValue(B,"boneTexture",Ge.boneTexture,te))}V.isBatchedMesh&&(we.setOptional(B,V,"batchingTexture"),we.setValue(B,"batchingTexture",V._matricesTexture,te),we.setOptional(B,V,"batchingIdTexture"),we.setValue(B,"batchingIdTexture",V._indirectTexture,te),we.setOptional(B,V,"batchingColorTexture"),V._colorsTexture!==null&&we.setValue(B,"batchingColorTexture",V._colorsTexture,te));let ri=X.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&L.update(V,X,Sn),(es||Nt.receiveShadow!==V.receiveShadow)&&(Nt.receiveShadow=V.receiveShadow,we.setValue(B,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&O.environment!==null&&(un.envMapIntensity.value=O.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=Ry()),es){if(we.setValue(B,"toneMappingExposure",A.toneMappingExposure),Nt.needsLights&&v0(un,As),mt&&G.fog===!0&&ht.refreshFogUniforms(un,mt),ht.refreshMaterialUniforms(un,G,Mt,Gt,M.state.transmissionRenderTarget[w.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Ge=v,rn=0;for(let bi of M.state.lightProbeGridArray)bi.texture!==null&&(Ge.textures[rn]=bi.texture,Ge.min[rn]=bi.boundingBox.min,Ge.max[rn]=bi.boundingBox.max,Ge.resolution[rn]=bi.resolution,Ge.intensity[rn]=bi.intensity,rn++);for(let bi in Ge)Ge[bi].length=rn;un.probesSH.value=Ge.textures,un.probesMin.value=Ge.min,un.probesMax.value=Ge.max,un.probesResolution.value=Ge.resolution,un.probesIntensity.value=Ge.intensity}Ar.upload(B,hd(Nt),un,te)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ar.upload(B,hd(Nt),un,te),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&we.setValue(B,"center",V.center),we.setValue(B,"modelViewMatrix",V.modelViewMatrix),we.setValue(B,"normalMatrix",V.normalMatrix),we.setValue(B,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let Ge=G.uniformsGroups;for(let rn=0,bi=Ge.length;rn<bi;rn++){let fd=Ge[rn];wt.update(fd,Sn),wt.bind(fd,Sn)}}return Sn}function v0(w,O){w.ambientLightColor.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function b0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(w,O,X){let G=qt.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),qt.get(w.texture).__webglTexture=O,qt.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let X=qt.get(w);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,X=0){q=w,C=O,N=X;let G=null,V=!1,mt=!1;if(w){let gt=qt.get(w);if(gt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(B.FRAMEBUFFER,gt.__webglFramebuffer),ft.copy(w.viewport),Rt.copy(w.scissor),ie=w.scissorTest,ct.viewport(ft),ct.scissor(Rt),ct.setScissorTest(ie),W=-1;return}else if(gt.__webglFramebuffer===void 0)te.setupRenderTarget(w);else if(gt.__hasExternalTextures)te.rebindTextures(w,qt.get(w.texture).__webglTexture,qt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Qt=w.depthTexture;if(gt.__boundDepthTexture!==Qt){if(Qt!==null&&qt.has(Qt)&&(w.width!==Qt.image.width||w.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(w)}}let Et=w.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(mt=!0);let Ht=qt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ht[O])?G=Ht[O][X]:G=Ht[O],V=!0):w.samples>0&&te.useMultisampledRTT(w)===!1?G=qt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ht)?G=Ht[X]:G=Ht,ft.copy(w.viewport),Rt.copy(w.scissor),ie=w.scissorTest}else ft.copy(Xt).multiplyScalar(Mt).round(),Rt.copy(ue).multiplyScalar(Mt).round(),ie=be;if(X!==0&&(G=U),ct.bindFramebuffer(B.FRAMEBUFFER,G)&&ct.drawBuffers(w,G),ct.viewport(ft),ct.scissor(Rt),ct.setScissorTest(ie),V){let gt=qt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,gt.__webglTexture,X)}else if(mt){let gt=O;for(let Et=0;Et<w.textures.length;Et++){let Ht=qt.get(w.textures[Et]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Et,Ht.__webglTexture,X,gt)}}else if(w!==null&&X!==0){let gt=qt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gt.__webglTexture,X)}W=-1};function dd(w){let O=qt.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=Ue.textureFormatReadable(w.format),O.__typeReadable=Ue.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,X,G,V,mt,Dt,gt=0){if(!(w&&w.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=qt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Dt!==void 0&&(Et=Et[Dt]),Array.isArray(Et)&&(Et=Et[0]),Et){let Ht=ct.getBoundFramebuffer(B.READ_FRAMEBUFFER);ct.bindFramebuffer(B.READ_FRAMEBUFFER,Et);try{let Qt=w.textures[gt],_e=Qt.format,Ft=Qt.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+gt);let me=dd(Qt);if(me.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-G&&X>=0&&X<=w.height-V&&B.readPixels(O,X,G,V,at.convert(_e),at.convert(Ft),mt)}finally{ct.bindFramebuffer(B.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(w,O,X,G,V,mt,Dt,gt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=qt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Dt!==void 0&&(Et=Et[Dt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(O>=0&&O<=w.width-G&&X>=0&&X<=w.height-V){let Ht=ct.getBoundFramebuffer(B.READ_FRAMEBUFFER);ct.bindFramebuffer(B.READ_FRAMEBUFFER,Et);let Qt=w.textures[gt],_e=Qt.format,Ft=Qt.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+gt);let me=dd(Qt);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ke),B.bufferData(B.PIXEL_PACK_BUFFER,mt.byteLength,B.STREAM_READ),B.readPixels(O,X,G,V,at.convert(_e),at.convert(Ft),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(B.READ_FRAMEBUFFER,Ht);let ke=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Lf(B,ke,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ke),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,mt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ke),B.deleteSync(ke),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,X=0){let G=Math.pow(2,-X),V=Math.floor(w.image.width*G),mt=Math.floor(w.image.height*G),Dt=O!==null?O.x:0,gt=O!==null?O.y:0;te.setTexture2D(w,0),ct.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,X,0,0,Dt,gt,V,mt),ct.unbindTexture()},this.copyTextureToTexture=function(w,O,X=null,G=null,V=0,mt=0){let Dt,gt,Et,Ht,Qt,_e,Ft,me,Ke,ke=w.isCompressedTexture?w.mipmaps[mt]:w.image;if(X!==null)Dt=X.max.x-X.min.x,gt=X.max.y-X.min.y,Et=X.isBox3?X.max.z-X.min.z:1,Ht=X.min.x,Qt=X.min.y,_e=X.isBox3?X.min.z:0;else{let we=Math.pow(2,-V);Dt=Math.floor(w.width*we),gt=Math.floor(w.height*we),w.isDataArrayTexture?Et=ke.depth:w.isData3DTexture?Et=Math.floor(ke.depth*we):Et=1,Ht=0,Qt=0,_e=0}G!==null?(Ft=G.x,me=G.y,Ke=G.z):(Ft=0,me=0,Ke=0);let Fe=at.convert(O.format),Mn=at.convert(O.type),Nt;O.isData3DTexture?(te.setTexture3D(O,0),Nt=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(te.setTexture2DArray(O,0),Nt=B.TEXTURE_2D_ARRAY):(te.setTexture2D(O,0),Nt=B.TEXTURE_2D),ct.activeTexture(B.TEXTURE0),ct.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),ct.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ct.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let In=ct.getParameter(B.UNPACK_ROW_LENGTH),Ae=ct.getParameter(B.UNPACK_IMAGE_HEIGHT),Es=ct.getParameter(B.UNPACK_SKIP_PIXELS),Sn=ct.getParameter(B.UNPACK_SKIP_ROWS),oa=ct.getParameter(B.UNPACK_SKIP_IMAGES);ct.pixelStorei(B.UNPACK_ROW_LENGTH,ke.width),ct.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ke.height),ct.pixelStorei(B.UNPACK_SKIP_PIXELS,Ht),ct.pixelStorei(B.UNPACK_SKIP_ROWS,Qt),ct.pixelStorei(B.UNPACK_SKIP_IMAGES,_e);let es=w.isDataArrayTexture||w.isData3DTexture,As=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let we=qt.get(w),un=qt.get(O),ri=qt.get(we.__renderTarget),Ge=qt.get(un.__renderTarget);ct.bindFramebuffer(B.READ_FRAMEBUFFER,ri.__webglFramebuffer),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let rn=0;rn<Et;rn++)es&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qt.get(w).__webglTexture,V,_e+rn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qt.get(O).__webglTexture,mt,Ke+rn)),B.blitFramebuffer(Ht,Qt,Ht+Dt,Qt+gt,Ft,me,Ft+Dt,me+gt,B.DEPTH_BUFFER_BIT,B.NEAREST);ct.bindFramebuffer(B.READ_FRAMEBUFFER,null),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||qt.has(w)){let we=qt.get(w),un=qt.get(O);ct.bindFramebuffer(B.READ_FRAMEBUFFER,z),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,I);for(let ri=0;ri<Et;ri++)es?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,we.__webglTexture,V,_e+ri):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,we.__webglTexture,V),As?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,un.__webglTexture,mt,Ke+ri):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,un.__webglTexture,mt),V!==0?B.blitFramebuffer(Ht,Qt,Ht+Dt,Qt+gt,Ft,me,Ft+Dt,me+gt,B.COLOR_BUFFER_BIT,B.NEAREST):As?B.copyTexSubImage3D(Nt,mt,Ft,me,Ke+ri,Ht,Qt,Dt,gt):B.copyTexSubImage2D(Nt,mt,Ft,me,Ht,Qt,Dt,gt);ct.bindFramebuffer(B.READ_FRAMEBUFFER,null),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else As?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Nt,mt,Ft,me,Ke,Dt,gt,Et,Fe,Mn,ke.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Nt,mt,Ft,me,Ke,ke.width,ke.height,Et,Fe,ke.data):B.texSubImage3D(Nt,mt,Ft,me,Ke,Dt,gt,Et,Fe,Mn,ke):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,mt,Ft,me,Dt,gt,Fe,Mn,ke.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,mt,Ft,me,ke.width,ke.height,Fe,ke.data):B.texSubImage2D(B.TEXTURE_2D,mt,Ft,me,Dt,gt,Fe,Mn,ke);ct.pixelStorei(B.UNPACK_ROW_LENGTH,In),ct.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ae),ct.pixelStorei(B.UNPACK_SKIP_PIXELS,Es),ct.pixelStorei(B.UNPACK_SKIP_ROWS,Sn),ct.pixelStorei(B.UNPACK_SKIP_IMAGES,oa),mt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Nt),ct.unbindTexture()},this.initRenderTarget=function(w){qt.get(w).__webglFramebuffer===void 0&&te.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?te.setTextureCube(w,0):w.isData3DTexture?te.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?te.setTexture2DArray(w,0):te.setTexture2D(w,0),ct.unbindTexture()},this.resetState=function(){C=0,N=0,q=null,ct.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};function xc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ne;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=yp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][u]);let p=yp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function yp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Nn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new gn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);a.setComponent(u+d,p,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Cy=new Float64Array(1),DS=new Int32Array(Cy.buffer);var Go=new D;function ti(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Go.copy(t),Go[n]=0,Go.normalize();let c=.5*o/(o+a),h=1-Go.angleTo(i)/l;return Math.sign(Go[e])===1?h*c:a/(o+a)+c+c*(1-h)}var _c=class i extends Ci{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,h=new D(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,x=new D,m=.5/o;for(let g=0,y=0;g<d.length;g+=3,y+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=h.x*Math.sign(l.x)+c.x*r,d[g+1]=h.y*Math.sign(l.y)+c.y*r,d[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[y+0]=ti(x,c,"z","y",r,n),f[y+1]=1-ti(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[y+0]=1-ti(x,c,"z","y",r,n),f[y+1]=1-ti(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[y+0]=1-ti(x,c,"x","z",r,t),f[y+1]=ti(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[y+0]=1-ti(x,c,"x","z",r,t),f[y+1]=1-ti(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[y+0]=1-ti(x,c,"x","y",r,t),f[y+1]=1-ti(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[y+0]=ti(x,c,"x","y",r,t),f[y+1]=1-ti(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var et=Math.PI,Ut=Math.PI*2,Ce=(i,t,e)=>i<t?t:i>e?e:i,ge=(i,t,e)=>i+(t-i)*e,Qe=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),kt=(i,t,e)=>{let n=Ce((e-i)/(t-i),0,1);return n*n*(3-2*n)};var Ep=i=>1-Math.pow(1-i,3);function Un(i){let t=i>>>0,e=function(){t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.range=(n,s)=>n+(s-n)*e(),e.int=(n,s)=>Math.floor(n+(s-n+1)*e()),e.pick=n=>n[Math.floor(e()*n.length)],e.chance=n=>e()<n,e.sign=()=>e()<.5?-1:1,e}function yc(i,t){let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function fn(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return ge(ge(yc(e,n),yc(e+1,n),o),ge(yc(e,n+1),yc(e+1,n+1),o),a)*2-1}function Du(i,t,e){return(fn(i+e*.71,t-e*.37)+fn(t+19.3,e+i*.53))*.5}var nt=(i,t,e,n=1,s=1,r=1)=>new Ci(i,t,e,n,s,r),ys=(i,t,e,n=.08,s=2)=>new _c(i,t,e,s,n),De=(i,t=14,e=10)=>new ui(i,t,e),Ot=(i,t,e,n=10,s=1,r=!1)=>new qi(i,t,e,n,s,r),An=(i,t,e=10)=>new Yi(i,t,e),bc=(i,t=1)=>new Mo(i,t),$e=(i,t,e=8,n=18,s=Ut)=>new Us(i,t,e,n,s),Vo=(i,t,e=5,n=10)=>new ho(i,t,e,n),Ap=(i,t,e=1,n=1)=>new Xn(i,t,e,n);function Pt(i,t,e,n=1,s=1,r=22,o=14){let a=[],l=[],c=(f,p)=>Math.sign(f)*Math.pow(Math.abs(f),p);a.push(0,t,0);for(let f=1;f<o;f++){let p=et/2-f/o*et,x=Math.cos(p),m=Math.sin(p);for(let g=0;g<r;g++){let y=g/r*Ut;a.push(i*c(x,n)*c(Math.cos(y),s),t*c(m,n),e*c(x,n)*c(Math.sin(y),s))}}a.push(0,-t,0);let h=1+(o-1)*r,d=(f,p)=>1+(f-1)*r+p%r;for(let f=0;f<r;f++)l.push(0,d(1,f+1),d(1,f));for(let f=1;f<o-1;f++)for(let p=0;p<r;p++){let x=d(f,p),m=d(f,p+1),g=d(f+1,p),y=d(f+1,p+1);l.push(x,m,g,m,y,g)}for(let f=0;f<r;f++)l.push(h,d(o-1,f),d(o-1,f+1));let u=new Ne;return u.setAttribute("position",new ee(a,3)),u.setIndex(l),u.computeVertexNormals(),u}var Gs=new D,vp=new D,cn=new xt,Pr=new xt,bp=new Re,vc=new Kn,Mp=new jn,Sp=new D,wp=new D;function yn(i,t=0,e=0,n=0,s=0,r=0,o=0,a=1,l=a,c=a){return Mp.set(s,r,o,"YXZ"),vc.setFromEuler(Mp),wp.set(t,e,n),Sp.set(a,l,c),bp.compose(wp,vc,Sp),i.applyMatrix4(bp),i}function ve(i,t){let e=i.attributes.position;for(let n=0;n<e.count;n++)Gs.fromBufferAttribute(e,n),t(Gs,n),e.setXYZ(n,Gs.x,Gs.y,Gs.z);return e.needsUpdate=!0,i.computeVertexNormals(),i}function vs(i){let t=i.index?i.toNonIndexed():i;return t.computeVertexNormals(),t}function Nu(i){let t=i.attributes.color;return t||(t=new ee(new Float32Array(i.attributes.position.count*3),3),i.setAttribute("color",t)),t}function Rn(i,t){let e=Nu(i);cn.set(t);for(let n=0;n<e.count;n++)e.setXYZ(n,cn.r,cn.g,cn.b);return i}function Ze(i,t,e,n=1){let s=Nu(i),r=i.attributes.position;i.computeBoundingBox();let o=i.boundingBox.min.y,a=i.boundingBox.max.y,l=Math.max(1e-5,a-o);cn.set(t),Pr.set(e);for(let c=0;c<s.count;c++){let h=Math.pow(Ce((r.getY(c)-o)/l,0,1),n);s.setXYZ(c,ge(cn.r,Pr.r,h),ge(cn.g,Pr.g,h),ge(cn.b,Pr.b,h))}return i}function Yt(i,t){let e=Nu(i),n=i.attributes.position,s=i.attributes.normal;for(let r=0;r<e.count;r++){Gs.fromBufferAttribute(n,r),s&&vp.fromBufferAttribute(s,r);let o=t(Gs,vp,r);o&&o.isColor?cn.copy(o):cn.set(o),e.setXYZ(r,cn.r,cn.g,cn.b)}return i}function Rp(i,t,e){return cn.set(i),Pr.set(t),cn.lerp(Pr,e),cn.getHex()}function Be(i,t){return cn.set(i),cn.multiplyScalar(t),cn.getHex()}function bs(i){let t=[];for(let n of i)if(n){n.attributes.color||Rn(n,16777215),n.attributes.normal||n.computeVertexNormals();for(let s of Object.keys(n.attributes))s!=="position"&&s!=="normal"&&s!=="color"&&n.deleteAttribute(s);if(!n.index){let s=n.attributes.position.count,r=new Array(s);for(let o=0;o<s;o++)r[o]=o;n.setIndex(r)}n.morphAttributes={},t.push(n)}if(!t.length)return null;let e=xc(t,!1);for(let n of t)n.dispose();return e.computeBoundingSphere(),e.computeBoundingBox(),e}var At=class{constructor(){this.list=[]}add(t,e,n,s,r,o,a,l,c,h,d){return e!=null&&Rn(t,e),n!==void 0&&yn(t,n,s,r,o,a,l,c,h,d),this.list.push(t),t}put(t,e=0,n=0,s=0,r=0,o=0,a=0,l=1,c=l,h=l){return yn(t,e,n,s,r,o,a,l,c,h),this.list.push(t),t}stamp(t,e=0,n=0,s=0,r=0,o=1,a=o){let l=t.clone();return yn(l,e,n,s,0,r,0,o,a,o),this.list.push(l),l}get empty(){return this.list.length===0}done(){let t=bs(this.list);return this.list=[],t}},Tp=new D,Lu=new D,Py=new D(0,1,0);function je(i,t,e,n,s,r,o,a=o,l=6){Tp.set(i,t,e),Lu.set(n,s,r).sub(Tp);let c=Lu.length(),h=new qi(a,o,c,l,1);return h.translate(0,c/2,0),vc.setFromUnitVectors(Py,Lu.normalize()),h.applyQuaternion(vc),h.translate(i,t,e),h}function Mc(i,t,e=12,n=8){let s=new vr(i.map(r=>new D(r[0],r[1],r[2])));return new wo(s,e,t,n,!1)}function Ji(i=1,t=.45,e=.25){let n=new br;for(let r=0;r<10;r++){let o=r/10*Ut+et/2,a=r%2?t:i;r===0?n.moveTo(Math.cos(o)*a,Math.sin(o)*a):n.lineTo(Math.cos(o)*a,Math.sin(o)*a)}n.closePath();let s=new bo(n,{depth:e,bevelEnabled:!0,bevelThickness:e*.3,bevelSize:i*.06,bevelSegments:2,curveSegments:4});return s.translate(0,0,-e/2),s}var Ni={value:new ot(0,0)},qo={value:0},Iy=`#include <project_vertex>
{ float bz = mvPosition.z; mvPosition.x += uBend.x * bz * bz; mvPosition.y -= uBend.y * bz * bz; gl_Position = projectionMatrix * mvPosition; }`;function ei(i,t="",e=null){return i.onBeforeCompile=n=>{n.uniforms.uBend=Ni,n.vertexShader=`uniform vec2 uBend;
`+n.vertexShader.replace("#include <project_vertex>",Iy),e&&e(n)},i.customProgramCacheKey=()=>"bend:"+t,i}var Cp={value:new xt(16773590)};function Sc(i){return t=>{t.uniforms.uRim=Cp,t.fragmentShader=`uniform vec3 uRim;
`+t.fragmentShader.replace("#include <opaque_fragment>",`{ float rimF = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 3.2);
         outgoingLight += uRim * rimF * ${i.toFixed(2)} * (0.35 + 0.65 * clamp(normal.y * 0.5 + 0.6, 0.0, 1.0)); }
       #include <opaque_fragment>`)}}var oe={};function Ly(){oe.lit=ei(new cs({vertexColors:!0}),"lit"),oe.lit2=ei(new cs({vertexColors:!0,side:Yn}),"lit2"),oe.glow=ei(new as({vertexColors:!0}),"glow"),oe.char=ei(new Pi({vertexColors:!0,roughness:.82,metalness:0}),"char",Sc(.2)),oe.charShiny=ei(new Pi({vertexColors:!0,roughness:.22,metalness:0}),"shiny",Sc(.12)),oe.gold=ei(new Pi({vertexColors:!0,roughness:.3,metalness:0,emissive:8008448,emissiveIntensity:.55}),"gold",Sc(.6)),oe.bubble=ei(new Pi({color:10479871,roughness:.1,metalness:0,transparent:!0,opacity:.28,depthWrite:!1,emissive:2789328,emissiveIntensity:.5}),"bubble",Sc(1.6)),oe.shadowBlob=ei(new as({color:0,transparent:!0,opacity:.28,depthWrite:!1,map:Dy()}),"blob")}function Dy(){let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.6,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);let n=new Wi(i);return n.colorSpace=mi,n}function Xo(i){let t=e=>new xt(e);return{top:t(i.top),hor:t(i.hor),fog:t(i.fog),sun:t(i.sun),sunGlow:t(i.sunGlow),hemiSky:t(i.hemiSky),hemiGround:t(i.hemiGround),mount:t(i.mount),cloud:t(i.cloud),rim:t(i.rim),sunI:i.sunI,hemiI:i.hemiI,fogNear:i.fogNear,fogFar:i.fogFar,stars:i.stars||0,shadow:i.shadow,glowI:i.glowI||.3}}var Ws={jungle:Xo({top:3117032,hor:12577535,fog:12905714,sun:16774104,sunGlow:16773296,hemiSky:14677247,hemiGround:8367706,mount:5216890,cloud:16777215,rim:16773590,sunI:3,hemiI:1.25,fogNear:46,fogFar:150,shadow:.62}),temple:Xo({top:4161488,hor:16767392,fog:16767400,sun:16767392,sunGlow:16760944,hemiSky:16771528,hemiGround:11897429,mount:12159322,cloud:16773336,rim:16769192,sunI:2.7,hemiI:1.55,fogNear:42,fogFar:145,shadow:.66}),village:Xo({top:5918648,hor:16755128,fog:16758708,sun:16760992,sunGlow:16747120,hemiSky:16765152,hemiGround:10119800,mount:9067160,cloud:16767184,rim:16763096,sunI:2.3,hemiI:1.6,fogNear:42,fogFar:140,shadow:.6}),bamboo:Xo({top:462126,hor:2375806,fog:1847654,sun:10470655,sunGlow:13624063,hemiSky:7311328,hemiGround:1981e3,mount:1188944,cloud:3428492,rim:10473727,sunI:1.55,hemiI:1.5,fogNear:34,fogFar:125,stars:1,shadow:.5,glowI:.5})},We=Xo({top:0,hor:0,fog:0,sun:0,sunGlow:0,hemiSky:0,hemiGround:0,mount:0,cloud:0,rim:0,sunI:1,hemiI:1,fogNear:40,fogFar:140,shadow:.6}),Ny=["top","hor","fog","sun","sunGlow","hemiSky","hemiGround","mount","cloud","rim"],Uy=["sunI","hemiI","fogNear","fogFar","stars","shadow","glowI"],re={},Fu=new D(-.52,.78,.42).normalize(),wc=new D(2,0,-17);function Pp(i){let t=new pc({canvas:i,antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1});t.outputColorSpace=on,t.toneMapping=Qn,t.shadowMap.enabled=!0,t.shadowMap.type=Fs,t.setClearColor(8965358,1);let e=new os;e.fog=new eo(16777215,40,140);let n=new dn(60,1,.3,700);e.add(n);let s=new fs(16777215,8956518,1);e.add(s);let r=new ps(16777215,2);r.castShadow=!0;let o=2048;r.shadow.mapSize.set(o,o);let a=r.shadow.camera;return a.left=-24,a.right=24,a.top=30,a.bottom=-30,a.near=1,a.far=110,r.shadow.bias=-6e-4,r.shadow.normalBias=.035,r.position.copy(wc).addScaledVector(Fu,55),r.target.position.copy(wc),e.add(r,r.target),Ly(),Object.assign(re,{renderer:t,scene:e,camera:n,hemi:s,sun:r,quality:1,maxPixels:34e5,w:1,h:1}),re.sky=Fy(),e.add(re.sky.group),Tc(Ws.jungle,Ws.jungle,0),re}var Vs=new D,Ir=new D,Uu=new D,Wo=new D;function Ip(i){let t=re.sun,e=t.shadow.camera;Wo.copy(wc).addScaledVector(Fu,55),Uu.copy(Fu).negate(),Vs.crossVectors(Uu,new D(0,1,0)).normalize(),Ir.crossVectors(Vs,Uu).normalize();let n=(e.right-e.left)/t.shadow.mapSize.x,s=(e.top-e.bottom)/t.shadow.mapSize.y,r=Wo.x,o=Wo.y,a=Wo.z-i,l=r*Vs.x+o*Vs.y+a*Vs.z,c=r*Ir.x+o*Ir.y+a*Ir.z,h=Math.round(l/n)*n-l,d=Math.round(c/s)*s-c;t.position.copy(Wo).addScaledVector(Vs,h).addScaledVector(Ir,d),t.target.position.copy(wc).addScaledVector(Vs,h).addScaledVector(Ir,d),t.target.updateMatrixWorld()}function Tc(i,t,e){for(let l of Ny)We[l].copy(i[l]).lerp(t[l],e);for(let l of Uy)We[l]=ge(i[l],t[l],e);let{scene:n,hemi:s,sun:r,sky:o}=re;n.fog.color.copy(We.fog),n.fog.near=We.fogNear,n.fog.far=We.fogFar,re.renderer.setClearColor(We.fog,1),s.color.copy(We.hemiSky),s.groundColor.copy(We.hemiGround),s.intensity=We.hemiI,r.color.copy(We.sun),r.intensity=We.sunI,r.shadow.intensity=We.shadow,Cp.value.copy(We.rim);let a=o.dome.material.uniforms;a.uTop.value.copy(We.top),a.uHor.value.copy(We.hor),a.uBot.value.copy(We.fog),a.uSunCol.value.copy(We.sunGlow),a.uStars.value=We.stars,a.uGlow.value=We.glowI;for(let l of o.mounts)l.material.uniforms.uFog.value.copy(We.fog),l.material.uniforms.uCol.value.copy(We.mount).lerp(We.fog,l.userData.fade);o.cloudMat.color.copy(We.cloud),re.env=We}function Fy(){let i=new Me,t=new le(new ui(500,32,20),new xn({side:_n,depthWrite:!1,depthTest:!1,fog:!1,uniforms:{uTop:{value:new xt},uHor:{value:new xt},uBot:{value:new xt},uSunDir:{value:new D(-.35,.36,-.86).normalize()},uSunCol:{value:new xt},uStars:{value:0},uGlow:{value:.3},uTime:qo},vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform vec3 uTop, uHor, uBot, uSunDir, uSunCol; uniform float uStars, uTime, uGlow; varying vec3 vDir;
      float hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      void main(){
        vec3 d = normalize(vDir);
        float h = d.y + 0.06;
        vec3 col = mix(uHor, uTop, pow(clamp(h, 0.0, 1.0), 0.5));
        col = mix(col, uBot, clamp(-h * 9.0, 0.0, 1.0));
        float sd = max(dot(d, uSunDir), 0.0);
        float disc = smoothstep(0.9982, 0.9990, sd);
        col += uSunCol * (disc * (1.0 - uStars * 0.15) + pow(sd, 28.0) * uGlow + pow(sd, 5.0) * uGlow * 0.35);
        if (uStars > 0.01) {
          vec3 g = floor(d * 140.0);
          float s = hash(g);
          float tw = 0.6 + 0.4 * sin(uTime * 2.0 + s * 90.0);
          vec3 f = fract(d * 140.0) - 0.5;
          float star = step(0.9925, s) * smoothstep(0.42, 0.05, length(f)) * tw;
          col += vec3(0.9, 0.95, 1.0) * star * uStars * clamp(h * 3.0, 0.0, 1.0);
        }
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`}));t.renderOrder=-1e3,t.frustumCulled=!1,i.add(t);let e=[],n=(u,f,p,x,m,g)=>{let T=[],v=[];for(let S=0;S<=160;S++){let P=S/160*Ut,A=Math.cos(P)*u,F=Math.sin(P)*u,k=fn(Math.cos(P)*3.1+x,Math.sin(P)*3.1)*.6+fn(Math.cos(P)*9+x,Math.sin(P)*9+5)*.3+fn(Math.cos(P)*22,Math.sin(P)*22+x)*.1,U=f+p*(.5+.5*k);T.push(A,-120,F,A,U,F),v.push(0,1)}let E=[];for(let S=0;S<160;S++){let P=S*2;E.push(P,P+1,P+2,P+1,P+3,P+2)}let M=new Ne;M.setAttribute("position",new ee(T,3)),M.setIndex(E);let _=new le(M,new xn({side:Yn,depthWrite:!1,depthTest:!1,fog:!1,uniforms:{uCol:{value:new xt},uFog:{value:new xt}},vertexShader:"varying float vY; void main(){ vY = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uCol, uFog; varying float vY; void main(){ float t = smoothstep(-34.0, 30.0, vY); gl_FragColor = vec4(mix(uFog, uCol, t), 1.0);
        #include <colorspace_fragment>
      }`}));_.renderOrder=g,_.frustumCulled=!1,_.userData.fade=m,i.add(_),e.push(_)};n(430,16,62,3.3,.62,-990),n(360,-4,46,11.7,.34,-980);let s=new as({color:16777215,fog:!1,depthWrite:!1,depthTest:!1}),r=new Me,o=7,a=()=>(o=o*16807%2147483647,o/2147483647),l=[],c=new sn,h=new sn;for(let u=0;u<16;u++){let f=a()*Ut,p=.16+a()*.32,x=330,m=Math.cos(f)*Math.cos(p)*x,g=Math.sin(p)*x,y=Math.sin(f)*Math.cos(p)*x,T=12+a()*16,v=4+Math.floor(a()*3);h.position.set(m,g,y),h.lookAt(0,g,0),h.updateMatrix();for(let E=0;E<v;E++){let M=T*(.6+a()*.6)*(1-Math.abs(E-(v-1)/2)/v*.8);c.position.set((E-v/2)*T*.75+a()*4,a()*T*.25,a()*6),c.scale.set(M*1.25,M*.62,M),c.updateMatrix();let _=new ui(1,12,8);_.deleteAttribute("uv"),_.deleteAttribute("normal"),_.applyMatrix4(c.matrix),_.applyMatrix4(h.matrix),l.push(_)}}let d=new le(xc(l,!1),s);return d.renderOrder=-970,d.frustumCulled=!1,r.add(d),i.add(r),{group:i,dome:t,mounts:e,clouds:r,cloudMat:s}}function Lp(i,t,e){re.w=i,re.h=t;let n=Math.sqrt(re.maxPixels/Math.max(1,i*t)),s=Ce(Math.min(e,2,n)*re.quality,.6,2);re.renderer.setPixelRatio(s),re.renderer.setSize(i,t,!1),re.camera.aspect=i/t,re.camera.updateProjectionMatrix()}function Dp(){let{sky:i,camera:t}=re;i.group.position.set(t.position.x,0,t.position.z),i.clouds.rotation.y+=8e-5,re.renderer.render(re.scene,t)}var Kt=1024,Fp=[.1944*Kt,.5*Kt,.8056*Kt],Np=[.3472*Kt,.6528*Kt];function Ec(i,t,e,n,s,r){i.roundRect?i.roundRect(t,e,n,s,r):i.rect(t,e,n,s)}function Ac(){let i=document.createElement("canvas");return i.width=i.height=Kt,[i,i.getContext("2d")]}function Ki(i,t,e,n){n(t),t-e<0&&n(t+Kt),t+e>Kt&&n(t-Kt)}function Fn(i,t,e,n,s,r,o){i.save(),i.translate(t,e),i.rotate(r),i.beginPath(),i.ellipse(0,0,n,s,0,0,Ut),i.fillStyle=o,i.fill(),i.restore()}function Ou(i,t,e,n,s,r,o){for(let a=0;a<e;a++){i.globalAlpha=o*(.4+t()*.6);let l=t()*Kt,c=t()*Kt,h=t.range(s,r);Ki(l,c,h,d=>Fn(i,l,d,h,h*t.range(.6,1),t()*3,t.pick(n)))}i.globalAlpha=1}function Up(i,t,e,n,s){let r=i.createLinearGradient(t-e,0,t+e,0);r.addColorStop(0,n+"00"),r.addColorStop(.5,n+s),r.addColorStop(1,n+"00"),i.fillStyle=r,i.fillRect(t-e,0,e*2,Kt)}function Oy(){let[i,t]=Ac(),e=Un(11);t.fillStyle="#c99a5e",t.fillRect(0,0,Kt,Kt),Ou(t,e,2600,["#b98a50","#d6ab70","#c08f55","#dfb97f"],3,14,.35);for(let n of Fp)Up(t,n,150,"#e9c98f","70");for(let n of Np)Up(t,n,34,"#8f6a3c","66");for(let n of Np)for(let s=0;s<46;s++){let r=n+e.range(-16,16),o=e()*Kt,a=e.range(5,12),l=e.pick(["#a39b8e","#8d8478","#b8b0a2","#7c7469"]);Ki(r,o,a+3,c=>{Fn(t,r+2,c+3,a,a*.8,0,"rgba(70,45,20,0.35)"),Fn(t,r,c,a,a*.8,e()*3,l),Fn(t,r-a*.25,c-a*.25,a*.4,a*.3,0,"rgba(255,255,255,0.25)")})}for(let n=0;n<70;n++){let s=e()*Kt,r=e()*Kt,o=e.range(3,8);Ki(s,r,o+3,a=>{Fn(t,s+1.5,a+2,o,o*.8,0,"rgba(70,45,20,0.3)"),Fn(t,s,a,o,o*.8,0,e.pick(["#a8a094","#958c80","#bcb4a8"]))})}for(let n=0;n<26;n++){let s=e()*Kt,r=e()*Kt,o=e()*Ut;Ki(s,r,16,a=>{Fn(t,s+2,a+2,13,5.5,o,"rgba(60,40,15,0.25)"),Fn(t,s,a,13,5.5,o,e.pick(["#7fae3f","#96c24a","#c9a13a","#6f9c36"]))})}for(let n of[0,1])for(let s=0;s<150;s++){let r=e()*Kt,o=e()*e()*58,a=n?Kt-o:o,l=e.range(9,22);Ki(a,r,l,c=>Fn(t,a,c,l,l*e.range(.7,1.2),0,e.pick(["#5fae3c","#6dbb45","#4f9a33","#7cc652"])))}return i}function By(){let[i,t]=Ac(),e=Un(23);t.fillStyle="#6f6657",t.fillRect(0,0,Kt,Kt);let n=46,s=(Kt-n*2)/3,r=4,o=Kt/r;for(let a=0;a<3;a++)for(let l=0;l<r;l++){let c=n+a*s,h=l*o+(a===1?o/2:0),d=e.pick(["#c9bca2","#bfb298","#d2c6ad","#b8ab92","#c4b79c"]),u=f=>{t.fillStyle=d,t.beginPath(),Ec(t,c+5,f+5,s-10,o-10,10),t.fill(),t.fillStyle="rgba(255,255,255,0.22)",t.beginPath(),Ec(t,c+5,f+5,s-10,9,6),t.fill(),t.fillStyle="rgba(60,45,25,0.22)",t.beginPath(),Ec(t,c+5,f+o-5-10,s-10,10,6),t.fill()};if(u(h),h+o>Kt&&u(h-Kt),e()<.3){let f=c+s/2,p=(h+o/2)%Kt;t.strokeStyle="rgba(95,75,45,0.5)",t.lineWidth=5,t.lineCap="round",t.beginPath(),t.arc(f,p,38,0,Ut),t.stroke(),t.beginPath(),t.arc(f,p,16,0,Ut),t.stroke();for(let x=0;x<8;x++){let m=x/8*Ut;t.beginPath(),t.moveTo(f+Math.cos(m)*48,p+Math.sin(m)*48),t.lineTo(f+Math.cos(m)*62,p+Math.sin(m)*62),t.stroke()}}}Ou(t,e,1500,["#a89b82","#ddd2ba","#b3a68c"],2,9,.3),t.strokeStyle="rgba(70,55,35,0.5)",t.lineWidth=2.5,t.lineCap="round";for(let a=0;a<14;a++){let l=e.range(n,Kt-n),c=e()*Kt;t.beginPath(),t.moveTo(l,c);for(let h=0;h<5;h++)l+=e.range(-26,26),c+=e.range(8,30),t.lineTo(l,c);t.stroke()}for(let a of[0,1]){let l=a?Kt-n:0;t.fillStyle="#a2947a",t.fillRect(l,0,n,Kt),t.fillStyle="rgba(255,255,255,0.18)",t.fillRect(a?l:n-6,0,6,Kt),t.strokeStyle="rgba(80,62,38,0.55)",t.lineWidth=5,t.beginPath();for(let c=0;c<=Kt;c+=32)t.lineTo(l+(c/32%2?10:n-10),c);t.stroke()}for(let a=0;a<240;a++){let l=e.int(0,3),c=n+l*s+e.range(-8,8),h=e()*Kt,d=e.range(4,11);t.globalAlpha=.8,Ki(c,h,d,u=>Fn(t,c,u,d,d,0,e.pick(["#6f9f3f","#85b34c","#5b8a36"])))}return t.globalAlpha=1,i}function ky(){let[i,t]=Ac(),e=Un(37);t.fillStyle="#5a3a22",t.fillRect(0,0,Kt,Kt);let n=46,s=(Kt-n*2)/3,r=16,o=Kt/r;for(let a=0;a<r;a++)for(let l=0;l<3;l++){let c=n+l*s,h=a*o,d=e.pick(["#c58d52","#b98048","#cf9a5e","#b0763f","#c2884d"]);t.fillStyle=d,t.beginPath(),Ec(t,c+3,h+2.5,s-6,o-5,5),t.fill(),t.fillStyle="rgba(255,240,210,0.2)",t.fillRect(c+6,h+3,s-12,5),t.fillStyle="rgba(50,25,8,0.2)",t.fillRect(c+6,h+o-8,s-12,5),t.strokeStyle="rgba(90,50,20,0.28)",t.lineWidth=1.6;for(let u=0;u<4;u++){let f=h+12+e()*(o-24),p=c+10+e()*60;t.beginPath(),t.moveTo(p,f),t.bezierCurveTo(p+60,f+e.range(-4,4),p+140,f+e.range(-4,4),p+e.range(160,s-80),f),t.stroke()}if(e()<.35){let u=c+e.range(40,s-40),f=h+o/2;t.fillStyle="rgba(80,42,15,0.4)",t.beginPath(),t.ellipse(u,f,11,6,0,0,Ut),t.fill()}for(let u of[c+14,c+s-14])t.fillStyle="#4a2c14",t.beginPath(),t.arc(u,h+o/2,3.6,0,Ut),t.fill(),t.fillStyle="rgba(255,255,255,0.35)",t.beginPath(),t.arc(u-1,h+o/2-1,1.3,0,Ut),t.fill()}for(let a of[0,1]){let l=a?Kt-n:0;t.fillStyle="#7a4a26",t.fillRect(l,0,n,Kt),t.fillStyle="rgba(255,230,190,0.2)",t.fillRect(l+5,0,7,Kt),t.fillStyle="rgba(30,12,2,0.3)",t.fillRect(l+n-9,0,9,Kt);for(let c=o;c<Kt;c+=o*4)t.fillStyle="#3d2412",t.beginPath(),t.arc(l+n/2,c,7,0,Ut),t.fill()}return i}function zy(){let[i,t]=Ac(),e=Un(51);t.fillStyle="#5f6f86",t.fillRect(0,0,Kt,Kt),Ou(t,e,3600,["#6f8098","#56657c","#7d8ea6","#4f5e74","#8696ad"],3,9,.6);for(let n=0;n<3;n++)for(let r=0;r<4;r++){let o=Fp[n]+e.range(-14,14),a=(r+(n===1?.5:0))/4*Kt+e.range(-12,12),l=e.range(112,132),c=e.range(92,110),h=e.range(-.2,.2),d=e.pick(["#aab6c8","#9eabbf","#b6c1d2","#a3afc2"]);Ki(o,a,140,u=>{Fn(t,o+5,u+8,l,c,h,"rgba(20,28,48,0.45)"),Fn(t,o,u,l,c,h,d),Fn(t,o-10,u-12,l*.8,c*.75,h,"rgba(255,255,255,0.12)")});for(let u=0;u<14;u++){let f=e()*Ut,p=o+Math.cos(f)*l*.98,x=a+Math.sin(f)*c*.98,m=e.range(7,16);t.globalAlpha=.9,Ki(p,x,m,g=>Fn(t,p,g,m,m*.8,0,e.pick(["#4f8f5a","#5fa066","#437c50"]))),t.globalAlpha=1}}for(let n of[0,1])for(let s=0;s<130;s++){let r=e()*Kt,o=e()*e()*52,a=n?Kt-o:o,l=e.range(9,20);Ki(a,r,l,c=>Fn(t,a,c,l,l,0,e.pick(["#3f7a52","#4d8a5e","#356b47"])))}return i}function Op(i){let t=Math.min(8,i.capabilities.getMaxAnisotropy()),e={},n={jungle:Oy,temple:By,village:ky,bamboo:zy};for(let s of Object.keys(n)){let r=new Wi(n[s]());r.colorSpace=on,r.wrapS=Zn,r.wrapT=ur,r.anisotropy=t,r.generateMipmaps=!0,r.minFilter=Zi,e[s]=r}return e}var Ss=[{id:"classic",name:"Classic",price:0,fur:12220989,back:9986093,belly:15121026,muzzle:9394996,nose:3810068,paw:5058331,ear:8079920,blush:16094850},{id:"honey",name:"Honey",price:300,fur:15316304,back:13604148,belly:16507812,muzzle:12945974,nose:5911830,paw:8014878,ear:11037228,blush:16752527},{id:"cocoa",name:"Cocoa",price:300,fur:7029286,back:5189401,belly:10843724,muzzle:4860952,nose:2036234,paw:2890254,ear:3941396,blush:15043192},{id:"snow",name:"Snowball",price:600,fur:16052198,back:14472648,belly:16777215,muzzle:14932427,nose:15243936,paw:13221808,ear:15775414,blush:16755124},{id:"berry",name:"Strawberry",price:800,fur:16093102,back:14904211,belly:16765919,muzzle:14643093,nose:9187149,paw:10896746,ear:13129856,blush:16740239},{id:"blue",name:"Blueberry",price:800,fur:6265832,back:4159692,belly:12573951,muzzle:4882383,nose:2046576,paw:2838420,ear:3827380,blush:16752576},{id:"mint",name:"Minty",price:800,fur:7657128,back:5224842,belly:13891555,muzzle:5618060,nose:2056008,paw:3112288,ear:4168312,blush:16752816},{id:"night",name:"Midnight",price:1500,fur:3880280,back:2696255,belly:6972304,muzzle:2959430,nose:1052188,paw:1709872,ear:9398992,blush:12946175},{id:"rainbow",name:"Rainbow",price:4e3,fur:16743088,back:16757575,belly:16774088,muzzle:16752568,nose:8007514,paw:9064400,ear:7000319,blush:16740255,rainbow:!0}],Lr=[{id:"none",name:"No Hat",price:0},{id:"yuzu",name:"Yuzu",price:0},{id:"leaf",name:"Lucky Leaf",price:150},{id:"flower",name:"Flower Crown",price:300},{id:"straw",name:"Straw Hat",price:400},{id:"party",name:"Party Hat",price:500},{id:"shades",name:"Cool Shades",price:700},{id:"prop",name:"Whirly Cap",price:900},{id:"cowboy",name:"Cowboy Hat",price:1200},{id:"phones",name:"Headphones",price:1500},{id:"tophat",name:"Top Hat",price:2e3},{id:"wizard",name:"Wizard Hat",price:3e3},{id:"crown",name:"Gold Crown",price:6e3}],Bu=new xt,Bp=new xt,ku=new xt,On=(i,t,e)=>ku.copy(Bu.set(i)).lerp(Bp.set(t),e);function Ms(i,t,e={}){let n=e.belly===void 0?1:e.belly,s=e.back===void 0?1:e.back;return Yt(i,(r,o)=>{let a;t.rainbow?(Bu.setHSL((r.z*.55+r.y*.25+10)%1,.85,.63),a=Bu.getHex()):a=t.fur,e.muzzle&&r.z<e.muzzle&&(a=On(a,t.muzzle,kt(e.muzzle,e.muzzle-.16,r.z)*.85).getHex());let l=kt(-.1,-.8,o.y)*n,c=kt(.45,.98,o.y)*s*.7;return On(a,t.belly,l),ku.lerp(Bp.set(t.back),c),ku})}function kp(i){let t=new At,e=null,n=oe.char;if(i==="yuzu"){let o=Pt(.135,.115,.135,1,1,18,12);Yt(o,(a,l)=>On(16758815,16769101,kt(-.1,.11,a.y))),t.put(o,0,.1,0),t.add(Ot(.014,.02,.05,6),4946466,0,.225,0),t.add(Pt(.085,.012,.04,1,1,10,6),5616179,.07,.225,.01,0,.4,.35),t.add(Pt(.05,.008,.03,1,1,8,5),7326271,-.04,.23,-.02,0,-.6,-.3),n=oe.charShiny}else if(i==="leaf"){let o=Pt(.21,.014,.12,1,1,14,6);ve(o,a=>{a.y+=a.x*a.x*1.1+Math.abs(a.z)*.12,a.z*=1-Math.max(0,a.x)*2.2}),Yt(o,a=>On(4171322,9429066,kt(.1,0,Math.abs(a.z)))),t.put(o,.05,.1,0,0,.5,.15),t.add(je(0,0,0,-.1,.12,.05,.016,.012),4030252)}else if(i==="flower"){let o=[16740259,16765503,16777215,11566079,16747069,7328767,16740259,16765503];t.add($e(.215,.022,6,22),5216822,0,.035,0,et/2,0,0,1,1,1);for(let a=0;a<8;a++){let l=a/8*Ut,c=Math.cos(l)*.215,h=Math.sin(l)*.215*.92;for(let d=0;d<5;d++){let u=d/5*Ut;t.add(Pt(.036,.022,.036,1,1,8,5),o[a],c+Math.cos(u)*.036,.075,h+Math.sin(u)*.036)}t.add(De(.026,8,6),a%3===1?16747069:16770140,c,.095,h),t.add(Pt(.045,.008,.022,1,1,6,4),7128644,c*1.16,.04,h*1.16,0,-l,.3)}}else if(i==="straw"){let o=Ot(.4,.42,.028,26,1);ve(o,l=>{let c=Math.hypot(l.x,l.z);l.y+=-c*c*.22+Math.sin(Math.atan2(l.z,l.x)*3)*.012*c*3}),Yt(o,l=>On(15254391,16244379,(Math.sin(Math.hypot(l.x,l.z)*90)*.5+.5)*.6)),t.put(o,0,.085,0);let a=Ot(.165,.2,.17,20,2);Yt(a,l=>On(14859116,16244379,kt(-.08,.09,l.y))),t.put(a,0,.16,0),t.add(Pt(.165,.035,.165,1,1,16,6),15980174,0,.245,0),t.add(Ot(.199,.204,.055,20,1,!0),15026253,0,.115,0),t.add(Pt(.05,.03,.02,1,1,8,5),15026253,.06,.115,.2,0,.2,.5),t.add(Pt(.05,.03,.02,1,1,8,5),13055293,-.04,.115,.205,0,-.2,-.5)}else if(i==="party"){let a=An(.15,.36,20).toNonIndexed();a.computeVertexNormals(),Yt(a,l=>Math.floor((l.y+.18)/.36*5+Math.atan2(l.z,l.x)/Ut*2+10)%2?16732043:3524336),t.put(a,0,.2,0),t.add(De(.05,10,8),16770140,0,.4,0),t.add($e(.15,.022,6,20),16770140,0,.03,0,et/2,0,0)}else if(i==="shades"){t.add(ys(.5,.032,.036,.012,1),1776420,0,0,-.262);for(let o of[-1,1])t.add(Ot(.112,.112,.03,18),1315868,o*.275,-.1,-.276,-et/2,-o*.66,0),t.add(Ot(.085,.085,.034,18),3824895,o*.277,-.1,-.279,-et/2,-o*.66,0),t.add(De(.02,6,4),12572927,o*.262,-.065,-.3),t.add(ys(.026,.03,.3,.01,1),1776420,o*.31,-.07,-.08);n=oe.charShiny}else if(i==="prop"){let a=new ui(.2,20,8,0,Ut,0,et*.5).toNonIndexed();a.computeVertexNormals();let l=[16730955,16765503,4164863,4180587];Yt(a,(h,d,u)=>{let f=Math.floor(u/3)*3,p=a.attributes.position,x=(p.getX(f)+p.getX(f+1)+p.getX(f+2))/3,m=(p.getZ(f)+p.getZ(f+1)+p.getZ(f+2))/3;return l[Math.floor((Math.atan2(m,x)/Ut+1)%1*8)%4]}),t.put(a,0,.02,0,0,0,0,1,.85,1),t.add(Pt(.16,.014,.12,1,1,12,5),4164863,0,.045,-.22,.12,0,0),t.add(Ot(.012,.012,.09,6),14540253,0,.225,0);let c=new At;c.add(Pt(.17,.008,.04,1,1,10,5),16730955,.13,0,0,.35,0,0),c.add(Pt(.17,.008,.04,1,1,10,5),16765503,-.13,0,0,-.35,0,0),c.add(De(.03,8,6),16777215,0,0,0),e=new le(c.done(),oe.charShiny),e.position.set(0,.275,0),e.castShadow=!0}else if(i==="cowboy"){let o=Pt(.4,.022,.33,1,1,24,6);ve(o,l=>{l.y+=l.x*l.x*.75-.02}),Yt(o,l=>On(8014370,10183216,kt(-.02,.1,l.y))),t.put(o,0,.07,0);let a=Pt(.175,.15,.215,.8,.9,20,12);ve(a,l=>{l.y>.06&&(l.y-=Math.max(0,1-Math.abs(l.x)*9)*.05)}),Yt(a,l=>On(8014370,10840629,kt(-.1,.15,l.y))),t.put(a,0,.17,0),t.add(Ot(.186,.196,.04,20,1,!0),3875858,0,.1,0,0,0,0,1,1,1.2),t.add(Ji(.035,.016,.01),16765503,0,.1,-.238)}else if(i==="phones"){t.add($e(.3,.026,8,20,et),16730972,0,-.1,.02),t.add($e(.3,.032,8,8,et*.3),16777215,0,-.1,.02,0,0,et*.35);for(let o of[-1,1])t.add(Ot(.095,.095,.07,16),16730972,o*.325,-.11,.02,0,0,et/2),t.add(Ot(.07,.07,.03,16),16777215,o*.365,-.11,.02,0,0,et/2),t.add(Ot(.1,.1,.03,16),2829112,o*.285,-.11,.02,0,0,et/2);n=oe.charShiny}else if(i==="tophat"){t.add(Ot(.29,.29,.022,24),2302778,0,.045,0);let o=Ot(.19,.175,.32,24,2);Yt(o,a=>On(1842224,3421274,kt(-.16,.16,a.y))),t.put(o,0,.215,0),t.add(Ot(.181,.179,.06,24,1,!0),15026253,0,.09,0),t.add(ys(.05,.05,.012,.004),16765503,0,.09,-.18)}else if(i==="wizard"){let o=new Yi(.21,.52,22,8);ve(o,c=>{let h=(c.y+.26)/.52;c.x+=h*h*.16,c.z+=h*h*.05}),Yt(o,c=>On(5976e3,9329919,kt(-.26,.26,c.y))),t.put(o,0,.3,0);let a=Ot(.36,.37,.02,24);ve(a,c=>{c.y+=Math.sin(Math.atan2(c.z,c.x)*4)*.014*Math.hypot(c.x,c.z)*3}),t.add(a,4858534,0,.05,0),t.add(Ot(.212,.214,.05,22,1,!0),16765503,0,.085,0);let l=[[.1,.2,-.13],[-.12,.26,-.08],[.02,.36,-.1],[.16,.3,.06],[-.05,.18,-.19]];for(let c of l)t.add(Ji(.03,.013,.008),16770140,c[0],c[1],c[2],0,Math.atan2(-c[0],-c[2]),0)}else if(i==="crown"){let o=Ot(.2,.18,.11,24,1,!0);t.add(o,16763176,0,.085,0),t.add(Ot(.195,.175,.105,24,1,!0),14260754,0,.085,0,0,0,0,.96,1,.96);for(let a=0;a<6;a++){let l=a/6*Ut+et/6,c=Math.cos(l)*.2,h=Math.sin(l)*.2;t.add(An(.05,.13,4),16767050,c,.2,h,0,-l+et/4,0),t.add(De(.026,8,6),16774048,c,.27,h);let d=Math.cos(l+et/6)*.195,u=Math.sin(l+et/6)*.195;t.add(De(.026,8,6),[16726876,4164863,4180587][a%3],d,.085,u)}t.add($e(.2,.014,6,24),16770688,0,.035,0,et/2,0,0),n=oe.gold}if(t.empty)return null;let s=new Me,r=new le(t.done(),n);return r.castShadow=!0,s.add(r),e&&(s.add(e),s.userData.spin=e),s}function zp(i){return kp(i)}function Yo(i,t={}){let e=new At,n=Pt(.44,.42,.62,.86,.92,16,10);Ms(n,i),e.put(n,0,.5,.1,t.sit?-.42:0,0,0);let s=Pt(.31,.275,.42,.74,.82,14,10);Ms(s,i,{muzzle:-.2,belly:.5});let r=t.sit?.98:.86,o=t.sit?-.42:-.6;e.put(s,0,r,o),e.add(ys(.17,.085,.06,.03),i.nose,0,r+.085,o-.405);for(let a of[-1,1])e.add(Pt(.085,.105,.045,1,1,10,6),i.back,a*.2,r+.28,o+.13,0,0,-a*.35),e.add(De(.058,8,6),t.stone?i.back:1380364,a*.266,r+.115,o-.1),e.add(Vo(.1,.2,3,8),i.back,a*.24,.2,-.32,t.sit?-.2:0,0,0),e.add(Pt(.16,.12,.2,1,1,10,6),i.back,a*.3,.12,.34);return e.done()}var Xs=class{constructor(){this.root=new Me,this.rig=new Me,this.rig.scale.setScalar(.94),this.root.add(this.rig),this.body=new Me,this.rig.add(this.body),this.meshes=[],this.skinId=null,this.hatId=null,this.hat=null,this.t=0,this.phase=0,this.blink=2,this.blinkT=0,this.earTw=1.5,this.earT=0,this.w={run:0,air:0,slide:0,fly:0,dead:0,idle:1},this.a={mode:"idle",grounded:!0,sliding:!1,vy:0,cadence:2.6,landT:9,stumbleT:9,deadT:0,happyT:9,look:0},this.sq=1,this.stars=new Me;let t=Rn(Ji(.085,.038,.03),16770140);for(let e=0;e<4;e++){let n=new le(t,oe.gold);this.stars.add(n)}this.stars.visible=!1,this.rig.add(this.stars),this.bubble=new le(De(1,24,16),oe.bubble),this.bubble.visible=!1,this.bubble.renderOrder=5,this.root.add(this.bubble),this.blob=new le(new Xn(1.5,2),oe.shadowBlob),this.blob.rotation.x=-et/2,this.blob.renderOrder=1,this.root.add(this.blob),this.setSkin("classic"),this.buildBalloons()}buildBalloons(){let t=new Me,e=[16730972,16765503,3524336],n=[[-.42,1.55,.05],[.4,1.7,.12],[0,2.05,-.08]],s=new At,r=new At;for(let l=0;l<3;l++){let c=n[l],h=Pt(.36,.43,.36,1,1,18,14);Yt(h,d=>On(e[l],16777215,kt(.1,.45,d.y)*.25)),s.put(h,c[0],c[1],c[2]),s.add(An(.05,.07,8),e[l],c[0],c[1]-.45,c[2],et,0,0),r.add(je(0,0,0,c[0],c[1]-.47,c[2],.007,.007,4),16777215)}let o=new le(s.done(),oe.charShiny);o.castShadow=!0;let a=new le(r.done(),oe.char);t.add(o,a),t.position.set(0,.98,.1),t.visible=!1,this.balloons=t,this.body.add(t)}setSkin(t){if(this.skinId===t)return;this.skinId=t;let e=Ss.find(u=>u.id===t)||Ss[0];for(let u of this.meshes)u.parent.remove(u),u.geometry.dispose();this.meshes=[];let n=(u,f,p,x=!0)=>{let m=new le(u,f);return m.castShadow=x,p.add(m),this.meshes.push(m),m},s=this.hat,r=new At,o=Pt(.45,.41,.68,.86,.92,32,22);ve(o,u=>{let f=u.z/.68;u.x*=1+.1*f,u.y*=1+.06*f,u.y<0&&(u.y*=.82)}),Ms(o,e),r.put(o,0,.57,.04);for(let u of[-1,1]){let f=Pt(.19,.23,.27,1,1,14,10);Ms(f,e,{belly:.5}),r.put(f,u*.29,.43,.37);let p=Pt(.13,.17,.18,1,1,12,8);Ms(p,e,{belly:.5}),r.put(p,u*.25,.42,-.37)}let a=Pt(.3,.29,.3,1,1,18,12);if(Ms(a,e,{belly:.9}),r.put(a,0,.6,-.36),n(r.done(),oe.char,this.body),!this.legs){this.legs=[];let u=[[-.235,.35,-.4],[.235,.35,-.4],[-.26,.35,.42],[.26,.35,.42]];for(let f=0;f<4;f++){let p=new Me;p.position.set(u[f][0],u[f][1],u[f][2]),p.userData.y0=u[f][1],this.body.add(p),this.legs.push(p)}}for(let u=0;u<4;u++){let f=new At,p=u<2?.1:.112,x=Vo(p,.12,5,10);yn(x,0,-.12,0),Yt(x,m=>On(e.paw,e.rainbow?e.ear:e.fur,kt(-.27,-.06,m.y))),f.put(x),f.add(Pt(.118,.065,.15,1,.9,12,8),e.paw,0,-.29,-.04);for(let m of[-.068,0,.068])f.add(De(.043,8,6),e.paw,m,-.305,-.17+Math.abs(m)*.3);n(f.done(),oe.char,this.legs[u])}if(!this.headG){this.headG=new Me,this.headG.position.set(0,.73,-.42),this.headG.scale.setScalar(1.1),this.body.add(this.headG),this.hatAnchor=new Me,this.hatAnchor.position.set(0,.368,-.26),this.headG.add(this.hatAnchor),this.ears=[],this.eyes=[],this.lids=[],this.glints=[],this.shut=[],this.balls=[];for(let u of[-1,1]){let f=new Me;f.position.set(u*.2,.33,-.06),f.userData.s=u,this.headG.add(f),this.ears.push(f);let p=new Me;p.position.set(u*.222,.258,-.47),p.userData.s=u,this.headG.add(p),this.eyes.push(p)}}let l=new At,c=[0,.1,-.26],h=Pt(.3,.27,.42,.72,.8,30,20);ve(h,u=>{u.x*=ge(1.07,.9,(u.y+.27)/.54),u.z<0?u.x*=ge(1,.9,-u.z/.42):u.y*=ge(1,.93,u.z/.42)}),Ms(h,e,{muzzle:-.22,belly:.6}),l.put(h,c[0],c[1],c[2]);let d=Pt(.118,.052,.05,.75,.85,14,8);l.add(d,e.nose,0,c[1]+.125,c[2]-.392,-.2,0,0);for(let u of[-1,1]){l.add(Pt(.03,.017,.012,1,1,8,5),853765,u*.058,c[1]+.128,c[2]-.437,-.2,0,u*.35);let f=$e(.047,.0115,5,10,et);l.add(f,e.nose,u*.047,c[1]-.03,c[2]-.414,0,0,et),l.add(Pt(.03,.042,.056,1,1,12,8),On(e.blush,e.fur,.35).getHex(),u*.268,c[1]-.07,c[2]-.2);for(let p of[[.115,0],[.165,.025],[.165,-.03]])l.add(De(.011,6,4),e.nose,u*p[0],c[1]+p[1]+.01,c[2]-.414+(p[0]-.1)*.3)}l.add(nt(.012,.075,.012),e.nose,0,c[1]+.045,c[2]-.416);for(let u of[[-.035,0,.55],[0,.02,0],[.04,0,-.55]])l.add(An(.032,.085,6),e.back,u[0],c[1]+.262+u[1],c[2]+.12,-.6,0,u[2]);n(l.done(),oe.char,this.headG);for(let u=0;u<2;u++){let f=u?1:-1,p=Pt(.068,.082,.034,1,1,18,12);Ms(p,e,{belly:0,back:1});let x=new xt(e.ear),m=p.attributes.color,g=p.attributes.position,y=p.attributes.normal;for(let S=0;S<g.count;S++){if(y.getZ(S)>-.25)continue;let P=kt(.074,.04,Math.hypot(g.getX(S),g.getY(S)*.86));m.setXYZ(S,ge(m.getX(S),x.r,P),ge(m.getY(S),x.g,P),ge(m.getZ(S),x.b,P))}yn(p,0,.05,0,-.25,f*.5,-f*.5),n(bs([p]),oe.char,this.ears[u]);let T=new At;T.add(De(.076,16,12),1708299),this.balls[u]=n(T.done(),oe.charShiny,this.eyes[u],!1);let v=new At;v.add(De(.026,8,6),16777215,f*.02,.036,-.05),v.add(De(.012,6,4),16777215,f*.048,-.006,-.046),this.glints[u]=n(v.done(),oe.charShiny,this.eyes[u],!1);let E=new ui(.083,16,6,0,Ut,0,et*.33);Rn(E,e.back);let M=n(E,oe.char,this.eyes[u],!1);M.rotation.z=-f*.3,M.rotation.x=.1,this.lids[u]=M;let _=new At;_.add(De(.072,14,10),e.fur),_.add($e(.05,.0105,5,12,et*.8),e.nose,f*.047,.012,-.034,0,-f*.95,et*1.1),this.shut[u]=n(_.done(),oe.char,this.eyes[u],!1),this.shut[u].visible=!1}}setHat(t){if(this.hatId===t)return;this.hatId=t,this.hat&&(this.hatAnchor.remove(this.hat),this.hat.traverse(n=>{n.geometry&&n.geometry.dispose()}),this.hat=null);let e=kp(t);e&&(this.hatAnchor.add(e),this.hat=e)}happy(){this.a.happyT=0}update(t,e=0){let n=this.a,s=this.w,r=this.t+=t,o=16,a=n.mode==="run"&&n.grounded&&!n.sliding,l=n.mode==="run"&&!n.grounded&&!n.sliding;s.run=Qe(s.run,a?1:0,o,t),s.air=Qe(s.air,l?1:0,o,t),s.slide=Qe(s.slide,n.mode==="run"&&n.sliding?1:0,20,t),s.fly=Qe(s.fly,n.mode==="fly"?1:0,6,t),s.dead=Qe(s.dead,n.mode==="dead"?1:0,10,t),s.idle=Qe(s.idle,n.mode==="idle"?1:0,8,t),n.landT+=t,n.stumbleT+=t,n.happyT+=t,n.mode==="dead"&&(n.deadT+=t),this.phase+=t*n.cadence*(n.mode==="run"?1:.4);let c=this.phase*Ut,h=0,d=0,u=0,f=1,p=1,x=0,m=0,g=0,y=1,T=0,v=0,E=0,M=[0,0,0,0],_=[0,0,0,0],S=[0,.7,et,et+.7];if(s.run>.001){let C=s.run;h+=C*(.045+.055*Math.sin(c+.9)),d+=C*.085*Math.sin(c+2.3),u+=C*.03*Math.sin(c*.5),p+=C*.035*Math.sin(c+2.6),x+=C*(-.07*Math.sin(c+2)+.04),T+=C*.32*Math.sin(c+1.2);for(let N=0;N<4;N++)M[N]+=C*.98*Math.sin(c+S[N]),_[N]+=C*.07*Math.max(0,Math.cos(c+S[N]))}if(s.air>.001){let C=s.air,N=Ce(n.vy/7,-1,1)*.5+.5;d+=C*ge(-.26,.34,N),M[0]+=C*ge(.55,1.2,N),M[1]+=C*ge(.45,1.1,N),M[2]+=C*ge(.5,-1.05,N),M[3]+=C*ge(.4,-.95,N),x+=C*ge(.2,-.12,N),T+=C*ge(-.7,.35,N),p+=C*.06*N}if(s.slide>.001){let C=s.slide;h-=C*.27,f*=ge(1,.74,C),p+=C*.1,d+=C*-.04,M[0]+=C*1.45,M[1]+=C*1.4,M[2]-=C*1.45,M[3]-=C*1.4,x+=C*.12,T+=C*.55,E=C*.12,u+=C*.03*Math.sin(r*30)}if(s.fly>.001){let C=s.fly;d+=C*(.16+.05*Math.sin(r*2.2)),u+=C*.09*Math.sin(r*1.7);for(let N=0;N<4;N++)M[N]+=C*(.25+.35*Math.sin(r*6+N*1.7));x+=C*-.12,T+=C*.2*Math.sin(r*5)}if(s.idle>.001){let C=s.idle;f*=1+C*.014*Math.sin(r*2.3),m+=C*(.28*Math.sin(r*.55)+.1*Math.sin(r*1.3))+n.look,g+=C*.07*Math.sin(r*.8+1),x+=C*.04*Math.sin(r*1.1)}if(s.dead>.001){let C=s.dead,N=n.deadT,q=kt(.25,.6,N);d+=C*(ge(-.5,.5,q)+.04*Math.sin(N*3)),h-=C*.12*q,M[0]+=C*(.5+.1*Math.sin(N*4)),M[1]+=C*(.4+.1*Math.sin(N*4+1)),M[2]+=C*1.25*q,M[3]+=C*1.2*q,x+=C*(-.42*q),g+=C*.22*Math.sin(N*3.4),m+=C*.16*Math.cos(N*3.4),y=ge(y,.12,C),T+=C*.5}if(n.stumbleT<.6){let C=1-n.stumbleT/.6;d+=-.45*C*Math.sin(n.stumbleT*18),g+=.4*C*Math.sin(n.stumbleT*26),y=Math.min(y,.3+.7*(1-C))}if(n.landT<.25){let C=Math.exp(-n.landT*16)*.24*Math.sin(Math.min(1,n.landT/.05)*et*.5);f*=1-C}let P=0;if(n.happyT<.7){let C=n.happyT/.7;P=Math.sin(C*et)*.35,d+=Math.sin(C*Ut)*.2,y=Math.min(y,.2),T-=.4*Math.sin(C*et);for(let N=0;N<4;N++)M[N]+=Math.sin(C*et)*(N<2?.7:-.6)}this.blink-=t,this.blink<0&&(this.blinkT=.13,this.blink=2.2+Math.random()*3.5),this.blinkT>0&&(this.blinkT-=t,y=Math.min(y,.1)),this.earTw-=t,this.earTw<0&&(this.earT=.35,this.earTw=1.5+Math.random()*3,this.earSide=Math.random()<.5?0:1);let A=0;this.earT>0&&(this.earT-=t,A=Math.sin((1-this.earT/.35)*Ut*2)*.35);let F=this.body;F.position.y=h+P,F.rotation.x=d,F.rotation.z=u;let k=1+(1-f)*.45;F.scale.set(k,f,p*k),this.headG.rotation.set(x,m,g),this.headG.position.y=.73-E;for(let C=0;C<4;C++)this.legs[C].rotation.x=M[C],this.legs[C].position.y=this.legs[C].userData.y0+_[C];for(let C=0;C<2;C++){let N=this.ears[C];N.rotation.x=T+(this.earSide===C?A:0),N.rotation.z=v;let q=y>.45;this.lids[C].visible=q,this.glints[C].visible=q,this.balls[C].visible=q,this.shut[C].visible=!q}this.hat&&this.hat.userData.spin&&(this.hat.userData.spin.rotation.y+=t*(n.mode==="run"?26:9));let U=n.mode==="dead"?n.deadT>.3:n.stumbleT<1.1;if(this.stars.visible=U,U){this.stars.position.set(0,1.55+h,n.mode==="dead"?-.1:-.55);for(let N=0;N<4;N++){let q=this.stars.children[N],W=r*4.2+N/4*Ut;q.position.set(Math.cos(W)*.42,Math.sin(W*2)*.05,Math.sin(W)*.42),q.rotation.set(0,-W+et/2,r*3+N)}}if(this.balloons.visible=s.fly>.02,this.balloons.visible&&(this.balloons.scale.setScalar(Math.min(1,s.fly*1.3)),this.balloons.rotation.z=.1*Math.sin(r*1.9),this.balloons.rotation.x=-d+.08*Math.sin(r*1.3)),this.bubble.visible){let C=1.22+.04*Math.sin(r*5);this.bubble.scale.set(C,C*.92,C*1.12),this.bubble.position.set(0,.62,-.1)}let z=Math.max(0,this.root.position.y-e);this.blob.position.y=e-this.root.position.y+.03;let I=Ce(1-z*.09,.45,1);this.blob.scale.set(I,I,1),this.blob.material.opacity=.26*Ce(1-z*.1,.25,1),this.blob.visible=z<9}},Rc=class{constructor(){this.root=new Me,this.root.scale.setScalar(.88);let t=16645624,e=14278118,n=16751135,s=14711312,r=(d,u,f=oe.char)=>{let p=new le(d,f);return p.castShadow=!0,u.add(p),p};this.body=new Me,this.root.add(this.body);let o=new At,a=Pt(.31,.29,.46,1,1,20,14);Yt(a,(d,u)=>On(t,e,kt(0,-.9,u.y))),o.put(a,0,.66,.05,.15,0,0);let l=Pt(.13,.07,.24,1,.8,10,6);ve(l,d=>{d.z>0&&(d.x*=1-d.z*2.2,d.y+=d.z*.5)}),o.add(l,t,0,.8,.46),r(o.done(),this.body),this.neck=new Me,this.neck.position.set(0,.8,-.25),this.body.add(this.neck);let c=new At,h=Mc([[0,-.05,.05],[0,.2,-.08],[0,.48,-.1],[0,.72,-.06]],.085,14,10);c.add(h,t),c.add(Pt(.13,.125,.15,1,1,14,10),t,0,.78,-.09);for(let d of[-1,1])c.add(De(.026,8,6),1380364,d*.105,.81,-.14),c.add(nt(.1,.022,.03),3158845,d*.085,.86,-.165,0,0,d*.5);c.add(Pt(.075,.035,.14,.9,1,10,6),n,0,.775,-.27),c.add(Pt(.035,.03,.03,1,1,8,5),s,0,.815,-.2),r(c.done(),this.neck),this.jaw=new Me,this.jaw.position.set(0,.755,-.18),this.neck.add(this.jaw),r(Rn(yn(Pt(.065,.02,.12,.9,1,10,5),0,-.01,-.09),s),this.jaw),this.wings=[];for(let d of[-1,1]){let u=new Me;u.position.set(d*.27,.78,0),this.body.add(u);let f=Pt(.075,.2,.4,1,.8,12,8);ve(f,p=>{p.y-=Math.max(0,p.z)*.3,p.z>.1&&(p.y*=1-(p.z-.1)*1.4)}),Yt(f,p=>On(13226204,t,kt(-.22,.12,p.y)*.75+(p.z<0?.25:0))),yn(f,d*.055,-.13,.12),r(f,u),u.userData.s=d,this.wings.push(u)}this.legs=[];for(let d of[-1,1]){let u=new Me;u.position.set(d*.13,.44,.08),this.body.add(u);let f=new At;f.add(je(0,0,0,0,-.4,0,.032,.026,6),n);let p=Pt(.11,.02,.14,.7,1,8,4);ve(p,x=>{x.z>0&&(x.x*=.4)}),f.add(p,s,0,-.42,-.07),r(f.done(),u),this.legs.push(u)}this.blob=new le(new Xn(1.1,1.3),oe.shadowBlob),this.blob.rotation.x=-et/2,this.blob.position.y=.03,this.blob.renderOrder=1,this.root.add(this.blob),this.t=0,this.honk=9,this.mode="run"}update(t,e=1){let n=this.t+=t*(.7+e*.6);this.honk+=t;let s=n*15;if(this.mode==="run"){this.body.position.y=.05+.05*Math.abs(Math.sin(s)),this.body.rotation.x=-.22,this.body.rotation.z=.07*Math.sin(s),this.legs[0].rotation.x=.9*Math.sin(s),this.legs[1].rotation.x=-.9*Math.sin(s);for(let o of this.wings)o.rotation.z=o.userData.s*(-1-.45*Math.sin(s*1.5)),o.rotation.x=.2;this.neck.rotation.x=-.55+.08*Math.sin(s*2)}else{this.body.position.y=.02+.015*Math.sin(n*3),this.body.rotation.x=0,this.body.rotation.z=0,this.legs[0].rotation.x=0,this.legs[1].rotation.x=0;for(let o of this.wings)o.rotation.z=o.userData.s*(-.25-.9*Math.max(0,Math.sin(n*9))),o.rotation.x=0;this.neck.rotation.x=-.2+.25*Math.sin(n*6)}let r=this.honk<.45?Math.abs(Math.sin(this.honk*14)):0;this.jaw.rotation.x=.1+r*.55}};var Hy=new xt,Gp=new xt,$o=new xt,pn=(i,t,e)=>$o.copy(Hy.set(i)).lerp(Gp.set(t),Ce(e,0,1));function Cc(i,t,e,n,s,r=0,o=10,a=7){let l=Pt(i,t,e,1,1,o,a);return ve(l,c=>{let h=1+.2*Du(c.x*1.3+r,c.y*1.3,c.z*1.3-r);c.multiplyScalar(h)}),Yt(l,(c,h)=>pn(n,s,kt(-.5,.95,h.y)*.85+.15*fn(c.x*2+r,c.z*2))),l}function vn(i,t,e,n,s=9277334,r=6989124,o=.6){let a=bc(1,1);ve(a,d=>{let u=1+.28*Du(d.x*1.7+t*9,d.y*1.7,d.z*1.7+n*5);d.multiplyScalar(u),d.x*=t,d.y*=e,d.z*=n});let l=vs(a),c=Be(s,.72),h=Be(s,1.12);return Yt(l,(d,u)=>(pn(c,h,kt(-.3,.9,u.y)),u.y>.45&&o>0&&$o.lerp(Gp.set(r),kt(.45,.9,u.y)*o),$o)),yn(l,0,e*.55,0),l}function Vp(i,t,e,n,s,r){let o=Ap(i,t,2,5);return ve(o,a=>{let l=(a.y+t/2)/t,c=Math.pow(Math.sin(et*Ce(l*.96+.04,0,1)),.6),h=a.x*c,d=e*l*t-n*l*l*t-Math.abs(a.x)*.55*c,u=-l*t*.9;a.set(h,d,u)}),Yt(o,a=>pn(s,r,kt(0,i*.4,Math.abs(a.x)))),o}function Pc(i){let t=new At,e=i.range(5.5,8.5),n=i.range(.6,1.8)*i.sign(),s=i.range(-.8,.8),r=5,o=0,a=0,l=0,c=new At;for(let u=1;u<=r;u++){let f=u/r,p=n*f*f,x=e*f,m=s*f*f;c.put(je(o,a,l,p,x,m,ge(.26,.15,(u-1)/r),ge(.26,.15,f),7)),o=p,a=x,l=m}let h=c.done();Yt(h,u=>pn(9071172,12096614,.5+.5*Math.sin(u.y*8))),t.put(h);let d=9;for(let u=0;u<d;u++){let f=Vp(i.range(.9,1.2),i.range(3,4),i.range(.25,.5),i.range(.5,.75),9428052,4171068);t.put(f,o,a,l,0,u/d*Ut+i.range(-.2,.2),0)}for(let u=0;u<3;u++)t.add(De(.19,6,4),8016432,o+Math.cos(u*2.1)*.24,a-.22,l+Math.sin(u*2.1)*.24);return t.done()}function Ic(i,t=[2067004,8837714],e=1){let n=new At,s=i.range(4.2,6.8)*e,r=i.range(-.6,.6),o=i.range(-.6,.6),a=new At;a.put(je(0,0,0,r*.4,s*.5,o*.4,.46*e,.34*e,8)),a.put(je(r*.4,s*.5,o*.4,r,s,o,.34*e,.22*e,8));for(let d=0;d<4;d++){let u=d/4*Ut+i();a.put(An(.3*e,.9*e,5),Math.cos(u)*.38*e,.32*e,Math.sin(u)*.38*e,0,0,0)}let l=a.done();Yt(l,d=>pn(6111012,9069112,kt(0,s,d.y)*.8+.2*fn(d.y*3,d.x*5))),n.put(l);let c=i.int(4,6),h=i.range(1.9,2.7)*e;for(let d=0;d<c;d++){let u=d/c*Ut+i(),f=d===0?0:h*.75,p=h*i.range(.72,1.05)*(d===0?1.15:1);n.put(Cc(p,p*.74,p,t[0],t[1],i()*50,9,6),r+Math.cos(u)*f,s+(d===0?h*.55:i.range(-.2,.5)),o+Math.sin(u)*f)}return n.done()}function Ui(i,t=[2790464,9428312],e=1,n=0){let s=new At,r=i.int(2,4),o=[];for(let a=0;a<r;a++){let l=i.range(.5,.85)*e,c=i.range(-.55,.55)*e,h=i.range(-.55,.55)*e;o.push([c,l*.5,h,l]),s.put(Cc(l,l*.72,l,t[0],t[1],i()*40,9,6),c,l*.5,h)}if(n)for(let a=0;a<7;a++){let l=o[a%o.length],c=i()*Ut,h=i.range(.35,1.3),d=l[3]*.93;s.add(Pt(.1,.05,.1,1,1,6,4),n,l[0]+Math.cos(c)*Math.cos(h)*d,l[1]+Math.sin(h)*d*.72,l[2]+Math.sin(c)*Math.cos(h)*d)}return s.done()}function Zo(i,t=10215514,e=4433980){let n=new At,s=6;for(let r=0;r<s;r++)n.put(Vp(i.range(.3,.42),i.range(1,1.5),i.range(.6,.95),i.range(.5,.8),t,e),0,.05,0,0,r/s*Ut+i.range(-.25,.25),0);return n.done()}function Wp(i,t,e=3){let n=new At;for(let s=0;s<e;s++){let r=i.range(-.5,.5),o=i.range(-.5,.5),a=i.range(.35,.7);n.add(je(r,0,o,r+i.range(-.06,.06),a,o,.022,.016,3),5216822),n.add(Pt(.13,.05,.13,1,1,6,3),t,r,a,o),n.add(De(.05,5,3),16770140,r,a+.04,o)}return n.done()}function Jo(i,t=5219642,e=10215514,n=5,s=.55){let r=new At;for(let o=0;o<n;o++){let a=An(.06,s*i.range(.7,1.2),3);Ze(a,t,e),r.put(a,i.range(-.2,.2),s*.4,i.range(-.2,.2),i.range(-.35,.35),i()*3,i.range(-.35,.35))}return r.done()}function Dr(i,t=15026253,e=1){let n=new At;n.add(Ot(.07*e,.1*e,.3*e,7),15985368,0,.15*e,0);let s=Pt(.26*e,.16*e,.26*e,1,1,10,6);ve(s,r=>{r.y<0&&(r.y*=.2)}),n.add(s,t,0,.32*e,0);for(let r=0;r<5;r++){let o=r/5*Ut+.4;n.add(De(.04*e,6,4),16777215,Math.cos(o)*.15*e,.42*e,Math.sin(o)*.15*e)}return n.done()}function Xp(i,t=2.4,e=.32){let n=new At,s=Ot(e,e,t,10,1);return Yt(s,(r,o)=>Math.abs(o.y)>.9?pn(14267002,12159570,kt(0,e,Math.hypot(r.x,r.z))%1):pn(7030570,9069112,.5+.5*fn(r.y*3,Math.atan2(r.z,r.x)*2))),n.put(s,0,e,0,0,0,et/2),n.add(Pt(t*.3,.05,e*.7,1,1,8,4),6989124,i.range(-.3,.3),e*1.95,0),n.done()}function Hu(i){let t=new At;for(let e=0;e<3;e++){let n=i.range(-.25,.25),s=i.range(-.25,.25),r=i.range(1.1,1.7);t.add(je(n,0,s,n+i.range(-.1,.1),r,s,.022,.016,4),6989124),t.add(Vo(.05,.22,3,6),7028510,n,r,s)}for(let e=0;e<3;e++){let n=An(.05,1.2,3);Ze(n,4165434,9426522),t.put(n,i.range(-.3,.3),.55,i.range(-.3,.3),i.range(-.3,.3),0,i.range(-.3,.3))}return t.done()}function Gu(i,t=!0){let e=new At;if(e.add(new qi(.5,.5,.03,12,1,!1,.3,Ut-.6),5221962),t){for(let n=0;n<6;n++){let s=n/6*Ut;e.add(Pt(.13,.04,.06,1,1,6,4),16754895,Math.cos(s)*.1,.09,Math.sin(s)*.1,0,-s,.5)}e.add(De(.06,6,4),16770140,0,.1,0)}return e.done()}var Pe={a:14076072,b:12101766,c:10128236,moss:8365640,gold:15906354};function Ko(i,t=5,e=!1){let n=new At;n.add(nt(1.35,.45,1.35),Pe.b,0,.225,0),n.add(nt(1.1,.25,1.1),Pe.a,0,.57,0);let s=e?t*i.range(.35,.65):t,r=Ot(.42,.5,s,12,3);return e&&ve(r,o=>{o.y>s/2-.01&&(o.y+=o.x*.5+o.z*.3-.2)}),Yt(r,(o,a)=>pn(Pe.c,Pe.a,(.5+.5*Math.sin(Math.atan2(o.z,o.x)*12))*.6+kt(-s/2,s/2,o.y)*.4)),n.put(r,0,.7+s/2,0),e?n.add(Ot(.44,.44,.9,10),Pe.b,i.range(.9,1.5)*i.sign(),.44,i.range(-.8,.8),0,i()*3,et/2):(n.add(Ot(.52,.46,.22,12),Pe.gold,0,.7+s+.05,0),n.add(nt(1.25,.4,1.25),Pe.a,0,.7+s+.36,0),n.add(nt(1.4,.12,1.4),Pe.moss,0,.7+s+.6,0)),n.done()}function Lc(i,t=8,e=4,n=!1){let s=new At,r=1.3,o=.62,a=Math.ceil(t/r),l=new Array(a).fill(-1);for(let c=0;c<e;c++)for(let h=0;h<a;h++){if(!(n||c<2||i()>.22*(c-1)+Math.abs(h-a/2)/a*.5)||c>0&&l[h]<c-1)continue;l[h]=c;let u=nt(r-.05,o-.04,.85+i.range(-.08,.08)),f=Rp(i.pick([Pe.a,Pe.b,Pe.b,Pe.c]),16777215,i()*.08);Ze(u,Be(f,.8),f),s.put(u,i.range(-.04,.04),o/2+c*o,(h-a/2+.5+(c%2?.5:0))*r)}for(let c=0;c<a;c++)l[c]>=0&&i()<.6&&s.add(Pt(.42,.07,.46,1,1,8,4),Pe.moss,0,(l[c]+1)*o-.02,(c-a/2+.5+(l[c]%2?.5:0))*r);return s.done()}var Gy={fur:13221022,back:10720629,belly:14866365,muzzle:11905160,nose:8747104,paw:10128494,ear:10128494,blush:13221022},Vy={fur:16763196,back:14719506,belly:16770698,muzzle:15773728,nose:11564040,paw:13666828,ear:13666828,blush:16763196};function Vu(i,t=!1){let e=new At;e.add(nt(1.7,.5,2.1),Pe.c,0,.25,0),e.add(nt(1.45,.45,1.85),Pe.a,0,.72,0),e.add(nt(1.5,.1,1.9),t?Pe.gold:Pe.moss,0,.98,0);let n=Yo(t?Vy:Gy,{sit:!0,stone:!0});return e.put(n,0,.98,.1,0,0,0,1.45),e.done()}function qp(i){let t=new At,e=new At;t.add(nt(.5,.3,.5),Pe.c,0,.15,0),t.add(nt(.32,1.7,.32),Pe.b,0,1.1,0),t.add(Ot(.48,.26,.32,8),Pe.gold,0,2.1,0);let n=Pt(.3,.55,.3,1,1,8,8);return ve(n,s=>{if(s.y>0){let r=1-s.y/.55*.75;s.x*=r,s.z*=r}}),Yt(n,s=>pn(16742938,16769898,kt(-.3,.45,s.y))),e.put(n,0,2.6,0),e.add(Pt(.15,.3,.15,1,1,6,6),16774848,0,2.5,0),{lit:t.done(),glow:e.done()}}function Yp(i){let t=new At,e=[[19,3.2],[15,3],[11,2.8],[7.4,2.6]],n=0;for(let s=0;s<e.length;s++){let[r,o]=e[s],a=nt(r,o,r,4,1,4);Ze(a,Be(Pe.b,.78+s*.04),Be(Pe.a,.96+s*.03)),t.put(a,0,n+o/2,0),t.add(nt(r+.3,.22,r+.3),s%2?Pe.moss:Pe.c,0,n+o+.05,0);let l=3.2;for(let c=0;c<4;c++)t.add(nt(o/4*1.1*(4-c),o/4,l),Pe.a,r/2+o/4*.55*(4-c)-.02,n+o/8+c*o/4,0);n+=o}t.add(nt(4.6,2.2,4.6),Pe.b,0,n+1.1,0);for(let s of[-1,1])for(let r of[-1,1])t.add(Ot(.28,.32,2.4,8),Pe.a,s*2.5,n+1.2,r*2.5);return t.add(nt(6.4,.45,6.4),Pe.a,0,n+2.55,0),t.add(nt(5.2,.4,5.2),Pe.gold,0,n+2.95,0),t.add(An(1.6,1.6,4),Pe.gold,0,n+3.9,0,0,et/4,0),t.add(nt(.1,1.5,1.6),3811866,2.33,n+.95,0),t.done()}function Wu(i,t=13132860){let e=[[0,0],[.28,0],[.42,.25],[.46,.55],[.36,.85],[.22,1],[.28,1.12],[.2,1.12]].map(s=>new ot(s[0],s[1])),n=new So(e,10);return Yt(n,s=>s.y>.5&&s.y<.62?$o.set(Pe.gold):pn(Be(t,.75),t,kt(0,1.1,s.y))),bs([n])}var Cn={dark:5911840,mid:9067060,light:12881237,wall:16181970,roof:3110274,roofD:2053474,red:14239294};function Wy(i,t,e,n=Cn.roof,s=Cn.roofD){let r=new Yi(1,e,8,6,!0);return ve(r,o=>{let a=Ce(.5-o.y/e,0,1),l=Math.hypot(o.x,o.z);if(l<1e-5){o.set(0,e,0);return}let c=o.x/l,h=o.z/l,d=1/Math.max(Math.abs(c),Math.abs(h)),u=Math.pow(a,.8),f=Math.pow(Math.abs(c*h)*2,2);o.x=c*d*u*i/2,o.z=h*d*u*t/2,o.y=e*Math.pow(1-a,1.7)+f*a*a*e*.42}),Yt(r,o=>pn(s,n,kt(0,e,o.y)*.9+.1)),r}function Nr(i,t=6,e=5,n=3.2,s=1){let r=new At,o=new At,a=0,l=t,c=e;r.add(nt(t+.5,.5,e+.5),10130316,0,.25,0),a=.5;for(let h=0;h<s;h++){let d=nt(l,n,c);Ze(d,Be(Cn.wall,.82),Cn.wall),r.put(d,0,a+n/2,0);for(let f of[-1,1])for(let p of[-1,1])r.add(nt(.22,n,.22),Cn.dark,f*l/2,a+n/2,p*c/2);r.add(nt(l+.12,.2,c+.12),Cn.dark,0,a+n-.1,0),r.add(nt(l+.12,.2,c+.12),Cn.dark,0,a+.1,0);for(let f of[-1,1]){let p=Math.max(1,Math.floor(c/2.2));for(let x=0;x<p;x++){let m=(x-(p-1)/2)*2;o.add(nt(.06,n*.42,1.2),16767370,f*(l/2+.03),a+n*.52,m),r.add(nt(.1,n*.46,.08),Cn.dark,f*(l/2+.05),a+n*.52,m),r.add(nt(.1,.08,1.3),Cn.dark,f*(l/2+.05),a+n*.52,m),r.add(nt(.12,.1,1.4),Cn.mid,f*(l/2+.05),a+n*.75,m),r.add(nt(.12,.1,1.4),Cn.mid,f*(l/2+.05),a+n*.29,m)}}a+=n;let u=1.9-h*.2;r.put(Wy(l+2.6,c+2.6,u),0,a-.05,0),a+=u*.42,l*=.62,c*=.62,h===s-1&&r.add(De(.3,8,6),15906354,0,a+u*.62,0)}return{lit:r.done(),glow:o.done()}}function Ur(i=16738877,t=1){let e=new At,n=new At,s=Pt(.26*t,.32*t,.26*t,.9,1,10,8);return Yt(s,r=>pn(i,16771496,Math.max(0,1-Math.abs(r.y)/(.3*t))*.5)),n.put(s),e.add(Ot(.12*t,.14*t,.07*t,8),2824720,0,.32*t,0),e.add(Ot(.14*t,.12*t,.07*t,8),2824720,0,-.32*t,0),{lit:e.done(),glow:n.done()}}function Xu(i,t=16738877){let e=new At,n=new At;e.add(nt(.2,3.4,.2),Cn.dark,0,1.7,0),e.add(nt(1.1,.14,.14),Cn.dark,.4,3.25,0),e.add(nt(.5,.2,.5),10130316,0,.1,0);let s=Ur(t,1.15);return e.put(s.lit,.8,2.72,0),n.put(s.glow,.8,2.72,0),e.add(je(.8,3.2,0,.8,3.08,0,.012),2824720),{lit:e.done(),glow:n.done()}}function Dc(i,t=1){let e=new At,n=i.range(3.2,4.6)*t,s=new At;s.put(je(0,0,0,i.range(-.3,.3),n*.55,i.range(-.3,.3),.34*t,.24*t,7));let r=[];for(let a=0;a<3;a++){let l=a/3*Ut+i(),c=Math.cos(l)*1.5*t,h=Math.sin(l)*1.5*t,d=n+i.range(-.2,.6);s.put(je(0,n*.5,0,c,d,h,.2*t,.1*t,6)),r.push([c,d,h])}e.add(s.done(),4861732);for(let a of r){let l=i.range(1.3,1.9)*t;e.put(Cc(l,l*.7,l,16748477,16768236,i()*30,9,6),a[0],a[1]+.4,a[2])}let o=1.8*t;return e.put(Cc(o,o*.72,o,16752326,16770801,i()*30,10,7),0,n+1*t,0),e.done()}function $p(i,t=1){let e=new At,n=new At,s=10133672,r=8159882;e.add(Ot(.42*t,.5*t,.25*t,6),r,0,.125*t,0),e.add(Ot(.16*t,.2*t,.9*t,6),s,0,.7*t,0),e.add(Ot(.42*t,.3*t,.16*t,6),r,0,1.22*t,0);for(let a of[0,1,2,3])e.add(nt(.08*t,.42*t,.08*t),s,Math.cos(a*et/2+et/4)*.3*t,1.5*t,Math.sin(a*et/2+et/4)*.3*t);n.add(nt(.4*t,.4*t,.4*t),16767370,0,1.5*t,0);let o=An(.62*t,.4*t,4);return e.add(o,r,0,1.92*t,0,0,et/4,0),e.add(De(.09*t,6,5),s,0,2.16*t,0),{lit:e.done(),glow:n.done()}}function Zp(i=8,t=1,e=Cn.mid){let n=new At,s=Math.round(i/2);for(let r=0;r<=s;r++)n.add(nt(.16,t+.15,.16),Be(e,.8),0,(t+.15)/2,-i/2+r/s*i);return n.add(nt(.08,.12,i,1,1,Math.ceil(i/3)),e,0,t*.85,0),n.add(nt(.08,.12,i,1,1,Math.ceil(i/3)),e,0,t*.45,0),n.done()}function Fr(i=1,t=11563066){let e=new At,n=Ot(.42*i,.42*i,1*i,12,4);ve(n,s=>{let r=1+.16*(1-Math.pow(s.y/(.5*i),2));s.x*=r,s.z*=r}),Yt(n,(s,r)=>Math.abs(r.y)>.9?$o.set(Be(t,1.15)):pn(Be(t,.82),t,.5+.5*Math.sin(Math.atan2(s.z,s.x)*10))),e.put(n,0,.5*i,0);for(let s of[.2,.8])e.add($e(.47*i,.03*i,5,14),4868690,0,s*i,0,et/2,0,0);return e.done()}function jo(i=1,t=12881237){let e=new At,n=nt(i,i,i);Ze(n,Be(t,.8),t),e.put(n,0,i/2,0);let s=Be(t,.62),r=i/2+.01,o=i*.1;for(let a of[-1,1])for(let l of[-1,1])e.add(nt(o,i+.03,o),s,a*(r-o/2+.01),i/2,l*(r-o/2+.01));for(let a of[0,1])for(let l of[-1,1])e.add(nt(i+.03,o,o),s,0,a?i-o/2:o/2,l*(r-o/2+.01));for(let a of[0,1])for(let l of[-1,1])e.add(nt(o,o,i+.03),s,l*(r-o/2+.01),a?i-o/2:o/2,0);return e.done()}function Jp(i=7,t=.17,e=.6,n=1){let s=new At,r=n*7919,o=()=>(r=r*16807%2147483647,r/2147483647);for(let a=0;a<i;a++){let l=De(t,8,6);Yt(l,c=>pn(16747039,16761405,kt(-t,t,c.y))),s.put(l,(o()-.5)*e*2,t*.8+(a>i*.6?t*1.3:0),(o()-.5)*e)}return s.done()}var zu=null;function Hp(){return zu||(zu=zp("yuzu").children[0].geometry),zu}var Xy=[{fur:12220989,back:9986093,belly:15121026,muzzle:9394996,nose:3810068,paw:5058331,ear:8079920,blush:16094850},{fur:10840628,back:8737318,belly:14264946,muzzle:8343340,nose:3284496,paw:4532759,ear:7291691,blush:16094850}];function qu(i,t=3.2){let e=new At,n=new At,s=[],r=Ot(t,t,.06,20,1);ve(r,l=>{let c=Math.atan2(l.z,l.x),h=1+.08*Math.sin(c*3+t);l.x*=h,l.z*=h}),Yt(r,l=>pn(10480098,6277577,kt(t*.2,t,Math.hypot(l.x,l.z)))),n.put(r,0,.1,0);let o=Math.round(t*5);for(let l=0;l<o;l++){let c=l/o*Ut+i.range(-.08,.08),h=1+.08*Math.sin(c*3+t),d=i.range(.42,.72);e.put(vn(i,d,d*i.range(.6,.9),d,9343641,6989124,.35),Math.cos(c)*t*h*1.03,-.1,Math.sin(c)*t*h*1.03,0,i()*3,0)}let a=i.int(2,3);for(let l=0;l<a;l++){let c=i()*Ut,h=i.range(.3,t*.5),d=Math.cos(c)*h,u=Math.sin(c)*h,f=i()*Ut;e.put(Yo(Xy[l%2],{}),d,-.52,u,0,f,0,1.15),e.put(Hp().clone(),d+Math.sin(f)*-.63,.82,u+Math.cos(f)*-.63,0,0,0,1.2)}for(let l=0;l<4;l++){let c=i()*Ut,h=i.range(.5,t*.75);e.put(Hp().clone(),Math.cos(c)*h,.02,Math.sin(c)*h,0,0,0,.9)}for(let l=0;l<3;l++){let c=i()*Ut,h=i.range(0,t*.6);s.push([Math.cos(c)*h,.3,Math.sin(c)*h])}return{lit:e.done(),glow:n.done(),steam:s}}function Qo(i,t=5,e=7,n=12,s=.9){let r=new At;for(let o=0;o<t;o++){let a=i.range(e,n),l=i.range(.07,.11),c=i.range(-s,s),h=i.range(-s,s),d=Ot(l*.8,l,a,5,5,!0);Yt(d,m=>{let g=(m.y+a/2)%1.1/1.1;return pn(5747290,3112262,g>.92?1:g*.35)});let u=i.range(-.12,.12),f=i.range(-.12,.12);yn(d,0,a/2,0),ve(d,m=>{let g=m.y/a;m.x+=u*a*g*g,m.z+=f*a*g*g}),r.put(d,c,0,h);let p=c+u*a,x=h+f*a;for(let m=0;m<3;m++){let g=i()*Ut,y=a*i.range(.6,1),T=y/a,v=Pt(.8,.03,.22,1,1,5,3);ve(v,E=>{E.y-=(E.x+.8)*(E.x+.8)*.25}),Yt(v,E=>pn(7327594,4168274,kt(-.8,.8,E.x))),r.put(v,c+u*a*T*T+Math.cos(g)*.7,y,h+f*a*T*T+Math.sin(g)*.7,0,-g,0)}}return r.done()}function ws(i,t=7337471,e=1){let n=new At,s=new At,r=i.int(2,4);for(let o=0;o<r;o++){let a=e*i.range(.6,1.2),l=i.range(-.4,.4),c=i.range(-.4,.4);n.add(Ot(.05*a,.07*a,.4*a,6),13625855,l,.2*a,c);let h=Pt(.24*a,.16*a,.24*a,1,1,8,5);ve(h,d=>{d.y<0&&(d.y*=.2)}),Yt(h,d=>pn(t,16777215,kt(0,.16*a,d.y)*.5)),s.put(h,l,.42*a,c)}return{lit:n.done(),glow:s.done()}}function Yu(i,t=-5.4,e=5.4,n=9.4,s=1.3,r=[16738877,16763210,16748467]){let o=new At,a=new At,l=9;for(let d of[t,e])o.add(nt(.26,n+.4,.26),Cn.dark,d,(n+.4)/2,0),o.add(nt(.7,.3,.7),10130316,d,.15,0),o.add(An(.3,.4,4),Cn.red,d,n+.6,0,0,et/4,0);let c=t,h=n;for(let d=1;d<=l+1;d++){let u=d/(l+1),f=ge(t,e,u),p=n-s*4*u*(1-u);if(o.add(je(c,h,0,f,p,0,.022,.022,4),2824720),d<=l){let x=Ur(r[d%r.length],1);o.put(x.lit,f,p-.42,0),a.put(x.glow,f,p-.42,0)}c=f,h=p}return{lit:o.done(),glow:a.done()}}var Zu=2.2,qs=3.6,jp=7.2,Wt=43.2,ni=10,zn=["jungle","temple","village","bamboo"],Qp={jungle:"Jungle River",temple:"Lost Temple",village:"Hot Spring Village",bamboo:"Moonlit Bamboo"},t0={jungle:{near:7127626,far:3971644,dirt:12160856,sand:14272398,amp:1,flat:2},temple:{near:13482350,far:10464850,dirt:13216112,sand:14468238,amp:.75,flat:8},village:{near:8830300,far:6265936,dirt:11575950,sand:11575950,amp:.6,flat:14},bamboo:{near:4889202,far:3110236,dirt:6717580,sand:6717580,amp:.8,flat:3}};function xi(i,t,e){let n=Math.abs(t)-qs;if(n<=0)return 0;let s=e/Wt*Ut,r=t0[i],o=.5+.25*Math.sin(s+t*.21)+.2*Math.sin(s*2+t*.13+1.3)+.12*Math.sin(s*3-t*.3+.7),a=kt(r.flat,r.flat+14,n)*(1.2+3.6*o)*r.amp+.05*Math.sin(s*5+t*1.7)*kt(0,2,n);if(i==="jungle"&&t>0){let l=Math.abs(t-9.4);a=ge(-1,a+.18*kt(4.8,3.3,l),kt(2.4,4.4,l))}return a}var qy=new xt,ta=new xt,Fi=new xt,Uc=(i,t,e)=>Fi.copy(qy.set(i)).lerp(ta.set(t),Ce(e,0,1));function Fc(i,t){let e=[0,.5,1.2,2.2,3.4,4.8,6.4,8.4,10.8,13.6,17,21.5,27,34,44],n=24,s=t0[t],r=e.length;for(let o of[-1,1]){let a=[],l=[],c=[];for(let d=0;d<=n;d++)for(let u=0;u<r;u++){let f=o*(qs+e[u]),p=-(d/n)*Wt,x=xi(t,f,p),m=e[u];a.push(f,x,p),Uc(s.near,s.far,kt(3,24,m)+.3*fn(f*.35,d/n*9)),m<1.5&&Fi.lerp(ta.set(s.dirt),1-kt(.15,1.5,m)),x<-.12&&Fi.lerp(ta.set(s.sand),kt(-.12,-.5,x)),c.push(Fi.r,Fi.g,Fi.b)}for(let d=0;d<n;d++)for(let u=0;u<r-1;u++){let f=d*r+u,p=f+r;o>0?l.push(f,f+1,p,f+1,p+1,p):l.push(f,p,f+1,f+1,p,p+1)}let h=new Ne;h.setAttribute("position",new ee(a,3)),h.setAttribute("color",new ee(c,3)),h.setIndex(l),h.computeVertexNormals(),i.lit.list.push(h)}}var K={};function Yy(){let i=Un(5),t=[[2067004,8837714],[2792010,11069024],[1735242,7327850],[3116847,10869834]];K.tree=t.map(e=>Ic(i,e)),K.treeBig=[Ic(i,t[0],1.5),Ic(i,t[2],1.6)],K.palm=[Pc(i),Pc(i),Pc(i)],K.bush=[Ui(i,t[0]),Ui(i,t[1]),Ui(i,t[3],1.2),Ui(i,t[1],1,16744368),Ui(i,t[0],1,16770140)],K.fern=[Zo(i),Zo(i,11856994,5224512)],K.flower=[16740259,16765503,16777215,11566079,16747069].map(e=>Wp(i,e)),K.grass=[Jo(i),Jo(i,5219642,11922530,6,.7)],K.rock=[vn(i,.9,.7,.8),vn(i,.6,.5,.7),vn(i,1.5,1.1,1.3),vn(i,.45,.32,.4,10132643,6989124,.2)],K.shroom=[Dr(i),Dr(i,16753981,1.3)],K.log=[Xp(i,2.6,.34)],K.cattail=[Hu(i),Hu(i)],K.lily=[Gu(i,!0),Gu(i,!1)],K.pillar=[Ko(i,5.2),Ko(i,6.4),Ko(i,5,!0),Ko(i,6,!0)],K.statue=[Vu(i),Vu(i,!0)],K.torch=qp(i),K.wall=[Lc(i,9,4),Lc(i,6.5,5),Lc(i,12,3)],K.zig=Yp(i),K.urn=[Wu(i),Wu(i,4165530)],K.dryBush=[Ui(i,[9083450,14275690],.9),Ui(i,[7313983,12900448],1.1)],K.dryGrass=[Jo(i,11049530,15326330,6,.7)],K.house=[Nr(i,5.5,7.5,3.1,1),Nr(i,6.5,6.5,3.2,2),Nr(i,4.5,5,2.8,1)],K.pagoda=Nr(i,6,6,3,3),K.lpost=[Xu(i,16738877),Xu(i,16763210)],K.sakura=[Dc(i),Dc(i,1.25),Dc(i,.9)],K.slantern=$p(i,1.1),K.fence=Zp(7.2,1),K.barrel=Fr(1),K.crate=jo(.9),K.onsen=[qu(i,3.3),qu(i,2.6)],K.lstring=Yu(i),K.lstringNight=Yu(i,-5.4,5.4,9.4,1.3,[12576511,16774064,10473727]),K.bamboo=[Qo(i,5),Qo(i,4,8,13,1.1),Qo(i,6,6,10,1.2),Qo(i,3,9,14,.7)],K.gshroom=[ws(i,7337471),ws(i,16747248,1.2),ws(i,10354570,.9)],K.nrock=[vn(i,1,.8,.9,7306642,5085802,.8),vn(i,1.7,1.2,1.4,6714506,5085802,.8),vn(i,.5,.35,.5,8030364,5085802,.5)],K.ngrass=[Jo(i,3111514,8379552,6,.8)],K.shrine=Nr(i,3.2,3.2,2.4,1)}var mn=(i,t,e,n,s,r=0,o=1)=>{i.lit.stamp(t.lit,e,n,s,r,o),t.glow&&i.glow.stamp(t.glow,e,n,s,r,o)};function Oc(){return{lit:new At,glow:new At,emit:[]}}function Bc(i,t=!1){let e=[],n=[];for(let s of i.lit.list){s.computeBoundingBox();let r=s.boundingBox,o=(r.min.x+r.max.x)/2;(r.max.x-r.min.x>30||o<-15||o>11.5?n:e).push(s)}return i.lit.list=[],{lit:bs(e),far:bs(n),glow:i.glow.empty?null:i.glow.done(),emit:i.emit,water:t}}function kc(i,t,e,n,s=1.4,r=.5){for(let o of[-1,1])for(let a=r;a<Wt-.4;a+=s*t.range(.7,1.4)){let l=t.pick(n);if(!l)continue;let c=o*(qs+t.range(.25,.85));i.lit.stamp(l,c,xi(e,c,-a)-.03,-a,t()*Ut,t.range(.7,1.15))}}var $u=i=>i>5&&i<13.9;function $y(i,t){let e=Un(100+i*17),n=Oc(),s="jungle";Fc(n,s),kc(n,e,s,[K.grass[0],K.grass[1],K.grass[0],K.rock[3],K.fern[0],K.flower[e.int(0,4)],K.flower[e.int(0,4)],null,null],1.25);let r=t?13:1,o=(a,l,c,h=1,d=.05)=>n.lit.stamp(a,l,xi(s,l,c)-d,c,e()*Ut,h);for(let a=0;a<11;a++){let l=-e.range(6.5,30),c=-e.range(r,Wt-1);o(e.pick(l<-16?K.treeBig.concat(K.tree):K.tree),l,c,e.range(.85,1.25),.2)}for(let a=0;a<7;a++){let l=e.range(15.5,32),c=-e.range(r,Wt-1);o(e.pick(K.tree.concat(K.treeBig)),l,c,e.range(.9,1.3),.2)}for(let a=0;a<(i===1?6:3);a++){let l=-e.range(5.2,10),c=-e.range(r,Wt-1);o(e.pick(K.palm),l,c,e.range(.85,1.1),.1)}for(let a=0;a<3;a++){let l=e.range(4.4,5.1),c=-e.range(r,Wt-1);o(e.pick(K.palm),l,c,e.range(.75,.95),.1)}for(let a=0;a<16;a++){let l=e.sign()*e.range(4.7,13);$u(l)||o(e.pick(K.bush),l,-e.range(r,Wt-1),e.range(.7,1.3),.1)}for(let a=0;a<12;a++){let l=e.sign()*e.range(4.5,9);$u(l)||o(e.pick(K.fern),l,-e.range(r,Wt-1),e.range(.8,1.4))}for(let a=0;a<16;a++){let l=e.sign()*e.range(4.4,8);$u(l)||o(e.pick(K.flower),l,-e.range(r,Wt-1),e.range(.9,1.5),0)}for(let a=0;a<6;a++){let l=-e.range(4.6,9);o(e.pick(K.rock),l,-e.range(r,Wt-1),e.range(.6,1.2),.15)}for(let a=0;a<(i===2?6:2);a++){let l=-e.range(4.5,7);o(e.pick(K.shroom),l,-e.range(r,Wt-1),e.range(.9,1.6),0)}i!==0&&o(K.log[0],-e.range(5,7),-e.range(r+2,Wt-4),1.1,0);for(let a=0;a<5;a++){let l=e.range(7,12),c=-e.range(r,Wt-1);n.lit.stamp(e.pick(K.rock),l,-.75,c,e()*Ut,e.range(.7,1.3))}for(let a=0;a<7;a++){let l=e.range(7,12.2),c=-e.range(r,Wt-1);n.lit.stamp(e.pick(K.lily),l,-.3,c,e()*Ut,e.range(.8,1.3))}for(let a=0;a<8;a++){let l=e.pick([e.range(5.3,6),e.range(12.8,13.5)]),c=-e.range(r,Wt-1);n.lit.stamp(e.pick(K.cattail),l,xi(s,l,c)-.1,c,e()*Ut,e.range(.9,1.3))}return t&&Zy(n,e),Bc(n,!0)}function Zy(i,t){let s=(o,a,l,c,h,d)=>i.lit.put(vn(t,c,h,d,9277334,6268996,.75),o,a,l,0,t()*Ut,0);for(let o of[-1,1])s(o*6.4,-1.5,-6,2.6,7,2.6),s(o*6,4.2,-6+.3,2.4,4.6,2.4),s(o*10.5,-1,-6+t.range(-1,1),3.6,6.5,3.2),s(o*15.5,-1,-6+t.range(-1.5,1.5),4.2,7.6,3.6),s(o*21.5,-1,-6+t.range(-2,2),5,8.4,4.2),s(o*28.5,-1,-6+t.range(-2,2),5.6,9,4.6),s(o*36.5,-1,-6,6,9.4,5),i.lit.stamp(K.tree[t.int(0,3)],o*9.5,8.4,-6,t()*6,.9),i.lit.stamp(K.bush[2],o*6.2,12,-6,0,1.3);let r=vs(ve(nt(16.5,2.6,4.2,6,2,2),o=>{o.y+=Math.sin(o.x*.9)*.3+fn(o.x*.6,o.z)*.5-o.x*o.x*.012,o.z+=fn(o.x*.5,o.y*2)*.5}));Yt(r,(o,a)=>(Uc(Be(9277334,.72),Be(9277334,1.1),kt(-.3,.9,a.y)),a.y>.5&&Fi.lerp(ta.set(6268996),.8),Fi)),i.lit.put(r,0,11.6,-6);for(let o=0;o<16;o++){let a=t.range(-5.6,5.6),l=t.range(.8,2.6);i.lit.add(je(a,10.5,-6+t.range(-1.4,1.4),a+t.range(-.2,.2),10.5-l,-6+t.range(-1.4,1.4),.05,.03,4),t.pick([5219642,7127626,3968820])),i.lit.stamp(K.grass[1],a,10.5-l-.2,-6,0,.9,-.9)}for(let o=0;o<8;o++)i.lit.stamp(K.bush[t.int(0,2)],t.range(-7,7),12.7,-6+t.range(-1.5,1.5),0,t.range(.8,1.4))}function Jy(i,t){let e=Un(200+i*13),n=Oc(),s="temple";Fc(n,s);let r=t?13:1;for(let l of[-1,1])for(let c=0;c<24;c++){let h=nt(.55,.36,1.68),d=e.pick([14076072,12891540,12101766]);Ze(h,Be(d,.78),d),n.lit.put(h,l*(qs+.3),.14,-(c+.5)*1.8)}kc(n,e,s,[K.dryGrass[0],K.dryGrass[0],K.rock[3],null,null,null],1.6);let o=(l,c,h,d=1,u=.05,f)=>n.lit.stamp(l,c,xi(s,c,h)-u,h,f===void 0?e()*Ut:f,d),a=i===1?-1:i===2?1:0;a&&n.lit.stamp(K.zig,a*22,xi(s,a*22,-21.6)-.4,-21.6,a<0?0:et,1);for(let l of[-1,1])for(let c=0;c<6;c++){let h=-(3.6+c*7.2);if(h>-r)continue;let d=(c+(l>0?1:0)+i)%3;d===0?o(e.pick(e.chance(.3)?[K.pillar[2],K.pillar[3]]:[K.pillar[0],K.pillar[1]]),l*5.9,h,1,0,0):d===1?o(K.statue[e.chance(.15)?1:0],l*5.7,h,1,0,l>0?-et/2+.25:et/2-.25):(mn(n,K.torch,l*4.9,0,h,0,1.1),n.emit.push({t:"ember",x:l*4.9,y:3,z:h}))}for(let l=0;l<4;l++){let c=e.sign();if(a===c)continue;let h=c*e.range(9.5,13),d=-e.range(r+4,Wt-5);o(e.pick(K.wall),h,d,1,.05,e.range(-.25,.25))}for(let l=0;l<7;l++){let c=e.sign()*e.range(7.5,11);o(e.pick(K.urn),c,-e.range(r,Wt-1),e.range(.8,1.3),0)}for(let l=0;l<12;l++){let c=e.sign()*e.range(4.8,14);o(e.pick(K.dryBush),c,-e.range(r,Wt-1),e.range(.7,1.2),.1)}for(let l=0;l<8;l++){let c=e.sign(),h=c*e.range(13,34);a===c&&Math.abs(h)<34||o(e.pick(K.tree),h,-e.range(r,Wt-1),e.range(.9,1.3),.2)}for(let l=0;l<5;l++){let c=e.sign(),h=c*e.range(7,12);a!==c&&o(e.pick(K.palm),h,-e.range(r,Wt-1),e.range(.85,1.15),.1)}for(let l=0;l<6;l++){let c=e.sign()*e.range(5,12);o(e.pick(K.rock),c,-e.range(r,Wt-1),e.range(.5,1),.15)}return t&&Ky(n,e),Bc(n)}function Ky(i,t){let n={a:14076072,b:12101766,c:10128236,gold:15906354};for(let r of[-1,1]){for(let l=0;l<7;l++)for(let c=0;c<15;c++){let h=nt(2.34,1.2,2+t.range(-.12,.12)),d=t.pick([n.a,n.b,n.b,n.c]);Ze(h,Be(d,.78),d),i.lit.put(h,r*(6.6+c*2.4+(l%2?2.4/2:0)),1.25/2+l*1.25-.3,-6+t.range(-.05,.05))}for(let l=0;l<8;l++)i.lit.add(nt(1.5,1,2.2),l%2?n.a:n.b,r*(7.4+l*4.8),8.9,-6);i.lit.add(nt(3,11.4,3,1,4,1),n.a,r*5.6,5.4,-6),i.lit.add(nt(3.4,.6,3.4),n.gold,r*5.6,.9,-6),i.lit.add(nt(3.4,.5,3.4),n.gold,r*5.6,9.2,-6),i.lit.add(nt(3.6,.9,3.6),n.b,r*5.6,.3,-6),mn(i,K.torch,r*4.6,0,-6+2.6,0,1.25),i.emit.push({t:"ember",x:r*4.6,y:3.4,z:-6+2.6}),i.lit.stamp(K.statue[1],r*5.6,11.1,-6,r>0?-et/2:et/2,1.1)}let s=nt(15,2,3.2,6,1,1);Ze(s,n.b,n.a),i.lit.put(s,0,12.1,-6),i.lit.add(nt(15.6,.45,3.6,6,1,1),n.gold,0,13.3,-6),i.lit.add(nt(13.5,.3,3.4,6,1,1),n.gold,0,11.05,-6),i.lit.add(Ot(.95,.95,.3,16),n.gold,0,12.1,-6+1.7,et/2,0,0),i.lit.add(Ot(.55,.55,.34,16),16770688,0,12.1,-6+1.72,et/2,0,0);for(let r=0;r<8;r++){let o=r/8*Ut;i.lit.add(nt(.2,.55,.16),n.gold,Math.cos(o)*1.35,12.1+Math.sin(o)*.72,-6+1.66,0,0,o-et/2)}}function jy(i,t){let e=Un(300+i*19),n=Oc(),s="village";Fc(n,s);let r=t?14:1,o=(c,h,d,u=1,f=.03,p)=>n.lit.stamp(c,h,xi(s,h,d)-f,d,p===void 0?e()*Ut:p,u);for(let c of[-1,1])for(let h=0;h<6;h++){if((h+i+(c>0?1:0))%3===0)continue;let d=-(3.6+h*7.2);d>-r+3||n.lit.stamp(K.fence,c*(qs+.45),0,d,0,1)}kc(n,e,s,[K.grass[0],K.flower[0],K.flower[2],null,null,null],1.8);for(let c of[-1,1])for(let h=0;h<4;h++){let d=-(5.4+h*10.8+(c>0?5.4:0));d>-r||d<-Wt+1||mn(n,K.lpost[(h+(c>0?1:0))%2],c*4.75,0,d,c>0?et:0,1)}i!==1&&!t&&mn(n,K.lstring,0,0,-21.6,0,1);let a=(c,h)=>{if(h==="houses"){let d=[-9,-24,-37];for(let u=0;u<3;u++){if(d[u]>-r-3)continue;let f=u===1?K.house[1]:K.house[u?2:0];mn(n,f,c*(11.5+(u===1?1.5:0)),0,d[u],0,1)}for(let u=0;u<5;u++){let f=c*e.range(6.2,8),p=-e.range(r,Wt-1);n.lit.stamp(e.pick([K.barrel,K.crate,K.barrel]),f,0,p,e()*3,e.range(.9,1.2)),e.chance(.5)&&n.lit.stamp(K.crate,f+.9,0,p+.3,e()*3,.8)}for(let u=0;u<2;u++)o(e.pick(K.sakura),c*e.range(6.5,8.5),-e.range(r+2,Wt-2)|0,e.range(.9,1.1),.1)}else if(h==="onsen"){let d=[[10,-12,0],[10.6,-32,1]];for(let u of d){if(u[1]>-r-4)continue;let f=K.onsen[u[2]];mn(n,f,c*u[0],0,u[1],0,1);for(let p of f.steam)n.emit.push({t:"steam",x:c*u[0]+p[0],y:.4,z:u[1]+p[2]})}for(let u=0;u<4;u++)o(e.pick(K.sakura),c*e.range(6.3,7.6),-(4+u*10+e.range(-1.5,1.5)),e.range(.9,1.2),.1);for(let u=0;u<3;u++)mn(n,K.slantern,c*e.range(6,7),0,-e.range(r,Wt-2),0,1);mn(n,K.house[2],c*19,xi(s,c*19,-22)-.2,-22,0,1.1)}else{for(let d=0;d<6;d++)o(e.pick(K.sakura),c*e.range(6.4,13),-(3+d*7+e.range(-1.5,1.5)),e.range(.95,1.35),.1);-22<-r&&mn(n,K.pagoda,c*17.5,xi(s,c*17.5,-22)-.2,-22,0,1.15);for(let d=0;d<3;d++)mn(n,K.slantern,c*e.range(5.8,6.8),0,-e.range(r,Wt-2),0,1)}},l=[["houses","houses"],["houses","onsen"],["grove","houses"]][i%3];a(-1,l[0]),a(1,l[1]);for(let c=0;c<12;c++){let h=e.sign()*e.range(18,36);o(e.pick(e.chance(.5)?K.sakura:K.tree),h,-e.range(1,Wt-1),e.range(1,1.5),.2)}for(let c=0;c<10;c++){let h=e.sign()*e.range(4.8,6.2);o(e.pick([K.bush[3],K.bush[1],K.flower[0],K.flower[2]]),h,-e.range(r,Wt-1),e.range(.6,.9),.05)}return t&&Qy(n,e),Bc(n)}function Qy(i,t){for(let a of[-1,1]){let l=Ot(.5,.58,11.6,12,3);Ze(l,Be(14239294,.75),14239294),i.lit.put(l,a*5.4,5.8,-6),i.lit.add(Ot(.72,.78,.9,12),3810328,a*5.4,.45,-6);for(let c=0;c<17;c++){let h=a*(7+c*2.1),d=5.2+c%2*.5,u=nt(1.95,d,.3),f=t.pick([9067060,8146732,9855802]);Ze(u,Be(f,.7),f),i.lit.put(u,h,d/2-.3,-6+t.range(-.04,.04)),i.lit.add(An(.6,.7,4),3810328,h,d+.05,-6,0,et/4,0,1.6,1,.4)}i.lit.add(nt(36,.35,.45,8,1,1),3810328,a*24.5,3.6,-6+.2),i.lit.add(nt(36,.35,.45,8,1,1),3810328,a*24.5,1.4,-6+.2);for(let c of[1.5,3.3]){let h=Ur(c===1.5?16763210:16738877,1.5);i.lit.put(h.lit,a*c,8.55,-6),i.glow.put(h.glow,a*c,8.55,-6),i.lit.add(je(a*c,9.6,-6,a*c,9.05,-6,.025),3810328)}i.lit.stamp(K.sakura[1],a*9.5,0,-6-3.5,t()*6,1.5),i.lit.stamp(K.sakura[0],a*15,0,-6-4.5,t()*6,1.4)}let r=nt(16.5,.85,1.5,10,1,1);ve(r,a=>{a.y+=a.x*a.x*.016}),Rn(r,3810328),i.lit.put(r,0,12,-6);let o=nt(15.2,.55,1.1,10,1,1);ve(o,a=>{a.y+=a.x*a.x*.016}),Rn(o,14239294),i.lit.put(o,0,11.35,-6),i.lit.add(nt(13.4,.7,.8,4,1,1),14239294,0,9.9,-6),i.lit.add(nt(1.5,1.2,.3),15906354,0,10.75,-6+.45),i.lit.add(nt(1.2,.9,.34),3810328,0,10.75,-6+.47)}function tv(i,t){let e=Un(400+i*23),n=Oc(),s="bamboo";Fc(n,s);let r=t?13:1,o=(a,l,c,h=1,d=.05)=>n.lit.stamp(a,l,xi(s,l,c)-d,c,e()*Ut,h);for(let a of[-1,1]){let l=Ot(.1,.1,Wt,6,24);Yt(l,c=>Uc(8374890,4165458,(c.y+Wt/2)%2.4/2.4>.93?1:.2)),n.lit.put(l,a*(qs+.22),.14,-Wt/2,et/2,0,0);for(let c=0;c<12;c++)n.lit.add(Ot(.07,.07,.5,5),4165458,a*(qs+.38),.2,-(1.8+c*3.6))}kc(n,e,s,[K.ngrass[0],K.ngrass[0],K.nrock[2],null,null],1.5);for(let a=0;a<30;a++){let l=e.sign()*(4.9+e()*e()*20),c=-e.range(r,Wt-.5);o(e.pick(K.bamboo),l,c,e.range(.8,1.25),.1)}for(let a of[-1,1])for(let l=0;l<4;l++){let c=-(5.4+l*10.8+(a>0?5.4:0));c>-r||c<-Wt+1||mn(n,K.slantern,a*4.7,0,c,0,1.15)}for(let a=0;a<(i===1?16:9);a++){let l=e.sign()*e.range(4.4,9),c=-e.range(r,Wt-1);mn(n,e.pick(K.gshroom),l,xi(s,l,c)-.02,c,e()*6,e.range(.8,1.6))}for(let a=0;a<(i===1?9:4);a++)o(e.pick(K.nrock),e.sign()*e.range(5,12),-e.range(r,Wt-1),e.range(.7,1.4),.2);for(let a=0;a<10;a++)o(e.pick(K.ngrass),e.sign()*e.range(4.5,8),-e.range(r,Wt-1),e.range(.9,1.5),0);if(i===1&&!t&&mn(n,K.lstringNight,0,0,-21.6,0,1),i===2){let a=e.sign();mn(n,K.shrine,a*8.6,0,-22,0,1),mn(n,K.lpost[1],a*6.2,0,-19.5,a>0?et:0,1),mn(n,K.lpost[1],a*6.2,0,-24.5,a>0?et:0,1)}for(let a=0;a<8;a++)o(e.pick(K.tree),e.sign()*e.range(20,36),-e.range(1,Wt-1),e.range(1.1,1.6),.2);return t&&ev(n,e),Bc(n)}function ev(i,t){let n=vs(new Us(6.6,1.05,7,28));Yt(n,(s,r)=>(Uc(6714506,10135740,kt(-.4,.9,r.y)),r.y>.5&&Fi.lerp(ta.set(5085802),.7),Fi)),i.lit.put(n,0,4.6,-6);for(let s of[-1,1]){for(let r=0;r<9;r++)for(let o=0;o<16;o++){let a=s*(7.4+o*2.2+(r%2?1.1:0));if(Math.hypot(a,r*1.1+.5-4.6)<6.9)continue;let l=nt(2.14,1.05,1.5+t.range(-.1,.1)),c=t.pick([7306642,6714506,8030364]);Ze(l,Be(c,.75),c),i.lit.put(l,a,.25+r*1.1,-6)}for(let r=0;r<9;r++)i.lit.add(Pt(2.2,.16,.9,1,1,6,4),5085802,s*(8+r*4),9.95,-6);for(let r=0;r<12;r++)i.lit.stamp(t.pick(K.bamboo),s*(7+r*2.8+t()),0,-6-2.5+t.range(-.8,.8),t()*6,t.range(1.1,1.5));mn(i,K.slantern,s*4.9,0,-6+2.2,0,1.5),mn(i,K.gshroom[0],s*5.6,0,-6+3.2,0,1.6)}}var nv={jungle:$y,temple:Jy,village:jy,bamboo:tv};function iv(){let i=new xn({fog:!0,uniforms:lc.merge([St.fog,{uC1:{value:new xt(3127241)},uC2:{value:new xt(8381414)},uFoam:{value:new xt(16777215)},uZoff:{value:0}}]),vertexShader:`
      uniform vec2 uBend; uniform float uZoff; varying vec2 vP; varying float vFogDepth;
      void main(){
        vP = vec2(position.x, position.z - uZoff);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        float bz = mvPosition.z; mvPosition.x += uBend.x * bz * bz; mvPosition.y -= uBend.y * bz * bz;
        gl_Position = projectionMatrix * mvPosition;
        vFogDepth = -mvPosition.z;
      }`,fragmentShader:`
      uniform float uTime; uniform vec3 uC1, uC2, uFoam; uniform vec3 fogColor; uniform float fogNear, fogFar; varying vec2 vP; varying float vFogDepth;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
      void main(){
        vec2 p = vP;
        float n1 = noise(p * 0.5 + vec2(0.0, uTime * 0.8));
        float n2 = noise(p * 1.3 + vec2(uTime * 0.25, uTime * 1.3));
        vec3 col = mix(uC1, uC2, smoothstep(0.25, 0.8, n1 * 0.6 + n2 * 0.4));
        float sp = smoothstep(0.74, 0.8, n2 * 0.5 + noise(p * 3.1 + vec2(0.0, uTime * 2.0)) * 0.5);
        float st = smoothstep(0.9, 0.97, noise(vec2(p.x * 2.4, p.y * 0.22 + uTime * 1.5)));
        col += uFoam * (sp * 0.55 + st * 0.3);
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
        gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, smoothstep(fogNear, fogFar, vFogDepth));
      }`});return i.uniforms.uBend=Ni,i.uniforms.uTime=qo,i}var Nc=class{constructor(){this.root=new Me,re.scene.add(this.root),Yy();let t=Op(re.renderer);this.groundMat={};for(let s of zn)t[s].repeat.set(1,Wt/jp),this.groundMat[s]=ei(new cs({map:t[s]}),"ground");let e=new Xn(jp,Wt,4,24);e.rotateX(-et/2),e.translate(0,0,-Wt/2),this.groundGeo=e;let n=new Xn(9.4,Wt,5,24);n.rotateX(-et/2),n.translate(9.4,-.32,-Wt/2),this.waterGeo=n,this.waterMat=iv(),this.variants={};for(let s of zn){this.variants[s]=[];for(let r=0;r<4;r++)this.variants[s].push(null)}this.chunks=new Map,this.emitters=[]}*buildSteps(){for(let t of zn)for(let e=0;e<4;e++)this.variants[t][e]=nv[t](e,e===3),yield(zn.indexOf(t)*4+e+1)/16}biomeIndex(t){return t<=0?0:Math.floor(t/ni)%4}biomeAtDist(t){return zn[this.biomeIndex(Math.floor(t/Wt))]}variantIndex(t){if(t>0&&t%ni===0)return 3;let e=s=>{let r=Math.imul(s+7,2654435761)>>>0;return r=(r^r>>>15)>>>0,r%3},n=e(t);return t>0&&(t-1)%ni!==0&&e(t-1)===n&&(n=(n+1)%3),n}makeChunk(t){let e=zn[this.biomeIndex(t)],n=this.variantIndex(t),s=this.variants[e][n],r=new Me;r.position.z=-t*Wt;let o=new le(this.groundGeo,this.groundMat[e]);o.receiveShadow=!0,r.add(o);let a=new le(s.lit,oe.lit2);if(a.castShadow=!0,a.receiveShadow=!0,r.add(a),s.far){let l=new le(s.far,oe.lit2);l.receiveShadow=!0,r.add(l)}if(s.glow){let l=new le(s.glow,oe.glow);r.add(l)}if(s.water){let l=new le(this.waterGeo,this.waterMat),c=t%12*Wt;l.onBeforeRender=(h,d,u,f,p)=>{p.uniforms.uZoff.value=c,p.uniformsNeedUpdate=!0},r.add(l)}return r.userData={i:t,emit:s.emit,biome:e},this.root.add(r),r}reset(){for(let t of this.chunks.values())this.root.remove(t);this.chunks.clear()}update(t){this.root.position.z=t;let e=Math.floor(t/Wt),n=e-1,s=e+4;for(let[h,d]of this.chunks)(h<n||h>s)&&(this.root.remove(d),this.chunks.delete(h));for(let h=n;h<=s;h++)this.chunks.has(h)||this.chunks.set(h,this.makeChunk(h));let r=ni*Wt,o=Math.round(t/r),a=o*r,l=zn[this.biomeIndex(Math.max(0,(o-1)*ni))],c=zn[this.biomeIndex(o*ni)];o<=0?Tc(Ws.jungle,Ws.jungle,0):Tc(Ws[l],Ws[c],kt(a-34,a+10,t))}nearEmitters(t,e){e.length=0;for(let n of this.chunks.values())for(let s of n.userData.emit){let r=n.userData.i*Wt-s.z;r>t-5&&r<t+70&&e.push(s,r)}return e}};var sv=`
  attribute float aSize; attribute vec4 aColor; uniform vec2 uBend; uniform float uScale; varying vec4 vColor;
  void main(){
    vColor = aColor;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float bz = mv.z; mv.x += uBend.x * bz * bz; mv.y -= uBend.y * bz * bz;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), 256.0);
  }`,rv=`
  varying vec4 vColor; uniform float uSoft;
  void main(){
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, uSoft, d);
    if (a * vColor.a < 0.004) discard;
    gl_FragColor = vec4(vColor.rgb, vColor.a * a);
    #include <colorspace_fragment>
  }`,zc=class{constructor(t,e){this.n=t,this.head=0,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*4),this.size=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.max=new Float32Array(t),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.a0=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t),this.wob=new Float32Array(t);let n=new Ne;n.setAttribute("position",new gn(this.pos,3).setUsage(zs)),n.setAttribute("aColor",new gn(this.col,4).setUsage(zs)),n.setAttribute("aSize",new gn(this.size,1).setUsage(zs)),this.mat=new xn({vertexShader:sv,fragmentShader:rv,transparent:!0,depthWrite:!1,blending:e?Co:gs,uniforms:{uBend:Ni,uScale:{value:600},uSoft:{value:e?0:.3}}}),this.points=new oo(n,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=e?11:10,this.geo=n}emit(t,e,n,s,r,o,a,l,c,h,d=1,u=0,f=0,p=0){let x=this.head;this.head=(this.head+1)%this.n;let m=x*3,g=x*4;this.pos[m]=t,this.pos[m+1]=e,this.pos[m+2]=n,this.vel[m]=s,this.vel[m+1]=r,this.vel[m+2]=o,this.life[x]=a,this.max[x]=a,this.s0[x]=l,this.s1[x]=c,this.a0[x]=d,this.grav[x]=u,this.drag[x]=f,this.wob[x]=p,this.col[g]=h.r,this.col[g+1]=h.g,this.col[g+2]=h.b,this.col[g+3]=d}update(t,e){let{n,pos:s,vel:r,life:o,max:a,size:l,col:c}=this;for(let h=0;h<n;h++){if(o[h]<=0){l[h]!==0&&(l[h]=0);continue}o[h]-=t;let d=h*3,u=1-Math.max(0,o[h])/a[h];if(r[d+1]-=this.grav[h]*t,this.drag[h]){let m=Math.exp(-this.drag[h]*t);r[d]*=m,r[d+1]*=m,r[d+2]*=m}let f=0,p=0;this.wob[h]&&(f=Math.sin(e*2.3+h*1.7)*this.wob[h],p=Math.cos(e*1.9+h*2.9)*this.wob[h]*.6),s[d]+=(r[d]+f)*t,s[d+1]+=(r[d+1]+p)*t,s[d+2]+=r[d+2]*t,l[h]=this.s0[h]+(this.s1[h]-this.s0[h])*u;let x=u<.12?u/.12:u>.6?(1-u)/.4:1;c[h*4+3]=this.a0[h]*x,o[h]<=0&&(l[h]=0)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aColor.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0}clear(){this.life.fill(0),this.size.fill(0)}},bn=i=>new xt(i),Ie={dust:bn(14271130),dustNight:bn(5926031),white:bn(16777215),gold:bn(16767050),orange:bn(16751150),leaf1:bn(9425487),leaf2:bn(14271034),petal:bn(16757713),petal2:bn(16769516),fire:bn(13631338),ember:bn(16747054),steam:bn(16777215),blue:bn(9427199),green:bn(8257418),pink:bn(16744384),red:bn(16734810),mote:bn(16771496)},vt=(i,t)=>i+Math.random()*(t-i),Hc=class{constructor(t){this.soft=new zc(420,!1),this.add=new zc(420,!0),t.add(this.soft.points,this.add.points),this.t=0,this.amb=0,this.em=[]}setScale(t){this.soft.mat.uniforms.uScale.value=t,this.add.mat.uniforms.uScale.value=t}dust(t,e,n,s=6,r=.5,o=Ie.dust){for(let a=0;a<s;a++)this.soft.emit(t+vt(-r,r),e+vt(0,.15),n+vt(-r,r),vt(-1.2,1.2),vt(.4,1.6),vt(-.5,1.5),vt(.35,.7),vt(.25,.4),vt(.7,1.1),o,.55,1.5,2)}sparkle(t,e,n,s=8,r=Ie.gold,o=3){for(let a=0;a<s;a++){let l=Math.random()*6.283,c=vt(-.6,1.2),h=vt(.5,1)*o;this.add.emit(t,e,n,Math.cos(l)*h,c*h+1,Math.sin(l)*h,vt(.3,.6),vt(.28,.45),.02,r,1,4,2.5)}}burst(t,e,n,s,r=26,o=6){for(let a=0;a<r;a++){let l=Math.random()*6.283,c=vt(-.3,1),h=vt(.4,1)*o;this.soft.emit(t,e,n,Math.cos(l)*h,c*h+2,Math.sin(l)*h*.6,vt(.6,1.2),vt(.2,.34),vt(.1,.2),s[a%s.length],1,9,1.2)}}poof(t,e,n,s=14){for(let r=0;r<s;r++){let o=Math.random()*6.283,a=vt(1,3.5);this.soft.emit(t+vt(-.4,.4),e+vt(0,1.4),n,Math.cos(o)*a,vt(.5,3),Math.sin(o)*a*.5,vt(.4,.8),vt(.5,.8),vt(1.3,2),Ie.white,.75,0,3)}}trail(t,e,n,s){this.add.emit(t+vt(-.25,.25),e+vt(0,.5),n+vt(0,.4),vt(-.3,.3),vt(.2,1),vt(1,3),vt(.3,.55),vt(.2,.34),.02,s,.9,0,1)}confettiCols(){return[Ie.gold,Ie.pink,Ie.blue,Ie.green,Ie.orange,Ie.white]}ambient(t,e,n,s){this.amb+=t;let r=.05;for(;this.amb>r;){this.amb-=r;let o=vt(-10,10),a=vt(-46,3)-n,c=Math.random()<e.t?e.b:e.a;c==="jungle"?Math.random()<.5?this.soft.emit(o,vt(3,7),a,vt(-.5,.5),vt(-.9,-.4),vt(-.3,.3),vt(3,5),vt(.13,.2),vt(.13,.2),Math.random()<.6?Ie.leaf1:Ie.leaf2,.9,0,0,.9):this.add.emit(o,vt(.4,3.5),a,vt(-.2,.2),vt(0,.3),0,vt(1.5,3),.02,vt(.08,.13),Ie.mote,.55,0,0,.4):c==="temple"?this.add.emit(o,vt(.3,4.5),a,vt(-.3,.3),vt(0,.35),0,vt(2,3.5),.02,vt(.09,.16),Ie.mote,.6,0,0,.5):c==="village"?Math.random()<.8&&this.soft.emit(o,vt(3,7.5),a,vt(-1.2,-.3),vt(-1.1,-.5),vt(-.2,.4),vt(3.5,5.5),vt(.11,.17),vt(.11,.17),Math.random()<.5?Ie.petal:Ie.petal2,.95,0,0,1.1):Math.random()<.85&&this.add.emit(o,vt(.4,4),a,vt(-.3,.3),vt(-.1,.2),vt(-.2,.2),vt(2.5,4.5),vt(.14,.24),.05,Ie.fire,.95,0,0,1.4)}for(let o=0;o<s.length;o+=2){let a=s[o],l=s[o+1];a.t==="steam"?Math.random()<t*9&&this.soft.emit(a.x+vt(-.6,.6),a.y,-l+vt(-.6,.6),vt(-.15,.15),vt(.7,1.3),0,vt(2.2,3.4),vt(.5,.8),vt(1.8,2.8),Ie.steam,.32,0,.3,.3):a.t==="ember"&&Math.random()<t*14&&this.add.emit(a.x+vt(-.12,.12),a.y,-l+vt(-.12,.12),vt(-.3,.3),vt(1,2.2),vt(-.2,.2),vt(.6,1.3),vt(.13,.22),.02,Ie.ember,1,-.5,.5,.5)}}update(t){this.t+=t,this.soft.update(t,this.t),this.add.update(t,this.t)}clear(){this.soft.clear(),this.add.clear()}};var ji={magnet:{name:"Magnet",color:16730972,base:8,desc:"Pulls in every orange nearby"},shield:{name:"Bubble",color:5227519,base:14,desc:"Saves you from one bonk"},x2:{name:"Double Score",color:16763176,base:9,desc:"Twice the points"},spring:{name:"Super Jump",color:5625962,base:9,desc:"Jump over almost anything"},fly:{name:"Balloons",color:16743104,base:6.5,desc:"Float above it all"}},Qi=Object.keys(ji),Wc=(i,t)=>ji[i].base*(1+.22*(t||0)),ov=new xt,av=new xt,lv=new xt,cv=(i,t,e)=>lv.copy(ov.set(i)).lerp(av.set(t),Ce(e,0,1));function hv(){let i=new At,t=Pt(.29,.265,.29,1,1,14,10);Yt(t,n=>cv(16742930,16761395,kt(-.2,.26,n.y))),i.put(t),i.add(Ot(.02,.028,.07,6),5929506,0,.28,0);let e=Pt(.15,.018,.075,1,1,8,5);return ve(e,n=>{n.y+=n.x*n.x*1.2}),i.add(e,5816890,.13,.3,0,0,.3,.3),i.done()}var Gc=class{constructor(t){this.max=300,this.mat=ei(new Pi({vertexColors:!0,roughness:.35,metalness:0,emissive:16742912,emissiveIntensity:.38}),"orange"),this.mesh=new ro(hv(),this.mat,this.max),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.instanceMatrix.setUsage(zs),t.add(this.mesh),this.list=[],this.dummy=new sn}add(t,e,n){this.list.push({d:t,x:e,y:n,pull:0})}reset(){this.list.length=0,this.mesh.count=0}update(t,e,n,s,r,o,a){let l=this.list,c=this.dummy,h=0,d=0,u=1-Math.exp(-15*t);for(let f=0;f<l.length;f++){let p=l[f],x=p.d-n;if(!(x<-4)){if(o&&x<17&&x>-2.5&&Math.abs(p.x-s)<6.6&&Math.abs(p.y-r)<4&&(p.pull=1),p.pull&&(p.x+=(s-p.x)*u,p.y+=(r+.5-p.y)*u,p.d+=(n+.2-p.d)*u),Math.abs(p.d-n)<1&&Math.abs(p.x-s)<.95&&Math.abs(p.y-(r+.5))<1.05){a(p);continue}l[d++]=p,x<150&&h<this.max&&(c.position.set(p.x,p.y+Math.sin(e*3+p.d*.4)*.06,-p.d),c.rotation.set(0,e*3.4+p.d*.55,.22),c.scale.setScalar(p.pull?.8:1),c.updateMatrix(),this.mesh.setMatrixAt(h++,c.matrix))}}l.length=d,this.mesh.count=h,this.mesh.instanceMatrix.needsUpdate=!0}};function uv(i){let t=new Me,e=new At,n=ji[i];if(i==="magnet"){e.add($e(.25,.09,8,16,et),16726863,0,-.05,0,0,0,et);for(let l of[-1,1])e.add(Ot(.09,.09,.16,12),16726863,l*.25,.03,0),e.add(Ot(.092,.092,.13,12),16053496,l*.25,.175,0)}else if(i==="shield"){e.add(Ji(.24,.11,.08),16777215,0,0,0);let l=new le(De(.4,18,12),oe.bubble);t.add(l)}else if(i==="x2")e.add(Ji(.4,.18,.1),16763176,0,0,0),e.add(Ji(.2,.09,.06),16777215,0,0,.09),e.add(Ji(.2,.09,.06),16777215,0,0,-.09);else if(i==="spring"){let l=[];for(let c=0;c<=40;c++){let h=c/40*Ut*3.5;l.push([Math.cos(h)*.2,-.24+c/40*.44,Math.sin(h)*.2])}e.add(Mc(l,.045,60,6),10134706),e.add(Ot(.27,.27,.06,14),4180575,0,-.27,0),e.add(Ot(.27,.27,.06,14),4180575,0,.23,0),e.add(An(.16,.2,10),16777215,0,.38,0)}else{let l=[16730972,16765503,3524336],c=[[-.2,.1,0],[.2,.14,.05],[0,.34,-.05]];for(let h=0;h<3;h++)e.add(Pt(.19,.23,.19,1,1,12,10),l[h],c[h][0],c[h][1],c[h][2]),e.add(je(0,-.4,0,c[h][0],c[h][1]-.22,c[h][2],.008,.008,4),16777215)}let s=new le(e.done(),oe.charShiny);s.castShadow=!0,t.add(s);let r=new le(Rn($e(.56,.035,6,28),n.color),oe.glow);r.rotation.x=et/2,r.position.y=-.55;let o=new le(Rn($e(.62,.02,5,28),16777215),oe.glow),a=new Me;return a.add(s),t.add(a,r,o),t.userData={spin:a,ring:r,ring2:o},t}var Vc=class{constructor(t){this.parent=t,this.list=[],this.models={};for(let e of Qi)this.models[e]=uv(e)}add(t,e,n,s){let o=this.models[t].clone(!0);o.userData={spin:o.children.find(a=>a.isGroup),ring2:o.children[o.children.length-1]},o.position.set(n,s,-e),this.parent.add(o),this.list.push({id:t,d:e,x:n,y:s,m:o})}reset(){for(let t of this.list)this.parent.remove(t.m);this.list.length=0}update(t,e,n,s,r,o){let a=this.list,l=0;for(let c=0;c<a.length;c++){let h=a[c],d=h.d-n;if(d<-5){this.parent.remove(h.m);continue}if(Math.abs(d)<1.1&&Math.abs(h.x-s)<1&&Math.abs(h.y-(r+.5))<1.4){this.parent.remove(h.m),o(h);continue}a[l++]=h,h.m.position.y=h.y+Math.sin(e*2.6+h.d)*.12;let u=h.m.userData;u.spin&&(u.spin.rotation.y=e*2.4),u.ring2&&(u.ring2.rotation.x=e*1.7,u.ring2.rotation.y=e*1.1)}a.length=l}};var $s=1.5,ii=3.4,dv=new xt,fv=new xt,na=new xt,_i=(i,t,e)=>na.copy(dv.set(i)).lerp(fv.set(t),Ce(e,0,1)),hn={d:5913122,m:9067830,l:13144922,ll:14858110},Ee={a:14273451,b:12364680,c:10259564,gold:15906354};var ea={a:8835180,b:5217624,c:3501892};function ia(i,t,e=12){let n=Ot(i,i,t,e,1);return Yt(n,(s,r)=>Math.abs(r.y)>.9?_i(15122824,12159570,(Math.sin(Math.hypot(s.x,s.z)/i*9)*.5+.5)*.7):_i(6176549,9397305,.5+.5*fn(s.y*2.5,Math.atan2(s.z,s.x)*2.2))),yn(n,0,0,0,0,0,et/2)}function ts(i,t,e=6,n=!1){let s=Ot(i,i,t,e,Math.max(2,Math.round(t/.5)));return Yt(s,(r,o)=>{if(Math.abs(o.y)>.9)return na.set(14280872);let a=(r.y+t/2+.2)%.9/.9;return _i(n?ea.b:ea.a,ea.c,a>.9?1:a*.3)}),s}function pv(i,t,e,n,s){let r=i/2,o=[-r,0,0,r,0,0,-r,t,-e,r,t,-e,-r,0,-e,r,0,-e],a=[0,1,3,0,3,2,0,2,4,1,5,3,2,3,5,2,5,4],l=new Ne;l.setAttribute("position",new ee(o,3)),l.setIndex(a);let c=vs(l);return Yt(c,(h,d)=>d.y>.5?na.set(n):na.set(s)),c}function mv(i,t){let e=new At,n=new At;if(i==="jungle"){e.put(ia(.4,2),0,.4,0);let s=Pt(.75,.07,.3,1,1,10,5);e.add(s,7321924,-.15,.78,0),e.add(Pt(.35,.05,.22,1,1,8,4),8834130,.6,.77,.05),e.put(Dr(t,15026253,.9),.45,.76,-.05),e.put(Dr(t,16753981,.6),-.55,.78,.1),e.add(je(-.75,.5,.25,-.95,.95,.5,.09,.05,6),7030570),e.add(Pt(.2,.03,.1,1,1,6,4),7127626,-1,1,.55,0,.5,.6);for(let r of[-1,1])e.put(vn(t,.2,.16,.22,10132643,6989124,.3),r*.82,-.02,.4)}else if(i==="temple"){let s=ys(1.96,.62,.66,.05,1);Ze(s,Ee.c,Ee.a),e.put(s,0,.31,0),e.add(nt(2.04,.12,.74),Ee.gold,0,.67,0),e.add(nt(1.9,.07,.6),Ee.a,0,.75,0);for(let r=-2;r<=2;r++)e.add(nt(.26,.3,.04),Ee.c,r*.38,.32,.335),e.add(nt(.12,.12,.05),Ee.gold,r*.38,.32,.345,0,0,et/4)}else if(i==="village"){let s=nt(1.94,.52,.66);Ze(s,Be(hn.l,.75),hn.l),e.put(s,0,.26,0);for(let r of[-1,0,1])e.add(nt(.1,.56,.7),hn.d,r*.92,.28,0);e.add(nt(1.98,.08,.7),hn.m,0,.5,0),e.add(nt(1.98,.08,.7),hn.m,0,.06,0);for(let r=0;r<9;r++){let o=De(.165,8,6);Yt(o,a=>_i(16747039,16761405,kt(-.16,.16,a.y))),e.put(o,-.76+r*.19,.6+r%2*.05,(r%3-1)*.16)}for(let r=0;r<4;r++){let o=De(.165,8,6);Yt(o,a=>_i(16747039,16761405,kt(-.16,.16,a.y))),e.put(o,-.5+r*.34,.76,0)}}else{for(let r of[-1,1])e.put(ts(.085,.95,6,!0),r*.88,.47,0);for(let r=0;r<4;r++)e.put(ts(.075,2.05,6),0,.14+r*.19,r%2?.07:-.07,0,0,et/2);for(let r of[-1,1])for(let o of[.25,.6])e.add($e(.13,.025,4,8),14270602,r*.88,o,0,et/2,0,0);let s=ws(t,7337471,.8);e.put(s.lit,.95,0,.35),n.put(s.glow,.95,0,.35)}return{lit:e.done(),glow:n.empty?null:n.done()}}function gv(i,t){let e=new At,n=new At;if(i==="jungle"){for(let s of[-1,1])e.put(yn(ia(.12,2.25,8),0,0,0,0,0,et/2),s*1,1.12,0),e.add(Pt(.22,.1,.22,1,1,8,4),7321924,s*1,.03,0);e.put(ia(.2,2.5),0,2.02,0);for(let s=0;s<9;s++){let r=Pt(.2,.62,.035,1,1,8,6);ve(r,o=>{if(o.y<0){let a=1+o.y/.62*.7;o.x*=a}o.z+=o.x*o.x*.8}),Yt(r,o=>_i(3119678,9428052,kt(.15,0,Math.abs(o.x))*.6+kt(-.6,.6,o.y)*.3)),e.put(r,-.84+s*.21,1.4+s%2*.1,s%2?.07:-.07,0,0,(s-4)*.02)}e.add(Pt(.9,.09,.26,1,1,10,4),7321924,0,2.2,0)}else if(i==="temple"){for(let r of[-1,1]){let o=nt(.34,1,.62);Ze(o,Ee.c,Ee.b),e.put(o,r*.99,.5,0),e.add(nt(.44,.14,.7),Ee.gold,r*.99,.07,0)}let s=ys(2.36,1.02,.66,.05,1);Ze(s,Ee.b,Ee.a),e.put(s,0,1.33,0),e.add(nt(2.44,.12,.74),Ee.gold,0,1.9,0),e.add(nt(2.3,.08,.7),Ee.gold,0,.84,0);for(let r=-2;r<=2;r++)e.add(nt(.3,.5,.04),Ee.c,r*.42,1.36,.335),e.add($e(.09,.03,5,10),Ee.gold,r*.42,1.36,.35)}else if(i==="village"){for(let s of[-1,1])e.add(nt(.16,2.2,.16),hn.d,s*1,1.1,0),e.add(nt(.3,.14,.3),10130316,s*1,.07,0);e.add(nt(2.5,.16,.22),hn.d,0,2.2,0),e.add(nt(2.2,.1,.12),hn.m,0,1.95,0);for(let s=0;s<3;s++){let r=nt(.62,1.14,.04,2,4,1);ve(r,o=>{o.z+=Math.sin(o.x*6+s)*.03*(.57-o.y)}),Yt(r,o=>_i(2902688,4878288,kt(-.57,.57,o.y))),e.put(r,(s-1)*.66,1.36,0),e.add(Ot(.17,.17,.05,14),16777215,(s-1)*.66,1.42,.03,et/2,0,0),e.add(Ot(.09,.09,.06,12),16747039,(s-1)*.66,1.42,.04,et/2,0,0)}}else{for(let s of[-1,1])e.put(ts(.09,2.3,6,!0),s*1,1.15,0);e.put(ts(.09,2.5,6),0,2.15,0,0,0,et/2),e.put(ts(.07,2.2,6),0,1.12,0,0,0,et/2),e.put(ts(.07,2.2,6),0,.88,0,0,0,et/2);for(let s=0;s<3;s++){let r=Ur([12576511,16774064,12576511][s],.95);e.put(r.lit,(s-1)*.66,1.62,0),n.put(r.glow,(s-1)*.66,1.62,0)}for(let s of[-1,1])for(let r of[.88,1.12,2.15])e.add($e(.13,.025,4,8),14270602,s*1,r,0,et/2,0,0)}return{lit:e.done(),glow:n.empty?null:n.done()}}function xv(i,t){let e=new At,n=new At;if(i==="jungle")e.put(vn(t,.92,1.5,.85,9474970,6466370,.85),0,-.1,0),e.put(vn(t,.45,.4,.45,10132643,6466370,.6),.62,-.05,.62),e.put(vn(t,.38,.32,.4,10132643,6466370,.6),-.7,-.05,.5),e.put(Ui(t,[2790464,9428312],.55,16744368),.1,2.25,0),e.put(Zo(t),-.6,0,.75,0,0,0,.7);else if(i==="temple"){e.add(nt(1.8,.4,1.7),Ee.c,0,.2,0),e.add(nt(1.6,.5,1.5),Ee.a,0,.62,0),e.add(nt(1.7,.1,1.6),Ee.gold,0,.9,0);let s={fur:13615778,back:11049594,belly:15129536,muzzle:12168332,nose:9075810,paw:10128494,ear:10128494,blush:13615778};e.put(Yo(s,{sit:!0,stone:!0}),0,.92,0,0,et,0,1.22)}else if(i==="village")e.put(Fr(1.08),-.5,0,0),e.put(Fr(1.08),.5,0,.05),e.put(Fr(1,10510894),0,1.08,.02),e.put(Jp(6,.16,.3,3),0,2.08,0);else{e.put(vn(t,.92,1.45,.85,10135743,6272380,.85),0,-.1,0),e.put(vn(t,.42,.34,.42,9412020,6272380,.6),.66,-.05,.58);let s=ws(t,7337471,1.5);e.put(s.lit,.05,2.1,.1),n.put(s.glow,.05,2.1,.1);let r=ws(t,16747248,.9);e.put(r.lit,-.72,0,.5),n.put(r.glow,-.72,0,.5)}return{lit:e.done(),glow:n.empty?null:n.done()}}function _v(i,t,e,n){let s=new At,r=new At,o=$s,a=2.02,l=e?-ii:0,c=t-(e?ii:0),h=l-c/2,d=Math.max(1,Math.round(c/3.6));if(i==="jungle"){let u=nt(a-.2,o-.12,c,1,1,d);Ze(u,Be(hn.d,.8),hn.m),s.put(u,0,(o-.12)/2,h);for(let p of[-1,1])for(let x=0;x<4;x++){let m=Ot(.19,.19,c,7,d);Yt(m,(g,y)=>Math.abs(y.y)>.9?na.set(15122824):_i(6176549,9397305,.5+.5*fn(g.y*1.5,x*3.3+Math.atan2(g.z,g.x)))),s.put(m,p*(a/2-.12),.19+x*.36,h,et/2,0,0)}let f=Math.round(c/.45);for(let p=0;p<f;p++){let x=nt(a+.06,.1,.4);Rn(x,p%3===1?hn.ll:hn.l),s.put(x,0,o-.05,l-(p+.5)*(c/f))}if(!e)for(let p=0;p<3;p++)for(let x=0;x<4-(p>1?1:0);x++)s.put(yn(ia(.24,.5,10),0,0,0,0,et/2,0),-.66+x*.44+(p>1?.22:0),.26+p*.44,-.22)}else if(i==="temple"){let u=Math.max(1,Math.round(c/1.8));for(let f=0;f<2;f++)for(let p=0;p<u;p++){let x=nt(a-.02,o/2-.03,c/u-.04),m=[Ee.a,Ee.b,Ee.b,Ee.c][(p*3+f*2+(p>>1))%4];Ze(x,Be(m,.8),m),s.put(x,0,o/4+f*o/2-.02,l-(p+.5+0)*(c/u))}s.add(nt(a+.1,.1,c+.04,1,1,d),Ee.gold,0,o-.1,h),s.add(nt(a-.06,.08,c,1,1,d),Ee.a,0,o-.04,h),e||(s.add(Ot(.5,.5,.1,16),Ee.gold,0,.8,.03,et/2,0,0),s.add(Ot(.3,.3,.14,16),16770688,0,.8,.04,et/2,0,0))}else if(i==="village"){let u=nt(a-.14,o-.1,c,1,1,d);Ze(u,Be(hn.d,.75),hn.m),s.put(u,0,(o-.1)/2,h);let f=Math.max(2,Math.round(c/1.8));for(let x of[-1,1])for(let m=0;m<=f;m++)s.add(nt(.14,o,.2),14239294,x*(a/2-.06),o/2,l-m/f*c+(m===0?-.1:m===f?.1:0));for(let x of[-1,1])s.add(nt(.08,.14,c,1,1,d),14239294,x*(a/2-.04),o*.5,h);let p=Math.round(c/.45);for(let x=0;x<p;x++){let m=nt(a+.04,.1,.4);Rn(m,x%2?hn.l:hn.ll),s.put(m,0,o-.05,l-(x+.5)*(c/p))}e||(s.put(jo(.9),-.48,0,-.42),s.put(jo(.9,12157260),.48,0,-.42))}else{let u=nt(a-.3,o-.14,c,1,1,d);Ze(u,2046516,3103304),s.put(u,0,(o-.14)/2,h);for(let p of[-1,1])for(let x=0;x<6;x++)s.put(yn(ts(.12,c,6,x%2===0),0,0,0,et/2,0,0),p*(a/2-.1),.13+x*.245,h);let f=Math.round(c/.24);for(let p=0;p<f;p++){let x=Ot(.11,.11,a+.06,5,1,!0);Rn(x,p%2?ea.a:10214522),s.put(x,0,o-.1,l-(p+.5)*(c/f),0,0,et/2)}if(!e)for(let p=0;p<4;p++)for(let x=0;x<5;x++)s.put(yn(ts(.2,.4,7,x%2===0),0,0,0,et/2,0,0),-.8+x*.4,.2+p*.36,-.18)}if(e){let u={jungle:[hn.l,hn.d],temple:[Ee.a,Ee.c],village:[hn.ll,14239294],bamboo:[10214522,ea.c]}[i];s.put(pv(a,o,ii,u[0],u[1]),0,0,0);let f=8;for(let p=0;p<f;p++){let x=(p+.5)/f;s.add(nt(a+.04,.05,.1),Be(u[0],.72),0,x*o+.02,-x*ii,Math.atan2(o,ii),0,0)}for(let p=0;p<2;p++){let x=.3+p*.4;for(let m of[-1,1])s.add(nt(.5,.03,.14),16777215,m*.17,x*o+.085,-x*ii,Math.atan2(o,ii),-m*.75,0)}}return{lit:s.done(),glow:r.empty?null:r.done()}}function yv(i,t){let e=new At;if(i==="temple"){let n=vs(bc(1.05,2));Yt(n,(s,r)=>_i(Ee.c,Ee.a,kt(-1,1,s.y)*.6+.4*fn(s.x*2,s.z*2+s.y))),e.put(n),e.add($e(1.06,.07,6,24),Ee.gold,0,0,0,0,et/2,0),e.add($e(1,.06,6,24),Ee.gold,.32,0,0,0,et/2,0,.95),e.add($e(1,.06,6,24),Ee.gold,-.32,0,0,0,et/2,0,.95);for(let s=0;s<6;s++){let r=s/6*Ut;e.add(De(.14,8,6),16770688,0,Math.cos(r)*1.07,Math.sin(r)*1.07)}return{lit:e.done(),glow:null,r:1.05,full:!0}}if(i==="village"){let n=Ot(.9,.9,1.9,16,4);ve(n,s=>{let r=1+.12*(1-Math.pow(s.y/.95,2));s.x*=r,s.z*=r}),Yt(n,(s,r)=>Math.abs(r.y)>.9?_i(14858110,11565636,kt(0,.9,Math.hypot(s.x,s.z))):_i(9067056,12880464,.5+.5*Math.sin(Math.atan2(s.z,s.x)*12))),e.put(n,0,0,0,0,0,et/2);for(let s of[-.6,.6])e.add($e(1,.05,6,22),4868690,s,0,0,0,et/2,0);for(let s of[-1,1])e.add(Ot(.32,.32,.04,14),14239294,s*.96,0,0,0,0,et/2),e.add(nt(.05,.5,.12),16777215,s*.985,0,0),e.add(nt(.05,.12,.5),16777215,s*.985,0,0);return{lit:e.done(),glow:null,r:1,full:!0}}if(i==="bamboo"){for(let n=0;n<7;n++){let s=n/6*Ut,r=n===6?0:.27;e.put(ts(.15,1.96,7,n%2===0),0,Math.cos(s)*r,Math.sin(s)*r,0,0,et/2)}for(let n of[-.6,.6])e.add($e(.42,.04,5,16),14270602,n,0,0,0,et/2,0);return{lit:e.done(),glow:null,r:.42,full:!1}}return e.put(ia(.42,1.96,14)),e.add(Pt(.5,.06,.2,1,1,8,4),7321924,.2,.4,0),e.add(je(-.5,.3,.2,-.6,.6,.42,.07,.04,5),7030570),e.add(Pt(.3,.05,.16,1,1,8,4),8834130,-.5,-.36,.2,1.2,0,0),{lit:e.done(),glow:null,r:.42,full:!1}}var e0=new Map;function Ys(i,t,e=0,n=!1){let s=i+":"+t+":"+e+":"+(n?1:0),r=e0.get(s);if(!r){let o=Un(900+s.length*31+t.length*7+e);r=i==="low"?mv(t,o):i==="high"?gv(t,o):i==="full"?xv(t,o):i==="plat"?_v(t,e,n,o):yv(t,o),r.key=s,e0.set(s,r)}return r}var sa=[10.8,14.4,18];function n0(i){for(let t of i){for(let e of["low","high","full","roll"])Ys(e,t);for(let e of sa)Ys("plat",t,e,!0),Ys("plat",t,e,!1)}}var Ju=new Map;function i0(i){let t=Ju.get(i.key);if(t&&t.length)return t.pop();let e=new le(i.lit,oe.lit2);return e.castShadow=!0,e.receiveShadow=!0,i.glow&&e.add(new le(i.glow,oe.glow)),e.userData.key=i.key,e}function s0(i){let t=Ju.get(i.userData.key);t||Ju.set(i.userData.key,t=[]),i.rotation.set(0,0,0),i.scale.set(1,1,1),i.visible=!0,t.push(i)}var Bn=i=>(i-1)*Zu,Ku=.55,ju=62,Xc=class{constructor(t){this.g=t,this.obs=[],this.plats=[]}reset(t,e){for(let n of this.obs)this.free(n);this.obs.length=0,this.plats.length=0,this.R=Un(t),this.genD=e?44:34,this.guide=1,this.prevD=8,this.wallUntil=[0,0,0],this.clearUntil=[0,0,0],this.nextPower=this.R.range(130,200),this.tut=e?0:-1,this.last=""}free(t){t.mesh&&(t.mesh.parent&&t.mesh.parent.remove(t.mesh),s0(t.mesh),t.mesh=null)}spawn(t,e,n,s={}){let r=this.g.world.biomeAtDist(n),o;if(t==="low")o={d0:n-.36,d1:n+.36,h0:0,h1:.74,hw:.94};else if(t==="high")o={d0:n-.34,d1:n+.34,h0:.78,h1:3.4,hw:1.08};else if(t==="full")o={d0:n-.8,d1:n+.8,h0:0,h1:2.5,hw:.94};else if(t==="plat")o={d0:n,d1:n+s.len,h0:0,h1:$s,hw:1.04,ramp:!!s.ramp};else{let c=Ys("roll",r);o={roll:!0,meet:n,r:c.r,full:c.full,depth:c.full?1.7:.8,d0:n,d1:n,h0:0,h1:c.full?2.1:.78,hw:.94}}o.kind=t,o.lane=e,o.x=Bn(e),o.d=n,o.dead=!1,o.hint=s.hint||null;let a=Ys(t,r,t==="plat"?s.len:0,!!s.ramp),l=i0(a);return l.position.set(o.x,t==="roll"?o.r:0,-n),this.g.world.root.add(l),o.mesh=l,this.obs.push(o),t==="plat"&&this.plats.push(o),o}generate(t){let e=0;for(;this.genD<t+150&&e++<14;)this.row()}row(){let t=this.g,e=this.R,n=t.mode,s=this.genD,r=ni*Wt,o=Math.round(s/r)*r+6;o>100&&Math.abs(s-o)<10&&(s=o+10);let a=t.speedAt(s),l=Ce((s-60)/3200,0,1),c=Math.max(9.5,a*ge(1.38,.86,l)*n.gap)*e.range(1,1.22);if(this.tut>=0&&this.tut<3){if(this.tut===0)this.spawn("full",1,s,{hint:"side"});else for(let I=0;I<3;I++)this.spawn(this.tut===1?"low":"high",I,s,{hint:this.tut===1?"jump":"slide"});for(let I=this.prevD+7;I<s-2;I+=1.9)t.coins.add(I,this.tut===0?Bn(1)+Zu*kt(s-16,s-5,I):Bn(1),.75);if(this.tut===0)for(let I=s-2;I<s+6;I+=1.9)t.coins.add(I,Bn(2),.75);this.tut++,this.tut===3&&(this.tut=-1),this.prevD=s,this.guide=1,this.genD=s+Math.max(a*2.4,26);return}let h=I=>this.wallUntil[I]>s-.5,d=I=>this.wallUntil[I]<=s-(a*.5+2),u=I=>this.clearUntil[I]>s-1,f=this.guide,p=[f-1,f+1].filter(I=>I>=0&&I<=2&&d(I)),x=f;p.length&&e.chance(.5)&&(x=e.pick(p));let m=[null,null,null],g=I=>!h(I)&&!u(I),y=[0,1,2].filter(I=>I!==x&&g(I)),T=!u(x),v=[0,1,2].filter(h).length,E=()=>e.chance(.5)?"low":"high",M=Ys("roll",t.world.biomeAtDist(s)).full,_={gate:3,block:3.2,triple:l>.1?.9+l*2.4:0,plat:l>.04&&v<1?1.5:0,wall:l>.18&&v<2?1+l:0,roll:l>.12?.9+l:0,rest:1-l*.6};_[this.last]!==void 0&&(_[this.last]*=.45);let S=0;for(let I in _)S+=_[I];let P=e()*S,A="gate";for(let I in _)if(P-=_[I],P<=0){A=I;break}this.last=A,A==="roll"&&(s+=c*.55);let F=I=>{for(let C=I.length-1;C>0;C--){let N=Math.floor(e()*(C+1));[I[C],I[N]]=[I[N],I[C]]}return I};if(A==="gate"){T&&(m[x]=E());for(let I of y)e.chance(.22+l*.3)&&(m[I]=e.pick(["low","high","full"]))}else if(A==="block"){F(y);let I=Math.min(y.length,e.chance(.45+.3*l)?2:1);for(let C=0;C<I;C++)m[y[C]]=e.chance(.75)?"full":E();T&&e.chance(.18+.32*l)&&(m[x]=E())}else if(A==="triple"){T&&(m[x]=E());for(let I of y)m[I]=e.pick(["full","full","low","high"])}else if(A==="plat"){let I=F([0,1,2].filter(g)),C=I.length?I[0]:-1;if(C===x){let N=[f-1,f,f+1].filter(q=>q>=0&&q<=2&&q!==C&&(q===f||d(q))&&!h(q));N.length?x=e.pick(N):C=-1}if(C>=0){m[C]={len:e.pick(l<.3?sa.slice(0,2):sa),ramp:!0};for(let N of[0,1,2])N!==C&&N!==x&&g(N)&&e.chance(.3+.3*l)&&(m[N]=e.pick(["full","low","high"]));!u(x)&&e.chance(.25+.3*l)&&(m[x]=E())}else T&&(m[x]=E())}else if(A==="wall")F(y),y.length?(m[y[0]]={len:e.pick(sa),ramp:!1},T&&e.chance(.3+.3*l)&&(m[x]=E())):T&&(m[x]=E());else if(A==="roll"){let I=M?y.slice():y.concat(T?[x]:[]);if(I.length){let C=e.pick(I);m[C]="roll";for(let N of y)N!==C&&e.chance(.25*l)&&(m[N]=E())}else T&&(m[x]=E())}let k=I=>!h(I)&&(m[I]===null||m[I]==="low"||m[I]==="high"||m[I]==="roll"&&!M||typeof m[I]=="object"&&m[I].ramp);for(let I=0;I<3;I++){let C=m[I];if(C===null||h(I)||!(C==="full"||C==="roll"&&M||typeof C=="object"&&!C.ramp))continue;[I-1,I+1].some(W=>W>=0&&W<=2&&d(W)&&k(W))||(m[I]=typeof C=="object"||C==="roll"?null:E())}!k(x)&&m[x]!==null&&(m[x]=null);for(let I=0;I<3;I++){let C=m[I];if(C)if(C==="roll")this.spawn("roll",I,s),this.clearUntil[I]=s+Ku*ju+5;else if(typeof C=="object"){if(this.spawn("plat",I,s,C),this.wallUntil[I]=s+C.len,this.clearUntil[I]=s+C.len+a*.8+6,e.chance(C.ramp?.85:.3))for(let N=s+(C.ramp?1.2:2.5);N<s+C.len-1.5;N+=2)t.coins.add(N,Bn(I),(C.ramp&&N<s+ii?$s*(N-s)/ii:$s)+.75)}else this.spawn(C,I,s)}let U=m[x];if(s>this.nextPower&&s-this.prevD>8){let I=["magnet","magnet","shield","shield","x2","x2","spring","fly"];t.pickups.add(e.pick(I),ge(this.prevD,s,.4),Bn(f),.95),this.nextPower=s+e.range(240,400)}else if(e.chance(.74)){let C=Ce(Math.floor((s-this.prevD-6)/1.9),0,9),N=s-2.6-(C-1)*1.9;for(let q=0;q<C;q++){let W=C>1?q/(C-1):1;t.coins.add(N+q*1.9,ge(Bn(f),Bn(x),kt(.2,.8,W)),.75)}}if(U==="low"||U==="roll"&&!M){if(e.chance(.8))for(let I=-2;I<=2;I++)t.coins.add(s+I*a*.105,Bn(x),.85+1*(1-I*I/5.2))}else U==="high"&&e.chance(.6)&&t.coins.add(s,Bn(x),.38);let z=1;for(let I=0;I<3;I++)m[I]==="full"&&(z=1.6);this.prevD=s+z,this.guide=x,this.genD=s+c}skyTrail(t,e,n){let s=1,r=this.R;for(let o=t;o<t+e;o+=2.1){let a=Math.floor((o-t)/12.6);a!==this._sk&&(this._sk=a,s=Ce(s+r.pick([-1,0,1]),0,2)),this.g.coins.add(o,Bn(s),n+.5)}}update(t){let e=this.obs,n=0;for(let s=0;s<e.length;s++){let r=e[s];if(r.roll){let o=Ce(r.meet-t,-30,ju),a=r.meet+Ku*o;if(r.d0=a-r.depth/2,r.d1=a+r.depth/2,r.mesh&&(r.mesh.position.z=-a,r.mesh.rotation.x=(r.meet+Ku*ju-a)/r.r),r.meet-t<-28){this.free(r);continue}}else if(r.d1<t-14){if(this.free(r),r.kind==="plat"){let o=this.plats.indexOf(r);o>=0&&this.plats.splice(o,1)}continue}e[n++]=r}e.length=n}groundAt(t,e){let n=0;for(let s of this.plats)s.dead||e<s.d0||e>s.d1||Math.abs(t-s.x)>s.hw||(n=Math.max(n,this.platH(s,e)));return n}platH(t,e){return e<t.d0||e>t.d1?0:t.ramp&&e<t.d0+ii?$s*(e-t.d0)/ii:$s}};var yi={easy:{id:"easy",name:"Easy",v0:10,v1:17.5,L:2600,lives:3,gap:1.28},normal:{id:"normal",name:"Normal",v0:12.5,v1:24.5,L:2600,lives:1,gap:1},fast:{id:"fast",name:"Turbo",v0:16.5,v1:31,L:2200,lives:1,gap:.92}},vv=40,bv=11.3,Mv=16.6,r0=.62,o0=4.7,qc=(i,t,e)=>new D(i,t,e),Yc=class{constructor(t,e){this.hooks=e,Pp(t),this.world=new Nc,this.capy=new Xs,re.scene.add(this.capy.root),this.goose=new Rc,re.scene.add(this.goose.root),this.goose.root.visible=!1,this.fx=new Hc(this.world.root),this.coins=new Gc(this.world.root),this.pickups=new Vc(this.world.root),this.track=new Xc(this),this.mode=yi.normal,this.levels={},this.state="home",this.view="home",this.paused=!1,this.cam={pos:qc(2.2,1.5,5),look:qc(0,.7,0),fov:50},this.camT={pos:qc(0,0,0),look:qc(0,0,0),fov:50},this.t=0,this.shake=0,this.portrait=!1,this.emit=[],this.auto=!1,this.resetRun()}*load(){for(let t of this.world.buildSteps())yield t*.8;n0(zn),yield .95,this.world.update(0),yield 1}speedAt(t){let e=this.mode;return ge(e.v0,e.v1,1-Math.exp(-t/e.L))}resetRun(){this.dist=0,this.speed=0,this.lane=1,this.laneFrom=1,this.x=0,this.vx=0,this.y=0,this.vy=0,this.grounded=!0,this.slideT=0,this.slideOnLand=!1,this.jumpBuf=0,this.score=0,this.coinsRun=0,this.runT=0,this.slow=0,this.pw={magnet:0,shield:0,x2:0,spring:0,fly:0},this.pwMax={magnet:1,shield:1,x2:1,spring:1,fly:1},this.shield=!1,this.lives=this.mode.lives,this.invuln=0,this.ghost=!1,this.danger=0,this.bumpCd=0,this.stats={jumps:0,slides:0,coins:0,dist:0,powers:0,biomes:1,bumps:0,tops:0,air:0},this.coinStreak=0,this.coinT=9,this.biome="jungle",this.frozen=!1,this.hint=null,this.deadT=0,this.turn=et,this.gooseZ=9.5,this.dustT=0,this.capy.a.mode="idle",this.capy.a.deadT=0,this.capy.a.stumbleT=9,this.capy.root.visible=!0,this.capy.bubble.visible=!1,this.track.reset(1,!1),this.coins.reset(),this.pickups.reset(),this.fx.clear(),this.goose.root.visible=!1}startRun(t={}){this.mode=yi[t.mode]||yi.normal,this.levels=t.levels||{},this.resetRun(),this.track.reset(t.seed||Math.random()*1e9|0,!!t.tutorial),this.state="run",this.view="run",this.paused=!1,this.capy.a.mode="run",this.gooseZ=1.8,this.goose.root.position.x=1.3,this.goose.honk=0,this.goose.root.visible=!0,this.goose.mode="run",this.hooks.sfx("honk"),this.hooks.sfx("go")}goHome(){this.resetRun(),this.state="home",this.view="home",this.paused=!1,this.world.update(0),this.hooks.hint(null)}get playing(){return this.state==="run"&&!this.paused}get dustCol(){return this.biome==="bamboo"?Ie.dustNight:Ie.dust}move(t){if(!this.playing)return;let e=Ce(this.lane+t,0,2);e!==this.lane&&(this.laneFrom=this.lane,this.lane=e,this.hooks.sfx("swoosh"))}jump(){if(!(!this.playing||this.pw.fly>0)){if(!this.grounded){this.jumpBuf=.14;return}this.vy=this.pw.spring>0?Mv:bv,this.grounded=!1,this.slideT=0,this.slideOnLand=!1,this.stats.jumps++,this.hooks.sfx(this.pw.spring>0?"superjump":"jump"),this.fx.dust(this.x,this.y,-this.dist+.2,5,.3,this.dustCol)}}slide(){if(!(!this.playing||this.pw.fly>0)){if(!this.grounded){this.vy=Math.min(this.vy,-19),this.slideOnLand=!0;return}this.slideT<=0&&(this.stats.slides++,this.hooks.sfx("slide")),this.slideT=r0}}power(t){let e=Wc(t,this.levels[t]);this.pw[t]=e,this.pwMax[t]=e,this.stats.powers++,t==="shield"&&(this.shield=!0),t==="fly"&&(this.slideT=0,this.grounded=!1,this.vy=0,this.ghost=!0,this.track.skyTrail(this.dist+this.speed*.9+5,this.speed*(e-1.3),o0)),this.hooks.sfx("power"),this.hooks.toast(ji[t].name,"power",t),this.fx.burst(this.x,this.y+.8,-this.dist,this.fx.confettiCols(),22,5)}stepRun(t){let e=this.track,n=this.speed,s=null,r=!1;for(let g of e.obs){if(!g.hint||g.hintDone)continue;let y=g.d0-this.dist;if(y<-.5){g.hintDone=!0;continue}let T=g.hint==="side"?this.lane===g.lane:g.hint==="jump"?this.grounded:this.slideT<=0,v=g.hint==="side"?n*.7+2:g.hint==="jump"?n*.25+.4:n*.28+.6;if(y<v+n*1.2&&(s=g.hint),y<v){if(T)r=!0;else if(g.hint!=="side")for(let E of e.obs)E.hint===g.hint&&(E.hintDone=!0)}break}(s!==this.hint||r!==this.frozen)&&(this.hint=s,this.frozen=r,this.hooks.hint(s,r)),r&&(t=0),this.runT+=t,this.slow-=t,this.invuln-=t,this.danger-=t,this.bumpCd-=t,this.jumpBuf-=t,this.coinT+=t,this.speed=Qe(this.speed,this.speedAt(this.dist)*(this.slow>0?.7:1),this.runT<1.5?2.2:4,t);let o=this.dist,a=this.x;this.dist+=this.speed*t,this.turn=Qe(this.turn,0,9,t);let l=Bn(this.lane),c=15+this.speed*.4,h=Ce(l-this.x,-c*t,c*t);this.x+=h,this.vx=t>0?h/t:0;let d=this.pw.fly>0;for(let g of Qi)this.pw[g]>0&&(this.pw[g]-=t,this.pw[g]<=0&&(this.pw[g]=0,g==="shield"&&(this.shield=!1),g!=="fly"&&this.hooks.sfx("powerdown")));let u=this.pw.fly>0;d&&!u&&(this.vy=0,this.hooks.sfx("powerdown"));let f=e.groundAt(this.x,this.dist);u?(this.y=Qe(this.y,o0,4.5,t),this.vy=0,this.grounded=!1):this.grounded?f<this.y-.03?(this.grounded=!1,this.vy=0):f-this.y<.6&&(this.y=f):(this.vy-=vv*t,this.y+=this.vy*t,this.stats.air+=t,this.y<=f&&this.vy<=0&&(f-this.y<.6||this.ghost)?this.land(f):this.y<=0&&this.land(0)),this.slideT>0&&(this.slideT-=t);let p=this.slideT>0;!u&&!this.ghost&&this.collide(o,a,p);let x=this.pw.x2>0?2:1;this.coins.update(t,this.t,this.dist,this.x,this.y,this.pw.magnet>0,g=>{this.coinsRun++,this.stats.coins++,this.score+=10*x,this.coinStreak=this.coinT<.45?Math.min(this.coinStreak+1,14):0,this.coinT=0,this.hooks.sfx("coin",this.coinStreak),this.fx.sparkle(g.x,g.y,-g.d,5,Ie.gold,2.5)}),this.pickups.update(t,this.t,this.dist,this.x,this.y,g=>this.power(g.id)),this.score+=(this.dist-o)*x,this.stats.dist=this.dist;let m=this.world.biomeAtDist(this.dist+4);m!==this.biome&&(this.biome=m,this.stats.biomes++,this.hooks.toast(Qp[m],"world"),this.hooks.sfx("world"),this.hooks.biome(m)),e.generate(this.dist),e.update(this.dist),this.dustT-=t,this.dustT<0&&(this.dustT=.045,p&&this.grounded&&this.fx.dust(this.x,this.y,-this.dist+.5,2,.3,this.dustCol),this.pw.x2>0&&this.fx.trail(this.x,this.y+.3,-this.dist+.6,Ie.gold),this.pw.spring>0&&!this.grounded&&this.fx.trail(this.x,this.y+.1,-this.dist+.5,Ie.green),this.pw.magnet>0&&this.fx.trail(this.x,this.y+.9,-this.dist+.3,Ie.red)),this.gooseZ=Qe(this.gooseZ,this.runT<1.6||this.danger>0?1.9:9.6,this.danger>0?5:1.4,t),this.auto&&!r?this.bot():this.auto&&r&&this.botHint()}land(t){let e=this.vy<-9;this.y=t,this.vy=0,this.grounded=!0,this.capy.a.landT=0,this.fx.dust(this.x,this.y,-this.dist+.1,e?9:6,.4,this.dustCol),this.hooks.sfx("land"),t>1&&this.stats.tops++,this.ghost&&(this.ghost=!1,this.invuln=1.1),this.slideOnLand?(this.slideOnLand=!1,this.slideT=r0,this.stats.slides++,this.hooks.sfx("slide")):this.jumpBuf>0&&(this.jumpBuf=0,this.jump())}collide(t,e,n){let s=this.track,r=this.dist-.5,o=this.dist+.55,a=this.x-.36,l=this.x+.36,c=n?.5:1.05;for(let h of s.obs){if(h.dead||o<h.d0||r>h.d1)continue;let d=h.x-h.hw,u=h.x+h.hw;if(l<d||a>u)continue;let f;if(h.kind==="plat"?f=this.y<s.platH(h,Math.min(o,h.d1))-.5:f=this.y<h.h1-.1&&this.y+c>h.h0+.04,!f)continue;let p=t+.55>=h.d0&&t-.5<=h.d1,x=!(e+.36<d||e-.36>u);if(p&&!x){this.sideBump(h);return}if(!(p&&x&&this.bumpCd>0)&&!(this.invuln>0)){this.frontHit(h);return}}}smash(t){t.dead=!0,t.mesh&&(t.mesh.visible=!1);let e=-(t.d0+t.d1)/2;this.fx.poof(t.x,.2,e,16),this.fx.burst(t.x,1,e,[Ie.dust,Ie.white,Ie.gold],14,5)}sideBump(t){if(this.bumpCd>0){this.lane=this.laneFrom;return}this.bumpCd=.3,this.lane=this.laneFrom,this.stats.bumps++,this.shake=.25,this.hooks.sfx("bonk"),this.fx.sparkle((this.x+t.x)/2,this.y+.7,-this.dist,8,Ie.white,3),!(this.invuln>0)&&this.stumble()}stumble(){if(this.danger>0){if(this.lives>1){this.loseLife();return}this.die("caught");return}this.danger=5,this.slow=.6,this.capy.a.stumbleT=0,this.goose.honk=0,this.hooks.sfx("honk")}loseLife(){this.lives--,this.invuln=2,this.danger=0,this.capy.a.stumbleT=0,this.shake=.35,this.hooks.sfx("bonk"),this.hooks.sfx("heart")}frontHit(t){if(this.shield){this.shield=!1,this.pw.shield=0,this.invuln=1.2,this.smash(t),this.shake=.3,this.hooks.sfx("pop");return}if(this.lives>1){this.smash(t),this.loseLife();return}this.die("crash",t)}die(t){this.state="dead",this.deadT=0,this.cause=t,this.shake=.5,this.speed=0,this.capy.a.mode="dead",this.capy.a.deadT=0,this.capy.root.visible=!0,this.deadY=this.y,this.deadGround=this.track.groundAt(this.x,this.dist-1.2),this.hooks.hint(null),this.hooks.sfx("crash"),this.hooks.music(!1),this.fx.burst(this.x,this.y+.8,-this.dist,[Ie.white,Ie.gold],16,5),this.goose.honk=-.5}stepDead(t){this.deadT+=t,this.x=Qe(this.x,Bn(this.lane),6,t),this.track.update(this.dist),this.coins.update(t,this.t,this.dist,99,99,!1,()=>{}),this.pickups.update(t,this.t,this.dist,99,99,()=>{}),this.gooseZ=Qe(this.gooseZ,1.5,3,t),this.goose.honk>.9&&this.deadT<3&&(this.goose.honk=0,this.hooks.sfx("honk")),this.deadT>1.9&&this.state==="dead"&&(this.state="over",this.hooks.over({score:Math.floor(this.score),coins:this.coinsRun,dist:Math.floor(this.dist),stats:this.stats,mode:this.mode.id,cause:this.cause}))}nextOb(t,e=-.6){let n=null;for(let s of this.track.obs){if(s.dead||s.lane!==t)continue;let r=s.d0-this.dist;s.d1-this.dist<e||(!n||r<n.rel)&&(n={rel:r,o:s})}return n}botHint(){let t=this.track.obs.find(e=>e.hint&&!e.hintDone);t&&(t.hint==="side"?this.move(this.lane===0?1:-1):t.hint==="jump"?this.jump():this.slide())}bot(){if(this.pw.fly>0||this.ghost)return;let t=this.speed,e=this.y>1&&this.grounded,n=c=>c&&(c.o.kind==="full"||c.o.kind==="plat"&&!c.o.ramp&&this.y<1||c.o.kind==="roll"&&c.o.full),s=c=>c?c.o.roll?c.rel/1.55:c.rel:999,r=this.nextOb(this.lane);if(Math.abs(this.x-Bn(this.lane))>.3||e)return;let o=t*.95+5;if(n(r)&&s(r)<o){let c=-1,h=s(r);for(let d of[this.lane-1,this.lane+1]){if(d<0||d>2||this.track.obs.some(x=>!x.dead&&x.lane===d&&x.d0<this.dist+2.2+t*.12&&x.d1>this.dist-1.2&&(x.kind!=="plat"||this.y<this.track.platH(x,Ce(this.dist,x.d0,x.d1))-.5)&&!(x.kind==="high"&&!1)))continue;let f=this.nextOb(d,1.5),p=n(f)?s(f):999;p>h&&(h=p,c=d)}if(c>=0){this.move(c-this.lane);return}}if(!r||!this.grounded)return;let a=r.o.kind,l=s(r);(a==="low"||a==="roll"&&!r.o.full)&&l<t*.27+.5&&l>-.2?this.jump():a==="high"&&l<t*.26+.7&&this.slideT<.2&&this.slide()}update(t){let e=Math.min(t,.05);if(this.t+=e,qo.value=this.t,this.state==="run"&&!this.paused){let g=e>.02?2:1;for(let y=0;y<g;y++)this.state==="run"&&this.stepRun(e/g)}else(this.state==="dead"||this.state==="over")&&this.stepDead(e);if(this.paused)return;let n=this.capy,s=n.a,r=this.state==="run",o=this.x,a=this.y,l=0,c=this.turn;if(this.state==="home"&&(o=0,a=0,c=et,this.turn=et),this.state==="dead"||this.state==="over"){let g=Ep(Ce(this.deadT/.5,0,1));l=1.25*g,a=ge(this.deadY,this.deadGround,g)+Math.sin(g*et)*.75,c=et*g}n.root.position.set(o,a,l),n.root.rotation.set(0,c-Ce(this.vx*.017,-.3,.3)*(r?1:0),r?Ce(-this.vx*.022,-.36,.36):0),s.grounded=this.grounded,s.sliding=this.slideT>0,s.vy=this.vy,s.cadence=1.9+this.speed*.085,s.mode=this.state==="home"?"idle":this.state==="run"?this.pw.fly>0?"fly":"run":"dead",n.bubble.visible=this.shield&&r,n.root.visible=!(r&&this.invuln>0&&!this.ghost&&Math.floor(this.t*14)%2===0);let h=r?this.track.groundAt(this.x,this.dist):this.state==="home"?0:this.deadGround||0;n.update(this.frozen?e*.25:e,h);let d=this.goose;if(this.state!=="home"){if(d.root.visible=this.gooseZ<8.6,this.state==="run"){d.mode="run";let g=this.x+(this.x>.6?-1.3:1.3);d.root.position.set(Qe(d.root.position.x,g,5,e),this.track.groundAt(d.root.position.x,this.dist-this.gooseZ),this.gooseZ),d.root.rotation.y=Qe(d.root.rotation.y,(this.x-d.root.position.x)*-.12,5,e)}else d.mode=this.deadT>.9?"stand":"run",d.root.position.set(Qe(d.root.position.x,this.x+1.35,4,e),this.deadGround||0,Qe(d.root.position.z,1.7,4,e)),d.root.rotation.y=Qe(d.root.rotation.y,.9,4,e);d.update(e,this.speed/20)}else d.root.visible=!1;this.world.update(this.dist),Ip(this.dist);let u=ni*Wt,f=Math.round(this.dist/u),p=f*u,x={a:zn[this.world.biomeIndex(Math.max(0,(f-1)*ni))],b:zn[this.world.biomeIndex(f*ni)],t:f<=0?0:kt(p-30,p+10,this.dist)};this.fx.ambient(e,x,this.dist,this.world.nearEmitters(this.dist,this.emit)),this.fx.update(e);let m=r||this.state==="dead"?Math.sin(this.dist*.0038)*3e-4:0;Ni.value.x=Qe(Ni.value.x,m,2,e),Ni.value.y=Qe(Ni.value.y,this.state==="home"?45e-5:74e-5,2,e),this.updateCamera(e),r&&this.hooks.hud(this)}updateCamera(t){let e=this.cam,n=this.camT,s=this.portrait,r=this.t,o=5;if(this.view==="run"&&this.state==="run"){let h=this.y*.52;n.pos.set(this.x*.6,(s?4:3.25)+h,s?6.4:5.5),n.look.set(this.x*.66,1+h*.85,-6.5),n.fov=(s?74:60)+Ce((this.speed-12)*.35,0,6),o=this.runT<1.4?3.2:7}else if(this.state==="dead"||this.state==="over"){let h=this.deadGround||0;s?(n.pos.set(this.x+.9,h+2,5.6),n.look.set(this.x+.35,h-.75,1),n.fov=62):(n.pos.set(this.x-.2,h+1.9,4.9),n.look.set(this.x+1.75,h+.55,1),n.fov=46),o=3}else this.view==="shop"?(s?(n.pos.set(1.5,1.25,4.6),n.look.set(0,-.45,0),n.fov=58):(n.pos.set(.2,1.25,4.2),n.look.set(1.45,.5,0),n.fov=44),o=4):(s?(n.pos.set(1.6+Math.sin(r*.3)*.25,1.5,5.4),n.look.set(0,.3,0),n.fov=60):(n.pos.set(1.3+Math.sin(r*.3)*.25,1.4,4.4),n.look.set(1.15,.55,0),n.fov=44),o=3);let a=1-Math.exp(-o*t);e.pos.lerp(n.pos,a),e.look.lerp(n.look,a),e.fov+=(n.fov-e.fov)*a;let l=re.camera;this.shake=Math.max(0,this.shake-t*1.6);let c=this.shake*this.shake*1.4;l.position.set(e.pos.x+(Math.random()-.5)*c,e.pos.y+(Math.random()-.5)*c,e.pos.z),l.lookAt(e.look),Math.abs(l.fov-e.fov)>.02&&(l.fov=e.fov,l.updateProjectionMatrix(),this.fx.setScale(re.renderer.domElement.height/(2*Math.tan(e.fov*et/360))))}snapCamera(){this.updateCamera(10)}resized(){this.fx.setScale(re.renderer.domElement.height/(2*Math.tan(re.camera.fov*et/360)))}celebrate(){let t=this.capy.root.position;this.fx.burst(t.x,t.y+1.7,t.z-this.dist,this.fx.confettiCols(),46,7)}render(){Dp()}};var ze=i=>440*Math.pow(2,(i-69)/12);var Sv=[[76,null,79,null,76,null,72,null,74,null,76,null,79,null,null,null],[81,null,79,null,76,null,79,null,null,null,76,null,74,null,72,null],[76,null,81,null,76,null,72,null,74,null,76,null,81,null,null,null],[84,null,81,null,79,null,76,null,null,null,74,null,76,null,null,null],[77,null,81,null,77,null,72,null,74,null,77,null,81,null,null,null],[84,null,81,null,77,null,81,null,null,null,79,null,77,null,null,null],[79,null,83,null,79,null,74,null,76,null,79,null,83,null,null,null],[86,null,83,null,79,null,74,null,79,null,null,null,79,79,null,null]],wv=[[null,null,72,76,79,null,76,null,72,null,null,null,79,null,76,null],[null,null,72,76,79,null,84,null,null,null,79,null,null,null,null,null],[null,null,69,72,76,null,72,null,69,null,null,null,76,null,72,null],[null,null,69,72,76,null,81,null,null,null,76,null,null,null,null,null],[null,null,65,69,72,null,69,null,65,null,null,null,72,null,69,null],[null,null,65,69,72,null,77,null,null,null,72,null,null,null,null,null],[null,null,67,71,74,null,71,null,67,null,null,null,74,null,71,null],[null,null,67,71,74,null,79,null,83,null,79,null,74,null,71,null]],a0=[[48,60,64,67],[45,57,60,64],[41,57,60,65],[43,59,62,67]],l0=[1,0,0,1,0,0,2,0,1,0,0,1,0,0,2,0],Tv=[1,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0],Ev=[1,0,0,1,0,0,1,0,0,0,1,0,1,0,0,0],Av=[0,0,1,0,0,0,0,0,0,0,1,0,0,1,0,0],$c=class{constructor(){this.ctx=null,this.musicOn=!0,this.sfxOn=!0,this.song=null,this.step=0,this.nextT=0,this.timer=null,this.trans=0,this.wantSong=null}init(){if(this.ctx)return;let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.out=e.createDynamicsCompressor(),this.out.threshold.value=-9,this.out.knee.value=8,this.out.ratio.value=14,this.out.attack.value=.002,this.out.release.value=.12,this.out.connect(e.destination),this.sfxBus=e.createGain(),this.sfxBus.gain.value=2,this.sfxBus.connect(this.out),this.musBus=e.createGain(),this.musBus.gain.value=1.55,this.musBus.connect(this.out);let n=e.createBuffer(1,e.sampleRate,e.sampleRate),s=n.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;this.noiseBuf=n}unlock(){this.init(),this.ctx&&this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{}),this.wantSong&&!this.song&&this.music(this.wantSong)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{})}resume(){this.ctx&&this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}tone(t,e,n,s,r="sine",o=.2,a=0,l=.005){let c=this.ctx,h=c.createOscillator(),d=c.createGain();return h.type=r,h.frequency.setValueAtTime(e,n),a&&h.frequency.exponentialRampToValueAtTime(Math.max(20,a),n+s),d.gain.setValueAtTime(1e-4,n),d.gain.exponentialRampToValueAtTime(o,n+l),d.gain.exponentialRampToValueAtTime(1e-4,n+s),h.connect(d),d.connect(t),h.start(n),h.stop(n+s+.02),h}noise(t,e,n,s=.2,r="lowpass",o=800,a=0,l=.8){let c=this.ctx,h=c.createBufferSource(),d=c.createBiquadFilter(),u=c.createGain();h.buffer=this.noiseBuf,h.loop=!0,d.type=r,d.frequency.setValueAtTime(o,e),d.Q.value=l,a&&d.frequency.exponentialRampToValueAtTime(a,e+n),u.gain.setValueAtTime(1e-4,e),u.gain.exponentialRampToValueAtTime(s,e+.006),u.gain.exponentialRampToValueAtTime(1e-4,e+n),h.connect(d),d.connect(u),u.connect(t),h.start(e,Math.random()*.5),h.stop(e+n+.02)}sfx(t,e=0){if(!this.sfxOn||!this.ctx||this.ctx.state!=="running")return;let n=this.ctx.currentTime+.005,s=this.sfxBus,r=(a,l,c,h,d,u,f)=>this.tone(s,a,n+l,c,h,d,u,f),o=(a,l,c,h,d,u,f)=>this.noise(s,n+a,l,c,h,d,u,f);switch(t){case"coin":{let a=988*Math.pow(2,Math.min(e,14)/12);r(a,0,.07,"triangle",.16),r(a*1.5,.045,.13,"triangle",.15);break}case"jump":r(300,0,.2,"sine",.2,760),o(0,.1,.04,"highpass",2500);break;case"superjump":r(280,0,.34,"sine",.22,1250),r(560,.05,.3,"triangle",.1,1900);break;case"land":r(120,0,.1,"sine",.22,60),o(0,.07,.08,"lowpass",500);break;case"slide":o(0,.42,.14,"bandpass",2400,600,1.2);break;case"swoosh":o(0,.1,.07,"bandpass",1500,3200,.9);break;case"bonk":r(200,0,.2,"triangle",.4,80),o(0,.06,.2,"lowpass",1200);break;case"crash":r(220,0,.25,"triangle",.45,70),o(0,.12,.3,"lowpass",1600),r(620,.16,.6,"triangle",.16,150),r(590,.2,.6,"sine",.1,130);break;case"honk":for(let a of[0,.21]){let l=this.ctx.createOscillator(),c=this.ctx.createGain(),h=this.ctx.createBiquadFilter();l.type="sawtooth",l.frequency.setValueAtTime(430,n+a),l.frequency.exponentialRampToValueAtTime(330,n+a+.15),h.type="bandpass",h.frequency.value=1150,h.Q.value=2.2,c.gain.setValueAtTime(1e-4,n+a),c.gain.exponentialRampToValueAtTime(.3,n+a+.015),c.gain.exponentialRampToValueAtTime(1e-4,n+a+.17),l.connect(h),h.connect(c),c.connect(s),l.start(n+a),l.stop(n+a+.2)}break;case"power":[72,76,79,84].forEach((a,l)=>r(ze(a),l*.06,.22,"triangle",.2)),r(ze(96),.24,.3,"sine",.08);break;case"powerdown":r(ze(72),0,.12,"triangle",.12),r(ze(67),.1,.18,"triangle",.12);break;case"pop":o(0,.12,.3,"highpass",1200),r(900,0,.16,"sine",.25,260);break;case"heart":r(ze(76),0,.14,"square",.08),r(ze(69),.12,.24,"square",.08);break;case"world":r(ze(79),0,.5,"sine",.14),r(ze(84),.12,.6,"sine",.13),r(ze(91),.24,.8,"sine",.09);break;case"go":r(ze(72),0,.1,"triangle",.16),r(ze(79),.09,.22,"triangle",.18);break;case"click":r(720,0,.05,"triangle",.14,520);break;case"back":r(520,0,.06,"triangle",.12,380);break;case"buy":r(ze(88),0,.12,"triangle",.18),r(ze(93),.08,.3,"triangle",.18),r(ze(100),.16,.4,"sine",.1);break;case"nope":r(200,0,.12,"square",.07),r(170,.1,.16,"square",.07);break;case"goal":[72,76,79,84,88].forEach((a,l)=>r(ze(a),l*.08,.3,"triangle",.17));break;case"best":[72,76,79,84,79,84,91].forEach((a,l)=>r(ze(a),l*.1,.34,"triangle",.18)),[60,64,67].forEach(a=>r(ze(a),.7,.9,"triangle",.1));break;case"count":r(ze(72),0,.14,"triangle",.2);break;case"countgo":r(ze(84),0,.3,"triangle",.22);break;case"tick":r(1400+e*40,0,.03,"sine",.08);break}}music(t){if(this.wantSong=t||null,!t){this.song=null,this.timer&&(clearInterval(this.timer),this.timer=null);return}!this.ctx||!this.musicOn||this.song!==t&&(this.song=t,this.step=0,this.nextT=this.ctx.currentTime+.08,this.timer||(this.timer=setInterval(()=>this.tick(),45)))}setMusic(t){if(this.musicOn=t,t)this.wantSong&&this.music(this.wantSong);else{let e=this.wantSong;this.music(null),this.wantSong=e}}setSfx(t){this.sfxOn=t}duck(t){this.ctx&&this.musBus.gain.setTargetAtTime(t?.35:1.55,this.ctx.currentTime,.08)}tick(){if(!this.song||!this.ctx||this.ctx.state!=="running")return;let t=this.ctx.currentTime;this.nextT<t&&(this.nextT=t+.05);let e=this.song==="run"?60/128/4:60/92/4;for(;this.nextT<t+.2;)this.song==="run"?this.runStep(this.step,this.nextT,e):this.menuStep(this.step,this.nextT,e),this.nextT+=e,this.step++}marimba(t,e,n=.13,s=.3){let r=ze(t+this.trans);this.tone(this.musBus,r,e,s,"sine",n),this.tone(this.musBus,r*4,e,s*.3,"sine",n*.22),this.tone(this.musBus,r*2,e,s*.6,"sine",n*.3)}runStep(t,e,n){let s=t%16,r=Math.floor(t/16),o=Math.floor(r/8)%4,a=r%8,l=a0[Math.floor(a/2)],c=this.musBus,h=(o===2?wv:Sv)[a][s];if(h&&this.marimba(h,e,.12,.32),l0[s]){let d=l[0]+(l0[s]===2?7:0)+this.trans;this.tone(c,ze(d),e,.24,"triangle",.26),this.tone(c,ze(d+12),e,.12,"sine",.06)}if(Tv[s]&&this.tone(c,150,e,.13,"sine",.42,46),s%2===0?this.noise(c,e,.035,s%4===2?.05:.025,"highpass",7e3):this.noise(c,e,.02,.014,"highpass",8e3),Ev[s]&&o!==2&&this.tone(c,1650,e,.045,"sine",.05),Av[s])for(let d=1;d<4;d++)this.tone(c,ze(l[d]+this.trans),e,.16,"triangle",.035);(s===4||s===12)&&this.noise(c,e,.09,.07,"bandpass",1900,0,.9)}menuStep(t,e,n){let s=t%16,r=Math.floor(t/16),o=a0[Math.floor(r%8/2)],a=this.musBus,l=[0,null,1,null,2,null,3,null,2,null,1,null,3,null,2,null][s];if(l!==null){let c=l===0?o[0]+12:o[l]+(s===12?12:0);this.marimba(c,e,.085,.5)}if(s===0){for(let c=1;c<4;c++)this.tone(a,ze(o[c]),e,n*15,"sine",.028,0,.4);this.tone(a,ze(o[0]),e,n*10,"triangle",.1,0,.02)}s===8&&this.tone(a,ze(o[0]+7),e,n*6,"triangle",.07,0,.02),s%4===2&&this.noise(a,e,.03,.012,"highpass",7e3)}};var c0="capy-dash-v1",Zc=["#ff8a1f","#35b6f0","#ff5d8f","#55c95a","#a06bff","#ffc928"],Br=[150,350,750,1500],u0=[{id:"coins",text:"Grab {n} oranges in one run",stat:"coins",run:!0,n:[30,60,100,160,250,400],r:[50,80,120,180,260,400]},{id:"dist",text:"Run {n} m in one run",stat:"dist",run:!0,n:[300,600,1e3,1600,2500,4e3],r:[50,80,120,180,260,400]},{id:"score",text:"Score {n} in one run",stat:"score",run:!0,n:[800,2e3,4e3,7e3,12e3,2e4],r:[50,80,120,180,260,400]},{id:"worlds",text:"Visit {n} worlds in one run",stat:"biomes",run:!0,n:[2,3,4,6,8],r:[60,100,160,260,400]},{id:"jumps",text:"Jump {n} times",stat:"jumps",n:[20,50,100,200,400],r:[40,70,110,170,260]},{id:"slides",text:"Slide {n} times",stat:"slides",n:[15,40,80,160,320],r:[40,70,110,170,260]},{id:"powers",text:"Pick up {n} power-ups",stat:"powers",n:[4,10,20,40,80],r:[50,80,120,180,280]},{id:"tops",text:"Run along the top of {n} platforms",stat:"tops",n:[3,8,16,30,60],r:[50,80,120,180,280]},{id:"coinsT",text:"Collect {n} oranges",stat:"coins",n:[150,400,800,1500,3e3],r:[50,90,140,200,320]},{id:"distT",text:"Run {n} m in total",stat:"dist",n:[1500,4e3,8e3,15e3,3e4],r:[50,90,140,200,320]}],Or=i=>u0.find(t=>t.id===i),td=i=>{let t=Or(i.id);return t.text.replace("{n}",t.n[i.tier].toLocaleString())},d0=i=>Or(i.id).n[i.tier],f0=i=>Or(i.id).r[i.tier];function h0(){return{v:1,music:!0,sfx:!0,cur:-1,profiles:[],top:[]}}function Rv(i,t){let e={name:i,color:t,coins:0,best:{easy:0,normal:0,fast:0},hats:["none","yuzu"],skins:["classic"],hat:"yuzu",skin:"classic",up:{},mode:"normal",tut:!1,goals:[],tiers:{},goalsDone:0,runs:0,totalDist:0,totalCoins:0};for(let n of Qi)e.up[n]=0;return Qu(e),e}function Qu(i){let t=0;for(;i.goals.length<3&&t++<50;){let e=u0.filter(s=>!i.goals.some(r=>r.id===s.id)&&(i.tiers[s.id]||0)<s.n.length);if(!e.length)break;let n=i.goalsDone===0&&i.goals.length===0?Or("coins"):i.goalsDone===0&&i.goals.length===1?Or("jumps"):e[Math.floor(Math.random()*e.length)];i.goals.some(s=>s.id===n.id)||i.goals.push({id:n.id,tier:i.tiers[n.id]||0,prog:0})}}var jt={data:h0(),load(){try{let i=localStorage.getItem(c0);if(i){let t=JSON.parse(i);t&&t.v===1&&Array.isArray(t.profiles)&&(this.data=Object.assign(h0(),t))}}catch{}for(let i of this.data.profiles){for(let t of Qi)t in i.up||(i.up[t]=0);Lr.some(t=>t.id===i.hat)||(i.hat="yuzu"),Ss.some(t=>t.id===i.skin)||(i.skin="classic"),i.tiers||(i.tiers={}),Qu(i)}return this.data.cur>=this.data.profiles.length&&(this.data.cur=this.data.profiles.length-1),this.data},write(){try{localStorage.setItem(c0,JSON.stringify(this.data))}catch{}},get me(){return this.data.profiles[this.data.cur]||null},addProfile(i,t){let e=Rv(i,t);return this.data.profiles.push(e),this.data.cur=this.data.profiles.length-1,this.write(),e},removeProfile(i){this.data.profiles.splice(i,1),this.data.cur>=this.data.profiles.length&&(this.data.cur=this.data.profiles.length-1),this.write()},select(i){this.data.cur=i,this.write()},finishRun(i){let t=this.me;if(!t)return{best:!1,done:[],bonus:0};let e={best:!1,done:[],bonus:0,prevBest:t.best[i.mode]||0};t.runs++,t.totalDist+=i.dist,t.totalCoins+=i.coins,t.coins+=i.coins,t.tut=!0,i.score>(t.best[i.mode]||0)&&(t.best[i.mode]=i.score,e.best=e.prevBest>0||i.score>200);let n=Object.assign({},i.stats,{score:i.score,dist:i.dist,coins:i.coins});for(let s of t.goals){let r=Or(s.id),o=n[r.stat]||0;if(s.prog=r.run?Math.max(s.prog,o):s.prog+o,s.prog>=r.n[s.tier]){let a=r.r[s.tier];e.done.push({text:td(s),reward:a}),e.bonus+=a,t.coins+=a,t.goalsDone++,t.tiers[s.id]=s.tier+1,s.done=!0}}return t.goals=t.goals.filter(s=>!s.done),Qu(t),i.score>0&&(this.data.top.push({name:t.name,color:t.color,score:i.score,mode:i.mode}),this.data.top.sort((s,r)=>r.score-s.score),this.data.top.length=Math.min(this.data.top.length,10)),this.write(),e}};var p0=`<svg class="logo" viewBox="0 0 560 310" role="img" aria-label="Capy Dash">

<g transform="rotate(-4 280 155)">
<g opacity=".9" stroke="#fff" stroke-width="9" stroke-linecap="round"><path d="M30 214h58M14 244h46M44 274h40"/></g>
<text x="270" y="142" font-size="158" stroke-width="34" fill="#4a2710">CAPY</text>
<text x="270" y="130" font-size="158" stroke-width="30" fill="url(#lgA)">CAPY</text>
<text x="306" y="286" font-size="142" stroke-width="32" fill="#4a2710">DASH</text>
<text x="306" y="275" font-size="142" stroke-width="28" fill="url(#lgB)">DASH</text>
<g transform="translate(486 62) rotate(14)"><circle r="30" fill="#ff9a1f" stroke="#4a2710" stroke-width="8"/><path d="M-17-6a20 20 0 0 1 14-13" stroke="#ffd98a" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M0-27c3-13 16-19 29-15-2 13-13 20-29 15z" fill="#5ccc3c" stroke="#4a2710" stroke-width="7" stroke-linejoin="round"/></g>
</g></svg>`;var Xe=(i,t)=>`<svg viewBox="0 0 ${i} ${i}" aria-hidden="true">${t}</svg>`,Se={play:Xe(24,'<path fill="currentColor" d="M7 4.6v14.8a1.1 1.1 0 0 0 1.7.9l12-7.4a1.1 1.1 0 0 0 0-1.8l-12-7.4A1.1 1.1 0 0 0 7 4.600z"/>'),pause:Xe(24,'<rect x="5" y="4" width="5.2" height="16" rx="1.6" fill="currentColor"/><rect x="13.8" y="4" width="5.2" height="16" rx="1.6" fill="currentColor"/>'),home:Xe(24,'<path fill="currentColor" d="M12 2.8 2.6 11a1 1 0 0 0 .7 1.7H5V20a1 1 0 0 0 1 1h4.2v-5.6h3.600V21H18a1 1 0 0 0 1-1v-7.300h1.700a1 1 0 0 0 .7-1.700z"/>'),x:Xe(24,'<path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="4" stroke-linecap="round" fill="none"/>'),back:Xe(24,'<path d="M14.500 5 7.500 12l7 7" stroke="currentColor" stroke-width="4.200" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'),hat:Xe(24,'<path fill="currentColor" d="M7.500 5.500h9a1 1 0 0 1 1 1V14h-11V6.500a1 1 0 0 1 1-1zM3 15.200h18a1 1 0 0 1 1 1v.800a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-.800a1 1 0 0 1 1-1z"/>'),goal:Xe(24,'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.800"/><circle cx="12" cy="12" r="4.600" fill="none" stroke="currentColor" stroke-width="2.800"/><circle cx="12" cy="12" r="1.600" fill="currentColor"/>'),cup:Xe(24,'<path fill="currentColor" d="M7 3h10v2h3.500a1 1 0 0 1 1 1v1.500a4.500 4.500 0 0 1-4.700 4.500A5.500 5.500 0 0 1 13.200 15v2.500H16a1 1 0 0 1 1 1V21H7v-2.500a1 1 0 0 1 1-1h2.800V15a5.500 5.500 0 0 1-3.600-3A4.500 4.500 0 0 1 2.500 7.500V6a1 1 0 0 1 1-1H7zm0 4H4.500v.500A2.500 2.500 0 0 0 7 10zm10 0v3a2.500 2.500 0 0 0 2.500-2.500V7z"/>'),gear:Xe(24,'<path fill="currentColor" d="M13.600 2.500l.5 2.300 1.700.7 2-1.300 2 2-1.300 2 .7 1.700 2.300.5v2.800l-2.300.5-.7 1.700 1.300 2-2 2-2-1.300-1.700.7-.5 2.300h-2.800l-.5-2.300-1.700-.7-2 1.300-2-2 1.300-2-.7-1.700-2.300-.5v-2.800l2.300-.5.7-1.700-1.300-2 2-2 2 1.300 1.700-.7.5-2.300zM12 8.600a3.400 3.400 0 1 0 0 6.800 3.400 3.400 0 0 0 0-6.800z"/>'),check:Xe(24,'<path d="M5 12.500l4.500 4.500L19 7.500" stroke="currentColor" stroke-width="4.200" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'),trash:Xe(24,'<path fill="currentColor" d="M9 3h6l1 2h4v2.500H4V5h4zM5.800 9h12.400l-.9 11a1.500 1.500 0 0 1-1.500 1.400H8.200A1.500 1.500 0 0 1 6.700 20z"/>'),retry:Xe(24,'<path d="M19 12a7 7 0 1 1-2.300-5.200" stroke="currentColor" stroke-width="3.600" stroke-linecap="round" fill="none"/><path fill="currentColor" d="M20.500 3.200v6.300h-6.300z"/>'),plus:Xe(24,'<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="4.200" stroke-linecap="round"/>'),heart:Xe(24,'<path fill="#ff4d6d" stroke="#4a2710" stroke-width="2" stroke-linejoin="round" d="M12 20.500S3.500 15.300 3.500 9.300A4.600 4.600 0 0 1 12 6.900a4.600 4.600 0 0 1 8.500 2.400c0 6-8.500 11.200-8.500 11.200z"/><path d="M7.200 8.200a2.400 2.400 0 0 1 2.300-1" stroke="#fff" stroke-width="1.600" stroke-linecap="round" fill="none" opacity=".8"/>'),orange:Xe(32,'<circle cx="16" cy="18" r="11" fill="#ff9a1f" stroke="#4a2710" stroke-width="2.600"/><path d="M9.500 15.500a7 7 0 0 1 5-4.500" stroke="#ffd27a" stroke-width="2.600" stroke-linecap="round" fill="none"/><path d="M16 8c1-4 5-6 9-5-.5 4-4 6.500-9 5z" fill="#5ccc3c" stroke="#4a2710" stroke-width="2.200" stroke-linejoin="round"/>'),hand:Xe(64,'<path d="M27 7c-3 0-5.200 2.300-5.200 5.200v22.300l-4.600-3.800c-2.400-2-6-1.300-7.500 1.400-1 1.900-.7 4.200.6 5.900l11.500 15c2.200 2.900 5.600 4.500 9.200 4.500h10.500c6.300 0 11.400-5.100 11.400-11.400V31.500c0-2.800-2.200-5-5-5-1.100 0-2.200.4-3 1-.8-2-2.700-3.400-5-3.400-1.500 0-2.800.600-3.800 1.600-.900-1.600-2.600-2.700-4.600-2.700-.700 0-1.300.100-1.900.400V12.200C29.600 9.300 29.900 7 27 7z" fill="#fff" stroke="#4a2710" stroke-width="3.600" stroke-linejoin="round"/>'),up:Xe(48,'<path d="M24 40V12M12 22 24 9l12 13" stroke="#35b6f0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'),down:Xe(48,'<path d="M24 8v28M12 26l12 13 12-13" stroke="#ff5d8f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'),lr:Xe(48,'<path d="M6 24h36M15 13 5 24l10 11M33 13l10 11-10 11" stroke="#5ccc3c" stroke-width="6.500" stroke-linecap="round" stroke-linejoin="round" fill="none"/>')},Jc={magnet:Xe(32,'<path d="M6 5v11a10 10 0 0 0 20 0V5h-7v11a3 3 0 0 1-6 0V5z" fill="#ff4b5c" stroke="#4a2710" stroke-width="2.400" stroke-linejoin="round"/><path d="M6 5h7v5H6zM19 5h7v5h-7z" fill="#fff" stroke="#4a2710" stroke-width="2.400" stroke-linejoin="round"/>'),shield:Xe(32,'<circle cx="16" cy="16" r="12" fill="#bfeeff" stroke="#4a2710" stroke-width="2.400"/><path d="M9 12a8 8 0 0 1 6-4.500" stroke="#fff" stroke-width="2.800" stroke-linecap="round" fill="none"/><path d="M16 10l1.800 3.800 4.200.5-3.100 2.900.8 4.100-3.700-2-3.700 2 .8-4.100-3.100-2.900 4.200-.5z" fill="#35b6f0" stroke="#4a2710" stroke-width="1.600" stroke-linejoin="round"/>'),x2:Xe(32,'<path d="M16 2.500l3.900 8.300 9.100 1.100-6.700 6.300 1.700 9-8-4.400-8 4.400 1.700-9L3 11.900l9.100-1.100z" fill="#ffc928" stroke="#4a2710" stroke-width="2.400" stroke-linejoin="round"/><text x="16" y="20.500" text-anchor="middle" font-family="Lilita,sans-serif" font-size="10.500" fill="#4a2710">x2</text>'),spring:Xe(32,'<path d="M9 27h14M9 21.500l14-3.500M9 16l14-3.500M9 10.500 23 7" stroke="#4a2710" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M9 27h14M9 21.500l14-3.500M9 16l14-3.500M9 10.500 23 7" stroke="#55d86a" stroke-width="2.800" stroke-linecap="round" fill="none"/>'),fly:Xe(32,'<path d="M16 21v8" stroke="#4a2710" stroke-width="2" stroke-linecap="round"/><ellipse cx="10" cy="12" rx="6.500" ry="8" fill="#ff4b5c" stroke="#4a2710" stroke-width="2.200"/><ellipse cx="22" cy="12" rx="6.500" ry="8" fill="#35c6f0" stroke="#4a2710" stroke-width="2.200"/><ellipse cx="16" cy="13.500" rx="6.500" ry="8" fill="#ffd23f" stroke="#4a2710" stroke-width="2.200"/>')},m0=p0,Pn=i=>Math.floor(i).toLocaleString("en-US"),vi=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),ed=(i,t="")=>`<span class="av ${t}" style="background:${i.color}">${vi((i.name||"?").trim().charAt(0).toUpperCase())}</span>`,Pv=i=>{let t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstElementChild},Kc=class{constructor(t,e){this.root=t,this.app=e,this.cache={},this.pwEls={},this.thumbs={},this.shopTab="hats",this.sel=null,this.toastT=0,t.insertAdjacentHTML("beforeend",`
<div id="vig"></div>
<div id="home" class="screen">
  <div class="topbar"><button class="chip tap" data-act="players" id="who"></button><div class="chip purse" id="purse"></div></div>
  <div class="logoP">${m0}</div>
  <div class="col">
    ${m0}
    <div class="best" id="best"></div>
    <div class="seg tap" id="modes">${Object.values(yi).map(n=>`<button data-act="mode" data-m="${n.id}" class="m-${n.id}">${n.name}</button>`).join("")}</div>
    <button class="btn green huge" data-act="play">${Se.play}PLAY</button>
    <div class="row">
      <div class="cap"><button class="btn round pink" data-act="shop" aria-label="Shop">${Se.hat}</button>Shop</div>
      <div class="cap"><button class="btn round blue" data-act="goals" aria-label="Goals">${Se.goal}</button>Goals</div>
      <div class="cap"><button class="btn round" data-act="top" aria-label="Top runs">${Se.cup}</button>Top Runs</div>
      <div class="cap"><button class="btn round cream" data-act="settings" aria-label="Settings">${Se.gear}</button>Settings</div>
    </div>
  </div>
</div>
<div id="hud" class="screen">
  <div class="tl"><button class="btn round cream" data-act="pause" aria-label="Pause">${Se.pause}</button><div id="hearts"></div></div>
  <div class="tr"><div id="score" class="ol">0</div><div class="ocount ol">${Se.orange}<span id="ocount">0</span></div><div id="mult" class="ol hide">x2</div></div>
  <div id="powers"></div>
  <div id="toast"></div>
  <div id="hint" class="hide"><div class="hand">${Se.hand}</div><div class="t ol"></div></div>
  <div id="count" class="ol hide"></div>
</div>
<div id="shop">
  <button class="btn round cream back" data-act="shopClose" aria-label="Back">${Se.back}</button>
  <div class="chip purse" id="purse2"></div>
  <div class="wearing ol" id="wearing"></div>
  <div class="panel">
    <div class="tabs"><button data-act="tab" data-t="hats">Hats</button><button data-act="tab" data-t="skins">Colors</button><button data-act="tab" data-t="boosts">Boosts</button></div>
    <div class="body"><div id="shopBody"></div></div>
    <div class="buybar" id="buybar"></div>
  </div>
</div>
<div id="modal" class="dim"><div class="panel" id="modalPanel"></div></div>
<div id="over" class="dim clear"><div class="panel" id="overPanel"></div></div>`),this.$=n=>t.querySelector("#"+n),t.addEventListener("click",n=>{let s=n.target.closest("[data-act]");!s||s.disabled||this.act(s.dataset.act,s)}),t.addEventListener("input",n=>{n.target.id==="pname"&&(n.target.value=n.target.value.replace(/[^\p{L}\p{N} .'-]/gu,"").slice(0,10))}),t.addEventListener("keydown",n=>{n.target.id==="pname"&&(n.stopPropagation(),n.key==="Enter"&&(n.preventDefault(),this.act("pCreate")))})}act(t,e){let n=this.app,s=n.sound,r=jt.me,o=()=>s.sfx("click");switch(t){case"play":n.play();break;case"pause":o(),n.pause();break;case"resume":o(),this.closeModal(),n.resume();break;case"restart":o(),this.closeModal(),this.closeOver(),n.play();break;case"again":this.closeOver(),n.play();break;case"quit":o(),this.closeModal(),this.closeOver(),n.home();break;case"mode":o(),r.mode=e.dataset.m,jt.write(),this.refreshHome();break;case"shop":o(),this.closeOver(),this.openShop();break;case"shopClose":s.sfx("back"),this.closeShop();break;case"tab":o(),this.shopTab=e.dataset.t,this.sel=null,this.renderShop();break;case"pick":o(),this.sel=e.dataset.id,this.preview(),this.renderShop(!0);break;case"buy":this.buy();break;case"wear":this.wear();break;case"upg":this.upgrade(e.dataset.id);break;case"goals":o(),this.goals();break;case"top":o(),this.top();break;case"settings":o(),this.settings();break;case"close":if(s.sfx("back"),this.closeModal(),this.afterClose){let a=this.afterClose;this.afterClose=null,a()}break;case"music":o(),jt.data.music=!jt.data.music,jt.write(),s.setMusic(jt.data.music),e.classList.toggle("on",jt.data.music);break;case"sfx":jt.data.sfx=!jt.data.sfx,jt.write(),s.setSfx(jt.data.sfx),e.classList.toggle("on",jt.data.sfx),o();break;case"players":o(),this.players();break;case"pSel":o(),jt.select(+e.dataset.i),n.applyLook(),this.closeModal(),this.refreshHome(),n.game.capy.happy();break;case"pNew":o(),this.newPlayer(!0);break;case"pColor":o(),this.pcolor=e.dataset.c;for(let a of this.$("modalPanel").querySelectorAll(".colors button"))a.classList.toggle("on",a===e);break;case"pCreate":this.createPlayer();break;case"pDel":o(),this.confirmDelete(+e.dataset.i);break;case"pDelYes":s.sfx("back"),jt.removeProfile(+e.dataset.i),n.applyLook(),jt.me?(this.players(),this.refreshHome()):this.newPlayer(!1);break}}screen(t){for(let e of["home","hud"])this.$(e).classList.toggle("on",e===t);this.$("vig").classList.toggle("on",t==="hud")}splash(t){let e=document.querySelector("#splash .bar i");e&&(e.style.width=Math.round(4+t*96)+"%")}hideSplash(){let t=document.getElementById("splash");t&&(t.classList.add("out"),setTimeout(()=>t.remove(),600))}refreshHome(){let t=jt.me;if(!t)return;this.$("who").innerHTML=`${ed(t)}<span><span class="nm">${vi(t.name)}</span><small>Tap to switch</small></span>`,this.purse();let e=t.best[t.mode]||0;this.$("best").innerHTML=e?`Best <b>${Pn(e)}</b>`:"Ready to run?";for(let n of this.$("modes").children)n.classList.toggle("on",n.dataset.m===t.mode)}purse(){let t=jt.me;if(!t)return;let e=`${Se.orange}<span>${Pn(t.coins)}</span>`;this.$("purse").innerHTML=e,this.$("purse2").innerHTML=e}hudStart(t){this.cache={},this.$("powers").innerHTML="",this.$("toast").innerHTML="",this.pwEls={},this.$("hearts").innerHTML=t.lives>1?Se.heart.repeat(t.lives):"",this.$("score").textContent="0",this.$("ocount").textContent="0",this.$("mult").classList.add("hide"),this.$("hint").classList.add("hide"),this.$("count").classList.add("hide")}hud(t){let e=this.cache,n=Math.floor(t.score);e.s!==n&&(e.s=n,this.$("score").textContent=Pn(n)),e.o!==t.coinsRun&&(e.o=t.coinsRun,this.$("ocount").textContent=Pn(t.coinsRun));let s=t.pw.x2>0;if(e.x2!==s&&(e.x2=s,this.$("mult").classList.toggle("hide",!s)),e.l!==t.lives&&t.mode.lives>1){e.l=t.lives;let r=this.$("hearts").children;for(let o=0;o<r.length;o++)r[o].classList.toggle("off",o>=t.lives)}for(let r of Qi){let o=t.pw[r]>0,a=this.pwEls[r];if(o&&!a&&(a=Pv(`<div class="pw"><div class="ring"></div><div class="in">${Jc[r]}</div></div>`),this.pwEls[r]=a,this.$("powers").appendChild(a)),!o&&a){a.remove(),this.pwEls[r]=null;continue}if(o){let l=Math.round(t.pw[r]/t.pwMax[r]*60);a._f!==l&&(a._f=l,a.firstChild.style.background=`conic-gradient(#${ji[r].color.toString(16).padStart(6,"0")} ${l*6}deg, rgba(255,246,220,.55) 0)`)}}}toast(t,e,n){let s=this.$("toast");s.innerHTML=`<div class="ol ${e||""}">${n&&Jc[n]?Jc[n]:""}${vi(t)}</div>`}hint(t,e){let n=this.$("hint");if(!t){n.classList.add("hide");return}n.className=t,n.querySelector(".t").textContent=t==="side"?"Swipe left or right!":t==="jump"?"Swipe up to jump!":"Swipe down to slide!",n.querySelector(".hand").style.visibility=e?"visible":"hidden"}countdown(t){let e=this.$("count"),n=this.app.sound,s=3;e.classList.remove("hide");let r=()=>{if(s===0){e.classList.add("hide"),e.innerHTML="",t();return}e.innerHTML=`<span>${s}</span>`,n.sfx(s===1?"countgo":"count"),s--,this.cdT=setTimeout(r,620)};clearTimeout(this.cdT),r()}cancelCountdown(){clearTimeout(this.cdT),this.$("count").classList.add("hide")}modal(t,e=!0){this.$("modalPanel").innerHTML=(e?`<button class="btn round cream x" data-act="close" aria-label="Close">${Se.x}</button>`:"")+t,this.$("modal").classList.add("on")}closeModal(){this.$("modal").classList.remove("on")}get modalOpen(){return this.$("modal").classList.contains("on")}closeOver(){this.$("over").classList.remove("on")}pauseMenu(){let t=jt.data;this.modal(`<h2>Paused</h2>
      <div class="body">
        <div class="card tog"><h3>Music</h3><button class="sw ${t.music?"on":""}" data-act="music" aria-label="Music"></button></div>
        <div class="card tog"><h3>Sounds</h3><button class="sw ${t.sfx?"on":""}" data-act="sfx" aria-label="Sounds"></button></div>
      </div>
      <div class="btns"><button class="btn green" data-act="resume">${Se.play}Keep Going</button></div>
      <div class="btns"><button class="btn cream small" data-act="restart">${Se.retry}Start Over</button><button class="btn cream small" data-act="quit">${Se.home}Home</button></div>`,!1)}goals(){let t=jt.me,e=t.goals.map(n=>{let s=d0(n),r=Math.min(n.prog,s);return`<div class="card"><div class="grow"><h3>${vi(td(n))}</h3><div class="prog"><i style="width:${Math.round(r/s*100)}%"></i></div><small>${Pn(r)} / ${Pn(s)}</small></div><div class="rew">+${f0(n)}${Se.orange}</div></div>`}).join("");this.modal(`<h2>Goals</h2><p>Finish a goal to win bonus oranges. A new one pops up each time.</p><div class="body">${e||'<div class="empty">You finished every goal. Amazing!</div>'}</div><p>Goals finished: ${t.goalsDone}</p>`)}top(){let e=jt.data.top.map((n,s)=>`<div class="card"><div class="rank r${s+1}">${s+1}</div>${ed(n)}<div class="grow"><h3>${vi(n.name)}</h3><span class="tag ${n.mode}">${yi[n.mode]?yi[n.mode].name:""}</span></div><div class="sc">${Pn(n.score)}</div></div>`).join("");this.modal(`<h2>Top Runs</h2><div class="body">${e||'<div class="empty">No runs yet. Go set the first score!</div>'}</div>`)}settings(){let t=jt.data;this.modal(`<h2>Settings</h2>
      <div class="body">
        <div class="card tog"><h3>Music</h3><button class="sw ${t.music?"on":""}" data-act="music" aria-label="Music"></button></div>
        <div class="card tog"><h3>Sounds</h3><button class="sw ${t.sfx?"on":""}" data-act="sfx" aria-label="Sounds"></button></div>
        <div class="swipes">
          <div class="card">${Se.lr}<h3>Swipe sideways</h3><small>Change lanes</small></div>
          <div class="card">${Se.up}<h3>Swipe up</h3><small>Jump</small></div>
          <div class="card">${Se.down}<h3>Swipe down</h3><small>Slide under</small></div>
          <div class="card">${Se.heart}<h3>Easy mode</h3><small>3 hearts and a slower run</small></div>
        </div>
        <p><small>Everything is saved on this iPad only. 3D by three.js. Fonts: Lilita One and Nunito.</small></p>
      </div>`)}players(){let t=jt.data,e=t.profiles.map((s,r)=>`<div class="pl ${r===t.cur?"on":""}" data-act="pSel" data-i="${r}" role="button">${ed(s)}<span>${vi(s.name)}</span><small>Best ${Pn(Math.max(s.best.easy,s.best.normal,s.best.fast))}</small><button class="del" data-act="pDel" data-i="${r}" aria-label="Delete ${vi(s.name)}">${Se.trash}</button></div>`).join(""),n=t.profiles.length<6?'<div class="pl add" data-act="pNew" role="button"><span class="av">+</span><span>New player</span></div>':"";this.modal(`<h2>Who's Playing?</h2><div class="body"><div class="plist">${e}${n}</div></div>`)}newPlayer(t){this.pcolor=Zc[jt.data.profiles.length%Zc.length],this.modal(`<h2>${jt.data.profiles.length?"New Player":"Welcome!"}</h2>
      <p>${jt.data.profiles.length?"Type a name and pick a colour.":"What's your name, runner?"}</p>
      <div class="field"><input id="pname" type="text" maxlength="10" placeholder="Your name" autocomplete="off" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="done"></div>
      <div class="colors">${Zc.map(e=>`<button data-act="pColor" data-c="${e}" style="background:${e}" class="${e===this.pcolor?"on":""}" aria-label="Colour"></button>`).join("")}</div>
      <div class="btns"><button class="btn green" data-act="pCreate">Let's Go!</button></div>`,t),this.afterClose=t?()=>this.players():null}createPlayer(){let t=this.$("modalPanel").querySelector("#pname"),e=(t?t.value:"").trim().slice(0,10)||"Player "+(jt.data.profiles.length+1);t&&t.blur(),jt.addProfile(e,this.pcolor),this.afterClose=null,this.app.sound.sfx("goal"),this.app.applyLook(),this.closeModal(),this.refreshHome(),this.app.game.capy.happy(),this.app.onReady()}confirmDelete(t){let e=jt.data.profiles[t];this.modal(`<h2>Delete ${vi(e.name)}?</h2><p>${vi(e.name)}'s oranges, hats and scores will be gone for good.</p><div class="btns"><button class="btn green" data-act="players">Keep</button><button class="btn pink" data-act="pDelYes" data-i="${t}">${Se.trash}Delete</button></div>`,!1)}gameOver(t,e){let n=this.app.sound,s=jt.me,r=t.cause==="caught"?"Gus Got You!":["Bonk!","Oof!","Whoops!","So Close!"][Math.floor(Math.random()*4)],o=e.done.map((u,f)=>`<div class="card" style="animation-delay:${.9+f*.25}s"><span class="ck">${Se.check}</span><div class="grow"><h3>${vi(u.text)}</h3><small>Goal complete!</small></div><div class="rew">+${u.reward}${Se.orange}</div></div>`).join("");this.$("overPanel").innerHTML=`<h2>${r}</h2>
      ${e.best?'<div class="ribbon">New Best!</div>':""}
      <div class="bigscore" id="bigscore">0</div>
      <div class="stats">
        <div class="stat"><b>${Se.orange}+${Pn(t.coins)}</b><small>Oranges</small></div>
        <div class="stat"><b>${Pn(t.dist)} m</b><small>Distance</small></div>
        <div class="stat"><b>${Pn(Math.max(e.prevBest,t.score))}</b><small>Best (${yi[t.mode].name})</small></div>
      </div>
      ${o?`<div class="gdone">${o}</div>`:""}
      <div class="btns"><button class="btn green huge" data-act="again">${Se.retry}AGAIN</button></div>
      <div class="btns"><button class="btn cream small" data-act="quit">${Se.home}Home</button><button class="btn pink small" data-act="shop">${Se.hat}Shop</button></div>`,this.$("over").classList.add("on");let a=this.$("bigscore"),l=performance.now(),c=Math.min(1100,400+t.score*.4),h=-1,d=u=>{let f=Math.min(1,(u-l)/c),p=Math.round(t.score*(1-Math.pow(1-f,3)));a.textContent=Pn(p);let x=Math.floor(f*14);x!==h&&f<1&&(h=x,n.sfx("tick",x)),f<1&&this.$("over").classList.contains("on")?requestAnimationFrame(d):f>=1&&(n.sfx(e.best?"best":e.done.length?"goal":"power"),e.best&&this.app.celebrate())};requestAnimationFrame(d)}openShop(){this.fromOver=this.app.game.state!=="home",this.fromOver&&this.app.home(!0),this.screen(null),this.$("shop").classList.add("on"),this.app.game.view="shop",this.sel=null,this.renderShop()}closeShop(){this.$("shop").classList.remove("on"),this.app.game.view="home",this.app.applyLook(),this.screen("home"),this.refreshHome()}thumb(t,e){let n=t+":"+e;return this.thumbs[n]||(this.thumbs[n]=this.app.thumb(t,e)),this.thumbs[n]}renderShop(t){let e=jt.me,n=this.$("shopBody"),s=this.shopTab,r=t?n.parentNode.scrollTop:0;for(let o of this.$("shop").querySelectorAll(".tabs button"))o.classList.toggle("on",o.dataset.t===s);if(this.purse(),s==="boosts")n.className="",n.innerHTML=Qi.map(o=>{let a=e.up[o]||0,l=a>=Br.length,c=l?0:Br[a];return`<div class="card boost" style="margin-bottom:calc(var(--u)*1.2)"><div class="ic">${Jc[o]}</div><div class="grow"><h3>${ji[o].name}</h3><small>${ji[o].desc}. Lasts ${Wc(o,a).toFixed(0)} seconds.</small><div class="pips">${[0,1,2,3,4].map(h=>`<i class="${h<=a?"on":""}"></i>`).join("")}</div></div>
          ${l?'<button class="btn small gray" disabled>MAX</button>':`<button class="btn small ${e.coins>=c?"green":"gray"}" data-act="upg" data-id="${o}">${Se.orange}${Pn(c)}</button>`}</div>`}).join(""),this.$("buybar").innerHTML="",this.$("wearing").textContent="";else{let o=s==="hats"?Lr:Ss,a=s==="hats"?e.hats:e.skins,l=s==="hats"?e.hat:e.skin;this.sel||(this.sel=l),n.className="grid",n.innerHTML=o.map(c=>{let h=a.includes(c.id);return`<div class="item ${c.id===this.sel?"sel":""} ${h?"":"locked"}" data-act="pick" data-id="${c.id}" role="button"><img alt="" src="${this.thumb(s==="hats"?"hat":"skin",c.id)}">${vi(c.name)}${h?`<span class="pr own">${c.id===l?"Wearing":"Yours"}</span>`:`<span class="pr">${Se.orange}${Pn(c.price)}</span>`}${c.id===l?`<span class="badge">${Se.check}</span>`:""}</div>`}).join(""),this.buybar()}n.parentNode.scrollTop=r}buybar(){let t=jt.me,e=this.shopTab,n=e==="hats"?Lr:Ss,s=n.find(a=>a.id===this.sel),r=(e==="hats"?t.hats:t.skins).includes(s.id),o=(e==="hats"?t.hat:t.skin)===s.id;this.$("wearing").textContent=s.name,this.$("buybar").innerHTML=o?`<button class="btn gray" disabled>${Se.check}Wearing</button>`:r?'<button class="btn green" data-act="wear">Wear It</button>':t.coins>=s.price?`<button class="btn" data-act="buy">Get it ${Se.orange}${Pn(s.price)}</button>`:`<button class="btn gray" disabled>Need ${Pn(s.price-t.coins)} more ${Se.orange}</button>`}preview(){let t=this.app.game.capy,e=jt.me;this.shopTab==="hats"?t.setHat(this.sel):this.shopTab==="skins"&&t.setSkin(this.sel),t.happy()}wear(){let t=jt.me;this.shopTab==="hats"?t.hat=this.sel:t.skin=this.sel,jt.write(),this.app.sound.sfx("power"),this.app.game.capy.happy(),this.renderShop(!0)}buy(){let t=jt.me,e=this.shopTab,n=(e==="hats"?Lr:Ss).find(s=>s.id===this.sel);if(t.coins<n.price){this.app.sound.sfx("nope");return}t.coins-=n.price,(e==="hats"?t.hats:t.skins).push(n.id),e==="hats"?t.hat=n.id:t.skin=n.id,jt.write(),this.app.sound.sfx("buy"),this.app.game.capy.happy(),this.app.celebrate(),this.renderShop(!0)}upgrade(t){let e=jt.me,n=e.up[t]||0;if(!(n>=Br.length)){if(e.coins<Br[n]){this.app.sound.sfx("nope");return}e.coins-=Br[n],e.up[t]=n+1,jt.write(),this.app.sound.sfx("buy"),this.renderShop(!0)}}};var jc=/[?&]test/.test(location.search),Iv=()=>new Promise(i=>jc?i():requestAnimationFrame(()=>i())),nd=class{constructor(){this.sound=new $c,jt.load(),this.sound.musicOn=jt.data.music,this.sound.sfxOn=jt.data.sfx,this.canvas=document.getElementById("c"),this.ui=new Kc(document.getElementById("ui"),this),this.game=new Yc(this.canvas,{sfx:(t,e)=>this.sound.sfx(t,e),toast:(t,e,n)=>this.ui.toast(t,e,n),hint:(t,e)=>this.ui.hint(t,e),hud:t=>this.ui.hud(t),over:t=>this.over(t),music:t=>{t||this.sound.music(null)},biome:t=>{this.sound.trans=[0,2,5,-3][zn.indexOf(t)]||0}}),this.last=0,this.acc=0,this.frames=0,this.ready=!1,this.frame=this.frame.bind(this),this.bind()}async boot(){this.onResize();try{await Promise.race([Promise.all([document.fonts.load("20px Lilita"),document.fonts.load("800 16px Nunito")]),new Promise(t=>setTimeout(t,1500))])}catch{}for(let t of this.game.load())this.ui.splash(t),await Iv();this.applyLook(),this.game.update(.016),this.game.snapCamera(),this.game.resized(),this.game.render(),this.ui.screen("home"),this.ui.refreshHome(),this.ui.hideSplash(),jt.me?this.onReady():this.ui.newPlayer(!1),this.ready=!0,jc||requestAnimationFrame(t=>{this.last=t,this.frame(t)})}onReady(){this.ui.screen("home"),this.ui.refreshHome(),this.sound.music("menu")}frame(t){requestAnimationFrame(this.frame);let e=(t-this.last)/1e3;if(this.last=t,e>.25&&(e=.016),this.game.update(e),this.game.render(),this.adapt===!1||this.game.state!=="run"||this.game.paused||this.game.frozen){this.acc=0,this.frames=0;return}if(this.acc+=e,this.frames++,this.frames>=110){let n=this.acc/this.frames;if(this.acc=0,this.frames=0,n>.0235){if(this.lastAvg&&n>this.lastAvg*.93){re.quality=this.lastQ,re.sun.castShadow=!0,this.onResize(),this.adapt=!1;return}this.lastAvg=n,this.lastQ=re.quality,re.quality>.58?(re.quality=Math.max(.56,re.quality*.8),this.onResize()):re.sun.castShadow?re.sun.castShadow=!1:this.adapt=!1}else this.lastAvg=0}}onResize(){let t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight);Lp(t,e,window.devicePixelRatio||1),this.game.portrait=e>t*1.05,this.game.resized(),jc||this.ready}applyLook(){let t=jt.me,e=this.game.capy;e.setSkin(t?t.skin:"classic"),e.setHat(t?t.hat:"yuzu")}celebrate(){this.game.celebrate()}play(){let t=jt.me;t&&(this.bank(),this.sound.unlock(),this.sound.sfx("click"),this.ui.closeModal(),this.ui.cancelCountdown(),this.applyLook(),this.ui.screen("hud"),this.ui.hudStart(yi[t.mode]||yi.normal),this.sound.trans=0,this.sound.duck(!1),this.game.startRun({mode:t.mode,tutorial:!t.tut,levels:t.up}),this.sound.music("run"))}pause(){let t=this.game;t.state!=="run"||t.paused||(t.paused=!0,this.ui.cancelCountdown(),this.ui.pauseMenu(),this.sound.duck(!0))}resume(){this.ui.countdown(()=>{this.game.paused=!1,this.sound.duck(!1)})}bank(){let t=this.game;t.state==="run"&&t.dist>5&&jt.finishRun({score:Math.floor(t.score),coins:t.coinsRun,dist:Math.floor(t.dist),stats:t.stats,mode:t.mode.id,cause:"quit"})}home(t){this.bank(),this.game.goHome(),this.sound.duck(!1),t||(this.ui.screen("home"),this.ui.refreshHome()),this.sound.music("menu")}over(t){let e=jt.finishRun(t);this.ui.screen(null),this.ui.gameOver(t,e)}thumb(t,e){if(!this.ts){let d=new os;d.background=new xt(14676991),d.add(new fs(16777215,14205088,1.5));let u=new ps(16774368,2.6);u.position.set(-2.5,3,-3),d.add(u);let f=new Xs;f.blob.visible=!1,d.add(f.root),this.ts={sc:d,c:f,cam:new dn(30,1,.1,50),cv:document.createElement("canvas")}}let{sc:n,c:s,cam:r,cv:o}=this.ts,a=re.renderer,l=a.domElement;t==="hat"?(s.setSkin("classic"),s.setHat(e),r.position.set(-1.45,1.62,-2.9),r.lookAt(0,1.03,-.7),n.background.set(14283263)):(s.setSkin(e),s.setHat("none"),r.position.set(-2.2,1.35,-3.2),r.lookAt(0,.6,-.25),n.background.set(16773074)),s.a.mode="idle",s.blink=9,s.blinkT=0,s.t=.4,s.update(0,0);let c=Math.min(200,l.width,l.height),h=a.getPixelRatio();return a.setScissorTest(!0),a.setViewport(0,0,c/h,c/h),a.setScissor(0,0,c/h,c/h),a.render(n,r),o.width=o.height=c,o.getContext("2d").drawImage(l,0,l.height-c,c,c,0,0,c,c),a.setScissorTest(!1),a.setViewport(0,0,re.w,re.h),o.toDataURL("image/jpeg",.9)}icon(t){let e=re.renderer,n=e.domElement;e.setPixelRatio(1),e.setSize(t,t,!1);let s=document.createElement("canvas");s.width=s.height=512;let r=s.getContext("2d"),o=r.createRadialGradient(256,300,30,256,300,420);o.addColorStop(0,"#fff6c8"),o.addColorStop(.35,"#ffd65a"),o.addColorStop(1,"#ff8a1f"),r.fillStyle=o,r.fillRect(0,0,512,512),r.fillStyle="rgba(255,255,255,0.22)";for(let u=0;u<12;u++){let f=u/12*Math.PI*2;r.beginPath(),r.moveTo(256,300),r.arc(256,300,520,f,f+.26),r.closePath(),r.fill()}let a=new Wi(s);a.colorSpace=on;let l=new os;l.background=a,l.add(new fs(16777215,16763024,1.55));let c=new ps(16774368,2.7);c.position.set(-2.5,3,-3),l.add(c);let h=new Xs;h.blob.visible=!1,h.setHat("yuzu"),l.add(h.root),h.a.mode="idle",h.blink=9,h.t=.4,h.update(0,0),h.headG.rotation.set(-.05,.1,.06);let d=new dn(26,1,.1,50);return d.position.set(-1.25,1.2,-3.15),d.lookAt(.04,.9,-.5),e.render(l,d),n.toDataURL("image/png")}bind(){let t=document.getElementById("app"),e=this.game,n=null,s=()=>Math.max(16,Math.min(40,Math.min(window.innerWidth,window.innerHeight)*.04)),r=(a,l)=>Math.abs(a)>Math.abs(l)?(e.move(a>0?1:-1),a>0?"r":"l"):l<0?(e.jump(),"u"):(e.slide(),"d");t.addEventListener("pointerdown",a=>{this.sound.unlock(),!a.target.closest("[data-act],.tap,.dim.on,#shop.on .panel,input")&&(n={id:a.pointerId,x:a.clientX,y:a.clientY,dir:""})}),t.addEventListener("pointermove",a=>{if(!n||a.pointerId!==n.id)return;let l=a.clientX-n.x,c=a.clientY-n.y,h=s();if(Math.max(Math.abs(l),Math.abs(c))<h)return;let d=Math.abs(l)>Math.abs(c)?l>0?"r":"l":c<0?"u":"d";d!==n.dir&&(r(l,c),n.dir=d),n.x=a.clientX,n.y=a.clientY});let o=a=>{n&&a.pointerId===n.id&&(n=null)};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o);for(let a of["touchmove","gesturestart","gesturechange","dblclick","contextmenu"])document.addEventListener(a,l=>{(!l.target.closest||!l.target.closest(".body,input"))&&l.preventDefault()},{passive:!1});window.addEventListener("keydown",a=>{this.sound.unlock();let l=a.key;if(l==="ArrowLeft"||l==="a")e.move(-1);else if(l==="ArrowRight"||l==="d")e.move(1);else if(l==="ArrowUp"||l==="w"||l===" ")e.state==="home"&&!this.ui.modalOpen&&l===" "?this.play():e.jump();else if(l==="ArrowDown"||l==="s")e.slide();else if(l==="Escape"||l==="p")e.paused?(this.ui.closeModal(),this.resume()):this.pause();else if(l==="Enter"&&e.state==="home"&&!this.ui.modalOpen)this.play();else return;(l.startsWith("Arrow")||l===" ")&&a.preventDefault()});for(let a of["pointerup","touchend","click"])window.addEventListener(a,()=>this.sound.unlock(),{passive:!0});window.addEventListener("resize",()=>this.onResize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.onResize(),250)),window.visualViewport&&window.visualViewport.addEventListener("resize",()=>this.onResize()),document.addEventListener("visibilitychange",()=>{document.hidden?(this.pause(),this.sound.suspend()):this.sound.resume()}),window.addEventListener("pagehide",()=>jt.write()),this.canvas.addEventListener("webglcontextlost",a=>{a.preventDefault(),this.pause()}),this.canvas.addEventListener("webglcontextrestored",()=>location.reload())}},g0=new nd;window.__capy=g0;window.__G=re;g0.boot();"serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&!jc&&window.addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").catch(()=>{})});})();
