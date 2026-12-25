/*! Capy Dash. 3D drawing by three.js, Copyright 2010-2026 three.js authors, MIT License. Unpacking by fflate, Copyright 2023 Arjun Barrett, MIT License. */
(()=>{var bd=0,tu=1,Md=2;var Hs=1,wd=2,Ur=3,Ln=0,vi=1,Le=2,Gs=0,Fr=1,Xn=2,eu=3,iu=4,El=5;var qn=100,Sd=101,Td=102,Ed=103,Ad=104,Rd=200,Al=201,Cd=202,Ld=203,nu=204,Fa=205,Pd=206,Id=207,Dd=208,Nd=209,Ud=210,Fd=211,kd=212,Od=213,Bd=214,Wo=0,Xo=1,qo=2,yr=3,$o=4,Yo=5,Qo=6,jo=7,Rl=0,zd=1,Hd=2,Pn=0,su=1,ru=2,au=3,ou=4,lu=5,cu=6,ka=7,qh="attached",Gd="detached",hu=300,$n=301,ds=302,Oa=303,Ba=304,Ds=1e3,Zi=1001,Ns=1002,je=1003,Cl=1004;var uu=1005;var ci=1006,Vd=1007;var pn=1008;var Ti=1009,fu=1010,du=1011,kr=1012,Ll=1013,mn=1014,Ui=1015,gn=1016,Pl=1017,Il=1018,Vs=1020,pu=35902,mu=35899,gu=1021,vu=1022,Pi=1023,Rn=1026,In=1027,Dl=1028,Nl=1029,ps=1030,Ul=1031;var Fl=1033,za=33776,Ha=33777,Ga=33778,Va=33779,kl=35840,Ol=35841,Bl=35842,zl=35843,Hl=36196,Gl=37492,Vl=37496,Wl=37488,Xl=37489,Wa=37490,ql=37491,$l=37808,Yl=37809,Ql=37810,jl=37811,Zl=37812,Jl=37813,Kl=37814,tc=37815,ec=37816,ic=37817,nc=37818,sc=37819,rc=37820,ac=37821,oc=36492,lc=36494,cc=36495,hc=36283,uc=36284,Xa=36285,fc=36286;var pa=2300,Zo=2301,Go=2302,$h=2303,Yh=2400,Qh=2401,jh=2402;var Wd=3200;var dc=0,Xd=1,Fi="",Ve="srgb",Us="srgb-linear",ma="linear",Ce="srgb";var Vo=7680;var qd=519,$d=512,Yd=513,Qd=514,xu=515,jd=516,Zd=517,_u=518,yu=519,bu=35044,Yn=35048;var Mu="300 es",Ji=2e3,br=2001;function Em(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Am={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Am.Float16Array=Float16Array);function Rm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ga(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jd(){let n=ga("canvas");return n.style.display="block",n}var Ff={},Mr=null;function va(...n){let t="THREE."+n.shift();Mr?Mr("log",t,...n):console.log(t,...n)}function Kd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qt(...n){n=Kd(n);let t="THREE."+n.shift();if(Mr)Mr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Kt(...n){n=Kd(n);let t="THREE."+n.shift();if(Mr)Mr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function An(...n){let t=n.join(" ");t in Ff||(Ff[t]=!0,Qt(...n))}function t0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var e0={[Wo]:Wo,[qo]:Qo,[$o]:$o,[yr]:Yo,[Xo]:Xo,[Qo]:qo,[jo]:jo,[Yo]:yr},Cn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},bi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gh=Math.PI/180,Jo=180/Math.PI;function ms(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bi[n&255]+bi[n>>8&255]+bi[n>>16&255]+bi[n>>24&255]+"-"+bi[t&255]+bi[t>>8&255]+"-"+bi[t>>16&15|64]+bi[t>>24&255]+"-"+bi[e&63|128]+bi[e>>8&255]+"-"+bi[e>>16&255]+bi[e>>24&255]+bi[i&255]+bi[i>>8&255]+bi[i>>16&255]+bi[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function Cm(n,t){return(n%t+t)%t}function vh(n,t,e){return(1-e)*n+e*t}function pc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function mc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function i0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=mc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function n0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=mc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Ru=class Ru{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ru.prototype.isVector2=!0;var Dt=Ru,We=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==m){let p=l*f+c*d+h*m+u*x;p<0&&(f=-f,d=-d,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let _=Math.acos(p),b=Math.sin(_);g=Math.sin(g*_)/b,o=Math.sin(o*_)/b,l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Cu=class Cu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xh.copy(this).projectOnVector(t),this.sub(xh)}reflect(t){return this.sub(xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cu.prototype.isVector3=!0;var D=Cu,xh=new D,kf=new We,Lu=class Lu{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],x=s[0],p=s[3],g=s[6],_=s[1],b=s[4],y=s[7],M=s[2],w=s[5],v=s[8];return r[0]=a*x+o*_+l*M,r[3]=a*p+o*b+l*w,r[6]=a*g+o*y+l*v,r[1]=c*x+h*_+u*M,r[4]=c*p+h*b+u*w,r[7]=c*g+h*y+u*v,r[2]=f*x+d*_+m*M,r[5]=f*p+d*b+m*w,r[8]=f*g+d*y+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=e*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return An("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_h.makeScale(t,e)),this}rotate(t){return An("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_h.makeRotation(-t)),this}translate(t,e){return An("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_h.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Lu.prototype.isMatrix3=!0;var ie=Lu,_h=new ie,Of=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bf=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lm(){let n={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Us]:{primaries:t,whitePoint:i,transfer:ma,toXYZ:Of,fromXYZ:Bf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:i,transfer:Ce,toXYZ:Of,fromXYZ:Bf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),n}var ve=Lm();function Gn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _r(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var er,Ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{er===void 0&&(er=ga("canvas")),er.width=t.width,er.height=t.height;let s=er.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=er}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ga("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gn(e[i]/255)*255):e[i]=Gn(e[i]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pm=0,wr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yh(s[a].image)):r.push(yh(s[a]))}else r=yh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function yh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ko.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var Im=0,bh=new D,gi=class n extends Cn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Zi,s=Zi,r=ci,a=pn,o=Pi,l=Ti,c=n.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=ms(),this.name="",this.source=new wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ds:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case Ns:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ds:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case Ns:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gi.DEFAULT_IMAGE=null;gi.DEFAULT_MAPPING=hu;gi.DEFAULT_ANISOTROPY=1;var Pu=class Pu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(d+1)/2,M=(g+1)/2,w=(h+f)/4,v=(u+x)/4,S=(m+p)/4;return b>y&&b>M?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=w/i,r=v/i):y>M?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=w/s,r=S/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=v/r,s=S/r),this.set(i,s,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pu.prototype.isVector4=!0;var ce=Pu,tl=class extends Cn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new gi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ci,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zi=class extends tl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Fs=class extends gi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends gi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Tl=class Tl{constructor(t,e,i,s,r,a,o,l,c,h,u,f,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,d,m,x,p)}set(t,e,i,s,r,a,o,l,c,h,u,f,d,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ir.setFromMatrixColumn(t,0).length(),r=1/ir.setFromMatrixColumn(t,1).length(),a=1/ir.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dm,t,Nm)}lookAt(t,e,i){let s=this.elements;return Oi.subVectors(t,e),Oi.lengthSq()===0&&(Oi.z=1),Oi.normalize(),ss.crossVectors(i,Oi),ss.lengthSq()===0&&(Math.abs(i.z)===1?Oi.x+=1e-4:Oi.z+=1e-4,Oi.normalize(),ss.crossVectors(i,Oi)),ss.normalize(),uo.crossVectors(Oi,ss),s[0]=ss.x,s[4]=uo.x,s[8]=Oi.x,s[1]=ss.y,s[5]=uo.y,s[9]=Oi.y,s[2]=ss.z,s[6]=uo.z,s[10]=Oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],x=i[6],p=i[10],g=i[14],_=i[3],b=i[7],y=i[11],M=i[15],w=s[0],v=s[4],S=s[8],C=s[12],A=s[1],L=s[5],k=s[9],I=s[13],O=s[2],G=s[6],q=s[10],H=s[14],V=s[3],U=s[7],Q=s[11],ct=s[15];return r[0]=a*w+o*A+l*O+c*V,r[4]=a*v+o*L+l*G+c*U,r[8]=a*S+o*k+l*q+c*Q,r[12]=a*C+o*I+l*H+c*ct,r[1]=h*w+u*A+f*O+d*V,r[5]=h*v+u*L+f*G+d*U,r[9]=h*S+u*k+f*q+d*Q,r[13]=h*C+u*I+f*H+d*ct,r[2]=m*w+x*A+p*O+g*V,r[6]=m*v+x*L+p*G+g*U,r[10]=m*S+x*k+p*q+g*Q,r[14]=m*C+x*I+p*H+g*ct,r[3]=_*w+b*A+y*O+M*V,r[7]=_*v+b*L+y*G+M*U,r[11]=_*S+b*k+y*q+M*Q,r[15]=_*C+b*I+y*H+M*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],p=t[11],g=t[15],_=l*d-c*f,b=o*d-c*u,y=o*f-l*u,M=a*d-c*h,w=a*f-l*h,v=a*u-o*h;return e*(x*_-p*b+g*y)-i*(m*_-p*M+g*w)+s*(m*b-x*M+g*v)-r*(m*y-x*w+p*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],p=t[14],g=t[15],_=e*o-i*a,b=e*l-s*a,y=e*c-r*a,M=i*l-s*o,w=i*c-r*o,v=s*c-r*l,S=h*x-u*m,C=h*p-f*m,A=h*g-d*m,L=u*p-f*x,k=u*g-d*x,I=f*g-d*p,O=_*I-b*k+y*L+M*A-w*C+v*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return t[0]=(o*I-l*k+c*L)*G,t[1]=(s*k-i*I-r*L)*G,t[2]=(x*v-p*w+g*M)*G,t[3]=(f*w-u*v-d*M)*G,t[4]=(l*A-a*I-c*C)*G,t[5]=(e*I-s*A+r*C)*G,t[6]=(p*y-m*v-g*b)*G,t[7]=(h*v-f*y+d*b)*G,t[8]=(a*k-o*A+c*S)*G,t[9]=(i*A-e*k-r*S)*G,t[10]=(m*w-x*y+g*_)*G,t[11]=(u*y-h*w-d*_)*G,t[12]=(o*C-a*L-l*S)*G,t[13]=(e*L-i*C+s*S)*G,t[14]=(x*b-m*M-p*_)*G,t[15]=(h*M-u*b+f*_)*G,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,x=a*h,p=a*u,g=o*u,_=l*c,b=l*h,y=l*u,M=i.x,w=i.y,v=i.z;return s[0]=(1-(x+g))*M,s[1]=(d+y)*M,s[2]=(m-b)*M,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(f+g))*w,s[6]=(p+_)*w,s[7]=0,s[8]=(m+b)*v,s[9]=(p-_)*v,s[10]=(1-(f+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ir.set(s[0],s[1],s[2]).length(),o=ir.set(s[4],s[5],s[6]).length(),l=ir.set(s[8],s[9],s[10]).length();r<0&&(a=-a),on.copy(this);let c=1/a,h=1/o,u=1/l;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,e.setFromRotationMatrix(on),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Ji,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Ji)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===br)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ji,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Ji)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===br)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Tl.prototype.isMatrix4=!0;var zt=Tl,ir=new D,on=new zt,Dm=new D(0,0,0),Nm=new D(1,1,1),ss=new D,uo=new D,Oi=new D,zf=new zt,Hf=new We,Fe=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hf.setFromEuler(this),this.setFromQuaternion(Hf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fe.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Um=0,Gf=new D,nr=new We,kn=new zt,fo=new D,ea=new D,Fm=new D,km=new We,Vf=new D(1,0,0),Wf=new D(0,1,0),Xf=new D(0,0,1),qf={type:"added"},Om={type:"removed"},sr={type:"childadded",child:null},Mh={type:"childremoved",child:null},wh=!0,Sh=!0,wi=class n extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new Fe,i=new We,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new ie}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=wh,this.matrixWorldAutoUpdate=Sh,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(Vf,t)}rotateY(t){return this.rotateOnAxis(Wf,t)}rotateZ(t){return this.rotateOnAxis(Xf,t)}translateOnAxis(t,e){return Gf.copy(t).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vf,t)}translateY(t){return this.translateOnAxis(Wf,t)}translateZ(t){return this.translateOnAxis(Xf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fo.copy(t):fo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(ea,fo,this.up):kn.lookAt(fo,ea,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(kn),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qf),sr.child=t,this.dispatchEvent(sr),sr.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Om),Mh.child=t,this.dispatchEvent(Mh),Mh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qf),sr.child=t,this.dispatchEvent(sr),sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,t,Fm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,km,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sh=t}};wi.DEFAULT_UP=new D(0,1,0);var Re=class extends wi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bm={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},s0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ln={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function Th(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ve.workingColorSpace){if(t=Cm(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Th(a,r,t+1/3),this.g=Th(a,r,t),this.b=Th(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function i(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let i=s0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=_r(t.r),this.g=_r(t.g),this.b=_r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return ve.workingToColorSpace(Mi.copy(this),t),Math.round(de(Mi.r*255,0,255))*65536+Math.round(de(Mi.g*255,0,255))*256+Math.round(de(Mi.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(Mi.copy(this),e);let i=Mi.r,s=Mi.g,r=Mi.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(Mi.copy(this),e),t.r=Mi.r,t.g=Mi.g,t.b=Mi.b,t}getStyle(t=Ve){ve.workingToColorSpace(Mi.copy(this),t);let e=Mi.r,i=Mi.g,s=Mi.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ln),this.setHSL(ln.h+t,ln.s+e,ln.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ln),t.getHSL(Rs),ln.s===0&&(ln.h=Rs.h),Rs.s===0&&(Rs.h=ln.h);let i=vh(ln.h,Rs.h,e),s=vh(ln.s,Rs.s,e),r=vh(ln.l,Rs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mi=new Ht;Ht.NAMES=s0;var _a=class extends wi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fe,this.environmentIntensity=1,this.environmentRotation=new Fe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},cn=new D,On=new D,Eh=new D,Bn=new D,rr=new D,ar=new D,$f=new D,Ah=new D,Rh=new D,Ch=new D,Lh=new ce,Ph=new ce,Ih=new ce,Tr=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),cn.subVectors(t,e),s.cross(cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){cn.subVectors(s,e),On.subVectors(i,e),Eh.subVectors(t,e);let a=cn.dot(cn),o=cn.dot(On),l=cn.dot(Eh),c=On.dot(On),h=On.dot(Eh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(a,Bn.y),l.addScaledVector(o,Bn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Lh.setScalar(0),Ph.setScalar(0),Ih.setScalar(0),Lh.fromBufferAttribute(t,e),Ph.fromBufferAttribute(t,i),Ih.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Lh,r.x),a.addScaledVector(Ph,r.y),a.addScaledVector(Ih,r.z),a}static isFrontFacing(t,e,i,s){return cn.subVectors(i,e),On.subVectors(t,e),cn.cross(On).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),cn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;rr.subVectors(s,i),ar.subVectors(r,i),Ah.subVectors(t,i);let l=rr.dot(Ah),c=ar.dot(Ah);if(l<=0&&c<=0)return e.copy(i);Rh.subVectors(t,s);let h=rr.dot(Rh),u=ar.dot(Rh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(rr,a);Ch.subVectors(t,r);let d=rr.dot(Ch),m=ar.dot(Ch);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(ar,o);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return $f.subVectors(r,s),o=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector($f,o);let g=1/(p+x+f);return a=x*g,o=f*g,e.copy(i).addScaledVector(rr,a).addScaledVector(ar,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hn):hn.fromBufferAttribute(r,a),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),po.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),po.copy(i.boundingBox)),po.applyMatrix4(t.matrixWorld),this.union(po)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ia),mo.subVectors(this.max,ia),or.subVectors(t.a,ia),lr.subVectors(t.b,ia),cr.subVectors(t.c,ia),!Dh(zm,or,lr,cr,mo)))return!1;rs.subVectors(lr,or),as.subVectors(cr,lr),Cs.subVectors(or,cr);let e=[0,-rs.z,rs.y,0,-as.z,as.y,0,-Cs.z,Cs.y,rs.z,0,-rs.x,as.z,0,-as.x,Cs.z,0,-Cs.x,-rs.y,rs.x,0,-as.y,as.x,0,-Cs.y,Cs.x,0];return Dh(e,or,lr,cr,mo)?(go.crossVectors(rs,as),e=[go.x,go.y,go.z],Dh(e,or,lr,cr,mo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zn=[new D,new D,new D,new D,new D,new D,new D,new D],hn=new D,po=new fn,or=new D,lr=new D,cr=new D,rs=new D,as=new D,Cs=new D,ia=new D,mo=new D,go=new D,Ls=new D,zm=[1,0,0,0,1,0,0,0,1];function Dh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ls.fromArray(n,r);let o=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=t.dot(Ls),c=e.dot(Ls),h=i.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ai=new D,vo=new Dt,Hm=0,pe=class extends Cn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bu,this.updateRanges=[],this.gpuType=Ui,this.version=0,this._normalizationScale=t!==void 0?mc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)vo.fromBufferAttribute(this,e),vo.applyMatrix3(t),this.setXY(e,vo.x,vo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ai.fromBufferAttribute(this,e),ai.applyMatrix3(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ai.fromBufferAttribute(this,e),ai.applyMatrix4(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ai.fromBufferAttribute(this,e),ai.applyNormalMatrix(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ai.fromBufferAttribute(this,e),ai.transformDirection(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):i0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):n0(t,this.array)}};var ya=class extends pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ba=class extends pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var jt=class extends pe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Gm=new fn,na=new D,Nh=new D,Ni=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Gm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;na.subVectors(t,this.center);let e=na.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(na,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(na.copy(t.center).add(Nh)),this.expandByPoint(na.copy(t.center).sub(Nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vm=0,ji=new zt,Uh=new wi,hr=new D,Bi=new fn,sa=new fn,Tn=new D,xo=new D,_o=new D,Se=class n extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Em(t)?ba:ya)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ji.makeRotationFromQuaternion(t),this.applyMatrix4(ji),this}rotateX(t){return ji.makeRotationX(t),this.applyMatrix4(ji),this}rotateY(t){return ji.makeRotationY(t),this.applyMatrix4(ji),this}rotateZ(t){return ji.makeRotationZ(t),this.applyMatrix4(ji),this}translate(t,e,i){return ji.makeTranslation(t,e,i),this.applyMatrix4(ji),this}scale(t,e,i){return ji.makeScale(t,e,i),this.applyMatrix4(ji),this}lookAt(t){return Uh.lookAt(t),Uh.updateMatrix(),this.applyMatrix4(Uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Bi.setFromBufferAttribute(r),this.morphTargetsRelative?(xo.addVectors(this.boundingBox.min,Bi.min),_o.addVectors(this.boundingBox.max,Bi.max),this.boundingBox.expandByPoint(xo),this.boundingBox.expandByPoint(_o)):(this.boundingBox.expandByPoint(Bi.min),this.boundingBox.expandByPoint(Bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(Bi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];sa.setFromBufferAttribute(o),this.morphTargetsRelative?(xo.addVectors(Bi.min,sa.min),_o.addVectors(Bi.max,sa.max),Bi.expandByPoint(xo),Bi.expandByPoint(_o)):(Bi.expandByPoint(sa.min),Bi.expandByPoint(sa.max))}Bi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Tn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Tn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Tn.fromBufferAttribute(o,c),l&&(hr.fromBufferAttribute(t,c),Tn.add(hr)),s=Math.max(s,i.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new pe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new D,l[C]=new D;let h=new D,u=new D,f=new D,d=new Dt,m=new Dt,x=new Dt,p=new D,g=new D;function _(C,A,L){c[C]=c[A]=c[L]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,L),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,A),x.fromBufferAttribute(r,L),u.sub(h),f.sub(h),m.sub(d),x.sub(d);let k=1/(m.x*x.y-x.x*m.y);isFinite(k)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(k),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(k),o[C].add(p),o[A].add(p),o[L].add(p),l[C].add(g),l[A].add(g),l[L].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,A=b.length;C<A;++C){let L=b[C],k=L.start,I=L.count;for(let O=k,G=Math.min(t.count,k+I);O<G;O+=3)_(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let y=new D,M=new D,w=new D,v=new D;function S(C){w.fromBufferAttribute(s,C),v.copy(w);let A=o[C];y.copy(A),y.sub(w.multiplyScalar(w.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),M.crossVectors(v,A);let k=M.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,k)}for(let C=0,A=i.count;C<A;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new pe(f,h,u)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},il=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bu,this.updateRanges=[],this.version=0,this.uuid=ms()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Yf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Yf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Yf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ms()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Ci=new D,Ma=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?mc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ci.fromBufferAttribute(this,e),Ci.applyMatrix4(t),this.setXYZ(e,Ci.x,Ci.y,Ci.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ci.fromBufferAttribute(this,e),Ci.applyNormalMatrix(t),this.setXYZ(e,Ci.x,Ci.y,Ci.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ci.fromBufferAttribute(this,e),Ci.transformDirection(t),this.setXYZ(e,Ci.x,Ci.y,Ci.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):i0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):n0(t,this.data.array)}},Fh=new D,Wm=new D,Xm=new ie,un=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Fh.subVectors(i,e).cross(Wm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Fh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Xm.getNormalMatrix(t),s=this.coplanarPoint(Fh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qm=0,Vn=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=Fr,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nu,this.blendDst=Fa,this.blendEquation=qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vo,this.stencilZFail=Vo,this.stencilZPass=Vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new un().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Er=class extends Vn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ur,ra=new D,fr=new D,dr=new D,pr=new Dt,aa=new Dt,r0=new zt,yo=new D,oa=new D,bo=new D,Qf=new Dt,kh=new Dt,jf=new Dt,wa=class extends wi{constructor(t=new Er){if(super(),this.isSprite=!0,this.type="Sprite",ur===void 0){ur=new Se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new il(e,5);ur.setIndex([0,1,2,0,2,3]),ur.setAttribute("position",new Ma(i,3,0,!1)),ur.setAttribute("uv",new Ma(i,2,3,!1))}this.geometry=ur,this.material=t,this.center=new Dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fr.setFromMatrixScale(this.matrixWorld),r0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),dr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fr.multiplyScalar(-dr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Mo(yo.set(-.5,-.5,0),dr,a,fr,s,r),Mo(oa.set(.5,-.5,0),dr,a,fr,s,r),Mo(bo.set(.5,.5,0),dr,a,fr,s,r),Qf.set(0,0),kh.set(1,0),jf.set(1,1);let o=t.ray.intersectTriangle(yo,oa,bo,!1,ra);if(o===null&&(Mo(oa.set(-.5,.5,0),dr,a,fr,s,r),kh.set(0,1),o=t.ray.intersectTriangle(yo,bo,oa,!1,ra),o===null))return;let l=t.ray.origin.distanceTo(ra);l<t.near||l>t.far||e.push({distance:l,point:ra.clone(),uv:Tr.getInterpolation(ra,yo,oa,bo,Qf,kh,jf,new Dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Mo(n,t,e,i,s,r){pr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(aa.x=r*pr.x-s*pr.y,aa.y=s*pr.x+r*pr.y):aa.copy(pr),n.copy(t),n.x+=aa.x,n.y+=aa.y,n.applyMatrix4(r0)}var Hn=new D,Oh=new D,wo=new D,So=new D,Sa=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Oh.copy(t).add(e).multiplyScalar(.5),wo.copy(e).sub(t).normalize(),So.copy(this.origin).sub(Oh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(wo),o=So.dot(this.direction),l=-So.dot(wo),c=So.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oh).addScaledVector(wo,f),d}intersectSphere(t,e){if(t.radius<0)return null;Hn.subVectors(t.center,this.origin);let i=Hn.dot(this.direction),s=Hn.dot(Hn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=i.x-a.x,_=i.y-a.y,b=i.z-a.z,y=Math.abs(l),M=Math.abs(c),w=Math.abs(h),v,S,C,A,L,k,I,O,G,q,H,V;if(y>=M&&y>=w?(C=l,k=u,G=m,V=g,l>=0?(v=c,S=h,A=f,L=d,I=x,O=p,q=_,H=b):(v=h,S=c,A=d,L=f,I=p,O=x,q=b,H=_)):M>=w?(C=c,k=f,G=x,V=_,c>=0?(v=h,S=l,A=d,L=u,I=p,O=m,q=b,H=g):(v=l,S=h,A=u,L=d,I=m,O=p,q=g,H=b)):(C=h,k=d,G=p,V=b,h>=0?(v=l,S=c,A=u,L=f,I=m,O=x,q=g,H=_):(v=c,S=l,A=f,L=u,I=x,O=m,q=_,H=g)),C===0)return null;let U=v/C,Q=S/C,ct=1/C,yt=A-U*k,Gt=L-Q*k,j=I-U*G,z=O-Q*G,it=q-U*V,vt=H-Q*V,ht=it*z-vt*j,Wt=yt*vt-Gt*it,Xe=j*Gt-z*yt;if(s){if(ht<0||Wt<0||Xe<0)return null}else if((ht<0||Wt<0||Xe<0)&&(ht>0||Wt>0||Xe>0))return null;let Pt=ht+Wt+Xe;if(Pt===0)return null;let ye=ct*(ht*k+Wt*G+Xe*V);return(Pt>0?ye<0:ye>0)?null:this.at(ye/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends Vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fe,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zf=new zt,Ps=new Sa,To=new Ni,Jf=new D,Eo=new D,Ao=new D,Ro=new D,Kf=new D,td=new D,ed=new D,Co=new Dt,Lo=new Dt,Po=new Dt,Bh=new ce,Io=new ce,id=new D,Do=new D,se=class extends wi{constructor(t=new Se,e=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Io.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Bh.fromBufferAttribute(a[c],e),o?Io.addScaledVector(Bh,u):Io.addScaledVector(Bh.sub(i),u))}i.add(Io)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(r),Ps.copy(t.ray).recast(t.near),!(To.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(To,Jf)===null||Ps.origin.distanceToSquared(Jf)>(t.far-t.near)**2))&&(Zf.copy(r).invert(),Ps.copy(t.ray).applyMatrix4(Zf),!(i.boundingBox!==null&&Ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ps)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),b=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,M=b;y<M;y+=3){let w=o.getX(y),v=o.getX(y+1),S=o.getX(y+2);s=No(this,g,t,i,c,h,u,w,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let _=o.getX(p),b=o.getX(p+1),y=o.getX(p+2);s=No(this,a,t,i,c,h,u,_,b,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,M=b;y<M;y+=3){let w=y,v=y+1,S=y+2;s=No(this,g,t,i,c,h,u,w,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let _=p,b=p+1,y=p+2;s=No(this,a,t,i,c,h,u,_,b,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function $m(n,t,e,i,s,r,a,o){let l;if(t.side===vi?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ln,o),l===null)return null;Do.copy(o),Do.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Do);return c<e.near||c>e.far?null:{distance:c,point:Do.clone(),object:n}}function No(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Eo),n.getVertexAttribute("position",l,Ao),n.getVertexAttribute("position",c,Ro);let h=$m(n,t,e,i,Eo,Ao,Ro,id);if(h){let u=new D;Tr.getBarycoord(id,Eo,Ao,Ro,u),s&&(n.getVertexAttribute("uv",o,Co),n.getVertexAttribute("uv",l,Lo),n.getVertexAttribute("uv",c,Po),h.uv=new Dt().addScaledVector(Co,u.x).addScaledVector(Lo,u.y).addScaledVector(Po,u.z)),r&&(n.getVertexAttribute("uv1",o,Co),n.getVertexAttribute("uv1",l,Lo),n.getVertexAttribute("uv1",c,Po),h.uv1=new Dt().addScaledVector(Co,u.x).addScaledVector(Lo,u.y).addScaledVector(Po,u.z)),a&&(n.getVertexAttribute("normal",o,Kf),n.getVertexAttribute("normal",l,td),n.getVertexAttribute("normal",c,ed),h.normal=new D().addScaledVector(Kf,u.x).addScaledVector(td,u.y).addScaledVector(ed,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};Tr.getNormal(Eo,Ao,Ro,f.normal),h.face=f,h.barycoord=u}return h}var la=new ce,nd=new ce,sd=new ce,rd=new ce,ca=new ce,Uo=new D,zh=new Ni,ad=new zt,Hh=new Sa,Ar=class extends se{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qh,this.bindMatrix=new zt,this.bindMatrixInverse=new zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new fn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Uo),this.boundingBox.expandByPoint(Uo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ni),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Uo),this.boundingSphere.expandByPoint(Uo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zh.copy(this.boundingSphere),zh.applyMatrix4(s),t.ray.intersectsSphere(zh)!==!1&&(ad.copy(s).invert(),Hh.copy(t.ray).applyMatrix4(ad),!(this.boundingBox!==null&&Hh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Hh)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(ca.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,ca),i.x=ca.x,i.y=ca.y,i.z=ca.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ce,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;nd.fromBufferAttribute(s.attributes.skinIndex,t),sd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(la.copy(e),e.set(0,0,0,0)):(la.set(e.x,e.y,e.z,1),e.set(0,0,0)),la.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=sd.getComponent(r);if(a!==0){let o=nd.getComponent(r);rd.copy(la).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(rd,a)}}return e.isVector4&&(e.w=la.w),e.applyMatrix4(this.bindMatrixInverse)}},ks=class extends wi{constructor(){super(),this.isBone=!0,this.type="Bone"}},ls=class extends gi{constructor(t=null,e=1,i=1,s,r,a,o,l,c=je,h=je,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},od=new zt,Ym=new zt,Rr=class n{constructor(t=[],e=[]){this.uuid=ms(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Qt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new zt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Ym;od.multiplyMatrices(o,e[r]),od.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new ls(e,t,t,Pi,Ui);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(Qt("Skeleton: No bone found with UUID:",r),a=new ks),this.bones.push(a),this.boneInverses.push(new zt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},Ke=class extends pe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},mr=new zt,ld=new zt,Fo=[],cd=new fn,Qm=new zt,ha=new se,ua=new Ni,Hi=class extends se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ke(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Qm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,mr),cd.copy(t.boundingBox).applyMatrix4(mr),this.boundingBox.union(cd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,mr),ua.copy(t.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(ua)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ha.geometry=this.geometry,ha.material=this.material,ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(i),t.ray.intersectsSphere(ua)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),ld.multiplyMatrices(i,mr),ha.matrixWorld=ld,ha.raycast(t,Fo);for(let a=0,o=Fo.length;a<o;a++){let l=Fo[a];l.instanceId=r,l.object=this,e.push(l)}Fo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ke(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ls(new Float32Array(s*this.count),s,this.count,Dl,Ui));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Is=new Ni,jm=new Dt(.5,.5),ko=new D,cs=class{constructor(t=new un,e=new un,i=new un,s=new un,r=new un,a=new un){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ji,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],_=r[12],b=r[13],y=r[14],M=r[15];if(s[0].setComponents(c-a,d-h,g-m,M-_).normalize(),s[1].setComponents(c+a,d+h,g+m,M+_).normalize(),s[2].setComponents(c+o,d+u,g+x,M+b).normalize(),s[3].setComponents(c-o,d-u,g-x,M-b).normalize(),i)s[4].setComponents(l,f,p,y).normalize(),s[5].setComponents(c-l,d-f,g-p,M-y).normalize();else if(s[4].setComponents(c-l,d-f,g-p,M-y).normalize(),e===Ji)s[5].setComponents(c+l,d+f,g+p,M+y).normalize();else if(e===br)s[5].setComponents(l,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){Is.center.set(0,0,0);let e=jm.distanceTo(t.center);return Is.radius=.7071067811865476+e,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ko.x=s.normal.x>0?t.max.x:t.min.x,ko.y=s.normal.y>0?t.max.y:t.min.y,ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hd=new zt,nl=class n{constructor(){this.coordinateSystem=Ji,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];hd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new cs),i[s].setFromProjectionMatrix(hd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new cs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ta=class extends gi{constructor(t=[],e=$n,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gi=class extends gi{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wn=class extends gi{constructor(t,e,i=mn,s,r,a,o=je,l=je,c,h=Rn,u=1){if(h!==Rn&&h!==In)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ea=class extends Wn{constructor(t,e=mn,i=$n,s,r,a=je,o=je,l,c=Rn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Aa=class extends gi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Os=class n extends Se{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function m(x,p,g,_,b,y,M,w,v,S,C){let A=y/v,L=M/S,k=y/2,I=M/2,O=w/2,G=v+1,q=S+1,H=0,V=0,U=new D;for(let Q=0;Q<q;Q++){let ct=Q*L-I;for(let yt=0;yt<G;yt++){let Gt=yt*A-k;U[x]=Gt*_,U[p]=ct*b,U[g]=O,c.push(U.x,U.y,U.z),U[x]=0,U[p]=0,U[g]=w>0?1:-1,h.push(U.x,U.y,U.z),u.push(yt/v),u.push(1-Q/S),H+=1}}for(let Q=0;Q<S;Q++)for(let ct=0;ct<v;ct++){let yt=f+ct+G*Q,Gt=f+ct+G*(Q+1),j=f+(ct+1)+G*(Q+1),z=f+(ct+1)+G*Q;l.push(yt,Gt,z),l.push(Gt,j,z),V+=6}o.addGroup(d,V,C),d+=V,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Cr=class n extends Se{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,m=i*2+r,x=s+1,p=new D,g=new D;for(let _=0;_<=m;_++){let b=0,y=0,M=0,w=0;if(_<=i){let C=_/i,A=C*Math.PI/2;y=-h-t*Math.cos(A),M=t*Math.sin(A),w=-t*Math.cos(A),b=C*u}else if(_<=i+r){let C=(_-i)/r;y=-h+C*e,M=t,w=0,b=u+C*f}else{let C=(_-i-r)/i,A=C*Math.PI/2;y=h+t*Math.sin(A),M=t*Math.cos(A),w=t*Math.sin(A),b=u+f+C*u}let v=Math.max(0,Math.min(1,b/d)),S=0;_===0?S=-.5/s:_===m&&(S=.5/s);for(let C=0;C<=s;C++){let A=C/s,L=A*Math.PI*2,k=Math.sin(L),I=Math.cos(L);g.x=-M*I,g.y=y,g.z=M*k,o.push(g.x,g.y,g.z),p.set(-M*I,w,M*k),p.normalize(),l.push(p.x,p.y,p.z),c.push(A+S,v)}if(_>0){let C=(_-1)*x;for(let A=0;A<s;A++){let L=C+A,k=C+A+1,I=_*x+A,O=_*x+A+1;a.push(L,k,I),a.push(k,O,I)}}}this.setIndex(a),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Lr=class n extends Se{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new Dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(o,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pr=class n extends Se{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],p=i/2,g=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(d,2));function _(){let y=new D,M=new D,w=0,v=(e-t)/i;for(let S=0;S<=r;S++){let C=[],A=S/r,L=A*(e-t)+t;for(let k=0;k<=s;k++){let I=k/s,O=I*l+o,G=Math.sin(O),q=Math.cos(O);M.x=L*G,M.y=-A*i+p,M.z=L*q,u.push(M.x,M.y,M.z),y.set(G,v,q).normalize(),f.push(y.x,y.y,y.z),d.push(I,1-A),C.push(m++)}x.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let A=x[C][S],L=x[C+1][S],k=x[C+1][S+1],I=x[C][S+1];(t>0||C!==0)&&(h.push(A,L,I),w+=3),(e>0||C!==r-1)&&(h.push(L,k,I),w+=3)}c.addGroup(g,w,0),g+=w}function b(y){let M=m,w=new Dt,v=new D,S=0,C=y===!0?t:e,A=y===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,p*A,0),f.push(0,A,0),d.push(.5,.5),m++;let L=m;for(let k=0;k<=s;k++){let O=k/s*l+o,G=Math.cos(O),q=Math.sin(O);v.x=C*q,v.y=p*A,v.z=C*G,u.push(v.x,v.y,v.z),f.push(0,A,0),w.x=G*.5+.5,w.y=q*.5*A+.5,d.push(w.x,w.y),m++}for(let k=0;k<s;k++){let I=M+k,O=L+k;y===!0?h.push(O,O+1,I):h.push(O+1,O,I),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ki=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Dt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,s=[],r=[],a=[],o=new D,l=new zt;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(de(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(de(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ra=class extends Ki{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Dt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sl=class extends Ra{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wu(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var ud=new D,fd=new D,Gh=new wu,Vh=new wu,Wh=new wu,Bs=class extends Ki{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(fd.subVectors(s[0],s[1]).add(s[0]),c=fd);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ud.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ud),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Gh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,p),Vh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,p),Wh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(Gh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Vh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Wh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Gh.calc(l),Vh.calc(l),Wh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function dd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Zm(n,t){let e=1-n;return e*e*t}function Jm(n,t){return 2*(1-n)*n*t}function Km(n,t){return n*n*t}function fa(n,t,e,i){return Zm(n,t)+Jm(n,e)+Km(n,i)}function tg(n,t){let e=1-n;return e*e*e*t}function eg(n,t){let e=1-n;return 3*e*e*n*t}function ig(n,t){return 3*(1-n)*n*n*t}function ng(n,t){return n*n*n*t}function da(n,t,e,i,s){return tg(n,t)+eg(n,e)+ig(n,i)+ng(n,s)}var rl=class extends Ki{constructor(t=new Dt,e=new Dt,i=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Dt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(da(t,s.x,r.x,a.x,o.x),da(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},al=class extends Ki{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(da(t,s.x,r.x,a.x,o.x),da(t,s.y,r.y,a.y,o.y),da(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ol=class extends Ki{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ll=class extends Ki{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cl=class extends Ki{constructor(t=new Dt,e=new Dt,i=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Dt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(fa(t,s.x,r.x,a.x),fa(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends Ki{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(fa(t,s.x,r.x,a.x),fa(t,s.y,r.y,a.y),fa(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends Ki{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(dd(o,l.x,c.x,h.x,u.x),dd(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},sg=Object.freeze({__proto__:null,ArcCurve:sl,CatmullRomCurve3:Bs,CubicBezierCurve:rl,CubicBezierCurve3:al,EllipseCurve:Ra,LineCurve:ol,LineCurve3:ll,QuadraticBezierCurve:cl,QuadraticBezierCurve3:Ca,SplineCurve:hl});var Li=class n extends Se{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let _=g*f-a;for(let b=0;b<c;b++){let y=b*u-r;m.push(y,-_,0),x.push(0,0,1),p.push(b/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let b=_+c*g,y=_+c*(g+1),M=_+1+c*(g+1),w=_+1+c*g;d.push(b,y,w),d.push(y,M,w)}this.setIndex(d),this.setAttribute("position",new jt(m,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var dn=class n extends Se{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,f=new D,d=[],m=[],x=[],p=[];for(let g=0;g<=i;g++){let _=[],b=g/i,y=a+b*o,M=t*Math.cos(y),w=Math.sqrt(t*t-M*M),v=0;g===0&&a===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let C=S/e,A=s+C*r;u.x=-w*Math.cos(A),u.y=M,u.z=w*Math.sin(A),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(C+v,1-b),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let b=h[g][_+1],y=h[g][_],M=h[g+1][_],w=h[g+1][_+1];(g!==0||a>0)&&d.push(b,y,w),(g!==i-1||l<Math.PI)&&d.push(y,M,w)}this.setIndex(d),this.setAttribute("position",new jt(m,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ir=class n extends Se{constructor(t=new Ca(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new Dt,h=new D,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(d,2));function x(){for(let b=0;b<e;b++)p(b);p(r===!1?e:0),_(),g()}function p(b){h=t.getPointAt(b/e,h);let y=a.normals[b],M=a.binormals[b];for(let w=0;w<=s;w++){let v=w/s*Math.PI*2,S=Math.sin(v),C=-Math.cos(v);l.x=C*y.x+S*M.x,l.y=C*y.y+S*M.y,l.z=C*y.z+S*M.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=e;b++)for(let y=1;y<=s;y++){let M=(s+1)*(b-1)+(y-1),w=(s+1)*b+(y-1),v=(s+1)*b+y,S=(s+1)*(b-1)+y;m.push(M,w,S),m.push(w,v,S)}}function _(){for(let b=0;b<=e;b++)for(let y=0;y<=s;y++)c.x=b/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new sg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ws(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(pd(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(pd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ei(n){let t={};for(let e=0;e<n.length;e++){let i=Ws(n[e]);for(let s in i)t[s]=i[s]}return t}function pd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function rg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Su(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var a0={clone:Ws,merge:Ei},ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,og=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ag,this.fragmentShader=og,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=rg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[i].value=new Dt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ce().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[i].value=new zt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ul=class extends tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Si=class extends Vn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fe,this.combine=Rl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Dr=class extends Vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fl=class extends Vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Oo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var hs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dl=class extends hs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qh:r=t,o=2*e-i;break;case jh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Qh:a=t,l=2*i-e;break;case jh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),x=m*m,p=x*m,g=-f*p+2*f*x-f*m,_=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,b=(-1-d)*p+(1.5+d)*x+.5*m,y=d*p-d*x;for(let M=0;M!==o;++M)r[M]=g*a[h+M]+_*a[c+M]+b*a[l+M]+y*a[u+M];return r}},pl=class extends hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},ml=class extends hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gl=class extends hs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(s-e),x=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[l+m],g=d*f+m*2,_=u[g],b=u[g+1],y=t*f+m*2,M=h[y],w=h[y+1],v=cg(i,e,_,M,s);r[m]=o0(v,x,b,w,p)}return r}};function o0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function lg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function cg(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=o0(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=lg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Vi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gr(e,this.TimeBufferType),this.values=gr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:gr(t.times,Array),values:gr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Oo(t.settings)&&(i.settings={inTangents:gr(t.settings.inTangents,Array),outTangents:gr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new gl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pa:e=this.InterpolantFactoryMethodDiscrete;break;case Zo:e=this.InterpolantFactoryMethodLinear;break;case Go:e=this.InterpolantFactoryMethodSmooth;break;case $h:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pa;case this.InterpolantFactoryMethodLinear:return Zo;case this.InterpolantFactoryMethodSmooth:return Go;case this.InterpolantFactoryMethodBezier:return $h}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Oo(this.settings)&&(md(this.settings.inTangents,t),md(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Oo(this.settings)&&(gd(this.settings.inTangents,t),gd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Rm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Go,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function md(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function gd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Vi.prototype.ValueTypeName="";Vi.prototype.TimeBufferType=Float32Array;Vi.prototype.ValueBufferType=Float32Array;Vi.prototype.DefaultInterpolation=Zo;var us=class extends Vi{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=pa;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Vi{constructor(t,e,i,s){super(t,e,i,s)}};vl.prototype.ValueTypeName="color";var xl=class extends Vi{constructor(t,e,i,s){super(t,e,i,s)}};xl.prototype.ValueTypeName="number";var _l=class extends hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)We.slerpFlat(r,0,a,c-o,a,c,l);return r}},La=class extends Vi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Vi{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=pa;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends Vi{constructor(t,e,i,s){super(t,e,i,s)}};yl.prototype.ValueTypeName="vector";var bl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},l0=new bl,Ml=class{constructor(t){this.manager=t!==void 0?t:l0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pa=class extends wi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ia=class extends Pa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Xh=new zt,vd=new D,xd=new D,wl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=Ti,this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;vd.setFromMatrixPosition(t.matrixWorld),e.position.copy(vd),xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Xh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Xh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===br||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Xh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Bo=new D,zo=new We,En=new D,Da=class extends wi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=Ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bo,zo,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,zo,En.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Bo,zo,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,zo,En.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},os=new D,_d=new Dt,yd=new Dt,mi=class extends Da{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Jo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jo*2*Math.atan(Math.tan(gh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,_d,yd),e.subVectors(yd,_d)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Na=class extends Da{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zh=class extends wl{constructor(){super(new Na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ua=class extends Pa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wi.DEFAULT_UP),this.updateMatrix(),this.target=new wi,this.shadow=new Zh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var zs=class extends Se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var vr=-90,xr=1,Nr=class extends wi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mi(vr,xr,t,e);s.layers=this.layers,this.add(s);let r=new mi(vr,xr,t,e);r.layers=this.layers,this.add(r);let a=new mi(vr,xr,t,e);a.layers=this.layers,this.add(a);let o=new mi(vr,xr,t,e);o.layers=this.layers,this.add(o);let l=new mi(vr,xr,t,e);l.layers=this.layers,this.add(l);let c=new mi(vr,xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ji)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Sl=class extends mi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Tu="\\[\\]\\.:\\/",hg=new RegExp("["+Tu+"]","g"),Eu="[^"+Tu+"]",ug="[^"+Tu.replace("\\.","")+"]",fg=/((?:WC+[\/:])*)/.source.replace("WC",Eu),dg=/(WCOD+)?/.source.replace("WCOD",ug),pg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eu),mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eu),gg=new RegExp("^"+fg+dg+pg+mg+"$"),vg=["material","materials","bones","map"],Ho=["__proto__","constructor","prototype"],Jh=class{constructor(t,e,i){let s=i||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hg,"")}static parseTrackName(t){let e=gg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);vg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ho.includes(i)||Ho.includes(e.objectIndex)||Ho.includes(s)||Ho.includes(r)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=Jh;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fy=new Float32Array(1);var Iu=class Iu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Iu.prototype.isMatrix2=!0;var Kh=Iu;function Au(n,t,e,i){let s=xg(i);switch(e){case gu:return n*t;case Dl:return n*t/s.components*s.byteLength;case Nl:return n*t/s.components*s.byteLength;case ps:return n*t*2/s.components*s.byteLength;case Ul:return n*t*2/s.components*s.byteLength;case vu:return n*t*3/s.components*s.byteLength;case Pi:return n*t*4/s.components*s.byteLength;case Fl:return n*t*4/s.components*s.byteLength;case za:case Ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ga:case Va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ol:case zl:return Math.max(n,16)*Math.max(t,8)/4;case kl:case Bl:return Math.max(n,8)*Math.max(t,8)/2;case Hl:case Gl:case Wl:case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vl:case Wa:case ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case jl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case tc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ac:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case oc:case lc:case cc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case hc:case uc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Xa:case fc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xg(n){switch(n){case Ti:case fu:return{byteLength:1,components:1};case kr:case du:case gn:return{byteLength:2,components:1};case Pl:case Il:return{byteLength:2,components:4};case mn:case Ll:case Ui:return{byteLength:4,components:1};case pu:case mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function L0(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Tg(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let x=f[d],p=f[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,f[d]=p)}f.length=d+1;for(let m=0,x=f.length;m<x;m++){let p=f[m];n.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Eg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ag=`#ifdef USE_ALPHAHASH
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
#endif`,Rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ig=`#ifdef USE_AOMAP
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
#endif`,Dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ng=`#ifdef USE_BATCHING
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
#endif`,Ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Og=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bg=`#ifdef USE_IRIDESCENCE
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
#endif`,zg=`#ifdef USE_BUMPMAP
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qg=`#define PI 3.141592653589793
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
} // validated`,jg=`vec3 transformedNormal = objectNormal;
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
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e1="gl_FragColor = linearToOutputTexel( gl_FragColor );",i1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n1=`#ifdef USE_ENVMAP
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
#endif`,s1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,r1=`#ifdef USE_ENVMAP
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
#endif`,a1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o1=`#ifdef USE_ENVMAP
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
#endif`,l1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f1=`#ifdef USE_GRADIENTMAP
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
}`,d1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,v1=`#ifdef USE_ANISOTROPY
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
#endif`,x1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M1=`PhysicalMaterial material;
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
#endif`,w1=`uniform sampler2D dfgLUT;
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
}`,S1=`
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
#endif`,T1=`#if defined( RE_IndirectDiffuse )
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
#endif`,E1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,R1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,U1=`#if defined( USE_POINTS_UV )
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
#endif`,F1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B1=`#if defined( USE_MORPHCOLORS )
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
#endif`,z1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H1=`#ifdef USE_MORPHTARGETS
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
#endif`,G1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,W1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Y1=`#ifdef USE_NORMALMAP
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
#endif`,Q1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ev=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,av=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hv=`float getShadowMask() {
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
}`,uv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fv=`#ifdef USE_SKINNING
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
#endif`,dv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pv=`#ifdef USE_SKINNING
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
#endif`,mv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_v=`#ifdef USE_TRANSMISSION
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
#endif`,yv=`#ifdef USE_TRANSMISSION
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
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ev=`uniform sampler2D t2D;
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
}`,Av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rv=`uniform float backgroundBlurriness;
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`#include <common>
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
}`,Iv=`#if DEPTH_PACKING == 3200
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
}`,Dv=`#define DISTANCE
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
}`,Nv=`#define DISTANCE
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
}`,Uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`uniform float scale;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Bv=`#include <common>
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
}`,zv=`uniform vec3 diffuse;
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
}`,Hv=`#define LAMBERT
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
}`,Gv=`#define LAMBERT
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
}`,Vv=`#define MATCAP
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
}`,Wv=`#define MATCAP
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
}`,Xv=`#define NORMAL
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
}`,qv=`#define NORMAL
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
}`,$v=`#define PHONG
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
}`,Yv=`#define PHONG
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
}`,Qv=`#define STANDARD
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
}`,jv=`#define STANDARD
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
}`,Zv=`#define TOON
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
}`,Jv=`#define TOON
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
}`,Kv=`uniform float size;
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,ix=`uniform vec3 color;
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
}`,nx=`uniform float rotation;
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
}`,sx=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Eg,alphahash_pars_fragment:Ag,alphamap_fragment:Rg,alphamap_pars_fragment:Cg,alphatest_fragment:Lg,alphatest_pars_fragment:Pg,aomap_fragment:Ig,aomap_pars_fragment:Dg,batching_pars_vertex:Ng,batching_vertex:Ug,begin_vertex:Fg,beginnormal_vertex:kg,bsdfs:Og,iridescence_fragment:Bg,bumpmap_pars_fragment:zg,clipping_planes_fragment:Hg,clipping_planes_pars_fragment:Gg,clipping_planes_pars_vertex:Vg,clipping_planes_vertex:Wg,color_fragment:Xg,color_pars_fragment:qg,color_pars_vertex:$g,color_vertex:Yg,common:Qg,defaultnormal_vertex:jg,displacementmap_pars_vertex:Zg,displacementmap_vertex:Jg,emissivemap_fragment:Kg,emissivemap_pars_fragment:t1,colorspace_fragment:e1,colorspace_pars_fragment:i1,envmap_fragment:n1,envmap_common_pars_fragment:s1,envmap_pars_fragment:r1,envmap_pars_vertex:a1,envmap_physical_pars_fragment:v1,envmap_vertex:o1,fog_vertex:l1,fog_pars_vertex:c1,fog_fragment:h1,fog_pars_fragment:u1,gradientmap_pars_fragment:f1,lightmap_pars_fragment:d1,lights_lambert_fragment:p1,lights_lambert_pars_fragment:m1,lights_pars_begin:g1,lights_toon_fragment:x1,lights_toon_pars_fragment:_1,lights_phong_fragment:y1,lights_phong_pars_fragment:b1,lights_physical_fragment:M1,lights_physical_pars_fragment:w1,lights_fragment_begin:S1,lights_fragment_maps:T1,lights_fragment_end:E1,lightprobes_pars_fragment:A1,logdepthbuf_fragment:R1,logdepthbuf_pars_fragment:C1,logdepthbuf_pars_vertex:L1,logdepthbuf_vertex:P1,map_fragment:I1,map_pars_fragment:D1,map_particle_fragment:N1,map_particle_pars_fragment:U1,metalnessmap_fragment:F1,metalnessmap_pars_fragment:k1,morphinstance_vertex:O1,morphcolor_vertex:B1,morphnormal_vertex:z1,morphtarget_pars_vertex:H1,morphtarget_vertex:G1,normal_fragment_begin:V1,normal_fragment_maps:W1,normal_pars_fragment:X1,normal_pars_vertex:q1,normal_vertex:$1,normalmap_pars_fragment:Y1,clearcoat_normal_fragment_begin:Q1,clearcoat_normal_fragment_maps:j1,clearcoat_pars_fragment:Z1,iridescence_pars_fragment:J1,opaque_fragment:K1,packing:tv,premultiplied_alpha_fragment:ev,project_vertex:iv,dithering_fragment:nv,dithering_pars_fragment:sv,roughnessmap_fragment:rv,roughnessmap_pars_fragment:av,shadowmap_pars_fragment:ov,shadowmap_pars_vertex:lv,shadowmap_vertex:cv,shadowmask_pars_fragment:hv,skinbase_vertex:uv,skinning_pars_vertex:fv,skinning_vertex:dv,skinnormal_vertex:pv,specularmap_fragment:mv,specularmap_pars_fragment:gv,tonemapping_fragment:vv,tonemapping_pars_fragment:xv,transmission_fragment:_v,transmission_pars_fragment:yv,uv_pars_fragment:bv,uv_pars_vertex:Mv,uv_vertex:wv,worldpos_vertex:Sv,background_vert:Tv,background_frag:Ev,backgroundCube_vert:Av,backgroundCube_frag:Rv,cube_vert:Cv,cube_frag:Lv,depth_vert:Pv,depth_frag:Iv,distance_vert:Dv,distance_frag:Nv,equirect_vert:Uv,equirect_frag:Fv,linedashed_vert:kv,linedashed_frag:Ov,meshbasic_vert:Bv,meshbasic_frag:zv,meshlambert_vert:Hv,meshlambert_frag:Gv,meshmatcap_vert:Vv,meshmatcap_frag:Wv,meshnormal_vert:Xv,meshnormal_frag:qv,meshphong_vert:$v,meshphong_frag:Yv,meshphysical_vert:Qv,meshphysical_frag:jv,meshtoon_vert:Zv,meshtoon_frag:Jv,points_vert:Kv,points_frag:tx,shadow_vert:ex,shadow_frag:ix,sprite_vert:nx,sprite_frag:sx},Ya=class extends zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ta(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Os(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vi,blending:Gs});r.uniforms.tEquirect.value=e;let a=new se(s,r),o=e.minFilter;return e.minFilter===pn&&(e.minFilter=ci),new Nr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},xc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Nr(1,10,null),this._boxMesh=new se(new Os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===$n||t.mapping===ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=h0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=c0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=h0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=c0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _c(n,t,e){return new Ya(n,{minFilter:pn,generateMipmaps:t,type:gn,colorSpace:Us,depthBuffer:e})}function Br(n,t,e){return new tn({name:n,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:vi,blending:Gs,depthTest:!1,depthWrite:!1})}function c0(n){return Br(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function h0(n){return Br(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rx=256,u0=256,ax=512,Uu=class{constructor(t){this._cubeMapGenerator=new xc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(pc(6/r),16),rx),o=Math.min(2*a,u0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=_c(a,!1,!1),i.texture.minFilter=ci);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ox());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===$n||t.mapping===ds?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(pc(s),u0),ax);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_c(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ox(){return Br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Nn={basic:{uniforms:Ei([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Ei([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Ei([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Ei([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Ei([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Ht(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Ei([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Ei([St.points,St.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Ei([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Ei([St.common,St.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Ei([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Ei([St.sprite,St.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:Ei([St.common,St.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:Ei([St.lights,St.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Nn.physical={uniforms:Ei([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var gc={r:0,b:0,g:0},lx=new zt,P0=new ie;P0.set(-1,0,0,0,1,0,0,0,1);function cx(n,t,e,i,s,r){let a=new Ht(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,m=null;function x(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){let v=w.mapping;(v===$n||v===ds||v===Oa||v===Ba)&&M.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(M):w=t.get(w)}return w}function p(M){let w=M.background,v=d.get(M);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(M,v));let S=M.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==S){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new Uu(n)),v.renderTarget=m.fromTexture(w,S,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function g(M){let w=!1,v=x(M);v===null?b(a,o):v&&v.isColor&&(b(v,1),w=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(M,w){let v=x(w);v&&v.isCubeTexture?(c===void 0&&(c=new se(new Os(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Ws(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lx.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(P0),c.material.toneMapped=ve.getTransfer(v.colorSpace)!==Ce,(h!==v||u!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new se(new Li(2,2),new tn({name:"BackgroundMaterial",uniforms:Ws(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ve.getTransfer(v.colorSpace)!==Ce,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function b(M,w){M.getRGB(gc,Su(n)),e.buffers.color.setClear(gc.r,gc.g,gc.b,w,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),o=w,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,b(a,o)},render:g,addToRenderList:_,dispose:y}}function hx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(L,k,I,O,G){let q=!1,H=u(L,O,I,k);r!==H&&(r=H,c(r.object)),q=d(L,O,I,G),q&&m(L,O,I,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(L,k,I,O),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function u(L,k,I,O){let G=O.wireframe===!0,q=i[k.id];q===void 0&&(q={},i[k.id]=q);let H=L.isInstancedMesh===!0?L.id:0,V=q[H];V===void 0&&(V={},q[H]=V);let U=V[I.id];U===void 0&&(U={},V[I.id]=U);let Q=U[G];return Q===void 0&&(Q=f(l()),U[G]=Q),Q}function f(L){let k=[],I=[],O=[];for(let G=0;G<e;G++)k[G]=0,I[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:I,attributeDivisors:O,object:L,attributes:{},index:null}}function d(L,k,I,O){let G=r.attributes,q=k.attributes,H=0,V=I.getAttributes();for(let U in V)if(V[U].location>=0){let ct=G[U],yt=q[U];if(yt===void 0&&(U==="instanceMatrix"&&L.instanceMatrix&&(yt=L.instanceMatrix),U==="instanceColor"&&L.instanceColor&&(yt=L.instanceColor)),ct===void 0||ct.attribute!==yt||yt&&ct.data!==yt.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function m(L,k,I,O){let G={},q=k.attributes,H=0,V=I.getAttributes();for(let U in V)if(V[U].location>=0){let ct=q[U];ct===void 0&&(U==="instanceMatrix"&&L.instanceMatrix&&(ct=L.instanceMatrix),U==="instanceColor"&&L.instanceColor&&(ct=L.instanceColor));let yt={};yt.attribute=ct,ct&&ct.data&&(yt.data=ct.data),G[U]=yt,H++}r.attributes=G,r.attributesNum=H,r.index=O}function x(){let L=r.newAttributes;for(let k=0,I=L.length;k<I;k++)L[k]=0}function p(L){g(L,0)}function g(L,k){let I=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;I[L]=1,O[L]===0&&(n.enableVertexAttribArray(L),O[L]=1),G[L]!==k&&(n.vertexAttribDivisor(L,k),G[L]=k)}function _(){let L=r.newAttributes,k=r.enabledAttributes;for(let I=0,O=k.length;I<O;I++)k[I]!==L[I]&&(n.disableVertexAttribArray(I),k[I]=0)}function b(L,k,I,O,G,q,H){H===!0?n.vertexAttribIPointer(L,k,I,G,q):n.vertexAttribPointer(L,k,I,O,G,q)}function y(L,k,I,O){x();let G=O.attributes,q=I.getAttributes(),H=k.defaultAttributeValues;for(let V in q){let U=q[V];if(U.location>=0){let Q=G[V];if(Q===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let ct=Q.normalized,yt=Q.itemSize,Gt=t.get(Q);if(Gt===void 0)continue;let j=Gt.buffer,z=Gt.type,it=Gt.bytesPerElement,vt=z===n.INT||z===n.UNSIGNED_INT||Q.gpuType===Ll;if(Q.isInterleavedBufferAttribute){let ht=Q.data,Wt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Xe=Q.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Pt=0;Pt<U.locationSize;Pt++)g(U.location+Pt,ht.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Pt=0;Pt<U.locationSize;Pt++)p(U.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Pt=0;Pt<U.locationSize;Pt++)b(U.location+Pt,yt/U.locationSize,z,ct,Wt*it,(Xe+yt/U.locationSize*Pt)*it,vt)}else{if(Q.isInstancedBufferAttribute){for(let ht=0;ht<U.locationSize;ht++)g(U.location+ht,Q.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ht=0;ht<U.locationSize;ht++)p(U.location+ht);n.bindBuffer(n.ARRAY_BUFFER,j);for(let ht=0;ht<U.locationSize;ht++)b(U.location+ht,yt/U.locationSize,z,ct,yt*it,yt/U.locationSize*ht*it,vt)}}else if(H!==void 0){let ct=H[V];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(U.location,ct);break;case 3:n.vertexAttrib3fv(U.location,ct);break;case 4:n.vertexAttrib4fv(U.location,ct);break;default:n.vertexAttrib1fv(U.location,ct)}}}}_()}function M(){C();for(let L in i){let k=i[L];for(let I in k){let O=k[I];for(let G in O){let q=O[G];for(let H in q)h(q[H].object),delete q[H];delete O[G]}}delete i[L]}}function w(L){if(i[L.id]===void 0)return;let k=i[L.id];for(let I in k){let O=k[I];for(let G in O){let q=O[G];for(let H in q)h(q[H].object),delete q[H];delete O[G]}}delete i[L.id]}function v(L){for(let k in i){let I=i[k];for(let O in I){let G=I[O];if(G[L.id]===void 0)continue;let q=G[L.id];for(let H in q)h(q[H].object),delete q[H];delete G[L.id]}}}function S(L){for(let k in i){let I=i[k],O=L.isInstancedMesh===!0?L.id:0,G=I[O];if(G!==void 0){for(let q in G){let H=G[q];for(let V in H)h(H[V].object),delete H[V];delete G[q]}delete I[O],Object.keys(I).length===0&&delete i[k]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function ux(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function fx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Pi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ti&&v!==Ui&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,maxSamples:M,samples:w}}function dx(n){let t=this,e=null,i=0,s=!1,r=!1,a=new un,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=n.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let _=r?0:i,b=_*4,y=g.clippingState||null;l.value=y,y=h(m,f,b,d);for(let M=0;M!==b;++M)y[M]=e[M];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,y=d;b!==x;++b,y+=4)a.copy(u[b]).applyMatrix4(_,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var f0=256,px=3,mx=20,I0=256,D0=16,gx=3,vx=new D,xx=new Ht,yc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=vx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(xx));let p=new Nr(i,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(f0,pc(t))}_fromTexture(t,e){t.mapping===$n||t.mapping===ds?this._setSize(t.image.length===0?f0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=_c(t,!1,!1),i=Math.log2(t)-px;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=_c(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_x(),this._integrationMaterial=yx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/D0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-gx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(I0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=bx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function _x(){return Br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${I0}u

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
	`)}function yx(){return Br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:D0}},`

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
	`)}function bx(){return Br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mx}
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
	`)}function Mx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Oa||d===Ba)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new Ya(m.height);return x.fromEquirectangularTexture(n,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Oa||d===Ba,x=d===$n||d===ds;if(m||x){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new yc(n)),p=m?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return m&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new yc(n)),p=m?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===Oa?f.mapping=$n:d===Ba&&(f.mapping=ds),f}function l(f){let d=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function wx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&An("WebGLRenderer: "+i+" extension not supported."),s}}}function Sx(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],n.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=x!==null?x.count:p.count-1,b=p.count>=65535?ba:ya,y=new b(Math.ceil(_/3)*6,1),M=y.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,C=0;S<_;S+=3){let A=v[S+0],L=v[S+1],k=v[S+2];M[C++]=A,M[C++]=L,M[C++]=L,M[C++]=k,M[C++]=k,M[C++]=A}}else{g=p.version;for(let v=0,S=0;v<_;v+=3){let C=v+0,A=v+1,L=v+2;M[S++]=C,M[S++]=A,M[S++]=A,M[S++]=L,M[S++]=L,M[S++]=C}}y.version=g;let w=r.get(m);w&&t.remove(w),r.set(m,y)}function f(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Tx(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ex(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ax(n,t,e){let i=new WeakMap,s=new ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let C=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*M*4*u),v=new Fs(w,y,M,u);v.type=Ui,v.needsUpdate=!0;let S=b*4;for(let A=0;A<u;A++){let L=p[A],k=g[A],I=_[A],O=y*M*4*A;for(let G=0;G<L.count;G++){let q=G*S;d===!0&&(s.fromBufferAttribute(L,G),w[O+q+0]=s.x,w[O+q+1]=s.y,w[O+q+2]=s.z,w[O+q+3]=0),m===!0&&(s.fromBufferAttribute(k,G),w[O+q+4]=s.x,w[O+q+5]=s.y,w[O+q+6]=s.z,w[O+q+7]=0),x===!0&&(s.fromBufferAttribute(I,G),w[O+q+8]=s.x,w[O+q+9]=s.y,w[O+q+10]=s.z,w[O+q+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new Dt(y,M)},i.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Rx(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Cx={[su]:"LINEAR_TONE_MAPPING",[ru]:"REINHARD_TONE_MAPPING",[au]:"CINEON_TONE_MAPPING",[ou]:"ACES_FILMIC_TONE_MAPPING",[cu]:"AGX_TONE_MAPPING",[ka]:"NEUTRAL_TONE_MAPPING",[lu]:"CUSTOM_TONE_MAPPING"};function Lx(n,t,e,i,s,r){let a=new zi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Se;h.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new jt([0,2,0,0,2,0],2));let u=new ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new se(h,u),d=new Na(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,_=null,b=[],y=!1,M=performance.now();this.setSize=function(w,v){a.setSize(w,v),o!==null&&o.setSize(w,v),l!==null&&l.setSize(w,v);for(let S=0;S<b.length;S++){let C=b[S];C.setSize&&C.setSize(w,v)}},this.setEffects=function(w){b=w,y=b.length>0&&b[0].isRenderPass===!0;let v=a.width,S=a.height;b.length>0&&o===null&&(o=new zi(v,S,{type:gn,depthBuffer:!1,stencilBuffer:!1}),l=new zi(v,S,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&b.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Wn(v,S),r===!0&&(c.format=In,c.type=Vs)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<b.length;A++){let L=b[A];L.setSize&&L.setSize(v,S),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(w,v){if(p||w.toneMapping===Pn&&b.length===0)return!1;if(_=v,v!==null){let S=v.width,C=v.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return y===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Pn,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=g,p=!0;let v=performance.now(),S=(v-M)/1e3;M=v;let C=a,A=o;for(let L=0;L<b.length;L++){let k=b[L];k.enabled!==!1&&(k.render(w,A,C,S),k.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(m!==w.outputColorSpace||x!==w.toneMapping){m=w.outputColorSpace,x=w.toneMapping,u.defines={},ve.getTransfer(m)===Ce&&(u.defines.SRGB_TRANSFER="");let L=Cx[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(_),w.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var N0=new gi,U0=new Wn(1,1),F0=new Ea(1),k0=new Fs,O0=new el,B0=new Ta,d0=[],p0=[],m0=new Float32Array(16),g0=new Float32Array(9),v0=new Float32Array(4);function zr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=d0[s];if(r===void 0&&(r=new Float32Array(s),d0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function hi(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ui(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Mc(n,t){let e=p0[t];e===void 0&&(e=new Int32Array(t),p0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Px(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hi(e,t))return;n.uniform2fv(this.addr,t),ui(e,t)}}function Dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hi(e,t))return;n.uniform3fv(this.addr,t),ui(e,t)}}function Nx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hi(e,t))return;n.uniform4fv(this.addr,t),ui(e,t)}}function Ux(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(hi(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ui(e,t)}else{if(hi(e,i))return;v0.set(i),n.uniformMatrix2fv(this.addr,!1,v0),ui(e,i)}}function Fx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(hi(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ui(e,t)}else{if(hi(e,i))return;g0.set(i),n.uniformMatrix3fv(this.addr,!1,g0),ui(e,i)}}function kx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(hi(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ui(e,t)}else{if(hi(e,i))return;m0.set(i),n.uniformMatrix4fv(this.addr,!1,m0),ui(e,i)}}function Ox(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hi(e,t))return;n.uniform2iv(this.addr,t),ui(e,t)}}function zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hi(e,t))return;n.uniform3iv(this.addr,t),ui(e,t)}}function Hx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hi(e,t))return;n.uniform4iv(this.addr,t),ui(e,t)}}function Gx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hi(e,t))return;n.uniform2uiv(this.addr,t),ui(e,t)}}function Wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hi(e,t))return;n.uniform3uiv(this.addr,t),ui(e,t)}}function Xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hi(e,t))return;n.uniform4uiv(this.addr,t),ui(e,t)}}function wc(n){return n.version===0&&(n.compareFunction=yu,n.needsUpdate=!0),n}function qx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=wc(U0):r=N0,e.setTexture2D(t||r,s)}function $x(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||O0,s)}function Yx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=wc(F0):r=B0,e.setTextureCube(t||r,s)}function Qx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||k0,s)}function jx(n){switch(n){case 5126:return Px;case 35664:return Ix;case 35665:return Dx;case 35666:return Nx;case 35674:return Ux;case 35675:return Fx;case 35676:return kx;case 5124:case 35670:return Ox;case 35667:case 35671:return Bx;case 35668:case 35672:return zx;case 35669:case 35673:return Hx;case 5125:return Gx;case 36294:return Vx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return Qx}}function Zx(n,t){n.uniform1fv(this.addr,t)}function Jx(n,t){let e=zr(t,this.size,2);n.uniform2fv(this.addr,e)}function Kx(n,t){let e=zr(t,this.size,3);n.uniform3fv(this.addr,e)}function t_(n,t){let e=zr(t,this.size,4);n.uniform4fv(this.addr,e)}function e_(n,t){let e=zr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function i_(n,t){let e=zr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function n_(n,t){let e=zr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function s_(n,t){n.uniform1iv(this.addr,t)}function r_(n,t){n.uniform2iv(this.addr,t)}function a_(n,t){n.uniform3iv(this.addr,t)}function o_(n,t){n.uniform4iv(this.addr,t)}function l_(n,t){n.uniform1uiv(this.addr,t)}function c_(n,t){n.uniform2uiv(this.addr,t)}function h_(n,t){n.uniform3uiv(this.addr,t)}function u_(n,t){n.uniform4uiv(this.addr,t)}function f_(n,t,e){let i=this.cache,s=t.length,r=Mc(e,s);hi(i,r)||(n.uniform1iv(this.addr,r),ui(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=wc(U0):a=N0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function d_(n,t,e){let i=this.cache,s=t.length,r=Mc(e,s);hi(i,r)||(n.uniform1iv(this.addr,r),ui(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||O0,r[a])}function p_(n,t,e){let i=this.cache,s=t.length,r=Mc(e,s);hi(i,r)||(n.uniform1iv(this.addr,r),ui(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=wc(F0):a=B0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function m_(n,t,e){let i=this.cache,s=t.length,r=Mc(e,s);hi(i,r)||(n.uniform1iv(this.addr,r),ui(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||k0,r[a])}function g_(n){switch(n){case 5126:return Zx;case 35664:return Jx;case 35665:return Kx;case 35666:return t_;case 35674:return e_;case 35675:return i_;case 35676:return n_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}var Fu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=jx(e.type)}},ku=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=g_(e.type)}},Ou=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Du=/(\w+)(\])?(\[|\.)?/g;function x0(n,t){n.seq.push(t),n.map[t.id]=t}function v_(n,t,e){let i=n.name,s=i.length;for(Du.lastIndex=0;;){let r=Du.exec(i),a=Du.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){x0(e,c===void 0?new Fu(o,n,t):new ku(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Ou(o),x0(e,u)),e=u}}}var Or=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);v_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function _0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var x_=37297,__=0;function y_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var y0=new ie;function b_(n){ve._getMatrix(y0,ve.workingColorSpace,n);let t=`mat3( ${y0.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(n)){case ma:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function b0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+y_(n.getShaderSource(t),o)}else return r}function M_(n,t){let e=b_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var w_={[su]:"Linear",[ru]:"Reinhard",[au]:"Cineon",[ou]:"ACESFilmic",[cu]:"AgX",[ka]:"Neutral",[lu]:"Custom"};function S_(n,t){let e=w_[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vc=new D;function T_(){ve.getLuminanceCoefficients(vc);let n=vc.x.toFixed(4),t=vc.y.toFixed(4),e=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function A_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function R_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function $a(n){return n!==""}function M0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function w0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var C_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bu(n){return n.replace(C_,L_)}function L_(n,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Bu(e)}var P_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function S0(n){return n.replace(P_,I_)}function I_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function T0(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var D_={[Hs]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function N_(n){return D_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var U_={[ds]:"ENVMAP_MODE_REFRACTION"};function F_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":U_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var k_={[Rl]:"ENVMAP_BLENDING_MULTIPLY",[zd]:"ENVMAP_BLENDING_MIX",[Hd]:"ENVMAP_BLENDING_ADD"};function O_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":k_[n.combine]||"ENVMAP_BLENDING_NONE"}function B_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=N_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=F_(e),u=O_(e),f=E_(e),d=A_(r),m=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter($a).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter($a).join(`
`),p.length>0&&(p+=`
`)):(x=[T0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),p=[T0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pn?"#define TONE_MAPPING":"",e.toneMapping!==Pn?le.tonemapping_pars_fragment:"",e.toneMapping!==Pn?S_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,M_("linearToOutputTexel",e.outputColorSpace),T_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($a).join(`
`)),a=Bu(a),a=M0(a,e),a=w0(a,e),o=Bu(o),o=M0(o,e),o=w0(o,e),a=S0(a),o=S0(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+x+a,b=g+p+o,y=_0(s,s.VERTEX_SHADER,_),M=_0(s,s.FRAGMENT_SHADER,b);s.attachShader(m,y),s.attachShader(m,M),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(A){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",k=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(M)||"",O=L.trim(),G=k.trim(),q=I.trim(),H=!0,V=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,y,M);else{let U=b0(s,y,"vertex"),Q=b0(s,M,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+U+`
`+Q)}else O!==""?Qt("WebGLProgram: Program Info Log:",O):(G===""||q==="")&&(V=!1);V&&(A.diagnostics={runnable:H,programLog:O,vertexShader:{log:G,prefix:x},fragmentShader:{log:q,prefix:p}})}s.deleteShader(y),s.deleteShader(M),v=new Or(s,m),S=R_(s,m)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,x_)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=__++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=M,this}var z_=0,zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Hu(t),e.set(t,i)),i}},Hu=class{constructor(t){this.id=z_++,this.code=t,this.usedTimes=0}};function H_(n){return n===ps||n===Wa||n===Xa}function G_(n,t,e,i,s,r){let a=new xa,o=new zu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,S,C,A,L,k){let I=A.fog,O=L.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=t.get(v.envMap||G,q),V=f[v.type],U=i.precision;v.precision!==null&&(U=i.getMaxPrecision(v.precision),U!==v.precision&&Qt("WebGLProgram.getParameters:",v.precision,"not supported, using",U,"instead."));let Q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ct=Q!==void 0?Q.length:0,yt=0;O.morphAttributes.position!==void 0&&(yt=1),O.morphAttributes.normal!==void 0&&(yt=2),O.morphAttributes.color!==void 0&&(yt=3);let Gt,j,z,it;if(V){let wt=Nn[V];Gt=wt.vertexShader,j=wt.fragmentShader}else{Gt=v.vertexShader,j=v.fragmentShader;let wt=o.getVertexShaderStage(v),oe=o.getFragmentShaderStage(v);o.update(v,wt,oe),z=wt.id,it=oe.id}let vt=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),Wt=L.isInstancedMesh===!0,Xe=L.isBatchedMesh===!0,Pt=!!v.map,ye=!!v.matcap,Ae=!!H,ue=Ae&&H.isPMREMTexture===!0,ii=!!v.aoMap,qe=!!v.lightMap,P=!!v.bumpMap&&v.wireframe===!1,tt=!!v.normalMap,ut=!!v.displacementMap,Lt=!!v.emissiveMap,Ot=!!v.metalnessMap,me=!!v.roughnessMap,Ct=v.anisotropy>0,F=v.clearcoat>0,be=v.diffuseRoughness>0,re=v.dispersion>0,Me=v.retroreflectivity>0,st=v.iridescence>0,He=v.sheen>0,Xt=v.transmission>0,Jt=Ct&&!!v.anisotropyMap,R=F&&!!v.clearcoatMap,T=F&&!!v.clearcoatNormalMap,W=F&&!!v.clearcoatRoughnessMap,nt=be&&!!v.diffuseRoughnessMap,et=st&&!!v.iridescenceMap,pt=st&&!!v.iridescenceThicknessMap,gt=He&&!!v.sheenColorMap,J=He&&!!v.sheenRoughnessMap,K=!!v.specularMap,mt=!!v.specularColorMap,It=!!v.specularIntensityMap,N=Xt&&!!v.transmissionMap,Z=Xt&&!!v.thicknessMap,rt=!!v.gradientMap,ft=!!v.alphaMap,bt=v.alphaTest>0,Mt=!!v.alphaHash,te=!!v.extensions,at=Pn;v.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(at=n.toneMapping);let ae=ue?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Bt={shaderID:V,shaderType:v.type,shaderName:v.name,vertexShader:Gt,fragmentShader:j,defines:v.defines,customVertexShaderID:z,customFragmentShaderID:it,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:U,batching:Xe,batchingColor:Xe&&L._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&L.instanceColor!==null,instancingMorph:Wt&&L.morphTexture!==null,outputColorSpace:vt===null?n.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pt,matcap:ye,envMap:Ae,envMapMode:Ae&&H.mapping,envMapPMREM:ue,envMapMaxLod:ue?ae.length-1:null,envMapSize:ue?ae[0].width:null,aoMap:ii,lightMap:qe,bumpMap:P,normalMap:tt,displacementMap:ut,emissiveMap:Lt,normalMapObjectSpace:tt&&v.normalMapType===Xd,normalMapTangentSpace:tt&&v.normalMapType===dc,packedNormalMap:tt&&v.normalMapType===dc&&H_(v.normalMap.format),metalnessMap:Ot,roughnessMap:me,anisotropy:Ct,anisotropyMap:Jt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:be,diffuseRoughnessMap:nt,dispersion:re,retroreflection:Me,iridescence:st,iridescenceMap:et,iridescenceThicknessMap:pt,sheen:He,sheenColorMap:gt,sheenRoughnessMap:J,specularMap:K,specularColorMap:mt,specularIntensityMap:It,transmission:Xt,transmissionMap:N,thicknessMap:Z,gradientMap:rt,opaque:v.transparent===!1&&v.blending===Fr&&v.alphaToCoverage===!1,alphaMap:ft,alphaTest:bt,alphaHash:Mt,combine:v.combine,mapUv:Pt&&d(v.map.channel),aoMapUv:ii&&d(v.aoMap.channel),lightMapUv:qe&&d(v.lightMap.channel),bumpMapUv:P&&d(v.bumpMap.channel),normalMapUv:tt&&d(v.normalMap.channel),displacementMapUv:ut&&d(v.displacementMap.channel),emissiveMapUv:Lt&&d(v.emissiveMap.channel),metalnessMapUv:Ot&&d(v.metalnessMap.channel),roughnessMapUv:me&&d(v.roughnessMap.channel),anisotropyMapUv:Jt&&d(v.anisotropyMap.channel),clearcoatMapUv:R&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(v.sheenRoughnessMap.channel),specularMapUv:K&&d(v.specularMap.channel),specularColorMapUv:mt&&d(v.specularColorMap.channel),specularIntensityMapUv:It&&d(v.specularIntensityMap.channel),transmissionMapUv:N&&d(v.transmissionMap.channel),thicknessMapUv:Z&&d(v.thicknessMap.channel),alphaMapUv:ft&&d(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(tt||Ct),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Pt||ft),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&tt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:yt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:Pt&&v.map.isVideoTexture===!0&&ve.getTransfer(v.map.colorSpace)===Ce,decodeVideoTextureEmissive:Lt&&v.emissiveMap.isVideoTexture===!0&&ve.getTransfer(v.emissiveMap.colorSpace)===Ce,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Le,flipSided:v.side===vi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:te&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&v.extensions.multiDraw===!0||Xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)S.push(C),S.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(p(S,v),g(S,v)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let S=f[v.type],C;if(S){let A=Nn[S];C=a0.clone(A.uniforms)}else C=v.uniforms;return C}function b(v,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new B_(n,S,v,s),c.push(C),h.set(S,C)),C}function y(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function M(v){o.remove(v)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:w}}function V_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function W_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function E0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function A0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,x,p,g){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:g},n[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=m,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=p,_.group=g),t++,_}function l(f,d,m,x,p,g,_){_.reversedDepth===!0&&(p=-p);let b=o(f,d,m,x,p,g);m.transmission>0?i.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(f,d,m,x,p,g){let _=o(f,d,m,x,p,g);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||W_),i.length>1&&i.sort(d||E0),s.length>1&&s.sort(d||E0)}function u(){for(let f=t,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function X_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new A0,n.set(i,[a])):s>=r.length?(a=new A0,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function q_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Ht};break;case"SpotLight":e={position:new D,direction:new D,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function $_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Y_=0;function Q_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function j_(n){let t=new q_,e=$_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new zt,a=new zt;function o(c){let h=0,u=0,f=0,d=0,m=0,x=0,p=0,g=0,_=0,b=0,y=0,M=0,w=0,v=0,S=0,C=0;c.sort(Q_);for(let L=0,k=c.length;L<k;L++){let I=c[L],O=I.color,G=I.intensity,q=I.distance,H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ps?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*G,u+=O.g*G,f+=O.b*G;else if(I.isSunLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let U=I.shadow,Q=e.get(I);Q.shadowIntensity=U.intensity,Q.shadowBias=U.bias,Q.shadowNormalBias=U.normalBias,Q.shadowRadius=U.radius,Q.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[m]=Q,i.sunShadowMap[m]=H;let ct=U.getViewportCount();for(let yt=0;yt<ct;yt++)i.sunShadowMatrix[x+yt]=U.getMatrix(yt),i.sunShadowCascade[x+yt]=U._cascadeData[yt];x+=ct,m++}i.sun[d]=V,d++}else if(I.isDirectionalLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let U=I.shadow,Q=e.get(I);Q.shadowIntensity=U.intensity,Q.shadowBias=U.bias,Q.shadowNormalBias=U.normalBias,Q.shadowRadius=U.radius,Q.shadowMapSize=U.mapSize,i.directionalShadow[p]=Q,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=I.shadow.matrix,M++}i.directional[p]=V,p++}else if(I.isSpotLight){let V=t.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(O).multiplyScalar(G),V.distance=q,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,i.spot[_]=V;let U=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,U.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[_]=U.matrix,I.castShadow){let Q=e.get(I);Q.shadowIntensity=U.intensity,Q.shadowBias=U.bias,Q.shadowNormalBias=U.normalBias,Q.shadowRadius=U.radius,Q.shadowMapSize=U.mapSize,i.spotShadow[_]=Q,i.spotShadowMap[_]=H,v++}_++}else if(I.isRectAreaLight){let V=t.get(I);V.color.copy(O).multiplyScalar(G),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),i.rectArea[b]=V,b++}else if(I.isPointLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let U=I.shadow,Q=e.get(I);Q.shadowIntensity=U.intensity,Q.shadowBias=U.bias,Q.shadowNormalBias=U.normalBias,Q.shadowRadius=U.radius,Q.shadowMapSize=U.mapSize,Q.shadowCameraNear=U.camera.near,Q.shadowCameraFar=U.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=I.shadow.matrix,w++}i.point[g]=V,g++}else if(I.isHemisphereLight){let V=t.get(I);V.skyColor.copy(I.color).multiplyScalar(G),V.groundColor.copy(I.groundColor).multiplyScalar(G),i.hemi[y]=V,y++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.sunLength!==d||A.directionalLength!==p||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==b||A.hemiLength!==y||A.numSunShadows!==m||A.numDirectionalShadows!==M||A.numPointShadows!==w||A.numSpotShadows!==v||A.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=p,i.spot.length=_,i.rectArea.length=b,i.point.length=g,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,A.sunLength=d,A.directionalLength=p,A.pointLength=g,A.spotLength=_,A.rectAreaLength=b,A.hemiLength=y,A.numSunShadows=m,A.numDirectionalShadows=M,A.numPointShadows=w,A.numSpotShadows=v,A.numSpotMaps=S,i.version=Y_++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let y=c[_];if(y.isSunLight){let M=i.sun[u];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(y.isSpotLight){let M=i.spot[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let M=i.hemi[p];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function R0(n){let t=new j_(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Z_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new R0(n),t.set(s,[o])):r>=a.length?(o=new R0(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var J_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K_=`uniform sampler2D shadow_pass;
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
}`,t2=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],e2=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],C0=new zt,qa=new D,Nu=new D;function i2(n,t,e){let i=new cs,s=new Dt,r=new Dt,a=new ce,o=new Dr,l=new fl,c={},h=e.maxTextureSize,u={[Ln]:vi,[vi]:Ln,[Le]:Le},f=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:J_,fragmentShader:K_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Se;m.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new se(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let g=this.type;this.render=function(w,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===wd&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs);let C=n.getRenderTarget(),A=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Gs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let I=g!==this.type;I&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=w.length;O<G;O++){let q=w[O],H=q.shadow;if(H===void 0){Qt("WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let V=H.getFrameExtents();s.multiply(V),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,H.mapSize.y=r.y));let U=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=U,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ur){if(q.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new zi(s.x,s.y,{format:ps,type:gn,minFilter:ci,magFilter:ci,generateMipmaps:!1}),H.map.texture.name=q.name+".shadowMap",H.map.depthTexture=new Wn(s.x,s.y,Ui),H.map.depthTexture.name=q.name+".shadowMapDepth",H.map.depthTexture.format=Rn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=je,H.map.depthTexture.magFilter=je}else q.isPointLight?(H.map=new Ya(s.x),H.map.depthTexture=new Ea(s.x,mn)):(H.map=new zi(s.x,s.y),H.map.depthTexture=new Wn(s.x,s.y,mn)),H.map.depthTexture.name=q.name+".shadowMap",H.map.depthTexture.format=Rn,this.type===Hs?(H.map.depthTexture.compareFunction=U?_u:xu,H.map.depthTexture.minFilter=ci,H.map.depthTexture.magFilter=ci):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=je,H.map.depthTexture.magFilter=je);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();q.isPointLight!==!0&&H.updateMatrices(q,S);let ct=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let yt=0;yt<Q;yt++){let Gt=H.getCamera(yt);if(q.isPointLight){let j=H.camera,z=H.matrix,it=q.distance||j.far;it!==j.far&&(j.far=it,j.updateProjectionMatrix()),qa.setFromMatrixPosition(q.matrixWorld),j.position.copy(qa),Nu.copy(j.position),Nu.add(t2[yt]),j.up.copy(e2[yt]),j.lookAt(Nu),j.updateMatrixWorld(),z.makeTranslation(-qa.x,-qa.y,-qa.z),C0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),H._frustum.setFromProjectionMatrix(C0,j.coordinateSystem,j.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,yt),n.clear();else{yt===0&&(n.setRenderTarget(H.map),n.clear());let j=H.getViewport(yt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),k.viewport(a)}i=H.getFrustum(yt),y(v,S,Gt,q,ct,this.type)}H.isPointLightShadow!==!0&&this.type===Ur&&_(H,S),H.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(C,A,L)};function _(w,v){let S=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new zi(s.x,s.y,{format:ps,type:gn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(v,null,S,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(v,null,S,d,x,null)}function b(w,v,S,C){let A=null,L=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)A=L;else if(A=S.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let k=A.uuid,I=v.uuid,O=c[k];O===void 0&&(O={},c[k]=O);let G=O[I];G===void 0&&(G=A.clone(),O[I]=G,v.addEventListener("dispose",M)),A=G}if(A.visible=v.visible,A.wireframe=v.wireframe,C===Ur?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:u[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let k=n.properties.get(A);k.light=S}return A}function y(w,v,S,C,A,L){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===Ur)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let O=t.update(w),G=w.material;if(Array.isArray(G)){let q=O.groups;for(let H=0,V=q.length;H<V;H++){let U=q[H],Q=G[U.materialIndex];if(Q&&Q.visible){let ct=b(w,Q,C,L);w.onBeforeShadow(n,w,v,S,O,ct,U),n.renderBufferDirect(S,null,O,ct,w,U),w.onAfterShadow(n,w,v,S,O,ct,U)}}}else if(G.visible){let q=b(w,G,C,L);w.onBeforeShadow(n,w,v,S,O,q,null),n.renderBufferDirect(S,null,O,q,w,null),w.onAfterShadow(n,w,v,S,O,q,null)}}let I=w.children;for(let O=0,G=I.length;O<G;O++)y(I[O],v,S,C,A,L)}function M(w){w.target.removeEventListener("dispose",M);for(let S in c){let C=c[S],A=w.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function n2(n,t){function e(){let N=!1,Z=new ce,rt=null,ft=new ce(0,0,0,0);return{setMask:function(bt){rt!==bt&&!N&&(n.colorMask(bt,bt,bt,bt),rt=bt)},setLocked:function(bt){N=bt},setClear:function(bt,Mt,te,at,ae){ae===!0&&(bt*=at,Mt*=at,te*=at),Z.set(bt,Mt,te,at),ft.equals(Z)===!1&&(n.clearColor(bt,Mt,te,at),ft.copy(Z))},reset:function(){N=!1,rt=null,ft.set(-1,0,0,0)}}}function i(){let N=!1,Z=!1,rt=null,ft=null,bt=null;return{setReversed:function(Mt){if(Z!==Mt){let te=t.get("EXT_clip_control");Mt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),Z=Mt;let at=bt;bt=null,this.setClear(at)}},getReversed:function(){return Z},setTest:function(Mt){Mt?ht(n.DEPTH_TEST):Wt(n.DEPTH_TEST)},setMask:function(Mt){rt!==Mt&&!N&&(n.depthMask(Mt),rt=Mt)},setFunc:function(Mt){if(Z&&(Mt=e0[Mt]),ft!==Mt){switch(Mt){case Wo:n.depthFunc(n.NEVER);break;case Xo:n.depthFunc(n.ALWAYS);break;case qo:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case $o:n.depthFunc(n.EQUAL);break;case Yo:n.depthFunc(n.GEQUAL);break;case Qo:n.depthFunc(n.GREATER);break;case jo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=Mt}},setLocked:function(Mt){N=Mt},setClear:function(Mt){bt!==Mt&&(bt=Mt,Z&&(Mt=1-Mt),n.clearDepth(Mt))},reset:function(){N=!1,rt=null,ft=null,bt=null,Z=!1}}}function s(){let N=!1,Z=null,rt=null,ft=null,bt=null,Mt=null,te=null,at=null,ae=null;return{setTest:function(Bt){N||(Bt?ht(n.STENCIL_TEST):Wt(n.STENCIL_TEST))},setMask:function(Bt){Z!==Bt&&!N&&(n.stencilMask(Bt),Z=Bt)},setFunc:function(Bt,wt,oe){(rt!==Bt||ft!==wt||bt!==oe)&&(n.stencilFunc(Bt,wt,oe),rt=Bt,ft=wt,bt=oe)},setOp:function(Bt,wt,oe){(Mt!==Bt||te!==wt||at!==oe)&&(n.stencilOp(Bt,wt,oe),Mt=Bt,te=wt,at=oe)},setLocked:function(Bt){N=Bt},setClear:function(Bt){ae!==Bt&&(n.clearStencil(Bt),ae=Bt)},reset:function(){N=!1,Z=null,rt=null,ft=null,bt=null,Mt=null,te=null,at=null,ae=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],x=null,p=!1,g=null,_=null,b=null,y=null,M=null,w=null,v=null,S=new Ht(0,0,0),C=0,A=!1,L=null,k=null,I=null,O=null,G=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,V=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(U)[1]),H=V>=1):U.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),H=V>=2);let Q=null,ct={},yt=n.getParameter(n.SCISSOR_BOX),Gt=n.getParameter(n.VIEWPORT),j=new ce().fromArray(yt),z=new ce().fromArray(Gt);function it(N,Z,rt,ft){let bt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(N,Mt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<rt;te++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(Z+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return Mt}let vt={};vt[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),vt[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),vt[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(n.DEPTH_TEST),a.setFunc(yr),tt(!1),ut(tu),ht(n.CULL_FACE),qe(Gs);function ht(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Wt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Xe(N,Z){return N===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===Z&&f[n.READ_FRAMEBUFFER]===Z?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Z),f[n.DRAW_FRAMEBUFFER]=Z,f[n.READ_FRAMEBUFFER]=Z,!0):f[N]===Z?!1:(n.bindFramebuffer(N,Z),f[N]=Z,!0)}function Pt(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),f[N]||null}function ye(N,Z){let rt=m,ft=!1;if(N){rt=d.get(Z),rt===void 0&&(rt=[],d.set(Z,rt));let bt=N.textures;if(rt.length!==bt.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,te=bt.length;Mt<te;Mt++)rt[Mt]=n.COLOR_ATTACHMENT0+Mt;rt.length=bt.length,ft=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,ft=!0);ft&&n.drawBuffers(rt)}function Ae(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let ue={[qn]:n.FUNC_ADD,[Sd]:n.FUNC_SUBTRACT,[Td]:n.FUNC_REVERSE_SUBTRACT};ue[Ed]=n.MIN,ue[Ad]=n.MAX;let ii={[Rd]:n.ZERO,[Al]:n.ONE,[Cd]:n.SRC_COLOR,[nu]:n.SRC_ALPHA,[Ud]:n.SRC_ALPHA_SATURATE,[Dd]:n.DST_COLOR,[Pd]:n.DST_ALPHA,[Ld]:n.ONE_MINUS_SRC_COLOR,[Fa]:n.ONE_MINUS_SRC_ALPHA,[Nd]:n.ONE_MINUS_DST_COLOR,[Id]:n.ONE_MINUS_DST_ALPHA,[Fd]:n.CONSTANT_COLOR,[kd]:n.ONE_MINUS_CONSTANT_COLOR,[Od]:n.CONSTANT_ALPHA,[Bd]:n.ONE_MINUS_CONSTANT_ALPHA};function qe(N,Z,rt,ft,bt,Mt,te,at,ae,Bt){if(N===Gs){p===!0&&(Wt(n.BLEND),p=!1);return}if(p===!1&&(ht(n.BLEND),p=!0),N!==El){if(N!==g||Bt!==A){if((_!==qn||M!==qn)&&(n.blendEquation(n.FUNC_ADD),_=qn,M=qn),Bt)switch(N){case Fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xn:n.blendFunc(n.ONE,n.ONE);break;case eu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case iu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Kt("WebGLState: Invalid blending: ",N);break}else switch(N){case Fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case eu:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case iu:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",N);break}b=null,y=null,w=null,v=null,S.set(0,0,0),C=0,g=N,A=Bt}return}bt=bt||Z,Mt=Mt||rt,te=te||ft,(Z!==_||bt!==M)&&(n.blendEquationSeparate(ue[Z],ue[bt]),_=Z,M=bt),(rt!==b||ft!==y||Mt!==w||te!==v)&&(n.blendFuncSeparate(ii[rt],ii[ft],ii[Mt],ii[te]),b=rt,y=ft,w=Mt,v=te),(at.equals(S)===!1||ae!==C)&&(n.blendColor(at.r,at.g,at.b,ae),S.copy(at),C=ae),g=N,A=!1}function P(N,Z){N.side===Le?Wt(n.CULL_FACE):ht(n.CULL_FACE);let rt=N.side===vi;Z&&(rt=!rt),tt(rt),N.blending===Fr&&N.transparent===!1?qe(Gs):qe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ft=N.stencilWrite;o.setTest(ft),ft&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ot(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):Wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(N){L!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),L=N)}function ut(N){N!==bd?(ht(n.CULL_FACE),N!==k&&(N===tu?n.cullFace(n.BACK):N===Md?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Wt(n.CULL_FACE),k=N}function Lt(N){N!==I&&(H&&n.lineWidth(N),I=N)}function Ot(N,Z,rt){N?(ht(n.POLYGON_OFFSET_FILL),(O!==Z||G!==rt)&&(O=Z,G=rt,a.getReversed()&&(Z=-Z,rt=-rt),n.polygonOffset(Z,rt))):Wt(n.POLYGON_OFFSET_FILL)}function me(N){N?ht(n.SCISSOR_TEST):Wt(n.SCISSOR_TEST)}function Ct(N){N===void 0&&(N=n.TEXTURE0+q-1),Q!==N&&(n.activeTexture(N),Q=N)}function F(N,Z,rt){rt===void 0&&(Q===null?rt=n.TEXTURE0+q-1:rt=Q);let ft=ct[rt];ft===void 0&&(ft={type:void 0,texture:void 0},ct[rt]=ft),(ft.type!==N||ft.texture!==Z)&&(Q!==rt&&(n.activeTexture(rt),Q=rt),n.bindTexture(N,Z||vt[N]),ft.type=N,ft.texture=Z)}function be(){let N=ct[Q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function re(){try{n.compressedTexImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function Me(){try{n.compressedTexImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function st(){try{n.texSubImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function He(){try{n.texSubImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function Xt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function Jt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function R(){try{n.texStorage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function T(){try{n.texStorage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function W(){try{n.texImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function nt(){try{n.texImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function et(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function pt(N,Z){u[N]!==Z&&(n.pixelStorei(N,Z),u[N]=Z)}function gt(N){j.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function J(N){z.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),z.copy(N))}function K(N,Z){let rt=c.get(Z);rt===void 0&&(rt=new WeakMap,c.set(Z,rt));let ft=rt.get(N);ft===void 0&&(ft=n.getUniformBlockIndex(Z,N.name),n.uniformBlockBinding(Z,ft,ft),rt.set(N,ft))}function mt(N,Z,rt){let bt=c.get(Z).get(N);l[bt]!==rt&&(n.bindBufferBase(n.UNIFORM_BUFFER,bt,rt),l[bt]=rt)}function It(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,ct={},f={},l={},d=new WeakMap,m=[],x=null,p=!1,g=null,_=null,b=null,y=null,M=null,w=null,v=null,S=new Ht(0,0,0),C=0,A=!1,L=null,k=null,I=null,O=null,G=null,j.set(0,0,n.canvas.width,n.canvas.height),z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:Wt,bindFramebuffer:Xe,getBoundFramebuffer:Pt,drawBuffers:ye,useProgram:Ae,setBlending:qe,setMaterial:P,setFlipSided:tt,setCullFace:ut,setLineWidth:Lt,setPolygonOffset:Ot,setScissorTest:me,activeTexture:Ct,bindTexture:F,unbindTexture:be,compressedTexImage2D:re,compressedTexImage3D:Me,texImage2D:W,texImage3D:nt,pixelStorei:pt,getParameter:et,updateUBOMapping:K,uniformBlockBinding:mt,texStorage2D:R,texStorage3D:T,texSubImage2D:st,texSubImage3D:He,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Jt,scissor:gt,viewport:J,reset:It}}function s2(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,x=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return p?new OffscreenCanvas(R,T):ga("canvas")}function _(R,T,W){let nt=1,et=Jt(R);if((et.width>W||et.height>W)&&(nt=W/Math.max(et.width,et.height)),nt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let pt=Math.floor(nt*et.width),gt=Math.floor(nt*et.height);f===void 0&&(f=g(pt,gt));let J=T?g(pt,gt):f;return J.width=pt,J.height=gt,J.getContext("2d").drawImage(R,0,0,pt,gt),Qt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+pt+"x"+gt+")."),J}else return"data"in R&&Qt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function b(R){return R.type===Ui&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){n.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(R,T,W,nt,et,pt=!1){if(R!==null){if(n[R]!==void 0)return n[R];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let gt;nt&&(gt=t.get("EXT_texture_norm16"),gt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===n.RED&&(W===n.FLOAT&&(J=n.R32F),W===n.HALF_FLOAT&&(J=n.R16F),W===n.UNSIGNED_BYTE&&(J=n.R8),W===n.UNSIGNED_SHORT&&gt&&(J=gt.R16_EXT),W===n.SHORT&&gt&&(J=gt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.R8UI),W===n.UNSIGNED_SHORT&&(J=n.R16UI),W===n.UNSIGNED_INT&&(J=n.R32UI),W===n.BYTE&&(J=n.R8I),W===n.SHORT&&(J=n.R16I),W===n.INT&&(J=n.R32I)),T===n.RG&&(W===n.FLOAT&&(J=n.RG32F),W===n.HALF_FLOAT&&(J=n.RG16F),W===n.UNSIGNED_BYTE&&(J=n.RG8),W===n.UNSIGNED_SHORT&&gt&&(J=gt.RG16_EXT),W===n.SHORT&&gt&&(J=gt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RG8UI),W===n.UNSIGNED_SHORT&&(J=n.RG16UI),W===n.UNSIGNED_INT&&(J=n.RG32UI),W===n.BYTE&&(J=n.RG8I),W===n.SHORT&&(J=n.RG16I),W===n.INT&&(J=n.RG32I)),T===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RGB8UI),W===n.UNSIGNED_SHORT&&(J=n.RGB16UI),W===n.UNSIGNED_INT&&(J=n.RGB32UI),W===n.BYTE&&(J=n.RGB8I),W===n.SHORT&&(J=n.RGB16I),W===n.INT&&(J=n.RGB32I)),T===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),W===n.UNSIGNED_INT&&(J=n.RGBA32UI),W===n.BYTE&&(J=n.RGBA8I),W===n.SHORT&&(J=n.RGBA16I),W===n.INT&&(J=n.RGBA32I)),T===n.RGB&&(W===n.UNSIGNED_SHORT&&gt&&(J=gt.RGB16_EXT),W===n.SHORT&&gt&&(J=gt.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),T===n.RGBA){let K=pt?ma:ve.getTransfer(et);W===n.FLOAT&&(J=n.RGBA32F),W===n.HALF_FLOAT&&(J=n.RGBA16F),W===n.UNSIGNED_BYTE&&(J=K===Ce?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&gt&&(J=gt.RGBA16_EXT),W===n.SHORT&&gt&&(J=gt.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(R,T){let W;return R?T===null||T===mn||T===Vs?W=n.DEPTH24_STENCIL8:T===Ui?W=n.DEPTH32F_STENCIL8:T===kr&&(W=n.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===mn||T===Vs?W=n.DEPTH_COMPONENT24:T===Ui?W=n.DEPTH_COMPONENT32F:T===kr&&(W=n.DEPTH_COMPONENT16),W}function S(R,T){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==je&&R.minFilter!==ci?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function C(R){let T=new WeakRef(R);i.get(R).__ref=T,m.add(T),x.register(R,T,T)}function A(R){let T=i.get(R).__ref;T!==void 0&&(m.delete(T),x.unregister(T))}function L(R){I(R.target)}function k(R){O(R.target)}function I(R){R.removeEventListener("dispose",L),A(R),q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function O(R){R.removeEventListener("dispose",k),A(R),V(R)}function G(){for(let R of m){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):I(T))}m.clear(),u.clear()}function q(R){let T=i.get(R);if(T.__webglInit===void 0)return;let W=R.source,nt=d.get(W);if(nt){let et=nt[T.__cacheKey];et.usedTimes--,et.usedTimes===0&&H(R),Object.keys(nt).length===0&&d.delete(W)}i.remove(R)}function H(R){let T=i.get(R);n.deleteTexture(T.__webglTexture);let W=R.source,nt=d.get(W);delete nt[T.__cacheKey],a.memory.textures--}function V(R){let T=i.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&I(W),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(T.__webglFramebuffer[et]))for(let pt=0;pt<T.__webglFramebuffer[et].length;pt++)n.deleteFramebuffer(T.__webglFramebuffer[et][pt]);else n.deleteFramebuffer(T.__webglFramebuffer[et]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[et])}else{if(Array.isArray(T.__webglFramebuffer))for(let et=0;et<T.__webglFramebuffer.length;et++)n.deleteFramebuffer(T.__webglFramebuffer[et]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let et=0;et<T.__webglColorRenderbuffer.length;et++)T.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[et]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let nt=R.textures;for(let et=0,pt=nt.length;et<pt;et++){let gt=i.get(nt[et]);gt.__webglTexture&&(n.deleteTexture(gt.__webglTexture),a.memory.textures--),i.remove(nt[et])}i.remove(R)}let U=0;function Q(){U=0}function ct(){return U}function yt(R){U=R}function Gt(){let R=U;return R>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,R}function j(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function z(R,T){let W=i.get(R);if(R.isVideoTexture&&He(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let nt=R.image;if(nt===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{qe(W,R,T);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+T)}function it(R,T){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){qe(W,R,T);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+T)}function vt(R,T){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){qe(W,R,T);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+T)}function ht(R,T){let W=i.get(R);if(R.version>0&&W.__version!==R.version){P(W,R,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+T)}let Wt={[Ds]:n.REPEAT,[Zi]:n.CLAMP_TO_EDGE,[Ns]:n.MIRRORED_REPEAT},Xe={[je]:n.NEAREST,[Cl]:n.NEAREST_MIPMAP_NEAREST,[uu]:n.NEAREST_MIPMAP_LINEAR,[ci]:n.LINEAR,[Vd]:n.LINEAR_MIPMAP_NEAREST,[pn]:n.LINEAR_MIPMAP_LINEAR},Pt={[$d]:n.NEVER,[yu]:n.ALWAYS,[Yd]:n.LESS,[xu]:n.LEQUAL,[Qd]:n.EQUAL,[_u]:n.GEQUAL,[jd]:n.GREATER,[Zd]:n.NOTEQUAL};function ye(R,T){let W=T.magFilter,nt=T.minFilter;if(T.type===Ui&&T.format!==Rn&&T.format!==In&&t.has("OES_texture_float_linear")===!1&&((W!==je||nt!==je&&nt!==Cl)&&An("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=je,nt=nt!==je&&nt!==ci&&T.mipmaps.length>0?Cl:je),n.texParameteri(R,n.TEXTURE_WRAP_S,Wt[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Wt[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Wt[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Xe[W]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Xe[nt]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Pt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===je||T.minFilter!==uu&&T.minFilter!==pn||T.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ae(R,T){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",L),C(T));let nt=T.source,et=d.get(nt);et===void 0&&(et={},d.set(nt,et));let pt=j(T);if(pt!==R.__cacheKey){et[pt]===void 0&&(et[pt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),et[pt].usedTimes++;let gt=et[R.__cacheKey];gt!==void 0&&(et[R.__cacheKey].usedTimes--,gt.usedTimes===0&&H(T)),R.__cacheKey=pt,R.__webglTexture=et[pt].texture}return W}function ue(R,T,W){return Math.floor(Math.floor(R/W)/T)}function ii(R,T,W,nt){let pt=R.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,W,nt,T.data);else{pt.sort((It,N)=>It.start-N.start);let gt=0;for(let It=1;It<pt.length;It++){let N=pt[gt],Z=pt[It],rt=N.start+N.count,ft=ue(Z.start,T.width,4),bt=ue(N.start,T.width,4);Z.start<=rt+1&&ft===bt&&ue(Z.start+Z.count-1,T.width,4)===ft?N.count=Math.max(N.count,Z.start+Z.count-N.start):(++gt,pt[gt]=Z)}pt.length=gt+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),K=e.getParameter(n.UNPACK_SKIP_PIXELS),mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let It=0,N=pt.length;It<N;It++){let Z=pt[It],rt=Math.floor(Z.start/4),ft=Math.ceil(Z.count/4),bt=rt%T.width,Mt=Math.floor(rt/T.width),te=ft,at=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(n.TEXTURE_2D,0,bt,Mt,te,at,W,nt,T.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,K),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt)}}function qe(R,T,W){let nt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(nt=n.TEXTURE_3D);let et=Ae(R,T),pt=T.source;e.bindTexture(nt,R.__webglTexture,n.TEXTURE0+W);let gt=i.get(pt);if(pt.version!==gt.__version||et===!0){if(e.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let at=ve.getPrimaries(ve.workingColorSpace),ae=T.colorSpace===Fi?null:ve.getPrimaries(T.colorSpace),Bt=T.colorSpace===Fi||at===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let K=_(T.image,!1,s.maxTextureSize);K=Xt(T,K);let mt=r.convert(T.format,T.colorSpace),It=r.convert(T.type),N=w(T.internalFormat,mt,It,T.normalized,T.colorSpace,T.isVideoTexture);ye(nt,T);let Z,rt=T.mipmaps,ft=T.isVideoTexture!==!0,bt=gt.__version===void 0||et===!0,Mt=pt.dataReady,te=S(T,K);if(T.isDepthTexture)N=v(T.format===In,T.type),bt&&(ft?e.texStorage2D(n.TEXTURE_2D,1,N,K.width,K.height):e.texImage2D(n.TEXTURE_2D,0,N,K.width,K.height,0,mt,It,null));else if(T.isDataTexture)if(rt.length>0){ft&&bt&&e.texStorage2D(n.TEXTURE_2D,te,N,rt[0].width,rt[0].height);for(let at=0,ae=rt.length;at<ae;at++)Z=rt[at],ft?Mt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,Z.width,Z.height,mt,It,Z.data):e.texImage2D(n.TEXTURE_2D,at,N,Z.width,Z.height,0,mt,It,Z.data);T.generateMipmaps=!1}else ft?(bt&&e.texStorage2D(n.TEXTURE_2D,te,N,K.width,K.height),Mt&&ii(T,K,mt,It)):e.texImage2D(n.TEXTURE_2D,0,N,K.width,K.height,0,mt,It,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ft&&bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,te,N,rt[0].width,rt[0].height,K.depth);for(let at=0,ae=rt.length;at<ae;at++)if(Z=rt[at],T.format!==Pi)if(mt!==null)if(ft){if(Mt)if(T.layerUpdates.size>0){let Bt=Au(Z.width,Z.height,T.format,T.type);for(let wt of T.layerUpdates){let oe=Z.data.subarray(wt*Bt/Z.data.BYTES_PER_ELEMENT,(wt+1)*Bt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,wt,Z.width,Z.height,1,mt,oe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,Z.width,Z.height,K.depth,mt,Z.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,N,Z.width,Z.height,K.depth,0,Z.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,Z.width,Z.height,K.depth,mt,It,Z.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,N,Z.width,Z.height,K.depth,0,mt,It,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ft&&bt&&e.texStorage2D(n.TEXTURE_2D,te,N,rt[0].width,rt[0].height);for(let at=0,ae=rt.length;at<ae;at++)Z=rt[at],T.format!==Pi?mt!==null?ft?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,Z.width,Z.height,mt,Z.data):e.compressedTexImage2D(n.TEXTURE_2D,at,N,Z.width,Z.height,0,Z.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Mt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,Z.width,Z.height,mt,It,Z.data):e.texImage2D(n.TEXTURE_2D,at,N,Z.width,Z.height,0,mt,It,Z.data)}else if(T.isDataArrayTexture)if(ft){if(bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,te,N,K.width,K.height,K.depth),Mt)if(T.layerUpdates.size>0){let at=Au(K.width,K.height,T.format,T.type);for(let ae of T.layerUpdates){let Bt=K.data.subarray(ae*at/K.data.BYTES_PER_ELEMENT,(ae+1)*at/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,K.width,K.height,1,mt,It,Bt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,mt,It,K.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,K.width,K.height,K.depth,0,mt,It,K.data);else if(T.isData3DTexture)ft?(bt&&e.texStorage3D(n.TEXTURE_3D,te,N,K.width,K.height,K.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,mt,It,K.data)):e.texImage3D(n.TEXTURE_3D,0,N,K.width,K.height,K.depth,0,mt,It,K.data);else if(T.isFramebufferTexture){if(bt)if(ft)e.texStorage2D(n.TEXTURE_2D,te,N,K.width,K.height);else{let at=K.width,ae=K.height;for(let Bt=0;Bt<te;Bt++)e.texImage2D(n.TEXTURE_2D,Bt,N,at,ae,0,mt,It,null),at>>=1,ae>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let at=n.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==at){at.appendChild(K),u.add(T),at.onpaint=oe=>{let ri=oe.changedElements;for(let rn of u)ri.includes(rn.image)&&(rn.needsUpdate=!0)},at.requestPaint();return}let ae;try{ae=at.getElementImageDefaultSize(K)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;at.requestPaint();return}let Bt=Math.ceil(ae.width),wt=Math.ceil(ae.height);if(Bt===0||wt===0)return;(bt||R.__width!==Bt||R.__height!==wt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Bt,wt,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Bt,R.__height=wt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:Bt,height:wt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ft&&bt){let at=Jt(rt[0]);e.texStorage2D(n.TEXTURE_2D,te,N,at.width,at.height)}for(let at=0,ae=rt.length;at<ae;at++)Z=rt[at],ft?Mt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,mt,It,Z):e.texImage2D(n.TEXTURE_2D,at,N,mt,It,Z);T.generateMipmaps=!1}else if(ft){if(bt){let at=Jt(K);e.texStorage2D(n.TEXTURE_2D,te,N,at.width,at.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,It,K)}else e.texImage2D(n.TEXTURE_2D,0,N,mt,It,K);b(T)&&T.mipmapsAutoUpdate===!0&&y(nt),gt.__version=pt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function P(R,T,W){if(T.image.length!==6)return;let nt=Ae(R,T),et=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+W);let pt=i.get(et);if(et.version!==pt.__version||nt===!0){e.activeTexture(n.TEXTURE0+W);let gt=ve.getPrimaries(ve.workingColorSpace),J=T.colorSpace===Fi?null:ve.getPrimaries(T.colorSpace),K=T.colorSpace===Fi||gt===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let mt=T.isCompressedTexture||T.image[0].isCompressedTexture,It=T.image[0]&&T.image[0].isDataTexture,N=[];for(let wt=0;wt<6;wt++)!mt&&!It?N[wt]=_(T.image[wt],!0,s.maxCubemapSize):N[wt]=It?T.image[wt].image:T.image[wt],N[wt]=Xt(T,N[wt]);let Z=N[0],rt=r.convert(T.format,T.colorSpace),ft=r.convert(T.type),bt=w(T.internalFormat,rt,ft,T.normalized,T.colorSpace),Mt=T.isVideoTexture!==!0,te=pt.__version===void 0||nt===!0,at=et.dataReady,ae=S(T,Z);ye(n.TEXTURE_CUBE_MAP,T);let Bt;if(T.isDepthTexture){if(bt=v(T.format===In,T.type),te)if(Mt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,bt,Z.width,Z.height);else for(let wt=0;wt<6;wt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,bt,Z.width,Z.height,0,rt,ft,null)}else if(mt){Mt&&te&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ae,bt,Z.width,Z.height);for(let wt=0;wt<6;wt++){Bt=N[wt].mipmaps;for(let oe=0;oe<Bt.length;oe++){let ri=Bt[oe];T.format!==Pi?rt!==null?Mt?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe,0,0,ri.width,ri.height,rt,ri.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe,bt,ri.width,ri.height,0,ri.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe,0,0,ri.width,ri.height,rt,ft,ri.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe,bt,ri.width,ri.height,0,rt,ft,ri.data)}}}else{if(Bt=T.mipmaps,Mt&&te){Bt.length>0&&ae++;let wt=Jt(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ae,bt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(It){Mt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,N[wt].width,N[wt].height,rt,ft,N[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,bt,N[wt].width,N[wt].height,0,rt,ft,N[wt].data);for(let oe=0;oe<Bt.length;oe++){let rn=Bt[oe].image[wt].image;Mt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe+1,0,0,rn.width,rn.height,rt,ft,rn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe+1,bt,rn.width,rn.height,0,rt,ft,rn.data)}}else{Mt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,rt,ft,N[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,bt,rt,ft,N[wt]);for(let oe=0;oe<Bt.length;oe++){let ri=Bt[oe];Mt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe+1,0,0,rt,ft,ri.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe+1,bt,rt,ft,ri.image[wt])}}}b(T)&&T.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),pt.__version=et.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function tt(R,T,W,nt,et,pt){let gt=r.convert(W.format,W.colorSpace),J=r.convert(W.type),K=w(W.internalFormat,gt,J,W.normalized,W.colorSpace),mt=i.get(T),It=i.get(W);if(It.__renderTarget=T,!mt.__hasExternalTextures){let N=Math.max(1,T.width>>pt),Z=Math.max(1,T.height>>pt);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,pt,K,N,Z,T.depth,0,gt,J,null):e.texImage2D(et,pt,K,N,Z,0,gt,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),st(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,et,It.__webglTexture,0,Me(T)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,et,It.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(R,T,W){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){let nt=T.depthTexture,et=nt&&nt.isDepthTexture?nt.type:null,pt=v(T.stencilBuffer,et),gt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;st(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(T),pt,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(T),pt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,pt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,R)}else{let nt=T.textures;for(let et=0;et<nt.length;et++){let pt=nt[et],gt=r.convert(pt.format,pt.colorSpace),J=r.convert(pt.type),K=w(pt.internalFormat,gt,J,pt.normalized,pt.colorSpace);st(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(T),K,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(T),K,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,K,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Lt(R,T,W){let nt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(T.depthTexture);et.__renderTarget=T;let pt=nt?T.depthTexture.image[0]:T.depthTexture.image;(!et.__webglTexture||pt.width!==T.width||pt.height!==T.height)&&(pt.width=T.width,pt.height=T.height,T.depthTexture.needsUpdate=!0),nt?ht(T.depthTexture,0):z(T.depthTexture,0);let gt=et.__webglTexture,J=Me(T),K=nt?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,mt=T.depthTexture.format===In?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Rn)st(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,K,gt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,mt,K,gt,0);else if(T.depthTexture.format===In)st(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,K,gt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,mt,K,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ot(R){let T=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let nt=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),nt){let et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,nt.removeEventListener("dispose",et)};nt.addEventListener("dispose",et),T.__depthDisposeCallback=et}T.__boundDepthTexture=nt}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let nt=0;nt<6;nt++)Lt(T.__webglFramebuffer[nt],R,nt);else R.texture.mipmaps.length>0?Lt(T.__webglFramebuffer[0],R,0):Lt(T.__webglFramebuffer,R,0);else if(W){T.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[nt]),T.__webglDepthbuffer[nt]===void 0)T.__webglDepthbuffer[nt]=n.createRenderbuffer(),ut(T.__webglDepthbuffer[nt],R,!1);else{let et=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,pt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ut(T.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function me(R,T,W){let nt=i.get(R);T!==void 0&&tt(nt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Ot(R)}function Ct(R){let T=R.texture,W=i.get(R),nt=i.get(T);R.addEventListener("dispose",k),C(R);let et=R.textures,pt=R.isWebGLCubeRenderTarget===!0,gt=et.length>1;if(gt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=T.version,a.memory.textures++),pt){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let K=0;K<T.mipmaps.length;K++)W.__webglFramebuffer[J][K]=n.createFramebuffer()}else W.__webglFramebuffer[J]=n.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)W.__webglFramebuffer[J]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(gt)for(let J=0,K=et.length;J<K;J++){let mt=i.get(et[J]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&st(R)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<et.length;J++){let K=et[J];W.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[J]);let mt=r.convert(K.format,K.colorSpace),It=r.convert(K.type),N=w(K.internalFormat,mt,It,K.normalized,K.colorSpace,R.isXRRenderTarget===!0),Z=Me(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,N,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,W.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),ut(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),ye(n.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)tt(W.__webglFramebuffer[J][K],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else tt(W.__webglFramebuffer[J],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(T)?y(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let J=0,K=et.length;J<K;J++){let mt=et[J],It=i.get(mt),N=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,It.__webglTexture),ye(N,mt),tt(W.__webglFramebuffer,R,mt,n.COLOR_ATTACHMENT0+J,N,0),b(mt)&&y(N)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,nt.__webglTexture),ye(J,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)tt(W.__webglFramebuffer[K],R,T,n.COLOR_ATTACHMENT0,J,K);else tt(W.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,J,0);b(T)?y(J):T.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Ot(R)}function F(R){let T=R.textures;for(let W=0,nt=T.length;W<nt;W++){let et=T[W];if(b(et)&&et.mipmapsAutoUpdate===!0){let pt=M(R),gt=i.get(et).__webglTexture;e.bindTexture(pt,gt),y(pt),e.unbindTexture()}}}let be=[];function re(R){if(R.samples>0){if(st(R)===!1){let T=R.textures,W=R.width,nt=R.height,et=n.COLOR_BUFFER_BIT,pt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(R),J=T.length>1;if(J)for(let mt=0;mt<T.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let mt=0;mt<T.length;mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[mt]);let It=i.get(T[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,It,0)}n.blitFramebuffer(0,0,W,nt,0,0,W,nt,et,n.NEAREST),l===!0&&(be.length=0,be.push(n.COLOR_ATTACHMENT0+mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&be.push(pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let mt=0;mt<T.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,gt.__webglColorRenderbuffer[mt]);let It=i.get(T[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,It,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Me(R){return Math.min(s.maxSamples,R.samples)}function st(R){let T=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function He(R){let T=a.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Xt(R,T){let W=R.colorSpace,nt=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Us&&W!==Fi&&(ve.getTransfer(W)===Ce?(nt!==Pi||et!==Ti)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",W)),T}function Jt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=Q,this.getTextureUnits=ct,this.setTextureUnits=yt,this.setTexture2D=z,this.setTexture2DArray=it,this.setTexture3D=vt,this.setTextureCube=ht,this.rebindTextures=me,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=st,this.dispose=G}function r2(n,t){function e(i,s=Fi){let r,a=ve.getTransfer(s);if(i===Ti)return n.UNSIGNED_BYTE;if(i===Pl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Il)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===fu)return n.BYTE;if(i===du)return n.SHORT;if(i===kr)return n.UNSIGNED_SHORT;if(i===Ll)return n.INT;if(i===mn)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===gn)return n.HALF_FLOAT;if(i===gu)return n.ALPHA;if(i===vu)return n.RGB;if(i===Pi)return n.RGBA;if(i===Rn)return n.DEPTH_COMPONENT;if(i===In)return n.DEPTH_STENCIL;if(i===Dl)return n.RED;if(i===Nl)return n.RED_INTEGER;if(i===ps)return n.RG;if(i===Ul)return n.RG_INTEGER;if(i===Fl)return n.RGBA_INTEGER;if(i===za||i===Ha||i===Ga||i===Va)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kl||i===Ol||i===Bl||i===zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hl||i===Gl||i===Vl||i===Wl||i===Xl||i===Wa||i===ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hl||i===Gl)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wl)return r.COMPRESSED_R11_EAC;if(i===Xl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Wa)return r.COMPRESSED_RG11_EAC;if(i===ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$l||i===Yl||i===Ql||i===jl||i===Zl||i===Jl||i===Kl||i===tc||i===ec||i===ic||i===nc||i===sc||i===rc||i===ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$l)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ql)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ec)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ic)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ac)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oc||i===lc||i===cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===oc)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hc||i===uc||i===Xa||i===fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var a2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o2=`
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

}`,Gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new tn({vertexShader:a2,fragmentShader:o2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vu=class extends Cn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new Gu,g={},_=e.getContextAttributes(),b=null,y=null,M=[],w=[],v=new Dt,S=null,C=null,A=new mi;A.viewport=new ce;let L=new mi;L.viewport=new ce;let k=[A,L],I=new Sl,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let z=M[j];return z===void 0&&(z=new Sr,M[j]=z),z.getTargetRaySpace()},this.getControllerGrip=function(j){let z=M[j];return z===void 0&&(z=new Sr,M[j]=z),z.getGripSpace()},this.getHand=function(j){let z=M[j];return z===void 0&&(z=new Sr,M[j]=z),z.getHandSpace()};function q(j){let z=w.indexOf(j.inputSource);if(z===-1)return;let it=M[z];it!==void 0&&(it.update(j.inputSource,j.frame,c||a),it.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",V);for(let j=0;j<M.length;j++){let z=w[j];z!==null&&(w[j]=null,M[j].disconnect(z))}O=null,G=null,p.reset();for(let j in g)delete g[j];if(t.setRenderTarget(b),d=null,f=null,u=null,s=null,y=null,Gt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),C!==null){let j=C.camera;j.fov=C.fov,j.zoom=C.zoom,j.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",H),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,vt=null,ht=null;_.depth&&(ht=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=_.stencil?In:Rn,vt=_.stencil?Vs:mn);let Wt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new zi(f.textureWidth,f.textureHeight,{format:Pi,type:Ti,depthTexture:new Wn(f.textureWidth,f.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let it={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new zi(d.framebufferWidth,d.framebufferHeight,{format:Pi,type:Ti,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(j){for(let z=0;z<j.removed.length;z++){let it=j.removed[z],vt=w.indexOf(it);vt>=0&&(w[vt]=null,M[vt].disconnect(it))}for(let z=0;z<j.added.length;z++){let it=j.added[z],vt=w.indexOf(it);if(vt===-1){for(let Wt=0;Wt<M.length;Wt++)if(Wt>=w.length){w.push(it),vt=Wt;break}else if(w[Wt]===null){w[Wt]=it,vt=Wt;break}if(vt===-1)break}let ht=M[vt];ht&&ht.connect(it)}}function U(j,z){z===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(z.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let z=j.near,it=j.far;p.texture!==null&&(p.depthNear>0&&(z=p.depthNear),p.depthFar>0&&(it=p.depthFar)),I.near=L.near=A.near=z,I.far=L.far=A.far=it,(O!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,G=I.far),I.layers.mask=j.layers.mask|6,A.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let vt=j.parent,ht=I.cameras;U(I,vt);for(let Wt=0;Wt<ht.length;Wt++)U(ht[Wt],vt);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&j.isPerspectiveCamera&&(C={camera:j,fov:j.fov,zoom:j.zoom}),Q(j,I,vt)};function Q(j,z,it){it===null?j.matrix.copy(z.matrixWorld):(j.matrix.copy(it.matrixWorld),j.matrix.invert(),j.matrix.multiply(z.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(z.projectionMatrix),j.projectionMatrixInverse.copy(z.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Jo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(j){return g[j]};let ct=null;function yt(j,z){if(h=z.getViewerPose(c||a),m=z,h!==null){let it=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let vt=!1;it.length!==I.cameras.length&&(I.cameras.length=0,vt=!0);for(let Pt=0;Pt<it.length;Pt++){let ye=it[Pt],Ae=null;if(d!==null)Ae=d.getViewport(ye);else{let ii=u.getViewSubImage(f,ye);Ae=ii.viewport,Pt===0&&(t.setRenderTargetTextures(y,ii.colorTexture,ii.depthStencilTexture),t.setRenderTarget(y))}let ue=k[Pt];ue===void 0&&(ue=new mi,ue.layers.enable(Pt),ue.viewport=new ce,k[Pt]=ue),ue.matrix.fromArray(ye.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(ye.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),Pt===0&&(I.matrix.copy(ue.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),vt===!0&&I.cameras.push(ue)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Pt=u.getDepthInformation(it[0]);Pt&&Pt.isValid&&Pt.texture&&p.init(Pt,s.renderState)}if(ht&&ht.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Pt=0;Pt<it.length;Pt++){let ye=it[Pt].camera;if(ye){let Ae=g[ye];Ae||(Ae=new Aa,g[ye]=Ae);let ue=u.getCameraImage(ye);Ae.sourceTexture=ue}}}}for(let it=0;it<M.length;it++){let vt=w[it],ht=M[it];vt!==null&&ht!==void 0&&ht.update(vt,z,c||a)}ct&&ct(j,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),m=null}let Gt=new L0;Gt.setAnimationLoop(yt),this.setAnimationLoop=function(j){ct=j},this.dispose=function(){}}},l2=new zt,z0=new ie;z0.set(-1,0,0,0,1,0,0,0,1);function c2(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Su(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,_,b):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===vi&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===vi&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),b=_.envMap,y=_.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(l2.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(z0),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=b*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vi&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function h2(n,t,e,i){let s={},r={};function a(_,b){let y=b.program;i.uniformBlockBinding(_,y,s[_.id])}function o(_,b){let y=s[_.id];y===void 0&&(m(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",p));let M=b.program;i.updateUBOMapping(_,M);let w=t.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let b=n.createBuffer(),y=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,y,M),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(_){let b=s[_.id],y=_.uniforms,M=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,v=y.length;w<v;w++){let S=y[w];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)h(S[C],w,C,M);else h(S,w,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,b,y,M){if(f(_,b,y,M)===!0){let w=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let C=0;C<v.length;C++){let A=v[C],L=x(A,!0);u(A,_.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,_.__data)}}function u(_,b,y){typeof _=="number"||typeof _=="boolean"?b[y]=_:_.isMatrix3?(b[y]=_.elements[0],b[y+1]=_.elements[1],b[y+2]=_.elements[2],b[y+3]=0,b[y+4]=_.elements[3],b[y+5]=_.elements[4],b[y+6]=_.elements[5],b[y+7]=0,b[y+8]=_.elements[6],b[y+9]=_.elements[7],b[y+10]=_.elements[8],b[y+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-y),y):_.toArray(b,y)}function f(_,b,y,M){let w=_.value,v=b+"_"+y;if(Array.isArray(w)){M[v]===void 0&&(M[v]=[]);let S=M[v],C=!1;for(let A=0;A<w.length;A++)d(w[A],S,A)===!0&&(C=!0);return C}return d(w,M,v)}function d(_,b,y){if(b[y]===void 0)return typeof _=="number"||typeof _=="boolean"?b[y]=_:ArrayBuffer.isView(_)?b[y]=_.slice():b[y]=_.clone(),!0;{let M=b[y];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return b[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function m(_){let b=_.uniforms,y=0,M=16;for(let v=0,S=b.length;v<S;v++){let C=Array.isArray(b[v])?b[v]:[b[v]];for(let A=0,L=C.length;A<L;A++){let k=C[A],I=Array.isArray(k.value)?k.value:[k.value],O=Array.isArray(b[v])||Array.isArray(k.value),G=y;for(let H=0,V=I.length;H<V;H++){let U=I[H],Q=x(U,O),ct=y%M,yt=ct%Q.boundary,Gt=ct+yt;y+=yt,Gt!==0&&M-Gt<Q.storage&&(y+=M-Gt),H===0&&(G=y),y+=Q.storage}let q=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new q((y-G)/Float32Array.BYTES_PER_ELEMENT),k.__offset=G}}let w=y%M;return w>0&&(y+=M-w),_.__size=y,_.__cache={},this}function x(_,b){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){let b=_.target;b.removeEventListener("dispose",p),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var u2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Dn=null;function f2(){return Dn===null&&(Dn=new ls(u2,16,16,ps,gn),Dn.name="DFG_LUT",Dn.minFilter=ci,Dn.magFilter=ci,Dn.wrapS=Zi,Dn.wrapT=Zi,Dn.generateMipmaps=!1,Dn.needsUpdate=!0),Dn}var bc=class{constructor(t={}){let{canvas:e=Jd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Ti}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=d,p=new Set([Fl,Ul,Nl]),g=new Set([Ti,mn,kr,Vs,Pl,Il]),_=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,w=null,v=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,k=null,I=null,O=null,G=null;this._outputColorSpace=Ve;let q=0,H=0,V=null,U=-1,Q=null,ct=new ce,yt=new ce,Gt=null,j=new Ht(0),z=0,it=e.width,vt=e.height,ht=1,Wt=null,Xe=null,Pt=new ce(0,0,it,vt),ye=new ce(0,0,it,vt),Ae=!1,ue=new cs,ii=new nl,qe=!1,P=!1,tt=new zt,ut=new D,Lt=new ce,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function Ct(){return V===null?ht:1}let F=i;function be(E,B){return e.getContext(E,B)}let re,Me,st,He,Xt,Jt,R,T,W,nt,et,pt,gt,J,K,mt,It,N,Z,rt,ft,bt,Mt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),F===null){let B="webgl2";if(F=be(B,E),F===null)throw be(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(E){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Kt("WebGLRenderer: "+E.message),E}function te(){re=new wx(F),re.init(),ft=new r2(F,re),Me=new fx(F,re,t,ft),st=new n2(F,re),Me.reversedDepthBuffer&&f&&st.buffers.depth.setReversed(!0),I=F.createFramebuffer(),O=F.createFramebuffer(),G=F.createFramebuffer(),He=new Ex(F),Xt=new V_,Jt=new s2(F,re,st,Xt,Me,ft,He),R=new Mx(A),T=new Tg(F),bt=new hx(F,T),W=new Sx(F,T,He,bt),nt=new Rx(F,W,T,bt,He),N=new Ax(F,Me,Jt),K=new dx(Xt),et=new G_(A,R,re,Me,bt,K),pt=new c2(A,Xt),gt=new X_,J=new Z_(re),It=new cx(A,R,st,nt,m,l),mt=new i2(A,nt,Me),Mt=new h2(F,He,Me,st),Z=new ux(F,re,He),rt=new Tx(F,re,He),He.programs=et.programs,A.capabilities=Me,A.extensions=re,A.properties=Xt,A.renderLists=gt,A.shadowMap=mt,A.state=st,A.info=He}x!==Ti&&(C=new Lx(x,e.width,e.height,o,s,r));let at=new Vu(A,F);this.xr=at,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(E){E===void 0||E===ht||(ht=E,this.setSize(it,vt,!1))},this.getSize=function(E){return E.set(it,vt)},this.setSize=function(E,B,Y=!0){if(at.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}it=E,vt=B,e.width=Math.floor(E*ht),e.height=Math.floor(B*ht),Y===!0&&(e.style.width=E+"px",e.style.height=B+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(it*ht,vt*ht).floor()},this.setDrawingBufferSize=function(E,B,Y){it=E,vt=B,ht=Y,e.width=Math.floor(E*Y),e.height=Math.floor(B*Y),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(x===Ti){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ct)},this.getViewport=function(E){return E.copy(Pt)},this.setViewport=function(E,B,Y,X){E.isVector4?Pt.set(E.x,E.y,E.z,E.w):Pt.set(E,B,Y,X),st.viewport(ct.copy(Pt).multiplyScalar(Ct()).round())},this.getScissor=function(E){return E.copy(ye)},this.setScissor=function(E,B,Y,X){E.isVector4?ye.set(E.x,E.y,E.z,E.w):ye.set(E,B,Y,X),st.scissor(yt.copy(ye).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(E){st.setScissorTest(Ae=E)},this.setOpaqueSort=function(E){Wt=E},this.setTransparentSort=function(E){Xe=E},this.getClearColor=function(E){return E.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,Y=!0){let X=0;if(E){let $=!1;if(V!==null){let xt=V.texture.format;$=p.has(xt)}if($){let xt=V.texture.type,Nt=g.has(xt),_t=It.getClearColor(),Et=It.getClearAlpha(),qt=_t.r,ee=_t.g,ge=_t.b;Nt?(_[0]=qt,_[1]=ee,_[2]=ge,_[3]=Et,F.clearBufferuiv(F.COLOR,0,_)):(b[0]=qt,b[1]=ee,b[2]=ge,b[3]=Et,F.clearBufferiv(F.COLOR,0,b))}else X|=F.COLOR_BUFFER_BIT}B&&(X|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),k=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),C!==null&&C.dispose(),It.dispose(),gt.dispose(),J.dispose(),Jt.dispose(),Xt.dispose(),R.dispose(),nt.dispose(),W.dispose(),bt.dispose(),Mt.dispose(),et.dispose(),at.dispose(),at.removeEventListener("sessionstart",Ef),at.removeEventListener("sessionend",Af),Ts.stop()};function ae(E){E.preventDefault(),va("WebGLRenderer: Context Lost."),L=!0}function Bt(){va("WebGLRenderer: Context Restored."),L=!1;let E=He.autoReset,B=mt.enabled,Y=mt.autoUpdate,X=mt.needsUpdate,$=mt.type;te(),He.autoReset=E,mt.enabled=B,mt.autoUpdate=Y,mt.needsUpdate=X,mt.type=$}function wt(E){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function oe(E){let B=E.target;B.removeEventListener("dispose",oe),ri(B)}function ri(E){rn(E),Xt.remove(E)}function rn(E){let B=Xt.get(E).programs;B!==void 0&&(B.forEach(function(Y){et.releaseProgram(Y)}),(E.isShaderMaterial||E.isNodeMaterial)&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,Y,X,$,xt){B===null&&(B=Ot);let Nt=$.isMesh&&$.matrixWorld.determinantAffine()<0,_t=wm(E,B,Y,X,$);st.setMaterial(X,Nt);let Et=Y.index,qt=1;if(X.wireframe===!0){if(Et=W.getWireframeAttribute(Y),Et===void 0)return;qt=2}let ee=Y.drawRange,ge=Y.attributes.position,kt=ee.start*qt,fe=(ee.start+ee.count)*qt;xt!==null&&(kt=Math.max(kt,xt.start*qt),fe=Math.min(fe,(xt.start+xt.count)*qt)),Et!==null?(kt=Math.max(kt,0),fe=Math.min(fe,Et.count)):ge!=null&&(kt=Math.max(kt,0),fe=Math.min(fe,ge.count));let Je=fe-kt;if(Je<0||Je===1/0)return;bt.setup($,X,_t,Y,Et);let Ge,Be=Z;if(Et!==null&&(Ge=T.get(Et),Be=rt,Be.setIndex(Ge)),$.isMesh)X.wireframe===!0?(st.setLineWidth(X.wireframeLinewidth*Ct()),Be.setMode(F.LINES)):Be.setMode(F.TRIANGLES);else if($.isLine){let _i=X.linewidth;_i===void 0&&(_i=1),st.setLineWidth(_i*Ct()),$.isLineSegments?Be.setMode(F.LINES):$.isLineLoop?Be.setMode(F.LINE_LOOP):Be.setMode(F.LINE_STRIP)}else $.isPoints?Be.setMode(F.POINTS):$.isSprite&&Be.setMode(F.TRIANGLES);if($.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Be.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let _i=$._multiDrawStarts,Ut=$._multiDrawCounts,Ri=$._multiDrawCount,Te=Et?T.get(Et).bytesPerElement:1,Es=Xt.get(X).currentProgram.getUniforms();for(let yi=0;yi<Ri;yi++)Es.setValue(F,"_gl_DrawID",yi),Be.render(_i[yi]/Te,Ut[yi])}else if($.isInstancedMesh)Be.renderInstances(kt,Je,$.count);else if(Y.isInstancedBufferGeometry){let _i=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ut=Math.min(Y.instanceCount,_i);Be.renderInstances(kt,Je,Ut)}else Be.render(kt,Je)};function Tf(E,B,Y,X){k!==null&&E.isNodeMaterial&&k.setObject(X,E),qe===!0&&K.setState(E,Y,!1),E.transparent===!0&&E.side===Le&&E.forceSinglePass===!1?(E.side=vi,E.needsUpdate=!0,ta(E,B,X),E.side=Ln,E.needsUpdate=!0,ta(E,B,X),E.side=Le):ta(E,B,X)}this.compile=function(E,B,Y=null){Y===null&&(Y=E),k!==null&&k.renderStart(E,B,Y),w=J.get(Y),w.init(B),S.push(w),Y.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),E!==Y&&E.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),k!==null&&k.updateLights(w.state.lightsArray),P=this.localClippingEnabled,qe=K.init(this.clippingPlanes,P),qe===!0&&K.setGlobalState(this.clippingPlanes,B),k!==null&&mt.render(w.state.shadowsArray,Y,B);let X=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let xt=$.material;if(xt)if(Array.isArray(xt))for(let Nt=0;Nt<xt.length;Nt++){let _t=xt[Nt];Tf(_t,Y,B,$),X.add(_t)}else Tf(xt,Y,B,$),X.add(xt)}),w=S.pop(),k!==null&&k.renderEnd(),X},this.compileAsync=function(E,B,Y=null){let X=this.compile(E,B,Y);return new Promise($=>{function xt(){if(X.forEach(function(Nt){let Et=Xt.get(Nt).currentProgram;(Et===void 0||Et.isReady())&&X.delete(Nt)}),X.size===0){$(E);return}setTimeout(xt,10)}re.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let ph=null;function bm(E){ph&&ph(E)}function Ef(){Ts.stop()}function Af(){Ts.start()}let Ts=new L0;Ts.setAnimationLoop(bm),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(E){ph=E,at.setAnimationLoop(E),E===null?Ts.stop():Ts.start()},at.addEventListener("sessionstart",Ef),at.addEventListener("sessionend",Af),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(E,B);let Y=at.enabled===!0&&at.isPresenting===!0,X=C!==null&&(V===null||Y)&&C.begin(A,V);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(B),B=at.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,B,V),w=J.get(E,S.length),w.init(B),w.state.textureUnits=Jt.getTextureUnits(),S.push(w),tt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ii.setFromArrayCamera(B):ue.setFromProjectionMatrix(tt,Ji,B.reversedDepth),P=this.localClippingEnabled,qe=K.init(this.clippingPlanes,P),M=gt.get(E,v.length),M.init(),v.push(M),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Nt=A.xr.getDepthSensingMesh();Nt!==null&&mh(Nt,B,-1/0,A.sortObjects)}mh(E,B,0,A.sortObjects),M.finish(),k!==null&&k.updateLights(w.state.lightsArray),A.sortObjects===!0&&M.sort(Wt,Xe),me=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,me&&It.addToRenderList(M,E),this.info.autoReset===!0&&this.info.reset(),qe===!0&&K.beginShadows();let $=w.state.shadowsArray;if(mt.render($,E,B),qe===!0&&K.endShadows(),(X&&C.hasRenderPass())===!1){let Nt=M.opaque,_t=M.transmissive;if(w.setupLights(),B.isArrayCamera){let Et=B.cameras;if(_t.length>0)for(let qt=0,ee=Et.length;qt<ee;qt++){let ge=Et[qt];Cf(Nt,_t,E,ge)}me&&It.render(E);for(let qt=0,ee=Et.length;qt<ee;qt++){let ge=Et[qt];Rf(M,E,ge,ge.viewport)}}else _t.length>0&&Cf(Nt,_t,E,B),me&&It.render(E),Rf(M,E,B)}V!==null&&H===0&&(Jt.updateMultisampleRenderTarget(V),Jt.updateRenderTargetMipmap(V)),X&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,B),bt.resetDefaultState(),U=-1,Q=null,S.pop(),S.length>0?(w=S[S.length-1],Jt.setTextureUnits(w.state.textureUnits),qe===!0&&K.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?M=v[v.length-1]:M=null,k!==null&&k.renderEnd()};function mh(E,B,Y,X){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Nt=B.isArrayCamera?ii:ue;if(!E.frustumCulled||E.intersectsFrustum(Nt)){X&&Lt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(tt);let _t=nt.update(E),Et=E.material;Et.visible&&M.push(E,_t,Et,Y,Lt.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let Nt=B.isArrayCamera?ii:ue;if(!E.frustumCulled||E.intersectsFrustum(Nt)){let _t=nt.update(E),Et=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Lt.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Lt.copy(_t.boundingSphere.center)),Lt.applyMatrix4(E.matrixWorld).applyMatrix4(tt)),Array.isArray(Et)){let qt=_t.groups;for(let ee=0,ge=qt.length;ee<ge;ee++){let kt=qt[ee],fe=Et[kt.materialIndex];fe&&fe.visible&&M.push(E,_t,fe,Y,Lt.z,kt,B)}}else Et.visible&&M.push(E,_t,Et,Y,Lt.z,null,B)}}}let xt=E.children;for(let Nt=0,_t=xt.length;Nt<_t;Nt++)mh(xt[Nt],B,Y,X)}function Rf(E,B,Y,X){let{opaque:$,transmissive:xt,transparent:Nt}=E;w.setupLightsView(Y),qe===!0&&K.setGlobalState(A.clippingPlanes,Y),X&&st.viewport(ct.copy(X)),$.length>0&&co($,B,Y),xt.length>0&&co(xt,B,Y),Nt.length>0&&co(Nt,B,Y),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function Cf(E,B,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let kt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new zi(1,1,{generateMipmaps:!0,type:kt?gn:Ti,minFilter:pn,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let xt=w.state.transmissionRenderTarget[X.id],Nt=X.viewport||ct;xt.setSize(Nt.z*A.transmissionResolutionScale,Nt.w*A.transmissionResolutionScale);let _t=A.getRenderTarget(),Et=A.getActiveCubeFace(),qt=A.getActiveMipmapLevel();A.setRenderTarget(xt),A.getClearColor(j),z=A.getClearAlpha(),z<1&&A.setClearColor(16777215,.5),A.clear(),me&&It.render(Y);let ee=A.toneMapping;A.toneMapping=Pn;let ge=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),qe===!0&&K.setGlobalState(A.clippingPlanes,X),co(E,Y,X),Jt.updateMultisampleRenderTarget(xt),Jt.updateRenderTargetMipmap(xt),re.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let fe=0,Je=B.length;fe<Je;fe++){let Ge=B[fe],{object:Be,geometry:_i,material:Ut,group:Ri}=Ge;if(Ut.side===Le&&Be.layers.test(X.layers)){let Te=Ut.side;Ut.side=vi,Ut.needsUpdate=!0,Lf(Be,Y,X,_i,Ut,Ri),Ut.side=Te,Ut.needsUpdate=!0,kt=!0}}kt===!0&&(Jt.updateMultisampleRenderTarget(xt),Jt.updateRenderTargetMipmap(xt))}A.setRenderTarget(_t,Et,qt),A.setClearColor(j,z),ge!==void 0&&(X.viewport=ge),A.toneMapping=ee}function co(E,B,Y){let X=B.isScene===!0?B.overrideMaterial:null;for(let $=0,xt=E.length;$<xt;$++){let Nt=E[$],{object:_t,geometry:Et,group:qt}=Nt,ee=Nt.material;ee.allowOverride===!0&&X!==null&&(ee=X),_t.layers.test(Y.layers)&&Lf(_t,B,Y,Et,ee,qt)}}function Lf(E,B,Y,X,$,xt){k!==null&&$.isNodeMaterial&&k.setObject(E,$),E.onBeforeRender(A,B,Y,X,$,xt),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(A,B,Y,X,E,xt),$.transparent===!0&&$.side===Le&&$.forceSinglePass===!1?($.side=vi,$.needsUpdate=!0,A.renderBufferDirect(Y,B,X,$,E,xt),$.side=Ln,$.needsUpdate=!0,A.renderBufferDirect(Y,B,X,$,E,xt),$.side=Le):A.renderBufferDirect(Y,B,X,$,E,xt),E.onAfterRender(A,B,Y,X,$,xt)}function Pf(E){let B=0;for(let Y of E)Y.texture!==null&&B++;return B}function ta(E,B,Y){B.isScene!==!0&&(B=Ot);let X=Xt.get(E),$=w.state.lights,xt=w.state.shadowsArray,Nt=$.state.version,_t=et.getParameters(E,$.state,xt,B,Y,w.state.lightProbeGridArray),Et=et.getProgramCacheKey(_t),qt=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let ee=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=R.get(E.envMap||X.environment,ee),X.envMapRotation=X.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,qt===void 0&&(E.addEventListener("dispose",oe),qt=new Map,X.programs=qt,X.programVariants=new Map);let ge=qt.get(Et);if(ge!==void 0){if(X.currentProgram===ge&&X.lightsStateVersion===Nt)return Df(E,_t),ge}else _t.uniforms=et.getUniforms(E),k!==null&&E.isNodeMaterial&&k.build(E,Y,_t),E.onBeforeCompile(_t,A),ge=et.acquireProgram(_t,Et),qt.set(Et,ge),X.uniforms=_t.uniforms;let kt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(kt.clippingPlanes=K.uniform),Df(E,_t),X.needsLights=Tm(E),X.lightsStateVersion=Nt,X.needsLights&&(kt.ambientLightColor.value=$.state.ambient,kt.sunLights.value=$.state.sun,kt.sunLightShadows.value=$.state.sunShadow,kt.directionalLights.value=$.state.directional,kt.directionalLightShadows.value=$.state.directionalShadow,kt.spotLights.value=$.state.spot,kt.spotLightShadows.value=$.state.spotShadow,kt.rectAreaLights.value=$.state.rectArea,kt.ltc_1.value=$.state.rectAreaLTC1,kt.ltc_2.value=$.state.rectAreaLTC2,kt.pointLights.value=$.state.point,kt.pointLightShadows.value=$.state.pointShadow,kt.hemisphereLights.value=$.state.hemi,kt.sunShadowMatrix.value=$.state.sunShadowMatrix,kt.sunShadowCascade.value=$.state.sunShadowCascade,kt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,kt.spotLightMatrix.value=$.state.spotLightMatrix,kt.spotLightMap.value=$.state.spotLightMap,kt.pointShadowMatrix.value=$.state.pointShadowMatrix),X.numLightProbeGrids=Pf(w.state.lightProbeGridArray),X.currentProgram=ge,X.uniformsList=null,ge}function Mm(E,B,Y,X,$){let xt=Xt.get(E),Nt=xt.currentProgram.id+","+X+","+$,_t=xt.programVariants.get(Nt);return _t===void 0?(_t=ta(E,B,Y),xt.programVariants.set(Nt,_t)):(xt.currentProgram=_t,xt.uniformsList=null,xt.outputColorSpace=X,xt.toneMapping=$),_t}function If(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Or.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Df(E,B){let Y=Xt.get(E);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function wm(E,B,Y,X,$){B.isScene!==!0&&(B=Ot),Jt.resetTextureUnits();let xt=B.fog,Nt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,_t=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ve.workingColorSpace,Et=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,qt=R.get(X.envMap||Nt,Et),ee=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ge=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),kt=!!Y.morphAttributes.position,fe=!!Y.morphAttributes.normal,Je=!!Y.morphAttributes.color,Ge=Pn;X.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ge=A.toneMapping);let Be=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,_i=Be!==void 0?Be.length:0,Ut=Xt.get(X),Ri=w.state.lights;if(qe===!0&&(P===!0||E!==Q)){let $e=E===Q&&X.id===U;K.setState(X,E,$e)}let Te=!1,Es=!1;X.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==Ri.state.version||$.isBatchedMesh&&Ut.batching===!1||!$.isBatchedMesh&&Ut.batching===!0||$.isBatchedMesh&&Ut.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ut.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ut.instancing===!1||!$.isInstancedMesh&&Ut.instancing===!0||$.isSkinnedMesh&&Ut.skinning===!1||!$.isSkinnedMesh&&Ut.skinning===!0||$.isInstancedMesh&&Ut.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ut.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ut.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ut.instancingMorph===!1&&$.morphTexture!==null||Ut.envMap!==qt||X.fog===!0&&Ut.fog!==xt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==K.numPlanes||Ut.numIntersection!==K.numIntersection)||Ut.vertexAlphas!==ee||Ut.vertexTangents!==ge||Ut.morphTargets!==kt||Ut.morphNormals!==fe||Ut.morphColors!==Je||Ut.morphTargetsCount!==_i||Ut.numLightProbeGrids!==Pf(w.state.lightProbeGridArray)?Te=!0:(Ut.outputColorSpace!==_t||Ut.toneMapping!==Ge)&&(Es=!0):(Te=!0,Ut.__version=X.version);let yi=Ut.currentProgram;(Te===!0||Es===!0)&&(yi=Es===!0?Mm(X,B,$,_t,Ge):ta(X,B,$),k&&X.isNodeMaterial&&k.onUpdateProgram(X,yi,Ut));let ho=!1,ns=!1,As=!1,we=yi.getUniforms(),di=Ut.uniforms;if(st.useProgram(yi.program)&&(ho=!0,ns=!0,As=!0),X.id!==U&&(U=X.id,ns=!0),ho||Q!==E){st.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),we.setValue(F,"projectionMatrix",E.projectionMatrix),we.setValue(F,"viewMatrix",E.matrixWorldInverse);let li=we.map.cameraPosition;li!==void 0&&li.setValue(F,ut.setFromMatrixPosition(E.matrixWorld)),Me.logarithmicDepthBuffer&&we.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&we.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),Q!==E&&(Q=E,ns=!0,As=!0)}if(Ut.needsLights&&(Ri.state.sunShadowMap.length>0&&we.setValue(F,"sunShadowMap",Ri.state.sunShadowMap,Jt),Ri.state.directionalShadowMap.length>0&&we.setValue(F,"directionalShadowMap",Ri.state.directionalShadowMap,Jt),Ri.state.spotShadowMap.length>0&&we.setValue(F,"spotShadowMap",Ri.state.spotShadowMap,Jt),Ri.state.pointShadowMap.length>0&&we.setValue(F,"pointShadowMap",Ri.state.pointShadowMap,Jt)),$.isSkinnedMesh){we.setOptional(F,$,"bindMatrix"),we.setOptional(F,$,"bindMatrixInverse");let $e=$.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),we.setValue(F,"boneTexture",$e.boneTexture,Jt))}$.isBatchedMesh&&(we.setOptional(F,$,"batchingTexture"),we.setValue(F,"batchingTexture",$._matricesTexture,Jt),we.setOptional(F,$,"batchingIdTexture"),we.setValue(F,"batchingIdTexture",$._indirectTexture,Jt),we.setOptional(F,$,"batchingColorTexture"),$._colorsTexture!==null&&we.setValue(F,"batchingColorTexture",$._colorsTexture,Jt));let an=Y.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&N.update($,Y,yi),(ns||Ut.receiveShadow!==$.receiveShadow)&&(Ut.receiveShadow=$.receiveShadow,we.setValue(F,"receiveShadow",$.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(di.envMapIntensity.value=B.environmentIntensity),di.dfgLUT!==void 0&&(di.dfgLUT.value=f2()),ns){if(we.setValue(F,"toneMappingExposure",A.toneMappingExposure),Ut.needsLights&&Sm(di,As),xt&&X.fog===!0&&pt.refreshFogUniforms(di,xt),pt.refreshMaterialUniforms(di,X,ht,vt,w.state.transmissionRenderTarget[E.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let $e=y,li=0;for(let Sn of w.state.lightProbeGridArray)Sn.texture!==null&&($e.textures[li]=Sn.texture,$e.min[li]=Sn.boundingBox.min,$e.max[li]=Sn.boundingBox.max,$e.resolution[li]=Sn.resolution,$e.intensity[li]=Sn.intensity,li++);for(let Sn in $e)$e[Sn].length=li;di.probesSH.value=$e.textures,di.probesMin.value=$e.min,di.probesMax.value=$e.max,di.probesResolution.value=$e.resolution,di.probesIntensity.value=$e.intensity}Or.upload(F,If(Ut),di,Jt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Or.upload(F,If(Ut),di,Jt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&we.setValue(F,"center",$.center),we.setValue(F,"modelViewMatrix",$.modelViewMatrix),we.setValue(F,"normalMatrix",$.normalMatrix),we.setValue(F,"modelMatrix",$.matrixWorld),X.uniformsGroups!==void 0){let $e=X.uniformsGroups;for(let li=0,Sn=$e.length;li<Sn;li++){let Uf=$e[li];Mt.update(Uf,yi),Mt.bind(Uf,yi)}}return yi}function Sm(E,B){E.ambientLightColor.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Tm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(E,B,Y){let X=Xt.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Xt.get(E.texture).__webglTexture=B,Xt.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Y,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let Y=Xt.get(E);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,Y=0){V=E,q=B,H=Y;let X=null,$=!1,xt=!1;if(E){let _t=Xt.get(E);if(_t.__useDefaultFramebuffer!==void 0){st.bindFramebuffer(F.FRAMEBUFFER,_t.__webglFramebuffer),ct.copy(E.viewport),yt.copy(E.scissor),Gt=E.scissorTest,st.viewport(ct),st.scissor(yt),st.setScissorTest(Gt),U=-1;return}else if(_t.__webglFramebuffer===void 0)Jt.setupRenderTarget(E);else if(_t.__hasExternalTextures)Jt.rebindTextures(E,Xt.get(E.texture).__webglTexture,Xt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ee=E.depthTexture;if(_t.__boundDepthTexture!==ee){if(ee!==null&&Xt.has(ee)&&(E.width!==ee.image.width||E.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(E)}}let Et=E.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(xt=!0);let qt=Xt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qt[B])?X=qt[B][Y]:X=qt[B],$=!0):E.samples>0&&Jt.useMultisampledRTT(E)===!1?X=Xt.get(E).__webglMultisampledFramebuffer:Array.isArray(qt)?X=qt[Y]:X=qt,ct.copy(E.viewport),yt.copy(E.scissor),Gt=E.scissorTest}else ct.copy(Pt).multiplyScalar(ht).round(),yt.copy(ye).multiplyScalar(ht).round(),Gt=Ae;if(Y!==0&&(X=I),st.bindFramebuffer(F.FRAMEBUFFER,X)&&st.drawBuffers(E,X),st.viewport(ct),st.scissor(yt),st.setScissorTest(Gt),$){let _t=Xt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,_t.__webglTexture,Y)}else if(xt){let _t=B;for(let Et=0;Et<E.textures.length;Et++){let qt=Xt.get(E.textures[Et]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Et,qt.__webglTexture,Y,_t)}}else if(E!==null&&Y!==0){let _t=Xt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_t.__webglTexture,Y)}U=-1};function Nf(E){let B=Xt.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=Me.textureFormatReadable(E.format),B.__typeReadable=Me.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,Y,X,$,xt,Nt,_t=0){if(!(E&&E.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Et=Et[Nt]),Array.isArray(Et)&&(Et=Et[0]),Et){let qt=st.getBoundFramebuffer(F.READ_FRAMEBUFFER);st.bindFramebuffer(F.READ_FRAMEBUFFER,Et);try{let ee=E.textures[_t],ge=ee.format,kt=ee.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_t);let fe=Nf(ee);if(fe.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-X&&Y>=0&&Y<=E.height-$&&F.readPixels(B,Y,X,$,ft.convert(ge),ft.convert(kt),xt)}finally{st.bindFramebuffer(F.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(E,B,Y,X,$,xt,Nt,_t=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Et=Et[Nt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(B>=0&&B<=E.width-X&&Y>=0&&Y<=E.height-$){let qt=st.getBoundFramebuffer(F.READ_FRAMEBUFFER);st.bindFramebuffer(F.READ_FRAMEBUFFER,Et);let ee=E.textures[_t],ge=ee.format,kt=ee.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_t);let fe=Nf(ee);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Je),F.bufferData(F.PIXEL_PACK_BUFFER,xt.byteLength,F.STREAM_READ),F.readPixels(B,Y,X,$,ft.convert(ge),ft.convert(kt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),st.bindFramebuffer(F.READ_FRAMEBUFFER,qt);let Ge=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await t0(F,Ge,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Je),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,xt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Je),F.deleteSync(Ge),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,Y=0){let X=Math.pow(2,-Y),$=Math.floor(E.image.width*X),xt=Math.floor(E.image.height*X),Nt=B!==null?B.x:0,_t=B!==null?B.y:0;Jt.setTexture2D(E,0),st.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Nt,_t,$,xt),st.unbindTexture()},this.copyTextureToTexture=function(E,B,Y=null,X=null,$=0,xt=0){let Nt,_t,Et,qt,ee,ge,kt,fe,Je,Ge=E.isCompressedTexture?E.mipmaps[xt]:E.image;if(Y!==null)Nt=Y.max.x-Y.min.x,_t=Y.max.y-Y.min.y,Et=Y.isBox3?Y.max.z-Y.min.z:1,qt=Y.min.x,ee=Y.min.y,ge=Y.isBox3?Y.min.z:0;else{let we=Math.pow(2,-$);Nt=Math.floor(E.width*we),_t=Math.floor(E.height*we),E.isDataArrayTexture?Et=Ge.depth:E.isData3DTexture?Et=Math.floor(Ge.depth*we):Et=1,qt=0,ee=0,ge=0}X!==null?(kt=X.x,fe=X.y,Je=X.z):(kt=0,fe=0,Je=0);let Be=ft.convert(B.format),_i=ft.convert(B.type),Ut;B.isData3DTexture?(Jt.setTexture3D(B,0),Ut=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Jt.setTexture2DArray(B,0),Ut=F.TEXTURE_2D_ARRAY):(Jt.setTexture2D(B,0),Ut=F.TEXTURE_2D),st.activeTexture(F.TEXTURE0),st.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),st.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),st.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let Ri=st.getParameter(F.UNPACK_ROW_LENGTH),Te=st.getParameter(F.UNPACK_IMAGE_HEIGHT),Es=st.getParameter(F.UNPACK_SKIP_PIXELS),yi=st.getParameter(F.UNPACK_SKIP_ROWS),ho=st.getParameter(F.UNPACK_SKIP_IMAGES);st.pixelStorei(F.UNPACK_ROW_LENGTH,Ge.width),st.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ge.height),st.pixelStorei(F.UNPACK_SKIP_PIXELS,qt),st.pixelStorei(F.UNPACK_SKIP_ROWS,ee),st.pixelStorei(F.UNPACK_SKIP_IMAGES,ge);let ns=E.isDataArrayTexture||E.isData3DTexture,As=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let we=Xt.get(E),di=Xt.get(B),an=Xt.get(we.__renderTarget),$e=Xt.get(di.__renderTarget);st.bindFramebuffer(F.READ_FRAMEBUFFER,an.__webglFramebuffer),st.bindFramebuffer(F.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let li=0;li<Et;li++)ns&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xt.get(E).__webglTexture,$,ge+li),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xt.get(B).__webglTexture,xt,Je+li)),F.blitFramebuffer(qt,ee,qt+Nt,ee+_t,kt,fe,kt+Nt,fe+_t,F.DEPTH_BUFFER_BIT,F.NEAREST);st.bindFramebuffer(F.READ_FRAMEBUFFER,null),st.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||Xt.has(E)){let we=Xt.get(E),di=Xt.get(B);st.bindFramebuffer(F.READ_FRAMEBUFFER,O),st.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let an=0;an<Et;an++)ns?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,we.__webglTexture,$,ge+an):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,we.__webglTexture,$),As?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,di.__webglTexture,xt,Je+an):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,di.__webglTexture,xt),$!==0?F.blitFramebuffer(qt,ee,qt+Nt,ee+_t,kt,fe,kt+Nt,fe+_t,F.COLOR_BUFFER_BIT,F.NEAREST):As?F.copyTexSubImage3D(Ut,xt,kt,fe,Je+an,qt,ee,Nt,_t):F.copyTexSubImage2D(Ut,xt,kt,fe,qt,ee,Nt,_t);st.bindFramebuffer(F.READ_FRAMEBUFFER,null),st.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else As?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Ut,xt,kt,fe,Je,Nt,_t,Et,Be,_i,Ge.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(Ut,xt,kt,fe,Je,Ge.width,Ge.height,Et,Be,Ge.data):F.texSubImage3D(Ut,xt,kt,fe,Je,Nt,_t,Et,Be,_i,Ge):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,xt,kt,fe,Nt,_t,Be,_i,Ge.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,xt,kt,fe,Ge.width,Ge.height,Be,Ge.data):F.texSubImage2D(F.TEXTURE_2D,xt,kt,fe,Nt,_t,Be,_i,Ge);st.pixelStorei(F.UNPACK_ROW_LENGTH,Ri),st.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Te),st.pixelStorei(F.UNPACK_SKIP_PIXELS,Es),st.pixelStorei(F.UNPACK_SKIP_ROWS,yi),st.pixelStorei(F.UNPACK_SKIP_IMAGES,ho),xt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&F.generateMipmap(Ut),st.unbindTexture()},this.initRenderTarget=function(E){Xt.get(E).__webglFramebuffer===void 0&&Jt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Jt.setTextureCube(E,0):E.isData3DTexture?Jt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Jt.setTexture2DArray(E,0):Jt.setTexture2D(E,0),st.unbindTexture()},this.resetState=function(){q=0,H=0,V=null,st.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var At=Math.PI,$t=Math.PI*2,Tt=(n,t,e)=>n<t?t:n>e?e:n,lt=(n,t,e)=>n+(t-n)*e,Ne=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),ot=(n,t,e)=>{let i=Tt((e-n)/(t-n),0,1);return i*i*(3-2*i)};var Wu=n=>1-Math.pow(1-n,3);function en(n){let t=n>>>0,e=function(){t|=0,t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.range=(i,s)=>i+(s-i)*e(),e.int=(i,s)=>Math.floor(i+(s-i+1)*e()),e.pick=i=>i[Math.floor(e()*i.length)],e.chance=i=>e()<i,e.sign=()=>e()<.5?-1:1,e}function H0(n,t,e,i=1,s=1,r=22,a=14){let o=[],l=[],c=(d,m)=>Math.sign(d)*Math.pow(Math.abs(d),m);o.push(0,t,0);for(let d=1;d<a;d++){let m=At/2-d/a*At,x=Math.cos(m),p=Math.sin(m);for(let g=0;g<r;g++){let _=g/r*$t;o.push(n*c(x,i)*c(Math.cos(_),s),t*c(p,i),e*c(x,i)*c(Math.sin(_),s))}}o.push(0,-t,0);let h=1+(a-1)*r,u=(d,m)=>1+(d-1)*r+m%r;for(let d=0;d<r;d++)l.push(0,u(1,d+1),u(1,d));for(let d=1;d<a-1;d++)for(let m=0;m<r;m++){let x=u(d,m),p=u(d,m+1),g=u(d+1,m),_=u(d+1,m+1);l.push(x,p,g,p,_,g)}for(let d=0;d<r;d++)l.push(h,u(a-1,d),u(a-1,d+1));let f=new Se;return f.setAttribute("position",new jt(o,3)),f.setIndex(l),f.computeVertexNormals(),f}var z3=new D,H3=new D,G3=new Ht,V3=new Ht,W3=new zt,X3=new We,q3=new Fe,$3=new D,Y3=new D;var Q3=new D,j3=new D,Z3=new D(0,1,0);var Xs=56,ei=4,qu=24,qs=6,$u=["bark","figbark","cherry","palmbark","bamboo","planks","beam","rings","rock","blocks","carved","sandplain","rooftile","shoji","noren","straw","gold","iron","lacquer","granite","moss","coins","bfence","lantern","plaster","thatch"],tp=["broada","broadb","sakura","pine","bleaf","vine","fern","palm","olive","maple","tuft","drytuft","reeds","wisteria","hibiscus","marigold"],vn=(n=0,t=0,e=0)=>new D(n,t,e),ti=(n=0)=>new Ht(n),Rt={},Vt={uPA:{value:new Float32Array(Xs*4)},uPB:{value:new Float32Array(Xs*4)},uTime:{value:0},uDist:{value:0},uPl:{value:new ce(0,0,0,0)},uWind:{value:1},uLP:{value:new Float32Array(qs*4)},uLC:{value:new Float32Array(qs*3)},uLN:{value:0},uSkyC:{value:ti()},uHorC:{value:ti()},uGndC:{value:ti()},uRim:{value:ti()},uFogC:{value:ti()},uFogS:{value:ti()},uFogD:{value:new ce(.008,1.5,175,.5)},uMist:{value:new ce(0,.5,0,0)},uSunV:{value:vn(0,0,1)},uSunW:{value:vn(0,1,0)},uSunC:{value:ti(16777215)},uGrade:{value:new ce(1,1,0,0)},uGap:{value:new Float32Array(16)},uGlow:{value:1},tSurf:{value:null},tSurfN:{value:null},tLeaf:{value:null},tNoise:{value:null}},ep=`
uniform vec4 uPA[${Xs}]; uniform vec4 uPB[${Xs}]; uniform float uTime, uDist, uWind; uniform vec4 uPl;
varying vec3 vT; varying float vFogD;
vec3 bend(vec3 p, out vec2 cs) {
  float s = clamp((-p.z + ${qu.toFixed(1)}) / ${ei.toFixed(1)}, 0.0, ${(Xs-1).toFixed(1)} - 0.001); int i = int(s); float f = s - float(i);
  vec4 a = uPA[i], b = uPA[i + 1], c = uPB[i], d = uPB[i + 1]; float f2 = f * f, f3 = f2 * f, h2 = 3.0 * f2 - 2.0 * f3, h1 = 1.0 - h2, h3 = (f3 - 2.0 * f2 + f) * ${ei.toFixed(1)}, h4 = (f3 - f2) * ${ei.toFixed(1)};
  vec2 P = a.xy * h1 + b.xy * h2 + h3 * vec2(a.z, -a.w) + h4 * vec2(b.z, -b.w); float Y = c.x * h1 + d.x * h2 + h3 * c.y + h4 * d.y;
  cs = normalize(mix(a.zw, b.zw, f)); return vec3(P.x + p.x * cs.y, p.y + Y, P.y + p.x * cs.x);
}`,Yu=`mat4 mW = modelMatrix;
#ifdef USE_INSTANCING
  mW = modelMatrix * instanceMatrix;
#endif
`,d2=Yu+`vec3 wp0 = (mW * vec4(position, 1.0)).xyz; vec2 cs0; bend(wp0, cs0); vec3 nW = normalize(mat3(mW) * objectNormal);
vec3 nB = vec3(nW.x * cs0.y - nW.z * cs0.x, nW.y, nW.x * cs0.x + nW.z * cs0.y);
vec3 transformedNormal = (viewMatrix * vec4(nB, 0.0)).xyz;
`,ip=n=>`vec4 wT = mW * vec4(transformed, 1.0);
${n}
vT = wT.xyz; vec2 csP; vec3 wB = bend(wT.xyz, csP);
vec4 mvPosition = viewMatrix * vec4(wB, 1.0);
gl_Position = projectionMatrix * mvPosition; vFogD = length(mvPosition.xyz);
`,p2=`#if defined( USE_SHADOWMAP ) || defined( USE_ENVMAP )
  vec4 worldPosition = vec4(wB, 1.0);
#endif
`,Qn=n=>`{ float sw = ${n} * uWind; float q = wT.x * 0.55 - (wT.z - uDist) * 0.42; wT.x += (sin(uTime * 1.55 + q) + 0.45 * sin(uTime * 3.7 + q * 2.3)) * sw * 0.10; wT.z += cos(uTime * 1.25 + q * 1.4) * sw * 0.06;
  vec2 dp = wT.xz - uPl.xz; float l = max(length(dp), 0.001), pu = smoothstep(1.7, 0.25, l) * ${n} * uPl.w; wT.xz += dp / l * pu * 0.30; wT.y -= pu * 0.10; }`,m2=`
uniform vec3 uSkyC, uHorC, uGndC, uFogC, uFogS, uSunV, uSunC, uRim; uniform vec4 uFogD, uMist, uGrade; uniform float uTime, uDist, uGlow; uniform vec4 uLP[${qs}]; uniform vec3 uLC[${qs}]; uniform int uLN;
varying vec3 vT; varying float vFogD;
float gGloss = 0.0, gMetal = 0.0, gTrans = 0.0, gWrap = 0.0, gAO = 1.0; vec3 gSpec = vec3(0.0), gEmit = vec3(0.0);
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
vec3 bumpN(vec3 N, vec2 nt, vec3 vp, vec2 uv) { vec3 q0 = dFdx(vp), q1 = dFdy(vp); vec2 s0 = dFdx(uv), s1 = dFdy(uv); vec3 a = cross(q1, N), b = cross(N, q0); vec3 T = a * s0.x + b * s1.x, B = a * s0.y + b * s1.y; float m = max(dot(T, T), dot(B, B)); float k = m == 0.0 ? 0.0 : inversesqrt(m); return normalize(N + T * (nt.x * k) + B * (nt.y * k)); }
vec3 envC(float y) { return mix(uGndC, mix(uHorC, uSkyC, smoothstep(0.0, 0.7, y)), smoothstep(-0.22, 0.08, y)); }
`,g2=`
varying vec3 vViewPosition;
struct LambertMaterial { vec3 diffuseColor; float specularStrength; };
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  float nl = dot(geometryNormal, directLight.direction); vec3 c = directLight.color * mix(0.72, 1.0, gAO);
  reflectedLight.directDiffuse += c * saturate(nl * (1.0 - gWrap) + gWrap) * BRDF_Lambert(material.diffuseColor) * (1.0 - gMetal);
  if (gTrans > 0.0) reflectedLight.directDiffuse += c * gTrans * (0.30 * saturate(-nl) + 0.65 * pow(saturate(dot(-geometryViewDir, directLight.direction) * 0.5 + 0.5), 4.0)) * BRDF_Lambert(material.diffuseColor) * vec3(1.25, 1.35, 0.55);
  if (gGloss > 0.03) { vec3 h = normalize(directLight.direction + geometryViewDir); float p = exp2(3.0 + gGloss * 6.0); gSpec += c * pow(saturate(dot(geometryNormal, h)), p) * (p + 6.0) * 0.022 * gGloss * smoothstep(0.0, 0.2, nl); }
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) { reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor ) * (1.0 - gMetal); }
#define RE_Direct RE_Direct_Lambert
#define RE_IndirectDiffuse RE_IndirectDiffuse_Lambert
`,v2=`
{ reflectedLight.indirectDiffuse *= gAO;
  vec3 V = normalize(vViewPosition);
  for (int i = 0; i < ${qs}; i++) { if (i >= uLN) break; vec3 d = uLP[i].xyz - vT; float d2 = dot(d, d), r2 = uLP[i].w * uLP[i].w; if (d2 > r2) continue; float at = 1.0 - d2 / r2; at = at * at / (1.0 + d2 * 0.30); vec3 L = (viewMatrix * vec4(d * inversesqrt(d2 + 0.0001), 0.0)).xyz; float nl = dot(normal, L); vec3 k = uLC[i] * at * mix(0.6, 1.0, gAO); reflectedLight.directDiffuse += k * saturate(nl * 0.72 + 0.28) * diffuseColor.rgb * (1.0 - gMetal * 0.7);
    if (gGloss > 0.03) { float p = exp2(3.0 + gGloss * 5.0); gSpec += k * pow(saturate(dot(normal, normalize(L + V))), p) * (p + 6.0) * 0.03 * gGloss; } }
  if (gGloss > 0.03) { vec3 R = reflect(-V, normal); vec3 up = viewMatrix[1].xyz; float fr = pow(1.0 - saturate(dot(V, normal)), 4.0); vec3 e = envC(dot(R, up)) * gAO; reflectedLight.indirectDiffuse += e * gGloss * mix(vec3(0.05 + 0.75 * fr), diffuseColor.rgb * 1.25, gMetal); gSpec *= mix(vec3(1.0), diffuseColor.rgb * 1.6, gMetal); }
  reflectedLight.directDiffuse += gSpec; totalEmissiveRadiance += gEmit; }
`,x2=`
{ float ff = 1.0 - exp(-pow(vFogD * uFogD.x, uFogD.y)); ff = max(ff, smoothstep(uFogD.z * 0.70, uFogD.z, vFogD)); float ms = uMist.x * exp(-max(vT.y + 0.4, 0.0) * uMist.y) * smoothstep(5.0, 48.0, vFogD); ms *= 0.65 + 0.7 * n2(vec2(vT.x * 0.09 + uTime * 0.05, (vT.z - uDist) * 0.05)); ff = 1.0 - (1.0 - ff) * (1.0 - clamp(ms, 0.0, 0.92));
  vec3 fc = mix(uFogC, uFogS, pow(clamp(dot(normalize(-vViewPosition), uSunV), 0.0, 1.0), 5.0) * uFogD.w); gl_FragColor.rgb = mix(gl_FragColor.rgb, fc, ff); }
`,_2=`
#include <colorspace_fragment>
{ vec3 c = gl_FragColor.rgb; float l = dot(c, vec3(0.3, 0.59, 0.11)); c = mix(vec3(l), c, uGrade.x); c = (c - 0.5) * uGrade.y + 0.5; gl_FragColor.rgb = clamp(c, 0.0, 1.0); }
`;function Pe(n,t,e={}){return n.fog=!1,n.onBeforeCompile=i=>{Object.assign(i.uniforms,Vt,e.uniforms||{});let s=i.vertexShader,r=i.fragmentShader,a=r.includes("#include <lights_fragment_begin>");s=ep+(e.vhead||"")+`
`+s,n.isMeshBasicMaterial||!s.includes("#include <defaultnormal_vertex>")?s=s.replace("#include <defaultnormal_vertex>","").replace("#include <envmap_vertex>","").replace("#include <project_vertex>",Yu+"#include <project_vertex>"):s=s.replace("#include <defaultnormal_vertex>",d2),s=s.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(e.vbegin||"")).replace("#include <project_vertex>",ip(e.wind||"")+(e.vend||"")).replace("#include <worldpos_vertex>",p2).replace("#include <fog_vertex>",""),s.includes("varying vec3 vViewPosition")||(s=s.replace("void main() {",`varying vec3 vViewPosition;
void main() {`).replace("gl_Position = projectionMatrix * mvPosition;","gl_Position = projectionMatrix * mvPosition; vViewPosition = -mvPosition.xyz;")),r=m2+(e.fhead||"")+`
`+r,r=r.replace("#include <lights_lambert_pars_fragment>",g2),e.albedo&&(r=r.replace("#include <map_fragment>",e.albedo)),e.normal&&(r=r.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+e.normal)),a?r=r.replace("#include <aomap_fragment>",v2+(e.after||"")):e.after&&(r=r.replace("#include <opaque_fragment>",e.after+`
#include <opaque_fragment>`)),r.includes("varying vec3 vViewPosition")||(r=`varying vec3 vViewPosition;
`+r),r=r.replace("#include <fog_fragment>","").replace("#include <colorspace_fragment>",_2+(e.nofog?"":x2)+(e.fend||"")),i.vertexShader=s,i.fragmentShader=r,e.hook&&e.hook(i)},n.customProgramCacheKey=()=>"f:"+t,n}function Qa(n,t={}){let e=new Dr({side:t.side||Ln});return t.alpha&&(e.alphaTest=.4),e.onBeforeCompile=i=>{Object.assign(i.uniforms,Vt),i.vertexShader=ep+(t.vhead||"")+`
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(t.vbegin||"")).replace("#include <project_vertex>",Yu+ip(t.wind||"")+(t.vend||"")),t.fhead&&(i.fragmentShader=t.fhead+`
`+i.fragmentShader.replace("#include <map_fragment>",t.albedo||""))},e.customProgramCacheKey=()=>"d:"+n,e}var Qe={},pi={},G0="attribute vec2 aU; attribute vec4 aC, aM; varying vec2 vU; varying vec4 vC, vM; varying vec3 vI;",V0=`vU = aU; vC = vec4(aC.rgb * aC.rgb * 2.0, aC.a); vM = aM; vI = vec3(1.0);
#ifdef USE_INSTANCING_COLOR
 vI = instanceColor;
#endif
`,W0="precision highp sampler2DArray; uniform sampler2DArray tSurf, tSurfN; varying vec2 vU; varying vec4 vC, vM; varying vec3 vI; vec3 nT;",X0=`float ly = floor(vM.x * 255.0 + 0.5); vec3 al = texture(tSurf, vec3(vU, ly)).rgb; nT = texture(tSurfN, vec3(vU, ly)).rgb;
 if (vM.z > 0.01) { vec2 mu = vU * 1.7 + 0.31; vec3 mc = texture(tSurf, vec3(mu, 20.0)).rgb; float mk = smoothstep(0.42, 0.62, vM.z + (mc.g - 0.24) * 0.9 - (1.0 - nT.b) * 0.10 + (0.35 - dot(al, vec3(0.333))) * 0.25); al = mix(al, mc * 1.25, mk); nT = mix(nT, texture(tSurfN, vec3(mu, 20.0)).rgb, mk); }
 diffuseColor.rgb = al * vC.rgb * vI; gGloss = nT.b; gAO = vC.a; gMetal = 0.62 * (step(15.5, ly) * step(ly, 16.5) + step(20.5, ly) * step(ly, 21.5));
 if (vM.w > 0.01) { float g = vM.w * uGlow; gEmit = al * al * vC.rgb * g * 2.6; diffuseColor.rgb *= mix(1.0, 0.45, min(g, 1.0)); gGloss *= 0.3; }`,q0="normal = bumpN(normal, (nT.xy * 2.0 - 1.0) * faceDirection, -vViewPosition, vU);",y2="attribute vec2 aU; attribute vec4 aC, aM; varying vec2 vU; varying vec4 vC; varying float vLy; varying vec3 vI;",b2=`vU = aU; vC = vec4(aC.rgb * aC.rgb * 2.0, aC.a); vLy = aM.x * 255.0; vI = vec3(1.0);
#ifdef USE_INSTANCING_COLOR
 vI = instanceColor;
#endif
`,$0="attribute vec4 aC, aM; varying vec4 vC; varying vec2 vG; varying vec3 vI;",Y0=`vC = vec4(aC.rgb * aC.rgb * 2.0, aC.a); vG = aM.zw; vI = vec3(1.0);
#ifdef USE_INSTANCING_COLOR
 vI = instanceColor;
#endif
`;function M2(){let n=e=>new Si(e);Qe.surf=Pe(n(),"surf",{vhead:G0,vbegin:V0,wind:Qn("aM.y"),fhead:W0,albedo:X0,normal:q0}),Qe.surf2=Pe(n({side:Le}),"surf2",{vhead:G0,vbegin:V0,wind:Qn("aM.y"),fhead:W0,albedo:X0,normal:q0});let t="vec4 lf = texture(tLeaf, vec3(vU, floor(vLy + 0.5))); float lod = max(0.0, log2(length(fwidth(vU)) * 512.0)); float aa = lf.a * (1.0 + lod * 0.22); if (aa < 0.42) discard; diffuseColor.rgb = lf.rgb * vC.rgb * vI; gAO = vC.a; gTrans = 0.75; gWrap = 0.18;";Qe.card=Pe(n({side:Le}),"card",{vhead:y2,vbegin:b2,wind:Qn("aM.y"),fhead:"precision highp sampler2DArray; uniform sampler2DArray tLeaf; varying vec2 vU; varying vec4 vC; varying float vLy; varying vec3 vI;",albedo:t,normal:"normal *= faceDirection;"}),Qe.plant=Pe(n({side:Le}),"plant",{vhead:$0,vbegin:Y0,wind:Qn("aM.y"),fhead:"varying vec4 vC; varying vec2 vG; varying vec3 vI;",albedo:"diffuseColor.rgb = vC.rgb * vI; gAO = vC.a; gTrans = vG.x; gGloss = vG.y; gWrap = 0.12;"}),Qe.glow=Pe(new oi,"glow",{vhead:$0,vbegin:Y0,wind:Qn("aM.y"),fhead:"varying vec4 vC; varying vec2 vG; varying vec3 vI;",albedo:"diffuseColor.rgb = vC.rgb * vI * (0.6 + 0.9 * uGlow);"}),Qe.grass=Pe(n({side:Le}),"grass",{vhead:"attribute vec2 aH; varying vec3 vI; varying float vH;",vbegin:"vH = aH.x; vI = instanceColor;",wind:Qn("aH.x * aH.y"),fhead:"varying vec3 vI; varying float vH;",albedo:"diffuseColor.rgb = vI * mix(vec3(0.34, 0.36, 0.30), vec3(1.18, 1.12, 0.84), vH); gAO = 0.40 + 0.60 * vH; gTrans = 0.8 * vH; gWrap = 0.25;",normal:"normal *= faceDirection;"}),pi.surf=Qa("surf",{vhead:"attribute vec4 aM;",wind:Qn("aM.y")}),pi.plant=Qa("plant",{vhead:"attribute vec4 aM;",wind:Qn("aM.y"),side:Le}),pi.card=Qa("card",{alpha:1,side:Le,vhead:"attribute vec2 aU; attribute vec4 aM; varying vec2 vU; varying float vLy;",vbegin:"vU = aU; vLy = aM.x * 255.0;",wind:Qn("aM.y"),fhead:"precision highp sampler2DArray; uniform sampler2DArray tLeaf; varying vec2 vU; varying float vLy;",albedo:"if (texture(tLeaf, vec3(vU, floor(vLy + 0.5))).a < 0.4) discard;"}),pi.char=Qa("char"),pi.simple=Qa("simple")}function np(n,t,e){return Pe(new Si,"ground",{uniforms:{tA:{value:t},tB:{value:e},tSurf:Vt.tSurf,tSurfN:Vt.tSurfN},vhead:"attribute vec4 aC, aM; varying vec4 vC, vM; varying vec2 vU; varying vec3 vNt;",vbegin:"vC = vec4(aC.rgb * aC.rgb * 2.0, aC.a); vM = aM;",vend:"vU = vec2(wT.x, -(wT.z - uDist)); vNt = nW;",fhead:"precision highp sampler2DArray; uniform sampler2D tA, tB; uniform sampler2DArray tSurf, tSurfN; varying vec2 vU; varying vec4 vC, vM; varying vec3 vNt; vec3 nT; vec2 gU;",albedo:`gU = vU / 3.2; vec3 al = texture2D(tA, gU).rgb; nT = texture2D(tB, gU).rgb; vec3 a2 = texture2D(tA, gU * 0.21 + 0.37).rgb; al *= mix(vec3(1.0), a2 / max(dot(a2, vec3(0.333)), 0.02) * (0.55 + dot(a2, vec3(0.333)) * 2.4), 0.45); al *= 0.80 + 0.45 * n2(vU * 0.23);
      if (vM.y > 0.01) { vec3 an = abs(vNt); vec2 ru = (an.x > an.z ? vec2(vU.y, vT.y) : vec2(vU.x, vT.y)) / 2.6; ru = mix(vU / 2.6, ru, step(an.y, 0.80)); float rl = floor(vM.x * 255.0 + 0.5); vec3 rc = texture(tSurf, vec3(ru, rl)).rgb, rn = texture(tSurfN, vec3(ru, rl)).rgb; float k = smoothstep(0.35, 0.65, vM.y + (dot(al, vec3(0.333)) - 0.12) * -1.2 + (n2(vU * 2.3) - 0.5) * 0.35); al = mix(al, rc, k); nT = mix(nT, rn, k); }
      diffuseColor.rgb = al * vC.rgb; gAO = vC.a; gGloss = nT.b * 0.8 + vM.z; gWrap = 0.08;`,normal:"normal = bumpN(normal, nT.xy * 2.0 - 1.0, -vViewPosition, gU);"})}function sp(n,t,e,i=0){return Pe(new Si,"path",{uniforms:{tA:{value:t},tB:{value:e},uWet:{value:i}},vhead:"varying vec2 vU;",vend:"vU = vec2(wT.x, -(wT.z - uDist)) / 7.2 + vec2(0.5, 0.0);",fhead:"uniform sampler2D tA, tB; uniform float uWet; uniform vec4 uGap[4]; varying vec2 vU; vec3 nT;",albedo:`for (int i = 0; i < 4; i++) { vec4 g = uGap[i]; if (vT.z > g.x && vT.z < g.y && vT.x > g.z && vT.x < g.w) discard; }
      vec3 al = texture2D(tA, vU).rgb; nT = texture2D(tB, vU).rgb; float m = n2(vU * vec2(5.0, 2.3)); diffuseColor.rgb = al * (0.84 + 0.32 * m); gGloss = nT.b * (0.8 + uWet) + uWet * 0.25 * m; gAO = 0.92 + 0.08 * m;`,normal:"normal = bumpN(normal, (nT.xy * 2.0 - 1.0) * 1.15, -vViewPosition, vU);"})}var Sc=n=>({...n,fogC:ti(n.fogC),fogS:ti(n.fogS),sunC:ti(n.sunC),sky:ti(n.sky),gnd:ti(n.gnd),hor:ti(n.hor),rim:ti(n.rim),sun:vn(...n.sun).normalize()}),Ec={jungle:Sc({fogC:12575714,fogS:16774095,fog:[.0072,1.55,178,.55],mist:[0,.5],sunC:16772300,sunI:4.3,sun:[-.62,.7,.16],sky:11130111,hor:14217471,gnd:9407068,hemi:1.8,rim:16773590,shadow:.8,glow:.25,grade:[1.06,1.03],wind:1,exp:1.02}),temple:Sc({fogC:16176034,fogS:16770720,fog:[.0082,1.5,172,.7],mist:[.1,.35],sunC:16768180,sunI:4.3,sun:[-.7,.54,.1],sky:13950196,hor:16770756,gnd:10521192,hemi:1.6,rim:16768928,shadow:.8,glow:.85,grade:[1.05,1.03],wind:.6,exp:1.02}),village:Sc({fogC:15312550,fogS:16760970,fog:[.0084,1.5,172,.7],mist:[.22,.4],sunC:16754816,sunI:3.5,sun:[.62,.46,.22],sky:12166376,hor:16761016,gnd:9267826,hemi:1.75,rim:16763072,shadow:.74,glow:1,grade:[1.05,1.03],wind:.8,exp:1.04}),bamboo:Sc({fogC:3363210,fogS:9417960,fog:[.0098,1.45,160,.5],mist:[.55,.38],sunC:11127039,sunI:2.1,sun:[.42,.8,.1],sky:6259416,hor:5930176,gnd:2771530,hemi:1.55,rim:11063551,shadow:.7,glow:1.25,grade:[1.06,1.05],wind:.7,exp:1.1})},xe={...Ec.jungle,sun:Ec.jungle.sun.clone(),fogC:ti(),fogS:ti(),sunC:ti(),sky:ti(),gnd:ti(),hor:ti(),rim:ti(),fog:[0,0,0,0],mist:[0,0],grade:[1,1]},Q0=null,j0=null,Z0=-1;function rp(n,t,e,i=0){if(n===Q0&&t===j0&&Math.abs(e-Z0)<1e-4&&i===xe.dark)return;Q0=n,j0=t,Z0=e,xe.dark=i;let s=Ec[n],r=Ec[t],a=1-i;for(let f of["fogC","fogS","sunC","sky","gnd","hor","rim"])xe[f].copy(s[f]).lerp(r[f],e);for(let f of["sunI","hemi","shadow","glow","wind","exp"])xe[f]=lt(s[f],r[f],e);for(let f of["fog","mist","grade"])for(let d=0;d<s[f].length;d++)xe[f][d]=lt(s[f][d],r[f][d],e);xe.sun.copy(s.sun).lerp(r.sun,e).normalize();let{sun:o,hemi:l,renderer:c}=Rt,h=ti(1314058);o.color.copy(xe.sunC),o.intensity=xe.sunI*(1-i*.94),o.shadow.intensity=xe.shadow,l.color.copy(xe.sky),l.groundColor.copy(xe.gnd),l.intensity=xe.hemi*lt(1,.34,i),c.toneMappingExposure=xe.exp;let u=(f,d)=>d.getRGB(f,Ve);if(u(Vt.uFogC.value,xe.fogC),u(Vt.uFogS.value,xe.fogS),i){let f={};h.getRGB(f,Ve);for(let d of["uFogC","uFogS"]){let m=Vt[d].value;m.setRGB(lt(m.r,f.r,i),lt(m.g,f.g,i),lt(m.b,f.b,i),Us)}}Vt.uFogD.value.set(xe.fog[0],xe.fog[1],xe.fog[2],xe.fog[3]),Vt.uMist.value.set(xe.mist[0]*a,xe.mist[1],0,0),Vt.uSkyC.value.copy(xe.sky).multiplyScalar(xe.hemi*.55*lt(1,.3,i)),Vt.uHorC.value.copy(xe.hor).multiplyScalar(xe.hemi*.6*lt(1,.3,i)),Vt.uGndC.value.copy(xe.gnd).multiplyScalar(.32),Vt.uRim.value.copy(xe.rim).multiplyScalar(lt(1,.35,i)),Vt.uSunC.value.copy(xe.sunC).multiplyScalar(xe.sunI*(1-i*.9)),Vt.uGrade.value.set(xe.grade[0],xe.grade[1],0,0),Vt.uGlow.value=Math.max(xe.glow,i*1.1),Vt.uWind.value=xe.wind,c.setClearColor(Vt.uFogC.value,1),Rt.sky.set(n,t,e,i)}var Za=[{name:"Smooth",px:135e4,grass:.22,shells:5,shadow:1024,near:1,lights:3,aniso:2,trees:.6,fx:.5,small:!0},{name:"Good",px:21e5,grass:.45,shells:8,shadow:1024,near:1,lights:4,aniso:4,trees:.8,fx:.75},{name:"Great",px:3e6,grass:.75,shells:11,shadow:2048,near:1,lights:6,aniso:4,trees:1,fx:1},{name:"Best",px:46e5,grass:1,shells:14,shadow:2048,near:2,lights:6,aniso:8,trees:1,fx:1}],_e={...Za[2],lv:2,scale:1};function $s(n){if(n=Tt(n,0,3),Object.assign(_e,Za[n],{lv:n}),Rt.sun){let t=Rt.sun.shadow;t.mapSize.x!==_e.shadow&&(t.mapSize.set(_e.shadow,_e.shadow),t.map&&(t.map.dispose(),t.map=null)),Rt.w>1&&ju(Rt.w,Rt.h,Rt.dpr),Rt.onLevel&&Rt.onLevel()}}var w2=vn(0,0,-15);function ap(n){let t=new bc({canvas:n,antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1});t.outputColorSpace=Ve,t.toneMapping=ka,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=Hs,t.info.autoReset=!1;let e=new _a,i=new mi(60,1,.25,1200);e.add(i);let s=new Ia(16777215,8956518,1),r=new Ua(16777215,3);return r.castShadow=!0,r.shadow.mapSize.set(_e.shadow,_e.shadow),Object.assign(r.shadow.camera,{left:-21,right:21,top:22,bottom:-22,near:1,far:95}),r.shadow.bias=-5e-4,r.shadow.normalBias=.045,r.shadow.radius=1.6,e.add(s,r,r.target),Object.assign(Rt,{renderer:t,scene:e,camera:i,hemi:s,sun:r,w:1,h:1,dpr:1,heading:0}),M2(),Rt}var Hr=vn(),ja=vn(),Xu=vn(),gs=vn(),Tc=vn(),J0=vn(0,1,0);function Qu(n,t,e=0){let i=Rt.sun,s=i.shadow.camera;Tc.copy(xe.sun).applyAxisAngle(J0,t*.6),Vt.uSunW.value.copy(Tc),gs.copy(w2),gs.x=e,Xu.copy(Tc).negate(),Hr.crossVectors(Xu,J0).normalize(),ja.crossVectors(Hr,Xu).normalize();let r=(s.right-s.left)/i.shadow.mapSize.x,a=(s.top-s.bottom)/i.shadow.mapSize.y,o=gs.z-n,l=gs.x*Hr.x+gs.y*Hr.y+o*Hr.z,c=gs.x*ja.x+gs.y*ja.y+o*ja.z,h=Math.round(l/r)*r-l,u=Math.round(c/a)*a-c;i.target.position.copy(gs).addScaledVector(Hr,h).addScaledVector(ja,u),i.position.copy(i.target.position).addScaledVector(Tc,46),i.target.updateMatrixWorld()}function ju(n,t,e){Rt.w=n,Rt.h=t,Rt.dpr=e;let i=Tt(Math.min(e,2,Math.sqrt(_e.px/Math.max(1,n*t)))*_e.scale,.55,2);Rt.renderer.setPixelRatio(i),Rt.renderer.setSize(n,t,!1),Rt.camera.aspect=n/t,Rt.camera.updateProjectionMatrix()}var K0=vn();function op(){let{camera:n,sky:t,renderer:e}=Rt;n.updateMatrixWorld(),K0.copy(t.sunDir).transformDirection(n.matrixWorldInverse),Vt.uSunV.value.copy(K0),t.group.position.copy(n.position),e.info.reset(),e.render(Rt.scene,n)}var Wi=Uint8Array,Gr=Uint16Array,S2=Int32Array,lp=new Wi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),cp=new Wi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),T2=new Wi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),hp=function(n,t){for(var e=new Gr(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new S2(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},up=hp(lp,2),fp=up.b,E2=up.r;fp[28]=258,E2[258]=28;var dp=hp(cp,0),A2=dp.b,nw=dp.r,Ku=new Gr(32768);for(Ee=0;Ee<32768;++Ee)jn=(Ee&43690)>>1|(Ee&21845)<<1,jn=(jn&52428)>>2|(jn&13107)<<2,jn=(jn&61680)>>4|(jn&3855)<<4,Ku[Ee]=((jn&65280)>>8|(jn&255)<<8)>>1;var jn,Ee,Ja=(function(n,t,e){for(var i=n.length,s=0,r=new Gr(t);s<i;++s)n[s]&&++r[n[s]-1];var a=new Gr(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new Gr(1<<t);var l=15-t;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],h=t-n[s],u=a[n[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[Ku[u]>>l]=c}else for(o=new Gr(i),s=0;s<i;++s)n[s]&&(o[s]=Ku[a[n[s]-1]++]>>15-n[s]);return o}),Ka=new Wi(288);for(Ee=0;Ee<144;++Ee)Ka[Ee]=8;var Ee;for(Ee=144;Ee<256;++Ee)Ka[Ee]=9;var Ee;for(Ee=256;Ee<280;++Ee)Ka[Ee]=7;var Ee;for(Ee=280;Ee<288;++Ee)Ka[Ee]=8;var Ee,pp=new Wi(32);for(Ee=0;Ee<32;++Ee)pp[Ee]=5;var Ee;var R2=Ja(Ka,9,1);var C2=Ja(pp,5,1),Zu=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},xn=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},Ju=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},L2=function(n){return(n+7)/8|0},P2=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new Wi(n.subarray(t,e))};var I2=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],_n=function(n,t,e){var i=new Error(t||I2[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,_n),!e)throw i;return i},D2=function(n,t,e,i){var s=n.length,r=i?i.length:0,a=s*8,o=!e,l=t.i,c=o||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,m=t.d,x=t.m,p=t.n;if(!s||h&&!d)return o?new Wi(0):e.subarray(0,t.b||0);o&&(e=new Wi(s*3));var g=function(Pt){var ye=e.length;if(Pt>ye){var Ae=new Wi(Math.max(ye*2,Pt));Ae.set(e),e=Ae}};do{if(!d){h=xn(n,u,1);var _=xn(n,u+1,3);if(u+=3,_)if(_==1)d=R2,m=C2,x=9,p=5;else if(_==2){var w=xn(n,u,31)+257,v=xn(n,u+10,15)+4,S=w+xn(n,u+5,31)+1;u+=14;for(var C=new Wi(S),A=new Wi(19),L=0;L<v;++L)A[T2[L]]=xn(n,u+L*3,7);u+=v*3;for(var k=Zu(A),I=(1<<k)-1,O=Ja(A,k,1),L=0;L<S;){var G=O[xn(n,u,I)];u+=G&15;var b=G>>4;if(b<16)C[L++]=b;else{var q=0,H=0;for(b==16?(H=3+xn(n,u,3),u+=2,q=C[L-1]):b==17?(H=3+xn(n,u,7),u+=3):b==18&&(H=11+xn(n,u,127),u+=7);H--;)C[L++]=q}}var V=C.subarray(0,w),U=C.subarray(w);x=Zu(V),p=Zu(U),d=Ja(V,x,1),m=Ja(U,p,1)}else _n(1);else{var b=L2(u)+4,y=n[b-4]|n[b-3]<<8,M=b+y;if(M>s){l&&_n(0);break}c&&g(f+y),e.set(n.subarray(b,Math.min(M,b+e.length-f)),f),t.b=f+=y,t.p=u=M*8,t.f=h;continue}if(u>a){l&&_n(0);break}}c&&g(f+131072);for(var Q=(1<<x)-1,ct=(1<<p)-1,yt=u;;yt=u){var q=d[Ju(n,u)&Q],Gt=q>>4;if(u+=q&15,u>a){l&&_n(0);break}if(q||_n(2),Gt<256)e[f++]=Gt;else if(Gt==256){yt=u,d=null;break}else{var j=Gt-254;if(Gt>264){var L=Gt-257,z=lp[L];j=xn(n,u,(1<<z)-1)+fp[L],u+=z}var it=m[Ju(n,u)&ct],vt=it>>4;it||_n(3),u+=it&15;var U=A2[vt];if(vt>3){var z=cp[vt];U+=Ju(n,u)&(1<<z)-1,u+=z}if(u>a){l&&_n(0);break}c&&g(f+131072);var ht=f+j;if(f<U){var Wt=r-U,Xe=Math.min(U,ht);for(Wt+f<0&&_n(3);f<Xe;++f)e[f]=i[Wt+f]}for(;f<ht;++f)e[f]=e[f-U]}}t.l=d,t.p=yt,t.b=f,t.f=h,d&&(h=1,t.m=x,t.d=m,t.n=p)}while(!h&&(c||f<e.length));return f!=e.length&&o?P2(e,0,f):e.subarray(0,f)};var N2=new Wi(0);var U2=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&_n(6,"invalid gzip data");var t=n[3],e=10;t&4&&(e+=(n[10]|n[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!n[e++]);return e+(t&2)},F2=function(n){var t=n.length;return(n[t-4]|n[t-3]<<8|n[t-2]<<16|n[t-1]<<24)>>>0};function mp(n,t){var e=U2(n),i=n.length-e-8,s=F2(n);return(i<0||s>i*1032)&&_n(6,"invalid gzip data"),D2(n.subarray(e,-8),{i:2},t&&t.out||new Wi(s),t&&t.dictionary)}var k2=typeof TextDecoder<"u"&&new TextDecoder,O2=0;try{k2.decode(N2,{stream:!0}),O2=1}catch{}var vp=()=>window.__ASSETS||"assets/",ni={},yn={},Rc={};async function nn(n){let t=new Image;t.decoding="async",t.src=vp()+n+".webp";try{await t.decode()}catch{await new Promise((i,s)=>{t.complete&&t.naturalWidth?i():(t.onload=i,t.onerror=()=>s(new Error("missing "+n)))})}return t}var tf=document.createElement("canvas");function Ac(n,t,e,i,s,r=i,a=s){tf.width=r,tf.height=a;let o=tf.getContext("2d",{willReadFrequently:!0});return o.drawImage(n,t,e,i,s,0,0,r,a),o.getImageData(0,0,r,a).data}function Vr(n,t,e){let i=n,s=e?1024:4096;n.naturalWidth>s&&(i=document.createElement("canvas"),i.width=s,i.height=s*n.naturalHeight/n.naturalWidth,i.getContext("2d").drawImage(n,0,0,i.width,i.height));let r=new gi(i);return r.colorSpace=t?Ve:Fi,r.wrapS=r.wrapT=Ds,r.flipY=!1,r.anisotropy=_e.aniso,r.needsUpdate=!0,r}function ef(n,t,e,i,s=512){let a=new Uint8Array(s*s*4*t);for(let l=0;l<t;l++){let c=Ac(n,0,l*512,512,512,s,s);if(a.set(c,l*s*s*4),i){let h=Ac(i,0,l*512,512,512,s,s),u=l*s*s*4;for(let f=0;f<s*s;f++)a[u+f*4+3]=h[f*4]}}let o=new Fs(a,s,s,t);return o.format=Pi,o.type=Ti,o.colorSpace=e?Ve:Fi,o.wrapS=o.wrapT=Ds,o.minFilter=pn,o.magFilter=ci,o.generateMipmaps=!0,o.anisotropy=_e.aniso,o.needsUpdate=!0,o.onUpdate=()=>{o.source.data.data=null,o.onUpdate=null},o}function B2(n){let t=new DataView(n.buffer,n.byteOffset),e=t.getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(n.subarray(4,4+e))),s=n.byteOffset+4+e+(4-(e+4)%4)%4,r=n.buffer,a={},o=(l,c)=>{let h=new Se,u=l.n,f=new Uint16Array(r,s+l.o[0],u*3),d=new Float32Array(u*3),m=new Int8Array(r,s+l.o[1],u*3),x=new Int8Array(u*4);for(let p=0;p<u;p++)for(let g=0;g<3;g++)d[p*3+g]=f[p*3+g]*l.sc[g]+l.lo[g],x[p*4+g]=m[p*3+g];if(h.setAttribute("position",new pe(d,3)),h.setAttribute("normal",new pe(x,4,!0)),l.o[2]>=0){let p=new Int16Array(r,s+l.o[2],u*2),g=new Float32Array(u*2);for(let _=0;_<u*2;_++)g[_]=p[_]/512;h.setAttribute("aU",new pe(g,2))}return h.setAttribute("aC",new pe(new Uint8Array(r.slice(s+l.o[3],s+l.o[3]+u*4)),4,!0)),h.setAttribute("aM",new pe(new Uint8Array(r.slice(s+l.o[4],s+l.o[4]+u*4)),4,!0)),h.setIndex(new pe(l.w===2?new Uint16Array(r.slice(s+l.o[5],s+l.o[5]+l.ni*2)):new Uint32Array(r.slice(s+l.o[5],s+l.o[5]+l.ni*4)),1)),h.computeBoundingSphere(),h.computeBoundingBox(),h};for(let l in i){let c=i[l],h=c.l.map(u=>{let f={};for(let d in u)f[d]=o(u[d],d);return f});a[l]={...c,l:h,li:c.li||[],em:c.em||[]}}return a}async function gp(n){let t=window.__PACK==="json",e=await fetch(vp()+(t?n.replace(".bin",".json"):n));if(!e.ok)throw new Error("missing "+n);return mp(t?Uint8Array.from(atob((await e.json()).d),i=>i.charCodeAt(0)):new Uint8Array(await e.arrayBuffer()))}async function xp(n){let t=!!_e.small||!!window.__small,e=["jungle","temple","village","bamboo"],i=[],s=0,r=0,a=(o,l)=>{r+=o,i.push(l().then(c=>(s+=o,n&&n(s/r),c)))};a(7,async()=>{ni.surf=Vt.tSurf.value=ef(await nn("surf_c"),$u.length,!0,null,t?256:512)}),a(5,async()=>{ni.surfN=Vt.tSurfN.value=ef(await nn("surf_n"),$u.length,!1,null,t?256:512)}),a(8,async()=>{let[o,l]=await Promise.all([nn("leaf_c"),nn("leaf_a")]);ni.leaf=Vt.tLeaf.value=ef(o,tp.length,!0,l,t?256:512)});for(let o of e)a(3,async()=>{ni["path_"+o]=Vr(await nn(`path_${o}_c`),!0,t)}),a(2,async()=>{ni["pathN_"+o]=Vr(await nn(`path_${o}_n`),!1,t)}),a(3,async()=>{ni["g_"+o]=Vr(await nn(`g_${o}_c`),!0,t)}),a(2,async()=>{ni["gN_"+o]=Vr(await nn(`g_${o}_n`),!1,t)}),a(2,async()=>{let l=Vr(await nn("sky_"+o),!0);l.generateMipmaps=!1,l.minFilter=ci,l.wrapS=Ns,l.wrapT=Zi,l.anisotropy=1,ni["sky_"+o]=l}),a(2,async()=>{let[l,c]=await Promise.all([nn(`hill_${o}_c`),nn(`hill_${o}_a`)]),h=l.naturalWidth,u=l.naturalHeight,f=Ac(l,0,0,h,u),d=Ac(c,0,0,h,u);for(let x=3;x<f.length;x+=4)f[x]=d[x-3];let m=new ls(new Uint8Array(f.buffer),h,u,Pi);m.colorSpace=Ve,m.minFilter=m.magFilter=ci,m.wrapS=Ns,m.needsUpdate=!0,ni["hill_"+o]=m});a(1,async()=>{Vt.tNoise.value=ni.noise=Vr(await nn("noise"),!1),ni.noise.anisotropy=1}),a(8,async()=>{Object.assign(yn,B2(await gp("props.bin")))}),window.__NOCHAR||a(8,async()=>{let o=await gp("chars.bin");Rc.raw=o}),await Promise.all(i)}var _p={jungle:[-.62,.66,-.42],temple:[-.52,.3,-.8],village:[.42,.13,-.9],bamboo:[.33,.46,-.82]};function yp(){let n=new Re,t={sA:{value:null},sB:{value:null},hA:{value:null},hB:{value:null},uT:{value:0},uH:{value:0},uTime:Vt.uTime,uFogC:Vt.uFogC,uDark:{value:0},uGrade:Vt.uGrade,uLift:{value:0}},e=new se(new dn(900,48,24,0,Math.PI*2,0,Math.PI*.62),new tn({side:vi,depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:t,vertexShader:"varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D sA, sB, hA, hB; uniform float uT, uH, uTime, uDark, uLift; uniform vec3 uFogC; uniform vec4 uGrade; varying vec3 vD;
      void main(){ vec3 d = normalize(vD); float az = atan(d.x, -d.z) + uH, el = asin(clamp(d.y, -1.0, 1.0)) + uLift; const float R = 0.0174533;
        vec2 s = vec2(az / 3.14159265 + 0.5 + sin(uTime * 0.004) * 0.10, clamp((78.0 * R - el) / (83.0 * R), 0.002, 0.998)); vec2 h = vec2(az / 3.14159265 + 0.5, (27.0 * R - el) / (32.0 * R));
        vec3 c = texture2D(sA, s).rgb; if (uT > 0.001) c = mix(c, texture2D(sB, s).rgb, uT);
        if (h.y > 0.0) { h.y = min(h.y, 0.998); vec4 m = texture2D(hA, h); if (uT > 0.001) m = mix(m, texture2D(hB, h), uT); c = mix(c, m.rgb, m.a); }
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
        vec3 g = gl_FragColor.rgb; g = mix(g, uFogC, smoothstep(0.035, -0.035, el)); g = mix(g, uFogC, uDark); gl_FragColor.rgb = clamp(g, 0.0, 1.0); }`}));e.renderOrder=-1e3,e.frustumCulled=!1,n.add(e);let i=document.createElement("canvas");i.width=i.height=128;let s=i.getContext("2d"),r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.2,"rgba(255,255,255,0.45)"),r.addColorStop(.5,"rgba(255,255,255,0.12)"),r.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),Rt.glowTex=new Gi(i);let a=new wa(new Er({map:Rt.glowTex,color:16777215,blending:Xn,depthWrite:!1,depthTest:!1,toneMapped:!1,transparent:!0,opacity:.35}));a.renderOrder=-999,n.add(a);let o=new D(0,.5,-1),l=new D,c=new D,h={jungle:[1,.93,.74,.3,620],temple:[1,.76,.4,.55,900],village:[1,.5,.36,.55,850],bamboo:[.62,.76,1,.34,520]},u={group:n,sunDir:o,heading:0,set(f,d,m,x){t.sA.value=ni["sky_"+f],t.sB.value=ni["sky_"+d],t.hA.value=ni["hill_"+f],t.hB.value=ni["hill_"+d],t.uT.value=m,t.uDark.value=x,l.set(..._p[f]),c.set(..._p[d]),this.base=l.lerp(c,m).normalize().clone();let p=h[f],g=h[d],_=b=>p[b]+(g[b]-p[b])*m;a.material.color.setRGB(_(0),_(1),_(2)),a.material.opacity=_(3)*(1-x),a.scale.setScalar(_(4)),this.turn(this.heading)},turn(f){this.heading=f,t.uH.value=f,this.base&&(o.copy(this.base).applyAxisAngle(z2,f),a.position.copy(o).multiplyScalar(800))}};return Rt.scene.add(n),Rt.sky=u,u}var z2=new D(0,1,0);var bp=n=>new Ht(n),H2={jungle:[7331e3,2067598,.93],temple:[7131064,1997952,.9],village:[9425112,3371164,.93],bamboo:[2576506,531002,.96],onsen:[11069152,7129292,.99]},nf={},Cc="attribute vec4 aW; varying vec4 vW;",Lc="vW = aW;",bn={};function Mp(n){if(nf[n])return nf[n];let[t,e,i]=H2[n];return nf[n]=Pe(new oi({transparent:!0,depthWrite:!1}),"water",{uniforms:{uWa:{value:bp(t)},uWb:{value:bp(e)},uOp:{value:i},uMilk:{value:n==="onsen"?1:0},tNoise:Vt.tNoise,uSunW:Vt.uSunW},vhead:Cc,vbegin:Lc,fhead:"varying vec4 vW; uniform vec3 uWa, uWb, uSunW; uniform float uOp, uMilk; uniform sampler2D tNoise;",after:`vec2 p = vec2(vT.x, -(vT.z - uDist)); float fl = uTime * vW.z; vec3 na = texture2D(tNoise, vec2(p.x * 0.150, p.y * 0.095 - fl * 0.14)).rgb, nb = texture2D(tNoise, vec2(p.x * 0.33 + 0.3, p.y * 0.21 - fl * 0.27)).rgb;
      vec2 g = (na.xy + nb.xy - 1.0) * (0.75 + 1.2 * vW.w); vec3 n = normalize((viewMatrix * vec4(normalize(vec3(g.x, 1.0, -g.y)), 0.0)).xyz), V = normalize(vViewPosition), R = reflect(-V, n), sv = (viewMatrix * vec4(uSunW, 0.0)).xyz; float ry = abs(dot(R, viewMatrix[1].xyz)), fr = 0.03 + 0.72 * pow(1.0 - max(dot(n, V), 0.0), 3.5);
      float dp = clamp(vW.x / 1.0, 0.0, 1.0); vec3 amb = uSkyC * 0.55 + uSunC * 0.085; vec3 col = mix(uWa, uWb, smoothstep(0.05, 0.9, dp)) * amb; col += uWa * uSunC * 0.05 * smoothstep(0.48, 0.75, na.z * 0.6 + nb.z * 0.5); col = mix(col, envC(ry), fr * (1.0 - 0.5 * uMilk));
      col += uSunC * 0.55 * pow(max(dot(R, sv), 0.0), 220.0); for (int i = 0; i < 6; i++) { if (i >= uLN) break; vec3 L = uLP[i].xyz - vT; float d2 = dot(L, L); vec3 lv = (viewMatrix * vec4(L * inversesqrt(d2), 0.0)).xyz; col += uLC[i] * 0.55 * pow(max(dot(R, lv), 0.0), 26.0) / (1.0 + d2 * 0.05) + uWa * uLC[i] * 0.10 / (1.0 + d2 * 0.5); }
      float shore = 1.0 - smoothstep(0.0, 0.55, vW.y + (nb.z - 0.5) * 0.5), nc = texture2D(tNoise, vec2(p.x * 0.62 + 0.1, p.y * 0.22 - fl * 0.42)).z, fm = na.z * 0.40 + nb.z * 0.35 + nc * 0.35, foam = smoothstep(0.80, 1.02, fm + shore * 0.26 + (vW.w - 0.1) * 0.50) * (1.0 - 0.75 * uMilk); col = mix(col, (uSkyC * 0.9 + uSunC * 0.22) * vec3(0.95, 1.0, 1.0), foam * 0.88);
      outgoingLight = col; diffuseColor.a = clamp(mix(0.42 + 0.5 * uMilk, uOp, smoothstep(0.0, 0.8, dp)) + fr * 0.4 + foam * 0.5, 0.0, 1.0) * smoothstep(0.0, 0.10, vW.y + 0.08);`})}function wp(){bn.fall=Pe(new oi({transparent:!0,depthWrite:!1,forceSinglePass:!0,side:Le}),"fall",{uniforms:{tNoise:Vt.tNoise},vhead:Cc,vbegin:Lc,fhead:"varying vec4 vW; uniform sampler2D tNoise;",after:"float v = vW.y, t = uTime; float a = texture2D(tNoise, vec2(vW.x * 0.9 + 0.1, v * 0.30 - t * 0.55)).z, b = texture2D(tNoise, vec2(vW.x * 2.3 + 0.5, v * 0.55 - t * 0.95)).z, c = texture2D(tNoise, vec2(vW.x * 5.0, v * 0.7 - t * 1.3)).z; float s = a * 0.45 + b * 0.35 + c * 0.25; vec3 lit = uSkyC * 0.75 + uSunC * 0.20; outgoingLight = mix(vec3(0.36, 0.66, 0.72), vec3(1.0), smoothstep(0.38, 0.66, s + 0.12 * v)) * lit; float ed = smoothstep(0.0, 0.16, vW.x + (b - 0.5) * 0.12) * smoothstep(1.0, 0.84, vW.x + (a - 0.5) * 0.12); diffuseColor.a = ed * clamp(0.55 + 0.75 * smoothstep(0.35, 0.6, s), 0.0, 0.97) * smoothstep(1.0, 0.93, vW.z);"}),bn.shaft=Pe(new oi({transparent:!0,depthWrite:!1,forceSinglePass:!0,side:Le,blending:Xn,toneMapped:!1}),"shaft",{nofog:1,vhead:Cc,vbegin:Lc,fhead:"varying vec4 vW;",after:"float u = abs(vW.x * 2.0 - 1.0), k = pow(1.0 - u, 1.6) * smoothstep(0.0, 0.25, vW.y) * smoothstep(1.0, 0.45, vW.y); k *= 0.55 + 0.45 * n2(vec2(vW.x * 4.0 + vW.z * 9.0, uTime * 0.10 + vW.z * 5.0)); k *= smoothstep(6.0, 17.0, vFogD) * exp(-pow(vFogD * uFogD.x, uFogD.y)); k *= smoothstep(58.0, 22.0, vFogD); outgoingLight = normalize(uSunC + 0.001) * 0.72 * k * vW.w; diffuseColor.a = 1.0;"}),bn.mist=Pe(new oi({transparent:!0,depthWrite:!1,forceSinglePass:!0,side:Le,toneMapped:!1}),"mist",{nofog:1,uniforms:{tNoise:Vt.tNoise},vhead:Cc,vbegin:Lc,fhead:"varying vec4 vW; uniform sampler2D tNoise;",after:"vec2 q = vW.xy; float a = texture2D(tNoise, vec2(vT.x, -(vT.z - uDist)) * 0.035 + vec2(uTime * 0.012, vW.z)).z, b = texture2D(tNoise, vec2(vT.x, -(vT.z - uDist)) * 0.09 - vec2(uTime * 0.02, vW.z)).z; float e = smoothstep(0.0, 0.3, q.x) * smoothstep(1.0, 0.7, q.x) * smoothstep(0.0, 0.3, q.y) * smoothstep(1.0, 0.7, q.y); outgoingLight = uFogC * 1.06; diffuseColor.a = e * smoothstep(0.34, 0.72, a * 0.6 + b * 0.45) * vW.w * smoothstep(2.0, 12.0, vFogD);"});let n=(t="")=>`mvPosition.xy += position.xy * aS.xy; ${t} gl_Position = projectionMatrix * mvPosition;`;bn.halo=Pe(new oi({transparent:!0,depthWrite:!1,blending:Xn,toneMapped:!1}),"halo",{nofog:1,uniforms:{tGlow:{value:Rt.glowTex}},vhead:"attribute vec2 aS; varying vec2 vQ; varying vec3 vI;",vbegin:"vQ = position.xy * 0.5 + 0.5; vI = instanceColor; transformed = vec3(0.0);",vend:n(),fhead:"varying vec2 vQ; varying vec3 vI; uniform sampler2D tGlow;",after:"float r = length(vQ - 0.5) * 2.0, k = pow(max(1.0 - r, 0.0), 2.2) * 1.1; outgoingLight = vI * k * (0.35 + 0.4 * uGlow) * exp(-pow(vFogD * uFogD.x * 0.7, uFogD.y)) * mix(0.25, 1.0, smoothstep(75.0, 14.0, vFogD)); diffuseColor.a = 1.0;"}),bn.fire=Pe(new oi({transparent:!0,depthWrite:!1,blending:Xn,toneMapped:!1,forceSinglePass:!0,side:Le}),"fire",{nofog:1,uniforms:{tNoise:Vt.tNoise},vhead:"attribute vec2 aS; varying vec2 vQ; varying float vSd;",vbegin:"vQ = position.xy * 0.5 + 0.5; vSd = instanceColor.r; transformed = vec3(0.0);",vend:n("mvPosition.y += aS.y * 0.72;"),fhead:"varying vec2 vQ; varying float vSd; uniform sampler2D tNoise;",after:"vec2 q = vQ; float t = uTime * 1.25 + vSd * 7.0; float a = texture2D(tNoise, vec2(q.x * 0.55 + vSd, q.y * 0.42 - t * 0.55)).z, b = texture2D(tNoise, vec2(q.x * 1.2 - vSd, q.y * 0.8 - t * 0.95)).z; float x = (q.x - 0.5) * 2.0 + (a - 0.5) * 0.9 * q.y; float w = 0.62 * pow(1.0 - q.y, 0.62) * smoothstep(0.0, 0.12, q.y) + 0.02; float f = smoothstep(w, w * 0.2, abs(x)) * smoothstep(1.0, 0.35, q.y + (b - 0.5) * 0.9); f = clamp(f * (0.55 + 0.9 * b), 0.0, 1.0); outgoingLight = mix(vec3(1.0, 0.16, 0.02), vec3(1.0, 0.86, 0.42), smoothstep(0.25, 0.8, f)) * f * 1.35; diffuseColor.a = 1.0;"})}var G2=()=>{let n=new Li(2,2);return n.deleteAttribute("uv"),n};function sf(n,t){let e=G2(),i=new Se;for(let l in e.attributes)i.setAttribute(l,e.attributes[l]);i.setIndex(e.index);let s=new Hi(i,t,n.length),r=new zt,a=new Ht,o=new Float32Array(n.length*2);return n.forEach((l,c)=>{s.setMatrixAt(c,r.makeTranslation(l[0],l[1],l[2])),s.setColorAt(c,a.set(l[3])),o[c*2]=l[4],o[c*2+1]=l[5]??l[4]}),i.setAttribute("aS",new Ke(o,2)),s.frustumCulled=!1,s.renderOrder=8,s}function Pc(n,t,e){let i=[],s=[],r=[];for(let o=0;o<=t;o++)for(let l=0;l<=n;l++){let c=e(l/n,o/t);i.push(c[0],c[1],c[2]),s.push(c[3],c[4],c[5],c[6])}for(let o=0;o<t;o++)for(let l=0;l<n;l++){let c=o*(n+1)+l;r.push(c,c+1,c+n+2,c,c+n+2,c+n+1)}let a=new Se;return a.setAttribute("position",new jt(i,3)),a.setAttribute("normal",new jt(new Float32Array(i.length),3)),a.setAttribute("aW",new jt(s,4)),a.setIndex(r),a}var Yt=43.2,ke=At/2,Sp=(n,t,e)=>t*Math.sin(n/Yt*$t)+e*(Math.sin(n/Yt*$t*2+1)-.8415),af=(n,t=6)=>ot(0,-t,n)*ot(-Yt,-Yt+t,n),Xi={},Tp={jungle:[["j_gate","j_deep","j_grove","j_falls*","j_river*","j_rapid*","j_bridge*","j_river!","j_out!","j_log","j_deep2","j_gorge","j_ride0","j_ride1","j_ride2","j_ride3","j_clear","j_endx"],["j_gate","j_clear","j_gorge","j_deep2","j_falls*","j_rapid*","j_river*","j_out*","j_log","j_grove","j_ride0","j_ride2","j_ride1","j_ride3","j_deep","j_kapok","j_grove","j_endx"]],temple:[["t_gate","t_ruins","t_court","t_garden","t_canyon","t_ruins2","t_corr","t_treasure","t_corr","t_garden","t_colossus","t_court","t_mine0","t_mine1","t_mine2","t_mine3","t_ruins","t_endx"],["t_gate","t_garden","t_colossus","t_ruins2","t_corr","t_treasure","t_corr","t_court","t_mine0","t_mine2","t_mine1","t_mine3","t_canyon","t_ruins","t_garden","t_colossus","t_court","t_endx"]],village:[["v_gate","v_street","v_market","v_sakura","v_onsen","v_bridge","v_street2","v_arcade","v_market","v_garden","v_shrine","v_zip0","v_zip1","v_zip2","v_zip3","v_street","v_onsen","v_endx"],["v_gate","v_market","v_arcade","v_street2","v_garden","v_sakura","v_zip0","v_zip2","v_zip1","v_zip3","v_onsen","v_street","v_bridge","v_shrine","v_market","v_sakura","v_street2","v_endx"]],bamboo:[["b_gate","b_grove","b_glow","b_torii","b_shrine","b_pond","b_pond2","b_bridge","b_arch","b_grove","b_boat0","b_boat1","b_boat2","b_boat3","b_glow","b_torii","b_shrine","b_endx"],["b_gate","b_arch","b_shrine","b_glow","b_bridge","b_boat0","b_boat2","b_boat1","b_boat3","b_torii","b_grove","b_pond","b_pond2","b_arch","b_glow","b_shrine","b_torii","b_endx"]]},Ft=(n,t,e,i)=>{Xi[n]={b:t,...e,f:i}},Ic=(n,t)=>e=>{let i=e();return[0,1,2].reduce((s,r)=>s<<8|Math.round(lt(n>>16-8*r&255,t>>16-8*r&255,i)),0)},Ie=Ic(16777215,13163680),Dc=Ic(16777215,13156532);function Jn(n,t={}){let e=t.n??1,i=t.side??0;n.sc(["jtree1","jtree2","jtree3"],Math.round(9*e),i,t.x0??8.5,22,.85,1.3,{t:Ie,r:1.7,even:1}),n.sc(["jtree1","jtree2"],Math.round(7*e),i,22,42,1.1,1.6,{t:Ie,r:1.6}),n.sc(["palm1","palm2"],Math.round(3*e),i,5.6,10,.85,1.15,{t:Ie,r:1,tilt:.05})}function Un(n,t={}){let e=t.n??1,i=t.side??0;n.sc(["fern1","fern1","fern2"],Math.round(9*e),i,4.3,11,.8,1.35,{t:Ie,r:.45,pow:1.4}),n.sc(["monstera","elephant","banana","caladium"],Math.round(6*e),i,4.7,10.5,.85,1.3,{t:Ie,r:.6,pow:1.2}),n.sc(["bush1","bush2","bush3"],Math.round(6*e),i,4.9,14,.8,1.35,{t:Ie,r:.7}),n.sc(["rock1","rock2","rock3"],Math.round(4*e),i,4.6,14,.4,1,{t:Dc,r:.9,dy:-.12}),n.sc(["fl_pink","fl_gold","fl_white","fl_purple","fl_blue"],Math.round(7*e),i,4,6.2,.95,1.5,{r:.3}),n.sc(["shroom1","shroom2"],Math.round(2*e),i,4.1,7,.9,1.4,{r:.25}),n.sc("pebbles",5,0,3.75,4.3,.8,1.4,{r:.1}),n.sc("tuftcard",Math.round(9*e),i,8,24,1.2,2,{r:.3})}var qi=(n,t=-20)=>{n.fa("butterfly",5,1.2,t,{n:4}),n.fa("butterfly",-5,1.3,t-12,{n:3}),n.fa("bird",0,9,t,{n:4})},Di=(n,t=4)=>{for(let e=0;e<t;e++)n.shaft(n.R()<.5?n.R.range(-10,-3):n.R.range(6,13),-4-e*(36/t),n.R.range(1.4,2.8),12,n.R.range(.45,.85))};Ft("home","jungle",{straight:!0,level:!0,xin:1,home:1,h:(n,t,e)=>lt(e,.05,ot(24,14,Math.abs(n))*ot(3.4,4,Math.abs(n))*ot(-Yt,-Yt+9,t)*ot(1,-5,t)),wet:(n,t)=>Math.hypot((n+9.2)/3.4,(t+13)/2.8)<1.05},n=>{n.put("onsen",-9.2,-13,.3,1.15,{y:.02,keep:4.2}),n.water("onsen",-12.5,-5.9,-10.3,-15.7,.15,{flow:.12,rough:0,nx:14,nz:12,shore:(e,i)=>(1-Math.hypot((e+9.2)/3.2,(i+13)/2.6))*3});let t=n.o.stage||0;n.put("parasol",5.8,-7,-.5,1,{keep:1.4}),n.put("toro",4.3,-11.5),n.put("toro",-4.3,-19.5),n.put("lanternpost",-4.7,-4.6,.6),n.put("lanternpost",4.6,-28,At-.6),n.put("bucket",-5.9,-11.2,.4,1.2),n.put("fence_b",-13.6,-8.6,.9),n.put("fence_b",-10.7,-6.4,.45),n.put("gate_jungle",0,-39.5,0,1,{y:0,keep:1}),t>=1?(n.put("sakura1",-6.6,-21.5,.4,1,{keep:1.6}),n.put("sakura2",7.6,-12.6,1.4,.92,{keep:1.6})):(n.put("palm1",-7,-22,0,1,{keep:1}),n.put("palm3",7.6,-12.8,1,.9,{keep:1})),t>=2&&(n.put("stall1",6.6,-23.5,-.8,.95,{keep:2}),n.put("sakebarrels",8.9,-27,-.6,.85,{keep:1})),t>=3&&n.put("house3",12,-16.5,-.75,.92,{keep:5}),t>=4&&(n.put("lanternstring",0,-24,0,1,{sy:1.14}),n.put("lanternstring",0,-33,0,1,{sy:1.14})),t>=5&&n.put("house1",-13.5,-27,.75,.9,{keep:5}),t>=6&&(n.put("koinobori",16.5,-26,.4,.95),n.put("house2",13.5,-34,-.6,.9,{keep:5})),t>=7&&n.put("pagoda",-20,-38,.5,.8,{keep:5}),t>=8?(n.put("statue_gold",-5.4,-30.5,.5,1.25,{keep:1.4}),n.put("statue_gold",5.4,-34.5,-.5,1.25,{keep:1.4})):n.put("statue",5.6,-36,-.35,.62,{keep:1}),n.sc(["azalea","bush1","bush3"],12,0,5,17,.7,1.15,{t:Ie,r:.7}),n.sc(["fl_pink","fl_gold","fl_white","fl_purple"],18,0,4,8.5,.95,1.5,{r:.3}),n.sc(["jtree1","jtree2","jtree3"],12,0,18,40,.95,1.4,{t:Ie,r:1.6}),n.sc(["palm1","palm3"],5,0,9,17,.8,1.05,{r:1,z1:-Yt}),n.sc(["rock1","rock2"],5,0,5,14,.35,.7,{t:Dc,r:.8,dy:-.1}),n.fa("butterfly",5,1.2,-9,{n:4}),n.fa("butterfly",-5,1.3,-20,{n:3}),n.fa("bird",0,9,-26,{n:4}),Di(n,3),n.grassK=1});Ft("j_gate","jungle",{straight:!0,level:!0,gate:!0,xin:1},n=>{n.put("gate_jungle",0,-5.5,0,1,{y:0,keep:1}),n.put("kapok",-12,-14,.5,1,{keep:3}),Jn(n,{n:.9}),Un(n,{n:1.1}),qi(n),Di(n)});Ft("j_deep","jungle",{},n=>{n.put("kapok",9.6,-12,1.2,.95,{keep:3}),n.put("kapok",-10.5,-31,2.4,1.05,{keep:3}),n.put("log",-6.2,-8,.5,1.1,{keep:1.4}),Jn(n,{n:1.1}),Un(n,{n:1.35}),n.sc("heliconia",4,0,4.7,8,.9,1.3,{r:.6}),qi(n),Di(n,5)});Ft("j_deep2","jungle",{},n=>{n.put("cliff1",-17.5,-16,.8,1,{keep:6}),n.put("stump",5.3,-10,0,1.1,{keep:.8}),n.put("log",6.4,-30,-.9,1.2,{keep:1.5}),Jn(n),Un(n,{n:1.3}),n.sc("shroom1",5,0,4.2,7,1.1,1.8,{r:.4}),qi(n),Di(n,5)});Ft("j_kapok","jungle",{},n=>{for(let[t,e,i]of[[-9.4,-8,.4],[9.8,-17,1.9],[-10.6,-27,3.1],[9.4,-36,5]])n.put("kapok",t,e,i,1,{keep:3});Un(n,{n:1.6}),n.sc(["jtree1","jtree2"],10,0,17,38,1,1.5,{t:Ie,r:1.6}),n.sc("heliconia",5,0,4.7,8,.9,1.3,{r:.6}),qi(n),Di(n,6)});Ft("j_grove","jungle",{},n=>{n.sc("banana",14,0,5.2,13,1,1.55,{t:Ie,r:.9}),n.sc(["palm1","palm2","palm3"],10,0,5.6,14,.9,1.2,{t:Ie,r:1.1,tilt:.06}),Jn(n,{n:.6,x0:13}),Un(n,{n:1}),n.sc("caladium",7,0,4.4,7,1,1.5,{r:.5}),qi(n),Di(n,3)});Ft("j_clear","jungle",{h:(n,t,e)=>lt(e,.12+.35*ot(8,20,Math.abs(n)),ot(24,14,Math.abs(n))*ot(0,-8,t)*ot(-Yt,-Yt+8,t))},n=>{n.sc(["fl_pink","fl_gold","fl_white","fl_purple","fl_blue"],46,0,4,14,1,1.7,{r:.3,pow:1.2}),n.sc(["azalea","bush1","bush3"],9,0,6,16,.8,1.3,{t:Ie,r:.8}),n.sc(["jtree1","jtree3"],9,0,17,34,.9,1.4,{t:Ie,r:1.6}),n.sc(["rock1","rock2"],4,0,6,14,.5,1,{r:.9,dy:-.1}),n.sc("palm1",3,0,7,13,.9,1.1,{r:1}),n.sc("fern1",6,0,4.4,10,.9,1.3,{t:Ie}),n.fa("butterfly",6,1.1,-10,{n:6}),n.fa("butterfly",-6,1.2,-20,{n:6}),n.fa("butterfly",5,1.2,-32,{n:5}),n.fa("capy",8.5,0,-15,{ry:-2.2,m:"idle"}),n.fa("capy",10.4,0,-16.6,{ry:-1.2,m:"idle",baby:1}),Di(n,3),n.grassK=1.25});var V2=(n,t={})=>{n.water("jungle",0,0,0,-Yt,-.3,{follow:1,flow:t.flow??1,rough:t.rough??.12,nz:20,shore:(e,i)=>{let s=n.river(i);return s.w-Math.abs(e-s.x)+.3}}),n.sc("riverrock",t.rocks??7,1,6.4,13.5,.4,1.1,{m:-9,dy:0,r:.7,y:0})},Nc=(n,t={})=>{n.sc("reeds",t.reeds??7,1,4.9,6.2,.8,1.15,{m:-1,r:.4}),n.sc("reeds",6,1,13.4,14.8,.9,1.25,{m:-1,r:.4})},Ep=n=>{Jn(n,{side:-1,n:.75}),Un(n,{side:-1,n:.95}),n.sc(["jtree1","jtree2","jtree3"],8,1,16.5,36,.9,1.4,{t:Ie,r:1.6}),n.sc(["palm1","palm2"],3,1,15.5,19,.9,1.2,{r:1}),n.sc(["fern1","elephant","bush1","monstera"],9,1,14.6,20,.8,1.3,{t:Ie,r:.6}),n.sc(["fl_pink","fl_gold","fl_blue","fl_white"],5,1,3.95,4.8,.9,1.3,{r:.25}),n.sc("fern1",3,1,4.1,4.9,.6,.85,{t:Ie,r:.3})},of=(n,t,e=7,i=12.6)=>{for(let s=0;s<t;s++)n.put("lily",lt(e,i,n.R()),-2-(s+n.R())*(39/t),n.R()*6,n.R.range(.9,1.4),{y:-.285})};Ft("j_falls","jungle",{edge:"NR",flip:!0,river:(n,t)=>({x:(t.flip?-1:1)*lt(16,9.8,ot(-15,-36,n)),w:3.9+1.6*ot(-26,-16,n),k:ot(-8.5,-13.5,n)})},n=>{n.put("fallcliff",17.2,-8.2,-.38,1.05,{nf:0,y:-.7,keep:9}),n.put("cliff2",27,-15,-1.1,1.05,{y:-.4,keep:5}),n.fall(16.8,8.6,-.3,-9.7,3.7,{ry:-.38,out:1.2}),n.water("jungle",0,0,-10,-Yt,-.3,{follow:1,flow:1,rough:(t,e)=>.15+.85*ot(-20,-11,e),nz:18,shore:(t,e)=>{let i=n.river(e);return i.w-Math.abs(t-i.x)+.3}});for(let[t,e,i]of[[11.6,-16.5,.8],[13,-22,.6],[8.6,-30,.7],[11.6,-36,.9],[19.5,-14,1]])n.put("riverrock",t,e,e,i,{y:-.75});Jn(n,{side:-1,n:.8}),Un(n,{side:-1,n:1}),n.sc(["fern1","monstera","elephant","bush1"],8,1,4.6,9,.8,1.3,{t:Ie,r:.6,z1:-20}),n.sc(["jtree1","jtree2"],5,1,18,34,1,1.4,{t:Ie,r:1.6,z0:-22}),Nc(n,{reeds:4}),of(n,3,9,12),n.spot("rainbow",14,2,-12),qi(n,-26),Di(n,4)});var Uc=n=>n.flip?-1:1;Ft("j_river","jungle",{edge:"RR",flip:!0,river:(n,t)=>({x:Uc(t)*(9.8+Sp(n,.9,.35)),w:3.9})},n=>{V2(n,{rocks:4}),Nc(n),of(n,9),Ep(n),n.fa("swim",9.8,-.3,-13,{ry:2.6}),n.fa("swim",11.2,-.3,-15.4,{ry:-2.4}),n.fa("swim",9,-.3,-16.2,{ry:1.2,baby:1}),n.fa("frog",8.2,-.24,-27,{}),n.fa("frog",11.4,-.24,-33,{}),n.fa("dragonfly",9.5,.5,-24,{n:3}),qi(n),Di(n,3)});Ft("j_rapid","jungle",{edge:"RR",flip:!0,river:(n,t)=>({x:Uc(t)*(9.8+Sp(n,-.7,.5)),w:3.9})},n=>{n.water("jungle",0,0,0,-Yt,-.3,{follow:1,flow:1.7,rough:(t,e)=>.2+.6*Math.sin(Tt(-e/Yt,0,1)*At),nz:20,shore:(t,e)=>{let i=n.river(e);return i.w-Math.abs(t-i.x)+.3}});for(let t=0;t<13;t++)n.put(["riverrock","rock1","rock2"][t%3],7+n.R()*6,-3-t*2.9,t,n.R.range(.35,1),{y:-.8});n.put("log",9.6,-20,.5,1.4,{y:-.35}),Nc(n,{reeds:4}),Ep(n),n.fa("fish",9.6,-.3,-12,{}),n.fa("fish",10.5,-.3,-30,{}),qi(n),Di(n,4)});Ft("j_bridge","jungle",{edge:"RL",flip:!0,cross:!0,bridge:!0,straight:!0,level:!0,path:[[0,-7.2],[-36,-Yt]],h:(n,t,e)=>lt(e,.12,ot(14,9,Math.abs(n))*af(t)),river:(n,t)=>({x:Uc(t)*9.8*Math.cos(Tt(-n,0,Yt)/Yt*At),w:3.9+1.7*Math.sin(Tt(-n,0,Yt)/Yt*At),bed:-1.25-.4*Math.sin(Tt(-n,0,Yt)/Yt*At)})},n=>{n.water("jungle",0,0,0,-Yt,-.42,{follow:1,flow:.8,rough:.12,nz:26,nx:14,shore:(t,e)=>{let i=n.river(e);return i.w-Math.abs(t-i.x)+.3}});for(let t=0;t<4;t++)n.put("ropebridge",0,-7.2-t*7.2,0,1,{y:0});n.sc(["jtree1","jtree2","jtree3"],14,0,12,36,.9,1.4,{t:Ie,r:1.7}),n.sc(["fern1","monstera","elephant","bush1","fern2"],22,0,4.4,14,.8,1.3,{t:Ie,r:.6,m:1.4}),n.sc(["palm1","palm2"],4,0,6,13,.9,1.2,{r:1,m:1.6}),n.sc("reeds",9,0,3,13,.8,1.2,{m:-.9,r:.4});for(let[t,e]of[[4.6,-16],[-3.2,-25],[1.4,-20.5],[6,-11],[-6.6,-31],[5.2,-18.5]])n.put("lily",t,e,t,1.2,{y:-.4});n.fa("swim",-5.6,-.42,-25.5,{ry:.6}),n.fa("frog",4.6,-.34,-16,{}),n.fa("koi",1.5,-.55,-21,{n:5}),qi(n,-15),Di(n,3)});Ft("j_out","jungle",{edge:"RN",flip:!0,river:(n,t)=>({x:Uc(t)*lt(9.8,46,Math.pow(ot(-6,-40,n),1.6)),w:3.9,k:ot(-Yt+1,-Yt+8,n)})},n=>{n.water("jungle",0,0,0,-Yt+3,-.3,{follow:1,flow:1,rough:.15,nz:18,shore:(t,e)=>{let i=n.river(e);return i.w-Math.abs(t-i.x)+.3}}),Nc(n,{reeds:4}),Jn(n,{side:-1,n:.9}),Un(n,{side:-1,n:1}),n.sc(["jtree1","jtree2","jtree3","palm1"],12,1,7,34,.9,1.3,{t:Ie,r:1.7,m:1.5}),n.sc(["fern1","monstera","elephant","bush2","heliconia"],14,1,4.5,12,.8,1.3,{t:Ie,r:.6,m:1.2}),of(n,3,8,12),qi(n),Di(n,4)});Ft("j_log","jungle",{tunnel:!0,straight:!0,dark:[-14,-30,0].map((n,t)=>t===2?.42:-n)},n=>{n.put("logtunnel",0,-14,0,1.12,{y:0,keep:5}),n.light(0,3.4,-19,16767120,8,.7),n.light(0,3.4,-26,16767120,8,.7),n.put("kapok",-12.5,-8,1,.9,{keep:3}),Jn(n,{n:.9,x0:9.5}),Un(n,{n:1.1}),n.sc(["shroom1","shroom2"],10,0,4.4,7.5,1.3,2.4,{r:.4}),qi(n,-8),Di(n,3)});var Ap=(n,t,e,i=3.4)=>(s,r,a)=>lt(a,-e+1.2*Math.sin(s*.5),ot(n+i*.5,n-i*.5,r+.7*Math.sin(s*.4))*ot(t-i*.5,t+i*.5,r+.7*Math.sin(s*.3+2)));Ft("j_gorge","jungle",{cross:!0,bridge:!0,straight:!0,level:!0,path:[[0,-7.2],[-36,-Yt]],h:Ap(-7.6,-35.6,11),nograss:(n,t)=>t<-5&&t>-38},n=>{for(let t=0;t<4;t++)n.put("ropebridge",0,-7.2-t*7.2,0,1,{y:0});n.water("jungle",-58,58,-8,-36,-9.6,{nx:26,nz:10,flow:.9,rough:.35,shore:(t,e)=>Math.min(-9-e,e+34.5)});for(let[t,e,i]of[[-15,-35.5,0],[17,-35.8,0],[-30,-35,0],[31,-36,0]])n.put(t>0?"cliff1":"cliff2",t,e,i,1.15,{y:-9.6,keep:.1});n.fall(-22.5,1.2,-9.6,-34.2,5,{out:1.4}),n.fall(24,.8,-9.6,-34.6,3.6,{out:1.4}),n.mist(-40,40,-9,-35,-7.4,.7),n.sc(["jtree1","jtree2","jtree3"],9,0,8,34,.9,1.4,{t:Ie,r:1.7,z0:-37.5,z1:-Yt}),n.sc(["jtree1","jtree3","palm1"],6,0,7,30,.9,1.3,{t:Ie,r:1.6,z1:-4.5}),n.sc(["fern1","monstera","elephant","bush1"],14,0,4.4,14,.8,1.3,{t:Ie,r:.6,z1:-5}),n.sc(["fern1","monstera","elephant","bush1"],14,0,4.4,14,.8,1.3,{t:Ie,r:.6,z0:-38}),n.fa("bird",0,3,-20,{n:7}),n.fa("bird",14,-2,-24,{n:4})});var Fc={cross:!0,ride:["log"],nopath:!0,nograss:()=>!1,river:()=>({x:0,w:5.6,bed:-1.7})},kc=(n,t=0,e=-Yt)=>{n.water("jungle",-7,7,t,e,-.5,{nx:14,nz:Math.round((t-e)/1.8),flow:2.2,rough:.24,shore:i=>5.9-Math.abs(i)}),n.sc(["jtree1","jtree2","jtree3","palm1","palm2"],16,0,9.5,30,.9,1.4,{t:Ie,r:1.7}),n.sc(["fern1","monstera","elephant","bush1","fern2","banana"],20,0,7.3,14,.8,1.4,{t:Ie,r:.7}),n.sc("reeds",12,0,5.9,7.2,.9,1.3,{m:-1.6,r:.4,z0:t,z1:e}),n.sc(["rock1","rock2","riverrock"],7,0,5.7,7.6,.6,1.3,{m:-2,r:.8,dy:-.2,z0:t,z1:e}),qi(n),Di(n,4)};Ft("j_ride0","jungle",{...Fc,nopath:!1,ride:["log",13,Yt],straight:!0,level:!0,path:[[0,-8.6]],river:n=>({x:0,w:5.6,bed:-1.7,k:ot(-7.4,-10.4,n)})},n=>{n.put("dock",0,-8.4,0,1,{y:0}),kc(n,-8,-Yt),n.put("lanternpost",4.6,-6,At-.4),n.put("banner",-4.6,-6.5)});Ft("j_ride1","jungle",Fc,n=>{n.put("fallcliff",15.5,-17,-.95,1,{y:-.8,keep:8}),n.fall(14.8,8,-.5,-17.6,3.5,{ry:-.95,out:1.3}),kc(n),n.fa("swim",-5.2,-.5,-30,{ry:1.4})});Ft("j_ride2","jungle",{...Fc,low:!0},n=>{for(let[t,e,i]of[[-11.5,-10,.9],[11.8,-20,-.9],[-11.5,-33,1.1]])n.put("kapok",t,e,i,.9,{keep:3});n.put("gate_jungle",0,-22,0,1.12,{y:-.6}),kc(n),n.fa("frog",5.5,-.42,-12,{})});Ft("j_ride3","jungle",{...Fc,nopath:!1,ride:["log",0,28.2],straight:!0,level:!0,path:[[-34.6,-Yt]],river:n=>({x:0,w:5.6,bed:-1.7,k:ot(-35.6,-32.6,n)})},n=>{n.put("dock",0,-30,0,1,{y:0}),kc(n,0,-35),n.put("lanternpost",4.6,-36,At-.4)});Ft("j_endx","jungle",{xout:1,level:!0},n=>{Jn(n,{n:.9}),Un(n,{n:1.1}),n.put("columnb",6.4,-31,.4,1,{keep:1.2}),n.put("wall3",-8.4,-36,.4,1,{keep:3}),qi(n),Di(n,3)});var Ys=(n,t={})=>{let e=t.n??1;n.sc("drytuft",Math.round(26*e),0,4,18,.75,1.35,{r:.3,pow:1.3}),n.sc(["agave","aloe"],Math.round(7*e),0,4.6,13,.85,1.5,{r:.6}),n.sc("rubble",Math.round(5*e),0,4.7,13,.7,1.3,{r:.9,t:Dc}),n.sc(["rock1","rock2"],Math.round(3*e),0,7,20,.5,1.3,{t:()=>15255712,r:.9,dy:-.15}),n.sc("bush2",Math.round(3*e),0,7,18,.7,1.1,{t:()=>15261856,r:.7}),n.sc("pebbles",5,0,3.75,4.4,.8,1.4,{r:.1,t:()=>15784112})},Wr=(n,t={})=>{n.sc("acacia",t.a??4,0,14,34,.9,1.4,{r:2}),n.sc(["column","columnb","column2"],t.c??4,0,15,30,.9,1.3,{r:1.2})};Ft("t_gate","temple",{straight:!0,level:!0,gate:!0,xin:1},n=>{n.put("gate_temple",0,-6,0,1,{y:0,keep:1});for(let t of[-1,1])n.put("statue",t*6,-14.5,-t*.5,.95,{keep:1.4}),n.put("wall1",t*14,-7,0,1.1,{keep:4}),n.put("column",t*5.4,-24,0,1,{keep:.8}),n.put("column",t*5.4,-33,0,1,{keep:.8});n.put("pyramid",-31,-34,.45,1,{y:0,keep:15}),Ys(n),Wr(n),n.fa("bird",0,12,-16,{n:5})});Ft("t_ruins","temple",{},n=>{n.put("wall1",-8.4,-8,.55,1.05,{keep:3.5}),n.put("wall2",9.2,-13,-.5,1.05,{keep:3.5}),n.put("columnb",5.4,-5,.5,1,{keep:1}),n.put("column",-5.6,-18,0,.95,{keep:.8}),n.put("fig",-12.5,-26,.6,1,{keep:3.6}),n.put("wall3",7.6,-29,-1,1.1,{keep:2.6}),n.put("urn1",-5.2,-29.5,.5,1,{keep:.8}),n.put("obelisk",6.4,-37,.2,1,{keep:.8}),n.put("brazier",-4.7,-11.5),Ys(n),Wr(n),n.fa("lizard",4.6,0,-22,{})});Ft("t_ruins2","temple",{},n=>{n.put("fig",11.5,-10,-.6,1.05,{keep:3.6}),n.put("wall2",-9.4,-6,.45,1.1,{keep:3.6}),n.put("wall1",-9.8,-24,.95,1.1,{keep:3.6}),n.put("column2",6.2,-22,0,.95,{keep:1}),n.put("columnb",-5.6,-14.5,2,1.05,{keep:1}),n.put("columnb",6,-33,1.1,1,{keep:1}),n.put("chest",-5,-35,.6,1,{keep:.8}),n.put("urn2",-6.3,-34.3),n.put("brazier",4.7,-15.5),Ys(n,{n:1.1}),Wr(n)});Ft("t_court","temple",{straight:!0,level:!0,h:(n,t,e)=>lt(e,.05,ot(16,11,Math.abs(n))*ot(0,-5,t)*ot(-Yt,-Yt+5,t)),splat:(n,t)=>Math.abs(n)<10&&t<-4&&t>-39?[9,.85*ot(10,8.5,Math.abs(n)),0]:null,nograss:n=>Math.abs(n)<9.5},n=>{for(let t=0;t<5;t++)for(let e of[-1,1]){let i=-5-t*8.2;n.put(t===3&&e>0?"columnb":"column2",e*5.7,i,t,.95,{keep:1}),t<4&&n.put(t%2?"statue":"brazier",e*5.5,i-4.1,-e*.9*(t%2),t%2?.72:1.1,{keep:1})}for(let t of[-1,1])n.put("wall1",t*11.5,-10,-t*ke,1.15,{keep:4}),n.put("wall2",t*11.5,-20,-t*ke,1.15,{keep:4}),n.put("wall1",t*11.5,-31,-t*ke,1.15,{keep:4});n.put("urn1",8.2,-14,.4),n.put("urn2",-8.4,-25,.4),n.put("urn1",-8.6,-12,1.4),Wr(n,{c:2,a:5}),n.sc("drytuft",10,0,7,16,.75,1.2,{r:.3}),n.shaft(-3,-10,2.4,13,.5),n.shaft(6,-24,2.6,13,.5),n.grassK=.5});Ft("t_garden","temple",{},n=>{n.sc("acacia",10,0,7.5,26,.85,1.35,{r:2,t:Ic(16777215,15786144)}),n.put("obelisk",-5.6,-9,.2,1,{keep:.8}),n.put("obelisk",5.6,-9,-.2,1,{keep:.8}),n.put("pyramid",36,-20,-.5,.9,{y:.4,keep:13}),n.put("column",-8,-30,0,.9,{keep:1}),n.put("wall3",8.8,-35,-.6,1,{keep:2.6}),Ys(n,{n:1.5}),n.sc("aloe",9,0,4.4,8,1,1.6,{r:.5}),n.fa("bird",0,9,-18,{n:6}),n.fa("lizard",-4.8,0,-25,{}),n.grassK=1.3});Ft("t_colossus","temple",{straight:!0},n=>{n.put("statue_big",-10.5,-13,.75,1,{keep:3.4}),n.put("statue_big",10.5,-27,-.75,1,{keep:3.4});for(let t of[-1,1])for(let e of[-7,-20,-34])n.put("brazier",t*4.8,e,0,1.1,{keep:.6});n.put("pyramid",-34,-40,.4,.95,{y:.3,keep:13}),n.put("columnb",7.4,-9,0,1,{keep:1}),n.put("wall1",-11.6,-31,.7,1.1,{keep:3.6}),Ys(n,{n:1.1}),Wr(n,{c:3}),n.shaft(3,-14,3,13,.55)});Ft("t_canyon","temple",{cross:!0,bridge:!0,straight:!0,level:!0,h:Ap(-7.4,-35.8,24,3),nograss:(n,t)=>t<-5&&t>-38,splat:(n,t)=>t<-4&&t>-39?[11,.9,0]:null},n=>{for(let t=0;t<4;t++)n.put("stonebridge",0,-7.2-t*7.2,0,1,{y:0});for(let[t,e]of[[-14,-36.2],[15,-36.2],[-28,-36],[29,-36.2]])n.put(t>0?"cliff1":"cliff2",t,e,0,1.3,{y:-12,t:15777936,keep:.1});for(let t of[-1,1])for(let e of[-6.4,-21.6,-36.8])n.put("brazier",t*4.7,e,0,.95,{y:e===-21.6?.9:0,keep:.5});n.mist(-46,46,-8,-36,-13,.8),n.mist(-46,46,-8,-36,-9,.45),n.sc(["column","columnb"],4,0,6.5,14,.9,1.1,{r:1.2,z0:-38.5}),Ys(n,{n:.6}),n.sc("acacia",3,0,12,26,.9,1.2,{r:2,z0:-38.5}),n.fa("bird",0,3,-21,{n:7})});var W2=n=>{for(let t=0;t<6;t++)if(n.put("corridor",0,-t*7.2,0,1,{y:0}),t%2===0)for(let e of[-1,1])n.put("torch",e*4.42,-t*7.2-5.4,-e*ke,1.15,{y:1.9})};Ft("t_corr","temple",{tunnel:!0,level:!0,curve:.006,dark:[0,Yt,.9],h:(n,t,e)=>e*lt(1,ot(6,12,Math.abs(n)),af(t,4)),nograss:n=>Math.abs(n)<7,splat:n=>Math.abs(n)<6?[9,1,0]:null},n=>{W2(n),n.grassK=.4,n.sc("drytuft",16,0,7.5,18,.8,1.4,{r:.3}),n.sc("acacia",3,0,12,26,.9,1.3,{r:2}),n.sc("rubble",4,0,7.5,13,.8,1.3,{r:.9});for(let t=0;t<4;t++)n.put("urn1",(t%2?1:-1)*4.2,-8-t*9.6,t,.8,{y:0})});Ft("t_treasure","temple",{tunnel:!0,hall:!0,straight:!0,level:!0,dark:[0,Yt,.72],h:(n,t,e)=>e*lt(1,ot(13,19,Math.abs(n)),af(t,4)),nograss:()=>!0,splat:n=>Math.abs(n)<12.6?[9,1,.1]:null},n=>{n.grassK=0,n.put("corridor",0,0,0,1,{y:0});for(let t=0;t<2;t++)n.put("hall",0,-7.2-t*14.4,0,1,{y:0});n.put("corridor",0,-36,0,1,{y:0});for(let[t,e,i,s]of[[-7.4,-12,1.25,0],[7.6,-16,1.4,1],[-7.6,-21.5,1.35,2],[7.2,-27,1.2,3],[-7.4,-31,1.25,4],[5.4,-10.4,.7,5],[-5.3,-26,.7,6]])n.put("treasure",t,e,s,i,{y:0});for(let t of[-1,1]){n.put("statue_gold",t*6.4,-18.7+t*1.5,-t*.8,1.15,{y:0}),n.put("chest",t*5,-14-t*1.2,-t*.9,1.1,{y:0}),n.put("chest",t*5.1,-30,-t*.8,1,{y:0});for(let e of[-10,-23,-34])n.put("column2",t*9.2,e,0,1,{y:0}),n.put("brazier",t*4.7,e-2.2,0,1.05,{y:0})}n.shaft(2.6,-14.4,4.4,9.5,.42),n.shaft(2.6,-28.8,4.4,9.5,.42),n.light(0,4.6,-14.4,16768144,13,1.1),n.light(0,4.6,-28.8,16768144,13,1.1),n.spot("gold",0,2,-14),n.spot("gold",0,2,-29)});var Oc={tunnel:!0,cross:!0,ride:["cart"],nopath:!0,dark:[0,Yt,.8],h:(n,t,e,i)=>lt(e,.18*Math.sin(n*1.1)*Math.sin(t*.436)-.06,i.id==="t_mine0"?ot(0,-4,t):i.id==="t_mine3"?ot(-Yt,-Yt+4,t):1),nograss:()=>!0,splat:()=>[8,1,0],level:!1,hill:.075,curve:.0085},Bc=(n,t=0,e=-Yt)=>{n.grassK=0;for(let i=0;i<3;i++)n.put("mine_wall",0,-i*14.4,0,1,{y:0});for(let i=0;i<6;i++){let s=-i*7.2;if(s<=t&&s>e)for(let r of[-2.2,0,2.2])n.put("rails",r,s,0,1,{y:.02})}for(let i=0;i<4;i++)n.put("mineframe",0,-5-i*10.8,0,1.12,{y:0});n.sc("crystal",9,0,4.9,6,.8,1.9,{r:.6,dy:-.05,li:1}),n.sc(["rock1","rock2","rock3"],9,0,4.7,6.2,.5,1.1,{t:()=>13152416,r:.7,dy:-.2})};Ft("t_mine0","temple",{...Oc,ride:["cart",13,Yt],nopath:!1,path:[[0,-13]],dark:[2,Yt+20,.8],straight:!0,level:!0},n=>{Bc(n,-14),n.put("mineframe",0,-.6,0,1.25,{y:0}),n.put("minecart",4.9,-7,.4,.95,{y:0,keep:1})});Ft("t_mine1","temple",Oc,n=>{Bc(n),n.put("chest",-5,-20,.8,1,{y:0})});Ft("t_mine2","temple",Oc,n=>{Bc(n),n.sc("crystal",10,0,4.8,5.8,1.2,2.4,{r:.8}),n.put("treasure",5.7,-30,1,.55,{y:0})});Ft("t_mine3","temple",{...Oc,ride:["cart",0,31],nopath:!1,path:[[-32,-Yt]],dark:[-20,Yt-3,.8],straight:!0,level:!0},n=>{Bc(n,0,-30),n.put("mineframe",0,-42.6,0,1.25,{y:0})});Ft("t_endx","temple",{xout:1,level:!0},n=>{Ys(n),Wr(n,{c:2}),n.put("columnb",-5.6,-9,.5,1,{keep:1}),n.put("wall3",7.8,-16,-.7,1,{keep:2.6}),n.sc("sakura1",3,0,9,18,.9,1.1,{r:1.8,z0:-26})});var Kn=(n,t={})=>{let e=t.n??1;n.sc(["azalea","bush1","bush3"],Math.round(9*e),0,4.6,16,.65,1.1,{t:Ie,r:.7}),n.sc(["fl_pink","fl_white","fl_purple","fl_blue"],Math.round(9*e),0,4,6,.9,1.35,{r:.3}),n.sc(["rock1","rock2"],Math.round(3*e),0,4.7,9,.3,.65,{t:Dc,r:.7,dy:-.08}),n.sc("tuftcard",Math.round(6*e),0,12,26,1,1.6,{r:.3})},vs=(n,t={})=>{n.sc(["pine1","pine1","maple1"],t.p??8,0,18,38,1,1.7,{r:1.8}),n.sc(["sakura1","sakura2"],t.s??5,0,16,34,1,1.5,{r:2})},ts=(n,t,e,i,s=4.35)=>{for(let r=0;r<i;r++)for(let a of[-1,1])n.put("toro",a*s,lt(t,e,i>1?(r+(a>0?0:.5))/i:.5),0,1,{keep:.5})};Ft("v_gate","village",{straight:!0,level:!0,gate:!0,xin:1},n=>{n.put("gate_village",0,-6,0,1,{y:0,keep:1}),n.put("sakura2",-7.2,-14.5,.3,1.1,{keep:1.8}),n.put("sakura1",7.4,-15.5,1.3,1.1,{keep:1.8}),n.put("house1",-10.6,-26,.85,1,{keep:5}),n.put("house2",11,-28,-.85,1,{keep:5}),ts(n,-13,-40,3),n.put("lanternstring",0,-22,0,1,{sy:1.14}),n.put("koinobori",6.4,-20,.3,.9,{keep:.5}),n.put("banner",-5.2,-10),n.put("banner",5.2,-10),Kn(n),vs(n),n.fa("bird",0,11,-20,{n:4})});Ft("v_street","village",{level:!0,curve:.006},n=>{n.put("house1",-9.4,-7.5,ke*.98,1,{keep:5}),n.put("house2",9.2,-9,-ke*.98,1,{keep:5}),n.put("house3",-9.9,-22,ke*1.02,.95,{keep:5}),n.put("house1",9.4,-24,-ke*1,1,{keep:5}),n.put("house2",-9.4,-36,ke,1,{keep:5}),n.put("stall1",7,-36.5,-ke,1,{keep:2.2}),n.put("lanternstring",0,-15.5,0,1,{sy:1.14}),n.put("lanternstring",0,-30.5,0,1,{sy:1.14}),n.put("sakebarrels",-5.6,-14.8,ke,.9,{keep:1.2}),n.put("banner",5.2,-16.5),n.put("banner",-5.2,-29.4),n.put("bucket",5,-18.6,0,1.2),n.put("maple1",6.8,-31,0,.9,{keep:1.4}),ts(n,-3,-42,2,4.3),Kn(n,{n:.7}),vs(n),n.fa("capy",-5.5,0,-25.6,{ry:1.8,m:"idle"})});Ft("v_street2","village",{level:!0,curve:.006},n=>{n.put("house3",9.8,-8,-ke,.98,{keep:5}),n.put("house2",-9.3,-10,ke,1,{keep:5}),n.put("house1",-9.4,-25,ke*1.02,1,{keep:5}),n.put("house2",9.2,-23.5,-ke,1,{keep:5}),n.put("house3",-9.9,-38.5,ke,.95,{keep:4}),n.put("wisteria",6.8,-36,-ke,1.15,{keep:2.4}),n.put("lanternstring",0,-8,0,1,{sy:1.14}),n.put("lanternstring",0,-33,0,1,{sy:1.14}),n.put("parasol",-5.6,-17.6,.9,1,{keep:1.2}),n.put("lanternpost",4.5,-15.6,At-.3),n.put("lanternpost",-4.5,-32,.3),n.put("sakebarrels",5.7,-31,-ke,.85,{keep:1.2}),Kn(n,{n:.8}),vs(n)});Ft("v_market","village",{straight:!0,level:!0},n=>{let t=["stall1","stall2","stall3"];for(let e=0;e<5;e++)for(let i of[-1,1])n.put(t[(e+(i>0?1:0))%3],i*6.2,-4.6-e*8.3,-i*ke,1.05,{keep:2.2});for(let e of[-9,-25.5,-39])n.put("lanternstring",0,e,0,1,{sy:1.14});for(let[e,i]of[[-5.2,-8.8],[5.2,-17],[-5.2,-25.4],[5.2,-33.7]])n.put("banner",e,i);n.put("house1",-14.6,-14,ke,1,{keep:4}),n.put("house2",14.6,-20,-ke,1,{keep:4}),n.put("house3",-15,-32,ke,1,{keep:4}),n.put("koinobori",11.4,-8,.4,1,{keep:.4}),vs(n,{p:6,s:5}),n.fa("capy",8.4,0,-12.8,{ry:-1.6,m:"idle"}),n.fa("capy",-8.4,0,-21,{ry:1.6,m:"idle"}),n.sc("azalea",5,0,9,16,.7,1,{r:.7}),n.grassK=.5});Ft("v_sakura","village",{},n=>{for(let t=0;t<6;t++)for(let e of[-1,1])n.put(t%2?"sakura1":"sakura2",e*n.R.range(7.3,8.3),-4-t*7-(e>0?3:0),n.R()*6,n.R.range(.95,1.2),{keep:1.6,t:t%3===0?16773366:16777215});ts(n,-5,-41,3),n.sc(["sakura1","sakura2"],6,0,13,28,1,1.5,{r:2}),Kn(n,{n:1.2}),n.put("parasol",5.6,-22,-.8,1,{keep:1.2}),n.put("jizo",-5,-26,.9,1.2,{keep:.7}),n.spot("petals",0,5,-14),n.spot("petals",0,5,-32),vs(n,{p:5,s:2}),n.shaft(4,-16,2.4,11,.6),n.shaft(-2,-31,2.4,11,.6),n.grassK=1.1});var rf=(n,t,e,i)=>{n.put("onsen",t,e,.2,i,{y:.02,keep:3.4*i}),n.water("onsen",t-2.85*i,t+2.85*i,e+2.3*i,e-2.3*i,.15,{flow:.12,rough:0,nx:14,nz:12,shore:(s,r)=>(1-Math.hypot((s-(n.flip?-t:t))/(2.75*i),(r-e)/(2.25*i)))*3})};Ft("v_onsen","village",{wet:(n,t)=>[[-9.4,-12,1.25],[10,-29,1.35],[9.6,-9.5,.95]].some(([e,i,s])=>Math.hypot((n-e)/(2.9*s),(t-i)/(2.4*s))<1)},n=>{rf(n,-9.4,-12,1.25),rf(n,10,-29,1.35),rf(n,9.6,-9.5,.95),n.put("house3",-13.5,-27,.95,1,{keep:5}),n.put("fence_b",-13.2,-8.6,.9),n.put("fence_b",-10.4,-6.6,.25),n.put("fence_b",14.2,-26,-1),n.put("fence_b",12.6,-32.8,3.6),n.put("bucket",-6.2,-10.6,0,1.3),n.put("bucket",6.7,-26.6,0,1.3),n.put("pine1",6.4,-17.5,.5,.8,{keep:1.4}),n.put("maple1",-6.6,-20,0,.95,{keep:1.4}),n.put("lanternpost",-4.6,-15.6,.3),n.put("lanternpost",4.6,-24.4,At-.3),ts(n,-4,-40,2);for(let[t,e,i,s]of[[-9.9,-12.6,1.5,0],[-8.4,-11.4,2.4,1],[10.6,-29.6,-1.4,0],[9,-28.2,-2.3,0],[10.4,-27.8,-.8,1],[9.6,-9.6,-1.5,0]])n.fa("swim",t,.15,e,{ry:i,baby:s,towel:1});Kn(n,{n:1}),vs(n)});Ft("v_garden","village",{wet:(n,t)=>Math.hypot((n-10.5)/5.2,(t+20)/9.5)<1.04,h:(n,t,e)=>lt(e,-.9,ot(1.04,.8,Math.hypot((n-10.5)/5.2,(t+20)/9.5)))},n=>{n.water("village",4.8,16.2,-9.8,-30.2,-.16,{nx:12,nz:14,flow:.18,rough:0,shore:(t,e)=>(1-Math.hypot((t-10.5)/5.2,(e+20)/9.5))*5});for(let t=0;t<20;t++){let e=t/20*$t;n.put(["rock1","rock2","riverrock"][t%3],10.5+Math.cos(e)*5.3,-20+Math.sin(e)*9.6,t,n.R.range(.35,.65),{y:-.2})}for(let[t,e]of[[9,-15],[12,-18],[8.4,-24],[12.6,-26]])n.put("lily",t,e,t,1.3,{y:-.145});n.fa("koi",10.5,-.35,-20,{n:9,r:3.6}),n.fa("frog",9,-.1,-15,{}),n.fa("dragonfly",10,.5,-22,{n:4}),n.put("maple1",6.4,-7.4,0,1.05,{keep:1.5}),n.put("pine1",16.6,-14,0,1,{keep:1.6}),n.put("toro",5,-30.6,0,1.15,{keep:.5}),n.put("house2",-10.4,-11,ke*.95,1,{keep:5}),n.put("wisteria",-7.2,-25,ke,1.15,{keep:2.4}),n.put("pine1",-8.5,-35,1,.95,{keep:1.6}),ts(n,-6,-40,2,-4.35*-1),Kn(n,{n:1.2}),vs(n)});Ft("v_bridge","village",{cross:!0,bridge:!0,straight:!0,level:!0,path:[[0,-10.8],[-32.4,-Yt]],h:(n,t,e)=>lt(e,-1.9,ot(-11,-14,t+.8*Math.sin(n*.3))*ot(-32,-29,t+.8*Math.sin(n*.25+1))),nograss:(n,t)=>t<-10&&t>-33},n=>{n.water("village",-58,58,-10.6,-32.6,-.85,{nx:30,nz:12,flow:.7,rough:.12,shore:(t,e)=>Math.min(-11.6-e,e+31.4)*1.2+.6});for(let t=0;t<3;t++)n.put("deck",0,-10.8-t*7.2,0,1,{y:0}),n.put("railing",0,-10.8-t*7.2,0,1,{y:0});for(let t of[-1,1])n.put("toro",t*4.7,-9.4,0,1.3,{keep:.5}),n.put("toro",t*4.7,-34,0,1.3,{keep:.5}),n.put("sakura1",t*7.6,-7.4,t,1.05,{keep:1.6}),n.put("sakura2",t*7.8,-36.5,t,1.05,{keep:1.6});for(let t=0;t<9;t++)n.put("waterlantern",n.R.range(-13,13),n.R.range(-14,-29.5),t,1.2,{y:-.86});n.fa("koi",6,-1.05,-21,{n:7,r:4}),n.fa("koi",-7,-1.05,-22,{n:6,r:4}),n.put("house1",-17,-39,.4,1,{keep:5}),n.put("house3",18,-39.5,-.5,1,{keep:5}),n.put("pagoda",30,-40,.3,1,{keep:6}),Kn(n,{n:.8}),n.sc(["pine1","sakura1"],8,0,16,34,1,1.5,{r:2,z0:-35}),n.sc(["pine1","sakura2"],5,0,14,30,1,1.4,{r:2,z1:-8})});Ft("v_arcade","village",{tunnel:!0,straight:!0,level:!0,dark:[1,Yt-1,.34]},n=>{for(let e=0;e<6;e++)n.put("arcade",0,-e*7.2,0,1,{y:0,li:.5});let t=["stall1","stall2","stall3"];for(let e=0;e<5;e++)for(let i of[-1,1])n.put(t[(e+(i>0?2:0))%3],i*6.5,-5.4-e*7.2-(i>0?1.8:0),-i*ke,1,{keep:2});vs(n,{p:6,s:6}),n.sc(["house1"],0,0,0,0,0,0),n.put("house2",-14.6,-12,ke,1,{keep:4}),n.put("house1",14.8,-28,-ke,1,{keep:4}),n.grassK=.3});Ft("v_shrine","village",{low:!0,hill:.075},n=>{for(let t of[-5,-15,-25,-35])n.put("torii",0,t,0,.98,{y:0,keep:.5});ts(n,-8,-41,3,4.9),n.put("jizo",-5.4,-20.5,.9,1.3,{keep:.8}),n.put("jizo",-6.4,-21.9,.7,.95,{keep:.6}),n.put("jizo",5.5,-30.5,-.9,1.3,{keep:.8}),n.put("shrine",9.4,-12,-.95,1.35,{keep:2.6}),n.sc(["pine1","maple1"],14,0,7.2,26,.95,1.5,{r:1.7}),n.sc("sakura2",3,0,9,20,1,1.3,{r:2}),Kn(n,{n:1.3}),n.fa("bird",0,9,-22,{n:4}),n.shaft(4,-20,2.4,11,.6)});var zc={cross:!0,ride:["zip"],nopath:!0,curve:.006,hill:.05},Hc=(n,t)=>(e,i,s)=>lt(s,-13+5*ot(13,34,Math.abs(e))+1.2*Math.sin(e*.2+i*.29),ot(n+3,n-4,i)*ot(t-3,t+4,i)),Gc=(n,t,e=-4,i=-40)=>{n.put("zipropes",0,0,0,1,{y:0}),n.put("zipropes",0,-21.6,0,1,{y:0}),n.sc(["house1","house2","house3"],t,0,2,22,.95,1.1,{r:5.2,z0:e,z1:i}),n.sc(["sakura1","sakura2","pine1","maple1"],16,0,1,30,1,1.6,{r:2,z0:e,z1:i}),n.sc(["toro","lanternpost"],8,0,1,16,1.2,1.7,{r:.8,z0:e,z1:i}),n.mist(-40,40,e,i,-8.5,.45);for(let s=0;s<7;s++)n.light(n.R.range(-14,14),-9.5,lt(e,i,(s+.5)/7),16754784,9,1.2);n.fa("bird",6,1,-20,{n:5}),n.grassK=.35};Ft("v_zip0","village",{...zc,ride:["zip",13,Yt],nopath:!1,path:[[0,-12.6]],straight:!0,level:!0,h:Hc(-12.8,-90)},n=>{n.put("gorgepost",0,-11.8,0,1,{y:0}),Gc(n,3,-22,-40),ts(n,-3,-9,1,4.5),n.put("sakura1",-7,-6,0,1,{keep:1.6}),n.put("sakura2",7.4,-6.4,1,1,{keep:1.6}),n.put("banner",4.9,-10.6),n.put("banner",-4.9,-10.6)});Ft("v_zip1","village",{...zc,h:Hc(40,-90)},n=>Gc(n,6));Ft("v_zip2","village",{...zc,h:Hc(40,-90)},n=>{n.put("pagoda",-17,-26,.4,.85,{keep:6}),Gc(n,5),n.put("koinobori",9,-14,.3,1.2)});Ft("v_zip3","village",{...zc,ride:["zip",0,31],nopath:!1,path:[[-31.6,-Yt]],straight:!0,level:!0,h:Hc(40,-31.2)},n=>{n.put("gorgepost",0,-32.4,At,1,{y:0}),Gc(n,3,-3,-24),n.put("sakura1",-7.4,-38,0,1,{keep:1.6}),ts(n,-35,-41,1,4.5)});Ft("v_endx","village",{xout:1,level:!0},n=>{Kn(n,{n:1.2}),ts(n,-4,-38,3),n.sc(["sakura1","pine1"],8,0,7.5,24,.95,1.3,{r:1.9,z1:-28}),n.sc(["bam1","bam2"],9,0,7,22,.8,1.05,{r:1.6,z0:-24}),n.put("fence_b",-6.4,-10,.9),n.fa("bird",0,10,-14,{n:3})});var Zn=(n,t={})=>{let e=t.n??1,i=t.side??0,s=t.x0??6;n.sc(["bam1","bam2","bam3"],Math.round(17*e),i,s,17,.85,1.15,{r:1.25,even:1,t:Ic(16777215,14217392)}),n.sc(["bam1","bam3"],Math.round(13*e),i,17,36,1,1.35,{r:1.5})},xs=(n,t={})=>{let e=t.n??1,i=t.side??0;n.sc(["fern1","fern2"],Math.round(9*e),i,4.4,11,.8,1.3,{t:()=>12118216,r:.45}),n.sc(["rock1","rock2","rock3"],Math.round(6*e),i,4.6,12,.35,1,{t:()=>11582668,r:.8,dy:-.1}),n.sc("bamyoung",Math.round(4*e),i,4.9,9,.8,1.2,{r:.7}),n.sc("glowshroom",Math.round((t.g??3)*e),i,4.3,8,.8,1.4,{r:.4}),n.sc("bush2",Math.round(4*e),i,5,14,.7,1.1,{t:()=>10541248,r:.7}),n.sc("fl_blue",Math.round(5*e),i,4,6,.9,1.3,{r:.3}),n.mist(-18,18,0,-Yt,.45,.42)},Qs=(n,t=3)=>{for(let e=0;e<t;e++){let i=e%2?1:-1;n.put("toro",i*4.45,-4-e*(Yt/t),0,1,{keep:.5})}n.fa("firefly",0,1.2,-12,{}),n.fa("firefly",0,1.2,-32,{})};Ft("b_gate","bamboo",{straight:!0,level:!0,gate:!0,xin:1},n=>{n.put("gate_bamboo",0,-6,0,1,{y:0,keep:1}),Qs(n,4),Zn(n),xs(n,{n:1.2})});Ft("b_grove","bamboo",{},n=>{Qs(n,4),Zn(n,{n:1.25}),xs(n,{n:1.3}),n.put("jizo",-4.9,-20,.9,1.1,{keep:.7}),n.shaft(4,-14,2,12,.5),n.shaft(-1,-30,2.2,12,.5)});Ft("b_glow","bamboo",{},n=>{Qs(n,2),n.sc("glowshroom",15,0,4.2,9.5,.9,2.3,{r:.5,pow:1.3}),Zn(n,{n:1.05,x0:7}),xs(n,{n:1.1,g:2}),n.put("log",6.4,-16,.7,1.2,{keep:1.4}),n.put("stump",-5.6,-30,0,1.1,{keep:.8})});Ft("b_torii","bamboo",{tunnel:!0,curve:.0075},n=>{for(let t=0;t<16;t++)n.put("torii_s",0,-1.4-t*2.7,0,1,{y:0,keep:.2});Qs(n,4);for(let t=0;t<5;t++)n.light(0,3.9,-4-t*8.6,16752720,7,.45);Zn(n,{n:1.1,x0:7}),xs(n,{n:1.1})});Ft("b_shrine","bamboo",{low:!0},n=>{n.put("shrine",-7.8,-13,.85,1.25,{keep:2.6}),n.put("shrine",8.2,-31,-.9,1.15,{keep:2.6});for(let[t,e,i]of[[-5.2,-21,.9],[-5.9,-22.4,.8],[5.3,-20,-.9],[6,-18.6,-.8]])n.put("jizo",t,e,i,1.15,{keep:.7});n.put("torii_s",0,-26,0,1,{y:0}),Qs(n,3),Zn(n,{n:1,x0:8}),xs(n,{n:1.2})});var Rp=n=>({wet:(t,e)=>Math.hypot((t-13.5)/8.6,(e+21.6)/17)<1.02,h:(t,e,i)=>lt(i,-1.1,ot(1.05,.86,Math.hypot((t-13.5)/8.6,(e+21.6)/17)))}),Cp=n=>{n.water("bamboo",4.4,23,-3.6,-39.6,-.22,{nx:14,nz:20,flow:.15,rough:0,shore:(t,e)=>(1-Math.hypot((t-13.5)/8.6,(e+21.6)/17))*8}),n.mist(5,26,-2,-41,.1,.65);for(let t=0;t<11;t++){let e=n.R()*$t,i=Math.sqrt(n.R())*.72;n.put(t%2?"waterlantern":"lily",13.5+Math.cos(e)*i*8.6,-21.6+Math.sin(e)*i*17,e,t%2?1.15:1.4,{y:-.215})}n.sc("reeds",8,1,4.6,6.4,.8,1.2,{r:.4,m:-2}),n.fa("koi",11,-.4,-20,{n:6,r:3.4}),n.fa("frog",9,-.12,-14,{}),Qs(n,3),Zn(n,{side:-1,n:.6}),Zn(n,{side:1,n:.4,x0:23}),xs(n,{side:-1,n:.8})};Ft("b_pond","bamboo",Rp(0),n=>{Cp(n),n.fa("swim",9.4,-.22,-27,{ry:-1.2}),n.fa("swim",10.6,-.22,-28.6,{ry:-2.2,baby:1})});Ft("b_pond2","bamboo",Rp(1),n=>{Cp(n),n.put("deck",11.4,-14,ke,.8,{y:-.02}),n.put("parasol",9,-16.6,-1,.9,{y:0})});Ft("b_bridge","bamboo",{cross:!0,bridge:!0,straight:!0,level:!0,path:[[0,-7.2],[-36,-Yt]],h:(n,t,e)=>lt(e,-1.8,ot(-7.4,-10.6,t+.8*Math.sin(n*.3))*ot(-35.8,-32.6,t+.8*Math.sin(n*.25+1))),nograss:(n,t)=>t<-6&&t>-37},n=>{n.water("bamboo",-58,58,-7,-36.4,-.75,{nx:30,nz:14,flow:.3,rough:.02,shore:(t,e)=>Math.min(-8.6-e,e+34.8)*1.2+.4});for(let t=0;t<4;t++)n.put("deck",0,-7.2-t*7.2,0,1,{y:0,t:13159640}),n.put("railing",0,-7.2-t*7.2,0,1,{y:0});for(let t=0;t<18;t++)n.put(t%3?"waterlantern":"lily",n.R.range(-15,15),n.R.range(-10.5,-33),t,1.25,{y:-.755});n.mist(-40,40,-8,-35,-.35,.6),n.fa("koi",7,-1,-21,{n:6,r:4}),n.sc(["bam1","bam3"],11,0,6,28,.95,1.25,{r:1.5,z0:-37.5}),n.sc(["bam1","bam2"],8,0,6,24,.95,1.2,{r:1.5,z1:-5.5}),n.sc("fern1",8,0,4.4,9,.8,1.2,{z1:-6,t:()=>12118216});for(let t of[-1,1])n.put("toro",t*4.6,-5.6,0,1.25),n.put("toro",t*4.6,-37.6,0,1.25);n.fa("firefly",0,1,-20,{})});Ft("b_arch","bamboo",{tunnel:!0,dark:[1,Yt-1,.16]},n=>{for(let t=0;t<6;t++)n.put("bamarch",0,-t*7.2,0,1,{y:0});for(let t=0;t<5;t++)n.put("lantern_gold",(t%2?1:-1)*2.75,-5-t*8.3,0,1.4,{y:4.9}),n.light((t%2?1:-1)*2.4,4.2,-5-t*8.3,16760944,9,1);Zn(n,{n:.8,x0:8.5}),xs(n,{n:1.1}),n.fa("firefly",0,1.2,-20,{})});var Vc={cross:!0,ride:["boat"],nopath:!0,river:()=>({x:0,w:5.6,bed:-1.8})},Wc=(n,t=0,e=-Yt)=>{n.water("bamboo",-7,7,t,e,-.45,{nx:14,nz:Math.round((t-e)/1.8),flow:1.5,rough:.1,shore:i=>5.9-Math.abs(i)}),Zn(n,{n:.95,x0:8}),n.sc(["fern1","fern2","bush2"],14,0,7,12,.8,1.3,{t:()=>12118216,r:.6}),n.sc("reeds",9,0,5.9,7.1,.9,1.3,{m:-1.6,r:.4,z0:t,z1:e}),n.sc(["rock1","rock2"],6,0,5.8,7.4,.6,1.2,{m:-2,r:.8,t:()=>11582668,dy:-.2,z0:t,z1:e}),n.sc("glowshroom",5,0,6.8,9,1,1.9,{r:.4});for(let i=0;i<7;i++)n.put("waterlantern",(i%2?1:-1)*n.R.range(4.4,5.6),lt(t,e,(i+.6)/7),i,1.3,{y:-.455});n.mist(-16,16,t,e,0,.5),n.fa("firefly",0,1.2,-14,{}),n.fa("firefly",0,1.2,-32,{})};Ft("b_boat0","bamboo",{...Vc,nopath:!1,ride:["boat",13,Yt],straight:!0,level:!0,path:[[0,-8.6]],river:n=>({x:0,w:5.6,bed:-1.8,k:ot(-7.4,-10.4,n)})},n=>{n.put("dock",0,-8.4,0,1,{y:0}),n.put("toro",4.6,-6,0,1.2),n.put("toro",-4.6,-6,0,1.2),Wc(n,-8,-Yt)});Ft("b_boat1","bamboo",Vc,n=>{Wc(n),n.put("shrine",9.4,-20,-1.2,1.2,{keep:2.6}),n.fa("swim",-5.1,-.45,-26,{ry:1.4})});Ft("b_boat2","bamboo",{...Vc,low:!0},n=>{Wc(n);for(let t of[-8,-21,-34])n.put("torii",0,t,0,1.12,{y:-.7})});Ft("b_boat3","bamboo",{...Vc,nopath:!1,ride:["boat",0,27.6],straight:!0,level:!0,path:[[-34.6,-Yt]],river:n=>({x:0,w:5.6,bed:-1.8,k:ot(-35.6,-32.6,n)})},n=>{n.put("dock",0,-30,0,1,{y:0}),Wc(n,0,-35),n.put("toro",4.6,-36,0,1.2),n.put("toro",-4.6,-36,0,1.2)});Ft("b_endx","bamboo",{xout:1,level:!0},n=>{Qs(n,3),n.sc(["bam1","bam2","bam3"],14,0,6.4,24,.85,1.15,{r:1.4,z1:-26}),n.sc(["jtree1","jtree3"],7,0,9,26,.9,1.2,{r:1.8,z0:-24}),xs(n,{n:1})});var eo=2.2;var X2=7.2,ne=43.2,Xr=18;var Mn=["jungle","temple","village","bamboo"],io={jungle:"Jungle River",temple:"Lost Temple",village:"Hot Spring Village",bamboo:"Moonlit Bamboo"},hf={jungle:"j",temple:"t",village:"v",bamboo:"b"},q2=(n,t)=>{let e=Math.imul(n,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),e^=e>>>16,(e>>>0)/4294967296},lf=(n,t)=>(n%t+t)%t;function to(n,t,e,i,s=0){let r=n/e,a=-t/ne*i,o=Math.floor(r),l=Math.floor(a),c=r-o,h=a-l;c=c*c*(3-2*c),h=h*h*(3-2*h);let u=(f,d)=>q2(f+s*57,lf(d,i)+s*131);return lt(lt(u(o,l),u(o+1,l),c),lt(u(o,l+1),u(o+1,l+1),c),h)}var qr=(n,t,e)=>to(n,t,13,3,e)*.6+to(n,t,6,7,e+1)*.28+to(n,t,2.6,16,e+2)*.12,Lp={x:(n,t)=>.1+ot(4,26,Math.abs(n))*(.8+2.2*qr(n,t,9)),jungle:(n,t)=>{let e=Math.abs(n);return .08*ot(3.6,4.4,e)+ot(6,19,e)*(1.2+3.6*qr(n,t,1))+ot(20,46,e)*4.5},temple:(n,t)=>{let e=Math.abs(n);return .06*ot(3.6,4.2,e)+ot(5,16,e)*(.2+1.3*qr(n,t,3))+ot(24,46,e)*(3+5*qr(n,t,4))},village:(n,t)=>{let e=Math.abs(n);return .05*ot(3.6,4.1,e)+ot(17,34,e)*(1.5+5*qr(n,t,5))},bamboo:(n,t)=>{let e=Math.abs(n);return .07*ot(3.6,4.3,e)+ot(4.6,12,e)*(.3+1.9*qr(n,t,7))+ot(20,46,e)*4}},$2={jungle:[[1.12,1.16,.95],[.8,.92,.74]],temple:[[1.1,1.06,1],[.9,.86,.8]],village:[[1.1,1.12,1],[.84,.9,.82]],bamboo:[[1.05,1.12,1.05],[.7,.86,.8]]},Y2={jungle:[[.215,.285],[.62,.82],[.25,.4]],temple:[[.115,.165],[.42,.6],[.36,.52]],village:[[.2,.265],[.5,.68],[.3,.44]],bamboo:[[.27,.36],[.45,.65],[.2,.32]]},$r=new zt,Pp=new We,Ip=new Fe,ki=new D,Dp=new D,Yr=new Ht,Q2=function(){this.array=null},qc=class{constructor(t,e,i,s){this.id=t,this.b=e,this.o=i,this.flip=s;let r=7;for(let a of t)r=r*31+a.charCodeAt(0)>>>0;this.R=en(r+(s?999:0)),this.items=[],this.lights=[],this.emit=[],this.meshes=[],this.keep=[],this.shafts=[],this.fauna=[],this.grassK=1,this.edge=(i.edge||"NN").split(""),this.near=[]}river(t){return this.o.river?this.o.river(t,this):null}h(t,e){let i=this.o,s=i.xin?ot(-26,0,e):0,r=i.xout?ot(-ne+26,-ne,e):0,a=Math.max(s,r),o=Lp[this.b](t,e);a>0&&(o=lt(o,Lp.x(t,e),a)),i.h&&(o=i.h(t,e,o,this));let l=this.river(e);if(l){let c=Math.abs(t-l.x)-l.w,h=l.k??1;o=lt(o,Math.min(o,.12+.1*Math.max(0,c)),h*ot(11,3,c));let u=ot(1.6,-1.4,c)*h;o=lt(o,l.bed??-1.25,u)}return i.cross&&o>-.14&&(o=lt(-.14,o,ot(3.35,3.95,Math.abs(t)))),o}dry(t,e,i=.8){let s=this.river(e);return!(s&&Math.abs(t-s.x)<s.w+i||this.o.wet&&this.o.wet(t,e))}put(t,e,i,s=0,r=1,a={}){this.flip&&!a.nf&&(e=-e,s=-s);let o=(a.y??this.h(e,i))+(a.dy||0),l=a.sy||1;$r.compose(ki.set(e,o,i),Pp.setFromEuler(Ip.set(a.rx||0,s,a.rz||0,"YXZ")),Dp.set(r,r*l,r));let c=yn[t];if(!c)throw new Error("no model "+t);if(this.items.push({n:t,m:$r.clone(),t:a.t?Yr.set(a.t).clone():null,r:(c.l[0].s||c.l[0].c||c.l[0].p||c.l[0].g).boundingSphere.radius*r,x:e,z:i,g:a.shade??1}),!a.dark)for(let h of c.li)ki.set(h[0],h[1],h[2]).applyMatrix4($r),this.lights.push([ki.x,ki.y,ki.z,h[3],h[4]*Math.max(.8,Math.min(1.4,r)),a.li??1]);for(let h of c.em)ki.set(h[1],h[2],h[3]).applyMatrix4($r),this.emit.push({t:h[0],x:ki.x,y:ki.y,z:ki.z,s:r});return a.keep&&this.keep.push([e,i,a.keep]),this}clear(t,e,i){for(let s of this.keep)if(Math.hypot(s[0]-t,s[1]-e)<s[2]+i)return!1;return!0}sc(t,e,i,s,r,a,o,l={}){t=[].concat(t);let c=this.R,h=l.z0??-.6,u=l.z1??-ne+.6;for(let f=0;f<e;f++)for(let d=0;d<9;d++){let m=i||(c()<.5?-1:1),x=m*lt(s,r,Math.pow(c(),l.pow||1)),p=l.even?lt(h,u,(f+c.range(.1,.9))/e):lt(h,u,c()),g=c.range(a,o),_=(l.r??.5)*g,b=this.flip?-x:x;if(!this.dry(b,p,l.m??.9)||!this.clear(b,p,_))continue;let y=this.h(b,p);if(!(l.maxY&&y>l.maxY)&&!(l.minY&&y<l.minY)){this.put(c.pick(t),x,p,l.ry!==void 0?l.ry+c.range(-.3,.3):c()*$t,g,{t:l.t?l.t(c):null,dy:l.dy??-.04*g,rx:c.range(-1,1)*(l.tilt||0),rz:c.range(-1,1)*(l.tilt||0)}),this.keep.push([b,p,_]);break}}return this}light(t,e,i,s,r,a=1){return this.lights.push([this.flip?-t:t,e,i,s,r,a,1]),this}fire(t,e,i,s=1){return this.emit.push({t:"fire",x:this.flip?-t:t,y:e,z:i,s}),this}spot(t,e,i,s,r=1){return this.emit.push({t,x:this.flip?-e:e,y:i,z:s,s:r}),this}fa(t,e,i,s,r={}){return this.fauna.push({t,x:this.flip?-e:e,y:i,z:s,...r}),this}shaft(t,e,i=2.2,s=12,r=1){return this.shafts.push([t,e,i,s,r]),this}mesh(t,e=0){return t.frustumCulled=!1,t.renderOrder=e,this.meshes.push(t),this}water(t,e,i,s,r,a,o={}){let l=o.nx||10,c=o.nz||Math.max(4,Math.round((s-r)/2.4)),h=Pc(l,c,(u,f)=>{let d=lt(s,r,f),m=o.follow?this.river(d):null,x=m?m.x+lt(-m.w-1,m.w+1,u):lt(e,i,u),p=a-this.h(x,d);return[x,a,d,Math.max(0,p),o.shore?o.shore(x,d):Tt(p*1.1,0,3),o.flow??1,o.rough?typeof o.rough=="function"?o.rough(x,d):o.rough:.1]});return this.mesh(new se(h,Mp(t)),3)}fall(t,e,i,s,r,a={}){this.flip&&(t=-t);let o=(this.flip?-1:1)*(a.ry||0),l=Math.cos(o),c=Math.sin(o),h=e-i,u=Pc(7,9,(f,d)=>{let m=(f-.5)*r*(1+.25*d),x=(a.out??1.3)*Math.pow(d,.6)+.25*Math.sin(f*At),p=d<.12?e-.15*d:e-h*Math.pow((d-0)/1,1.35);return[t+m*l+x*c,p,s-m*c+x*l,f,d*h*.35,d,0]});this.mesh(new se(u,bn.fall),4);for(let f=-1;f<=1;f++)this.emit.push({t:"mist",x:t+f*r*.32+1.4*c,y:i+.2,z:s+1.5*l,s:1});return this.emit.push({t:"sound",k:"fall",x:t,y:i,z:s}),this}mist(t,e,i,s,r,a=.6){let o=this.R(),l=r>-1,c=Pc(l?16:1,l?14:1,(h,u)=>{let f=lt(t,e,h),d=lt(i,s,u);return[f,l?Math.max(r,this.h(f,d)+.3):r,d,h,u,o,a]});return this.mesh(new se(c,bn.mist),6)}finish(){let t=this.o;Xi[this.id].f(this);let e=t.cross?[-58,-44,-33,-25,-19,-14.5,-11,-8.4,-6.4,-5,-4,-3.3,-2.2,0,2.2,3.3,4,5,6.4,8.4,11,14.5,19,25,33,44,58]:null,i=[3.3,3.38,3.62,4,4.5,5.2,6.1,7.1,8.2,9.3,10.4,11.6,13,14.6,16.6,19,22,26,31,37,45,58],s=27,r=e?[e]:[i.map(p=>-p).reverse(),i],a=[],o=[],l=[],c=[],h=0,u=$2[this.b],f=this.items.filter(p=>p.r>.5&&p.r<9&&p.g);for(let p of r){let g=p.length;for(let _=0;_<=s;_++)for(let b=0;b<g;b++){let y=p[b],M=-(_/s)*ne,w=!e&&!t.nopath&&Math.abs(y)===3.3,v=w?Math.min(this.h(y,M),-.07):this.h(y,M),S=.35,C=Math.hypot(this.h(y+S,M)-this.h(y-S,M),this.h(y,M+S)-this.h(y,M-S))/(S*2);a.push(y,v,M);let A=to(y,M,9,5,21),L=[0,1,2].map(H=>lt(u[1][H],u[0][H],A)),k=w?.5:1;for(let H of f){let V=y-H.x,U=M-H.z,Q=Math.min(H.r*.75,3.4),ct=V*V+U*U;ct<Q*Q&&(k*=1-.42*H.g*(1-Math.sqrt(ct)/Q))}let I=8,O=ot(.75,1.35,C),G=0,q=this.river(M);if(q){let H=Math.abs(y-q.x)-q.w;if(O=Math.max(O,ot(1.5,.3,H)*.62),G=ot(1,0,H)*.45,H<.4){let V=lt(1,.55,ot(.4,-.8,H));L[0]*=V,L[1]*=V,L[2]*=V}}if(this.b==="temple"&&(I=11),t.splat){let H=t.splat(y,M,this);H&&(I=H[0],O=Math.max(O,H[1]),G=Math.max(G,H[2]||0))}o.push(...L.map(H=>Math.round(Math.sqrt(Tt(H/2,0,1))*255)),Math.round(Tt(k,.25,1)*255)),l.push(I,Math.round(Tt(O,0,1)*255),Math.round(Tt(G,0,1)*255),0)}for(let _=0;_<s;_++)for(let b=0;b<g-1;b++){let y=h+_*g+b;c.push(y,y+1,y+g+1,y,y+g+1,y+g)}h+=(s+1)*g}let d=new Se;d.setAttribute("position",new jt(a,3)),d.setAttribute("aC",new pe(new Uint8Array(o),4,!0)),d.setAttribute("aM",new pe(new Uint8Array(l),4,!0)),d.setIndex(c),d.computeVertexNormals();{let p=d.attributes.normal,g=.4;for(let _=0;_<p.count;_++){let b=a[_*3+2];if(Math.abs(b)<.01||Math.abs(b+ne)<.01){let y=a[_*3],M=this.h(y+g,b)-this.h(y-g,b);ki.set(-M/(2*g),1,0).normalize(),p.setXYZ(_,ki.x,ki.y,ki.z)}}}if(this.ground=d,t.nopath)this.paths=[];else{let p=t.path?t.path:[[0,-ne]];this.paths=p.map(([g,_])=>{let b=Math.max(1,Math.round((g-_)/1.8)),y=new Li(X2+.5,g-_,8,b);y.rotateX(-At/2),y.translate(0,0,(g+_)/2);let M=y.attributes.position;for(let w=0;w<M.count;w++){let v=Math.abs(M.getX(w));M.setY(w,v>3.55?-.1:0)}return y.deleteAttribute("uv"),y.computeVertexNormals(),y})}if(this.grass=[[],[]],this.grassK>0){let p=this.R,g=Y2[this.b],_=Math.round(3e3*this.grassK);for(let b=0;b<_;b++){let y=p()<.5?-1:1,M=p(),w=b%5===0,v=y*(w?3.52+p()*.45:3.75+Math.pow(M,1.7)*13),S=-p()*ne;if(!this.dry(v,S,.25)||t.nograss&&t.nograss(v,S))continue;let C=this.h(v,S);if(Math.abs(this.h(v+.4,S)-C)>.45)continue;let L=!1;if(this.b!=="jungle"){for(let I of this.keep)if(I[2]>.9&&Math.hypot(I[0]-v,I[1]-S)<I[2]*.8){L=!0;break}}if(L)continue;let k=to(v,S,5,9,33);!w&&p()>(t.gpat??.35)+k*.9||this.grass[S>-ne/2?0:1].push([v,C-.02,S,p()*$t,p.range(.72,1.32)*(w?.62:1)*(this.o.gh||1),Yr.setHSL(p.range(...g[0]),p.range(...g[1]),p.range(...g[2])*(.8+.4*k)).clone()])}}this.lod=[0,1].map(p=>{let g=this.items.filter(_=>(_.z>-ne/2?0:1)===p);return{inst:this.instances(g),m1:this.merge(g,1),m2:this.merge(g,2)}}),this.grassI=this.grass.map(p=>this.grassMat(p));let m=this.lights.filter(p=>!p[6]).map(p=>[p[0],p[1],p[2]+.12,p[3],p[4]*.26*(p[5]??1)]);m.length&&this.mesh(sf(m,bn.halo),8);let x=this.emit.filter(p=>p.t==="fire").map((p,g)=>[p.x,p.y-.05,p.z,new Ht(g*.37%1,0,0),.5*p.s,.62*p.s]);if(x.length&&this.mesh(sf(x,bn.fire),9),this.shafts.length){let p=[],g=[],_=[];for(let[y,M,w,v,S]of this.shafts){let L=p.length/3,k=this.R();for(let[I,O]of[[0,0],[1,0],[1,1],[0,1]])p.push(y+(I-.5)*w*(1-.35*O)-5.4*O*(v/12),v*O-.2,M+-1.6*O),g.push(I,O,k,S);_.push(L,L+1,L+2,L,L+2,L+3)}let b=new Se;b.setAttribute("position",new jt(p,3)),b.setAttribute("normal",new jt(new Float32Array(p.length),3)),b.setAttribute("aW",new jt(g,4)),b.setIndex(_),this.mesh(new se(b,bn.shaft),7)}return this.items=null,this.views=[],this}instances(t){let e=new Map;for(let s of t)e.has(s.n)||e.set(s.n,[]),e.get(s.n).push(s);let i=[];for(let[s,r]of e){let a=new Ke(new Float32Array(r.length*16),16),o=new Ke(new Float32Array(r.length*3),3);r.forEach((c,h)=>{c.m.toArray(a.array,h*16);let u=c.t||{r:1,g:1,b:1};o.setXYZ(h,u.r,u.g,u.b)});let l=yn[s].l[0];for(let c of["s","c","p","g"])l[c]&&i.push({geo:l[c],k:c,mat:a,col:o,n:r.length})}return i}merge(t,e){let i={};for(let s of["s","c","p","g"]){let r=0,a=0,o=[];for(let g of t){let _=yn[g.n].l,b=_[Math.min(e,_.length-1)][s];b&&(o.push([g,b]),r+=b.attributes.position.count,a+=b.index.count)}if(!r)continue;let l=new Float32Array(r*3),c=new Int8Array(r*4),h=new Uint8Array(r*4),u=new Uint8Array(r*4),f=s==="s"||s==="c"?new Float32Array(r*2):null,d=r<65536?new Uint16Array(a):new Uint32Array(a),m=0,x=0;for(let[g,_]of o){let b=g.m.elements,y=_.attributes.position.array,M=_.attributes.normal.array,w=_.attributes.aC.array,v=_.attributes.aM.array,S=y.length/3,C=1/Math.hypot(b[0],b[1],b[2]),A=g.t,L=A?Math.sqrt(A.r):1,k=A?Math.sqrt(A.g):1,I=A?Math.sqrt(A.b):1;for(let G=0;G<S;G++){let q=y[G*3],H=y[G*3+1],V=y[G*3+2],U=(m+G)*3,Q=(m+G)*4;l[U]=b[0]*q+b[4]*H+b[8]*V+b[12],l[U+1]=b[1]*q+b[5]*H+b[9]*V+b[13],l[U+2]=b[2]*q+b[6]*H+b[10]*V+b[14];let ct=M[G*4]*C,yt=M[G*4+1]*C,Gt=M[G*4+2]*C;c[Q]=b[0]*ct+b[4]*yt+b[8]*Gt,c[Q+1]=Tt(b[1]*ct+b[5]*yt+b[9]*Gt,-127,127),c[Q+2]=b[2]*ct+b[6]*yt+b[10]*Gt,h[Q]=Math.min(255,w[G*4]*L),h[Q+1]=Math.min(255,w[G*4+1]*k),h[Q+2]=Math.min(255,w[G*4+2]*I),h[Q+3]=w[G*4+3]}u.set(v,m*4),f&&f.set(_.attributes.aU.array,m*2);let O=_.index.array;for(let G=0;G<O.length;G++)d[x+G]=O[G]+m;m+=S,x+=O.length}let p=new Se;p.setAttribute("position",new pe(l,3)),p.setAttribute("normal",new pe(c,4,!0)),f&&p.setAttribute("aU",new pe(f,2)),p.setAttribute("aC",new pe(h,4,!0)),p.setAttribute("aM",new pe(u,4,!0)),p.setIndex(new pe(d,1));for(let g of[...Object.values(p.attributes),p.index])g.onUpload(Q2);p.boundingSphere=new Ni(new D(0,3,o.reduce((g,[_])=>g+_.z,0)/o.length),46),i[s]=p}return i}grassMat(t){for(let s=t.length-1;s>0;s--){let r=Math.floor(this.R()*(s+1));[t[s],t[r]]=[t[r],t[s]]}let e=new Ke(new Float32Array(t.length*16),16),i=new Ke(new Float32Array(t.length*3),3);return t.forEach((s,r)=>{$r.compose(ki.set(s[0],s[1],s[2]),Pp.setFromEuler(Ip.set(0,s[3],0)),Dp.set(s[4],s[4],s[4])),$r.toArray(e.array,r*16),i.setXYZ(r,s[5].r,s[5].g,s[5].b)}),{mat:e,col:i,n:t.length}}view(t){let e=this.views.find(o=>!o.used);if(e)return e.used=!0,e;let i=new Re,s=(o,l,c)=>{let h=new se(o,l);return h.frustumCulled=!1,h.receiveShadow=!0,h.castShadow=!!c,h},r={s:Qe.surf,c:Qe.card,p:Qe.plant,g:Qe.glow},a={s:pi.surf,c:pi.card,p:pi.plant};e={g:i,used:!0,h:[],seg:this},i.add(s(this.ground,t.gm[this.b]));for(let o of this.paths)i.add(s(o,t.pm[this.b]));for(let o of this.meshes){let l=o.isInstancedMesh?Xc(o.geometry,o.material,o.instanceMatrix,o.instanceColor,o.count):new se(o.geometry,o.material);l.frustumCulled=!1,l.renderOrder=o.renderOrder,i.add(l)}return this.lod.forEach((o,l)=>{let c=new Re,h=new Re,u=new Re;for(let x of o.inst){let p=Xc(x.geo,r[x.k],x.mat,x.col,x.n);p.receiveShadow=x.k!=="g",c.add(p)}for(let x in o.m1){let p=s(o.m1[x],r[x],x!=="g");x!=="g"&&(p.customDepthMaterial=a[x],p.onBeforeShadow=(g,_,b,y,M)=>M.setDrawRange(0,1/0),p.onBeforeRender=(g,_,b,y)=>y.setDrawRange(0,p.userData.so?0:1/0)),h.add(p)}for(let x in o.m2)u.add(s(o.m2[x],r[x]));let f=this.grassI[l],d=null,m=null;f.n&&(d=Xc(t.tuftA,Qe.grass,f.mat,f.col,f.n),m=Xc(t.tuftB,Qe.grass,f.mat,f.col,f.n),d.receiveShadow=!0,d.userData.n=m.userData.n=f.n,i.add(d,m)),i.add(c,h,u),e.h.push({l0:c,l1:h,l2:u,gA:d,gB:m,z:l*ne/2,st:-1})}),this.views.push(e),e}};function Xc(n,t,e,i,s){let r=new Hi(n,t,0);return r.instanceMatrix=e,r.instanceColor=i,r.count=s,r.frustumCulled=!1,r}function Np(n,t,e,i){let s=[],r=[],a=[],o=[];for(let c=0;c<n;c++){let h=i()*$t,u=Math.sqrt(i())*.15,f=Math.cos(h)*u,d=Math.sin(h)*u,m=i.range(.22,.48),x=i.range(.011,.02)*e,p=i()*$t,g=i.range(.15,.55)*m,_=p+1.57,b=s.length/3,y=i.range(.75,1);for(let w=0;w<=t;w++){let v=w/t,S=m*v*(1-.18*v),C=Math.cos(p)*g*v*v,A=Math.sin(p)*g*v*v,L=x*(1-v*.9),k=w===t?[0]:[-1,1];for(let I of k)s.push(f+C+Math.cos(_)*L*I,S,d+A+Math.sin(_)*L*I),r.push(Math.cos(p)*.3,1,Math.sin(p)*.3),a.push(Math.pow(v,.8)*y,m*1.9)}for(let w=0;w<t-1;w++){let v=b+w*2;o.push(v,v+1,v+2,v+1,v+3,v+2)}let M=b+(t-1)*2;o.push(M,M+1,M+2)}let l=new Se;return l.setAttribute("position",new jt(s,3)),l.setAttribute("normal",new jt(r,3)),l.setAttribute("aH",new jt(a,2)),l.setIndex(o),l}var cf=class{constructor(t){this.w=t,this.reset(1)}reset(t){this.R=en(t^1540483477),this.n=[{k:0,g:0},{k:0,g:0}],this.H=0,this.heading=0,this.last=0,this.flat=!1}node(t){for(;this.n.length<=t;){let e=this.n.length,i=this.w.segInfo(e),s=this.n[e-1],r=this.R,a=0,o=0;if(!i.straight){let l=i.curve??.009,c=this.H>.3?-1:this.H<-.3?1:r()<.5?-1:1;a=r()<.24?0:c*r.range(.45,1)*l}i.level||(o=r.range(-1,1)*(i.hill??.062),s.g*o>0&&r()<.6&&(o=-o)),this.H+=(s.k+a)*.5*ne,this.n.push({k:a,g:o})}return this.n[Math.max(0,t)]}at(t){let e=t/ne-.5,i=Math.floor(e),s=e-i,r=s*s*(3-2*s),a=this.node(Math.max(0,i)),o=this.node(Math.max(0,i+1));return[lt(a.k,o.k,r),lt(a.g,o.g,r)]}fill(t,e){let i=Vt.uPA.value,s=Vt.uPB.value,r=.5,a=qu,o=Math.round(a/ei);if(!e){let[p]=this.at(Math.max(0,t));this.heading+=p*Tt(t-this.last,-2,5)}this.last=t;let l=p=>p>0?-p*p*34e-5:0,c=p=>p>0?-2*p*34e-5:0,h=(p,g,_,b,y,M)=>{let w=p*4;i[w]=g,i[w+1]=_,i[w+2]=Math.sin(b),i[w+3]=Math.cos(b),s[w]=y,s[w+1]=M},u=0,f=0,d=0,m=0;h(o,0,0,0,0,this.at(Math.max(0,t))[1]),this.pt=this.pt||[],this.pt.length=0,this.pt.push([0,0,0,0]);for(let p=o+1;p<Xs;p++){let g=(p-1-o)*ei;for(let b=0;b<2;b++){let[y,M]=this.at(Math.max(0,t+g+(b+.5)*ei/2)),w=d+y*ei/4;u+=Math.sin(w)*ei/2,f-=Math.cos(w)*ei/2,d+=y*ei/2,m+=M*ei/2}let _=g+ei;h(p,u,f,d,m+l(_),this.at(Math.max(0,t+_))[1]+c(_)),this.pt.push([u,m+l(_),f,d])}u=f=d=m=0;for(let p=o-1;p>=0;p--){let g=-(o-1-p)*ei;for(let _=0;_<2;_++){let[b,y]=this.at(Math.max(0,t+g-(_+.5)*ei/2)),M=d-b*ei/4;u-=Math.sin(M)*ei/2,f+=Math.cos(M)*ei/2,d-=b*ei/2,m-=y*ei/2}h(p,u,f,d,m,this.at(Math.max(0,t+g-ei))[1])}let x=this.at(Math.max(0,t));this.k=x[0],this.g=x[1]}bend(t,e,i,s){let r=Tt(i,0,150)/ei,a=Math.floor(r),o=r-a,l=this.pt[a],c=this.pt[Math.min(a+1,this.pt.length-1)],h=lt(l[3],c[3],o);return s.set(lt(l[0],c[0],o)+t*Math.cos(h),lt(l[1],c[1],o)+e,lt(l[2],c[2],o)+t*Math.sin(h))}},$c=class{constructor(){this.root=new Re,Rt.scene.add(this.root),this.gm={},this.pm={},this.lib={},this.active=new Map,this.plan=[],this.path=new cf(this),this.gaps=[],this.near=[],this.dark=0}*build(){wp();for(let s of Mn)this.gm[s]=np(s,ni["g_"+s],ni["gN_"+s]),this.pm[s]=sp(s,ni["path_"+s],ni["pathN_"+s],s==="bamboo"?.8:0);let t=en(3);this.tuftA=Np(8,2,1.15,t),this.tuftB=Np(5,1,2.6,t);let e=Object.keys(Xi),i=0;for(let s of e){let r=Xi[s];for(let a of r.flip?[!1,!0]:[!1])this.lib[s+(a?"~":"")]=new qc(s,r.b,r,a).finish();yield++i/e.length}}reset(t=1,e=0){for(let i of this.active.values())this.root.remove(i.g),i.used=!1;this.active.clear(),this.R=en(t^19088743),this.plan.length=0,this.start=e,this.path.reset(t)}biomeIndex(t){return lf(Math.floor(Math.max(0,t)/Xr)+this.start,4)}biomeAtDist(t){return Mn[this.biomeIndex(Math.floor(t/ne))]}segAt(t){if(t<0)return this.start?hf[Mn[this.start-1]]+"_endx":"j_endx";for(;this.plan.length<=t;){let e=this.plan.length,i=Math.floor(e/Xr),s=Mn[lf(i+this.start,4)],r=Tp[s],a=r[(Math.floor(i/4)+this.R.int(0,r.length-1))%r.length],o=this.R()<.5,l=i===0&&!this.start?"home":a[0];for(let c=0;c<Xr;c++){let h=c===0?l:a[c],u=!1,f=h[h.length-1];(f==="*"||f==="!")&&(h=h.slice(0,-1),u=f==="*"?o:!o),this.plan.push(h+(u&&Xi[h].flip?"~":""))}}return this.plan[t]}segInfo(t){return Xi[this.segAt(t).replace("~","")]}low(t){let e=this.info(Math.max(0,t));return e.o.tunnel&&!e.o.hall||e.o.low||e.o.gate&&e.z<14}rebuild(t){let e=Xi[t],i=new qc(t,e.b,e,!1).finish(),s=this.lib[t];for(let[r,a]of this.active)a.seg===s&&(this.root.remove(a.g),this.active.delete(r));this.lib[t]=i}info(t){let e=Math.floor(t/ne),i=this.segInfo(Math.max(0,e)),s=t-e*ne;return{b:i.b,o:i,z:s,i:e,ride:i.ride&&s>=(i.ride[1]??0)&&s<=(i.ride[2]??ne)?i.ride[0]:null,tunnel:!!i.tunnel,bridge:!!i.bridge,gate:!!i.gate}}update(t,e=.016){this.root.position.z=t,Vt.uDist.value=t;let i=Math.floor(t/ne),s=Math.max(-1,i-1),r=i+4;for(let[g,_]of this.active)(g<s||g>r)&&(this.root.remove(_.g),_.used=!1,this.active.delete(g));for(let g=s;g<=r;g++)if(!this.active.has(g)){let _=this.lib[this.segAt(g)].view(this);_.g.position.z=-g*ne,_.i=g,this.root.add(_.g),this.active.set(g,_);for(let b of _.h)b.st=-1;this.onChunk&&this.onChunk(_)}let a=[2,15,27,46][_e.lv]??27,o=[52,66,78,96][_e.lv]??78,l=_e.grass,c=this.back??9;for(let g of this.active.values())g.g.visible=(g.i+1)*ne-t>-c;for(let g of this.active.values())for(let _ of g.h){let b=g.i*ne+_.z-t,y=b+ne/2<-c?3:b<a?0:b<o?1:2,M=b<34&&b>-26,w=y*2+(M?1:0)+l*100;if(_.st!==w){_.st=w,_.l0.visible=y===0,_.l1.visible=y===1||(y===0||y===3)&&M,_.l2.visible=y===2;for(let v of _.l1.children)v.userData.so=y===0||y===3,v.customDepthMaterial&&(v.castShadow=M);_.gA&&(_.gA.visible=b<30&&y!==3,_.gB.visible=!_.gA.visible&&b<80&&y!==3,_.gA.count=Math.round(_.gA.userData.n*l),_.gB.count=Math.round(_.gB.userData.n*l*.6))}}let h=Xr*ne,u=Math.round(t/h),f=u*h,d=Mn[this.biomeIndex(Math.max(0,(u-1)*Xr))],m=Mn[this.biomeIndex(u*Xr)],x=u<=0?1:ot(f-26,f+16,t),p=0;for(let g of this.active.values()){let _=g.seg.o.dark;if(!_)continue;let b=t+5-g.i*ne,y=_[2]*ot(_[0]-7,_[0]+5,b)*ot(_[1]+5,_[1]-6,b);p=Math.max(p,y)}this.dark=Ne(this.dark,p,6,e),Math.abs(this.dark-p)<.004&&(this.dark=p),rp(d,m,x,Math.round(this.dark*200)/200),this.mix={a:d,b:m,t:x}}lamps(t,e){let i=this.near;i.length=0;for(let l of this.active.values()){let c=l.i*ne;if(!(c-t>60||c+ne<t-8))for(let h of l.seg.lights){let u=c-h[2]-t;u<-7||u>44||i.push([u<0?-u*2.2:u,h[0],h[1],-u,h[3],h[4],h[5]??1])}}if(e)for(let l of e)i.push([Math.max(0,-l[2])*.6-4,...l]);i.sort((l,c)=>l[0]-c[0]);let s=Math.min(i.length,_e.lights,qs),r=Vt.uLP.value,a=Vt.uLC.value,o=Vt.uTime.value;for(let l=0;l<s;l++){let c=i[l],h=l===s-1&&i.length>s?Tt((i[s][0]-c[0])/3,0,1):1,u=c[4]===16747056?.86+.14*Math.sin(o*11+c[1]*7)*Math.sin(o*7.3+c[1]):1;r.set([c[1],c[2],c[3],c[5]],l*4),Yr.set(c[4]);let f=3.4*c[6]*h*u*ot(44,34,-c[3])*lt(.35,1,Tt(Vt.uGlow.value,0,1));a.set([Yr.r*f,Yr.g*f,Yr.b*f],l*3)}Vt.uLN.value=s}setGaps(t,e){let i=j2.value;for(let s=0;s<4;s++){let r=t[s];r?(i[s*4]=e-r.d1,i[s*4+1]=e-r.d0,i[s*4+2]=-3.8,i[s*4+3]=3.8):i[s*4]=i[s*4+1]=1e6}}spots(t,e,i=-6,s=60){for(let r of this.active.values()){let a=r.i*ne;if(!(a-t>s||a+ne<t+i))for(let o of r.seg.emit){let l=a-o.z;l>t+i&&l<t+s&&e(o,l)}}}},j2=Vt.uGap;var _s=[{id:"classic",name:"Classic",price:0,fur:12614718,back:9589798,belly:15713676,muzzle:10513472,nose:3416079,paw:5583641,ear:13798002,blush:15892586},{id:"honey",name:"Honey",price:300,fur:15643720,back:13602600,belly:16771502,muzzle:13208628,nose:5911830,paw:8014878,ear:15243888,blush:16748415},{id:"cocoa",name:"Cocoa",price:300,fur:7357482,back:4991510,belly:11567194,muzzle:5517854,nose:2036234,paw:2890254,ear:11036762,blush:15043192},{id:"snow",name:"Snowball",price:600,fur:16052458,back:14210252,belly:16777215,muzzle:15130066,nose:14188424,paw:12629158,ear:16036020,blush:16752556},{id:"berry",name:"Strawberry",price:800,fur:15892388,back:14242431,belly:16765919,muzzle:14641810,nose:9187149,paw:10896746,ear:16756932,blush:16736130},{id:"blue",name:"Blueberry",price:800,fur:5607396,back:3434688,belly:12573951,muzzle:4882383,nose:2046576,paw:2838420,ear:10533108,blush:16752576},{id:"mint",name:"Minty",price:800,fur:6737566,back:4172412,belly:13891555,muzzle:5618060,nose:2056008,paw:3112288,ear:11070666,blush:16752816},{id:"night",name:"Midnight",price:1500,fur:4537452,back:2761800,belly:8024744,muzzle:3485526,nose:1052188,paw:1709872,ear:10517208,blush:12946175},{id:"rainbow",name:"Rainbow",price:4e3,fur:16743088,back:16757575,belly:16774088,muzzle:16752568,nose:8007514,paw:9064400,ear:16765152,blush:16740255,rainbow:!0}],Qr=[{id:"none",name:"No Hat",price:0},{id:"yuzu",name:"Yuzu",price:0},{id:"leaf",name:"Lucky Leaf",price:150},{id:"flower",name:"Flower Crown",price:300},{id:"straw",name:"Straw Hat",price:400},{id:"party",name:"Party Hat",price:500},{id:"shades",name:"Cool Shades",price:700},{id:"prop",name:"Whirly Cap",price:900},{id:"cowboy",name:"Cowboy Hat",price:1200},{id:"phones",name:"Headphones",price:1500},{id:"tophat",name:"Top Hat",price:2e3},{id:"wizard",name:"Wizard Hat",price:3e3},{id:"crown",name:"Gold Crown",price:6e3}],Ai={};function zp(){if(Ai.done)return Ai;let n=Rc.raw,t=new DataView(n.buffer,n.byteOffset),e=t.getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(n.subarray(4,4+e))),s=n.byteOffset+4+e,r=n.buffer,a={u16:Uint16Array,u32:Uint32Array,i8:Int8Array,u8:Uint8Array,ra:Uint8Array};for(let o in i){let l=i[o];if(l.rig){Ai[o+"Rig"]=l.rig;continue}let c=d=>{let[m,x,p]=l.a[d],g=a[x],_=d==="i"?l.ni:l.n*p;return new g(r.slice(s+m,s+m+_*g.BYTES_PER_ELEMENT))},h=c("p"),u=new Float32Array(l.n*3);for(let d=0;d<l.n;d++)for(let m=0;m<3;m++)u[d*3+m]=h[d*3+m]*l.sc[m]+l.lo[m];let f=new Se;f.setAttribute("position",new pe(u,3)),f.setAttribute("normal",new pe(c("n"),4,!0));for(let[d,m]of[["k","aK"],["m","aMk"],["f","aF"],["c","aCb"],["o","aMo"],["C","aC"]])l.a[d]&&f.setAttribute(m,new pe(c(d),4,!0));f.setAttribute("skinIndex",new pe(c("j"),4)),f.setAttribute("skinWeight",new pe(c("w"),4,!0)),f.setIndex(new pe(c("i"),1)),f.boundingSphere=new Ni(new D(0,.6,0),2.4),Ai[o]=f}return Ai.done=1,Rc.raw=null,Ai}var Up=`uniform vec3 uPal[9]; uniform float uSmile, uRb, uPuff; attribute vec4 aK, aMk, aF, aCb, aMo; varying vec3 vFC, vP0, vN0; varying vec4 vF; varying float vNz;
vec3 hue(float h) { return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); }
vec3 coat() { vec3 c = uPal[0]; c = mix(c, uPal[1], aK.x); c = mix(c, uPal[2], aK.y * 0.85); c *= 0.90 + 0.20 * aF.w; if (uRb > 0.5) c = mix(c, pow(hue(fract(position.z * 0.55 + position.y * 0.35 + uTime * 0.06)) * 0.85 + 0.15, vec3(1.6)), 0.85); c = mix(c, uPal[3], aK.z * 0.70 * (1.0 - uRb * 0.6)); c = mix(c, uPal[5], aK.w * 0.85); c = mix(c, uPal[6], aMk.y * 0.8); c = mix(c, uPal[7], aMk.z * 0.55); c = mix(c, uPal[4], aMk.x); c *= 1.0 - 0.72 * aMk.w * (1.0 - aF.z); return mix(c, uPal[8], aF.z); }`,Fp="vFC = coat(); vP0 = position; vN0 = normal; vF = aF; vNz = aMk.x; transformed += aMo.xyz * 0.20 * uSmile; transformed += normal * uPuff * aF.y;",Z2=`float h31(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); } vec3 h33(vec3 p){ p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float vn3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }`,kp="varying vec3 vFC, vP0, vN0; varying vec4 vF; varying float vNz; uniform vec4 uAura; uniform float uGhost;"+Z2,Op="{ vec3 V = normalize(vViewPosition); float rm = pow(1.0 - saturate(dot(V, normal)), 3.0), up = 0.35 + 0.65 * saturate(dot(normal, viewMatrix[1].xyz) + 0.3); reflectedLight.indirectDiffuse += diffuseColor.rgb * uRim * rm * RK * up * gAO; totalEmissiveRadiance += uAura.rgb * uAura.a * (pow(1.0 - saturate(dot(V, normal)), 2.0) + 0.10); }",Bp="if (uGhost > 0.5) { float gx = h21(floor(gl_FragCoord.xy * 0.5) + 0.5); if (gx > 0.50) discard; }";function J2(n){let t=Pe(new Si,"skin",{uniforms:n,vhead:Up,vbegin:Fp,fhead:kp,albedo:Bp+"float bare = 1.0 - smoothstep(0.06, 0.24, vF.y); float gr = vn3(vP0 * 150.0) * 0.55 + vn3(vP0 * 60.0) * 0.45; diffuseColor.rgb = vFC * mix(0.52, 1.0, bare) * mix(0.80, 1.16, gr); gAO = vF.x; gGloss = vNz * vNz * 0.20 + vF.z * 0.30; gWrap = 0.18;",normal:"if (vF.y < 0.2) { float bk = 0.30 - 0.18 * vNz; float e = 0.0035, a = vn3(vP0 * 150.0); vec3 g3 = vec3(vn3((vP0 + vec3(e, 0, 0)) * 150.0) - a, vn3((vP0 + vec3(0, e, 0)) * 150.0) - a, vn3((vP0 + vec3(0, 0, e)) * 150.0) - a); normal = normalize(normal - bk * (viewMatrix * vec4(g3, 0.0)).xyz); }",after:Op.replace("RK","0.5")}),e=Pe(new Si,"fur",{uniforms:n,vhead:"attribute float aL; varying float vL; varying vec3 vTg; uniform vec3 uBlow;"+Up,vbegin:Fp+"vL = aL; { float ln = aF.y * 0.1; transformed += (normal * aL * 0.80 + aCb.xyz * (0.95 * aL * aL) + uBlow * aL * aL) * ln; } vTg = normalize(normal * 0.55 + aCb.xyz * (0.5 + 1.6 * aL));",vend:"vTg = normalize((viewMatrix * vec4(mat3(mW) * vTg, 0.0)).xyz);",fhead:kp+"varying float vL; varying vec3 vTg;",albedo:Bp+`float ln = vF.y * 0.1; if (ln < 0.0045) discard; float cs = ln < 0.013 ? 0.0062 : ln < 0.021 ? 0.0088 : 0.0135; const mat3 R3 = mat3(0.36, 0.48, -0.80, -0.80, 0.60, 0.0, 0.48, 0.64, 0.60); vec3 q = R3 * vP0 / cs, c = floor(q), r = h33(c), d = fract(q) - (0.25 + 0.5 * r), nn = normalize(R3 * vN0); d -= nn * dot(d, nn);
      float len = (0.55 + 0.45 * r.x) * (0.62 + 0.55 * vn3(vP0 * 17.0)), w = 0.50 * (1.0 - 0.80 * vL / max(len, 0.01)), dd = length(d), aa = max(fwidth(dd), 0.02), al = vL > len ? 0.0 : smoothstep(w + aa, w - aa, dd), fr = smoothstep(0.55, 1.4, length(fwidth(q))); al = mix(al, step(r.y, 1.0 - vL * 0.85), fr); if (al < 0.18) discard; diffuseColor.a = al;
      diffuseColor.rgb = vFC * mix(0.52, 1.30, pow(vL, 0.75)) * (0.84 + 0.34 * r.z); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.22, 1.08, 0.86), smoothstep(0.55, 1.0, vL) * step(0.72, r.y)); gAO = vF.x * mix(0.55, 1.0, vL); gWrap = 0.22;`,after:"{ vec3 V = normalize(vViewPosition), S3 = normalize((viewMatrix * vec4(uSunWd, 0.0)).xyz), H3 = normalize(V + S3); float th = dot(normalize(vTg), H3), sp = pow(max(0.0, sqrt(max(0.0, 1.0 - th * th))), 44.0), lit = clamp(dot(reflectedLight.directDiffuse, vec3(0.8)) * 2.0, 0.0, 1.0); reflectedLight.directDiffuse += uSunC * 0.045 * sp * lit * vL * (diffuseColor.rgb + 0.12); }"+Op.replace("RK","1.0 * vL")});return e.alphaToCoverage=!0,{skin:t,fur:e}}var Fn=null;function ff(){if(Fn)return Fn;let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d"),e=128;t.fillStyle="#1a0d06",t.fillRect(0,0,256,256);let i=t.createRadialGradient(e,e,10,e,e,100);i.addColorStop(0,"#050201"),i.addColorStop(.46,"#0a0402"),i.addColorStop(.55,"#4a240e"),i.addColorStop(.8,"#a05c26"),i.addColorStop(.93,"#4a220d"),i.addColorStop(1,"#120804"),t.fillStyle=i,t.beginPath(),t.arc(e,e,100,0,7),t.fill(),t.globalAlpha=.35;for(let d=0;d<90;d++){let m=d/90*$t;t.strokeStyle=d%3?"#b87434":"#1c0d05",t.lineWidth=1.6,t.beginPath(),t.moveTo(e+Math.cos(m)*52,e+Math.sin(m)*52),t.lineTo(e+Math.cos(m)*90,e+Math.sin(m)*90),t.stroke()}t.globalAlpha=1,i=t.createLinearGradient(0,40,0,220),i.addColorStop(0,"rgba(0,0,0,0.75)"),i.addColorStop(.5,"rgba(0,0,0,0.12)"),i.addColorStop(1,"rgba(255,180,100,0.35)"),t.fillStyle=i,t.beginPath(),t.arc(e,e,100,0,7),t.fill();let s=new Gi(n);s.colorSpace=Ve;let r=document.createElement("canvas");r.width=r.height=128;let a=r.getContext("2d");a.fillStyle="#fff8ec",a.fillRect(0,0,128,128),a.strokeStyle="#2a160c",a.lineWidth=9,a.lineCap="round",a.beginPath();for(let d=0;d<70;d++){let m=d*.24,x=3+d*.62;a.lineTo(64+Math.cos(m)*x,64+Math.sin(m)*x)}a.stroke();let o=new Gi(r);o.colorSpace=Ve;let l=d=>{let m=new dn(d,26,18),x=m.attributes.position,p=m.attributes.uv;for(let g=0;g<x.count;g++){let _=Math.acos(Tt(-x.getZ(g)/d,-1,1))/1.5,b=Math.hypot(x.getX(g),x.getY(g))||1;p.setXY(g,.5+x.getX(g)/b*_*.45,.5+x.getY(g)/b*_*.45)}return m},c=d=>Pe(new Si,"eye",{uniforms:{tE:{value:d}},vhead:"varying vec2 vE;",vbegin:"vE = uv;",fhead:"uniform sampler2D tE; varying vec2 vE;",albedo:"diffuseColor.rgb = texture2D(tE, vE).rgb; gGloss = 0.75; gWrap = 0.3;"}),h=(d,m,x)=>{let p=[],g=[],_=[];for(let v=0;v<=8;v++)for(let S=0;S<=16;S++){let C=S/16*At,A=lt(m,x,v/8),L=Math.cos(C),k=Math.sin(C)*Math.cos(A),I=-Math.sin(C)*Math.sin(A);p.push(L*d,k*d,I*d),g.push(L,k,I)}let M=17;for(let v=0;v<8;v++)for(let S=0;S<16;S++){let C=v*M+S;_.push(C,C+M,C+1,C+1,C+M,C+M+1)}let w=new Se;return w.setAttribute("position",new jt(p,3)),w.setAttribute("normal",new jt(g,3)),w.setIndex(_),w},u=(d,m)=>{let x=new Bs(Array.from({length:13},(p,g)=>{let _=lt(.12,At-.12,g/12);return new D(Math.cos(_)*d,Math.sin(_)*Math.cos(m)*d,-Math.sin(_)*Math.sin(m)*d)}));return new Ir(x,20,d*.055,5)},f=(d,m)=>Pe(new Si({side:Le}),"pl"+m,{fhead:"uniform float uGhost;",uniforms:{uGhost:{value:0}},albedo:`gGloss = ${d.toFixed(2)}; gWrap = 0.25;`});return Fn={eye:c(s),dizzy:c(o),sph:l(1),lidU:h(1,-1.35,.72),lidL:h(1,2.55,3.9),lashU:u(1.012,.72),lashL:u(1.008,2.55),plain:f,white:Pe(new oi({color:16777215}),"white",{nofog:1}),disc:new Lr(1,20)},Fn}var Yc=[-1,2,0,2,3,4,5,5,5,3,9,10,3,12,13,1,15,16,1,18,19],Ew=new Ht(1,1,1),no=new Ht,K2=new D,Aw=new We,Qc=(n,t)=>Math.atan2(t,-n),$i=class{constructor(t="capy",e={}){zp(),this.kind=t,this.k=t==="baby"?.6:1;let i=this.r=Ai[t+"Rig"],s=e.lod||0;this.lod=s,this.root=new Re,this.rig=new Re,this.root.add(this.rig),this.body=this.rig;let r=[[0,0,0],i[13],i[14],i[15],i[16],i[0],[i[0][0],i[0][1]+i[4][1]*i[1][0],i[0][2]+i[4][2]*i[1][0]],[i[0][0]-i[3][0]*i[1][0],i[0][1]+(i[3][1]-.05)*i[1][0],i[0][2]+i[3][2]*i[1][0]],[i[0][0]+i[3][0]*i[1][0],i[0][1]+(i[3][1]-.05)*i[1][0],i[0][2]+i[3][2]*i[1][0]]];r[5]=[0,i[0][1]-.06*this.k,i[0][2]+.13*this.k],this.leg=[];for(let[b,y]of[[5,-1],[5,1],[9,-1],[9,1]]){let M=[0,1,2,3].map(S=>[y*i[b+S][0],i[b+S][1],i[b+S][2]]);r.push(M[0],M[1],M[2]);let w=Math.hypot(M[1][1]-M[0][1],M[1][2]-M[0][2]),v=Math.hypot(M[2][1]-M[1][1],M[2][2]-M[1][2]);this.leg.push({J:M,l1:w,l2:v,r1:Qc(M[1][1]-M[0][1],M[1][2]-M[0][2]),r2:Qc(M[2][1]-M[1][1],M[2][2]-M[1][2]),fy:M[2][1]-M[3][1],fz:M[2][2]-M[3][2],front:b===5,z0:M[3][2],y0:M[3][1],x0:M[3][0],y:M[3][1],z:M[3][2],x:0,p:0})}this.pos=r;let a=this.b=r.map(()=>new ks);r.forEach((b,y)=>{let M=Yc[y]>=0?r[Yc[y]]:[0,0,0];a[y].position.set(b[0]-M[0],b[1]-M[1],b[2]-M[2]),a[y].userData.p=a[y].position.clone(),Yc[y]>=0&&a[Yc[y]].add(a[y])}),this.rig.add(a[0]),this.rig.updateMatrixWorld(!0),this.skel=new Rr(a);let o=Array.from({length:9},()=>new Ht);this.u={uPal:{value:o},uSmile:{value:.4},uRb:{value:0},uPuff:{value:0},uAura:{value:new ce(0,0,0,0)},uGhost:{value:0},uBlow:{value:new D},uSunWd:Vt.uSunW};let l=J2({uSunWd:Vt.uSunW,...this.u});l.skin.onBeforeCompile=(b=>y=>{b(y),y.fragmentShader=`uniform vec3 uSunWd;
`+y.fragmentShader})(l.skin.onBeforeCompile),l.fur.onBeforeCompile=(b=>y=>{b(y),y.fragmentShader=`uniform vec3 uSunWd;
`+y.fragmentShader})(l.fur.onBeforeCompile),this.mats=l;let c=Ai[t+s],h=(b,y,M)=>{let w=new Ar(b,y);return w.bind(this.skel,new zt),w.frustumCulled=!1,w.castShadow=!!M,w.receiveShadow=!0,M&&(w.customDepthMaterial=pi.char),this.rig.add(w),w};this.skinM=h(c,l.skin,e.shadow!==!1);let u=new zs;for(let b in c.attributes)u.setAttribute(b,c.attributes[b]);u.setIndex(c.index),u.boundingSphere=c.boundingSphere,this.ig=u,this.shells=0,this.maxShells=e.shells||99,this.furM=h(u,l.fur,!1),this.setShells();let f=ff(),d=this.nailMat=f.plain(.4,"n");d.color.set(2891286),s||h(Ai[t+"nail"],d,!1);let m=i[1][0],x=i[1][1]*m,p=a[5],g=r[5],_=(b,y,M)=>new D(i[0][0]+b*m-g[0],i[0][1]+y*m-g[1],i[0][2]+M*m-g[2]);if(this.lidMat=f.plain(.06,"l"),this.lashMat=f.plain(.1,"s"),this.lashMat.color.set(1838856),this.eyes=[],s)this.liteFace(p,_,i,x,m,t);else for(let b of[-1,1]){let y=new Re;y.position.copy(_(b*i[2][0],i[2][1],i[2][2])),y.rotation.set(.08,-b*.62,0,"YXZ"),p.add(y);let M=new se(f.sph,f.eye);M.scale.setScalar(x),y.add(M);let w=new se(f.disc,f.white);w.scale.setScalar(x*.27),w.position.set(-x*.26,x*.36,-x*.925),w.lookAt(0,0,0),w.rotateY(At);let v=new se(f.disc,f.white);v.scale.setScalar(x*.11),v.position.set(x*.3,-x*.3,-x*.935),y.add(w,v),w.position.multiplyScalar(1.01),w.lookAt(y.position.clone().set(0,0,0)),w.rotation.set(-.38,.28+At,0),v.rotation.set(.32,At-.3,0);let S=new Re,C=new Re;S.scale.setScalar(x*1.075),C.scale.setScalar(x*1.06);let A=new se(f.lidU,this.lidMat),L=new se(f.lidL,this.lidMat),k=new se(f.lashU,this.lashMat);S.add(A,k),C.add(L);let I=new Re;I.add(S,C),y.add(I),this.eyes.push({g:y,ball:M,hl:w,h2:v,up:S,lo:C,tilt:I,s:b})}if(!s){this.toothMat=f.plain(.7,"t"),this.toothMat.color.set(16774364),this.tongMat=f.plain(.5,"g"),this.tongMat.color.set(15229050);let b=t==="baby"?.76:1;for(let v of[-1,1]){let S=new se(new Cr(.0195,.03,4,10),this.toothMat);S.scale.set(1.05,1,.55).multiplyScalar(m),S.position.copy(_(v*.0205,-.128,-.475*b)),p.add(S)}let y=r[6],M=new se(new dn(.1,16,10),this.tongMat);M.scale.set(.72,.26,1.25).multiplyScalar(m);let w=i[1][2];{let v=-.142-i[4][1],S=-.345*b-i[4][2],C=Math.cos(w),A=Math.sin(w);M.position.set(0,(v*C+S*A)*m,(-v*A+S*C)*m),M.rotation.x=-w+.04}a[6].add(M)}if(this.hatAnchor=new Re,this.hatAnchor.position.copy(_(0,.245,-.03)),this.hatAnchor.scale.setScalar(m*(t==="baby"?1:1.08)),p.add(this.hatAnchor),this.hat=null,this.hatId=null,!e.lite){this.stars=new Re;for(let y=0;y<4;y++){let M=this.prop("star");this.stars.add(M)}this.stars.visible=!1,this.rig.add(this.stars),this.balloons=this.prop("balloons"),this.balloons.position.set(0,.98,.05),this.balloons.visible=!1,this.rig.add(this.balloons),this.magnet=this.prop("p_magnet"),this.magnet.visible=!1,this.magnet.scale.setScalar(1.05),this.root.add(this.magnet),this.halo=new Re;for(let y=0;y<5;y++)this.halo.add(this.prop("star"));this.halo.visible=!1,this.rig.add(this.halo),this.springs=[];let b=this.prop("p_spring");for(let y=0;y<4;y++){let M=b.clone();M.visible=!1,M.scale.set(.32,.34,.32),this.rig.add(M),this.springs.push(M)}this.bubble=new se(new dn(1,36,24),ty()),this.bubble.visible=!1,this.bubble.renderOrder=6,this.root.add(this.bubble)}this.blob=new se(new Li(1.5*this.k,2.1*this.k),Hp()),this.blob.rotation.x=-At/2,this.blob.renderOrder=1,this.root.add(this.blob),this.t=Math.random()*9,this.phase=0,this.blink=2,this.blinkT=0,this.earTw=1.5,this.earT=0,this.w={run:0,air:0,slide:0,fly:0,sit:0,idle:1,ride:0,hang:0,dance:0,swim:0},this.a={mode:"idle",grounded:!0,sliding:!1,vy:0,speed:0,landT:9,stumbleT:9,deadT:0,happyT:9,look:0,lookY:0,dance:0,danceT:0,lane:0,slope:0,ride:null,near:0},this.f={lid:.22,low:0,tilt:0,jaw:0,smile:.4,look:0,lookY:0},this.mood="happy",this.sq=1,this.gather=0,this.skinId=null,this.setSkin("classic")}liteFace(t,e,i,s,r,a){let o=ff(),l="lite"+a;if(!Ai[l]){let u={p:[],n:[],c:[],i:[]},f={p:[],n:[],c:[],i:[]},d=(b,y,M,w)=>{let v=b.p.length/3,S=y.attributes.position,C=y.attributes.normal,A=new ie().getNormalMatrix(M),L=new D;for(let k=0;k<S.count;k++){L.fromBufferAttribute(S,k);let I=typeof w=="function"?w(L):w;no.set(I);let O=w===16777215?2.2:1;b.c.push(no.r*O,no.g*O,no.b*O),L.applyMatrix4(M),b.p.push(L.x,L.y,L.z),L.fromBufferAttribute(C,k).applyMatrix3(A).normalize(),b.n.push(L.x,L.y,L.z)}for(let k of y.index.array)b.i.push(k+v)},m=(b,y,M,w)=>{let v=new zt().compose(b,new We().setFromEuler(y),new D(M,M,M));return w?w.clone().multiply(v):v},x=new dn(1,16,12),p=new Lr(1,10),g=b=>{let y=Math.acos(Tt(-b.z,-1,1));return y<.6?525057:y<.74?4858894:y<1.1?9063456:y<1.3?4858381:1181700};for(let b of[-1,1]){let y=m(e(b*i[2][0],i[2][1],i[2][2]),new Fe(.08,-b*.62,0,"YXZ"),1);d(u,x,m(new D,new Fe,s,y),g),d(u,p,m(new D(-s*.27,s*.37,-s*.95),new Fe(-.38,.28+At,0),s*.27,y),16777215),d(u,p,m(new D(s*.31,-s*.31,-s*.96),new Fe(.32,At-.3,0),s*.11,y),16777215);let M=a==="baby"?.18:.42;d(f,o.lidU,m(new D,new Fe(-lt(-.1,1.18,M),0,0),s*1.075,y),16777215)}let _=b=>{let y=new Se;return y.setAttribute("position",new jt(b.p,3)),y.setAttribute("normal",new jt(b.n,3)),y.setAttribute("color",new jt(b.c,3)),y.setIndex(b.i),y};Ai[l]=[_(u),_(f)]}Fn.lite||(Fn.lite=o.plain(.9,"f"),Fn.lite.vertexColors=!0);let c=new se(Ai[l][0],Fn.lite),h=new se(Ai[l][1],this.lidMat);t.add(c,h)}prop(t){let e=new Re,i=yn[t].l[0];for(let[s,r]of[["s",Qe.surf],["p",Qe.plant],["g",Qe.glow]])if(i[s]){let a=new se(i[s],r);a.castShadow=!1,a.receiveShadow=s!=="g",e.add(a)}return e}setShells(){let t=Math.min(_e.shells,this.maxShells),e=this.lod||_e.lv>=2?this.kind+this.lod:this.kind+"1";if(Ai[e]&&this.src!==e){this.src=e;let s=Ai[e];for(let r in s.attributes)this.ig.setAttribute(r,s.attributes[r]);this.ig.setIndex(s.index)}if(t===this.shells)return;this.shells=t;let i=new Float32Array(t);for(let s=0;s<t;s++)i[s]=(s+1)/t;this.ig.setAttribute("aL",new Ke(i,1)),this.ig.instanceCount=t}setSkin(t){if(this.skinId===t)return;this.skinId=t;let e=_s.find(s=>s.id===t)||_s[0],i=this.u.uPal.value;["fur","back","belly","muzzle","nose","paw","ear","blush"].forEach((s,r)=>i[r].set(e[s])),i[8].set(9054772),this.u.uRb.value=e.rainbow?1:0,this.lidMat.color.set(e.muzzle).lerp(no.set(e.back),.45)}setHat(t){if(this.hatId===t||(this.hatId=t,this.hat&&this.hatAnchor.remove(this.hat),this.hat=null,this.blade=null,!t||t==="none"||!yn["h_"+t]))return;let e=this.prop("h_"+t);e.children.forEach(i=>{i.castShadow=!0,i.customDepthMaterial=i.geometry.attributes.aU?pi.surf:pi.plant}),t==="prop"&&(this.blade=this.prop("h_prop_blade"),this.blade.position.y=.222,e.add(this.blade)),this.hatAnchor.add(e),this.hat=e}ghost(t){this.u.uGhost.value=t?1:0,this.skinM.castShadow=!t,this.blob.visible=!t}happy(){this.a.happyT=0}update(t,e=0){let i=this.a,s=this.w,r=this.t+=t,a=this.k,o=this.b,l=i.mode,c=this.pos,h=(P,tt,ut=14)=>{s[P]=Ne(s[P],tt?1:0,ut,t),s[P]<.002&&(s[P]=0)},u=l==="run";h("run",u&&i.grounded&&!i.sliding,18),h("air",u&&!i.grounded&&!i.sliding,16),h("slide",u&&i.sliding,20),h("fly",l==="fly",6),h("sit",l==="dead"||l==="sit",9),h("idle",l==="idle",8),h("ride",l==="ride",8),h("hang",l==="hang",8),h("dance",l==="dance",9),h("swim",l==="swim",8),i.landT+=t,i.stumbleT+=t,i.happyT+=t,l==="dead"&&(i.deadT+=t),l==="dance"?i.danceT+=t:i.danceT=0;let f=Math.max(i.speed,2.2),d=(1.9+f*.115)*a,m=.44*a,x=Tt(m/d,.1,.34);this.phase=(this.phase+t*f*(u?1:.3)/d)%1;let p=this.phase,g=P=>Math.cos((p-P)*$t),_=0,b=0,y=0,M=0,w=0,v=0,S=0,C=0,A=0,L=0,k=0,I=0,O=0,G=0,q=1,H=1,V=this.leg.map(()=>[0,0,0,0]),U={lid:.24,low:0,tilt:0,jaw:0,smile:.45,look:0,lookY:0};if(s.run){let P=s.run,tt=g(.24),ut=Tt(f/22,.45,1);_+=P*a*(.03+.05*ut*g(.3)+.018*Math.cos((p-.05)*$t*2)),y+=P*.1*ut*g(.93),v+=P*ut*(.1-.26*tt),S+=P*ut*(-.06+.2*tt),A+=P*(-.02-.09*ut*tt),L+=P*(.02-.07*ut*g(.93)),H+=P*.045*ut*tt,O+=P*(.3+.3*g(.42)),b-=P*.03*ut*tt*a,M+=P*.02*Math.sin(p*$t),this.gather=tt;let Lt=[.44,.545,.02,.11];for(let Ot=0;Ot<4;Ot++){let me=this.leg[Ot],Ct=((p-Lt[Ot])%1+1)%1,F=me.front?-.1*a:.05*a,be,re,Me;if(Ct<x){let st=Ct/x;be=lt(-m/2,m/2,st),re=0,Me=lt(.05,-.55,Math.max(0,st-.55)/.45)}else{let st=(Ct-x)/(1-x),He=st*st*(3-2*st),Xt=(me.front?.16:.13)*a*ut;be=lt(m/2,-m/2,He)+(st<.35?Math.sin(st/.35*At)*Xt*.9:-Math.sin((st-.35)/.65*At)*Xt),re=Math.sin(Math.pow(st,.85)*At)*(.17+.07*ut)*a,Me=lt(-1.25,.25,ot(.05,.9,st))}V[Ot][0]+=P*(be+F),V[Ot][1]+=P*re,V[Ot][2]+=P*Me}U.lid+=.02,U.tilt+=P*.1}if(s.air){let P=s.air,tt=Tt(i.vy/9,-1,1),ut=Math.max(0,tt),Lt=Math.max(0,-tt),Ot=1-Math.abs(tt);y+=P*(ut*.42+Ot*.05-Lt*.32),v+=P*(-.2*ut+.18*Ot+.05*Lt),S+=P*(.16*ut-.1*Ot-.1*Lt),A+=P*(-.1*ut+.05*Lt),L+=P*(-.16*ut+.22*Lt),O+=P*(.7*ut-.7*Lt),H+=P*.05*ut;let me=[[-.1,.26,-1],[-.24,.2,-.5],[-.34,.05,.15]],Ct=[[.46,.06,-1.35],[.2,.22,-1],[-.08,.16,-.2]];for(let F=0;F<4;F++){let be=this.leg[F],re=be.front?me:Ct,Me=F%2?.06:-.03;for(let st=0;st<3;st++){let He=re[0][st]*ut+re[1][st]*Ot+re[2][st]*Lt;V[F][st]+=P*(st<2?He*a:He)}V[F][0]+=P*Me*a}U.jaw+=P*.45*Ot,U.lid-=P*.16,U.smile+=P*.4}if(s.slide){let P=s.slide,tt=Math.sin(r*34);_-=P*.265*a,y+=P*.03,v+=P*-.1,S+=P*.12,A+=P*-.16,L+=P*.02,k+=P*.02*tt,O+=P*.95,H+=P*.09,q-=P*.1,M+=P*.02*tt;for(let ut=0;ut<4;ut++){let Lt=this.leg[ut];V[ut][0]+=P*(Lt.front?-.46:.42)*a,V[ut][1]+=P*(Lt.front?.03:.05)*a,V[ut][2]+=P*(Lt.front?.35:-1.3),V[ut][3]+=P*(ut%2?.07:-.07)*a}U.lid+=P*.3,U.low+=P*.35,U.smile+=P*.5}if(s.fly){let P=s.fly;y+=P*(.18+.05*Math.sin(r*2.2)),M+=P*.1*Math.sin(r*1.7),v+=P*.1,S+=P*-.05,L+=P*-.1,O+=P*.25*Math.sin(r*5);for(let tt=0;tt<4;tt++){let ut=this.leg[tt],Lt=Math.sin(r*6.5+tt*1.7);V[tt][0]+=P*(ut.front?-.1+.13*Lt:.12+.13*Lt)*a,V[tt][1]+=P*(.05+.05*Math.cos(r*6.5+tt*1.7))*a,V[tt][2]+=P*(-.4+.3*Lt)}U.jaw+=P*.55,U.lid-=P*.18,U.smile+=P*.6}if(s.idle){let P=s.idle,tt=Math.sin(r*1.9);q+=P*.012*tt,_+=P*.004*tt*a,k+=P*(.3*Math.sin(r*.43)*ot(-.3,.6,Math.sin(r*.21))+.05*Math.sin(r*1.3))+P*i.look,L+=P*(.03*Math.sin(r*.7)+i.lookY),I+=P*.05*Math.sin(r*.6+1),M+=P*.012*Math.sin(r*.5);let ut=ot(.5,.8,Math.sin(r*.17+2));U.jaw+=P*ut*(.1+.1*Math.sin(r*9));let Lt=ot(.965,.995,Math.sin(r*.13));U.jaw+=P*Lt*1,U.lid+=P*Lt*.7,L-=P*Lt*.25,U.look=P*.5*Math.sin(r*.43+.4),U.smile+=P*.25}if(s.ride){let P=s.ride,tt=i.ride,ut=Math.sin(r*9)*.008+Math.sin(r*5.3)*.01;_+=P*(tt==="cart"?.1:0)*a+P*ut,i.sliding?(_-=P*.24*a,A+=P*.35,L+=P*.1,U.lid+=P*.3,U.low+=P*.3,O+=P*.8):(y+=P*.12,A+=P*-.06,O+=P*(.45+.15*Math.sin(r*12))),k+=P*i.lane*-.25,M+=P*i.lane*.22;for(let Lt=0;Lt<4;Lt++){let Ot=this.leg[Lt];V[Lt][0]+=P*(Ot.front?-.05:.02)*a,V[Lt][3]+=P*(Lt%2?.05:-.05)*a}i.grounded||(U.jaw+=P*.7,U.lid-=P*.18),U.smile+=P*.5,U.jaw+=P*.18}if(s.hang){let P=s.hang,tt=Math.sin(r*2.6)*.1;y+=P*(1.12+tt+Tt(i.vy*.03,-.3,.3)),_+=P*.36,b+=P*.4,A+=P*-.55,L+=P*-.42,v+=P*(i.sliding?.75:.15+tt),M+=P*i.lane*.35;for(let ut=0;ut<4;ut++)this.leg[ut].front?(V[ut][0]+=P*-.06,V[ut][1]+=P*1.36,V[ut][2]+=P*1.2,V[ut][3]+=P*(ut%2?.02:-.02)):(V[ut][0]+=P*(i.sliding?-.35:.1+.16*Math.sin(r*5+ut*2)),V[ut][1]+=P*(i.sliding?.55:.12),V[ut][2]+=P*-.6);U.jaw+=P*.6,U.lid-=P*.15,U.smile+=P*.6,O+=P*.6}if(s.sit){let P=s.sit,tt=l==="dead"?Math.sin(r*3.2)*.1*Math.exp(-i.deadT*.25):.03*Math.sin(r*1.4);y+=P*.98,_+=P*-.22*a,b+=P*-.12*a,v+=P*.45,S+=P*-.18,A+=P*-.52,L+=P*-.34,I+=P*tt,k+=P*tt*.6,M+=P*tt*.5;for(let ut=0;ut<4;ut++)this.leg[ut].front?(V[ut][0]+=P*(.18+(ut%2?.02:0))*a,V[ut][1]+=P*(.36+.02*Math.sin(r*2+ut))*a,V[ut][2]+=P*-.35,V[ut][3]+=P*(ut%2?-.03:.03)*a):(V[ut][0]+=P*-.36*a,V[ut][1]+=P*.05*a,V[ut][2]+=P*1.05,V[ut][3]+=P*(ut%2?.1:-.1)*a);O+=P*-.5,l==="dead"&&(U.smile-=P*1.25,U.jaw+=P*.3*ot(2.6,.4,i.deadT),U.lid+=P*.1)}if(s.dance){let P=s.dance,tt=i.danceT,ut=i.dance%4,Lt=tt*(128/60)*At,Ot=Math.sin(Lt),me=Math.abs(Math.sin(Lt));if(U.smile+=P*.7,U.jaw+=P*(.35+.35*me),U.lid+=P*.05,O+=P*.4*Ot,ut===0){_+=P*.16*me*a,w+=P*Math.floor(tt/1.875)*0+P*ot(1.4,1.875,tt%1.875)*$t,M+=P*.08*Ot,I+=P*.18*Ot;for(let Ct=0;Ct<4;Ct++)V[Ct][1]+=P*Math.max(0,Ct===0||Ct===3?Ot:-Ot)*.2*a,V[Ct][2]+=P*-.5*Math.max(0,Ct===0||Ct===3?Ot:-Ot)}else if(ut===1)w+=P*.42*Ot,C+=P*-.45*Ot,k+=P*-.35*Ot,I+=P*.15*Math.sin(Lt*2),_+=P*.05*Math.abs(Math.cos(Lt))*a,v+=P*.12*me;else if(ut===2){y+=P*1.1,_+=P*(.02+.07*me)*a,b+=P*.22*a,A+=P*-.6,L+=P*-.4,v+=P*-.1,I+=P*.16*Ot,M+=P*.1*Ot;for(let Ct=0;Ct<4;Ct++)if(this.leg[Ct].front){let be=Ct%2?Ot:-Ot;V[Ct][0]+=P*(.02-.12*be)*a,V[Ct][1]+=P*(.72+.2*be)*a,V[Ct][2]+=P*.6}else V[Ct][0]+=P*.04*a}else{let Ct=tt%3;_+=P*(.42*Math.max(0,Math.sin(Ct/.75*At))*(Ct<.75?1:0)+.05*me)*a,w+=P*(Ct<.75?Ct/.75*$t:0),I+=P*.2*Ot;for(let F=0;F<4;F++)V[F][1]+=P*(Ct<.75?.1:0)*a;M+=P*.12*Ot*(Ct>.75?1:0)}}if(s.swim){let P=s.swim;_+=P*(-.4+.015*Math.sin(r*1.4))*a,k+=P*(.35*Math.sin(r*.37+this.phase)),L+=P*-.05,U.lid+=P*.42,U.low+=P*.2,U.smile+=P*.4}if(i.landT<.32&&!s.sit){let P=i.landT/.32,tt=Math.sin(P*At)*(1-P);_-=.19*tt*a,q-=.16*tt,H+=.08*tt,v+=.14*tt,S-=.12*tt,L+=.22*tt,U.lid+=.4*tt}if(i.stumbleT<.85&&!s.sit){let P=i.stumbleT/.85,tt=Math.sin(Math.min(1,P*1.6)*At)*(1-P*.4);y-=.34*tt,L+=.1*tt,k+=.42*Math.sin(P*26)*(1-P),M+=.18*Math.sin(P*15)*(1-P),_+=.05*tt,U.smile-=1.5*(1-P),U.jaw+=.65*tt,U.lid+=.55*ot(.25,0,P)-.2,U.low+=.6*ot(.3,0,P)}if(i.happyT<.9){let P=i.happyT/.9;_+=Math.sin(Math.min(1,P*1.5)*At)*.26*a,U.jaw+=.8*(1-P),U.smile+=.8*(1-P),U.lid+=.4*Math.sin(P*At),O-=.4*Math.sin(P*At*3)*(1-P);for(let tt=0;tt<4;tt++)V[tt][1]+=Math.sin(Math.min(1,P*1.5)*At)*.24*a}i.near>0&&(U.lid-=.22*i.near,U.jaw+=.4*i.near,U.smile-=.7*i.near),this.mood==="scared"?(U.lid-=.15,U.smile-=.8,U.jaw+=.25):this.mood==="calm"&&(U.lid+=.28);let Q=this.rig;Q.position.set(0,_,b),Q.rotation.set(y,w,M,"YXZ"),Q.scale.set(1+(1-q)*.5,q,H);let ct=Tt(i.lane,-1,1);o[2].rotation.set(0,C-ct*.18*(u?1:0),0),o[1].rotation.set(v,-C*.8+ct*.12*(u?1:0),0),o[3].rotation.set(S,C*.6-ct*.16*(u?1:0),0),o[4].rotation.set(A,0,0),o[5].rotation.set(L-(y+S+A)*.55*(u?1:0),k-ct*.22*(u?1:0),I,"YXZ");let yt=(P,tt,ut,Lt,Ot)=>{let me=o[Lt].userData.p,Ct=Math.cos(ut),F=Math.sin(ut);return[P+me.y*Ct-me.z*F,tt+me.y*F+me.z*Ct]},Gt=yt(0,0,0,2),j=yt(Gt[0],Gt[1],0,3),z=yt(Gt[0],Gt[1],0,1),it=Math.cos(-y),vt=Math.sin(-y),ht=Math.max(s.hang,0);for(let P=0;P<4;P++){let tt=this.leg[P],ut=9+P*3,Lt=tt.front?S:v,Ot=yt(...tt.front?j:z,Lt,ut),me=tt.y0+V[P][1]-_,Ct=tt.z0+V[P][0]-b;q!==1&&(me/=q);let F=me*it-Ct*vt,be=me*vt+Ct*it,re=V[P][2]-y,Me=Math.cos(re),st=Math.sin(re),He=F+tt.fy*Me-tt.fz*st,Xt=be+tt.fy*st+tt.fz*Me,Jt=He-Ot[0],R=Xt-Ot[1],T=Math.hypot(Jt,R),W=(tt.l1+tt.l2)*.998;T>W&&(Jt*=W/T,R*=W/T,T=W),T=Math.max(T,Math.abs(tt.l1-tt.l2)+.03*a);let nt=Math.acos(Tt((tt.l1*tt.l1+T*T-tt.l2*tt.l2)/(2*tt.l1*T),-1,1)),et=Qc(Jt,R),pt=tt.front?et+nt:et-nt,gt=Ot[0]-Math.cos(pt)*tt.l1,J=Ot[1]+Math.sin(pt)*tt.l1,K=Qc(Ot[0]+Jt-gt,Ot[1]+R-J),mt=tt.r1-pt,It=tt.r2-K;o[ut].rotation.set(mt-Lt,0,V[P][3]*2.2),o[ut+1].rotation.set(It-mt,0,0),o[ut+2].rotation.set(re-It,0,-V[P][3]*1.6),tt.gy=F,tt.gz=be}this.earTw-=t,this.earTw<0&&(this.earTw=1.2+Math.random()*3,this.earT=.35,this.earS=Math.random()<.5?0:1),this.earT=Math.max(0,this.earT-t);let Wt=Math.sin((1-this.earT/.35)*At*3)*(this.earT>0?.35:0);o[7].rotation.set(O+(this.earS?0:Wt),0,G+.1*O),o[8].rotation.set(O+(this.earS?Wt:0),0,-G-.1*O),this.blink-=t,this.blink<0&&(this.blink=1.8+Math.random()*3.4,this.blinkT=.16),this.blinkT=Math.max(0,this.blinkT-t);let Xe=this.blinkT>0?Math.sin((1-this.blinkT/.16)*At):0,Pt=this.f,ye=1-Math.exp(-13*t||0);for(let P in Pt)Pt[P]+=(U[P]-Pt[P])*(t>0?ye:1);o[6].rotation.x=this.r[1][2]*(1-Tt(Pt.jaw,0,1.15)),this.u.uSmile.value=Pt.smile<0?Math.max(Pt.smile,-1.2)*2.1:Math.min(Pt.smile,1.3);let Ae=Tt(Math.max(Pt.lid,0)+Xe,0,1),ue=Tt(Pt.low+Xe*.35+Math.max(0,Pt.smile-.6)*.35,0,1),ii=l==="dead"&&i.deadT>.15&&i.deadT<5;for(let P of this.eyes){P.up.rotation.x=-lt(-.1,1.18,Ae),P.lo.rotation.x=lt(0,.72,ue),P.tilt.rotation.z=P.s*(Pt.tilt*.9+(Pt.smile<0?.22*Pt.smile:0)),P.ball.rotation.set(Tt(-Pt.lookY,-.4,.4),Tt(Pt.look,-.5,.5),ii?r*5*P.s:0);let tt=ii?Fn.dizzy:Fn.eye;P.ball.material!==tt&&(P.ball.material=tt),P.hl.visible=P.h2.visible=!ii&&Ae<.8}if(this.u.uBlow.value.set(Math.sin(r*11)*.08,.1+.06*Math.sin(r*17),0).multiplyScalar(Tt(f/20,0,1)*(u?1:.15)),this.blade&&(this.blade.rotation.y+=t*(3+i.speed*1.4)),this.stars){let P=l==="dead"||i.stumbleT<.9;if(this.stars.visible=P,P){let Ct=this.hatAnchor.getWorldPosition(K2);this.rig.worldToLocal(Ct),this.stars.children.forEach((F,be)=>{let re=r*4.2+be*$t/4;F.position.set(Ct.x+Math.cos(re)*.34*a,Ct.y+.05+Math.sin(re*2)*.03,Ct.z+Math.sin(re)*.34*a),F.rotation.y=-re,F.scale.setScalar(1.15)})}if(this.balloons.visible=s.fly>.02,s.fly>.02){let Ct=Math.min(1,s.fly*1.15);this.balloons.scale.setScalar(Ct),this.balloons.rotation.set(-y+.12*Math.sin(r*2),0,-M-.1*Math.sin(r*1.4))}let tt=i.pw||{};this.magnet.visible=!!tt.magnet,tt.magnet&&(this.magnet.position.set(0,1.26+_*.8-.22*s.slide+.36*s.hang+.1*s.fly+.03*Math.sin(r*6),.1-.1*s.hang),this.magnet.rotation.set(-.15,0,.12*Math.sin(r*9))),this.halo.visible=!!tt.x2,tt.x2&&this.halo.children.forEach((Ct,F)=>{let be=-r*2.4+F*$t/5;Ct.position.set(Math.cos(be)*.62,.72+.16*Math.sin(be*2+r),.05+Math.sin(be)*.95),Ct.rotation.y=r*4+F,Ct.scale.setScalar(1.3)});let ut=tt.spring?1:0;for(let Ct=0;Ct<4;Ct++){let F=this.springs[Ct];if(F.visible=!!ut,ut){let be=this.leg[Ct];F.position.set(be.x0+V[Ct][3],be.gy-.055,be.gz),F.rotation.x=-y,F.scale.y=.3*(i.grounded?.8+.4*Math.abs(Math.sin(p*$t+Ct)):1.5)}}let Lt=this.u.uAura.value,Ot=tt.x2?[1,.62,.1,.55]:tt.magnet?[1,.16,.14,.32]:tt.spring?[.2,1,.35,.34]:[Lt.x,Lt.y,Lt.z,0],me=1-Math.exp(-6*t);if(Lt.x+=(Ot[0]-Lt.x)*me,Lt.y+=(Ot[1]-Lt.y)*me,Lt.z+=(Ot[2]-Lt.z)*me,Lt.w+=(Ot[3]*(.85+.15*Math.sin(r*7))-Lt.w)*me,this.u.uPuff.value=Ne(this.u.uPuff.value,s.fly*.035+(i.stumbleT<.5?.02:0),8,t),this.bubble.visible){this.bubble.position.set(0,.68,-.05);let Ct=1+.02*Math.sin(r*5);this.bubble.scale.set(1.02*Ct,.98/Ct,1.36*Ct),this.bubble.material.uniforms}}let qe=Math.max(0,this.root.position.y-e);this.blob.position.y=e-this.root.position.y+.025,this.blob.material.opacity=.4*Tt(1-qe/5,.15,1)*(this.u.uGhost.value?0:1),this.blob.scale.setScalar(Tt(1-qe*.1,.4,1)*(s.sit>.5?.85:1))}};function ty(){return Pe(new oi({transparent:!0,depthWrite:!1,color:16777215}),"bubble",{nofog:1,vhead:"varying vec3 vBn;",vbegin:"vBn = normal;",fhead:"varying vec3 vBn;",after:"vec3 V = normalize(vViewPosition), n = normalize((viewMatrix * vec4(vBn, 0.0)).xyz); float f = pow(1.0 - abs(dot(V, n)), 2.2); vec3 film = 0.5 + 0.5 * cos(6.2832 * (vec3(0.0, 0.33, 0.67) + f * 1.6 + n2(vBn.xy * 3.0 + uTime * 0.4) * 0.8)); float gl = pow(max(dot(n, normalize(vec3(-0.4, 0.7, 0.6))), 0.0), 60.0); outgoingLight = mix(vec3(0.55, 0.85, 1.0), film, 0.45) * (0.5 + f) + gl * 2.0; diffuseColor.a = clamp(0.07 + f * 0.55 + gl, 0.0, 0.9);"})}var uf=null;function Hp(){if(!uf){let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,1,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.5,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),uf=new Gi(n)}return Pe(new oi({color:328458,transparent:!0,opacity:.4,depthWrite:!1,map:uf,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),"blob",{nofog:1})}var so=class{constructor(){zp(),this.root=new Re,this.rig=new Re,this.root.add(this.rig);let t=[[0,.52,.06],[0,.6,-.26],[0,.9,-.34],[0,1.16,-.35],[0,1.215,-.46],[-.2,.64,-.09],[.2,.64,-.09],[-.095,.37,.07],[.095,.37,.07],[-.095,.05,.08],[.095,.05,.08],[0,.6,.38]],e=[-1,0,1,2,3,0,0,0,0,7,8,0],i=this.b=t.map(()=>new ks);t.forEach((c,h)=>{let u=e[h]>=0?t[e[h]]:[0,0,0];i[h].position.set(c[0]-u[0],c[1]-u[1],c[2]-u[2]),e[h]>=0&&i[e[h]].add(i[h])}),this.rig.add(i[0]),this.rig.updateMatrixWorld(!0);let s=new Rr(i);this.y0=i[0].position.y;let r=Pe(new Si({side:Le}),"feather",{vhead:"attribute vec4 aC; varying vec4 vC;",vbegin:"vC = vec4(aC.rgb * aC.rgb * 2.0, aC.a);",fhead:"varying vec4 vC;",albedo:"diffuseColor.rgb = vC.rgb; gAO = vC.a; gTrans = 0.18; gWrap = 0.22; gGloss = vC.b < 0.35 ? 0.16 : 0.04;",after:"{ vec3 V = normalize(vViewPosition); float rm = pow(1.0 - saturate(abs(dot(V, normal))), 3.0); reflectedLight.indirectDiffuse += diffuseColor.rgb * uRim * rm * 0.6 * gAO; }"}),a=new Ar(Ai.goose0,r);a.bind(s,new zt),a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0,a.customDepthMaterial=pi.char,this.rig.add(a);let o=ff(),l=o.plain(.95,"k");l.color.set(657936),this.brow=o.plain(.05,"l"),this.brow.color.set(15245376),this.lids=[];for(let c of[-1,1]){let h=new Re;h.position.set(c*.076,1.262-1.16,-.432+.35),h.rotation.y=-c*1.05,i[3].add(h);let u=new se(o.sph,l);u.scale.setScalar(.0235),h.add(u);let f=new se(o.disc,o.white);f.scale.setScalar(.0072),f.position.set(-.006,.01,-.0225),f.rotation.set(-.4,At+.25,0),h.add(f);let d=new se(o.lidU,this.brow);d.scale.setScalar(.0265);let m=new Re;m.add(d),h.add(m),this.lids.push([d,m,c])}this.blob=new se(new Li(.8,1.1),Hp()),this.blob.rotation.x=-At/2,this.blob.position.y=.025,this.root.add(this.blob),this.t=0,this.ph=0,this.mode="run",this.honk=9,this.flap=0,this.lunge=0,this.root.scale.setScalar(1.12),this.rel=0}update(t,e=1){let i=this.b,s=this.t+=t,r=this.mode==="run",a=this.mode==="stand",o=this.mode==="fly";this.honk+=t,this.ph+=t*(r?5.2+e*2.6:0);let l=this.ph*$t*.5,c=this.honk>0&&this.honk<.5?Math.sin(this.honk/.5*At*2)**2:0;this.flap=Ne(this.flap,o||c>.1||r&&Math.sin(s*1.3)>.55?1:r?.25:0,6,t),this.lunge=Ne(this.lunge,r&&this.near?1:0,5,t);let h=Math.sin(l),u=Math.cos(l);this.rig.position.y=r?.05*Math.abs(u):o?.25:0,this.rig.rotation.set(r?-.1-.14*this.lunge:0,0,r?.11*h:.02*Math.sin(s*2)),i[1].rotation.set((r?-.42-.35*this.lunge:.05*Math.sin(s*1.7))-c*.15,a?.25*Math.sin(s*.8):.08*h,0),i[2].rotation.set(r?.12+.1*Math.sin(l*2)-.12*this.lunge:.06*Math.sin(s*1.7+1),0,0),i[3].rotation.set((r?.42+.35*this.lunge-.08*Math.sin(l*2):0)-c*.2,a?.35*Math.sin(s*.9):0,0),i[4].rotation.x=.06+c*.55+(this.lunge>.5?.25*Math.max(0,Math.sin(s*16)):0);let f=this.flap,d=Math.sin(s*(o?20:24));for(let[x,p]of[[5,-1],[6,1]]){i[x].rotation.set(0,p*.25*f,p*f*(.95+.75*d));let g=1+.35*f;i[x].scale.set(1,1,g)}for(let[x,p,g]of[[7,9,1],[8,10,-1]]){let _=g*h,b=Math.max(0,g*u);i[x].rotation.x=r?_*.95:o?-.9:0,i[x].scale.y=1-.32*b*(r?1:0),i[p].rotation.x=r?-_*.6-b*.7:0}i[11].rotation.set(.1*Math.sin(s*7),.25*Math.sin(s*9)*(a?1:.3),0);let m=r||c?.55:.15;for(let[x,p,g]of this.lids)x.rotation.x=-(.15+m*.5),p.rotation.z=g*m*.9}};var xi={dust:14268810,dustNight:9083584,white:16777215,gold:16763194,green:7069818,red:16736368,blue:8377599,leaf:8175938,water:15137791},jc={puff:0,glow:1,star:2,petal:3,leaf:4,ring:5,drop:6,feather:7,splash:8,streak:9,heart:10,paper:11,puff2:12,bubble:13,moon:14,bang:15},Zc=900,wn=new Ht;function ey(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=en(8),s=(o,l)=>{e.save(),e.translate(o%4*128+128/2,Math.floor(o/4)*128+128/2),l(),e.restore()},r=(o,l)=>{let c=e.createRadialGradient(0,0,0,0,0,o);return l.forEach(([h,u])=>c.addColorStop(h,`rgba(255,255,255,${u})`)),c};for(let[o,l,c]of[[0,26,30],[12,34,34]])s(o,()=>{for(let h=0;h<l;h++){let u=i()*$t,f=Math.sqrt(i())*c,d=i.range(12,26)*(1-f/90);e.save(),e.translate(Math.cos(u)*f,Math.sin(u)*f),e.fillStyle=r(d,[[0,.42],[.5,.2],[1,0]]),e.fillRect(-d,-d,d*2,d*2),e.restore()}});s(1,()=>{e.fillStyle=r(62,[[0,1],[.12,.9],[.3,.32],[.6,.08],[1,0]]),e.fillRect(-64,-64,128,128)}),s(2,()=>{e.fillStyle="#fff",e.shadowColor="#fff",e.shadowBlur=8,e.beginPath();for(let o=0;o<10;o++){let l=o/10*$t-At/2,c=o%2?22:50;e.lineTo(Math.cos(l)*c,Math.sin(l)*c)}e.closePath(),e.lineJoin="round",e.lineWidth=8,e.strokeStyle="#fff",e.stroke(),e.fill()}),s(3,()=>{let o=e.createLinearGradient(0,-50,0,50);o.addColorStop(0,"#fff"),o.addColorStop(1,"#e2c8d2"),e.fillStyle=o,e.beginPath(),e.moveTo(0,50),e.bezierCurveTo(-52,14,-40,-46,-10,-48),e.lineTo(0,-36),e.lineTo(10,-48),e.bezierCurveTo(40,-46,52,14,0,50),e.fill()}),s(4,()=>{e.fillStyle="#fff",e.beginPath(),e.moveTo(0,-56),e.bezierCurveTo(34,-26,30,24,0,48),e.bezierCurveTo(-30,24,-34,-26,0,-56),e.fill(),e.strokeStyle="rgba(120,120,120,0.8)",e.lineWidth=4,e.beginPath(),e.moveTo(0,-48),e.lineTo(0,60),e.stroke()}),s(5,()=>{e.strokeStyle="rgba(255,255,255,0.95)",e.lineWidth=7,e.shadowColor="#fff",e.shadowBlur=14,e.beginPath(),e.arc(0,0,46,0,$t),e.stroke()}),s(6,()=>{e.fillStyle=r(40,[[0,1],[.6,.85],[.85,.5],[1,0]]),e.scale(.62,1.35),e.beginPath(),e.arc(0,0,40,0,$t),e.fill()}),s(7,()=>{e.fillStyle="#fff",e.beginPath(),e.moveTo(0,-58),e.bezierCurveTo(30,-40,28,20,4,40),e.lineTo(2,60),e.lineTo(-2,60),e.lineTo(-4,40),e.bezierCurveTo(-24,20,-22,-40,0,-58),e.fill(),e.strokeStyle="rgba(170,175,190,0.9)",e.lineWidth=3;for(let o=-40;o<36;o+=11)e.beginPath(),e.moveTo(0,o+8),e.lineTo(18-Math.abs(o)*.12,o-6),e.moveTo(0,o+8),e.lineTo(-16+Math.abs(o)*.12,o-6),e.stroke()}),s(8,()=>{for(let o=0;o<40;o++){let l=i.range(-At,0),c=i.range(10,56),h=i.range(3,9);e.fillStyle=r(h,[[0,1],[.6,.7],[1,0]]),e.save(),e.translate(Math.cos(l)*c*.9,Math.sin(l)*c+26),e.fillRect(-h,-h,h*2,h*2),e.restore()}e.fillStyle=r(44,[[0,.8],[.5,.4],[1,0]]),e.translate(0,30),e.scale(1.2,.5),e.fillRect(-44,-44,88,88)}),s(9,()=>{let o=e.createLinearGradient(0,-62,0,62);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.5,"rgba(255,255,255,1)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.beginPath(),e.ellipse(0,0,5,62,0,0,$t),e.fill()}),s(10,()=>{e.fillStyle="#fff",e.beginPath(),e.moveTo(0,46),e.bezierCurveTo(-66,2,-46,-52,-20,-44),e.bezierCurveTo(-8,-42,0,-30,0,-22),e.bezierCurveTo(0,-30,8,-42,20,-44),e.bezierCurveTo(46,-52,66,2,0,46),e.fill()}),s(11,()=>{e.fillStyle="#fff",e.fillRect(-26,-40,52,80),e.fillStyle="rgba(0,0,0,0.12)",e.fillRect(-26,0,52,40)}),s(13,()=>{e.strokeStyle="rgba(255,255,255,0.8)",e.lineWidth=5,e.beginPath(),e.arc(0,0,44,0,$t),e.stroke(),e.fillStyle="rgba(255,255,255,0.12)",e.fill(),e.fillStyle="#fff",e.beginPath(),e.ellipse(-16,-18,10,6,-.7,0,$t),e.fill()}),s(14,()=>{e.fillStyle=r(62,[[0,.55],[.35,.4],[.7,.12],[1,0]]),e.fillRect(-64,-64,128,128)}),s(15,()=>{e.fillStyle="#fff",e.beginPath(),e.moveTo(-15,-54),e.lineTo(15,-54),e.lineTo(8,18),e.lineTo(-8,18),e.closePath(),e.fill(),e.beginPath(),e.arc(0,42,12,0,$t),e.fill()});let a=new Gi(t);return a.anisotropy=2,a.generateMipmaps=!0,a.minFilter=pn,a.colorSpace=Fi,a}var Jc=class{constructor(t){this.root=t,this.p=[],this.free=[],this.sp=[],this.R=en(77),this.acc={},this.dist=0,this.carry=0;let e=new zs,i=new Li(2,2);e.setAttribute("position",i.attributes.position),e.setAttribute("normal",i.attributes.normal),e.setIndex(i.index);let s=l=>{let c=new Ke(new Float32Array(Zc*4),4);return c.setUsage(Yn),e.setAttribute(l,c),c};this.aP=s("iP"),this.aC=s("iC"),this.aR=s("iR"),e.instanceCount=0,this.g=e;let r=Pe(new oi({transparent:!0,depthWrite:!1,toneMapped:!1,blending:El,blendSrc:Al,blendDst:Fa,blendEquation:qn}),"fx",{nofog:1,uniforms:{tFx:{value:ey()}},vhead:"attribute vec4 iP, iC, iR; varying vec2 vQ; varying vec4 vCo; varying vec3 vMo;",vbegin:"transformed = iP.xyz; vCo = iC;",vend:"float cr = cos(iR.x), sr = sin(iR.x); vec2 q2 = position.xy * vec2(1.0, fract(iR.z) * 16.0); q2 = vec2(q2.x * cr - q2.y * sr, q2.x * sr + q2.y * cr); mvPosition.xy += q2 * iP.w; gl_Position = projectionMatrix * mvPosition; float fr = iR.y; vQ = (vec2(mod(fr, 4.0), floor(fr / 4.0)) + clamp(vec2(position.x, -position.y) * 0.5 + 0.5, 0.01, 0.99)) * 0.25; vQ.y = 1.0 - vQ.y; vMo = vec3(floor(iR.z), iR.w, wT.y + q2.y * iP.w);",fhead:"varying vec2 vQ; varying vec4 vCo; varying vec3 vMo; uniform sampler2D tFx;",after:"vec4 tx = texture2D(tFx, vQ); vec3 li = mix(vec3(1.0), min(uSkyC * 0.62 + uSunC * 0.20, vec3(1.25)), vMo.y); outgoingLight = tx.rgb * vCo.rgb * li; float far = exp(-pow(vFogD * uFogD.x * 0.8, uFogD.y)); diffuseColor.a = tx.a * vCo.a * smoothstep(0.35, 1.3, vFogD); if (vMo.x < 0.5) diffuseColor.a *= smoothstep(-0.02, 0.20, vMo.z + 0.02 + step(vMo.z, -0.3) * 9.0); if (diffuseColor.a < 0.004) discard;",fend:"gl_FragColor.rgb = mix(gl_FragColor.rgb, uFogC, (1.0 - far) * (1.0 - vMo.x)); gl_FragColor.rgb *= gl_FragColor.a * mix(1.0, far, vMo.x); gl_FragColor.a *= 1.0 - vMo.x;"});this.m=new se(e,r),this.m.frustumCulled=!1,this.m.renderOrder=10,t.add(this.m);let a=new Pr(.72,.3,4.4,18,8,!0);a.translate(0,2.2,0);let o=Pe(new oi({transparent:!0,depthWrite:!1,forceSinglePass:!0,side:Le,toneMapped:!1}),"jet",{uniforms:{tNoise:Vt.tNoise},vhead:"varying vec3 vJ; varying vec3 vNj; varying vec3 vIc;",vbegin:"vIc = instanceColor; vJ = vec3(atan(position.x, position.z) / 6.2832, position.y / 4.4, 0.0); vNj = normal; float hh = vJ.y; transformed.y *= instanceColor.r; transformed.xz *= 0.55 + 0.6 * hh + 0.10 * sin(uTime * 13.0 + position.y * 3.0) * hh;",fhead:"varying vec3 vJ; varying vec3 vNj; varying vec3 vIc; uniform sampler2D tNoise;",after:"float t = uTime; float a = texture2D(tNoise, vec2(vJ.x * 1.0 + vIc.g, vJ.y * 0.7 - t * 0.95)).z, b = texture2D(tNoise, vec2(vJ.x * 3.0, vJ.y * 1.5 - t * 1.7)).z; vec3 V = normalize(vViewPosition), n = normalize((viewMatrix * vec4(vNj, 0.0)).xyz); float ed = pow(abs(dot(V, n)), 1.4); outgoingLight = min(uSkyC * 0.7 + uSunC * 0.17, vec3(1.0)) * mix(0.86, 1.06, b); diffuseColor.a = clamp(ed * (0.35 + 0.95 * smoothstep(0.25, 0.62, a * 0.6 + b * 0.45)) * smoothstep(1.0, 0.45, vJ.y) * smoothstep(0.0, 0.03, vJ.y), 0.0, 0.92) * smoothstep(0.05, 0.4, vIc.r);"});this.jets=new Hi(a,o,12),this.jets.setColorAt(0,wn.set(0)),this.jets.instanceColor.setUsage(Yn),this.jets.count=0,this.jets.frustumCulled=!1,this.jets.renderOrder=9,t.add(this.jets),this.jn=0,this._m=new zt}emit(t,e,i,s){if(this.p.length>=Zc*.8*(.5+.5*_e.fx))return;let r=this.free.pop()||{};return wn.set(s.col??16777215),wn.convertLinearToSRGB(),r.x=t,r.y=e,r.z=i,r.vx=s.vx||0,r.vy=s.vy||0,r.vz=s.vz||0,r.t=0,r.L=s.life||.6,r.s0=s.s0??.2,r.s1=s.s1??r.s0,r.a=s.a??1,r.f=s.f??0,r.r=wn.r,r.g=wn.g,r.b=wn.b,r.gr=s.grav||0,r.dr=s.drag||0,r.ro=s.rot??0,r.vr=s.vr||0,r.add=s.add||0,r.lit=s.lit??(s.add?0:1),r.as=s.asp||1,r.sw=s.sway||0,r.ph=this.R()*$t,r.fi=s.fin??.12,r.fl=s.floor,this.p.push(r),r}sprite(t,e,i,s,r,a,o,l=1,c=0,h=1,u=0){this.sp.length<260&&(wn.set(a).convertLinearToSRGB(),this.sp.push([t,e,i,s,r,wn.r,wn.g,wn.b,o,l,c,h,u]))}clear(){for(let t of this.p)this.free.push(t);this.p.length=0}dust(t,e,i,s,r=.3,a=xi.dust){let o=this.R;for(let l=0;l<s;l++){let c=o()*$t,h=o.range(.3,1);this.emit(t+Math.cos(c)*r,e+.08,i+Math.sin(c)*r,{f:o.chance(.5)?0:12,col:a,vx:Math.cos(c)*h*1.5,vy:o.range(.3,1.2),vz:Math.sin(c)*h*1.2,life:o.range(.4,.8),s0:.14,s1:o.range(.42,.72),a:.55,drag:2.5,rot:o()*$t,vr:o.range(-1,1)})}}splash(t,e,i,s,r=1,a=xi.water){let o=this.R;for(let l=0;l<s;l++){let c=o()*$t,h=o.range(.6,2)*r;this.emit(t+Math.cos(c)*.35,e,i+Math.sin(c)*.4,{f:6,col:a,vx:Math.cos(c)*h,vy:o.range(1.8,4.4)*r,vz:Math.sin(c)*h,life:o.range(.4,.8),s0:o.range(.04,.09),s1:.03,a:.95,grav:11,asp:1})}for(let l=0;l<s/3;l++){let c=o()*$t;this.emit(t+Math.cos(c)*.5,e+.1,i+Math.sin(c)*.5,{f:0,col:a,vx:Math.cos(c)*1.4,vy:o.range(.5,1.4),vz:Math.sin(c)*1.4,life:.55,s0:.2,s1:.65*r,a:.5,drag:2,rot:c})}}sparkle(t,e,i,s,r,a=3){let o=this.R;for(let l=0;l<s;l++){let c=o()*$t,h=o.range(-.4,1),u=a*o.range(.4,1);this.emit(t,e,i,{f:o.chance(.4)?2:1,col:r,vx:Math.cos(c)*u,vy:h*u+.8,vz:Math.sin(c)*u*.6-this.carry,life:o.range(.28,.55),s0:o.range(.07,.14),s1:.01,add:1,drag:this.carry?.4:3,grav:2,rot:o()*$t,vr:5,fin:.01})}this.emit(t,e,i,{f:5,col:r,vz:-this.carry,life:.22,s0:.12,s1:.46,a:.55,add:1,fin:.01})}burst(t,e,i,s,r,a=5){let o=this.R;for(let l=0;l<r;l++){let c=o()*$t,h=a*o.range(.35,1);this.emit(t,e,i,{f:o.pick([11,11,2,10]),col:o.pick(s),vx:Math.cos(c)*h,vy:o.range(.3,1.1)*a,vz:Math.sin(c)*h*.7-this.carry*.8,life:o.range(.8,1.6),s0:o.range(.07,.13),a:1,grav:7,drag:this.carry?.3:1.2,rot:o()*$t,vr:o.range(-9,9),lit:0,sway:.6,fin:.01})}}poof(t,e,i,s){let r=this.R;for(let a=0;a<s;a++){let o=r()*$t;this.emit(t+Math.cos(o)*.4,e+r()*1.4,i+Math.sin(o)*.4,{f:r.chance(.5)?0:12,col:16774370,vx:Math.cos(o)*3,vy:r.range(0,2.4),vz:Math.sin(o)*2.4,life:r.range(.4,.8),s0:.3,s1:r.range(.8,1.3),a:.85,drag:4,rot:o,vr:1.5,fin:.02})}}feathers(t,e,i,s){let r=this.R;for(let a=0;a<s;a++){let o=r()*$t;this.emit(t,e,i,{f:7,col:16777215,vx:Math.cos(o)*2.2,vy:r.range(.8,3),vz:Math.sin(o)*1.8,life:r.range(1.2,2.2),s0:r.range(.11,.19),a:1,grav:2.4,drag:1.6,rot:r()*$t,vr:r.range(-3,3),sway:1.4,fin:.02})}}hearts(t,e,i,s){let r=this.R;for(let a=0;a<s;a++)this.emit(t+r.range(-.5,.5),e+r.range(0,.5),i+r.range(-.3,.3),{f:10,col:r.pick([16736138,16748464,16756800]),vz:-this.carry,vy:r.range(.9,1.9),vx:r.range(-.5,.5),life:r.range(.8,1.4),s0:.05,s1:r.range(.13,.22),lit:0,sway:.8,fin:.05})}trail(t,e,i,s){let r=this.R;this.emit(t+r.range(-.25,.25),e+r.range(-.1,.25),i,{f:r.chance(.35)?2:1,col:s,vy:r.range(0,.6),life:.55,s0:r.range(.08,.15),s1:.01,add:1,rot:r()*6,vr:3,fin:.02})}ring(t,e,i,s,r){this.sprite(t,e,i,.98,jc.moon,s,.75,1),this.sprite(t,e,i,.72+.05*Math.sin(r*5),jc.ring,s,.95,1);for(let a=0;a<3;a++){let o=r*2.4+a*2.1;this.sprite(t+Math.cos(o)*.62,e+Math.sin(o)*.62,i,.11,jc.star,16777215,.95,1,o)}}jet(t,e,i){if(t.k=t.k??0,t.k+=((t.on?1:0)-t.k)*.22,i>70||this.jn>=12)return;let s=this.R,r=-t.d;t.k>.04&&(this.jets.setMatrixAt(this.jn,this._m.makeTranslation(t.x,.05,r)),this.jets.setColorAt(this.jn,wn.setRGB(t.k,(t.d*.37+t.lane*.3)%1,0)),this.jn++),i<45&&s()<(t.on?.55:.1)&&this.emit(t.x+s.range(-.2,.2),t.on?s.range(.3,3.4):.15,r+s.range(-.2,.2),{f:s.chance(.5)?0:12,col:16777215,vy:t.on?s.range(2,5):.8,vx:s.range(-.8,.8),vz:s.range(-.5,.5),life:t.on?.7:.9,s0:.2,s1:t.on?1:.45,a:t.on?.55:.35,drag:1.2,rot:s()*6,vr:.6})}ambient(t,e,i,s){let r=this.R,a=_e.fx,o=e.mix;if(!o)return;let l=(d,m,x)=>{let p=(this.acc[d]||0)+t*m*a,g=0;for(;p>=1&&g++<4;)p-=1,x();this.acc[d]=Math.min(p,1)},c=e.dark,h=(d,m)=>{m>.02&&d(m)},u=(d,m,x,p=-4,g=34)=>[r.range(-d,d),r.range(m,x),-(i+r.range(p,g))],f=d=>(o.a===d?1-o.t:0)+(o.b===d?o.t:0);c<.5&&(h(d=>{l("pol",9*d,()=>{let[m,x,p]=u(9,.4,4.5);this.emit(m,x,p,{f:1,col:16773808,vx:r.range(-.2,.2),vy:r.range(-.05,.18),life:r.range(2,4),s0:r.range(.025,.05),a:.8,add:1,sway:.5,fin:.3})}),l("lf",1.6*d,()=>{let[m,x,p]=u(8,4,8);this.emit(m,x,p,{f:4,col:r.pick([9359434,6270520,14207050]),vx:r.range(-.8,.2),vy:-.9,life:5,s0:r.range(.07,.12),rot:r()*6,vr:r.range(-2.5,2.5),sway:1.6,fin:.1})})},f("jungle")),h(d=>{l("mote",11*d,()=>{let[m,x,p]=u(9,.3,5);this.emit(m,x,p,{f:1,col:16768922,vx:r.range(.2,.7),vy:r.range(-.05,.15),life:r.range(2,4),s0:r.range(.022,.045),a:.7,add:1,sway:.4,fin:.3})}),l("sand",1.5*d,()=>{let[m,,x]=u(14,0,1,4,40);this.emit(m,.25,x,{f:12,col:15781008,vx:2.6,vy:.1,life:1.9,s0:.5,s1:1.8,a:.2,vr:.3,rot:r()*6,fin:.4})})},f("temple")),h(d=>l("pet",11*d,()=>{let[m,x,p]=u(10,2.2,7.5);this.emit(m,x,p,{f:3,col:r.pick([16762076,16769774,16752582]),vx:r.range(-1.3,-.2),vy:r.range(-1,-.55),vz:r.range(-.3,.3),life:5.5,s0:r.range(.055,.1),rot:r()*6,vr:r.range(-3,3),sway:1.5,fin:.1,lit:.6})}),f("village")),h(d=>{l("ff",6*d,()=>{let[m,x,p]=u(9,.3,3.4);this.emit(m,x,p,{f:1,col:r.chance(.7)?14221162:9109448,vx:r.range(-.3,.3),vy:r.range(-.1,.2),life:r.range(1.8,3.6),s0:r.range(.06,.11),a:1,add:1,sway:1.1,fin:.3})}),l("blf",1.6*d,()=>{let[m,x,p]=u(8,4,9);this.emit(m,x,p,{f:4,col:10274976,vx:-.5,vy:-.8,life:6,s0:r.range(.06,.1),asp:1.5,rot:r()*6,vr:r.range(-2,2),sway:1.4})})},f("bamboo"))),e.spots(i,(d,m)=>{let x=t*a*(m-i<26?1:.45),p=-m;if(d.t==="fire")r()<x*5&&this.emit(d.x+r.range(-.15,.15),d.y+.5*d.s,p,{f:1,col:r.pick([16751152,16762976,16738848]),vx:r.range(-.3,.3),vy:r.range(.8,2),life:r.range(.6,1.3),s0:.05,s1:.01,add:1,sway:1});else if(d.t==="steam")r()<x*4&&this.emit(d.x+r.range(-.7,.7)*d.s,d.y,p+r.range(-.6,.6)*d.s,{f:r.chance(.5)?0:12,col:16777215,vx:r.range(-.15,.25),vy:r.range(.35,.8),life:r.range(1.6,2.8),s0:.35*d.s,s1:1.25*d.s,a:.3,rot:r()*6,vr:.3,fin:.3});else if(d.t==="mist")r()<x*9&&this.emit(d.x+r.range(-1,1),d.y,p+r.range(-.6,.6),{f:r.chance(.5)?0:12,col:15924735,vx:r.range(-1,1),vy:r.range(.6,2),vz:r.range(0,1.6),life:r.range(.9,1.7),s0:.45,s1:r.range(1.4,2.3),a:.42,drag:.8,rot:r()*6,vr:.5,fin:.15});else if(d.t==="gold")r()<x*14&&this.emit(d.x+r.range(-9,9),r.range(.2,2.2),p+r.range(-6,6),{f:2,col:16769674,life:.6,s0:r.range(.05,.13),s1:.02,add:1,rot:r()*6,vr:2,fin:.4});else if(d.t==="petals")r()<x*12&&this.emit(d.x+r.range(-7,7),r.range(3.5,7),p+r.range(-9,9),{f:3,col:r.pick([16762076,16769774,16752582]),vx:r.range(-1.2,0),vy:-.9,life:5,s0:r.range(.06,.1),rot:r()*6,vr:r.range(-3,3),sway:1.5,lit:.6});else if(d.t==="rainbow"){let g=ot(46,26,m-i)*ot(4,12,m-i)*.13;if(g>.01)for(let _=0;_<7;_++)for(let b=0;b<9;b++){let y=lt(.5,2.5,b/8),M=5.2+_*.24;this.sprite(d.x+Math.cos(y)*M,d.y-1.8+Math.sin(y)*M,p,.85,jc.moon,[16728128,16751152,16769088,5300320,4243711,5271807,11559167][_],g,1)}}})}speedLines(t,e,i,s){let r=this.R;if(t>.02&&r()<t*.55){let a=r.chance(.5)?-1:1;this.emit(e+a*r.range(2.6,5.5),i+r.range(.6,3.8),-(s+r.range(8,22)),{f:9,col:16777215,vz:26,life:.42,s0:.05,a:.42*t,asp:15,rot:0,lit:0,add:1,fin:.3})}}update(t){let e=this.p,i=this.aP.array,s=this.aC.array,r=this.aR.array,a=0,o=0,l=(c,h,u,f,d,m,x,p,g,_,b,y,M)=>{let w=o*4;i[w]=c,i[w+1]=h,i[w+2]=u,i[w+3]=f,s[w]=d,s[w+1]=m,s[w+2]=x,s[w+3]=p,r[w]=g,r[w+1]=_,r[w+2]=(y?1:0)+Tt(b/16,.01,.999),r[w+3]=M,o++};for(let c=0;c<e.length;c++){let h=e[c];if(h.t+=t,h.t>=h.L){this.free.push(h);continue}e[a++]=h;let u=Math.exp(-h.dr*t);h.vx*=u,h.vz*=u,h.vy=h.vy*u-h.gr*t,h.x+=(h.vx+(h.sw?Math.sin(h.t*2.6+h.ph)*h.sw:0))*t,h.y+=h.vy*t,h.z+=h.vz*t,h.ro+=h.vr*t;let f=h.t/h.L,d=1-(1-f)*(1-f);o<Zc&&l(h.x,h.y,h.z,lt(h.s0,h.s1,d),h.r,h.g,h.b,h.a*Math.min(1,f/h.fi)*ot(1,.55,f),h.ro,h.f,h.as,h.add,h.lit)}e.length=a;for(let c of this.sp)o<Zc&&l(c[0],c[1],c[2],c[3],c[5],c[6],c[7],c[8],c[10],c[4],c[11],c[9],c[12]);this.sp.length=0,this.g.instanceCount=o,this.m.visible=o>0;for(let c of[this.aP,this.aC,this.aR])c.clearUpdateRanges(),c.addUpdateRange(0,o*4),c.needsUpdate=!0;this.jets.count=this.jn,this.jets.visible=this.jn>0,this.jn&&(this.jets.instanceMatrix.needsUpdate=!0,this.jets.instanceColor.needsUpdate=!0),this.jn=0}confettiCols(){return[16736126,16763194,5227519,7069818,12159999,16777215]}};var iy=new zt,ny=new We,sy=new Fe,ry=new D,ay=new D,Ms=new Ht,js=(n,t,e,i,s,r,a)=>iy.compose(ry.set(n,t,e),ny.setFromEuler(sy.set(i,s,r,"YXZ")),ay.set(a,a,a)),De=n=>{let t=Math.sin(n*127.1)*43758.5453;return t-Math.floor(t)},Gp=(n,t=1)=>(Ms.set(n),[Ms.r,Ms.g,Ms.b].map(e=>Math.round(Math.sqrt(Tt(e/2,0,1))*255)).concat(Math.round(t*255))),ys=class{constructor(){this.p=[],this.n=[],this.c=[],this.w=[],this.i=[]}add(t,e,i=0,s=0,r=0,a=0,o=0,l=0,c=0,h){t=(t.index,t);let u=new zt().compose(new D(i,s,r),new We().setFromEuler(new Fe(a,o,l)),new D(1,1,1));t.applyMatrix4(u),t.attributes.normal||t.computeVertexNormals();let f=this.p.length/3,d=t.attributes.position,m=t.attributes.normal;for(let x=0;x<d.count;x++)this.p.push(d.getX(x),d.getY(x),d.getZ(x)),this.n.push(m.getX(x),m.getY(x),m.getZ(x)),this.c.push(...Gp(h?h(d.getX(x),d.getY(x),d.getZ(x)):e)),this.w.push(c);for(let x of t.index.array)this.i.push(x+f);return this}wing(t,e,i,s=2101272){let r=this.p.length/3,a=t.reduce((h,u)=>h+u[0],0)/t.length,o=t.reduce((h,u)=>h+u[1],0)/t.length,l=(h,u,f)=>{this.p.push(i*h,0,u),this.n.push(0,1,0),this.c.push(...Gp(f)),this.w.push(i*h)};l(a,o,e);for(let h of t)l(h[0]*.8+a*.2,h[1]*.8+o*.2,e);for(let h of t)l(h[0],h[1],s);let c=t.length;for(let h=0;h<c;h++){let u=r+1+h,f=r+1+(h+1)%c,d=u+c,m=f+c;this.i.push(r,u,f,u,d,m,u,m,f)}return this}done(){let t=new Se;return t.setAttribute("position",new jt(this.p,3)),t.setAttribute("normal",new jt(this.n,3)),t.setAttribute("aC",new pe(new Uint8Array(this.c),4,!0)),t.setAttribute("aM",new pe(new Uint8Array(this.p.length/3*4),4,!0)),t.setAttribute("aWg",new jt(this.w,1)),t.setIndex(this.i),t}},Ze=(n,t,e,i=10,s=7)=>H0(n,t,e,1,1,i,s),oy={butterfly:()=>{let n=new ys,t=[[.01,-.02],[.1,-.12],[.19,-.11],[.2,-.03],[.12,.02],[.01,.02]],e=[[.01,0],[.12,.01],[.15,.08],[.09,.14],[.03,.1]];for(let i of[-1,1])n.wing(t,16777215,i).wing(e,16771280,i);return n.add(Ze(.014,.014,.075,6,5),2365458).done()},dragonfly:()=>{let n=new ys;for(let t of[-1,1])n.wing([[.01,-.05],[.13,-.085],[.22,-.07],[.2,-.04],[.01,-.025]],15137791,t,10475752).wing([[.01,-.01],[.13,-.015],[.2,.01],[.17,.03],[.01,.015]],15137791,t,10475752);return n.add(Ze(.022,.022,.05,7,5),1614e3,0,0,-.03).add(Ze(.01,.01,.13,6,5),1073344,0,0,.13).add(Ze(.02,.018,.018,7,5),1060928,0,0,-.085).done()},bird:()=>{let n=new ys;for(let t of[-1,1])n.wing([[.04,-.1],[.24,-.13],[.48,-.03],[.36,.05],[.18,.08],[.04,.1]],16777215,t,2763320);return n.add(Ze(.075,.07,.19,9,7),16777215).add(Ze(.055,.055,.06,8,6),16777215,0,.045,-.2).add(Ze(.014,.012,.045,6,5),16756768,0,.035,-.275).add(Ze(.05,.01,.09,7,5),2763320,0,0,.24).done()},koi:()=>{let n=new ys,t=(e,i,s)=>Math.sin(s*21+e*9+1)+Math.sin(s*9-e*14)>.3?15881244:16774376;return n.add(Ze(.085,.07,.29,12,12),0,0,0,0,0,0,0,0,t).wing([[.05,-.1],[.17,-.06],[.15,.03],[.05,0]],16767168,1,16760992).wing([[.05,-.1],[.17,-.06],[.15,.03],[.05,0]],16767168,-1,16760992).wing([[0,.24],[.08,.42],[.02,.38]],16763048,1,16748640).wing([[0,.24],[.08,.42],[.02,.38]],16763048,-1,16748640).done()},frog:()=>{let n=new ys,t=5814330,e=13166728;n.add(Ze(.115,.08,.135,12,8),0,0,.085,0,-.35,0,0,0,(i,s)=>s<.06?e:t).add(Ze(.095,.058,.08,11,7),0,0,.13,-.105,0,0,0,0,(i,s)=>s<.115?e:t);for(let i of[-1,1])n.add(Ze(.036,.036,.036,8,6),t,i*.058,.18,-.105).add(Ze(.025,.025,.018,7,5),16764992,i*.068,.186,-.13).add(Ze(.011,.016,.01,6,5),1052680,i*.071,.187,-.146).add(Ze(.045,.04,.095,8,6),t,i*.115,.05,.055,-.2,i*.4).add(Ze(.04,.014,.07,7,5),4890672,i*.15,.014,0,0,i*.3).add(Ze(.022,.05,.022,6,5),t,i*.08,.05,-.115).add(Ze(.032,.01,.038,6,5),4890672,i*.09,.01,-.135);return n.done()},lizard:()=>{let n=new ys,t=12615736;n.add(Ze(.045,.03,.12,9,7),0,0,.045,0,0,0,0,0,(e,i,s)=>Math.sin(s*90)>.4?8014368:t).add(Ze(.034,.026,.052,8,6),t,0,.055,-.15).add(Ze(.018,.015,.15,6,6),10512944,0,.035,.23);for(let e of[-1,1])for(let i of[-.07,.07])n.add(Ze(.045,.012,.016,6,5),t,e*.065,.025,i,0,e*.5);for(let e of[-1,1])n.add(Ze(.008,.008,.008,5,4),1050628,e*.022,.072,-.175);return n.done()}},df=null,Xp=null;function ly(){if(df)return;let n="diffuseColor.rgb = vC.rgb * vI; gAO = 1.0; gTrans = 0.35; gWrap = 0.3;",t="attribute vec4 aC; attribute float aWg; attribute vec4 aPh; varying vec4 vC; varying vec3 vI;",e="vC = vec4(aC.rgb * aC.rgb * 2.0, 1.0); vI = instanceColor;",i="varying vec4 vC; varying vec3 vI;";df=Pe(new Si({side:Le}),"flap",{vhead:t,vbegin:e+"{ float sg = sign(aWg), r = abs(aWg), an = aPh.z + aPh.y * sin(uTime * aPh.x + aPh.w + r * -2.0); if (r > 0.0) { transformed.x = sg * r * cos(an); transformed.y += r * sin(an); } }",fhead:i,albedo:n}),Xp=Pe(new Si({side:Le}),"swimf",{vhead:t,vbegin:e+"{ float q = position.z + 0.25; transformed.x += sin(uTime * aPh.x + aPh.w - position.z * 9.0) * 0.045 * (0.3 + q * 2.0) * aPh.y; }",fhead:i,albedo:n+" gGloss = 0.5;"})}var bs=class{constructor(t,e,i,s,r){ly();let a=oy[e]();this.cap=i,this.ph=new Ke(new Float32Array(i*4),4),this.ph.setUsage(Yn),a.setAttribute("aPh",this.ph),this.m=new Hi(a,s==="flap"?df:s==="swim"?Xp:Qe.plant,i),this.m.instanceColor=new Ke(new Float32Array(i*3).fill(1),3),this.m.frustumCulled=!1,this.m.castShadow=!!r,this.m.receiveShadow=!0,t.add(this.m),this.n=0}add(t,e,i=0,s=0,r=0,a=0){this.n>=this.cap||(this.m.setMatrixAt(this.n,t),Ms.set(e),this.m.instanceColor.setXYZ(this.n,Ms.r,Ms.g,Ms.b),this.ph.setXYZW(this.n,i,s,r,a),this.n++)}end(){this.m.count=this.n,this.m.visible=this.n>0,this.n&&(this.m.instanceMatrix.needsUpdate=this.m.instanceColor.needsUpdate=this.ph.needsUpdate=!0),this.n=0}},cy=[16747050,4894975,16769098,16743096,11569407],Vp={jungle:[16730682,3842303,16765498],temple:[15260872,16777215],village:[16777215,16050400],bamboo:[13162751]},Wp=["classic","honey","cocoa","classic","snow"],Kc=class{constructor(t,e){this.root=t,this.fx=e,this.f={butterfly:new bs(t,"butterfly",40,"flap"),dragonfly:new bs(t,"dragonfly",12,"flap"),bird:new bs(t,"bird",26,"flap",!0),koi:new bs(t,"koi",30,"swim"),frog:new bs(t,"frog",8,"plant",!0),lizard:new bs(t,"lizard",4,"plant",!0)},this.capys=[],this.babies=[],this.sounds=[]}pool(t){let e=t==="baby"?this.babies:this.capys,i=e.find(s=>!s.busy);return!i&&e.length<(t==="baby"?3:4)&&(i={c:new $i(t,{lod:1,lite:!0,shells:6,shadow:!0}),busy:!1},this.root.add(i.c.root),e.push(i)),i}update(t,e,i,s){let r=this.f,a=[];for(let o of i.active.values()){let l=o.i*ne;l-s>75||l+ne<s-8||o.seg.fauna.forEach((c,h)=>{let u=l-c.z,f=u-s;if(f<-9||f>72)return;let d=o.i*7.13+h*3.7,m=-u;if(c.t==="butterfly")for(let x=0;x<c.n;x++){let p=d+x*1.9,g=e*(.5+.3*De(p))+p*5,_=c.x+Math.sin(g)*1.3+Math.sin(g*2.7)*.4,b=m+Math.cos(g*.83)*1.6+(De(p+1)-.5)*3,y=c.y-.3+.5*Math.sin(g*1.9+p)+De(p+2)*.8;r.butterfly.add(js(_,y,b,.25,-Math.atan2(Math.cos(g),-Math.sin(g*.83))+At,.1*Math.sin(g*3),1+.4*De(p+3)),cy[Math.floor(De(p+4)*5)],15+7*De(p),.95,.45,p*7)}else if(c.t==="dragonfly")for(let x=0;x<c.n;x++){let p=d+x*2.3,g=e*.7+p*3,_=Math.floor(g),b=ot(0,.35,g-_),y=v=>[c.x+(De(p+v)-.5)*4,c.y+De(p+v*1.7)*.6,m+(De(p+v*2.3)-.5)*5],M=y(_),w=y(_+1);r.dragonfly.add(js(lt(M[0],w[0],b),lt(M[1],w[1],b)+.03*Math.sin(e*6+p),lt(M[2],w[2],b),0,Math.atan2(M[0]-w[0],M[2]-w[2]),0,1.35),16777215,60,.35,.12,p)}else if(c.t==="bird")for(let x=0;x<c.n;x++){let p=d+x,g=7+5*De(p),_=(.35+.15*De(p+1))*(h%2?-1:1),b=e*_+x*.35+d*5,y=c.x+Math.cos(b)*g,M=m+Math.sin(b)*g*1.5-x*.6,w=c.y+1.4*Math.sin(e*.5+x)+De(p+2)*1.6,v=-Math.sin(b)*_,S=Math.cos(b)*_*1.5,C=ot(-.2,.5,Math.sin(e*.8+p*2));r.bird.add(js(y,w,M,0,Math.atan2(-v,-S),-.35*Math.sign(_),1.25),Vp[i.info(u).b][Math.floor(De(p+3)*Vp[i.info(u).b].length)],11,.62*C,.16,p*3)}else if(c.t==="koi"){let x=c.r||2.2;for(let p=0;p<c.n;p++){let g=d+p*1.3,_=.18+.16*De(g),b=e*_*(p%2?1:-1)+g*9,y=x*(.35+.65*De(g+2)),M=c.x+Math.cos(b)*y,w=m+Math.sin(b)*y*1.4,v=-Math.sin(b)*(p%2?1:-1),S=Math.cos(b)*1.4*(p%2?1:-1);r.koi.add(js(M,c.y-.06*De(g+4),w,0,Math.atan2(-v,-S),0,1.25+.6*De(g+5)),[16777215,16777215,16771232,16756880][p%4],6+3*De(g),1,0,g*4)}}else if(c.t==="fish"){let x=2.9+De(d),p=(e+d)%x/.95;if(p<1){let g=c.x+lt(-.9,.9,p),_=c.y-.35+1.5*Math.sin(p*At);r.koi.add(js(g,_,m,0,-At/2,0,1.5).multiply(new zt().makeRotationX(lt(1,-1,p))),11065576,22,1.5,0,d),!c["_"+o.i]&&p>.86&&(c["_"+o.i]=1,this.fx.splash(g,c.y,m,8,.8)),p<.2&&c["_"+o.i]&&(c["_"+o.i]=0,this.fx.splash(g,c.y,m,7,.7))}}else if(c.t==="frog"){let x=3.4+De(d)*2,p=Math.floor((e+d)/x),g=(e+d)%x/.42,_=p%2?1:-1,b=Math.min(g,1),y=c.y>-.5&&f<60,M=y?lt(-_,_,b)*.22:0;r.frog.add(js(c.x+M,c.y+(g<1?Math.sin(g*At)*.34:0),m,g<1?.4*Math.cos(g*At):0,-_*At/2+At*.12,0,1.45*(1+.02*Math.sin(e*9+d))),16777215)}else if(c.t==="lizard"){let x=(e*.45+d)%4,p=Math.floor(x),g=ot(0,.3,x-p),_=[0,1.2,.4,1.7,0],b=lt(_[p],_[p+1],g),y=g>0&&g<1;r.lizard.add(js(c.x+b*Math.sign(c.x),.05,m+.5*Math.sin(b*2),0,(_[p+1]>_[p]?-1:1)*Math.sign(c.x)*At/2+(y?.25*Math.sin(e*34):0),0,1.7),16777215)}else if(c.t==="firefly")for(let x=0;x<11;x++){let p=d+x*2.1,g=e*(.3+.25*De(p))+p*7,_=x%2?1:-1,b=Math.pow(.5+.5*Math.sin(e*(1.2+De(p+3))+p*5),2.2);this.fx.sprite(c.x+_*(4.2+5.5*De(p+1))+Math.sin(g)*.9,.5+2.2*De(p+2)+.4*Math.sin(g*1.7),m+(De(p+5)-.5)*19+Math.cos(g)*.9,.1+.05*b,1,De(p+6)<.7?14221162:9109448,.25+.75*b,1)}else(c.t==="swim"||c.t==="capy")&&f<58&&f>-6&&a.push([c,u,f,d])})}for(let o in r)r[o].end();a.sort((o,l)=>o[2]-l[2]);for(let o of this.capys)o.busy=!1;for(let o of this.babies)o.busy=!1;for(let[o,l,,c]of a){let h=this.pool(o.baby?"baby":"capy");if(!h)continue;h.busy=!0;let u=h.c;u.setSkin(o.skin||Wp[Math.floor(De(c)*Wp.length)]),u.setHat(o.towel?De(c+1)<.6?"yuzu":"none":o.t==="capy"&&De(c+2)<.6?["straw","leaf","flower"][Math.floor(De(c+3)*3)]:"none"),u.a.mode=o.t==="swim"?"swim":"idle",u.a.look=o.t==="capy"?Tt((s-l)*.05,-.6,.6):0,u.root.position.set(o.x,o.y,-l),u.root.rotation.y=o.ry||0,u.blob.visible=o.t!=="swim",u.root.visible=!0,u.update(t,o.y)}for(let o of[this.capys,this.babies])for(let l of o)l.busy||(l.c.root.visible=!1)}};var hy=n=>new Ke(new Float32Array(n*3).fill(1),3),pf=class{constructor(t,e,i=16,s={}){if(!yn[e])throw new Error("no model "+e);let r={s:Qe.surf,c:Qe.card,p:Qe.plant,g:Qe.glow},a={s:pi.surf,c:pi.card,p:pi.plant};this.parent=t,this.cap=i,this.l=yn[e].l.map((o,l)=>{let c=new Ke(new Float32Array(i*16),16),h=hy(i),u=[];c.setUsage(Yn),s.color&&h.setUsage(Yn);for(let f of["s","c","p","g"])if(o[f]){let d=new Hi(o[f],r[f],0);d.instanceMatrix=c,d.instanceColor=h,d.count=0,d.visible=!1,d.frustumCulled=!1,d.receiveShadow=f!=="g",d.castShadow=l===0&&f!=="g"&&s.shadow!==!1,a[f]&&(d.customDepthMaterial=a[f]),t.add(d),u.push(d)}return{mat:c,col:h,parts:u,n:0}})}begin(){for(let t of this.l)t.n=0}add(t,e=0,i=1,s=1,r=1){let a=this.l[Math.min(e,this.l.length-1)];a.n>=this.cap||(t.toArray(a.mat.array,a.n*16),(i!==1||s!==1||r!==1||a.tint)&&(a.tint=!0,a.col.setXYZ(a.n,i,s,r),a.cd=!0),a.n++)}end(){for(let t of this.l){let e=t.n>0;for(let i of t.parts)i.count=t.n,i.visible=e;e&&(t.mat.needsUpdate=!0,t.cd&&(t.col.needsUpdate=!0,t.cd=!1))}}},th=class{constructor(t){this.parent=t,this.m=new Map}get(t,e,i){let s=this.m.get(t);return s||(s=new pf(this.parent,t,e,i),this.m.set(t,s)),s}add(t,e,i,s,r,a){this.get(t).add(e,i,s,r,a)}begin(){for(let t of this.m.values())t.begin()}end(){for(let t of this.m.values())t.end()}};var es={magnet:{name:"Magnet",color:16730972,base:8,desc:"Pulls in every orange nearby"},shield:{name:"Bubble",color:5227519,base:14,desc:"Saves you from one bonk"},x2:{name:"Double Score",color:16763176,base:9,desc:"Twice the points"},spring:{name:"Super Jump",color:5625962,base:9,desc:"Jump over almost anything"},fly:{name:"Balloons",color:16743104,base:6.5,desc:"Float above it all"}},Zs=Object.keys(es),nh=(n,t)=>es[n].base*(1+.22*(t||0)),uy=new zt,fy=new We,dy=new Fe,py=new D,my=new D,qp=(n,t,e,i,s,r,a,o)=>uy.compose(py.set(n,t,e),fy.setFromEuler(dy.set(i,s,r,"YXZ")),my.set(a,o??a,a)),eh=class{constructor(t){this.c=t.get("orange",170),this.list=[]}add(t,e,i,s){this.list.push({d:t,x:e,y:i,pull:0,born:1,...s})}reset(){this.list.length=0}update(t,e,i,s,r,a,o,l=1e9,c){let h=this.list,u=1-Math.exp(-15*t),f=0;for(let d=0;d<h.length;d++){let m=h[d],x=m.d-i;if(x<-5)continue;if(m.hid)if(m.d<l)m.hid=!1,m.born=0;else{h[f++]=m;continue}if(m.born<1&&(m.born=Math.min(1,m.born+t*2.6)),a&&x<17&&x>-2.5&&Math.abs(m.x-s)<6.6&&Math.abs(m.y-r)<4&&(m.pull=1),m.pull&&(m.x+=(s-m.x)*u,m.y+=(r+.5-m.y)*u,m.d+=(i+.2-m.d)*u),Math.abs(m.d-i)<1&&Math.abs(m.x-s)<.95&&Math.abs(m.y-(r+.5))<1.05){o(m);continue}if(h[f++]=m,x>150)continue;let p=m.born,g=p<1?Math.sin(p*At)*1.2:0;this.c.add(qp(m.x,m.y+Math.sin(e*3+m.d*.4)*.06+g,-m.d,.1,e*3+m.d*.55,.2,(m.pull?.85:1.06)*lt(.4,1,p)),x<13?0:x<34?1:2)}h.length=f}},ih=class{constructor(t,e){this.cr=t,this.fx=e,this.list=[]}add(t,e,i,s){this.list.push({id:t,d:e,x:i,y:s})}reset(){this.list.length=0}update(t,e,i,s,r,a){let o=this.list,l=0;for(let c=0;c<o.length;c++){let h=o[c],u=h.d-i;if(u<-5)continue;if(Math.abs(u)<1.1&&Math.abs(h.x-s)<1&&Math.abs(h.y-(r+.5))<1.5){a(h);continue}if(o[l++]=h,h.id==="baby"||u>130)continue;let f=h.y+Math.sin(e*2.6+h.d)*.12;this.cr.add("p_"+h.id,qp(h.x,f,-h.d,0,e*2.2,0,1.28),0),this.fx.ring(h.x,f,-h.d,es[h.id].color,e)}o.length=l}};var ze=n=>(n-1)*eo,ro=1.5,Js=3.6,sh=3.2,$p=5.7,mf=4.75,Yp=[10.8,14.4,18],gf=.55,vf=62,gy=.5,Qp={jungle:[.38,0],temple:[1.05,1],village:[.39,0],bamboo:[.39,0]},vy={log:"r",cart:"m",zip:"z",boat:"b"},jp={low:[.36,0,.74,.94],high:[.34,.78,3.4,1.08],full:[.8,0,2.5,.94],rock:[.85,0,2.4,.92],rlow:[.36,0,.72,.98],rhigh:[.34,.8,3.3,1.15]},xy=new zt,_y=new We,yy=new Fe,by=new D,My=new D,is=(n,t,e,i,s,r,a=1,o=a)=>xy.compose(by.set(n,t,e),_y.setFromEuler(yy.set(i,s,r,"YXZ")),My.set(a,o,a)),rh=class{constructor(t){this.g=t,this.obs=[],this.plats=[],this.gapsL=[]}reset(t,e,i=2){this.obs.length=this.plats.length=this.gapsL.length=0,this.R=en(t),this.d0=i,this.genD=i+(e?46:42),this.guide=1,this.prevD=i+12,this.line=[[0,1]],this.wallUntil=[0,0,0],this.clearUntil=[0,0,0],this.nextPower=i+this.R.range(130,200),this.nextBaby=i+this.R.range(210,300),this.nextGus=i+this.R.range(380,470),this.nextThief=i+this.R.range(640,800),this.thief=null,this.tut=e?0:-1,this.last=""}lineX(t){let e=this.line,i=e.length-1;for(;i>0&&e[i][0]>t;)i--;let s=e[i],r=e[Math.min(i+1,e.length-1)];return s===r?ze(s[1]):lt(ze(s[1]),ze(r[1]),ot(.2,.8,(t-s[0])/Math.max(1,r[0]-s[0])))}keep(t){let e=this.g.world,i=Math.floor(t/ne),s=[];for(let r=Math.max(0,i-1);r<=i+2;r++){let a=e.segInfo(r),o=r*ne;a.home&&s.push([o,o+41]),a.gate&&s.push([o-5,o+16]),a.ride&&(a.ride[1]>0&&s.push([o+a.ride[1]-15,o+a.ride[1]+15]),a.ride[2]<ne&&s.push([o+a.ride[2]-13,o+a.ride[2]+15]))}return s}spawn(t,e,i,s={}){let r=this.g.world,a=r.info(i).b,o=hf[a],l=this.R,c;if(jp[t]){let h=jp[t];c={d0:i-h[0],d1:i+h[0],h0:h[1],h1:h[2],hw:h[3]},t[0]==="r"?c.n=`${vy[s.ride]}_${t==="rock"?"rock":t.slice(1)}`:c.n=`o_${t}_${o}${l.chance(.5)?1:0}`,c.ry=l.chance(.5)&&t!=="high"&&t!=="rhigh"?At:0,c.ry+=l.range(-.06,.06)}else if(t==="plat")c={d0:i,d1:i+s.len,h0:0,h1:ro,hw:1.04,ramp:!!s.ramp,K:o};else if(t==="gap")c={d0:i,d1:i+sh,h0:-3,h1:0,hw:4,n:`o_gap_${o}`};else if(t==="swing")c={d0:i-.44,d1:i+.44,h0:.5,h1:1.4,hw:1.07,K:o,ph:Math.asin(Tt(Math.asin(ze(e)/mf)/.74,-1,1)),w:$t/(2.1*this.g.speedAt(i))*(l.chance(.5)?1:-1)};else if(t==="jet")c={d0:i-.55,d1:i+.55,h0:0,h1:5,hw:.8,n:`o_vent_${o}`,hot:s.hot,ry:l()*$t};else if(t==="gus")c={meet:i,d0:i,d1:i,h0:.8,h1:2.1,hw:.8,gus:!0};else{let[h,u]=Qp[a];c={roll:!0,meet:i,r:h,full:!!u,depth:u?1.7:.8,d0:i,d1:i,h0:0,h1:u?2.1:.78,hw:.94,n:`o_roll_${o}`}}return c.kind=t,c.lane=e,c.x=t==="gap"?0:ze(e),c.d=i,c.dead=!1,c.hint=s.hint||null,c.ride=s.ride||null,this.obs.push(c),t==="plat"&&this.plats.push(c),t==="gap"&&this.gapsL.push(c),c}generate(t){let e=0;for(;this.genD<t+155&&e++<16;)this.row();for(;this.line.length>4&&this.line[2][0]<t-30;)this.line.shift()}row(){let t=this.g,e=this.R,i=t.mode,s=t.world,r=this.genD,a=this.keep(r);for(let z=0;z<4;z++)for(let[it,vt]of a)r>it&&r<vt&&(r=vt);let o=Math.min(...a.filter(z=>z[0]>r).map(z=>z[0]),r+90),l=o-r,c=t.speedAt(r),h=Tt((r-this.d0-60)/3200,0,1),u=s.info(r);if(u.ride)return this.rideRow(r,u,c,h,l);let f=Math.max(9.5,c*lt(1.38,.86,h)*i.gap)*e.range(1,1.22),d=this.thief&&r<this.thief.d1;if(this.tut>=0&&this.tut<3){if(this.tut===0)this.spawn("full",1,r,{hint:"side"});else for(let z=0;z<3;z++)this.spawn(this.tut===1?"low":"high",z,r,{hint:this.tut===1?"jump":"slide"});for(let z=this.prevD+7;z<r-2;z+=1.9)t.coins.add(z,this.tut===0?ze(1)+eo*ot(r-16,r-5,z):ze(1),.75);if(this.tut===0)for(let z=r-2;z<r+6;z+=1.9)t.coins.add(z,ze(2),.75);this.tut++,this.tut===3&&(this.tut=-1),this.prevD=r,this.guide=1,this.line.push([r,this.tut===1?2:1]),this.genD=r+Math.max(c*2.4,26);return}let m=z=>this.wallUntil[z]>r-.5,x=z=>this.wallUntil[z]<=r-(c*.5+2),p=z=>this.clearUntil[z]>r-1,g=this.guide,_=[0,1,2].some(z=>this.wallUntil[z]>r-3||p(z)),b=[g-1,g+1].filter(z=>z>=0&&z<=2&&x(z)),y=g;b.length&&e.chance(.5)&&(y=e.pick(b));let M=[null,null,null],w=z=>!m(z)&&!p(z),v=[0,1,2].filter(z=>z!==y&&w(z)),S=!p(y),C=[0,1,2].filter(m).length,A=()=>e.chance(.5)?"low":"high",L=!!Qp[u.b][1],k=u.o,I=!k.cross&&!k.nopath&&u.z>5&&u.z<ne-8,O=I&&!k.tunnel&&!k.gate,G=r-this.d0,q={gate:3,block:3.2,triple:h>.1?.9+h*2.4:0,plat:h>.04&&C<1&&l>34&&!k.bridge?1.5:0,wall:h>.18&&C<2&&l>34&&!k.bridge?1+h:0,roll:h>.12&&l>30?.9+h:0,rest:1-h*.6,gap:G>170&&I&&!_?1.5:0,swing:G>240&&O&&!_&&!(t.pw.fly>0)?{jungle:1.5,temple:1.2,village:.8,bamboo:1.2}[u.b]:0,jets:G>200&&!k.cross&&!_?{jungle:.6,temple:1.1,village:1.7,bamboo:.8}[u.b]:0};q[this.last]!==void 0&&(q[this.last]*=.4);let H=0;for(let z in q)H+=q[z];let V=e()*H,U="gate";for(let z in q)if(V-=q[z],V<=0){U=z;break}if(!d&&r>this.nextGus&&l>40&&!_)U="gus",this.nextGus=r+e.range(420,700)/(i.id==="easy"?.8:1);else if(!this.thief&&r>this.nextThief&&!_&&l>60){this.thief={d0:r+6,d1:r+Math.min(l-14,112)},this.nextThief=r+e.range(900,1300),this.genD=r+5,this.prevD=r-2;return}d&&!["gate","rest","block"].includes(U)&&(U="gate"),this.last=U,(U==="roll"||U==="gus")&&(r+=f*.55);let Q=z=>{for(let it=z.length-1;it>0;it--){let vt=Math.floor(e()*(it+1));[z[it],z[vt]]=[z[vt],z[it]]}return z},ct=null;if(U==="gate"){S&&(M[y]=A());for(let z of v)e.chance(.22+h*.3)&&(M[z]=e.pick(["low","high","full"]))}else if(U==="block"){Q(v);let z=Math.min(v.length,e.chance(.45+.3*h)?2:1);for(let it=0;it<z;it++)M[v[it]]=e.chance(.75)?"full":A();S&&e.chance(.18+.32*h)&&(M[y]=A())}else if(U==="triple"){S&&(M[y]=A());for(let z of v)M[z]=e.pick(["full","full","low","high"])}else if(U==="plat"){let z=Yp.filter(ht=>ht<l-12),it=Q([0,1,2].filter(w)),vt=it.length?it[0]:-1;if(vt===y){let ht=[g-1,g,g+1].filter(Wt=>Wt>=0&&Wt<=2&&Wt!==vt&&(Wt===g||x(Wt))&&!m(Wt));ht.length?y=e.pick(ht):vt=-1}if(vt>=0){M[vt]={len:e.pick(h<.3?z.slice(0,2):z),ramp:!0};for(let ht of[0,1,2])ht!==vt&&ht!==y&&w(ht)&&e.chance(.3+.3*h)&&(M[ht]=e.pick(["full","low","high"]));!p(y)&&e.chance(.25+.3*h)&&(M[y]=A())}else S&&(M[y]=A())}else if(U==="wall")Q(v),v.length?(M[v[0]]={len:e.pick(Yp.filter(z=>z<l-12)),ramp:!1},S&&e.chance(.3+.3*h)&&(M[y]=A())):S&&(M[y]=A());else if(U==="roll"){let z=L?v.slice():v.concat(S?[y]:[]);if(z.length){let it=e.pick(z);M[it]="roll";for(let vt of v)vt!==it&&e.chance(.25*h)&&(M[vt]=A())}else S&&(M[y]=A())}else if(U==="gap")ct="gap",this.spawn("gap",1,r);else if(U==="swing"){ct="swing";let z=e.chance(.6)?1:e.pick([0,2]);z===y&&(y=Tt(z+(z===1?e.pick([-1,1]):z===0?1:-1),0,2)),this.spawn("swing",z,r)}else if(U==="jets"){ct="jets";let z=Q([0,1,2].filter(it=>it!==y)).slice(0,y===1&&e.chance(.5+.4*h)?2:1);for(let it=0;it<3;it++)this.spawn("jet",it,r,{hot:z.includes(it)})}else if(U==="gus"){ct="gus";let z=e.int(0,2);this.spawn("gus",z,r),y===z&&(y=z===1?e.pick([0,2]):1)}let yt=z=>!m(z)&&(M[z]===null||M[z]==="low"||M[z]==="high"||M[z]==="roll"&&!L||typeof M[z]=="object"&&M[z].ramp);for(let z=0;z<3;z++){let it=M[z];it===null||m(z)||!(it==="full"||it==="roll"&&L||typeof it=="object"&&!it.ramp)||[z-1,z+1].some(ht=>ht>=0&&ht<=2&&x(ht)&&yt(ht))||(M[z]=typeof it=="object"||it==="roll"?null:A())}!yt(y)&&M[y]!==null&&(M[y]=null);for(let z=0;z<3;z++){let it=M[z];if(it)if(it==="roll")this.spawn("roll",z,r),this.clearUntil[z]=r+gf*vf+5;else if(typeof it=="object"){if(this.spawn("plat",z,r,it),this.wallUntil[z]=r+it.len,this.clearUntil[z]=r+it.len+c*.8+6,e.chance(it.ramp?.85:.3))for(let vt=r+(it.ramp?1.2:2.5);vt<r+it.len-1.5;vt+=2)t.coins.add(vt,ze(z),(it.ramp&&vt<r+Js?ro*(vt-r)/Js:ro)+.75)}else this.spawn(it,z,r)}let Gt=M[y];this.treats(r,g,y,d,U!=="gap"),Gt==="low"||Gt==="roll"&&!L?e.chance(.8)&&this.arc(r,ze(y),c):Gt==="high"?e.chance(.6)&&t.coins.add(r,ze(y),.38):ct==="gap"&&this.arc(r+sh/2,ze(y),c);let j=1;for(let z=0;z<3;z++)M[z]==="full"&&(j=1.6);ct==="gap"&&(j=sh+1),this.prevD=r+j,this.guide=y,this.line.push([r,y]),this.genD=r+f+(ct==="gap"?sh:ct==="gus"?f*.3:0)}arc(t,e,i){for(let s=-2;s<=2;s++)this.g.coins.add(t+s*i*.105,e,.85+1*(1-s*s/5.2))}treats(t,e,i,s){let r=this.g,a=this.R;if(s){let o=Math.floor((t-this.prevD-2.5)/1.7);for(let l=0;l<o;l++){let c=this.prevD+2+l*1.7;c>this.thief.d0&&r.coins.add(c,lt(ze(e),ze(i),ot(.2,.8,(c-this.prevD)/Math.max(1,t-this.prevD))),.75,{hid:!0})}return}if(t>this.nextBaby&&t-this.prevD>9)r.pickups.add("baby",lt(this.prevD,t,.42),ze(e),.4),this.nextBaby=t+a.range(430,680)*(r.babyK||1);else if(t>this.nextPower&&t-this.prevD>8){let o=["magnet","magnet","shield","shield","x2","x2","spring","fly"];r.pickups.add(a.pick(o),lt(this.prevD,t,.4),ze(e),.95),this.nextPower=t+a.range(240,400)}else if(a.chance(.74)){let l=Tt(Math.floor((t-this.prevD-6)/1.9),0,9),c=t-2.6-(l-1)*1.9;for(let h=0;h<l;h++){let u=l>1?h/(l-1):1;r.coins.add(c+h*1.9,lt(ze(e),ze(i),ot(.2,.8,u)),.75)}}}rideRow(t,e,i,s,r){let a=this.R,o=this.g,l=this.guide,c=Math.max(12,i*lt(1.45,1.05,s)*o.mode.gap)*a.range(1,1.15),h=e.ride,u={ride:h},f=a.chance(.6)?Tt(l+a.pick([-1,1]),0,2):l,d=a(),m=[0,1,2].filter(x=>x!==f);if(d<.4)for(let x of m)(a.chance(.72)||x===m[0])&&this.spawn("rock",x,t,u);else if(d<.62){for(let x of[0,1,2])this.spawn("rlow",x,t,u);this.arc(t,ze(f),i)}else if(d<.82)for(let x of[0,1,2])this.spawn("rhigh",x,t,u);else{this.spawn(a.chance(.5)?"rlow":"rhigh",f,t,u);for(let x of m)this.spawn("rock",x,t,u)}this.treats(t,l,f),this.prevD=t+1.4,this.guide=f,this.line.push([t,f]),this.genD=t+c}skyTrail(t,e,i){let s=1,r=-1,a=this.R;for(let o=t;o<t+e;o+=2.1){let l=Math.floor((o-t)/12.6);l!==r&&(r=l,s=Tt(s+a.pick([-1,0,1]),0,2)),this.g.coins.add(o,ze(s),i(o)+.5)}}clearAround(t,e){this.obs=this.obs.filter(i=>{let s=i.d1<t||(i.meet??i.d0)>e;return s||(i.dead=!0),s}),this.plats=this.plats.filter(i=>!i.dead),this.gapsL=this.gapsL.filter(i=>!i.dead)}hot(t,e){return t.hot===e<this.g.speed*1.15+2}swingX(t,e){let i=.74*Math.sin(t.ph+(t.d-e)*t.w);t.a=i,t.sx=mf*Math.sin(i),t.sy=$p-mf*Math.cos(i)}update(t){this.thief&&t>this.thief.d1+40&&(this.thief=null);let e=this.obs,i=0;for(let s=0;s<e.length;s++){let r=e[s];if(r.roll||r.gus){let a=Tt(r.meet-t,-40,vf),o=r.gus?gy:gf,l=r.meet+o*a;r.pos=l;let c=r.gus?.5:r.depth/2;if(r.d0=l-c,r.d1=l+c,r.meet-t<-30){r.dead=!0;continue}}else if(r.d1<t-14){r.dead=!0;continue}else r.kind==="swing"?(this.swingX(r,t),r.x=r.sx,r.h0=r.sy-.44,r.h1=r.sy+.42):r.kind==="jet"&&(r.on=r.d-t>-.9&&this.hot(r,r.d-t));e[i++]=r}e.length=i,this.plats.length&&this.plats[0].dead&&(this.plats=this.plats.filter(s=>!s.dead)),this.gapsL.length&&this.gapsL[0].dead&&this.gapsL.shift()}draw(t,e,i,s){for(let r of this.obs){if(r.dead)continue;let a=r.d0-e;if(a>150)continue;let o=a<24?0:1,l=-r.d,c=e-r.d1,h=r.h1>1.6&&c>.4?lt(1,.16,ot(.4,2.3,c)):1;if(r.kind==="plat"){let u=r.K,f=Math.round((r.d1-r.d0)/Js);r.ramp||t.add("o_front_"+u,is(r.x,0,l,0,0,0),o);for(let d=0;d<f;d++)t.add((d===0&&r.ramp?"o_ramp_":"o_plat_")+u,is(r.x,0,l-d*Js,0,0,0),a+d*Js<24?0:1)}else if(r.kind==="gap")t.add(r.n,is(0,0,l,0,0,0),o);else if(r.kind==="swing")t.add("o_frame_"+r.K,is(0,0,l,0,0,0),o),t.add("o_swing_"+r.K,is(0,$p,l,0,0,r.a),o);else if(r.kind==="jet")t.add(r.n,is(r.x,0,l,0,r.ry,0),o),s.jet(r,i,a);else{if(r.gus)continue;if(r.roll)t.add(r.n,is(r.x,r.r*(r.full?h:1),-r.pos,(r.meet+gf*vf-r.pos)/r.r,0,0,r.full?h:1),o);else if(r.ride){let u=r.ride==="log"||r.ride==="boat"?Math.sin(i*1.7+r.d)*.03:r.ride==="zip"&&r.kind==="rhigh"?Math.sin(i*2.2+r.d+r.x)*.06:0;t.add(r.n,is(r.x,u,l,0,r.kind==="rock"?r.ry:0,0,1,h),o)}else t.add(r.n,is(r.x,0,l,0,r.ry,0,1,h),o)}}}gaps(t){return this.gapsL.filter(e=>e.d1>t-12).slice(0,4)}overGap(t){for(let e of this.gapsL)if(!e.dead&&t>e.d0+.22&&t<e.d1-.18)return e;return null}groundAt(t,e){let i=0;for(let s of this.plats)s.dead||e<s.d0||e>s.d1||Math.abs(t-s.x)>s.hw||(i=Math.max(i,this.platH(s,e)));return i>0?i:this.overGap(e)?-2.2:0}platH(t,e){return e<t.d0||e>t.d1?0:t.ramp&&e<t.d0+Js?ro*(e-t.d0)/Js:ro}};var ao=[0,1,3,6,10,15,22,30,40],xf=["A hot spring","Cherry trees","A snack stall","A tea house","Lantern strings","A second house","Fish flags","A grand pagoda","A golden statue"],jr=n=>{let t=0;for(;t+1<ao.length&&n>=ao[t+1];)t++;return t},Zp=[[-3,-10.4],[-5.4,-16.6],[2.2,-12],[-2,-15.6],[-7.2,-18.6],[.6,-17.6],[-4.6,-12],[3.6,-16],[-.8,-9.2],[-3.4,-19.2]],ah=class{constructor(t){this.g=t,this.list=[],this.on=!0,this.R=en(5)}set(t){let e=t.length,i=jr(e);Xi.home.stage!==i&&(Xi.home.stage=i,this.g.world.lib.home&&this.g.world.rebuild("home")),this.stage=i;let s=t.slice(-9);for(;this.list.length<s.length;){let r=new $i("baby",{lod:1,lite:!0,shells:7});this.g.world.root.add(r.root);let a=this.list.length,o=Zp[a];this.list.push({c:r,x:o[0],z:o[1],tx:o[0],tz:o[1],yaw:this.R()*$t,st:"idle",t:this.R.range(1,5),i:a})}this.list.forEach((r,a)=>{let o=s[a];r.b=o,r.c.root.visible=this.on&&!!o,o&&(r.c.setSkin(o.skin),r.c.setHat(o.hat))})}show(t){this.on=t;for(let e of this.list)e.c.root.visible=t&&!!e.b}update(t){if(!this.on)return;let e=this.R;for(let i of this.list){if(!i.b)continue;let s=i.c,r=s.a;if(i.t-=t,i.t<0){let c=e();if(i.st==="swim")i.st="idle",i.x=-6,i.z=-13.5,i.t=1;else if(c<.42){let h=e.pick(Zp);i.tx=h[0]+e.range(-1.3,1.3),i.tz=h[1]+e.range(-1.3,1.3),i.st="walk",i.t=12}else c<.6?(i.st="dance",r.dance=e.int(0,3),r.danceT=0,i.t=e.range(3,5)):c<.74?(i.st="sit",i.t=e.range(3,6)):c<.86&&!this.list.some(h=>h.st==="swim"&&h!==i&&h.sw===i.i%3)?(i.st="swim",i.sw=i.i%3,i.t=e.range(8,15)):(i.st="idle",i.t=e.range(2,5),e()<.5&&s.happy())}if(r.grounded=!0,r.speed=0,i.st==="walk"){let c=i.tx-i.x,h=i.tz-i.z,u=Math.hypot(c,h);if(u<.15)i.st="idle",i.t=e.range(1.5,4);else{let f=2.1*ot(0,.8,u);i.x+=c/u*f*t,i.z+=h/u*f*t;let m=((Math.atan2(-c,-h)-i.yaw+At)%$t+$t)%$t-At;i.yaw+=m*(1-Math.exp(-7*t)),r.speed=5.2,r.mode="run"}}else r.mode=i.st==="sit"?"sit":i.st;if(i.st!=="walk"&&i.st!=="swim"){let c=Rt.camera.position,h=Math.atan2(-(c.x-i.x),-(c.z-this.g.dist-i.z))+Math.sin(i.i*2.4)*.5,u=((h-i.yaw+At)%$t+$t)%$t-At;i.yaw+=u*(1-Math.exp(-2.2*t))}let a=i.x,o=.05,l=i.z;i.st==="swim"&&(a=-9.2+[-1.2,.3,1.3][i.sw],l=-13+[.6,-.8,.7][i.sw],o=.15,i.yaw=[.8,At+.4,-1.1][i.sw]),s.root.position.set(a,o,l),s.root.rotation.y=i.yaw,s.blob.visible=i.st!=="swim",s.update(t,o)}}pick(t,e,i,s){let r=null,a=60,o=new D;for(let l of this.list){if(!l.b)continue;let c=l.c.root.position;this.g.screen(c.x,c.y+.35,c.z+this.g.dist,o);let h=Math.hypot((o.x*.5+.5)*i-t,(.5-o.y*.5)*s-e);o.z<1&&h<a&&(a=h,r=l)}return r}};var Yi={easy:{id:"easy",name:"Easy",v0:10,v1:17.5,L:2600,lives:3,gap:1.28},normal:{id:"normal",name:"Normal",v0:12.5,v1:24.5,L:2600,lives:1,gap:1},fast:{id:"fast",name:"Turbo",v0:16.5,v1:31,L:2200,lives:1,gap:.92}},wy=40,oh=11.3,Sy=16.6,Jp=.62,Ty=4.7,Ey=2.1,sn=2,Kp=.15,Ks=(n,t,e)=>new D(n,t,e),tm=new zt,em=new We,im=new Fe,nm=Ks(0,0,0),sm=Ks(1,1,1),ws=(n,t,e,i,s,r,a=1)=>tm.compose(nm.set(n,t,e),em.setFromEuler(im.set(i,s,r,"YXZ")),sm.set(a,a,a)),oo={log:{n:"v_log",y:-.5,seat:-.01,name:"Log Ride",pose:"log"},cart:{n:"minecart",y:.02,seat:.4,name:"Mine Cart",pose:"cart"},zip:{n:"v_zip",y:0,seat:0,name:"Zip Line",pose:"zip"},boat:{n:"v_boat",y:-.47,seat:-.22,name:"Lantern Boat",pose:"boat"}},Ay=n=>{let t="";for(let e=0;e<n.length;e+=4){let i=Tt(Math.round(n[e]*4),0,65535);t+=String.fromCharCode(i&255,i>>8,Tt(Math.round(n[e+1]*40)+128,0,255),Tt(Math.round(n[e+2]*30)+90,0,255),n[e+3])}return btoa(t)},Ry=n=>{let t=atob(n),e=Math.floor(t.length/5),i=new Float32Array(e*4);for(let s=0;s<e;s++){let r=s*5;i[s*4]=(t.charCodeAt(r)|t.charCodeAt(r+1)<<8)/4,i[s*4+1]=(t.charCodeAt(r+2)-128)/40,i[s*4+2]=(t.charCodeAt(r+3)-90)/30,i[s*4+3]=t.charCodeAt(r+4)}return i},lh=class{constructor(t,e){this.hooks=e,this.canvas=t,ap(t),this.mode=Yi.normal,this.levels={},this.state="home",this.view="home",this.paused=!1,this.t=0,this.cam={pos:Ks(2.2,1.5,5),look:Ks(0,.7,0),fov:50,roll:0},this.camT={pos:Ks(0,0,0),look:Ks(0,0,0),fov:50,roll:0},this.shake=0,this.portrait=!1,this.box=[.24,.55],this.v3=Ks(0,0,0),this.auto=!1,this.dist=sn,this.spin=0,this.spinV=0,this.orbit=-.1,this.orbitV=0,this.timeK=1,this.slowT=0,this.stop=0,this.babyK=1}async load(t,e){await xp(r=>t(r*.55)),await e(),yp();let i=this.world=new $c;Xi.home.stage=this.stage||0;let s=0;for(let r of i.build())++s%4===0&&(t(.55+r*.25),await e());this.crowds=new th(i.root),this.fx=new Jc(i.root),this.coins=new eh(this.crowds),this.pickups=new ih(this.crowds,this.fx),this.life=new Kc(i.root,this.fx),this.course=new rh(this),this.capy=new $i,Rt.scene.add(this.capy.root),await e(),this.goose=new so,this.gus=new so;for(let r of[this.goose,this.gus])Rt.scene.add(r.root),r.root.visible=!1;this.lost=new $i("baby",{lod:1,lite:!0,shells:8}),this.lost.root.visible=!1,Rt.scene.add(this.lost.root),this.pals=[0,1,2].map(()=>{let r=new $i("baby",{lod:1,lite:!0,shells:6});return r.blob.visible=!1,r.root.visible=!1,r.root.scale.setScalar(.62),this.capy.rig.add(r.root),r}),this.village=new ah(this),this.resetRun(),t(.84),await e();for(let r of this.warm())t(.84+.16*r),await e()}*warm(){let t=this.world,e=Rt.renderer,i=Object.keys(t.lib),s=Rt.camera;t.reset(1),t.update(sn,1),t.path.fill(sn,!0),s.position.set(0,3,6),s.lookAt(0,1,-10),s.updateMatrixWorld(),Qu(sn,0);for(let h of["v_log","v_boat","v_zip","minecart","p_magnet","p_shield","p_x2","p_spring","p_fly"])this.crowds.get(h,4);for(let h of["j","t","v","b"])for(let u of["o_low_0","o_low_1","o_high_0","o_high_1","o_full_0","o_full_1","o_roll_","o_ramp_","o_plat_","o_front_","o_frame_","o_swing_","o_vent_","o_gap_"]){let f=u.match(/^(o_\w+?)_(\d?)$/);this.crowds.get(`${f[1]}_${h}${f[2]}`,f[1]==="o_plat"?40:16)}for(let h of["r","m","z","b"])for(let u of["rock","low","high"])this.crowds.get(`${h}_${u}`,16);let r=[];this.crowds.begin();for(let[,h]of this.crowds.m)for(let u=0;u<h.l.length;u++)h.add(ws(0,0,-20,0,0,0),u);this.crowds.end(),this.capy.a.pw={magnet:1,x2:1,spring:1},this.capy.bubble.visible=!0,this.goose.root.visible=this.gus.root.visible=this.lost.root.visible=!0;for(let h of this.pals)h.root.visible=!0;this.capy.setHat("prop"),this.capy.a.mode="fly";for(let h=0;h<30;h++)this.capy.update(.05);this.life.update(.02,1,t,sn);for(let h in this.life.f){let u=this.life.f[h];u.add(ws(0,1,-12,0,0,0),16777215),u.end()}this.fx.dust(0,1,-10,3),this.fx.jet({on:!0,k:1,x:0,d:20,lane:1},1,10),this.fx.update(.01),e.setViewport(0,0,64,48);let a=0,o=i.length,l=()=>e.render(Rt.scene,s);l(),yield .05;let c=[...t.active.values()];for(let h of c)t.root.remove(h.g);for(let h of i){let u=t.lib[h],f=u.view(t);f.g.position.z=-sn-4;for(let d of f.h){d.l0.visible=d.l1.visible=d.l2.visible=!0,d.gA&&(d.gA.visible=d.gB.visible=!0);for(let m of d.l1.children)m.userData.so=!1,m.customDepthMaterial&&(m.castShadow=!0);d.st=-1}if(t.root.add(f.g),r.push(f),++a%6===0||a===o){l();for(let d of r)t.root.remove(d.g),d.used=!1;r.length=0,yield .05+.95*a/o}}for(let h of c)t.root.add(h.g);e.setViewport(0,0,Rt.w,Rt.h),this.capy.a.pw={},this.goose.root.visible=this.gus.root.visible=this.lost.root.visible=!1;for(let h of this.pals)h.root.visible=!1;this.fx.clear(),this.resetRun()}speedAt(t){let e=this.mode;return lt(e.v0,e.v1,1-Math.exp(-Math.max(0,t-sn)/e.L))}get run(){return Math.max(0,this.dist-sn)}resetRun(t=1,e=0){this.dist=sn,this.speed=0,this.lane=1,this.laneFrom=1,this.x=0,this.vx=0,this.y=0,this.vy=0,this.grounded=!0,this.slideT=0,this.slideOnLand=!1,this.jumpBuf=0,this.score=0,this.coinsRun=0,this.runT=0,this.slow=0,this.pw={magnet:0,shield:0,x2:0,spring:0,fly:0},this.pwMax={magnet:1,shield:1,x2:1,spring:1,fly:1},this.shield=!1,this.lives=this.mode.lives,this.invuln=0,this.float=!1,this.danger=0,this.bumpCd=0,this.stats={jumps:0,slides:0,coins:0,dist:0,powers:0,biomes:1,bumps:0,tops:0,air:0,babies:0,rides:0,close:0,gus:0,gaps:0},this.coinStreak=0,this.coinT=9,this.biome=Mn[e],this.frozen=!1,this.hint=null,this.deadT=0,this.turn=At,this.gooseZ=9.5,this.dustT=0,this.ride=null,this.rideK=0,this.closeCd=0,this.mark=null,this.slowT=0,this.stop=0,this.timeK=1,this.used=!1,this.found=[],this.rec=[],this.recT=0,this.gh=null,this.passed=!1,this.thiefOn=0,this.swoop=null,this.stepPh=0,this.dzoom=0,this.lowK=0;let i=this.capy,s=i.a;s.mode="idle",s.deadT=0,s.stumbleT=9,s.happyT=9,s.pw={},s.ride=null,s.lane=0,s.near=0,i.mood="happy",i.root.visible=!0,i.bubble.visible=!1;for(let r of this.pals)r.root.visible=!1;this.lost.root.visible=!1,this.ghostC&&(this.ghostC.root.visible=!1),this.world.reset(t,e),this.course.reset(t,!1,sn),this.coins.reset(),this.pickups.reset(),this.fx.clear(),this.goose.root.visible=this.gus.root.visible=!1}startRun(t={}){this.mode=Yi[t.mode]||Yi.normal,this.levels=t.levels||{},this.seed=t.seed||Math.random()*1e9|0,this.start=t.start||0,this.babyK=t.babyK||1,this.names=t.names||(()=>({name:"Biscuit",skin:"honey",hat:"none"})),this.daily=t.daily||null,this.resetRun(this.seed,this.start),this.course.reset(this.seed,!!t.tutorial,sn),this.state="run",this.view="run",this.paused=!1,this.village.show(!1),this.capy.a.mode="run",this.gooseZ=1.8,this.goose.root.position.x=1.3,this.goose.honk=0,this.goose.root.visible=!0,this.goose.mode="run",this.spin=this.spinV=0,t.race&&this.startGhost(t.race),this.hooks.sfx("honk"),this.hooks.sfx("go")}startGhost(t){this.ghostC||(this.ghostC=new $i("capy",{shells:7,shadow:!1,lite:!0}),this.ghostC.ghost(!0),Rt.scene.add(this.ghostC.root));let e=this.ghostC;e.setSkin(t.skin),e.setHat(t.hat),e.root.visible=!0,e.a.mode="run",this.gh={name:t.name,nice:t.nice||t.name,a:Ry(t.data),dist:t.dist,c:e,rel:0,d:sn,x:0,y:0,done:!1}}goHome(){this.resetRun(),this.state="home",this.view="home",this.paused=!1,this.village.show(!0),this.hooks.hint(null)}get playing(){return this.state==="run"&&!this.paused}get dustCol(){return this.biome==="bamboo"?xi.dustNight:xi.dust}move(t){if(!this.playing)return;let e=Tt(this.lane+t,0,2);e!==this.lane&&(this.nearCheck(this.lane,"side"),this.laneFrom=this.lane,this.lane=e,this.hooks.sfx("swoosh"))}jump(){if(!(!this.playing||this.pw.fly>0)){if(!this.grounded){this.jumpBuf=.14;return}this.nearCheck(this.lane,"jump"),this.vy=this.pw.spring>0&&!this.ride?Sy:oh,this.grounded=!1,this.slideT=0,this.slideOnLand=!1,this.stats.jumps++,this.hooks.sfx(this.pw.spring>0?"superjump":"jump"),this.ride&&this.ride.wet?this.fx.splash(this.x,-.35,-this.dist,10,.8):this.fx.dust(this.x,this.y,-this.dist+.2,5,.3,this.dustCol)}}slide(){if(!(!this.playing||this.pw.fly>0)){if(!this.grounded){this.vy=Math.min(this.vy,-19),this.slideOnLand=!0;return}this.nearCheck(this.lane,"slide"),this.slideT<=0&&(this.stats.slides++,this.hooks.sfx("slide")),this.slideT=Jp}}nearCheck(t,e){if(this.closeCd>0||this.course.tut>=0)return;let i=this.speed;for(let s of this.course.obs){if(s.dead||s.lane!==t&&s.kind!=="gap"||s.kind==="jet"&&!s.hot)continue;let r=s.d0-this.dist;if(r<.3||r>i*(e==="side"?.26:e==="jump"?.15:.17))continue;let a=s.kind;if(e==="side"?a==="full"||a==="rock"||a==="jet"||a==="plat"&&!s.ramp||a==="low"||a==="high":e==="jump"?a==="low"||a==="rlow"||a==="gap"||a==="roll":a==="high"||a==="rhigh"||a==="swing"||a==="gus"){this.mark=s;return}}}power(t){let e=nh(t,this.levels[t]);if(this.pw[t]=e,this.pwMax[t]=e,this.stats.powers++,t==="shield"&&(this.shield=!0),t==="fly"){this.slideT=0,this.grounded=!1,this.vy=0,this.float=!0;for(let i of this.course.obs)i.kind==="swing"&&!i.dead&&(i.d-this.dist<45&&this.fx.poof(0,3,-i.d,14),i.dead=!0);this.course.skyTrail(this.dist+this.speed*.9+5,this.speed*(e-1.3),i=>this.flyAt(i))}this.capy.happy(),this.hooks.sfx("power"),this.hooks.toast(es[t].name,"power",t),this.fx.burst(this.x,this.y+.8,-this.dist,this.fx.confettiCols(),22,5)}flyAt(t){let e=0;for(let i of[-10,-5,0,5,10])this.world.low(t+i)&&e++;return lt(Ty,Ey,ot(0,3,e))}rescue(t){let e=this.names(this.found.length);this.found.push(e),this.stats.babies++,this.score+=200;let i=this.found.length-1;if(i<3){let s=this.pals[i];s.setSkin(e.skin),s.setHat(e.hat),s.root.visible=!0,s.root.position.set(0,[.8,.78,1.16][i],[-.02,.42,.2][i]),s.a.mode="ride",s.a.ride="log",s.happy()}this.capy.happy(),this.hooks.sfx("baby"),this.hooks.toast(`You found ${e.name}!`,"baby",e),this.fx.hearts(t.x,.9,-t.d,14),this.fx.sparkle(t.x,.9,-t.d,14,xi.gold,4)}stepRun(t){let e=this.course,i=this.speed,s=this.world,r=null,a=!1;for(let b of e.obs){if(!b.hint||b.hintDone)continue;let y=b.d0-this.dist;if(y<-.5){b.hintDone=!0;continue}let M=b.hint==="side"?this.lane===b.lane:b.hint==="jump"?this.grounded:this.slideT<=0,w=b.hint==="side"?i*.7+2:b.hint==="jump"?i*.25+.4:i*.28+.6;if(y<w+i*1.2&&(r=b.hint),y<w){if(M)a=!0;else if(b.hint!=="side")for(let v of e.obs)v.hint===b.hint&&(v.hintDone=!0)}break}(r!==this.hint||a!==this.frozen)&&(this.hint=r,this.frozen=a,this.hooks.hint(r,a)),a&&(t=0),this.runT+=t,this.slow-=t,this.invuln-=t,this.danger-=t,this.bumpCd-=t,this.jumpBuf-=t,this.coinT+=t,this.closeCd-=t,this.speed=Ne(this.speed,this.speedAt(this.dist)*(this.slow>0?.7:1),this.runT<1.5?2.2:4,t);let o=this.dist,l=this.x;this.dist+=this.speed*t,this.turn=Ne(this.turn,0,9,t);let c=ze(this.lane),h=(this.ride?12:15)+this.speed*.4,u=Tt(c-this.x,-h*t,h*t);this.x+=u,this.vx=t>0?u/t:0;let f=this.pw.fly>0;for(let b of Zs)this.pw[b]>0&&(this.pw[b]-=t,this.pw[b]<=0&&(this.pw[b]=0,b==="shield"&&(this.shield=!1),b!=="fly"&&this.hooks.sfx("powerdown")));let d=this.pw.fly>0;f&&!d&&(this.vy=0,this.hooks.sfx("powerdown")),this.stepRide(t,d);let m=!d&&!this.ride?e.overGap(this.dist):null,x=this.ride?0:e.groundAt(this.x,this.dist);if(d)this.y=Ne(this.y,this.flyAt(this.dist+this.speed*.25),4.5,t),this.vy=0,this.grounded=!1;else if(this.grounded)x<this.y-.03?(this.grounded=!1,this.vy=0):x-this.y<.6&&(this.y=x);else if(this.vy-=wy*t,this.y+=this.vy*t,this.stats.air+=t,m&&this.y<.05){if(this.float||this.invuln>0)this.y=.05,this.vy=oh*.8;else if(this.y<-.45)return this.fallIn(m)}else this.y<=x&&this.vy<=0&&(x-this.y<.6||this.float)?this.land(x):this.y<=0&&!m&&this.land(0);this.slideT>0&&(this.slideT-=t);let p=this.slideT>0;if(!d&&!this.float)this.collide(o,l,p);else if(d&&this.y<3.4)for(let b of e.obs)!b.dead&&Math.abs(b.d0-this.dist)<1.2&&Math.abs(b.x-this.x)<1.2&&b.h1>this.y-.2&&["low","high","full","rock","rhigh","swing"].includes(b.kind)&&this.smash(b);if(this.state!=="run")return;for(let b of e.gapsL)!b.done&&!b.dead&&this.dist>b.d1&&(b.done=!0,this.stats.gaps++);if(this.mark){let b=this.mark;b.dead?this.mark=null:b.d0-this.dist<.15&&(this.mark=null,this.closeCd=7,this.calm||(this.slowT=.3,this.dzoom=1),this.stats.close++,this.score+=50,this.hooks.toast("Close one! +50","close"),this.hooks.sfx("close"))}let g=this.pw.x2>0?2:1;this.score+=(this.dist-o)*g,this.stats.dist=this.run;let _=s.biomeAtDist(this.dist+4);if(_!==this.biome&&(this.biome=_,this.stats.biomes++,this.hooks.toast(io[_],"world"),this.hooks.sfx("world"),this.hooks.biome(_)),e.generate(this.dist),e.update(this.dist),this.grounded&&!p&&!this.ride){let b=.24+1.5/Math.max(8,this.speed);if(this.stepPh+=t/b,this.stepPh>.5){this.stepPh-=.5;let y=s.info(this.dist);this.hooks.step(y.o.bridge&&y.z>7&&y.z<36&&y.b!=="temple"||this.y>.5?"wood":this.biome==="jungle"?"dirt":"stone"),_e.fx>.6&&this.fx.dust(this.x+(Math.random()-.5)*.3,this.y,-this.dist+.4,1,.1,this.dustCol)}}if(this.dustT-=t,this.dustT<0){this.dustT=.045;let b=-this.dist;p&&this.grounded&&!this.ride&&this.fx.dust(this.x,this.y,b+.5,2,.3,this.dustCol),this.pw.x2>0&&this.fx.trail(this.x,this.y+.3,b+.6,xi.gold),this.pw.spring>0&&!this.grounded&&this.fx.trail(this.x,this.y+.1,b+.5,xi.green),this.pw.magnet>0&&this.fx.trail(this.x,this.y+.9,b+.3,xi.red),this.ride&&this.ride.wet&&this.ride.on&&this.grounded&&this.fx.splash(this.x+(Math.random()<.5?-.5:.5),-.42,b+.9,2,.45),this.ride&&this.ride.k==="cart"&&this.grounded&&Math.random()<.6&&this.fx.emit(this.x+(Math.random()<.5?-.42:.42),.12,b+.5,{f:1,col:16760912,vx:(Math.random()-.5)*2,vy:1.5*Math.random(),vz:3,life:.35,s0:.06,s1:.01,add:1,grav:6})}this.recT-=t,this.recT<=0&&this.rec.length<9600&&(this.recT+=Kp,this.rec.push(this.dist,this.x,this.y,(this.grounded?0:1)|(p?2:0)|(d?4:0)|(this.ride&&this.ride.on?8:0))),this.gooseZ=Ne(this.gooseZ,this.runT<2.2||this.danger>0?1.7:9.6,this.danger>0?5:1.4,t),this.auto&&(a?this.botHint():this.bot())}stepRide(t,e){let i=this.world,s=this.dist,r=i.info(s),a=r.o,o=this.ride,l=i.info(s+this.speed*.3);if(!o&&l.ride&&!r.ride&&!e&&this.grounded&&a.ride&&r.z<a.ride[1]&&(this.vy=oh*.92,this.grounded=!1,this.slideT=0,this.hooks.sfx("jump")),r.ride&&!o){let u=r.ride,f=r.i*ne+(a.ride[1]||0);o=this.ride={k:u,st:f,board:f+Math.max(2.6,this.speed*.25),on:!1,wet:u==="log"||u==="boat",x0:0},this.stats.rides++,e||(this.hooks.toast(oo[u].name+"!","ride",u),this.hooks.ride(u))}if(!o)return;o.on&&o.k==="cart"&&this.grounded&&(o.j=(o.j||0)+this.speed*t,o.j>3.6&&(o.j-=3.6,this.hooks.step("rail"))),!o.on&&!e&&this.pw.fly<=0&&s>o.st+1&&(s>=o.board-.2||this.y<.3)?(o.on=!0,o.board=Math.min(o.board,s),this.hooks.ride(o.k),o.wet&&this.fx.splash(this.x,-.3,-s,14,1),this.shake=.12):o.on&&e&&(o.on=!1);let c=r.i;for(;i.segInfo(c).ride&&i.segInfo(c).ride[2]===void 0&&c<r.i+6;)c++;let h=i.segInfo(c).ride;o.end=h?c*ne+(h[2]??ne):s,h&&h[2]>=ne-.1&&(o.end=1e9),o.on&&o.end-s<this.speed*.3&&this.grounded&&!o.off&&(o.off=!0,this.vy=oh*.92,this.grounded=!1,this.slideT=0,this.hooks.sfx("jump")),r.ride||(this.leave={k:o.k,x:this.x,d:o.end>1e8?s:o.end,t:0,was:o.on},this.ride=null,this.hooks.ride(null))}fallIn(t){if(this.mark=null,this.shield){this.shield=!1,this.pw.shield=0,this.invuln=1.4,this.vy=15,this.y=0,this.shake=.3,this.hooks.sfx("pop");return}if(this.lives>1){this.loseLife(),this.vy=15,this.y=0,this.hooks.sfx("superjump");return}this.pit=t,this.die("fall",t)}land(t){let e=this.vy<-9;this.y=t,this.vy=0,this.grounded=!0,this.capy.a.landT=0,this.ride&&this.ride.wet&&this.ride.on?(this.fx.splash(this.x,-.35,-this.dist,12,.9),this.hooks.sfx("splash")):(this.fx.dust(this.x,this.y,-this.dist+.1,e?9:6,.4,this.dustCol),this.hooks.sfx("land")),t>1&&this.stats.tops++,this.float&&(this.float=!1,this.invuln=1.1),this.slideOnLand?(this.slideOnLand=!1,this.slideT=Jp,this.stats.slides++,this.hooks.sfx("slide")):this.jumpBuf>0&&(this.jumpBuf=0,this.jump())}collide(t,e,i){let s=this.course,r=this.dist-.5,a=this.dist+.55,o=this.x-.36,l=this.x+.36,c=i?.5:1.05;for(let h of s.obs){if(h.dead||h.kind==="gap"||a<h.d0)continue;if(r>h.d1){h.gus&&!h.done&&(h.done=!0),h.kind==="gap"&&!h.done&&(h.done=!0);continue}if(h.kind==="jet"&&!h.on||h.kind==="swing"&&Math.abs(h.d-this.dist)>.45)continue;let u=h.x-h.hw,f=h.x+h.hw;if(l<u||o>f)continue;if(!(h.kind==="plat"?this.y<s.platH(h,Math.min(a,h.d1))-.5:this.y<h.h1-.1&&this.y+c>h.h0+.04)){h.gus&&!h.ducked&&i&&(h.ducked=!0,this.stats.gus++,this.score+=100,this.hooks.toast("Ducked Gus! +100","close"),this.fx.feathers(this.x,1.5,-this.dist,10));continue}let m=t+.55>=h.d0&&t-.5<=h.d1,x=!(e+.36<u||e-.36>f);if(this.ride){if(this.invuln>0)continue;this.rideBump(h,m&&!x);return}if(m&&!x&&h.kind!=="swing"&&!h.gus&&h.kind!=="jet"){this.sideBump(h);return}if(!(m&&x&&this.bumpCd>0)&&!(this.invuln>0)){this.frontHit(h);return}}}smash(t){t.dead=!0;let e=-(t.d0+t.d1)/2;this.fx.poof(t.x,.2,e,16),this.fx.burst(t.x,1,e,[xi.dust,xi.white,xi.gold],14,5),this.hooks.sfx("pop")}rideBump(t,e){this.mark=null,this.invuln=1.5,this.slow=.7,this.shake=.4,this.capy.a.stumbleT=0,e?this.lane=this.laneFrom:this.smash(t),this.coinStreak=0,this.hooks.sfx("bonk"),this.ride.wet?this.fx.splash(this.x,-.2,-this.dist,18,1.3):this.fx.sparkle(this.x,.6,-this.dist,14,xi.gold,5)}sideBump(t){if(this.mark=null,this.bumpCd>0){this.lane=this.laneFrom;return}this.bumpCd=.3,this.lane=this.laneFrom,this.stats.bumps++,this.shake=.25,this.hooks.sfx("bonk"),this.fx.sparkle((this.x+t.x)/2,this.y+.7,-this.dist,8,xi.white,3),!(this.invuln>0)&&this.stumble()}stumble(){if(this.danger>0){if(this.lives>1){this.loseLife();return}this.die("caught");return}this.danger=5,this.slow=.6,this.capy.a.stumbleT=0,this.goose.honk=0,this.hooks.sfx("honk")}loseLife(){this.lives--,this.invuln=2,this.danger=0,this.capy.a.stumbleT=0,this.shake=.35,this.hooks.sfx("bonk"),this.hooks.sfx("heart")}frontHit(t){if(this.mark=null,this.shield){this.shield=!1,this.pw.shield=0,this.invuln=1.2,t.kind==="jet"?this.invuln=1.6:this.smash(t),this.shake=.3,this.hooks.sfx("pop");return}if(this.lives>1){t.kind!=="jet"&&!t.gus&&this.smash(t),t.gus&&this.fx.feathers(this.x,1.3,-this.dist,14),this.loseLife();return}this.die(t.gus?"gus":t.kind==="jet"?"steam":"crash",t)}die(t,e){this.state="dead",this.deadT=0,this.cause=t,this.shake=.5,this.speed=0,this.stop=.07,this.slowT=0,this.capy.a.mode="dead",this.capy.a.deadT=0,this.capy.root.visible=!0,this.deadY=this.y,this.deadGround=t==="fall"?-2.15:Math.max(0,this.course.groundAt(this.x,this.dist-1.2)),this.hitO=e||null,this.hooks.hint(null),this.hooks.sfx("crash"),this.hooks.music(!1),this.fx.burst(this.x,this.y+.8,-this.dist,[xi.white,xi.gold],16,5),t==="gus"&&this.fx.feathers(this.x,1.3,-this.dist,18),this.goose.honk=-.5,this.offer=!this.used&&this.run>40}revive(){if(this.state!=="dead"&&this.state!=="offer")return;this.used=!0;let t=this.cause==="fall"?this.pit:null;this.course.clearAround(this.dist-12,this.dist+Math.max(26,this.speedAt(this.dist)*1.7)),t&&(t.dead=!0,this.course.gapsL=this.course.gapsL.filter(i=>i!==t)),this.state="run",this.y=0,this.vy=0,this.grounded=!0,this.speed=this.speedAt(this.dist)*.45,this.slow=0,this.invuln=2.6,this.danger=0,this.lane=Tt(Math.round(this.x/eo)+1,0,2),this.gooseZ=5,this.pit=null,this.lives=Math.max(1,this.lives);let e=this.capy.a;e.mode="run",e.stumbleT=9,this.capy.happy(),this.fx.poof(this.x,.3,-this.dist,14),this.fx.burst(this.x,1,-this.dist,this.fx.confettiCols(),30,6),this.hooks.sfx("power"),this.hooks.music(!0),this.turn=0}result(t){let e=this.gh;return{score:Math.floor(this.score),coins:this.coinsRun,dist:Math.floor(this.run),stats:{...this.stats,dist:Math.floor(this.run)},mode:this.mode.id,cause:t,babies:this.found,seed:this.seed,start:this.start,daily:this.daily,race:e?{name:e.name,nice:e.nice,dist:Math.floor(e.dist),won:this.run>=e.dist}:null,worlds:[...new Set(Array.from({length:Math.floor((this.run+6)/(18*ne))+1},(i,s)=>(s+this.start)%4))],pack:()=>Ay(this.rec)}}finish(){this.state!=="dead"&&this.state!=="offer"||(this.state="over",this.overT=0,this.dance=!1,this.hooks.over(this.result(this.cause)))}stepDead(t){this.deadT+=t,this.x=Ne(this.x,ze(this.lane),6,t),this.gooseZ=Ne(this.gooseZ,1.5,3,t),this.goose.honk>.9&&this.deadT<3&&(this.goose.honk=0,this.hooks.sfx("honk")),this.state==="dead"&&(this.offer&&this.deadT>1.15?(this.state="offer",this.hooks.offer()):!this.offer&&this.deadT>1.9&&this.finish()),this.state==="over"&&(this.overT+=t,this.dance&&this.overT>.9&&this.capy.a.mode==="dead"&&(this.capy.a.mode="dance",this.capy.a.dance=Math.floor(Math.random()*4),this.capy.mood="happy"))}blocks(t,e){return t.kind==="gap"||t.lane===e&&!(t.kind==="jet"&&!t.hot)}nextOb(t,e=-.6){let i=null;for(let s of this.course.obs){if(s.dead||!this.blocks(s,t))continue;let r=s.d0-this.dist;s.d1-this.dist<e||(!i||r<i.rel)&&(i={rel:r,o:s})}return i}botHint(){let t=this.course.obs.find(e=>e.hint&&!e.hintDone);t&&(t.hint==="side"?this.move(this.lane===0?1:-1):t.hint==="jump"?this.jump():this.slide())}bot(){if(this.pw.fly>0||this.float)return;let t=this.speed,e=this.course,i=this.y>1&&this.grounded,s=h=>h&&(h.o.kind==="full"||h.o.kind==="rock"||h.o.kind==="jet"||h.o.kind==="plat"&&!h.o.ramp&&this.y<1||h.o.kind==="roll"&&h.o.full),r=h=>h?h.o.roll?h.rel/1.55:h.rel:999,a=this.nextOb(this.lane);if(Math.abs(this.x-ze(this.lane))>.3||i)return;let o=t*.95+5;if(s(a)&&r(a)<o){let h=-1,u=r(a);for(let f of[this.lane-1,this.lane+1]){if(f<0||f>2||e.obs.some(x=>!x.dead&&x.kind!=="gap"&&x.lane===f&&!(x.kind==="jet"&&!x.on)&&x.d0<this.dist+2.2+t*.12&&x.d1>this.dist-1.2&&(x.kind!=="plat"||this.y<e.platH(x,Tt(this.dist,x.d0,x.d1))-.5)))continue;let d=this.nextOb(f,1.5),m=s(d)?r(d):999;m>u&&(u=m,h=f)}if(h>=0){this.move(h-this.lane);return}}if(!a||!this.grounded)return;let l=a.o.kind,c=l==="gus"?a.rel/1.5:r(a);(l==="low"||l==="rlow"||l==="roll"&&!a.o.full)&&c<t*.27+.5&&c>-.2?this.jump():l==="gap"&&c<t*.13+.3&&c>-.2?this.jump():(l==="high"||l==="rhigh"||l==="swing"||l==="gus")&&c<t*.26+.7&&this.slideT<.2&&this.slide()}update(t){if(this.paused)return;let e=Math.min(t,.05);this.slowT-=e;let i=this.slowT>0&&this.state==="run"?.38:1;this.timeK=Ne(this.timeK,i,i<this.timeK?26:6,e);let s=e;this.stop>0&&(this.stop-=e,e*=.04),e*=this.timeK,this.t+=e,Vt.uTime.value=this.t;let r=this.world;if(this.state==="home"&&this.village.update(e),this.state==="run"){let h=e>.02?2:1;for(let u=0;u<h;u++)this.state==="run"&&this.stepRun(e/h)}else this.state!=="home"&&this.stepDead(e);let a=this.state==="run",o=this.dist,l=this.course;a||l.update(o),r.update(o,e),r.path.fill(o,this.state==="home"),Rt.sky.turn(r.path.heading),r.setGaps(l.gaps(o),o),Vt.uPl.value.set(this.x,0,this.state==="home"?50:0,this.y<1?1:0),this.fx.carry=a?this.speed:0,this.crowds.begin();let c=this.pw.x2>0?2:1;this.coins.update(e,this.t,o,a?this.x:99,a?this.y:99,a&&this.pw.magnet>0,h=>{this.coinsRun++,this.stats.coins++,this.score+=10*c,this.coinStreak=this.coinT<.45?Math.min(this.coinStreak+1,14):0,this.coinT=0,this.hooks.sfx("coin",this.coinStreak),this.fx.sparkle(h.x,h.y,-h.d,5,xi.gold,2.5)},this.gusD||-1e9),this.pickups.update(e,this.t,o,a?this.x:99,a?this.y:99,h=>h.id==="baby"?this.rescue(h):this.power(h.id)),this.state!=="home"&&l.draw(this.crowds,o,this.t,this.fx),this.pose(e,s),this.crowds.end(),r.lamps(o,this.state==="home"&&this.view!=="village"?[[-1.9,2.3,3,16771276,9,1.15]]:this.pw.x2>0?[[this.x,this.y+1.2,.2,16760896,5,.5]]:null),this.life.update(e,this.t,r,o),this.fx.ambient(e,r,o),a&&this.fx.speedLines(Tt((this.speed-17)/14,0,1)+(this.pw.spring>0&&!this.grounded?.4:0),this.x*.5,this.y*.5,o),this.fx.update(e),this.updateCamera(s),a&&this.hooks.hud(this)}pose(t,e){let i=this.capy,s=i.a,r=this.state,a=r==="run",o=this.dist,l=this.world,c=r==="dead"||r==="offer"||r==="over",h=this.crowds,u=this.x,f=this.y,d=0,m=this.turn,x=a?Tt(-this.vx*.012,-.2,.2):0,p=0,g=-o;if(r==="home"&&(u=f=0,this.spin+=this.spinV*e,this.spinV*=Math.exp(-3*e),this.view!=="shop"&&!this.dragging&&(this.spin=Ne(this.spin,0,3,e)),m=At+this.spin,this.turn=At),c)if(this.cause==="fall"){let S=Tt(this.deadT/.55,0,1);f=lt(this.deadY,this.deadGround,S*S),m=At*Wu(S),d=this.pit?Tt(o-(this.pit.d0+1.7),-1.2,1.2)*S:0}else{let S=Wu(Tt(this.deadT/.5,0,1));d=1.25*S,f=lt(this.deadY,this.deadGround,S)+Math.sin(S*At)*.75,m=At*S}let _=this.ride;if(this.rideK=Ne(this.rideK,_&&_.on?1:0,12,t),_){let S=oo[_.k],C=_.wet,A=C?Math.sin(this.t*3.1)*.035:0;if(_.on){let L=Tt(-this.vx*.03,-.42,.42),k=_.off?0:this.y;if(_.k==="zip")h.add(S.n,ws(this.x,0,g,0,0,L*.3),0),f=this.y*.38;else{let I=Tt(-this.vy*.018,-.28,.28)*(this.grounded?0:1)+(C?Math.sin(this.t*2.3)*.03:0);h.add(S.n,ws(this.x,S.y+k+A,g,I,Tt(-this.vx*.02,-.3,.3),C?L:L*.35),0),f=this.y+A+S.seat*this.rideK,x=C?L*.9:L*.4,p=I}}for(let L=0;L<3;L++)if(!_.on||Math.abs(ze(L)-this.x)>1.1){let k=_.board;k-o>-9&&(!_.on||this.dist-_.board>.5||L!==this.lane)&&h.add(S.n,ws(ze(L),S.y+(C?Math.sin(this.t*2+L*2)*.03:0),-k,0,0,C?Math.sin(this.t*1.5+L)*.04:0),0)}}else if(a)for(let S of[0,30,62]){let C=l.info(o+S),A=C.o;if(!A.ride||!(A.ride[1]>0)||C.z>A.ride[1]+S)continue;let L=oo[A.ride[0]],k=A.ride[0]==="log"||A.ride[0]==="boat",I=C.i*ne+A.ride[1]+Math.max(2.6,this.speed*.25);for(let O=0;O<3;O++)h.add(L.n,ws(ze(O),L.y+(k?Math.sin(this.t*2+O*2)*.03:0),-I,0,0,k?Math.sin(this.t*1.5+O)*.04:0),0);break}let b=this.leave;if(b&&b.was){b.t+=t;let S=oo[b.k];b.d-o>-10?h.add(S.n,ws(b.x,S.y+(b.k==="log"||b.k==="boat"?Math.sin(this.t*2.2)*.04:0),-b.d,0,0,0),0):this.leave=null}i.root.position.set(u,f,d),i.root.rotation.set(p,m-Tt(this.vx*.017,-.3,.3)*(a&&!_?1:0),x),s.grounded=this.grounded,s.sliding=this.slideT>0,s.vy=this.vy,s.speed=a?this.speed:0,s.lane=Ne(s.lane,Tt(this.vx/16,-1,1),16,t),s.pw=a?{magnet:this.pw.magnet>0,x2:this.pw.x2>0,spring:this.pw.spring>0}:{},s.near=Ne(s.near,a&&this.danger>0&&this.gooseZ<3.4?1:0,6,t),r==="home"?s.mode=this.homeMode||"idle":a?s.mode=this.pw.fly>0?"fly":_&&_.on?_.k==="zip"?"hang":"ride":"run":s.mode!=="dance"&&(s.mode="dead"),s.ride=_?oo[_.k].pose:null,i.bubble.visible=this.shield&&a,i.root.visible=!(a&&this.invuln>0&&!this.float&&Math.floor(this.t*14)%2===0),this.lowK=Ne(this.lowK,l.low(o+4)?1:0,4,t),i.balloons&&(i.balloons.position.y=.98);let y=a?_?-.05:Math.max(this.course.groundAt(this.x,o),-2.2):r==="home"?0:this.deadGround||0;i.blob.visible=!(_&&_.k==="zip"),i.update(this.frozen?t*.25:t,y),this.lowK>.01&&i.balloons&&i.balloons.scale.multiplyScalar(1-.5*this.lowK);for(let S of this.pals)S.root.visible&&(S.a.grounded=this.grounded,S.a.lane=s.lane,S.update(t,0),c&&this.deadT>.2&&(S.a.mode="idle"));let M=this.pickups.list.find(S=>S.id==="baby"),w=this.lost;if(M&&M.d-o<70){if(w.root.visible=!0,w.nm!==M.d){w.nm=M.d;let A=this.names?this.names(this.found.length):{skin:"honey",hat:"none"};w.setSkin(A.skin),w.setHat(A.hat)}let S=M.d-o,C=this.world.info(M.d).ride?.15:0;w.a.mode="idle",w.a.happyT=S<30?this.t*1.1%1.1:9,w.root.position.set(M.x,C+M.y-.4,-S),w.root.rotation.y=At+.3*Math.sin(this.t*2),w.update(t,0),this.fx.sprite(M.x,C+1.75+.08*Math.sin(this.t*6),-M.d,.3,15,16765503,1,0),this.fx.sprite(M.x,C+.5,-M.d,1.15,14,16769674,.55,1)}else w.root.visible=!1;this.poseGus(t,a,c);let v=this.gh;if(v){let S=this.runT/Kp,C=v.a.length/4,A=Math.min(Math.floor(S),C-1),L=Math.min(A+1,C-1),k=Math.min(1,S-A),I=V=>lt(v.a[A*4+V],v.a[L*4+V],k),O=I(0),G=v.a[A*4+3],q=v.c;v.rel=O-o,v.end=S>=C-1;let H=v.rel>-7&&v.rel<85&&!(v.end&&v.rel<0);if(q.root.visible=H,H){let V=Math.max(0,1-Math.abs(v.rel)/2)*.62*(this.x>.5?-1:1),U=I(1)+V;q.root.position.set(U,I(2)+(G&8?.1:0),-v.rel),q.root.rotation.set(0,0,0),q.a.lane=Tt((U-v.x)/Math.max(t,.001)/16,-1,1),v.x=U,q.a.grounded=!(G&1),q.a.sliding=!!(G&2),q.a.mode=v.end?"sit":G&4?"fly":G&8?"ride":"run",q.a.speed=this.speed,q.a.vy=0,q.update(t,0),this.hooks.tag(v.name,U,I(2)+1.75,-v.rel,v.rel)}else this.hooks.tag(null);a&&!this.passed&&v.dist>0&&this.run>v.dist&&(this.passed=!0,this.hooks.toast(`You beat ${v.nice}!`,"win"),this.hooks.sfx("win"),this.fx.burst(this.x,this.y+1.6,-o,this.fx.confettiCols(),50,7))}}poseGus(t,e,i){let s=this.goose,r=this.dist,a=this.course;if(this.state!=="home"){if(s.root.visible=this.gooseZ<8.6&&!this.ride,s.near=this.danger>0,e){s.mode=this.y>1&&this.gooseZ<4?"fly":"run";let u=this.x+(this.x>.6?-1.25:1.25)*(.75+.25*Math.sin(this.t*1.7));s.root.position.set(Ne(s.root.position.x,u,5,t),Math.max(0,a.groundAt(s.root.position.x,r-this.gooseZ)),this.gooseZ),s.root.rotation.y=Ne(s.root.rotation.y,(this.x-s.root.position.x)*-.12,5,t)}else{let u=this.cause==="fall";s.mode=this.deadT>.9?"stand":"run",s.root.position.set(Ne(s.root.position.x,this.x+(u?.6:1.35),4,t),u?0:this.deadGround||0,Ne(s.root.position.z,u&&this.pit?r-this.pit.d0+.7:1.7,4,t)),s.root.rotation.y=Ne(s.root.rotation.y,u?.1:.9,4,t)}s.update(t,this.speed/20)}else s.root.visible=!1;let o=this.gus,l=e&&a.obs.find(u=>u.gus&&!u.dead),c=a.thief,h=!1;if(this.gusD=-1e9,l){let u=l.pos-r;if(u<34&&u>-6){h=!0;let f=u>0?.62+4.6*ot(8,26,u):.62+-u*.5;o.mode="fly",o.root.position.set(l.x,f,-u),o.root.rotation.set(u>0?.32*ot(6,16,u):-.3,At,.15*Math.sin(this.t*5)),l.said||(l.said=!0,o.honk=0,this.hooks.sfx("honk"),this.hooks.toast("Gus attack! Slide!","gus")),Math.random()<t*9&&this.fx.feathers(l.x,f+.6,-l.pos,1),u>5&&this.fx.sprite(l.x,.06,-l.d,.8+.1*Math.sin(this.t*14),5,16732224,.75,1)}}else if(c&&e&&r>c.d0-30&&this.pw.fly<=0){let f=Tt(r+12.5,c.d0,c.d1+60),d=f-r,m=ot(c.d1-2,c.d1+14,f);if(d<60&&m<1){h=!0,this.gusD=Math.min(f-.5,c.d1);let x=a.lineX(f),p=0;for(let g of a.obs){if(g.dead||Math.abs(g.x-x)>1.1||g.kind==="gap")continue;let _=Math.abs((g.d0+g.d1)/2-f);g.kind==="low"&&_<3.2&&(p=Math.max(p,1.25*(1-(_/3.2)**2))),(g.kind==="full"||g.kind==="high")&&_<5&&(p=Math.max(p,(g.kind==="full"?2.6:3.5)*(1-(_/5)**2)))}o.mode=p>.3||m>0?"fly":"run",o.root.position.set(Ne(o.root.position.x,x,9,t),p+6*m*m,-d),o.root.rotation.set(0,0,0),c.said||(c.said=!0,o.honk=0,this.hooks.sfx("honk"),this.hooks.toast("Gus has your oranges!","gus")),Math.random()<t*3&&this.fx.feathers(x,p+.7,-f,1),o.honk>2.6&&(o.honk=0,this.hooks.sfx("honk",.5)),tm.compose(nm.set(o.root.position.x,p+6*m*m+.98,-f+.15),em.setFromEuler(im.set(0,this.t*0,.1*Math.sin(this.t*16))),sm.set(1,1,1));for(let[g,_,b]of[[0,0,0],[.2,-.05,.12],[-.2,-.04,.1],[0,.18,.08],[.02,-.05,.28]])this.crowds.add("orange",ws(o.root.position.x+g,p+6*m*m+.98+_+.03*Math.sin(this.t*17+g*9),-f+.05+b,0,g*9,0,.62),1)}}o.root.visible=h,h&&o.update(t,this.speed/20)}updateCamera(t){let e=this.cam,i=this.camT,s=this.portrait,r=this.t,a=this.world,o=5;if(i.roll=0,this.dzoom=Ne(this.dzoom,0,3.2,t),this.state==="run"){let f=lt(this.y,Math.min(this.y,.6),this.lowK),d=f*.52,m=this.ride&&this.ride.k==="zip"?.7:0;a.path.bend(this.x*.66,1+d*.85-m*.5,7.2,i.look),i.pos.set(this.x*.6,(s?lt(4,3.2,this.lowK):3.25)+d+m,s?6.4:5.5),i.fov=(s?74:60)+Tt((this.speed-12)*.4,0,7)-this.dzoom*7,i.roll=this.calm?0:-a.path.k*7.5*Tt(this.speed/18,.5,1.5)-this.vx*.0028,o=this.runT<1.4?3.2:8}else if(this.state!=="home"){let f=this.deadGround||0;this.cause==="fall"?(i.pos.set(this.x+.2,2.9,4.6),i.look.set(this.x+(s?.2:1.1),-1.2,0),i.fov=s?62:50):s?(i.pos.set(this.x+.9,f+2,5.6),i.look.set(this.x+.35,f-.75,1),i.fov=62):(i.pos.set(this.x-.2,f+1.9,4.9),i.look.set(this.x+1.75,f+.55,1),i.fov=46),o=3}else if(this.view==="shop")s?(i.pos.set(1.5,1.25,4.6),i.look.set(0,-.45,0),i.fov=58):(i.pos.set(.2,1.25,4.2),i.look.set(1.45,.5,0),i.fov=44),o=4;else if(this.view==="village"){this.orbit+=this.orbitV*t,this.orbitV*=Math.exp(-3*t),this.orbit=Tt(this.orbit,-1,.34);let f=this.orbit+.22*Math.sin(r*.16),d=s?12:8.4,m=s?-4.4:-3.8;i.pos.set(m+Math.sin(f)*d,s?6.6:3.7,-13.6+Math.cos(f)*d),i.look.set(m,s?-2:-.5,-13.6),i.fov=s?58:47,o=4}else{if(s){let[f,d]=this.box,m=1.82/Math.max(.12,(d-f)*.94),x=.84+((f+d)/2-.5)*m;i.fov=46,i.look.set(0,x,0),i.pos.set(0,x+.28*m/1.7,0).add(this.v3.set(.3+Math.sin(r*.3)*.045,0,1).setLength(m/(2*.4245)))}else i.pos.set(1.3+Math.sin(r*.3)*.25,1.4,4.4),i.look.set(1.15,.55,0),i.fov=44;o=3}let l=1-Math.exp(-o*t);e.pos.lerp(i.pos,l),e.look.lerp(i.look,l),e.fov+=(i.fov-e.fov)*l,e.roll+=(i.roll-e.roll)*(1-Math.exp(-4*t));let c=Rt.camera;this.shake=Math.max(0,this.shake-t*1.6);let h=this.shake*this.shake*(this.calm?.35:1.4),u=this.ride&&this.ride.on&&this.ride.k==="cart"?.018:0;c.position.set(e.pos.x+(Math.random()-.5)*h,e.pos.y+(Math.random()-.5)*(h+u),e.pos.z),c.lookAt(e.look),c.rotateZ(e.roll),Math.abs(c.fov-e.fov)>.01&&(c.fov=e.fov,c.updateProjectionMatrix())}everyCapy(){return[this.capy,this.lost,...this.pals,...this.life.capys.map(t=>t.c),...this.life.babies.map(t=>t.c),...this.village.list.map(t=>t.c),this.ghostC].filter(Boolean)}snapCamera(){this.updateCamera(10),this.cam.roll=0}celebrate(){let t=this.capy.root.position;this.fx.burst(t.x,t.y+1.7,t.z-this.dist,this.fx.confettiCols(),46,7)}render(){Qu(this.dist,this.world.path.heading,0),op()}screen(t,e,i,s){return this.world.path.bend(t,e,-i,s),s.project(Rt.camera),s}};var he=n=>440*Math.pow(2,(n-69)/12);var Qi=Math.random,Oe=(n,t)=>n+(t-n)*Qi(),rm=n=>n[Math.floor(Qi()*n.length)],Cy=(n,t,e)=>Math.max(t,Math.min(e,n)),am={jungle:{bpm:126,lead:"marimba",vol:.12,len:.32,ch:[[48,60,64,67],[48,60,64,67],[45,57,60,64],[45,57,60,64],[41,57,60,65],[41,57,60,65],[43,59,62,67],[43,59,62,67]],bass:[1,0,0,1,0,0,2,0,1,0,0,1,0,0,2,0],stab:[0,0,1,0,0,0,0,0,0,0,1,0,0,1,0,0],A:[[76,null,79,null,76,null,72,null,74,null,76,null,79,null,null,null],[81,null,79,null,76,null,79,null,null,null,76,null,74,null,72,null],[76,null,81,null,76,null,72,null,74,null,76,null,81,null,null,null],[84,null,81,null,79,null,76,null,null,null,74,null,76,null,null,null],[77,null,81,null,77,null,72,null,74,null,77,null,81,null,null,null],[84,null,81,null,77,null,81,null,null,null,79,null,77,null,null,null],[79,null,83,null,79,null,74,null,76,null,79,null,83,null,null,null],[86,null,83,null,79,null,74,null,79,null,null,null,79,79,null,null]],B:[[null,null,72,76,79,null,76,null,72,null,null,null,79,null,76,null],[null,null,72,76,79,null,84,null,null,null,79,null,null,null,null,null],[null,null,69,72,76,null,72,null,69,null,null,null,76,null,72,null],[null,null,69,72,76,null,81,null,null,null,76,null,null,null,null,null],[null,null,65,69,72,null,69,null,65,null,null,null,72,null,69,null],[null,null,65,69,72,null,77,null,null,null,72,null,null,null,null,null],[null,null,67,71,74,null,71,null,67,null,null,null,74,null,71,null],[null,null,67,71,74,null,79,null,83,null,79,null,74,null,71,null]]},temple:{bpm:118,lead:"oud",vol:.13,len:.3,echo:.22,ch:[[50,62,66,69],[50,62,66,69],[43,58,62,67],[50,62,66,69],[50,62,66,69],[43,58,62,67],[51,58,63,67],[50,62,66,69]],bass:[1,0,0,0,0,0,1,0,1,0,0,2,0,0,1,0],stab:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],A:[[74,null,75,74,72,null,70,null,69,null,70,null,72,null,70,69],[67,null,69,null,70,null,69,67,66,null,null,null,62,null,66,null],[69,null,70,69,67,null,66,null,67,null,69,null,70,null,69,null],[66,null,67,66,63,null,66,null,62,null,null,null,null,null,69,72],[74,null,null,75,74,null,72,null,74,null,75,null,78,null,75,null],[74,null,72,null,70,null,72,70,69,null,null,null,69,null,70,72],[70,null,69,null,67,null,69,67,66,null,67,null,69,null,67,66],[63,null,66,null,67,66,63,null,62,null,null,null,62,null,null,null]],B:[[62,null,null,66,null,null,69,null,null,null,70,69,null,null,66,null],[62,null,null,66,null,null,69,null,74,null,null,null,null,null,null,null],[67,null,null,70,null,null,74,null,null,null,75,74,null,null,70,null],[69,null,null,66,null,null,62,null,null,null,null,null,62,63,66,67],[69,null,null,null,70,null,69,null,67,null,null,null,69,null,67,null],[66,null,null,null,67,null,66,null,63,null,null,null,66,null,63,null],[62,63,66,67,69,null,70,null,72,null,70,null,69,null,67,null],[66,null,63,null,62,null,null,null,null,null,null,null,null,null,null,null]]},village:{bpm:114,lead:"koto",vol:.125,len:.55,echo:.1,ch:[[43,59,62,67],[40,59,64,67],[48,60,64,67],[50,57,62,69],[43,59,62,67],[40,59,64,67],[48,60,64,67],[43,59,62,67]],bass:[1,0,0,0,0,0,2,0,1,0,0,0,2,0,0,0],stab:[0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0],A:[[74,null,76,null,79,null,76,null,74,null,71,null,74,null,null,null],[71,null,69,null,67,null,69,71,74,null,null,null,71,null,69,null],[67,null,69,null,71,null,74,null,76,null,74,null,71,null,69,null],[71,null,null,69,67,null,64,null,62,null,null,null,64,null,67,null],[74,null,76,null,79,null,81,null,79,null,76,null,74,null,76,null],[79,null,null,null,76,74,71,null,74,null,null,null,76,null,79,null],[76,null,74,null,71,null,69,null,71,null,74,null,71,69,67,null],[69,null,null,71,69,null,67,null,67,null,null,null,null,null,null,null]],B:[[67,71,74,79,null,null,76,null,null,null,74,null,null,null,null,null],[64,67,71,76,null,null,74,null,null,null,71,null,null,null,null,null],[60,64,67,72,null,null,74,null,76,null,null,null,79,null,null,null],[62,69,74,76,74,null,null,null,71,null,69,null,null,null,null,null],[67,71,74,79,null,null,81,null,79,null,76,null,null,null,null,null],[64,67,71,76,null,null,79,null,76,null,74,null,null,null,null,null],[60,64,67,72,76,null,74,null,71,null,69,null,71,null,69,null],[67,null,71,null,74,null,null,null,79,null,null,null,null,null,null,null]]},bamboo:{bpm:106,lead:"box",vol:.085,len:.95,echo:.3,pad:1,ch:[[45,57,60,64],[41,57,60,65],[48,55,60,64],[43,55,59,62],[45,57,60,64],[41,57,60,65],[43,55,59,62],[45,57,60,64]],bass:[1,0,0,0,0,0,0,0,2,0,0,1,0,0,0,0],stab:[0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0],A:[[81,null,null,79,76,null,null,null,74,null,76,null,null,null,72,null],[74,null,null,null,69,null,null,null,null,null,72,null,74,null,76,null],[79,null,null,76,74,null,null,null,72,null,74,null,null,null,69,null],[67,null,null,null,69,null,null,null,null,null,null,null,69,null,72,null],[74,null,76,null,79,null,null,null,81,null,79,null,76,null,null,null],[74,null,null,76,72,null,null,null,69,null,null,null,72,null,74,null],[76,null,null,null,74,null,72,null,74,null,null,null,72,null,69,null],[67,null,69,null,null,null,null,null,69,null,null,null,null,null,null,null]],B:[[69,null,72,null,76,null,81,null,76,null,72,null,null,null,null,null],[69,null,72,null,77,null,81,null,77,null,72,null,null,null,null,null],[67,null,72,null,76,null,79,null,76,null,72,null,null,null,null,null],[67,null,71,null,74,null,79,null,74,null,71,null,null,null,null,null],[69,null,72,null,76,null,84,null,null,null,81,null,79,null,76,null],[77,null,null,null,76,null,72,null,69,null,null,null,72,null,null,null],[74,null,null,null,71,null,67,null,71,null,74,null,79,null,null,null],[76,null,72,null,69,null,null,null,null,null,null,null,null,null,null,null]]}},Ly=[[48,60,64,67],[45,57,60,64],[41,57,60,65],[43,59,62,67]],om=2.05,ch=class{constructor(){this.ctx=null,this.musicOn=!0,this.sfxOn=!0,this.song=null,this.step=0,this.nextT=0,this.timer=null,this.wantSong=null,this.world="jungle",this.k=0,this.danger=0,this.place=null,this.evT=0,this.sideT=1}init(){if(this.ctx)return;let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.out=e.createDynamicsCompressor(),Object.entries({threshold:-9,knee:8,ratio:14,attack:.002,release:.12}).forEach(([f,d])=>{this.out[f].value=d});{let f=e.createWaveShaper(),d=new Float32Array(1025);for(let x=0;x<1025;x++){let p=(x/512-1)*1.6;d[x]=Math.tanh(p*.92)*1.12}f.curve=d;let m=e.createGain();m.gain.value=1/1.6,this.out.connect(m),m.connect(f),f.connect(e.destination)}let i=(f,d=this.out)=>{let m=e.createGain();return m.gain.value=f,m.connect(d),m};this.sfxBus=i(2),this.musBus=i(om),this.ambBus=i(1),this.echoIn=i(1,this.musBus),this.echoIn.disconnect();let s=e.createDelay(1),r=e.createGain(),a=e.createBiquadFilter();s.delayTime.value=.36,r.gain.value=.34,a.type="lowpass",a.frequency.value=2600,this.echoIn.connect(s),s.connect(a),a.connect(r),r.connect(s),a.connect(this.musBus),this.dl=s;let o=e.createBuffer(1,e.sampleRate*2,e.sampleRate),l=o.getChannelData(0);for(let f=0;f<l.length;f++)l[f]=Qi()*2-1;this.noiseBuf=o,this.beds={};for(let[f,d,m,x]of[["water","bandpass",620,.45],["fall","lowpass",1500,.3],["wind","bandpass",330,.7],["hiss","highpass",3200,.4],["rumble","lowpass",150,.6]]){let p=e.createBufferSource(),g=e.createBiquadFilter(),_=e.createGain();p.buffer=o,p.loop=!0,g.type=d,g.frequency.value=m,g.Q.value=x,_.gain.value=0,p.connect(g),g.connect(_),_.connect(this.ambBus),p.start(0,Qi()),this.beds[f]=_.gain}let c=e.createOscillator(),h=e.createBiquadFilter(),u=e.createGain();c.type="sawtooth",c.frequency.value=210,h.type="bandpass",h.frequency.value=900,h.Q.value=2.5,u.gain.value=0,c.connect(h),h.connect(u),u.connect(this.ambBus),c.start(),this.beds.zip=u.gain,this.zipF=c.frequency,this.timer||(this.timer=setInterval(()=>this.tick(),45))}unlock(){this.init(),this.ctx&&this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{}),this.wantSong&&!this.song&&this.music(this.wantSong)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{})}resume(){this.ctx&&this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}tone(t,e,i,s,r="sine",a=.2,o=0,l=.005){let c=this.ctx,h=c.createOscillator(),u=c.createGain();return h.type=r,h.frequency.setValueAtTime(e,i),o&&h.frequency.exponentialRampToValueAtTime(Math.max(20,o),i+s),u.gain.setValueAtTime(1e-4,i),u.gain.exponentialRampToValueAtTime(a,i+l),u.gain.exponentialRampToValueAtTime(1e-4,i+s),h.connect(u),u.connect(t),h.start(i),h.stop(i+s+.02),u}noise(t,e,i,s=.2,r="lowpass",a=800,o=0,l=.8,c=.006){let h=this.ctx,u=h.createBufferSource(),f=h.createBiquadFilter(),d=h.createGain();return u.buffer=this.noiseBuf,u.loop=!0,f.type=r,f.frequency.setValueAtTime(a,e),f.Q.value=l,o&&f.frequency.exponentialRampToValueAtTime(o,e+i),d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(s,e+c),d.gain.exponentialRampToValueAtTime(1e-4,e+i),u.connect(f),f.connect(d),d.connect(t),u.start(e,Qi()*1.5),u.stop(e+i+.02),d}sfx(t,e=0){if(!this.sfxOn||!this.ctx||this.ctx.state!=="running")return;let i=this.ctx.currentTime+.005,s=this.sfxBus,r=(o,l,c,h,u,f,d)=>this.tone(s,o,i+l,c,h,u,f,d),a=(o,l,c,h,u,f,d,m)=>this.noise(s,i+o,l,c,h,u,f,d,m);switch(t){case"coin":{let o=988*Math.pow(2,Math.min(e,14)/12);r(o,0,.07,"triangle",.16),r(o*1.5,.045,.13,"triangle",.15);break}case"jump":r(300,0,.2,"sine",.2,760),a(0,.1,.04,"highpass",2500);break;case"superjump":r(280,0,.34,"sine",.22,1250),r(560,.05,.3,"triangle",.1,1900);break;case"land":r(120,0,.1,"sine",.22,60),a(0,.07,.08,"lowpass",500);break;case"slide":a(0,.42,.14,"bandpass",2400,600,1.2);break;case"swoosh":a(0,.1,.07,"bandpass",1500,3200,.9);break;case"splash":a(0,.34,.22,"bandpass",1500,500,.6),a(.03,.2,.08,"highpass",3e3),r(260,0,.12,"sine",.1,90);break;case"bonk":r(200,0,.2,"triangle",.4,80),a(0,.06,.2,"lowpass",1200);break;case"crash":r(220,0,.25,"triangle",.45,70),a(0,.12,.3,"lowpass",1600),r(620,.16,.6,"triangle",.16,150),r(590,.2,.6,"sine",.1,130);break;case"honk":for(let o of[0,.21]){let l=this.ctx,c=l.createOscillator(),h=l.createGain(),u=l.createBiquadFilter(),f=e||1;c.type="sawtooth",c.frequency.setValueAtTime(430,i+o),c.frequency.exponentialRampToValueAtTime(330,i+o+.15),u.type="bandpass",u.frequency.value=1150,u.Q.value=2.2,h.gain.setValueAtTime(1e-4,i+o),h.gain.exponentialRampToValueAtTime(.3*f,i+o+.015),h.gain.exponentialRampToValueAtTime(1e-4,i+o+.17),c.connect(u),u.connect(h),h.connect(s),c.start(i+o),c.stop(i+o+.2)}break;case"close":a(0,.34,.16,"bandpass",700,3600,.8,.12),r(he(84),.1,.16,"triangle",.13),r(he(91),.18,.28,"triangle",.13);break;case"baby":[[1250,1700,0],[1500,2100,.13],[1350,2300,.27]].forEach(([o,l,c])=>r(o,c,.11,"triangle",.16,l)),[76,79,84,88].forEach((o,l)=>r(he(o),.42+l*.07,.26,"triangle",.15));break;case"power":[72,76,79,84].forEach((o,l)=>r(he(o),l*.06,.22,"triangle",.2)),r(he(96),.24,.3,"sine",.08);break;case"powerdown":r(he(72),0,.12,"triangle",.12),r(he(67),.1,.18,"triangle",.12);break;case"pop":a(0,.12,.3,"highpass",1200),r(900,0,.16,"sine",.25,260);break;case"heart":r(he(76),0,.14,"square",.08),r(he(69),.12,.24,"square",.08);break;case"world":a(0,.9,.05,"highpass",5e3,9e3,.5,.5),r(he(79),0,.5,"sine",.14),r(he(84),.12,.6,"sine",.13),r(he(91),.24,.8,"sine",.09);break;case"go":r(he(72),0,.1,"triangle",.16),r(he(79),.09,.22,"triangle",.18);break;case"click":r(720,0,.05,"triangle",.14,520);break;case"back":r(520,0,.06,"triangle",.12,380);break;case"buy":r(he(88),0,.12,"triangle",.18),r(he(93),.08,.3,"triangle",.18),r(he(100),.16,.4,"sine",.1);break;case"nope":r(200,0,.12,"square",.07),r(170,.1,.16,"square",.07);break;case"goal":[72,76,79,84,88].forEach((o,l)=>r(he(o),l*.08,.3,"triangle",.17));break;case"win":[67,72,76,79,76,79,84].forEach((o,l)=>r(he(o),l*.085,.3,"triangle",.18));break;case"best":[72,76,79,84,79,84,91].forEach((o,l)=>r(he(o),l*.1,.34,"triangle",.18)),[60,64,67].forEach(o=>r(he(o),.7,.9,"triangle",.1));break;case"count":r(he(72),0,.14,"triangle",.2);break;case"countgo":r(he(84),0,.3,"triangle",.22);break;case"tick":r(1400+e*40,0,.03,"sine",.08);break}}foot(t){if(!this.sfxOn||!this.ctx||this.ctx.state!=="running")return;let e=this.ctx.currentTime+.004,i=this.sfxBus,s=Oe(1.7,2.5);t==="rail"?(this.tone(i,330,e,.05,"square",.022*s,210),this.noise(i,e,.05,.05*s,"bandpass",2300,0,1.5),this.noise(i,e+.07,.045,.035*s,"bandpass",1900,0,1.5)):t==="wood"?(this.tone(i,Oe(150,190),e,.07,"triangle",.07*s,95),this.noise(i,e,.03,.03*s,"bandpass",900)):t==="stone"?(this.noise(i,e,.035,.05*s,"bandpass",Oe(1700,2300),0,1.1),this.tone(i,105,e,.05,"sine",.05*s,70)):(this.noise(i,e,.05,.055*s,"bandpass",Oe(420,620),0,.8),this.tone(i,90,e,.06,"sine",.05*s,60))}air(t){if(this.place=t,!this.ctx)return;let e=this.ctx.currentTime,i=this.sfxOn&&t?1:0,s=this.beds,r=(a,o,l=.25)=>a.setTargetAtTime(o*i,e,l);if(!t){for(let a in s)r(s[a],0,.2);return}r(s.water,.1*t.water),r(s.fall,.17*t.fall),r(s.wind,.1*t.wind),r(s.hiss,.045*t.hiss,.08),r(s.rumble,.55*t.rumble,.1),r(s.zip,.035*t.zip,.1),t.zip&&this.zipF.setTargetAtTime(170+t.speed*7,e,.1)}event(t){let e=this.place;if(!e||!this.sfxOn)return;let i=this.ambBus,s=(o,l,c,h,u,f,d)=>this.tone(i,o,t+l,c,h,u,f,d),r=e.world,a=1;if(e.indoor){if(r==="temple")for(let o=0;o<3;o++)this.noise(i,t+Oe(0,.5),.02,Oe(.02,.06),"highpass",2500);Qi()<.3&&s(Oe(1300,1900),Oe(0,.4),.1,"sine",.03,Oe(900,1200)),a=.6}else if(r==="jungle"){let o=Qi();if(o<.45){let l=Oe(2300,3300),c=2+Math.floor(Qi()*4);for(let h=0;h<c;h++)s(l*Oe(.96,1.04),h*.1,.07,"sine",.035,l*Oe(1.15,1.35))}else if(o<.75)s(Oe(900,1100),0,.22,"sine",.035,Oe(1700,2100),.03),s(Oe(1500,1700),.24,.26,"sine",.03,Oe(800,1e3),.02);else{let l=Oe(3600,4400);for(let c=0;c<7;c++)s(l,c*.045,.03,"triangle",.014)}a=Oe(.7,2.4)}else if(r==="temple")Qi()<.35?(s(Oe(1700,2e3),0,.5,"sine",.02,Oe(1100,1300),.06),s(Oe(1600,1800),.55,.35,"sine",.014,Oe(1e3,1200),.05)):this.noise(i,t,1.6,.03,"bandpass",300,700,.9,.7),a=Oe(2,4.5);else if(r==="village"){let o=rm([86,88,91,93,95,98]);s(he(o),0,1.3,"sine",.028),s(he(o)*2.76,0,.5,"sine",.009),Qi()<.6&&s(he(rm([86,91,93,98])),Oe(.1,.3),1.1,"sine",.022),a=Oe(1,3)}else{let o=Oe(4100,4500),l=3+Math.floor(Qi()*3);for(let c=0;c<l;c++)s(o,c*.055,.035,"sine",.018);Qi()<.1&&(s(410,.2,.22,"sine",.05,380,.04),s(400,.55,.5,"sine",.05,350,.05)),e.water>.3&&Qi()<.25&&(s(180,.3,.13,"sawtooth",.018,130),s(190,.46,.15,"sawtooth",.018,125)),a=Oe(.45,.95)}this.evT=t+a}music(t){if(this.wantSong=t||null,!t){this.song=null;return}!this.ctx||!this.musicOn||this.song!==t&&(this.song=t,this.step=0,this.nextT=this.ctx.currentTime+.08,this.tune=null)}setMusic(t){if(this.musicOn=t,t)this.wantSong&&this.music(this.wantSong);else{let e=this.wantSong;this.music(null),this.wantSong=e}}setSfx(t){this.sfxOn=t,t||this.air(this.place)}duck(t){this.ctx&&(this.musBus.gain.setTargetAtTime(t?.35:om,this.ctx.currentTime,.08),this.ambBus.gain.setTargetAtTime(t?.15:1,this.ctx.currentTime,.1))}tick(){if(!this.ctx||this.ctx.state!=="running")return;let t=this.ctx.currentTime;if(this.place&&t>this.evT&&this.event(t+.03),!!this.song)for(this.nextT<t&&(this.nextT=t+.05);this.nextT<t+.2;){let e;if(this.song==="run"){this.step%16===0&&this.tune!==this.world&&(this.tune=this.world,this.step=0,this.dl.delayTime.setTargetAtTime(Cy(60/am[this.tune].bpm*.75,.1,.9),t,.05));let i=am[this.tune];e=60/(i.bpm*(1+.17*this.k))/4,this.runStep(i,this.step,this.nextT,e)}else e=60/92/4,this.menuStep(this.step,this.nextT,e);this.nextT+=e,this.step++}}pluck(t,e,i,s,r,a=0){let o=he(e),l=this.musBus,c=this.ctx,h=(u,f)=>{if(a){let d=c.createGain();d.gain.value=f,u.connect(d),d.connect(this.echoIn)}};if(t==="marimba")this.tone(l,o,i,r,"sine",s),this.tone(l,o*4,i,r*.3,"sine",s*.22),this.tone(l,o*2,i,r*.6,"sine",s*.3);else if(t==="box")h(this.tone(l,o,i,r,"sine",s,0,.003),a),h(this.tone(l,o*2,i,r*.7,"sine",s*.5,0,.003),a),this.tone(l,o*5.4,i,r*.16,"sine",s*.2,0,.002);else{let u=c.createOscillator(),f=c.createOscillator(),d=c.createBiquadFilter(),m=c.createGain(),x=t==="koto";u.type=x?"triangle":"sawtooth",f.type=x?"sawtooth":"triangle",u.frequency.setValueAtTime(o*(x?1.018:.985),i),u.frequency.exponentialRampToValueAtTime(o,i+.035),f.frequency.value=o*(x?1:1.004),d.type="lowpass",d.Q.value=x?1.2:3,d.frequency.setValueAtTime(Math.min(9e3,o*(x?9:7)),i),d.frequency.exponentialRampToValueAtTime(o*(x?2.2:1.6),i+r*.6),m.gain.setValueAtTime(1e-4,i),m.gain.exponentialRampToValueAtTime(s*(x?.95:.8),i+.004),m.gain.exponentialRampToValueAtTime(1e-4,i+r);let p=c.createGain();p.gain.value=x?.25:.7,u.connect(d),f.connect(p),p.connect(d),d.connect(m),m.connect(l),h(m,a),u.start(i),f.start(i),u.stop(i+r+.02),f.stop(i+r+.02),this.noise(l,i,.012,s*.25,"bandpass",3200,0,.7)}}runStep(t,e,i,s){let r=e%16,a=Math.floor(e/16),o=Math.floor(a/8)%4,l=a%8,c=t.ch[l],h=this.musBus,u=this.k,f=this.tune,d=(p,g,_,b,y,M)=>this.tone(h,p,i,g,_,b,y,M),m=(p,g,_,b,y,M)=>this.noise(h,i,p,g,_,b,y,M),x=(o===2?t.B:t.A)[l][r];if(x&&(this.pluck(t.lead,x,i,t.vol,t.len,t.echo),u>.62&&o!==2&&r%4===0&&this.pluck(t.lead,x+12,i,t.vol*.32,t.len*.7,t.echo)),t.bass[r]){let p=c[0]+(t.bass[r]===2?7:0);d(he(p),.24,"triangle",.25),d(he(p+12),.12,"sine",.06)}if(u>.45&&r%2===0&&!t.bass[r]&&d(he(c[0]+12),.1,"triangle",.07),t.stab[r])for(let p=1;p<4;p++)d(he(c[p]),.16,"triangle",.035);if(t.pad&&r===0)for(let p=1;p<4;p++)d(he(c[p]),s*17,"sine",.03,0,.5);f==="jungle"?((r===0||r===6||r===8)&&d(150,.13,"sine",.34,46),r%2===0?m(.035,r%4===2?.05:.025,"highpass",7e3):u>.25&&m(.02,.016,"highpass",8e3),[0,3,6,10,12].includes(r)&&o!==2&&d(1650,.045,"sine",.05),(r===4||r===12)&&m(.09,.07,"bandpass",1900,0,.9),u>.5&&[2,7,11,14].includes(r)&&d(Oe(300,330),.09,"sine",.1,220),u>.75&&r===10&&d(200,.12,"sine",.13,140)):f==="temple"?((r===0||r===8)&&(d(98,.2,"sine",.34,62),m(.02,.05,"lowpass",900)),([2,6,12].includes(r)||u>.35&&[14,15].includes(r)||u>.6&&[4,10].includes(r))&&(m(.045,r===12?.11:.075,"bandpass",2700,0,1.6),d(420,.05,"triangle",.05,300)),u>.2&&r%2===1&&m(.018,.013,"highpass",7500),r===0&&l%2===0&&d(he(38),s*30,"triangle",.045,0,.3),u>.5&&r%4===2&&m(.05,.035,"highpass",6e3)):f==="village"?((r===0||r===10)&&(d(r?92:80,.34,"sine",.36,48),m(.03,.07,"lowpass",700)),u>.3&&(r===6||r===14)&&d(110,.2,"sine",.22,66),(r===4||r===12)&&(m(.03,.08,"bandpass",1500,0,2.2),d(880,.03,"square",.02)),u>.45&&[2,8,11,15].includes(r)&&m(.022,.04,"bandpass",1900,0,2.5),r%4===2&&m(.03,.022,"highpass",8e3),r===0&&l%4===0&&(d(he(91),1.4,"sine",.035),d(he(98),1,"sine",.018))):((r===0||r===10)&&d(120,.16,"sine",.32,45),(r===4||r===12)&&(d(1150,.05,"sine",.035,900),m(.03,.02,"bandpass",2200,0,2)),(r%4===2||u>.4&&r%2===0)&&m(.028,.02,"highpass",8200),u>.55&&(r===6||r===8)&&d(140,.13,"sine",.2,50),u>.35&&r%4===3&&this.pluck("box",c[1+(r>>2)%3]+12,i,.022,.4,.2)),this.danger>0&&r%2===0&&d(he(r%4?39:38),.1,"sawtooth",.045)}menuStep(t,e,i){let s=t%16,r=Math.floor(t/16),a=Ly[Math.floor(r%8/2)],o=this.musBus,l=[0,null,1,null,2,null,3,null,2,null,1,null,3,null,2,null][s];if(l!==null&&this.pluck("marimba",l===0?a[0]+12:a[l]+(s===12?12:0),e,.085,.5),s===0){for(let c=1;c<4;c++)this.tone(o,he(a[c]),e,i*15,"sine",.028,0,.4);this.tone(o,he(a[0]),e,i*10,"triangle",.1,0,.02)}s===8&&this.tone(o,he(a[0]+7),e,i*6,"triangle",.07,0,.02),s%4===2&&this.noise(o,e,.03,.012,"highpass",7e3),r%8>=4&&[0,6,10].includes(s)&&this.pluck("box",[79,76,84,81][r%4]+(s===6?-3:s===10?-5:0),e,.03,.9,.2)}};var _f="capy-dash-v1",yf="Biscuit,Mochi,Pip,Waffles,Olive,Peanut,Clover,Noodle,Maple,Pickle,Ziggy,Pumpkin,Bean,Coco,Toffee,Button,Sprout,Marshmallow,Nugget,Poppy,Doodle,Sunny,Truffle,Pebble,Dumpling,Hazel,Muffin,Jellybean,Tofu,Ginger,Moose,Cricket,Bubbles,Fig,Pretzel,Rolo,Churro,Dewey,Bramble,Kiwi,Tater,Fern,Oreo,Skipper,Honeybun,Pudding,Tulip,Rusty,Scout,Cinnamon,Snickers,Banjo,Lulu,Otis,Dottie,Gizmo,Willow,Popcorn,Teddy,Acorn".split(","),lm=["honey","classic","cocoa","snow","classic","berry","honey","mint","cocoa","blue","classic","night"],cm=["none","leaf","none","flower","none","party","straw","none","prop","leaf","none","yuzu"];function fm(n){let t=n%yf.length,e=Math.floor(n/yf.length);return{name:yf[t]+(e?" "+(e+1):""),skin:lm[(n*5+0)%lm.length],hat:cm[(n*7+0)%cm.length]}}var hm=[{id:"coins",text:"Grab {n} oranges",stat:"coins",n:{easy:60,normal:80,fast:100}},{id:"babies",text:"Rescue {n} lost babies",stat:"babies",n:{easy:2,normal:2,fast:3},babyK:.45},{id:"dist",text:"Run {n} m",stat:"dist",n:{easy:600,normal:900,fast:1200}},{id:"gaps",text:"Leap over {n} pits",stat:"gaps",n:{easy:3,normal:4,fast:5}},{id:"slides",text:"Slide {n} times",stat:"slides",n:{easy:12,normal:16,fast:20}},{id:"rides",text:"Take {n} rides",stat:"rides",n:{easy:2,normal:2,fast:2}},{id:"score",text:"Score {n} points",stat:"score",n:{easy:1200,normal:2e3,fast:3e3}},{id:"jumps",text:"Jump {n} times",stat:"jumps",n:{easy:20,normal:26,fast:32}}],Py=(n=new Date)=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,bf=n=>Math.round(Date.UTC(+n.slice(0,4),+n.slice(5,7)-1,+n.slice(8,10))/864e5);function lo(n,t=Py()){let e=bf(t),i=hm[(e*3+Math.floor(e/8))%hm.length],s=i.n[n.mode]||i.n.normal,r=n.daily||{},a=r.last&&bf(t)-bf(r.last)<=1&&r.streak||0;return{key:t,id:i.id,stat:i.stat,target:s,text:i.text.replace("{n}",s.toLocaleString()),start:e%4,seed:e*7919%1e9,babyK:i.babyK||1,done:r.last===t,streak:a,reward:150+25*Math.min(a,10)}}var hh=["#ff8a1f","#35b6f0","#ff5d8f","#55c95a","#a06bff","#ffc928"],Jr=[150,350,750,1500],dm=[{id:"coins",text:"Grab {n} oranges in one run",stat:"coins",run:!0,n:[30,60,100,160,250,400],r:[50,80,120,180,260,400]},{id:"dist",text:"Run {n} m in one run",stat:"dist",run:!0,n:[300,600,1e3,1600,2500,4e3],r:[50,80,120,180,260,400]},{id:"score",text:"Score {n} in one run",stat:"score",run:!0,n:[800,2e3,4e3,7e3,12e3,2e4],r:[50,80,120,180,260,400]},{id:"worlds",text:"Visit {n} worlds in one run",stat:"biomes",run:!0,n:[2,3,4,6,8],r:[60,100,160,260,400]},{id:"jumps",text:"Jump {n} times",stat:"jumps",n:[20,50,100,200,400],r:[40,70,110,170,260]},{id:"slides",text:"Slide {n} times",stat:"slides",n:[15,40,80,160,320],r:[40,70,110,170,260]},{id:"powers",text:"Pick up {n} power-ups",stat:"powers",n:[4,10,20,40,80],r:[50,80,120,180,280]},{id:"tops",text:"Run along the top of {n} platforms",stat:"tops",n:[3,8,16,30,60],r:[50,80,120,180,280]},{id:"babies",text:"Rescue {n} lost babies",stat:"babies",n:[2,5,10,20,40],r:[60,100,160,240,400]},{id:"rides",text:"Take {n} rides",stat:"rides",n:[2,5,10,25,50],r:[60,90,140,200,320]},{id:"gaps",text:"Leap over {n} pits",stat:"gaps",n:[5,12,30,60,120],r:[40,70,110,170,260]},{id:"gus",text:"Duck under Gus {n} times",stat:"gus",n:[1,4,10,20,40],r:[50,90,140,200,320]},{id:"close",text:"Pull off {n} close ones",stat:"close",n:[3,8,20,40,80],r:[50,90,140,200,320]},{id:"coinsT",text:"Collect {n} oranges",stat:"coins",n:[150,400,800,1500,3e3],r:[50,90,140,200,320]},{id:"distT",text:"Run {n} m in total",stat:"dist",n:[1500,4e3,8e3,15e3,3e4],r:[50,90,140,200,320]}],Zr=n=>dm.find(t=>t.id===n),wf=n=>{let t=Zr(n.id);return t.text.replace("{n}",t.n[n.tier].toLocaleString())},pm=n=>Zr(n.id).n[n.tier],mm=n=>Zr(n.id).r[n.tier];function um(){return{v:1,music:!0,sfx:!0,gfx:-1,calm:!1,cur:-1,profiles:[],top:[]}}function gm(n){for(let t of Zs)t in n.up||(n.up[t]=0);return Qr.some(t=>t.id===n.hat)||(n.hat="yuzu"),_s.some(t=>t.id===n.skin)||(n.skin="classic"),n.tiers||(n.tiers={}),Array.isArray(n.babies)||(n.babies=[]),n.daily||(n.daily={last:"",streak:0,total:0}),n.rec||(n.rec={}),Array.isArray(n.worlds)||(n.worlds=[1,0,0,0]),n.start>=0&&n.start<4||(n.start=0),n}function Iy(n,t){let e={name:n,color:t,coins:0,best:{easy:0,normal:0,fast:0},hats:["none","yuzu"],skins:["classic"],hat:"yuzu",skin:"classic",up:{},mode:"normal",tut:!1,goals:[],tiers:{},goalsDone:0,runs:0,totalDist:0,totalCoins:0};return gm(e),Mf(e),e}function Mf(n){let t=0;for(;n.goals.length<3&&t++<50;){let e=dm.filter(s=>!n.goals.some(r=>r.id===s.id)&&(n.tiers[s.id]||0)<s.n.length);if(!e.length)break;let i=n.goalsDone===0&&n.goals.length===0?Zr("coins"):n.goalsDone===0&&n.goals.length===1?Zr("jumps"):e[Math.floor(Math.random()*e.length)];n.goals.some(s=>s.id===i.id)||n.goals.push({id:i.id,tier:n.tiers[i.id]||0,prog:0})}}var dt={data:um(),load(){try{let n=localStorage.getItem(_f);if(n){let t=JSON.parse(n);t&&t.v===1&&Array.isArray(t.profiles)&&(this.data=Object.assign(um(),t))}}catch{}for(let n of this.data.profiles)gm(n),Mf(n);return this.data.cur>=this.data.profiles.length&&(this.data.cur=this.data.profiles.length-1),this.data},write(){try{localStorage.setItem(_f,JSON.stringify(this.data))}catch{for(let t of this.data.profiles)t.rec={};try{localStorage.setItem(_f,JSON.stringify(this.data))}catch{}}},races(n){return this.data.profiles.map((t,e)=>({p:t,i:e,r:t.rec[n]})).filter(t=>t.r).sort((t,e)=>e.r.dist-t.r.dist)},get me(){return this.data.profiles[this.data.cur]||null},addProfile(n,t){let e=Iy(n,t);return this.data.profiles.push(e),this.data.cur=this.data.profiles.length-1,this.write(),e},removeProfile(n){this.data.profiles.splice(n,1),this.data.cur>=this.data.profiles.length&&(this.data.cur=this.data.profiles.length-1),this.write()},select(n){this.data.cur=n,this.write()},finishRun(n){let t=this.me;if(!t)return{best:!1,done:[],bonus:0};let e={best:!1,done:[],bonus:0,prevBest:t.best[n.mode]||0,daily:null,stage:0};t.runs++,t.totalDist+=n.dist,t.totalCoins+=n.coins,t.coins+=n.coins,t.tut=!0,n.score>(t.best[n.mode]||0)&&(t.best[n.mode]=n.score,e.best=e.prevBest>0||n.score>200);let i=Object.assign({},n.stats,{score:n.score,dist:n.dist,coins:n.coins});for(let s of n.babies||[])t.babies.push({name:s.name,skin:s.skin,hat:s.hat});if(n.worlds&&n.worlds.forEach(s=>{t.worlds[s]=1}),n.pack&&n.dist>30&&(!t.rec[n.mode]||n.score>t.rec[n.mode].score)&&(t.rec[n.mode]={seed:n.seed,start:n.start,dist:n.dist,score:n.score,skin:t.skin,hat:t.hat,data:n.pack()}),n.daily&&!n.daily.done&&(i[n.daily.stat]||0)>=n.daily.target){let s=n.daily;t.daily={last:s.key,streak:s.streak+1,total:(t.daily.total||0)+1},t.coins+=s.reward,e.daily={text:s.text,reward:s.reward,streak:s.streak+1}}for(let s of t.goals){let r=Zr(s.id),a=i[r.stat]||0;if(s.prog=r.run?Math.max(s.prog,a):s.prog+a,s.prog>=r.n[s.tier]){let o=r.r[s.tier];e.done.push({text:wf(s),reward:o}),e.bonus+=o,t.coins+=o,t.goalsDone++,t.tiers[s.id]=s.tier+1,s.done=!0}}return t.goals=t.goals.filter(s=>!s.done),Mf(t),n.score>0&&(this.data.top.push({name:t.name,color:t.color,score:n.score,mode:n.mode}),this.data.top.sort((s,r)=>r.score-s.score),this.data.top.length=Math.min(this.data.top.length,10)),this.write(),e}};var vm=`<svg class="logo" viewBox="6 -14 524 332" role="img" aria-label="Capy Dash"><g transform="rotate(-4 280 155)">
<g opacity=".9" stroke="#fff" stroke-width="9" stroke-linecap="round"><path d="M30 214h58M14 244h46M44 274h40"/></g>
<path d="M154 51.8Q153.2 51.8 152.2 50.9Q151.2 50.1 147.5 49Q143.8 48 141.1 48Q131.9 48 126.3 54.5Q120.7 61 120.7 74.3Q120.7 87.7 126.5 94.1Q132.2 100.6 141.1 100.6Q144.7 100.6 149.2 99.6Q153.7 98.6 155.6 96.7Q155.9 96.3 156.9 96.3Q157.8 96.3 160.4 99.9Q163 103.5 165.2 109.2Q167.5 115 167.5 118.2Q167.5 124.3 158 127.9Q148.5 131.6 135.5 131.6Q114.7 131.6 101.3 116.9Q87.8 102.2 87.8 75.4Q87.8 48.6 101.7 33.3Q115.5 18 136.2 18Q147.7 18 156.5 21.2Q165.2 24.5 165.2 30Q165.2 35.5 161.1 43.7Q156.9 51.8 154 51.8ZM253.9 130.3Q240.1 130.3 239 125.9L233.8 105.5L208.7 105.5L204.1 125.1Q203.2 130 188.9 130Q181.4 130 177.7 129.1Q174.1 128.3 174.1 127.8L202.1 20.8Q202.1 19.6 223.7 19.6Q245.3 19.6 245.3 20.8L272.7 127.9Q272.7 129.1 265.4 129.7Q258.1 130.3 253.9 130.3ZM212.6 85.4L229.2 85.4L222.1 52.7L221.2 52.7ZM296.9 130.3Q282.5 130.3 282.5 127.2L282.5 24.8Q282.5 19.4 287.4 19.4L315.2 19.4Q338.6 19.4 348.9 29Q359.3 38.7 359.3 57Q359.3 72.2 349.5 84.8Q344.6 91.1 335.1 94.9Q325.6 98.7 313 98.7L313 127Q313 128.9 307 129.6Q301.1 130.3 296.9 130.3ZM313 46.9L313 71.9L315 71.9Q320.6 71.9 324.3 68.4Q328.1 64.9 328.1 58.6Q328.1 52.3 325.5 49.6Q322.9 46.9 316.3 46.9ZM422.6 24.6Q424.7 19.1 442.8 19.1Q447.4 19.1 453.7 19.7Q459.9 20.3 459.4 21.3L426.6 87.3L426.6 125.9Q426.6 128.6 417.9 129.7Q413.5 130.3 409.2 130.3Q404.9 130.3 400.7 129.8Q392 128.7 392 125.9L392 88.3L358 21.6Q357.4 20.7 364.5 19.8Q371.6 18.9 376.5 18.9Q395.9 18.9 397.8 24.6L409.3 56.8Z" transform="translate(0 12)" fill="#4a2710" stroke="#4a2710" stroke-width="34" stroke-linejoin="round"/>
<path d="M154 51.8Q153.2 51.8 152.2 50.9Q151.2 50.1 147.5 49Q143.8 48 141.1 48Q131.9 48 126.3 54.5Q120.7 61 120.7 74.3Q120.7 87.7 126.5 94.1Q132.2 100.6 141.1 100.6Q144.7 100.6 149.2 99.6Q153.7 98.6 155.6 96.7Q155.9 96.3 156.9 96.3Q157.8 96.3 160.4 99.9Q163 103.5 165.2 109.2Q167.5 115 167.5 118.2Q167.5 124.3 158 127.9Q148.5 131.6 135.5 131.6Q114.7 131.6 101.3 116.9Q87.8 102.2 87.8 75.4Q87.8 48.6 101.7 33.3Q115.5 18 136.2 18Q147.7 18 156.5 21.2Q165.2 24.5 165.2 30Q165.2 35.5 161.1 43.7Q156.9 51.8 154 51.8ZM253.9 130.3Q240.1 130.3 239 125.9L233.8 105.5L208.7 105.5L204.1 125.1Q203.2 130 188.9 130Q181.4 130 177.7 129.1Q174.1 128.3 174.1 127.8L202.1 20.8Q202.1 19.6 223.7 19.6Q245.3 19.6 245.3 20.8L272.7 127.9Q272.7 129.1 265.4 129.7Q258.1 130.3 253.9 130.3ZM212.6 85.4L229.2 85.4L222.1 52.7L221.2 52.7ZM296.9 130.3Q282.5 130.3 282.5 127.2L282.5 24.8Q282.5 19.4 287.4 19.4L315.2 19.4Q338.6 19.4 348.9 29Q359.3 38.7 359.3 57Q359.3 72.2 349.5 84.8Q344.6 91.1 335.1 94.9Q325.6 98.7 313 98.7L313 127Q313 128.9 307 129.6Q301.1 130.3 296.9 130.3ZM313 46.9L313 71.9L315 71.9Q320.6 71.9 324.3 68.4Q328.1 64.9 328.1 58.6Q328.1 52.3 325.5 49.6Q322.9 46.9 316.3 46.9ZM422.6 24.6Q424.7 19.1 442.8 19.1Q447.4 19.1 453.7 19.7Q459.9 20.3 459.4 21.3L426.6 87.3L426.6 125.9Q426.6 128.6 417.9 129.7Q413.5 130.3 409.2 130.3Q404.9 130.3 400.7 129.8Q392 128.7 392 125.9L392 88.3L358 21.6Q357.4 20.7 364.5 19.8Q371.6 18.9 376.5 18.9Q395.9 18.9 397.8 24.6L409.3 56.8Z" fill="#4a2710" stroke="#4a2710" stroke-width="30" stroke-linejoin="round"/>
<path d="M154 51.8Q153.2 51.8 152.2 50.9Q151.2 50.1 147.5 49Q143.8 48 141.1 48Q131.9 48 126.3 54.5Q120.7 61 120.7 74.3Q120.7 87.7 126.5 94.1Q132.2 100.6 141.1 100.6Q144.7 100.6 149.2 99.6Q153.7 98.6 155.6 96.7Q155.9 96.3 156.9 96.3Q157.8 96.3 160.4 99.9Q163 103.5 165.2 109.2Q167.5 115 167.5 118.2Q167.5 124.3 158 127.9Q148.5 131.6 135.5 131.6Q114.7 131.6 101.3 116.9Q87.8 102.2 87.8 75.4Q87.8 48.6 101.7 33.3Q115.5 18 136.2 18Q147.7 18 156.5 21.2Q165.2 24.5 165.2 30Q165.2 35.5 161.1 43.7Q156.9 51.8 154 51.8ZM253.9 130.3Q240.1 130.3 239 125.9L233.8 105.5L208.7 105.5L204.1 125.1Q203.2 130 188.9 130Q181.4 130 177.7 129.1Q174.1 128.3 174.1 127.8L202.1 20.8Q202.1 19.6 223.7 19.6Q245.3 19.6 245.3 20.8L272.7 127.9Q272.7 129.1 265.4 129.7Q258.1 130.3 253.9 130.3ZM212.6 85.4L229.2 85.4L222.1 52.7L221.2 52.7ZM296.9 130.3Q282.5 130.3 282.5 127.2L282.5 24.8Q282.5 19.4 287.4 19.4L315.2 19.4Q338.6 19.4 348.9 29Q359.3 38.7 359.3 57Q359.3 72.2 349.5 84.8Q344.6 91.1 335.1 94.9Q325.6 98.7 313 98.7L313 127Q313 128.9 307 129.6Q301.1 130.3 296.9 130.3ZM313 46.9L313 71.9L315 71.9Q320.6 71.9 324.3 68.4Q328.1 64.9 328.1 58.6Q328.1 52.3 325.5 49.6Q322.9 46.9 316.3 46.9ZM422.6 24.6Q424.7 19.1 442.8 19.1Q447.4 19.1 453.7 19.7Q459.9 20.3 459.4 21.3L426.6 87.3L426.6 125.9Q426.6 128.6 417.9 129.7Q413.5 130.3 409.2 130.3Q404.9 130.3 400.7 129.8Q392 128.7 392 125.9L392 88.3L358 21.6Q357.4 20.7 364.5 19.8Q371.6 18.9 376.5 18.9Q395.9 18.9 397.8 24.6L409.3 56.8Z" fill="url(#lgA)"/>
<path d="M366.6 25.1L366.2 25.7L366.3 26.2L368.8 31L369.3 31.4L377 30.8L383.3 30.8L389.1 31.2L393.5 32L394.2 31.7L394.4 31.3L394.3 30.8L392.8 26.7L391.6 26L390.1 25.5L385.9 24.7L380 24.3L372.5 24.4L367 24.9ZM427.4 27L419.1 47.1L419.2 47.8L419.7 48.3L424.6 48.3L425.4 48L431.6 32.9L433.7 32.1L437.5 31.3L442.9 30.9L448.3 30.9L448.9 30.4L451.1 26.1L451.2 25.6L451 25.1L450.6 24.8L448.6 24.6L442.9 24.4L436.6 24.6L434 24.9L430.2 25.6L428 26.4ZM322.8 31.3L330.4 32L336.9 33.3L342.2 35.3L346.3 37.7L348.2 39.3L348.9 39.4L349.4 39.2L349.6 38.8L349.5 38.1L346.9 34.6L345.3 32.9L343.5 31.4L339.3 29L336.7 27.9L330.7 26.2L323.5 25.1L319.5 24.8L288.7 24.7L288.1 25L287.8 25.6L287.8 74.4L288.1 75L288.7 75.3L291.4 75.3L291.9 74.9L292 74.4L292 31.2ZM93.7 80.7L94.3 80.9L96.7 80.9L97.4 80.7L97.6 80.3L98.1 71.6L98.7 67.2L99.6 63L100.7 59.2L102.1 55.5L103.7 52.1L105.5 49L107.5 46L109.8 43.2L112.3 40.7L114.9 38.4L117.5 36.4L120.3 34.7L123.2 33.3L126.2 32.1L129.3 31.2L132.6 30.6L136 30.2L139.7 30L143.7 30.1L147.6 30.5L151.2 31.1L154.6 31.9L158.8 33.2L159.3 32.8L159.5 32.4L159.8 30.1L159.4 29.2L158 28L155.9 26.9L151.4 25.3L148 24.5L144.3 23.9L140.4 23.6L136.3 23.4L132.6 23.6L129 24L125.6 24.7L122.4 25.6L119.4 26.8L116.4 28.3L113.6 30L110.9 32L108.2 34.4L105.7 37L103.4 39.8L101.3 42.8L99.4 46.1L97.8 49.5L96.5 53.2L95.3 57.2L94.5 61.3L93.8 65.8L93.4 70.5L93.3 75.4L93.4 80ZM216.1 31.4L231.1 31.3L241.4 31.5L242.1 31.3L242.3 30.7L241.2 25.9L240.8 25.4L240.4 25.2L231.4 24.9L219.6 24.9L207.8 25.2L206.8 25.3L206.4 25.5L192.1 79.8L192.1 80.3L192.5 80.8L196.8 80.9L197.3 80.8L197.7 80.3L210.4 31.7Z" fill="#fff" opacity=".62"/>
<path d="M139.4 268.5L139.4 183.3Q139.4 179.7 141.2 177.7Q143 175.6 145.8 175.6L169.5 175.6Q192.1 175.6 203.8 187Q215.6 198.3 215.6 222.7Q215.6 275 171 275L146.7 275Q139.4 275 139.4 268.5ZM166.7 202.6L166.7 245Q166.7 248 167.1 248.8Q167.6 249.6 169.7 249.6Q177.5 249.6 181.5 243.8Q185.6 237.9 185.6 224.4Q185.6 210.8 181.4 206.7Q177.2 202.6 168.1 202.6ZM293.6 275.3Q281.3 275.3 280.3 271.3L275.6 253L253 253L248.9 270.6Q248.1 275 235.3 275Q228.5 275 225.2 274.2Q221.9 273.4 221.9 273L247.1 176.9Q247.1 175.7 266.5 175.7Q286 175.7 286 176.9L310.5 273.2Q310.5 274.1 304 274.7Q297.5 275.3 293.6 275.3ZM256.6 235L271.5 235L265.1 205.6L264.2 205.6ZM323.6 240.4Q326.3 242.5 332.9 246.2Q339.5 249.9 345.5 249.9Q351.6 249.9 351.6 245.2Q351.6 243.1 349.9 241.4Q348.2 239.8 343.6 237.7Q339.1 235.5 336.8 234.3Q334.5 233.1 330.8 230.3Q327 227.6 325 224.6Q319.3 216.5 319.3 204Q319.3 191.5 328.6 182.9Q337.9 174.3 353 174.3Q363.2 174.3 371.9 176.5Q380.5 178.7 380.8 182.3Q380.8 182.7 380.8 183.1Q380.8 188.1 377.7 195.7Q374.6 203.3 373.3 204.1Q364.2 199.5 357 199.5Q349.9 199.5 349.9 204.6Q349.9 207.7 355.1 210.1Q356.3 210.7 358.4 211.7Q360.5 212.7 363.3 214Q366.1 215.4 369.3 217.4Q372.4 219.5 376.1 222.9Q383.7 230 383.7 241.6Q383.7 256.8 375.3 266.5Q366.9 276.1 349.4 276.4Q340.9 276.4 334 275Q327.1 273.6 322 269.5Q316.9 265.3 316.9 259.5Q316.9 253.7 319.1 247.9Q321.2 242.2 323.6 240.4ZM472.6 272.6Q472.6 275 458.2 275Q443.9 275 443.9 272.6L443.9 239.9L424 239.9L424 272.6Q424 275 409.7 275Q395.3 275 395.3 272.6L395.3 178.4Q395.3 175.5 409.7 175.5Q424 175.5 424 178.4L424 211.8L443.9 211.8L443.9 178.7Q443.9 176.7 451 175.9Q454.7 175.6 458.2 175.6L465.5 175.9Q472.6 176.7 472.6 178.7Z" transform="translate(0 11)" fill="#4a2710" stroke="#4a2710" stroke-width="32" stroke-linejoin="round"/>
<path d="M139.4 268.5L139.4 183.3Q139.4 179.7 141.2 177.7Q143 175.6 145.8 175.6L169.5 175.6Q192.1 175.6 203.8 187Q215.6 198.3 215.6 222.7Q215.6 275 171 275L146.7 275Q139.4 275 139.4 268.5ZM166.7 202.6L166.7 245Q166.7 248 167.1 248.8Q167.6 249.6 169.7 249.6Q177.5 249.6 181.5 243.8Q185.6 237.9 185.6 224.4Q185.6 210.8 181.4 206.7Q177.2 202.6 168.1 202.6ZM293.6 275.3Q281.3 275.3 280.3 271.3L275.6 253L253 253L248.9 270.6Q248.1 275 235.3 275Q228.5 275 225.2 274.2Q221.9 273.4 221.9 273L247.1 176.9Q247.1 175.7 266.5 175.7Q286 175.7 286 176.9L310.5 273.2Q310.5 274.1 304 274.7Q297.5 275.3 293.6 275.3ZM256.6 235L271.5 235L265.1 205.6L264.2 205.6ZM323.6 240.4Q326.3 242.5 332.9 246.2Q339.5 249.9 345.5 249.9Q351.6 249.9 351.6 245.2Q351.6 243.1 349.9 241.4Q348.2 239.8 343.6 237.7Q339.1 235.5 336.8 234.3Q334.5 233.1 330.8 230.3Q327 227.6 325 224.6Q319.3 216.5 319.3 204Q319.3 191.5 328.6 182.9Q337.9 174.3 353 174.3Q363.2 174.3 371.9 176.5Q380.5 178.7 380.8 182.3Q380.8 182.7 380.8 183.1Q380.8 188.1 377.7 195.7Q374.6 203.3 373.3 204.1Q364.2 199.5 357 199.5Q349.9 199.5 349.9 204.6Q349.9 207.7 355.1 210.1Q356.3 210.7 358.4 211.7Q360.5 212.7 363.3 214Q366.1 215.4 369.3 217.4Q372.4 219.5 376.1 222.9Q383.7 230 383.7 241.6Q383.7 256.8 375.3 266.5Q366.9 276.1 349.4 276.4Q340.9 276.4 334 275Q327.1 273.6 322 269.5Q316.9 265.3 316.9 259.5Q316.9 253.7 319.1 247.9Q321.2 242.2 323.6 240.4ZM472.6 272.6Q472.6 275 458.2 275Q443.9 275 443.9 272.6L443.9 239.9L424 239.9L424 272.6Q424 275 409.7 275Q395.3 275 395.3 272.6L395.3 178.4Q395.3 175.5 409.7 175.5Q424 175.5 424 178.4L424 211.8L443.9 211.8L443.9 178.7Q443.9 176.7 451 175.9Q454.7 175.6 458.2 175.6L465.5 175.9Q472.6 176.7 472.6 178.7Z" fill="#4a2710" stroke="#4a2710" stroke-width="28" stroke-linejoin="round"/>
<path d="M139.4 268.5L139.4 183.3Q139.4 179.7 141.2 177.7Q143 175.6 145.8 175.6L169.5 175.6Q192.1 175.6 203.8 187Q215.6 198.3 215.6 222.7Q215.6 275 171 275L146.7 275Q139.4 275 139.4 268.5ZM166.7 202.6L166.7 245Q166.7 248 167.1 248.8Q167.6 249.6 169.7 249.6Q177.5 249.6 181.5 243.8Q185.6 237.9 185.6 224.4Q185.6 210.8 181.4 206.7Q177.2 202.6 168.1 202.6ZM293.6 275.3Q281.3 275.3 280.3 271.3L275.6 253L253 253L248.9 270.6Q248.1 275 235.3 275Q228.5 275 225.2 274.2Q221.9 273.4 221.9 273L247.1 176.9Q247.1 175.7 266.5 175.7Q286 175.7 286 176.9L310.5 273.2Q310.5 274.1 304 274.7Q297.5 275.3 293.6 275.3ZM256.6 235L271.5 235L265.1 205.6L264.2 205.6ZM323.6 240.4Q326.3 242.5 332.9 246.2Q339.5 249.9 345.5 249.9Q351.6 249.9 351.6 245.2Q351.6 243.1 349.9 241.4Q348.2 239.8 343.6 237.7Q339.1 235.5 336.8 234.3Q334.5 233.1 330.8 230.3Q327 227.6 325 224.6Q319.3 216.5 319.3 204Q319.3 191.5 328.6 182.9Q337.9 174.3 353 174.3Q363.2 174.3 371.9 176.5Q380.5 178.7 380.8 182.3Q380.8 182.7 380.8 183.1Q380.8 188.1 377.7 195.7Q374.6 203.3 373.3 204.1Q364.2 199.5 357 199.5Q349.9 199.5 349.9 204.6Q349.9 207.7 355.1 210.1Q356.3 210.7 358.4 211.7Q360.5 212.7 363.3 214Q366.1 215.4 369.3 217.4Q372.4 219.5 376.1 222.9Q383.7 230 383.7 241.6Q383.7 256.8 375.3 266.5Q366.9 276.1 349.4 276.4Q340.9 276.4 334 275Q327.1 273.6 322 269.5Q316.9 265.3 316.9 259.5Q316.9 253.7 319.1 247.9Q321.2 242.2 323.6 240.4ZM472.6 272.6Q472.6 275 458.2 275Q443.9 275 443.9 272.6L443.9 239.9L424 239.9L424 272.6Q424 275 409.7 275Q395.3 275 395.3 272.6L395.3 178.4Q395.3 175.5 409.7 175.5Q424 175.5 424 178.4L424 211.8L443.9 211.8L443.9 178.7Q443.9 176.7 451 175.9Q454.7 175.6 458.2 175.6L465.5 175.9Q472.6 176.7 472.6 178.7Z" fill="url(#lgB)"/>
<path d="M375.9 183.9L375.8 183.3L375.2 182.8L373.4 182L370.7 181.2L364 179.9L356.8 179.3L353 179.2L347.8 179.5L343.2 180.4L338.9 181.9L335.2 183.9L332 186.5L329.1 189.5L326.9 192.8L325.4 196.2L324.5 200L324.2 204.1L324.5 208.9L324.9 209.4L325.3 209.5L327.3 209.5L327.9 209.2L328.2 208.6L328.5 205.2L329.3 201.6L330.8 198.3L331.8 196.7L334.2 193.7L337.2 190.9L340.6 188.7L342.4 187.8L346.4 186.4L348.6 185.9L353.4 185.3L356.1 185.2L361.7 185.4L365.2 185.7L370.3 186.5L374.6 187.5L375.3 187.2L375.5 186.8ZM403.9 186.5L410 186.1L418.8 186.1L419.1 185.8L419.3 185.3L419.2 181.3L419 180.9L418.2 180.6L412.3 180.2L407 180.2L402.8 180.4L400.8 180.7L400.2 181.1L400 181.6L400 214.8L400.3 215.5L400.7 215.7L403.3 215.7L403.7 215.5L403.9 215.1ZM447.7 214.8L448 215.5L448.6 215.7L451.8 215.7L452.2 215.5L452.5 215.1L452.5 186.8L454.5 186.5L458.5 186.2L467.4 186.3L467.7 186L467.8 185.5L467.8 181.8L467.7 181.3L467.3 181L465 180.6L456.9 180.3L451.4 180.6L449.3 180.9L448.7 181.3L448.6 181.8L448.6 211.8L448.4 213.2ZM145 180.6L144.4 181.5L144.2 183.3L144.2 229.8L144.4 230.5L144.8 230.7L147.4 230.7L147.8 230.5L148 229.8L148 188.3L148.2 187L148.5 186.2L172.5 186.2L176.6 186.3L184.1 187.1L187.5 187.8L190.6 188.7L193.5 189.8L196.2 191.1L198.6 192.5L203 196L203.9 196L204.3 195.4L204.1 194.6L202.5 192.4L200.6 190.4L198.5 188.5L196.2 186.8L193.6 185.3L190.8 184L187.9 182.9L184.8 182L181.3 181.3L177.6 180.7L173.7 180.4L145.9 180.3ZM259.7 186.4L273.2 186.4L282.4 186.6L283 186.3L283.3 185.7L282.3 181.5L282.1 181.1L281.5 180.8L273.5 180.5L262.9 180.5L252.2 180.7L251.3 180.8L251 181.1L238.1 229.8L238.1 230.3L238.5 230.8L242.3 230.9L243 230.7L243.2 230.3L254.6 186.7Z" fill="#fff" opacity=".95"/>
<g transform="translate(486 62) rotate(14)"><circle r="30" fill="#ff9a1f" stroke="#4a2710" stroke-width="8"/><path d="M-17-6a20 20 0 0 1 14-13" stroke="#ffd98a" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M0-27c3-13 16-19 29-15-2 13-13 20-29 15z" fill="#5ccc3c" stroke="#4a2710" stroke-width="7" stroke-linejoin="round"/></g>
</g></svg>
`;var Ue=(n,t)=>`<svg viewBox="0 0 ${n} ${n}" aria-hidden="true">${t}</svg>`,Zt={play:Ue(24,'<path fill="currentColor" d="M7 4.6v14.8a1.1 1.1 0 0 0 1.7.9l12-7.4a1.1 1.1 0 0 0 0-1.8l-12-7.4A1.1 1.1 0 0 0 7 4.600z"/>'),pause:Ue(24,'<rect x="5" y="4" width="5.2" height="16" rx="1.6" fill="currentColor"/><rect x="13.8" y="4" width="5.2" height="16" rx="1.6" fill="currentColor"/>'),home:Ue(24,'<path fill="currentColor" d="M12 2.8 2.6 11a1 1 0 0 0 .7 1.7H5V20a1 1 0 0 0 1 1h4.2v-5.6h3.600V21H18a1 1 0 0 0 1-1v-7.300h1.700a1 1 0 0 0 .7-1.700z"/>'),x:Ue(24,'<path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="4" stroke-linecap="round" fill="none"/>'),back:Ue(24,'<path d="M14.500 5 7.500 12l7 7" stroke="currentColor" stroke-width="4.200" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'),hat:Ue(24,'<path fill="currentColor" d="M7.500 5.500h9a1 1 0 0 1 1 1V14h-11V6.500a1 1 0 0 1 1-1zM3 15.200h18a1 1 0 0 1 1 1v.800a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-.800a1 1 0 0 1 1-1z"/>'),goal:Ue(24,'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.800"/><circle cx="12" cy="12" r="4.600" fill="none" stroke="currentColor" stroke-width="2.800"/><circle cx="12" cy="12" r="1.600" fill="currentColor"/>'),cup:Ue(24,'<path fill="currentColor" d="M7 3h10v2h3.500a1 1 0 0 1 1 1v1.500a4.500 4.500 0 0 1-4.700 4.500A5.500 5.500 0 0 1 13.200 15v2.500H16a1 1 0 0 1 1 1V21H7v-2.500a1 1 0 0 1 1-1h2.800V15a5.500 5.500 0 0 1-3.600-3A4.500 4.500 0 0 1 2.500 7.500V6a1 1 0 0 1 1-1H7zm0 4H4.500v.500A2.500 2.500 0 0 0 7 10zm10 0v3a2.500 2.500 0 0 0 2.500-2.500V7z"/>'),gear:Ue(24,'<path fill="currentColor" d="M13.600 2.500l.5 2.300 1.700.7 2-1.300 2 2-1.300 2 .7 1.700 2.300.5v2.800l-2.300.5-.7 1.700 1.300 2-2 2-2-1.300-1.700.7-.5 2.300h-2.800l-.5-2.300-1.700-.7-2 1.300-2-2 1.300-2-.7-1.700-2.300-.5v-2.800l2.300-.5.7-1.700-1.300-2 2-2 2 1.300 1.700-.7.5-2.300zM12 8.600a3.400 3.400 0 1 0 0 6.800 3.400 3.400 0 0 0 0-6.800z"/>'),check:Ue(24,'<path d="M5 12.500l4.500 4.500L19 7.500" stroke="currentColor" stroke-width="4.200" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'),trash:Ue(24,'<path fill="currentColor" d="M9 3h6l1 2h4v2.500H4V5h4zM5.800 9h12.400l-.9 11a1.500 1.500 0 0 1-1.500 1.400H8.200A1.500 1.500 0 0 1 6.700 20z"/>'),retry:Ue(24,'<path d="M19 12a7 7 0 1 1-2.300-5.200" stroke="currentColor" stroke-width="3.600" stroke-linecap="round" fill="none"/><path fill="currentColor" d="M20.500 3.200v6.300h-6.300z"/>'),plus:Ue(24,'<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="4.200" stroke-linecap="round"/>'),heart:Ue(24,'<path fill="#ff4d6d" stroke="#4a2710" stroke-width="2" stroke-linejoin="round" d="M12 20.500S3.500 15.300 3.500 9.300A4.600 4.600 0 0 1 12 6.900a4.600 4.600 0 0 1 8.500 2.400c0 6-8.500 11.200-8.500 11.200z"/><path d="M7.200 8.200a2.400 2.400 0 0 1 2.300-1" stroke="#fff" stroke-width="1.600" stroke-linecap="round" fill="none" opacity=".8"/>'),orange:Ue(32,'<circle cx="16" cy="18" r="11" fill="#ff9a1f" stroke="#4a2710" stroke-width="2.600"/><path d="M9.500 15.500a7 7 0 0 1 5-4.500" stroke="#ffd27a" stroke-width="2.600" stroke-linecap="round" fill="none"/><path d="M16 8c1-4 5-6 9-5-.5 4-4 6.500-9 5z" fill="#5ccc3c" stroke="#4a2710" stroke-width="2.200" stroke-linejoin="round"/>'),village:Ue(24,'<path fill="currentColor" d="M12 2.200 1.800 10.200a.9.9 0 0 0 .6 1.600H4V20a1.200 1.200 0 0 0 1.200 1.200h13.600A1.200 1.200 0 0 0 20 20v-8.200h1.600a.9.9 0 0 0 .6-1.600z"/><path fill="#fff" d="M12 18.600s-4.200-2.500-4.200-5.400a2.300 2.300 0 0 1 4.200-1.200 2.300 2.300 0 0 1 4.200 1.200c0 2.900-4.200 5.400-4.200 5.400z"/>'),flag:Ue(24,'<path d="M5 3v18.500" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path fill="currentColor" d="M6.500 3.500h13.200a.8.8 0 0 1 .7 1.200L18 8.700l2.400 4a.8.8 0 0 1-.7 1.200H6.500z"/>'),cal:Ue(32,'<rect x="4" y="6" width="24" height="22" rx="4" fill="#fff" stroke="#4a2710" stroke-width="2.600"/><path d="M4 12.500V10a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v2.500z" fill="#ff5d8f" stroke="#4a2710" stroke-width="2.600" stroke-linejoin="round"/><path d="M10.500 3.500v5M21.500 3.500v5" stroke="#4a2710" stroke-width="3" stroke-linecap="round"/><path d="M16 14.800l1.600 3.200 3.600.5-2.600 2.500.6 3.500-3.200-1.700-3.200 1.700.6-3.500-2.600-2.500 3.600-.5z" fill="#ffc928" stroke="#4a2710" stroke-width="1.500" stroke-linejoin="round"/>'),map:Ue(24,'<path fill="currentColor" d="M12 2a7.200 7.200 0 0 0-7.200 7.200C4.800 14.500 12 22 12 22s7.200-7.500 7.200-12.800A7.200 7.200 0 0 0 12 2zm0 9.900a2.800 2.800 0 1 1 0-5.600 2.800 2.800 0 0 1 0 5.600z"/>'),baby:Ue(32,'<ellipse cx="9" cy="9" rx="3.400" ry="3.600" fill="#b06a34" stroke="#4a2710" stroke-width="2.200"/><ellipse cx="23" cy="9" rx="3.400" ry="3.600" fill="#b06a34" stroke="#4a2710" stroke-width="2.200"/><path d="M5 17C5 10 10 7 16 7s11 3 11 10c0 6-5 10-11 10S5 23 5 17z" fill="#d99a54" stroke="#4a2710" stroke-width="2.400"/><path d="M10 20.500c0-3 2.700-4.500 6-4.500s6 1.500 6 4.500-2.700 4.700-6 4.700-6-1.700-6-4.700z" fill="#a9682f"/><circle cx="10.800" cy="14.500" r="1.900" fill="#2a1408"/><circle cx="21.200" cy="14.500" r="1.900" fill="#2a1408"/><circle cx="11.400" cy="13.900" r=".6" fill="#fff"/><circle cx="21.800" cy="13.900" r=".6" fill="#fff"/><path d="M13.500 18.300h1M17.500 18.300h1M13.500 21.700q2.500 2 5 0" stroke="#4a2710" stroke-width="1.500" stroke-linecap="round" fill="none"/>'),hand:Ue(64,'<path d="M27 7c-3 0-5.200 2.300-5.200 5.200v22.300l-4.600-3.800c-2.400-2-6-1.300-7.500 1.400-1 1.900-.7 4.200.6 5.900l11.500 15c2.200 2.900 5.600 4.500 9.200 4.500h10.500c6.300 0 11.400-5.100 11.400-11.400V31.500c0-2.800-2.200-5-5-5-1.100 0-2.200.4-3 1-.8-2-2.700-3.400-5-3.400-1.500 0-2.800.600-3.800 1.600-.900-1.600-2.600-2.700-4.600-2.700-.700 0-1.300.100-1.900.400V12.200C29.600 9.300 29.900 7 27 7z" fill="#fff" stroke="#4a2710" stroke-width="3.600" stroke-linejoin="round"/>'),up:Ue(48,'<path d="M24 40V12M12 22 24 9l12 13" stroke="#35b6f0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'),down:Ue(48,'<path d="M24 8v28M12 26l12 13 12-13" stroke="#ff5d8f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'),lr:Ue(48,'<path d="M6 24h36M15 13 5 24l10 11M33 13l10 11-10 11" stroke="#5ccc3c" stroke-width="6.500" stroke-linecap="round" stroke-linejoin="round" fill="none"/>')},uh={magnet:Ue(32,'<path d="M6 5v11a10 10 0 0 0 20 0V5h-7v11a3 3 0 0 1-6 0V5z" fill="#ff4b5c" stroke="#4a2710" stroke-width="2.400" stroke-linejoin="round"/><path d="M6 5h7v5H6zM19 5h7v5h-7z" fill="#fff" stroke="#4a2710" stroke-width="2.400" stroke-linejoin="round"/>'),shield:Ue(32,'<circle cx="16" cy="16" r="12" fill="#bfeeff" stroke="#4a2710" stroke-width="2.400"/><path d="M9 12a8 8 0 0 1 6-4.500" stroke="#fff" stroke-width="2.800" stroke-linecap="round" fill="none"/><path d="M16 10l1.800 3.800 4.200.5-3.100 2.900.8 4.100-3.700-2-3.700 2 .8-4.100-3.100-2.900 4.200-.5z" fill="#35b6f0" stroke="#4a2710" stroke-width="1.600" stroke-linejoin="round"/>'),x2:Ue(32,'<path d="M16 2.500l3.900 8.300 9.100 1.100-6.700 6.300 1.700 9-8-4.400-8 4.400 1.700-9L3 11.900l9.100-1.100z" fill="#ffc928" stroke="#4a2710" stroke-width="2.400" stroke-linejoin="round"/><text x="16" y="20.500" text-anchor="middle" font-family="Lilita,sans-serif" font-size="10.500" fill="#4a2710">x2</text>'),spring:Ue(32,'<path d="M9 27h14M9 21.500l14-3.500M9 16l14-3.500M9 10.500 23 7" stroke="#4a2710" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M9 27h14M9 21.500l14-3.500M9 16l14-3.500M9 10.500 23 7" stroke="#55d86a" stroke-width="2.800" stroke-linecap="round" fill="none"/>'),fly:Ue(32,'<path d="M16 21v8" stroke="#4a2710" stroke-width="2" stroke-linecap="round"/><ellipse cx="10" cy="12" rx="6.500" ry="8" fill="#ff4b5c" stroke="#4a2710" stroke-width="2.200"/><ellipse cx="22" cy="12" rx="6.500" ry="8" fill="#35c6f0" stroke="#4a2710" stroke-width="2.200"/><ellipse cx="16" cy="13.500" rx="6.500" ry="8" fill="#ffd23f" stroke="#4a2710" stroke-width="2.200"/>')},xm=vm,si=n=>Math.floor(n).toLocaleString("en-US"),fi=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),fh=(n,t="")=>`<span class="av ${t}" style="background:${n.color}">${fi((n.name||"?").trim().charAt(0).toUpperCase())}</span>`,_m=n=>{let t=document.createElement("template");return t.innerHTML=n.trim(),t.content.firstElementChild},dh=class{constructor(t,e){this.root=t,this.app=e,this.cache={},this.pwEls={},this.thumbs={},this.shopTab="hats",this.sel=null,this.toastT=0,t.insertAdjacentHTML("beforeend",`
<div id="vig"></div>
<div id="home" class="screen">
  <div class="topbar"><button class="chip tap" data-act="players" id="who"></button><div class="tr2"><div class="chip purse" id="purse"></div><button class="btn round cream gear" data-act="settings" aria-label="Settings">${Zt.gear}</button></div></div>
  <div class="logoP">${xm}</div>
  <div class="left"><button class="daily tap" data-act="daily"></button><button class="wpill tap" data-act="world"></button></div>
  <div class="col">
    ${xm}
    <div class="best" id="best"></div>
    <div class="seg tap" id="modes">${Object.values(Yi).map(i=>`<button data-act="mode" data-m="${i.id}" class="m-${i.id}">${i.name}</button>`).join("")}</div>
    <button class="btn green huge" data-act="play">${Zt.play}PLAY</button>
    <div class="inl"><button class="wpill tap" data-act="world"></button><button class="daily tap" data-act="daily"></button></div>
    <div class="row">
      <div class="cap"><button class="btn round pink" data-act="shop" aria-label="Shop">${Zt.hat}</button>Shop</div>
      <div class="cap"><button class="btn round green" data-act="village" aria-label="Capy Village">${Zt.village}</button>Village</div>
      <div class="cap"><button class="btn round" data-act="races" aria-label="Races and top runs">${Zt.flag}</button>Races</div>
      <div class="cap"><button class="btn round blue" data-act="goals" aria-label="Goals">${Zt.goal}</button>Goals</div>
    </div>
  </div>
</div>
<div id="hud" class="screen">
  <div class="tl"><button class="btn round cream" data-act="pause" aria-label="Pause">${Zt.pause}</button><div id="hearts"></div></div>
  <div class="tr"><div id="score" class="ol">0</div><div class="ocount ol">${Zt.orange}<span id="ocount">0</span></div><div class="ocount bc ol hide" id="bwrap">${Zt.baby}<span id="bcount">0</span></div><div id="mult" class="ol hide">x2</div></div>
  <div id="pill" class="hide"></div><div id="tag" class="hide"></div>
  <div id="powers"></div>
  <div id="toast"></div>
  <div id="hint" class="hide"><div class="hand">${Zt.hand}</div><div class="t ol"></div></div>
  <div id="count" class="ol hide"></div>
</div>
<div id="shop">
  <button class="btn round cream back" data-act="shopClose" aria-label="Back">${Zt.back}</button>
  <div class="chip purse" id="purse2"></div>
  <div class="wearing ol" id="wearing"></div>
  <div class="panel">
    <div class="tabs"><button data-act="tab" data-t="hats">Hats</button><button data-act="tab" data-t="skins">Colors</button><button data-act="tab" data-t="boosts">Boosts</button></div>
    <div class="body"><div id="shopBody"></div></div>
    <div class="buybar" id="buybar"></div>
  </div>
</div>
<div id="village"><button class="btn round cream back" data-act="villageClose" aria-label="Back">${Zt.back}</button><div class="vtitle ol">Capy Village</div><div class="vcard panel" id="vcard"></div><div id="vname" class="hide"></div></div>
<div id="offer" class="dim clear"><div class="obox"><div class="oring"><b class="ol" id="otime">5</b></div><h2 class="ol">Second Chance!</h2><button class="btn green huge" data-act="revive">${Zt.heart}Keep Going</button><button class="btn cream small" data-act="giveUp">Finish run</button></div></div>
<div id="wipe"><div>${Zt.baby}</div></div>
<div id="modal" class="dim"><div class="panel" id="modalPanel"></div></div>
<div id="over" class="dim clear"><div class="panel" id="overPanel"></div></div>`),this.$=i=>t.querySelector("#"+i),t.addEventListener("click",i=>{let s=i.target.closest("[data-act]");!s||s.disabled||this.act(s.dataset.act,s)}),t.addEventListener("input",i=>{i.target.id==="pname"&&(i.target.value=i.target.value.replace(/[^\p{L}\p{N} .'-]/gu,"").slice(0,10))}),t.addEventListener("keydown",i=>{i.target.id==="pname"&&(i.stopPropagation(),i.key==="Enter"&&(i.preventDefault(),this.act("pCreate")))})}act(t,e){let i=this.app,s=i.sound,r=dt.me,a=()=>s.sfx("click");switch(t){case"play":i.play();break;case"daily":i.play({daily:!0});break;case"race":this.closeModal(),i.play({race:+e.dataset.i});break;case"world":this.nextWorld();break;case"village":a(),this.closeOver(),this.openVillage();break;case"villageClose":s.sfx("back"),this.closeVillage();break;case"races":a(),this.raceTab="race",this.races();break;case"rtab":a(),this.raceTab=e.dataset.t,this.races();break;case"revive":this.closeOffer(),i.game.revive();break;case"giveUp":a(),this.closeOffer(),i.game.finish();break;case"gfx":a(),dt.data.gfx=+e.dataset.v,dt.write(),i.applyGfx(),this.settings();break;case"calm":dt.data.calm=!dt.data.calm,dt.write(),i.game.calm=dt.data.calm,e.classList.toggle("on",dt.data.calm),a();break;case"pause":a(),i.pause();break;case"resume":a(),this.closeModal(),i.resume();break;case"restart":a(),this.closeModal(),this.closeOver(),i.again();break;case"again":this.closeOver(),i.again();break;case"quit":a(),this.closeModal(),this.closeOver(),i.home();break;case"mode":a(),r.mode=e.dataset.m,dt.write(),this.refreshHome();break;case"shop":a(),this.closeOver(),this.openShop();break;case"shopClose":s.sfx("back"),this.closeShop();break;case"tab":a(),this.shopTab=e.dataset.t,this.sel=null,this.renderShop();break;case"pick":a(),this.sel=e.dataset.id,this.preview(),this.renderShop(!0);break;case"buy":this.buy();break;case"wear":this.wear();break;case"upg":this.upgrade(e.dataset.id);break;case"goals":a(),this.goals();break;case"settings":a(),this.settings();break;case"close":if(s.sfx("back"),this.closeModal(),this.afterClose){let o=this.afterClose;this.afterClose=null,o()}break;case"music":a(),dt.data.music=!dt.data.music,dt.write(),s.setMusic(dt.data.music),e.classList.toggle("on",dt.data.music);break;case"sfx":dt.data.sfx=!dt.data.sfx,dt.write(),s.setSfx(dt.data.sfx),e.classList.toggle("on",dt.data.sfx),a();break;case"players":a(),this.players();break;case"pSel":a(),dt.select(+e.dataset.i),i.applyLook(),this.closeModal(),this.refreshHome(),i.game.capy.happy();break;case"pNew":a(),this.newPlayer(!0);break;case"pColor":a(),this.pcolor=e.dataset.c;for(let o of this.$("modalPanel").querySelectorAll(".colors button"))o.classList.toggle("on",o===e);break;case"pCreate":this.createPlayer();break;case"pDel":a(),this.confirmDelete(+e.dataset.i);break;case"pDelYes":s.sfx("back"),dt.removeProfile(+e.dataset.i),i.applyLook(),dt.me?(this.players(),this.refreshHome()):this.newPlayer(!1);break}}screen(t){for(let e of["home","hud"])this.$(e).classList.toggle("on",e===t);this.$("vig").classList.toggle("on",t==="hud")}homeBox(t){let e=this.root.querySelector(".logoP .logo"),i=this.root.querySelector("#best"),s=window.innerHeight;if(!e||!i||!s)return;let r=e.getBoundingClientRect().bottom/s,a=i.getBoundingClientRect().top/s;a-r>.08?t.box=[r,a]:t.box=[Math.max(.1,a-.2),a]}splash(t){let e=document.querySelector("#splash .bar i");e&&(e.style.width=Math.round(4+t*96)+"%")}trouble(){let t=document.querySelector("#splash p");t&&(t.innerHTML='Some pictures did not arrive. Check the internet, then <button class="btn small" onclick="location.reload()" style="pointer-events:auto">Try again</button>')}hideSplash(){let t=document.getElementById("splash");t&&(t.classList.add("out"),setTimeout(()=>t.remove(),600))}refreshHome(){let t=dt.me;if(!t)return;this.$("who").innerHTML=`${fh(t)}<span><span class="nm">${fi(t.name)}</span><small>Tap to switch</small></span>`,this.purse();let e=t.best[t.mode]||0;this.$("best").innerHTML=e?`Best <b>${si(e)}</b>`:"Ready to run?";for(let r of this.$("modes").children)r.classList.toggle("on",r.dataset.m===t.mode);let i=lo(t);this.root.querySelectorAll(".daily").forEach(r=>{r.classList.toggle("done",i.done),r.innerHTML=`${Zt.cal}<span><b>${i.done?"Daily Dash done!":"Daily Dash"}</b><small>${i.done?`${i.streak} day${i.streak===1?"":"s"} in a row. Back tomorrow!`:fi(i.text)}</small></span>${i.done?`<span class="ck">${Zt.check}</span>`:`<span class="rew">+${i.reward}${Zt.orange}</span>`}`});let s=t.worlds.reduce((r,a)=>r+a,0);this.root.querySelectorAll(".wpill").forEach(r=>{r.innerHTML=`${Zt.map}<span>Start: <b>${t.start>3||t.surprise?"Surprise!":io[Mn[t.start]]}</b></span>${s>1?"<i>&#9654;</i>":""}`})}nextWorld(){let t=dt.me,e=[0,1,2,3].filter(o=>t.worlds[o]),i=this.app.sound;if(e.length<2){i.sfx("nope"),this.modal('<h2>More Worlds</h2><p>Run all the way to a new world and you can start there next time. There are four to find!</p><div class="btns"><button class="btn green" data-act="close">OK</button></div>');return}i.sfx("click");let s=[...e,9],r=t.surprise?9:t.start,a=s[(s.indexOf(r)+1)%s.length];t.surprise=a===9,a!==9&&(t.start=a),dt.write(),this.refreshHome()}purse(){let t=dt.me;if(!t)return;let e=`${Zt.orange}<span>${si(t.coins)}</span>`;this.$("purse").innerHTML=e,this.$("purse2").innerHTML=e}hudStart(t){this.cache={},this.$("powers").innerHTML="",this.$("toast").innerHTML="",this.pwEls={},this.$("hearts").innerHTML=t.lives>1?Zt.heart.repeat(t.lives):"",this.$("score").textContent="0",this.$("ocount").textContent="0",this.$("mult").classList.add("hide"),this.$("hint").classList.add("hide"),this.$("bwrap").classList.add("hide"),this.$("pill").classList.add("hide"),this.$("tag").classList.add("hide"),this.$("count").classList.add("hide")}hud(t){let e=this.cache,i=Math.floor(t.score);if(e.s!==i&&(e.s=i,this.$("score").textContent=si(i)),e.o!==t.coinsRun&&(e.o=t.coinsRun,this.$("ocount").textContent=si(t.coinsRun)),e.b!==t.found.length&&(e.b=t.found.length,this.$("bcount").textContent=e.b,this.$("bwrap").classList.toggle("hide",!e.b)),t.gh){let r=Math.round(t.gh.end&&t.gh.rel<0?t.run-t.gh.dist:t.gh.rel),a=t.passed?"P"+Math.floor((t.run-t.gh.dist)/5):r;e.p!==a&&(e.p=a,this.pill(t.passed?`You beat ${fi(t.gh.nice)}!`:r>1?`${fi(t.gh.name)} is ${r} m ahead`:r<-1?`You lead by ${-r} m`:"Neck and neck!",r<=1||t.passed?"good":""))}else if(t.daily&&!t.daily.done){let r=t.daily,a=Math.floor(r.stat==="score"?t.score:r.stat==="dist"?t.run:r.stat==="coins"?t.coinsRun:t.stats[r.stat]);e.p!==a&&(e.p=a,a>=r.target&&!e.dd&&(e.dd=1,this.toast(`Daily done! +${r.reward}`,"win"),this.app.sound.sfx("goal")),this.pill(a>=r.target?"Daily Dash done!":`${fi(r.text)}: ${si(a)} / ${si(r.target)}`,a>=r.target?"good":""))}let s=t.pw.x2>0;if(e.x2!==s&&(e.x2=s,this.$("mult").classList.toggle("hide",!s)),e.l!==t.lives&&t.mode.lives>1){e.l=t.lives;let r=this.$("hearts").children;for(let a=0;a<r.length;a++)r[a].classList.toggle("off",a>=t.lives)}for(let r of Zs){let a=t.pw[r]>0,o=this.pwEls[r];if(a&&!o&&(o=_m(`<div class="pw"><div class="ring"></div><div class="in">${uh[r]}</div></div>`),this.pwEls[r]=o,this.$("powers").appendChild(o)),!a&&o){o.remove(),this.pwEls[r]=null;continue}if(a){let l=Math.round(t.pw[r]/t.pwMax[r]*60);o._f!==l&&(o._f=l,o.firstChild.style.background=`conic-gradient(#${es[r].color.toString(16).padStart(6,"0")} ${l*6}deg, rgba(255,246,220,.55) 0)`)}}}pill(t,e){let i=this.$("pill");i.className=e||"",i.innerHTML=t}tag(t,e,i){let s=this.$("tag");if(!t){this.cache.tg&&(this.cache.tg=null,s.classList.add("hide"));return}this.cache.tg!==t&&(this.cache.tg=t,s.textContent=t,s.classList.remove("hide")),s.style.transform=`translate(-50%,-100%) translate(${e.toFixed(1)}px,${i.toFixed(1)}px)`}toast(t,e,i){let s=this.$("toast"),r=e==="baby"?Zt.baby:i&&uh[i]?uh[i]:"";for(;s.children.length>1;)s.firstChild.remove();let a=_m(`<div class="ol ${e||""}">${r}${fi(t)}</div>`);s.appendChild(a),setTimeout(()=>a.remove(),2200)}offer(){this.$("offer").classList.add("on");let t=5,e=()=>{if(this.$("offer").classList.contains("on")){if(!document.hidden&&(this.$("otime").textContent=Math.ceil(t),this.$("offer").querySelector(".oring").style.background=`conic-gradient(#5ccc3c ${t*72}deg, rgba(255,246,220,.5) 0)`,Math.abs(t-Math.round(t))<.05&&t>.5&&this.app.sound.sfx("count"),t-=.1,t<=0)){this.closeOffer(),this.app.game.finish();return}this.offT=setTimeout(e,100)}};clearTimeout(this.offT),e()}closeOffer(){clearTimeout(this.offT),this.$("offer").classList.remove("on")}wipe(t){let e=this.$("wipe");e.classList.add("on"),setTimeout(()=>{t(),setTimeout(()=>e.classList.remove("on"),120)},260)}hint(t,e){let i=this.$("hint");if(!t){i.classList.add("hide");return}i.className=t,i.querySelector(".t").textContent=t==="side"?"Swipe left or right!":t==="jump"?"Swipe up to jump!":"Swipe down to slide!",i.querySelector(".hand").style.visibility=e?"visible":"hidden"}countdown(t){let e=this.$("count"),i=this.app.sound,s=3;e.classList.remove("hide");let r=()=>{if(s===0){e.classList.add("hide"),e.innerHTML="",t();return}e.innerHTML=`<span>${s}</span>`,i.sfx(s===1?"countgo":"count"),s--,this.cdT=setTimeout(r,620)};clearTimeout(this.cdT),r()}cancelCountdown(){clearTimeout(this.cdT),this.$("count").classList.add("hide")}modal(t,e=!0){this.$("modalPanel").innerHTML=(e?`<button class="btn round cream x" data-act="close" aria-label="Close">${Zt.x}</button>`:"")+t,this.$("modal").classList.add("on")}closeModal(){this.$("modal").classList.remove("on")}get modalOpen(){return this.$("modal").classList.contains("on")}closeOver(){this.$("over").classList.remove("on"),this.closeOffer()}pauseMenu(){let t=dt.data;this.modal(`<h2>Paused</h2>
      <div class="body">
        <div class="card tog"><h3>Music</h3><button class="sw ${t.music?"on":""}" data-act="music" aria-label="Music"></button></div>
        <div class="card tog"><h3>Sounds</h3><button class="sw ${t.sfx?"on":""}" data-act="sfx" aria-label="Sounds"></button></div>
      </div>
      <div class="btns"><button class="btn green" data-act="resume">${Zt.play}Keep Going</button></div>
      <div class="btns"><button class="btn cream small" data-act="restart">${Zt.retry}Start Over</button><button class="btn cream small" data-act="quit">${Zt.home}Home</button></div>`,!1)}goals(){let t=dt.me,e=t.goals.map(i=>{let s=pm(i),r=Math.min(i.prog,s);return`<div class="card"><div class="grow"><h3>${fi(wf(i))}</h3><div class="prog"><i style="width:${Math.round(r/s*100)}%"></i></div><small>${si(r)} / ${si(s)}</small></div><div class="rew">+${mm(i)}${Zt.orange}</div></div>`}).join("");this.modal(`<h2>Goals</h2><p>Finish a goal to win bonus oranges. A new one pops up each time.</p><div class="body">${e||'<div class="empty">You finished every goal. Amazing!</div>'}</div><p>Goals finished: ${t.goalsDone}</p>`)}races(){let t=dt.me,e=this.raceTab,i=`<div class="tabs"><button data-act="rtab" data-t="race" class="${e==="race"?"on":""}">Race a Run</button><button data-act="rtab" data-t="top" class="${e==="top"?"on":""}">Top Runs</button></div>`;if(e==="top"){let a=dt.data.top.map((o,l)=>`<div class="card"><div class="rank r${l+1}">${l+1}</div>${fh(o)}<div class="grow"><h3>${fi(o.name)}</h3><span class="tag ${o.mode}">${Yi[o.mode]?Yi[o.mode].name:""}</span></div><div class="sc">${si(o.score)}</div></div>`).join("");this.modal(`<h2>Top Runs</h2>${i}<div class="body">${a||'<div class="empty">No runs yet. Go set the first score!</div>'}</div>`);return}let s=dt.races(t.mode),r=s.map(a=>`<div class="card">${fh(a.p)}<div class="grow"><h3>${a.p===t?"Your best run":fi(a.p.name)}</h3><small>${si(a.r.dist)} m from ${io[Mn[a.r.start]]}</small></div><button class="btn small green" data-act="race" data-i="${a.i}">${Zt.flag}Race</button></div>`).join("");this.modal(`<h2>Races</h2>${i}<p>Run side by side with a see-through copy of someone's best ${Yi[t.mode].name} run.</p><div class="body">${r||`<div class="empty">Nothing to race in ${Yi[t.mode].name} yet. Finish a run and it will wait here!</div>`}</div>`)}settings(){let t=dt.data;this.modal(`<h2>Settings</h2>
      <div class="body">
        <div class="card tog"><h3>Music</h3><button class="sw ${t.music?"on":""}" data-act="music" aria-label="Music"></button></div>
        <div class="card tog"><h3>Sounds</h3><button class="sw ${t.sfx?"on":""}" data-act="sfx" aria-label="Sounds"></button></div>
        <div class="card tog"><div><h3>Calm Camera</h3><small>No shaking, tilting or slow motion</small></div><button class="sw ${t.calm?"on":""}" data-act="calm" aria-label="Calm camera"></button></div>
        <div class="card gx"><div><h3>Graphics</h3><small>${t.gfx<0?`Auto picks what runs smoothly (now ${Za[this.app.level].name})`:"Smooth is lightest, Best is prettiest"}</small></div><div class="gseg">${[[-1,"Auto"],...Za.map((e,i)=>[i,e.name])].map(([e,i])=>`<button data-act="gfx" data-v="${e}" class="${t.gfx===e?"on":""}">${i}</button>`).join("")}</div></div>
        <div class="swipes">
          <div class="card">${Zt.lr}<h3>Swipe sideways</h3><small>Change lanes</small></div>
          <div class="card">${Zt.up}<h3>Swipe up</h3><small>Jump</small></div>
          <div class="card">${Zt.down}<h3>Swipe down</h3><small>Slide under</small></div>
          <div class="card">${Zt.heart}<h3>Easy mode</h3><small>3 hearts and a slower run</small></div>
        </div>
        <p><small>Everything is saved on this device only. 3D by three.js. Fonts: Lilita One and Nunito.</small></p>
      </div>`)}players(){let t=dt.data,e=t.profiles.map((s,r)=>`<div class="pl ${r===t.cur?"on":""}" data-act="pSel" data-i="${r}" role="button">${fh(s)}<span>${fi(s.name)}</span><small>Best ${si(Math.max(s.best.easy,s.best.normal,s.best.fast))}</small><button class="del" data-act="pDel" data-i="${r}" aria-label="Delete ${fi(s.name)}">${Zt.trash}</button></div>`).join(""),i=t.profiles.length<6?'<div class="pl add" data-act="pNew" role="button"><span class="av">+</span><span>New player</span></div>':"";this.modal(`<h2>Who's Playing?</h2><div class="body"><div class="plist">${e}${i}</div></div>`)}newPlayer(t){this.pcolor=hh[dt.data.profiles.length%hh.length],this.modal(`<h2>${dt.data.profiles.length?"New Player":"Welcome!"}</h2>
      <p>${dt.data.profiles.length?"Type a name and pick a color.":"What's your name, runner?"}</p>
      <div class="field"><input id="pname" type="text" maxlength="10" placeholder="Your name" autocomplete="off" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="done"></div>
      <div class="colors">${hh.map(e=>`<button data-act="pColor" data-c="${e}" style="background:${e}" class="${e===this.pcolor?"on":""}" aria-label="Color"></button>`).join("")}</div>
      <div class="btns"><button class="btn green" data-act="pCreate">Let's Go!</button></div>`,t),this.afterClose=t?()=>this.players():null}createPlayer(){let t=this.$("modalPanel").querySelector("#pname"),e=(t?t.value:"").trim().slice(0,10)||"Player "+(dt.data.profiles.length+1);t&&t.blur(),dt.addProfile(e,this.pcolor),this.afterClose=null,this.app.sound.sfx("goal"),this.app.applyLook(),this.closeModal(),this.refreshHome(),this.app.game.capy.happy(),this.app.onReady()}confirmDelete(t){let e=dt.data.profiles[t];this.modal(`<h2>Delete ${fi(e.name)}?</h2><p>${fi(e.name)}'s oranges, hats and scores will be gone for good.</p><div class="btns"><button class="btn green" data-act="players">Keep</button><button class="btn pink" data-act="pDelYes" data-i="${t}">${Zt.trash}Delete</button></div>`,!1)}gameOver(t,e){let i=this.app.sound,s=dt.me,r=t.race&&t.race.won?"You Win!":t.cause==="caught"||t.cause==="gus"?"Gus Got You!":t.cause==="fall"?"Down You Go!":t.cause==="steam"?"Too Hot!":["Bonk!","Oof!","Whoops!","So Close!"][Math.floor(Math.random()*4)],a=e.done.map((_,b)=>`<div class="card" style="animation-delay:${.9+b*.25}s"><span class="ck">${Zt.check}</span><div class="grow"><h3>${fi(_.text)}</h3><small>Goal complete!</small></div><div class="rew">+${_.reward}${Zt.orange}</div></div>`).join(""),o=(_,b,y,M,w)=>`<div class="card" style="animation-delay:${w}s"><span class="ic">${_}</span><div class="grow"><h3>${b}</h3><small>${y}</small></div>${M?`<div class="rew">+${M}${Zt.orange}</div>`:""}</div>`,l=(t.babies||[]).map(_=>fi(_.name)),c=l.length>1?l.slice(0,-1).join(", ")+" and "+l[l.length-1]:l[0],h=s.babies.length,u=l.length&&jr(h)>jr(h-l.length),f=(t.race?o(Zt.flag,t.race.won?`You beat ${fi(t.race.nice)}!`:`${fi(t.race.name)} got ${si(t.race.dist-t.dist)} m further`,t.race.won?`By ${si(t.dist-t.race.dist)} m`:"So close. Race again!",0,.5):"")+(e.daily?o(Zt.cal,"Daily Dash done!",`${e.daily.streak} day${e.daily.streak===1?"":"s"} in a row`,e.daily.reward,.6):"")+(l.length?o(Zt.baby,`You rescued ${c}!`,u?`New in your village: ${xf[jr(h)]}`:`${h} ${h===1?"baby lives":"babies live"} in your village`,0,.7):"");this.$("overPanel").innerHTML=`<h2>${r}</h2>
      ${e.best?'<div class="ribbon">New Best!</div>':""}
      <div class="bigscore" id="bigscore">0</div>
      <div class="stats">
        <div class="stat"><b>${Zt.orange}+${si(t.coins)}</b><small>Oranges</small></div>
        <div class="stat"><b>${si(t.dist)} m</b><small>Distance</small></div>
        <div class="stat"><b>${si(Math.max(e.prevBest,t.score))}</b><small>Best (${Yi[t.mode].name})</small></div>
      </div>
      ${a||f?`<div class="gdone">${f}${a}</div>`:""}
      <div class="btns"><button class="btn green huge" data-act="again">${Zt.retry}AGAIN</button></div>
      <div class="btns"><button class="btn cream small" data-act="quit">${Zt.home}Home</button>${l.length?`<button class="btn blue small" data-act="village">${Zt.village}Village</button>`:""}<button class="btn pink small" data-act="shop">${Zt.hat}Shop</button></div>`,this.$("over").classList.add("on");let d=this.$("bigscore"),m=performance.now(),x=Math.min(1100,400+t.score*.4),p=-1,g=_=>{let b=Math.min(1,(_-m)/x),y=Math.round(t.score*(1-Math.pow(1-b,3)));d.textContent=si(y);let M=Math.floor(b*14);M!==p&&b<1&&(p=M,i.sfx("tick",M)),b<1&&this.$("over").classList.contains("on")?requestAnimationFrame(g):b>=1&&(i.sfx(e.best||t.race&&t.race.won?"best":e.done.length||e.daily?"goal":"power"),(e.best||t.race&&t.race.won)&&this.app.celebrate())};requestAnimationFrame(g)}openVillage(){this.app.game.state!=="home"&&this.app.home(!0),this.screen(null),this.$("village").classList.add("on"),this.app.game.view="village",this.app.sound.music("menu"),this.villageCard()}villageCard(){let t=dt.me.babies.length,e=jr(t),i=ao[e+1],s=ao[e];this.$("vcard").innerHTML=`<div class="vrow">${Zt.baby}<div class="grow"><h3>${t?`${t} ${t===1?"baby lives":"babies live"} here`:"No babies yet"}</h3><small>${t?"Tap one to say hello. Drag to look around.":"Find lost babies on your runs and bring them home!"}</small></div></div>${i?`<div class="prog"><i style="width:${Math.round((t-s)/(i-s)*100)}%"></i></div><small>${i-t} more for: <b>${xf[e+1]}</b></small>`:"<small>The village is complete. Every baby still wants a home!</small>"}`}closeVillage(){this.$("village").classList.remove("on"),this.$("vname").classList.add("hide"),this.app.game.view="home",this.screen("home"),this.refreshHome()}babyName(t,e,i){let s=this.$("vname");s.textContent=t,s.classList.remove("hide"),s.style.transform=`translate(-50%,-100%) translate(${e.toFixed(0)}px,${i.toFixed(0)}px)`}openShop(){this.fromOver=this.app.game.state!=="home",this.fromOver&&this.app.home(!0),this.screen(null),this.$("shop").classList.add("on"),this.app.game.view="shop",this.sel=null,this.renderShop()}closeShop(){this.$("shop").classList.remove("on"),this.app.game.view="home",this.app.applyLook(),this.screen("home"),this.refreshHome()}thumb(t,e){let i=t+":"+e;return this.thumbs[i]||(this.thumbs[i]=this.app.thumb(t,e)),this.thumbs[i]}renderShop(t){let e=dt.me,i=this.$("shopBody"),s=this.shopTab,r=t?i.parentNode.scrollTop:0;for(let a of this.$("shop").querySelectorAll(".tabs button"))a.classList.toggle("on",a.dataset.t===s);if(this.purse(),s==="boosts")i.className="",i.innerHTML=Zs.map(a=>{let o=e.up[a]||0,l=o>=Jr.length,c=l?0:Jr[o];return`<div class="card boost" style="margin-bottom:calc(var(--u)*1.2)"><div class="ic">${uh[a]}</div><div class="grow"><h3>${es[a].name}</h3><small>${es[a].desc}. Lasts ${nh(a,o).toFixed(0)} seconds.</small><div class="pips">${[0,1,2,3,4].map(h=>`<i class="${h<=o?"on":""}"></i>`).join("")}</div></div>
          ${l?'<button class="btn small gray" disabled>MAX</button>':`<button class="btn small ${e.coins>=c?"green":"gray"}" data-act="upg" data-id="${a}">${Zt.orange}${si(c)}</button>`}</div>`}).join(""),this.$("buybar").innerHTML="",this.$("wearing").textContent="";else{let a=s==="hats"?Qr:_s,o=s==="hats"?e.hats:e.skins,l=s==="hats"?e.hat:e.skin;this.sel||(this.sel=l),i.className="grid",i.innerHTML=a.map(c=>{let h=o.includes(c.id);return`<div class="item ${c.id===this.sel?"sel":""} ${h?"":"locked"}" data-act="pick" data-id="${c.id}" role="button"><img alt="" src="${this.thumb(s==="hats"?"hat":"skin",c.id)}">${fi(c.name)}${h?`<span class="pr own">${c.id===l?"Wearing":"Yours"}</span>`:`<span class="pr">${Zt.orange}${si(c.price)}</span>`}${c.id===l?`<span class="badge">${Zt.check}</span>`:""}</div>`}).join(""),this.buybar()}i.parentNode.scrollTop=r}buybar(){let t=dt.me,e=this.shopTab,i=e==="hats"?Qr:_s,s=i.find(o=>o.id===this.sel),r=(e==="hats"?t.hats:t.skins).includes(s.id),a=(e==="hats"?t.hat:t.skin)===s.id;this.$("wearing").textContent=s.name,this.$("buybar").innerHTML=a?`<button class="btn gray" disabled>${Zt.check}Wearing</button>`:r?'<button class="btn green" data-act="wear">Wear It</button>':t.coins>=s.price?`<button class="btn" data-act="buy">Get it ${Zt.orange}${si(s.price)}</button>`:`<button class="btn gray" disabled>Need ${si(s.price-t.coins)} more ${Zt.orange}</button>`}preview(){let t=this.app.game.capy,e=dt.me;this.shopTab==="hats"?t.setHat(this.sel):this.shopTab==="skins"&&t.setSkin(this.sel),t.happy()}wear(){let t=dt.me;this.shopTab==="hats"?t.hat=this.sel:t.skin=this.sel,dt.write(),this.app.sound.sfx("power"),this.app.game.capy.happy(),this.renderShop(!0)}buy(){let t=dt.me,e=this.shopTab,i=(e==="hats"?Qr:_s).find(s=>s.id===this.sel);if(t.coins<i.price){this.app.sound.sfx("nope");return}t.coins-=i.price,(e==="hats"?t.hats:t.skins).push(i.id),e==="hats"?t.hat=i.id:t.skin=i.id,dt.write(),this.app.sound.sfx("buy"),this.app.game.capy.happy(),this.app.celebrate(),this.renderShop(!0)}upgrade(t){let e=dt.me,i=e.up[t]||0;if(!(i>=Jr.length)){if(e.coins<Jr[i]){this.app.sound.sfx("nope");return}e.coins-=Jr[i],e.up[t]=i+1,dt.write(),this.app.sound.sfx("buy"),this.renderShop(!0)}}};var Kr=/[?&]test/.test(location.search),Ny=()=>new Promise(n=>Kr?n():requestAnimationFrame(()=>n())),ym=["Getting the oranges ready...","Brushing the capybara...","Filling the hot springs...","Lighting the lanterns...","Tip: swipe down in the air to land fast","Tip: you can duck right under Gus","Tip: babies you rescue come to live in your village","Tip: steam always leaves one lane open","Tip: dodge at the last second for a bonus"],Ss={get:()=>{try{return localStorage.getItem("capy-live")==="1"}catch{return!1}},set:n=>{try{localStorage.setItem("capy-live",n?"1":"0")}catch{}}},Uy={b_pond:.5,b_pond2:.5,v_garden:.35,v_bridge:.6,b_bridge:.5,j_gorge:.8,v_onsen:.3,home:.25},Sf=class{constructor(){this.sound=new ch,dt.load(),this.sound.musicOn=dt.data.music,this.sound.sfxOn=dt.data.sfx,this.canvas=document.getElementById("c"),this.ui=new dh(document.getElementById("ui"),this),this.v=new D,Ss.get()&&!Kr&&(dt.data.fall=Math.min(3,(dt.data.fall||0)+1),dt.data.lv=Math.max(0,(dt.data.lv??2)-1),dt.data.gfx>1&&(dt.data.gfx=-1),dt.write()),Ss.set(!document.hidden),this.level=dt.data.gfx>=0?dt.data.gfx:dt.data.lv??2,window.__small=!!dt.data.fall||Math.max(screen.width,screen.height)<=1024&&navigator.maxTouchPoints>0,$s(this.level),this.game=new lh(this.canvas,{sfx:(t,e)=>this.sound.sfx(t,e),step:t=>this.sound.foot(t),toast:(t,e,i)=>this.ui.toast(t,e,i),hint:(t,e)=>this.ui.hint(t,e),hud:t=>this.ui.hud(t),over:t=>this.over(t),offer:()=>this.ui.offer(),ride:()=>{},music:t=>this.sound.music(t?"run":null),biome:t=>{this.sound.world=t},tag:(t,e,i,s,r)=>{if(!t||r<.5||r>55){this.ui.tag(null);return}let a=this.game.screen(e,i,s,this.v);this.ui.tag(t,(a.x*.5+.5)*window.innerWidth,(.5-a.y*.5)*window.innerHeight)}}),this.game.calm=dt.data.calm,this.game.stage=0,this.last=0,this.acc=0,this.frames=0,this.ready=!1,this.airT=0,this.frame=this.frame.bind(this),this.bind()}async boot(){this.onResize();let t=document.querySelector("#splash p"),e=0,i=setInterval(()=>{t&&(t.textContent=ym[++e%ym.length])},2300);try{await Promise.race([Promise.all([document.fonts.load("20px Lilita"),document.fonts.load("800 16px Nunito")]),new Promise(s=>setTimeout(s,1500))])}catch{}try{await this.game.load(s=>this.ui.splash(s),Ny)}catch(s){throw clearInterval(i),this.ui.trouble(s),s}Rt.onLevel=()=>{for(let s of this.game.everyCapy())s.setShells()},!Kr&&dt.data.gfx<0&&dt.data.lvV!==2&&!dt.data.fall&&this.measure(),this.applyLook(),this.game.goHome(),this.onResize(),this.game.update(.016),this.game.snapCamera(),this.game.render(),clearInterval(i),this.ui.screen("home"),this.ui.refreshHome(),this.ui.hideSplash(),dt.me?this.onReady():this.ui.newPlayer(!1),this.ready=!0,Kr||requestAnimationFrame(s=>{this.last=s,this.frame(s)})}onReady(){this.ui.screen("home"),this.ui.refreshHome(),this.ui.homeBox(this.game),this.sound.music("menu")}measure(){let t=this.game,e=Rt.renderer.getContext(),i=new Uint8Array(4),s=()=>{t.update(.016),t.render(),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,i)};$s(2),this.onResize(),t.goHome();for(let o=0;o<3;o++)s();let r=performance.now();for(let o=0;o<8;o++)s();let a=(performance.now()-r)/8*1.2;this.ms=a,this.level=a<8.5?3:a<14?2:a<20?1:0,$s(this.level),dt.data.lv=this.level,dt.data.lvV=2,dt.write()}applyGfx(){this.level=dt.data.gfx>=0?dt.data.gfx:dt.data.lv??2,_e.scale=1,this.capped=!1,$s(this.level),this.onResize()}adapt(t){let e=this.game;if(dt.data.gfx>=0||this.capped||e.state!=="run"||e.paused||e.frozen||e.slowT>0){this.acc=this.frames=0;return}if(this.acc+=t,++this.frames<100)return;let i=this.acc/this.frames;if(this.acc=this.frames=0,i<.02){this.lastAvg=0;return}if(this.lastAvg&&i>this.lastAvg*.94){_e.scale=this.was.scale,this.was.level!==this.level&&(this.level=this.was.level,$s(this.level)),this.onResize(),this.capped=!0;return}if(this.lastAvg=i,this.was={scale:_e.scale,level:this.level},_e.scale>.8)_e.scale*=.87;else if(this.level>0)this.level--,_e.scale=.9,$s(this.level),dt.data.lv=this.level;else if(_e.scale>.62)_e.scale*=.9;else{this.capped=!0;return}this.onResize()}frame(t){requestAnimationFrame(this.frame);let e=(t-this.last)/1e3;this.last=t,e>.25&&(e=.016),!this.hold&&(this.game.update(e),this.game.render(),this.adapt(e),this.air(e),this.nameTag(e))}air(t){if(this.airT-=t,this.airT>0)return;this.airT=.12;let e=this.game,i=this.sound;if(e.paused||document.hidden)return;if(e.state==="over"&&e.deadT>6){i.air(null);return}let s=e.world,r=e.dist,a=s.info(Math.max(0,r+4)),o=a.o,l=s.segAt(a.i).replace("~",""),c=e.ride&&e.ride.on?e.ride.k:null,h=0,u=0;s.spots(r,(d,m)=>{d.t==="sound"&&(h=Math.max(h,1-Math.abs(m-r-4)/42))},-24,48);for(let d of e.course.obs)d.kind==="jet"&&d.on&&!d.dead&&(u=Math.max(u,1-Math.abs(d.d-r)/17));let f=s.dark>.55;i.k=Ne(i.k,e.state==="run"?Tt((e.speed-11)/13,0,1):0,1,.12),i.danger=e.state==="run"?e.danger:0,i.air({world:e.state==="home"?"jungle":e.biome,indoor:f,speed:e.speed,water:Math.max(Uy[l]||0,o.river?.7:0,c==="log"?1.4:c==="boat"?.9:0),fall:h,hiss:u,wind:(c==="zip"?1.4:0)+(e.biome==="temple"&&!f?.5:.12)+(e.pw.fly>0?.9:0),rumble:c==="cart"&&e.grounded?1:0,zip:c==="zip"?1:0})}onResize(){let t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight);ju(t,e,window.devicePixelRatio||1),this.game.portrait=e>t*1.05,this.ui.homeBox(this.game)}applyLook(){let t=dt.me,e=this.game.capy;e.setSkin(t?t.skin:"classic"),e.setHat(t?t.hat:"yuzu"),this.game.village.set(t?t.babies:[])}celebrate(){this.game.celebrate()}play(t={}){let e=dt.me;if(!e)return;this.bank(),this.sound.unlock(),this.sound.sfx("click"),this.ui.closeModal(),this.ui.closeOver(),this.ui.cancelCountdown(),this.lastPlay=t;let i=[0,1,2,3].filter(u=>e.worlds[u]),s=e.tut?e.surprise?i[Math.floor(Math.random()*i.length)]:e.start:0,r,a=null,o=null;if(t.daily&&(a=lo(e),s=a.start,r=a.seed),t.race!==void 0&&dt.data.profiles[t.race]&&dt.data.profiles[t.race].rec[e.mode]){let u=dt.data.profiles[t.race],f=u.rec[e.mode];o={...f,name:u===e?"Past you":u.name,nice:u===e?"your best run":u.name},s=f.start,r=f.seed}let l=e.babies.length,c=()=>{this.applyLook(),this.ui.screen("hud"),this.ui.hudStart(Yi[e.mode]||Yi.normal),this.sound.world=["jungle","temple","village","bamboo"][s],this.sound.k=0,this.sound.duck(!1),this.game.startRun({mode:e.mode,tutorial:!e.tut,levels:e.up,start:s,seed:r,daily:a,race:o,babyK:a?a.babyK:1,names:u=>fm(l+u)}),h&&(this.game.update(.001),this.game.turn=0,this.game.snapCamera()),this.sound.music("run")},h=s!==0||this.game.state!=="home"||this.game.view!=="home";h&&!Kr?this.ui.wipe(c):c()}again(){let t=this.lastPlay||{},e=dt.me;this.play(t.daily&&lo(e).done?{}:t)}pause(){let t=this.game;t.state!=="run"||t.paused||(t.paused=!0,this.ui.cancelCountdown(),this.ui.pauseMenu(),this.sound.duck(!0))}resume(){this.ui.countdown(()=>{this.game.paused=!1,this.sound.duck(!1)})}bank(){let t=this.game;(t.state==="run"||t.state==="offer"||t.state==="dead")&&t.run>5&&(this.ui.closeOffer(),dt.finishRun(t.result("quit")),t.state="banked")}home(t){this.bank(),this.game.goHome(),this.applyLook(),this.sound.duck(!1),this.game.snapCamera(),t||(this.ui.screen("home"),this.ui.refreshHome()),this.sound.music("menu")}over(t){let e=dt.finishRun(t);this.game.dance=e.best||t.race&&t.race.won||!!e.daily,this.ui.screen(null),this.ui.gameOver(t,e)}shoot(t,e,i,s,r){let a=this.game,o=Rt.renderer,l=o.domElement,c=[],h=o.shadowMap.autoUpdate;this.model||(this.model=new $i("capy",{lite:!0,shadow:!1}),this.model.blob.visible=!1,Rt.scene.add(this.model.root)),this.model.setShells();let u=this.model;u.root.visible=!0,e(u),u.a.mode="idle",u.blink=9,u.blinkT=0,u.t=.4;for(let y=0;y<12;y++)u.update(.03,0);u.t=.4,u.update(0,0);for(let y of Rt.scene.children)y!==u.root&&!y.isLight&&!y.isCamera&&y!==Rt.sun.target&&y.visible&&(y.visible=!1,c.push(y));let f=[xe.dark],d=Vt.uLN.value;Vt.uLN.value=0;let m=new mi(s[6],1,.1,50);m.position.set(s[0],s[1],s[2]),m.lookAt(s[3],s[4],s[5]),o.shadowMap.autoUpdate=!1;let x=new Ht;o.getClearColor(x),i&&o.setClearColor(i,1);let p=o.getPixelRatio();r||(o.setScissorTest(!0),o.setViewport(0,0,t/p,t/p),o.setScissor(0,0,t/p,t/p));let g=Rt.sun.position.clone(),_=Rt.sun.target.position.clone();Rt.sun.position.set(-3,4,-4),Rt.sun.target.position.set(0,.6,0),Rt.sun.target.updateMatrixWorld(),o.render(Rt.scene,m);let b=this.cv||(this.cv=document.createElement("canvas"));b.width=b.height=t,b.getContext("2d").drawImage(l,0,l.height-t,t,t,0,0,t,t),r||(o.setScissorTest(!1),o.setViewport(0,0,Rt.w,Rt.h)),o.setClearColor(x,1),o.shadowMap.autoUpdate=h;for(let y of c)y.visible=!0;return u.root.visible=!1,Vt.uLN.value=d,Rt.sun.position.copy(g),Rt.sun.target.position.copy(_),Rt.sun.target.updateMatrixWorld(),b.toDataURL(r?"image/png":"image/jpeg",.9)}thumb(t,e){let i=Math.min(220,Rt.renderer.domElement.width,Rt.renderer.domElement.height);return t==="hat"?this.shoot(i,s=>{s.setSkin("classic"),s.setHat(e)},13495039,[-1.35,1.55,-2.75,0,1.02,-.62,32]):this.shoot(i,s=>{s.setSkin(e),s.setHat("none")},16771524,[-2.2,1.35,-3.2,0,.58,-.22,32])}icon(t){let e=document.createElement("canvas");e.width=e.height=1024;let i=e.getContext("2d"),s=i.createRadialGradient(512,600,60,512,600,860);s.addColorStop(0,"#fff6c8"),s.addColorStop(.35,"#ffd65a"),s.addColorStop(1,"#ff8a1f"),i.fillStyle=s,i.fillRect(0,0,1024,1024),i.fillStyle="rgba(255,255,255,0.22)";for(let l=0;l<12;l++){let c=l/12*Math.PI*2;i.beginPath(),i.moveTo(512,600),i.arc(512,600,1100,c,c+.26),i.closePath(),i.fill()}let r=new Gi(e);r.colorSpace=Ve,Rt.scene.background=r;let a=Rt.renderer;a.setPixelRatio(1),a.setSize(t,t,!1),_e.shells=48;let o=this.shoot(t,l=>{l.setSkin("classic"),l.setHat("yuzu")},null,[-1.05,1.22,-3,.02,.9,-.42,27],!0);return Rt.scene.background=null,o}nameTag(t){if(this.nt>0&&this.game.view==="village"){this.nt-=t;let e=this.nq,i=e.c.root.position,s=this.game.screen(i.x,i.y+.85,i.z+this.game.dist,this.v);this.ui.babyName(e.b.name,(s.x*.5+.5)*window.innerWidth,(.5-s.y*.5)*window.innerHeight),this.nt<=0&&this.ui.$("vname").classList.add("hide")}}bind(){let t=document.getElementById("app"),e=this.game,i=null,s=()=>Math.max(16,Math.min(40,Math.min(window.innerWidth,window.innerHeight)*.04)),r=(o,l)=>Math.abs(o)>Math.abs(l)?(e.move(o>0?1:-1),o>0?"r":"l"):l<0?(e.jump(),"u"):(e.slide(),"d");t.addEventListener("pointerdown",o=>{this.sound.unlock(),!o.target.closest("[data-act],.tap,.dim.on,#shop.on .panel,#wipe.on,input")&&(i={id:o.pointerId,x:o.clientX,y:o.clientY,x0:o.clientX,y0:o.clientY,t:performance.now(),dir:"",home:e.state==="home"})}),t.addEventListener("pointermove",o=>{if(!i||o.pointerId!==i.id)return;let l=o.clientX-i.x,c=o.clientY-i.y;if(i.home){if(e.state!=="home")return;e.dragging=!0,e.view==="village"?(e.orbit-=l*.006,e.orbitV=-l*.12):(e.spin+=l*.011,e.spinV=l*.35),i.x=o.clientX,i.y=o.clientY;return}let h=s();if(Math.max(Math.abs(l),Math.abs(c))<h)return;let u=Math.abs(l)>Math.abs(c)?l>0?"r":"l":c<0?"u":"d";u!==i.dir&&(r(l,c),i.dir=u),i.x=o.clientX,i.y=o.clientY});let a=o=>{!i||o.pointerId!==i.id||(e.dragging=!1,i.home&&e.state==="home"&&o.type==="pointerup"&&Math.hypot(o.clientX-i.x0,o.clientY-i.y0)<12&&performance.now()-i.t<400&&this.poke(o.clientX,o.clientY),i=null)};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a);for(let o of["touchmove","gesturestart","gesturechange","dblclick","contextmenu"])document.addEventListener(o,l=>{(!l.target.closest||!l.target.closest(".body,.gdone,input"))&&l.preventDefault()},{passive:!1});window.addEventListener("keydown",o=>{this.sound.unlock();let l=o.key;if(l==="ArrowLeft"||l==="a")e.move(-1);else if(l==="ArrowRight"||l==="d")e.move(1);else if(l==="ArrowUp"||l==="w"||l===" ")e.state==="home"&&e.view==="home"&&!this.ui.modalOpen&&l===" "?this.play():e.jump();else if(l==="ArrowDown"||l==="s")e.slide();else if(l==="Escape"||l==="p")e.paused?(this.ui.closeModal(),this.resume()):this.pause();else if(l==="Enter"&&e.state==="home"&&e.view==="home"&&!this.ui.modalOpen)this.play();else return;(l.startsWith("Arrow")||l===" ")&&o.preventDefault()});for(let o of["pointerup","touchend","click"])window.addEventListener(o,()=>this.sound.unlock(),{passive:!0});window.addEventListener("resize",()=>this.onResize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.onResize(),250)),window.visualViewport&&window.visualViewport.addEventListener("resize",()=>this.onResize()),document.addEventListener("visibilitychange",()=>{Ss.set(!document.hidden),document.hidden?(this.pause(),this.sound.suspend()):(this.sound.resume(),this.gone())}),window.addEventListener("pagehide",()=>{Ss.set(!1),dt.write()}),window.addEventListener("pageshow",()=>Ss.set(!document.hidden)),this.canvas.addEventListener("webglcontextlost",o=>{o.preventDefault(),this.pause(),this.gone()}),this.canvas.addEventListener("webglcontextrestored",()=>location.reload())}gone(){setTimeout(()=>{!document.hidden&&Rt.renderer&&Rt.renderer.getContext().isContextLost()&&(Ss.set(!1),location.reload())},1200)}poke(t,e){let i=this.game;if(i.view==="village"){let a=i.village.pick(t,e,window.innerWidth,window.innerHeight);if(a){a.c.happy(),this.nq=a,this.nt=2.6,this.sound.sfx("baby");let o=a.c.root.position;i.fx.hearts(o.x,.7,o.z,6);return}}let s=i.screen(0,.6,0,this.v);Math.hypot((s.x*.5+.5)*window.innerWidth-t,(.5-s.y*.5)*window.innerHeight-e)<Math.min(window.innerWidth,window.innerHeight)*.24&&(i.capy.happy(),i.fx.hearts(0,1.2,-i.dist,5),this.sound.sfx("jump"))}},tr=null;try{tr=new Sf}catch(n){let t=document.querySelector("#splash p");throw t&&(t.textContent="Capy Dash needs iPadOS 15 or newer. Please update this iPad in Settings."),Ss.set(!1),n}window.__capy=tr;window.__G=Rt;tr.boot();if("serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&!Kr){let n=!!navigator.serviceWorker.controller;window.addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").catch(()=>{})}),navigator.serviceWorker.addEventListener("controllerchange",()=>{if(!n)return;let t=setInterval(()=>{tr.ready&&tr.game.state==="home"&&tr.game.view==="home"&&!tr.ui.modalOpen&&(clearInterval(t),Ss.set(!1),dt.write(),location.reload())},800)})}})();
