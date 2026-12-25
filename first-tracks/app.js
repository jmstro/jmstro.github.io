(()=>{var Vu=0,zc=1,Gu=2;var Hr=1,Hu=2,er=3,Ji=0,ei=1,pe=2,mn=0,xs=1,Wr=2,kc=3,Bc=4,qr=5;var Jn=100,Wu=101,qu=102,Xu=103,$u=104,Yu=200,Xr=201,Qu=202,Zu=203,Xa=204,ys=205,Ju=206,ju=207,Ku=208,tf=209,ef=210,nf=211,sf=212,rf=213,af=214,$a=0,Ya=1,Qa=2,_s=3,Za=4,Ja=5,ja=6,Ka=7,Oc=0,of=1,lf=2,Di=0,Vc=1,Gc=2,Hc=3,Wc=4,qc=5,Xc=6,$c=7;var Yc=300,ns=301,Es=302,Ro=303,Po=304,$r=306,li=1e3,Pi=1001,to=1002,Ie=1003,cf=1004;var Yr=1005;var ae=1006,Io=1007;var ii=1008;var $e=1009,Qc=1010,Zc=1011,ir=1012,Lo=1013,Ui=1014,_i=1015,je=1016,Do=1017,Uo=1018,nr=1020,Jc=35902,jc=35899,Kc=1021,th=1022,Mi=1023,Oi=1026,ss=1027,Un=1028,No=1029,ni=1030,Fo=1031;var zo=1033,Qr=33776,Zr=33777,Jr=33778,jr=33779,ko=35840,Bo=35841,Oo=35842,Vo=35843,Go=36196,Ho=37492,Wo=37496,qo=37488,Xo=37489,Kr=37490,$o=37491,Yo=37808,Qo=37809,Zo=37810,Jo=37811,jo=37812,Ko=37813,tl=37814,el=37815,il=37816,nl=37817,sl=37818,rl=37819,al=37820,ol=37821,ll=36492,cl=36494,hl=36495,ul=36283,fl=36284,ta=36285,dl=36286;var Ar=2300,eo=2301,qa=2302,Pc=2303,Ic=2400,Lc=2401,Dc=2402;var hf=3200;var eh=0,uf=1,Ke="",di="srgb",Ms="srgb-linear",Er="linear",de="srgb";var gs=7680;var Uc=519,ff=512,df=513,pf=514,sr=515,mf=516,gf=517,pl=518,vf=519,io=35044,rs=35048;var oe="300 es",Zi=2e3,Cr=2001;function hp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function up(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Rr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function xf(){let r=Rr("canvas");return r.style.display="block",r}var Mu={},Js=null;function Pr(...r){let t="THREE."+r.shift();Js?Js("log",t,...r):console.log(t,...r)}function yf(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Nt(...r){r=yf(r);let t="THREE."+r.shift();if(Js)Js("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Bt(...r){r=yf(r);let t="THREE."+r.shift();if(Js)Js("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function no(...r){let t=r.join(" ");t in Mu||(Mu[t]=!0,Nt(...r))}function _f(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Mf={[$a]:Ya,[Qa]:ja,[Za]:Ka,[_s]:Ja,[Ya]:$a,[ja]:Qa,[Ka]:Za,[Ja]:_s},dn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sc=Math.PI/180,so=180/Math.PI;function Zn(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ai[r&255]+ai[r>>8&255]+ai[r>>16&255]+ai[r>>24&255]+"-"+ai[t&255]+ai[t>>8&255]+"-"+ai[t>>16&15|64]+ai[t>>24&255]+"-"+ai[e&63|128]+ai[e>>8&255]+"-"+ai[e>>16&255]+ai[e>>24&255]+ai[i&255]+ai[i>>8&255]+ai[i>>16&255]+ai[i>>24&255]).toLowerCase()}function ee(r,t,e){return Math.max(t,Math.min(e,r))}function fp(r,t){return(r%t+t)%t}function rc(r,t,e){return(1-e)*r+e*t}function fn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Me(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var oh=class oh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};oh.prototype.isVector2=!0;var Xt=oh,ci=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,l){let o=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],f=s[a+0],d=s[a+1],m=s[a+2],x=s[a+3];if(u!==x||o!==f||c!==d||h!==m){let p=o*f+c*d+h*m+u*x;p<0&&(f=-f,d=-d,m=-m,x=-x,p=-p);let v=1-l;if(p<.9995){let M=Math.acos(p),g=Math.sin(M);v=Math.sin(v*M)/g,l=Math.sin(l*M)/g,o=o*v+f*l,c=c*v+d*l,h=h*v+m*l,u=u*v+x*l}else{o=o*v+f*l,c=c*v+d*l,h=h*v+m*l,u=u*v+x*l;let M=1/Math.sqrt(o*o+c*c+h*h+u*u);o*=M,c*=M,h*=M,u*=M}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,a){let l=i[n],o=i[n+1],c=i[n+2],h=i[n+3],u=s[a],f=s[a+1],d=s[a+2],m=s[a+3];return t[e]=l*m+h*u+o*d-c*f,t[e+1]=o*m+h*f+c*u-l*d,t[e+2]=c*m+h*d+l*f-o*u,t[e+3]=h*m-l*u-o*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(i/2),h=l(n/2),u=l(s/2),f=o(i/2),d=o(n/2),m=o(s/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],u=e[10],f=i+l+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-o)*d,this._y=(s-c)*d,this._z=(a-n)*d}else if(i>l&&i>u){let d=2*Math.sqrt(1+i-l-u);this._w=(h-o)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(s+c)/d}else if(l>u){let d=2*Math.sqrt(1+l-i-u);this._w=(s-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+u-i-l);this._w=(a-n)/d,this._x=(s+c)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=i*h+a*l+n*c-s*o,this._y=n*h+a*o+s*l-i*c,this._z=s*h+a*c+i*o-n*l,this._w=a*h-i*l-n*o-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,l=this.dot(t);l<0&&(i=-i,n=-n,s=-s,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+i*e,this._y=this._y*o+n*e,this._z=this._z*o+s*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+i*e,this._y=this._y*o+n*e,this._z=this._z*o+s*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lh=class lh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*n-l*i),h=2*(l*e-s*n),u=2*(s*i-a*e);return this.x=e+o*c+a*u-l*h,this.y=i+o*h+l*c-s*u,this.z=n+o*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,l=e.y,o=e.z;return this.x=n*o-s*l,this.y=s*a-i*o,this.z=i*l-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ac.copy(this).projectOnVector(t),this.sub(ac)}reflect(t){return this.sub(ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lh.prototype.isVector3=!0;var D=lh,ac=new D,bu=new ci,ch=class ch{constructor(t,e,i,n,s,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,l,o,c)}set(t,e,i,n,s,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=l,h[3]=e,h[4]=s,h[5]=o,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],l=i[3],o=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],x=n[0],p=n[3],v=n[6],M=n[1],g=n[4],y=n[7],b=n[2],S=n[5],A=n[8];return s[0]=a*x+l*M+o*b,s[3]=a*p+l*g+o*S,s[6]=a*v+l*y+o*A,s[1]=c*x+h*M+u*b,s[4]=c*p+h*g+u*S,s[7]=c*v+h*y+u*A,s[2]=f*x+d*M+m*b,s[5]=f*p+d*g+m*S,s[8]=f*v+d*y+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-i*s*h+i*l*o+n*s*c-n*a*o}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],u=h*a-l*c,f=l*o-h*s,d=c*s-a*o,m=e*u+i*f+n*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(l*i-n*a)*x,t[3]=f*x,t[4]=(h*e-n*o)*x,t[5]=(n*s-l*e)*x,t[6]=d*x,t[7]=(i*o-c*e)*x,t[8]=(a*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,l){let o=Math.cos(s),c=Math.sin(s);return this.set(i*o,i*c,-i*(o*a+c*l)+a+t,-n*c,n*o,-n*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return this.premultiply(oc.makeScale(t,e)),this}rotate(t){return this.premultiply(oc.makeRotation(-t)),this}translate(t,e){return this.premultiply(oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ch.prototype.isMatrix3=!0;var Ht=ch,oc=new Ht,Su=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wu=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dp(){let r={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===de&&(n.r=Ln(n.r),n.g=Ln(n.g),n.b=Ln(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(n.r=Zs(n.r),n.g=Zs(n.g),n.b=Zs(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ke?Er:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return no("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return no("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Ms]:{primaries:t,whitePoint:i,transfer:Er,toXYZ:Su,fromXYZ:wu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:t,whitePoint:i,transfer:de,toXYZ:Su,fromXYZ:wu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:di}}}),r}var te=dp();function Ln(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Zs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var ks,ro=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ks===void 0&&(ks=Rr("canvas")),ks.width=t.width,ks.height=t.height;let n=ks.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ks}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Ln(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ln(e[i]/255)*255):e[i]=Ln(e[i]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pp=0,js=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Zn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,l=n.length;a<l;a++)n[a].isDataTexture?s.push(lc(n[a].image)):s.push(lc(n[a]))}else s=lc(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function lc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ro.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var mp=0,cc=new D,ti=class r extends dn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=Pi,n=Pi,s=ae,a=ii,l=Mi,o=$e,c=r.DEFAULT_ANISOTROPY,h=Ke){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Zn(),this.name="",this.source=new js(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(cc).x}get height(){return this.source.getSize(cc).y}get depth(){return this.source.getSize(cc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case li:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case to:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case li:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case to:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=Yc;ti.DEFAULT_ANISOTROPY=1;var hh=class hh{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,o=t.elements,c=o[0],h=o[4],u=o[8],f=o[1],d=o[5],m=o[9],x=o[2],p=o[6],v=o[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let g=(c+1)/2,y=(d+1)/2,b=(v+1)/2,S=(h+f)/4,A=(u+x)/4,_=(m+p)/4;return g>y&&g>b?g<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(g),n=S/i,s=A/i):y>b?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=S/n,s=_/n):b<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(b),i=A/s,n=_/s),this.set(i,n,s,e),this}let M=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hh.prototype.isVector4=!0;var ue=hh,ao=class extends dn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ae,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let n={width:t,height:e,depth:i.depth},s=new ti(n),a=i.count;for(let l=0;l<a;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:ae,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new js(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pe=class extends ao{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ir=class extends ti{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends ti{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Co=class Co{constructor(t,e,i,n,s,a,l,o,c,h,u,f,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,l,o,c,h,u,f,d,m,x,p)}set(t,e,i,n,s,a,l,o,c,h,u,f,d,m,x,p){let v=this.elements;return v[0]=t,v[4]=e,v[8]=i,v[12]=n,v[1]=s,v[5]=a,v[9]=l,v[13]=o,v[2]=c,v[6]=h,v[10]=u,v[14]=f,v[3]=d,v[7]=m,v[11]=x,v[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Co().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Bs.setFromMatrixColumn(t,0).length(),s=1/Bs.setFromMatrixColumn(t,1).length(),a=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=a*h,d=a*u,m=l*h,x=l*u;e[0]=o*h,e[4]=-o*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-l*o,e[2]=x-f*c,e[6]=m+d*c,e[10]=a*o}else if(t.order==="YXZ"){let f=o*h,d=o*u,m=c*h,x=c*u;e[0]=f+x*l,e[4]=m*l-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-l,e[2]=d*l-m,e[6]=x+f*l,e[10]=a*o}else if(t.order==="ZXY"){let f=o*h,d=o*u,m=c*h,x=c*u;e[0]=f-x*l,e[4]=-a*u,e[8]=m+d*l,e[1]=d+m*l,e[5]=a*h,e[9]=x-f*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=l*h,x=l*u;e[0]=o*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=o*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let f=a*o,d=a*c,m=l*o,x=l*c;e[0]=o*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*o,d=a*c,m=l*o,x=l*c;e[0]=o*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=l*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gp,t,vp)}lookAt(t,e,i){let n=this.elements;return Ci.subVectors(t,e),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),Hn.crossVectors(i,Ci),Hn.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),Hn.crossVectors(i,Ci)),Hn.normalize(),Ta.crossVectors(Ci,Hn),n[0]=Hn.x,n[4]=Ta.x,n[8]=Ci.x,n[1]=Hn.y,n[5]=Ta.y,n[9]=Ci.y,n[2]=Hn.z,n[6]=Ta.z,n[10]=Ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],l=i[4],o=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],x=i[6],p=i[10],v=i[14],M=i[3],g=i[7],y=i[11],b=i[15],S=n[0],A=n[4],_=n[8],E=n[12],R=n[1],C=n[5],I=n[9],z=n[13],O=n[2],L=n[6],U=n[10],N=n[14],B=n[3],q=n[7],j=n[11],et=n[15];return s[0]=a*S+l*R+o*O+c*B,s[4]=a*A+l*C+o*L+c*q,s[8]=a*_+l*I+o*U+c*j,s[12]=a*E+l*z+o*N+c*et,s[1]=h*S+u*R+f*O+d*B,s[5]=h*A+u*C+f*L+d*q,s[9]=h*_+u*I+f*U+d*j,s[13]=h*E+u*z+f*N+d*et,s[2]=m*S+x*R+p*O+v*B,s[6]=m*A+x*C+p*L+v*q,s[10]=m*_+x*I+p*U+v*j,s[14]=m*E+x*z+p*N+v*et,s[3]=M*S+g*R+y*O+b*B,s[7]=M*A+g*C+y*L+b*q,s[11]=M*_+g*I+y*U+b*j,s[15]=M*E+g*z+y*N+b*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],p=t[11],v=t[15],M=o*d-c*f,g=l*d-c*u,y=l*f-o*u,b=a*d-c*h,S=a*f-o*h,A=a*u-l*h;return e*(x*M-p*g+v*y)-i*(m*M-p*b+v*S)+n*(m*g-x*b+v*A)-s*(m*y-x*S+p*A)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],p=t[14],v=t[15],M=e*l-i*a,g=e*o-n*a,y=e*c-s*a,b=i*o-n*l,S=i*c-s*l,A=n*c-s*o,_=h*x-u*m,E=h*p-f*m,R=h*v-d*m,C=u*p-f*x,I=u*v-d*x,z=f*v-d*p,O=M*z-g*I+y*C+b*R-S*E+A*_;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/O;return t[0]=(l*z-o*I+c*C)*L,t[1]=(n*I-i*z-s*C)*L,t[2]=(x*A-p*S+v*b)*L,t[3]=(f*S-u*A-d*b)*L,t[4]=(o*R-a*z-c*E)*L,t[5]=(e*z-n*R+s*E)*L,t[6]=(p*y-m*A-v*g)*L,t[7]=(h*A-f*y+d*g)*L,t[8]=(a*I-l*R+c*_)*L,t[9]=(i*R-e*I-s*_)*L,t[10]=(m*S-x*y+v*M)*L,t[11]=(u*y-h*S-d*M)*L,t[12]=(l*E-a*C-o*_)*L,t[13]=(e*C-i*E+n*_)*L,t[14]=(x*g-m*b-p*M)*L,t[15]=(h*b-u*g+f*M)*L,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,l=t.y,o=t.z,c=s*a,h=s*l;return this.set(c*a+i,c*l-n*o,c*o+n*l,0,c*l+n*o,h*l+i,h*o-n*a,0,c*o-n*l,h*o+n*a,s*o*o+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,l=e._z,o=e._w,c=s+s,h=a+a,u=l+l,f=s*c,d=s*h,m=s*u,x=a*h,p=a*u,v=l*u,M=o*c,g=o*h,y=o*u,b=i.x,S=i.y,A=i.z;return n[0]=(1-(x+v))*b,n[1]=(d+y)*b,n[2]=(m-g)*b,n[3]=0,n[4]=(d-y)*S,n[5]=(1-(f+v))*S,n[6]=(p+M)*S,n[7]=0,n[8]=(m+g)*A,n[9]=(p-M)*A,n[10]=(1-(f+x))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinant();if(s===0)return i.set(1,1,1),e.identity(),this;let a=Bs.set(n[0],n[1],n[2]).length(),l=Bs.set(n[4],n[5],n[6]).length(),o=Bs.set(n[8],n[9],n[10]).length();s<0&&(a=-a),$i.copy(this);let c=1/a,h=1/l,u=1/o;return $i.elements[0]*=c,$i.elements[1]*=c,$i.elements[2]*=c,$i.elements[4]*=h,$i.elements[5]*=h,$i.elements[6]*=h,$i.elements[8]*=u,$i.elements[9]*=u,$i.elements[10]*=u,e.setFromRotationMatrix($i),i.x=a,i.y=l,i.z=o,this}makePerspective(t,e,i,n,s,a,l=Zi,o=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),m,x;if(o)m=s/(a-s),x=a*s/(a-s);else if(l===Zi)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(l===Cr)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,a,l=Zi,o=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),m,x;if(o)m=1/(a-s),x=a/(a-s);else if(l===Zi)m=-2/(a-s),x=-(a+s)/(a-s);else if(l===Cr)m=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Co.prototype.isMatrix4=!0;var kt=Co,Bs=new D,$i=new kt,gp=new D(0,0,0),vp=new D(1,1,1),Hn=new D,Ta=new D,Ci=new D,Tu=new kt,Au=new ci,Vi=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],l=n[8],o=n[1],c=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,s));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(o,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Au.setFromEuler(this),this.setFromQuaternion(Au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xp=0,Eu=new D,Os=new ci,An=new kt,Aa=new D,br=new D,yp=new D,_p=new ci,Cu=new D(1,0,0),Ru=new D(0,1,0),Pu=new D(0,0,1),Iu={type:"added"},Mp={type:"removed"},Vs={type:"childadded",child:null},hc={type:"childremoved",child:null},Gi=class r extends dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new D,e=new Vi,i=new ci,n=new D(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new kt},normalMatrix:{value:new Ht}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(Cu,t)}rotateY(t){return this.rotateOnAxis(Ru,t)}rotateZ(t){return this.rotateOnAxis(Pu,t)}translateOnAxis(t,e){return Eu.copy(t).applyQuaternion(this.quaternion),this.position.add(Eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cu,t)}translateY(t){return this.translateOnAxis(Ru,t)}translateZ(t){return this.translateOnAxis(Pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Aa.copy(t):Aa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(br,Aa,this.up):An.lookAt(Aa,br,this.up),this.quaternion.setFromRotationMatrix(An),n&&(An.extractRotation(n.matrixWorld),Os.setFromRotationMatrix(An),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Iu),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mp),hc.child=t,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Iu),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,t,yp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,_p,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),this.static!==!1&&(n.static=this.static),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(l=>({...l})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let u=o[c];s(t.shapes,u)}else s(t.shapes,o)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(s(t.materials,this.material[o]));n.material=l}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let l=0;l<this.children.length;l++)n.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];n.animations.push(s(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Gi.DEFAULT_UP=new D(0,1,0);Gi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vs=class extends Gi{constructor(){super(),this.isGroup=!0,this.type="Group"}},bp={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),v=this._getHandJoint(c,x);p!==null&&(v.matrix.fromArray(p.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=p.radius),v.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(l.matrix.fromArray(n.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,n.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(n.linearVelocity)):l.hasLinearVelocity=!1,n.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(n.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(bp)))}return l!==null&&(l.visible=n!==null),o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new vs;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function uc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var ce=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=te.workingColorSpace){if(t=fp(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=uc(a,s,t+1/3),this.g=uc(a,s,t),this.b=uc(a,s,t-1/3)}return te.colorSpaceToWorking(this,n),this}setStyle(t,e=di){function i(s){s!==void 0&&parseFloat(s)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],l=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=di){let i=bf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ln(t.r),this.g=Ln(t.g),this.b=Ln(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=di){return te.workingToColorSpace(oi.copy(this),t),Math.round(ee(oi.r*255,0,255))*65536+Math.round(ee(oi.g*255,0,255))*256+Math.round(ee(oi.b*255,0,255))}getHexString(t=di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(oi.copy(this),e);let i=oi.r,n=oi.g,s=oi.b,a=Math.max(i,n,s),l=Math.min(i,n,s),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let u=a-l;switch(c=h<=.5?u/(a+l):u/(2-a-l),a){case i:o=(n-s)/u+(n<s?6:0);break;case n:o=(s-i)/u+2;break;case s:o=(i-n)/u+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(oi.copy(this),e),t.r=oi.r,t.g=oi.g,t.b=oi.b,t}getStyle(t=di){te.workingToColorSpace(oi.copy(this),t);let e=oi.r,i=oi.g,n=oi.b;return t!==di?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(Ea);let i=rc(Wn.h,Ea.h,e),n=rc(Wn.s,Ea.s,e),s=rc(Wn.l,Ea.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new ce;ce.NAMES=bf;var yi=class extends Gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yi=new D,En=new D,fc=new D,Cn=new D,Gs=new D,Hs=new D,Lu=new D,dc=new D,pc=new D,mc=new D,gc=new ue,vc=new ue,xc=new ue,Qn=class r{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Yi.subVectors(t,e),n.cross(Yi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Yi.subVectors(n,e),En.subVectors(i,e),fc.subVectors(t,e);let a=Yi.dot(Yi),l=Yi.dot(En),o=Yi.dot(fc),c=En.dot(En),h=En.dot(fc),u=a*c-l*l;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*o-l*h)*f,m=(a*h-l*o)*f;return s.set(1-d-m,m,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,i,n,s,a,l,o){return this.getBarycoord(t,e,i,n,Cn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(s,Cn.x),o.addScaledVector(a,Cn.y),o.addScaledVector(l,Cn.z),o)}static getInterpolatedAttribute(t,e,i,n,s,a){return gc.setScalar(0),vc.setScalar(0),xc.setScalar(0),gc.fromBufferAttribute(t,e),vc.fromBufferAttribute(t,i),xc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(gc,s.x),a.addScaledVector(vc,s.y),a.addScaledVector(xc,s.z),a}static isFrontFacing(t,e,i,n){return Yi.subVectors(i,e),En.subVectors(t,e),Yi.cross(En).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),En.subVectors(this.a,this.b),Yi.cross(En).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,l;Gs.subVectors(n,i),Hs.subVectors(s,i),dc.subVectors(t,i);let o=Gs.dot(dc),c=Hs.dot(dc);if(o<=0&&c<=0)return e.copy(i);pc.subVectors(t,n);let h=Gs.dot(pc),u=Hs.dot(pc);if(h>=0&&u<=h)return e.copy(n);let f=o*u-h*c;if(f<=0&&o>=0&&h<=0)return a=o/(o-h),e.copy(i).addScaledVector(Gs,a);mc.subVectors(t,s);let d=Gs.dot(mc),m=Hs.dot(mc);if(m>=0&&d<=m)return e.copy(s);let x=d*c-o*m;if(x<=0&&c>=0&&m<=0)return l=c/(c-m),e.copy(i).addScaledVector(Hs,l);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return Lu.subVectors(s,n),l=(u-h)/(u-h+(d-m)),e.copy(n).addScaledVector(Lu,l);let v=1/(p+x+f);return a=x*v,l=f*v,e.copy(i).addScaledVector(Gs,a).addScaledVector(Hs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,l=s.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Qi):Qi.fromBufferAttribute(s,a),Qi.applyMatrix4(t.matrixWorld),this.expandByPoint(Qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ca.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ca.copy(i.boundingBox)),Ca.applyMatrix4(t.matrixWorld),this.union(Ca)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qi),Qi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sr),Ra.subVectors(this.max,Sr),Ws.subVectors(t.a,Sr),qs.subVectors(t.b,Sr),Xs.subVectors(t.c,Sr),qn.subVectors(qs,Ws),Xn.subVectors(Xs,qs),fs.subVectors(Ws,Xs);let e=[0,-qn.z,qn.y,0,-Xn.z,Xn.y,0,-fs.z,fs.y,qn.z,0,-qn.x,Xn.z,0,-Xn.x,fs.z,0,-fs.x,-qn.y,qn.x,0,-Xn.y,Xn.x,0,-fs.y,fs.x,0];return!yc(e,Ws,qs,Xs,Ra)||(e=[1,0,0,0,1,0,0,0,1],!yc(e,Ws,qs,Xs,Ra))?!1:(Pa.crossVectors(qn,Xn),e=[Pa.x,Pa.y,Pa.z],yc(e,Ws,qs,Xs,Ra))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Rn=[new D,new D,new D,new D,new D,new D,new D,new D],Qi=new D,Ca=new pn,Ws=new D,qs=new D,Xs=new D,qn=new D,Xn=new D,fs=new D,Sr=new D,Ra=new D,Pa=new D,ds=new D;function yc(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){ds.fromArray(r,s);let l=n.x*Math.abs(ds.x)+n.y*Math.abs(ds.y)+n.z*Math.abs(ds.z),o=t.dot(ds),c=e.dot(ds),h=i.dot(ds);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var In=Sp();function Sp(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(i[o]=0,i[o|256]=32768,n[o]=24,n[o|256]=24):c<-14?(i[o]=1024>>-c-14,i[o|256]=1024>>-c-14|32768,n[o]=-c-1,n[o|256]=-c-1):c<=15?(i[o]=c+15<<10,i[o|256]=c+15<<10|32768,n[o]=13,n[o|256]=13):c<128?(i[o]=31744,i[o|256]=64512,n[o]=24,n[o|256]=24):(i[o]=31744,i[o|256]=64512,n[o]=13,n[o|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[o]=c|h}for(let o=1024;o<2048;++o)s[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:l}}function wp(r){Math.abs(r)>65504&&Nt("DataUtils.toHalfFloat(): Value out of range."),r=ee(r,-65504,65504),In.floatView[0]=r;let t=In.uint32View[0],e=t>>23&511;return In.baseTable[e]+((t&8388607)>>In.shiftTable[e])}function Tp(r){let t=r>>10;return In.uint32View[0]=In.mantissaTable[In.offsetTable[t]+(r&1023)]+In.exponentTable[t],In.floatView[0]}var Dr=class{static toHalfFloat(t){return wp(t)}static fromHalfFloat(t){return Tp(t)}},Ve=new D,Ia=new Xt,Ap=0,Ft=class extends dn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ap++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=io,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ia.fromBufferAttribute(this,e),Ia.applyMatrix3(t),this.setXY(e,Ia.x,Ia.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=fn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==io&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}};var Ur=class extends Ft{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Nr=class extends Ft{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var pi=class extends Ft{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ep=new pn,wr=new D,_c=new D,jn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ep.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wr.subVectors(t,this.center);let e=wr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(wr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wr.copy(t.center).add(_c)),this.expandByPoint(wr.copy(t.center).sub(_c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Cp=0,Bi=new kt,Mc=new Gi,$s=new D,Ri=new pn,Tr=new pn,Je=new D,Ne=class r extends dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hp(t)?Nr:Ur)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ht().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bi.makeRotationFromQuaternion(t),this.applyMatrix4(Bi),this}rotateX(t){return Bi.makeRotationX(t),this.applyMatrix4(Bi),this}rotateY(t){return Bi.makeRotationY(t),this.applyMatrix4(Bi),this}rotateZ(t){return Bi.makeRotationZ(t),this.applyMatrix4(Bi),this}translate(t,e,i){return Bi.makeTranslation(t,e,i),this.applyMatrix4(Bi),this}scale(t,e,i){return Bi.makeScale(t,e,i),this.applyMatrix4(Bi),this}lookAt(t){return Mc.lookAt(t),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pi(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Ri.setFromBufferAttribute(s),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(Ri.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let l=e[s];Tr.setFromBufferAttribute(l),this.morphTargetsRelative?(Je.addVectors(Ri.min,Tr.min),Ri.expandByPoint(Je),Je.addVectors(Ri.max,Tr.max),Ri.expandByPoint(Je)):(Ri.expandByPoint(Tr.min),Ri.expandByPoint(Tr.max))}Ri.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)Je.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Je));if(e)for(let s=0,a=e.length;s<a;s++){let l=e[s],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Je.fromBufferAttribute(l,c),o&&($s.fromBufferAttribute(t,c),Je.add($s)),n=Math.max(n,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),l=[],o=[];for(let _=0;_<i.count;_++)l[_]=new D,o[_]=new D;let c=new D,h=new D,u=new D,f=new Xt,d=new Xt,m=new Xt,x=new D,p=new D;function v(_,E,R){c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,R),f.fromBufferAttribute(s,_),d.fromBufferAttribute(s,E),m.fromBufferAttribute(s,R),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(C),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(C),l[_].add(x),l[E].add(x),l[R].add(x),o[_].add(p),o[E].add(p),o[R].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let _=0,E=M.length;_<E;++_){let R=M[_],C=R.start,I=R.count;for(let z=C,O=C+I;z<O;z+=3)v(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let g=new D,y=new D,b=new D,S=new D;function A(_){b.fromBufferAttribute(n,_),S.copy(b);let E=l[_];g.copy(E),g.sub(b.multiplyScalar(b.dot(E))).normalize(),y.crossVectors(S,E);let C=y.dot(o[_])<0?-1:1;a.setXYZW(_,g.x,g.y,g.z,C)}for(let _=0,E=M.length;_<E;++_){let R=M[_],C=R.start,I=R.count;for(let z=C,O=C+I;z<O;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ft(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new D,s=new D,a=new D,l=new D,o=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);n.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),l.fromBufferAttribute(i,m),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),l.add(h),o.add(h),c.add(h),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(o.length*h),d=0,m=0;for(let x=0,p=o.length;x<p;x++){l.isInterleavedBufferAttribute?d=o[x]*l.data.stride+l.offset:d=o[x]*h;for(let v=0;v<h;v++)f[m++]=c[d++]}return new Ft(f,h,u)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let l in n){let o=n[l],c=t(o,i);e.setAttribute(l,c)}let s=this.morphAttributes;for(let l in s){let o=[],c=s[l];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);o.push(d)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let o in i){let c=i[o];t.data.attributes[o]=c.toJSON(t.data)}let n={},s=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(n[o]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=io,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fi=new D,Ss=class r{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)fi.fromBufferAttribute(this,e),fi.applyMatrix4(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fi.fromBufferAttribute(this,e),fi.applyNormalMatrix(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fi.fromBufferAttribute(this,e),fi.transformDirection(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=fn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),n=Me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Pr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new Ft(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Pr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Rp=0,ws=class extends dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=xs,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xa,this.blendDst=ys,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(i.blending=this.blending),this.side!==Ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xa&&(i.blendSrc=this.blendSrc),this.blendDst!==ys&&(i.blendDst=this.blendDst),this.blendEquation!==Jn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let l in s){let o=s[l];delete o.metadata,a.push(o)}return a}if(e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Pn=new D,bc=new D,La=new D,$n=new D,Sc=new D,Da=new D,wc=new D,lo=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){bc.copy(t).add(e).multiplyScalar(.5),La.copy(e).sub(t).normalize(),$n.copy(this.origin).sub(bc);let s=t.distanceTo(e)*.5,a=-this.direction.dot(La),l=$n.dot(this.direction),o=-$n.dot(La),c=$n.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*o-l,f=a*l-o,m=s*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*l)+f*(a*u+f+2*o)+c}else f=s,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*o)+c;else f=-s,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*o)+c;else f<=-m?(u=Math.max(0,-(-a*s+l)),f=u>0?-s:Math.min(Math.max(-s,-o),s),d=-u*u+f*(f+2*o)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-o),s),d=f*(f+2*o)+c):(u=Math.max(0,-(a*s+l)),f=u>0?s:Math.min(Math.max(-s,-o),s),d=-u*u+f*(f+2*o)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(bc).addScaledVector(La,f),d}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);let i=Pn.dot(this.direction),n=Pn.dot(Pn)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,l,o,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(l=(t.min.z-f.z)*u,o=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,o=(t.min.z-f.z)*u),i>o||l>n)||((l>i||i!==i)&&(i=l),(o<n||n!==n)&&(n=o),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,i,n,s){Sc.subVectors(e,t),Da.subVectors(i,t),wc.crossVectors(Sc,Da);let a=this.direction.dot(wc),l;if(a>0){if(n)return null;l=1}else if(a<0)l=-1,a=-a;else return null;$n.subVectors(this.origin,t);let o=l*this.direction.dot(Da.crossVectors($n,Da));if(o<0)return null;let c=l*this.direction.dot(Sc.cross($n));if(c<0||o+c>a)return null;let h=-l*$n.dot(wc);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fr=class extends ws{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Du=new kt,ps=new lo,Ua=new jn,Uu=new D,Na=new D,Fa=new D,za=new D,Tc=new D,ka=new D,Nu=new D,Ba=new D,Zt=class extends Gi{constructor(t=new Ne,e=new Fr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let l=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let l=this.morphTargetInfluences;if(s&&l){ka.set(0,0,0);for(let o=0,c=s.length;o<c;o++){let h=l[o],u=s[o];h!==0&&(Tc.fromBufferAttribute(u,t),a?ka.addScaledVector(Tc,h):ka.addScaledVector(Tc.sub(e),h))}e.add(ka)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(s),ps.copy(t.ray).recast(t.near),!(Ua.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Ua,Uu)===null||ps.origin.distanceToSquared(Uu)>(t.far-t.near)**2))&&(Du.copy(s).invert(),ps.copy(t.ray).applyMatrix4(Du),!(i.boundingBox!==null&&ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,l=s.index,o=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(l!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],v=a[p.materialIndex],M=Math.max(p.start,d.start),g=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=M,b=g;y<b;y+=3){let S=l.getX(y),A=l.getX(y+1),_=l.getX(y+2);n=Oa(this,v,t,i,c,h,u,S,A,_),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=m,v=x;p<v;p+=3){let M=l.getX(p),g=l.getX(p+1),y=l.getX(p+2);n=Oa(this,a,t,i,c,h,u,M,g,y),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(o!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],v=a[p.materialIndex],M=Math.max(p.start,d.start),g=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=M,b=g;y<b;y+=3){let S=y,A=y+1,_=y+2;n=Oa(this,v,t,i,c,h,u,S,A,_),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=m,v=x;p<v;p+=3){let M=p,g=p+1,y=p+2;n=Oa(this,a,t,i,c,h,u,M,g,y),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function Pp(r,t,e,i,n,s,a,l){let o;if(t.side===ei?o=i.intersectTriangle(a,s,n,!0,l):o=i.intersectTriangle(n,s,a,t.side===Ji,l),o===null)return null;Ba.copy(l),Ba.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Ba);return c<e.near||c>e.far?null:{distance:c,point:Ba.clone(),object:r}}function Oa(r,t,e,i,n,s,a,l,o,c){r.getVertexPosition(l,Na),r.getVertexPosition(o,Fa),r.getVertexPosition(c,za);let h=Pp(r,t,e,i,Na,Fa,za,Nu);if(h){let u=new D;Qn.getBarycoord(Nu,Na,Fa,za,u),n&&(h.uv=Qn.getInterpolatedAttribute(n,l,o,c,u,new Xt)),s&&(h.uv1=Qn.getInterpolatedAttribute(s,l,o,c,u,new Xt)),a&&(h.normal=Qn.getInterpolatedAttribute(a,l,o,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:o,c,normal:new D,materialIndex:0};Qn.getNormal(Na,Fa,za,f.normal),h.face=f,h.barycoord=u}return h}var Kn=class extends ti{constructor(t=null,e=1,i=1,n,s,a,l,o,c=Ie,h=Ie,u,f){super(null,a,l,o,c,h,n,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mi=class extends Ft{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Ac=new D,Ip=new D,Lp=new Ht,un=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Ac.subVectors(i,e).cross(Ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Ac),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Lp.getNormalMatrix(t),n=this.coplanarPoint(Ac).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new jn,Dp=new Xt(.5,.5),Va=new D,Dn=class{constructor(t=new un,e=new un,i=new un,n=new un,s=new un,a=new un){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(n),l[4].copy(s),l[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Zi,i=!1){let n=this.planes,s=t.elements,a=s[0],l=s[1],o=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],m=s[8],x=s[9],p=s[10],v=s[11],M=s[12],g=s[13],y=s[14],b=s[15];if(n[0].setComponents(c-a,d-h,v-m,b-M).normalize(),n[1].setComponents(c+a,d+h,v+m,b+M).normalize(),n[2].setComponents(c+l,d+u,v+x,b+g).normalize(),n[3].setComponents(c-l,d-u,v-x,b-g).normalize(),i)n[4].setComponents(o,f,p,y).normalize(),n[5].setComponents(c-o,d-f,v-p,b-y).normalize();else if(n[4].setComponents(c-o,d-f,v-p,b-y).normalize(),e===Zi)n[5].setComponents(c+o,d+f,v+p,b+y).normalize();else if(e===Cr)n[5].setComponents(o,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let e=Dp.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Va.x=n.normal.x>0?t.max.x:t.min.x,Va.y=n.normal.y>0?t.max.y:t.min.y,Va.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zr=class extends ti{constructor(t=[],e=ns,i,n,s,a,l,o,c,h){super(t,e,i,n,s,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ts=class extends ti{constructor(t,e,i,n,s,a,l,o,c){super(t,e,i,n,s,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends ti{constructor(t,e,i=Ui,n,s,a,l=Ie,o=Ie,c,h=Oi,u=1){if(h!==Oi&&h!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,s,a,l,o,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new js(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},co=class extends ji{constructor(t,e=Ui,i=ns,n,s,a=Ie,l=Ie,o,c=Oi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,s,a,l,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},kr=class extends ti{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},tr=class r extends Ne{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let l=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let o=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,a,s,0),m("z","y","x",1,-1,i,e,-t,a,s,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,s,4),m("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(o),this.setAttribute("position",new pi(c,3)),this.setAttribute("normal",new pi(h,3)),this.setAttribute("uv",new pi(u,2));function m(x,p,v,M,g,y,b,S,A,_,E){let R=y/A,C=b/_,I=y/2,z=b/2,O=S/2,L=A+1,U=_+1,N=0,B=0,q=new D;for(let j=0;j<U;j++){let et=j*C-z;for(let ct=0;ct<L;ct++){let Vt=ct*R-I;q[x]=Vt*M,q[p]=et*g,q[v]=O,c.push(q.x,q.y,q.z),q[x]=0,q[p]=0,q[v]=S>0?1:-1,h.push(q.x,q.y,q.z),u.push(ct/A),u.push(1-j/_),N+=1}}for(let j=0;j<_;j++)for(let et=0;et<A;et++){let ct=f+et+L*j,Vt=f+et+L*(j+1),ne=f+(et+1)+L*(j+1),Et=f+(et+1)+L*j;o.push(ct,Vt,Et),o.push(Vt,ne,Et),B+=6}l.addGroup(d,B,E),d+=B,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ho=class r extends Ne{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],a=[];l(n),c(i),h(),this.setAttribute("position",new pi(s,3)),this.setAttribute("normal",new pi(s.slice(),3)),this.setAttribute("uv",new pi(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function l(M){let g=new D,y=new D,b=new D;for(let S=0;S<e.length;S+=3)d(e[S+0],g),d(e[S+1],y),d(e[S+2],b),o(g,y,b,M)}function o(M,g,y,b){let S=b+1,A=[];for(let _=0;_<=S;_++){A[_]=[];let E=M.clone().lerp(y,_/S),R=g.clone().lerp(y,_/S),C=S-_;for(let I=0;I<=C;I++)I===0&&_===S?A[_][I]=E:A[_][I]=E.clone().lerp(R,I/C)}for(let _=0;_<S;_++)for(let E=0;E<2*(S-_)-1;E++){let R=Math.floor(E/2);E%2===0?(f(A[_][R+1]),f(A[_+1][R]),f(A[_][R])):(f(A[_][R+1]),f(A[_+1][R+1]),f(A[_+1][R]))}}function c(M){let g=new D;for(let y=0;y<s.length;y+=3)g.x=s[y+0],g.y=s[y+1],g.z=s[y+2],g.normalize().multiplyScalar(M),s[y+0]=g.x,s[y+1]=g.y,s[y+2]=g.z}function h(){let M=new D;for(let g=0;g<s.length;g+=3){M.x=s[g+0],M.y=s[g+1],M.z=s[g+2];let y=p(M)/2/Math.PI+.5,b=v(M)/Math.PI+.5;a.push(y,1-b)}m(),u()}function u(){for(let M=0;M<a.length;M+=6){let g=a[M+0],y=a[M+2],b=a[M+4],S=Math.max(g,y,b),A=Math.min(g,y,b);S>.9&&A<.1&&(g<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),b<.2&&(a[M+4]+=1))}}function f(M){s.push(M.x,M.y,M.z)}function d(M,g){let y=M*3;g.x=t[y+0],g.y=t[y+1],g.z=t[y+2]}function m(){let M=new D,g=new D,y=new D,b=new D,S=new Xt,A=new Xt,_=new Xt;for(let E=0,R=0;E<s.length;E+=9,R+=6){M.set(s[E+0],s[E+1],s[E+2]),g.set(s[E+3],s[E+4],s[E+5]),y.set(s[E+6],s[E+7],s[E+8]),S.set(a[R+0],a[R+1]),A.set(a[R+2],a[R+3]),_.set(a[R+4],a[R+5]),b.copy(M).add(g).add(y).divideScalar(3);let C=p(b);x(S,R+0,M,C),x(A,R+2,g,C),x(_,R+4,y,C)}}function x(M,g,y,b){b<0&&M.x===1&&(a[g]=M.x-1),y.x===0&&y.z===0&&(a[g]=b/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function v(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}};var uo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Nt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,s=i.length,a;e?a=e:a=t*i[s-1];let l=0,o=s-1,c;for(;l<=o;)if(n=Math.floor(l+(o-l)/2),c=i[n]-a,c<0)l=n+1;else if(c>0)o=n-1;else{o=n;break}if(n=o,i[n]===a)return n/(s-1);let h=i[n],f=i[n+1]-h,d=(a-h)/f;return(n+d)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),l=this.getPoint(s),o=e||(a.isVector2?new Xt:new D);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,n=[],s=[],a=[],l=new D,o=new kt;for(let d=0;d<=t;d++){let m=d/t;n[d]=this.getTangentAt(m,new D)}s[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),l.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],l),a[0].crossVectors(n[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(n[d-1],n[d]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(ee(n[d-1].dot(n[d]),-1,1));s[d].applyMatrix4(o.makeRotationAxis(l,m))}a[d].crossVectors(n[d],s[d])}if(e===!0){let d=Math.acos(ee(s[0].dot(s[t]),-1,1));d/=t,n[0].dot(l.crossVectors(s[0],s[t]))>0&&(d=-d);for(let m=1;m<=t;m++)s[m].applyMatrix4(o.makeRotationAxis(n[m],d*m)),a[m].crossVectors(n[m],s[m])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function ih(){let r=0,t=0,e=0,i=0;function n(s,a,l,o){r=s,t=l,e=-3*s+3*a-2*l-o,i=2*s-2*a+l+o}return{initCatmullRom:function(s,a,l,o,c){n(a,l,c*(l-s),c*(o-a))},initNonuniformCatmullRom:function(s,a,l,o,c,h,u){let f=(a-s)/c-(l-s)/(c+h)+(l-a)/h,d=(l-a)/h-(o-a)/(h+u)+(o-l)/u;f*=h,d*=h,n(a,l,f,d)},calc:function(s){let a=s*s,l=a*s;return r+t*s+e*a+i*l}}}var Fu=new D,zu=new D,Ec=new ih,Cc=new ih,Rc=new ih,Br=class extends uo{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new D){let i=e,n=this.points,s=n.length,a=(s-(this.closed?0:1))*t,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:o===0&&l===s-1&&(l=s-2,o=1);let c,h;this.closed||l>0?c=n[(l-1)%s]:(zu.subVectors(n[0],n[1]).add(n[0]),c=zu);let u=n[l%s],f=n[(l+1)%s];if(this.closed||l+2<s?h=n[(l+2)%s]:(Fu.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Fu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Ec.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,p),Cc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,p),Rc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(Ec.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Cc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Rc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Ec.calc(o),Cc.calc(o),Rc.calc(o)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new D().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Or=class r extends ho{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var As=class r extends Ne{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,l=Math.floor(i),o=Math.floor(n),c=l+1,h=o+1,u=t/l,f=e/o,d=[],m=[],x=[],p=[];for(let v=0;v<h;v++){let M=v*f-a;for(let g=0;g<c;g++){let y=g*u-s;m.push(y,-M,0),x.push(0,0,1),p.push(g/l),p.push(1-v/o)}}for(let v=0;v<o;v++)for(let M=0;M<l;M++){let g=M+c*v,y=M+c*(v+1),b=M+1+c*(v+1),S=M+1+c*v;d.push(g,y,S),d.push(y,b,S)}this.setIndex(d),this.setAttribute("position",new pi(m,3)),this.setAttribute("normal",new pi(x,3)),this.setAttribute("uv",new pi(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};function Cs(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(ku(n))n.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(ku(n[0])){let s=[];for(let a=0,l=n.length;a<l;a++)s[a]=n[a].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function hi(r){let t={};for(let e=0;e<r.length;e++){let i=Cs(r[e]);for(let n in i)t[n]=i[n]}return t}function ku(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Up(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function nh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Sf={clone:Cs,merge:hi},Np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends ws{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Np,this.fragmentShader=Fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=Up(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},fo=class extends Wt{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var po=class extends ws{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mo=class extends ws{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ga(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}var ts=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let l=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let l=e[1];t<l&&(i=2,s=l);for(let o=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let l=i+a>>>1;t<e[l]?a=l:i=l+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},go=class extends ts{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,l=n[s],o=n[a];if(l===void 0)switch(this.getSettings_().endingStart){case Lc:s=t,l=2*e-i;break;case Dc:s=n.length-2,l=e+n[s]-n[s+1];break;default:s=t,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Lc:a=t,o=2*i-e;break;case Dc:a=1,o=i+n[1]-n[0];break;default:a=t-1,o=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(n-e),x=m*m,p=x*m,v=-f*p+2*f*x-f*m,M=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,g=(-1-d)*p+(1.5+d)*x+.5*m,y=d*p-d*x;for(let b=0;b!==l;++b)s[b]=v*a[h+b]+M*a[c+b]+g*a[o+b]+y*a[u+b];return s}},vo=class extends ts{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==l;++f)s[f]=a[c+f]*u+a[o+f]*h;return s}},xo=class extends ts{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},yo=class extends ts{interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.settings||this.DefaultSettings_,u=h.inTangents,f=h.outTangents;if(!u||!f){let x=(i-e)/(n-e),p=1-x;for(let v=0;v!==l;++v)s[v]=a[c+v]*p+a[o+v]*x;return s}let d=l*2,m=t-1;for(let x=0;x!==l;++x){let p=a[c+x],v=a[o+x],M=m*d+x*2,g=f[M],y=f[M+1],b=t*d+x*2,S=u[b],A=u[b+1],_=(i-e)/(n-e),E,R,C,I,z;for(let O=0;O<8;O++){E=_*_,R=E*_,C=1-_,I=C*C,z=I*C;let U=z*e+3*I*_*g+3*C*E*S+R*n-i;if(Math.abs(U)<1e-10)break;let N=3*I*(g-e)+6*C*_*(S-g)+3*E*(n-S);if(Math.abs(N)<1e-10)break;_=_-U/N,_=Math.max(0,Math.min(1,_))}s[x]=z*p+3*I*_*y+3*C*E*A+R*v}return s}},Ii=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ga(e,this.TimeBufferType),this.values=Ga(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ga(t.times,Array),values:Ga(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case Ar:e=this.InterpolantFactoryMethodDiscrete;break;case eo:e=this.InterpolantFactoryMethodLinear;break;case qa:e=this.InterpolantFactoryMethodSmooth;break;case Pc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Nt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return eo;case this.InterpolantFactoryMethodSmooth:return qa;case this.InterpolantFactoryMethodBezier:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let l=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==s;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){Bt("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){Bt("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(n!==void 0&&up(n))for(let l=0,o=n.length;l!==o;++l){let c=n[l];if(isNaN(c)){Bt("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===qa,s=t.length-1,a=1;for(let l=1;l<s;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(n)o=!0;else{let u=l*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let u=l*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(s>0){t[a]=t[s];for(let l=s*i,o=a*i,c=0;c!==i;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=eo;var es=class extends Ii{constructor(t,e,i){super(t,e,i)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Ar;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};_o.prototype.ValueTypeName="color";var Mo=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};Mo.prototype.ValueTypeName="number";var bo=class extends ts{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(i-e)/(n-e),c=t*l;for(let h=c+l;c!==h;c+=4)ci.slerpFlat(s,0,a,c-l,a,c,o);return s}},Vr=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new bo(this.times,this.values,this.getValueSize(),t)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Ii{constructor(t,e,i){super(t,e,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Ar;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};So.prototype.ValueTypeName="vector";var wo=class{constructor(t,e,i){let n=this,s=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,s===!1&&n.onStart!==void 0&&n.onStart(h,a,l),s=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,l),a===l&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wf=new wo,To=class{constructor(t){this.manager=t!==void 0?t:wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};To.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ha=new D,Wa=new ci,hn=new D,Gr=class extends Gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ha,Wa,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Wa,hn.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Ha,Wa,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Wa,hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yn=new D,Bu=new Xt,Ou=new Xt,Ge=class extends Gr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=so*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return so*2*Math.atan(Math.tan(sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,Bu,Ou),e.subVectors(Ou,Bu)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/o,e-=a.offsetY*i/c,n*=a.width/o,i*=a.height/c}let l=this.filmOffset;l!==0&&(s+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Li=class extends Gr{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,l=n+e,o=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var gi=class extends Ne{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ys=-90,Qs=1,Ao=class extends Gi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ge(Ys,Qs,t,e);n.layers=this.layers,this.add(n);let s=new Ge(Ys,Qs,t,e);s.layers=this.layers,this.add(s);let a=new Ge(Ys,Qs,t,e);a.layers=this.layers,this.add(a);let l=new Ge(Ys,Qs,t,e);l.layers=this.layers,this.add(l);let o=new Ge(Ys,Qs,t,e);o.layers=this.layers,this.add(o);let c=new Ge(Ys,Qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,l,o]=e;for(let c of e)this.remove(c);if(t===Zi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Cr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,l,o,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Eo=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var sh="\\[\\]\\.:\\/",zp=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",kp="[^"+sh.replace("\\.","")+"]",Bp=/((?:WC+[\/:])*)/.source.replace("WC",rh),Op=/(WCOD+)?/.source.replace("WCOD",kp),Vp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),Gp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),Hp=new RegExp("^"+Bp+Op+Vp+Gp+"$"),Wp=["material","materials","bones","map"],Nc=class{constructor(t,e,i){let n=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zp,"")}static parseTrackName(t){let e=Hp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Wp.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let l=s[a];if(l.name===e||l.uuid===e)return l;let o=i(l.children);if(o)return o}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Nc;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rx=new Float32Array(1);var uh=class uh{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};uh.prototype.isMatrix2=!0;var Fc=uh;function ah(r,t,e,i){let n=qp(i);switch(e){case Kc:return r*t;case Un:return r*t/n.components*n.byteLength;case No:return r*t/n.components*n.byteLength;case ni:return r*t*2/n.components*n.byteLength;case Fo:return r*t*2/n.components*n.byteLength;case th:return r*t*3/n.components*n.byteLength;case Mi:return r*t*4/n.components*n.byteLength;case zo:return r*t*4/n.components*n.byteLength;case Qr:case Zr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Jr:case jr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Bo:case Vo:return Math.max(r,16)*Math.max(t,8)/4;case ko:case Oo:return Math.max(r,8)*Math.max(t,8)/2;case Go:case Ho:case qo:case Xo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Wo:case Kr:case $o:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case jo:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case il:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case al:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case ll:case cl:case hl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case ul:case fl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case ta:case dl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qp(r){switch(r){case $e:case Qc:return{byteLength:1,components:1};case ir:case Zc:case je:return{byteLength:2,components:1};case Do:case Uo:return{byteLength:2,components:4};case Ui:case Lo:case _i:return{byteLength:4,components:1};case Jc:case jc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");function $f(){let r=null,t=!1,e=null,i=null;function n(s,a){e(s,a),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function $p(r){let t=new WeakMap;function e(l,o){let c=l.array,h=l.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(o,f),r.bufferData(o,c,h),l.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,o,c){let h=o.array,u=o.updateRanges;if(r.bindBuffer(c,l),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}o.clearUpdateRanges()}o.onUploadCallback()}function n(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let o=t.get(l);o&&(r.deleteBuffer(o.buffer),t.delete(l))}function a(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,o));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,o),c.version=l.version}}return{get:n,remove:s,update:a}}var Yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qp=`#ifdef USE_ALPHAHASH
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
#endif`,Zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,im=`#ifdef USE_BATCHING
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
#endif`,nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,om=`#ifdef USE_IRIDESCENCE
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
#endif`,lm=`#ifdef USE_BUMPMAP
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,xm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ym=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Am=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Om=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,Xm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$m=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zm=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s0=`#if defined( USE_POINTS_UV )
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
#endif`,r0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`#ifdef USE_MORPHTARGETS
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
#endif`,u0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,d0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v0=`#ifdef USE_NORMALMAP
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
#endif`,x0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,L0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,D0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,U0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N0=`#ifdef USE_SKINNING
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
#endif`,F0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,k0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,H0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q0=`uniform sampler2D t2D;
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`#include <common>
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
}`,eg=`#if DEPTH_PACKING == 3200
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
}`,ig=`#define DISTANCE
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
}`,ng=`#define DISTANCE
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
void main () {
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`uniform float scale;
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
}`,og=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#define LAMBERT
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
}`,ug=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,fg=`#define MATCAP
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
}`,dg=`#define MATCAP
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
}`,pg=`#define NORMAL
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
}`,mg=`#define NORMAL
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
}`,gg=`#define PHONG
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
}`,vg=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,xg=`#define STANDARD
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
}`,yg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,_g=`#define TOON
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
}`,Mg=`#define TOON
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
}`,bg=`uniform float size;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Tg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Yp,alphahash_pars_fragment:Qp,alphamap_fragment:Zp,alphamap_pars_fragment:Jp,alphatest_fragment:jp,alphatest_pars_fragment:Kp,aomap_fragment:tm,aomap_pars_fragment:em,batching_pars_vertex:im,batching_vertex:nm,begin_vertex:sm,beginnormal_vertex:rm,bsdfs:am,iridescence_fragment:om,bumpmap_pars_fragment:lm,clipping_planes_fragment:cm,clipping_planes_pars_fragment:hm,clipping_planes_pars_vertex:um,clipping_planes_vertex:fm,color_fragment:dm,color_pars_fragment:pm,color_pars_vertex:mm,color_vertex:gm,common:vm,cube_uv_reflection_fragment:xm,defaultnormal_vertex:ym,displacementmap_pars_vertex:_m,displacementmap_vertex:Mm,emissivemap_fragment:bm,emissivemap_pars_fragment:Sm,colorspace_fragment:wm,colorspace_pars_fragment:Tm,envmap_fragment:Am,envmap_common_pars_fragment:Em,envmap_pars_fragment:Cm,envmap_pars_vertex:Rm,envmap_physical_pars_fragment:Om,envmap_vertex:Pm,fog_vertex:Im,fog_pars_vertex:Lm,fog_fragment:Dm,fog_pars_fragment:Um,gradientmap_pars_fragment:Nm,lightmap_pars_fragment:Fm,lights_lambert_fragment:zm,lights_lambert_pars_fragment:km,lights_pars_begin:Bm,lights_toon_fragment:Vm,lights_toon_pars_fragment:Gm,lights_phong_fragment:Hm,lights_phong_pars_fragment:Wm,lights_physical_fragment:qm,lights_physical_pars_fragment:Xm,lights_fragment_begin:$m,lights_fragment_maps:Ym,lights_fragment_end:Qm,lightprobes_pars_fragment:Zm,logdepthbuf_fragment:Jm,logdepthbuf_pars_fragment:jm,logdepthbuf_pars_vertex:Km,logdepthbuf_vertex:t0,map_fragment:e0,map_pars_fragment:i0,map_particle_fragment:n0,map_particle_pars_fragment:s0,metalnessmap_fragment:r0,metalnessmap_pars_fragment:a0,morphinstance_vertex:o0,morphcolor_vertex:l0,morphnormal_vertex:c0,morphtarget_pars_vertex:h0,morphtarget_vertex:u0,normal_fragment_begin:f0,normal_fragment_maps:d0,normal_pars_fragment:p0,normal_pars_vertex:m0,normal_vertex:g0,normalmap_pars_fragment:v0,clearcoat_normal_fragment_begin:x0,clearcoat_normal_fragment_maps:y0,clearcoat_pars_fragment:_0,iridescence_pars_fragment:M0,opaque_fragment:b0,packing:S0,premultiplied_alpha_fragment:w0,project_vertex:T0,dithering_fragment:A0,dithering_pars_fragment:E0,roughnessmap_fragment:C0,roughnessmap_pars_fragment:R0,shadowmap_pars_fragment:P0,shadowmap_pars_vertex:I0,shadowmap_vertex:L0,shadowmask_pars_fragment:D0,skinbase_vertex:U0,skinning_pars_vertex:N0,skinning_vertex:F0,skinnormal_vertex:z0,specularmap_fragment:k0,specularmap_pars_fragment:B0,tonemapping_fragment:O0,tonemapping_pars_fragment:V0,transmission_fragment:G0,transmission_pars_fragment:H0,uv_pars_fragment:W0,uv_pars_vertex:q0,uv_vertex:X0,worldpos_vertex:$0,background_vert:Y0,background_frag:Q0,backgroundCube_vert:Z0,backgroundCube_frag:J0,cube_vert:j0,cube_frag:K0,depth_vert:tg,depth_frag:eg,distance_vert:ig,distance_frag:ng,equirect_vert:sg,equirect_frag:rg,linedashed_vert:ag,linedashed_frag:og,meshbasic_vert:lg,meshbasic_frag:cg,meshlambert_vert:hg,meshlambert_frag:ug,meshmatcap_vert:fg,meshmatcap_frag:dg,meshnormal_vert:pg,meshnormal_frag:mg,meshphong_vert:gg,meshphong_frag:vg,meshphysical_vert:xg,meshphysical_frag:yg,meshtoon_vert:_g,meshtoon_frag:Mg,points_vert:bg,points_frag:Sg,shadow_vert:wg,shadow_frag:Tg,sprite_vert:Ag,sprite_frag:Eg},ft={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new D},probesMax:{value:new D},probesResolution:{value:new D}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},vn={basic:{uniforms:hi([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:hi([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new ce(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:hi([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:hi([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:hi([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new ce(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:hi([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:hi([ft.points,ft.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:hi([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:hi([ft.common,ft.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:hi([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:hi([ft.sprite,ft.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:hi([ft.common,ft.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:hi([ft.lights,ft.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};vn.physical={uniforms:hi([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var ml={r:0,b:0,g:0},Cg=new kt,Yf=new Ht;Yf.set(-1,0,0,0,1,0,0,0,1);function Rg(r,t,e,i,n,s){let a=new ce(0),l=n===!0?0:1,o,c,h=null,u=0,f=null;function d(M){let g=M.isScene===!0?M.background:null;if(g&&g.isTexture){let y=M.backgroundBlurriness>0;g=t.get(g,y)}return g}function m(M){let g=!1,y=d(M);y===null?p(a,l):y&&y.isColor&&(p(y,1),g=!0);let b=r.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||g)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(M,g){let y=d(g);y&&(y.isCubeTexture||y.mapping===$r)?(c===void 0&&(c=new Zt(new tr(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Cs(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(g.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yf),c.material.toneMapped=te.getTransfer(y.colorSpace)!==de,(h!==y||u!==y.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(o===void 0&&(o=new Zt(new As(2,2),new Wt({name:"BackgroundMaterial",uniforms:Cs(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=y,o.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,o.material.toneMapped=te.getTransfer(y.colorSpace)!==de,y.matrixAutoUpdate===!0&&y.updateMatrix(),o.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==r.toneMapping)&&(o.material.needsUpdate=!0,h=y,u=y.version,f=r.toneMapping),o.layers.enableAll(),M.unshift(o,o.geometry,o.material,0,0,null))}function p(M,g){M.getRGB(ml,nh(r)),e.buffers.color.setClear(ml.r,ml.g,ml.b,g,s)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,g=1){a.set(M),l=g,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:m,addToRenderList:x,dispose:v}}function Pg(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=f(null),s=n,a=!1;function l(C,I,z,O,L){let U=!1,N=u(C,O,z,I);s!==N&&(s=N,c(s.object)),U=d(C,O,z,L),U&&m(C,O,z,L),L!==null&&t.update(L,r.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,y(C,I,z,O),L!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function o(){return r.createVertexArray()}function c(C){return r.bindVertexArray(C)}function h(C){return r.deleteVertexArray(C)}function u(C,I,z,O){let L=O.wireframe===!0,U=i[I.id];U===void 0&&(U={},i[I.id]=U);let N=C.isInstancedMesh===!0?C.id:0,B=U[N];B===void 0&&(B={},U[N]=B);let q=B[z.id];q===void 0&&(q={},B[z.id]=q);let j=q[L];return j===void 0&&(j=f(o()),q[L]=j),j}function f(C){let I=[],z=[],O=[];for(let L=0;L<e;L++)I[L]=0,z[L]=0,O[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:O,object:C,attributes:{},index:null}}function d(C,I,z,O){let L=s.attributes,U=I.attributes,N=0,B=z.getAttributes();for(let q in B)if(B[q].location>=0){let et=L[q],ct=U[q];if(ct===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(ct=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(ct=C.instanceColor)),et===void 0||et.attribute!==ct||ct&&et.data!==ct.data)return!0;N++}return s.attributesNum!==N||s.index!==O}function m(C,I,z,O){let L={},U=I.attributes,N=0,B=z.getAttributes();for(let q in B)if(B[q].location>=0){let et=U[q];et===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(et=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(et=C.instanceColor));let ct={};ct.attribute=et,et&&et.data&&(ct.data=et.data),L[q]=ct,N++}s.attributes=L,s.attributesNum=N,s.index=O}function x(){let C=s.newAttributes;for(let I=0,z=C.length;I<z;I++)C[I]=0}function p(C){v(C,0)}function v(C,I){let z=s.newAttributes,O=s.enabledAttributes,L=s.attributeDivisors;z[C]=1,O[C]===0&&(r.enableVertexAttribArray(C),O[C]=1),L[C]!==I&&(r.vertexAttribDivisor(C,I),L[C]=I)}function M(){let C=s.newAttributes,I=s.enabledAttributes;for(let z=0,O=I.length;z<O;z++)I[z]!==C[z]&&(r.disableVertexAttribArray(z),I[z]=0)}function g(C,I,z,O,L,U,N){N===!0?r.vertexAttribIPointer(C,I,z,L,U):r.vertexAttribPointer(C,I,z,O,L,U)}function y(C,I,z,O){x();let L=O.attributes,U=z.getAttributes(),N=I.defaultAttributeValues;for(let B in U){let q=U[B];if(q.location>=0){let j=L[B];if(j===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),j!==void 0){let et=j.normalized,ct=j.itemSize,Vt=t.get(j);if(Vt===void 0)continue;let ne=Vt.buffer,Et=Vt.type,Q=Vt.bytesPerElement,ht=Et===r.INT||Et===r.UNSIGNED_INT||j.gpuType===Lo;if(j.isInterleavedBufferAttribute){let it=j.data,At=it.stride,Lt=j.offset;if(it.isInstancedInterleavedBuffer){for(let wt=0;wt<q.locationSize;wt++)v(q.location+wt,it.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let wt=0;wt<q.locationSize;wt++)p(q.location+wt);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let wt=0;wt<q.locationSize;wt++)g(q.location+wt,ct/q.locationSize,Et,et,At*Q,(Lt+ct/q.locationSize*wt)*Q,ht)}else{if(j.isInstancedBufferAttribute){for(let it=0;it<q.locationSize;it++)v(q.location+it,j.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let it=0;it<q.locationSize;it++)p(q.location+it);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let it=0;it<q.locationSize;it++)g(q.location+it,ct/q.locationSize,Et,et,ct*Q,ct/q.locationSize*it*Q,ht)}}else if(N!==void 0){let et=N[B];if(et!==void 0)switch(et.length){case 2:r.vertexAttrib2fv(q.location,et);break;case 3:r.vertexAttrib3fv(q.location,et);break;case 4:r.vertexAttrib4fv(q.location,et);break;default:r.vertexAttrib1fv(q.location,et)}}}}M()}function b(){E();for(let C in i){let I=i[C];for(let z in I){let O=I[z];for(let L in O){let U=O[L];for(let N in U)h(U[N].object),delete U[N];delete O[L]}}delete i[C]}}function S(C){if(i[C.id]===void 0)return;let I=i[C.id];for(let z in I){let O=I[z];for(let L in O){let U=O[L];for(let N in U)h(U[N].object),delete U[N];delete O[L]}}delete i[C.id]}function A(C){for(let I in i){let z=i[I];for(let O in z){let L=z[O];if(L[C.id]===void 0)continue;let U=L[C.id];for(let N in U)h(U[N].object),delete U[N];delete L[C.id]}}}function _(C){for(let I in i){let z=i[I],O=C.isInstancedMesh===!0?C.id:0,L=z[O];if(L!==void 0){for(let U in L){let N=L[U];for(let B in N)h(N[B].object),delete N[B];delete L[U]}delete z[O],Object.keys(z).length===0&&delete i[I]}}}function E(){R(),a=!0,s!==n&&(s=n,c(s.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:l,reset:E,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function Ig(r,t,e){let i;function n(o){i=o}function s(o,c){r.drawArrays(i,o,c),e.update(c,i,1)}function a(o,c,h){h!==0&&(r.drawArraysInstanced(i,o,c,h),e.update(c,i,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=l}function Lg(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(A){return!(A!==Mi&&i.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(A){let _=A===je&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==$e&&i.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==_i&&!_)}function o(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(Nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&f===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),v=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),g=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=r.getParameter(r.MAX_SAMPLES),S=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:v,maxVertexUniforms:M,maxVaryings:g,maxFragmentUniforms:y,maxSamples:b,samples:S}}function Dg(r){let t=this,e=null,i=0,n=!1,s=!1,a=new un,l=new Ht,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,v=r.get(u);if(!n||m===null||m.length===0||s&&!p)s?h(null):c();else{let M=s?0:i,g=M*4,y=v.clippingState||null;o.value=y,y=h(m,f,g,d);for(let b=0;b!==g;++b)y[b]=e[b];v.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=o.value,m!==!0||p===null){let v=d+x*4,M=f.matrixWorldInverse;l.getNormalMatrix(M),(p===null||p.length<v)&&(p=new Float32Array(v));for(let g=0,y=d;g!==x;++g,y+=4)a.copy(u[g]).applyMatrix4(M,l),a.normal.toArray(p,y),p[y+3]=a.constant}o.value=p,o.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var as=4,Tf=[.125,.215,.35,.446,.526,.582],Rs=20,Ug=256,ea=new Li,Af=new ce,fh=null,dh=0,ph=0,mh=!1,Ng=new D,vl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:a=256,position:l=Ng}=s;fh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,i,n,o,l),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(fh,dh,ph),this._renderer.xr.enabled=mh,t.scissorTest=!1,rr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ns||t.mapping===Es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ae,minFilter:ae,generateMipmaps:!1,type:je,format:Mi,colorSpace:Ms,depthBuffer:!1},n=Ef(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ef(t,e,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Fg(s)),this._blurMaterial=kg(s,t,e),this._ggxMaterial=zg(s,t,e)}return n}_compileMaterial(t){let e=new Zt(new Ne,t);this._renderer.compile(e,ea)}_sceneToCubeUV(t,e,i,n,s){let o=new Ge(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Af),u.toneMapping=Di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Zt(new tr,new Fr({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,p=x.material,v=!1,M=t.background;M?M.isColor&&(p.color.copy(M),t.background=null,v=!0):(p.color.copy(Af),v=!0);for(let g=0;g<6;g++){let y=g%3;y===0?(o.up.set(0,c[g],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x+h[g],s.y,s.z)):y===1?(o.up.set(0,0,c[g]),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y+h[g],s.z)):(o.up.set(0,c[g],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y,s.z+h[g]));let b=this._cubeSize;rr(n,y*b,g>2?b:0,b,b),u.setRenderTarget(n),v&&u.render(x,o),u.render(t,o)}u.toneMapping=d,u.autoClear=f,t.background=M}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===ns||t.mapping===Es;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cf());let s=n?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;let l=s.uniforms;l.envMap.value=t;let o=this._cubeSize;rr(e,0,0,3*o,2*o),i.setRenderTarget(e),i.render(a,ea)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodMeshes.length;for(let s=1;s<n;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=i}_applyGGXFilter(t,e,i){let n=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,l=this._lodMeshes[i];l.material=a;let o=a.uniforms,c=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=0+c*1.25,d=u*f,{_lodMax:m}=this,x=this._sizeLods[i],p=3*x*(i>m-as?i-m+as:0),v=4*(this._cubeSize-x);o.envMap.value=t.texture,o.roughness.value=d,o.mipInt.value=m-e,rr(s,p,v,3*x,2*x),n.setRenderTarget(s),n.render(l,ea),o.envMap.value=s.texture,o.roughness.value=0,o.mipInt.value=m-i,rr(t,p,v,3*x,2*x),n.setRenderTarget(t),n.render(l,ea)}_blur(t,e,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",s),this._halfBlur(a,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,a,l){let o=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Bt("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[n];u.material=c;let f=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Rs-1),x=s/m,p=isFinite(s)?1+Math.floor(h*x):Rs;p>Rs&&Nt(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Rs}`);let v=[],M=0;for(let A=0;A<Rs;++A){let _=A/x,E=Math.exp(-_*_/2);v.push(E),A===0?M+=E:A<p&&(M+=2*E)}for(let A=0;A<v.length;A++)v[A]=v[A]/M;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=v,f.latitudinal.value=a==="latitudinal",l&&(f.poleAxis.value=l);let{_lodMax:g}=this;f.dTheta.value=m,f.mipInt.value=g-i;let y=this._sizeLods[n],b=3*y*(n>g-as?n-g+as:0),S=4*(this._cubeSize-y);rr(e,b,S,3*y,2*y),o.setRenderTarget(e),o.render(u,ea)}};function Fg(r){let t=[],e=[],i=[],n=r,s=r-as+1+Tf.length;for(let a=0;a<s;a++){let l=Math.pow(2,n);t.push(l);let o=1/l;a>r-as?o=Tf[a-r+as-1]:a===0&&(o=0),e.push(o);let c=1/(l-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,p=2,v=1,M=new Float32Array(x*m*d),g=new Float32Array(p*m*d),y=new Float32Array(v*m*d);for(let S=0;S<d;S++){let A=S%3*2/3-1,_=S>2?0:-1,E=[A,_,0,A+2/3,_,0,A+2/3,_+1,0,A,_,0,A+2/3,_+1,0,A,_+1,0];M.set(E,x*m*S),g.set(f,p*m*S);let R=[S,S,S,S,S,S];y.set(R,v*m*S)}let b=new Ne;b.setAttribute("position",new Ft(M,x)),b.setAttribute("uv",new Ft(g,p)),b.setAttribute("faceIndex",new Ft(y,v)),i.push(new Zt(b,null)),n>as&&n--}return{lodMeshes:i,sizeLods:t,sigmas:e}}function Ef(r,t,e){let i=new Pe(r,t,e);return i.texture.mapping=$r,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function rr(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function zg(r,t,e){return new Wt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ug,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:_l(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:mn,depthTest:!1,depthWrite:!1})}function kg(r,t,e){let i=new Float32Array(Rs),n=new D(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:_l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:mn,depthTest:!1,depthWrite:!1})}function Cf(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:mn,depthTest:!1,depthWrite:!1})}function Rf(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mn,depthTest:!1,depthWrite:!1})}function _l(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var xl=class extends Pe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new zr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new tr(5,5,5),s=new Wt({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ei,blending:mn});s.uniforms.tEquirect.value=e;let a=new Zt(n,s),l=e.minFilter;return e.minFilter===ii&&(e.minFilter=ae),new Ao(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}};function Bg(r){let t=new WeakMap,e=new WeakMap,i=null;function n(f,d=!1){return f==null?null:d?a(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ro||d===Po)if(t.has(f)){let m=t.get(f).texture;return l(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new xl(m.height);return x.fromEquirectangularTexture(r,f),t.set(f,x),f.addEventListener("dispose",c),l(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){let d=f.mapping,m=d===Ro||d===Po,x=d===ns||d===Es;if(m||x){let p=e.get(f),v=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==v)return i===null&&(i=new vl(r)),p=m?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let M=f.image;return m&&M&&M.height>0||x&&M&&o(M)?(i===null&&(i=new vl(r)),p=m?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function l(f,d){return d===Ro?f.mapping=ns:d===Po&&(f.mapping=Es),f}function o(f){let d=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Og(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&no("WebGLRenderer: "+i+" extension not supported."),n}}}function Vg(r,t,e,i){let n={},s=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete n[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function l(u,f){return n[f.id]===!0||(f.addEventListener("dispose",a),n[f.id]=!0,e.memory.geometries++),f}function o(u){let f=u.attributes;for(let d in f)t.update(f[d],r.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(m===void 0)return;if(d!==null){let M=d.array;x=d.version;for(let g=0,y=M.length;g<y;g+=3){let b=M[g+0],S=M[g+1],A=M[g+2];f.push(b,S,S,A,A,b)}}else{let M=m.array;x=m.version;for(let g=0,y=M.length/3-1;g<y;g+=3){let b=g+0,S=g+1,A=g+2;f.push(b,S,S,A,A,b)}}let p=new(m.count>=65535?Nr:Ur)(f,1);p.version=x;let v=s.get(u);v&&t.remove(v),s.set(u,p)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:l,update:o,getWireframeAttribute:h}}function Gg(r,t,e){let i;function n(u){i=u}let s,a;function l(u){s=u.type,a=u.bytesPerElement}function o(u,f){r.drawElements(i,f,s,u*a),e.update(f,i,1)}function c(u,f,d){d!==0&&(r.drawElementsInstanced(i,f,s,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];e.update(x,i,1)}this.setMode=n,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function Hg(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,l){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=l*(s/3);break;case r.LINES:e.lines+=l*(s/2);break;case r.LINE_STRIP:e.lines+=l*(s-1);break;case r.LINE_LOOP:e.lines+=l*s;break;case r.POINTS:e.points+=l*s;break;default:Bt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Wg(r,t,e){let i=new WeakMap,n=new ue;function s(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(l);if(f===void 0||f.count!==u){let E=function(){A.dispose(),i.delete(l),l.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],v=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],g=0;d===!0&&(g=1),m===!0&&(g=2),x===!0&&(g=3);let y=l.attributes.position.count*g,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*b*4*u),A=new Ir(S,y,b,u);A.type=_i,A.needsUpdate=!0;let _=g*4;for(let R=0;R<u;R++){let C=p[R],I=v[R],z=M[R],O=y*b*4*R;for(let L=0;L<C.count;L++){let U=L*_;d===!0&&(n.fromBufferAttribute(C,L),S[O+U+0]=n.x,S[O+U+1]=n.y,S[O+U+2]=n.z,S[O+U+3]=0),m===!0&&(n.fromBufferAttribute(I,L),S[O+U+4]=n.x,S[O+U+5]=n.y,S[O+U+6]=n.z,S[O+U+7]=0),x===!0&&(n.fromBufferAttribute(z,L),S[O+U+8]=n.x,S[O+U+9]=n.y,S[O+U+10]=n.z,S[O+U+11]=z.itemSize===4?n.w:1)}}f={count:u,texture:A,size:new Xt(y,b)},i.set(l,f),l.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=l.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",m),o.getUniforms().setValue(r,"morphTargetInfluences",c)}o.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),o.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function qg(r,t,e,i,n){let s=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function l(){s=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var Xg={[Vc]:"LINEAR_TONE_MAPPING",[Gc]:"REINHARD_TONE_MAPPING",[Hc]:"CINEON_TONE_MAPPING",[Wc]:"ACES_FILMIC_TONE_MAPPING",[Xc]:"AGX_TONE_MAPPING",[$c]:"NEUTRAL_TONE_MAPPING",[qc]:"CUSTOM_TONE_MAPPING"};function $g(r,t,e,i,n){let s=new Pe(t,e,{type:r,depthBuffer:i,stencilBuffer:n,depthTexture:i?new ji(t,e):void 0}),a=new Pe(t,e,{type:je,depthBuffer:!1,stencilBuffer:!1}),l=new Ne;l.setAttribute("position",new pi([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new pi([0,2,0,0,2,0],2));let o=new fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Zt(l,o),h=new Li(-1,1,1,-1,0,1),u=null,f=null,d=!1,m,x=null,p=[],v=!1;this.setSize=function(M,g){s.setSize(M,g),a.setSize(M,g);for(let y=0;y<p.length;y++){let b=p[y];b.setSize&&b.setSize(M,g)}},this.setEffects=function(M){p=M,v=p.length>0&&p[0].isRenderPass===!0;let g=s.width,y=s.height;for(let b=0;b<p.length;b++){let S=p[b];S.setSize&&S.setSize(g,y)}},this.begin=function(M,g){if(d||M.toneMapping===Di&&p.length===0)return!1;if(x=g,g!==null){let y=g.width,b=g.height;(s.width!==y||s.height!==b)&&this.setSize(y,b)}return v===!1&&M.setRenderTarget(s),m=M.toneMapping,M.toneMapping=Di,!0},this.hasRenderPass=function(){return v},this.end=function(M,g){M.toneMapping=m,d=!0;let y=s,b=a;for(let S=0;S<p.length;S++){let A=p[S];if(A.enabled!==!1&&(A.render(M,b,y,g),A.needsSwap!==!1)){let _=y;y=b,b=_}}if(u!==M.outputColorSpace||f!==M.toneMapping){u=M.outputColorSpace,f=M.toneMapping,o.defines={},te.getTransfer(u)===de&&(o.defines.SRGB_TRANSFER="");let S=Xg[f];S&&(o.defines[S]=""),o.needsUpdate=!0}o.uniforms.tDiffuse.value=y.texture,M.setRenderTarget(x),M.render(c,h),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){s.depthTexture&&s.depthTexture.dispose(),s.dispose(),a.dispose(),l.dispose(),o.dispose()}}var Qf=new ti,xh=new ji(1,1),Zf=new Ir,Jf=new oo,jf=new zr,Pf=[],If=[],Lf=new Float32Array(16),Df=new Float32Array(9),Uf=new Float32Array(4);function or(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=Pf[n];if(s===void 0&&(s=new Float32Array(n),Pf[n]=s),t!==0){i.toArray(s,0);for(let a=1,l=0;a!==t;++a)l+=e,r[a].toArray(s,l)}return s}function Ye(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Qe(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Ml(r,t){let e=If[t];e===void 0&&(e=new Int32Array(t),If[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Yg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Qg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;r.uniform2fv(this.addr,t),Qe(e,t)}}function Zg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;r.uniform3fv(this.addr,t),Qe(e,t)}}function Jg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;r.uniform4fv(this.addr,t),Qe(e,t)}}function jg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Ye(e,i))return;Uf.set(i),r.uniformMatrix2fv(this.addr,!1,Uf),Qe(e,i)}}function Kg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Ye(e,i))return;Df.set(i),r.uniformMatrix3fv(this.addr,!1,Df),Qe(e,i)}}function tv(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Ye(e,i))return;Lf.set(i),r.uniformMatrix4fv(this.addr,!1,Lf),Qe(e,i)}}function ev(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function iv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;r.uniform2iv(this.addr,t),Qe(e,t)}}function nv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;r.uniform3iv(this.addr,t),Qe(e,t)}}function sv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;r.uniform4iv(this.addr,t),Qe(e,t)}}function rv(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function av(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;r.uniform2uiv(this.addr,t),Qe(e,t)}}function ov(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;r.uniform3uiv(this.addr,t),Qe(e,t)}}function lv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;r.uniform4uiv(this.addr,t),Qe(e,t)}}function cv(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(xh.compareFunction=e.isReversedDepthBuffer()?pl:sr,s=xh):s=Qf,e.setTexture2D(t||s,n)}function hv(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Jf,n)}function uv(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||jf,n)}function fv(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Zf,n)}function dv(r){switch(r){case 5126:return Yg;case 35664:return Qg;case 35665:return Zg;case 35666:return Jg;case 35674:return jg;case 35675:return Kg;case 35676:return tv;case 5124:case 35670:return ev;case 35667:case 35671:return iv;case 35668:case 35672:return nv;case 35669:case 35673:return sv;case 5125:return rv;case 36294:return av;case 36295:return ov;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return fv}}function pv(r,t){r.uniform1fv(this.addr,t)}function mv(r,t){let e=or(t,this.size,2);r.uniform2fv(this.addr,e)}function gv(r,t){let e=or(t,this.size,3);r.uniform3fv(this.addr,e)}function vv(r,t){let e=or(t,this.size,4);r.uniform4fv(this.addr,e)}function xv(r,t){let e=or(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function yv(r,t){let e=or(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function _v(r,t){let e=or(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Mv(r,t){r.uniform1iv(this.addr,t)}function bv(r,t){r.uniform2iv(this.addr,t)}function Sv(r,t){r.uniform3iv(this.addr,t)}function wv(r,t){r.uniform4iv(this.addr,t)}function Tv(r,t){r.uniform1uiv(this.addr,t)}function Av(r,t){r.uniform2uiv(this.addr,t)}function Ev(r,t){r.uniform3uiv(this.addr,t)}function Cv(r,t){r.uniform4uiv(this.addr,t)}function Rv(r,t,e){let i=this.cache,n=t.length,s=Ml(e,n);Ye(i,s)||(r.uniform1iv(this.addr,s),Qe(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=xh:a=Qf;for(let l=0;l!==n;++l)e.setTexture2D(t[l]||a,s[l])}function Pv(r,t,e){let i=this.cache,n=t.length,s=Ml(e,n);Ye(i,s)||(r.uniform1iv(this.addr,s),Qe(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Jf,s[a])}function Iv(r,t,e){let i=this.cache,n=t.length,s=Ml(e,n);Ye(i,s)||(r.uniform1iv(this.addr,s),Qe(i,s));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||jf,s[a])}function Lv(r,t,e){let i=this.cache,n=t.length,s=Ml(e,n);Ye(i,s)||(r.uniform1iv(this.addr,s),Qe(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Zf,s[a])}function Dv(r){switch(r){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return vv;case 35674:return xv;case 35675:return yv;case 35676:return _v;case 5124:case 35670:return Mv;case 35667:case 35671:return bv;case 35668:case 35672:return Sv;case 35669:case 35673:return wv;case 5125:return Tv;case 36294:return Av;case 36295:return Ev;case 36296:return Cv;case 35678:case 36198:case 36298:case 36306:case 35682:return Rv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Lv}}var yh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=dv(e.type)}},_h=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dv(e.type)}},Mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let l=n[s];l.setValue(t,e[l.id],i)}}},gh=/(\w+)(\])?(\[|\.)?/g;function Nf(r,t){r.seq.push(t),r.map[t.id]=t}function Uv(r,t,e){let i=r.name,n=i.length;for(gh.lastIndex=0;;){let s=gh.exec(i),a=gh.lastIndex,l=s[1],o=s[2]==="]",c=s[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===n){Nf(e,c===void 0?new yh(l,r,t):new _h(l,r,t));break}else{let u=e.map[l];u===void 0&&(u=new Mh(l),Nf(e,u)),e=u}}}var ar=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);Uv(l,o,this)}let n=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let l=e[s],o=i[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Ff(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var Nv=37297,Fv=0;function zv(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){let l=a+1;i.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return i.join(`
`)}var zf=new Ht;function kv(r){te._getMatrix(zf,te.workingColorSpace,r);let t=`mat3( ${zf.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(r)){case Er:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function kf(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+zv(r.getShaderSource(t),l)}else return s}function Bv(r,t){let e=kv(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Ov={[Vc]:"Linear",[Gc]:"Reinhard",[Hc]:"Cineon",[Wc]:"ACESFilmic",[Xc]:"AgX",[$c]:"Neutral",[qc]:"Custom"};function Vv(r,t){let e=Ov[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gl=new D;function Gv(){te.getLuminanceCoefficients(gl);let r=gl.x.toFixed(4),t=gl.y.toFixed(4),e=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function Wv(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function qv(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),a=s.name,l=1;s.type===r.FLOAT_MAT2&&(l=2),s.type===r.FLOAT_MAT3&&(l=3),s.type===r.FLOAT_MAT4&&(l=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:l}}return e}function na(r){return r!==""}function Bf(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Of(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(r){return r.replace(Xv,Yv)}var $v=new Map;function Yv(r,t){let e=Jt[t];if(e===void 0){let i=$v.get(t);if(i!==void 0)e=Jt[i],Nt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return bh(e)}var Qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vf(r){return r.replace(Qv,Zv)}function Zv(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Gf(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Jv={[Hr]:"SHADOWMAP_TYPE_PCF",[er]:"SHADOWMAP_TYPE_VSM"};function jv(r){return Jv[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Kv={[ns]:"ENVMAP_TYPE_CUBE",[Es]:"ENVMAP_TYPE_CUBE",[$r]:"ENVMAP_TYPE_CUBE_UV"};function t1(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":Kv[r.envMapMode]||"ENVMAP_TYPE_CUBE"}var e1={[Es]:"ENVMAP_MODE_REFRACTION"};function i1(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":e1[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var n1={[Oc]:"ENVMAP_BLENDING_MULTIPLY",[of]:"ENVMAP_BLENDING_MIX",[lf]:"ENVMAP_BLENDING_ADD"};function s1(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":n1[r.combine]||"ENVMAP_BLENDING_NONE"}function r1(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function a1(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,l=e.fragmentShader,o=jv(e),c=t1(e),h=i1(e),u=s1(e),f=r1(e),d=Hv(e),m=Wv(s),x=n.createProgram(),p,v,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(na).join(`
`),p.length>0&&(p+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(na).join(`
`),v.length>0&&(v+=`
`)):(p=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),v=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Di?Vv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Bv("linearToOutputTexel",e.outputColorSpace),Gv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(na).join(`
`)),a=bh(a),a=Bf(a,e),a=Of(a,e),l=bh(l),l=Bf(l,e),l=Of(l,e),a=Vf(a),l=Vf(l),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["#define varying in",e.glslVersion===oe?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oe?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let g=M+p+a,y=M+v+l,b=Ff(n,n.VERTEX_SHADER,g),S=Ff(n,n.FRAGMENT_SHADER,y);n.attachShader(x,b),n.attachShader(x,S),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function A(C){if(r.debug.checkShaderErrors){let I=n.getProgramInfoLog(x)||"",z=n.getShaderInfoLog(b)||"",O=n.getShaderInfoLog(S)||"",L=I.trim(),U=z.trim(),N=O.trim(),B=!0,q=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,x,b,S);else{let j=kf(n,b,"vertex"),et=kf(n,S,"fragment");Bt("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+j+`
`+et)}else L!==""?Nt("WebGLProgram: Program Info Log:",L):(U===""||N==="")&&(q=!1);q&&(C.diagnostics={runnable:B,programLog:L,vertexShader:{log:U,prefix:p},fragmentShader:{log:N,prefix:v}})}n.deleteShader(b),n.deleteShader(S),_=new ar(n,x),E=qv(n,x)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(x,Nv)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=S,this}var o1=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new wh(t),e.set(t,i)),i}},wh=class{constructor(t){this.id=o1++,this.code=t,this.usedTimes=0}};function l1(r){return r===ni||r===Kr||r===ta}function c1(r,t,e,i,n,s){let a=new Lr,l=new Sh,o=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return o.add(_),_===0?"uv":`uv${_}`}function x(_,E,R,C,I,z){let O=C.fog,L=I.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=t.get(_.envMap||U,N),q=B&&B.mapping===$r?B.image.height:null,j=d[_.type];_.precision!==null&&(f=i.getMaxPrecision(_.precision),f!==_.precision&&Nt("WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let et=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ct=et!==void 0?et.length:0,Vt=0;L.morphAttributes.position!==void 0&&(Vt=1),L.morphAttributes.normal!==void 0&&(Vt=2),L.morphAttributes.color!==void 0&&(Vt=3);let ne,Et,Q,ht;if(j){let $t=vn[j];ne=$t.vertexShader,Et=$t.fragmentShader}else ne=_.vertexShader,Et=_.fragmentShader,l.update(_),Q=l.getVertexShaderID(_),ht=l.getFragmentShaderID(_);let it=r.getRenderTarget(),At=r.state.buffers.depth.getReversed(),Lt=I.isInstancedMesh===!0,wt=I.isBatchedMesh===!0,ve=!!_.map,jt=!!_.matcap,xe=!!B,Ce=!!_.aoMap,se=!!_.lightMap,qe=!!_.bumpMap,Le=!!_.normalMap,Ai=!!_.displacementMap,k=!!_.emissiveMap,Xe=!!_.metalnessMap,re=!!_.roughnessMap,Ae=_.anisotropy>0,ut=_.clearcoat>0,De=_.dispersion>0,P=_.iridescence>0,w=_.sheen>0,G=_.transmission>0,Z=Ae&&!!_.anisotropyMap,tt=ut&&!!_.clearcoatMap,nt=ut&&!!_.clearcoatNormalMap,lt=ut&&!!_.clearcoatRoughnessMap,$=P&&!!_.iridescenceMap,J=P&&!!_.iridescenceThicknessMap,xt=w&&!!_.sheenColorMap,bt=w&&!!_.sheenRoughnessMap,at=!!_.specularMap,st=!!_.specularColorMap,Gt=!!_.specularIntensityMap,Qt=G&&!!_.transmissionMap,he=G&&!!_.thicknessMap,F=!!_.gradientMap,rt=!!_.alphaMap,Y=_.alphaTest>0,_t=!!_.alphaHash,ot=!!_.extensions,K=Di;_.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(K=r.toneMapping);let Ct={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:ne,fragmentShader:Et,defines:_.defines,customVertexShaderID:Q,customFragmentShaderID:ht,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:wt,batchingColor:wt&&I._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&I.instanceColor!==null,instancingMorph:Lt&&I.morphTexture!==null,outputColorSpace:it===null?r.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ve,matcap:jt,envMap:xe,envMapMode:xe&&B.mapping,envMapCubeUVHeight:q,aoMap:Ce,lightMap:se,bumpMap:qe,normalMap:Le,displacementMap:Ai,emissiveMap:k,normalMapObjectSpace:Le&&_.normalMapType===uf,normalMapTangentSpace:Le&&_.normalMapType===eh,packedNormalMap:Le&&_.normalMapType===eh&&l1(_.normalMap.format),metalnessMap:Xe,roughnessMap:re,anisotropy:Ae,anisotropyMap:Z,clearcoat:ut,clearcoatMap:tt,clearcoatNormalMap:nt,clearcoatRoughnessMap:lt,dispersion:De,iridescence:P,iridescenceMap:$,iridescenceThicknessMap:J,sheen:w,sheenColorMap:xt,sheenRoughnessMap:bt,specularMap:at,specularColorMap:st,specularIntensityMap:Gt,transmission:G,transmissionMap:Qt,thicknessMap:he,gradientMap:F,opaque:_.transparent===!1&&_.blending===xs&&_.alphaToCoverage===!1,alphaMap:rt,alphaTest:Y,alphaHash:_t,combine:_.combine,mapUv:ve&&m(_.map.channel),aoMapUv:Ce&&m(_.aoMap.channel),lightMapUv:se&&m(_.lightMap.channel),bumpMapUv:qe&&m(_.bumpMap.channel),normalMapUv:Le&&m(_.normalMap.channel),displacementMapUv:Ai&&m(_.displacementMap.channel),emissiveMapUv:k&&m(_.emissiveMap.channel),metalnessMapUv:Xe&&m(_.metalnessMap.channel),roughnessMapUv:re&&m(_.roughnessMap.channel),anisotropyMapUv:Z&&m(_.anisotropyMap.channel),clearcoatMapUv:tt&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:nt&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:J&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:bt&&m(_.sheenRoughnessMap.channel),specularMapUv:at&&m(_.specularMap.channel),specularColorMapUv:st&&m(_.specularColorMap.channel),specularIntensityMapUv:Gt&&m(_.specularIntensityMap.channel),transmissionMapUv:Qt&&m(_.transmissionMap.channel),thicknessMapUv:he&&m(_.thicknessMap.channel),alphaMapUv:rt&&m(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Le||Ae),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(ve||rt),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&Le===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:At,skinning:I.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:Vt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:z.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:K,decodeVideoTexture:ve&&_.map.isVideoTexture===!0&&te.getTransfer(_.map.colorSpace)===de,decodeVideoTextureEmissive:k&&_.emissiveMap.isVideoTexture===!0&&te.getTransfer(_.emissiveMap.colorSpace)===de,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===pe,flipSided:_.side===ei,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ot&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&_.extensions.multiDraw===!0||wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ct.vertexUv1s=o.has(1),Ct.vertexUv2s=o.has(2),Ct.vertexUv3s=o.has(3),o.clear(),Ct}function p(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)E.push(R),E.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(v(E,_),M(E,_),E.push(r.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function v(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function M(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),_.push(a.mask)}function g(_){let E=d[_.type],R;if(E){let C=vn[E];R=Sf.clone(C.uniforms)}else R=_.uniforms;return R}function y(_,E){let R=h.get(E);return R!==void 0?++R.usedTimes:(R=new a1(r,E,_,n),c.push(R),h.set(E,R)),R}function b(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){l.remove(_)}function A(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:g,acquireProgram:y,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:A}}function h1(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let l=r.get(a);return l===void 0&&(l={},r.set(a,l)),l}function i(a){r.delete(a)}function n(a,l,o){r.get(a)[l]=o}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function u1(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function Hf(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Wf(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,m,x,p,v){let M=r[t];return M===void 0?(M={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:v},r[t]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=m,M.materialVariant=a(f),M.groupOrder=x,M.renderOrder=f.renderOrder,M.z=p,M.group=v),t++,M}function o(f,d,m,x,p,v){let M=l(f,d,m,x,p,v);m.transmission>0?i.push(M):m.transparent===!0?n.push(M):e.push(M)}function c(f,d,m,x,p,v){let M=l(f,d,m,x,p,v);m.transmission>0?i.unshift(M):m.transparent===!0?n.unshift(M):e.unshift(M)}function h(f,d){e.length>1&&e.sort(f||u1),i.length>1&&i.sort(d||Hf),n.length>1&&n.sort(d||Hf)}function u(){for(let f=t,d=r.length;f<d;f++){let m=r[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:o,unshift:c,finish:u,sort:h}}function f1(){let r=new WeakMap;function t(i,n){let s=r.get(i),a;return s===void 0?(a=new Wf,r.set(i,[a])):n>=s.length?(a=new Wf,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function d1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new ce};break;case"SpotLight":e={position:new D,direction:new D,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new D,halfWidth:new D,halfHeight:new D};break}return r[t.id]=e,e}}}function p1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var m1=0;function g1(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function v1(r){let t=new d1,e=p1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let n=new D,s=new kt,a=new kt;function l(c){let h=0,u=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let d=0,m=0,x=0,p=0,v=0,M=0,g=0,y=0,b=0,S=0,A=0;c.sort(g1);for(let E=0,R=c.length;E<R;E++){let C=c[E],I=C.color,z=C.intensity,O=C.distance,L=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ni?L=C.shadow.map.texture:L=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=I.r*z,u+=I.g*z,f+=I.b*z;else if(C.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(C.sh.coefficients[U],z);A++}else if(C.isDirectionalLight){let U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let N=C.shadow,B=e.get(C);B.shadowIntensity=N.intensity,B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize=N.mapSize,i.directionalShadow[d]=B,i.directionalShadowMap[d]=L,i.directionalShadowMatrix[d]=C.shadow.matrix,M++}i.directional[d]=U,d++}else if(C.isSpotLight){let U=t.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(I).multiplyScalar(z),U.distance=O,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,i.spot[x]=U;let N=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,N.updateMatrices(C),C.castShadow&&S++),i.spotLightMatrix[x]=N.matrix,C.castShadow){let B=e.get(C);B.shadowIntensity=N.intensity,B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize=N.mapSize,i.spotShadow[x]=B,i.spotShadowMap[x]=L,y++}x++}else if(C.isRectAreaLight){let U=t.get(C);U.color.copy(I).multiplyScalar(z),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),i.rectArea[p]=U,p++}else if(C.isPointLight){let U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){let N=C.shadow,B=e.get(C);B.shadowIntensity=N.intensity,B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize=N.mapSize,B.shadowCameraNear=N.camera.near,B.shadowCameraFar=N.camera.far,i.pointShadow[m]=B,i.pointShadowMap[m]=L,i.pointShadowMatrix[m]=C.shadow.matrix,g++}i.point[m]=U,m++}else if(C.isHemisphereLight){let U=t.get(C);U.skyColor.copy(C.color).multiplyScalar(z),U.groundColor.copy(C.groundColor).multiplyScalar(z),i.hemi[v]=U,v++}}p>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let _=i.hash;(_.directionalLength!==d||_.pointLength!==m||_.spotLength!==x||_.rectAreaLength!==p||_.hemiLength!==v||_.numDirectionalShadows!==M||_.numPointShadows!==g||_.numSpotShadows!==y||_.numSpotMaps!==b||_.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=p,i.point.length=m,i.hemi.length=v,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=y+b-S,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=A,_.directionalLength=d,_.pointLength=m,_.spotLength=x,_.rectAreaLength=p,_.hemiLength=v,_.numDirectionalShadows=M,_.numPointShadows=g,_.numSpotShadows=y,_.numSpotMaps=b,_.numLightProbes=A,i.version=m1++)}function o(c,h){let u=0,f=0,d=0,m=0,x=0,p=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let g=c[v];if(g.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(g.matrixWorld),n.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(p),u++}else if(g.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(g.matrixWorld),n.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(p),d++}else if(g.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(p),a.identity(),s.copy(g.matrixWorld),s.premultiply(p),a.extractRotation(s),y.halfWidth.set(g.width*.5,0,0),y.halfHeight.set(0,g.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(g.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(p),f++}else if(g.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(p),x++}}}return{setup:l,setupView:o,state:i}}function qf(r){let t=new v1(r),e=[],i=[],n=[];function s(f){u.camera=f,e.length=0,i.length=0,n.length=0}function a(f){e.push(f)}function l(f){i.push(f)}function o(f){n.push(f)}function c(){t.setup(e)}function h(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:l,pushLightProbeGrid:o}}function x1(r){let t=new WeakMap;function e(n,s=0){let a=t.get(n),l;return a===void 0?(l=new qf(r),t.set(n,[l])):s>=a.length?(l=new qf(r),a.push(l)):l=a[s],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,M1=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],b1=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Xf=new kt,ia=new D,vh=new D;function S1(r,t,e){let i=new Dn,n=new Xt,s=new Xt,a=new ue,l=new po,o=new mo,c={},h=e.maxTextureSize,u={[Ji]:ei,[ei]:Ji,[pe]:pe},f=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:y1,fragmentShader:_1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ne;m.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Zt(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hr;let v=this.type;this.render=function(S,A,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Hu&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Hr);let E=r.getRenderTarget(),R=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),I=r.state;I.setBlending(mn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let z=v!==this.type;z&&A.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(L=>L.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,L=S.length;O<L;O++){let U=S[O],N=U.shadow;if(N===void 0){Nt("WebGLShadowMap:",U,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;n.copy(N.mapSize);let B=N.getFrameExtents();n.multiply(B),s.copy(N.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/B.x),n.x=s.x*B.x,N.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/B.y),n.y=s.y*B.y,N.mapSize.y=s.y));let q=r.state.buffers.depth.getReversed();if(N.camera._reversedDepth=q,N.map===null||z===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===er){if(U.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Pe(n.x,n.y,{format:ni,type:je,minFilter:ae,magFilter:ae,generateMipmaps:!1}),N.map.texture.name=U.name+".shadowMap",N.map.depthTexture=new ji(n.x,n.y,_i),N.map.depthTexture.name=U.name+".shadowMapDepth",N.map.depthTexture.format=Oi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Ie,N.map.depthTexture.magFilter=Ie}else U.isPointLight?(N.map=new xl(n.x),N.map.depthTexture=new co(n.x,Ui)):(N.map=new Pe(n.x,n.y),N.map.depthTexture=new ji(n.x,n.y,Ui)),N.map.depthTexture.name=U.name+".shadowMap",N.map.depthTexture.format=Oi,this.type===Hr?(N.map.depthTexture.compareFunction=q?pl:sr,N.map.depthTexture.minFilter=ae,N.map.depthTexture.magFilter=ae):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Ie,N.map.depthTexture.magFilter=Ie);N.camera.updateProjectionMatrix()}let j=N.map.isWebGLCubeRenderTarget?6:1;for(let et=0;et<j;et++){if(N.map.isWebGLCubeRenderTarget)r.setRenderTarget(N.map,et),r.clear();else{et===0&&(r.setRenderTarget(N.map),r.clear());let ct=N.getViewport(et);a.set(s.x*ct.x,s.y*ct.y,s.x*ct.z,s.y*ct.w),I.viewport(a)}if(U.isPointLight){let ct=N.camera,Vt=N.matrix,ne=U.distance||ct.far;ne!==ct.far&&(ct.far=ne,ct.updateProjectionMatrix()),ia.setFromMatrixPosition(U.matrixWorld),ct.position.copy(ia),vh.copy(ct.position),vh.add(M1[et]),ct.up.copy(b1[et]),ct.lookAt(vh),ct.updateMatrixWorld(),Vt.makeTranslation(-ia.x,-ia.y,-ia.z),Xf.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Xf,ct.coordinateSystem,ct.reversedDepth)}else N.updateMatrices(U);i=N.getFrustum(),y(A,_,N.camera,U,this.type)}N.isPointLightShadow!==!0&&this.type===er&&M(N,_),N.needsUpdate=!1}v=this.type,p.needsUpdate=!1,r.setRenderTarget(E,R,C)};function M(S,A){let _=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Pe(n.x,n.y,{format:ni,type:je})),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(A,null,_,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(A,null,_,d,x,null)}function g(S,A,_,E){let R=null,C=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)R=C;else if(R=_.isPointLight===!0?o:l,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let I=R.uuid,z=A.uuid,O=c[I];O===void 0&&(O={},c[I]=O);let L=O[z];L===void 0&&(L=R.clone(),O[z]=L,A.addEventListener("dispose",b)),R=L}if(R.visible=A.visible,R.wireframe=A.wireframe,E===er?R.side=A.shadowSide!==null?A.shadowSide:A.side:R.side=A.shadowSide!==null?A.shadowSide:u[A.side],R.alphaMap=A.alphaMap,R.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,R.map=A.map,R.clipShadows=A.clipShadows,R.clippingPlanes=A.clippingPlanes,R.clipIntersection=A.clipIntersection,R.displacementMap=A.displacementMap,R.displacementScale=A.displacementScale,R.displacementBias=A.displacementBias,R.wireframeLinewidth=A.wireframeLinewidth,R.linewidth=A.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let I=r.properties.get(R);I.light=_}return R}function y(S,A,_,E,R){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===er)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let z=t.update(S),O=S.material;if(Array.isArray(O)){let L=z.groups;for(let U=0,N=L.length;U<N;U++){let B=L[U],q=O[B.materialIndex];if(q&&q.visible){let j=g(S,q,E,R);S.onBeforeShadow(r,S,A,_,z,j,B),r.renderBufferDirect(_,null,z,j,S,B),S.onAfterShadow(r,S,A,_,z,j,B)}}}else if(O.visible){let L=g(S,O,E,R);S.onBeforeShadow(r,S,A,_,z,L,null),r.renderBufferDirect(_,null,z,L,S,null),S.onAfterShadow(r,S,A,_,z,L,null)}}let I=S.children;for(let z=0,O=I.length;z<O;z++)y(I[z],A,_,E,R)}function b(S){S.target.removeEventListener("dispose",b);for(let _ in c){let E=c[_],R=S.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function w1(r,t){function e(){let F=!1,rt=new ue,Y=null,_t=new ue(0,0,0,0);return{setMask:function(ot){Y!==ot&&!F&&(r.colorMask(ot,ot,ot,ot),Y=ot)},setLocked:function(ot){F=ot},setClear:function(ot,K,Ct,$t,ze){ze===!0&&(ot*=$t,K*=$t,Ct*=$t),rt.set(ot,K,Ct,$t),_t.equals(rt)===!1&&(r.clearColor(ot,K,Ct,$t),_t.copy(rt))},reset:function(){F=!1,Y=null,_t.set(-1,0,0,0)}}}function i(){let F=!1,rt=!1,Y=null,_t=null,ot=null;return{setReversed:function(K){if(rt!==K){let Ct=t.get("EXT_clip_control");K?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),rt=K;let $t=ot;ot=null,this.setClear($t)}},getReversed:function(){return rt},setTest:function(K){K?it(r.DEPTH_TEST):At(r.DEPTH_TEST)},setMask:function(K){Y!==K&&!F&&(r.depthMask(K),Y=K)},setFunc:function(K){if(rt&&(K=Mf[K]),_t!==K){switch(K){case $a:r.depthFunc(r.NEVER);break;case Ya:r.depthFunc(r.ALWAYS);break;case Qa:r.depthFunc(r.LESS);break;case _s:r.depthFunc(r.LEQUAL);break;case Za:r.depthFunc(r.EQUAL);break;case Ja:r.depthFunc(r.GEQUAL);break;case ja:r.depthFunc(r.GREATER);break;case Ka:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}_t=K}},setLocked:function(K){F=K},setClear:function(K){ot!==K&&(ot=K,rt&&(K=1-K),r.clearDepth(K))},reset:function(){F=!1,Y=null,_t=null,ot=null,rt=!1}}}function n(){let F=!1,rt=null,Y=null,_t=null,ot=null,K=null,Ct=null,$t=null,ze=null;return{setTest:function(ye){F||(ye?it(r.STENCIL_TEST):At(r.STENCIL_TEST))},setMask:function(ye){rt!==ye&&!F&&(r.stencilMask(ye),rt=ye)},setFunc:function(ye,Tn,ln){(Y!==ye||_t!==Tn||ot!==ln)&&(r.stencilFunc(ye,Tn,ln),Y=ye,_t=Tn,ot=ln)},setOp:function(ye,Tn,ln){(K!==ye||Ct!==Tn||$t!==ln)&&(r.stencilOp(ye,Tn,ln),K=ye,Ct=Tn,$t=ln)},setLocked:function(ye){F=ye},setClear:function(ye){ze!==ye&&(r.clearStencil(ye),ze=ye)},reset:function(){F=!1,rt=null,Y=null,_t=null,ot=null,K=null,Ct=null,$t=null,ze=null}}}let s=new e,a=new i,l=new n,o=new WeakMap,c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],x=null,p=!1,v=null,M=null,g=null,y=null,b=null,S=null,A=null,_=new ce(0,0,0),E=0,R=!1,C=null,I=null,z=null,O=null,L=null,U=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,B=0,q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(q)[1]),N=B>=1):q.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),N=B>=2);let j=null,et={},ct=r.getParameter(r.SCISSOR_BOX),Vt=r.getParameter(r.VIEWPORT),ne=new ue().fromArray(ct),Et=new ue().fromArray(Vt);function Q(F,rt,Y,_t){let ot=new Uint8Array(4),K=r.createTexture();r.bindTexture(F,K),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ct=0;Ct<Y;Ct++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(rt,0,r.RGBA,1,1,_t,0,r.RGBA,r.UNSIGNED_BYTE,ot):r.texImage2D(rt+Ct,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ot);return K}let ht={};ht[r.TEXTURE_2D]=Q(r.TEXTURE_2D,r.TEXTURE_2D,1),ht[r.TEXTURE_CUBE_MAP]=Q(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[r.TEXTURE_2D_ARRAY]=Q(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ht[r.TEXTURE_3D]=Q(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),l.setClear(0),it(r.DEPTH_TEST),a.setFunc(_s),qe(!1),Le(zc),it(r.CULL_FACE),Ce(mn);function it(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function At(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function Lt(F,rt){return f[F]!==rt?(r.bindFramebuffer(F,rt),f[F]=rt,F===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=rt),F===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=rt),!0):!1}function wt(F,rt){let Y=m,_t=!1;if(F){Y=d.get(rt),Y===void 0&&(Y=[],d.set(rt,Y));let ot=F.textures;if(Y.length!==ot.length||Y[0]!==r.COLOR_ATTACHMENT0){for(let K=0,Ct=ot.length;K<Ct;K++)Y[K]=r.COLOR_ATTACHMENT0+K;Y.length=ot.length,_t=!0}}else Y[0]!==r.BACK&&(Y[0]=r.BACK,_t=!0);_t&&r.drawBuffers(Y)}function ve(F){return x!==F?(r.useProgram(F),x=F,!0):!1}let jt={[Jn]:r.FUNC_ADD,[Wu]:r.FUNC_SUBTRACT,[qu]:r.FUNC_REVERSE_SUBTRACT};jt[Xu]=r.MIN,jt[$u]=r.MAX;let xe={[Yu]:r.ZERO,[Xr]:r.ONE,[Qu]:r.SRC_COLOR,[Xa]:r.SRC_ALPHA,[ef]:r.SRC_ALPHA_SATURATE,[Ku]:r.DST_COLOR,[Ju]:r.DST_ALPHA,[Zu]:r.ONE_MINUS_SRC_COLOR,[ys]:r.ONE_MINUS_SRC_ALPHA,[tf]:r.ONE_MINUS_DST_COLOR,[ju]:r.ONE_MINUS_DST_ALPHA,[nf]:r.CONSTANT_COLOR,[sf]:r.ONE_MINUS_CONSTANT_COLOR,[rf]:r.CONSTANT_ALPHA,[af]:r.ONE_MINUS_CONSTANT_ALPHA};function Ce(F,rt,Y,_t,ot,K,Ct,$t,ze,ye){if(F===mn){p===!0&&(At(r.BLEND),p=!1);return}if(p===!1&&(it(r.BLEND),p=!0),F!==qr){if(F!==v||ye!==R){if((M!==Jn||b!==Jn)&&(r.blendEquation(r.FUNC_ADD),M=Jn,b=Jn),ye)switch(F){case xs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Wr:r.blendFunc(r.ONE,r.ONE);break;case kc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Bc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Bt("WebGLState: Invalid blending: ",F);break}else switch(F){case xs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Wr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case kc:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bc:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",F);break}g=null,y=null,S=null,A=null,_.set(0,0,0),E=0,v=F,R=ye}return}ot=ot||rt,K=K||Y,Ct=Ct||_t,(rt!==M||ot!==b)&&(r.blendEquationSeparate(jt[rt],jt[ot]),M=rt,b=ot),(Y!==g||_t!==y||K!==S||Ct!==A)&&(r.blendFuncSeparate(xe[Y],xe[_t],xe[K],xe[Ct]),g=Y,y=_t,S=K,A=Ct),($t.equals(_)===!1||ze!==E)&&(r.blendColor($t.r,$t.g,$t.b,ze),_.copy($t),E=ze),v=F,R=!1}function se(F,rt){F.side===pe?At(r.CULL_FACE):it(r.CULL_FACE);let Y=F.side===ei;rt&&(Y=!Y),qe(Y),F.blending===xs&&F.transparent===!1?Ce(mn):Ce(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);let _t=F.stencilWrite;l.setTest(_t),_t&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),k(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?it(r.SAMPLE_ALPHA_TO_COVERAGE):At(r.SAMPLE_ALPHA_TO_COVERAGE)}function qe(F){C!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),C=F)}function Le(F){F!==Vu?(it(r.CULL_FACE),F!==I&&(F===zc?r.cullFace(r.BACK):F===Gu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):At(r.CULL_FACE),I=F}function Ai(F){F!==z&&(N&&r.lineWidth(F),z=F)}function k(F,rt,Y){F?(it(r.POLYGON_OFFSET_FILL),(O!==rt||L!==Y)&&(O=rt,L=Y,a.getReversed()&&(rt=-rt),r.polygonOffset(rt,Y))):At(r.POLYGON_OFFSET_FILL)}function Xe(F){F?it(r.SCISSOR_TEST):At(r.SCISSOR_TEST)}function re(F){F===void 0&&(F=r.TEXTURE0+U-1),j!==F&&(r.activeTexture(F),j=F)}function Ae(F,rt,Y){Y===void 0&&(j===null?Y=r.TEXTURE0+U-1:Y=j);let _t=et[Y];_t===void 0&&(_t={type:void 0,texture:void 0},et[Y]=_t),(_t.type!==F||_t.texture!==rt)&&(j!==Y&&(r.activeTexture(Y),j=Y),r.bindTexture(F,rt||ht[F]),_t.type=F,_t.texture=rt)}function ut(){let F=et[j];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function De(){try{r.compressedTexImage2D(...arguments)}catch(F){Bt("WebGLState:",F)}}function P(){try{r.compressedTexImage3D(...arguments)}catch(F){Bt("WebGLState:",F)}}function w(){try{r.texSubImage2D(...arguments)}catch(F){Bt("WebGLState:",F)}}function G(){try{r.texSubImage3D(...arguments)}catch(F){Bt("WebGLState:",F)}}function Z(){try{r.compressedTexSubImage2D(...arguments)}catch(F){Bt("WebGLState:",F)}}function tt(){try{r.compressedTexSubImage3D(...arguments)}catch(F){Bt("WebGLState:",F)}}function nt(){try{r.texStorage2D(...arguments)}catch(F){Bt("WebGLState:",F)}}function lt(){try{r.texStorage3D(...arguments)}catch(F){Bt("WebGLState:",F)}}function $(){try{r.texImage2D(...arguments)}catch(F){Bt("WebGLState:",F)}}function J(){try{r.texImage3D(...arguments)}catch(F){Bt("WebGLState:",F)}}function xt(F){return u[F]!==void 0?u[F]:r.getParameter(F)}function bt(F,rt){u[F]!==rt&&(r.pixelStorei(F,rt),u[F]=rt)}function at(F){ne.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),ne.copy(F))}function st(F){Et.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),Et.copy(F))}function Gt(F,rt){let Y=c.get(rt);Y===void 0&&(Y=new WeakMap,c.set(rt,Y));let _t=Y.get(F);_t===void 0&&(_t=r.getUniformBlockIndex(rt,F.name),Y.set(F,_t))}function Qt(F,rt){let _t=c.get(rt).get(F);o.get(rt)!==_t&&(r.uniformBlockBinding(rt,_t,F.__bindingPointIndex),o.set(rt,_t))}function he(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,et={},f={},d=new WeakMap,m=[],x=null,p=!1,v=null,M=null,g=null,y=null,b=null,S=null,A=null,_=new ce(0,0,0),E=0,R=!1,C=null,I=null,z=null,O=null,L=null,ne.set(0,0,r.canvas.width,r.canvas.height),Et.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),l.reset()}return{buffers:{color:s,depth:a,stencil:l},enable:it,disable:At,bindFramebuffer:Lt,drawBuffers:wt,useProgram:ve,setBlending:Ce,setMaterial:se,setFlipSided:qe,setCullFace:Le,setLineWidth:Ai,setPolygonOffset:k,setScissorTest:Xe,activeTexture:re,bindTexture:Ae,unbindTexture:ut,compressedTexImage2D:De,compressedTexImage3D:P,texImage2D:$,texImage3D:J,pixelStorei:bt,getParameter:xt,updateUBOMapping:Gt,uniformBlockBinding:Qt,texStorage2D:nt,texStorage3D:lt,texSubImage2D:w,texSubImage3D:G,compressedTexSubImage2D:Z,compressedTexSubImage3D:tt,scissor:at,viewport:st,reset:he}}function T1(r,t,e,i,n,s,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,w){return m?new OffscreenCanvas(P,w):Rr("canvas")}function p(P,w,G){let Z=1,tt=De(P);if((tt.width>G||tt.height>G)&&(Z=G/Math.max(tt.width,tt.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let nt=Math.floor(Z*tt.width),lt=Math.floor(Z*tt.height);f===void 0&&(f=x(nt,lt));let $=w?x(nt,lt):f;return $.width=nt,$.height=lt,$.getContext("2d").drawImage(P,0,0,nt,lt),Nt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+nt+"x"+lt+")."),$}else return"data"in P&&Nt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function v(P){return P.generateMipmaps}function M(P){r.generateMipmap(P)}function g(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(P,w,G,Z,tt,nt=!1){if(P!==null){if(r[P]!==void 0)return r[P];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let lt;Z&&(lt=t.get("EXT_texture_norm16"),lt||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=w;if(w===r.RED&&(G===r.FLOAT&&($=r.R32F),G===r.HALF_FLOAT&&($=r.R16F),G===r.UNSIGNED_BYTE&&($=r.R8),G===r.UNSIGNED_SHORT&&lt&&($=lt.R16_EXT),G===r.SHORT&&lt&&($=lt.R16_SNORM_EXT)),w===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&($=r.R8UI),G===r.UNSIGNED_SHORT&&($=r.R16UI),G===r.UNSIGNED_INT&&($=r.R32UI),G===r.BYTE&&($=r.R8I),G===r.SHORT&&($=r.R16I),G===r.INT&&($=r.R32I)),w===r.RG&&(G===r.FLOAT&&($=r.RG32F),G===r.HALF_FLOAT&&($=r.RG16F),G===r.UNSIGNED_BYTE&&($=r.RG8),G===r.UNSIGNED_SHORT&&lt&&($=lt.RG16_EXT),G===r.SHORT&&lt&&($=lt.RG16_SNORM_EXT)),w===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&($=r.RG8UI),G===r.UNSIGNED_SHORT&&($=r.RG16UI),G===r.UNSIGNED_INT&&($=r.RG32UI),G===r.BYTE&&($=r.RG8I),G===r.SHORT&&($=r.RG16I),G===r.INT&&($=r.RG32I)),w===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&($=r.RGB8UI),G===r.UNSIGNED_SHORT&&($=r.RGB16UI),G===r.UNSIGNED_INT&&($=r.RGB32UI),G===r.BYTE&&($=r.RGB8I),G===r.SHORT&&($=r.RGB16I),G===r.INT&&($=r.RGB32I)),w===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&($=r.RGBA8UI),G===r.UNSIGNED_SHORT&&($=r.RGBA16UI),G===r.UNSIGNED_INT&&($=r.RGBA32UI),G===r.BYTE&&($=r.RGBA8I),G===r.SHORT&&($=r.RGBA16I),G===r.INT&&($=r.RGBA32I)),w===r.RGB&&(G===r.UNSIGNED_SHORT&&lt&&($=lt.RGB16_EXT),G===r.SHORT&&lt&&($=lt.RGB16_SNORM_EXT),G===r.UNSIGNED_INT_5_9_9_9_REV&&($=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&($=r.R11F_G11F_B10F)),w===r.RGBA){let J=nt?Er:te.getTransfer(tt);G===r.FLOAT&&($=r.RGBA32F),G===r.HALF_FLOAT&&($=r.RGBA16F),G===r.UNSIGNED_BYTE&&($=J===de?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT&&lt&&($=lt.RGBA16_EXT),G===r.SHORT&&lt&&($=lt.RGBA16_SNORM_EXT),G===r.UNSIGNED_SHORT_4_4_4_4&&($=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&($=r.RGB5_A1)}return($===r.R16F||$===r.R32F||$===r.RG16F||$===r.RG32F||$===r.RGBA16F||$===r.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function b(P,w){let G;return P?w===null||w===Ui||w===nr?G=r.DEPTH24_STENCIL8:w===_i?G=r.DEPTH32F_STENCIL8:w===ir&&(G=r.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ui||w===nr?G=r.DEPTH_COMPONENT24:w===_i?G=r.DEPTH_COMPONENT32F:w===ir&&(G=r.DEPTH_COMPONENT16),G}function S(P,w){return v(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ie&&P.minFilter!==ae?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function A(P){let w=P.target;w.removeEventListener("dispose",A),E(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function _(P){let w=P.target;w.removeEventListener("dispose",_),C(w)}function E(P){let w=i.get(P);if(w.__webglInit===void 0)return;let G=P.source,Z=d.get(G);if(Z){let tt=Z[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&R(P),Object.keys(Z).length===0&&d.delete(G)}i.remove(P)}function R(P){let w=i.get(P);r.deleteTexture(w.__webglTexture);let G=P.source,Z=d.get(G);delete Z[w.__cacheKey],a.memory.textures--}function C(P){let w=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let tt=0;tt<w.__webglFramebuffer[Z].length;tt++)r.deleteFramebuffer(w.__webglFramebuffer[Z][tt]);else r.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)r.deleteFramebuffer(w.__webglFramebuffer[Z]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let G=P.textures;for(let Z=0,tt=G.length;Z<tt;Z++){let nt=i.get(G[Z]);nt.__webglTexture&&(r.deleteTexture(nt.__webglTexture),a.memory.textures--),i.remove(G[Z])}i.remove(P)}let I=0;function z(){I=0}function O(){return I}function L(P){I=P}function U(){let P=I;return P>=n.maxTextures&&Nt("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+n.maxTextures),I+=1,P}function N(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function B(P,w){let G=i.get(P);if(P.isVideoTexture&&Ae(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let Z=P.image;if(Z===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{At(G,P,w);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+w)}function q(P,w){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){At(G,P,w);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+w)}function j(P,w){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){At(G,P,w);return}e.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+w)}function et(P,w){let G=i.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&G.__version!==P.version){Lt(G,P,w);return}e.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+w)}let ct={[li]:r.REPEAT,[Pi]:r.CLAMP_TO_EDGE,[to]:r.MIRRORED_REPEAT},Vt={[Ie]:r.NEAREST,[cf]:r.NEAREST_MIPMAP_NEAREST,[Yr]:r.NEAREST_MIPMAP_LINEAR,[ae]:r.LINEAR,[Io]:r.LINEAR_MIPMAP_NEAREST,[ii]:r.LINEAR_MIPMAP_LINEAR},ne={[ff]:r.NEVER,[vf]:r.ALWAYS,[df]:r.LESS,[sr]:r.LEQUAL,[pf]:r.EQUAL,[pl]:r.GEQUAL,[mf]:r.GREATER,[gf]:r.NOTEQUAL};function Et(P,w){if(w.type===_i&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ae||w.magFilter===Io||w.magFilter===Yr||w.magFilter===ii||w.minFilter===ae||w.minFilter===Io||w.minFilter===Yr||w.minFilter===ii)&&Nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,ct[w.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,ct[w.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,ct[w.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,Vt[w.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,Vt[w.minFilter]),w.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,ne[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ie||w.minFilter!==Yr&&w.minFilter!==ii||w.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Q(P,w){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",A));let Z=w.source,tt=d.get(Z);tt===void 0&&(tt={},d.set(Z,tt));let nt=N(w);if(nt!==P.__cacheKey){tt[nt]===void 0&&(tt[nt]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,G=!0),tt[nt].usedTimes++;let lt=tt[P.__cacheKey];lt!==void 0&&(tt[P.__cacheKey].usedTimes--,lt.usedTimes===0&&R(w)),P.__cacheKey=nt,P.__webglTexture=tt[nt].texture}return G}function ht(P,w,G){return Math.floor(Math.floor(P/G)/w)}function it(P,w,G,Z){let nt=P.updateRanges;if(nt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,G,Z,w.data);else{nt.sort((bt,at)=>bt.start-at.start);let lt=0;for(let bt=1;bt<nt.length;bt++){let at=nt[lt],st=nt[bt],Gt=at.start+at.count,Qt=ht(st.start,w.width,4),he=ht(at.start,w.width,4);st.start<=Gt+1&&Qt===he&&ht(st.start+st.count-1,w.width,4)===Qt?at.count=Math.max(at.count,st.start+st.count-at.start):(++lt,nt[lt]=st)}nt.length=lt+1;let $=e.getParameter(r.UNPACK_ROW_LENGTH),J=e.getParameter(r.UNPACK_SKIP_PIXELS),xt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let bt=0,at=nt.length;bt<at;bt++){let st=nt[bt],Gt=Math.floor(st.start/4),Qt=Math.ceil(st.count/4),he=Gt%w.width,F=Math.floor(Gt/w.width),rt=Qt,Y=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,he),e.pixelStorei(r.UNPACK_SKIP_ROWS,F),e.texSubImage2D(r.TEXTURE_2D,0,he,F,rt,Y,G,Z,w.data)}P.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,$),e.pixelStorei(r.UNPACK_SKIP_PIXELS,J),e.pixelStorei(r.UNPACK_SKIP_ROWS,xt)}}function At(P,w,G){let Z=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Z=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Z=r.TEXTURE_3D);let tt=Q(P,w),nt=w.source;e.bindTexture(Z,P.__webglTexture,r.TEXTURE0+G);let lt=i.get(nt);if(nt.version!==lt.__version||tt===!0){if(e.activeTexture(r.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Y=te.getPrimaries(te.workingColorSpace),_t=w.colorSpace===Ke?null:te.getPrimaries(w.colorSpace),ot=w.colorSpace===Ke||Y===_t?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}e.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment);let J=p(w.image,!1,n.maxTextureSize);J=ut(w,J);let xt=s.convert(w.format,w.colorSpace),bt=s.convert(w.type),at=y(w.internalFormat,xt,bt,w.normalized,w.colorSpace,w.isVideoTexture);Et(Z,w);let st,Gt=w.mipmaps,Qt=w.isVideoTexture!==!0,he=lt.__version===void 0||tt===!0,F=nt.dataReady,rt=S(w,J);if(w.isDepthTexture)at=b(w.format===ss,w.type),he&&(Qt?e.texStorage2D(r.TEXTURE_2D,1,at,J.width,J.height):e.texImage2D(r.TEXTURE_2D,0,at,J.width,J.height,0,xt,bt,null));else if(w.isDataTexture)if(Gt.length>0){Qt&&he&&e.texStorage2D(r.TEXTURE_2D,rt,at,Gt[0].width,Gt[0].height);for(let Y=0,_t=Gt.length;Y<_t;Y++)st=Gt[Y],Qt?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,st.width,st.height,xt,bt,st.data):e.texImage2D(r.TEXTURE_2D,Y,at,st.width,st.height,0,xt,bt,st.data);w.generateMipmaps=!1}else Qt?(he&&e.texStorage2D(r.TEXTURE_2D,rt,at,J.width,J.height),F&&it(w,J,xt,bt)):e.texImage2D(r.TEXTURE_2D,0,at,J.width,J.height,0,xt,bt,J.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Qt&&he&&e.texStorage3D(r.TEXTURE_2D_ARRAY,rt,at,Gt[0].width,Gt[0].height,J.depth);for(let Y=0,_t=Gt.length;Y<_t;Y++)if(st=Gt[Y],w.format!==Mi)if(xt!==null)if(Qt){if(F)if(w.layerUpdates.size>0){let ot=ah(st.width,st.height,w.format,w.type);for(let K of w.layerUpdates){let Ct=st.data.subarray(K*ot/st.data.BYTES_PER_ELEMENT,(K+1)*ot/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,K,st.width,st.height,1,xt,Ct)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,st.width,st.height,J.depth,xt,st.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Y,at,st.width,st.height,J.depth,0,st.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?F&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,st.width,st.height,J.depth,xt,bt,st.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Y,at,st.width,st.height,J.depth,0,xt,bt,st.data)}else{Qt&&he&&e.texStorage2D(r.TEXTURE_2D,rt,at,Gt[0].width,Gt[0].height);for(let Y=0,_t=Gt.length;Y<_t;Y++)st=Gt[Y],w.format!==Mi?xt!==null?Qt?F&&e.compressedTexSubImage2D(r.TEXTURE_2D,Y,0,0,st.width,st.height,xt,st.data):e.compressedTexImage2D(r.TEXTURE_2D,Y,at,st.width,st.height,0,st.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,st.width,st.height,xt,bt,st.data):e.texImage2D(r.TEXTURE_2D,Y,at,st.width,st.height,0,xt,bt,st.data)}else if(w.isDataArrayTexture)if(Qt){if(he&&e.texStorage3D(r.TEXTURE_2D_ARRAY,rt,at,J.width,J.height,J.depth),F)if(w.layerUpdates.size>0){let Y=ah(J.width,J.height,w.format,w.type);for(let _t of w.layerUpdates){let ot=J.data.subarray(_t*Y/J.data.BYTES_PER_ELEMENT,(_t+1)*Y/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,_t,J.width,J.height,1,xt,bt,ot)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,xt,bt,J.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,at,J.width,J.height,J.depth,0,xt,bt,J.data);else if(w.isData3DTexture)Qt?(he&&e.texStorage3D(r.TEXTURE_3D,rt,at,J.width,J.height,J.depth),F&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,xt,bt,J.data)):e.texImage3D(r.TEXTURE_3D,0,at,J.width,J.height,J.depth,0,xt,bt,J.data);else if(w.isFramebufferTexture){if(he)if(Qt)e.texStorage2D(r.TEXTURE_2D,rt,at,J.width,J.height);else{let Y=J.width,_t=J.height;for(let ot=0;ot<rt;ot++)e.texImage2D(r.TEXTURE_2D,ot,at,Y,_t,0,xt,bt,null),Y>>=1,_t>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in r){let Y=r.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),J.parentNode!==Y){Y.appendChild(J),u.add(w),Y.onpaint=$t=>{let ze=$t.changedElements;for(let ye of u)ze.includes(ye.image)&&(ye.needsUpdate=!0)},Y.requestPaint();return}let _t=0,ot=r.RGBA,K=r.RGBA,Ct=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,_t,ot,K,Ct,J),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Gt.length>0){if(Qt&&he){let Y=De(Gt[0]);e.texStorage2D(r.TEXTURE_2D,rt,at,Y.width,Y.height)}for(let Y=0,_t=Gt.length;Y<_t;Y++)st=Gt[Y],Qt?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,xt,bt,st):e.texImage2D(r.TEXTURE_2D,Y,at,xt,bt,st);w.generateMipmaps=!1}else if(Qt){if(he){let Y=De(J);e.texStorage2D(r.TEXTURE_2D,rt,at,Y.width,Y.height)}F&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,xt,bt,J)}else e.texImage2D(r.TEXTURE_2D,0,at,xt,bt,J);v(w)&&M(Z),lt.__version=nt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Lt(P,w,G){if(w.image.length!==6)return;let Z=Q(P,w),tt=w.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+G);let nt=i.get(tt);if(tt.version!==nt.__version||Z===!0){e.activeTexture(r.TEXTURE0+G);let lt=te.getPrimaries(te.workingColorSpace),$=w.colorSpace===Ke?null:te.getPrimaries(w.colorSpace),J=w.colorSpace===Ke||lt===$?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let xt=w.isCompressedTexture||w.image[0].isCompressedTexture,bt=w.image[0]&&w.image[0].isDataTexture,at=[];for(let K=0;K<6;K++)!xt&&!bt?at[K]=p(w.image[K],!0,n.maxCubemapSize):at[K]=bt?w.image[K].image:w.image[K],at[K]=ut(w,at[K]);let st=at[0],Gt=s.convert(w.format,w.colorSpace),Qt=s.convert(w.type),he=y(w.internalFormat,Gt,Qt,w.normalized,w.colorSpace),F=w.isVideoTexture!==!0,rt=nt.__version===void 0||Z===!0,Y=tt.dataReady,_t=S(w,st);Et(r.TEXTURE_CUBE_MAP,w);let ot;if(xt){F&&rt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,_t,he,st.width,st.height);for(let K=0;K<6;K++){ot=at[K].mipmaps;for(let Ct=0;Ct<ot.length;Ct++){let $t=ot[Ct];w.format!==Mi?Gt!==null?F?Y&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct,0,0,$t.width,$t.height,Gt,$t.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct,he,$t.width,$t.height,0,$t.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Y&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct,0,0,$t.width,$t.height,Gt,Qt,$t.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct,he,$t.width,$t.height,0,Gt,Qt,$t.data)}}}else{if(ot=w.mipmaps,F&&rt){ot.length>0&&_t++;let K=De(at[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,_t,he,K.width,K.height)}for(let K=0;K<6;K++)if(bt){F?Y&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,at[K].width,at[K].height,Gt,Qt,at[K].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,he,at[K].width,at[K].height,0,Gt,Qt,at[K].data);for(let Ct=0;Ct<ot.length;Ct++){let ze=ot[Ct].image[K].image;F?Y&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct+1,0,0,ze.width,ze.height,Gt,Qt,ze.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct+1,he,ze.width,ze.height,0,Gt,Qt,ze.data)}}else{F?Y&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Gt,Qt,at[K]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,he,Gt,Qt,at[K]);for(let Ct=0;Ct<ot.length;Ct++){let $t=ot[Ct];F?Y&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct+1,0,0,Gt,Qt,$t.image[K]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct+1,he,Gt,Qt,$t.image[K])}}}v(w)&&M(r.TEXTURE_CUBE_MAP),nt.__version=tt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function wt(P,w,G,Z,tt,nt){let lt=s.convert(G.format,G.colorSpace),$=s.convert(G.type),J=y(G.internalFormat,lt,$,G.normalized,G.colorSpace),xt=i.get(w),bt=i.get(G);if(bt.__renderTarget=w,!xt.__hasExternalTextures){let at=Math.max(1,w.width>>nt),st=Math.max(1,w.height>>nt);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,nt,J,at,st,w.depth,0,lt,$,null):e.texImage2D(tt,nt,J,at,st,0,lt,$,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),re(w)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Z,tt,bt.__webglTexture,0,Xe(w)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Z,tt,bt.__webglTexture,nt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ve(P,w,G){if(r.bindRenderbuffer(r.RENDERBUFFER,P),w.depthBuffer){let Z=w.depthTexture,tt=Z&&Z.isDepthTexture?Z.type:null,nt=b(w.stencilBuffer,tt),lt=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;re(w)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Xe(w),nt,w.width,w.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,Xe(w),nt,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,nt,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,lt,r.RENDERBUFFER,P)}else{let Z=w.textures;for(let tt=0;tt<Z.length;tt++){let nt=Z[tt],lt=s.convert(nt.format,nt.colorSpace),$=s.convert(nt.type),J=y(nt.internalFormat,lt,$,nt.normalized,nt.colorSpace);re(w)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Xe(w),J,w.width,w.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,Xe(w),J,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,J,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function jt(P,w,G){let Z=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=i.get(w.depthTexture);if(tt.__renderTarget=w,(!tt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Z){if(tt.__webglInit===void 0&&(tt.__webglInit=!0,w.depthTexture.addEventListener("dispose",A)),tt.__webglTexture===void 0){tt.__webglTexture=r.createTexture(),e.bindTexture(r.TEXTURE_CUBE_MAP,tt.__webglTexture),Et(r.TEXTURE_CUBE_MAP,w.depthTexture);let xt=s.convert(w.depthTexture.format),bt=s.convert(w.depthTexture.type),at;w.depthTexture.format===Oi?at=r.DEPTH_COMPONENT24:w.depthTexture.format===ss&&(at=r.DEPTH24_STENCIL8);for(let st=0;st<6;st++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,at,w.width,w.height,0,xt,bt,null)}}else B(w.depthTexture,0);let nt=tt.__webglTexture,lt=Xe(w),$=Z?r.TEXTURE_CUBE_MAP_POSITIVE_X+G:r.TEXTURE_2D,J=w.depthTexture.format===ss?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===Oi)re(w)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,J,$,nt,0,lt):r.framebufferTexture2D(r.FRAMEBUFFER,J,$,nt,0);else if(w.depthTexture.format===ss)re(w)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,J,$,nt,0,lt):r.framebufferTexture2D(r.FRAMEBUFFER,J,$,nt,0);else throw new Error("Unknown depthTexture format")}function xe(P){let w=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let Z=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Z){let tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Z.removeEventListener("dispose",tt)};Z.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=Z}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let Z=0;Z<6;Z++)jt(w.__webglFramebuffer[Z],P,Z);else{let Z=P.texture.mipmaps;Z&&Z.length>0?jt(w.__webglFramebuffer[0],P,0):jt(w.__webglFramebuffer,P,0)}else if(G){w.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[Z]),w.__webglDepthbuffer[Z]===void 0)w.__webglDepthbuffer[Z]=r.createRenderbuffer(),ve(w.__webglDepthbuffer[Z],P,!1);else{let tt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,nt=w.__webglDepthbuffer[Z];r.bindRenderbuffer(r.RENDERBUFFER,nt),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,nt)}}else{let Z=P.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),ve(w.__webglDepthbuffer,P,!1);else{let tt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,nt=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,nt),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,nt)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ce(P,w,G){let Z=i.get(P);w!==void 0&&wt(Z.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&xe(P)}function se(P){let w=P.texture,G=i.get(P),Z=i.get(w);P.addEventListener("dispose",_);let tt=P.textures,nt=P.isWebGLCubeRenderTarget===!0,lt=tt.length>1;if(lt||(Z.__webglTexture===void 0&&(Z.__webglTexture=r.createTexture()),Z.__version=w.version,a.memory.textures++),nt){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let J=0;J<w.mipmaps.length;J++)G.__webglFramebuffer[$][J]=r.createFramebuffer()}else G.__webglFramebuffer[$]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<w.mipmaps.length;$++)G.__webglFramebuffer[$]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(lt)for(let $=0,J=tt.length;$<J;$++){let xt=i.get(tt[$]);xt.__webglTexture===void 0&&(xt.__webglTexture=r.createTexture(),a.memory.textures++)}if(P.samples>0&&re(P)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<tt.length;$++){let J=tt[$];G.__webglColorRenderbuffer[$]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[$]);let xt=s.convert(J.format,J.colorSpace),bt=s.convert(J.type),at=y(J.internalFormat,xt,bt,J.normalized,J.colorSpace,P.isXRRenderTarget===!0),st=Xe(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,st,at,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.RENDERBUFFER,G.__webglColorRenderbuffer[$])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),ve(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(nt){e.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture),Et(r.TEXTURE_CUBE_MAP,w);for(let $=0;$<6;$++)if(w.mipmaps&&w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)wt(G.__webglFramebuffer[$][J],P,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else wt(G.__webglFramebuffer[$],P,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);v(w)&&M(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){for(let $=0,J=tt.length;$<J;$++){let xt=tt[$],bt=i.get(xt),at=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(at=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(at,bt.__webglTexture),Et(at,xt),wt(G.__webglFramebuffer,P,xt,r.COLOR_ATTACHMENT0+$,at,0),v(xt)&&M(at)}e.unbindTexture()}else{let $=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&($=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture($,Z.__webglTexture),Et($,w),w.mipmaps&&w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)wt(G.__webglFramebuffer[J],P,w,r.COLOR_ATTACHMENT0,$,J);else wt(G.__webglFramebuffer,P,w,r.COLOR_ATTACHMENT0,$,0);v(w)&&M($),e.unbindTexture()}P.depthBuffer&&xe(P)}function qe(P){let w=P.textures;for(let G=0,Z=w.length;G<Z;G++){let tt=w[G];if(v(tt)){let nt=g(P),lt=i.get(tt).__webglTexture;e.bindTexture(nt,lt),M(nt),e.unbindTexture()}}}let Le=[],Ai=[];function k(P){if(P.samples>0){if(re(P)===!1){let w=P.textures,G=P.width,Z=P.height,tt=r.COLOR_BUFFER_BIT,nt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=i.get(P),$=w.length>1;if($)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer);let J=P.texture.mipmaps;J&&J.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),$){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,lt.__webglColorRenderbuffer[xt]);let bt=i.get(w[xt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,bt,0)}r.blitFramebuffer(0,0,G,Z,0,0,G,Z,tt,r.NEAREST),o===!0&&(Le.length=0,Ai.length=0,Le.push(r.COLOR_ATTACHMENT0+xt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Le.push(nt),Ai.push(nt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Ai)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),$)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,lt.__webglColorRenderbuffer[xt]);let bt=i.get(w[xt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,bt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&o){let w=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function Xe(P){return Math.min(n.maxSamples,P.samples)}function re(P){let w=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ae(P){let w=a.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function ut(P,w){let G=P.colorSpace,Z=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Ms&&G!==Ke&&(te.getTransfer(G)===de?(Z!==Mi||tt!==$e)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",G)),w}function De(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=z,this.getTextureUnits=O,this.setTextureUnits=L,this.setTexture2D=B,this.setTexture2DArray=q,this.setTexture3D=j,this.setTextureCube=et,this.rebindTextures=Ce,this.setupRenderTarget=se,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=k,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=re,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function A1(r,t){function e(i,n=Ke){let s,a=te.getTransfer(n);if(i===$e)return r.UNSIGNED_BYTE;if(i===Do)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Uo)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Jc)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===jc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qc)return r.BYTE;if(i===Zc)return r.SHORT;if(i===ir)return r.UNSIGNED_SHORT;if(i===Lo)return r.INT;if(i===Ui)return r.UNSIGNED_INT;if(i===_i)return r.FLOAT;if(i===je)return r.HALF_FLOAT;if(i===Kc)return r.ALPHA;if(i===th)return r.RGB;if(i===Mi)return r.RGBA;if(i===Oi)return r.DEPTH_COMPONENT;if(i===ss)return r.DEPTH_STENCIL;if(i===Un)return r.RED;if(i===No)return r.RED_INTEGER;if(i===ni)return r.RG;if(i===Fo)return r.RG_INTEGER;if(i===zo)return r.RGBA_INTEGER;if(i===Qr||i===Zr||i===Jr||i===jr)if(a===de)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Qr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Qr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ko||i===Bo||i===Oo||i===Vo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ko)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Go||i===Ho||i===Wo||i===qo||i===Xo||i===Kr||i===$o)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Go||i===Ho)return a===de?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Wo)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===qo)return s.COMPRESSED_R11_EAC;if(i===Xo)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Kr)return s.COMPRESSED_RG11_EAC;if(i===$o)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Yo||i===Qo||i===Zo||i===Jo||i===jo||i===Ko||i===tl||i===el||i===il||i===nl||i===sl||i===rl||i===al||i===ol)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Yo)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qo)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zo)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jo)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jo)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ko)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tl)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===el)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===il)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nl)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sl)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rl)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===al)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ol)return a===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ll||i===cl||i===hl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===ll)return a===de?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ul||i===fl||i===ta||i===dl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===ul)return s.COMPRESSED_RED_RGTC1_EXT;if(i===fl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ta)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===nr?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var E1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C1=`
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

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Wt({vertexShader:E1,fragmentShader:C1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new As(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends dn{constructor(t,e){super();let i=this,n=null,s=1,a=null,l="local-floor",o=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new Th,v={},M=e.getContextAttributes(),g=null,y=null,b=[],S=[],A=new Xt,_=null,E=new Ge;E.viewport=new ue;let R=new Ge;R.viewport=new ue;let C=[E,R],I=new Eo,z=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ht=b[Q];return ht===void 0&&(ht=new Ks,b[Q]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Q){let ht=b[Q];return ht===void 0&&(ht=new Ks,b[Q]=ht),ht.getGripSpace()},this.getHand=function(Q){let ht=b[Q];return ht===void 0&&(ht=new Ks,b[Q]=ht),ht.getHandSpace()};function L(Q){let ht=S.indexOf(Q.inputSource);if(ht===-1)return;let it=b[ht];it!==void 0&&(it.update(Q.inputSource,Q.frame,c||a),it.dispatchEvent({type:Q.type,data:Q.inputSource}))}function U(){n.removeEventListener("select",L),n.removeEventListener("selectstart",L),n.removeEventListener("selectend",L),n.removeEventListener("squeeze",L),n.removeEventListener("squeezestart",L),n.removeEventListener("squeezeend",L),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",N);for(let Q=0;Q<b.length;Q++){let ht=S[Q];ht!==null&&(S[Q]=null,b[Q].disconnect(ht))}z=null,O=null,p.reset();for(let Q in v)delete v[Q];t.setRenderTarget(g),d=null,f=null,u=null,n=null,y=null,Et.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){l=Q,i.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(Q){if(n=Q,n!==null){if(g=t.getRenderTarget(),n.addEventListener("select",L),n.addEventListener("selectstart",L),n.addEventListener("selectend",L),n.addEventListener("squeeze",L),n.addEventListener("squeezestart",L),n.addEventListener("squeezeend",L),n.addEventListener("end",U),n.addEventListener("inputsourceschange",N),M.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,At=null,Lt=null;M.depth&&(Lt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=M.stencil?ss:Oi,At=M.stencil?nr:Ui);let wt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(wt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Pe(f.textureWidth,f.textureHeight,{format:Mi,type:$e,depthTexture:new ji(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let it={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,e,it),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Pe(d.framebufferWidth,d.framebufferHeight,{format:Mi,type:$e,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await n.requestReferenceSpace(l),Et.setContext(n),Et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function N(Q){for(let ht=0;ht<Q.removed.length;ht++){let it=Q.removed[ht],At=S.indexOf(it);At>=0&&(S[At]=null,b[At].disconnect(it))}for(let ht=0;ht<Q.added.length;ht++){let it=Q.added[ht],At=S.indexOf(it);if(At===-1){for(let wt=0;wt<b.length;wt++)if(wt>=S.length){S.push(it),At=wt;break}else if(S[wt]===null){S[wt]=it,At=wt;break}if(At===-1)break}let Lt=b[At];Lt&&Lt.connect(it)}}let B=new D,q=new D;function j(Q,ht,it){B.setFromMatrixPosition(ht.matrixWorld),q.setFromMatrixPosition(it.matrixWorld);let At=B.distanceTo(q),Lt=ht.projectionMatrix.elements,wt=it.projectionMatrix.elements,ve=Lt[14]/(Lt[10]-1),jt=Lt[14]/(Lt[10]+1),xe=(Lt[9]+1)/Lt[5],Ce=(Lt[9]-1)/Lt[5],se=(Lt[8]-1)/Lt[0],qe=(wt[8]+1)/wt[0],Le=ve*se,Ai=ve*qe,k=At/(-se+qe),Xe=k*-se;if(ht.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Xe),Q.translateZ(k),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Lt[10]===-1)Q.projectionMatrix.copy(ht.projectionMatrix),Q.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let re=ve+k,Ae=jt+k,ut=Le-Xe,De=Ai+(At-Xe),P=xe*jt/Ae*re,w=Ce*jt/Ae*re;Q.projectionMatrix.makePerspective(ut,De,P,w,re,Ae),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function et(Q,ht){ht===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ht.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(n===null)return;let ht=Q.near,it=Q.far;p.texture!==null&&(p.depthNear>0&&(ht=p.depthNear),p.depthFar>0&&(it=p.depthFar)),I.near=R.near=E.near=ht,I.far=R.far=E.far=it,(z!==I.near||O!==I.far)&&(n.updateRenderState({depthNear:I.near,depthFar:I.far}),z=I.near,O=I.far),I.layers.mask=Q.layers.mask|6,E.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;let At=Q.parent,Lt=I.cameras;et(I,At);for(let wt=0;wt<Lt.length;wt++)et(Lt[wt],At);Lt.length===2?j(I,E,R):I.projectionMatrix.copy(E.projectionMatrix),ct(Q,I,At)};function ct(Q,ht,it){it===null?Q.matrix.copy(ht.matrixWorld):(Q.matrix.copy(it.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ht.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ht.projectionMatrix),Q.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=so*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return o},this.setFoveation=function(Q){o=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(Q){return v[Q]};let Vt=null;function ne(Q,ht){if(h=ht.getViewerPose(c||a),m=ht,h!==null){let it=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let At=!1;it.length!==I.cameras.length&&(I.cameras.length=0,At=!0);for(let jt=0;jt<it.length;jt++){let xe=it[jt],Ce=null;if(d!==null)Ce=d.getViewport(xe);else{let qe=u.getViewSubImage(f,xe);Ce=qe.viewport,jt===0&&(t.setRenderTargetTextures(y,qe.colorTexture,qe.depthStencilTexture),t.setRenderTarget(y))}let se=C[jt];se===void 0&&(se=new Ge,se.layers.enable(jt),se.viewport=new ue,C[jt]=se),se.matrix.fromArray(xe.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(xe.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),jt===0&&(I.matrix.copy(se.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),At===!0&&I.cameras.push(se)}let Lt=n.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let jt=u.getDepthInformation(it[0]);jt&&jt.isValid&&jt.texture&&p.init(jt,n.renderState)}if(Lt&&Lt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let jt=0;jt<it.length;jt++){let xe=it[jt].camera;if(xe){let Ce=v[xe];Ce||(Ce=new kr,v[xe]=Ce);let se=u.getCameraImage(xe);Ce.sourceTexture=se}}}}for(let it=0;it<b.length;it++){let At=S[it],Lt=b[it];At!==null&&Lt!==void 0&&Lt.update(At,ht,c||a)}Vt&&Vt(Q,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),m=null}let Et=new $f;Et.setAnimationLoop(ne),this.setAnimationLoop=function(Q){Vt=Q},this.dispose=function(){}}},R1=new kt,Kf=new Ht;Kf.set(-1,0,0,0,1,0,0,0,1);function P1(r,t){function e(p,v){p.matrixAutoUpdate===!0&&p.updateMatrix(),v.value.copy(p.matrix)}function i(p,v){v.color.getRGB(p.fogColor.value,nh(r)),v.isFog?(p.fogNear.value=v.near,p.fogFar.value=v.far):v.isFogExp2&&(p.fogDensity.value=v.density)}function n(p,v,M,g,y){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?s(p,v):v.isMeshLambertMaterial?(s(p,v),v.envMap&&(p.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(s(p,v),u(p,v)):v.isMeshPhongMaterial?(s(p,v),h(p,v),v.envMap&&(p.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(s(p,v),f(p,v),v.isMeshPhysicalMaterial&&d(p,v,y)):v.isMeshMatcapMaterial?(s(p,v),m(p,v)):v.isMeshDepthMaterial?s(p,v):v.isMeshDistanceMaterial?(s(p,v),x(p,v)):v.isMeshNormalMaterial?s(p,v):v.isLineBasicMaterial?(a(p,v),v.isLineDashedMaterial&&l(p,v)):v.isPointsMaterial?o(p,v,M,g):v.isSpriteMaterial?c(p,v):v.isShadowMaterial?(p.color.value.copy(v.color),p.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function s(p,v){p.opacity.value=v.opacity,v.color&&p.diffuse.value.copy(v.color),v.emissive&&p.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(p.map.value=v.map,e(v.map,p.mapTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,e(v.alphaMap,p.alphaMapTransform)),v.bumpMap&&(p.bumpMap.value=v.bumpMap,e(v.bumpMap,p.bumpMapTransform),p.bumpScale.value=v.bumpScale,v.side===ei&&(p.bumpScale.value*=-1)),v.normalMap&&(p.normalMap.value=v.normalMap,e(v.normalMap,p.normalMapTransform),p.normalScale.value.copy(v.normalScale),v.side===ei&&p.normalScale.value.negate()),v.displacementMap&&(p.displacementMap.value=v.displacementMap,e(v.displacementMap,p.displacementMapTransform),p.displacementScale.value=v.displacementScale,p.displacementBias.value=v.displacementBias),v.emissiveMap&&(p.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,p.emissiveMapTransform)),v.specularMap&&(p.specularMap.value=v.specularMap,e(v.specularMap,p.specularMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest);let M=t.get(v),g=M.envMap,y=M.envMapRotation;g&&(p.envMap.value=g,p.envMapRotation.value.setFromMatrix4(R1.makeRotationFromEuler(y)).transpose(),g.isCubeTexture&&g.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Kf),p.reflectivity.value=v.reflectivity,p.ior.value=v.ior,p.refractionRatio.value=v.refractionRatio),v.lightMap&&(p.lightMap.value=v.lightMap,p.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,p.lightMapTransform)),v.aoMap&&(p.aoMap.value=v.aoMap,p.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,p.aoMapTransform))}function a(p,v){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,v.map&&(p.map.value=v.map,e(v.map,p.mapTransform))}function l(p,v){p.dashSize.value=v.dashSize,p.totalSize.value=v.dashSize+v.gapSize,p.scale.value=v.scale}function o(p,v,M,g){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,p.size.value=v.size*M,p.scale.value=g*.5,v.map&&(p.map.value=v.map,e(v.map,p.uvTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,e(v.alphaMap,p.alphaMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest)}function c(p,v){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,p.rotation.value=v.rotation,v.map&&(p.map.value=v.map,e(v.map,p.mapTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,e(v.alphaMap,p.alphaMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest)}function h(p,v){p.specular.value.copy(v.specular),p.shininess.value=Math.max(v.shininess,1e-4)}function u(p,v){v.gradientMap&&(p.gradientMap.value=v.gradientMap)}function f(p,v){p.metalness.value=v.metalness,v.metalnessMap&&(p.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,p.metalnessMapTransform)),p.roughness.value=v.roughness,v.roughnessMap&&(p.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,p.roughnessMapTransform)),v.envMap&&(p.envMapIntensity.value=v.envMapIntensity)}function d(p,v,M){p.ior.value=v.ior,v.sheen>0&&(p.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),p.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(p.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,p.sheenColorMapTransform)),v.sheenRoughnessMap&&(p.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,p.sheenRoughnessMapTransform))),v.clearcoat>0&&(p.clearcoat.value=v.clearcoat,p.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(p.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,p.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(p.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===ei&&p.clearcoatNormalScale.value.negate())),v.dispersion>0&&(p.dispersion.value=v.dispersion),v.iridescence>0&&(p.iridescence.value=v.iridescence,p.iridescenceIOR.value=v.iridescenceIOR,p.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(p.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,p.iridescenceMapTransform)),v.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),v.transmission>0&&(p.transmission.value=v.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),v.transmissionMap&&(p.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,p.transmissionMapTransform)),p.thickness.value=v.thickness,v.thicknessMap&&(p.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=v.attenuationDistance,p.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(p.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(p.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=v.specularIntensity,p.specularColor.value.copy(v.specularColor),v.specularColorMap&&(p.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,p.specularColorMapTransform)),v.specularIntensityMap&&(p.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,v){v.matcap&&(p.matcap.value=v.matcap)}function x(p,v){let M=t.get(v).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function I1(r,t,e,i){let n={},s={},a=[],l=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function o(M,g){let y=g.program;i.uniformBlockBinding(M,y)}function c(M,g){let y=n[M.id];y===void 0&&(m(M),y=h(M),n[M.id]=y,M.addEventListener("dispose",p));let b=g.program;i.updateUBOMapping(M,b);let S=t.render.frame;s[M.id]!==S&&(f(M),s[M.id]=S)}function h(M){let g=u();M.__bindingPointIndex=g;let y=r.createBuffer(),b=M.__size,S=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,b,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,g,y),y}function u(){for(let M=0;M<l;M++)if(a.indexOf(M)===-1)return a.push(M),M;return Bt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let g=n[M.id],y=M.uniforms,b=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,g);for(let S=0,A=y.length;S<A;S++){let _=Array.isArray(y[S])?y[S]:[y[S]];for(let E=0,R=_.length;E<R;E++){let C=_[E];if(d(C,S,E,b)===!0){let I=C.__offset,z=Array.isArray(C.value)?C.value:[C.value],O=0;for(let L=0;L<z.length;L++){let U=z[L],N=x(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,r.bufferSubData(r.UNIFORM_BUFFER,I+O,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):ArrayBuffer.isView(U)?C.__data.set(new U.constructor(U.buffer,U.byteOffset,C.__data.length)):(U.toArray(C.__data,O),O+=N.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,I,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(M,g,y,b){let S=M.value,A=g+"_"+y;if(b[A]===void 0)return typeof S=="number"||typeof S=="boolean"?b[A]=S:ArrayBuffer.isView(S)?b[A]=S.slice():b[A]=S.clone(),!0;{let _=b[A];if(typeof S=="number"||typeof S=="boolean"){if(_!==S)return b[A]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(_.equals(S)===!1)return _.copy(S),!0}}return!1}function m(M){let g=M.uniforms,y=0,b=16;for(let A=0,_=g.length;A<_;A++){let E=Array.isArray(g[A])?g[A]:[g[A]];for(let R=0,C=E.length;R<C;R++){let I=E[R],z=Array.isArray(I.value)?I.value:[I.value];for(let O=0,L=z.length;O<L;O++){let U=z[O],N=x(U),B=y%b,q=B%N.boundary,j=B+q;y+=q,j!==0&&b-j<N.storage&&(y+=b-j),I.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=N.storage}}}let S=y%b;return S>0&&(y+=b-S),M.__size=y,M.__cache={},this}function x(M){let g={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(g.boundary=4,g.storage=4):M.isVector2?(g.boundary=8,g.storage=8):M.isVector3||M.isColor?(g.boundary=16,g.storage=12):M.isVector4?(g.boundary=16,g.storage=16):M.isMatrix3?(g.boundary=48,g.storage=48):M.isMatrix4?(g.boundary=64,g.storage=64):M.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(g.boundary=16,g.storage=M.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",M),g}function p(M){let g=M.target;g.removeEventListener("dispose",p);let y=a.indexOf(g.__bindingPointIndex);a.splice(y,1),r.deleteBuffer(n[g.id]),delete n[g.id],delete s[g.id]}function v(){for(let M in n)r.deleteBuffer(n[M]);a=[],n={},s={}}return{bind:o,update:c,dispose:v}}var L1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gn=null;function D1(){return gn===null&&(gn=new Kn(L1,16,16,ni,je),gn.name="DFG_LUT",gn.minFilter=ae,gn.magFilter=ae,gn.wrapS=Pi,gn.wrapT=Pi,gn.generateMipmaps=!1,gn.needsUpdate=!0),gn}var yl=class{constructor(t={}){let{canvas:e=xf(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=$e}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=d,p=new Set([zo,Fo,No]),v=new Set([$e,Ui,ir,nr,Do,Uo]),M=new Uint32Array(4),g=new Int32Array(4),y=new D,b=null,S=null,A=[],_=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,I=null;this._outputColorSpace=di;let z=0,O=0,L=null,U=-1,N=null,B=new ue,q=new ue,j=null,et=new ce(0),ct=0,Vt=e.width,ne=e.height,Et=1,Q=null,ht=null,it=new ue(0,0,Vt,ne),At=new ue(0,0,Vt,ne),Lt=!1,wt=new Dn,ve=!1,jt=!1,xe=new kt,Ce=new D,se=new ue,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Ai(){return L===null?Et:1}let k=i;function Xe(T,V){return e.getContext(T,V)}try{let T={alpha:!0,depth:n,stencil:s,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"184"}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",$t,!1),k===null){let V="webgl2";if(k=Xe(V,T),k===null)throw Xe(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw Bt("WebGLRenderer: "+T.message),T}let re,Ae,ut,De,P,w,G,Z,tt,nt,lt,$,J,xt,bt,at,st,Gt,Qt,he,F,rt,Y;function _t(){re=new Og(k),re.init(),F=new A1(k,re),Ae=new Lg(k,re,t,F),ut=new w1(k,re),Ae.reversedDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),De=new Hg(k),P=new h1,w=new T1(k,re,ut,P,Ae,F,De),G=new Bg(R),Z=new $p(k),rt=new Pg(k,Z),tt=new Vg(k,Z,De,rt),nt=new qg(k,tt,Z,rt,De),Gt=new Wg(k,Ae,w),bt=new Dg(P),lt=new c1(R,G,re,Ae,rt,bt),$=new P1(R,P),J=new f1,xt=new x1(re),st=new Rg(R,G,ut,nt,m,o),at=new S1(R,nt,Ae),Y=new I1(k,De,Ae,ut),Qt=new Ig(k,re,De),he=new Gg(k,re,De),De.programs=lt.programs,R.capabilities=Ae,R.extensions=re,R.properties=P,R.renderLists=J,R.shadowMap=at,R.state=ut,R.info=De}_t(),x!==$e&&(E=new $g(x,e.width,e.height,n,s));let ot=new Ah(R,k);this.xr=ot,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=re.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=re.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(T){T!==void 0&&(Et=T,this.setSize(Vt,ne,!1))},this.getSize=function(T){return T.set(Vt,ne)},this.setSize=function(T,V,X=!0){if(ot.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Vt=T,ne=V,e.width=Math.floor(T*Et),e.height=Math.floor(V*Et),X===!0&&(e.style.width=T+"px",e.style.height=V+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(Vt*Et,ne*Et).floor()},this.setDrawingBufferSize=function(T,V,X){Vt=T,ne=V,Et=X,e.width=Math.floor(T*X),e.height=Math.floor(V*X),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(x===$e){Bt("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){Nt("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(B)},this.getViewport=function(T){return T.copy(it)},this.setViewport=function(T,V,X,H){T.isVector4?it.set(T.x,T.y,T.z,T.w):it.set(T,V,X,H),ut.viewport(B.copy(it).multiplyScalar(Et).round())},this.getScissor=function(T){return T.copy(At)},this.setScissor=function(T,V,X,H){T.isVector4?At.set(T.x,T.y,T.z,T.w):At.set(T,V,X,H),ut.scissor(q.copy(At).multiplyScalar(Et).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(T){ut.setScissorTest(Lt=T)},this.setOpaqueSort=function(T){Q=T},this.setTransparentSort=function(T){ht=T},this.getClearColor=function(T){return T.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,X=!0){let H=0;if(T){let W=!1;if(L!==null){let mt=L.texture.format;W=p.has(mt)}if(W){let mt=L.texture.type,St=v.has(mt),pt=st.getClearColor(),Tt=st.getClearAlpha(),Pt=pt.r,Yt=pt.g,Kt=pt.b;St?(M[0]=Pt,M[1]=Yt,M[2]=Kt,M[3]=Tt,k.clearBufferuiv(k.COLOR,0,M)):(g[0]=Pt,g[1]=Yt,g[2]=Kt,g[3]=Tt,k.clearBufferiv(k.COLOR,0,g))}else H|=k.COLOR_BUFFER_BIT}V&&(H|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",$t,!1),st.dispose(),J.dispose(),xt.dispose(),P.dispose(),G.dispose(),nt.dispose(),rt.dispose(),Y.dispose(),lt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",du),ot.removeEventListener("sessionend",pu),us.stop()};function K(T){T.preventDefault(),Pr("WebGLRenderer: Context Lost."),C=!0}function Ct(){Pr("WebGLRenderer: Context Restored."),C=!1;let T=De.autoReset,V=at.enabled,X=at.autoUpdate,H=at.needsUpdate,W=at.type;_t(),De.autoReset=T,at.enabled=V,at.autoUpdate=X,at.needsUpdate=H,at.type=W}function $t(T){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ze(T){let V=T.target;V.removeEventListener("dispose",ze),ye(V)}function ye(T){Tn(T),P.remove(T)}function Tn(T){let V=P.get(T).programs;V!==void 0&&(V.forEach(function(X){lt.releaseProgram(X)}),T.isShaderMaterial&&lt.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,X,H,W,mt){V===null&&(V=qe);let St=W.isMesh&&W.matrixWorld.determinant()<0,pt=sp(T,V,X,H,W);ut.setMaterial(H,St);let Tt=X.index,Pt=1;if(H.wireframe===!0){if(Tt=tt.getWireframeAttribute(X),Tt===void 0)return;Pt=2}let Yt=X.drawRange,Kt=X.attributes.position,It=Yt.start*Pt,_e=(Yt.start+Yt.count)*Pt;mt!==null&&(It=Math.max(It,mt.start*Pt),_e=Math.min(_e,(mt.start+mt.count)*Pt)),Tt!==null?(It=Math.max(It,0),_e=Math.min(_e,Tt.count)):Kt!=null&&(It=Math.max(It,0),_e=Math.min(_e,Kt.count));let ke=_e-It;if(ke<0||ke===1/0)return;rt.setup(W,H,pt,X,Tt);let Ue,Se=Qt;if(Tt!==null&&(Ue=Z.get(Tt),Se=he,Se.setIndex(Ue)),W.isMesh)H.wireframe===!0?(ut.setLineWidth(H.wireframeLinewidth*Ai()),Se.setMode(k.LINES)):Se.setMode(k.TRIANGLES);else if(W.isLine){let ri=H.linewidth;ri===void 0&&(ri=1),ut.setLineWidth(ri*Ai()),W.isLineSegments?Se.setMode(k.LINES):W.isLineLoop?Se.setMode(k.LINE_LOOP):Se.setMode(k.LINE_STRIP)}else W.isPoints?Se.setMode(k.POINTS):W.isSprite&&Se.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Se.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let ri=W._multiDrawStarts,Mt=W._multiDrawCounts,Ei=W._multiDrawCount,le=Tt?Z.get(Tt).bytesPerElement:1,ki=P.get(H).currentProgram.getUniforms();for(let cn=0;cn<Ei;cn++)ki.setValue(k,"_gl_DrawID",cn),Se.render(ri[cn]/le,Mt[cn])}else if(W.isInstancedMesh)Se.renderInstances(It,ke,W.count);else if(X.isInstancedBufferGeometry){let ri=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Mt=Math.min(X.instanceCount,ri);Se.renderInstances(It,ke,Mt)}else Se.render(It,ke)};function ln(T,V,X){T.transparent===!0&&T.side===pe&&T.forceSinglePass===!1?(T.side=ei,T.needsUpdate=!0,wa(T,V,X),T.side=Ji,T.needsUpdate=!0,wa(T,V,X),T.side=pe):wa(T,V,X)}this.compile=function(T,V,X=null){X===null&&(X=T),S=xt.get(X),S.init(V),_.push(S),X.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),T!==X&&T.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights();let H=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let mt=W.material;if(mt)if(Array.isArray(mt))for(let St=0;St<mt.length;St++){let pt=mt[St];ln(pt,X,W),H.add(pt)}else ln(mt,X,W),H.add(mt)}),S=_.pop(),H},this.compileAsync=function(T,V,X=null){let H=this.compile(T,V,X);return new Promise(W=>{function mt(){if(H.forEach(function(St){P.get(St).currentProgram.isReady()&&H.delete(St)}),H.size===0){W(T);return}setTimeout(mt,10)}re.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let ic=null;function ip(T){ic&&ic(T)}function du(){us.stop()}function pu(){us.start()}let us=new $f;us.setAnimationLoop(ip),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(T){ic=T,ot.setAnimationLoop(T),T===null?us.stop():us.start()},ot.addEventListener("sessionstart",du),ot.addEventListener("sessionend",pu),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(T,V);let X=ot.enabled===!0&&ot.isPresenting===!0,H=E!==null&&(L===null||X)&&E.begin(R,L);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(V),V=ot.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,V,L),S=xt.get(T,_.length),S.init(V),S.state.textureUnits=w.getTextureUnits(),_.push(S),xe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),wt.setFromProjectionMatrix(xe,Zi,V.reversedDepth),jt=this.localClippingEnabled,ve=bt.init(this.clippingPlanes,jt),b=J.get(T,A.length),b.init(),A.push(b),ot.enabled===!0&&ot.isPresenting===!0){let St=R.xr.getDepthSensingMesh();St!==null&&nc(St,V,-1/0,R.sortObjects)}nc(T,V,0,R.sortObjects),b.finish(),R.sortObjects===!0&&b.sort(Q,ht),Le=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Le&&st.addToRenderList(b,T),this.info.render.frame++,ve===!0&&bt.beginShadows();let W=S.state.shadowsArray;if(at.render(W,T,V),ve===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(H&&E.hasRenderPass())===!1){let St=b.opaque,pt=b.transmissive;if(S.setupLights(),V.isArrayCamera){let Tt=V.cameras;if(pt.length>0)for(let Pt=0,Yt=Tt.length;Pt<Yt;Pt++){let Kt=Tt[Pt];gu(St,pt,T,Kt)}Le&&st.render(T);for(let Pt=0,Yt=Tt.length;Pt<Yt;Pt++){let Kt=Tt[Pt];mu(b,T,Kt,Kt.viewport)}}else pt.length>0&&gu(St,pt,T,V),Le&&st.render(T),mu(b,T,V)}L!==null&&O===0&&(w.updateMultisampleRenderTarget(L),w.updateRenderTargetMipmap(L)),H&&E.end(R),T.isScene===!0&&T.onAfterRender(R,T,V),rt.resetDefaultState(),U=-1,N=null,_.pop(),_.length>0?(S=_[_.length-1],w.setTextureUnits(S.state.textureUnits),ve===!0&&bt.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,A.pop(),A.length>0?b=A[A.length-1]:b=null,I!==null&&I.renderEnd()};function nc(T,V,X,H){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLightProbeGrid)S.pushLightProbeGrid(T);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||wt.intersectsSprite(T)){H&&se.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xe);let St=nt.update(T),pt=T.material;pt.visible&&b.push(T,St,pt,X,se.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||wt.intersectsObject(T))){let St=nt.update(T),pt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),se.copy(T.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),se.copy(St.boundingSphere.center)),se.applyMatrix4(T.matrixWorld).applyMatrix4(xe)),Array.isArray(pt)){let Tt=St.groups;for(let Pt=0,Yt=Tt.length;Pt<Yt;Pt++){let Kt=Tt[Pt],It=pt[Kt.materialIndex];It&&It.visible&&b.push(T,St,It,X,se.z,Kt)}}else pt.visible&&b.push(T,St,pt,X,se.z,null)}}let mt=T.children;for(let St=0,pt=mt.length;St<pt;St++)nc(mt[St],V,X,H)}function mu(T,V,X,H){let{opaque:W,transmissive:mt,transparent:St}=T;S.setupLightsView(X),ve===!0&&bt.setGlobalState(R.clippingPlanes,X),H&&ut.viewport(B.copy(H)),W.length>0&&Sa(W,V,X),mt.length>0&&Sa(mt,V,X),St.length>0&&Sa(St,V,X),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function gu(T,V,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let It=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new Pe(1,1,{generateMipmaps:!0,type:It?je:$e,minFilter:ii,samples:Math.max(4,Ae.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace})}let mt=S.state.transmissionRenderTarget[H.id],St=H.viewport||B;mt.setSize(St.z*R.transmissionResolutionScale,St.w*R.transmissionResolutionScale);let pt=R.getRenderTarget(),Tt=R.getActiveCubeFace(),Pt=R.getActiveMipmapLevel();R.setRenderTarget(mt),R.getClearColor(et),ct=R.getClearAlpha(),ct<1&&R.setClearColor(16777215,.5),R.clear(),Le&&st.render(X);let Yt=R.toneMapping;R.toneMapping=Di;let Kt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),ve===!0&&bt.setGlobalState(R.clippingPlanes,H),Sa(T,X,H),w.updateMultisampleRenderTarget(mt),w.updateRenderTargetMipmap(mt),re.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let _e=0,ke=V.length;_e<ke;_e++){let Ue=V[_e],{object:Se,geometry:ri,material:Mt,group:Ei}=Ue;if(Mt.side===pe&&Se.layers.test(H.layers)){let le=Mt.side;Mt.side=ei,Mt.needsUpdate=!0,vu(Se,X,H,ri,Mt,Ei),Mt.side=le,Mt.needsUpdate=!0,It=!0}}It===!0&&(w.updateMultisampleRenderTarget(mt),w.updateRenderTargetMipmap(mt))}R.setRenderTarget(pt,Tt,Pt),R.setClearColor(et,ct),Kt!==void 0&&(H.viewport=Kt),R.toneMapping=Yt}function Sa(T,V,X){let H=V.isScene===!0?V.overrideMaterial:null;for(let W=0,mt=T.length;W<mt;W++){let St=T[W],{object:pt,geometry:Tt,group:Pt}=St,Yt=St.material;Yt.allowOverride===!0&&H!==null&&(Yt=H),pt.layers.test(X.layers)&&vu(pt,V,X,Tt,Yt,Pt)}}function vu(T,V,X,H,W,mt){T.onBeforeRender(R,V,X,H,W,mt),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(R,V,X,H,T,mt),W.transparent===!0&&W.side===pe&&W.forceSinglePass===!1?(W.side=ei,W.needsUpdate=!0,R.renderBufferDirect(X,V,H,W,T,mt),W.side=Ji,W.needsUpdate=!0,R.renderBufferDirect(X,V,H,W,T,mt),W.side=pe):R.renderBufferDirect(X,V,H,W,T,mt),T.onAfterRender(R,V,X,H,W,mt)}function wa(T,V,X){V.isScene!==!0&&(V=qe);let H=P.get(T),W=S.state.lights,mt=S.state.shadowsArray,St=W.state.version,pt=lt.getParameters(T,W.state,mt,V,X,S.state.lightProbeGridArray),Tt=lt.getProgramCacheKey(pt),Pt=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,H.fog=V.fog;let Yt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=G.get(T.envMap||H.environment,Yt),H.envMapRotation=H.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,Pt===void 0&&(T.addEventListener("dispose",ze),Pt=new Map,H.programs=Pt);let Kt=Pt.get(Tt);if(Kt!==void 0){if(H.currentProgram===Kt&&H.lightsStateVersion===St)return yu(T,pt),Kt}else pt.uniforms=lt.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,X,pt),T.onBeforeCompile(pt,R),Kt=lt.acquireProgram(pt,Tt),Pt.set(Tt,Kt),H.uniforms=pt.uniforms;let It=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(It.clippingPlanes=bt.uniform),yu(T,pt),H.needsLights=ap(T),H.lightsStateVersion=St,H.needsLights&&(It.ambientLightColor.value=W.state.ambient,It.lightProbe.value=W.state.probe,It.directionalLights.value=W.state.directional,It.directionalLightShadows.value=W.state.directionalShadow,It.spotLights.value=W.state.spot,It.spotLightShadows.value=W.state.spotShadow,It.rectAreaLights.value=W.state.rectArea,It.ltc_1.value=W.state.rectAreaLTC1,It.ltc_2.value=W.state.rectAreaLTC2,It.pointLights.value=W.state.point,It.pointLightShadows.value=W.state.pointShadow,It.hemisphereLights.value=W.state.hemi,It.directionalShadowMatrix.value=W.state.directionalShadowMatrix,It.spotLightMatrix.value=W.state.spotLightMatrix,It.spotLightMap.value=W.state.spotLightMap,It.pointShadowMatrix.value=W.state.pointShadowMatrix),H.lightProbeGrid=S.state.lightProbeGridArray.length>0,H.currentProgram=Kt,H.uniformsList=null,Kt}function xu(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=ar.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function yu(T,V){let X=P.get(T);X.outputColorSpace=V.outputColorSpace,X.batching=V.batching,X.batchingColor=V.batchingColor,X.instancing=V.instancing,X.instancingColor=V.instancingColor,X.instancingMorph=V.instancingMorph,X.skinning=V.skinning,X.morphTargets=V.morphTargets,X.morphNormals=V.morphNormals,X.morphColors=V.morphColors,X.morphTargetsCount=V.morphTargetsCount,X.numClippingPlanes=V.numClippingPlanes,X.numIntersection=V.numClipIntersection,X.vertexAlphas=V.vertexAlphas,X.vertexTangents=V.vertexTangents,X.toneMapping=V.toneMapping}function np(T,V){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;y.setFromMatrixPosition(V.matrixWorld);for(let X=0,H=T.length;X<H;X++){let W=T[X];if(W.texture!==null&&W.boundingBox.containsPoint(y))return W}return null}function sp(T,V,X,H,W){V.isScene!==!0&&(V=qe),w.resetTextureUnits();let mt=V.fog,St=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?V.environment:null,pt=L===null?R.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:te.workingColorSpace,Tt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Pt=G.get(H.envMap||St,Tt),Yt=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Kt=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),It=!!X.morphAttributes.position,_e=!!X.morphAttributes.normal,ke=!!X.morphAttributes.color,Ue=Di;H.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ue=R.toneMapping);let Se=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ri=Se!==void 0?Se.length:0,Mt=P.get(H),Ei=S.state.lights;if(ve===!0&&(jt===!0||T!==N)){let Ee=T===N&&H.id===U;bt.setState(H,T,Ee)}let le=!1;H.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==Ei.state.version||Mt.outputColorSpace!==pt||W.isBatchedMesh&&Mt.batching===!1||!W.isBatchedMesh&&Mt.batching===!0||W.isBatchedMesh&&Mt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Mt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Mt.instancing===!1||!W.isInstancedMesh&&Mt.instancing===!0||W.isSkinnedMesh&&Mt.skinning===!1||!W.isSkinnedMesh&&Mt.skinning===!0||W.isInstancedMesh&&Mt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Mt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Mt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Mt.instancingMorph===!1&&W.morphTexture!==null||Mt.envMap!==Pt||H.fog===!0&&Mt.fog!==mt||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==bt.numPlanes||Mt.numIntersection!==bt.numIntersection)||Mt.vertexAlphas!==Yt||Mt.vertexTangents!==Kt||Mt.morphTargets!==It||Mt.morphNormals!==_e||Mt.morphColors!==ke||Mt.toneMapping!==Ue||Mt.morphTargetsCount!==ri||!!Mt.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(le=!0):(le=!0,Mt.__version=H.version);let ki=Mt.currentProgram;le===!0&&(ki=wa(H,V,W),I&&H.isNodeMaterial&&I.onUpdateProgram(H,ki,Mt));let cn=!1,On=!1,Fs=!1,we=ki.getUniforms(),Be=Mt.uniforms;if(ut.useProgram(ki.program)&&(cn=!0,On=!0,Fs=!0),H.id!==U&&(U=H.id,On=!0),Mt.needsLights){let Ee=np(S.state.lightProbeGridArray,W);Mt.lightProbeGrid!==Ee&&(Mt.lightProbeGrid=Ee,On=!0)}if(cn||N!==T){ut.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),we.setValue(k,"projectionMatrix",T.projectionMatrix),we.setValue(k,"viewMatrix",T.matrixWorldInverse);let Gn=we.map.cameraPosition;Gn!==void 0&&Gn.setValue(k,Ce.setFromMatrixPosition(T.matrixWorld)),Ae.logarithmicDepthBuffer&&we.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&we.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),N!==T&&(N=T,On=!0,Fs=!0)}if(Mt.needsLights&&(Ei.state.directionalShadowMap.length>0&&we.setValue(k,"directionalShadowMap",Ei.state.directionalShadowMap,w),Ei.state.spotShadowMap.length>0&&we.setValue(k,"spotShadowMap",Ei.state.spotShadowMap,w),Ei.state.pointShadowMap.length>0&&we.setValue(k,"pointShadowMap",Ei.state.pointShadowMap,w)),W.isSkinnedMesh){we.setOptional(k,W,"bindMatrix"),we.setOptional(k,W,"bindMatrixInverse");let Ee=W.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),we.setValue(k,"boneTexture",Ee.boneTexture,w))}W.isBatchedMesh&&(we.setOptional(k,W,"batchingTexture"),we.setValue(k,"batchingTexture",W._matricesTexture,w),we.setOptional(k,W,"batchingIdTexture"),we.setValue(k,"batchingIdTexture",W._indirectTexture,w),we.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&we.setValue(k,"batchingColorTexture",W._colorsTexture,w));let Vn=X.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&Gt.update(W,X,ki),(On||Mt.receiveShadow!==W.receiveShadow)&&(Mt.receiveShadow=W.receiveShadow,we.setValue(k,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&V.environment!==null&&(Be.envMapIntensity.value=V.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=D1()),On){if(we.setValue(k,"toneMappingExposure",R.toneMappingExposure),Mt.needsLights&&rp(Be,Fs),mt&&H.fog===!0&&$.refreshFogUniforms(Be,mt),$.refreshMaterialUniforms(Be,H,Et,ne,S.state.transmissionRenderTarget[T.id]),Mt.needsLights&&Mt.lightProbeGrid){let Ee=Mt.lightProbeGrid;Be.probesSH.value=Ee.texture,Be.probesMin.value.copy(Ee.boundingBox.min),Be.probesMax.value.copy(Ee.boundingBox.max),Be.probesResolution.value.copy(Ee.resolution)}ar.upload(k,xu(Mt),Be,w)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ar.upload(k,xu(Mt),Be,w),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&we.setValue(k,"center",W.center),we.setValue(k,"modelViewMatrix",W.modelViewMatrix),we.setValue(k,"normalMatrix",W.normalMatrix),we.setValue(k,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Ee=H.uniformsGroups;for(let Gn=0,zs=Ee.length;Gn<zs;Gn++){let _u=Ee[Gn];Y.update(_u,ki),Y.bind(_u,ki)}}return ki}function rp(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function ap(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,V,X){let H=P.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),P.get(T.texture).__webglTexture=V,P.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let X=P.get(T);X.__webglFramebuffer=V,X.__useDefaultFramebuffer=V===void 0};let op=k.createFramebuffer();this.setRenderTarget=function(T,V=0,X=0){L=T,z=V,O=X;let H=null,W=!1,mt=!1;if(T){let pt=P.get(T);if(pt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(k.FRAMEBUFFER,pt.__webglFramebuffer),B.copy(T.viewport),q.copy(T.scissor),j=T.scissorTest,ut.viewport(B),ut.scissor(q),ut.setScissorTest(j),U=-1;return}else if(pt.__webglFramebuffer===void 0)w.setupRenderTarget(T);else if(pt.__hasExternalTextures)w.rebindTextures(T,P.get(T.texture).__webglTexture,P.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Yt=T.depthTexture;if(pt.__boundDepthTexture!==Yt){if(Yt!==null&&P.has(Yt)&&(T.width!==Yt.image.width||T.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(T)}}let Tt=T.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(mt=!0);let Pt=P.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Pt[V])?H=Pt[V][X]:H=Pt[V],W=!0):T.samples>0&&w.useMultisampledRTT(T)===!1?H=P.get(T).__webglMultisampledFramebuffer:Array.isArray(Pt)?H=Pt[X]:H=Pt,B.copy(T.viewport),q.copy(T.scissor),j=T.scissorTest}else B.copy(it).multiplyScalar(Et).floor(),q.copy(At).multiplyScalar(Et).floor(),j=Lt;if(X!==0&&(H=op),ut.bindFramebuffer(k.FRAMEBUFFER,H)&&ut.drawBuffers(T,H),ut.viewport(B),ut.scissor(q),ut.setScissorTest(j),W){let pt=P.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+V,pt.__webglTexture,X)}else if(mt){let pt=V;for(let Tt=0;Tt<T.textures.length;Tt++){let Pt=P.get(T.textures[Tt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Tt,Pt.__webglTexture,X,pt)}}else if(T!==null&&X!==0){let pt=P.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pt.__webglTexture,X)}U=-1},this.readRenderTargetPixels=function(T,V,X,H,W,mt,St,pt=0){if(!(T&&T.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=P.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&St!==void 0&&(Tt=Tt[St]),Tt){ut.bindFramebuffer(k.FRAMEBUFFER,Tt);try{let Pt=T.textures[pt],Yt=Pt.format,Kt=Pt.type;if(T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+pt),!Ae.textureFormatReadable(Yt)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(Kt)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-H&&X>=0&&X<=T.height-W&&k.readPixels(V,X,H,W,F.convert(Yt),F.convert(Kt),mt)}finally{let Pt=L!==null?P.get(L).__webglFramebuffer:null;ut.bindFramebuffer(k.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(T,V,X,H,W,mt,St,pt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=P.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&St!==void 0&&(Tt=Tt[St]),Tt)if(V>=0&&V<=T.width-H&&X>=0&&X<=T.height-W){ut.bindFramebuffer(k.FRAMEBUFFER,Tt);let Pt=T.textures[pt],Yt=Pt.format,Kt=Pt.type;if(T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+pt),!Ae.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,It),k.bufferData(k.PIXEL_PACK_BUFFER,mt.byteLength,k.STREAM_READ),k.readPixels(V,X,H,W,F.convert(Yt),F.convert(Kt),0);let _e=L!==null?P.get(L).__webglFramebuffer:null;ut.bindFramebuffer(k.FRAMEBUFFER,_e);let ke=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await _f(k,ke,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,It),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,mt),k.deleteBuffer(It),k.deleteSync(ke),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,X=0){let H=Math.pow(2,-X),W=Math.floor(T.image.width*H),mt=Math.floor(T.image.height*H),St=V!==null?V.x:0,pt=V!==null?V.y:0;w.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,X,0,0,St,pt,W,mt),ut.unbindTexture()};let lp=k.createFramebuffer(),cp=k.createFramebuffer();this.copyTextureToTexture=function(T,V,X=null,H=null,W=0,mt=0){let St,pt,Tt,Pt,Yt,Kt,It,_e,ke,Ue=T.isCompressedTexture?T.mipmaps[mt]:T.image;if(X!==null)St=X.max.x-X.min.x,pt=X.max.y-X.min.y,Tt=X.isBox3?X.max.z-X.min.z:1,Pt=X.min.x,Yt=X.min.y,Kt=X.isBox3?X.min.z:0;else{let Be=Math.pow(2,-W);St=Math.floor(Ue.width*Be),pt=Math.floor(Ue.height*Be),T.isDataArrayTexture?Tt=Ue.depth:T.isData3DTexture?Tt=Math.floor(Ue.depth*Be):Tt=1,Pt=0,Yt=0,Kt=0}H!==null?(It=H.x,_e=H.y,ke=H.z):(It=0,_e=0,ke=0);let Se=F.convert(V.format),ri=F.convert(V.type),Mt;V.isData3DTexture?(w.setTexture3D(V,0),Mt=k.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(w.setTexture2DArray(V,0),Mt=k.TEXTURE_2D_ARRAY):(w.setTexture2D(V,0),Mt=k.TEXTURE_2D),ut.activeTexture(k.TEXTURE0),ut.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),ut.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),ut.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment);let Ei=ut.getParameter(k.UNPACK_ROW_LENGTH),le=ut.getParameter(k.UNPACK_IMAGE_HEIGHT),ki=ut.getParameter(k.UNPACK_SKIP_PIXELS),cn=ut.getParameter(k.UNPACK_SKIP_ROWS),On=ut.getParameter(k.UNPACK_SKIP_IMAGES);ut.pixelStorei(k.UNPACK_ROW_LENGTH,Ue.width),ut.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ue.height),ut.pixelStorei(k.UNPACK_SKIP_PIXELS,Pt),ut.pixelStorei(k.UNPACK_SKIP_ROWS,Yt),ut.pixelStorei(k.UNPACK_SKIP_IMAGES,Kt);let Fs=T.isDataArrayTexture||T.isData3DTexture,we=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let Be=P.get(T),Vn=P.get(V),Ee=P.get(Be.__renderTarget),Gn=P.get(Vn.__renderTarget);ut.bindFramebuffer(k.READ_FRAMEBUFFER,Ee.__webglFramebuffer),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,Gn.__webglFramebuffer);for(let zs=0;zs<Tt;zs++)Fs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,P.get(T).__webglTexture,W,Kt+zs),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,P.get(V).__webglTexture,mt,ke+zs)),k.blitFramebuffer(Pt,Yt,St,pt,It,_e,St,pt,k.DEPTH_BUFFER_BIT,k.NEAREST);ut.bindFramebuffer(k.READ_FRAMEBUFFER,null),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||P.has(T)){let Be=P.get(T),Vn=P.get(V);ut.bindFramebuffer(k.READ_FRAMEBUFFER,lp),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,cp);for(let Ee=0;Ee<Tt;Ee++)Fs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Be.__webglTexture,W,Kt+Ee):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Be.__webglTexture,W),we?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Vn.__webglTexture,mt,ke+Ee):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Vn.__webglTexture,mt),W!==0?k.blitFramebuffer(Pt,Yt,St,pt,It,_e,St,pt,k.COLOR_BUFFER_BIT,k.NEAREST):we?k.copyTexSubImage3D(Mt,mt,It,_e,ke+Ee,Pt,Yt,St,pt):k.copyTexSubImage2D(Mt,mt,It,_e,Pt,Yt,St,pt);ut.bindFramebuffer(k.READ_FRAMEBUFFER,null),ut.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else we?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Mt,mt,It,_e,ke,St,pt,Tt,Se,ri,Ue.data):V.isCompressedArrayTexture?k.compressedTexSubImage3D(Mt,mt,It,_e,ke,St,pt,Tt,Se,Ue.data):k.texSubImage3D(Mt,mt,It,_e,ke,St,pt,Tt,Se,ri,Ue):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,mt,It,_e,St,pt,Se,ri,Ue.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,mt,It,_e,Ue.width,Ue.height,Se,Ue.data):k.texSubImage2D(k.TEXTURE_2D,mt,It,_e,St,pt,Se,ri,Ue);ut.pixelStorei(k.UNPACK_ROW_LENGTH,Ei),ut.pixelStorei(k.UNPACK_IMAGE_HEIGHT,le),ut.pixelStorei(k.UNPACK_SKIP_PIXELS,ki),ut.pixelStorei(k.UNPACK_SKIP_ROWS,cn),ut.pixelStorei(k.UNPACK_SKIP_IMAGES,On),mt===0&&V.generateMipmaps&&k.generateMipmap(Mt),ut.unbindTexture()},this.initRenderTarget=function(T){P.get(T).__webglFramebuffer===void 0&&w.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?w.setTextureCube(T,0):T.isData3DTexture?w.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?w.setTexture2DArray(T,0):w.setTexture2D(T,0),ut.unbindTexture()},this.resetState=function(){z=0,O=0,L=null,ut.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var Hi=Uint8Array,lr=Uint16Array,U1=Int32Array,td=new Hi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ed=new Hi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),N1=new Hi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),id=function(r,t){for(var e=new lr(31),i=0;i<31;++i)e[i]=t+=1<<r[i-1];for(var n=new U1(e[30]),i=1;i<30;++i)for(var s=e[i];s<e[i+1];++s)n[s]=s-e[i]<<5|i;return{b:e,r:n}},nd=id(td,2),sd=nd.b,F1=nd.r;sd[28]=258,F1[258]=28;var rd=id(ed,0),z1=rd.b,aM=rd.r,Rh=new lr(32768);for(fe=0;fe<32768;++fe)Nn=(fe&43690)>>1|(fe&21845)<<1,Nn=(Nn&52428)>>2|(Nn&13107)<<2,Nn=(Nn&61680)>>4|(Nn&3855)<<4,Rh[fe]=((Nn&65280)>>8|(Nn&255)<<8)>>1;var Nn,fe,sa=(function(r,t,e){for(var i=r.length,n=0,s=new lr(t);n<i;++n)r[n]&&++s[r[n]-1];var a=new lr(t);for(n=1;n<t;++n)a[n]=a[n-1]+s[n-1]<<1;var l;if(e){l=new lr(1<<t);var o=15-t;for(n=0;n<i;++n)if(r[n])for(var c=n<<4|r[n],h=t-r[n],u=a[r[n]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)l[Rh[u]>>o]=c}else for(l=new lr(i),n=0;n<i;++n)r[n]&&(l[n]=Rh[a[r[n]-1]++]>>15-r[n]);return l}),ra=new Hi(288);for(fe=0;fe<144;++fe)ra[fe]=8;var fe;for(fe=144;fe<256;++fe)ra[fe]=9;var fe;for(fe=256;fe<280;++fe)ra[fe]=7;var fe;for(fe=280;fe<288;++fe)ra[fe]=8;var fe,ad=new Hi(32);for(fe=0;fe<32;++fe)ad[fe]=5;var fe;var k1=sa(ra,9,1);var B1=sa(ad,5,1),Eh=function(r){for(var t=r[0],e=1;e<r.length;++e)r[e]>t&&(t=r[e]);return t},Ki=function(r,t,e){var i=t/8|0;return(r[i]|r[i+1]<<8)>>(t&7)&e},Ch=function(r,t){var e=t/8|0;return(r[e]|r[e+1]<<8|r[e+2]<<16)>>(t&7)},O1=function(r){return(r+7)/8|0},V1=function(r,t,e){return(t==null||t<0)&&(t=0),(e==null||e>r.length)&&(e=r.length),new Hi(r.subarray(t,e))};var G1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],tn=function(r,t,e){var i=new Error(t||G1[r]);if(i.code=r,Error.captureStackTrace&&Error.captureStackTrace(i,tn),!e)throw i;return i},H1=function(r,t,e,i){var n=r.length,s=i?i.length:0,a=n*8,l=!e,o=t.i,c=l||o!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,m=t.d,x=t.m,p=t.n;if(!n||h&&!d)return l?new Hi(0):e.subarray(0,t.b||0);l&&(e=new Hi(n*3));var v=function(wt){var ve=e.length;if(wt>ve){var jt=new Hi(Math.max(ve*2,wt));jt.set(e),e=jt}};do{if(!d){h=Ki(r,u,1);var M=Ki(r,u+1,3);if(u+=3,M)if(M==1)d=k1,m=B1,x=9,p=5;else if(M==2){var S=Ki(r,u,31)+257,A=Ki(r,u+10,15)+4,_=S+Ki(r,u+5,31)+1;u+=14;for(var E=new Hi(_),R=new Hi(19),C=0;C<A;++C)R[N1[C]]=Ki(r,u+C*3,7);u+=A*3;for(var I=Eh(R),z=(1<<I)-1,O=sa(R,I,1),C=0;C<_;){var L=O[Ki(r,u,z)];u+=L&15;var g=L>>4;if(g<16)E[C++]=g;else{var U=0,N=0;for(g==16?(N=3+Ki(r,u,3),u+=2,U=E[C-1]):g==17?(N=3+Ki(r,u,7),u+=3):g==18&&(N=11+Ki(r,u,127),u+=7);N--;)E[C++]=U}}var B=E.subarray(0,S),q=E.subarray(S);x=Eh(B),p=Eh(q),d=sa(B,x,1),m=sa(q,p,1)}else tn(1);else{var g=O1(u)+4,y=r[g-4]|r[g-3]<<8,b=g+y;if(b>n){o&&tn(0);break}c&&v(f+y),e.set(r.subarray(g,Math.min(b,g+e.length-f)),f),t.b=f+=y,t.p=u=b*8,t.f=h;continue}if(u>a){o&&tn(0);break}}c&&v(f+131072);for(var j=(1<<x)-1,et=(1<<p)-1,ct=u;;ct=u){var U=d[Ch(r,u)&j],Vt=U>>4;if(u+=U&15,u>a){o&&tn(0);break}if(U||tn(2),Vt<256)e[f++]=Vt;else if(Vt==256){ct=u,d=null;break}else{var ne=Vt-254;if(Vt>264){var C=Vt-257,Et=td[C];ne=Ki(r,u,(1<<Et)-1)+sd[C],u+=Et}var Q=m[Ch(r,u)&et],ht=Q>>4;Q||tn(3),u+=Q&15;var q=z1[ht];if(ht>3){var Et=ed[ht];q+=Ch(r,u)&(1<<Et)-1,u+=Et}if(u>a){o&&tn(0);break}c&&v(f+131072);var it=f+ne;if(f<q){var At=s-q,Lt=Math.min(q,it);for(At+f<0&&tn(3);f<Lt;++f)e[f]=i[At+f]}for(;f<it;++f)e[f]=e[f-q]}}t.l=d,t.p=ct,t.b=f,t.f=h,d&&(h=1,t.m=x,t.d=m,t.n=p)}while(!h&&(c||f<e.length));return f!=e.length&&l?V1(e,0,f):e.subarray(0,f)};var W1=new Hi(0);var q1=function(r,t){return((r[0]&15)!=8||r[0]>>4>7||(r[0]<<8|r[1])%31)&&tn(6,"invalid zlib data"),(r[1]>>5&1)==+!t&&tn(6,"invalid zlib data: "+(r[1]&32?"need":"unexpected")+" dictionary"),(r[1]>>3&4)+2};function od(r,t){return H1(r.subarray(q1(r,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var X1=typeof TextDecoder<"u"&&new TextDecoder,$1=0;try{X1.decode(W1,{stream:!0}),$1=1}catch{}var en={url:"assets/"};async function Y1(r){let t=null;if(!en.b64){try{t=await fetch(en.url+r+".bin")}catch{t=null}t&&!t.ok&&(t=null)}if(t)return new Uint8Array(await t.arrayBuffer());let e=await(await fetch(en.url+r+".b64.json")).json();en.b64=!0;let i=atob(e.d),n=new Uint8Array(i.length);for(let s=0;s<i.length;s++)n[s]=i.charCodeAt(s);return n}async function cr(r){let t=od(await Y1(r)),e=new DataView(t.buffer,t.byteOffset).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),n={};for(let s in i){let a=i[s];n[s]=Object.assign({b:t.slice(4+e+a.o,4+e+a.o+a.n)},a)}return n}async function ld(r){return(await fetch(en.url+r+".json")).json()}function os(r){return new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("image "+r)),i.src=en.url+r})}var Ni,aa;function xn(r,t=0,e=0,i=r.width,n=r.height){return Ni||(Ni=document.createElement("canvas"),aa=Ni.getContext("2d",{willReadFrequently:!0})),(Ni.width<i||Ni.height<n)&&(Ni.width=Math.max(i,Ni.width),Ni.height=Math.max(n,Ni.height)),aa.clearRect(0,0,i,n),aa.drawImage(r,t,e,i,n,0,0,i,n),aa.getImageData(0,0,i,n).data}var cd=()=>{Ni&&(Ni.width=Ni.height=1,Ni=aa=null)};function Si(r,t,e,i,n=4,s=255){let a=new Uint8Array(t*e*n);n>i&&a.fill(s);for(let l=0;l<i;l++){let o=xn(r,0,l*e,t,e);for(let c=0,h=0;c<t*e;c++,h+=4)a[c*n+l]=o[h]}return a}function Fe(r,t,e,i={}){let n=new Kn(r,t,e,i.format??Mi,i.type??$e);return n.wrapS=n.wrapT=i.repeat?li:Pi,n.magFilter=i.nearest?Ie:ae,n.minFilter=i.nearest?Ie:i.mips===!1?ae:ii,n.generateMipmaps=!i.nearest&&i.mips!==!1,n.anisotropy=i.aniso??1,i.internal&&(n.internalFormat=i.internal),n.colorSpace=Ke,n.needsUpdate=!0,n}function wi(r,t={}){let e=new ti(r);return e.wrapS=e.wrapT=t.repeat?li:Pi,t.wrapT&&(e.wrapT=t.wrapT),t.wrapS&&(e.wrapS=t.wrapS),e.flipY=!1,e.magFilter=ae,e.minFilter=t.mips===!1?ae:ii,e.generateMipmaps=t.mips!==!1,e.anisotropy=t.aniso??1,e.colorSpace=t.srgb?di:Ke,e.needsUpdate=!0,e}function Ph(r){let{w:t,h:e,lo:i,hi:n,b:s}=r,a=t*e,l=new Uint16Array(a),o=d=>{let m=s[d]|s[d+a]<<8;return m>>1^-(m&1)},c=new Int32Array(a);for(let d=0;d<e;d++)for(let m=0;m<t;m++){let x=d*t+m;c[x]=m&&d?o(x)+c[x-t]|0:o(x)}let h=0;for(let d=0;d<e;d++){h=h+c[d*t]&65535,l[d*t]=h;let m=h;for(let x=1;x<t;x++)m=m+c[d*t+x]&65535,l[d*t+x]=m}let u=new Float32Array(a),f=(n-i)/65535;for(let d=0;d<a;d++)u[d]=i+l[d]*f;return u}var Ot=`
precision highp float; precision highp int; precision highp sampler2DShadow;
`,Oe=`
uniform vec3 uSun, uSunC, uCam; uniform vec3 uSH[9]; uniform sampler2D tEnv; uniform float uEnvM, uT, uWet; uniform vec4 uFog; // density, falloff, base y, sun glow
uniform sampler2D tGl; uniform float uGl;
uniform sampler2DShadow tSh0, tSh1; uniform mat4 uShM0, uShM1; uniform vec4 uShK; // texel0, texel1, strength, range1
float sat(float x){return clamp(x,0.,1.);} vec3 sat3(vec3 x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
vec3 irr(vec3 n){return max(uSH[0]*.282095+uSH[1]*.488603*n.y+uSH[2]*.488603*n.z+uSH[3]*.488603*n.x+uSH[4]*1.092548*n.x*n.y+uSH[5]*1.092548*n.y*n.z+uSH[6]*.315392*(3.*n.z*n.z-1.)+uSH[7]*1.092548*n.x*n.z+uSH[8]*.546274*(n.x*n.x-n.y*n.y),vec3(.002));}
vec2 dirUV(vec3 d){return vec2(atan(d.x,d.z)*.15915494,.5-asin(clamp(d.y,-1.,1.))*.31830989);}
vec3 envL(vec3 d,float lod){return pow(textureLod(tEnv,dirUV(d),lod).rgb,vec3(2.4))*uEnvM;}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 h23(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float shTap(sampler2DShadow s,vec3 c,float r,float a){vec2 o=vec2(cos(a),sin(a))*r,q=vec2(-o.y,o.x);return .25*(texture(s,vec3(c.xy+o,c.z))+texture(s,vec3(c.xy-o,c.z))+texture(s,vec3(c.xy+q*.55,c.z))+texture(s,vec3(c.xy-q*.55,c.z)));}
// near map for the rider, wide map for trees and jumps, baked beyond
float shadow(vec3 P,float baked,float a,float far){
  vec3 c=(uShM0*vec4(P,1.)).xyz;vec2 e=abs(c.xy-.5);float s=1.,k0=1.-smoothstep(.44,.5,max(e.x,e.y));if(c.z>1.||c.z<0.)k0=0.;
  if(k0>0.)s=mix(1.,shTap(tSh0,c,uShK.x*1.6,a),k0);
  vec3 d=(uShM1*vec4(P,1.)).xyz;e=abs(d.xy-.5);float k1=1.-smoothstep(.40,.5,max(e.x,e.y));if(d.z>1.||d.z<0.)k1=0.;
  s=min(s,mix(far,k1>0.?shTap(tSh1,d,uShK.y*1.35,a):1.,k1));
  return min(s,1.)*baked;}
vec3 air(vec3 c,vec3 P){vec3 v=P-uCam;float L=length(v);v/=L;float dy=v.y*L*uFog.y;float k=abs(dy)>1e-3?(1.-exp(-dy))/dy:1.;float od=uFog.x*L*k*exp(-(uCam.y-uFog.z)*uFog.y);float f=1.-exp(-od);
  vec3 a=envL(normalize(vec3(v.x,max(v.y,0.)*.6+.035,v.z)),5.);a+=uSunC*uFog.w*pow(sat(dot(v,uSun)),6.);return mix(c,a,f);}
// soft darkening right under a board, so riders sit on the snow even in the shade
uniform vec4 uCt[3];uniform vec3 uCd[3];
float contact(vec3 P){float k=1.;for(int i=0;i<3;i++){vec3 v=P-uCt[i].xyz;v-=uCd[i]*clamp(dot(v,uCd[i]),-.60,.60);float d=dot(v,v);k*=1.-uCt[i].w*(.62*exp(-d*26.)+.38*exp(-d*3.6));}return k;}
// warm pools under the lanterns and floodlights, baked from above
vec3 glow(vec3 P){if(uGl<=0.)return vec3(0.);vec2 u=(P.xz-vec2(-1024.,0.))/vec2(2048.,3072.);if(min(min(u.x,u.y),min(1.-u.x,1.-u.y))<0.)return vec3(0.);vec3 g=texture(tGl,u).rgb;return g*g*uGl;}
vec3 Fs(float f0,float vh){float p=1.-vh;p*=p*p*p*p;return vec3(f0+(1.-f0)*p);}
float ggx(float nh,float r){float a=r*r,a2=a*a,d=nh*nh*(a2-1.)+1.;return a2/(3.14159*d*d);}
float vis(float nl,float nv,float r){float k=r*r*.5;return .25/((nl*(1.-k)+k)*(nv*(1.-k)+k));}
`,hr=`
vec3 shade(vec3 P,vec3 N,vec3 V,vec3 alb,float rough,float metal,float ao,float sh,float sheen,float wrap){
  float nl=dot(N,uSun),nv=max(dot(N,V),.02);vec3 H=normalize(uSun+V);float nh=sat(dot(N,H)),vh=sat(dot(V,H));float d=sat((nl+wrap)/(1.+wrap));float l=sat(nl);
  vec3 f0=mix(vec3(.04),alb,metal),F=f0+(1.-f0)*pow(1.-vh,5.);vec3 dif=alb*(1.-metal);
  vec3 c=dif*uSunC*d*sh+uSunC*sh*l*F*ggx(nh,rough)*vis(l,nv,rough)*3.14159;
  vec3 up=irr(N)+uSunC*.16*sat(.45-N.y*.55)*vec3(.95,.97,1.)+glow(P)*.8;c+=dif*up*ao;
  vec3 R=reflect(-V,N);vec3 Fr=f0+(max(vec3(1.-rough),f0)-f0)*pow(1.-nv,5.);c+=envL(R,rough*7.)*Fr*ao*(1.-rough*.45);
  c+=sheen*alb*(uSunC*sh*.35+irr(N))*pow(1.-nv,4.)*ao;return c;}
`;var ls=513,Ps=769,cs=4,bl=-1024,Sl=0,Is=513,hd=32,Ih=-8192,Lh=-6656,ud=Dr.toHalfFloat,wl=class{constructor(t,e){this.h=Ph(t.h),this.H=Ph(t.H),this.env=e,this.extra=[],this.g=[0,0]}sample(t,e,i){let n=this.h,s=ls,a=Ps,l=cs,o=(t-bl)/l,c=(e-Sl)/l;(o<2||c<2||o>s-4||c>a-4)&&(n=this.H,s=Is,a=Is,l=hd,o=(t-Ih)/l,c=(e-Lh)/l,o=Math.min(Math.max(o,1.01),s-3.01),c=Math.min(Math.max(c,1.01),a-3.01));let h=Math.floor(o),u=Math.floor(c),f=o-h,d=c-u,m=f*f,x=m*f,p=d*d,v=p*d,M=(1-3*f+3*m-x)/6,g=(4-6*m+3*x)/6,y=(1+3*f+3*m-3*x)/6,b=x/6,S=(1-3*d+3*p-v)/6,A=(4-6*p+3*v)/6,_=(1+3*d+3*p-3*v)/6,E=v/6,R=(u-1)*s+h-1,C=n[R]*M+n[R+1]*g+n[R+2]*y+n[R+3]*b,I,z,O,L,U=(-1+2*f-m)/2,N=(-4*f+3*m)/2,B=(1+2*f-3*m)/2,q=m/2;i&&(I=n[R]*U+n[R+1]*N+n[R+2]*B+n[R+3]*q),R+=s;let j=n[R]*M+n[R+1]*g+n[R+2]*y+n[R+3]*b;i&&(z=n[R]*U+n[R+1]*N+n[R+2]*B+n[R+3]*q),R+=s;let et=n[R]*M+n[R+1]*g+n[R+2]*y+n[R+3]*b;i&&(O=n[R]*U+n[R+1]*N+n[R+2]*B+n[R+3]*q),R+=s;let ct=n[R]*M+n[R+1]*g+n[R+2]*y+n[R+3]*b;return i&&(L=n[R]*U+n[R+1]*N+n[R+2]*B+n[R+3]*q,i[0]=(I*S+z*A+O*_+L*E)/l,i[1]=(C*(-1+2*d-p)+j*(-4*d+3*p)+et*(1+2*d-3*p)+ct*p)/2/l),C*S+j*A+et*_+ct*E}slopeTex(t,e,i,n){let s=new Uint16Array(e*i*2),a=1/(12*n);for(let l=0;l<i;l++){let o=Math.max(l-1,0)*e,c=l*e,h=Math.min(l+1,i-1)*e;for(let u=0;u<e;u++){let f=Math.max(u-1,0),d=Math.min(u+1,e-1),m=(c+u)*2;s[m]=ud((t[o+d]-t[o+f]+4*(t[c+d]-t[c+f])+t[h+d]-t[h+f])*a),s[m+1]=ud((t[h+f]-t[o+f]+4*(t[h+u]-t[o+u])+t[h+d]-t[o+d])*a)}}return Fe(s,e,i,{format:ni,type:je,internal:"RG16F"})}build(t,e,i,n){let s={format:Un,type:_i,nearest:!0,internal:"R32F"},a=new Float32Array(ls*Ps*2);for(let g=0;g<ls*Ps;g++)a[g*2]=999,a[g*2+1]=-99;for(let g of this.env.courses){let y=g.x.length;for(let b=0;b<y-1;b++){let S=g.x[b],A=g.z[b],_=g.w[b],E=_+14,R=Math.sin(g.hd[b]),C=Math.cos(g.hd[b]),I=Math.floor((S-E-bl)/cs),z=Math.ceil((S+E-bl)/cs),O=Math.floor((A-E-Sl)/cs),L=Math.ceil((A+E-Sl)/cs);for(let U=Math.max(O,0);U<=Math.min(L,Ps-1);U++)for(let N=Math.max(I,0);N<=Math.min(z,ls-1);N++){let B=N*cs+bl-S,q=U*cs+Sl-A,j=B*R+q*C;if(j<-3||j>3)continue;let et=B*C-q*R,ct=(U*ls+N)*2;Math.abs(et)<E&&Math.abs(et)<Math.abs(a[ct])&&(a[ct]=et,a[ct+1]=_-Math.abs(et))}}}this.lat=a;let l=this.U={...i,tH:{value:Fe(this.h,ls,Ps,s)},tO:{value:Fe(this.H,Is,Is,s)},tL:{value:Fe(a,ls,Ps,{format:ni,type:_i,nearest:!0,internal:"RG32F"})},tGi:{value:this.slopeTex(this.h,ls,Ps,cs)},tGo:{value:this.slopeTex(this.H,Is,Is,hd)}},o=Si(t.n,1024,1536,2,4),c=xn(t.g,0,0,1024,1536),h=xn(t.f,0,0,1024,1536);for(let g=0;g<1536;g++)for(let y=0;y<1024;y++){let b=(g*1024+y)*4;o[b+2]=c[b],o[b+3]=h[b]}l.tDet={value:Fe(o,1024,1536,{aniso:n.aniso})};let u=xn(t.g,0,1536,1024,768),f=new Uint8Array(512*768*2);for(let g=0;g<768;g++)for(let y=0;y<512;y++)f[(g*512+y)*2]=u[(g*1024+y)*4],f[(g*512+y)*2+1]=u[(g*1024+y+512)*4];l.tLit={value:Fe(f,512,768,{format:ni,mips:!1})},this.litData=f,this.det=o;let d=Si(t.o,512,512,2,2);l.tLo={value:Fe(d,512,512,{format:ni,mips:!1})},l.tSn={value:e.snow},l.tRk={value:e.rock},l.tRn={value:e.rockN},l.tFa={value:e.face},l.uCrag={value:this.env.crag??1},l.uC={value:new Xt},l.tTr={value:null},l.uTr={value:new ue(0,0,1/96,0)},l.uIce={value:0},l.uKeep={value:this.env.keep??0},l.uPow={value:1},l.uSpk={value:1},l.uSnowC={value:new D(.93,.945,.965)},l.uRockC={value:new D(.62,.62,.64)};let m=this.mat=new Wt({glslVersion:oe,uniforms:l,vertexShader:Z1,fragmentShader:J1,defines:{HQ:n.hq?1:0}}),x=this.N=n.mesh||64,p=new gi,v=new Float32Array((x+1)*(x+1)*3),M=[];for(let g=0,y=0;g<=x;g++)for(let b=0;b<=x;b++,y+=3)v[y]=b,v[y+2]=g;for(let g=0;g<x;g++)for(let y=0;y<x;y++){let b=g*(x+1)+y,S=b+1,A=b+x+1,_=A+1;y+g&1?M.push(b,A,S,S,A,_):M.push(b,A,_,b,_,S)}p.setAttribute("position",new Ft(v,3)),p.setIndex(M),this.off=new mi(new Float32Array(720),4),this.off.setUsage(rs),p.setAttribute("iOff",this.off),p.instanceCount=0,this.mesh=new Zt(p,m),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.levels=Math.ceil(Math.log2(8192/this.N))+1,this.box=new pn,this.bw=33,this.bnd=new Float32Array(1089*2);for(let g=0;g<32;g++)for(let y=0;y<32;y++){let b=1e9,S=-1e9;for(let A=g*16;A<=g*16+16;A++)for(let _=y*16;_<=y*16+16;_++){let E=this.H[A*Is+_];E<b&&(b=E),E>S&&(S=E)}this.bnd[(g*33+y)*2]=b-45,this.bnd[(g*33+y)*2+1]=S+45}return this}update(t,e,i){let n=this.N,s=this.off.array,a=0;this.U.uC.value.set(t,e);for(let l=0;l<this.levels;l++){let o=1<<l,c=n*o,h=2*o*(n/2)*1,u=Math.round(t/h)*h,f=Math.round(e/h)*h,d=o/2,m=2*d*(n/2),x=Math.round(t/m)*m,p=Math.round(e/m)*m,v=2*n*d;for(let M=-2;M<2;M++)for(let g=-2;g<2;g++){let y=u+g*c,b=f+M*c;if(l&&y>=x-v&&b>=p-v&&y+c<=x+v&&b+c<=p+v)continue;let S=Math.min(Math.max(Math.floor((y-Ih)/512),0),31),A=Math.min(Math.max(Math.floor((y+c-.01-Ih)/512),0),31),_=Math.min(Math.max(Math.floor((b-Lh)/512),0),31),E=Math.min(Math.max(Math.floor((b+c-.01-Lh)/512),0),31),R=1e9,C=-1e9;for(let I=_;I<=E;I++)for(let z=S;z<=A;z++)R=Math.min(R,this.bnd[(I*33+z)*2]),C=Math.max(C,this.bnd[(I*33+z)*2+1]);this.box.min.set(y,R,b),this.box.max.set(y+c,C,b+c),!(i&&!i.intersectsBox(this.box))&&(s[a*4]=y,s[a*4+1]=b,s[a*4+2]=o,s[a*4+3]=2*n*o,a++)}}this.off.needsUpdate=!0,this.off.clearUpdateRanges(),this.off.addUpdateRange(0,a*4),this.mesh.geometry.instanceCount=a}dispose(){for(let t of["tH","tO","tL","tGi","tGo","tDet","tLit","tLo"])this.U[t].value.dispose();this.mesh.geometry.dispose(),this.mat.dispose()}},Q1=`
uniform highp sampler2D tH, tO, tL;
vec4 bw(float t){float t2=t*t,t3=t2*t;return vec4(1.-3.*t+3.*t2-t3,4.-6.*t2+3.*t3,1.+3.*t+3.*t2-3.*t3,t3)/6.;}
float bsp(highp sampler2D s,vec2 u,ivec2 m){vec2 i=floor(u),f=u-i;vec4 a=bw(f.x),b=bw(f.y);ivec2 p=ivec2(i);float r=0.;for(int j=0;j<4;j++){int y=clamp(p.y+j-1,0,m.y);r+=b[j]*(a.x*texelFetch(s,ivec2(clamp(p.x-1,0,m.x),y),0).r+a.y*texelFetch(s,ivec2(clamp(p.x,0,m.x),y),0).r+a.z*texelFetch(s,ivec2(clamp(p.x+1,0,m.x),y),0).r+a.w*texelFetch(s,ivec2(clamp(p.x+2,0,m.x),y),0).r);}return r;}
float lin(highp sampler2D s,vec2 u,ivec2 m){u=clamp(u,vec2(0.),vec2(m)-.001);ivec2 p=ivec2(u);vec2 f=u-vec2(p);return mix(mix(texelFetch(s,p,0).r,texelFetch(s,p+ivec2(1,0),0).r,f.x),mix(texelFetch(s,p+ivec2(0,1),0).r,texelFetch(s,p+ivec2(1,1),0).r,f.x),f.y);}
vec2 lin2(highp sampler2D s,vec2 u,ivec2 m){u=clamp(u,vec2(0.),vec2(m)-.001);ivec2 p=ivec2(u);vec2 f=u-vec2(p);return mix(mix(texelFetch(s,p,0).rg,texelFetch(s,p+ivec2(1,0),0).rg,f.x),mix(texelFetch(s,p+ivec2(0,1),0).rg,texelFetch(s,p+ivec2(1,1),0).rg,f.x),f.y);}
float inn(vec2 p){vec2 a=min(p-vec2(-1024.,0.),vec2(1024.,3072.)-p);return smoothstep(8.,60.,min(a.x,a.y));}
float ground(vec2 p){float k=inn(p),h=0.;if(k>0.)h=bsp(tH,(p-vec2(-1024.,0.))/4.,ivec2(512,768));if(k<1.)h=mix(bsp(tO,(p-vec2(-8192.,-6656.))/32.,ivec2(512)),h,k);return h;}
`,Z1=Ot+Q1+`
in vec4 iOff; uniform vec2 uC; uniform float uCrag;
float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float rv(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);return 1.-abs(2.*a-1.);} out vec3 vP; out vec2 vLat;
void main(){vec2 p=iOff.xy+position.xz*iOff.z;float d=max(abs(p.x-uC.x),abs(p.y-uC.y));float m=clamp((d-iOff.w*.66)/(iOff.w*.26),0.,1.);vec2 f=mod(position.xz,2.);p-=f*iOff.z*m;
  float h=ground(p);float ik=1.-inn(p);
  if(ik>0.){float e=48.;vec2 g=vec2(ground(p+vec2(e,0.))-ground(p-vec2(e,0.)),ground(p+vec2(0.,e))-ground(p-vec2(0.,e)))/(2.*e);float st=smoothstep(.35,.95,length(g));h+=ik*st*uCrag*((rv(p/260.)-.5)*95.+(rv(p.yx/112.+7.)-.5)*46.+(rv(p/51.+3.)-.5)*20.*step(iOff.z,40.));}vLat=iOff.z<5.?lin2(tL,(p-vec2(-1024.,0.))/4.,ivec2(512,768)):vec2(999.,-99.);
  float r=length(p-uC);h-=r*r/(2.*7300000.);vP=vec3(p.x,h,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}
`,J1=Ot+Oe+`
in vec3 vP; in vec2 vLat; layout(location=0) out vec4 o;
uniform sampler2D tGi,tGo,tDet,tLit,tLo,tSn,tRk,tRn,tTr,tFa; uniform vec4 uTr; uniform float uIce,uPow,uSpk; uniform vec3 uSnowC,uRockC;
uniform float uKeep;
vec2 atanh_(vec2 x){x=clamp(x,-.98,.98);return .5*log((1.+x)/(1.-x));}
vec2 dec(vec2 e){e=e*2.-1.;return sign(e)*e*e*1.5;}
// tiny mirror flakes, sized to stay about a pixel wide at any distance
float glint(vec2 p,vec3 H,float px){float s=0.;float l=log2(max(px*3.,.004)),b=floor(l),f=l-b;for(int k=0;k<2;k++){float c=exp2(b+float(k));vec2 q=p/c,i=floor(q);vec3 r=h23(mod(i,4096.)+b*17.+float(k)*17.);vec2 e=fract(q)-(.2+.6*r.xy);float a=r.z*6.2831853,t=.75*sqrt(h21(mod(i.yx,4096.)+3.7));vec3 n=normalize(vec3(cos(a)*t,1.,sin(a)*t));float g=smoothstep(.9972,.9996,dot(n,H));s+=g*exp(-dot(e,e)*20.)*(k==0?1.-f:f);}return s;}
void main(){
  vec3 V=uCam-vP;float D=length(V);V/=D;vec2 p=vP.xz;float px=D*uShK.w;vec2 a=min(p-vec2(-1024.,0.),vec2(1024.,3072.)-p);float k=smoothstep(8.,60.,min(a.x,a.y));
  vec2 uo=(p-vec2(-8192.,-6656.))/32.;vec2 S=texture(tGo,(uo+.5)/513.).rg,lit=texture(tLo,(uo+.5)/512.).rg;float so=length(S);
  float n1=vn(p/41.),n2=vn(p/13.);float rk=smoothstep(.70,1.02,so+.30*(n1-.5)+.16*(n2-.5)),fr=0.;
  if(k>0.){vec2 ui=p-vec2(-1024.,0.);vec2 Si=texture(tGi,(ui/4.+.5)/vec2(513.,769.)).rg;vec4 d=texture(tDet,(ui/2.+.5)/vec2(1024.,1536.));vec2 L=texture(tLit,(ui/4.+.5)/vec2(512.,768.)).rg;
    S=mix(S,Si-dec(d.rg),k);rk=mix(rk,d.b,k);fr=(1.-d.a)*k;lit=mix(lit,L,k);}
  vec2 Sm=S;float groom=smoothstep(-1.2,.9,vLat.y),keepS=1.-smoothstep(-7.,-1.5,vLat.y);rk*=keepS;
  // wind-worked powder in three sizes, fading out before it can shimmer
  vec4 s1=texture(tSn,p/11.3),s2=texture(tSn,mat2(.8,.6,-.6,.8)*p/2.9),s3=texture(tSn,mat2(.6,-.8,.8,.6)*p/57.);
  float f1=1.-smoothstep(60.,420.,D),f2=1.-smoothstep(10.,60.,D);
  vec2 dn=((s3.xy-.5)*.30+(s1.xy-.5)*.34*f1)*(1.-.80*groom)*uPow+(s2.zw-.5)*.30*f2*(1.-.35*groom);
  #if HQ
  dn+=(texture(tSn,p/.83).zw-.5)*.30*(1.-smoothstep(3.,15.,D));
  #endif
  float seam=0.;
  if(groom>.001&&D<160.){vec2 A=dFdx(p),B=dFdy(p);float lx=dFdx(vLat.x),ly=dFdy(vLat.x),dt=A.x*B.y-A.y*B.x;vec2 g=vec2(lx*B.y-ly*A.y,ly*A.x-lx*B.x)/(abs(dt)<1e-9?1e-9:dt);g=clamp(g,-1.5,1.5);
    float w=.105,fw=(abs(lx)+abs(ly))/w,fa=1.-smoothstep(.18,.62,fw);float wear=.35+.65*smoothstep(.25,.7,vn(p*vec2(.21,.13)+4.));
    dn+=g*cos(vLat.x/w*6.2831853)*.25*fa*wear*groom;float q=(fract(vLat.x/5.4+.5)-.5)*5.4;seam=exp(-sq(q/.09))*(1.-smoothstep(30.,110.,D));dn+=g*(-q/.09)*exp(-sq(q/.09))*.25*(1.-smoothstep(20.,90.,D))*groom;}
  // tracks pressed into the snow
  float cut=0.,pile=0.;vec2 tu=(p-uTr.xy)*uTr.z;float te=max(abs(tu.x),abs(tu.y));
  if(te<.49&&rk<.6){vec2 q=p*uTr.z;float e=uTr.w;float c=texture(tTr,q).r,x1=texture(tTr,q+vec2(e,0.)).r,x0=texture(tTr,q-vec2(e,0.)).r,y1=texture(tTr,q+vec2(0.,e)).r,y0=texture(tTr,q-vec2(0.,e)).r;float w=smoothstep(.49,.42,te);cut=sat((c-.5)*2.)*w;pile=sat((.5-c)*2.)*w;dn+=vec2(x0-x1,y0-y1)*2.6*w*(1.-smoothstep(25.,60.,D)*.6);}
  float sh=1.;{float bk=lit.r;sh=shadow(vP,bk,ign(gl_FragCoord.xy)*6.2831853,1.-fr);}
  float ao=lit.g;ao=mix(1.,ao,.85);
  vec3 Ns=normalize(vec3(-S.x-dn.x,1.,-S.y-dn.y)),Ng=normalize(vec3(-S.x,1.,-S.y));
  vec3 col=vec3(0.);
  // ---- rock: ribs, gullies and ledges run down the face, snow keeps what is flat enough
  float rm=0.;vec3 rc=vec3(0.),Nr=Ng;float stp=max(rk,smoothstep(.50,.80,length(S)))*keepS;
  if(stp>.02){vec3 w=abs(normalize(vec3(Sm.x,.5,Sm.y)));w=pow(w,vec3(4.));float wh=w.x+w.z;vec2 h2=vec2(w.x,w.z)/wh;w/=w.x+w.y+w.z;
    vec3 fx=texture(tFa,vP.zy/vec2(640.,-640.)).rgb,fz=texture(tFa,vP.xy/vec2(640.,-640.)+.31).rgb;vec3 fa=(fx*h2.x+fz*h2.y);vec2 fs=atanh_(fa.xy*2.-1.)*1.5;vec2 ux=vec2(0.,1.)*h2.x+vec2(1.,0.)*h2.y;
    vec3 fx2=texture(tFa,vP.zy/vec2(171.,-171.)+.7).rgb,fz2=texture(tFa,vP.xy/vec2(171.,-171.)+.13).rgb;vec3 fb=(fx2*h2.x+fz2*h2.y);vec2 fs2=atanh_(fb.xy*2.-1.)*1.5;float cl=1.-smoothstep(500.,2600.,D);fs+=fs2*.55*cl;float cav=mix(fa.z,fa.z*.6+fb.z*.4,cl);
    vec3 up=normalize(vec3(0.,1.,0.)-Ng*Ng.y+1e-4);vec3 sd=vec3(ux.x,0.,ux.y);Nr=normalize(Ng+(sd*fs.x+up*fs.y)*.62*stp);
    vec2 qx=vP.zy/8.3,qz=vP.xy/8.3+.37,qy=p/8.3;float nearR=1.-smoothstep(80.,420.,D);
    rc=texture(tRk,vP.zy/47.).rgb*w.x+texture(tRk,vP.xy/47.).rgb*w.z+texture(tRk,p/47.).rgb*w.y;vec3 bump=vec3(0.);
    if(nearR>0.){vec3 c1=texture(tRk,qx).rgb*w.x+texture(tRk,qz).rgb*w.z+texture(tRk,qy).rgb*w.y;rc=mix(rc,rc*c1*2.05,nearR);vec2 nx=texture(tRn,qx).rg-.5,nz=texture(tRn,qz).rg-.5,ny=texture(tRn,qy).rg-.5;bump=(vec3(0.,nx.y,nx.x)*w.x+vec3(nz.x,nz.y,0.)*w.z+vec3(ny.x,0.,ny.y)*w.y)*nearR;Nr=normalize(Nr+bump*1.5);}
    float lum=dot(rc,vec3(.4,.4,.2));rm=smoothstep(.0,.15,(.69+.12*(n1-.5)+.08*(n2-.5)-uKeep)-Nr.y+(lum-.45)*.22+(rk-.55)*.40+(cav-.5)*.42);rm*=smoothstep(.02,.35,stp);
    rc=pow(max(rc,0.),vec3(1.5))*uRockC;rc*=mix(vec3(1.),vec3(.74,.77,.86),n1*.7);rc*=.45+.95*cav;
    float nl=sat(dot(Nr,uSun)*.96+.04);vec3 H=normalize(uSun+V);float ca=ao*(.5+.6*cav);
    col=rc*(uSunC*nl*sh+(irr(Nr)+uSunC*.12*sat(.75-Nr.y)*lit.r)*ca)+uSunC*sh*sat(dot(Nr,uSun))*.03*ggx(sat(dot(Nr,H)),.6)*.5;
    Ns=normalize(Ns+(sd*fs.x+up*fs.y)*.30*stp*smoothstep(.45,.8,length(S)));ao*=mix(1.,.55+.55*cav,stp*.8);}
  // ---- snow
  if(rm<.995){vec3 alb=uSnowC;float nl=dot(Ns,uSun),ng=dot(Ng,uSun),nv=max(dot(Ns,V),.03);
    vec3 w=vec3(.10,.13,.20);vec3 d=clamp((vec3(nl)+w)/(1.+w),0.,1.);d*=smoothstep(-.12,.10,ng);
    vec3 sun=uSunC*sh*d;float fwd=pow(sat(dot(-V,uSun)),5.);
    vec3 am=irr(Ns)*ao;am+=uSunC*.10*lit.r*sat(1.02-Ns.y)*vec3(.96,.98,1.);if(D<34.)am*=contact(vP);
    vec3 s=alb*(sun+am);s*=mix(vec3(1.),vec3(.80,.88,.99),sat(cut*.75));s+=pile*.02;
    vec3 H=normalize(uSun+V);float nh=sat(dot(Ns,H)),vh=sat(dot(V,H));float sp=ggx(nh,mix(.50,.34,groom))*vis(sat(nl),nv,.5)*(.03+.97*pow(1.-vh,5.));
    s+=uSunC*sh*sat(nl)*sp*1.5;s+=uSunC*sh*fwd*pow(1.-nv,2.5)*.16;
    s+=envL(reflect(-V,Ns),4.5)*.10*pow(1.-nv,4.);
    float gl=glint(p+Ns.xz*.05,H,px)*uSpk*sat(nl*3.)*sh*(1.-smoothstep(60.,260.,D));s+=uSunC*gl*(3.5+5.*fwd);
    if(uIce>0.){vec3 q=texture(tFa,vP.xy/vec2(83.,-83.)+vP.z/140.).rgb;float ic=smoothstep(.30,.75,length(Sm)*1.05-.12+.75*(vn(p/31.+7.)-.5)+.30*(q.z-.5))*uIce*(1.-groom);float dp=sat(.35+1.2*(q.z-.5)+.6*(n2-.5));vec3 ib=mix(vec3(.62,.80,.88),vec3(.10,.36,.52),dp);vec3 In=normalize(Ng+vec3(q.x-.5,0.,q.y-.5)*.9);vec3 ig=ib*(uSunC*sat(dot(In,uSun)*.75+.25)*.80*sh+irr(In)*1.05)+uSunC*sh*ggx(sat(dot(In,H)),.22)*.03+envL(reflect(-V,In),2.)*(.03+.5*pow(1.-nv,5.));s=mix(s,ig,ic*.92);}
    if(uGl>0.&&k>0.){s+=alb*glow(vP)*(.55+.9*sat(Ns.y*1.2-.2))*k*(.8+.2*ao);}
    col=mix(s,col,rm);}
  // woods too far away to draw one by one
  float wd=smoothstep(500.,-80.,vP.y-uFog.z)*smoothstep(1.05,.6,so)*(1.-k)*smoothstep(.36,.6,vn(p/300.)+.35*(vn(p/47.)-.5));if(wd>0.){float t=smoothstep(.35,.7,vn(p/9.)*.6+vn(p/21.)*.5);col=mix(col,vec3(.030,.045,.045)*(uSunC*sat(dot(Ng,uSun))*lit.r+irr(Ng))+col*.10,wd*(.45+.5*t));}
  o=vec4(air(col,vP),1.);
}
`;function fd(r,t,e){let i={...e,tDome:{value:wi(r.sky,{mips:!1,wrapS:li})},tHz:{value:wi(r.hz,{mips:!1,wrapS:li})},uPan:{value:new Xt(t.pan[0],t.pan[1])},uAur:{value:0},uStar:{value:0},uDisc:{value:1},tHm:{value:r.hm?wi(r.hm,{mips:!1,wrapS:li}):null},uPull:{value:0}},n=new Wt({glslVersion:oe,uniforms:i,depthWrite:!1,side:ei,defines:{AUR:t.aurora?1:0},vertexShader:Ot+"out vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;gl_Position.z*=.9999999;}",fragmentShader:Ot+Oe+`
in vec3 vD; layout(location=0) out vec4 o; uniform sampler2D tDome,tHz; uniform vec2 uPan; uniform float uAur,uStar,uDisc,uPull;uniform sampler2D tHm;
vec3 un(vec3 c){return pow(c,vec3(2.4))*uEnvM;}
#if AUR
float tri(float x){return abs(fract(x)-.5);} vec2 tri2(vec2 p){return vec2(tri(p.x+tri(p.y)),tri(p.y+tri(p.x)));}
float curt(vec2 p,float t){float z=1.8,z2=2.5,r=0.;float a=p.x*.06,c=cos(a),s=sin(a);p=mat2(c,s,-s,c)*p;vec2 b=p;for(int i=0;i<4;i++){vec2 g=tri2(b*1.85)*.75;float q=t*.05;g=mat2(cos(q),sin(q),-sin(q),cos(q))*g;p-=g/z2;b*=1.3;z2*=.45;z*=.42;p*=1.21+(r-1.)*.02;r+=tri(p.x+tri(p.y))*z;p=mat2(-.95534,-.29552,.29552,-.95534)*p;}return clamp(1./pow(r*29.,1.3),0.,.55);}
vec3 aurora(vec3 d){vec3 c=vec3(0.),av=vec3(0.);float j=.6*ign(gl_FragCoord.xy);for(int i=0;i<18;i++){float f=float(i);float pt=((.8+pow(f+j,1.4)*.0045))/(d.y*1.7+.26);vec2 q=d.zx*pt*1.35;float r=curt(q,uT*.7);vec3 e=(sin(1.-vec3(2.15,-.5,1.2)+f*.075)*.5+.5)*r;av=mix(av,e,.5);c+=av*exp2(-f*.10-2.5)*smoothstep(0.,4.,f);}return c*sat(d.y*13.-.55)*3.1;}
#endif
void main(){vec3 d=normalize(vD);float el=asin(clamp(d.y,-1.,1.))*57.29578;float u=atan(d.x,d.z)*.15915494;vec2 gx=vec2(dFdx(d.x),dFdx(d.z)),gy=vec2(dFdy(d.x),dFdy(d.z));
  vec3 a=un(textureLod(tDome,vec2(u,1.-clamp(el/90.,.001,.999)),0.).rgb);
  #if AUR
  vec3 au=aurora(normalize(d+vec3(0.,.10,0.)))*uAur*smoothstep(-.01,.07,d.y);a+=au;
  #endif
  float v=(uPan.x-el)/(uPan.x-uPan.y);if(v>0.){vec3 h=un(textureLod(tHz,vec2(u,min(v,.998)),0.).rgb);float k=smoothstep(0.,.18,v);
  #if AUR
  h+=au*textureLod(tHm,vec2(u,min(v,.998)),0.).r;
  #endif
  a=mix(a,h,k);}
  float c=dot(d,uSun);a+=uSunC*uDisc*(smoothstep(.99985,.99995,c)*26.+pow(sat(c),2600.)*1.6+pow(sat(c),220.)*.16);
  if(v>.62){vec3 f=envL(normalize(vec3(d.x,.035,d.z)),5.);a=mix(a,f,smoothstep(.62,.80,v));}
  o=vec4(a+(ign(gl_FragCoord.xy)-.5)*.006*a,1.);}`}),s=new Zt(new Or(1,3),n);return s.frustumCulled=!1,s.renderOrder=50,s.matrixAutoUpdate=!1,s}var j1="out vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",K1="precision highp float;in vec2 v;layout(location=0) out vec4 o;",Tl=class{constructor(t){this.r=t,this.cam=new Li(-1,1,1,-1,0,1),this.q=new Zt(new As(2,2)),this.q.frustumCulled=!1,this.s=new yi,this.s.add(this.q);let e=(i,n)=>new Wt({glslVersion:oe,vertexShader:j1,fragmentShader:K1+i,uniforms:n,depthTest:!1,depthWrite:!1});this.down=e(`uniform sampler2D t;uniform vec2 px;uniform float k;vec3 s(vec2 d){vec3 c=min(texture(t,v+d*px).rgb,vec3(60.));return c;}
void main(){vec3 a=s(vec2(-1,-1)),b=s(vec2(1,-1)),c=s(vec2(-1,1)),d=s(vec2(1,1)),e=s(vec2(0));vec3 f=s(vec2(-2,0)),g=s(vec2(2,0)),h=s(vec2(0,-2)),i=s(vec2(0,2));vec3 q=(a+b+c+d)*.125+e*.2+(f+g+h+i)*.075;
if(k>0.){float l=max(q.r,max(q.g,q.b));float w=max(l-k,0.)/(max(l,.001));q*=w*w*(1./(1.+l*.02));}o=vec4(q,1.);}`,{t:{value:null},px:{value:new Xt},k:{value:0}}),this.up=e("uniform sampler2D t,b;uniform vec2 px;uniform float w;void main(){vec3 c=texture(t,v).rgb*4.;c+=(texture(t,v+vec2(px.x,0)).rgb+texture(t,v-vec2(px.x,0)).rgb+texture(t,v+vec2(0,px.y)).rgb+texture(t,v-vec2(0,px.y)).rgb)*2.;c+=texture(t,v+px).rgb+texture(t,v-px).rgb+texture(t,v+vec2(px.x,-px.y)).rgb+texture(t,v+vec2(-px.x,px.y)).rgb;o=vec4(texture(b,v).rgb+c/16.*w,1.);}",{t:{value:null},b:{value:null},px:{value:new Xt},w:{value:1}}),this.lum=e("uniform sampler2D t,b;uniform float k;void main(){float s=0.,w=0.;for(int y=0;y<6;y++)for(int x=0;x<8;x++){vec2 u=(vec2(x,y)+.5)/vec2(8.,6.);float m=mix(1.6,.7,abs(u.y-.42)*1.6);float l=dot(texture(t,u).rgb,vec3(.2126,.7152,.0722));s+=log(clamp(l,.004,12.))*m;w+=m;}float e=exp(s/w);o=vec4(mix(texture(b,vec2(.5)).r,e,k));}",{t:{value:null},b:{value:null},k:{value:1}}),this.fin=e(`uniform sampler2D t,b,uE;uniform vec3 uKey;uniform vec2 px;uniform vec4 uG;uniform float uThr;uniform vec3 uTint,uLift;uniform vec3 uSp;uniform float uSpd,uFade,uT,uSharp,uVig,uWhite;
// filmic curve that keeps snow bright without washing it out
vec3 film(vec3 x){x=max(x,0.);const float A=.22,B=.30,C=.10,D=.20,E=.01,F=.30;vec3 y=((x*(A*x+C*B)+D*E)/(x*(A*x+B)+D*F))-E/F;float w=uWhite;float z=((w*(A*w+C*B)+D*E)/(w*(A*w+B)+D*F))-E/F;return y/z;}
float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 u=v;vec3 c;
 if(uSpd>.01){vec2 d=(u-uSp.xy);float r=length(d*vec2(1.3,1.));float a=smoothstep(.22,.95,r)*uSpd*.055;c=vec3(0.);float j=hh(gl_FragCoord.xy);for(int i=0;i<5;i++)c+=texture(t,u-d*a*((float(i)+j)/5.)).rgb;c/=5.;}
 else c=texture(t,u).rgb;
 if(uSharp>0.){vec3 n=(texture(t,u+vec2(px.x,0)).rgb+texture(t,u-vec2(px.x,0)).rgb+texture(t,u+vec2(0,px.y)).rgb+texture(t,u-vec2(0,px.y)).rgb)*.25;vec3 q=c-n;float m=max(c.g,.05);c+=clamp(q*uSharp,-m*.35,m*.35);}
 c=max(c,0.);c=mix(c,texture(b,u).rgb/uThr,uG.y);float ev=clamp(uKey.x/max(texture(uE,vec2(.5)).r,1e-3),uKey.y,uKey.z);c*=uG.x*ev*uTint;
 float vg=1.-uVig*pow(length((u-.5)*vec2(1.15,1.))*1.25,3.);c*=vg;
 c=film(c*2.);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,uG.z);c=mix(c,c*c*(3.-2.*c),uG.w);c=c+uLift*(1.-c)*(1.-c);
 c=mix(c,vec3(1.),0.);c=pow(clamp(c,0.,1.),vec3(1./2.2));c=mix(vec3(.93,.96,1.),c,uFade);o=vec4(c+(hh(gl_FragCoord.xy+fract(uT))-.5)/190.,1.);}`,{t:{value:null},b:{value:null},px:{value:new Xt},uG:{value:new ue(1,.5,1.1,.2)},uTint:{value:new D(1,1,1)},uLift:{value:new D},uSp:{value:new D(.5,.5,0)},uSpd:{value:0},uFade:{value:1},uT:{value:0},uSharp:{value:.35},uVig:{value:.32},uWhite:{value:7},uE:{value:null},uThr:{value:5},uKey:{value:new D(.5,.55,1.6)}}),this.lv=5}size(t,e,i,n=je){if(this.ex||(this.ex=[0,1].map(()=>new Pe(1,1,{type:n,depthBuffer:!1,generateMipmaps:!1,minFilter:Ie,magFilter:Ie})),this.cut=!0),this.w===t&&this.h===e&&this.ms===i)return;this.w=t,this.h=e,this.ms=i,this.free();let s={type:n,depthBuffer:!1,generateMipmaps:!1,minFilter:ae,magFilter:ae};this.main=new Pe(t,e,{...s,depthBuffer:!0,samples:i}),this.dn=[],this.u=[];let a=t,l=e;for(let o=0;o<this.lv;o++)a=Math.max(a>>1,2),l=Math.max(l>>1,2),this.dn.push(new Pe(a,l,s)),o<this.lv-1&&this.u.push(new Pe(a,l,s))}free(){this.main?.dispose(),this.dn?.forEach(t=>t.dispose()),this.u?.forEach(t=>t.dispose())}pass(t,e){this.q.material=t,this.r.setRenderTarget(e),this.r.render(this.s,this.cam)}finish(t=null,e=.016){let i=this.down.uniforms,n=this.up.uniforms,s=this.main;this.dn.forEach((l,o)=>{i.t.value=s.texture,i.px.value.set(1/s.width,1/s.height),i.k.value=0,this.pass(this.down,l),s=l}),i.t.value=this.dn[0].texture,i.px.value.set(1/this.dn[0].width,1/this.dn[0].height);for(let l=this.lv-2;l>=0;l--)n.t.value=s.texture,n.b.value=this.dn[l].texture,n.px.value.set(1/s.width,1/s.height),n.w.value=1.05,this.pass(this.up,this.u[l]),s=this.u[l];{let l=this.lum.uniforms;l.t.value=this.dn[this.lv-1].texture,l.b.value=this.ex[0].texture,l.k.value=this.cut?1:1-Math.exp(-e*1.6),this.cut=!1,this.pass(this.lum,this.ex[1]),this.ex.reverse(),this.fin.uniforms.uE.value=this.ex[0].texture}let a=this.fin.uniforms;a.t.value=this.main.texture,a.b.value=s.texture,a.uThr.value=this.lv,a.px.value.set(1/this.w,1/this.h),this.pass(this.fin,t)}};te.enabled=!1;var tx=new kt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),ex={low:{px:105e4,ms:0,aniso:2,sh:1024,hq:!1,bloom:4,tree:.62,spray:.5},mid:{px:17e5,ms:2,aniso:4,sh:1536,hq:!1,bloom:5,tree:.8,spray:.75},high:{px:26e5,ms:4,aniso:8,sh:2048,hq:!0,bloom:5,tree:1,spray:1},ultra:{px:42e5,ms:4,aniso:8,sh:2048,hq:!0,bloom:5,tree:1.25,spray:1}},Al=class{constructor(t,e={}){let i=this.r=new yl({canvas:t,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!e.keep});i.autoClear=!1,i.outputColorSpace=Ms,i.toneMapping=Di,i.info.autoReset=!1,i.setPixelRatio(1),this.canvas=t,this.scene=new yi,this.casters=new yi,this.over=new yi,this.cam=new Ge(58,4/3,.15,6e4),this.post=new Tl(i),this.time=0,this.setQuality(e.quality||"high");let n=Fe(new Uint8Array([255,255,255,255]),1,1,{mips:!1}),s=a=>({value:a});this.U={uSun:s(new D(0,1,0)),uSunC:s(new D(1,1,1)),uCam:s(new D),uSH:s(Array.from({length:9},()=>new D)),tEnv:s(n),uEnvM:s(1),uT:s(0),uWet:s(0),uFog:s(new ue(2e-5,.001,0,0)),tSh0:s(null),tSh1:s(null),uShM0:s(new kt),uShM1:s(new kt),uShK:s(new ue),tGl:s(n),uGl:s(0),uCt:s([0,1,2].map(()=>new ue(0,-1e5,0,0))),uCd:s([0,1,2].map(()=>new D(1,0,0)))},this.white=n,this.fr=new Dn,this.pm=new kt,this.sc=[0,1].map(()=>new Li(-1,1,1,-1,0,1)),this.updaters=[],this.bg=new ce(0,0,0)}setQuality(t){this.qn=t,this.q=ex[t],this.sh&&this.sh.forEach(e=>e.dispose()),this.sh=null}shadows(){if(!this.sh){this.sh=[0,1].map(()=>{let t=this.q.sh,e=new ji(t,t,Ui);return e.format=Oi,e.compareFunction=sr,e.minFilter=e.magFilter=ae,new Pe(t,t,{depthTexture:e,format:Un,type:$e,generateMipmaps:!1})}),this.U.tSh0.value=this.sh[0].depthTexture,this.U.tSh1.value=this.sh[1].depthTexture,this.r.setClearColor(16777215,1);for(let t of this.sh)this.r.setRenderTarget(t),this.r.clear(!0,!0,!1)}}async shared(){if(this.tex)return this.tex;let[t,e,i,n]=await Promise.all(["snow","rock","rock_n","face"].map(a=>os("tex/"+a+".webp"))),s=this.q.aniso;return this.tex={snow:Fe(Si(t,1024,1024,4,4),1024,1024,{repeat:!0,aniso:s}),rock:wi(e,{repeat:!0,aniso:s}),rockN:Fe(Si(i,1024,1024,2,2),1024,1024,{repeat:!0,aniso:s,format:ni}),face:Fe(Si(n,1024,1024,3,4),1024,1024,{repeat:!0,aniso:s})},this.tex}async mountain(t,e={}){let i="m/"+t,[n,s,a,l,o,c,h,u,f,d]=await Promise.all([cr(i),ld(i),...["n","g","f","o","sky","hz","env"].map(M=>os(`${i}_${M}.webp`)),e.night?os(`${i}_hm.webp`):null,this.shared()]);this.drop(),Object.assign(s,e);let m=this.U;m.uSun.value.fromArray(s.sun).normalize(),m.uSunC.value.fromArray(s.sunC);{let M=m.uSunC.value,g=M.x*.2126+M.y*.7152+M.z*.0722,y=s.sunWhite??.45;M.lerp(new D(g,g,g),y)}if(m.uSunC.value.multiplyScalar(s.sunK??1),m.uSH.value.forEach((M,g)=>M.fromArray(s.sh[g]).multiplyScalar(s.skyK??1)),s.skyAdd){let M=new D().fromArray(s.skyAdd);m.uSH.value[0].addScaledVector(M,1.77),m.uSH.value[1].addScaledVector(M,1.02)}m.uEnvM.value=s.M,m.tEnv.value=this.envTex=wi(f,{wrapS:li});let x=s.fog||[1/14e3,.0011,0];m.uFog.value.set(x[0],x[1],s.floor,x[2]),this.env=s,this.pack=n,this.ground=new wl(n,s).build({n:a,g:l,f:o,o:c},this.tex,m,this.q);{let M=this.ground.U;s.ice&&(M.uIce.value=s.ice),s.rockC&&M.uRockC.value.fromArray(s.rockC),s.snowC&&M.uSnowC.value.fromArray(s.snowC)}if(this.scene.add(this.ground.mesh),this.sky=fd({sky:h,hz:u,hm:d},s,m),s.aurora){let M=this.sky.material.uniforms;M.uAur.value=1,M.uDisc.value=.25}s.disc!=null&&(this.sky.material.uniforms.uDisc.value=s.disc),this.scene.add(this.sky),cd();let p=s.grade||{},v=this.post.fin.uniforms;return v.uG.value.set(p.exp??1,p.bloom??.1,p.sat??1.12,p.con??.25),v.uTint.value.fromArray(p.tint||[1,1,1]),v.uLift.value.fromArray(p.lift||[0,0,0]),v.uWhite.value=p.white??7,v.uKey.value.set(p.key??.42,p.lo??.5,p.hi??1.5),this.post.cut=!0,s}drop(){this.ground&&(this.scene.remove(this.ground.mesh,this.sky),this.ground.dispose(),this.sky.material.uniforms.tDome.value.dispose(),this.sky.material.uniforms.tHz.value.dispose(),this.sky.material.uniforms.tHm.value?.dispose(),this.sky.material.dispose(),this.envTex.dispose(),this.ground=null)}resize(t,e,i){let n=Math.round(t*i),s=Math.round(e*i),a=Math.min(1,Math.sqrt(this.q.px*(this.scale??1)/(n*s)));n=Math.max(320,Math.round(n*a)),s=Math.max(240,Math.round(s*a)),this.r.setSize(n,s,!1),this.post.lv=this.q.bloom,this.post.size(n,s,this.q.ms),this.w=n,this.h=s,this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}shadowPass(t,e){this.shadows();let i=this.r,n=this.U.uSun.value,s=[this.nearR??7,this.wideR??75];i.setClearColor(16777215,1);for(let a=0;a<2;a++){let l=this.sc[a],o=s[a],c=this.q.sh,h=a?e:t;l.left=-o,l.right=o,l.top=o,l.bottom=-o,l.near=1,l.far=a?900:260;let u=a?480:160;l.matrixWorldAutoUpdate=!0,l.position.set(h.x+n.x*u,h.y+n.y*u,h.z+n.z*u),l.up.set(0,1,0),Math.abs(n.y)>.98&&l.up.set(0,0,1),l.lookAt(h.x,h.y,h.z),l.updateMatrixWorld(!0);let f=l.matrixWorldInverse,d=2*o/c;f.copy(l.matrixWorld).invert(),f.elements[12]=Math.round(f.elements[12]/d)*d,f.elements[13]=Math.round(f.elements[13]/d)*d,l.matrixWorld.copy(f).invert(),l.matrixWorldAutoUpdate=!1,l.updateProjectionMatrix(),(a?this.U.uShM1:this.U.uShM0).value.multiplyMatrices(tx,l.projectionMatrix).multiply(f),this.casters.children.forEach(m=>{m.visible=(m.userData.sh??3)>>a&1&&m.userData.on!==!1}),i.setRenderTarget(this.sh[a]),i.clear(!0,!0,!1),i.render(this.casters,l)}this.U.uShK.value.set(1/this.q.sh,1/this.q.sh,1,0)}render(t,e,i){let n=this.cam,s=this.r;this.time+=t;let a=this.U;a.uT.value=this.time,n.updateMatrixWorld(),a.uCam.value.setFromMatrixPosition(n.matrixWorld),this.pm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this.fr.setFromProjectionMatrix(this.pm),s.info.reset();for(let l of this.updaters)l(t,this);this.shadowPass(e,i||e),a.uShK.value.w=2*Math.tan(n.fov*Math.PI/360)/this.h,this.ground.update(a.uCam.value.x,a.uCam.value.z,this.fr),s.setRenderTarget(this.post.main),s.setClearColor(0,1),s.clear(!0,!0,!1),s.render(this.scene,n),this.post.fin.uniforms.uT.value=this.time,this.post.finish(null,t),this.mirror&&this.inset()}inset(){let t=this.mirror,e=this.r,[i,n,s,a]=t.rect,l=Math.max(8,Math.round(s*this.w)),o=Math.max(8,Math.round(a*this.h));(!this.mrt||this.mrt.width!==l||this.mrt.height!==o)&&(this.mrt?.dispose(),this.mrt=new Pe(l,o,{type:je,depthBuffer:!0,samples:this.q.ms?2:0,generateMipmaps:!1}),t.t=0);let c=t.cam,h=this.post,u=h.fin.uniforms;if(!(t.t++&1)){c.aspect=l/o,c.updateProjectionMatrix(),c.updateMatrixWorld();let v=this.U.uCam.value.clone(),M=this.U.uShK.value.w;this.U.uCam.value.copy(c.position),this.U.uShK.value.w=2*Math.tan(c.fov*Math.PI/360)/o,t.before?.(),this.fr.setFromProjectionMatrix(this.pm.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),this.ground.update(c.position.x,c.position.z,this.fr),e.setRenderTarget(this.mrt),e.setClearColor(0,1),e.clear(!0,!0,!1),e.render(this.scene,c),t.after?.(),this.U.uCam.value.copy(v),this.U.uShK.value.w=M}let f=u.b.value,d=u.uSpd.value,m=u.uVig.value;this.black||=Fe(new Uint8Array([0,0,0,255]),1,1,{mips:!1}),u.t.value=this.mrt.texture,u.b.value=this.black,u.uSpd.value=0,u.uVig.value=0,u.px.value.set(1/l,1/o),e.setRenderTarget(null);let x=Math.round(i*this.w),p=Math.round((1-n-a)*this.h);e.setViewport(x,p,l,o),e.setScissor(x,p,l,o),e.setScissorTest(!0),h.q.material=h.fin,e.render(h.s,h.cam),e.setScissorTest(!1),e.setViewport(0,0,this.w,this.h),e.setScissor(0,0,this.w,this.h),u.b.value=f,u.uSpd.value=d,u.uVig.value=m,u.px.value.set(1/this.w,1/this.h)}};var dd={timber:{fog:[6666666666666667e-20,.0011,.1],grade:{sat:1.15,con:.3,key:.37},menu:{s:860,y:1.5,ly:1.2,fov:50},forest:{}},goldspire:{tilt:.3,fog:[.00015384615384615385,.0042,.5],sunWhite:.12,disc:0,grade:{sat:1.16,con:.32,key:.3,bloom:.13,tint:[1.04,.99,.97]},menu:{s:330,y:1.5,ly:1.3,fov:52},forest:{frost:.1}},glacier:{fog:[4545454545454545e-20,.0011,.06],ice:1,rockC:[.8,1.06,1.22],sunC:[2.3,2.24,2.04],sunWhite:0,skyK:.92,grade:{sat:1.24,con:.34,key:.375},menu:{s:806,y:1.6,ly:1.15,fov:50,az:.1},trees:!1},kumo:{fog:[.0002777777777777778,9e-4,.22],sunWhite:.3,grade:{sat:1.12,con:.22,key:.36,bloom:.13,tint:[1.02,.99,1.03]},menu:{s:640,y:1.5,ly:1.2,fov:50,az:.7},forest:{frost:.7},snowfall:1},aurora:{tilt:1.45,skyAdd:[0,.032,.014],fog:[41666666666666665e-21,.0012,0],sunWhite:0,grade:{sat:1.15,con:.42,key:.092,lo:.5,hi:1.25,bloom:.18,white:6,lift:[0,.004,.014]},forest:{needle:[.7,.8,.95]},menu:{s:262,y:1.1,ly:1.75,fov:62,az:.12},night:1}};var pd=`
uniform vec3 uNeedle; uniform float uFrost;
vec3 leaf(vec3 a,vec3 N,vec3 V,float ao,float sh,vec3 P){a=pow(a,vec3(2.2));float sn=smoothstep(.30,.62,a.g);a=mix(a*uNeedle,vec3(.90,.925,.96),sn);a=mix(a,vec3(.80,.85,.92),uFrost*(1.-sn)*.5);
  float nl=dot(N,uSun),nv=sat(dot(N,V)),bk=sat(dot(-V,uSun));float d=mix(sat((nl+.40)/1.40),sat((nl+.22)/1.22),sn);
  vec3 c=a*(uSunC*d*sh+irr(N)*ao*1.05+uSunC*.09*sat(.8-N.y)*ao*mix(sh,1.,.4));
  c+=(1.-sn)*a*vec3(1.5,1.7,.7)*uSunC*sh*bk*bk*.40*ao;c+=sn*uSunC*sh*bk*bk*bk*(1.-nv)*.20*ao;return c;}
`,md="in vec4 iA,iB;",El=class{async load(t,e){let[i,n,s,a,l,o,c]=await Promise.all([cr(`tex/${t}s`),...[`${t}c_a`,`${t}c_b`,`${t}_a`,`${t}_b`,`${t}_n`,"bark"].map(m=>os(`tex/${m}.webp`))]);this.p=i,this.cardA=wi(n,{aniso:e.aniso}),this.cardB=Fe(Si(s,1024,1024,4,4),1024,1024,{aniso:2});let h=a.width,u=a.height,f=xn(a,0,0,h,u).slice(),d=xn(l,0,0,h,u);for(let m=0;m<h*u;m++)f[m*4+3]=d[m*4];return this.impA=Fe(new Uint8Array(f.buffer),h,u,{aniso:2}),this.impN=Fe(Si(o,h/2,u/2,3,4),h/2,u/2,{}),this.bark=wi(c,{repeat:!0}),this.geo=[0,1,2,3].map(m=>{let x=i["c"+m],p=x.stride,v=x.nv,M=new bs(new Int16Array(0),1),g=new DataView(x.b.buffer,x.b.byteOffset,x.b.byteLength),y=new Float32Array(v*3),b=new Float32Array(v*2),S=new Float32Array(v*4);for(let U=0;U<v;U++){let N=U*p;for(let B=0;B<3;B++)y[U*3+B]=g.getInt16(N+B*2,!0)/1500,S[U*4+B]=g.getInt8(N+10+B)/127;b[U*2]=g.getUint16(N+6,!0)/65535,b[U*2+1]=g.getUint16(N+8,!0)/65535,S[U*4+3]=g.getUint8(N+13)/255}let A=new Ne;A.setAttribute("position",new Ft(y,3)),A.setAttribute("uv",new Ft(b,2)),A.setAttribute("aN",new Ft(S,4)),A.setIndex(new Ft(new Uint16Array(i["ci"+m].b.buffer,i["ci"+m].b.byteOffset,i["ci"+m].n/2),1)),A.H=x.H,A.R=x.R;let _=i["t"+m],E=_.nv,R=new DataView(_.b.buffer,_.b.byteOffset,_.b.byteLength),C=new Float32Array(E*3),I=new Float32Array(E*2),z=new Float32Array(E*4),O=new Float32Array(E);for(let U=0;U<E;U++){let N=U*_.stride;for(let B=0;B<3;B++)C[U*3+B]=R.getInt16(N+B*2,!0)/1500,z[U*4+B]=R.getInt8(N+10+B)/127;I[U*2]=R.getInt16(N+6,!0)/1e3,I[U*2+1]=R.getInt16(N+8,!0)/1e3,z[U*4+3]=R.getUint8(N+13)/255,O[U]=R.getUint8(N+14)/255}let L=new Ne;return L.setAttribute("position",new Ft(C,3)),L.setAttribute("uv",new Ft(I,2)),L.setAttribute("aN",new Ft(z,4)),L.setAttribute("aS",new Ft(O,1)),L.setIndex(new Ft(new Uint16Array(i["ti"+m].b.buffer,i["ti"+m].b.byteOffset,i["ti"+m].n/2),1)),{c:A,t:L}}),this}},oa=(r,t)=>{let e=new gi;for(let s in r.attributes)e.setAttribute(s,r.attributes[s]);e.setIndex(r.index);let i=new mi(new Float32Array(t*4),4),n=new mi(new Float32Array(t*4),4);return i.setUsage(rs),n.setUsage(rs),e.setAttribute("iA",i),e.setAttribute("iB",n),e.instanceCount=0,e},Dh=(r,t)=>{for(let e of["iA","iB"]){let i=r.attributes[e];i.clearUpdateRanges(),i.addUpdateRange(0,t*4),i.needsUpdate=!0}r.instanceCount=t},Cl=class{constructor(t,e,i={}){this.E=t;let n=t.ground,s=t.U,a=t.pack,l=(_,E)=>{let R=_.n_,C=new DataView(_.b.buffer,_.b.byteOffset),I=new Float32Array(R*6),z=0;for(let O=0;O<R;O++){let L=O*6,U=C.getInt16(L,!0)/16,N=C.getInt16(L+2,!0)/16+1536;if(i.skip&&i.skip(U,N,E))continue;let B=z++*6;I[B]=U,I[B+2]=N,I[B+1]=n.sample(U,N)-.12,I[B+3]=C.getUint8(L+4)/100,I[B+4]=C.getUint8(L+5);let q=(Math.min(Math.max(N>>2,0),767)*512+Math.min(Math.max(U+1024>>2,0),511))*2;I[B+5]=n.litData[q]/255}return I.subarray(0,z*6)};this.a=l(a.t0,0),this.b=l(a.t1,1),this.kit=e;let o=t.q;this.d0=(i.near??52)*o.tree,this.dMax=1e9;let c=_=>{let E=new Map,R=_.length/6;for(let C=0;C<R;C++){let I=Math.floor((_[C*6]+1024)/64)+Math.floor(_[C*6+2]/64)*32;(E.get(I)||E.set(I,[]).get(I)).push(C)}return[...E.entries()].map(([C,I])=>{let z=0;for(let O of I)z+=_[O*6+1];return{x:C%32*64-992,z:Math.floor(C/32)*64+32,y:z/I.length+6,l:I}})};this.ca=c(this.a),this.cb=c(this.b),this.sph=new jn(new D,62),this.last=new D(1e9,0,0),this.lf=new D,this.n=0;let h={uNeedle:{value:new D(...i.needle||[1,1,1])},uFrost:{value:i.frost||0},uD0:{value:this.d0},uWind:{value:i.wind??.6}};this.uL=h;let u={...s,...h,tA:{value:e.cardA},tB:{value:e.cardB},tK:{value:e.bark}},f=Ot+"uniform float uT,uWind;"+md+"in vec4 aN; out vec3 vP,vN; out vec2 vU; out float vAo,vL,vD;void main(){vec3 p=position;float w=p.y*.07;p.xz+=vec2(sin(uT*1.3+iA.x*.7+p.y*.3),cos(uT*1.1+iA.z*.6+p.x))*w*w*.05*uWind;p*=iA.w;p.xz=vec2(p.x*iB.x-p.z*iB.y,p.x*iB.y+p.z*iB.x);vec3 n=aN.xyz;n.xz=vec2(n.x*iB.x-n.z*iB.y,n.x*iB.y+n.z*iB.x);vN=n;vP=p+iA.xyz;vU=uv;vAo=aN.w;vL=iB.w;vec4 q=viewMatrix*vec4(vP,1.);vD=-q.z;gl_Position=projectionMatrix*q;}",d=Ot+Oe+pd+`in vec3 vP,vN;in vec2 vU;in float vAo,vL,vD;layout(location=0) out vec4 o;uniform sampler2D tA,tB;uniform float uD0;
void main(){vec2 u=vU;bool top=u.y<.3126||(u.y>.499&&u.y<.8126);if(top&&!gl_FrontFacing)u.x+=.5;vec4 b=texture(tB,u);float a=b.r*(1.+max(0.,vD-8.)*.022);a=clamp((a-.42)/max(fwidth(a),1e-4)+.5,0.,1.);if(a<.08)discard;float fd=smoothstep(uD0,uD0*.84,length(vP-uCam));if(fd<ign(gl_FragCoord.xy+3.))discard;
 vec3 N=normalize(vN),V=normalize(uCam-vP);if(!gl_FrontFacing)N=top?normalize(vec3(N.x,-N.y*.35,N.z)):N;vec3 dx=dFdx(vP),dy=dFdy(vP);vec2 ux=dFdx(vU),uy=dFdy(vU);vec3 t=normalize(dx*uy.y-dy*ux.y+1e-6),bt=normalize(dy*ux.x-dx*uy.x+1e-6);float dt=sign(ux.x*uy.y-uy.x*ux.y);vec2 nn=(b.gb*2.-1.);N=normalize(N+(t*nn.x-bt*nn.y)*dt*.62);
 float sh=shadow(vP+N*.12,vL,ign(gl_FragCoord.xy)*6.28,1.);float ao=b.a*vAo;vec3 c=leaf(texture(tA,u).rgb,N,V,ao,sh*mix(.45,1.,ao),vP);o=vec4(air(c,vP),a);}`,m=Ot+Oe+`in vec3 vP,vN;in vec2 vU;in float vAo,vL,vD,vS;layout(location=0) out vec4 o;uniform sampler2D tK;uniform float uD0;
void main(){float fd=smoothstep(uD0,uD0*.84,length(vP-uCam));if(fd<ign(gl_FragCoord.xy+3.))discard;vec3 N=normalize(vN);vec3 a=pow(texture(tK,vU).rgb,vec3(2.2))*1.5;float l=dot(a,vec3(.33));float s=smoothstep(.35,.75,vS+(l-.12)*1.6+vn(vP.xy*9.)*.3-.15);a=mix(a*vec3(1.05,.95,.9),vec3(.90,.92,.96),s);float sh=shadow(vP+N*.08,vL,ign(gl_FragCoord.xy)*6.28,1.);float d=sat((dot(N,uSun)+.15*s)/(1.+.15*s));vec3 c=a*(uSunC*d*sh+irr(N)*vAo+uSunC*.10*sat(.8-N.y)*vAo*mix(sh,1.,.5));o=vec4(air(c,vP),1.);}`,x=o.ms>0,p=new Wt({glslVersion:oe,uniforms:u,vertexShader:f,fragmentShader:d,side:pe,alphaToCoverage:x}),v=new Wt({glslVersion:oe,uniforms:u,vertexShader:f.replace("in vec4 aN;","in vec4 aN;in float aS;out float vS;").replace("vU=uv;","vU=uv;vS=aS;"),fragmentShader:m});this.near=e.geo.map(_=>{let R=oa(_.c,260),C=oa(_.t,260);C.setAttribute("iA",R.attributes.iA),C.setAttribute("iB",R.attributes.iB);let I=new Zt(R,p),z=new Zt(C,v);for(let O of[I,z])O.frustumCulled=!1,O.matrixAutoUpdate=!1,t.scene.add(O);return I.renderOrder=6,z.renderOrder=5,{C:R,K:C,m:I,k:z,n:0,max:260}});let M=new Ne;M.setAttribute("position",new Ft(new Float32Array([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0]),3)),M.setIndex([0,1,2,2,1,3]),this.maxI=Math.min(o.tree<.7?7e3:12e3,this.a.length/6+this.b.length/6|0),this.I=oa(M,this.maxI),this.cell=[];for(let _=0;_<4;_++){let E=496/(e.geo[_].c.H*1.03);this.cell.push([256/E,512/E,7/E])}let g=512/27;this.cell.push([27,27,42/g]);let y={...s,...h,tA:{value:e.impA},tN:{value:e.impN},uCell:{value:this.cell.map(_=>new D(..._))},uShadow:{value:0}},b=_=>Ot+"uniform vec3 uCam,uSun;uniform vec3 uCell[5];uniform float uD0;"+md+`out vec3 vP,vR,vF;out vec2 vU;out float vL,vD;flat out vec4 vT;
void main(){float c=iB.z;int s=c<16.?int(c)/4:4;vec3 K=uCell[s];vec3 f=${_?"uSun":"uCam-iA.xyz"};f.y=0.;f=normalize(f+vec3(1e-4,0.,0.));vec3 r=vec3(f.z,0.,-f.x);float m=iB.y;vec2 q=vec2(position.x*m,position.y);vec3 p=iA.xyz+(r*position.x*K.x+vec3(0.,position.y*K.y-K.z,0.))*iA.w;
 vec2 o,z;if(s<4){o=vec2(mod(c,8.)*.125,floor(c/8.)*(1./3.));z=vec2(.125,1./3.);}else{o=vec2((c-16.)*.25,2./3.);z=vec2(.25,1./3.);}float e=.002;vU=o+vec2(mix(e,1.-e,q.x+.5),mix(1.-e,e,q.y))*z;vT=vec4(o,o+z);vP=p;vR=r*m;vF=f;vL=iB.w;vD=distance(iA.xyz,uCam);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,S=new Wt({glslVersion:oe,uniforms:y,alphaToCoverage:x,vertexShader:b(!1),fragmentShader:Ot+Oe+pd+`in vec3 vP,vR,vF;in vec2 vU;in float vL,vD;flat in vec4 vT;layout(location=0) out vec4 o;uniform sampler2D tA,tN;uniform float uD0;
void main(){if(vD<uD0*1.02&&smoothstep(uD0*.84,uD0,vD)<ign(gl_FragCoord.xy+3.)+.002)discard;vec2 gx=dFdx(vU),gy=dFdy(vU),S=vec2(textureSize(tA,0)),mx=max(abs(gx),abs(gy))*S,h=.5*exp2(max(0.,ceil(log2(max(mx.x,mx.y)))))/S+.5/S,u=clamp(vU,vT.xy+h,vT.zw-h);vec4 t=textureGrad(tA,u,gx,gy);float a=t.a*(1.+min(vD,700.)*.0011);a=clamp((a-.40)/max(fwidth(a),1e-4)+.5,0.,1.);if(a<.08)discard;vec3 n=textureGrad(tN,u,gx,gy).rgb;vec2 q=n.xy*2.-1.;float nz=sqrt(max(0.,1.-dot(q,q)));vec3 N=normalize(vR*q.x+vec3(0.,1.,0.)*q.y+vF*nz);vec3 V=normalize(uCam-vP);
 float sh=vL*mix(.35,1.,n.b);vec3 c=leaf(t.rgb,N,V,n.b*.95,sh,vP);o=vec4(air(c,vP),a);}`});this.im=new Zt(this.I,S),this.im.frustumCulled=!1,this.im.matrixAutoUpdate=!1,this.im.renderOrder=7,t.scene.add(this.im),this.S=oa(M,700);let A=new Wt({glslVersion:oe,uniforms:y,vertexShader:b(!0),side:pe,fragmentShader:Ot+"in vec2 vU;uniform sampler2D tA;layout(location=0) out vec4 o;void main(){if(textureLod(tA,vU,1.).a<.4)discard;o=vec4(1.);}"});this.sm=new Zt(this.S,A),this.sm.frustumCulled=!1,this.sm.matrixAutoUpdate=!1,this.sm.userData.sh=3,t.casters.add(this.sm),this.tmp=new D,this.fr=new Dn,this.pm=new kt,this.wc=new Ge}update(t,e){let i=this.tmp.setFromMatrixPosition(t.matrixWorld),n=new D(0,0,-1).transformDirection(t.matrixWorld),s=this.a,a=this.E,l=this.d0,o=l*l,c=(l*.82)**2;for(let y of this.near)y.n=0;let h=0,u=this.S.attributes.iA.array,f=this.S.attributes.iB.array,d=(a.wideR??75)+34,m=d*d;for(let y of this.ca){let b=y.x-i.x,S=y.z-i.z,A=Math.hypot(b,S),_=y.x-e.x,E=y.z-e.z,R=Math.hypot(_,E),C=A<l+46&&(this.sph.center.set(y.x,y.y,y.z),a.fr.intersectsSphere(this.sph)),I=R<d+46;if(!(!C&&!I))for(let z of y.l){let O=z*6,L=s[O],U=s[O+2];if(C&&(L-i.x)**2+(U-i.z)**2<o){let B=this.near[s[O+4]&3];if(B.n<B.max){let q=B.C.attributes.iA.array,j=B.C.attributes.iB.array,et=B.n++*4,ct=z*2.399%6.283;q[et]=L,q[et+1]=s[O+1],q[et+2]=U,q[et+3]=s[O+3],j[et]=Math.cos(ct),j[et+1]=Math.sin(ct),j[et+2]=0,j[et+3]=s[O+5]}}if(I&&h<700&&(L-e.x)**2+(U-e.z)**2<m){let N=h++*4,B=s[O+4];u[N]=L,u[N+1]=s[O+1],u[N+2]=U,u[N+3]=s[O+3],f[N]=0,f[N+1]=z&1?1:-1,f[N+2]=(B&3)*4+z%4,f[N+3]=1}}}for(let y of this.near)Dh(y.C,y.n),y.K.instanceCount=y.n,y.m.visible=y.k.visible=y.n>0;if(Dh(this.S,h),this.last.distanceToSquared(i)<30&&this.lf.dot(n)>.996)return;this.last.copy(i),this.lf.copy(n),this.wc.copy(t),this.wc.fov=Math.min(t.fov*1.3+8,150),this.wc.updateProjectionMatrix(),this.wc.updateMatrixWorld(),this.fr.setFromProjectionMatrix(this.pm.multiplyMatrices(this.wc.projectionMatrix,this.wc.matrixWorldInverse));let x=this.I.attributes.iA.array,p=this.I.attributes.iB.array,v=[],M=0,g=this.maxI;for(let[y,b,S]of[[this.ca,s,0],[this.cb,this.b,1]])for(let A of y)this.sph.center.set(A.x,A.y,A.z),this.fr.intersectsSphere(this.sph)&&v.push([(A.x-i.x)**2+(A.z-i.z)**2,A,b,S]);v.sort((y,b)=>y[0]-b[0]);for(let[,y,b,S]of v)for(let A of y.l){let _=A*6,E=b[_],R=b[_+2];if(!S&&(E-i.x)**2+(R-i.z)**2<c*.9)continue;if(M>=g)break;let C=M++*4;x[C]=E,x[C+1]=b[_+1],x[C+2]=R,x[C+3]=b[_+3];let I=b[_+4];p[C]=0,p[C+1]=A&1?1:-1,p[C+2]=S?16+(I&3):(I&3)*4+A%4,p[C+3]=b[_+5]}Dh(this.I,M),this.n=M}belt(t){let e=this.a,i={},n=[];for(let o=0;o<e.length;o+=6)t.near(e[o],e[o+2],null,i),Math.abs(i.d)<i.w+62&&n.push(o);let s=oa(this.im.geometry,n.length),a=s.attributes.iA.array,l=s.attributes.iB.array;n.forEach((o,c)=>{let h=c*4;a[h]=e[o],a[h+1]=e[o+1],a[h+2]=e[o+2],a[h+3]=e[o+3],l[h]=0,l[h+1]=c&1?1:-1,l[h+2]=(e[o+4]&3)*4+c%4,l[h+3]=e[o+5]}),s.attributes.iA.needsUpdate=s.attributes.iB.needsUpdate=!0,s.instanceCount=n.length,this.rb=new Zt(s,this.im.material),this.rb.frustumCulled=!1,this.rb.matrixAutoUpdate=!1,this.rb.renderOrder=7,this.rb.visible=!1,this.E.scene.add(this.rb)}rear(t){let e=this.near;if(t){this.sv=e.map(i=>i.m.visible);for(let i of e)i.m.visible=i.k.visible=!1;this.im.visible=!1,this.rb&&(this.rb.visible=!0),this.uL.uD0.value=1}else e.forEach((i,n)=>{i.m.visible=i.k.visible=this.sv[n]}),this.im.visible=!0,this.rb&&(this.rb.visible=!1),this.uL.uD0.value=this.d0}unbelt(){this.rb&&(this.E.scene.remove(this.rb),this.rb.geometry.dispose(),this.rb=null)}dispose(){this.unbelt();let t=this.E;for(let e of this.near)t.scene.remove(e.m,e.k),e.C.dispose(),e.K.dispose(),e.m.material.dispose(),e.k.material.dispose();t.scene.remove(this.im),t.casters.remove(this.sm),this.I.dispose(),this.S.dispose(),this.im.material.dispose(),this.sm.material.dispose()}};var Pl=21,vd=`
in vec4 aB,aW; uniform vec4 uBones[${Pl*3}];
mat4x3 bone(int i){return transpose(mat3x4(uBones[i*3],uBones[i*3+1],uBones[i*3+2]));}
mat4x3 skin(){ivec4 b=ivec4(aB+.5);return bone(b.x)*aW.x+bone(b.y)*aW.y+bone(b.z)*aW.z+bone(b.w)*aW.w;}
`,ix=Ot+vd+"in float aF; out vec3 vP,vN,vR; out vec2 vU; out float vF; void main(){mat4x3 m=skin();vP=m*vec4(position,1.);vN=mat3(m)*normal;vR=position;vU=uv;vF=aF;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}",nx="vec3 bump(vec3 N,vec3 P,vec2 u,vec2 n){vec3 a=dFdx(P),b=dFdy(P);vec2 c=dFdx(u),d=dFdy(u);float k=c.x*d.y-d.x*c.y;float s=k<0.?-1.:1.;vec3 t=normalize((a*d.y-b*c.y)*s+1e-9),q=normalize((b*c.x-a*d.x)*s+1e-9);float z=sqrt(max(0.,1.-dot(n,n)));return normalize(t*n.x+q*n.y+N*z);}",sx=`
// jacket prints, laid out on the body so they run across seams like cut cloth
float sdH(vec2 p){p=abs(p);return max(p.x*.866+p.y*.5,p.y);}
vec3 pattern(vec3 r,vec3 A,vec3 B,vec3 D){vec2 p=vec2(r.x,r.y);float w=fwidth(p.y)*1.2+.0004;int k=int(uPat+.5);
 if(k==1){float s=abs(fract(p.y/.16+.1)-.5)*.16;return mix(A,mix(B,D,step(.0,sin(p.y*19.6))),1.-smoothstep(.026-w,.026+w,s));}
 if(k==2){vec2 q=p+vec2(vn(p*9.),vn(p*9.+7.))*.05;float a=vn(q*17.),b=vn(q*21.+40.);vec3 c=mix(A,B,smoothstep(.50,.53,a));return mix(c,A*.42,smoothstep(.60,.63,b));}
 if(k==3){vec2 g=abs(fract(p/.085)-.5);float a=smoothstep(.20,.22,g.x),b=smoothstep(.20,.22,g.y);vec3 c=mix(A,B,(a+b)*.5);float t=smoothstep(.47,.48,max(abs(fract(p.x/.085+.25)-.5),abs(fract(p.y/.085+.25)-.5)));return mix(c,D,t*.75);}
 if(k==4){float t=smoothstep(-.12,.42,p.y+.03*sin(p.x*22.));return mix(B,A,t);}
 if(k==5){float m=.06+.055*abs(fract(p.x/.17)-.5)*2.+.025*abs(fract(p.x/.062+.3)-.5);float h=.10;vec3 c=A;c=mix(c,B,smoothstep(w,-w,p.y-h-m*1.7));float m2=.045*abs(fract(p.x/.11+.4)-.5)*2.;c=mix(c,D,smoothstep(w,-w,p.y-h+.03-m2*1.6)*.9);return c;}
 if(k==6){vec2 q=p/.052;q.x+=step(1.,mod(floor(q.y),2.))*.5;vec2 f=fract(q)-.5;float s=step(.55,h21(floor(q)));float d=length(f)-.20;return mix(A,mix(B,D,s),smoothstep(w*14.,-w*14.,d));}
 if(k==7){float s=p.y+p.x*.75*sign(r.z+1e-4);float b=step(.5,fract(s/.21));float t=smoothstep(.0,w*8.,abs(fract(s/.105)-.5)-.46);return mix(mix(A,B,b),D,t);}
 return A;}
`,Rl=class{async load(t){let[e,i,n,s,a,l,o,c]=await Promise.all([cr("r/rider"),...["gear_c","gear_m","gear_n","gear_a","skin","hair","boards"].map(g=>os("r/"+g+".webp").catch(()=>null))]);this.p=e,this.meta=JSON.parse(new TextDecoder().decode(e.sk.b));let h=t.aniso,u=i.height;this.H=u,this.col=wi(i,{aniso:h}),this.msk=Fe(Si(n,1024,u/2,4,4),1024,u/2,{aniso:2});let f=Si(s,2048,u,2,4),d=xn(a,0,0,1024,u);for(let g=0;g<u;g++)for(let y=0;y<2048;y++){let b=(g*2048+y)*4,S=((g>>1)*1024+(y>>1))*4;f[b+2]=d[S],f[b+3]=d[S+1024*(u/2)*4]}this.nor=Fe(f,2048,u,{aniso:h}),this.skin=wi(l,{aniso:2});let m=Si(o,1024,1536,1,4),x=512,p=new Uint8Array(x*1536*2);for(let g=0;g<1536;g++)for(let y=0;y<x;y++)p[(g*x+y)*2]=m[(g*1024+y)*4],p[(g*x+y)*2+1]=m[(g*1024+y+512)*4];this.hair=Fe(p,x,1536,{format:ni,aniso:2}),this.boards=c?wi(c,{aniso:h}):null;let v=2048/u,M=(g,y=1)=>{let b=e[g],S=b.stride,A=b.nv,_=new DataView(b.b.buffer,b.b.byteOffset,b.b.byteLength),E=new Float32Array(A*3),R=new Float32Array(A*3),C=new Float32Array(A*2),I=new Float32Array(A),z=new Float32Array(A*4),O=new Float32Array(A*4);for(let N=0;N<A;N++){let B=N*S;for(let q=0;q<3;q++)E[N*3+q]=_.getInt16(B+q*2,!0)/2e4,R[N*3+q]=_.getInt8(B+10+q)/127;C[N*2]=_.getUint16(B+6,!0)/65535,C[N*2+1]=_.getUint16(B+8,!0)/65535*y,I[N]=_.getUint8(B+13);for(let q=0;q<4;q++)z[N*4+q]=_.getUint8(B+14+q),O[N*4+q]=_.getUint8(B+18+q)/255}let L=new Ne;L.setAttribute("position",new Ft(E,3)),L.setAttribute("normal",new Ft(R,3)),L.setAttribute("uv",new Ft(C,2)),L.setAttribute("aF",new Ft(I,1)),L.setAttribute("aB",new Ft(z,4)),L.setAttribute("aW",new Ft(O,4));let U=e[g+"_i"];return L.setIndex(new Ft(new Uint16Array(U.b.buffer,U.b.byteOffset,U.n/2),1)),L};this.gear=M("gear",v),this.gear1=M("gear1",v),this.lens=M("lens",1),this.faces=[M("face")];for(let g=1;g<6;g++){let y=e["face"+g],b=this.faces[0].clone(),S=new DataView(y.b.buffer,y.b.byteOffset,y.b.byteLength),A=new Float32Array(y.nv*3),_=new Float32Array(y.nv*3);for(let E=0;E<y.nv;E++)for(let R=0;R<3;R++)A[E*3+R]=S.getInt16(E*y.stride+R*2,!0)/2e4,_[E*3+R]=S.getInt8(E*y.stride+6+R)/127;b.setAttribute("position",new Ft(A,3)),b.setAttribute("normal",new Ft(_,3)),this.faces.push(b)}this.hairs={braid:M("h_bra"),pony:M("h_pon"),bob:M("h_bob")};{let g=e.board,y=new Float32Array(g.b.buffer,g.b.byteOffset,g.nv*8),b=new bs(y,8),S=new Ne;S.setAttribute("position",new Ss(b,3,0)),S.setAttribute("normal",new Ss(b,3,3)),S.setAttribute("uv",new Ss(b,2,6));let A=e.board_i;S.setIndex(new Ft(new Uint16Array(A.b.buffer,A.b.byteOffset,A.n/2),1)),this.board=S}return this}},gd=r=>new D(...r),Wi=r=>{let t=e=>Math.pow(e/255,2.2);return new D(t(r>>16&255),t(r>>8&255),t(r&255))},ur=class{constructor(t,e,i){this.E=t,this.kit=e,this.bones=Array.from({length:Pl*3},()=>new ue);let n=u=>({value:u}),s=this.U={...t.U,uBones:n(this.bones),tC:n(e.col),tM:n(e.msk),tN:n(e.nor),cA:n(new D),cB:n(new D),cC:n(new D),cD:n(new D),cE:n(new D),cL:n(new D),uPat:n(0),uBk:n(1),uSnow:n(0),tK:n(e.skin),uTile:n(new Xt),tH:n(e.hair),uHr:n(0),cH:n(new D),tB:n(e.boards),uBd:n(0),uBM:n(new kt)},a=(u,f={})=>new Wt({glslVersion:oe,uniforms:s,vertexShader:f.vs||ix,fragmentShader:Ot+Oe+hr+nx+u,side:f.side??Ji,transparent:!!f.tr,alphaToCoverage:!!f.a2c&&t.q.ms>0}),l="float sh=shadow(vP+normalize(vN)*.012,uBk,ign(gl_FragCoord.xy)*6.28,1.);";this.mats={gear:a(`in vec3 vP,vN,vR;in vec2 vU;in float vF;layout(location=0) out vec4 o;uniform sampler2D tC,tM,tN;uniform vec3 cA,cB,cC,cD,cE;uniform float uPat,uBk,uSnow;
${sx}
void main(){vec4 t=texture(tN,vU);vec3 b=pow(texture(tC,vU).rgb,vec3(2.2));vec4 m=texture(tM,vU);float g=dot(texture(tC,vU).rgb,vec3(.333))*2.;float hel=step(.5,vF);vec3 A=mix(cA,cE,hel);vec3 ca=A,cb=cB;if(hel<.5&&m.r>.01)ca=pattern(vR,A,cB,cD);
 float f=sat(1.-m.r-m.g-m.b-m.a);vec3 a=b*f+(ca*m.r+cb*m.g+cC*m.b+cD*m.a)*g;vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;N=bump(N,vP,vU,t.xy*2.-1.);vec3 V=normalize(uCam-vP);
 float ro=t.w;float s=uSnow*smoothstep(.25,.9,N.y+(vn(vR.xz*70.)-.5)*1.1+(vn(vR.xy*24.)-.5)*.9-.35*(1.-t.z));a=mix(a,vec3(.88,.91,.95),s);ro=mix(ro,.8,s);
 ${l} float cl=1.-smoothstep(.3,.6,ro);vec3 c=shade(vP,N,V,a,max(ro,.12),0.,t.z,sh,.55*(1.-cl),.18*(1.-cl));o=vec4(air(c,vP),1.);}`),lens:a(`in vec3 vP,vN,vR;in vec2 vU;in float vF;layout(location=0) out vec4 o;uniform vec3 cL;uniform float uBk;
void main(){vec3 N=normalize(vN),V=normalize(uCam-vP);vec3 R=reflect(-V,N);float nv=sat(dot(N,V));${l} vec3 e=envL(R,.6);float f=.42+.58*pow(1.-nv,4.);vec3 tint=mix(cL,cL.zxy*.8+cL*.4,sat(pow(1.-nv,1.6)*1.3+(vU.y-.5)*.35));vec3 c=e*tint*f*1.35+cL*.02;vec3 H=normalize(uSun+V);c+=uSunC*sh*ggx(sat(dot(N,H)),.09)*.05;o=vec4(air(c,vP),1.);}`),face:a(`in vec3 vP,vN,vR;in vec2 vU;in float vF;layout(location=0) out vec4 o;uniform sampler2D tK;uniform vec2 uTile;uniform float uBk;
void main(){vec2 u=(vec2(vU.x,vU.y)+uTile)/vec2(3.,2.);vec3 a=pow(texture(tK,u).rgb,vec3(2.2));vec3 N=normalize(vN),V=normalize(uCam-vP);a=mix(a,a*vec3(1.22,.84,.80),.55*exp(-pow(length((vR-vec3(sign(vR.x)*.040,vR.y,vR.z)).xz)*22.,2.))*step(.0,1.));${l}
 float nl=dot(N,uSun);vec3 w=vec3(.42,.22,.16);vec3 d=clamp((vec3(nl)+w)/(1.+w),0.,1.);float ao=smoothstep(-.02,.05,vR.y-.475)*.55+.45;vec3 c=a*(uSunC*d*sh+irr(N)*ao*1.1+uSunC*.12*sat(.7-N.y)*ao);vec3 H=normalize(uSun+V);c+=uSunC*sh*sat(nl)*ggx(sat(dot(N,H)),.42)*.028;c+=envL(reflect(-V,N),4.)*.03*ao;o=vec4(air(c,vP),1.);}`),hair:a(`in vec3 vP,vN,vR;in vec2 vU;in float vF;layout(location=0) out vec4 o;uniform sampler2D tH;uniform float uHr,uBk;uniform vec3 cH;
void main(){vec2 u=vec2(vU.x,(vU.y+uHr)/3.);vec2 t=texture(tH,u).rg;float a=clamp((t.g-.4)/max(fwidth(t.g),1e-4)+.5,0.,1.);if(a<.1)discard;vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(uCam-vP);vec3 c0=cH*(.35+1.05*t.r);${l}
 float nl=dot(N,uSun);vec3 T1=normalize(vec3(0.,-1.,0.)+N*(t.r-.4)*.5);vec3 H=normalize(uSun+V);float th=dot(T1,H),sp=pow(sqrt(max(0.,1.-th*th)),38.);vec3 c=c0*(uSunC*sat(nl*.75+.25)*sh+irr(N)*.95)+uSunC*sh*sp*mix(cH,vec3(1.),.35)*.10*sat(nl+.4);o=vec4(air(c,vP),a);}`,{side:pe,a2c:!0}),board:a(`in vec3 vP,vN,vR;in vec2 vU;in float vF;layout(location=0) out vec4 o;uniform sampler2D tB;uniform float uBd,uBk;uniform vec3 cD;
void main(){vec3 N=normalize(vN),V=normalize(uCam-vP);vec3 a;float r=.22,m=0.;if(vU.x<1.5){vec2 u=vec2(vU.x,(uBd+(vU.y))/12.);a=pow(texture(tB,u).rgb,vec3(2.2));if(vU.y>.5)r=.34;}else if(vU.x<2.25){a=vec3(.62,.64,.68);r=.25;m=1.;}else{a=vec3(.02,.02,.022);r=.5;}
 ${l}vec3 c=shade(vP,N,V,a,r,m,.95,sh,0.,.0);o=vec4(air(c,vP),1.);}`,{vs:Ot+"uniform mat4 uBM;out vec3 vP,vN,vR;out vec2 vU;out float vF;void main(){vec4 p=uBM*vec4(position,1.);vP=p.xyz;vN=mat3(uBM)*normal;vR=position;vU=uv;vF=0.;gl_Position=projectionMatrix*viewMatrix*p;}"})};let o=new Wt({glslVersion:oe,uniforms:s,vertexShader:Ot+vd+"void main(){gl_Position=projectionMatrix*viewMatrix*vec4(skin()*vec4(position,1.),1.);}",fragmentShader:Ot+"layout(location=0) out vec4 o;void main(){o=vec4(1.);}",side:pe}),c=new Wt({glslVersion:oe,uniforms:s,vertexShader:Ot+"uniform mat4 uBM;void main(){gl_Position=projectionMatrix*viewMatrix*uBM*vec4(position,1.);}",fragmentShader:o.fragmentShader,side:pe});this.depth=[o,c];let h=(u,f,d,m=3)=>{let x=new Zt(u,f);return x.frustumCulled=!1,x.matrixAutoUpdate=!1,x.renderOrder=m,d.add(x),x};this.m={gear:h(e.gear,this.mats.gear,t.scene),lens:h(e.lens,this.mats.lens,t.scene),face:h(e.faces[0],this.mats.face,t.scene),hair:h(e.hairs.braid,this.mats.hair,t.scene),board:h(e.board,this.mats.board,t.scene)},this.s={gear:h(e.gear1,o,t.casters),hair:h(e.hairs.braid,o,t.casters),board:h(e.board,c,t.casters)},this.bind=e.meta.bones.map(u=>({h:gd(u.h),t:gd(u.t),p:u.p,n:u.n})),this.look(i),this.vis=!0}look(t){this.l=t;let e=this.U,i=this.kit;e.cA.value.copy(Wi(t.jacket)),e.cB.value.copy(Wi(t.trim)),e.cC.value.copy(Wi(t.pants)),e.cD.value.copy(Wi(t.accent)),e.cE.value.copy(Wi(t.helmet)),e.cL.value.copy(Wi(t.lens)),e.cH.value.copy(Wi(t.hairColor)),e.uPat.value=t.pattern|0,e.uBd.value=t.board|0;let n=t.face|0;e.uTile.value.set(n%3,Math.floor(n/3)),this.m.face.geometry=i.faces[n];let s=i.hairs[t.hair];this.m.hair.visible=this.hasHair=!!s,this.s.hair.userData.on=!!s,s&&(this.m.hair.geometry=this.s.hair.geometry=s,e.uHr.value=["braid","pony","bob"].indexOf(t.hair))}lod(t){this.m.gear.geometry=t?this.kit.gear1:this.kit.gear}show(t){this.vis=t;for(let e in this.m)this.m[e].visible=t&&(e!=="hair"||this.hasHair);for(let e in this.s)this.s[e].userData.on=t&&(e!=="hair"||this.hasHair)}setBone(t,e){let i=e.elements,n=this.bones;n[t*3].set(i[0],i[4],i[8],i[12]),n[t*3+1].set(i[1],i[5],i[9],i[13]),n[t*3+2].set(i[2],i[6],i[10],i[14])}dispose(){for(let t in this.m)this.E.scene.remove(this.m[t]);for(let t in this.s)this.E.casters.remove(this.s[t]);for(let t in this.mats)this.mats[t].dispose();this.depth.forEach(t=>t.dispose())}};var zt=(r,t,e)=>{let i=Math.min(1,Math.max(0,(e-r)/(t-r)));return i*i*(3-2*i)},gt=(r,t,e)=>r<t?t:r>e?e:r,dt=(r,t,e)=>r+(t-r)*e,me=(r,t,e,i)=>r+(t-r)*(1-Math.exp(-e*i)),fr=r=>(r%=Math.PI*2,r>Math.PI?r-Math.PI*2:r<-Math.PI?r+Math.PI*2:r),He=r=>()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},la=class{constructor(t){Object.assign(this,t),this.n=t.x.length}at(t,e={}){let i=gt(t/this.ds,0,this.n-1.001),n=Math.floor(i),s=i-n,a=l=>this[l][n]+(this[l][n+1]-this[l][n])*s;return e.x=a("x"),e.z=a("z"),e.y=a("y"),e.hd=a("hd"),e.w=a("w"),e.k=a("k"),e.tx=Math.sin(e.hd),e.tz=Math.cos(e.hd),e}near(t,e,i,n={}){let s=0,a=this.n-1,l=6;if(i!=null){let m=Math.round(i/this.ds);s=Math.max(0,m-22),a=Math.min(this.n-1,m+30),l=1}let o=1e18,c=s;for(let m=s;m<=a;m+=l){let x=(this.x[m]-t)**2+(this.z[m]-e)**2;x<o&&(o=x,c=m)}if(l>1)for(let m=Math.max(0,c-6);m<=Math.min(this.n-1,c+6);m++){let x=(this.x[m]-t)**2+(this.z[m]-e)**2;x<o&&(o=x,c=m)}let h=Math.sin(this.hd[c]),u=Math.cos(this.hd[c]),f=t-this.x[c],d=e-this.z[c];return n.s=c*this.ds+f*h+d*u,n.d=f*u-d*h,n.w=this.w[c],n.hd=this.hd[c],n.k=this.k[c],n.i=c,n}},ca=class{constructor(t,e,i){this.f=i,this.H=i.H||2,this.ang=(i.ang||24)*Math.PI/180,this.L=2*this.H/Math.tan(this.ang),this.w=i.kind==="ramp"?1.05:i.kind==="kicker"?4.4:i.kind==="air"?5.2:5;let n=e.at(i.s);this.x=n.x+(i.d||0)*n.tz,this.z=n.z-(i.d||0)*n.tx,this.hd=n.hd,this.tx=n.tx,this.tz=n.tz,this.s=i.s,this.r=this.L+this.w+3}h(t,e){let i=t-this.x,n=e-this.z,s=i*this.tx+n*this.tz;if(s>0||s<-this.L)return 0;let a=Math.abs(i*this.tz-n*this.tx);if(a>this.w+1.1)return 0;let l=(s+this.L)/this.L;return this.H*l*l*(1-zt(this.w,this.w+1.1,a))}},ha=class{constructor(t,e,i){Object.assign(this,{kind:"rail",len:12,h:.65,h2:null,d:0,w:.16},i);let n=e.at(this.s);this.hd=n.hd+(this.yaw||0),this.tx=Math.sin(this.hd),this.tz=Math.cos(this.hd),this.x=n.x+this.d*n.tz,this.z=n.z-this.d*n.tx;let s=(a,l)=>{let o=this.x+this.tx*a,c=this.z+this.tz*a;return[o,t.g.sample(o,c)+l,c]};this.a=s(0,this.h),this.b=s(this.len,this.h2??this.h),this.kink&&(this.m=s(this.len*.5,this.h+this.kink)),this.L=Math.hypot(this.b[0]-this.a[0],this.b[1]-this.a[1],this.b[2]-this.a[2])}at(t,e){let i=t-this.x,n=e-this.z,s=i*this.tx+n*this.tz,a=i*this.tz-n*this.tx;if(s<-.3||s>this.len+.1)return null;let l=gt(s/this.len,0,1),o;return this.m?o=l<.5?dt(this.a[1],this.m[1],l*2):dt(this.m[1],this.b[1],l*2-1):o=dt(this.a[1],this.b[1],l),{u:s,v:a,y:o}}},Uh=class{constructor(t){this.t=t;let[e,i,n]=t.pipe;this.a0=e,this.a1=i,this.H=n,this.F=6,this.R=n*1.036,this.tm=Math.acos(1-n/this.R),this.Q=this.F+this.R*this.tm,this.hw=this.F+this.R*Math.sin(this.tm),this.x=t.x[0],this.z=t.z[0]}k(t){return zt(this.a0,this.a0+26,t)*(1-zt(this.a1-24,this.a1+2,t))}deck(t){let e=gt(t/this.t.ds,0,this.t.n-1.001),i=Math.floor(e);return dt(this.t.y[i],this.t.y[i+1],e-i)}prof(t){let e=Math.abs(t),i=Math.sign(t);if(e<=this.F)return[t,0,0];let n=(e-this.F)/this.R;return n<=this.tm?[i*(this.F+this.R*Math.sin(n)),this.R*(1-Math.cos(n)),n*i]:[i*(this.hw+(e-this.Q)),this.H,0]}pt(t,e,i){let[n,s,a]=this.prof(e),l=this.k(t);return i.x=this.x+n,i.y=this.deck(t)-(this.H-s)*l,i.z=this.z+t,i.th=a*l,i}},Il=class{constructor(t,e,i,n){this.g=t,this.env=e,this.tracks={};for(let s of e.courses)this.tracks[s.name]=new la(s);this.kickers=[],this.rails=[],this.pipe=this.tracks.pipe?.pipe?new Uh(this.tracks.pipe):null;for(let s in this.tracks)for(let a of this.tracks[s].feat||[])if(a.H){let l=new ca(this,this.tracks[s],a);l.track=s,this.kickers.push(l)}if(this.grid=new Map,i)for(let[s,a]of[[i.t0,0]]){let l=new DataView(s.b.buffer,s.b.byteOffset);for(let o=0;o<s.n_;o++){let c=o*6,h=l.getInt16(c,!0)/16,u=l.getInt16(c+2,!0)/16+1536,f=l.getUint8(c+4)/100,d=l.getUint8(c+5)&3;n&&n(h,u,0)||this.addSolid(h,u,[.4,.34,.26,.38][d]*f)}}this._g=[0,0]}addSolid(t,e,i,n=9){let s=Math.floor(t/8)+Math.floor(e/8)*4096;(this.grid.get(s)||this.grid.set(s,[]).get(s)).push([t,e,i,n])}solid(t,e,i){let n=Math.floor(t/8),s=Math.floor(e/8);for(let a=s-1;a<=s+1;a++)for(let l=n-1;l<=n+1;l++){let o=this.grid.get(l+a*4096);if(o)for(let c of o){let h=t-c[0],u=e-c[1],f=c[2]+i;if(h*h+u*u<f*f)return c}}return null}height(t,e,i){let n=this.g.sample(t,e,i);for(let s of this.kickers){let a=t-s.x,l=e-s.z;if(a*a+l*l>s.r*s.r)continue;let o=s.h(t,e);if(o>0&&(n+=o,i)){i[0]+=(s.h(t+.05,e)-s.h(t-.05,e))/(2*.05);let h=a*s.tx+l*s.tz;if(h>-.05){let u=2*s.H/s.L;i[0]=i[0];let f=u*(1+Math.min(0,h)/s.L);i[0]+=f*s.tx-(s.h(t+.05,e)-s.h(t-.05,e))/(2*.05),i[1]+=f*s.tz}else i[1]+=(s.h(t,e+.05)-s.h(t,e-.05))/(2*.05)}}return n}};var yt=(r,t,e)=>new D(r,t,e),ui=r=>{let t=e=>Math.pow(e/255,2.2);return[t(r>>16&255),t(r>>8&255),t(r&255)]},We={},Fn;function fa(){if(Fn)return Fn;let r=document.createElement("canvas");r.width=2048,r.height=1024;let t=r.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,2048,1024);let e=(s,a=800)=>`italic ${a} ${s}px "Barlow Condensed", "Arial Narrow", sans-serif`,i=(s,a,l,o,c,h,u,f,d={})=>{if(We[s]=[a/2048,l/1024,o/2048,c/1024],t.save(),t.beginPath(),t.rect(a,l,o,c),t.clip(),t.fillStyle=h,t.fillRect(a,l,o,c),d.stripe){t.fillStyle=d.stripe;for(let m=-c;m<o+c;m+=c*1.1)t.beginPath(),t.moveTo(a+m,l+c),t.lineTo(a+m+c*.42,l+c),t.lineTo(a+m+c*.9,l),t.lineTo(a+m+c*.48,l),t.fill()}if(d.draw&&d.draw(t,a,l,o,c),f){let m=c*(d.k||.82);t.font=e(m);let x=t.measureText(f).width;x>o*.9&&(m*=o*.9/x,t.font=e(m)),t.fillStyle=u,t.textAlign="center",t.textBaseline="middle",t.fillText(f,a+o/2,l+c/2+m*.05)}t.restore()},n=(s,a,l,o,c,h)=>{s.fillStyle=c,s.beginPath(),s.moveTo(a-o,l+o*.62),s.lineTo(a-o*.22,l-o*.66),s.lineTo(a+o*.1,l-o*.12),s.lineTo(a+o*.34,l-o*.42),s.lineTo(a+o,l+o*.62),s.fill(),s.strokeStyle=h,s.lineWidth=o*.12,s.beginPath(),s.moveTo(a-o*.2,l-o*.6),s.bezierCurveTo(a+o*.2,l-o*.1,a-o*.5,l+o*.1,a+o*.1,l+o*.7),s.stroke()};return i("start",0,0,900,150,"#e8452c","#fff","START"),i("finish",0,160,900,150,"#15324a","#fff","FINISH"),i("ft",0,320,900,130,"#fff","#15324a","FIRST TRACKS",{draw:(s,a,l,o,c)=>{n(s,a+78,l+c/2,44,"#e8452c","#fff"),n(s,a+o-78,l+c/2,44,"#e8452c","#fff")},k:.74}),i("ftb",0,460,900,130,"#1f8fb5","#fff","FIRST TRACKS",{stripe:"#1a7fa2",k:.74}),i("sum",0,600,900,130,"#ffc83a","#1c2733","SUMMIT SERIES",{stripe:"#ffd561",k:.74}),i("red",910,0,128,128,"#e02a22","#fff","",{draw:(s,a,l,o,c)=>{s.fillStyle="#fff",s.fillRect(a,l+c*.42,o,c*.16)}}),i("blue",1050,0,128,128,"#1c5fd4","#fff","",{draw:(s,a,l,o,c)=>{s.fillStyle="#fff",s.fillRect(a,l+c*.42,o,c*.16)}}),i("white",1190,0,64,64,"#fff","#fff",""),i("check",1262,0,256,128,"#fff","#000","",{draw:(s,a,l,o,c)=>{s.fillStyle="#16181c";for(let h=0;h<8;h++)for(let u=0;u<4;u++)h+u&1&&s.fillRect(a+h*32,l+u*32,32,32)}}),["#2f9e53","#2f6fd4","#16181c"].forEach((s,a)=>i("d"+a,1530+a*136,0,128,128,"#f6f3ea","#fff","",{draw:(l,o,c,h,u)=>{l.fillStyle=s;let f=o+h/2,d=c+u/2;l.beginPath(),a===0?l.arc(f,d,44,0,7):a===1?l.rect(f-40,d-40,80,80):(l.moveTo(f,d-52),l.lineTo(f+52,d),l.lineTo(f,d+52),l.lineTo(f-52,d)),l.fill()}})),i("slow",910,140,420,120,"#ffc83a","#1c2733","SLOW DOWN"),i("jump",1340,140,420,120,"#e8452c","#fff","BIG JUMP"),i("go",910,270,420,120,"#2f9e53","#fff","GO! GO! GO!"),i("yeah",1340,270,420,120,"#7d5ae0","#fff","SEND IT!"),i("love",910,400,420,120,"#ff5fa2","#fff","WE LOVE SNOW"),i("ten",1340,400,420,120,"#fff","#e8452c","10 10 10"),["#2f6fd4","#ffffff","#e02a22","#2f9e53","#ffc83a"].forEach((s,a)=>i("p"+a,910+a*70,530,64,80,s,"#0004","",{draw:(l,o,c)=>{l.strokeStyle="rgba(20,20,30,.35)",l.lineWidth=2;for(let h=0;h<5;h++)l.beginPath(),l.moveTo(o+10,c+16+h*12),l.lineTo(o+54-h*7%13,c+16+h*12),l.stroke()}})),i("kanji",1262,530,200,80,"#b3231b","#fff","KUMO",{k:.9}),Fn=new Ts(r),Fn.flipY=!1,Fn.colorSpace=Ke,Fn.anisotropy=8,Fn.generateMipmaps=!0,Fn.minFilter=ii,Fn}var nn=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.a=[],this.i=[]}v(t,e,i,n,s){this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.c.push(i[0],i[1],i[2]),this.a.push(n[0],n[1],n[2],n[3]);let a=s||[(We.white?.[0]||0)+.01,(We.white?.[1]||0)+.01];return this.u.push(a[0],a[1]),this.p.length/3-1}quad(t,e,i,n,s,a={}){let l=yt().crossVectors(e.clone().sub(t),n.clone().sub(t)).normalize(),o=[a.r??.7,a.m||0,a.e||0,a.w||0],c=a.uv,h=c?[[c[0],c[1]+c[3]],[c[0]+c[2],c[1]+c[3]],[c[0]+c[2],c[1]],[c[0],c[1]]]:[],u=[t,e,i,n].map((f,d)=>this.v(f,l,s,a.wv?[o[0],o[1],o[2],a.wv[d]]:o,h[d]));return this.i.push(u[0],u[1],u[2],u[0],u[2],u[3]),this}box(t,e,i,n,s,a={}){let l=(c,h,u)=>yt(c*e/2,h*i/2,u*n/2).applyMatrix4(t),o=(c,h,u,f,d)=>this.quad(l(...c),l(...h),l(...u),l(...f),d?.col||s,{...a,...d||{}});return o([-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1],a.front&&{uv:a.front}),o([1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1],a.back&&{uv:a.back}),o([1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]),o([-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]),o([-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1],a.top&&{col:a.top}),this}tube(t,e,i,n={}){if(n.band){for(let l=0;l<t.length-1;l++){let o=n.band(l/(t.length-1));this.seg(t,l,e,o,n)}return this}let s=n.n||7,a=[];for(let l=0;l<t.length;l++){let o=yt().subVectors(t[Math.min(l+1,t.length-1)],t[Math.max(l-1,0)]).normalize(),c=Math.abs(o.y)<.9?yt(0,1,0):yt(1,0,0),h=yt().crossVectors(o,c).normalize(),u=yt().crossVectors(o,h),f=Array.isArray(e)?e[l]:e,d=[];for(let m=0;m<=s;m++){let x=m/s*Math.PI*2,p=h.clone().multiplyScalar(Math.cos(x)).addScaledVector(u,Math.sin(x)),v=n.cf?n.cf(l/(t.length-1),m/s):i;d.push(this.v(t[l].clone().addScaledVector(p,f),p,v,[n.r??.5,n.m||0,n.e||0,n.w||0],n.uvf&&n.uvf(l/(t.length-1),m/s)))}if(l)for(let m=0;m<s;m++)this.i.push(a[m],a[m+1],d[m],a[m+1],d[m+1],d[m]);a=d}if(n.cap){let l=this.v(t.at(-1),yt().subVectors(t.at(-1),t.at(-2)).normalize(),i,[n.r??.5,n.m||0,n.e||0,0]);for(let o=0;o<s;o++)this.i.push(a[o],a[o+1],l)}return this}seg(t,e,i,n,s){let a=s.n||7,l=[];for(let o of[e,e+1]){let c=yt().subVectors(t[Math.min(o+1,t.length-1)],t[Math.max(o-1,0)]).normalize(),h=Math.abs(c.y)<.9?yt(0,1,0):yt(1,0,0),u=yt().crossVectors(c,h).normalize(),f=yt().crossVectors(c,u),d=[],m=s.frame&&s.frame[o];m&&(u.copy(m[0]),f.copy(m[1]));for(let x=0;x<=a;x++){let p=x/a*Math.PI*2,v=u.clone().multiplyScalar(Math.cos(p)).addScaledVector(f,Math.sin(p));d.push(this.v(t[o].clone().addScaledVector(v,Array.isArray(i)?i[o]:i),v,n,[s.r??.5,s.m||0,s.e||0,s.w||0]))}l.push(d)}for(let o=0;o<a;o++)this.i.push(l[0][o],l[0][o+1],l[1][o],l[0][o+1],l[1][o+1],l[1][o])}blob(t,e,i,n,s,a={}){let l=a.n||10,o=a.m2||6,c=[];for(let h=0;h<=o;h++){let u=dt(a.lo??-1.57,1.57,h/o),f=[];for(let d=0;d<=l;d++){let m=d/l*Math.PI*2,x=yt(Math.cos(u)*Math.cos(m),Math.sin(u),Math.cos(u)*Math.sin(m)),p=1+(a.f?a.f(x):0);f.push(this.v(yt(t.x+x.x*e*p,t.y+x.y*i*p,t.z+x.z*n*p),x.clone().set(x.x/e,x.y/i,x.z/n).normalize(),s,[a.r??.8,0,a.e||0,a.w||0]))}if(c.push(f),h)for(let d=0;d<l;d++)this.i.push(c[h-1][d],c[h][d],c[h-1][d+1],c[h-1][d+1],c[h][d],c[h][d+1])}return this}geo(){let t=new Ne,e=(i,n,s)=>t.setAttribute(i,new Ft(new Float32Array(n),s));return e("position",this.p,3),e("normal",this.n,3),e("uv",this.u,2),e("aC",this.c,3),e("aA",this.a,4),t.setIndex(this.p.length/3>65535?new Ft(new Uint32Array(this.i),1):new Ft(new Uint16Array(this.i),1)),t}},rx="vec3 wave(vec3 p,float w){float t=uT*3.1+p.x*.9+p.z*.7;return p+vec3(sin(t+p.y*1.7),sin(t*1.3)*.25,cos(t*.9+p.y*1.3))*w*.16;}";function Ll(r,t={}){return new Wt({glslVersion:oe,side:t.side??pe,uniforms:{...r,tS:{value:fa()},uNight:{value:t.night||0}},vertexShader:Ot+`in vec3 aC;in vec4 aA;uniform float uT;out vec3 vP,vN,vC;out vec2 vU;out vec4 vA;${rx}void main(){vec3 p=aA.w>0.?wave(position,aA.w):position;vec4 q=modelMatrix*vec4(p,1.);vP=q.xyz;vN=mat3(modelMatrix)*normal;vC=aC;vU=uv;vA=aA;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:Ot+Oe+hr+`in vec3 vP,vN,vC;in vec2 vU;in vec4 vA;layout(location=0) out vec4 o;uniform sampler2D tS;uniform float uNight;void main(){vec3 N=normalize(vN),V=normalize(uCam-vP);if(!gl_FrontFacing)N=-N;vec3 a=pow(texture(tS,vU).rgb,vec3(2.2))*vC;float r=vA.x,e=vA.z;
if(vA.w<-.5){float s=smoothstep(.35,.8,N.y+(vn(vP.xz*6.)-.5)*.5);a=mix(a,vec3(.88,.91,.95),s);r=mix(r,.85,s);a*=mix(.82+.3*vn(vec2(vP.y*22.,(vP.x+vP.z)*1.4)),1.,s);}
float sh=shadow(vP+N*.04,1.,ign(gl_FragCoord.xy)*6.28,1.);vec3 c=shade(vP,N,V,a,max(r,.08),vA.y,.95,sh,0.,vA.w>0.?.25:.05);if(vA.w>0.)c+=a*uSunC*sh*sat(-dot(N,uSun))*.45;c+=vC*e*e*mix(1.4,7.,uNight);o=vec4(air(c,vP),1.);}`})}function xd(r,t={}){return new Wt({glslVersion:oe,side:pe,uniforms:{...r,tSn:{value:t.tex}},vertexShader:Ot+"in vec4 aA;out vec3 vP,vN;out vec2 vU;out vec4 vA;void main(){vP=position;vN=normal;vU=uv;vA=aA;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Ot+Oe+`in vec3 vP,vN;in vec2 vU;in vec4 vA;layout(location=0) out vec4 o;uniform sampler2D tSn;
void main(){vec3 N=normalize(vN),V=normalize(uCam-vP);if(!gl_FrontFacing)N=-N;float D=length(uCam-vP);vec3 T1=normalize(cross(N,vec3(0.,0.,1.))+1e-5),B1=cross(N,T1);float f=1.-smoothstep(10.,70.,D);vec2 d=(texture(tSn,vU/2.9).zw-.5)*.30*f+(texture(tSn,vU/11.).xy-.5)*.20;float w=.12,fw=fwidth(vU.x)/w;d.x+=cos(vU.x/w*6.2831853)*.20*(1.-smoothstep(.18,.6,fw))*vA.z*(.4+.6*vn(vU*vec2(.3,.17)));
 vec3 Ns=normalize(N+T1*d.x+B1*d.y);float sh=shadow(vP+N*.05,1.,ign(gl_FragCoord.xy)*6.28,1.);float nl=dot(Ns,uSun);vec3 W=vec3(.10,.13,.20);vec3 k=clamp((vec3(nl)+W)/(1.+W),0.,1.);vec3 al=vec3(.93,.945,.965);float dy=vA.x*(.72+.28*vn(vU*5.));al=mix(al,vec3(.10,.34,.78),dy*.80);al=mix(al,vec3(.86,.16,.14),vA.y*.8);
 float ct=D<34.?contact(vP):1.;vec3 c=al*(uSunC*sh*k+(irr(Ns)*vA.w+uSunC*.10*sat(1.02-Ns.y)+glow(vP)*(.45+.6*sat(Ns.y)))*ct);vec3 H=normalize(uSun+V);c+=uSunC*sh*sat(nl)*ggx(sat(dot(Ns,H)),.42)*.03;c+=uSunC*sh*pow(sat(dot(-V,uSun)),5.)*pow(1.-max(dot(Ns,V),.03),2.5)*.16;o=vec4(air(c,vP),1.);}`})}var ua=(r,t,e,i)=>{let n=i.p.length/3;for(let s=0;s<=r;s++)for(let a=0;a<=t;a++){let l=e(s/r,a/t,s,a);i.p.push(...l.p),i.u.push(...l.u),i.a.push(...l.a)}for(let s=0;s<r;s++)for(let a=0;a<t;a++){let l=n+s*(t+1)+a;i.i.push(l,l+t+1,l+1,l+1,l+t+1,l+t+2)}},Nh=r=>{let t=new Ne;return t.setAttribute("position",new Ft(new Float32Array(r.p),3)),t.setAttribute("uv",new Ft(new Float32Array(r.u),2)),t.setAttribute("aA",new Ft(new Float32Array(r.a),4)),t.setIndex(r.i),t.computeVertexNormals(),t};function Fh(r,t){let e={p:[],u:[],a:[],i:[]};for(let i of t){let n=i.w+.9,s=(l,o,c)=>{let h=i.x+i.tx*l+i.tz*o,u=i.z+i.tz*l-i.tx*o;return[h,r.g.sample(h,u)+c,u]},a=l=>i.H*((l+i.L)/i.L)**2;ua(22,14,(l,o)=>{let c=-i.L*1.04+l*i.L*1.04,h=(o*2-1)*i.w,u=c<-i.L?-.03:a(c);return{p:s(c,h,u+.015),u:[h,c],a:[zt(-.75,-.45,c)*(1-zt(-.12,-.02,c)*0)+zt(i.w-.5,i.w-.28,Math.abs(h))*.9,0,1,1]}},e);for(let l of[-1,1])ua(22,3,(o,c)=>{let h=-i.L*1.04+o*i.L*1.04,u=Math.max(0,h<-i.L?0:a(h)),f=c,d=l*(i.w+f*(.25+u*.42));return{p:s(h,d,dt(u+.015,-.25,f)),u:[d+f*u,h],a:[0,0,0,dt(1,.72,f)]}},e);ua(1,14,(l,o)=>{let c=(o*2-1)*(i.w+l*(.25+i.H*.42)),h=dt(i.H+.015,-.25,l);return{p:s(l*.28,c,h),u:[c,l*i.H],a:[0,0,0,dt(.95,.62,l)]}},e)}return Nh(e)}function yd(r,t){let e={p:[],u:[],a:[],i:[]},i=[];for(let c=0;c<=6;c++)i.push(c/6*r.F);for(let c=1;c<=15;c++)i.push(r.F+(r.Q-r.F)*c/15);let n=[...i.slice(1).reverse().map(c=>-c),...i],s=r.a0-6,a=r.a1+3,l=118,o={};ua(l,n.length-1,(c,h,u,f)=>{let d=s+(a-s)*c,m=n[f];r.pt(d,m,o);let x=Math.abs(m),p=r.k(d),v=Math.abs((d+3)%18-9);return{p:[o.x,o.y,o.z],u:[m,d],a:[p>.3?Math.max(zt(r.Q-.55,r.Q-.28,x),zt(.34,.12,Math.abs(v-9)*1)*zt(r.F+2,r.F+4,x)*.8):0,0,1-zt(r.F,r.F+5,x)*.6,dt(1,.8,zt(r.Q,0,x)*p)]}},e);for(let c of[-1,1])ua(l,5,(h,u)=>{let f=s+(a-s)*h,d=r.k(f),m=u*13,x=r.x+c*(r.hw*(d>.01,1)+m),p=r.deck(f)+(d>.02?.02:-.05)-Math.max(0,m-8.5)**2*.07;return r.pt(f,c*r.Q,o),{p:[u===0?o.x:x,u===0?o.y:p,r.z+f],u:[x,f],a:[u<.01?.9*zt(.3,.5,d):0,0,.8,1]}},e);return Nh(e)}var be=(r,t,e,i=0,n=0,s=0)=>new kt().makeRotationFromEuler(new Vi(n,i,s,"YXZ")).setPosition(r,t,e),vt={wood:[.23,.125,.06],wood2:[.33,.19,.095],dark:[.045,.045,.05],steel:[.42,.44,.47],white:[.85,.87,.9],red:ui(14168879),blue:ui(1859540),orange:ui(16738847),snow:[.88,.91,.95],warm:[1,.56,.2],cool:[.75,.88,1],glass:[1,.72,.38]};function hs(r,t,e,i,n,s,a={}){let l=(C,I,z=0)=>{let O=e.x+C*e.tz+z*e.tx,L=e.z-C*e.tx+z*e.tz;return yt(O,t.g.sample(O,L)+I,L)},o=a.h||6.2,c=.62,h=[],u=Math.min(l(i,0).y,l(-i,0).y),f=l(0,o).y;for(let[C,I]of[[i,-.4],[i,2],[i*.985,o*.62],[i*.9,o*.9],[i*.74,o]]){let z=l(C,0);h.push(yt(z.x,C===i&&I<0?z.y+I:dt(z.y+I,f-(o-I),Math.min(1,I/o)),z.z))}let d=[...h,...h.slice().reverse().map((C,I)=>{let z=[i*.74,i*.9,i*.985,i,i][I],O=l(-z,0),L=[o,o*.9,o*.62,2,-.4][I];return yt(O.x,L<0?O.y+L:dt(O.y+L,f-(o-L),Math.min(1,L/o)),O.z)})],m=new Br(d).getPoints(48),x=yt(e.tx,0,e.tz),p=m.map((C,I)=>{let z=yt().subVectors(m[Math.min(I+1,48)],m[Math.max(I-1,0)]).normalize();return[x.clone(),yt().crossVectors(z,x).normalize()]});r.tube(m,c,s,{n:14,r:.42,frame:p,band:C=>Math.floor(C*16)&1?s:a.col2||vt.white});let v=l(i*.78,0),M=l(-i*.78,0),g=f+.05,y=a.sh||1.75,b=v.distanceTo(M),S=Math.min(b,y*5.6)/b,A=yt(-e.tx,0,-e.tz).multiplyScalar(c+.08),_=(C,I,z)=>yt(dt(v.x,M.x,C)+A.x*z,I,dt(v.z,M.z,C)+A.z*z),E=(C,I,z,O,L,U,N,B=0)=>{let q=L*(1+B);L>0?r.quad(_(C,z,q),_(I,z,q),_(I,O,q),_(C,O,q),U,{uv:N,r:.55}):r.quad(_(I,z,q),_(C,z,q),_(C,O,q),_(I,O,q),U,{uv:N,r:.55})},R=a.bg||s;for(let C of[1,-1]){let I=C>0?n:a.back||n;E(0,1,g-y,g,C,R),E(.5-S/2,.5+S/2,g-y,g,C,[1,1,1],We[I],.02);let z=(1-S)/2,O=Math.min(z*.82,y*.56*6.9/b);if(z*b>2.4)for(let L of[z/2,1-z/2]){let U=O*b/6.9/2;E(L-O/2,L+O/2,g-y/2-U,g-y/2+U,C,[1,1,1],We.ft,.02)}}}function Dl(r,t,e,i,n,s,a,l=.95){let o=Math.sin(n),c=Math.cos(n),h=g=>{let y=e+o*g,b=i+c*g;return yt(y,t.g.sample(y,b),b)},u=h(0),f=h(s);for(let g of[u,f])r.tube([g.clone().add(yt(0,-.2,0)),g.clone().add(yt(0,l+.12,0))],.025,vt.steel,{n:5,r:.4,m:.6});r.quad(u.clone().add(yt(0,.08,0)),f.clone().add(yt(0,.08,0)),f.clone().add(yt(0,l,0)),u.clone().add(yt(0,l,0)),[1,1,1],{uv:We[a],r:.6,wv:[0,0,.1,.1]});let[d,m,x,p]=We[a],v=[d+x,m,-x,p],M=yt(c,0,-o).multiplyScalar(.02);r.quad(f.clone().add(yt(0,.08,0)).add(M),u.clone().add(yt(0,.08,0)).add(M),u.clone().add(yt(0,l,0)).add(M),f.clone().add(yt(0,l,0)).add(M),[1,1,1],{uv:We[a],r:.6,wv:[0,0,.1,.1]})}function zh(r,t,e,i,n,s,a,l=vt.orange){let c={},h=null;for(let u=i;u<=n;u+=3.2){e.at(u,c);let f=s*(c.w+a),d=c.x+f*c.tz,m=c.z-f*c.tx,x=t.g.sample(d,m),p=yt(d,x,m);if(r.tube([yt(d,x-.2,m),yt(d,x+1.45,m)],.022,vt.red,{n:5,r:.4}),h)for(let v=0;v<6;v++){let M=.18+v*.22;r.tube([h.clone().add(yt(0,M,0)),h.clone().lerp(p,.5).add(yt(0,M-.06,0)),p.clone().add(yt(0,M,0))],.009,l,{n:3,r:.8})}if(h)for(let v=1;v<13;v++){let M=h.clone().lerp(p,v/13);r.tube([M.clone().add(yt(0,.14,0)),M.clone().add(yt(0,1.28,0))],.008,l,{n:3,r:.8})}h=p}}function _d(r,t,e,i,n,s={}){let a=t.g.sample(e,i)-.3,l=s.w||9,o=s.d||7,c=s.h||3.4,h=s.roof||3,u=He(e*7+i*3|0),f=(g,y,b,S=0)=>be(e,a,i,n).multiply(be(g,y,b,S));r.box(f(0,.5,0),l+.3,1.2,o+.3,[.2,.19,.19],{r:.95,w:-1}),r.box(f(0,c/2+1,0),l,c,o,s.col||vt.wood2,{r:.85});for(let g=0;g<9;g++)r.box(f(0,1.2+g*c/9,o/2+.06),l+.34,c/9*.8,.16,g&1?vt.wood:vt.wood2,{r:.85}),r.box(f(0,1.2+g*c/9,-o/2-.06),l+.34,c/9*.8,.16,g&1?vt.wood2:vt.wood,{r:.85});let d=(g,y,b)=>yt(g,y,b).applyMatrix4(be(e,a,i,n)),m=1,x=l/2+m,p=o/2+m,v=c+.75,M=v+h;for(let g of[1,-1]){let y=(A,_,E)=>d(g*(x*(1-A)),dt(v,M,A)+E,_);r.quad(y(0,g*p,0),y(0,-g*p,0),y(1,-g*p,0),y(1,g*p,0),vt.wood,{r:.9});let b=6,S=A=>.42+.16*Math.sin(A*3.1);for(let A=0;A<b;A++){let _=A/b,E=(A+1)/b,R=.28;r.quad(y(_-(A?0:.04),g*(p+R),S(_)*(A?1:.55)),y(_-(A?0:.04),-g*(p+R),S(_)*(A?1:.55)),y(E,-g*(p+R),S(E)),y(E,g*(p+R),S(E)),vt.snow,{r:.85})}r.quad(y(-.04,g*(p+.28),0),y(-.04,-g*(p+.28),0),y(-.04,-g*(p+.28),.25),y(-.04,g*(p+.28),.25),vt.snow,{r:.85});for(let A of[1,-1])r.quad(y(0,A*(p+.28),-.05),y(1,A*(p+.28),-.05),y(1,A*(p+.28),.55),y(0,A*(p+.28),.4),vt.snow,{r:.85})}for(let g of[1,-1]){r.quad(d(-l/2,c+1,g*o/2),d(l/2,c+1,g*o/2),d(0,M-.1,g*o/2),d(0,M-.1,g*o/2),vt.wood2,{r:.85});for(let y of[-l*.28,l*.28])r.box(f(y,2.6,g*(o/2+.1)),1.5,1.25,.14,vt.white,{r:.6}),r.box(f(y,2.6,g*(o/2+.13)),1.26,1,.14,vt.glass,{r:.2,e:.62}),r.box(f(y,2.6,g*(o/2+.17)),.07,1,.12,vt.white,{r:.6}),r.box(f(y,3.36,g*(o/2+.2)),1.7,.14,.3,vt.snow,{r:.85});r.box(f(0,5+(c-3.4),g*(o/2+.1)),.95,.9,.14,vt.glass,{r:.2,e:.62})}return r.box(f(0,1.95,o/2+.12),1.2,2.2,.14,[.3,.06,.04],{r:.6}),r.box(f(l*.28,M-.2,-o*.2),.9,2.6,.9,[.22,.2,.19],{r:.95,w:-1}),r.box(f(l*.28,M+1.2,-o*.2),1.1,.3,1.1,vt.snow,{r:.85}),t.addSolid(e,i,Math.max(l,o)*.55,9),{smoke:d(l*.28,M+1.4,-o*.2)}}function Md(r,t,e,i,n={}){let s=t.g.sample(e,i);if(n.stone){r.box(be(e,s+.15,i),.7,.5,.7,[.34,.34,.35],{r:.95,w:-1}),r.tube([yt(e,s,i),yt(e,s+1,i)],.17,[.36,.36,.37],{n:8,r:.95}),r.box(be(e,s+1.35,i),.55,.62,.55,vt.warm,{e:.9,r:.5});for(let[l,o]of[[1,1],[1,-1],[-1,1],[-1,-1]])r.box(be(e+l*.27,s+1.35,i+o*.27),.09,.66,.09,[.34,.34,.35],{r:.95});return r.box(be(e,s+1.72,i),.95,.14,.95,[.34,.34,.35],{r:.95,w:-1}),r.blob(yt(e,s+1.78,i),.52,.24,.52,vt.snow,{lo:0}),yt(e,s+1.35,i)}r.tube([yt(e,s-.3,i),yt(e,s+2.7,i)],.06,vt.wood,{n:6,r:.9}),r.tube([yt(e,s+2.6,i),yt(e+(n.ax||.5),s+2.6,i+(n.az||0))],.04,vt.wood,{n:5,r:.9});let a=yt(e+(n.ax||.5),s+2.18,i+(n.az||0));return r.box(be(a.x,a.y,a.z),.26,.38,.26,vt.warm,{e:.95,r:.4}),r.box(be(a.x,a.y+.24,a.z),.38,.08,.38,vt.dark,{r:.5}),r.blob(yt(a.x,a.y+.28,a.z),.19,.1,.19,vt.snow,{lo:0,n:7,m2:3}),a}function bd(r,t,e,i,n,s=9){let a=t.g.sample(e,i);r.tube([yt(e,a-.5,i),yt(e,a+s,i)],[.14,.09],vt.steel,{n:7,r:.4,m:.7});let l=Math.sin(n),o=Math.cos(n),c=yt(e+l*.3,a+s,i+o*.3);for(let h=-1;h<=1;h++)r.box(be(c.x+o*h*.8,c.y,c.z-l*h*.8,n,.5),.66,.5,.22,vt.dark,{r:.5}),r.box(be(c.x+o*h*.8+l*.13,c.y-.06,c.z-l*h*.8+o*.13,n,.5),.56,.4,.06,vt.cool,{e:1.25,r:.3});return c}function Sd(r,t,e,i){let n=d=>{let m=e.x+d*e.tz,x=e.z-d*e.tx;return yt(m,t.g.sample(m,x),x)},s=ui(12857375),a=n(i),l=n(-i),o=Math.max(a.y,l.y)+7.2;for(let d of[a,l])r.tube([yt(d.x,d.y-.5,d.z),yt(dt(d.x,e.x,.03),o,dt(d.z,e.z,.03))],[.46,.4],s,{n:12,r:.55}),r.tube([yt(d.x,d.y-.3,d.z),yt(d.x,d.y+.7,d.z)],.56,vt.dark,{n:12,r:.7}),t.addSolid(d.x,d.z,.5,8);let c=(d,m)=>yt(dt(a.x,l.x,d),o+m,dt(a.z,l.z,d)),h=[],u=[];for(let d=0;d<=12;d++){let m=dt(-.16,1.16,d/12),x=Math.abs(d/6-1);h.push(c(m,.55+x**2.5*.75)),u.push(c(m,1.18+x**2.5*.75))}r.tube(h,.42,vt.dark,{n:8,r:.5}),r.tube(h.map(d=>d.clone().add(yt(0,-.42,0))),.36,s,{n:8,r:.55}),r.tube(u,.4,vt.snow,{n:8,r:.85}),r.tube([c(-.08,-1.5),c(1.08,-1.5)],.3,s,{n:8,r:.55});let f=be(...c(.5,-.6).toArray(),Math.atan2(e.tx,e.tz));r.box(f,1.5,1.5,.25,vt.dark,{r:.5,front:We.kanji,back:We.kanji})}function wd(r,t,e,i,n=1){let s=h=>{let u=e.x+h*e.tz,f=e.z-h*e.tx;return yt(u,t.g.sample(u,f),f)},a=s(i),l=s(-i);for(let h of[a,l])r.tube([yt(h.x,h.y-.4,h.z),yt(h.x,h.y+6.4,h.z)],[.1,.06],vt.wood,{n:6,r:.9}),t.addSolid(h.x,h.z,.15,7);let o=Math.round(i*2/.62),c=[];for(let h=0;h<=o;h++){let u=h/o,f=1.5*4*u*(1-u);c.push(yt(dt(a.x,l.x,u),dt(a.y,l.y,u)+6.2-f,dt(a.z,l.z,u)))}r.tube(c,.012,vt.dark,{n:3,r:.8});for(let h=0;h<o;h++){let u=c[h].clone().lerp(c[h+1],.08),f=c[h].clone().lerp(c[h+1],.92),d=.62;r.quad(u.clone().add(yt(0,-d,0)),f.clone().add(yt(0,-d,0)),f,u,[1,1,1],{uv:We["p"+(h+n)%5],r:.8,wv:[1.1,1.1,.12,.12]})}}function Td(r,t,e,i,n){let s=He(n),a=[s()*9,s()*9,s()*9],l=r.p.length/3,o=30,c=14;for(let h=0;h<=o;h++){let u=h/o*Math.PI,f=-Math.cos(u)*(i+3.2),d=Math.sin(u)**.72*8.6;for(let m=0;m<=c;m++){let x=m/c*Math.PI*2,p=Math.sin(u*5+a[0])*.5+Math.sin(x*3+u*9+a[1])*.35+Math.sin(x*5-u*13+a[2])*.22,v=2.3+p*.7+(1-Math.sin(u))*1.5,M=Math.cos(x)*v,g=Math.sin(x)*v*1.55,y=f+Math.cos(u)*-M,b=e.x+y*e.tz+g*e.tx,S=e.z-y*e.tx+g*e.tz,A=e.x+f*e.tz,_=e.z-f*e.tx;r.p.push(b,t.g.sample(A,_)-1.2+d+Math.sin(u)*M,S),r.u.push(u*6,x*2),r.a.push(0,0,0,1)}}for(let h=0;h<o;h++)for(let u=0;u<c;u++){let f=l+h*(c+1)+u;r.i.push(f,f+1,f+c+1,f+1,f+c+2,f+c+1)}for(let h of[-1,1])for(let u=0;u<3;u++){let f=h*(i+3+u*.6),d=e.x+f*e.tz,m=e.z-f*e.tx;t.addSolid(d+e.tx*(u-1)*2,m+e.tz*(u-1)*2,1.7,5)}}function Ad(r,t,e,i,n,s){let a=He(s),l=r.p.length/3,o=9,c=6,h=[a()*9,a()*9],u=[(a()-.5)*.7,(a()-.5)*.7],f=t.g.sample(e,i)-1;for(let m=0;m<=c;m++)for(let x=0;x<=o;x++){let p=m/c,v=x/o*Math.PI*2,M=n*(1-p*.35)*(.72+.28*Math.sign(Math.sin(v*2.5+h[0]))*.6+.16*Math.sin(v*5+p*6+h[1]))*(m===c?.55:1);r.p.push(e+Math.cos(v)*M+u[0]*p*n,f+p*n*2.1+(m===c?.2:0),i+Math.sin(v)*M*.85+u[1]*p*n),r.u.push(v*2,p*n),r.a.push(0,0,0,1)}for(let m=0;m<c;m++)for(let x=0;x<o;x++){let p=l+m*(o+1)+x;r.i.push(p,p+o+1,p+1,p+1,p+o+1,p+o+2)}let d=r.p.length/3;r.p.push(e+u[0]*n,f+n*2.1+.3,i+u[1]*n),r.u.push(0,0),r.a.push(0,0,0,1);for(let m=0;m<o;m++)r.i.push(l+c*(o+1)+m,d,l+c*(o+1)+m+1);t.addSolid(e,i,n*.9,n*2)}var Ed=Nh;function Cd(r,t){return new Wt({glslVersion:oe,side:pe,uniforms:{...r,tFa:{value:t.face},tSn:{value:t.snow}},vertexShader:Ot+"out vec3 vP,vN;void main(){vP=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Ot+Oe+`in vec3 vP,vN;layout(location=0) out vec4 o;uniform sampler2D tFa,tSn;
void main(){vec3 N=normalize(vN),V=normalize(uCam-vP);if(dot(N,V)<0.)N=-N;vec3 w=abs(N);w/=w.x+w.y+w.z;vec3 q=texture(tFa,vP.zy/vec2(21.,-21.)).rgb*w.x+texture(tFa,vP.xy/vec2(21.,-21.)).rgb*w.z+texture(tFa,vP.xz/21.).rgb*w.y;vec3 n2=normalize(N+(vec3(q.x-.5,q.y-.5,q.x-.5))*1.1);float sn=smoothstep(.45,.75,n2.y+(vn(vP.xz*.7)-.5)*.5);
 float sh=shadow(vP+N*.15,1.,ign(gl_FragCoord.xy)*6.28,1.);float nl=dot(n2,uSun),nv=sat(dot(n2,V));float thick=sat(q.z*1.1);vec3 deep=mix(vec3(.05,.30,.52),vec3(.42,.78,.92),thick);vec3 c=deep*(uSunC*(sat(nl*.7+.3)*sh*.75+pow(sat(dot(-V,uSun)),3.)*.55)+irr(n2)*1.05);vec3 H=normalize(uSun+V);c+=uSunC*sh*ggx(sat(dot(n2,H)),.16)*.05;c+=envL(reflect(-V,n2),1.5)*(.04+.7*pow(1.-nv,5.));vec3 s=vec3(.92,.94,.965)*(uSunC*sat(nl)*sh+irr(N));o=vec4(air(mix(c,s,sn),vP),1.);}`})}function kh(r,t,e,i=2.2){let n=new gi;n.setAttribute("position",new Ft(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),n.setIndex([0,1,2,2,1,3]),n.setAttribute("iP",new mi(new Float32Array(t.flatMap(a=>[a.x,a.y,a.z,a.s||1])),4)),n.instanceCount=t.length;let s=new Zt(n,new Wt({glslVersion:oe,transparent:!0,depthWrite:!1,blending:Wr,uniforms:{...r,uC:{value:new D(...e)},uS:{value:i}},vertexShader:Ot+"in vec4 iP;uniform float uS;uniform vec3 uCam;out vec2 v;out float vF;void main(){v=position.xy;vec4 p=viewMatrix*vec4(iP.xyz,1.);float d=length(p.xyz);p.xyz*=1.-.6/max(d,1.);p.xy+=position.xy*uS*iP.w*(1.+d*.006);vF=exp(-d*.0035);gl_Position=projectionMatrix*p;}",fragmentShader:Ot+"in vec2 v;in float vF;uniform vec3 uC;layout(location=0) out vec4 o;void main(){float r=length(v);float a=pow(max(0.,1.-r),3.)*.55+exp(-r*r*70.)*1.6;o=vec4(uC*a*vF,1.);}"}));return s.frustumCulled=!1,s.renderOrder=60,s}var Bh=()=>{let r=new gi;return r.setAttribute("position",new Ft(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),r.setIndex([0,1,2,2,1,3]),r.instanceCount=0,r},yn=(r,t,e,i)=>{let n=new mi(new Float32Array(e*i),i);return n.setUsage(rs),r.setAttribute(t,n),n},kn=(r,t)=>{r.clearUpdateRanges(),r.addUpdateRange(0,t*r.itemSize),r.needsUpdate=!0},Ul=class{constructor(t,e){this.E=t;let i=this.S=t.q.sh>=2048?2048:t.q.sh>=1536?1536:1024;this.rt=new Pe(i,i,{format:Un,type:$e,depthBuffer:!1,generateMipmaps:!1,minFilter:ae,magFilter:ae,wrapS:li,wrapT:li}),this.rt.scissorTest=!0,this.tiles=new Map,this.own=new Array(144).fill(null),this.live=[],this.cx=1e9;let n=this.geo=Bh();this.cap=1400,this.a=yn(n,"iA",this.cap,4),this.w=yn(n,"iW",this.cap,4),this.o=yn(n,"iO",this.cap,2),this.sz={value:1/96},this.mesh=new Zt(n,new Wt({glslVersion:oe,depthTest:!1,depthWrite:!1,transparent:!0,side:pe,uniforms:{uSz:this.sz},vertexShader:Ot+"in vec4 iA,iW;in vec2 iO;uniform float uSz;out float vX;out vec3 vW;void main(){vec2 a=iA.xy,b=iA.zw,d=b-a;float l=max(length(d),1e-4);d/=l;vec2 n=vec2(d.y,-d.x);float e=iW.x*.35;vec2 p=mix(a-d*e,b+d*e,position.y*.5+.5)+n*(position.x*2.2*iW.x+iW.w);vX=position.x*2.2;vW=iW.xyz;vec2 c=(p-iO)*uSz*2.-1.;gl_Position=vec4(c,0.,1.);}",fragmentShader:Ot+"in float vX;in vec3 vW;layout(location=0) out vec4 o;void main(){float x=abs(vX);float g=smoothstep(1.05,.72,x),r=smoothstep(.72,1.18,x)*smoothstep(2.2,1.3,x);float v=.5+.5*vW.y*g-.5*vW.z*r*(1.-g);o=vec4(v,0.,0.,max(g*.95,r*.8*step(.01,vW.z)));}"})),this.mesh.frustumCulled=!1,this.sc=new yi,this.sc.add(this.mesh),this.cam=new Li(-1,1,1,-1,0,1),this.old(e),t.ground.U.tTr.value=this.rt.texture}put(t,e,i,n,s,a,l,o,c=0){t.push(e,i,n,s,a,l,o,c)}old(t){let e=He(77),i=(n,s,a,l,o,c,h)=>{let u=Math.floor((Math.min(n,a)-.6)/8),f=Math.floor((Math.max(n,a)+.6)/8),d=Math.floor((Math.min(s,l)-.6)/8),m=Math.floor((Math.max(s,l)+.6)/8);for(let x=d;x<=m;x++)for(let p=u;p<=f;p++){let v=p+x*8192,M=this.tiles.get(v);M||this.tiles.set(v,M=[]),M.length<1440&&M.push(n,s,a,l,o,c,h,0)}};for(let n in t.tracks){let s=t.tracks[n],a=(s.n-1)*s.ds,l={},o=n==="run"?17:n==="pipe"?0:9;for(let c=0;c<o;c++){let h=n==="run"&&c>9,u=e()<.5?-1:1,f=1.2+e()*3.6,d=26+e()*46,m=e()*9,x=(e()*2-1)*.62,p=.1+e()*.05,v=h?.75:.3+e()*.3,M,g,y=h?e()*a*.85:0,b=h?y+120+e()*420:a;for(let S=y;S<b;S+=1.6){s.at(Math.min(S,a),l);let A=h?u*(l.w+5+zt(0,40,S-y)*zt(0,40,b-S)*(5+9*(c*.37%1)))+Math.sin(S/d*6.28+m)*f*.9:x*l.w+Math.sin(S/d*6.28+m+Math.sin(S*.013+c)*1.4)*f,_=l.x+A*l.tz,E=l.z-A*l.tx;M!=null&&i(M,g,_,E,p*(h?1.5:1),v,v*.6),M=_,g=E}}}}seg(t,e,i,n,s,a,l,o=0){let c=(t+i)/2,h=(e+n)/2,u=96,f=Math.floor(c/u)*u,d=Math.floor(h/u)*u,m=this.live;for(let x of[-1,0,1])for(let p of[-1,0,1]){let v=f+x*u,M=d+p*u;c+1<v||c-1>v+u||h+1<M||h-1>M+u||m.push(t,e,i,n,s,a,l,o,v,M)}}draw(t,e,i,n){let s=this.a.array,a=this.w.array,l=this.o.array;i=Math.min(i,this.cap);for(let o=0;o<i;o++){let c=o*e,h=o*4;s[h]=t[c],s[h+1]=t[c+1],s[h+2]=t[c+2],s[h+3]=t[c+3],a[h]=t[c+4],a[h+1]=t[c+5],a[h+2]=t[c+6],a[h+3]=t[c+7],l[o*2]=n?n[0]:t[c+8],l[o*2+1]=n?n[1]:t[c+9]}this.geo.instanceCount=i,kn(this.a,i),kn(this.w,i),kn(this.o,i),this.E.r.render(this.sc,this.cam)}update(t,e){let i=this.E.r,n=this.S,s=n/12,a=Math.round(t/8),l=Math.round(e/8);if(this.E.ground.U.uTr.value.set(a*8,l*8,1/96,1/n),a!==this.cx||l!==this.cz){this.cx=a,this.cz=l,this.sz.value=1/8,i.setClearColor(8421504,1);for(let c=l-6;c<l+6;c++)for(let h=a-6;h<a+6;h++){let u=(h%12+12)%12,f=(c%12+12)%12,d=h+c*8192,m=f*12+u;if(this.own[m]===d)continue;this.own[m]=d;let x=Math.round(u*s),p=Math.round(f*s),v=Math.round((u+1)*s),M=Math.round((f+1)*s);this.rt.viewport.set(x,p,v-x,M-p),this.rt.scissor.set(x,p,v-x,M-p),i.setRenderTarget(this.rt),i.clear(!0,!1,!1);let g=this.tiles.get(d);g&&g.length&&this.draw(g,8,g.length/8,[h*8,c*8])}}this.live.length&&(this.sz.value=1/96,this.rt.viewport.set(0,0,n,n),this.rt.scissor.set(0,0,n,n),i.setRenderTarget(this.rt),this.draw(this.live,10,this.live.length/10),this.live.length=0)}dispose(){this.rt.dispose(),this.geo.dispose(),this.mesh.material.dispose()}},zn;function ax(){if(zn)return zn;let r=256,t=512,e=new Uint8Array(t*t*4),i=He(5),n=new Float32Array(4096);for(let l=0;l<4096;l++)n[l]=i();let s=(l,o)=>n[(l&63)+(o&63)*64&4095],a=(l,o)=>{let c=Math.floor(l),h=Math.floor(o),u=l-c,f=o-h;return u=u*u*(3-2*u),f=f*f*(3-2*f),dt(dt(s(c,h),s(c+1,h),u),dt(s(c,h+1),s(c+1,h+1),u),f)};for(let l=0;l<4;l++)for(let o=0;o<r;o++)for(let c=0;c<r;c++){let h=(c+.5)/r*2-1,u=(o+.5)/r*2-1,f=3+l*17,d=0,m=.5,x=2.1,p=a(h*1.6+f,u*1.6+9)-.5,v=a(h*1.6+f+5,u*1.6+3)-.5;for(let A=0;A<5;A++){let _=a((h+p*.5)*x+f*1.7+A*7,(u+v*.5)*x+A*3);d+=m*(A<2?1-_:dt(1-_,Math.abs(_*2-1),.45)),m*=.56,x*=2.07}let M=Math.hypot(h+p*.5,u+v*.5),g=Math.max(0,1-M*M*1.45),y=gt(Math.pow(g,1.35)*(1.34-d*1.55),0,1),b=Math.min(1,(1-Math.max(Math.abs(h),Math.abs(u)))*8),S=(((l>>1)*r+o)*t+(l&1)*r+c)*4;e[S]=e[S+1]=e[S+2]=y*b*255,e[S+3]=255}return zn=new Kn(e,t,t),zn.magFilter=ae,zn.minFilter=ii,zn.generateMipmaps=!0,zn.colorSpace=Ke,zn.needsUpdate=!0,zn}var ox=Ot+`in vec4 iP,iC,iV;uniform vec3 uCam;out vec2 vU,vQ;out vec3 vP;out vec4 vC;out vec2 vS;uniform vec3 uSun;
void main(){vec4 v=viewMatrix*vec4(iP.xyz,1.);vec2 q=position.xy;float a=iC.y*6.2831853+iV.w;vec3 vv=mat3(viewMatrix)*iV.xyz;if(iC.w>.5){vec2 d=vv.xy*.018;float l=length(d);vec2 t=l>1e-5?d/l:vec2(0.,1.);v.xy+=t*q.y*(iP.w+l)+vec2(-t.y,t.x)*q.x*iP.w;}else{v.xy+=vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a))*iP.w;}
 float k=floor(fract(iC.y*7.31)*4.);vU=(vec2(mod(k,2.),floor(k*.5))+.5+q*.5)*.5;vQ=q;vP=(inverse(viewMatrix)*v).xyz;vC=iC;vec3 s=mat3(viewMatrix)*uSun;vS=vec2(s.x*cos(a)+s.y*sin(a),-s.x*sin(a)+s.y*cos(a));gl_Position=projectionMatrix*v;}`,lx=Ot+Oe+`in vec2 vU,vQ,vS;in vec3 vP;in vec4 vC;layout(location=0) out vec4 o;uniform sampler2D tP;uniform float uBig;
void main(){float a;vec3 c;vec3 am=irr(vec3(0.,1.,0.))*.75+irr(vec3(0.,-1.,0.))*.25+glow(vP)*.8;float sh=shadow(vP,1.,ign(gl_FragCoord.xy)*6.28,1.);vec3 V=normalize(uCam-vP);float fw=pow(sat(dot(-V,uSun)),4.);
 if(vC.w>.5){float r=length(vQ);a=vC.x*smoothstep(1.,.2,r);c=vec3(.95)*(uSunC*sh*(.55+1.6*fw)+am);}
 else{float d=texture(tP,vU).r,e=texture(tP,vU+vS*.035*mix(1.,1.7,uBig)).r;float lit=sat(.66+(d-e)*mix(1.8,2.6,uBig));a=vC.x*mix(d*1.25,smoothstep(.02,.62,d),uBig);c=vec3(.95,.962,.978)*(uSunC*mix(mix(.45,1.,sh),sh,uBig)*lit*(mix(.84,.72,uBig)+.9*fw)+am*mix(.98+.10*lit,.72+.28*lit,uBig));if(uBig>.5){float hh=sat((vP.y-vC.z)/24.);c*=mix(.50,1.06,hh)*mix(.78,1.12,sat(.5+(d-e)*3.));}}
 a*=smoothstep(0.,mix(.10,2.5,uBig),vP.y-vC.z);a*=smoothstep(mix(.25,2.5,uBig),mix(1.1,15.,uBig),length(uCam-vP));if(a<.004)discard;o=vec4(air(c,vP)*a,a);}`,da=class{constructor(t,e,i={}){this.E=t,this.n=e,this.big=i.big?1:0;let n=this.g=Bh();this.P=yn(n,"iP",e,4),this.C=yn(n,"iC",e,4),this.V=yn(n,"iV",e,4),this.p=Array.from({length:e},()=>({l:0})),this.i=0,this.live=[],this.sort=!!i.big,this.drag=i.drag??2.6,this.fall=i.fall??1.5,this.mesh=new Zt(n,new Wt({glslVersion:oe,transparent:!0,depthWrite:!1,blending:qr,blendSrc:Xr,blendDst:ys,uniforms:{...t.U,tP:{value:ax()},uBig:{value:this.big}},vertexShader:ox,fragmentShader:lx})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=i.order||70,t.scene.add(this.mesh)}add(t,e,i,n,s,a,l,o,c,h,u,f,d){let m=this.p[this.i=(this.i+1)%this.n];m.x=t,m.y=e,m.z=i,m.vx=n,m.vy=s,m.vz=a,m.s=l,m.l=m.L=o,m.a=c,m.k=h,m.gy=u-t*f-i*d,m.gx=f,m.gz=d,m.r=Math.random(),m.w=(Math.random()-.5)*1.4,m.t=0}update(t,e){let i=this.P.array,n=this.C.array,s=this.V.array,a=0,l=this.live;l.length=0;for(let o of this.p){if(o.l<=0||(o.l-=t,o.l<=0))continue;o.t+=t;let c=Math.exp(-(o.k?.8:this.drag)*t);o.vx*=c,o.vz*=c,o.vy=o.vy*c-(o.k?8.5:this.fall)*t,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t;let h=o.gy+o.gx*o.x+o.gz*o.z;if(o.y<h+.02){if(o.k){o.l=0;continue}o.y=h+.02,o.vy=Math.abs(o.vy)*.1}o.g=h,this.sort&&(o.d=(o.x-e.x)**2+(o.y-e.y)**2+(o.z-e.z)**2),l.push(o)}this.sort&&l.sort((o,c)=>c.d-o.d);for(let o of l){let c=o.t/o.L,h=a++*4;i[h]=o.x,i[h+1]=o.y,i[h+2]=o.z,i[h+3]=o.k?o.s:o.s*(.35+1.5*Math.sqrt(c)),n[h]=o.a*(o.k?1-c*c:Math.min(1,c*14)*Math.pow(1-c,1.4)),n[h+1]=o.r,n[h+2]=o.k?o.g-1:o.g,n[h+3]=o.k,s[h]=o.vx,s[h+1]=o.vy,s[h+2]=o.vz,s[h+3]=o.w*o.t}this.g.instanceCount=a,a&&(kn(this.P,a),kn(this.C,a),kn(this.V,a)),this.mesh.visible=a>0}dispose(){this.E.scene.remove(this.mesh),this.g.dispose(),this.mesh.material.dispose()}},pa=class{constructor(t,e={}){this.E=t;let i=e.n||1600,n=this.g=Bh(),s=yn(n,"iS",i,4),a=He(9);for(let o=0;o<i*4;o++)s.array[o]=a();s.needsUpdate=!0,n.instanceCount=i,this.cv={value:new D},this.pc=null;let l=e.box||[34,22,34];this.mesh=new Zt(n,new Wt({glslVersion:oe,transparent:!0,depthWrite:!1,blending:qr,blendSrc:Xr,blendDst:ys,uniforms:{...t.U,uCV:this.cv,uB:{value:new D(...l)},uD:{value:e.dust?1:0},uW:{value:new D(...e.wind||[.7,-1.3,.3])},uSz:{value:e.size||.016}},vertexShader:Ot+"in vec4 iS;uniform vec3 uCam,uCV,uB,uW;uniform float uT,uD,uSz;out vec2 vQ;out float vA;out vec3 vP;void main(){vec3 p=iS.xyz*uB+uW*uT*(.7+.6*iS.w)+vec3(sin(uT*1.1+iS.w*40.),0.,cos(uT*.9+iS.x*50.))*.35;p=mod(p-uCam,uB)-uB*.5+uCam;vec4 v=viewMatrix*vec4(p,1.);vec3 rv=mat3(viewMatrix)*(uW-uCV);vec2 d=rv.xy*.011*(1.-uD);d-=v.xy/max(-v.z,.5)*rv.z*.011*(1.-uD);float l=length(d);if(l>.5){d*=.5/l;l=.5;}vec2 t=l>1e-5?d/l:vec2(0.,1.);float s=uSz*(.6+.8*iS.w);v.xy+=t*position.y*(s+l)+vec2(-t.y,t.x)*position.x*s;vQ=position.xy;vec3 e=abs(p-uCam)/(uB*.5);vA=(1.-smoothstep(.7,1.,max(e.x,max(e.y,e.z))))*smoothstep(.5,2.2,-v.z)*mix(min(1.,s*3./(s+l)+.25),1.,uD);if(uD>.5){float f=fract(iS.w*13.+uT*(.2+iS.x*.5));vA*=smoothstep(.93,1.,sin(f*6.283));}vP=p;gl_Position=projectionMatrix*v;}",fragmentShader:Ot+Oe+"in vec2 vQ;in float vA;in vec3 vP;uniform float uD;layout(location=0) out vec4 o;void main(){float r=length(vQ);float a=smoothstep(1.,.3,r)*vA;if(a<.01)discard;vec3 V=normalize(uCam-vP);float f=pow(sat(dot(-V,uSun)),3.);vec3 c=uSunC*(.45+1.4*f)+irr(vec3(0.,1.,0.));c=mix(c,uSunC*(2.+7.*f),uD);a*=mix(.85,.9,uD);o=vec4(c*a,a);}"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=80,t.scene.add(this.mesh)}update(t,e){if(this.pc&&t>0){let i=e.position.clone().sub(this.pc).divideScalar(t);i.length()<90?this.cv.value.lerp(i,.3):this.cv.value.set(0,0,0)}(this.pc||=new D).copy(e.position)}dispose(){this.E.scene.remove(this.mesh),this.g.dispose(),this.mesh.material.dispose()}},_n=class{constructor(t,e,i,n={}){this.E=t,this.n=i;let s=this.g=new gi;for(let c of["position","normal","uv","aC","aA"])s.setAttribute(c,e.attributes[c]);s.setIndex(e.index),this.A=yn(s,"iA",i,4),this.B=yn(s,"iB",i,4),s.instanceCount=0;let a={...t.U,tS:{value:fa()},uNight:{value:n.night||0},uPul:{value:n.pulse||0}},l="in vec4 iA,iB;uniform float uT;vec3 place(vec3 p,bool d){if(!d)p*=iA.w;float b=iB.y,c=cos(b),s=sin(b);if(iB.z>-9.)p=vec3(p.x*cos(iB.z)-p.y*sin(iB.z),p.x*sin(iB.z)+p.y*cos(iB.z),p.z);p=vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c);c=cos(iB.x);s=sin(iB.x);p=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);return d?p:p+iA.xyz;}",o="if(aA.w>0.){float t=uT*3.7+iA.x+position.y*1.5;p+=vec3(sin(t+position.x*2.),0.,cos(t*1.1+position.x*2.6))*aA.w*.10;}";this.mat=new Wt({glslVersion:oe,side:pe,uniforms:a,vertexShader:Ot+`in vec3 aC;in vec4 aA;out vec3 vP,vN,vC;out vec2 vU;out vec4 vA;${l}void main(){vec3 p=position;${o}vP=place(p,false);vN=place(normal,true);vC=aC*mix(1.,iB.w,step(.001,iB.w));vU=uv;vA=aA;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,fragmentShader:n.gold?Ot+Oe+hr+"uniform float uNight;in vec3 vP,vN,vC;in vec2 vU;in vec4 vA;layout(location=0) out vec4 o;void main(){vec3 N=normalize(vN),V=normalize(uCam-vP);if(!gl_FrontFacing)N=-N;float sh=shadow(vP+N*.05,1.,0.,1.);vec3 c=shade(vP,N,V,vC,vA.x,vA.y,1.,sh,0.,.1);c+=vC*(irr(vec3(0.,1.,0.))*1.1+uSunC*.42+uNight*.42)*vA.z;o=vec4(air(c,vP),1.);}":Ll(t.U,{night:n.night}).fragmentShader}),this.mesh=new Zt(s,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,t.scene.add(this.mesh),n.cast!==!1&&(this.dm=new Wt({glslVersion:oe,side:pe,uniforms:{uT:t.U.uT},vertexShader:Ot+`in vec4 aA;${l}void main(){vec3 p=position;${o}gl_Position=projectionMatrix*viewMatrix*vec4(place(p,false),1.);}`,fragmentShader:Ot+"layout(location=0) out vec4 o;void main(){o=vec4(1.);}"}),this.sm=new Zt(s,this.dm),this.sm.frustumCulled=!1,n.sh&&(this.sm.userData.sh=n.sh),t.casters.add(this.sm))}set(t,e,i,n,s,a=0,l=0,o=0,c=0){let h=this.A.array,u=this.B.array,f=t*4;h[f]=e,h[f+1]=i,h[f+2]=n,h[f+3]=s,u[f]=a,u[f+1]=l,u[f+2]=o,u[f+3]=c}done(t){this.g.instanceCount=t,this.mesh.visible=t>0,this.sm&&(this.sm.userData.on=t>0),t&&(kn(this.A,t),kn(this.B,t))}dispose(){this.E.scene.remove(this.mesh),this.sm&&(this.E.casters.remove(this.sm),this.dm.dispose()),this.g.dispose(),this.mat.dispose()}},Nl=class{constructor(t,e){this.E=t;let i=this.g=new gi;i.setAttribute("position",new Ft(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0,-1,0,1,1,0,1,-1,1,1,1,1,1]),3)),i.setIndex([4,5,6,6,5,7,0,1,2,2,1,3]),this.A=yn(i,"iP",e,4),i.instanceCount=0,this.mat=new Wt({glslVersion:oe,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:pe,uniforms:{...t.U,uNi:{value:t.env?.night?6.5:1}},vertexShader:Ot+`in vec4 iP;uniform vec3 uCam;uniform float uT;out vec2 vQ;out vec3 vP;out float vB,vS,vF;void main(){vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),u=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);float d=distance(uCam,iP.xyz),k=1.+d*.010;vB=position.z;vQ=position.xy;vS=uT*1.7+iP.x*3.1;vF=smoothstep(1.2,5.,d)*smoothstep(168.,120.,d);
 vec3 f=normalize(uCam-iP.xyz);vec3 p=vB<.5?iP.xyz+(r*position.x+u*position.y)*1.15*k-f*.25:iP.xyz+normalize(vec3(r.x,0.,r.z))*position.x*.26*k+vec3(0.,position.y*(5.+d*.085)*iP.w-.55,0.);vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:Ot+Oe+`in vec2 vQ;in vec3 vP;in float vB,vS,vF;uniform float uNi;layout(location=0) out vec4 o;void main(){float a,k;if(vB<.5){float r=length(vQ);float g=smoothstep(1.,.05,r);float c=cos(vS*.23),s=sin(vS*.23);vec2 q=mat2(c,s,-s,c)*vQ;float w=.55+.45*sin(vS*2.3);float st=(max(0.,1.-abs(q.x)*22.)*smoothstep(1.,.0,abs(q.y))+max(0.,1.-abs(q.y)*22.)*smoothstep(1.,.0,abs(q.x)))*w;a=g*g*.62;k=st;}else{float e=sat(1.-abs(vQ.x)),t=sat(1.-vQ.y);a=e*e*t*(.4+.6*t)*.60*smoothstep(0.,.06,vQ.y)*(.9+.1*sin(vS*2.+vQ.y*9.));k=0.;}
 vec3 L=(uSunC*.42+irr(vec3(0.,1.,0.))*.62)*uNi;a*=vF;k*=vF;if(a+k<.004)discard;vec3 c=vec3(1.,.55,.055)*L*1.25*a+vec3(1.,.86,.50)*L*2.6*k;o=vec4(c,a*.86);}`}),this.mesh=new Zt(i,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9,this.mesh.matrixAutoUpdate=!1,t.scene.add(this.mesh)}set(t,e,i,n,s){let a=this.A.array,l=t*4;a[l]=e,a[l+1]=i,a[l+2]=n,a[l+3]=s}done(t){this.g.instanceCount=t,this.mesh.visible=t>0,t&&kn(this.A,t)}dispose(){this.E.scene.remove(this.mesh),this.g.dispose(),this.mat.dispose()}};var cx=D,Rd=ci,vi=(r=0,t=0,e=0)=>new cx(r,t,e),Oh=Math.PI/180,Te=(r,t,e,i,n,s,a,l,o,c,h,u,f,d,m,x=.25,p=.25,v=null)=>({a:new Float32Array([r,t,e,i,n,s,a,l,o,c,h,...u,...f,...d,...m,x,p]),g:v}),Vh={ride:Te(.655,0,-.005,10,14,0,16,22,0,46,-8,[.8,-.52,.16],[.72,-.1,.66],[-.8,-.56,-.05],[-.62,-.12,.55]),toe:Te(.63,.02,.055,2,16,0,10,24,0,46,-4,[.84,-.4,.28],[.7,.05,.7],[-.84,-.38,.05],[-.7,.1,.6]),heel:Te(.575,-.01,-.085,22,10,0,20,20,0,48,-8,[.76,-.42,.46],[.62,0,.78],[-.82,-.4,.18],[-.62,.02,.74]),tuck:Te(.475,.03,-.03,34,20,0,46,24,0,40,-46,[.42,-.36,.82],[.62,.06,.78],[-.3,-.88,-.12],[.05,-.42,.88],.4,.3),brake:Te(.55,-.02,-.12,24,4,0,20,12,0,50,-6,[.9,-.1,.3],[.74,.3,.58],[-.92,-.06,.22],[-.74,.34,.55]),crouch:Te(.465,0,-.035,28,14,0,34,22,0,44,-26,[.62,-.74,-.18],[.62,-.36,.62],[-.62,-.7,-.34],[-.6,-.5,.42],.4,.4),pop:Te(.8,.01,.02,-4,14,0,-6,18,0,40,2,[.66,.52,.42],[.38,.88,.22],[-.7,.5,.3],[-.42,.86,.18],.1,.1),air:Te(.565,.01,-.01,14,14,0,18,18,0,38,-6,[.94,-.06,.2],[.82,.24,.46],[-.94,.02,.1],[-.82,.3,.42],.35,.35),spinL:Te(.55,0,-.01,14,26,0,18,42,0,40,-4,[.5,-.3,.8],[-.1,-.05,.98],[-.62,-.16,.76],[.1,.05,.98],.3,.3),spinR:Te(.55,0,-.01,14,-10,0,18,-26,0,-18,-4,[.66,-.2,.7],[0,0,1],[-.6,-.3,.72],[.05,-.05,.98],.3,.3),flip:Te(.44,0,.02,30,8,0,40,10,0,12,14,[.62,-.44,.64],[.1,-.62,.78],[-.62,-.44,.64],[-.1,-.62,.78],.35,.35),land:Te(.42,0,-.03,28,14,0,32,20,0,44,-22,[.8,-.18,.56],[.66,.14,.74],[-.8,-.16,.5],[-.66,.16,.72],.45,.45),indy:Te(.4,-.02,-.01,26,10,-4,44,10,-14,30,-18,[.72,.62,-.1],[.52,.84,.1],[-.3,-.8,.5],[-.1,-.8,.5],.42,.5,{R:[-.04,.035,.14]}),mute:Te(.4,.03,-.01,26,6,6,44,-12,14,14,-18,[.3,-.8,.5],[.1,-.8,.5],[-.74,.62,-.08],[-.5,.85,.1],.5,.42,{L:[.07,.035,.14]}),melon:Te(.4,.02,.035,8,-4,8,22,-34,20,40,0,[.55,-.8,-.2],[.1,-.9,-.4],[-.8,.52,.2],[-.56,.8,.22],.45,.4,{L:[.05,.035,-.135]}),method:Te(.375,.03,.235,-34,0,6,-16,-30,16,46,14,[.45,-.78,-.42],[.1,-.8,-.6],[-.72,.66,.22],[-.4,.9,.16],.2,.2,{L:[.12,.035,-.138]}),stale:Te(.4,-.03,.04,6,6,-8,24,34,-20,24,-4,[.82,.5,.2],[.6,.78,.2],[-.5,-.8,-.3],[-.2,-.9,-.4],.4,.5,{R:[-.12,.035,-.135]}),nose:Te(.43,.15,-.01,26,24,8,40,26,20,26,-16,[.7,-.7,.2],[.8,-.6,.1],[-.8,.56,.08],[-.6,.78,.16],.7,.25,{L:[.62,.06,.06]}),tail:Te(.43,-.15,-.01,26,-4,-8,40,-14,-20,50,-16,[.8,.56,.08],[.6,.78,.16],[-.7,-.7,.2],[-.8,-.6,.1],.25,.7,{R:[-.62,.06,.06]}),grind:Te(.55,0,-.03,22,6,0,22,14,0,46,-14,[.95,.04,.16],[.88,.28,.32],[-.95,.06,.1],[-.88,.3,.3],.35,.35),idle:Te(.775,0,0,2,6,0,4,6,0,10,0,[.36,-.93,.04],[.1,-.9,.42],[-.36,-.93,.04],[-.1,-.9,.42],.1,.1),ready:Te(.6,.05,-.01,22,18,0,26,24,0,40,-16,[.55,-.52,.64],[.42,-.22,.86],[-.6,-.62,.42],[-.32,-.34,.88],.3,.3),win:Te(.76,0,.01,-4,8,0,-8,6,0,4,12,[.52,.82,.16],[.26,.96,.08],[-.52,.82,.16],[-.26,.96,.08],.1,.1),fist:Te(.72,0,0,2,14,0,0,14,-4,16,6,[.62,.7,.3],[.1,.98,.1],[-.45,-.85,.2],[-.1,-.4,.9],.15,.15),sit:Te(.2,0,-.4,-8,0,0,34,0,0,0,-4,[.62,-.72,.2],[.28,-.52,.78],[-.62,-.72,.2],[-.28,-.52,.78],.35,.35),tumble:Te(.36,0,.03,40,0,0,48,8,0,0,-30,[.62,.2,.7],[.24,.4,.84],[-.7,.1,.64],[-.3,.3,.86],.4,.3),wave:Te(.76,0,0,0,20,0,0,24,0,12,4,[.42,-.88,.1],[.26,-.6,.74],[-.62,.74,.16],[-.36,.92,.1],.1,.1)},Gh=25,hx=.25,ie=Array.from({length:24},()=>vi()),qi=Array.from({length:6},()=>new Rd),Hh=new kt,Wh=new kt,zl=(r,t,e)=>{let i=ie[23].crossVectors(t,e);return r.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1)},kl=new kt,Bl=new kt,Fl=(r,t,e,i,n)=>{zl(kl,t,e),zl(Bl,i,n),r.setFromRotationMatrix(Bl.multiply(kl.transpose()))},Ls=class{constructor(t,e,i={}){this.mesh=t,this.B=t.bind,this.ix={},this.B.forEach((o,c)=>{this.ix[o.n]=c}),this.a=Vh.ride.a.slice(),this.vel=new Float32Array(Gh),this.tar=Vh.ride.a.slice(),this.scale=i.scale||1,this.R=this.B.map(()=>new Rd),this.X=this.B.map(()=>vi()),this.gL=0,this.gR=0,this.tL=vi(),this.tR=vi(),this.t=Math.random()*9,this.root=new kt,this.hair=[vi(),vi()],this.hv=[vi(),vi()],this.hinit=!1;let n=e.meta.foot.map(o=>vi(...o)),s=o=>vi(-o.x,o.y,o.z);this.foot={L:[n[1],n[2]],R:[s(n[1]),s(n[2])]},this.sole=e.meta.sole;let a=vi(...e.meta.palm).normalize();this.palm={L:a,R:s(a)},this.mix=[],this.look={yaw:0,pitch:0,w:0},this.stiff=1,this.shake=0;let l=(o,c)=>this.B[this.ix[c]].h.clone().sub(this.B[this.ix[o]].h);this.len={};for(let o of"LR")this.len["t"+o]=l("thigh"+o,"shin"+o).length(),this.len["s"+o]=l("shin"+o,"foot"+o).length(),this.len["u"+o]=l("uarm"+o,"farm"+o).length(),this.len["f"+o]=l("farm"+o,"hand"+o).length();this.bd={};for(let o of"LR"){let c=l("thigh"+o,"shin"+o).normalize(),h=l("shin"+o,"foot"+o).normalize(),u=vi().crossVectors(c,h).normalize(),f=l("uarm"+o,"farm"+o).normalize(),d=l("farm"+o,"hand"+o).normalize(),m=vi().crossVectors(f,d).normalize();this.bd[o]={th:c,sh:h,n:u,u:f,fo:d,na:m,thn:vi().crossVectors(u,c).normalize()}}}set(t){let e=this.tar;e.fill(0);let i=0;for(let[a,l]of t)i+=l;let n=0,s=0;for(let[a,l]of t){let o=Vh[a],c=l/i;for(let h=0;h<Gh;h++)e[h]+=o.a[h]*c;o.g&&(o.g.L&&(n+=c,this.tL.set(...o.g.L)),o.g.R&&(s+=c,this.tR.set(...o.g.R)))}this.tgl=n,this.tgr=s}snap(){this.a.set(this.tar),this.vel.fill(0),this.gL=this.tgl,this.gR=this.tgr,this.hinit=!1}kick(t,e){this.vel[t]+=e}leg(t,e,i,n,s){let a=this.len,l=a["t"+t],o=a["s"+t],c=ie[10].subVectors(i,e),h=c.length(),u=(l+o)*.996;h>u&&(h=u),c.normalize();let f=t==="L"?1:-1,d=ie[11].set(f*n,.12,1).normalize();d.addScaledVector(c,-d.dot(c)).normalize();let m=(l*l-o*o+h*h)/(2*h),x=Math.sqrt(Math.max(l*l-m*m,0)),p=ie[12].copy(e).addScaledVector(c,m).addScaledVector(d,x),v=ie[13].subVectors(p,e).normalize(),M=ie[14].copy(e).addScaledVector(c,h).sub(p).normalize(),g=ie[15].crossVectors(v,M);g.lengthSq()<1e-5&&g.crossVectors(d,c),g.normalize();let y=this.bd[t],b=this.ix;Fl(this.R[b["thigh"+t]],y.th,y.n,v,g),Fl(this.R[b["shin"+t]],y.sh,y.n,M,g),this.X[b["thigh"+t]].copy(e),this.X[b["shin"+t]].copy(p),this.X[b["foot"+t]].copy(e).addScaledVector(c,h)}arm(t,e,i,n,s,a){let l=this.ix,o=this.B,c=l["clav"+t],h=l["uarm"+t],u=l["farm"+t],f=l["hand"+t],d=this.bd[t],m=ie[0].copy(o[h].h).sub(o[c].h).applyQuaternion(this.R[c]).add(this.X[c]);this.X[h].copy(m);let x=ie[1].copy(i).normalize().applyQuaternion(e),p=ie[2].copy(n).normalize().applyQuaternion(e);if(s>.001){let M=this.len["u"+t],g=this.len["f"+t]+.055,y=ie[3].subVectors(a,m),b=y.length(),S=(M+g)*.99;b>S&&(b=S),y.normalize();let A=t==="L"?1:-1,_=ie[4].set(A*.8,.1,a.z<-.02?-.75:-.15);_.addScaledVector(y,-_.dot(y)).normalize();let E=(M*M-g*g+b*b)/(2*b),R=Math.sqrt(Math.max(M*M-E*E,0)),C=ie[5].copy(m).addScaledVector(y,E).addScaledVector(_,R),I=ie[6].subVectors(C,m).normalize(),z=ie[7].copy(m).addScaledVector(y,b).sub(C).normalize();x.lerp(I,s).normalize(),p.lerp(z,s).normalize()}let v=ie[8].crossVectors(x,p);v.lengthSq()<.002&&v.copy(this["an"+t]||v.set(0,0,1)),v.normalize(),(this["an"+t]||=vi()).lerp(v,.5).normalize(),Fl(this.R[h],d.u,d.na,x,v),Fl(this.R[u],d.fo,d.na,p,v),this.X[u].copy(m).addScaledVector(x,this.len["u"+t]),this.X[f].copy(this.X[u]).addScaledVector(p,this.len["f"+t]),this.R[f].copy(this.R[u]);{let M=ie[9].copy(this.palm[t]).applyQuaternion(this.R[f]),g=ie[3].set(t==="L"?-.45:.45,-.85,-.1);s>.5&&g.set(0,(a.z>0,.1),a.z>0?-1:1),g.addScaledVector(p,-g.dot(p)).normalize(),M.addScaledVector(p,-M.dot(p)).normalize();let y=Math.atan2(ie[4].crossVectors(M,g).dot(p),M.dot(g));y=Math.max(-1.9,Math.min(1.9,y))*.85;let b="tw"+t;this[b]=(this[b]??y)*.7+y*.3,qi[5].setFromAxisAngle(p,this[b]),this.R[f].premultiply(qi[5]),qi[5].setFromAxisAngle(p,this[b]*.4),this.R[u].premultiply(qi[5])}}child(t,e,i){this.R[t].copy(this.R[e]),i&&this.R[t].multiply(i),this.X[t].copy(this.B[t].h).sub(this.B[e].h).applyQuaternion(this.R[e]).add(this.X[e])}euler(t,e,i,n){return t.setFromEuler(new Vi(e*Oh,i*Oh,n*Oh,"YXZ"))}update(t,e){this.t+=t;let i=this.a,n=this.tar,s=this.ix,a=this.B,l=15*this.stiff,o=Math.max(1,Math.ceil(t/.012)),c=t/o;for(let R=0;R<o;R++)for(let C=0;C<Gh;C++){let I=C>=11&&C<23?l*.8:l;this.vel[C]+=(I*I*(n[C]-i[C])-1.7*I*this.vel[C])*c,i[C]+=this.vel[C]*c}let h=1-Math.exp(-t*12);this.gL+=((this.tgl||0)-this.gL)*h,this.gR+=((this.tgr||0)-this.gR)*h;let u=this.scale,f=this.t,d=Math.sin(f*1.7),m=Math.sin(f*2.3)*.004,x=this.X,p=this.R,v=this.shake,M=R=>Math.sin(f*R*7.1+R)*v;x[s.hips].set(i[1]+M(1.3)*.01,i[0]/u+m+M(2.1)*.008+.035,i[2]-.045+M(1.7)*.008),this.euler(p[s.hips],i[3],i[4],i[5]);let g=this.euler(qi[0],i[6]*.5+m*60,i[7]*.5,i[8]*.5),y=this.euler(qi[1],i[6]*.5,i[7]*.5,i[8]*.5+d*.6);this.child(s.spine,s.hips,g),this.child(s.chest,s.spine,y);let b=this.look.w?this.look.yaw:0,S=this.look.w?this.look.pitch:0,A=i[9]*(1-this.look.w)+b*this.look.w,_=-i[10]*(1-this.look.w)-S*this.look.w;this.child(s.neck,s.chest,this.euler(qi[2],_*-.35*-1*-1,A*.35,0)),this.child(s.head,s.neck,this.euler(qi[3],-_*.65*-1*-1,A*.65,d*.5));for(let R of"LR"){let C=R==="L"?1:-1,I=this.foot[R],z=R==="L"?.27:-.12,O=ie[16].set(Math.sin(z),0,Math.cos(z)),L=ie[17].set(0,1,0),U=ie[18].crossVectors(I[0],I[1]).normalize(),N=ie[19].crossVectors(O,L).normalize();zl(kl,I[0],U),zl(Bl,O,N),p[s["foot"+R]].setFromRotationMatrix(Bl.multiply(kl.transpose()));let B=ie[20].set(C*hx/u,.028/u+this.sole,0).addScaledVector(O,-.045),q=ie[21].copy(a[s["thigh"+R]].h).sub(a[s.hips].h).applyQuaternion(p[s.hips]).add(x[s.hips]);this.leg(R,q,B,i[R==="L"?23:24]),x[s["foot"+R]].copy(B),this.child(s["clav"+R],s.chest,null);let j=R==="L"?11:17,et=Math.max(0,i[j+1]);et>0&&(qi[4].setFromAxisAngle(ie[22].set(0,0,1),C*et*.35),p[s["clav"+R]].multiply(qi[4])),this.arm(R,p[s.chest],ie[9].set(i[j]+M(2.9+C)*.1,i[j+1]+d*.02+M(3.7+C)*.14,i[j+2]).clone(),ie[9].set(i[j+3],i[j+4]+M(4.3-C)*.2,i[j+5]).clone(),R==="L"?this.gL:this.gR,ie[9].copy(R==="L"?this.tL:this.tR).divideScalar(u).clone())}this.root.copy(e),Wh.makeScale(u,u,u),this.root.multiply(Wh),this.hairs(t);let E=this.mesh;for(let R=0;R<Pl;R++){Hh.makeRotationFromQuaternion(p[R]);let C=ie[22].copy(a[R].h).applyQuaternion(p[R]).multiplyScalar(-1).add(x[R]);Hh.setPosition(C),E.setBone(R,Hh.premultiply(this.root))}E.U.uBM.value.copy(e)}hairs(t){let e=this.ix,i=this.B,n=e.head,s=Wh.copy(this.root).invert(),a=[n,e.hair1],l=[e.hair1,e.hair2],o=this.wind||ie[9].set(0,0,0);for(let c=0;c<2;c++){let h=l[c],u=a[c];this.child(h,u,null);let f=ie[1].copy(i[h].t).sub(i[h].h).applyQuaternion(this.R[h]),d=f.length(),m=ie[2].copy(this.X[h]).applyMatrix4(this.root),x=ie[3].copy(this.X[h]).add(f).applyMatrix4(this.root),p=this.hair[c],v=this.hv[c];this.hinit||(p.copy(x),v.set(0,0,0));let M=Math.min(t,.033);v.addScaledVector(ie[4].subVectors(x,p),210*M),v.y-=9*M,v.addScaledVector(ie[5].copy(o).sub(v),Math.min(1,1.3*M)),v.multiplyScalar(Math.exp(-7*M)),p.addScaledVector(v,M);let g=ie[6].subVectors(p,m),y=d*this.scale;g.lengthSq()<1e-6&&g.copy(f),g.normalize();let b=ie[7].subVectors(x,m).normalize();g.dot(b)<.55&&g.lerp(b,.5).normalize(),p.copy(m).addScaledVector(g,y);let S=g.transformDirection(s);qi[4].setFromUnitVectors(f.normalize(),S),this.R[h].premultiply(qi[4])}this.hinit=!0}};var Fi=[{id:"maya",name:"Maya",face:0,hair:"braid",hairColor:5911576,scale:1.09,jacket:15222060,trim:1920619,pants:2765634,accent:16762938,helmet:15987957,lens:16747050,pattern:0,board:0},{id:"kai",name:"Kai",face:1,hair:"",hairColor:1314830,scale:1.12,jacket:2068405,trim:797509,pants:12165754,accent:16052450,helmet:1447964,lens:4182271,pattern:5,board:1},{id:"zoe",name:"Zoe",face:2,hair:"braid",hairColor:1511437,scale:1.08,jacket:15906077,trim:5974662,pants:3810136,accent:16736162,helmet:15906077,lens:13126655,pattern:3,board:6},{id:"leo",name:"Leo",face:3,hair:"",hairColor:12159562,scale:1.14,jacket:4168535,trim:1522475,pants:2106411,accent:16742943,helmet:16742943,lens:16765503,pattern:2,board:4},{id:"nova",name:"Nova",face:4,hair:"bob",hairColor:14703260,scale:1.07,jacket:8215264,trim:2759782,pants:15329010,accent:5238992,helmet:2759782,lens:5238992,pattern:4,board:3},{id:"jax",name:"Jax",face:5,hair:"",hairColor:854537,scale:1.13,jacket:2369068,trim:14168879,pants:5002595,accent:16185078,helmet:14168879,lens:16726832,pattern:7,board:2}];var Rt=(r,t,e)=>new D(r,t,e),qt=(r,t,e=0,i={})=>(r.at(t,i),i.cx=i.x,i.cz=i.z,i.x+=e*i.tz,i.z-=e*i.tx,i.d=e,i.s=t,i);function Id(r,t){let e=t.run,i=(e.n-1)*e.ds,n=qt(e,i-70,e.at(i-70).w+20),s=qt(e,26,e.at(26).w+17),a=s.x-n.x,l=s.z-n.z,o=Math.hypot(a,l),c=a/o,h=l/o,u=[];for(let[d,m,x,p,v]of[[i-128,-1,13,9,.15],[i-84,-1,9,7,-.2],[i-40,-1,11,8,.1],[i-26,1,10,8,.2]]){let M=qt(e,d,0),g=qt(e,d,m*(M.w+(m<0?17:34)));u.push({x:g.x,z:g.z,ry:Math.atan2(-m*g.tz,m*g.tx)+v,w:x,d:p})}let f=(d,m,x)=>{let p=d-n.x,v=m-n.z,M=p*c+v*h,g=Math.abs(p*h-v*c);if(M>-30&&M<o+30&&g<(x?15:7.5))return!0;for(let y of u)if((d-y.x)**2+(m-y.z)**2<(x?24:13)**2)return!0;return!1};return{L:i,fin:i-190,a:n,b:s,len:o,ux:c,uz:h,cab:u,skip:f}}function Ld(r){let t=r.tracks.style;if(!t||r.railsDone)return;r.railsDone=!0;let e=i=>{r.rails.push(new ha(r,t,i));let n=new ca(r,t,{s:i.s-.1,d:i.d,H:(i.h??.6)-.04,ang:17,kind:"ramp"});n.track="park",r.kickers.push(n)};e({kind:"box",s:66,d:4.2,len:10,h:.55,w:.42}),e({kind:"rail",s:66,d:-4.2,len:11,h:.62}),e({kind:"box",s:122,d:0,len:13,h:.55,kink:.55,w:.42}),e({kind:"log",s:120,d:7,len:11,h:.55,w:.25}),e({kind:"rail",s:120,d:-7,len:12,h:.7,h2:.95}),e({kind:"box",s:182,d:4.4,len:14,h:.6,w:.42}),e({kind:"rail",s:182,d:-4.4,len:14,h:.62,kink:.5}),e({kind:"box",s:700,d:0,len:18,h:.6,w:.42}),e({kind:"rail",s:700,d:6,len:15,h:.62,kink:.6}),e({kind:"log",s:700,d:-6,len:14,h:.55,w:.25})}function Dd(r){let t=r.tracks.run,e=(t.n-1)*t.ds,i=He(41);for(let n=240;n<e-420;n+=330+i()*160){if(r.kickers.some(l=>l.track==="run"&&Math.abs(l.s-n)<130))continue;let s=t.at(n),a=i()<.5?-1:1;r.rails.push(new ha(r,t,{kind:"log",s:n,d:a*(s.w-2.2),len:9+i()*4,h:.5,w:.28}))}}function ux(r){let t=r.meta.bones.map(i=>({h:Rt(...i.h),t:Rt(...i.t),p:i.p,n:i.n})),e=t.map(()=>new kt);return{bind:t,M:e,U:{uBM:{value:new kt}},setBone(i,n){e[i].copy(n)}}}var qh={};function fx(r,t,e){let i=ux(r),n=new Ls(i,r,{scale:1.1});n.set([[e,1]]),n.snap();for(let B=0;B<12;B++)n.update(.016,new kt);let s=new nn,a=r.gear1,l=a.attributes.position,o=a.attributes.normal,c=a.attributes.uv,h=a.attributes.aB,u=a.attributes.aW,f=a.attributes.aF,d=r.H,m=512,x=d/4;if(!qh.px){let B=document.createElement("canvas");B.width=m,B.height=x;let q=B.getContext("2d",{willReadFrequently:!0});q.drawImage(r.col.image,0,0,m,x),qh.px=q.getImageData(0,0,m,x).data}let p=qh.px,v=r.msk.image.data,M=d/2,g=[t.jacket,t.trim,t.pants,t.accent].map(Wi),y=Wi(t.helmet),b=Rt(),S=Rt(),A=Rt(),_=Rt(),E=(B,q)=>{b.set(0,0,0),S.set(0,0,0);for(let j=0;j<4;j++){let et=u.array[B*4+j];if(!et)continue;let ct=i.M[h.array[B*4+j]];b.addScaledVector(A.fromBufferAttribute(l,B).applyMatrix4(ct),et),S.addScaledVector(_.fromBufferAttribute(o,B).transformDirection(ct),et)}},R=We.white,C=[R[0]+.01,R[1]+.01];for(let B=0;B<l.count;B++){E(B);let q=c.getX(B),j=c.getY(B),et=(gt(j*x|0,0,x-1)*m+gt(q*m|0,0,m-1))*4,ct=(gt(j*M|0,0,M-1)*1024+gt(q*1024|0,0,1023))*4,Vt=[0,1,2].map(it=>Math.pow(p[et+it]/255,2.2)),ne=(p[et]+p[et+1]+p[et+2])/765*2,Et=[0,1,2,3].map(it=>v[ct+it]/255),Q=Math.max(0,1-Et[0]-Et[1]-Et[2]-Et[3]),ht=[0,1,2].map(it=>Vt[it]*Q+ne*Et.reduce((At,Lt,wt)=>At+Lt*(wt===0&&f.array[B]>.5?y:g[wt]).getComponent(it),0));s.v(b.clone(),S.clone().normalize(),ht,[.75,0,0,0],C)}for(let B of a.index.array)s.i.push(B);let I=i.M[4],z=Rt(0,.6,.045).applyMatrix4(I);s.blob(z,.085,.1,.09,[.46,.27,.19],{n:10,m2:7});let O=Rt(0,.625,.118).applyMatrix4(I);s.blob(O,.088,.045,.042,Wi(t.lens).multiplyScalar(.5).toArray(),{n:10,m2:5,r:.12});let L=r.board.attributes,U=s.p.length/3,N=Wi(t.trim).toArray();for(let B=0;B<L.position.count;B++)s.v(Rt(L.position.getX(B),L.position.getY(B),L.position.getZ(B)),Rt(L.normal.getX(B),L.normal.getY(B),L.normal.getZ(B)),N,[.3,0,0,0],C);for(let B of r.board.index.array)s.i.push(B+U);return s.geo()}var Xh=class{constructor(t,e,i){this.E=t;let n=i.length,s=128,a=256,l=1024;this.rt=new Pe(l,l,{type:je,samples:4,depthBuffer:!0,generateMipmaps:!0,minFilter:ii,magFilter:ae}),this.shoot(t,e);let o=this.g=new gi;o.setAttribute("position",new Ft(new Float32Array([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0]),3)),o.setIndex([0,1,2,2,1,3]);let c=new Float32Array(n*4),h=new Float32Array(n*4),u=He(4);i.forEach((m,x)=>{c.set([m.x,m.y,m.z,.92+u()*.16],x*4),h.set([Math.floor(u()*8),u(),u()<.5?1:-1,.8+u()*.7],x*4)}),o.setAttribute("iA",new mi(c,4)),o.setAttribute("iB",new mi(h,4)),o.instanceCount=n,this.joy={value:.4};let f={...t.U,tA:{value:this.rt.texture},uJoy:this.joy},d=m=>Ot+`in vec4 iA,iB;uniform vec3 uCam,uSun;uniform float uT,uJoy;out vec2 vU;out vec3 vP;void main(){float ph=iB.y*6.283,sp=iB.w*5.;float up=step(.5-uJoy*.6,fract(iB.y*3.7+floor(uT*iB.w*.7+iB.y*9.)*.37));float hop=abs(sin(uT*sp+ph))*(.03+.16*uJoy)*up;vec3 f=${m?"uSun":"uCam-iA.xyz"};f.y=0.;f=normalize(f+1e-4);vec3 r=vec3(f.z,0.,-f.x);float row=up*(1.+step(.5,fract(uT*iB.w*.9+iB.y)));vec2 q=position.xy;vP=iA.xyz+(r*q.x*1.12*iB.z+vec3(0.,q.y*2.24-.10+hop,0.))*iA.w;vU=vec2((iB.x+.5+q.x*.98)*.125,(3.-row+.004+q.y*.992)*.25);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`;this.m=new Zt(o,new Wt({glslVersion:oe,side:pe,alphaToCoverage:t.q.ms>0,uniforms:f,vertexShader:d(!1),fragmentShader:Ot+Oe+"in vec2 vU;in vec3 vP;uniform sampler2D tA;layout(location=0) out vec4 o;void main(){vec4 t=texture(tA,vU);float a=clamp((t.a-.5)/max(fwidth(t.a),1e-3)+.5,0.,1.);if(a<.1)discard;float sh=shadow(vP,1.,0.,1.);vec3 c=t.rgb/max(t.a,.05);c=mix(vec3(dot(c,vec3(.3,.5,.2))),c,.86)*.86;c=c*mix(.55,1.,sh);o=vec4(air(c,vP),a);}"})),this.s=new Zt(o,new Wt({glslVersion:oe,side:pe,uniforms:f,vertexShader:d(!0),fragmentShader:Ot+"in vec2 vU;uniform sampler2D tA;layout(location=0) out vec4 o;void main(){if(texture(tA,vU).a<.5)discard;o=vec4(1.);}"}));for(let m of[this.m,this.s])m.frustumCulled=!1,m.matrixAutoUpdate=!1;this.m.renderOrder=8,this.s.userData.sh=2,t.scene.add(this.m),t.casters.add(this.s)}shoot(t,e){let i=t.r,n=new yi,s=Object.create(t);s.scene=n,s.casters=new yi,s.q={...t.q,ms:4};let a=[[15222060,1389130],[2068405,2765634],[16762938,3810136],[4168535,12165754],[16736162,2237998],[15987957,1859540],[8215264,3883080],[2369068,14168879]],l=[["idle","ready"],["win","fist"],["wave","win"]],o=new ur(s,e,Fi[0]),c=new Ls(o,e,{scale:1.1}),h=new Li(-.56,.56,2.14,-.1,.1,20),u=t.U.uSun.value,f=900,d=t.U.uCam.value.clone(),m=t.U.uShM0.value.clone(),x=t.U.uShM1.value.clone();t.shadows(),t.U.uShM0.value.makeTranslation(9,9,9),t.U.uShM1.value.makeTranslation(9,9,9);let p=Math.atan2(u.x,u.z)+.7;h.position.set(Math.sin(p)*6,f+.25,Math.cos(p)*6),h.lookAt(0,f+.25,0),h.position.y+=0,h.updateMatrixWorld(),t.U.uCam.value.copy(h.position);let v=t.U.uFog.value.x;t.U.uFog.value.x=0;let M=t.U.uGl.value;t.U.uGl.value=0,i.setClearColor(0,0),this.rt.scissorTest=!0,o.m.board.visible=!1;for(let g=0;g<3;g++)for(let y=0;y<8;y++){let b={...Fi[y%6],jacket:a[y][0],pants:a[y][1],trim:a[(y+3)%8][0],helmet:a[(y+5)%8][0],pattern:[0,1,0,3,4,0,5,7][y],accent:16777215};o.look(b),o.m.board.visible=!1;let S=l[g][y&1];c.set([[S,1]]),c.snap();let A=new kt().makeRotationY(p+(y%3-1)*.5).setPosition(0,f,0);for(let _=0;_<16;_++)c.update(.016,A);this.rt.viewport.set(y*128,(3-g)*256,128,256),this.rt.scissor.set(y*128,(3-g)*256,128,256),i.setRenderTarget(this.rt),i.clear(!0,!0,!1),i.render(n,h)}this.rt.scissorTest=!1,this.rt.viewport.set(0,0,1024,1024),this.rt.scissor.set(0,0,1024,1024),o.dispose(),t.U.uCam.value.copy(d),t.U.uShM0.value.copy(m),t.U.uShM1.value.copy(x),t.U.uFog.value.x=v,t.U.uGl.value=M,i.setRenderTarget(null),i.setClearColor(0,1)}dispose(){this.E.scene.remove(this.m),this.E.casters.remove(this.s),this.rt.dispose(),this.g.dispose(),this.m.material.dispose(),this.s.material.dispose()}},$h=class{constructor(t,e,i,n,s){this.E=t;let a=e.tracks.run,l=Math.round(n.len/112),o=[],c={};for(let x=0;x<=l;x++){let p=x/l*n.len,v=p;if(x&&x<l)for(let y=0;y<40;y+=4){let b=null;for(let S of[1,-1]){let A=p+S*y,_=n.a.x+n.ux*A,E=n.a.z+n.uz*A;if(a.near(_,E,null,c),Math.abs(c.d)>c.w+5){b=A;break}}if(b!=null){v=b;break}}let M=n.a.x+n.ux*v,g=n.a.z+n.uz*v;o.push({u:v,x:M,z:g,g:e.g.sample(M,g),h:x&&x<l?11:5.2})}this.T=o,this.lay=n;for(let x=0;x<14;x++)for(let p=0;p<l;p++){let v=o[p],M=o[p+1],g=0;for(let y=1;y<10;y++){let b=y/10,S=dt(v.u,M.u,b),A=n.a.x+n.ux*S,_=n.a.z+n.uz*S;g=Math.max(g,e.g.sample(A,_)+(p&&p<l-1?8.5:5.2)-this.cable(p,b))}g>0&&(p&&(v.h=Math.min(v.h+g*.6,30)),p<l-1&&(M.h=Math.min(M.h+g*.6,30)))}let h=n.uz,u=-n.ux,f=Math.atan2(n.ux,n.uz);this.nx=h,this.nz=u,this.hd=f;for(let[x,p]of o.entries()){let v=i.b(p.x,p.z),M=p.g+p.h,g=[.3,.33,.36];if(!x||x===l){v.box(be(p.x,p.g+1.9,p.z,f),7.4,3.8,8.5,[.16,.19,.22],{r:.5}),v.box(be(p.x,p.g+4.1,p.z,f),8.4,.7,9.6,vt.red,{r:.45}),v.box(be(p.x,p.g+4.62,p.z,f),8.3,.4,9.5,vt.snow,{r:.85});let y=Rt(Math.sin(f),0,Math.cos(f));for(let b of[1,-1])v.box(be(p.x+h*b*3.72,p.g+2.3,p.z+u*b*3.72,f),.1,1.3,5.5,vt.glass,{e:.5,r:.2});v.box(be(p.x-y.x*4.9*1,p.g+4.1,p.z-y.z*4.9,f),4.6,.62,.12,[1,1,1],{front:We.ft,back:We.ft,r:.5}),e.addSolid(p.x,p.z,4.6,6)}else{v.tube([Rt(p.x,p.g-1,p.z),Rt(p.x,M+.1,p.z)],[.42,.3],g,{n:12,r:.45,m:.5}),v.box(be(p.x,M,p.z,f),6.9,.34,.42,g,{r:.45,m:.5}),e.addSolid(p.x,p.z,.5,12),v.tube([Rt(p.x,p.g+.2,p.z),Rt(p.x,p.g+2.1,p.z)],.62,vt.orange,{n:10,r:.8});for(let y of[1,-1]){v.box(be(p.x+h*y*3,M-.28,p.z+u*y*3,f),.22,.3,3.2,vt.dark,{r:.5});for(let b=-2;b<=2;b++)v.tube([Rt(p.x+h*y*2.9+n.ux*b*.6,M-.3,p.z+u*y*2.9+n.uz*b*.6),Rt(p.x+h*y*3.1+n.ux*b*.6,M-.3,p.z+u*y*3.1+n.uz*b*.6)],.17,vt.steel,{n:8,r:.35,m:.8,cap:1})}v.box(be(p.x,p.g+4.6,p.z,f+Math.PI),1.1,.75,.05,[1,1,1],{front:We.blue,r:.5})}}for(let x=0;x<l;x++)for(let p of[1,-1]){let v=[];for(let M=0;M<=12;M++){let g=M/12,y=dt(o[x].u,o[x+1].u,g);v.push(Rt(n.a.x+n.ux*y+h*p*3,this.cable(x,g),n.a.z+n.uz*y+u*p*3))}i.b(v[6].x,v[6].z).tube(v,.03,vt.dark,{n:4,r:.5})}let d=new nn;d.tube([Rt(0,0,0),Rt(.12,-.3,0),Rt(.22,-1,0),Rt(.16,-1.9,-.1),Rt(0,-2.2,-.15)],.04,vt.steel,{n:6,r:.4,m:.7}),d.box(be(0,.02,0),.16,.22,.5,vt.dark,{r:.5}),d.tube([Rt(-1.05,-2.2,-.15),Rt(1.05,-2.2,-.15)],.045,vt.steel,{n:6,r:.4,m:.7});for(let x of[-1.05,-.35,.35,1.05])d.tube([Rt(x,-2.2,-.15),Rt(x,-2.95,-.2),Rt(x,-3.02,.32)],.025,vt.steel,{n:5,r:.4,m:.7});for(let x=0;x<4;x++){let p=-.79+x*.527;d.box(be(p,-2.96,.1),.49,.09,.5,[.05,.055,.06],{r:.6}),d.box(be(p,-2.62,-.2,0,-.12),.49,.56,.08,ui(12857375),{r:.5})}d.tube([Rt(-1.1,-2.5,.05),Rt(-1.1,-2.55,.62),Rt(1.1,-2.55,.62),Rt(1.1,-2.5,.05)],.022,vt.steel,{n:5,r:.4,m:.7}),this.ch=new _n(t,d.geo(),110);let m=new nn;this.ri=s?[0,1,2].map(x=>new _n(t,fx(s,Fi[[0,3,4][x]],"sit"),8,{cast:!1})):[],this.off=0,this.n=l}cable(t,e){let i=this.T[t],n=this.T[t+1],s=n.u-i.u;return dt(i.g+i.h,n.g+n.h,e)-.42-s*s*85e-5*e*(1-e)}update(t,e){this.off=(this.off+t*3.2)%19;let i=this.T,n=this.lay,s=i.at(-1).u,a=0,l=[0,0,0];for(let o of[1,-1]){let c=0,h=0;for(let u=o>0?this.off:19-this.off;u<s;u+=19,h++){for(;c<this.n-1&&u>i[c+1].u;)c++;let f=n.a.x+n.ux*u+this.nx*o*3,d=n.a.z+n.uz*u+this.nz*o*3,m=(f-e.x)**2+(d-e.z)**2;if(m>420*420||a>=110)continue;let x=this.cable(c,gt((u-i[c].u)/(i[c+1].u-i[c].u),0,1)),p=Math.sin(this.E.time*.9+h*1.7)*.035,v=this.hd+(o>0?0:Math.PI);if(this.ch.set(a++,f,x,d,1,v,p),o>0&&m<22500){let M=(h*7+3)%5;for(let g=0;g<3;g++)if(M>>g&1||M===4){if(l[g]>=8)continue;let y=(g-1)*.62,b=f+Math.cos(v)*y,S=d-Math.sin(v)*y;this.ri[g]?.set(l[g]++,b,x-3.42,S,1,v,p)}}}}this.ch.done(a),this.ri.forEach((o,c)=>o.done(l[c]))}dispose(){this.ch.dispose(),this.ri.forEach(t=>t.dispose())}},Pd=r=>{let t=new nn,e=r==="red"?ui(14690850):ui(1859540),i=1.86;for(let n of[-.42,.42])t.tube([Rt(n,-.15,0),Rt(n,i,0)],.021,e,{n:7,r:.35,cap:1}),t.tube([Rt(n,-.02,0),Rt(n,.16,0)],.035,vt.dark,{n:7,r:.6});return t.quad(Rt(-.4,.95,.005),Rt(.4,.95,.005),Rt(.4,i-.06,.005),Rt(-.4,i-.06,.005),[1,1,1],{uv:We[r],r:.55,wv:[.05,.05,.05,.05]}),t.geo()},Ol=class{constructor(t,e,i,n={}){this.E=t,this.W=e,this.lay=i,this.o=n,fa(),this.ch=new Map,this.list=[],this.inst=[],this.gl=[],this.hal=[],this.crowd=[],this.night=t.env.night?1:0,this.dusk=t.env.id==="kumo"?1:0,this.tex=t.tex,this.build()}b(t,e){let i=Math.floor((t+1024)/300)+Math.floor(e/300)*16,n=this.ch.get(i);return n||this.ch.set(i,n=new nn),n}mesh(t,e,i=!0,n){let s=new Zt(t,e);t.computeBoundingSphere(),t.boundingSphere.radius+=2,s.matrixAutoUpdate=!1,s.renderOrder=4,this.E.scene.add(s);let a=null;return i&&(a=new Zt(t,n||this.dm),a.matrixAutoUpdate=!1,this.E.casters.add(a)),this.list.push([s,a,t]),s}light(t,e,i,n=0){this.gl.push([t.x,t.z,e,i]),n&&this.hal.push({x:t.x,y:t.y,z:t.z,s:n})}people(t,e,i,n,s,a=2,l=.82){let o=He(e*31+n*7|0),c={};for(let h=0;h<a;h++)for(let u=e+h*.4;u<i;u+=l*(.75+o()*.8)){if(o()<.1)continue;let f=t.at(u).w;qt(t,u,n*(f+s+h*.95+o()*.4),c),!this.W.solid(c.x,c.z,.6)&&this.crowd.push({x:c.x,y:this.W.g.sample(c.x,c.z)-.02,z:c.z})}}sideBanners(t,e,i,n,s,a=!0){let l=0,o={};for(let c=e;c<i;c+=5.4)for(let h of a?[1,-1]:[1])qt(t,c,h*(t.at(c).w+n),o),Dl(this.b(o.x,o.z),this.W,o.x,o.z,o.hd+(h>0?0:Math.PI)*0,5,s[l++%s.length])}build(){let t=this.E,e=this.W,i=t.env.id,n=this.o.ev||"free",s=this.lay,a=e.tracks.run,l=s.L,o={};this.dm=new Wt({glslVersion:oe,side:pe,vertexShader:Ot+"void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Ot+"layout(location=0) out vec4 o;void main(){o=vec4(1.);}"});let c=g=>this.b(g.x,g.z),h=["race","slalom","avalanche","free"].includes(n),u=this.o.from??8,f=this.o.fin??s.fin,d=xd(t.U,{tex:this.tex.snow});this.snow=d;let m={};for(let g of e.kickers)(m[g.track]||=[]).push(g);for(let g in m)if(g==="run")for(let y of m[g])this.mesh(Fh(e,[y]),d);else this.mesh(Fh(e,m[g]),d);for(let g of e.kickers)if(g.track!=="park"){for(let y of[1,-1]){let b=g.x+y*(g.w+.9)*g.tz,S=g.z-y*(g.w+.9)*g.tx,A=this.b(b,S),_=e.g.sample(b,S);A.tube([Rt(b,_-.3,S),Rt(b,_+g.H+1.5,S)],.025,vt.white,{n:5,r:.4});let E=_+g.H+1.5,R=Rt(-g.tx,0,-g.tz).multiplyScalar(.75);A.quad(Rt(b,E-.5,S),Rt(b+R.x,E-.42,S+R.z),Rt(b+R.x,E-.08,S+R.z),Rt(b,E,S),g.track==="bigair"?vt.orange:vt.blue,{r:.6,wv:[0,.9,.9,0]})}g.track==="run"&&(qt(a,g.s-62,a.at(g.s-62).w+1.4,o),Dl(c(o),e,o.x,o.z,o.hd+1.35,4.4,"jump",1.15))}for(let g of e.rails)this.rail(g);if(e.pipe&&this.mesh(yd(e.pipe,e),d),h){qt(a,u,0,o),hs(c(o),e,o,o.w*.82,"start",vt.red,{col2:vt.white}),e.addSolid(o.x+o.w*.82*o.tz,o.z-o.w*.82*o.tx,.7,5),e.addSolid(o.x-o.w*.82*o.tz,o.z+o.w*.82*o.tx,.7,5),this.sideBanners(a,u+4,u+26,1.2,["ft","ftb","sum"]);let g=qt(a,f,0,{});hs(c(g),e,g,g.w*.86,"finish",ui(1389130),{col2:vt.orange,h:7}),this.checks(a,f),zh(this.b(g.x+g.w,g.z),e,a,f-78,f+44,1,1),zh(this.b(g.x-g.w,g.z),e,a,f-78,f+44,-1,1),this.sideBanners(a,f-74,f+38,.7,["ft","sum","ftb","ft","go","love"]);for(let y of[1,-1])this.people(a,f-60,f+34,y,2.1,3)}for(let g=130,y=0;g<l-260;g+=46,y++)for(let b of[1,-1]){qt(a,g,b*(a.at(g).w+1.9),o);let S=c(o),A=e.g.sample(o.x,o.z),_=b>0?vt.red:[.05,.33,.1];S.tube([Rt(o.x,A-.3,o.z),Rt(o.x,A+1.35,o.z)],.035,vt.orange,{n:6,r:.5}),S.tube([Rt(o.x,A+1.35,o.z),Rt(o.x,A+1.75,o.z)],.045,_,{n:7,r:.45,cap:1})}for(let[g,y]of[[96,1],[900,-1],[1750,1],[2350,-1]])g>l-300||(qt(a,g,y*(a.at(g).w+3.2),o),this.sign(o,"d"+g%3));for(let g of s.cab){let y=_d(this.b(g.x,g.z),e,g.x,g.z,g.ry,g),b=Rt(Math.sin(g.ry),0,Math.cos(g.ry));this.light({x:g.x+b.x*(g.d/2+2.4),y:e.g.sample(g.x,g.z)+2.6,z:g.z+b.z*(g.d/2+2.4)},9,[1,.62,.28]),this.smoke=y.smoke}this.lift=new $h(t,e,this,s,this.o.kit);let x=this.night||this.dusk;if(x){let g=this.night?34:30;for(let y=20,b=0;y<l-40;y+=g,b++)for(let S of[1,-1]){if(b+(S>0?0:1)&1)continue;qt(a,y,S*(a.at(y).w+2.6),o);let A=this.dusk&&b%3===0,_=Md(c(o),e,o.x,o.z,{stone:A,ax:-S*o.tz*.5,az:S*o.tx*.5});this.light(_,A?6.5:9.5,[1,.55,.22],.34)}}if(this.dusk)for(let g of[330,960,1520,2280])qt(a,g,0,o),Sd(c(o),e,o,o.w+1.6);if(i==="goldspire")for(let[g,y]of[150,620,1330,1980,2560].entries())qt(a,y,0,o),wd(c(o),e,o,o.w+1.6,g);if(i==="glacier"){let g={p:[],u:[],a:[],i:[]};for(let[b,S]of[860,1430,2100].entries())qt(a,S,0,o),Td(g,e,o,o.w,11+b*7);let y=He(3);for(let b=0;b<46;b++){let S=140+y()*(l-420),A=y()<.5?1:-1;qt(a,S,A*(a.at(S).w+9+y()*30),o),Ad(g,e,o.x,o.z,1.6+y()*3.4,b)}this.mesh(Ed(g),Cd(t.U,this.tex))}let p=e.tracks.style;if(p){if(qt(p,6,0,o),n==="style"){hs(c(o),e,o,9,"start",ui(8215264),{col2:vt.white,h:5.4}),this.sideBanners(p,10,30,.8,["ftb","sum"]);for(let g of e.kickers.filter(y=>y.track==="style")){this.sideBanners(p,g.s+34,g.s+66,1,["yeah","ft","ten","sum"]);for(let y of[1,-1])this.people(p,g.s+30,g.s+70,y,1.9,2)}qt(p,790,0,o),hs(c(o),e,o,15,"finish",ui(8215264),{col2:vt.orange});for(let g of[1,-1])this.people(p,762,822,g,2,3);this.sideBanners(p,760,822,.6,["ft","love","ftb","go"])}if(x)for(let g of[30,120,190,275,335,415,480,565,640,720,800])for(let y of[1,-1])qt(p,g,y*(p.at(g).w+4),o),this.tower(o,y,9)}if(e.pipe){let g=e.pipe,y=e.tracks.pipe;for(let b of[1,-1]){for(let S=g.a0+6;S<g.a1-6;S+=5.4){let A=g.x+b*(g.hw+5.2),_=g.z+S;Dl(this.b(A,_),e,A,_,0,5,["ft","ftb","sum","yeah","ten"][(S/5.4|0)%5])}if(n==="pipe"){let S=He(5+b);for(let A=0;A<3;A++)for(let _=g.a0+8;_<g.a1-6;_+=.8+S()){if(S()<.25)continue;let E=g.x+b*(g.hw+6.4+A*.95+S()*.4),R=g.z+_;this.crowd.push({x:E,z:R,y:Math.max(g.deck(_)-Math.max(0,Math.abs(E-g.x)-g.hw-8.5)**2*.07+.02,e.g.sample(E,R))})}}if(x||n==="pipe")for(let S=g.a0+14;S<g.a1;S+=52){let A=g.x+b*(g.hw+10.8),_=g.z+S;this.tower({x:A,z:_,tx:0,tz:1},b,12)}}if(n==="pipe"){qt(y,g.a1+26,0,o),hs(c(o),e,o,15,"finish",vt.blue,{col2:vt.white});for(let b of[1,-1])this.people(y,g.a1+14,g.a1+48,b,-5,3);qt(y,6,0,o),hs(c(o),e,o,11,"start",vt.blue,{col2:vt.white,h:5.6})}}let v=e.tracks.bigair;if(v){if(n==="air"){qt(v,4,0,o),hs(c(o),e,o,5.4,"ft",ui(15222060),{col2:vt.white,h:5});for(let g of[1,-1])this.people(v,196,300,g,2,4),this.people(v,300,400,g,2,3),this.sideBanners(v,10,126,.5,["ftb","sum"]);this.sideBanners(v,180,400,.8,["ft","yeah","sum","ten","ftb","go"]),qt(v,392,0,o),this.board(o)}if(x||n==="air")for(let g of[20,80,150,210,270,330,390])for(let y of[1,-1])qt(v,g,y*(v.at(g).w+9),o),this.tower(o,y,13)}let M=this.pm=Ll(t.U,{night:x?1:0});for(let g of this.ch.values())g.i.length&&this.mesh(g.geo(),M);this.ch.clear(),this.crowd.length&&this.o.kit&&(this.cr=new Xh(t,this.o.kit,this.crowd)),x&&this.pools(),this.hal.length&&(this.halo=kh(t.U,this.hal,this.night?[.16,.075,.022]:[2.6,1.25,.42],this.night?2.3:1.7),t.scene.add(this.halo)),this.flo?.length&&this.night&&(this.halo2=kh(t.U,this.flo,[.2,.25,.32],3.6),t.scene.add(this.halo2)),this.o.gates&&(this.gates=[new _n(t,Pd("red"),60),new _n(t,Pd("blue"),60)],this.setGates())}tower(t,e,i){let n=bd(this.b(t.x,t.z),this.W,t.x,t.z,Math.atan2(-e*t.tz,e*t.tx),i),s=Rt(t.x-e*t.tz*9,0,t.z+e*t.tx*9);(this.night||this.dusk)&&this.gl.push([s.x,s.z,this.night?27:22,this.night?[.36,.45,.56]:[.42,.4,.38]]),(this.flo||=[]).push({x:n.x,y:n.y,z:n.z,s:1}),this.W.addSolid(t.x,t.z,.3,i)}checks(t,e){let i={},n=this.b(t.at(e).x,t.at(e).z),s=t.at(e).w-.4;for(let a=0;a<14;a++){let l=dt(-s,s,a/14),o=dt(-s,s,(a+1)/14),c=(h,u)=>(qt(t,e+u,h,i),Rt(i.x,this.W.g.sample(i.x,i.z)+.035,i.z));n.quad(c(l,0),c(o,0),c(o,1.3),c(l,1.3),[1,1,1],{uv:We.check,r:.8})}}sign(t,e){let i=this.b(t.x,t.z),n=this.W.g.sample(t.x,t.z),s=t.hd+Math.PI;i.tube([Rt(t.x,n-.4,t.z),Rt(t.x,n+2.7,t.z)],.07,vt.wood,{n:6,r:.9}),i.box(be(t.x-t.tx*.09,n+2.25,t.z-t.tz*.09,s),.92,.92,.06,vt.wood2,{r:.8,front:We[e]}),i.box(be(t.x,n+2.76,t.z,s),1,.12,.24,vt.snow,{r:.85}),this.W.addSolid(t.x,t.z,.12,3)}board(t){let e=this.b(t.x,t.z),i=this.W.g.sample(t.x,t.z),n=t.hd+Math.PI,s=(a,l,o)=>be(t.x+Math.cos(n)*a+Math.sin(n)*o,i+l,t.z-Math.sin(n)*a+Math.cos(n)*o,n);for(let a of[-6.5,6.5])for(let l of[-.6,.6])e.box(s(a,4.6,l),.22,9.6,.22,vt.steel,{r:.4,m:.7});e.box(s(0,7.2,0),14,5,.8,vt.dark,{r:.5}),e.box(s(0,7.2,.42),13.4,4.4,.06,[.8,.8,.8],{e:.8,r:.3,front:We.ft})}rail(t){let e=this.b(t.x,t.z),i=this.W,n=(l,o=0,c=0)=>{let h=t.x+t.tx*l+t.tz*o,u=t.z+t.tz*l-t.tx*o,f=t.at(h,u);return Rt(h,(f?f.y:i.g.sample(h,u))+c,u)},s=t.kink?14:8,a=Array.from({length:s+1},(l,o)=>.02+o/s*(t.len-.04));if(t.kind==="box"){let l=t.w;for(let o=0;o<s;o++){let[c,h]=[a[o],a[o+1]];e.quad(n(c,l),n(c,-l),n(h,-l),n(h,l),[.9,.92,.95],{r:.22});for(let u of[1,-1])e.quad(n(c,u*l,.01),n(h,u*l,.01),n(h,u*l,-.42),n(c,u*l,-.42),o&1?ui(15222060):ui(1389130),{r:.4})}for(let o of[1,-1])e.tube(a.map(c=>n(c,o*l,0)),.028,vt.steel,{n:6,r:.25,m:.9});for(let o of[0,1]){let c=o?t.len-.03:.03;e.quad(n(c,l,0),n(c,-l,0),n(c,-l,-.6),n(c,l,-.6),ui(1389130),{r:.4})}}else if(t.kind==="log"){let l=[-.2,...a,t.len+.25].map((o,c)=>{let h=n(gt(o,.02,t.len-.02),0,-.24);return h.x+=t.tx*(o-gt(o,.02,t.len-.02)),h.z+=t.tz*(o-gt(o,.02,t.len-.02)),h});e.tube(l,l.map((o,c)=>.25+.02*Math.sin(c*2.3)),[.17,.1,.06],{n:11,r:.95,w:-1,cap:1});for(let o of[1.2,t.len-1.2]){let c=n(o,0,-.55);e.box(be(c.x,c.y,c.z,t.hd),1.1,.5,.35,vt.wood,{r:.9,w:-1})}}else{e.tube(a.map(l=>n(l,0,-.05)),.055,ui(16762938),{n:9,r:.28,m:.35,cap:1});for(let l=.7;l<t.len;l+=2.6){let o=n(l,0,-.08),c=i.g.sample(o.x,o.z)-.2;e.tube([o,Rt(o.x,c,o.z)],.035,vt.steel,{n:6,r:.4,m:.7})}}}pools(){let t=document.createElement("canvas");t.width=1024,t.height=1536;let e=t.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,1024,1536),e.globalCompositeOperation="lighter";for(let[n,s,a,l]of this.gl){let o=(n+1024)/2,c=s/2,h=a*.95,u=e.createRadialGradient(o,c,0,o,c,h),f=d=>`rgba(${l.map(m=>Math.round(Math.sqrt(m)*235*d)).join(",")},1)`;u.addColorStop(0,f(1)),u.addColorStop(.25,f(.72)),u.addColorStop(.55,f(.34)),u.addColorStop(.8,f(.1)),u.addColorStop(1,f(0)),e.fillStyle=u,e.fillRect(o-h,c-h,h*2,h*2)}let i=this.gt=new Ts(t);i.flipY=!1,i.colorSpace=Ke,i.generateMipmaps=!1,i.minFilter=ae,this.E.U.tGl.value=i,this.E.U.uGl.value=this.night?.95:3.2}setGates(){let t=[0,0];for(let e of this.o.gates){let i=e.c;for(let n of[1,-1]){let s=e.x+n*e.hw*e.tz,a=e.z-n*e.hw*e.tx;e.b||=[0,0],this.gates[i].set(t[i]++,s,this.W.g.sample(s,a),a,1.05,e.hd+Math.PI,e.b[n>0?0:1],0,0)}}this.gates.forEach((e,i)=>e.done(t[i]))}update(t,e){if(this.lift.update(t,e),this.cr&&(this.cr.joy.value+=((this.joy??.35)-this.cr.joy.value)*Math.min(1,t*3)),this.gates){let i=!1;for(let n of this.o.gates)for(let s=0;s<2;s++)n.b&&(n.b[s]||n.v?.[s])&&(n.v||=[0,0],n.v[s]+=(-n.b[s]*90-n.v[s]*5)*t,n.b[s]+=n.v[s]*t,Math.abs(n.b[s])<.004&&Math.abs(n.v[s])<.05&&(n.b[s]=n.v[s]=0),i=!0);i&&this.setGates()}}dispose(){let t=this.E;for(let[e,i,n]of this.list)t.scene.remove(e),i&&t.casters.remove(i),n.dispose(),e.material!==this.pm&&e.material!==this.snow&&e.material.dispose();this.pm.dispose(),this.snow.dispose(),this.dm.dispose(),this.lift.dispose(),this.cr?.dispose(),this.gates?.forEach(e=>e.dispose());for(let e of[this.halo,this.halo2])e&&(t.scene.remove(e),e.geometry.dispose(),e.material.dispose());this.gt&&(this.gt.dispose(),t.U.tGl.value=t.white),t.U.uGl.value=0}};var Mn=9.8,dr=Math.PI,ma=dr*2,dx=180/dr,px={easy:{drag:.0074,tuck:.0054,level:8.5,flipOk:1.25,spinOk:1.5,magnet:1.5,tree:"bump",auto:1,wide:1.5,ai:.9,ease:1},normal:{drag:.0067,tuck:.0046,level:5.2,flipOk:.85,spinOk:1,magnet:1.05,tree:"crash",auto:.55,wide:1.15,ai:1,ease:.5},pro:{drag:.0063,tuck:.0042,level:1.6,flipOk:.55,spinOk:.65,magnet:.7,tree:"crash",auto:0,wide:1,ai:1.08,ease:0}},Ud={indy:["Indy",50],mute:["Mute",55],melon:["Melon",60],method:["Method",90],stale:["Stalefish",85],nose:["Nose Grab",70],tail:["Tail Grab",70]},pr=class{constructor(t,e={}){this.W=t,this.L=px[e.level||"normal"],this.x=this.y=this.z=0,this.vx=this.vy=this.vz=0,this.yaw=0,this.lean=0,this.st=0,this.in={x:0,y:0,jump:!1,boost:!1},this.g=[0,0],this.state="ride",this.nx=0,this.ny=1,this.nz=0,this.airT=0,this.spin=0,this.flip=0,this.sr=0,this.fr=0,this.crouch=0,this.flow=0,this.boosting=0,this.fx=[],this.speed=0,this.edge=0,this.power=e.power||1,this.ttl=9,this.trickLog=[],this.wob=0,this.t=0,this.locked=!1,this.dragK=1,this.combo=0,this.gravK=1,this.powder=0,this.dist=0,this.maxAir=0,this.lipT=9}place(t,e,i,n=0){this.x=t,this.z=e,this.y=this.W.height(t,e,this.g),this.yaw=i,this.vx=Math.sin(i)*n,this.vz=Math.cos(i)*n,this.vy=this.vx*this.g[0]+this.vz*this.g[1],this.state="ride",this.spin=this.flip=this.sr=this.fr=0,this.lean=this.st=0,this.crouch=0,this.wasJump=!1,this.normal()}normal(){let t=1/Math.hypot(this.g[0],1,this.g[1]);this.nx=-this.g[0]*t,this.ny=t,this.nz=-this.g[1]*t}emit(t,e=1,i){this.fx.push({k:t,v:e,d:i})}step(t){this.t+=t;let e=Math.max(1,Math.ceil(t*120)),i=t/e;for(let n=0;n<e;n++)this["s_"+this.state](i);this.speed=this.state==="pipe"?Math.hypot(this.pvs,this.pvq):Math.hypot(this.vx,this.vy,this.vz),this.state!=="pipe"&&this.state!=="pair"&&(this.dist+=this.speed*t)}charge(t){let e=this.in.jump&&!this.locked;return e&&(this.crouch=Math.min(1,this.crouch+t*2.3),this.wasJump=!0),!e&&this.wasJump}s_ride(t){let e=this.in,i=this.L,n=this.W;if(this.locked){this.vx=this.vy=this.vz=0,this.y=n.height(this.x,this.z,this.g),this.normal(),this.charge(t),e.jump||(this.crouch=me(this.crouch,0,8,t),this.wasJump=!1);return}this.st=me(this.st,gt(e.x,-1,1),7.5,t);let s=this.nx,a=this.ny,l=this.nz,o=Math.hypot(this.vx,this.vy,this.vz),c=dt(2.5,1.02,zt(4,30,o))*(this.crouch>.1?.8:1)*(this.wob>0?.6:1),h=-this.st*c;this.yaw+=h*t;let u=gt(Math.atan(o*h/Mn)*-1,-.92,.92);this.lean=me(this.lean,u+this.st*.1,7,t);let f=Math.sin(this.yaw),d=Math.cos(this.yaw),m=-(f*s+d*l)/a,x=1/Math.hypot(f,m,d);f*=x,m*=x,d*=x;let p=m*l-d*a,v=d*s-f*l,M=f*a-m*s,g=-Mn*this.gravK*a;this.vx+=-g*s*t,this.vy+=(-Mn*this.gravK-g*a)*t,this.vz+=-g*l*t;let y=this.vx*f+this.vy*m+this.vz*d,b=this.vx*p+this.vy*v+this.vz*M,S=e.y<-.35?(-e.y-.35)/.65:0,A=e.y>.35?(e.y-.35)/.65:0;this.tuck=A,this.brake=S;let _=dt(6.2,3.6,this.powder),E=Math.exp(-_*t),R=b*E,C=b*b-R*R;y=Math.sign(y||1)*Math.sqrt(y*y+C*.82),b=R,o=Math.hypot(y,b);let I=dt(i.drag,i.tuck,A)*this.dragK;this.boosting>0&&(I*=.8);let z=.034+this.powder*.05+Math.abs(this.st)*.012,O=I*o*o+z*Mn*a+S*(5.2+o*.1);this.boosting>0?(O-=4.6,this.boosting-=t,this.flow=Math.max(0,this.flow-t*.36),(this.flow<=0||!e.boost)&&(this.boosting=0)):e.boost&&this.flow>.12&&(this.boosting=9,this.emit("boost"));let L=Math.max(0,o-O*t),U=o>1e-4?L/o:1;y*=U,b*=U,L<1.6&&S<.2&&(y+=2.2*t*(y>=0?1:-1),(e.y>.2||i.ease)&&(y+=2.5*t)),y<-2&&(this.yaw+=dr),this.vx=f*y+p*b,this.vy=m*y+v*b,this.vz=d*y+M*b,this.edge=gt(Math.abs(this.st)*zt(2,12,o)+S*zt(1,7,o)+Math.min(1,Math.abs(b)*.16),0,1.4);let N=this.charge(t);e.jump||(this.crouch=Math.max(0,this.crouch-t*6));let B=this.x,q=this.y,j=this.z,et=B+this.vx*t,ct=j+this.vz*t,Vt=q+this.vy*t-.5*Mn*t*t,ne=this.g,Et=n.height(et,ct,ne),Q=this.vx*ne[0]+this.vz*ne[1],ht=(this.vy-Q)/t,it=0;N&&(it=2.7+2.6*Math.min(1,this.crouchMax||this.crouch||.3),this.wasJump=!1),this.crouchMax=e.jump?Math.max(this.crouchMax||0,this.crouch):N?0:this.crouchMax;let At=Vt>Et+.22;if(it||At||Vt>Et+.012&&ht>Mn*1.9){let wt=it;At&&!it&&(this.wasJump||i.auto>.9)&&(wt=this.wasJump?3.4:1.1,this.wasJump=!1);let ve=At?this.nearKick(et,ct):null;this.x=et,this.z=ct,this.y=Math.max(Vt,Et),this.vx+=s*wt*.35,this.vy+=wt,this.vz+=l*wt*.35,this.takeoff(At,wt,ve);return}this.x=et,this.z=ct,this.y=Et,this.normal();let Lt=this.vx*this.nx+this.vy*this.ny+this.vz*this.nz;this.vx-=Lt*this.nx,this.vy-=Lt*this.ny,this.vz-=Lt*this.nz,Lt<-1.2&&this.emit("bump",-Lt),this.wob>0&&(this.wob-=t),this.hits(t),this.rails(!1)}nearKick(t,e){for(let i of this.W.kickers)if((t-i.x)**2+(e-i.z)**2<90)return i;return null}takeoff(t,e,i){let n=this.in;this.hy=Math.abs(n.y)>.3?Math.sign(n.y):0,this.hx=Math.abs(n.x)>.28&&!t&&e<2?Math.sign(n.x):0,this.state="air",this.airT=0,this.spin=this.flip=0,this.sr=this.fr=0,this.grab=null,this.grabT=0,this.grabs={},this.crouch=0,this.kick=i,this.tx=Math.sin(Math.atan2(this.vx,this.vz)),this.tz=Math.cos(Math.atan2(this.vx,this.vz)),this.pitch0=Math.atan2(this.vy,Math.hypot(this.vx,this.vz)),this.pitch=this.pitch0,this.y0=this.y,this.peak=this.y,this.emit("air",e,{lip:!!t,kick:i}),this.gAir=i?i.f.kind==="air"?9.6:i.f.kind==="big"?8.2:9.4:9.4,this.predict(),this.at0=this.ttl,this.spinDone=!1}predict(){let t=this.x,e=this.y,i=this.z,n=this.vy,s=0,a=.06;for(let l=0;l<110&&(s+=a,t+=this.vx*a,i+=this.vz*a,n-=(this.gAir||9)*a,e+=n*a,!(n<3&&e<this.W.g.sample(t,i)));l++);this.ttl=s,this.landX=t,this.landZ=i}rotate(t){let e=this.in,i=this.L;this.hy&&(Math.abs(e.y)<.25||Math.sign(e.y)!==this.hy)&&(this.hy=0),this.hx&&(Math.abs(e.x)<.22||Math.sign(e.x)!==this.hx)&&(this.hx=0);let n=this.locked||this.hx?0:e.x,s=this.locked||this.hy?0:e.y,a=Math.abs(n)>.28?-n*6.4:0,l=Math.abs(s)>.42&&Math.abs(s)>Math.abs(n)*.8?-s*5.7:0,o=this.ttl>.12,c=(h,u,f,d)=>{if(f&&o)return me(u,f,9,t);let m=Math.round((h+(Math.abs(u)>1.2?Math.sign(u)*d*.3:0))/d)*d,x=m-h,p=x/Math.max(this.ttl-.16,.1),v=i.level+(i.auto>.9?2:0);return i.level?me(u,gt(p*1.35,-v,v),11,t):me(u,0,1.2,t)};if(this.sr=c(this.spin,this.sr,a,ma),this.fr=c(this.flip,this.fr,l,ma),this.spin+=this.sr*t,this.flip+=this.fr*t,e.jump&&this.airT>.1&&!this.wasJump&&!this.locked&&(this.ttl>.26||!i.ease)){if(!this.grab){let h=Math.abs(n),u=Math.abs(s);this.grab=u>.5&&u>h?s>0?"nose":"tail":h>.5?n>0?"stale":"method":["indy","melon","mute"][this.trickLog.length%3],this.emit("grab",1,this.grab)}this.grabT+=t,this.grabs[this.grab]=(this.grabs[this.grab]||0)+t}else(!e.jump||this.ttl<.26)&&(this.grab=null);e.jump||(this.wasJump=!1)}s_air(t){if(this.airT+=t,this.vy-=this.gAir*t,this.x+=this.vx*t,this.y+=this.vy*t,this.z+=this.vz*t,this.y>this.peak&&(this.peak=this.y),(this.pc=(this.pc||0)+1)%10===0?this.predict():this.ttl-=t,this.rotate(t),this.kick&&this.L.ease){let n=this.kick,s=(this.x-n.x)*n.tz-(this.z-n.z)*n.tx,a=this.vx*n.tz-this.vz*n.tx,l=gt(-s*.5-a*1.1,-4,4)*this.L.ease*t;this.vx+=l*n.tz,this.vz-=l*n.tx}let e=this.W.height(this.x,this.z,this.g),i=Math.hypot(this.vx,this.vz);this.pitch=me(this.pitch,Math.atan2(this.vy,i)*.75,2.2,t),!this.rails(!0)&&(this.y<=e?(this.y=e,this.land()):this.airT>.15&&this.hits(t))}trick(t){let e=Math.abs(this.spin)*dx,i=Math.round(e/180),n=Math.round(Math.abs(this.flip)/ma),s=[],a=0;n&&(s.push((n>1?["","","Double ","Triple ","Quad "][Math.min(n,4)]:"")+(this.flip>0?"Backflip":"Front Flip")),a+=260*n*(1+.25*(n-1))),i>=1&&(n&&i>=4&&(s[0]=(n>1?"Double ":"")+"Cork"),s.push(String(i*180)),a+=85*Math.pow(i,1.22));let l=null;for(let f in this.grabs)this.grabs[f]>.22&&(!l||this.grabs[f]>this.grabs[l])&&(l=f);l&&(s.push(Ud[l][0]),a+=Ud[l][1]+95*Math.min(2,this.grabs[l]));let o=this.airT;if(!s.length&&o>.75&&s.push(o>2?"Huge Air":o>1.3?"Big Air":"Nice Air"),o>.75&&(a+=48*Math.pow(Math.min(o,2.8),1.4)),n&&i>=2&&(a*=1.25),!s.length)return null;let c=s.join(" "),h=this.trickLog.filter(f=>f.name===c).length;h&&(a*=Math.max(.35,1-.28*h)),t&&(a*=1.25),a=Math.round(a/5)*5;let u={name:c,pts:a,perfect:t,air:o,h:this.peak-this.y0,fl:n,half:i,grab:l};return this.trickLog.push(u),u}align(t){let e=Math.abs(this.spin-Math.round(this.spin/dr)*dr),i=Math.abs(this.flip-Math.round(this.flip/ma)*ma);return[e,i]}land(){this.normal();let t=-(this.vx*this.nx+this.vy*this.ny+this.vz*this.nz),[e,i]=this.align(),n=this.L,s=this.airT<.45;if(this.maxAir=Math.max(this.maxAir,this.airT),!s&&(i>n.flipOk||e>n.spinOk||t>19))if(n.auto>.9&&i<2.2)this.wob=.9;else return this.crash(t);let a=!s&&i<.22&&e<.24&&t<13,l=s?null:this.trick(a);this.vx+=t*this.nx,this.vy+=t*this.ny,this.vz+=t*this.nz;let o=1;!s&&(i>n.flipOk*.55||e>n.spinOk*.6)&&(this.wob=Math.max(this.wob,.7),o=.86),a&&(o=1.05),this.vx*=o,this.vy*=o,this.vz*=o,this.state="ride",this.yaw=Math.atan2(this.vx,this.vz),Math.round(this.spin/dr)&1&&(this.sw=!this.sw),this.wasJump=!1,this.crouch=0,this.spin=this.flip=0,this.grab=null,this.emit("land",t,{t:l,perfect:a,air:this.airT}),l&&(this.flow=Math.min(1,this.flow+.1+l.pts/1500),this.combo++)}crash(t,e="fall"){this.state="crash",this.ct=0,this.croll=0,this.grab=null,this.combo=0;let i=Math.hypot(this.vx,this.vz);this.crv=gt(i*.55,3,11),this.vy=Math.max(this.vy,0)+2.4,this.flow=Math.max(0,this.flow-.25),this.wasJump=!1,this.crouch=0,this.boosting=0,this.emit("crash",t,e)}s_crash(t){this.ct+=t;let e=this.W.height(this.x,this.z,this.g);this.vy-=Mn*t;let i=Math.hypot(this.vx,this.vz),n=Math.max(0,i-(this.y<=e+.02?7.5:.5)*t)/(i||1);this.vx*=n,this.vz*=n,this.x+=this.vx*t,this.z+=this.vz*t,this.y+=this.vy*t,this.y<e&&(this.y=e,this.vy<-3?(this.vy*=-.28,this.emit("thump",1)):this.vy=this.vx*this.g[0]+this.vz*this.g[1]),this.croll+=Math.max(0,i*.85)*t;let s=this.W.solid(this.x,this.z,.3);s&&(this.vx*=-.2,this.vz*=-.2,this.x+=(this.x-s[0])*.1,this.z+=(this.z-s[1])*.1),(this.ct>1.15&&i<2.5||this.ct>2.6||this.ct>.7&&this.in.jump)&&(this.state="ride",this.yaw=this.home!=null?this.home:Math.atan2(-this.g[0],-this.g[1]),this.y=e,this.normal(),this.vx=Math.sin(this.yaw)*4,this.vz=Math.cos(this.yaw)*4,this.vy=0,this.spin=this.flip=0,this.wasJump=!1,this.up=.5,this.emit("up"))}hits(t){let e=this.W.solid(this.x,this.z,.34);if(!e||this.y>this.W.g.sample(e[0],e[1])+e[3])return;let i=this.x-e[0],n=this.z-e[1],s=Math.hypot(i,n)||1,a=i/s,l=n/s,o=this.vx*a+this.vz*l,c=e[2]+.36;if(this.x=e[0]+a*c,this.z=e[1]+l*c,!(o>-.5)){if(-o>5.5&&this.L.tree==="crash"&&!this.ai)return this.vx-=o*a*1.3,this.vz-=o*l*1.3,this.emit("tree",-o,e),this.crash(-o,"tree");this.vx-=o*a*1.25,this.vz-=o*l*1.25,this.vx*=.72,this.vz*=.72,this.yaw=Math.atan2(this.vx,this.vz),this.wob=.5,this.emit("tree",-o,e)}}rails(t){for(let e of this.W.rails){let i=this.x-e.x,n=this.z-e.z;if(i*i+n*n>(e.len+4)**2)continue;let s=e.at(this.x,this.z);if(!s)continue;let a=this.L.magnet*(e.w>.3?1.25:1);if(Math.abs(s.v)>a||this.y<s.y-.55||t&&(this.y>s.y+.12+Math.max(0,-this.vy)*.02||this.vy>1.5)||!t&&s.u>2.2)continue;let l=this.vx*e.tx+this.vz*e.tz;if(l<3)continue;let[o,c]=this.align();if(t&&c>this.L.flipOk)continue;let h=t&&this.airT>.5?this.trick(!1):null;return this.state="rail",this.rail=e,this.ru=Math.max(0,s.u),this.rv=s.v,this.rs=l,this.rt=0,this.ryaw=0,this.rside=Math.abs(this.spin)>.8?Math.sign(this.spin):0,this.spin=this.flip=0,this.grab=null,this.emit("rail",1,{t:h,r:e}),!0}return!1}s_rail(t){let e=this.rail,i=this.in;this.rt+=t;let n=(e.b[1]-e.a[1])/e.len;this.rs+=(-n*Mn*.75-.25)*t,this.rs=Math.max(this.rs,5),this.ru+=this.rs*t,this.rv=me(this.rv,0,9,t);let s=e.x+e.tx*this.ru+e.tz*this.rv,a=e.z+e.tz*this.ru-e.tx*this.rv,l=e.at(s,a);Math.abs(i.x)>.3&&(this.rside=-Math.sign(i.x)),this.ryaw=me(this.ryaw,this.rside*1.45,8,t),this.yaw=e.hd,this.vx=e.tx*this.rs,this.vz=e.tz*this.rs,this.vy=n*this.rs,this.x=s,this.z=a;let o=this.charge(t);if(!l||this.ru>=e.len||o){let c=o?3.2+1.8*(this.crouch||0):.9;this.railDone=this.rt,this.vy+=c,this.y+=.05,this.rail=null;let h=Math.round((60+150*this.rt*(this.rside?1.35:1))/5)*5,u=this.rside?"Boardslide":"50-50 Grind",f=this.ryaw;this.takeoff(!1,c,null),this.spin=0,this.sr=0,this.yawOff=f;let d={name:u,pts:h,rail:1};this.trickLog.push(d),this.flow=Math.min(1,this.flow+.1),this.emit("railoff",1,{t:d}),this.wasJump=!1;return}this.y=l.y,this.ny=1,this.nx=this.nz=0}enterPipe(t,e=0){let i=this.W.pipe;this.state="pipe",this.ps=t,this.pq=e,this.pvs=4,this.pvq=0,this.side=1,this.hits_=0,this.po={},i.pt(t,e,this.po),this.x=this.po.x,this.y=this.po.y,this.z=this.po.z,this.yaw=0,this.spin=this.flip=0,this.pitch=0,this.pyaw=0}s_pipe(t){let e=this.W.pipe,i=this.in,n=this.L,s=this.po;if(this.locked){e.pt(this.ps,this.pq,s),this.x=s.x,this.y=s.y,this.z=s.z,this.pn(s),this.charge(t),this.wasJump=!1,this.vx=this.vy=this.vz=0;return}this.st=me(this.st,gt(i.x,-1,1),8,t);let a=e.k(this.ps),l=e.prof(this.pq)[2],o=e.deck(this.ps-.5)-e.deck(this.ps+.5);this.pvs+=(Mn*o*.92-.0105*this.pvs*this.pvs-.18)*t,this.pvq+=(-Mn*Math.sin(l)*a-.0022*this.pvq*Math.abs(this.pvq))*t;let c=this.st*2.1*t,h=Math.cos(c),u=Math.sin(c),f=this.pvs,d=this.pvq;if(this.pvs=Math.max(2.2,f*h+d*u),this.pvq=d*h-f*u,i.y<-.4&&(this.pvs=Math.max(2.5,this.pvs-6*t)),this.pvs>8.6&&(this.pvs-=(this.pvs-8.6)*2.2*t),Math.abs(this.pq)<e.F+2&&a>.5){let M=this.side*dt(12.6,14.8,this.power*.5),g=dt(.5,2.3,n.auto)*(Math.abs(this.st)<.2?1:.35);this.pvq*this.side<Math.abs(M)&&(this.pvq+=gt(M-this.pvq,-1,1)*g*9*t)}Math.abs(l)>.25&&this.pvq*l>0&&(this.in.jump||n.auto>.9)&&(this.pvq+=Math.sign(this.pvq)*2.6*t);let x=this.charge(t);i.jump||(this.crouch=Math.max(0,this.crouch-t*4)),this.ps+=this.pvs*t,this.pq+=this.pvq*t,this.edge=gt(Math.abs(l)*.35+Math.abs(this.st)*.5,0,1);let p=e.Q,v=Math.sign(this.pq);if(this.pyaw=Math.atan2(this.pvq,this.pvs),this.ps>e.a1-6){e.pt(this.ps,gt(this.pq,-e.F,e.F),s),this.state="ride",this.x=s.x,this.z=s.z,this.y=this.W.height(this.x,this.z,this.g),this.yaw=0,this.vx=0,this.vz=Math.max(8,this.pvs),this.vy=0,this.normal(),this.emit("pipeend");return}if(Math.abs(this.pq)>=p)if(a<.6||Math.abs(this.pvq)<2)this.pq=v*(p-.02),this.pvq=-v*2;else{let M=x||this.wasJump?1.3+1.3*Math.min(1,this.crouch+.3):n.auto>.9?1:0;this.wasJump=this.in.jump;let g=gt(Math.abs(this.pvq)*.72+M,4.4,8.7);e.pt(this.ps,v*p,s),this.takeoff(!0,M,null),this.state="pair",this.side=v,this.vy=g,this.vz=this.pvs*.97,this.vx=0,this.x=s.x-v*.3,this.y=s.y,this.lipS=this.ps,this.gAir=7.4,this.ttl=2*g/this.gAir,this.at0=this.ttl,this.y0=this.y,this.peak=this.y,this.grabs={},this.hits_++,this.over=0,this.pairYaw=this.pyaw,this.emit("lip",g);return}e.pt(this.ps,this.pq,s),this.vx=(s.x-this.x)/t,this.vy=(s.y-this.y)/t,this.vz=this.pvs,this.x=s.x,this.y=s.y,this.z=s.z,this.pn(s)}pn(t){this.nx=-Math.sin(t.th),this.ny=Math.cos(t.th),this.nz=.3*Math.cos(t.th);let e=1/Math.hypot(this.nx,this.ny,this.nz);this.nx*=e,this.ny*=e,this.nz*=e}s_pair(t){let e=this.W.pipe;this.airT+=t,this.vy-=this.gAir*t,this.y+=this.vy*t,this.ps+=this.vz*t,this.z=e.z+this.ps;let i=e.deck(this.ps);this.y>this.peak&&(this.peak=this.y),this.over=Math.max(this.over||0,this.y-i);{let n=this.vy,s=this.y-i;this.ttl=(n+Math.sqrt(Math.max(0,n*n+2*this.gAir*s)))/this.gAir}if(this.rotate(t),this.pq=this.side*e.Q,this.half=1-this.ttl/this.at0,this.y<=i-.05&&this.vy<0){let[n,s]=this.align(),a=this.L;this.y0=i;let l=this.over;if(this.over=0,(s>a.flipOk||n>a.spinOk*1.2)&&a.auto<.9){this.pvq=-this.side*5,this.state="pipe",this.pq=this.side*(e.Q-.4),this.pcr=1.2,this.emit("crash",8,"pipe"),this.wob=1.2,this.combo=0,this.spin=this.flip=0,this.pvs=Math.max(4,this.vz*.6),this.side*=-1;return}let o=s<.25&&n<.3,c=this.spin;this.spin+=this.side*0;let h=this.trick(o)||{name:l>5?"Huge Air":"Straight Air",pts:60,air:this.airT,perfect:!1};h.h=l,h.pts=Math.round((h.pts+l*3.28*9)/5)*5,this.trickLog.includes(h)||this.trickLog.push(h),this.spin=this.flip=0,this.state="pipe",this.pq=this.side*(e.Q-.06),this.pvq=-this.side*Math.min(Math.abs(this.vy)*(o?.98:.9),10.6),this.pvs=this.vz,this.side*=-1,this.flow=Math.min(1,this.flow+.15),this.wasJump=this.in.jump,this.grab=null,this.crouch=0,this.emit("land",6,{t:h,perfect:o,air:this.airT,pipe:!0}),this.combo++,this.sw=!1}}};var sn=(r=0,t=0,e=0)=>new D(r,t,e),Yh=sn(1,0,0),Vl=sn(0,1,0),Qh=sn(),Nd=sn(),ga=sn(),zi=sn(),xi=sn(),mr=sn(),mx=new ci,bn=new ci,gx=new kt,gr=(r,t,e)=>(ga.copy(e).normalize(),Qh.copy(t).addScaledVector(ga,-t.dot(ga)).normalize(),Nd.crossVectors(Qh,ga),r.setFromRotationMatrix(gx.makeBasis(Qh,ga,Nd))),Gl=class{constructor(t,e,i,n,s,a={}){this.E=t,this.W=e,this.r=s,this.l=n,this.m=new ur(t,i,n),this.a=new Ls(this.m,i,{scale:n.scale||1.1}),this.q=new ci,this.p=sn(),this.o=a,this.land=0,this.pop=0,this.skid=0,this.cr=0,this.snow=0,this.root=new kt,this.px=null,this.acc=0,this.pose=null,this.wind=sn(),this.first=!0,this.bend=0,this.vis=!0,this.cm=sn()}look(t){this.l=t,this.m.look(t),this.a.scale=t.scale||1.1}snap(){this.first=!0,this.px=null,this.land=this.pop=this.skid=0}weights(){let t=this.r,e=[];if(this.pose)return this.pose;let i=t.lean||0;if(t.state==="ride"){if(t.locked)return this.o.ready||[["ready",1]];let n=t.tuck||0,s=t.brake||0,a=t.crouch||0,l=zt(.06,.75,Math.abs(i)),o=this.land,c=Math.max(0,1-n*.95-s*.9-a*.9-l*.85);return e.push(["ride",c+.04],[i>0?"toe":"heel",l*(1-a*.6)],["tuck",n*(1-l*.55)*(1-a)],["brake",s],["crouch",a*1.5]),o>.01&&e.push(["land",o*2.4]),this.pop>0&&e.push(["pop",this.pop*2]),t.wob>0&&e.push(["air",t.wob*.6]),e}if(t.state==="air"||t.state==="pair"){if(t.grab)return[[t.grab,1]];let n=zt(1.4,4,Math.abs(t.sr)),s=zt(1.4,3.6,Math.abs(t.fr)),a=zt(.42,.12,t.ttl)*(t.airT>.3?1:0),l=zt(.26,.02,t.airT)*(t.state==="air"?1:.4);return e.push(["air",Math.max(.05,1-n-s-a*.7-l)],[t.sr>0?"spinL":"spinR",n],["flip",s*1.2],["land",a*.55],["pop",l*1.4]),e}if(t.state==="rail")return[["grind",1]];if(t.state==="crash")return t.ct>.85&&this.slow?[["sit",1]]:[["tumble",1]];if(t.state==="pipe"){let n=Math.abs(t.po?.th||0),s=t.pvq*t.pq>0,a=zt(.2,1.1,n);return e.push(["ride",.3],["crouch",a*(s?1.1:.5)+(t.crouch||0)],[t.st>0?"toe":"heel",Math.abs(t.st)*.8],["ride",1-a*.7]),this.land>.01&&e.push(["land",this.land*2]),e}return[["ride",1]]}orient(t){let e=this.r,i=mx,n=0,s=0;if(e.state==="ride"||e.state==="rail"){let l=e.state==="ride"?(e.brake||0)*zt(1,6,e.speed):0;this.skid=me(this.skid,l*1.22,9,t),xi.set(e.nx,e.ny,e.nz);let o=e.yaw+this.skid+(e.state==="rail"?e.ryaw:0)+(e.locked?this.o.stand??0:0);zi.set(Math.sin(o),0,Math.cos(o)),gr(i,zi,xi);let c=e.state==="rail"?0:e.lean*.8*(1-this.skid*.6)-this.skid*.3;i.multiply(bn.setFromAxisAngle(Yh,c)),n=this.wasAir?30:16,this.wasAir=0}else if(e.state==="air"){let l=Math.atan2(e.vx,e.vz)+(e.yawOff||0)*Math.exp(-e.airT*4),o=zt(0,.35,e.airT),c=e.pitch*(1-.55*zt(.5,.05,e.ttl))-.1*o;zi.set(Math.sin(l)*Math.cos(c),Math.sin(c),Math.cos(l)*Math.cos(c)),xi.set(-Math.sin(l)*Math.sin(c),Math.cos(c),-Math.cos(l)*Math.sin(c)),gr(i,zi,xi),mr.set(-Math.cos(l),0,Math.sin(l)),i.multiply(bn.setFromAxisAngle(Vl,e.spin)),e.flip&&i.premultiply(bn.setFromAxisAngle(mr,e.flip));let h=e.grab==="method"?.5:0;this.tw=me(this.tw||0,h,6,t),this.tw&&i.multiply(bn.setFromAxisAngle(Yh,-this.tw)),n=Math.abs(e.sr)+Math.abs(e.fr)>.5?40:16,s=zt(0,.14,e.airT),this.wasAir=1}else if(e.state==="pipe"){let l=e.po,o=l.th,c=Math.cos(e.pyaw),h=Math.sin(e.pyaw),u=-.32*this.W.pipe.k(e.ps);zi.set(h*Math.cos(o),h*Math.sin(o)+c*u,c),xi.set(-Math.sin(o),Math.cos(o),-u*Math.cos(o)),gr(i,zi,xi),i.multiply(bn.setFromAxisAngle(Yh,gt(e.st,-1,1)*.35)),n=46,e.locked&&(zi.set(0,0,1),gr(i,zi,xi.set(0,1,.15))),this.wasAir=0}else if(e.state==="pair"){let l=Math.sin(Math.PI*gt(e.half??0,0,1)),o=e.side;zi.set(0,gt(e.vy*.11,-1,1),.62+.5*l).normalize(),xi.set(-o*(1-l*.72),l*.95,0).normalize(),gr(i,zi,xi),i.multiply(bn.setFromAxisAngle(Vl,e.spin)),mr.crossVectors(zi,xi).normalize(),e.flip&&i.premultiply(bn.setFromAxisAngle(mr,e.flip)),n=Math.abs(e.sr)+Math.abs(e.fr)>.5?30:13,s=zt(0,.2,e.airT)}else{let l=Math.atan2(e.vx,e.vz)||e.yaw;Math.hypot(e.vx,e.vz)>.6&&(this.cy=l);let o=this.cy??e.yaw,c=e.croll*1.55;xi.set(e.g?-e.g[0]:0,1,e.g?-e.g[1]:0),zi.set(Math.sin(o),0,Math.cos(o)),gr(i,zi,xi),this.slow=Math.hypot(e.vx,e.vz)<3.2,this.slow?i.multiply(bn.setFromAxisAngle(Vl,1.3)):(mr.set(-Math.cos(o),0,Math.sin(o)),i.multiply(bn.setFromAxisAngle(Vl,.9)).premultiply(bn.setFromAxisAngle(mr,-c)),this.rk=1),n=this.slow?9:26,s=this.slow?0:1}this.first?(this.q.copy(i),this.pv=s):(this.q.slerp(i,1-Math.exp(-n*t)),this.pv=me(this.pv||0,s,14,t));let a=e.state==="crash"?.38:.72;xi.set(0,1,0).applyQuaternion(this.q),this.p.set(e.x,e.y+.015,e.z),e.state==="pipe"&&!e.locked&&this.p.addScaledVector(xi,.055),this.pv>.002&&(this.p.y+=a*this.pv,this.p.addScaledVector(xi,-a*this.pv)),this.cm.set(e.x,e.y+.8,e.z),this.root.makeRotationFromQuaternion(this.q).setPosition(this.p)}update(t,e={}){let i=this.r,n=this.E;this.land=Math.max(0,this.land-t*2.7),this.pop=Math.max(0,this.pop-t*4),this.snow=Math.max(0,this.snow-t*.1),this.orient(Math.max(t,1e-4));let s=this.a;s.set(this.weights()),this.first&&(s.snap(),this.first=!1),s.stiff=i.state==="air"||i.state==="pair"?1.15:i.state==="crash"?.9:1,s.shake=i.state==="ride"?gt(i.speed/40,0,1)*.35+(i.wob>0?.9:0):i.state==="crash"&&!this.slow?1.6:.1,this.gaze?(s.look.yaw=this.gaze[0],s.look.pitch=this.gaze[1],s.look.w=me(s.look.w,1,6,t)):s.look.w=me(s.look.w,0,8,t),this.wind.set(-i.vx*.8,-i.vy*.5,-i.vz*.8),this.wind.x+=Math.sin(n.time*2.3)*.8,s.wind=this.wind,s.update(t,this.root),this.m.U.uSnow.value=gt(this.snow,0,1);{let a=n.ground,l=gt((i.x+1024)/4,0,510),o=gt(i.z/4,0,766),c=l|0,h=o|0,u=l-c,f=o-h,d=a.litData,m=(p,v)=>d[(v*512+p)*2],x=dt(dt(m(c,h),m(c+1,h),u),dt(m(c,h+1),m(c+1,h+1),u),f)/255;this.m.U.uBk.value=me(this.m.U.uBk.value,x,8,t||.1)}}snowfx(t,e,i,n){let s=this.r,a=this.W,l=s.speed;if(s.state!=="ride"||s.locked){if(this.px=null,s.state==="pipe"&&n&&!s.locked){let _=Math.abs(s.st)*.8+Math.abs(s.po.th)*.18;for(this.acc+=t*_*l*4;this.acc>1;)this.acc--,i.add(s.x+(Math.random()-.5)*.5,s.y+.06,s.z-.4,-Math.sin(s.po.th)*1.2+(Math.random()-.5)*2,1+Math.random()*1.4,s.vz*.5,.18+Math.random()*.2,.5,.3,0,s.y-.6,0,0)}if(s.state==="crash"&&n){let _=Math.hypot(s.vx,s.vz);for(this.acc+=t*_*1.7;this.acc>1;)this.acc--,this.puff(i,2,.26+Math.random()*.3,_*.3,.55);_>2&&e&&e.seg(s.x-s.vx*t,s.z-s.vz*t,s.x,s.z,.42,.5,.5)}return}let o=s.yaw+this.skid,c=Math.sin(s.yaw),h=Math.cos(s.yaw),u=-h,f=c,d=s.lean,m=zt(.12,.7,Math.abs(d)),x=zt(.1,.9,this.skid),p=s.powder,v=Math.sign(d)*m*.1,M=s.x+u*v,g=s.z+f*v;if(e&&(this.px&&Math.hypot(M-this.px[0],g-this.px[1])<6?Math.hypot(M-this.px[0],g-this.px[1])>.16&&(e.seg(this.px[0],this.px[1],M,g,dt(dt(.135,.075,m),.62,x),dt(dt(.34,.85,m),.45,x)+p*.4,dt(.25,.75,m)+x*.2+p*.3),this.px=[M,g]):this.px=[M,g]),!i||!n)return;let y=vx(s)*(1+p*1.6)+p*.9;this.acc+=t*y*gt(l,0,34)*4.2*(this.E.q.spray||1);let b=0,S=x>.3?0:-Math.sign(d||s.st),A=s.g;for(;this.acc>1&&b++<14;){this.acc--;let _=Math.random(),E=Math.random(),R=(_-.62)*1.1,C=(1.4+E*2.6+l*.1)*(x>.3?.3:1),I=1+Math.random()*2.2+l*.05*(x>.3?1.5:1),z=x>.3?.75:.52,O=s.x+c*R+u*(v*2+(x>.3?(E-.5)*1.1:0)),L=s.z+h*R+f*(v*2+(x>.3?(E-.5)*1.1:0)),U=s.y+.04,N=s.vx*z+u*S*C,B=s.vz*z+f*S*C,q=s.vy*z+I;Math.random()<.42?i.add(O,U,L,N*1.15,q*1.25,B*1.15,.01+Math.random()*.02,.35+Math.random()*.55,.85,1,s.y,A[0],A[1],s.x,s.z):i.add(O,U,L,N,q,B,.18+Math.random()*.34+p*.3,.45+Math.random()*.7,.5+.3*y,0,s.y,A[0],A[1])}}puff(t,e,i,n,s=.8){let a=this.r,l=a.g||[0,0];for(let o=0;o<e;o++){let c=Math.random()*6.28,h=.4+Math.random();if(t.add(a.x+Math.cos(c)*.3,a.y+.1,a.z+Math.sin(c)*.3,a.vx*.45+Math.cos(c)*n*h,a.vy*.3+(.6+Math.random()*1.2)*n*.5,a.vz*.45+Math.sin(c)*n*h,i*(.8+Math.random()*.9),.5+Math.random()*.8,s,0,a.y,l[0],l[1]),o&1){let u=Math.random()*6.28;t.add(a.x,a.y+.1,a.z,a.vx*.6+Math.cos(u)*n*1.7*h,a.vy*.4+(1+Math.random()*2)*n*.55,a.vz*.6+Math.sin(u)*n*1.7*h,.012+Math.random()*.02,.5+Math.random()*.7,.9,1,a.y,l[0],l[1])}}}show(t){t!==this.vis&&(this.vis=t,this.m.show(t))}dispose(){this.m.dispose()}},vx=r=>gt(r.edge,0,1.3)*zt(3,14,r.speed);var va=(r=0,t=0,e=0)=>new D(r,t,e),si=va(),rn=va(),ub=va(),Hl=class{constructor(t){this.E=t,this.c=t.cam,this.off=va(0,2,-5),this.look=va(0,0,5),this.h=0,this.pi=0,this.fov=58,this.kick=0,this.kv=0,this.shake=0,this.roll=0,this.t=0,this.mode="chase",this.ang=0}snap(){this.cut=!0}hit(t){this.kv-=t}rattle(t){this.shake=Math.max(this.shake,t)}aim(t,e,i,n){let s=Math.hypot(e.vx,e.vz),a=this.cut,l=(f,d,m)=>a?d:me(f,d,m,t),o=e.state,c=57,h=9,u=9;if(this.mode==="orbit"){this.ang+=t*(this.spin??.22);let f=this.R??4.3,d=this.H??1.35;si.set(Math.sin(this.ang)*f,d,Math.cos(this.ang)*f),rn.set(Math.cos(this.ang)*(this.side||0),this.L??.95,-Math.sin(this.ang)*(this.side||0)),c=this.F??46,h=4,u=5}else if(o==="pipe"||o==="pair"||n.pipe&&e.state==="crash"){let f=i.pipe,d=o==="pair"?1:0;this.pq=l(this.pq||0,e.pq*.46,3);let m=e.ps-6.3,x=f.pt(m,gt(this.pq,-f.Q,f.Q),{});d?(si.set(-e.side*5.2,-1-Math.min(1.4,Math.max(0,e.y-f.deck(e.ps))*.22),-5.7),rn.set(e.side*.5,.55,1.5)):(si.set(x.x-e.x,x.y+1.95-e.y,x.z-e.z),rn.set(gt((f.x-e.x)*.34,-4,4),.75,3.6)),c=d?57:62,h=d?4.2:5,u=5.5}else{let f=o==="air",d=s>1.5?Math.atan2(e.vx,e.vz):e.yaw;this.h=a?d:this.h+fr(d-this.h)*(1-Math.exp(-(f?1.8:o==="crash"?1.2:4.6)*t));let m=s>1.5?Math.atan2(e.vy,s):Math.atan(e.g[0]*Math.sin(this.h)+e.g[1]*Math.cos(this.h));this.pi=l(this.pi,f?gt(m,-.75,.1)*.8:gt(m,-.9,.3),f?1.1:3.2);let x=n.big?1:0,p=f?e.y-i.g.sample(e.x,e.z):0,v=(f?5.9+x*1.6:4.35)+s*(f?.02:.045)+(o==="crash"?1.4:0),M=(f?2:1.72)+s*.009-gt(p*.2,0,2.4)+(o==="crash"?.6:0),g=Math.cos(this.pi),y=Math.sin(this.pi),b=Math.sin(this.h),S=Math.cos(this.h);si.set(-b*g*v,-y*v+M,-S*g*v);let A=f?3.2:6.5;rn.set(b*g*A,y*A+(f?.85:1.22)+(n.tilt||0),S*g*A),c=55+17*zt(9,36,s)+(e.boosting>0?6:0),h=f?5.5:11,u=f?6:10}a?(this.off.copy(si),this.look.copy(rn),this.fov=c):(this.off.lerp(si,1-Math.exp(-h*t)),this.look.lerp(rn,1-Math.exp(-u*t)),this.fov=me(this.fov,c,3.2,t)),this.cut=!1}update(t,e,i,n={}){this.t+=t,this.aim(t,e,i,n),this.kv+=(-this.kick*190-this.kv*15)*t,this.kick+=this.kv*t,this.shake=Math.max(0,this.shake-t*1.9);let s=this.c,a=n.focus||e;if(si.set(a.x,a.y,a.z),rn.copy(si).add(this.look),si.add(this.off),this.still||(si.y+=this.kick*.5,rn.y+=this.kick*.35),!n.pipe||e.state==="ride"){let c=i.height(si.x,si.z)+.62;si.y<c&&(si.y=c)}let l=this.still?0:this.shake*.1+(n.rough||0),o=this.t;l>0&&(si.x+=Math.sin(o*47)*l,si.y+=Math.sin(o*53+1)*l,rn.x+=Math.sin(o*41+2)*l*1.6,rn.y+=Math.sin(o*59+3)*l*1.6),s.position.copy(si),this.roll=me(this.roll,this.mode==="chase"&&e.state==="ride"?-(e.lean||0)*.075:0,5,t),s.up.set(0,1,0),s.lookAt(rn),this.roll&&s.rotateZ(this.roll),s.fov=this.wide?Math.min(86,this.fov*this.wide):this.fov,s.updateProjectionMatrix(),s.updateMatrixWorld()}};var vr=class{constructor(t,e,i={}){this.r=t,this.t=e,this.o={skill:1,lane:0,tricks:.6,seed:1,...i},this.rnd=He(this.o.seed*7919+13),this.s=0,this.d=0,this.q={},this.p={},this.wig=this.rnd()*9,this.plan=null,this.line=null,this.hold=0}think(t,e){let i=this.r,n=this.t,s=i.in,a=this.o;n.near(i.x,i.z,this.s,this.q),this.s=this.q.s,this.d=this.q.d,this.wig+=t;let l=i.speed;if(s.x=0,s.y=0,s.boost=!1,i.state==="air"){this.air(t);return}if(i.state==="rail"){s.jump=!1,s.x=this.railX||0;return}if(i.state==="crash"){s.jump=!1;return}this.plan=null;let o=gt(l*(a.look||.85),7,26);n.at(this.s+o,this.p);let c=this.p,h=gt(a.lane+Math.sin(this.wig*.31+a.seed)*1.2,-1,1)*c.w*.42;if(this.line){let g=this.line(this.s+o*.92,this.s,l);g!=null&&(h=g)}let u=i.W.kickers.find(g=>g.track===n.name&&g.s>this.s+2&&g.s<this.s+95);if(u&&!this.skipK){let g=gt((this.s+95-u.s)/55,0,1),y=(u.x-c.x)*c.tz-(u.z-c.z)*c.tx;h=dt(h,(u.f.d||0)+gt(a.lane,-.6,.6)*1.6,g),this.kick=u}if(e)for(let g of e){if(g===i)continue;let y=g.x-i.x,b=g.z-i.z,S=Math.hypot(y,b);if(!g.ai&&i.ai&&S<14&&S>.01){let A=y*Math.sin(i.yaw)+b*Math.cos(i.yaw),_=y*Math.cos(i.yaw)-b*Math.sin(i.yaw);A>-1.5&&Math.abs(_)<2.9&&(h-=Math.sign(_||(a.lane<0?1:-1))*(1.2+3.6*(1-S/14)))}else if(S<9&&S>.01){let A=y*Math.sin(i.yaw)+b*Math.cos(i.yaw),_=y*Math.cos(i.yaw)-b*Math.sin(i.yaw);A>-1&&Math.abs(_)<2.2&&(h-=Math.sign(_||1)*2.4*(1-S/9))}}let f=c.x+h*c.tz,d=c.z-h*c.tx,m=Math.atan2(f-i.x,d-i.z),x=fr(m-Math.atan2(i.vx,i.vz)*(l>2?1:0)-(l>2?0:i.yaw));s.x=gt(-x*dt(2.6,4.2,zt(8,26,l)),-1,1);let p=0;for(let g=10;g<60;g+=8)p=Math.max(p,Math.abs(n.at(this.s+g,{}).k));let v=Math.sqrt((a.grip||11.5)*a.skill/Math.max(p,.002)),M=l-v;if(M>2.5?s.y=-gt(M*.22,0,1):Math.abs(s.x)<.5&&M<-1&&(s.y=1),this.vmax&&l>this.vmax&&(s.y=-gt((l-this.vmax)*.3+.36,0,1)),this.kick){let g=this.kick.s-this.s;if(g<0||g>100)this.kick=null;else{let y=g/Math.max(l,4);s.jump=y<.75&&Math.abs(this.d-(this.kick.f.d||0))<this.kick.w,g<16&&(s.y=0)}}else s.jump=!1;i.flow>.55&&p<.006&&!this.kick&&a.boost!==!1?s.boost=this.boosting=!0:i.boosting>0&&(s.boost=!0)}air(t){let e=this.r,i=e.in,n=this.o;if(!this.plan){let o=e.ttl,c=this.rnd()<n.tricks,h=Math.max(0,Math.floor((o-.45)/.98)),u=Math.max(0,Math.floor((o-.4)/.52));this.plan={spin:0,flip:0,grab:o>.9,sg:this.rnd()<.5?1:-1},c&&o>1.1&&(this.rnd()<.35&&o>1.55?this.plan.flip=this.rnd()<.5?1:-1:this.plan.spin=Math.min(u,1+Math.floor(this.rnd()*4))||0),this.force&&Object.assign(this.plan,this.force(e)||{})}let s=this.plan;if(i.x=i.y=0,i.jump=!1,e.airT<.06)return;let a=s.spin*Math.PI,l=Math.abs(e.spin);s.spin&&l<a-.55&&e.ttl>.2&&(i.x=s.sg),s.flip&&Math.abs(e.flip)<Math.abs(s.flip)*Math.PI*2-.9&&e.ttl>.2&&(i.y=-Math.sign(s.flip)),s.grab&&e.airT>.3&&e.ttl>.42&&(i.jump=!0)}};var xr=[{id:"race",name:"Downhill Race",tip:"Six riders, one finish line.",how:["Lean into every turn.","Push up to tuck and go faster.","Hit the jumps to fill your boost."],track:"run"},{id:"pipe",name:"Halfpipe",tip:"Giant walls. Huge air.",how:["Hold JUMP up the wall, let go at the top.","Spin and grab while you fly.","Land straight to go higher."],track:"pipe",trick:1},{id:"style",name:"Slopestyle",tip:"Rails, boxes and three big jumps.",how:["Ride onto rails to slide them.","Do a different trick on every jump.","Clean landings score more."],track:"style",trick:1},{id:"air",name:"Big Air",tip:"One monster jump. Three tries.",how:["Hold JUMP on the ramp, let go at the top.","Push up or down to flip.","Your best jump counts."],track:"bigair",trick:1},{id:"slalom",name:"Slalom",tip:"Carve between the gates.",how:["Ride between every pair of poles.","Look at the next gate, not this one.","A missed gate costs 3 seconds."],track:"run"},{id:"aval",name:"Avalanche",tip:"Outrun the mountain!",how:["Tuck and do not look back.","Stay on the smooth snow.","Use your boost when it gets close."],track:"run"},{id:"free",name:"Free Ride",tip:"No clock. Find the golden snowflakes.",how:["Go anywhere you like.","Collect golden snowflakes.","Look in the trees and off the jumps."],track:"run"}],wn=Object.fromEntries(xr.map(r=>[r.id,r])),Sn={style:{easy:[350,900,1700],normal:[500,1300,2200],pro:[1e3,2e3,3200]},pipe:{easy:[900,1700,2700],normal:[1300,2500,3900],pro:[2200,3700,5400]},air:{easy:[200,380,650],normal:[260,520,800],pro:[450,800,1200]},free:{easy:[8,18,30],normal:[12,24,38],pro:[18,34,50]}};function Fd(r,t){let e=r.r;if(r.level!=="easy"||r.ev==="pipe"||e.state!=="ride"||e.locked||!r.q)return;let i=r.q.w||12,n=r.ev==="free"?.45:1,s=1-Math.min(1,Math.abs(t.x)*1.6),a=e.speed,l=r.track.at(r.s+gt(a*.8,6,24)),o=e.yaw-l.hd;o=Math.atan2(Math.sin(o),Math.cos(o));let c=gt((Math.abs(r.d)-i*.66)/(i*.34),0,1)*Math.sign(r.d),h=r.ev==="style"||r.ev==="air"?gt(r.d*.1,-.4,.4):0;t.x=gt(t.x+n*(s*gt(o*1.9+h*.8,-.75,.75)+c*.55),-1,1)}var an=r=>{let t=Math.floor(r/60),e=r-t*60;return(t?t+":"+(e<10?"0":""):"")+e.toFixed(2)},nu=(r,t,e,i,n,s,a)=>{let l=He(s),o=r.W,c=[],h={},u=(d,m,x=.95)=>{qt(t,d,m,h),!o.solid(h.x,h.z,.8)&&c.push({x:h.x,y:o.g.sample(h.x,h.z)+x,z:h.z,s:d})};for(let d of o.kickers)if(d.track===t.name&&d.s>e&&d.s<i)for(let m=0;m<4;m++){let x=16+m*9,p=d.x+d.tx*x,v=d.z+d.tz*x;c.push({x:p,z:v,y:o.g.sample(p,v)+d.H+1.6+3.2*Math.sin((m+1)/5*3.1),s:d.s+x})}let f=0;for(;c.length<n&&f++<400;){let d=dt(e+60,i-60,l()),m=t.at(d).w;if(!o.kickers.some(x=>x.track===t.name&&d>x.s-40&&d<x.s+80))if(a&&l()<.45){let x=l()<.5?-1:1;u(d,x*(m+7+l()*24))}else{let x=(l()*2-1)*m*.72,p=(l()-.5)*.16;for(let v=0;v<4;v++)u(d+v*7,gt(x+p*v*7,-m*.85,m*.85))}}return c.sort((d,m)=>d.s-m.s)},Bn=class{constructor(t){this.G=t,this.time=0,this.score=0,this.over=!1,this.tricks=[],this.flakes=[],this.got=0,this.ev=wn[t.ev]}get L(){return this.G.level}tick(t){this.time+=t}trick(t){this.tricks.push(t),this.score+=t.pts}medal(t,e){return t>=e[2]?3:t>=e[1]?2:t>=e[0]?1:0}progress(){return 0}end(t){this.over||(this.over=!0,this.G.finish({ev:this.G.ev,medal:0,time:this.time,score:this.score,got:this.got,tricks:this.tricks,...t}))}},Zh=class extends Bn{static plan(t){return{from:8}}setup(){let t=this.G,e=this.t=t.W.tracks.run;this.fin=t.lay.fin;let i=[1.3,-1.3,3.9,-3.9,6.5,-6.5];this.ai=[];let n=qt(e,2.5,i[0]);t.place(n.x,n.z,n.hd),t.rivals(5).forEach((a,l)=>{let o=new pr(t.W,{level:"normal"});o.ai=!0;let c=qt(e,2.5,i[l+1]);o.place(c.x,c.z,c.hd),o.locked=!0;let h=new vr(o,e,{seed:l*3+5,lane:[-.35,.45,-.7,.75,0][l],skill:[1.05,1,.96,.92,.88][l],tricks:[.8,.5,.7,.4,.6][l]}),u=t.addBody(o,a);this.ai.push({r:o,D:h,b:u,l:a,s:0,pace:[1.03,1,.97,.94,.9][l],end:0})}),this.flakes=nu(t,e,60,this.fin,22,5),this.s=0,this.place=1}go(){for(let t of this.ai)t.r.locked=!1,t.r.vx=Math.sin(t.r.yaw)*(2.2+Math.random()),t.r.vz=Math.cos(t.r.yaw)*(2.2+Math.random())}tick(t){super.tick(t);let e=this.G,i=e.r,n=[i,...this.ai.map(l=>l.r)],s={easy:.9,normal:1,pro:1.075}[this.L];this.s=e.s;let a=0;for(let l of this.ai){if(l.end)l.r.in.x=0,l.r.in.y=-1,l.r.in.jump=!1,l.D.s+=l.r.speed*t;else{l.D.think(t,n);let o=l.D.s-e.s,c=this.ai.indexOf(l),h=o-{easy:[10,1,-11,-23,-36],normal:[20,9,-3,-16,-30],pro:[0,0,0,0,0]}[this.L][c];l.r.dragK=gt((1+h/{easy:60,normal:190,pro:520}[this.L])/(l.pace*s)**2,{easy:1.15,normal:.86,pro:.74}[this.L],{easy:3.6,normal:2,pro:1.6}[this.L]),l.D.s>=this.fin&&(l.end=this.time)}l.r.step(t),l.s=l.D.s,(l.end||l.s>e.s)&&a++}for(let l=0;l<n.length;l++)for(let o=l+1;o<n.length;o++){let c=n[l],h=n[o];if(Math.abs(c.y-h.y)>1.4)continue;let u=h.x-c.x,f=h.z-c.z,d=Math.hypot(u,f);if(d<.95&&d>.01){let m=(.95-d)/d*.5;c.x-=u*m,c.z-=f*m,h.x+=u*m,h.z+=f*m,l===0&&c.state==="ride"&&(c.wob=Math.max(c.wob,.25),e.on("bump"))}}this.place=a+1,e.s>=this.fin&&this.end({medal:Math.max(0,4-this.place),place:this.place,board:[{n:e.look.name,me:1,t:this.time},...this.ai.map(l=>({n:l.l.name,t:l.end||this.time+(this.fin-l.s)/Math.max(l.r.speed,14)+.1}))].sort((l,o)=>l.t-o.t)})}after(t){for(let e of this.ai)e.end?(e.r.in.x=0,e.r.in.y=-1,e.r.in.jump=!1,e.r.in.boost=!1):(e.D.think(t),e.D.s>=this.fin&&(e.end=1)),e.r.step(t)}progress(){return this.G.s/this.fin}dots(){return this.ai.map(t=>[t.s/this.fin,t.l.jacket])}};function xx(r,t){let e=r.tracks.run,i=[],n=t+62,s=0,a={};for(;i.length<24;){let l=r.kickers.find(u=>u.track==="run"&&n>u.s-34&&n<u.s+84);if(l){n=l.s+90;continue}let o=e.at(n).w,c=dt(4.6,7,zt(0,10,s))*gt(o/15,.7,1.1),h=(s&1?1:-1)*c*(.75+.25*Math.sin(s*1.7));qt(e,n,h,a),i.push({s:n,d:h,x:a.x,z:a.z,tx:a.tx,tz:a.tz,hd:a.hd,hw:3.1,c:s&1,i:s}),n+=dt(33,27,zt(0,14,s)),s++}return i}var Jh=class extends Bn{static plan(t){let e=t.W.tracks.run,i=300,n=xx(t.W,i);return{from:i,gates:n,fin:n.at(-1).s+46}}setup(){let t=this.G;this.t=t.W.tracks.run,this.g=t.plan.gates,this.s0=t.plan.from,this.fin=t.plan.fin;for(let i of this.g)i.ok=0,i.b=[0,0],i.v=[0,0];this.n=0,this.miss=0;let e=qt(this.t,this.s0-5,0);t.place(e.x,e.z,e.hd),t.r.dragK=1.12,this.pen=0}tick(t){super.tick(t);let e=this.G,i=e.r,n=this.g[this.n];if(n){let s=i.x-n.x,a=i.z-n.z,l=s*n.tx+a*n.tz,o=s*n.tz-a*n.tx;for(let[c,h]of[[0,1],[1,-1]])Math.abs(l)<.9&&Math.abs(o-h*n.hw)<.75&&!n.b[c]&&(n.v[c]=9,e.on("gatehit"),i.vx*=.97,i.vz*=.97);if(l>0){let c={easy:1.5,normal:.7,pro:.35}[this.L];Math.abs(o)<n.hw+c?(n.ok=1,e.on("gate",{n:this.n+1,of:this.g.length}),i.flow=Math.min(1,i.flow+.035)):(this.miss++,this.pen+=3,this.time+=3,e.on("miss")),this.n++}}if(e.s>=this.fin){let s=this.targets();this.end({medal:this.time<=s[2]?3:this.time<=s[1]?2:this.time<=s[0]?1:0,miss:this.miss,target:s})}}targets(){let t=this.fin-this.s0,e={easy:1.22,normal:1.08,pro:1}[this.L],i=t/17.6;return[i*e*1.42,i*e*1.2,i*e*1.04]}progress(){return(this.G.s-this.s0)/(this.fin-this.s0)}},jh=class extends Bn{static plan(t){return{from:36}}setup(){let t=this.G;this.t=t.W.tracks.run,this.fin=t.lay.fin;let e=qt(this.t,31,0);t.place(e.x,e.z,e.hd),this.a=-78,this.v=9,this.gap=100,this.flakes=nu(t,this.t,120,this.fin,20,9),this.swallowed=0,t.avalanche(!0)}tick(t){super.tick(t);let e=this.G,i=this.L,n={easy:13.6,normal:17.8,pro:20.2}[i],s={easy:82,normal:58,pro:44}[i];this.gap=e.s-this.a;let a=e.s/this.fin,l=(n*dt(.86,1,zt(4,24,this.time))+3*zt(0,.8,a))*dt(1,.6,zt(.84,.97,a))+gt((this.gap-s)*.3,0,18)-(this.gap<26?{easy:4.4,normal:2.4,pro:.8}[i]:0);if(this.v=me(this.v,l,.8,t),this.a+=this.v*t,this.gap<3&&e.s<this.fin){let o=gt((e.s-31)/(this.fin-31),0,1);e.r.crash(9,"aval"),this.end({medal:o>.66?2:o>.33?1:0,caught:1,far:Math.round(o*100)})}else e.s>=this.fin&&this.end({medal:3,far:100})}after(t){this.v=me(this.v,this.over&&this.G.s>=this.fin-5?0:6,.7,t),this.a+=this.v*t}progress(){return this.G.s/this.fin}dots(){return[[this.a/this.fin,16777215]]}},Kh=class extends Bn{static plan(){return{}}setup(){let t=this.G;this.t=t.W.tracks.style,this.fin=792;let e=qt(this.t,2.5,0);t.place(e.x,e.z,e.hd),t.r.dragK=1.72}tick(t){super.tick(t),this.G.s>=this.fin&&this.end({medal:this.medal(this.score,Sn.style[this.L]),target:Sn.style[this.L]})}progress(){return this.G.s/this.fin}},tu=class extends Bn{static plan(){return{}}setup(){let t=this.G;this.t=t.W.tracks.pipe,t.r.enterPipe(9,0),t.r.locked=!0,this.hits=0,this.best=0}go(){this.G.r.pvs=7}trick(t){super.trick(t),t.h&&(this.hits++,this.best=Math.max(this.best,t.h))}tick(t){super.tick(t),this.G.r.state==="ride"&&this.time>3&&(this.out=(this.out||0)+t,this.out>.5&&this.end({medal:this.medal(this.score,Sn.pipe[this.L]),judges:Math.min(99.75,100*(1-Math.exp(-this.score/1900))),high:this.best,target:Sn.pipe[this.L]}))}progress(){let t=this.G.W.pipe;return gt((this.G.r.ps-t.a0)/(t.a1-t.a0),0,1)}},eu=class extends Bn{static plan(){return{}}setup(){this.t=this.G.W.tracks.bigair,this.jump=1,this.js=[],this.drop()}drop(){let t=qt(this.t,3,0);this.G.place(t.x,t.z,t.hd),this.cur=0,this.wait=0,this.flew=!1,this.last=null}trick(t){this.tricks.push(t),this.cur+=t.pts,this.score=Math.max(this.score,this.cur),this.last=t}tick(t){super.tick(t);let e=this.G,i=e.r;i.state==="air"&&e.s>130&&(this.flew=!0),this.flew&&i.state!=="air"&&(this.wait+=t,e.s>268&&e.s<380&&(i.brakeHelp=1)),(this.wait>3.1||e.s>345&&this.wait>1.4)&&(this.js.push(this.cur),e.on("jumpdone",{n:this.jump,pts:this.cur,best:this.score}),this.jump>=3?this.end({medal:this.medal(this.score,Sn.air[this.L]),jumps:this.js,target:Sn.air[this.L]}):(this.jump++,this.drop(),e.again()))}progress(){return gt(this.G.s/300,0,1)}},iu=class extends Bn{static plan(){return{from:8}}setup(){let t=this.G;this.t=t.W.tracks.run,this.fin=t.lay.L-55;let e=qt(this.t,2.5,0);t.place(e.x,e.z,e.hd),this.flakes=nu(t,this.t,60,this.fin,60,21,!0)}tick(t){super.tick(t),this.G.s>=this.fin&&this.stop()}stop(){this.end({medal:this.medal(this.got,Sn.free[this.L]),of:this.flakes.length,target:Sn.free[this.L]})}progress(){return this.G.s/this.fin}},su={race:Zh,slalom:Jh,aval:jh,style:Kh,pipe:tu,air:eu,free:iu};var Wl=(r=0,t=0,e=0)=>new D(r,t,e),xa=r=>r*r*(3-2*r),yx=()=>{let r=new nn,t=[1,.62,.13],e=[.24,1,.55,0],i=new kt,n=(s,a,l,o,c,h)=>{i.makeRotationZ(s).multiply(new kt().makeTranslation(a,l,0)).multiply(new kt().makeRotationZ(h||0)),r.box(i,o,c,.085,t,{r:e[0],m:e[1],e:e[2]})};for(let s=0;s<6;s++){let a=s*Math.PI/3;n(a,0,.2,.072,.4,0);for(let[l,o]of[[.18,.13],[.29,.17]])for(let c of[1,-1])n(a,c*o*.34,l+o*.36,.058,o,-c*.95)}for(let s=0;s<6;s++)n(s*Math.PI/3+.52,0,.075,.1,.05,0);return r.geo()},_x=()=>{let r=new nn,t=He(6);return r.blob(Wl(),.5,.42,.46,[.86,.9,.95],{n:9,m2:6,f:e=>.16*Math.sin(e.x*7+1)*Math.sin(e.y*6)+.13*Math.sin(e.z*9+e.x*4),r:.9}),r.geo()},ql=class{constructor(t,e={}){this.o=e,this.E=new Al(t,{quality:e.quality||"mid",keep:e.keep}),this.cam=new Hl(this.E),this.state="boot",this.level="normal",this.bodies=[],this.W=null,this.look={...Fi[0]},this.on=e.on||(()=>{}),this.ts=1,this.s=this.d=0,this.q={},this.input={x:0,y:0,jump:!1,boost:!1},this.f=Wl(),this.a=Wl(),this.fade=0,this.fadeTo=1,this.white=0}async boot(){let t=this.E;try{await Promise.race([document.fonts.load('italic 800 80px "Barlow Condensed"',"START"),new Promise(e=>setTimeout(e,2500))])}catch{}this.kit=await new Rl().load(t.q),t.rk=this.kit}async load(t){if(this.id===t)return;let e=this.E,i=dd[t]||{};this.clear(),this.forest?.dispose(),this.forest=null,this.flk?.dispose(),await e.mountain(t,i);let n={};for(let a of e.env.courses)n[a.name]=new la(a);this.lay=Id(e.env,n),i.trees!==!1&&(e.kit||=await new El().load("tree",e.q),this.forest=new Cl(e,e.kit,{...i.forest,skip:this.lay.skip}));let s=e.q.spray;this.flk=i.snowfall?new pa(e,{n:Math.round(2400*s)}):new pa(e,{n:Math.round(420*s),dust:1,size:.011,box:[26,14,26],wind:[.4,-.25,.2]}),this.id=t,this.ev=null,e.resize(this.cw,this.ch,this.dpr)}clear(){this.E.mirror=null,this.forest?.unbelt();for(let t of this.bodies)t.dispose();this.bodies=[],this.me=null,this.W=null,this.stage?.dispose(),this.tr?.dispose(),this.sp?.dispose(),this.av?.dispose(),this.chunks?.dispose(),this.fi?.dispose(),this.gl?.dispose(),this.stage=this.tr=this.sp=this.av=this.chunks=this.fi=this.gl=null,this.ev=null}size(t,e,i){this.cw=t,this.ch=e,this.dpr=i,this.E.env&&this.E.resize(t,e,i),this.cam.wide=t<e?1.32:t/e<1.15?1.12:1}dress(t){this.clear();let e=this.E;this.ev=t;let i=this.W=new Il(e.ground,e.env,e.pack,this.lay.skip);Ld(i),Dd(i);let n=su[t];this.plan=n.plan?n.plan(this):{},this.stage=new Ol(e,i,this.lay,{ev:t,kit:this.kit,...this.plan}),this.tr=new Ul(e,i),this.sp=new da(e,Math.round(620*e.q.spray)),this.track=i.tracks[wn[t].track],this.r=new pr(i,{level:this.level}),this.me=this.addBody(this.r,this.look,{ready:null}),this.fi=new _n(e,this.fg||=yx(),40,{gold:1,cast:!0,night:e.env.night?1:0}),this.gl=new Nl(e,40),this.cam.mode="chase"}addBody(t,e,i){let n=new Gl(this.E,this.W,this.kit,e,t,i);return this.bodies.push(n),n}rivals(t){return Fi.filter(e=>e.id!==this.look.id).concat(Fi).slice(0,t).map(e=>({...e}))}place(t,e,i,n=0){this.r.place(t,e,i,n),this.me.snap(),this.s=null,this.near(),this.cam.snap()}near(){let t=this.r;if(this.ev==="pipe"){this.s=t.ps||0,this.d=0;return}this.track.near(t.x,t.z,this.s,this.q),this.s=this.q.s,this.d=this.q.d}menu(){this.dress("free"),this.state="menu",this.stage.joy=0,this.r.locked=!0;let t=this.E.env.menu||{},e=t.s??74,i=qt(this.track,e,t.d||0);this.r.place(i.x,i.z,i.hd),this.s=e,this.menuHd=i.hd,this.me.o.stand=0,this.me.pose=[["idle",1]],this.cam.mode="menu",this.cam.snap(),this.mt=0,this.spinR=0,this.locker=0,this.lk=0,this.fadeTo=1,this.menuCam(0),this.me.o.stand=this.az-this.menuHd+Math.PI/2+.32,this.me.snap();for(let n=0;n<40;n++)this.me.update(.016)}menuCam(t){this.mt+=t;let e=this.r,i=this.menuHd,n=this.E.cam,s=this.cw<this.ch;this.lk=me(this.lk,this.locker,5,t);let a=this.lk,l=Math.sin(this.mt*.13)*.1,o=dt(s?0:this.cw/this.ch>1.6?1.15:.95,s?0:this.cw/this.ch>1.6?-1:-.95,a),c=dt(s?6.6:5.2,s?4.6:3.5,a),h=this.E.env.menu||{},u=i+Math.PI+(h.az??.3)+l,f=e.x+Math.sin(u)*c,d=e.z+Math.cos(u)*c,m=e.y+dt(h.y??1.95,1.35,a),x=Math.cos(u),p=-Math.sin(u),v=e.x+x*-o,M=e.z+p*-o;n.position.set(f+x*-o*.6,Math.max(m,this.W.g.sample(f,d)+.6),d+p*-o*.6),n.up.set(0,1,0),n.lookAt(v,e.y+dt(s?-.35:h.ly??.92,s?.55:.86,a),M),n.fov=dt(h.fov??44,38,a),n.updateProjectionMatrix(),n.updateMatrixWorld(),this.az=u}start(t,e){this.level=e||this.level,this.dress(t),this.stage.joy=.35,this.rule=new su[t](this),this.me.pose=null,this.rule.setup(),this.r.locked=!0;for(let s of this.bodies)for(let a=0;a<30;a++)s.update(.016);this.state="fly",this.t=0,this.res=null,this.fade=0,this.fadeTo=1,this.cam.snap(),this.off=0,this.stuck=0,this.trickT=0;let i=this.track,n=t==="pipe"?9:this.s;this.fl=t==="pipe"?{a:n+170,h:15,d:0,T:3.4}:t==="air"?{a:250,h:16,d:26,T:3.4}:t==="aval"?{av:1,T:4.4}:t==="style"?{a:330,h:24,d:14,T:3.8}:{a:n+330,h:38,d:18,T:3.8},this.count=-1,this.ts=1}skip(){this.state==="fly"&&(this.t=Math.max(this.t,this.fl.T-.45))}again(){this.r.locked=!0,this.state="count",this.t=0,this.count=-1,this.fade=0,this.quick=1,this.on("again")}finish(t){this.state==="run"&&(this.state="done",this.t=0,this.res=t,this.won=t.medal>0,this.cam.mode=t.caught?"chase":this.cam.mode,this.stage.joy=1,this.on("finish",t))}avalanche(){let t=this.E;this.av=new da(t,Math.round(330*Math.max(.62,t.q.spray)),{big:1,drag:.3,fall:.9,order:65}),this.chunks=new _n(t,this.cg||=_x(),40,{cast:!0}),this.ck=Array.from({length:30},()=>({l:0})),this.avA=0,this.forest?.belt(this.track),this.mc=new Ge(50,2,.2,3e4),this.mh=0}avPos(t,e,i){let n=this.track;return t>=0?qt(n,t,e,i):(qt(n,0,e,i),i.x+=i.tx*t,i.z+=i.tz*t,i)}avTick(t){let e=this.rule,i=this.av,n={},s=gt(e.gap??90,0,200);for(this.avA+=t*(e.over&&e.v<1.5?0:this.state==="fly"?190:120)*(this.E.q.spray>.6?1:.7);this.avA>1;){this.avA--;let o=this.state==="fly",c=Math.random(),h=e.a-c*c*(o?46:34),u=this.track.at(Math.max(h,0)).w+(o?74:26),f=(Math.random()*2-1)*u;this.avPos(h,f,n);let d=[0,0],m=this.W.g.sample(n.x,n.z,d),x=e.v*(.86+Math.random()*.34),p=2.5+Math.random()*11*(1-Math.abs(f)/u*.5),v=.6+Math.random()*.9;i.add(n.x,m+1+Math.random()*7,n.z,n.tx*x+(Math.random()-.5)*4,(d[0]*n.tx+d[1]*n.tz)*x+p,n.tz*x+(Math.random()-.5)*4,(o?14:10)*v+3*c,(o?1.4:1.7)+Math.random()*1.7,1,0,m,d[0],d[1])}i.update(t,this.E.cam.position);let a=0;for(let o of this.ck){if(o.l<=0&&e.v>3&&(this.avPos(e.a+Math.random()*5,(Math.random()*2-1)*(this.state==="fly"?60:17),n),o.x=n.x,o.z=n.z,o.y=this.W.g.sample(n.x,n.z)+.4,o.vy=2+Math.random()*4,o.v=e.v*(.95+Math.random()*.3),o.tx=n.tx,o.tz=n.tz,o.s=.5+Math.random()*1.5,o.l=1+Math.random()*1.6,o.r=Math.random()*6),o.l<=0)continue;o.l-=t,o.x+=o.tx*o.v*t,o.z+=o.tz*o.v*t,o.vy-=9*t,o.y+=o.vy*t;let c=this.W.g.sample(o.x,o.z)+o.s*.3;o.y<c&&(o.y=c,o.vy=1.5+Math.random()*3.5),o.r+=t*9,this.chunks.set(a++,o.x,o.y,o.z,o.s,Math.atan2(o.tx,o.tz),o.r)}this.chunks.done(a);let l=zt(46,6,s);if((this.state==="run"||this.state==="fly")&&(this.cam.rattle(l*.75),l>.2&&Math.random()<l*t*26)){let o=this.r,c=Math.random()*6.28;this.sp.add(o.x+Math.cos(c)*3.5,o.y+.4+Math.random()*1.8,o.z+Math.sin(c)*3.5,o.vx*1.18,o.vy+.8,o.vz*1.18,.9+Math.random(),1,.3+.25*l,0,o.y,o.g[0],o.g[1])}}behind(t){let e=this.E,i=this.r;if(!(this.av&&this.state==="run"&&this.mrect&&this.mrect[2]>0)){e.mirror=null;return}let s=Math.atan2(i.vx,i.vz);this.mh+=fr(s-this.mh)*(1-Math.exp(-t*3));let a=Math.sin(this.mh),l=Math.cos(this.mh),o=this.mc,c=i.x+a*5.2,h=i.z+l*5.2;o.position.set(c,Math.max(i.y+1,this.W.g.sample(c,h)+1.5),h);let u=i.x-a*26,f=i.z-l*26;o.lookAt(u,Math.max(i.y+5,this.W.g.sample(u,f)+3.5),f),o.fov=46,e.mirror||={cam:o,t:0,before:()=>this.forest?.rear(!0),after:()=>this.forest?.rear(!1)},e.mirror.rect=this.mrect}events(t,e,i){let n=i||(t.x-this.r.x)**2+(t.z-this.r.z)**2<900;for(let s of t.fx)s.k==="land"?(e.land=gt(s.v/9,.35,1),n&&s.d.air>.3&&e.puff(this.sp,Math.round(gt(s.v,3,12)*(s.d.pipe?1.2:2.6)),.42,1.3+s.v*.2)):s.k==="air"?e.pop=s.d?.lip||s.v>2?1:.3:s.k==="crash"?(e.snow=1,n&&s.d!=="pipe"&&e.puff(this.sp,11,.42,2)):s.k==="thump"&&n?e.puff(this.sp,5,.36,1.5,.6):s.k==="tree"&&n&&e.puff(this.sp,10,.5,1.4),i&&(this.on(s.k,s.d,s.v),s.k==="land"?(this.cam.hit(gt(s.v*.42,.5,4.2)),s.d.t&&(this.rule?.trick(s.d.t),this.on("trick",s.d.t)),s.v>7&&this.cam.rattle(.5),s.d.perfect&&(this.cheer=1)):s.k==="railoff"?(this.rule?.trick(s.d.t),this.on("trick",s.d.t)):s.k==="rail"&&s.d.t?(this.rule?.trick(s.d.t),this.on("trick",s.d.t)):s.k==="crash"||s.k==="thump"?this.cam.rattle(1.1):s.k==="tree"?this.cam.rattle(1):s.k==="up"&&this.back());t.fx.length=0}back(t){if(this.ev==="pipe"||!this.track)return;this.near();let e=this.track,i=e.at(this.s).w,n=this.ev==="free"?60:9;if(t||Math.abs(this.d)>i+n||this.W.solid(this.r.x,this.r.z,.5)){let s=qt(e,this.s+2,gt(this.d,-i+2.5,i-2.5));this.r.place(s.x,s.z,s.hd,6),this.me.snap(),this.cam.snap(),this.fade=0,this.fadeTo=1}}tick(t){if(!this.W||!this.me)return;let e=this.E,i=this.r,n=this.state;if(this.t+=t,this.fade=me(this.fade,this.fadeTo,5,t),n==="menu"){this.menuCam(t),this.me.o.stand=this.az+(this.spinR||0)-this.menuHd+Math.PI/2+.32+Math.sin(this.mt*.4)*.03,this.me.update(t),this.world(t);return}t*=this.ts;let s=i.in;if(n==="run"?(Object.assign(s,this.input),Fd(this,s),i.brakeHelp&&(s.y=-.8,s.x=0,i.brakeHelp=0)):n==="done"?(s.x=0,s.y=i.speed>.5?-1:0,s.jump=s.boost=!1):(s.x=s.y=0,s.jump=s.boost=!1),n==="count"){let l=this.quick?Math.floor(this.t/.55)+2:Math.floor(this.t/.82);if(l!==this.count)if(this.count=l,l<3)this.on("count",3-l);else{if(this.state="run",this.quick=0,i.locked=!1,i.state==="ride"){let o=this.ev==="air"?2.5:3.4;i.vx=Math.sin(i.yaw)*o,i.vz=Math.cos(i.yaw)*o}this.rule.go?.(),this.on("go")}}if(i.step(t),this.near(),i.state==="ride"&&this.ev!=="pipe"){let l=this.track.at(this.s).w,o=zt(l-.5,l+5,Math.abs(this.d));i.powder=me(i.powder,o,4,t);let c=qt(this.track,this.s+14,gt(this.d,-l*.6,l*.6));if(i.home=Math.atan2(c.x-i.x,c.z-i.z),n==="run"){i.speed<1.2&&this.t>2?this.stuck+=t:this.stuck=0;let h=Math.abs(this.d)>l+(this.ev==="free"?190:62);(this.stuck>3||h)&&(this.stuck=0,this.back(!0))}}n==="run"?(this.rule.tick(t),this.collect()):this.rule?.after&&n==="done"&&this.rule.after(t),this.events(i,this.me,!0),n==="done"&&i.state==="ride"&&i.speed<2.5&&!this.posed&&(this.posed=1),n!=="done"&&(this.posed=0),this.posed&&(this.me.pose=this.won?[[Math.floor(this.t*.5)%2?"win":"fist",1]]:[["idle",1]],i.locked=!0);for(let l of this.rule?.ai||[])this.events(l.r,l.b,!1),l.end&&(l.b.pose=l.r.speed<1.5?[["win",1]]:null);let a=e.cam.position;for(let l of this.bodies){if(l!==this.me){let o=(l.r.x-a.x)**2+(l.r.z-a.z)**2;if(l.show(o<260*260),!l.vis)continue;l.m.lod(o>169),l.snowfx(t,o<2025?this.tr:null,this.sp,o<1444)}else l.snowfx(t,this.tr,this.sp,!0);l.update(t)}this.av&&this.avTick(t),this.camera(t),this.behind(t),this.world(t)}collect(){let t=this.rule,e=this.r;for(let i of t.flakes)if(!(i.got||i.s<this.s-6)){if(i.s>this.s+9)break;if((i.x-e.x)**2+(i.z-e.z)**2<4.4&&Math.abs(i.y-e.y-.8)<2.4){i.got=1,t.got++,e.flow=Math.min(1,e.flow+.09),this.on("flake",t.got);for(let n=0;n<12;n++){let s=n/12*6.28;this.sp.add(i.x,i.y,i.z,e.vx*.8+Math.cos(s)*3,e.vy*.8+1+Math.sin(s*2)*2,e.vz*.8+Math.sin(s)*3,.02,.5,1,1,e.y,e.g[0],e.g[1])}}}}camera(t){let e=this.state,i=this.r,n=this.W,s=Mx(this),a={tilt:this.E.env.tilt||0,pipe:this.ev==="pipe",big:this.ev==="air",rough:i.state==="ride"?zt(16,40,i.speed)*.01+i.powder*.012:0};if(e==="done"&&!this.res.caught&&this.t>.7&&this.cam.mode!=="orbit"&&(this.cam.mode="orbit",this.cam.ang=Math.atan2(s.position.x-i.x,s.position.z-i.z),this.cam.spin=.3,this.cam.R=4.4,this.cam.H=1.5,this.cam.F=46,this.cam.L=this.cw<this.ch?.2:1,this.cam.side=this.cw<this.ch?0:1.25),this.cam.update(t,i,n,a),e!=="fly")return;if(this.fl.av){let y=gt(this.t/this.fl.T,0,1),b=this.rule;if(b.a=dt(-190,-34,y*(.5+.5*y)),b.v=34,b.gap=90,y>=1){b.a=-62,b.v=12,this.state="run",this.t=0,this.r.locked=!1,this.r.vx=Math.sin(this.r.yaw)*5,this.r.vz=Math.cos(this.r.yaw)*5,this.cam.snap(),this.cam.update(t,i,n,a),this.on("ready"),this.on("go","RUN!");return}let S=qt(this.track,this.s+dt(36,9.5,xa(y)),dt(6,2.2,y)),A=Math.max(n.g.sample(S.x,S.z)+1.5,i.y-6);s.position.set(S.x,A,S.z),s.up.set(0,1,0),s.lookAt(i.x,i.y+dt(6,2.2,xa(y)),i.z),this.cam.rattle(.35+.5*y),s.position.x+=Math.sin(this.t*47)*.03*y,s.position.y+=Math.sin(this.t*53)*.03*y,s.fov=dt(44,58,y),s.updateProjectionMatrix(),s.updateMatrixWorld();return}let l=this.fl,o=gt(this.t/l.T,0,1),c=xa(Math.min(1,o/.92)),h=this.track,u=dt(l.a,this.ev==="pipe"?0:this.s-5,c),f=qt(h,Math.max(0,u),dt(l.d,0,xa(o))),d=this.ev==="pipe"?n.pipe.deck(u):n.g.sample(f.x,f.z),m=d+dt(l.h,4,xa(o)),x=s.position.clone(),p=s.quaternion.clone(),v=qt(h,Math.max(0,u+60),dt(l.d*-.4,0,o)),M=(this.ev==="pipe"?n.pipe.deck(u+60)-4:n.g.sample(v.x,v.z))+2;s.position.set(f.x,m,f.z),s.up.set(0,1,0),s.lookAt(v.x,M,v.z);let g=zt(.7,1,o);s.position.lerp(x,g),s.quaternion.slerp(p,g),s.fov=dt(62,s.fov,g),s.updateProjectionMatrix(),s.updateMatrixWorld(),o>=1&&(this.state="count",this.t=0,this.count=-1,this.on("ready"))}world(t){let e=this.E,i=this.r,n=e.cam;if(this.rule&&this.state!=="menu"){let s=0;for(let a of this.rule.flakes){if(a.got||a.s<this.s-12||s>=40)continue;if(a.s>this.s+170)break;let l=a.y+Math.sin(e.time*2.2+a.s)*.09;this.fi.set(s,a.x,l,a.z,1.8,e.time*2.4+a.s),this.gl.set(s++,a.x,l,a.z,this.ev==="free"?1:0)}this.fi.done(s),this.gl.done(s)}else this.fi?.done(0),this.gl?.done(0);this.cheer&&(this.cheer=Math.max(0,this.cheer-t*.4)),this.stage.joy=this.state==="done"?1:this.state==="menu"?0:.3+.6*(this.cheer||0),this.stage.update(t,n.position),this.sp.update(t,n.position),this.flk.update(t,n),this.tr.update(i.x+Math.sin(i.yaw)*14,i.z+Math.cos(i.yaw)*14)}feet(){let t=this.E.U,e=this.E.cam.position,i=this.near3||=[],n=1e9,s=1e9;i[0]=this.me,i[1]=i[2]=null;for(let a of this.bodies){if(a===this.me||a.vis===!1)continue;let l=a.p.distanceToSquared(e);l<n?(s=n,i[2]=i[1],n=l,i[1]=a):l<s&&(s=l,i[2]=a)}for(let a=0;a<3;a++){let l=i[a],o=t.uCt.value[a];if(!l){o.w=0;continue}o.set(l.p.x,l.p.y,l.p.z,.82),t.uCd.value[a].set(1,0,0).applyQuaternion(l.q)}}draw(t){let e=this.E,i=this.r,n=e.cam;if(!this.W||!this.me)return;let s=Wl(0,0,-1).transformDirection(n.matrixWorld),a=n.position;if(this.f.set(i.x,i.y+.8,i.z),this.state==="fly"?1:0)this.a.set(a.x+s.x*55,0,a.z+s.z*55),this.a.y=this.W.g.sample(this.a.x,this.a.z);else{let h=Math.hypot(s.x,s.z)||1,u=52/h;this.a.set(a.x+s.x*u,i.y-9,a.z+s.z*u),this.state==="menu"&&(this.a.y=this.W.g.sample(this.a.x,this.a.z))}e.nearR=this.state==="menu"?2.6:i.state==="air"||i.state==="pair"?5.5:4.4,e.wideR=this.E.q.sh<1500?60:72,e.fr.setFromProjectionMatrix(e.pm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),this.forest?.update(n,this.a);let o=e.post.fin.uniforms,c=i.speed||0;o.uSpd.value=this.state==="run"?gt(zt(19,42,c)*.75+(i.boosting>0?.45:0),0,1):0,o.uFade.value=this.fade,this.feet(),e.render(t,this.f,this.a)}},Mx=r=>r.E.cam;var kd="first-tracks-1",Bd=r=>({n:["Rider 1","Rider 2","Rider 3"][r],look:{...Fi[r]},coins:0,own:{},best:{},lv:"easy",runs:0}),Dt={p:0,m:"timber",ev:"race",players:[0,1,2].map(Bd),set:{fx:1,mus:1,voice:1,gfx:"auto",flip:0,shake:1},cal:null};try{let r=JSON.parse(localStorage.getItem(kd)||"null");r&&r.players&&(Object.assign(Dt,r),Dt.set={fx:1,mus:1,voice:1,gfx:"auto",flip:0,shake:1,...r.set},Dt.players=[0,1,2].map(t=>({...Bd(t),...r.players[t]||{}})))}catch{}var zd,Ti=()=>{clearTimeout(zd),zd=setTimeout(()=>{try{localStorage.setItem(kd,JSON.stringify(Dt))}catch{}},60)},Ze=()=>Dt.players[Dt.p],ru={board:[0,0,0,0,0,60,0,90,120,160,200,260],pattern:[0,60,0,0,0,0,90,0]},Od=["Sunset","Rip Current","Lightning","Outer Space","Fox","Lava","Daisies","Trail Map","Slime","Watermelon","Dragon Scale","Northern Lights"];var Vd="M120 102.7 115.6 67.7Q115.5 67.2 115 67.2H113.1Q112.6 67.2 112.3 67.8L108.1 102.4Q108 103.1 107.5 103.5Q107 104 106.4 104H88.2Q87.5 104 87.1 103.5Q86.7 103.1 86.8 102.4L97.8 13.2Q97.9 12.5 98.4 12.1Q98.9 11.6 99.5 11.6H127.1Q137.3 11.6 143.1 18.1Q149 24.5 149 35.4Q149 38.5 148.8 40.2Q147.8 47.6 144.5 53.5Q141.1 59.4 135.9 62.9Q135.7 63.1 135.6 63.3Q135.4 63.5 135.6 63.7L141.8 102.2V102.4Q141.8 104 140.3 104H121.6Q120.1 104 120 102.7ZM147.9 84.1Q147.9 82.9 148.2 80.5L148.6 76.4Q148.7 75.8 149.3 75.3Q149.8 74.8 150.5 74.8H168.3Q169.7 74.8 169.7 76.4L169.3 79.4L169.2 80.8Q169.2 83.3 170.5 84.8Q171.7 86.3 173.7 86.3Q176.2 86.3 178 84.3Q179.8 82.2 179.8 78.9Q179.8 76.4 177.7 74Q175.7 71.7 169.9 66.9Q164.3 62.4 161 59.1Q157.7 55.8 155.3 51Q152.8 46.2 152.8 40Q152.8 31.4 156.7 24.7Q160.5 17.9 167.2 14.2Q174 10.5 182.4 10.5Q193.1 10.5 199.4 16.5Q205.8 22.6 205.8 32.6Q205.8 33.8 205.5 36.4L205.1 39.6Q205 40.2 204.4 40.7Q203.9 41.2 203.3 41.2H185.6Q184.1 41.2 184.1 39.6L184.6 35.9Q184.9 33 183.7 31.1Q182.4 29.3 180 29.3Q177.5 29.3 175.7 31.5Q174 33.8 174 37.2Q174 40 176 42.6Q178 45.1 183.5 49.6Q190.2 55.3 193.6 58.8Q196.9 62.3 199 66.3Q201 70.3 201 75.5Q201 76.5 200.7 79.2Q199.3 91.1 191.2 98.1Q183.1 105.1 171.3 105.1Q160.5 105.1 154.2 99.3Q147.9 93.6 147.9 84.1ZM215.1 210.5 214.9 199.1Q215 198.8 214.7 198.6Q214.5 198.4 214.2 198.4H200.4Q199.6 198.4 199.6 199.1L196.7 210.5Q196.3 212 194.8 212H176.6Q175.9 212 175.6 211.6Q175.3 211.2 175.5 210.3L199.2 138.5Q206.5 137.7 214 137.7Q222.2 137.9 230.8 139.1L236.7 210.3V210.7Q236.7 212 235.2 212H216.6Q215.1 212 215.1 210.5ZM62.6 30.3H36.9Q36.3 30.3 36.1 31L34.1 47.6Q34.1 48.3 34.6 48.3H48.7Q49.4 48.3 49.8 48.8Q50.2 49.2 50.1 49.9L48.1 65.6Q48.1 66.2 47.6 66.7Q47 67.2 46.4 67.2H32.4Q31.9 67.2 31.6 67.8L27.4 102.4Q27.2 103.1 26.8 103.5Q26.3 104 25.6 104H7.4Q6.8 104 6.4 103.5Q6 103.1 6.1 102.4L17.1 13.2Q17.2 12.5 17.7 12.1Q18.1 11.6 18.8 11.6H64.9Q66.3 11.6 66.3 13.2L64.3 28.8Q64.2 29.4 63.7 29.9Q63.3 30.3 62.6 30.3ZM268.3 13.2 266.5 28.8Q266.3 29.4 265.9 29.9Q265.4 30.3 264.7 30.3H248.8Q248.1 30.3 248.1 31L239.3 102.4Q239.3 103.1 238.7 103.5Q238.2 104 237.6 104H219.5Q218 104 218 102.4L226.9 31Q226.9 30.3 226.3 30.3H211Q210.4 30.3 210 29.9Q209.6 29.4 209.7 28.8L211.5 13.2Q211.7 12.5 212.2 12.1Q212.7 11.6 213.4 11.6H267Q267.6 11.6 268 12.1Q268.4 12.5 268.3 13.2ZM151.3 210.7 146.9 175.7Q146.8 175.2 146.3 175.2H144.4Q143.9 175.2 143.6 175.8L139.4 210.4Q139.3 211.1 138.8 211.5Q138.3 212 137.7 212H119.5Q118.8 212 118.4 211.5Q118 211.1 118.1 210.4L122.5 174.7Q122.6 174.7 122.6 174.7Q136.5 165 147.1 158.4H150Q153.9 158.4 156.4 155.2Q157.5 153.8 158.1 151.9Q161.9 149.9 165.1 148.4Q172.6 144.9 180.3 142.5Q180.3 142.9 180.3 143.4Q180.3 146.5 180.1 148.2Q179.1 155.6 175.8 161.5Q172.4 167.4 167.2 170.9Q167 171.1 166.9 171.3Q166.7 171.5 166.9 171.7L173.1 210.2V210.4Q173.1 212 171.6 212H152.9Q151.4 212 151.3 210.7ZM240.1 190.4Q240.1 188.9 240.3 186L245.4 145.5Q245.6 143.7 245.9 142.1Q252.3 143.7 258.8 145.9Q262.1 147 266.2 148.6L261.3 187.8Q261.1 190.7 262.3 192.5Q263.6 194.3 266.1 194.3Q268.6 194.3 270.4 192.5Q272.2 190.7 272.5 187.8L272.9 184Q273.1 183.4 273.5 182.9Q274 182.4 274.7 182.4L292.7 183.2Q294.2 183.2 294.2 184.8L293.9 186Q292.5 198.3 284.2 205.7Q276 213.1 263.8 213.1Q252.8 213.1 246.4 207Q240.1 200.9 240.1 190.4ZM58.8 102.4 69.7 13.2Q69.8 12.5 70.3 12.1Q70.8 11.6 71.4 11.6H89.6Q90.3 11.6 90.7 12.1Q91.1 12.5 91 13.2L80 102.4Q79.9 103.1 79.4 103.5Q78.9 104 78.3 104H60.1Q59.4 104 59 103.5Q58.6 103.1 58.8 102.4ZM402 166.1Q386.1 169.4 371.2 168.1Q370.7 167.6 370.2 167.1Q366.9 163.8 364.4 159Q362 154.2 362 148Q362 139.4 365.8 132.7Q369.7 125.9 376.4 122.2Q383.1 118.5 391.6 118.5Q402.3 118.5 408.6 124.5Q414.9 130.6 414.9 140.6Q414.9 141.8 414.7 144.4L414.3 147.6Q414.1 148.2 413.6 148.7Q413.1 149.2 412.4 149.2H394.7Q393.3 149.2 393.3 147.6L393.8 143.9Q394.1 141 392.8 139.1Q391.6 137.3 389.2 137.3Q386.7 137.3 384.9 139.5Q383.1 141.8 383.1 145.2Q383.1 148 385.2 150.6Q387.2 153.1 392.6 157.6Q398.7 162.7 402 166.1ZM124 121.2 122.1 136.8Q122 137.4 121.5 137.9Q121.1 138.3 120.4 138.3H104.4Q103.8 138.3 103.8 139L101.2 160.3Q100.6 160.7 100 161.1Q87.9 169.6 77.9 176.2L82.5 139Q82.5 138.3 82 138.3H66.7Q66 138.3 65.6 137.9Q65.2 137.4 65.4 136.8L67.2 121.2Q67.4 120.5 67.9 120.1Q68.4 119.6 69.1 119.6H122.7Q123.3 119.6 123.7 120.1Q124.1 120.5 124 121.2ZM296.5 210.4 302.2 164.5Q318.9 172.3 327.8 175.8Q338.1 180 347.5 182.6L355 210.2L355.2 210.7Q355.2 211.2 354.7 211.6Q354.2 212 353.6 212H334.3Q332.9 212 332.6 210.8L324.9 179.9Q324.8 179.5 324.5 179.5Q324.3 179.5 324 179.9L321.1 184.7Q320.8 185.2 320.8 185.5L317.8 210.4Q317.7 211.1 317.2 211.5Q316.7 212 316.1 212H297.9Q297.2 212 296.8 211.5Q296.4 211.1 296.5 210.4ZM341.6 161.1Q338 159.7 334.2 158.1Q326.2 154.6 310.1 146.2Q307.4 144.8 304.8 143.5L307.5 121.2Q307.6 120.5 308.1 120.1Q308.6 119.6 309.2 119.6H327.4Q328.1 119.6 328.5 120.1Q328.9 120.5 328.8 121.2L325.1 151Q325.1 151.5 325.3 151.5Q325.6 151.5 325.9 151.1L343 120.8Q343.7 119.6 345 119.6H364.1Q365.1 119.6 365.3 120.1Q365.6 120.5 365.1 121.4L341.8 160.3Q341.7 160.4 341.6 160.6Q341.4 160.8 341.6 161L341.6 161.1ZM357.1 192.1Q357.1 190.9 357.4 188.5L357.7 185.1Q357.8 185.2 358 185.2Q368.2 187.3 378.5 187.7L378.4 188.8Q378.4 191.3 379.6 192.8Q380.9 194.3 382.9 194.3Q385.4 194.3 387.2 192.3Q388.7 190.5 388.9 187.7Q399.5 187.2 410.1 184.9Q410.1 185.9 409.9 187.2Q408.5 199.1 400.3 206.1Q392.2 213.1 380.5 213.1Q369.7 213.1 363.4 207.3Q357.1 201.6 357.1 192.1ZM148.1 139 146.5 152.3Q136.5 158.4 123.4 167.4L125.5 150.4Q141.7 140 152.5 135.1Q163.6 130.1 175.3 127.1Q178.6 131.2 179.7 137Q171.1 139.5 162.7 143.4Q160.9 144.3 158.9 145.3Q158.7 142.2 157.2 140.4Q155.5 138.3 152.5 138.3H148.9Q148.4 138.3 148.1 139ZM170.4 122.7Q160.1 125.6 150.2 130.1Q140.4 134.6 126.4 143.4L129.1 121.2Q129.2 120.5 129.7 120.1Q130.2 119.6 130.8 119.6H158.4Q165.4 119.6 170.4 122.7ZM299.2 140.7Q280.4 131.3 268.2 127.1Q263 125.2 257.6 123.7Q265.1 118.5 275.3 118.5Q286.4 118.5 292.8 124.6Q299.1 130.5 299.2 140.7ZM345.8 176.4Q338.1 174 329.8 170.7Q320.7 167.1 302.9 158.7L304.1 149.3Q305.8 150.2 307.6 151.1Q323.8 159.5 332 163.1Q337.8 165.7 343.4 167.6L345.8 176.4ZM277.5 147.2 278 143.9Q278.2 140.9 276.9 139.1Q275.6 137.3 273.1 137.3Q270.6 137.3 268.9 139.1Q267.4 140.6 266.9 143Q263.4 141.6 260.5 140.7Q253.9 138.4 247.4 136.8Q249.3 131.9 252.7 128.1Q259.6 129.9 266.4 132.3Q278.9 136.6 298.8 146.6L298.8 146.7Q298.7 147.3 298.2 147.8Q297.8 148.2 297.1 148.2L281.4 148.9Q279.4 148 277.5 147.2ZM77 183.3Q87.5 176.6 100.2 167.6L98.1 184.6Q85.4 192.8 75.2 198.4L77 183.3ZM97.3 191.6 94.9 210.4Q94.9 211.1 94.4 211.5Q93.9 212 93.2 212H75.1Q73.7 212 73.7 210.4L74.4 205.1Q84.5 199.7 97.3 191.6ZM204.4 122.8Q209.1 122.6 213.9 122.7Q221.8 122.9 229.5 123.8L230.3 133.5Q222.1 132.4 214 132.3Q207.5 132.2 201.1 132.8L204.4 122.8ZM409.8 179.4Q398.4 181.9 387 182.2Q387 182.1 386.9 182Q384.8 179.7 379 174.9Q378.4 174.4 377.9 174Q391.6 174.2 406.1 170.8Q407.2 172.5 408.1 174.3Q409.3 176.7 409.8 179.4ZM116.8 31 114.6 49.7Q114.6 50.4 115.1 50.4H118.7Q122.6 50.4 125.1 47.2Q127.6 43.9 127.6 38.3Q127.6 34.4 125.9 32.4Q124.2 30.3 121.2 30.3H117.6Q117.1 30.3 116.8 31ZM205 181.5H213.6Q214.2 181.5 214.2 180.8L213.3 150.8Q213.3 150.2 213 150.2Q212.8 150.2 212.5 150.8L204.6 180.8Q204.6 181.5 205 181.5Z";var Ds=(r,t="")=>`<svg class="g" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${r}${t}</svg>`,au={race:Ds('<path d="M12 44V6"/><path d="M12 8h26l-5 9 5 9H12" />','<path d="M19 8v18M27 8v18M12 17h23" stroke-width="2.4"/>'),pipe:Ds('<path d="M4 12c1 16 8 27 20 27s19-11 20-27"/><path d="M13 21C16 9 30 6 36 15" stroke-dasharray="1 6"/>','<circle cx="38" cy="8" r="3.4" fill="currentColor" stroke="none"/>'),style:Ds('<path d="M4 40c9 0 12-3 16-12h10"/><path d="M27 18h17M31 18v8M40 18v8"/>','<circle cx="20" cy="13" r="3.4" fill="currentColor" stroke="none"/>'),air:Ds('<path d="M4 42c14 0 19-7 20-22v22z"/><path d="M29 14c8-3 13 3 15 14" stroke-dasharray="1 6"/>','<circle cx="31" cy="7" r="3.4" fill="currentColor" stroke="none"/>'),slalom:Ds('<path d="M9 42V14l10 4-10 4M39 34V6L29 10l10 4"/><path d="M22 44c10-5-6-12 5-19s-2-11 1-18" stroke-width="3"/>'),aval:Ds('<path d="M4 38c-1-7 5-10 9-9 0-8 9-11 14-6 4-4 12-1 11 6 5 0 7 5 6 9z"/><path d="M12 12l6 4M26 6l1 7M40 12l-5 4"/>'),free:Ds('<path d="M24 5v38M7.500 14.500l33 19M7.500 33.500l33-19M24 13l-5-4M24 13l5-4M24 35l-5 4M24 35l5 4M14.500 18.500l-6 .5M14.500 18.500l-2-6M33.500 29.500l6-.5M33.500 29.500l2 6M14.500 29.500l-6-.5M14.500 29.500l-2 6M33.500 18.500l6 .5M33.500 18.500l2-6" stroke-width="3"/>')},Us='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" aria-hidden="true"><path d="M24 5v38M7.500 14.500l33 19M7.500 33.500l33-19M24 14l-6-5M24 14l6-5M24 34l-6 5M24 34l6 5"/></svg>',Gd={easy:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#2f9e53"/></svg>',normal:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#2f6fd4" d="M3 3h18v18H3z"/></svg>',pro:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#14171c" d="M12 0l12 12-12 12L0 12z"/></svg>'},ou=r=>{let t=[["#b9c3cb","#94a1ab","#dde4e9"],["#d0834a","#a65f2c","#eeb283"],["#b7c2cc","#8d9aa6","#eef3f7"],["#ffc83a","#d99a08","#ffe9a6"]][r];return`<svg viewBox="0 0 100 100" aria-label="${["No medal","Bronze","Silver","Gold"][r]}">${r?'<path d="M28 2h17l11 34-15 8zM72 2H55L44 36l15 8z" fill="#1c5fd4"/><path d="M36 2h9l11 34-6 3zM64 2h-9L44 36l6 3z" fill="#fff"/>':""}<circle cx="50" cy="62" r="34" fill="${t[1]}"/><circle cx="50" cy="60" r="33" fill="${t[0]}"/><circle cx="50" cy="60" r="26" fill="none" stroke="${t[2]}" stroke-width="3"/><path d="M50 40v40M32.700 50l34.600 20M32.700 70l34.600-20M50 47l-5-4M50 47l5-4M50 73l-5 4M50 73l5 4" stroke="${t[1]}" stroke-width="4.500" stroke-linecap="round" fill="none"/></svg>`},Hd='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4.500" stroke-linecap="round" aria-hidden="true"><path d="M6 14h22M38 14h4M6 34h4M20 34h22"/><circle cx="33" cy="14" r="5"/><circle cx="15" cy="34" r="5"/></svg>',Wd='<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg>',ya=r=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" style="transform:rotate(${r}deg)"><path d="M5 15l7-7 7 7"/></svg>`,qd='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round"><path d="M24 40V9M11 21L24 8l13 13"/></svg>',lu='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>',cu=(r={})=>`<svg class="logo" viewBox="0 0 560 226" role="img" aria-label="First Tracks"><path d="${Vd}" fill="${r.fill||"#fff"}"/><g transform="translate(332 14)"><path d="M0 88L40 4l20 34 13-19 41 69z" fill="${r.peak||"#e8452c"}"/><path d="M27 32L40 4l20 34-8 9-9-9-9 8z" fill="#fff"/></g></svg>`;var hu=[{id:"timber",n:"Timber Ridge",d:"Sunny forest and fresh corduroy"},{id:"goldspire",n:"Goldspire",d:"High peaks at sunset"},{id:"glacier",n:"Blue Glacier",d:"Ice arches and bright blue ice"},{id:"kumo",n:"Mount Kumo",d:"Snowy dawn, red gates and lanterns"},{id:"aurora",n:"Aurora Peak",d:"Night riding under the northern lights"}],Xd={easy:"Easy",normal:"Normal",pro:"Pro"},_a=[15222060,16742943,16762938,10276666,4168535,2074011,4172256,1859540,1389130,8215264,16736162,15987957,8095636,1842981],bx=[16747050,4182271,13126655,16765503,5238992,16726832,8126282,13226970],Sx=[1511437,3875604,5911576,9067052,12159562,14926458,11879978,14703260,5933792,10134443],yr=r=>"#"+r.toString(16).padStart(6,"0"),uu=r=>String(r).replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]),$d=r=>r+(["th","st","nd","rd"][r]||"th"),Xi=r=>Math.round(r).toLocaleString("en-US"),Yd=r=>`<span class="dot" style="background:${yr(r.jacket)} url(assets/ui/r${r.face}.webp) center/cover"></span>`,Xl=class{constructor(t,e,i){this.G=e,this.A=i,this.r=t,this.cur=null,this.tab=0,this.boards=null,t.innerHTML=`<div class="scr" id="hud"></div><div class="scr" id="menu"></div><div class="scr" id="lock"></div><div class="scr" id="res"></div><div class="scr pan" id="pop"></div><div id="wipe"><div>${Us}<p></p></div></div><div class="scr on" id="splash"><div>${cu()}<div class="bar"><i></i></div><p>Waxing the boards</p></div></div>`,this.$=n=>t.querySelector("#"+n),t.addEventListener("click",n=>{let s=n.target.closest("[data-a]");if(!s)return;let[a,...l]=s.dataset.a.split(":");this.A.tap(a),this["on_"+a]?.(l.join(":"),s,n)}),this.input()}load(t,e){let i=this.$("splash");i.querySelector("i").style.width=Math.round(t*100)+"%",e&&(i.querySelector("p").textContent=e),i.classList.toggle("rdy",t>=1)}show(t){for(let e of["menu","lock","res","hud"])this.$(e).classList.toggle("on",e===t);this.cur=t,this.pop(null)}async wipe(t,e){let i=this.$("wipe");i.querySelector("p").textContent=t||"",i.classList.add("on"),await new Promise(n=>setTimeout(n,280)),await e(),await new Promise(n=>setTimeout(n,90)),i.classList.remove("on")}menu(){let t=Ze(),e=this.G,i=hu.find(s=>s.id===Dt.m),n=wn[Dt.ev];this.show("menu"),this.$("menu").innerHTML=`<div class="board">${cu()}<div class="evs">${xr.map(s=>{let a=t.best[Dt.m+"."+s.id];return`<button data-a="ev:${s.id}" aria-pressed="${s.id===Dt.ev}">${au[s.id]}<span>${s.name}</span>${a?.m?`<i class="med">${ou(a.m)}</i>`:""}</button>`}).join("")}</div></div>
<div class="who"><button class="chip sign" data-a="who" aria-label="Change player">${Yd(t.look)}<b>${uu(t.n)}</b><span class="fl coin">${Us}${Xi(t.coins)}</span></button><button class="ic" data-a="set" aria-label="Settings">${Hd}</button></div>
<div class="low"><div class="title"><h2>${i.n}</h2><p>${i.d}</p></div><div class="peaks">${hu.map(s=>`<button data-a="peak:${s.id}" aria-pressed="${s.id===Dt.m}" aria-label="${s.n}" style="background-image:url(assets/ui/${s.id}.webp)"></button>`).join("")}</div>
<div class="bar2"><div class="lv sign">${Object.keys(Xd).map(s=>`<button data-a="lv:${s}" aria-pressed="${t.lv===s}">${Gd[s]}${Xd[s]}</button>`).join("")}</div><button class="alt" data-a="locker">Gear</button><button class="go" data-a="ride">Drop in</button></div></div>`}best(t){return t?"Your best: "+(t.t?an(t.t):t.far!=null?t.far+"%":Xi(t.s))+".":""}on_ev(t){if(Dt.ev===t)return this.on_ride();Dt.ev=t,Ti();for(let e of this.$("menu").querySelectorAll(".evs button"))e.setAttribute("aria-pressed",e.dataset.a==="ev:"+t)}on_lv(t){Ze().lv=t,Ti();for(let e of this.$("menu").querySelectorAll(".lv button"))e.setAttribute("aria-pressed",e.dataset.a==="lv:"+t)}async on_peak(t){if(t===Dt.m)return;let e=hu.find(i=>i.id===t);await this.wipe("Riding the lift to "+e.n,async()=>{try{await this.G.load(t),Dt.m=t,Ti(),this.G.menu()}catch(i){console.error(i),await this.G.load(Dt.m),this.G.menu(),this.say("That mountain did not load. Check the internet connection and try again.")}}),this.menu()}on_ride(){this.A.unlock(),this.start(Dt.ev)}async start(t){let e=Ze();Dt.ev=t,e.runs++,Ti(),await this.wipe("",()=>{this.G.look=e.look,this.G.start(t,e.lv),this.hud()}),this.A.music(["pipe","style","air"].includes(t)?"park":t==="free"?"menu":"ride")}on_again(){this.start(Dt.ev)}async on_home(){this.A.music("menu"),await this.wipe("",()=>{this.G.paused=!1,this.G.look=Ze().look,this.G.menu()}),this.menu()}on_next(){let t=xr.findIndex(e=>e.id===Dt.ev);this.start(xr[(t+1)%xr.length].id)}pop(t){let e=this.$("pop");e.classList.toggle("on",!!t),t&&(e.innerHTML=`<div class="sign">${t}</div>`),this.popped=!!t}say(t){this.pop(`<h2>Hold on</h2><p style="margin:1em 0">${t}</p><button class="go" data-a="close">OK</button>`)}on_close(){if(this.G.paused)return this.pause();this.pop(null),this.cur==="menu"&&this.menu()}on_who(){this.pop(`<div class="row" style="justify-content:space-between"><h2>Who is riding?</h2><button class="ic" data-a="close" aria-label="Close">${lu}</button></div><div class="who3">${Dt.players.map((t,e)=>`<div class="${e===Dt.p?"on":""}">${Yd(t.look)}<input maxlength="14" value="${uu(t.n)}" data-n="${e}" aria-label="Name for player ${e+1}" enterkeyhint="done"><span class="fl coin">${Us}${Xi(t.coins)}</span><button class="alt" data-a="pick:${e}">${e===Dt.p?"Riding":"Pick"}</button></div>`).join("")}</div><p>Tap a name to change it. Each rider keeps their own gear and medals.</p>`);for(let t of this.$("pop").querySelectorAll("input"))t.onchange=t.onblur=()=>{let e=t.value.trim();e&&(Dt.players[+t.dataset.n].n=e,Ti())},t.onkeydown=e=>{e.key==="Enter"&&t.blur(),e.stopPropagation()}}on_pick(t){Dt.p=+t,Ti(),this.G.look=Ze().look,this.G.me?.look(this.G.look),this.pop(null),this.menu()}tog(t,e){return`<div class="tog">${e.map(([i,n])=>`<button data-a="opt:${t}:${i}" aria-pressed="${String(Dt.set[t])===String(i)}">${n}</button>`).join("")}</div>`}on_set(){let t=[[1,"On"],[0,"Off"]];this.pop(`<div class="row" style="justify-content:space-between"><h2>Settings</h2><button class="ic" data-a="close" aria-label="Close">${lu}</button></div><div style="margin-top:.8em"><div class="opt">Sound effects${this.tog("fx",t)}</div><div class="opt">Music${this.tog("mus",t)}</div><div class="opt">Announcer${this.tog("voice",t)}</div><div class="opt">Picture quality${this.tog("gfx",[["auto","Auto"],["low","Fast"],["mid","Good"],["high","High"],["ultra","Ultra"]])}</div><div class="opt">Steer with${this.tog("flip",[[0,"Left thumb"],[1,"Right thumb"]])}</div><div class="opt">Camera shake${this.tog("shake",t)}</div></div><p style="margin-top:1em">To play with no internet, open First Tracks in Safari, tap Share, then Add to Home Screen. Leave it open for a minute the first time so every mountain can save itself.</p>`)}on_opt(t){let[e,i]=t.split(":");Dt.set[e]=isNaN(+i)?i:+i,Ti(),e==="gfx"&&this.regfx?.(),this.A.set(Dt.set),this.G.cam.still=!Dt.set.shake,this.r.classList.toggle("flip",!!Dt.set.flip),this.on_set()}on_help(){let t=wn[this.G.ev||Dt.ev];this.pop(`<h2>${t.name}</h2><ul class="how">${t.how.map(e=>`<li>${e}</li>`).join("")}</ul><p>Thumb stick: steer left and right. Up is tuck, down is brake.</p><p style="margin-top:.5em">In the air: left and right spin, up and down flip. Hold the big button to grab.</p><div class="row" style="margin-top:1.4em"><button class="go" data-a="close">Got it</button></div>`)}pause(){this.G.paused=!0,this.A.pause(!0),this.pop(`<h2>Paused</h2><div class="row" style="margin-top:1.2em"><button class="go" data-a="resume">Keep riding</button><button class="alt" data-a="restart">Start over</button></div><div class="row" style="margin-top:1em"><button class="alt" data-a="help">How to ride</button><button class="alt" data-a="set">Settings</button><button class="alt" data-a="home">Leave</button>${this.G.ev==="free"?'<button class="alt" data-a="stop">Finish here</button>':""}</div>`)}on_pause(){this.cur==="hud"&&this.G.state!=="done"&&this.pause()}on_resume(){this.G.paused=!1,this.A.pause(!1),this.pop(null)}on_restart(){this.G.paused=!1,this.A.pause(!1),this.start(this.G.ev)}on_stop(){this.on_resume(),this.G.rule.stop?.()}on_locker(){this.show("lock"),this.G.locker=1,this.G.spinR=0,this.lock()}on_unlock(){this.show("menu"),this.G.locker=0,this.G.spinR=0,this.menu()}on_tab(t){this.tab=+t,this.lock()}wear(){Ti(),this.G.look=Ze().look,this.G.me.look(this.G.look)}lock(){let t=Ze(),e=t.look,i=["Rider","Jacket","Pants","Helmet","Board"],n=(h,u)=>`<div class="cols" style="--n:${u.length>11?Math.ceil(u.length/2):u.length}">${u.map(f=>`<button class="sw" data-a="col:${h}:${f}" aria-pressed="${e[h]===f}" style="background:${yr(f)}" aria-label="Color"></button>`).join("")}</div>`,s="";this.tab===0&&(s=`<h3>Rider</h3><div class="grid" style="--n:6">${Fi.map((h,u)=>`<button class="pick" data-a="rider:${u}" aria-pressed="${e.id===h.id}"><div class="im" style="aspect-ratio:1;background:url(assets/ui/r${u}.webp) center/cover"></div>${h.name}</button>`).join("")}</div><h3>Hair</h3><div class="tabs">${[["","Under helmet"],["braid","Braid"],["pony","Ponytail"],["bob","Bob"]].map(([h,u])=>`<button data-a="hair:${h}" aria-pressed="${e.hair===h}">${u}</button>`).join("")}</div><h3>Hair color</h3>${n("hairColor",Sx)}`),this.tab===1&&(s=`<h3>Print</h3><div class="grid" style="--n:4">${["Plain","Stripes","Camo","Plaid","Fade","Peaks","Dots","Slash"].map((h,u)=>this.pickBtn("pattern",u,`<canvas width="120" height="104" data-pt="${u}"></canvas>`,h)).join("")}</div><h3>Main color</h3>${n("jacket",_a)}<h3>Second color</h3>${n("trim",_a)}<h3>Accent</h3>${n("accent",_a)}`),this.tab===2&&(s=`<h3>Pants</h3>${n("pants",_a.concat([12165754,5002595,3810136,2765634]))}`),this.tab===3&&(s=`<h3>Helmet</h3>${n("helmet",_a)}<h3>Goggles</h3>${n("lens",bx)}`),this.tab===4&&(s=`<div class="grid" style="--n:6">${Od.map((h,u)=>this.pickBtn("board",u,`<canvas width="84" height="270" data-bd="${u}"></canvas>`,h)).join("")}</div>`);let a=this.$("lock").querySelector(".box"),l=a&&this.lt===this.tab?a.scrollTop:0;this.lt=this.tab,this.$("lock").innerHTML=`<div class="turn" aria-label="Turn the rider"></div><div class="side sign"><div class="hd"><h2>Gear</h2><span class="fl coin" style="font-size:1.3em">${Us}${Xi(t.coins)}</span></div><div class="tabs">${i.map((h,u)=>`<button data-a="tab:${u}" aria-pressed="${u===this.tab}">${h}</button>`).join("")}</div><div class="box">${s}</div><button class="go" data-a="unlock">Done</button></div>`,this.$("lock").querySelector(".box").scrollTop=l,this.paint();let o=this.$("lock").querySelector(".turn"),c=null;o.onpointerdown=h=>{c=h.clientX,o.setPointerCapture(h.pointerId)},o.onpointermove=h=>{c!=null&&(this.G.spinR+=(h.clientX-c)*.009,c=h.clientX)},o.onpointerup=o.onpointercancel=()=>{c=null}}pickBtn(t,e,i,n){let s=Ze(),a=ru[t][e],l=!a||s.own[t+e];return`<button class="pick ${t==="board"?"bd ":""}${l?"":"no"}" data-a="gear:${t}:${e}" aria-pressed="${s.look[t]===e}">${i}${n}${l?"":`<span class="pr fl">${Us}${a}</span>`}</button>`}on_gear(t){let[e,i]=t.split(":"),n=+i,s=Ze(),a=ru[e][n];if(a&&!s.own[e+n]){if(s.coins<a){this.A.tap("no"),this.pop(`<h2>${a-s.coins} more to go</h2><p style="margin:1em 0">This one costs ${a} golden snowflakes. Win medals and land tricks to earn more.</p><button class="go" data-a="shut">OK</button>`);return}s.coins-=a,s.own[e+n]=1,this.A.play("buy")}s.look[e]=n,this.wear(),this.lock()}on_shut(){this.pop(null)}on_col(t){let[e,i]=t.split(":");Ze().look[e]=+i,this.wear(),this.lock()}on_hair(t){Ze().look.hair=t,this.wear(),this.lock()}on_rider(t){let e=Ze(),i=Fi[+t];e.look={...i},this.wear(),this.lock()}paint(){let t=Ze().look;for(let e of this.$("lock").querySelectorAll("[data-bd]")){let i=+e.dataset.bd,n=e.getContext("2d"),s=this.G.kit?.boards?.image;if(!s)continue;let a=s.height/12;n.save(),n.beginPath(),n.roundRect?n.roundRect(18,6,48,258,24):n.rect(18,6,48,258),n.clip(),n.translate(42,135),n.rotate(-Math.PI/2),n.drawImage(s,0,i*a,s.width,a/2,-129,-24,258,48),n.restore()}for(let e of this.$("lock").querySelectorAll("[data-pt]")){let i=+e.dataset.pt,n=e.getContext("2d"),s=yr(t.jacket),a=yr(t.trim),l=yr(t.accent);n.clearRect(0,0,120,104),n.save(),n.beginPath(),n.moveTo(44,6),n.quadraticCurveTo(60,16,76,6),n.lineTo(98,16),n.lineTo(116,74),n.lineTo(98,82),n.lineTo(90,56),n.lineTo(92,100),n.lineTo(28,100),n.lineTo(30,56),n.lineTo(22,82),n.lineTo(4,74),n.lineTo(22,16),n.closePath(),n.clip(),n.fillStyle=s,n.fillRect(0,0,120,104);let o=(c,h,u,f,d)=>{n.fillStyle=c,n.fillRect(h,u,f,d)};if(i===0&&o(a,0,0,120,26),i===1&&(o(a,0,30,120,14),o(l,0,62,120,14)),i===2){n.fillStyle=a;for(let[c,h,u]of[[30,30,12],[62,24,9],[84,48,13],[48,60,12],[72,84,11],[34,90,9],[104,66,9]])n.beginPath(),n.ellipse(c,h,u*1.5,u*.8,.5,0,7),n.fill();n.fillStyle="#0006";for(let[c,h,u]of[[48,40,8],[80,30,7],[60,74,9],[92,80,7],[18,60,8]])n.beginPath(),n.ellipse(c,h,u*1.4,u*.7,-.4,0,7),n.fill()}if(i===3){n.globalAlpha=.6;for(let c=0;c<6;c++)o(a,c*22+2,0,10,104),o(a,0,c*22+2,120,10);n.globalAlpha=1;for(let c=0;c<6;c++)o(l,c*22+17,0,1.6,104),o(l,0,c*22+17,120,1.6)}if(i===4){let c=n.createLinearGradient(0,10,0,100);c.addColorStop(0,s),c.addColorStop(1,a),n.fillStyle=c,n.fillRect(0,0,120,104)}if(i===5)for(let[c,h]of[[l,44],[a,54]]){n.fillStyle=c,n.beginPath(),n.moveTo(0,104),n.lineTo(0,h+14);for(let u=0;u<=6;u++)n.lineTo(u*20+6,h+(u&1?0:18));n.lineTo(120,104),n.fill()}if(i===6)for(let c=0;c<8;c++)for(let h=0;h<9;h++)n.fillStyle=(h*7+c*3)%5<2?l:a,n.beginPath(),n.arc(h*15+(c&1)*7,c*14+6,4,0,7),n.fill();if(i===7)for(let c=-3;c<6;c++)n.fillStyle=c&1?a:s,n.beginPath(),n.moveTo(c*26,104),n.lineTo(c*26+26,104),n.lineTo(c*26+86,0),n.lineTo(c*26+60,0),n.fill(),n.strokeStyle=l,n.lineWidth=2,n.beginPath(),n.moveTo(c*26,104),n.lineTo(c*26+60,0),n.stroke();n.restore()}}results(t){let e=Ze(),i=wn[t.ev],n=Dt.m+"."+t.ev,s=e.best[n],a=t.ev==="race"||t.ev==="slalom"?{t:t.time}:t.ev==="aval"?{far:t.far}:t.ev==="free"?{s:t.got}:{s:t.score},l=!s||(a.t?a.t<s.t:a.far!=null?a.far>(s.far||0):a.s>(s.s||0)),o=[0,15,30,50][t.medal]+(t.got||0)+Math.floor((t.score||0)/100);e.coins+=o,e.best[n]={...l?a:s,m:Math.max(s?.m||0,t.medal)},Ti();let c=["","Bronze","Silver","Gold"][t.medal],h="",u="",f="",d=t.target;if(t.ev==="race"&&(h=t.place===1?"You won!":$d(t.place)+" place",u="Finished in "+an(t.time)+".",f=t.board.map((m,x)=>`<tr class="${m.me?"me":""}"><td>${x+1}</td><td>${uu(m.me?e.n:m.n)}</td><td>${an(m.t)}</td></tr>`).join("")),t.ev==="slalom"&&(h=c?c+" medal":"Nice carving",u=an(t.time)+(t.miss?", with "+t.miss+(t.miss>1?" missed gates.":" missed gate."):", and every gate."),f=["Gold","Silver","Bronze"].map((m,x)=>`<tr><td>${m}</td><td>${an(d[2-x])}</td></tr>`).join("")),t.ev==="aval"&&(h=t.caught?"Buried!":"You escaped!",u=t.caught?"You made it "+t.far+"% of the way down.":"You beat the avalanche in "+an(t.time)+"."),t.ev==="free"&&(h=t.got+" snowflakes",u=t.medal?c+" medal. "+t.of+" were out there.":t.of+" were out there.",f=this.tricks(t.tricks)),i.trick){h=t.ev==="pipe"?t.judges.toFixed(2):Xi(t.score),u=(c?c+" medal.":t.score?"Good run.":"Try holding JUMP, then let go at the top.")+(t.high?" Highest air: "+Math.round(t.high*3.28)+" feet.":""),f=t.jumps?t.jumps.map((x,p)=>`<tr class="${x===t.score&&x?"me":""}"><td>Jump ${p+1}</td><td>${Xi(x)}</td></tr>`).join(""):this.tricks(t.tricks);let m=d&&t.medal<3?d[t.medal]:0;m&&(f+=`<tr><td>${["Bronze","Silver","Gold"][t.medal]} medal</td><td>${Xi(m)}</td></tr>`)}this.$("res").innerHTML=`<div class="sign"><div class="hero">${t.medal?ou(t.medal):`<div style="color:var(--sea)">${au[t.ev]}</div>`}<div><h2>${h}</h2><p>${u}${l&&s?" New best!":""}</p></div></div>${f?`<table>${f}</table>`:""}<div class="gain"><span>Golden snowflakes</span><span class="fl coin">+${o} ${Us}</span></div><div class="acts"><button class="alt" data-a="home">Menu</button><button class="alt" data-a="next">Next event</button><button class="go" data-a="again">Again</button></div></div>`,this.show("res")}tricks(t){return[...t].sort((e,i)=>i.pts-e.pts).slice(0,5).map(e=>`<tr><td>${e.name}</td><td>${Xi(e.pts)}</td></tr>`).join("")}hud(){let t=this.$("hud");this.show("hud"),t.innerHTML=`<div id="pad"><div class="st"><i></i><u style="left:6%;top:50%;transform:translateY(-50%)">${ya(-90)}</u><u style="right:6%;top:50%;transform:translateY(-50%)">${ya(90)}</u><u style="top:6%;left:50%;transform:translateX(-50%)">${ya(0)}</u><u style="bottom:6%;left:50%;transform:translateX(-50%)">${ya(180)}</u></div></div><div id="act"><div class="rb j">${qd}<span>JUMP</span></div></div><button class="rb b" data-b="1" aria-label="Boost"><svg class="r" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#0f22304f" stroke="#ffffff55" stroke-width="7"/><circle class="v" cx="50" cy="50" r="44" fill="none" stroke="#ffc83a" stroke-width="9" stroke-dasharray="0 300"/></svg><span style="position:relative">BOOST</span></button><button class="pz" data-a="pause" aria-label="Pause">${Wd}</button><div class="main"><b></b><small></small></div><div class="tm"><span></span><small></small></div><div class="pg"></div><div class="sp"><span>0</span><small>mph</small></div>${this.G.ev==="aval"?'<div class="mir"></div>':""}<div class="tk"></div><div class="cd"></div><div class="msg"></div><div class="hw">${(Ze().seen?.[this.G.ev]||0)<2?`<b>${wn[this.G.ev].name}</b>${wn[this.G.ev].how.map(n=>`<span>${n}</span>`).join("")}`:`<b>${wn[this.G.ev].name}</b>`}</div>`;let e=n=>t.querySelector(n);this.h={b:e(".main b"),s:e(".main small"),t:e(".tm span"),ts:e(".tm small"),pg:e(".pg"),sp:e(".sp span"),spw:e(".sp"),tk:e(".tk"),cd:e(".cd"),msg:e(".msg"),j:e(".rb.j"),jl:e(".rb.j span"),bo:e(".rb.b"),v:e(".rb.b .v"),st:e("#pad .st"),nub:e("#pad .st i"),pad:e("#pad"),act:e("#act")},this.c={},this.bind(),this.mir();let i=Ze();(i.seen||={})[this.G.ev]=(i.seen[this.G.ev]||0)+1,Ti()}mir(){let t=this.$("hud").querySelector(".mir");if(!t){this.G.mrect=null;return}let e=t.getBoundingClientRect(),i=innerWidth,n=innerHeight;this.G.mrect=[e.left/i,e.top/n,e.width/i,e.height/n]}put(t,e){this.c[t]!==e&&(this.c[t]=e,this.h[t].textContent=e)}msg(t,e=1.4){let i=this.h?.msg;i&&(i.textContent=t,i.classList.add("on"),clearTimeout(this.mt),this.mt=setTimeout(()=>i.classList.remove("on"),e*1e3))}count(t,e){this.h.cd.innerHTML=`<b class="${e?"g":""}">${t}</b>`,this.h.msg.classList.remove("on")}trick(t){this.h.tk.innerHTML=`<div><b>${t.name}</b><span>+${Xi(t.pts)}</span>${t.perfect?"<em>Perfect landing</em>":""}</div>`}tick(){let t=this.G,e=this.h,i=t.rule,n=t.r;if(!e||this.cur!=="hud"||!i||!n)return;let s=t.ev,a=t.state==="fly"||t.state==="count"&&!t.quick;this.c.pre!==a&&(this.c.pre=a,this.$("hud").classList.toggle("pre",a)),this.put("sp",String(Math.round(n.speed*2.237)));let l=n.state==="air"||n.state==="pair";if(this.put("jl",l?"GRAB":"JUMP"),s==="race")this.put("b",$d(i.place)),this.put("s","of 6"),this.put("t",an(i.time)),this.put("ts",i.got?i.got+" snowflakes":"");else if(s==="slalom")this.put("b",an(i.time)),this.put("s","Gate "+Math.min(i.n+1,24)+" of 24"),this.put("t",i.miss?"+"+i.pen+"s":""),this.put("ts",i.miss?"missed gates":"Gold: "+an(i.targets()[2]));else if(s==="aval"){let c=Math.max(0,Math.round(i.gap*3.28/5)*5);this.put("b",c+" ft"),this.put("s",c<100?"It is right behind you!":"ahead of the avalanche"),e.b.style.color=c<100?"#ff6a4d":"",this.put("t",an(i.time)),this.put("ts",i.got?i.got+" snowflakes":"")}else if(s==="free")this.put("b",String(i.got)),this.put("s","golden snowflakes of "+i.flakes.length),this.put("t",Xi(i.score)),this.put("ts","trick points");else{this.put("b",Xi(i.cur!=null&&s==="air"?i.cur:i.score)),this.put("s",s==="air"?"Jump "+i.jump+" of 3":s==="pipe"?n.state==="pair"?Math.round((n.over||0)*3.28)+" feet up":"Hit "+(i.hits+1):"points");let c=Sn[s][t.level],h=i.medal(i.score,c);this.put("t",h>2?"Gold!":Xi(c[h])),this.put("ts",h>2?"":"for "+["bronze","silver","gold"][h])}let o=Math.round(n.flow*276);if(this.c.f!==o&&(this.c.f=o,e.v.setAttribute("stroke-dasharray",o+" 300"),e.bo.classList.toggle("full",n.flow>.35)),e.j.classList.toggle("dn",!!t.input.jump),i.dots&&s!=="slalom"){let c=[[i.progress(),0,1],...i.dots().map(h=>[h[0],h[1]])];e.pg.children.length!==c.length&&(e.pg.innerHTML=c.map(h=>`<i class="${h[2]?"me":""}" style="background:${h[2]?"":yr(h[1])}"></i>`).join("")),c.forEach((h,u)=>{e.pg.children[u].style.left=Math.max(0,Math.min(1,h[0]))*100+"%"}),e.pg.style.display=""}else e.pg.style.display="none"}bind(){let t=this.G.input,e=this.h,i=null,n=0,s=0,a=()=>e.st.offsetWidth*.46,l=()=>{i=null,this.tx=this.ty=0,e.nub.style.transform="",e.st.style.left=e.st.style.top=e.st.style.right=e.st.style.bottom=e.st.style.margin=""},o=h=>{let u=a(),f=h.clientX-n,d=h.clientY-s,m=Math.hypot(f,d);m>u*1.35&&(n+=f*(1-u*1.35/m),s+=d*(1-u*1.35/m),f=h.clientX-n,d=h.clientY-s);let x=Math.min(1,u/(Math.hypot(f,d)||1));e.nub.style.transform=`translate(${f*x}px,${d*x}px)`;let p=v=>{let M=Math.abs(v);return M<.12?0:Math.sign(v)*Math.min(1,(M-.12)/.72)};this.tx=p(f/u),this.ty=p(-d/u)};e.pad.onpointerdown=h=>{if(this.touch(),this.G.state==="fly"&&this.G.skip(),i!=null)return;i=h.pointerId,n=h.clientX,s=h.clientY;let u=e.pad.getBoundingClientRect(),f=e.st.offsetWidth;e.st.style.margin="0",e.st.style.right=e.st.style.bottom="auto",e.st.style.left=n-u.left-f/2+"px",e.st.style.top=s-u.top-f/2+"px";try{e.pad.setPointerCapture(i)}catch{}o(h)},e.pad.onpointermove=h=>{h.pointerId===i&&o(h)},e.pad.onpointerup=e.pad.onpointercancel=h=>{h.pointerId===i&&l()};let c=new Set;e.act.onpointerdown=h=>{this.touch(),this.G.state==="fly"&&this.G.skip(),c.add(h.pointerId),this.tj=!0;try{e.act.setPointerCapture(h.pointerId)}catch{}},e.act.onpointerup=e.act.onpointercancel=h=>{c.delete(h.pointerId),this.tj=c.size>0},e.bo.onpointerdown=h=>{h.stopPropagation(),this.touch(),this.tb=!0;try{e.bo.setPointerCapture(h.pointerId)}catch{}},e.bo.onpointerup=e.bo.onpointercancel=()=>{this.tb=!1},this.tx=this.ty=0,this.tj=this.tb=!1}touch(){this.r.classList.remove("keys")}input(){this.K={};let t={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",Space:"j",ShiftLeft:"b",ShiftRight:"b",KeyB:"b"};addEventListener("keydown",e=>{if(e.target.tagName==="INPUT")return;let i=t[e.code];i&&this.cur==="hud"&&(this.K[i]=1,this.r.classList.add("keys"),this.G.state==="fly"&&i==="j"&&this.G.skip(),e.preventDefault()),(e.code==="Escape"||e.code==="KeyP")&&(this.G.paused?this.on_resume():this.on_pause()),e.code==="Enter"&&document.activeElement===document.body&&(this.cur==="menu"&&!this.popped?this.on_ride():this.cur==="res"&&this.on_again())}),addEventListener("keyup",e=>{let i=t[e.code];i&&(this.K[i]=0)}),addEventListener("blur",()=>{this.K={}})}poll(){let t=this.K,e=this.G.input,i=(t.r?1:0)-(t.l?1:0),n=(t.u?1:0)-(t.d?1:0),s=!!t.j,a=!!t.b,l=[];if(!this.nogp)try{l=navigator.getGamepads?.()||[]}catch{this.nogp=1}for(let o of l)if(o&&o.connected){let c=d=>Math.abs(d)<.16?0:d,h=d=>o.buttons[d]?.pressed,u=c(o.axes[0]||0)+(h(15)?1:0)-(h(14)?1:0),f=-c(o.axes[1]||0)+(h(12)?1:0)-(h(13)?1:0);(u||f||h(0)||h(2)||h(7))&&this.r.classList.add("keys"),i+=u,n+=f,s||=!!h(0),a||=!!(h(2)||h(7)||h(5)),h(9)&&!this.g9&&(this.G.paused?this.on_resume():this.on_pause()),this.g9=h(9);break}i+=this.tx||0,n+=this.ty||0,e.x=Math.max(-1,Math.min(1,i)),e.y=Math.max(-1,Math.min(1,n)),e.jump=s||!!this.tj,e.boost=a||!!this.tb}};var Ns=(r,t,e)=>{let i=Math.min(1,Math.max(0,(e-r)/(t-r)));return i*i*(3-2*i)},$l=r=>r[Math.floor(Math.random()*r.length)],Yl=class{constructor(){this.s={fx:1,mus:1,voice:1},this.want=null,this.mb={},this.n=0,this.coin=0,this.ct=0,this.said={},this.hold=!1}unlock(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{});return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e;try{e=this.ctx=new t({latencyHint:"interactive"})}catch{return}let i=(s,a)=>{let l=e.createGain();return l.gain.value=s,l.connect(a),l},n=e.createDynamicsCompressor();n.threshold.value=-7,n.ratio.value=9,n.attack.value=.004,n.release.value=.16,n.knee.value=5,n.connect(e.destination),this.out=i(.92,n),this.gm=i(0,this.out),this.lpf=e.createBiquadFilter(),this.lpf.type="lowpass",this.lpf.frequency.value=19e3,this.lpf.Q.value=.8,this.lpf.connect(this.gm),this.duck=i(1,this.lpf),this.gf=i(1,this.out),this.gv=i(1,this.out),this.set(this.s),e.resume().catch(()=>{});for(let s of["pointerdown","touchend","keydown"])document.addEventListener(s,()=>{this.ctx.state!=="running"&&!document.hidden&&this.ctx.resume().catch(()=>{})},{passive:!0});this.ready=(async()=>{let[s,a]=await Promise.all([fetch(en.url+"a/fx.json").then(l=>l.json()),this.dec("fx")]);this.ix=s,this.b=a,this.L={};for(let l in s)if(l[0]==="~"){let o=e.createBufferSource();o.buffer=a,o.loop=!0,o.loopStart=s[l][0],o.loopEnd=s[l][0]+s[l][1];let c=i(0,this.gf);o.connect(c),o.start(0,s[l][0]),this.L[l.slice(1)]={s:o,g:c,v:0}}this.want&&this.music(this.want,!0)})().catch(s=>console.warn("sound",s))}async dec(t){let e=await(await fetch(en.url+"a/"+t+".mp3")).arrayBuffer();return new Promise((i,n)=>{let s=this.ctx.decodeAudioData(e,i,n);s?.then&&s.then(i,n)})}set(t){if(this.s={...t},!this.ctx)return;let e=this.ctx.currentTime;this.gm.gain.setTargetAtTime(this.s.mus?.68:0,e,.08),this.gf.gain.setTargetAtTime(this.s.fx?.85:0,e,.05),this.gv.gain.setTargetAtTime(this.s.voice?1:0,e,.05)}play(t,e=1,i=1,n=0){if(!this.b||!this.ix[t]||!this.s.fx||document.hidden)return;let s=this.ctx,[a,l]=this.ix[t],o=s.createBufferSource(),c=s.createGain();if(o.buffer=this.b,o.playbackRate.value=i,c.gain.value=e,o.connect(c),n&&s.createStereoPanner){let h=s.createStereoPanner();h.pan.value=n,c.connect(h),h.connect(this.gf)}else c.connect(this.gf);o.start(0,a,l+.03)}tap(t){this.unlock(),t!=="ride"&&t!=="again"&&this.play(t==="no"?"no":"tap",.8)}say(t,e=1){if(!this.b||!this.s.voice||!this.ix["v_"+t])return!1;let i=this.ctx,n=i.currentTime;if(n<(this.ve||0)&&e<=(this.vp||0))return!1;if(this.vs)try{this.vs.stop()}catch{}let[s,a]=this.ix["v_"+t],l=this.vs=i.createBufferSource();l.buffer=this.b,l.connect(this.gv),l.start(0,s,a+.02),this.ve=n+a+.25,this.vp=e;let o=this.duck.gain;return o.cancelScheduledValues(n),o.setTargetAtTime(.45,n,.04),o.setTargetAtTime(1,n+a,.25),!0}async music(t,e){if(t==="ride"&&(this.n++,t=this.next||(this.n&1?"punk":"ride"),this.next=null),this.want=t,!(!this.ctx||!this.ix||this.cur===t&&!e))try{let i=this.mb[t]||=await this.dec(t);if(this.want!==t||this.cur===t&&this.ms)return;let n=this.ctx,s=n.currentTime;if(this.ms){let h=this.ms,u=this.mg;u.gain.setTargetAtTime(0,s,.25),setTimeout(()=>{try{h.stop(),h.disconnect(),u.disconnect()}catch{}},1600)}for(let h in this.mb)h!==t&&h!=="menu"&&delete this.mb[h];let[a,l]=this.ix["#"+t],o=n.createBufferSource(),c=n.createGain();o.buffer=i,o.loop=!0,o.loopStart=a,o.loopEnd=a+l,c.gain.value=0,c.gain.setTargetAtTime(t==="menu"?.95:1,s,.2),o.connect(c),c.connect(this.duck),o.start(0,a),this.ms=o,this.mg=c,this.cur=t}catch(i){console.warn("music",i)}}pause(t){this.hold=t,this.ctx&&(document.hidden?this.ctx.suspend?.().catch?.(()=>{}):this.ctx.resume().catch(()=>{}))}loop(t,e,i,n){let s=this.L[t];Math.abs(s.v-e)>.004&&(s.v=e,s.g.gain.setTargetAtTime(e,n,.06)),i&&s.s.playbackRate.setTargetAtTime(i,n,.1)}tick(t,e){if(!this.L||!this.ctx)return;let i=this.ctx.currentTime,n=e.r,s=n&&!this.hold&&["run","done","count"].includes(e.state),a=s?n.speed:0,l=s?n.state:"",o=l==="air"||l==="pair";this.ct-=t,this.loop("wind",s?.06+.62*Ns(6,40,a)+(o?.14:0):e.state==="menu"?.07:0,.72+a*.018,i),this.loop("carve",l==="ride"?Math.min(1,n.edge)*Ns(3,17,a)*.62:l==="pipe"?(.12+.4*Math.min(1,n.edge))*Ns(3,12,a):0,.82+a*.011,i),this.loop("snow",l==="ride"?Ns(1.5,20,a)*(.3+.45*(n.powder||0)):l==="crash"?.5*Ns(1,8,a):0,.8+a*.01,i),this.loop("rail",l==="rail"?.5:0,.85+a*.012,i);let c=e.rule,h=e.ev==="aval"&&c&&s?c.gap??90:999;this.loop("rumble",e.state==="fly"&&e.ev==="aval"?.8:h<900?(.16+.84*Ns(130,12,h))*(e.res&&!e.res.caught?.3:1):0,0,i);let u=0;s&&(e.ev==="pipe"||e.ev==="air"?u=.2:e.ev==="style"?u=e.s>270?.14:.05:e.ev!=="free"&&e.track&&(u=.3*Ns(230,40,(e.plan?.fin??e.lay.fin)-e.s)),e.state==="done"&&e.ev!=="free"&&(u=.34)),this.loop("crowd",u,0,i),h<24&&!this.said.near?(this.said.near=1,this.say("near",3)):h>60&&h<900&&(this.said.near=0),e.ev==="race"&&e.state==="run"&&c&&(c.place===1&&c.time>14&&!this.said.lead&&(this.said.lead=1,this.say("lead",1)),c.progress()>.82&&!this.said.last&&(this.said.last=1,this.say("last",2)));let f=this.hold?420:s&&o&&n.airT>.28?620:19e3;if(this.lp!==f){this.lp=f;let d=this.lpf.frequency;d.cancelScheduledValues(i),d.setTargetAtTime(f,i,f<1e3?.1:.05)}}event(t,e,i,n){let s=n&&["pipe","air","style"].includes(n.ev),a=this;if(t==="ready"&&n.ev!=="aval"&&(this.said={}),t==="count")a.play("beep",.9),a.say("n"+e,2);else if(t==="go")this.said={},a.play("go",.9),a.say(typeof e=="string"?"run":"go",3);else if(t==="air")(e?.lip||i>2)&&a.play("jump",e?.lip?.9:.5,.9+Math.random()*.2);else if(t==="lip")a.play("jump",.8,1.1);else if(t==="land")a.play(i>9?"land2":"land",Math.min(1,.35+i*.055),.92+Math.random()*.16);else if(t==="bump")a.play("land",.25,1.2);else if(t==="crash")a.play("crash",1),e!=="aval"&&setTimeout(()=>a.say($l(["crash1","crash2","crash3"]),1),700);else if(t==="thump")a.play("land",.6,.8);else if(t==="tree")a.play("hit",1,.7);else if(t==="rail")a.play("clank",.8,.92+Math.random()*.16);else if(t==="railoff")a.play("clank",.35,1.3);else if(t==="grab")a.play("grab",.8);else if(t==="boost")a.play("boost",.9);else if(t==="flake")this.coin=this.ct>0?Math.min(this.coin+1,7):0,this.ct=1.6,a.play("coin",.8,Math.pow(2,[0,2,4,7,9,12,14,16][this.coin]/12)*.84);else if(t==="gate")a.play("gate",.7,.9+Math.random()*.2);else if(t==="gatehit")a.play("hit",.9);else if(t==="miss")a.play("miss",.8),a.say("miss",1);else if(t==="trick"){let l=e.half||0,o=null;e.rail?o=Math.random()<.4?"rail":null:e.fl>1?o="dbl":e.fl&&l>=4?o="cork":l>=6?o="s1080":l===5?o="s900":l===4?o="s720":l===3?o="s540":e.fl?o=e.name.startsWith("Back")||e.name.includes("Backflip")?"back":"front":l===2?o="s360":e.pts>420?o=$l(["huge","air","grab"]):e.perfect&&Math.random()<.5&&(o=$l(["perfect","clean","stomp"])),e.pts>1300&&Math.random()<.4&&(o=$l(["huge","wow"])),o&&a.say(o,1+Math.min(1,e.pts/1500)),s&&e.pts>380&&a.play(e.pts>900?"cheer":"cheer2",e.pts>900?.75:.55,.96+Math.random()*.08)}else t==="finish"?e.caught?(a.play("crash",1,.7),a.say("buried",4)):(a.play("cheer",e.ev==="free"?.3:.9),setTimeout(()=>{a.play(e.medal===3?"win":"done",.9)},350)):t==="results"&&a.say(e.ev==="aval"&&!e.caught?"safe":e.place===1?"win":e.medal?[,"bronze","silver","gold"][e.medal]:e.caught?"crash2":"ride",4)}};var Zd=document.getElementById("c");Zd.addEventListener("webglcontextlost",r=>{r.preventDefault();let t=()=>{document.hidden||location.reload()};setTimeout(t,700),document.addEventListener("visibilitychange",t)});var Kl=/[?&]test/.test(location.search),Ut,ge,on,ec=0,tc=!1,Mr=()=>Math.min(window.devicePixelRatio||1,2.5),wx=r=>new Promise(t=>setTimeout(t,r)),Jd=()=>Dt.set.gfx!=="auto"?Dt.set.gfx:Dt.cal?.q||"mid";function jd(){let r=Ut.E,t=r.r.getContext(),e=new Uint8Array(4),i=()=>{Ut.draw(.016),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,e)},n=u=>{r.scale=u,r.resize(Ut.cw,Ut.ch,Ut.dpr),i(),i();let f=performance.now();for(let d=0;d<4;d++)i();return[r.w*r.h,(performance.now()-f)/4]},[s,a]=n(.35),[l,o]=n(1),c=Math.max((o-a)/Math.max(l-s,1),1e-7),h=Math.max(0,a-c*s);return{m:c,c:h,full:l}}async function Tx(){let r=Ut.E;if(Dt.set.gfx!=="auto"){r.scale=1,Ut.size(innerWidth,innerHeight,Mr());return}if(Dt.cal?.v===3){r.scale=Dt.cal.s,Ut.size(innerWidth,innerHeight,Mr());return}let t=jd(),e=12.2-t.c,i=e>2?e/t.m:0,n=i/t.full,s="mid",a=Math.min(1,Math.max(.45,n));n>1.9&&(s="high"),n>3.6&&(s="ultra"),n<.5&&(s="low"),Dt.cal={v:3,q:s,s:s==="mid"?a:s==="low"?Math.min(1,Math.max(.45,n*1.9)):1,k:+n.toFixed(2)},Ti(),r.scale=Dt.cal.s,s!=="mid"?await Kd(!0):Ut.size(innerWidth,innerHeight,Mr())}async function Kd(r){let t=Jd(),e=Ut.E;if(e.qn===t)return;e.setQuality(t),e.scale=Dt.set.gfx==="auto"?Dt.cal?.s??1:1;let i=Ut.id;if(!i)return;let n=e.q.aniso;for(let a of[...Object.values(e.tex||{}),e.kit?.cardA,Ut.kit?.col,Ut.kit?.nor,Ut.kit?.boards])a&&a.anisotropy!==n&&(a.anisotropy=n,a.needsUpdate=!0);let s=Ut.state;Ut.id=null,await Ut.load(i),(s==="menu"||r||!Ut.ev)&&Ut.menu(),Ut.size(innerWidth,innerHeight,Mr())}var Ql=0,fu=0,Zl=0,Ma=0,Qd=0,_r=null,Jl=r=>{let t=Ut.E;t.scale=r,t.resize(Ut.cw,Ut.ch,Ut.dpr),Dt.cal&&(Dt.cal.s=r,Ti())};function Ax(r){if(Dt.set.gfx!=="auto"||document.hidden||(Ql+=r,fu++,Ql<1.6))return;let t=Ql/fu,e=Ut.E;if(Ql=fu=0,Ma)if(t<.0225)Ma=0;else{if(t<.0385)return;Ma=0}if(!Qd&&e.scale<.365&&t>.0295&&t<.037){Qd=Ma=1,Jl(.6);return}if(t>.0212&&e.scale>.36){if(_r||={s:e.scale,f:t},t>.0295&&t>_r.f*.93&&e.scale<_r.s*.62){Ma=1,Jl(_r.s),_r=null;return}Zl=0,Jl(Math.max(.36,e.scale*(t>.03?.76:.87)))}else t<.0176?(_r=null,++Zl>14&&e.scale<1&&Ut.state==="menu"&&(Zl=0,Jl(Math.min(1,e.scale*1.08)))):Zl=0}var jl=1/60,ba=0;function tp(r){if(!tc)return;requestAnimationFrame(tp);let t=Math.min(.1,(r-ec)/1e3||.016);if(ec=r,Ax(t),document.hidden)return;ba+=t,jl+=(t-jl)*.12;let e=Math.min(.05,Math.max(.004,jl+(ba-jl)*.1));ba-=e,Math.abs(ba)>.12&&(ba=0),ep(e)}function ep(r){ge.poll(),Ut.paused||(Ut.tick(r),ge.tick()),on.tick(r,Ut),Ut.draw(Ut.paused?0:r)}function Ex(r,t,e){on.event(r,t,e,Ut),r==="count"?ge.count(t):r==="go"?ge.count(typeof t=="string"?t:"GO!",1):r==="trick"?ge.trick(t):r==="miss"?ge.msg("Missed gate: +3 seconds",1.2):r==="boost"?ge.msg("Boost!",.8):r==="jumpdone"&&t.n<3?ge.msg(t.pts?"Jump "+t.n+": "+Math.round(t.pts):"No score that time",1.6):r==="finish"&&(setTimeout(()=>{Ut.state==="done"&&(Ut.fadeTo=1,ge.results(t),on.event("results",t,0,Ut))},t.caught?2300:2600),t.caught?Ut.fadeTo=0:ge.msg(t.ev==="aval"?"Safe!":"Finish!",1.8))}async function Cx(){if(!document.createElement("canvas").getContext("webgl2")){window.sorry?.(/iPad|iPhone|Macintosh/.test(navigator.userAgent)?"":"This browser cannot draw 3D. Please try Safari or Chrome."),window.booted="no webgl2";return}on=new Yl,Ut=new ql(Zd,{quality:Jd(),on:Ex,keep:Kl}),ge=new Xl(document.getElementById("ui"),Ut,on),window.FT={G:Ut,ui:ge,S:Dt,A:on,step:ep,stop(){tc=!1},measure:jd,Driver:vr},ge.regfx=()=>ge.wipe("Changing the picture",()=>Kd()).then(()=>{ge.popped&&ge.on_set()}),ge.r.classList.toggle("flip",!!Dt.set.flip),Ut.cam.still=!Dt.set.shake,on.set(Dt.set),Ut.size(innerWidth,innerHeight,Mr());let r;addEventListener("resize",()=>{clearTimeout(r),r=setTimeout(()=>{Ut.size(innerWidth,innerHeight,Mr()),ge.cur==="hud"&&ge.mir()},120)}),document.addEventListener("visibilitychange",()=>{ec=performance.now(),document.hidden?(on.pause(!0),ge.cur==="hud"&&!Ut.paused&&Ut.state!=="done"&&ge.pause()):Ut.paused||on.pause(!1)});for(let e of["gesturestart","dblclick","contextmenu"])document.addEventListener(e,i=>i.preventDefault());document.addEventListener("touchmove",e=>{e.target.closest?.(".box,.pan>.sign,#res .sign")||e.preventDefault()},{passive:!1});try{ge.load(.12,"Waxing the boards"),await Ut.boot(),ge.load(.4,"Grooming the runs"),Ut.look=Ze().look,await Ut.load(Dt.m).catch(async e=>{console.error(e),Dt.m="timber",await Ut.load("timber")}),ge.load(.72,"Starting the lifts"),await wx(30),Ut.menu(),Kl||await Tx(),ge.load(.95),Ut.draw(.016),Ut.E.post.cut=!0,Ut.draw(.016)}catch(e){console.error(e),ge.$("splash").querySelector("p").textContent=/webgl/i.test(e.message)?"This browser cannot draw 3D. Try Safari or Chrome.":"Something did not load. Check the internet connection, then open the game again.",window.booted=String(e&&e.stack||e);return}ge.load(1,"Tap to ride");let t=()=>{document.removeEventListener("pointerup",t),document.removeEventListener("keydown",t),on.unlock(),on.music("menu"),ge.$("splash").classList.remove("on"),ge.menu()};document.addEventListener("pointerup",t),document.addEventListener("keydown",t),ec=performance.now(),tc=!Kl,tc&&requestAnimationFrame(tp),window.booted=1}window.__assets&&(en.url=window.__assets);Cx().catch(r=>{console.error(r),window.booted||(window.sorry?.("Something went wrong while starting. Close the game and open it again."),window.booted=String(r&&r.stack||r))});"serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&!window.__nosw&&!Kl&&addEventListener("load",async()=>{try{await navigator.serviceWorker.register("sw.js");let r=await navigator.serviceWorker.ready,t=()=>{window.booted?r.active?.postMessage("warm"):setTimeout(t,1500)};setTimeout(t,4e3)}catch{}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
