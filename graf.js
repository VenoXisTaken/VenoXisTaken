var Tc=0,zo=1,Ac=2;var Os=1,Ec=2,is=3,li=0,Vt=1,an=2,Li=0,ss=1,ko=2,Zo=3,Go=4,wc=5;var Ri=100,Lc=101,Rc=102,Cc=103,Vc=104,Hc=200,Ic=201,Pc=202,Dc=203,Wo=204,Xo=205,Nc=206,Uc=207,Fc=208,Oc=209,Bc=210,zc=211,kc=212,Zc=213,Gc=214,Pr=0,Dr=1,Nr=2,Ji=3,Ur=4,Fr=5,Or=6,Br=7,qo=0,Wc=1,Xc=2,Cn=0,Yo=1,Jo=2,Ko=3,$o=4,jo=5,el=6,tl=7;var nl=300,Xn=301,ci=302,Bs=303,zs=304,zr=1e3,Tn=1001,kr=1002,rt=1003,pa=1004;var il=1005;var vt=1006,qc=1007;var qn=1008;var Wt=1009,sl=1010,rl=1011,rs=1012,ma=1013,xn=1014,on=1015,Mn=1016,Qa=1017,ga=1018,Ci=1020,al=35902,ol=35899,ll=1021,cl=1022,vn=1023,En=1026,Vn=1027,ul=1028,_a=1029,ui=1030,xa=1031;var Ma=1033,ks=33776,Zs=33777,Gs=33778,Ws=33779,va=35840,ya=35841,Sa=35842,ba=35843,Ta=36196,Aa=37492,Ea=37496,wa=37488,La=37489,Xs=37490,Ra=37491,Ca=37808,Va=37809,Ha=37810,Ia=37811,Pa=37812,Da=37813,Na=37814,Ua=37815,Fa=37816,Oa=37817,Ba=37818,za=37819,ka=37820,Za=37821,Ga=36492,Wa=36494,Xa=36495,qa=36283,Ya=36284,qs=36285,Ja=36286;var vs=2300,Zr=2301,Hr=2302,Do=2303,No=2400,Uo=2401,Fo=2402;var Yc=3200;var hl=0,Jc=1,ln="",zt="srgb",ys="srgb-linear",Ss="linear",qe="srgb";var Ir=7680;var Kc=519,$c=512,jc=513,e1=514,dl=515,t1=516,n1=517,fl=518,pl=519,i1=35044;var ml="300 es",sn=2e3,bs=2001;function hu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var du={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(du.Float16Array=Float16Array);function fu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ts(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function s1(){let i=Ts("canvas");return i.style.display="block",i}var tc={},Ki=null;function Ql(...i){let e="THREE."+i.shift();Ki?Ki("log",e,...i):console.log(e,...i)}function r1(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ce(...i){i=r1(i);let e="THREE."+i.shift();if(Ki)Ki("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Le(...i){i=r1(i);let e="THREE."+i.shift();if(Ki)Ki("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function An(...i){let e=i.join(" ");e in tc||(tc[e]=!0,Ce(...i))}function a1(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var o1={[Pr]:Pr,[Nr]:Or,[Ur]:Ur,[Ji]:Fr,[Dr]:Dr,[Or]:Nr,[Br]:Br,[Fr]:Ji},wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fo=Math.PI/180,Gr=180/Math.PI;function Ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bt[i&255]+bt[i>>8&255]+bt[i>>16&255]+bt[i>>24&255]+"-"+bt[e&255]+bt[e>>8&255]+"-"+bt[e>>16&15|64]+bt[e>>24&255]+"-"+bt[t&63|128]+bt[t>>8&255]+"-"+bt[t>>16&255]+bt[t>>24&255]+bt[n&255]+bt[n>>8&255]+bt[n>>16&255]+bt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function pu(i,e){return(i%e+e)%e}function po(i,e,t){return(1-t)*i+t*e}function Ka(i){return Math.pow(2,Math.floor(Math.log2(i)))}function gl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=gl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=gl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let o=n[s+0],c=n[s+1],u=n[s+2],m=n[s+3],h=r[a+0],Q=r[a+1],g=r[a+2],M=r[a+3];if(m!==M||o!==h||c!==Q||u!==g){let f=o*h+c*Q+u*g+m*M;f<0&&(h=-h,Q=-Q,g=-g,M=-M,f=-f);let p=1-l;if(f<.9995){let b=Math.acos(f),L=Math.sin(b);p=Math.sin(p*b)/L,l=Math.sin(l*b)/L,o=o*p+h*l,c=c*p+Q*l,u=u*p+g*l,m=m*p+M*l}else{o=o*p+h*l,c=c*p+Q*l,u=u*p+g*l,m=m*p+M*l;let b=1/Math.sqrt(o*o+c*c+u*u+m*m);o*=b,c*=b,u*=b,m*=b}}e[t]=o,e[t+1]=c,e[t+2]=u,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],u=n[s+3],m=r[a],h=r[a+1],Q=r[a+2],g=r[a+3];return e[t]=l*g+u*m+o*Q-c*h,e[t+1]=o*g+u*h+c*m-l*Q,e[t+2]=c*g+u*Q+l*h-o*m,e[t+3]=u*g-l*m-o*h-c*Q,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),u=l(s/2),m=l(r/2),h=o(n/2),Q=o(s/2),g=o(r/2);switch(a){case"XYZ":this._x=h*u*m+c*Q*g,this._y=c*Q*m-h*u*g,this._z=c*u*g+h*Q*m,this._w=c*u*m-h*Q*g;break;case"YXZ":this._x=h*u*m+c*Q*g,this._y=c*Q*m-h*u*g,this._z=c*u*g-h*Q*m,this._w=c*u*m+h*Q*g;break;case"ZXY":this._x=h*u*m-c*Q*g,this._y=c*Q*m+h*u*g,this._z=c*u*g+h*Q*m,this._w=c*u*m-h*Q*g;break;case"ZYX":this._x=h*u*m-c*Q*g,this._y=c*Q*m+h*u*g,this._z=c*u*g-h*Q*m,this._w=c*u*m+h*Q*g;break;case"YZX":this._x=h*u*m+c*Q*g,this._y=c*Q*m+h*u*g,this._z=c*u*g-h*Q*m,this._w=c*u*m-h*Q*g;break;case"XZY":this._x=h*u*m-c*Q*g,this._y=c*Q*m-h*u*g,this._z=c*u*g+h*Q*m,this._w=c*u*m+h*Q*g;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],u=t[6],m=t[10],h=n+l+m;if(h>0){let Q=.5/Math.sqrt(h+1);this._w=.25/Q,this._x=(u-o)*Q,this._y=(r-c)*Q,this._z=(a-s)*Q}else if(n>l&&n>m){let Q=2*Math.sqrt(1+n-l-m);this._w=(u-o)/Q,this._x=.25*Q,this._y=(s+a)/Q,this._z=(r+c)/Q}else if(l>m){let Q=2*Math.sqrt(1+l-n-m);this._w=(r-c)/Q,this._x=(s+a)/Q,this._y=.25*Q,this._z=(o+u)/Q}else{let Q=2*Math.sqrt(1+m-n-l);this._w=(a-s)/Q,this._x=(r+c)/Q,this._y=(o+u)/Q,this._z=.25*Q}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,u=t._w;return this._x=n*u+a*l+s*c-r*o,this._y=s*u+a*o+r*l-n*c,this._z=r*u+a*c+n*o-s*l,this._w=a*u-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);o=Math.sin(o*c)/u,t=Math.sin(t*c)/u,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*n),u=2*(l*t-r*s),m=2*(r*n-a*t);return this.x=t+o*c+a*m-l*u,this.y=n+o*u+l*c-r*m,this.z=s+o*m+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mo.copy(this).projectOnVector(e),this.sub(mo)}reflect(e){return this.sub(mo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mo=new U,nc=new Ln,Ve=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c)}set(e,t,n,s,r,a,l,o,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=o,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],u=n[4],m=n[7],h=n[2],Q=n[5],g=n[8],M=s[0],f=s[3],p=s[6],b=s[1],L=s[4],T=s[7],E=s[2],S=s[5],d=s[8];return r[0]=a*M+l*b+o*E,r[3]=a*f+l*L+o*S,r[6]=a*p+l*T+o*d,r[1]=c*M+u*b+m*E,r[4]=c*f+u*L+m*S,r[7]=c*p+u*T+m*d,r[2]=h*M+Q*b+g*E,r[5]=h*f+Q*L+g*S,r[8]=h*p+Q*T+g*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8];return t*a*u-t*l*c-n*r*u+n*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],m=u*a-l*c,h=l*o-u*r,Q=c*r-a*o,g=t*m+n*h+s*Q;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return e[0]=m*M,e[1]=(s*c-u*n)*M,e[2]=(l*n-s*a)*M,e[3]=h*M,e[4]=(u*t-s*o)*M,e[5]=(s*r-l*t)*M,e[6]=Q*M,e[7]=(n*o-c*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return An("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qo.makeScale(e,t)),this}rotate(e){return An("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qo.makeRotation(-e)),this}translate(e,t){return An("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qo=new Ve,ic=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sc=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gu(){let i={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===qe&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===qe&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ln?Ss:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ys]:{primaries:e,whitePoint:n,transfer:Ss,toXYZ:ic,fromXYZ:sc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:qe,toXYZ:ic,fromXYZ:sc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),i}var ke=gu();function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Di,Wr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Di===void 0&&(Di=Ts("canvas")),Di.width=e.width,Di.height=e.height;let s=Di.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Di}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ts("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gn(t[n]/255)*255):t[n]=Gn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_u=0,$i=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(go(s[a].image)):r.push(go(s[a]))}else r=go(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function go(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var xu=0,_o=new U,Lt=class i extends wn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Tn,s=Tn,r=vt,a=qn,l=vn,o=Wt,c=i.DEFAULT_ANISOTROPY,u=ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=Ys(),this.name="",this.source=new $i(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_o).x}get height(){return this.source.getSize(_o).y}get depth(){return this.source.getSize(_o).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ce(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zr:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case kr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zr:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case kr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=nl;Lt.DEFAULT_ANISOTROPY=1;var Je=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ze(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,c=o[0],u=o[4],m=o[8],h=o[1],Q=o[5],g=o[9],M=o[2],f=o[6],p=o[10];if(Math.abs(u-h)<.01&&Math.abs(m-M)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(m+M)<.1&&Math.abs(g+f)<.1&&Math.abs(c+Q+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let L=(c+1)/2,T=(Q+1)/2,E=(p+1)/2,S=(u+h)/4,d=(m+M)/4,y=(g+f)/4;return L>T&&L>E?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=S/n,r=d/n):T>E?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=S/s,r=y/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=d/r,s=y/r),this.set(n,s,r,t),this}let b=Math.sqrt((f-g)*(f-g)+(m-M)*(m-M)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(f-g)/b,this.y=(m-M)/b,this.z=(h-u)/b,this.w=Math.acos((c+Q+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xr=class extends wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Lt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new $i(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zt=class extends Xr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},As=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rt,this.minFilter=rt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qr=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rt,this.minFilter=rt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,o,c,u,m,h,Q,g,M,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c,u,m,h,Q,g,M,f)}set(e,t,n,s,r,a,l,o,c,u,m,h,Q,g,M,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=o,p[2]=c,p[6]=u,p[10]=m,p[14]=h,p[3]=Q,p[7]=g,p[11]=M,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ni.setFromMatrixColumn(e,0).length(),r=1/Ni.setFromMatrixColumn(e,1).length(),a=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),u=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let h=a*u,Q=a*m,g=l*u,M=l*m;t[0]=o*u,t[4]=-o*m,t[8]=c,t[1]=Q+g*c,t[5]=h-M*c,t[9]=-l*o,t[2]=M-h*c,t[6]=g+Q*c,t[10]=a*o}else if(e.order==="YXZ"){let h=o*u,Q=o*m,g=c*u,M=c*m;t[0]=h+M*l,t[4]=g*l-Q,t[8]=a*c,t[1]=a*m,t[5]=a*u,t[9]=-l,t[2]=Q*l-g,t[6]=M+h*l,t[10]=a*o}else if(e.order==="ZXY"){let h=o*u,Q=o*m,g=c*u,M=c*m;t[0]=h-M*l,t[4]=-a*m,t[8]=g+Q*l,t[1]=Q+g*l,t[5]=a*u,t[9]=M-h*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let h=a*u,Q=a*m,g=l*u,M=l*m;t[0]=o*u,t[4]=g*c-Q,t[8]=h*c+M,t[1]=o*m,t[5]=M*c+h,t[9]=Q*c-g,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let h=a*o,Q=a*c,g=l*o,M=l*c;t[0]=o*u,t[4]=M-h*m,t[8]=g*m+Q,t[1]=m,t[5]=a*u,t[9]=-l*u,t[2]=-c*u,t[6]=Q*m+g,t[10]=h-M*m}else if(e.order==="XZY"){let h=a*o,Q=a*c,g=l*o,M=l*c;t[0]=o*u,t[4]=-m,t[8]=c*u,t[1]=h*m+M,t[5]=a*u,t[9]=Q*m-g,t[2]=g*m-Q,t[6]=l*u,t[10]=M*m+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mu,e,vu)}lookAt(e,t,n){let s=this.elements;return Ot.subVectors(e,t),Ot.lengthSq()===0&&(Ot.z=1),Ot.normalize(),$n.crossVectors(n,Ot),$n.lengthSq()===0&&(Math.abs(n.z)===1?Ot.x+=1e-4:Ot.z+=1e-4,Ot.normalize(),$n.crossVectors(n,Ot)),$n.normalize(),lr.crossVectors(Ot,$n),s[0]=$n.x,s[4]=lr.x,s[8]=Ot.x,s[1]=$n.y,s[5]=lr.y,s[9]=Ot.y,s[2]=$n.z,s[6]=lr.z,s[10]=Ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],u=n[1],m=n[5],h=n[9],Q=n[13],g=n[2],M=n[6],f=n[10],p=n[14],b=n[3],L=n[7],T=n[11],E=n[15],S=s[0],d=s[4],y=s[8],H=s[12],w=s[1],D=s[5],z=s[9],V=s[13],F=s[2],k=s[6],J=s[10],B=s[14],K=s[3],Z=s[7],$=s[11],Qe=s[15];return r[0]=a*S+l*w+o*F+c*K,r[4]=a*d+l*D+o*k+c*Z,r[8]=a*y+l*z+o*J+c*$,r[12]=a*H+l*V+o*B+c*Qe,r[1]=u*S+m*w+h*F+Q*K,r[5]=u*d+m*D+h*k+Q*Z,r[9]=u*y+m*z+h*J+Q*$,r[13]=u*H+m*V+h*B+Q*Qe,r[2]=g*S+M*w+f*F+p*K,r[6]=g*d+M*D+f*k+p*Z,r[10]=g*y+M*z+f*J+p*$,r[14]=g*H+M*V+f*B+p*Qe,r[3]=b*S+L*w+T*F+E*K,r[7]=b*d+L*D+T*k+E*Z,r[11]=b*y+L*z+T*J+E*$,r[15]=b*H+L*V+T*B+E*Qe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],u=e[2],m=e[6],h=e[10],Q=e[14],g=e[3],M=e[7],f=e[11],p=e[15],b=o*Q-c*h,L=l*Q-c*m,T=l*h-o*m,E=a*Q-c*u,S=a*h-o*u,d=a*m-l*u;return t*(M*b-f*L+p*T)-n*(g*b-f*E+p*S)+s*(g*L-M*E+p*d)-r*(g*T-M*S+f*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],u=e[10];return t*(a*u-l*c)-n*(r*u-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],m=e[9],h=e[10],Q=e[11],g=e[12],M=e[13],f=e[14],p=e[15],b=t*l-n*a,L=t*o-s*a,T=t*c-r*a,E=n*o-s*l,S=n*c-r*l,d=s*c-r*o,y=u*M-m*g,H=u*f-h*g,w=u*p-Q*g,D=m*f-h*M,z=m*p-Q*M,V=h*p-Q*f,F=b*V-L*z+T*D+E*w-S*H+d*y;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/F;return e[0]=(l*V-o*z+c*D)*k,e[1]=(s*z-n*V-r*D)*k,e[2]=(M*d-f*S+p*E)*k,e[3]=(h*S-m*d-Q*E)*k,e[4]=(o*w-a*V-c*H)*k,e[5]=(t*V-s*w+r*H)*k,e[6]=(f*T-g*d-p*L)*k,e[7]=(u*d-h*T+Q*L)*k,e[8]=(a*z-l*w+c*y)*k,e[9]=(n*w-t*z-r*y)*k,e[10]=(g*S-M*T+p*b)*k,e[11]=(m*T-u*S-Q*b)*k,e[12]=(l*H-a*D-o*y)*k,e[13]=(t*D-n*H+s*y)*k,e[14]=(M*L-g*E-f*b)*k,e[15]=(u*E-m*L+h*b)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,c=r*a,u=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,u*l+n,u*o-s*a,0,c*o-s*l,u*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,u=a+a,m=l+l,h=r*c,Q=r*u,g=r*m,M=a*u,f=a*m,p=l*m,b=o*c,L=o*u,T=o*m,E=n.x,S=n.y,d=n.z;return s[0]=(1-(M+p))*E,s[1]=(Q+T)*E,s[2]=(g-L)*E,s[3]=0,s[4]=(Q-T)*S,s[5]=(1-(h+p))*S,s[6]=(f+b)*S,s[7]=0,s[8]=(g+L)*d,s[9]=(f-b)*d,s[10]=(1-(h+M))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ni.set(s[0],s[1],s[2]).length(),l=Ni.set(s[4],s[5],s[6]).length(),o=Ni.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fn.copy(this);let c=1/a,u=1/l,m=1/o;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=u,fn.elements[5]*=u,fn.elements[6]*=u,fn.elements[8]*=m,fn.elements[9]*=m,fn.elements[10]*=m,t.setFromRotationMatrix(fn),n.x=a,n.y=l,n.z=o,this}makePerspective(e,t,n,s,r,a,l=sn,o=!1){let c=this.elements,u=2*r/(t-e),m=2*r/(n-s),h=(t+e)/(t-e),Q=(n+s)/(n-s),g,M;if(o)g=r/(a-r),M=a*r/(a-r);else if(l===sn)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(l===bs)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=m,c[9]=Q,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=sn,o=!1){let c=this.elements,u=2/(t-e),m=2/(n-s),h=-(t+e)/(t-e),Q=-(n+s)/(n-s),g,M;if(o)g=1/(a-r),M=a/(a-r);else if(l===sn)g=-2/(a-r),M=-(a+r)/(a-r);else if(l===bs)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=m,c[9]=0,c[13]=Q,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ni=new U,fn=new lt,Mu=new U(0,0,0),vu=new U(1,1,1),$n=new U,lr=new U,Ot=new U,rc=new lt,ac=new Ln,ni=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],u=s[9],m=s[2],h=s[6],Q=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,Q),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,Q),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,Q),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Ze(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,Q),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(l,Q));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,Q),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ac.setFromEuler(this),this.setFromQuaternion(ac,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yu=0,oc=new U,Ui=new Ln,On=new lt,cr=new U,gs=new U,Su=new U,bu=new Ln,lc=new U(1,0,0),cc=new U(0,1,0),uc=new U(0,0,1),hc={type:"added"},Tu={type:"removed"},Fi={type:"childadded",child:null},xo={type:"childremoved",child:null},Mo=!0,vo=!0,Rn=class i extends wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new ni,n=new Ln,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Ve}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Mo,this.matrixWorldAutoUpdate=vo,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.premultiply(Ui),this}rotateX(e){return this.rotateOnAxis(lc,e)}rotateY(e){return this.rotateOnAxis(cc,e)}rotateZ(e){return this.rotateOnAxis(uc,e)}translateOnAxis(e,t){return oc.copy(e).applyQuaternion(this.quaternion),this.position.add(oc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lc,e)}translateY(e){return this.translateOnAxis(cc,e)}translateZ(e){return this.translateOnAxis(uc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cr.copy(e):cr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(gs,cr,this.up):On.lookAt(cr,gs,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(On),this.quaternion.premultiply(Ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Le("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hc),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null):Le("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tu),xo.child=e,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hc),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,e,Su),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,bu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let m=o[c];r(e.shapes,m)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),u=a(e.images),m=a(e.shapes),h=a(e.skeletons),Q=a(e.animations),g=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),m.length>0&&(n.shapes=m),h.length>0&&(n.skeletons=h),Q.length>0&&(n.animations=Q),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vo=e}};Rn.DEFAULT_UP=new U(0,1,0);var Ai=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Au={type:"move"},ji=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let f=t.getJointPose(M,n),p=this._getHandJoint(c,M);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let u=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],h=u.position.distanceTo(m.position),Q=.02,g=.005;c.inputState.pinching&&h>Q+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=Q-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Au)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ai;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},l1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pn={h:0,s:0,l:0},vi={h:0,s:0,l:0};function yo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,ke.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ke.workingColorSpace){if(e=pu(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=yo(a,r,e+1/3),this.g=yo(a,r,e),this.b=yo(a,r,e-1/3)}return ke.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let n=l1[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}copyLinearToSRGB(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return ke.workingToColorSpace(Tt.copy(this),e),Math.round(Ze(Tt.r*255,0,255))*65536+Math.round(Ze(Tt.g*255,0,255))*256+Math.round(Ze(Tt.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ke.workingColorSpace){ke.workingToColorSpace(Tt.copy(this),t);let n=Tt.r,s=Tt.g,r=Tt.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,u=(l+a)/2;if(l===a)o=0,c=0;else{let m=a-l;switch(c=u<=.5?m/(a+l):m/(2-a-l),a){case n:o=(s-r)/m+(s<r?6:0);break;case s:o=(r-n)/m+2;break;case r:o=(n-s)/m+4;break}o/=6}return e.h=o,e.s=c,e.l=u,e}getRGB(e,t=ke.workingColorSpace){return ke.workingToColorSpace(Tt.copy(this),t),e.r=Tt.r,e.g=Tt.g,e.b=Tt.b,e}getStyle(e=zt){ke.workingToColorSpace(Tt.copy(this),e);let t=Tt.r,n=Tt.g,s=Tt.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pn),this.setHSL(pn.h+e,pn.s+t,pn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pn),e.getHSL(vi),pn.s===0&&(pn.h=vi.h),vi.s===0&&(vi.h=pn.h);let n=po(pn.h,vi.h,t),s=po(pn.s,vi.s,t),r=po(pn.l,vi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tt=new Ge;Ge.NAMES=l1;var ws=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mn=new U,Bn=new U,So=new U,zn=new U,Oi=new U,Bi=new U,dc=new U,bo=new U,To=new U,Ao=new U,Eo=new Je,wo=new Je,Lo=new Je,Ls=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mn.subVectors(e,t),s.cross(mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mn.subVectors(s,t),Bn.subVectors(n,t),So.subVectors(e,t);let a=mn.dot(mn),l=mn.dot(Bn),o=mn.dot(So),c=Bn.dot(Bn),u=Bn.dot(So),m=a*c-l*l;if(m===0)return r.set(0,0,0),null;let h=1/m,Q=(c*o-l*u)*h,g=(a*u-l*o)*h;return r.set(1-Q-g,g,Q)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,s,r,a,l,o){return this.getBarycoord(e,t,n,s,zn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,zn.x),o.addScaledVector(a,zn.y),o.addScaledVector(l,zn.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return Eo.setScalar(0),wo.setScalar(0),Lo.setScalar(0),Eo.fromBufferAttribute(e,t),wo.fromBufferAttribute(e,n),Lo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Eo,r.x),a.addScaledVector(wo,r.y),a.addScaledVector(Lo,r.z),a}static isFrontFacing(e,t,n,s){return mn.subVectors(n,t),Bn.subVectors(e,t),mn.cross(Bn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),mn.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Oi.subVectors(s,n),Bi.subVectors(r,n),bo.subVectors(e,n);let o=Oi.dot(bo),c=Bi.dot(bo);if(o<=0&&c<=0)return t.copy(n);To.subVectors(e,s);let u=Oi.dot(To),m=Bi.dot(To);if(u>=0&&m<=u)return t.copy(s);let h=o*m-u*c;if(h<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(n).addScaledVector(Oi,a);Ao.subVectors(e,r);let Q=Oi.dot(Ao),g=Bi.dot(Ao);if(g>=0&&Q<=g)return t.copy(r);let M=Q*c-o*g;if(M<=0&&c>=0&&g<=0)return l=c/(c-g),t.copy(n).addScaledVector(Bi,l);let f=u*g-Q*m;if(f<=0&&m-u>=0&&Q-g>=0)return dc.subVectors(r,s),l=(m-u)/(m-u+(Q-g)),t.copy(s).addScaledVector(dc,l);let p=1/(f+M+h);return a=M*p,l=h*p,t.copy(n).addScaledVector(Oi,a).addScaledVector(Bi,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ii=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ur.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)),ur.applyMatrix4(e.matrixWorld),this.union(ur)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_s),hr.subVectors(this.max,_s),zi.subVectors(e.a,_s),ki.subVectors(e.b,_s),Zi.subVectors(e.c,_s),!Ro(Eu,zi,ki,Zi,hr)))return!1;jn.subVectors(ki,zi),ei.subVectors(Zi,ki),yi.subVectors(zi,Zi);let t=[0,-jn.z,jn.y,0,-ei.z,ei.y,0,-yi.z,yi.y,jn.z,0,-jn.x,ei.z,0,-ei.x,yi.z,0,-yi.x,-jn.y,jn.x,0,-ei.y,ei.x,0,-yi.y,yi.x,0];return Ro(t,zi,ki,Zi,hr)?(dr.crossVectors(jn,ei),t=[dr.x,dr.y,dr.z],Ro(t,zi,ki,Zi,hr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},kn=[new U,new U,new U,new U,new U,new U,new U,new U],Qn=new U,ur=new ii,zi=new U,ki=new U,Zi=new U,jn=new U,ei=new U,yi=new U,_s=new U,hr=new U,dr=new U,Si=new U,Eu=[1,0,0,0,1,0,0,0,1];function Ro(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Si.fromArray(i,r);let l=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),o=e.dot(Si),c=t.dot(Si),u=n.dot(Si);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}var dt=new U,fr=new Ue,wu=0,kt=class extends wn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=i1,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=e!==void 0?gl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXY(t,fr.x,fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix3(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix4(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyNormalMatrix(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.transformDirection(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qu(e,this.array)}};var Rs=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cs=class extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rn=class extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lu=new ii,xs=new U,Co=new U,es=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xs.subVectors(e,this.center);let t=xs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xs.copy(e.center).add(Co)),this.expandByPoint(xs.copy(e.center).sub(Co))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ru=0,nn=new lt,Vo=new Rn,Gi=new U,Bt=new ii,Ms=new ii,Sn=new U,pr=new U,mr=new U,_n=class i extends wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hu(e)?Cs:Rs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return Vo.lookAt(e),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bt.setFromBufferAttribute(r),this.morphTargetsRelative?(pr.addVectors(this.boundingBox.min,Bt.min),mr.addVectors(this.boundingBox.max,Bt.max),this.boundingBox.expandByPoint(pr),this.boundingBox.expandByPoint(mr)):(this.boundingBox.expandByPoint(Bt.min),this.boundingBox.expandByPoint(Bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Bt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];Ms.setFromBufferAttribute(l),this.morphTargetsRelative?(pr.addVectors(Bt.min,Ms.min),mr.addVectors(Bt.max,Ms.max),Bt.expandByPoint(pr),Bt.expandByPoint(mr)):(Bt.expandByPoint(Ms.min),Bt.expandByPoint(Ms.max))}Bt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Sn));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)Sn.fromBufferAttribute(l,c),o&&(Gi.fromBufferAttribute(e,c),Sn.add(Gi)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let H=0;H<n.count;H++)l[H]=new U,o[H]=new U;let u=new U,m=new U,h=new U,Q=new Ue,g=new Ue,M=new Ue,f=new U,p=new U;function b(H,w,D){c[H]=c[w]=c[D]=1,u.fromBufferAttribute(n,H),m.fromBufferAttribute(n,w),h.fromBufferAttribute(n,D),Q.fromBufferAttribute(r,H),g.fromBufferAttribute(r,w),M.fromBufferAttribute(r,D),m.sub(u),h.sub(u),g.sub(Q),M.sub(Q);let z=1/(g.x*M.y-M.x*g.y);isFinite(z)&&(f.copy(m).multiplyScalar(M.y).addScaledVector(h,-g.y).multiplyScalar(z),p.copy(h).multiplyScalar(g.x).addScaledVector(m,-M.x).multiplyScalar(z),l[H].add(f),l[w].add(f),l[D].add(f),o[H].add(p),o[w].add(p),o[D].add(p))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let H=0,w=L.length;H<w;++H){let D=L[H],z=D.start,V=D.count;for(let F=z,k=Math.min(e.count,z+V);F<k;F+=3)b(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let T=new U,E=new U,S=new U,d=new U;function y(H){S.fromBufferAttribute(s,H),d.copy(S);let w=l[H];T.copy(w),T.sub(S.multiplyScalar(S.dot(w))).normalize(),T.lengthSq()===0&&(Math.abs(d.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(d,T).normalize()),E.crossVectors(d,w);let z=E.dot(o[H])<0?-1:1;a.setXYZW(H,T.x,T.y,T.z,z)}for(let H=0,w=n.count;H<w;++H)c[H]&&y(H);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,Q=n.count;h<Q;h++)n.setXYZ(h,0,0,0);let s=new U,r=new U,a=new U,l=new U,o=new U,c=new U,u=new U,m=new U;if(e)for(let h=0,Q=e.count;h<Q;h+=3){let g=e.getX(h+0),M=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,f),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),l.fromBufferAttribute(n,g),o.fromBufferAttribute(n,M),c.fromBufferAttribute(n,f),l.add(u),o.add(u),c.add(u),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(M,o.x,o.y,o.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,Q=t.count;h<Q;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(l,o){let c=l.array,u=l.itemSize,m=l.normalized,h=new c.constructor(o.length*u),Q=0,g=0;for(let M=0,f=o.length;M<f;M++){l.isInterleavedBufferAttribute?Q=o[M]*l.data.stride+l.offset:Q=o[M]*u;for(let p=0;p<u;p++)h[g++]=c[Q++]}return new kt(h,u,m)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let u=0,m=c.length;u<m;u++){let h=c[u],Q=e(h,n);o.push(Q)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let m=0,h=c.length;m<h;m++){let Q=c[m];u.push(Q.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],m=r[c];for(let h=0,Q=m.length;h<Q;h++)u.push(m[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ho=new U,Cu=new U,Vu=new Ve,gn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ho.subVectors(n,t).cross(Cu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ho),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vu.getNormalMatrix(e),s=this.coplanarPoint(Ho).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hu=0,Ei=class extends wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=ss,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wo,this.blendDst=Xo,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Zn=new U,Io=new U,Qr=new U,gr=new U,Yr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Io.copy(e).add(t).multiplyScalar(.5),Qr.copy(t).sub(e).normalize(),gr.copy(this.origin).sub(Io);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Qr),l=gr.dot(this.direction),o=-gr.dot(Qr),c=gr.lengthSq(),u=Math.abs(1-a*a),m,h,Q,g;if(u>0)if(m=a*o-l,h=a*l-o,g=r*u,m>=0)if(h>=-g)if(h<=g){let M=1/u;m*=M,h*=M,Q=m*(m+a*h+2*l)+h*(a*m+h+2*o)+c}else h=r,m=Math.max(0,-(a*h+l)),Q=-m*m+h*(h+2*o)+c;else h=-r,m=Math.max(0,-(a*h+l)),Q=-m*m+h*(h+2*o)+c;else h<=-g?(m=Math.max(0,-(-a*r+l)),h=m>0?-r:Math.min(Math.max(-r,-o),r),Q=-m*m+h*(h+2*o)+c):h<=g?(m=0,h=Math.min(Math.max(-r,-o),r),Q=h*(h+2*o)+c):(m=Math.max(0,-(a*r+l)),h=m>0?r:Math.min(Math.max(-r,-o),r),Q=-m*m+h*(h+2*o)+c);else h=a>0?-r:r,m=Math.max(0,-(a*h+l)),Q=-m*m+h*(h+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Io).addScaledVector(Qr,h),Q}intersectSphere(e,t){if(e.radius<0)return null;Zn.subVectors(e.center,this.origin);let n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,o,c=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(l=(e.min.z-h.z)*m,o=(e.max.z-h.z)*m):(l=(e.max.z-h.z)*m,o=(e.min.z-h.z)*m),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,u=l.z,m=e.x-a.x,h=e.y-a.y,Q=e.z-a.z,g=t.x-a.x,M=t.y-a.y,f=t.z-a.z,p=n.x-a.x,b=n.y-a.y,L=n.z-a.z,T=Math.abs(o),E=Math.abs(c),S=Math.abs(u),d,y,H,w,D,z,V,F,k,J,B,K;if(T>=E&&T>=S?(H=o,z=m,k=g,K=p,o>=0?(d=c,y=u,w=h,D=Q,V=M,F=f,J=b,B=L):(d=u,y=c,w=Q,D=h,V=f,F=M,J=L,B=b)):E>=S?(H=c,z=h,k=M,K=b,c>=0?(d=u,y=o,w=Q,D=m,V=f,F=g,J=L,B=p):(d=o,y=u,w=m,D=Q,V=g,F=f,J=p,B=L)):(H=u,z=Q,k=f,K=L,u>=0?(d=o,y=c,w=m,D=h,V=g,F=M,J=p,B=b):(d=c,y=o,w=h,D=m,V=M,F=g,J=b,B=p)),H===0)return null;let Z=d/H,$=y/H,Qe=1/H,ge=w-Z*z,Oe=D-$*z,q=V-Z*k,fe=F-$*k,xe=J-Z*K,Te=B-$*K,pe=xe*fe-Te*q,Ie=ge*Te-Oe*xe,ut=q*Oe-fe*ge;if(s){if(pe<0||Ie<0||ut<0)return null}else if((pe<0||Ie<0||ut<0)&&(pe>0||Ie>0||ut>0))return null;let Ae=pe+Ie+ut;if(Ae===0)return null;let Ye=Qe*(pe*z+Ie*k+ut*K);return(Ae>0?Ye<0:Ye>0)?null:this.at(Ye/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jr=class extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fc=new lt,bi=new Yr,_r=new es,pc=new U,xr=new U,Mr=new U,vr=new U,mc=new U,Qc=new U,gc=new U,yr=new Ue,Sr=new Ue,br=new Ue,Po=new Je,Tr=new Je,_c=new U,Ar=new U,Rt=class extends Rn{constructor(e=new _n,t=new Jr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){Tr.setScalar(0);for(let c=0,u=a.length;c<u;c++){let m=o[c];m!==0&&(Po.fromBufferAttribute(a[c],t),l?Tr.addScaledVector(Po,m):Tr.addScaledVector(Po.sub(n),m))}n.add(Tr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(r),bi.copy(e.ray).recast(e.near),!(_r.containsPoint(bi.origin)===!1&&(bi.intersectSphere(_r,pc)===null||bi.origin.distanceToSquared(pc)>(e.far-e.near)**2))&&(fc.copy(r).invert(),bi.copy(e.ray).applyMatrix4(fc),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,m=r.attributes.normal,h=r.groups,Q=r.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,M=h.length;g<M;g++){let f=h[g],p=a[f.materialIndex],b=Math.max(f.start,Q.start),L=Math.min(l.count,Math.min(f.start+f.count,Q.start+Q.count));for(let T=b,E=L;T<E;T+=3){let S=l.getX(T),d=l.getX(T+1),y=l.getX(T+2);s=Er(this,p,e,n,c,u,m,S,d,y),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,Q.start),M=Math.min(l.count,Q.start+Q.count);for(let f=g,p=M;f<p;f+=3){let b=l.getX(f),L=l.getX(f+1),T=l.getX(f+2);s=Er(this,a,e,n,c,u,m,b,L,T),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let g=0,M=h.length;g<M;g++){let f=h[g],p=a[f.materialIndex],b=Math.max(f.start,Q.start),L=Math.min(o.count,Math.min(f.start+f.count,Q.start+Q.count));for(let T=b,E=L;T<E;T+=3){let S=T,d=T+1,y=T+2;s=Er(this,p,e,n,c,u,m,S,d,y),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,Q.start),M=Math.min(o.count,Q.start+Q.count);for(let f=g,p=M;f<p;f+=3){let b=f,L=f+1,T=f+2;s=Er(this,a,e,n,c,u,m,b,L,T),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Iu(i,e,t,n,s,r,a,l){let o;if(e.side===Vt?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,e.side===li,l),o===null)return null;Ar.copy(l),Ar.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ar);return c<t.near||c>t.far?null:{distance:c,point:Ar.clone(),object:i}}function Er(i,e,t,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,xr),i.getVertexAttribute("position",o,Mr),i.getVertexAttribute("position",c,vr);let u=Iu(i,e,t,n,xr,Mr,vr,_c);if(u){let m=new U;Ls.getBarycoord(_c,xr,Mr,vr,m),s&&(i.getVertexAttribute("uv",l,yr),i.getVertexAttribute("uv",o,Sr),i.getVertexAttribute("uv",c,br),u.uv=new Ue().addScaledVector(yr,m.x).addScaledVector(Sr,m.y).addScaledVector(br,m.z)),r&&(i.getVertexAttribute("uv1",l,yr),i.getVertexAttribute("uv1",o,Sr),i.getVertexAttribute("uv1",c,br),u.uv1=new Ue().addScaledVector(yr,m.x).addScaledVector(Sr,m.y).addScaledVector(br,m.z)),a&&(i.getVertexAttribute("normal",l,mc),i.getVertexAttribute("normal",o,Qc),i.getVertexAttribute("normal",c,gc),u.normal=new U().addScaledVector(mc,m.x).addScaledVector(Qc,m.y).addScaledVector(gc,m.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:l,b:o,c,normal:new U,materialIndex:0};Ls.getNormal(xr,Mr,vr,h.normal),u.face=h,u.barycoord=m}return u}var Kr=class extends Lt{constructor(e=null,t=1,n=1,s,r,a,l,o,c=rt,u=rt,m,h){super(null,a,l,o,c,u,s,r,m,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vs=class extends kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Ti=new es,Pu=new Ue(.5,.5),wr=new U,wi=class{constructor(e=new gn,t=new gn,n=new gn,s=new gn,r=new gn,a=new gn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=sn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],u=r[4],m=r[5],h=r[6],Q=r[7],g=r[8],M=r[9],f=r[10],p=r[11],b=r[12],L=r[13],T=r[14],E=r[15];if(s[0].setComponents(c-a,Q-u,p-g,E-b).normalize(),s[1].setComponents(c+a,Q+u,p+g,E+b).normalize(),s[2].setComponents(c+l,Q+m,p+M,E+L).normalize(),s[3].setComponents(c-l,Q-m,p-M,E-L).normalize(),n)s[4].setComponents(o,h,f,T).normalize(),s[5].setComponents(c-o,Q-h,p-f,E-T).normalize();else if(s[4].setComponents(c-o,Q-h,p-f,E-T).normalize(),t===sn)s[5].setComponents(c+o,Q+h,p+f,E+T).normalize();else if(t===bs)s[5].setComponents(o,h,f,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(e){Ti.center.set(0,0,0);let t=Pu.distanceTo(e.center);return Ti.radius=.7071067811865476+t,Ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wr.x=s.normal.x>0?e.max.x:e.min.x,wr.y=s.normal.y>0?e.max.y:e.min.y,wr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xc=new lt,$r=class i{constructor(){this.coordinateSystem=sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];xc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new wi),n[s].setFromProjectionMatrix(xc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new wi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Hs=class extends Lt{constructor(e=[],t=Xn,n,s,r,a,l,o,c,u){super(e,t,n,s,r,a,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Is=class extends Lt{constructor(e,t,n,s,r,a,l,o,c){super(e,t,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wn=class extends Lt{constructor(e,t,n=xn,s,r,a,l=rt,o=rt,c,u=En,m=1){if(u!==En&&u!==Vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:m};super(h,s,r,a,l,o,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $i(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ps=class extends Wn{constructor(e,t=xn,n=Xn,s,r,a=rt,l=rt,o,c=En){let u={width:e,height:e,depth:1},m=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,l,o,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ds=class extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ts=class i extends _n{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],u=[],m=[],h=0,Q=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new rn(c,3)),this.setAttribute("normal",new rn(u,3)),this.setAttribute("uv",new rn(m,2));function g(M,f,p,b,L,T,E,S,d,y,H){let w=T/d,D=E/y,z=T/2,V=E/2,F=S/2,k=d+1,J=y+1,B=0,K=0,Z=new U;for(let $=0;$<J;$++){let Qe=$*D-V;for(let ge=0;ge<k;ge++){let Oe=ge*w-z;Z[M]=Oe*b,Z[f]=Qe*L,Z[p]=F,c.push(Z.x,Z.y,Z.z),Z[M]=0,Z[f]=0,Z[p]=S>0?1:-1,u.push(Z.x,Z.y,Z.z),m.push(ge/d),m.push(1-$/y),B+=1}}for(let $=0;$<y;$++)for(let Qe=0;Qe<d;Qe++){let ge=h+Qe+k*$,Oe=h+Qe+k*($+1),q=h+(Qe+1)+k*($+1),fe=h+(Qe+1)+k*$;o.push(ge,Oe,fe),o.push(Oe,q,fe),K+=6}l.addGroup(Q,K,H),Q+=K,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var si=class i extends _n{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(s),c=l+1,u=o+1,m=e/l,h=t/o,Q=[],g=[],M=[],f=[];for(let p=0;p<u;p++){let b=p*h-a;for(let L=0;L<c;L++){let T=L*m-r;g.push(T,-b,0),M.push(0,0,1),f.push(L/l),f.push(1-p/o)}}for(let p=0;p<o;p++)for(let b=0;b<l;b++){let L=b+c*p,T=b+c*(p+1),E=b+1+c*(p+1),S=b+1+c*p;Q.push(L,T,S),Q.push(T,E,S)}this.setIndex(Q),this.setAttribute("position",new rn(g,3)),this.setAttribute("normal",new rn(M,3)),this.setAttribute("uv",new rn(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Vi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Mc(s))s.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Mc(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function At(i){let e={};for(let t=0;t<i.length;t++){let n=Vi(i[t]);for(let s in n)e[s]=n[s]}return e}function Mc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Du(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _l(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ke.workingColorSpace}var c1={clone:Vi,merge:At},Nu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nu,this.fragmentShader=Uu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vi(e.uniforms),this.uniformsGroups=Du(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jr=class extends Ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ea=class extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ta=class extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Lr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ri=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},na=class extends ri{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:No,endingEnd:No}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Uo:r=e,l=2*t-n;break;case Fo:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Uo:a=e,o=2*n-t;break;case Fo:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this._offsetPrev,m=this._offsetNext,h=this._weightPrev,Q=this._weightNext,g=(n-t)/(s-t),M=g*g,f=M*g,p=-h*f+2*h*M-h*g,b=(1+h)*f+(-1.5-2*h)*M+(-.5+h)*g+1,L=(-1-Q)*f+(1.5+Q)*M+.5*g,T=Q*f-Q*M;for(let E=0;E!==l;++E)r[E]=p*a[u+E]+b*a[c+E]+L*a[o+E]+T*a[m+E];return r}},ia=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=(n-t)/(s-t),m=1-u;for(let h=0;h!==l;++h)r[h]=a[c+h]*m+a[o+h]*u;return r}},sa=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ra=class extends ri{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this.inTangents,m=this.outTangents;if(!u||!m){let g=(n-t)/(s-t),M=1-g;for(let f=0;f!==l;++f)r[f]=a[c+f]*M+a[o+f]*g;return r}let h=l*2,Q=e-1;for(let g=0;g!==l;++g){let M=a[c+g],f=a[o+g],p=Q*h+g*2,b=m[p],L=m[p+1],T=e*h+g*2,E=u[T],S=u[T+1],d=Ou(n,t,b,E,s);r[g]=u1(d,M,L,S,f)}return r}};function u1(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Fu(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ou(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=u1(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let o=Fu(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Gt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wi(t,this.TimeBufferType),this.values=Wi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wi(e.times,Array),values:Wi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Lr(e.settings)&&(n.settings={inTangents:Wi(e.settings.inTangents,Array),outTangents:Wi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ra(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vs:t=this.InterpolantFactoryMethodDiscrete;break;case Zr:t=this.InterpolantFactoryMethodLinear;break;case Hr:t=this.InterpolantFactoryMethodSmooth;break;case Do:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ce("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return Zr;case this.InterpolantFactoryMethodSmooth:return Hr;case this.InterpolantFactoryMethodBezier:return Do}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Lr(this.settings)&&(vc(this.settings.inTangents,e),vc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Lr(this.settings)&&(yc(this.settings.inTangents,e),yc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Le("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Le("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Le("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){Le("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&fu(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Le("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hr,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(s)o=!0;else{let m=l*n,h=m-n,Q=m+n;for(let g=0;g!==n;++g){let M=t[m+g];if(M!==t[h+g]||M!==t[Q+g]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let m=l*n,h=a*n;for(let Q=0;Q!==n;++Q)t[h+Q]=t[m+Q]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Lr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function yc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Gt.prototype.ValueTypeName="";Gt.prototype.TimeBufferType=Float32Array;Gt.prototype.ValueBufferType=Float32Array;Gt.prototype.DefaultInterpolation=Zr;var ai=class extends Gt{constructor(e,t,n){super(e,t,n)}};ai.prototype.ValueTypeName="bool";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=vs;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends Gt{constructor(e,t,n,s){super(e,t,n,s)}};aa.prototype.ValueTypeName="color";var oa=class extends Gt{constructor(e,t,n,s){super(e,t,n,s)}};oa.prototype.ValueTypeName="number";var la=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(s-t),c=e*l;for(let u=c+l;c!==u;c+=4)Ln.slerpFlat(r,0,a,c-l,a,c,o);return r}},Ns=class extends Gt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new la(this.times,this.values,this.getValueSize(),e)}};Ns.prototype.ValueTypeName="quaternion";Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends Gt{constructor(e,t,n){super(e,t,n)}};oi.prototype.ValueTypeName="string";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=vs;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends Gt{constructor(e,t,n,s){super(e,t,n,s)}};ca.prototype.ValueTypeName="vector";var ua=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,m){return c.push(u,m),this},this.removeHandler=function(u){let m=c.indexOf(u);return m!==-1&&c.splice(m,2),this},this.getHandler=function(u){for(let m=0,h=c.length;m<h;m+=2){let Q=c[m],g=c[m+1];if(Q.global&&(Q.lastIndex=0),Q.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},h1=new ua,ha=class{constructor(e){this.manager=e!==void 0?e:h1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=new U,Cr=new Ln,bn=new U,Us=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Rr,Cr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rr,Cr,bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Rr,Cr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rr,Cr,bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ti=new U,Sc=new Ue,bc=new Ue,wt=class extends Us{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,Sc,bc),t.subVectors(bc,Sc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var da=class extends Us{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Fs=class extends _n{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Xi=-90,qi=1,ns=class extends Rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wt(Xi,qi,e,t);s.layers=this.layers,this.add(s);let r=new wt(Xi,qi,e,t);r.layers=this.layers,this.add(r);let a=new wt(Xi,qi,e,t);a.layers=this.layers,this.add(a);let l=new wt(Xi,qi,e,t);l.layers=this.layers,this.add(l);let o=new wt(Xi,qi,e,t);o.layers=this.layers,this.add(o);let c=new wt(Xi,qi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,u]=this.children,m=e.getRenderTarget(),h=e.getActiveCubeFace(),Q=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(m,h,Q),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},fa=class extends wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var xl="\\[\\]\\.:\\/",Bu=new RegExp("["+xl+"]","g"),Ml="[^"+xl+"]",zu="[^"+xl.replace("\\.","")+"]",ku=/((?:WC+[\/:])*)/.source.replace("WC",Ml),Zu=/(WCOD+)?/.source.replace("WCOD",zu),Gu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ml),Wu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ml),Xu=new RegExp("^"+ku+Zu+Gu+Wu+"$"),qu=["material","materials","bones","map"],Vr=["__proto__","constructor","prototype"],Oo=class{constructor(e,t,n){let s=n||et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bu,"")}static parseTrackName(e){let t=Xu.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vr.includes(n)||Vr.includes(t.objectIndex)||Vr.includes(s)||Vr.includes(r)){Le("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Le("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Le("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};et.Composite=Oo;et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};et.prototype.GetterByBindingType=[et.prototype._getValue_direct,et.prototype._getValue_array,et.prototype._getValue_arrayElement,et.prototype._getValue_toArray];et.prototype.SetterByBindingTypeAndVersioning=[[et.prototype._setValue_direct,et.prototype._setValue_direct_setNeedsUpdate,et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[et.prototype._setValue_array,et.prototype._setValue_array_setNeedsUpdate,et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[et.prototype._setValue_arrayElement,et.prototype._setValue_arrayElement_setNeedsUpdate,et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[et.prototype._setValue_fromArray,et.prototype._setValue_fromArray_setNeedsUpdate,et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n3=new Float32Array(1);var Bo=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function vl(i,e,t,n){let s=Yu(n);switch(t){case ll:return i*e;case ul:return i*e/s.components*s.byteLength;case _a:return i*e/s.components*s.byteLength;case ui:return i*e*2/s.components*s.byteLength;case xa:return i*e*2/s.components*s.byteLength;case cl:return i*e*3/s.components*s.byteLength;case vn:return i*e*4/s.components*s.byteLength;case Ma:return i*e*4/s.components*s.byteLength;case ks:case Zs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gs:case Ws:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ya:case ba:return Math.max(i,16)*Math.max(e,8)/4;case va:case Sa:return Math.max(i,8)*Math.max(e,8)/2;case Ta:case Aa:case wa:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ea:case Xs:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Da:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Na:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ka:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ga:case Wa:case Xa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case qa:case Ya:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qs:case Ja:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yu(i){switch(i){case Wt:case sl:return{byteLength:1,components:1};case rs:case rl:case Mn:return{byteLength:2,components:1};case Qa:case ga:return{byteLength:2,components:4};case xn:case ma:case on:return{byteLength:4,components:1};case al:case ol:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function H1(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ku(i){let e=new WeakMap;function t(o,c){let u=o.array,m=o.usage,h=u.byteLength,Q=i.createBuffer();i.bindBuffer(c,Q),i.bufferData(c,u,m),o.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:Q,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,u){let m=c.array,h=c.updateRanges;if(i.bindBuffer(u,o),h.length===0)i.bufferSubData(u,0,m);else{h.sort(s);let Q=0;for(let g=1;g<h.length;g++){let M=h[Q],f=h[g];f.start<=M.start+M.count+1?M.count=Math.max(M.count,f.start+f.count-M.start):(++Q,h[Q]=f)}h.length=Q+1;for(let g=0,M=h.length;g<M;g++){let f=h[g];i.bufferSubData(u,f.start*m.BYTES_PER_ELEMENT,m,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let m=e.get(o);(!m||m.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,c),u.version=o.version}}return{get:r,remove:a,update:l}}var $u=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ju=`#ifdef USE_ALPHAHASH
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
#endif`,eh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,th=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ih=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sh=`#ifdef USE_AOMAP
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
#endif`,rh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ah=`#ifdef USE_BATCHING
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
#endif`,oh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ch=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hh=`#ifdef USE_IRIDESCENCE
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
#endif`,dh=`#ifdef USE_BUMPMAP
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
#endif`,fh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ph=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_h=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vh=`#define PI 3.141592653589793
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
} // validated`,yh=`vec3 transformedNormal = objectNormal;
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
#endif`,Sh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Th=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ah=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eh="gl_FragColor = linearToOutputTexel( gl_FragColor );",wh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lh=`#ifdef USE_ENVMAP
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
#endif`,Rh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ch=`#ifdef USE_ENVMAP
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
#endif`,Vh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hh=`#ifdef USE_ENVMAP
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
#endif`,Ih=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ph=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uh=`#ifdef USE_GRADIENTMAP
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
}`,Fh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Oh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zh=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kh=`#ifdef USE_ANISOTROPY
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
#endif`,Zh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qh=`PhysicalMaterial material;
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
#endif`,Yh=`uniform sampler2D dfgLUT;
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
}`,Jh=`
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
#endif`,Kh=`#if defined( RE_IndirectDiffuse )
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
#endif`,$h=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jh=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ed=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,td=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,id=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ad=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,od=`#if defined( USE_POINTS_UV )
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
#endif`,ld=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ud=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hd=`#if defined( USE_MORPHCOLORS )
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
#endif`,dd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fd=`#ifdef USE_MORPHTARGETS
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
#endif`,pd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,md=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_d=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Md=`#ifdef USE_NORMALMAP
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
#endif`,vd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Td=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ad=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ed=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ld=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Id=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dd=`float getShadowMask() {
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
}`,Nd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ud=`#ifdef USE_SKINNING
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
#endif`,Fd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Od=`#ifdef USE_SKINNING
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
#endif`,Bd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gd=`#ifdef USE_TRANSMISSION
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
#endif`,Wd=`#ifdef USE_TRANSMISSION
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
#endif`,Xd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$d=`uniform sampler2D t2D;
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
}`,jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ef=`uniform float backgroundBlurriness;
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
}`,tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sf=`#include <common>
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
}`,rf=`#if DEPTH_PACKING == 3200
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
}`,af=`#define DISTANCE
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
}`,of=`#define DISTANCE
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
}`,lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uf=`uniform float scale;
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
}`,hf=`uniform vec3 diffuse;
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
}`,df=`#include <common>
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
}`,ff=`uniform vec3 diffuse;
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
}`,pf=`#define LAMBERT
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
}`,mf=`#define LAMBERT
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
}`,Qf=`#define MATCAP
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
}`,gf=`#define MATCAP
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
}`,_f=`#define NORMAL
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
}`,xf=`#define NORMAL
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
}`,Mf=`#define PHONG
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
}`,vf=`#define PHONG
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
}`,yf=`#define STANDARD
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
}`,Sf=`#define STANDARD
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
}`,bf=`#define TOON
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
}`,Tf=`#define TOON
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
}`,Af=`uniform float size;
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
}`,Ef=`uniform vec3 diffuse;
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
}`,wf=`#include <common>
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
}`,Lf=`uniform vec3 color;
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
}`,Rf=`uniform float rotation;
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
}`,Cf=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:$u,alphahash_pars_fragment:ju,alphamap_fragment:eh,alphamap_pars_fragment:th,alphatest_fragment:nh,alphatest_pars_fragment:ih,aomap_fragment:sh,aomap_pars_fragment:rh,batching_pars_vertex:ah,batching_vertex:oh,begin_vertex:lh,beginnormal_vertex:ch,bsdfs:uh,iridescence_fragment:hh,bumpmap_pars_fragment:dh,clipping_planes_fragment:fh,clipping_planes_pars_fragment:ph,clipping_planes_pars_vertex:mh,clipping_planes_vertex:Qh,color_fragment:gh,color_pars_fragment:_h,color_pars_vertex:xh,color_vertex:Mh,common:vh,defaultnormal_vertex:yh,displacementmap_pars_vertex:Sh,displacementmap_vertex:bh,emissivemap_fragment:Th,emissivemap_pars_fragment:Ah,colorspace_fragment:Eh,colorspace_pars_fragment:wh,envmap_fragment:Lh,envmap_common_pars_fragment:Rh,envmap_pars_fragment:Ch,envmap_pars_vertex:Vh,envmap_physical_pars_fragment:kh,envmap_vertex:Hh,fog_vertex:Ih,fog_pars_vertex:Ph,fog_fragment:Dh,fog_pars_fragment:Nh,gradientmap_pars_fragment:Uh,lightmap_pars_fragment:Fh,lights_lambert_fragment:Oh,lights_lambert_pars_fragment:Bh,lights_pars_begin:zh,lights_toon_fragment:Zh,lights_toon_pars_fragment:Gh,lights_phong_fragment:Wh,lights_phong_pars_fragment:Xh,lights_physical_fragment:qh,lights_physical_pars_fragment:Yh,lights_fragment_begin:Jh,lights_fragment_maps:Kh,lights_fragment_end:$h,lightprobes_pars_fragment:jh,logdepthbuf_fragment:ed,logdepthbuf_pars_fragment:td,logdepthbuf_pars_vertex:nd,logdepthbuf_vertex:id,map_fragment:sd,map_pars_fragment:rd,map_particle_fragment:ad,map_particle_pars_fragment:od,metalnessmap_fragment:ld,metalnessmap_pars_fragment:cd,morphinstance_vertex:ud,morphcolor_vertex:hd,morphnormal_vertex:dd,morphtarget_pars_vertex:fd,morphtarget_vertex:pd,normal_fragment_begin:md,normal_fragment_maps:Qd,normal_pars_fragment:gd,normal_pars_vertex:_d,normal_vertex:xd,normalmap_pars_fragment:Md,clearcoat_normal_fragment_begin:vd,clearcoat_normal_fragment_maps:yd,clearcoat_pars_fragment:Sd,iridescence_pars_fragment:bd,opaque_fragment:Td,packing:Ad,premultiplied_alpha_fragment:Ed,project_vertex:wd,dithering_fragment:Ld,dithering_pars_fragment:Rd,roughnessmap_fragment:Cd,roughnessmap_pars_fragment:Vd,shadowmap_pars_fragment:Hd,shadowmap_pars_vertex:Id,shadowmap_vertex:Pd,shadowmask_pars_fragment:Dd,skinbase_vertex:Nd,skinning_pars_vertex:Ud,skinning_vertex:Fd,skinnormal_vertex:Od,specularmap_fragment:Bd,specularmap_pars_fragment:zd,tonemapping_fragment:kd,tonemapping_pars_fragment:Zd,transmission_fragment:Gd,transmission_pars_fragment:Wd,uv_pars_fragment:Xd,uv_pars_vertex:qd,uv_vertex:Yd,worldpos_vertex:Jd,background_vert:Kd,background_frag:$d,backgroundCube_vert:jd,backgroundCube_frag:ef,cube_vert:tf,cube_frag:nf,depth_vert:sf,depth_frag:rf,distance_vert:af,distance_frag:of,equirect_vert:lf,equirect_frag:cf,linedashed_vert:uf,linedashed_frag:hf,meshbasic_vert:df,meshbasic_frag:ff,meshlambert_vert:pf,meshlambert_frag:mf,meshmatcap_vert:Qf,meshmatcap_frag:gf,meshnormal_vert:_f,meshnormal_frag:xf,meshphong_vert:Mf,meshphong_frag:vf,meshphysical_vert:yf,meshphysical_frag:Sf,meshtoon_vert:bf,meshtoon_frag:Tf,points_vert:Af,points_frag:Ef,shadow_vert:wf,shadow_frag:Lf,sprite_vert:Rf,sprite_frag:Cf},$s=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ts(5,5,5),r=new Ct({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:Li});r.uniforms.tEquirect.value=t;let a=new Rt(s,r),l=t.minFilter;return t.minFilter===qn&&(t.minFilter=vt),new ns(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},eo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ns(1,10,null),this._boxMesh=new Rt(new ts(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Xn||e.mapping===ci?(this._cubemapMaterial===null&&(this._cubemapMaterial=f1(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=d1(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=f1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=d1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function to(i,e,t){return new $s(i,{minFilter:qn,generateMipmaps:e,type:Mn,colorSpace:ys,depthBuffer:t})}function os(i,e,t){return new Ct({name:i,uniforms:e,vertexShader:Ne.cube_vert,fragmentShader:t,side:Vt,blending:Li,depthTest:!1,depthWrite:!1})}function d1(i){return os(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function f1(i){return os(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Vf=256,p1=256,Hf=512,bl=class{constructor(e){this._cubeMapGenerator=new eo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ka(6/r),16),Vf),l=Math.min(2*a,p1),o=2/l,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=to(a,!1,!1),n.texture.minFilter=vt);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=If());let h=this._blurMaterial.uniforms;return h.envMap.value=m.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(m.width/l),h.sourceSize.value=l,h.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Xn||e.mapping===ci?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ka(s),p1),Hf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=to(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function If(){return os("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var de={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},In={basic:{uniforms:At([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:At([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:At([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:At([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:At([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:At([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:At([de.points,de.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:At([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:At([de.common,de.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:At([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:At([de.sprite,de.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distance:{uniforms:At([de.common,de.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distance_vert,fragmentShader:Ne.distance_frag},shadow:{uniforms:At([de.lights,de.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};In.physical={uniforms:At([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};var $a={r:0,b:0,g:0},Pf=new lt,I1=new Ve;I1.set(-1,0,0,0,1,0,0,0,1);function Df(i,e,t,n,s,r){let a=new Ge(0),l=s===!0?0:1,o,c,u=null,m=0,h=null,Q=new WeakMap,g=null;function M(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let d=S.mapping;(d===Xn||d===ci||d===Bs||d===zs)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=f(E):S=e.get(S)}return S}function f(E){let S=E.background,d=Q.get(E);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},Q.set(E,d));let y=E.backgroundBlurriness;if(d.texture!==S||d.version!==S.pmremVersion||d.blurriness!==y){let H=S.image;if(!(H&&(S.isCubeTexture===!0?H.length===6&&H.includes(void 0)===!1:H.height>0)))return null;g===null&&(g=new bl(i)),d.renderTarget=g.fromTexture(S,y,d.renderTarget),d.texture!==S&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),S.addEventListener("dispose",d.onTextureDispose),d.texture=S),d.version=S.pmremVersion,d.blurriness=y}return d.renderTarget.texture}function p(E){let S=!1,d=M(E);d===null?L(a,l):d&&d.isColor&&(L(d,1),S=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(E,S){let d=M(S);d&&d.isCubeTexture?(c===void 0&&(c=new Rt(new ts(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:Vi(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,H,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Pf.makeRotationFromEuler(S.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(I1),c.material.toneMapped=ke.getTransfer(d.colorSpace)!==qe,(u!==d||m!==d.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=d,m=d.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(o===void 0&&(o=new Rt(new si(2,2),new Ct({name:"BackgroundMaterial",uniforms:Vi(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=d,o.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,o.material.toneMapped=ke.getTransfer(d.colorSpace)!==qe,d.matrixAutoUpdate===!0&&d.updateMatrix(),o.material.uniforms.uvTransform.value.copy(d.matrix),(u!==d||m!==d.version||h!==i.toneMapping)&&(o.material.needsUpdate=!0,u=d,m=d.version,h=i.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function L(E,S){E.getRGB($a,_l(i)),t.buffers.color.setClear($a.r,$a.g,$a.b,S,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),Q=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),l=S,L(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,L(a,l)},render:p,addToRenderList:b,dispose:T}}function Nf(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function l(D,z,V,F,k){let J=!1,B=m(D,F,V,z);r!==B&&(r=B,c(r.object)),J=Q(D,F,V,k),J&&g(D,F,V,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,T(D,z,V,F),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function o(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function m(D,z,V,F){let k=F.wireframe===!0,J=n[z.id];J===void 0&&(J={},n[z.id]=J);let B=D.isInstancedMesh===!0?D.id:0,K=J[B];K===void 0&&(K={},J[B]=K);let Z=K[V.id];Z===void 0&&(Z={},K[V.id]=Z);let $=Z[k];return $===void 0&&($=h(o()),Z[k]=$),$}function h(D){let z=[],V=[],F=[];for(let k=0;k<t;k++)z[k]=0,V[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:V,attributeDivisors:F,object:D,attributes:{},index:null}}function Q(D,z,V,F){let k=r.attributes,J=z.attributes,B=0,K=V.getAttributes();for(let Z in K)if(K[Z].location>=0){let Qe=k[Z],ge=J[Z];if(ge===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(ge=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(ge=D.instanceColor)),Qe===void 0||Qe.attribute!==ge||ge&&Qe.data!==ge.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function g(D,z,V,F){let k={},J=z.attributes,B=0,K=V.getAttributes();for(let Z in K)if(K[Z].location>=0){let Qe=J[Z];Qe===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(Qe=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(Qe=D.instanceColor));let ge={};ge.attribute=Qe,Qe&&Qe.data&&(ge.data=Qe.data),k[Z]=ge,B++}r.attributes=k,r.attributesNum=B,r.index=F}function M(){let D=r.newAttributes;for(let z=0,V=D.length;z<V;z++)D[z]=0}function f(D){p(D,0)}function p(D,z){let V=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;V[D]=1,F[D]===0&&(i.enableVertexAttribArray(D),F[D]=1),k[D]!==z&&(i.vertexAttribDivisor(D,z),k[D]=z)}function b(){let D=r.newAttributes,z=r.enabledAttributes;for(let V=0,F=z.length;V<F;V++)z[V]!==D[V]&&(i.disableVertexAttribArray(V),z[V]=0)}function L(D,z,V,F,k,J,B){B===!0?i.vertexAttribIPointer(D,z,V,k,J):i.vertexAttribPointer(D,z,V,F,k,J)}function T(D,z,V,F){M();let k=F.attributes,J=V.getAttributes(),B=z.defaultAttributeValues;for(let K in J){let Z=J[K];if(Z.location>=0){let $=k[K];if($===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),$!==void 0){let Qe=$.normalized,ge=$.itemSize,Oe=e.get($);if(Oe===void 0)continue;let q=Oe.buffer,fe=Oe.type,xe=Oe.bytesPerElement,Te=fe===i.INT||fe===i.UNSIGNED_INT||$.gpuType===ma;if($.isInterleavedBufferAttribute){let pe=$.data,Ie=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,ut=$.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Ae=0;Ae<Z.locationSize;Ae++)p(Z.location+Ae,pe.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ae=0;Ae<Z.locationSize;Ae++)f(Z.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ae=0;Ae<Z.locationSize;Ae++)L(Z.location+Ae,ge/Z.locationSize,fe,Qe,Ie*xe,(ut+ge/Z.locationSize*Ae)*xe,Te)}else{if($.isInstancedBufferAttribute){for(let pe=0;pe<Z.locationSize;pe++)p(Z.location+pe,$.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let pe=0;pe<Z.locationSize;pe++)f(Z.location+pe);i.bindBuffer(i.ARRAY_BUFFER,q);for(let pe=0;pe<Z.locationSize;pe++)L(Z.location+pe,ge/Z.locationSize,fe,Qe,ge*xe,ge/Z.locationSize*pe*xe,Te)}}else if(B!==void 0){let Qe=B[K];if(Qe!==void 0)switch(Qe.length){case 2:i.vertexAttrib2fv(Z.location,Qe);break;case 3:i.vertexAttrib3fv(Z.location,Qe);break;case 4:i.vertexAttrib4fv(Z.location,Qe);break;default:i.vertexAttrib1fv(Z.location,Qe)}}}}b()}function E(){H();for(let D in n){let z=n[D];for(let V in z){let F=z[V];for(let k in F){let J=F[k];for(let B in J)u(J[B].object),delete J[B];delete F[k]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let z=n[D.id];for(let V in z){let F=z[V];for(let k in F){let J=F[k];for(let B in J)u(J[B].object),delete J[B];delete F[k]}}delete n[D.id]}function d(D){for(let z in n){let V=n[z];for(let F in V){let k=V[F];if(k[D.id]===void 0)continue;let J=k[D.id];for(let B in J)u(J[B].object),delete J[B];delete k[D.id]}}}function y(D){for(let z in n){let V=n[z],F=D.isInstancedMesh===!0?D.id:0,k=V[F];if(k!==void 0){for(let J in k){let B=k[J];for(let K in B)u(B[K].object),delete B[K];delete k[J]}delete V[F],Object.keys(V).length===0&&delete n[z]}}}function H(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:H,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:d,initAttributes:M,enableAttribute:f,disableUnusedAttributes:b}}function Uf(i,e,t){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),t.update(c,n,1)}function a(o,c,u){u!==0&&(i.drawArraysInstanced(n,o,c,u),t.update(c,n,u))}function l(o,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,u);let h=0;for(let Q=0;Q<u;Q++)h+=c[Q];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Ff(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==vn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(d){let y=d===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Wt&&d!==on&&!y&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=o(c);u!==c&&(Ce("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&Ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let Q=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:Q,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:b,maxVaryings:L,maxFragmentUniforms:T,maxSamples:E,samples:S}}function Of(i){let e=this,t=null,n=0,s=!1,r=!1,a=new gn,l=new Ve,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){let Q=m.length!==0||h||n!==0||s;return s=h,n=m.length,Q},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,h){t=u(m,h,0)},this.setState=function(m,h,Q){let g=m.clippingPlanes,M=m.clipIntersection,f=m.clipShadows,p=i.get(m);if(!s||g===null||g.length===0||r&&!f)r?u(null):c();else{let b=r?0:n,L=b*4,T=p.clippingState||null;o.value=T,T=u(g,h,L,Q);for(let E=0;E!==L;++E)T[E]=t[E];p.clippingState=T,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(m,h,Q,g){let M=m!==null?m.length:0,f=null;if(M!==0){if(f=o.value,g!==!0||f===null){let p=Q+M*4,b=h.matrixWorldInverse;l.getNormalMatrix(b),(f===null||f.length<p)&&(f=new Float32Array(p));for(let L=0,T=Q;L!==M;++L,T+=4)a.copy(m[L]).applyMatrix4(b,l),a.normal.toArray(f,T),f[T+3]=a.constant}o.value=f,o.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,f}}var m1=256,Bf=3,zf=20,P1=256,D1=16,kf=3,Zf=new U,Gf=new Ge,no=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new eo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=Zf}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let m=o.autoClear,h=o.autoClearColor,Q=o.autoClearDepth,g=o.autoClearStencil,M=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,M===null&&(e.background=o.getClearColor(Gf));let f=new ns(n,s,u);return f.position.copy(l),f.update(o,e),o.autoClear=m,o.autoClearColor=h,o.autoClearDepth=Q,o.autoClearStencil=g,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(m1,Ka(e))}_fromTexture(e,t){e.mapping===Xn||e.mapping===ci?this._setSize(e.image.length===0?m1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=to(e,!1,!1),n=Math.log2(e)-Bf;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=to(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Wf(),this._integrationMaterial=Xf());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/D1);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-kf)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(P1*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qf());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Wf(){return os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${P1}u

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
	`)}function Xf(){return os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:D1}},`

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
	`)}function qf(){return os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zf}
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
	`)}function Yf(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,Q=!1){return h==null?null:Q?a(h):r(h)}function r(h){if(h&&h.isTexture){let Q=h.mapping;if(Q===Bs||Q===zs)if(e.has(h)){let g=e.get(h).texture;return l(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let M=new $s(g.height);return M.fromEquirectangularTexture(i,h),e.set(h,M),h.addEventListener("dispose",c),l(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let Q=h.mapping,g=Q===Bs||Q===zs,M=Q===Xn||Q===ci;if(g||M){let f=t.get(h),p=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new no(i)),f=g?n.fromEquirectangular(h,f):n.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{let b=h.image;return g&&b&&b.height>0||M&&b&&o(b)?(n===null&&(n=new no(i)),f=g?n.fromEquirectangular(h):n.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function l(h,Q){return Q===Bs?h.mapping=Xn:Q===zs&&(h.mapping=ci),h}function o(h){let Q=0,g=6;for(let M=0;M<g;M++)h[M]!==void 0&&Q++;return Q===g}function c(h){let Q=h.target;Q.removeEventListener("dispose",c);let g=e.get(Q);g!==void 0&&(e.delete(Q),g.dispose())}function u(h){let Q=h.target;Q.removeEventListener("dispose",u);let g=t.get(Q);g!==void 0&&(t.delete(Q),g.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Jf(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&An("WebGLRenderer: "+n+" extension not supported."),s}}}function Kf(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function l(g){o(g.target)}function o(g){g.index!==null&&e.remove(g.index);for(let f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",l),delete s[g.id],a.unregister(g);let M=r.get(g);M&&(e.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",l),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(g){let M=g.attributes;for(let f in M)e.update(M[f],i.ARRAY_BUFFER)}function m(g){let M=g.index,f=g.attributes.position,p=0;if(f===void 0)return;let b=M!==null?M.count:f.count-1,L=f.count>=65535?Cs:Rs,T=new L(Math.ceil(b/3)*6,1),E=T.array;if(M!==null){let d=M.array;p=M.version;for(let y=0,H=0;y<b;y+=3){let w=d[y+0],D=d[y+1],z=d[y+2];E[H++]=w,E[H++]=D,E[H++]=D,E[H++]=z,E[H++]=z,E[H++]=w}}else{p=f.version;for(let d=0,y=0;d<b;d+=3){let H=d+0,w=d+1,D=d+2;E[y++]=H,E[y++]=w,E[y++]=w,E[y++]=D,E[y++]=D,E[y++]=H}}T.version=p;let S=r.get(g);S&&e.remove(S),r.set(g,T)}function h(g){let M=r.get(g);if(M){let f=g.index;f!==null&&M.version<f.version&&m(g)}else m(g);return r.get(g)}function Q(){for(let g in s){let M=s[g].deref();M!==void 0&&o(M)}}return{get:c,update:u,getWireframeAttribute:h,dispose:Q}}function $f(i,e,t){let n;function s(m){n=m}let r,a;function l(m){r=m.type,a=m.bytesPerElement}function o(m,h){i.drawElements(n,h,r,m*a),t.update(h,n,1)}function c(m,h,Q){Q!==0&&(i.drawElementsInstanced(n,h,r,m*a,Q),t.update(h,n,Q))}function u(m,h,Q){if(Q===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,m,0,Q);let M=0;for(let f=0;f<Q;f++)M+=h[f];t.update(M,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function jf(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Le("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function e2(i,e,t){let n=new WeakMap,s=new Je;function r(a,l,o){let c=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=u!==void 0?u.length:0,h=n.get(l);if(h===void 0||h.count!==m){let H=function(){d.dispose(),n.delete(l),l.removeEventListener("dispose",H)};h!==void 0&&h.texture.dispose();let Q=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,f=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],L=0;Q===!0&&(L=1),g===!0&&(L=2),M===!0&&(L=3);let T=l.attributes.position.count*L,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let S=new Float32Array(T*E*4*m),d=new As(S,T,E,m);d.type=on,d.needsUpdate=!0;let y=L*4;for(let w=0;w<m;w++){let D=f[w],z=p[w],V=b[w],F=T*E*4*w;for(let k=0;k<D.count;k++){let J=k*y;Q===!0&&(s.fromBufferAttribute(D,k),S[F+J+0]=s.x,S[F+J+1]=s.y,S[F+J+2]=s.z,S[F+J+3]=0),g===!0&&(s.fromBufferAttribute(z,k),S[F+J+4]=s.x,S[F+J+5]=s.y,S[F+J+6]=s.z,S[F+J+7]=0),M===!0&&(s.fromBufferAttribute(V,k),S[F+J+8]=s.x,S[F+J+9]=s.y,S[F+J+10]=s.z,S[F+J+11]=V.itemSize===4?s.w:1)}}h={count:m,texture:d,size:new Ue(T,E)},n.set(l,h),l.addEventListener("dispose",H)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let Q=0;for(let M=0;M<c.length;M++)Q+=c[M];let g=l.morphTargetsRelative?1:1-Q;o.getUniforms().setValue(i,"morphTargetBaseInfluence",g),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function t2(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,m=c.geometry,h=e.get(c,m);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let Q=c.skeleton;r.get(Q)!==u&&(Q.update(),r.set(Q,u))}return h}function l(){r=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:l}}var n2={[Yo]:"LINEAR_TONE_MAPPING",[Jo]:"REINHARD_TONE_MAPPING",[Ko]:"CINEON_TONE_MAPPING",[$o]:"ACES_FILMIC_TONE_MAPPING",[el]:"AGX_TONE_MAPPING",[tl]:"NEUTRAL_TONE_MAPPING",[jo]:"CUSTOM_TONE_MAPPING"};function i2(i,e,t,n,s,r){let a=new Zt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new _n;u.setAttribute("position",new rn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new rn([0,2,0,0,2,0],2));let m=new jr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Rt(u,m),Q=new da(-1,1,1,-1,0,1),g=null,M=null,f=!1,p,b=null,L=[],T=!1,E=performance.now();this.setSize=function(S,d){a.setSize(S,d),l!==null&&l.setSize(S,d),o!==null&&o.setSize(S,d);for(let y=0;y<L.length;y++){let H=L[y];H.setSize&&H.setSize(S,d)}},this.setEffects=function(S){L=S,T=L.length>0&&L[0].isRenderPass===!0;let d=a.width,y=a.height;L.length>0&&l===null&&(l=new Zt(d,y,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),o=new Zt(d,y,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let H=s===!0&&L.some(w=>w.needsDepthTexture===!0);H!==(a.depthTexture!==null)&&(H===!0&&c===null&&(c=new Wn(d,y),r===!0&&(c.format=Vn,c.type=Ci)),a.dispose(),a.depthTexture=H?c:null,a.resolveDepthBuffer=H,a.storeMultisampledDepthBuffer=H);for(let w=0;w<L.length;w++){let D=L[w];D.setSize&&D.setSize(d,y),H&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,d){if(f||S.toneMapping===Cn&&L.length===0)return!1;if(b=d,d!==null){let y=d.width,H=d.height;(a.width!==y||a.height!==H)&&this.setSize(y,H)}return T===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=Cn,!0},this.hasRenderPass=function(){return T},this.end=function(S){S.toneMapping=p,f=!0;let d=performance.now(),y=(d-E)/1e3;E=d;let H=a,w=l;for(let D=0;D<L.length;D++){let z=L[D];z.enabled!==!1&&(z.render(S,w,H,y),z.needsSwap!==!1&&(H=w,w=w===l?o:l))}if(g!==S.outputColorSpace||M!==S.toneMapping){g=S.outputColorSpace,M=S.toneMapping,m.defines={},ke.getTransfer(g)===qe&&(m.defines.SRGB_TRANSFER="");let D=n2[M];D&&(m.defines[D]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=H.texture,S.setRenderTarget(b),S.render(h,Q),b=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),m.dispose()}}var N1=new Lt,U1=new Wn(1,1),F1=new Ps(1),O1=new As,B1=new qr,z1=new Hs,Q1=[],g1=[],_1=new Float32Array(16),x1=new Float32Array(9),M1=new Float32Array(4);function ls(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Q1[s];if(r===void 0&&(r=new Float32Array(s),Q1[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function mt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function so(i,e){let t=g1[e];t===void 0&&(t=new Int32Array(e),g1[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function s2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function r2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function a2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function o2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function l2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(mt(t,n))return;M1.set(n),i.uniformMatrix2fv(this.addr,!1,M1),Qt(t,n)}}function c2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(mt(t,n))return;x1.set(n),i.uniformMatrix3fv(this.addr,!1,x1),Qt(t,n)}}function u2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(mt(t,n))return;_1.set(n),i.uniformMatrix4fv(this.addr,!1,_1),Qt(t,n)}}function h2(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function d2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function f2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function p2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function m2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Q2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function g2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function _2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function ro(i){return i.version===0&&(i.compareFunction=pl,i.needsUpdate=!0),i}function x2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ro(U1):r=N1,t.setTexture2D(e||r,s)}function M2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||B1,s)}function v2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ro(F1):r=z1,t.setTextureCube(e||r,s)}function y2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||O1,s)}function S2(i){switch(i){case 5126:return s2;case 35664:return r2;case 35665:return a2;case 35666:return o2;case 35674:return l2;case 35675:return c2;case 35676:return u2;case 5124:case 35670:return h2;case 35667:case 35671:return d2;case 35668:case 35672:return f2;case 35669:case 35673:return p2;case 5125:return m2;case 36294:return Q2;case 36295:return g2;case 36296:return _2;case 35678:case 36198:case 36298:case 36306:case 35682:return x2;case 35679:case 36299:case 36307:return M2;case 35680:case 36300:case 36308:case 36293:return v2;case 36289:case 36303:case 36311:case 36292:return y2}}function b2(i,e){i.uniform1fv(this.addr,e)}function T2(i,e){let t=ls(e,this.size,2);i.uniform2fv(this.addr,t)}function A2(i,e){let t=ls(e,this.size,3);i.uniform3fv(this.addr,t)}function E2(i,e){let t=ls(e,this.size,4);i.uniform4fv(this.addr,t)}function w2(i,e){let t=ls(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function L2(i,e){let t=ls(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function R2(i,e){let t=ls(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function C2(i,e){i.uniform1iv(this.addr,e)}function V2(i,e){i.uniform2iv(this.addr,e)}function H2(i,e){i.uniform3iv(this.addr,e)}function I2(i,e){i.uniform4iv(this.addr,e)}function P2(i,e){i.uniform1uiv(this.addr,e)}function D2(i,e){i.uniform2uiv(this.addr,e)}function N2(i,e){i.uniform3uiv(this.addr,e)}function U2(i,e){i.uniform4uiv(this.addr,e)}function F2(i,e,t){let n=this.cache,s=e.length,r=so(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ro(U1):a=N1;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function O2(i,e,t){let n=this.cache,s=e.length,r=so(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||B1,r[a])}function B2(i,e,t){let n=this.cache,s=e.length,r=so(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ro(F1):a=z1;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function z2(i,e,t){let n=this.cache,s=e.length,r=so(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||O1,r[a])}function k2(i){switch(i){case 5126:return b2;case 35664:return T2;case 35665:return A2;case 35666:return E2;case 35674:return w2;case 35675:return L2;case 35676:return R2;case 5124:case 35670:return C2;case 35667:case 35671:return V2;case 35668:case 35672:return H2;case 35669:case 35673:return I2;case 5125:return P2;case 36294:return D2;case 36295:return N2;case 36296:return U2;case 35678:case 36198:case 36298:case 36306:case 35682:return F2;case 35679:case 36299:case 36307:return O2;case 35680:case 36300:case 36308:case 36293:return B2;case 36289:case 36303:case 36311:case 36292:return z2}}var Tl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=S2(t.type)}},Al=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=k2(t.type)}},El=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},yl=/(\w+)(\])?(\[|\.)?/g;function v1(i,e){i.seq.push(e),i.map[e.id]=e}function Z2(i,e,t){let n=i.name,s=n.length;for(yl.lastIndex=0;;){let r=yl.exec(n),a=yl.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){v1(t,c===void 0?new Tl(l,i,e):new Al(l,i,e));break}else{let m=t.map[l];m===void 0&&(m=new El(l),v1(t,m)),t=m}}}var as=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);Z2(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function y1(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var G2=37297,W2=0;function X2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var S1=new Ve;function q2(i){ke._getMatrix(S1,ke.workingColorSpace,i);let e=`mat3( ${S1.elements.map(t=>t.toFixed(4))} )`;switch(ke.getTransfer(i)){case Ss:return[e,"LinearTransferOETF"];case qe:return[e,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function b1(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+X2(i.getShaderSource(e),l)}else return r}function Y2(i,e){let t=q2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J2={[Yo]:"Linear",[Jo]:"Reinhard",[Ko]:"Cineon",[$o]:"ACESFilmic",[el]:"AgX",[tl]:"Neutral",[jo]:"Custom"};function K2(i,e){let t=J2[e];return t===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ja=new U;function $2(){ke.getLuminanceCoefficients(ja);let i=ja.x.toFixed(4),e=ja.y.toFixed(4),t=ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function e0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function t0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Ks(i){return i!==""}function T1(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function A1(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var n0=/^[ \t]*#include +<([\w\d./]+)>/gm;function wl(i){return i.replace(n0,i0)}function i0(i,e){let t=Ne[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wl(t)}var s0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function E1(i){return i.replace(s0,r0)}function r0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function w1(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var a0={[Os]:"SHADOWMAP_TYPE_PCF",[is]:"SHADOWMAP_TYPE_VSM"};function o0(i){return a0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var l0={[ci]:"ENVMAP_MODE_REFRACTION"};function c0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":l0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var u0={[qo]:"ENVMAP_BLENDING_MULTIPLY",[Wc]:"ENVMAP_BLENDING_MIX",[Xc]:"ENVMAP_BLENDING_ADD"};function h0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":u0[i.combine]||"ENVMAP_BLENDING_NONE"}function d0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=o0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=c0(t),m=h0(t),h=j2(t),Q=e0(r),g=s.createProgram(),M,f,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,Q].filter(Ks).join(`
`),M.length>0&&(M+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,Q].filter(Ks).join(`
`),f.length>0&&(f+=`
`)):(M=[w1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,Q,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),f=[w1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,Q,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cn?"#define TONE_MAPPING":"",t.toneMapping!==Cn?Ne.tonemapping_pars_fragment:"",t.toneMapping!==Cn?K2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,Y2("linearToOutputTexel",t.outputColorSpace),$2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ks).join(`
`)),a=wl(a),a=T1(a,t),a=A1(a,t),l=wl(l),l=T1(l,t),l=A1(l,t),a=E1(a),l=E1(l),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,f=["#define varying in",t.glslVersion===ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=p+M+a,L=p+f+l,T=y1(s,s.VERTEX_SHADER,b),E=y1(s,s.FRAGMENT_SHADER,L);s.attachShader(g,T),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(w){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(T)||"",V=s.getShaderInfoLog(E)||"",F=D.trim(),k=z.trim(),J=V.trim(),B=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,E);else{let Z=b1(s,T,"vertex"),$=b1(s,E,"fragment");Le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+F+`
`+Z+`
`+$)}else F!==""?Ce("WebGLProgram: Program Info Log:",F):(k===""||J==="")&&(K=!1);K&&(w.diagnostics={runnable:B,programLog:F,vertexShader:{log:k,prefix:M},fragmentShader:{log:J,prefix:f}})}s.deleteShader(T),s.deleteShader(E),d=new as(s,g),y=t0(s,g)}let d;this.getUniforms=function(){return d===void 0&&S(this),d};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(g,G2)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=W2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=E,this}var f0=0,Ll=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rl(e),t.set(e,n)),n}},Rl=class{constructor(e){this.id=f0++,this.code=e,this.usedTimes=0}};function p0(i){return i===ui||i===Xs||i===qs}function m0(i,e,t,n,s,r){let a=new Es,l=new Ll,o=new Set,c=[],u=new Map,m=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function Q(d){return o.add(d),d===0?"uv":`uv${d}`}function g(d,y,H,w,D,z){let V=w.fog,F=D.geometry,k=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?w.environment:null,J=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,B=e.get(d.envMap||k,J),K=h[d.type],Z=n.precision;d.precision!==null&&(Z=n.getMaxPrecision(d.precision),Z!==d.precision&&Ce("WebGLProgram.getParameters:",d.precision,"not supported, using",Z,"instead."));let $=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Qe=$!==void 0?$.length:0,ge=0;F.morphAttributes.position!==void 0&&(ge=1),F.morphAttributes.normal!==void 0&&(ge=2),F.morphAttributes.color!==void 0&&(ge=3);let Oe,q,fe,xe;if(K){let he=In[K];Oe=he.vertexShader,q=he.fragmentShader}else{Oe=d.vertexShader,q=d.fragmentShader;let he=l.getVertexShaderStage(d),De=l.getFragmentShaderStage(d);l.update(d,he,De),fe=he.id,xe=De.id}let Te=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Ie=D.isInstancedMesh===!0,ut=D.isBatchedMesh===!0,Ae=!!d.map,Ye=!!d.matcap,tt=!!B,Be=tt&&B.isPMREMTexture===!0,xt=!!d.aoMap,at=!!d.lightMap,$t=!!d.bumpMap&&d.wireframe===!1,nt=!!d.normalMap,un=!!d.displacementMap,Mt=!!d.emissiveMap,Ft=!!d.metalnessMap,jt=!!d.roughnessMap,en=d.anisotropy>0,C=d.clearcoat>0,tn=d.diffuseRoughness>0,it=d.dispersion>0,st=d.retroreflectivity>0,re=d.iridescence>0,ft=d.sheen>0,Ee=d.transmission>0,He=en&&!!d.anisotropyMap,v=C&&!!d.clearcoatMap,_=C&&!!d.clearcoatNormalMap,I=C&&!!d.clearcoatRoughnessMap,j=tn&&!!d.diffuseRoughnessMap,Y=re&&!!d.iridescenceMap,ie=re&&!!d.iridescenceThicknessMap,ae=ft&&!!d.sheenColorMap,W=ft&&!!d.sheenRoughnessMap,X=!!d.specularMap,se=!!d.specularColorMap,_e=!!d.specularIntensityMap,A=Ee&&!!d.transmissionMap,G=Ee&&!!d.thicknessMap,ee=!!d.gradientMap,ne=!!d.alphaMap,ce=d.alphaTest>0,ue=!!d.alphaHash,we=!!d.extensions,te=Cn;d.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(te=i.toneMapping);let Pe=Be?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Se={shaderID:K,shaderType:d.type,shaderName:d.name,vertexShader:Oe,fragmentShader:q,defines:d.defines,customVertexShaderID:fe,customFragmentShaderID:xe,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:Z,batching:ut,batchingColor:ut&&D._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&D.instanceColor!==null,instancingMorph:Ie&&D.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:ke.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Ae,matcap:Ye,envMap:tt,envMapMode:tt&&B.mapping,envMapPMREM:Be,envMapMaxLod:Be?Pe.length-1:null,envMapSize:Be?Pe[0].width:null,aoMap:xt,lightMap:at,bumpMap:$t,normalMap:nt,displacementMap:un,emissiveMap:Mt,normalMapObjectSpace:nt&&d.normalMapType===Jc,normalMapTangentSpace:nt&&d.normalMapType===hl,packedNormalMap:nt&&d.normalMapType===hl&&p0(d.normalMap.format),metalnessMap:Ft,roughnessMap:jt,anisotropy:en,anisotropyMap:He,clearcoat:C,clearcoatMap:v,clearcoatNormalMap:_,clearcoatRoughnessMap:I,diffuseRoughness:tn,diffuseRoughnessMap:j,dispersion:it,retroreflection:st,iridescence:re,iridescenceMap:Y,iridescenceThicknessMap:ie,sheen:ft,sheenColorMap:ae,sheenRoughnessMap:W,specularMap:X,specularColorMap:se,specularIntensityMap:_e,transmission:Ee,transmissionMap:A,thicknessMap:G,gradientMap:ee,opaque:d.transparent===!1&&d.blending===ss&&d.alphaToCoverage===!1,alphaMap:ne,alphaTest:ce,alphaHash:ue,combine:d.combine,mapUv:Ae&&Q(d.map.channel),aoMapUv:xt&&Q(d.aoMap.channel),lightMapUv:at&&Q(d.lightMap.channel),bumpMapUv:$t&&Q(d.bumpMap.channel),normalMapUv:nt&&Q(d.normalMap.channel),displacementMapUv:un&&Q(d.displacementMap.channel),emissiveMapUv:Mt&&Q(d.emissiveMap.channel),metalnessMapUv:Ft&&Q(d.metalnessMap.channel),roughnessMapUv:jt&&Q(d.roughnessMap.channel),anisotropyMapUv:He&&Q(d.anisotropyMap.channel),clearcoatMapUv:v&&Q(d.clearcoatMap.channel),clearcoatNormalMapUv:_&&Q(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&Q(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&Q(d.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&Q(d.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&Q(d.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&Q(d.sheenColorMap.channel),sheenRoughnessMapUv:W&&Q(d.sheenRoughnessMap.channel),specularMapUv:X&&Q(d.specularMap.channel),specularColorMapUv:se&&Q(d.specularColorMap.channel),specularIntensityMapUv:_e&&Q(d.specularIntensityMap.channel),transmissionMapUv:A&&Q(d.transmissionMap.channel),thicknessMapUv:G&&Q(d.thicknessMap.channel),alphaMapUv:ne&&Q(d.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(nt||en),vertexNormals:!!F.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(Ae||ne),fog:!!V,useFog:d.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||F.attributes.normal===void 0&&nt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:pe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Qe,morphTextureStride:ge,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(he=>he.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Ae&&d.map.isVideoTexture===!0&&ke.getTransfer(d.map.colorSpace)===qe,decodeVideoTextureEmissive:Mt&&d.emissiveMap.isVideoTexture===!0&&ke.getTransfer(d.emissiveMap.colorSpace)===qe,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===an,flipSided:d.side===Vt,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:we&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&d.extensions.multiDraw===!0||ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Se.vertexUv1s=o.has(1),Se.vertexUv2s=o.has(2),Se.vertexUv3s=o.has(3),o.clear(),Se}function M(d){let y=[];if(d.shaderID?y.push(d.shaderID):(y.push(d.customVertexShaderID),y.push(d.customFragmentShaderID)),d.defines!==void 0)for(let H in d.defines)y.push(H),y.push(d.defines[H]);return d.isRawShaderMaterial===!1&&(f(y,d),p(y,d)),y.push(d.customProgramCacheKey),y.join()}function f(d,y){d.push(y.precision),d.push(y.outputColorSpace),d.push(y.envMapMode),d.push(y.envMapPMREM),d.push(y.envMapMaxLod),d.push(y.envMapSize),d.push(y.mapUv),d.push(y.alphaMapUv),d.push(y.lightMapUv),d.push(y.aoMapUv),d.push(y.bumpMapUv),d.push(y.normalMapUv),d.push(y.displacementMapUv),d.push(y.emissiveMapUv),d.push(y.metalnessMapUv),d.push(y.roughnessMapUv),d.push(y.anisotropyMapUv),d.push(y.clearcoatMapUv),d.push(y.clearcoatNormalMapUv),d.push(y.clearcoatRoughnessMapUv),d.push(y.diffuseRoughnessMapUv),d.push(y.iridescenceMapUv),d.push(y.iridescenceThicknessMapUv),d.push(y.sheenColorMapUv),d.push(y.sheenRoughnessMapUv),d.push(y.specularMapUv),d.push(y.specularColorMapUv),d.push(y.specularIntensityMapUv),d.push(y.transmissionMapUv),d.push(y.thicknessMapUv),d.push(y.combine),d.push(y.fogExp2),d.push(y.sizeAttenuation),d.push(y.morphTargetsCount),d.push(y.numSunLights),d.push(y.numDirLights),d.push(y.numPointLights),d.push(y.numSpotLights),d.push(y.numSpotLightMaps),d.push(y.numHemiLights),d.push(y.numRectAreaLights),d.push(y.numSunLightShadows),d.push(y.numDirLightShadows),d.push(y.numPointLightShadows),d.push(y.numSpotLightShadows),d.push(y.numSpotLightShadowsWithMaps),d.push(y.numLightProbeGrids),d.push(y.shadowMapType),d.push(y.toneMapping),d.push(y.numClippingPlanes),d.push(y.numClipIntersection),d.push(y.depthPacking)}function p(d,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function b(d){let y=h[d.type],H;if(y){let w=In[y];H=c1.clone(w.uniforms)}else H=d.uniforms;return H}function L(d,y){let H=u.get(y);return H!==void 0?++H.usedTimes:(H=new d0(i,y,d,s),c.push(H),u.set(y,H)),H}function T(d){if(--d.usedTimes===0){let y=c.indexOf(d);c[y]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}}function E(d){l.remove(d)}function S(){l.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:b,acquireProgram:L,releaseProgram:T,releaseShaderCache:E,programs:c,dispose:S}}function Q0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function g0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function L1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function R1(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let Q=0;return h.isInstancedMesh&&(Q+=2),h.isSkinnedMesh&&(Q+=1),Q}function l(h,Q,g,M,f,p){let b=i[e];return b===void 0?(b={id:h.id,object:h,geometry:Q,material:g,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:f,group:p},i[e]=b):(b.id=h.id,b.object=h,b.geometry=Q,b.material=g,b.materialVariant=a(h),b.groupOrder=M,b.renderOrder=h.renderOrder,b.z=f,b.group=p),e++,b}function o(h,Q,g,M,f,p,b){b.reversedDepth===!0&&(f=-f);let L=l(h,Q,g,M,f,p);g.transmission>0?n.push(L):g.transparent===!0?s.push(L):t.push(L)}function c(h,Q,g,M,f,p){let b=l(h,Q,g,M,f,p);g.transmission>0?n.unshift(b):g.transparent===!0?s.unshift(b):t.unshift(b)}function u(h,Q){t.length>1&&t.sort(h||g0),n.length>1&&n.sort(Q||L1),s.length>1&&s.sort(Q||L1)}function m(){for(let h=e,Q=i.length;h<Q;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:m,sort:u}}function _0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new R1,i.set(n,[a])):s>=r.length?(a=new R1,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function x0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ge};break;case"SpotLight":t={position:new U,direction:new U,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function M0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var v0=0;function y0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function S0(i){let e=new x0,t=M0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new lt,a=new lt;function l(c){let u=0,m=0,h=0,Q=0,g=0,M=0,f=0,p=0,b=0,L=0,T=0,E=0,S=0,d=0,y=0,H=0;c.sort(y0);for(let D=0,z=c.length;D<z;D++){let V=c[D],F=V.color,k=V.intensity,J=V.distance,B=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===ui?B=V.shadow.map.texture:B=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)u+=F.r*k,m+=F.g*k,h+=F.b*k;else if(V.isSunLight){let K=e.get(V);if(K.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let Z=V.shadow,$=t.get(V);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[g]=$,n.sunShadowMap[g]=B;let Qe=Z.getViewportCount();for(let ge=0;ge<Qe;ge++)n.sunShadowMatrix[M+ge]=Z.getMatrix(ge),n.sunShadowCascade[M+ge]=Z._cascadeData[ge];M+=Qe,g++}n.sun[Q]=K,Q++}else if(V.isDirectionalLight){let K=e.get(V);if(K.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let Z=V.shadow,$=t.get(V);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,n.directionalShadow[f]=$,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=V.shadow.matrix,E++}n.directional[f]=K,f++}else if(V.isSpotLight){let K=e.get(V);K.position.setFromMatrixPosition(V.matrixWorld),K.color.copy(F).multiplyScalar(k),K.distance=J,K.coneCos=Math.cos(V.angle),K.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),K.decay=V.decay,n.spot[b]=K;let Z=V.shadow;if(V.map&&(n.spotLightMap[y]=V.map,y++,Z.updateMatrices(V),V.castShadow&&H++),n.spotLightMatrix[b]=Z.matrix,V.castShadow){let $=t.get(V);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,n.spotShadow[b]=$,n.spotShadowMap[b]=B,d++}b++}else if(V.isRectAreaLight){let K=e.get(V);K.color.copy(F).multiplyScalar(k),K.halfWidth.set(V.width*.5,0,0),K.halfHeight.set(0,V.height*.5,0),n.rectArea[L]=K,L++}else if(V.isPointLight){let K=e.get(V);if(K.color.copy(V.color).multiplyScalar(V.intensity),K.distance=V.distance,K.decay=V.decay,V.castShadow){let Z=V.shadow,$=t.get(V);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,$.shadowCameraNear=Z.camera.near,$.shadowCameraFar=Z.camera.far,n.pointShadow[p]=$,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=V.shadow.matrix,S++}n.point[p]=K,p++}else if(V.isHemisphereLight){let K=e.get(V);K.skyColor.copy(V.color).multiplyScalar(k),K.groundColor.copy(V.groundColor).multiplyScalar(k),n.hemi[T]=K,T++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=h;let w=n.hash;(w.sunLength!==Q||w.directionalLength!==f||w.pointLength!==p||w.spotLength!==b||w.rectAreaLength!==L||w.hemiLength!==T||w.numSunShadows!==g||w.numDirectionalShadows!==E||w.numPointShadows!==S||w.numSpotShadows!==d||w.numSpotMaps!==y)&&(n.sun.length=Q,n.directional.length=f,n.spot.length=b,n.rectArea.length=L,n.point.length=p,n.hemi.length=T,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+y-H,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=H,w.sunLength=Q,w.directionalLength=f,w.pointLength=p,w.spotLength=b,w.rectAreaLength=L,w.hemiLength=T,w.numSunShadows=g,w.numDirectionalShadows=E,w.numPointShadows=S,w.numSpotShadows=d,w.numSpotMaps=y,n.version=v0++)}function o(c,u){let m=0,h=0,Q=0,g=0,M=0,f=0,p=u.matrixWorldInverse;for(let b=0,L=c.length;b<L;b++){let T=c[b];if(T.isSunLight){let E=n.sun[m];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(p),m++}else if(T.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),h++}else if(T.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(T.isRectAreaLight){let E=n.rectArea[M];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(T.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),M++}else if(T.isPointLight){let E=n.point[Q];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(p),Q++}else if(T.isHemisphereLight){let E=n.hemi[f];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(p),f++}}}return{setup:l,setupView:o,state:n}}function C1(i){let e=new S0(i),t=[],n=[],s=[];function r(m){u.camera=m,t.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function l(m){n.push(m)}function o(){e.setup(t),s.sort((m,h)=>m.priority-h.priority||m.id-h.id)}function c(m){e.setupView(t,m)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function b0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new C1(i),e.set(s,[l])):r>=a.length?(l=new C1(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var T0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A0=`uniform sampler2D shadow_pass;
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
}`,E0=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],w0=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],V1=new lt,Js=new U,Sl=new U;function L0(i,e,t){let n=new wi,s=new Ue,r=new Ue,a=new Je,l=new ea,o=new ta,c={},u=t.maxTextureSize,m={[li]:Vt,[Vt]:li,[an]:an},h=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:T0,fragmentShader:A0}),Q=h.clone();Q.defines.HORIZONTAL_PASS=1;let g=new _n;g.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Rt(g,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Os;let p=this.type;this.render=function(S,d,y){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===Ec&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Os);let H=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Li),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let V=p!==this.type;V&&d.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(k=>k.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,k=S.length;F<k;F++){let J=S[F],B=J.shadow;if(B===void 0){Ce("WebGLShadowMap:",J,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let K=B.getFrameExtents();s.multiply(K),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,B.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=Z,B.map===null||V===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===is){if(J.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Zt(s.x,s.y,{format:ui,type:Mn,minFilter:vt,magFilter:vt,generateMipmaps:!1}),B.map.texture.name=J.name+".shadowMap",B.map.depthTexture=new Wn(s.x,s.y,on),B.map.depthTexture.name=J.name+".shadowMapDepth",B.map.depthTexture.format=En,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=rt,B.map.depthTexture.magFilter=rt}else J.isPointLight?(B.map=new $s(s.x),B.map.depthTexture=new Ps(s.x,xn)):(B.map=new Zt(s.x,s.y),B.map.depthTexture=new Wn(s.x,s.y,xn)),B.map.depthTexture.name=J.name+".shadowMap",B.map.depthTexture.format=En,this.type===Os?(B.map.depthTexture.compareFunction=Z?fl:dl,B.map.depthTexture.minFilter=vt,B.map.depthTexture.magFilter=vt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=rt,B.map.depthTexture.magFilter=rt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let $=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();J.isPointLight!==!0&&B.updateMatrices(J,y);let Qe=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:y.layers;for(let ge=0;ge<$;ge++){let Oe=B.getCamera(ge);if(J.isPointLight){let q=B.camera,fe=B.matrix,xe=J.distance||q.far;xe!==q.far&&(q.far=xe,q.updateProjectionMatrix()),Js.setFromMatrixPosition(J.matrixWorld),q.position.copy(Js),Sl.copy(q.position),Sl.add(E0[ge]),q.up.copy(w0[ge]),q.lookAt(Sl),q.updateMatrixWorld(),fe.makeTranslation(-Js.x,-Js.y,-Js.z),V1.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(V1,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(B.map),i.clear());let q=B.getViewport(ge);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),z.viewport(a)}n=B.getFrustum(ge),T(d,y,Oe,J,Qe,this.type)}B.isPointLightShadow!==!0&&this.type===is&&b(B,y),B.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(H,w,D)};function b(S,d){let y=e.update(M);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,Q.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,Q.needsUpdate=!0),S.mapPass===null?S.mapPass=new Zt(s.x,s.y,{format:ui,type:Mn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(d,null,y,h,M,null),Q.uniforms.shadow_pass.value=S.mapPass.texture,Q.uniforms.resolution.value.set(S.map.width,S.map.height),Q.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(d,null,y,Q,M,null)}function L(S,d,y,H){let w=null,D=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)w=D;else if(w=y.isPointLight===!0?o:l,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let z=w.uuid,V=d.uuid,F=c[z];F===void 0&&(F={},c[z]=F);let k=F[V];k===void 0&&(k=w.clone(),F[V]=k,d.addEventListener("dispose",E)),w=k}if(w.visible=d.visible,w.wireframe=d.wireframe,H===is?w.side=d.shadowSide!==null?d.shadowSide:d.side:w.side=d.shadowSide!==null?d.shadowSide:m[d.side],w.alphaMap=d.alphaMap,w.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,w.map=d.map,w.clipShadows=d.clipShadows,w.clippingPlanes=d.clippingPlanes,w.clipIntersection=d.clipIntersection,w.displacementMap=d.displacementMap,w.displacementScale=d.displacementScale,w.displacementBias=d.displacementBias,w.wireframeLinewidth=d.wireframeLinewidth,w.linewidth=d.linewidth,y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let z=i.properties.get(w);z.light=y}return w}function T(S,d,y,H,w,D){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===is)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let F=e.update(S),k=S.material;if(Array.isArray(k)){let J=F.groups;for(let B=0,K=J.length;B<K;B++){let Z=J[B],$=k[Z.materialIndex];if($&&$.visible){let Qe=L(S,$,H,D);S.onBeforeShadow(i,S,d,y,F,Qe,Z),i.renderBufferDirect(y,null,F,Qe,S,Z),S.onAfterShadow(i,S,d,y,F,Qe,Z)}}}else if(k.visible){let J=L(S,k,H,D);S.onBeforeShadow(i,S,d,y,F,J,null),i.renderBufferDirect(y,null,F,J,S,null),S.onAfterShadow(i,S,d,y,F,J,null)}}let V=S.children;for(let F=0,k=V.length;F<k;F++)T(V[F],d,y,H,w,D)}function E(S){S.target.removeEventListener("dispose",E);for(let y in c){let H=c[y],w=S.target.uuid;w in H&&(H[w].dispose(),delete H[w])}}}function R0(i,e){function t(){let A=!1,G=new Je,ee=null,ne=new Je(0,0,0,0);return{setMask:function(ce){ee!==ce&&!A&&(i.colorMask(ce,ce,ce,ce),ee=ce)},setLocked:function(ce){A=ce},setClear:function(ce,ue,we,te,Pe){Pe===!0&&(ce*=te,ue*=te,we*=te),G.set(ce,ue,we,te),ne.equals(G)===!1&&(i.clearColor(ce,ue,we,te),ne.copy(G))},reset:function(){A=!1,ee=null,ne.set(-1,0,0,0)}}}function n(){let A=!1,G=!1,ee=null,ne=null,ce=null;return{setReversed:function(ue){if(G!==ue){let we=e.get("EXT_clip_control");ue?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),G=ue;let te=ce;ce=null,this.setClear(te)}},getReversed:function(){return G},setTest:function(ue){ue?pe(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(ue){ee!==ue&&!A&&(i.depthMask(ue),ee=ue)},setFunc:function(ue){if(G&&(ue=o1[ue]),ne!==ue){switch(ue){case Pr:i.depthFunc(i.NEVER);break;case Dr:i.depthFunc(i.ALWAYS);break;case Nr:i.depthFunc(i.LESS);break;case Ji:i.depthFunc(i.LEQUAL);break;case Ur:i.depthFunc(i.EQUAL);break;case Fr:i.depthFunc(i.GEQUAL);break;case Or:i.depthFunc(i.GREATER);break;case Br:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=ue}},setLocked:function(ue){A=ue},setClear:function(ue){ce!==ue&&(ce=ue,G&&(ue=1-ue),i.clearDepth(ue))},reset:function(){A=!1,ee=null,ne=null,ce=null,G=!1}}}function s(){let A=!1,G=null,ee=null,ne=null,ce=null,ue=null,we=null,te=null,Pe=null;return{setTest:function(Se){A||(Se?pe(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(Se){G!==Se&&!A&&(i.stencilMask(Se),G=Se)},setFunc:function(Se,he,De){(ee!==Se||ne!==he||ce!==De)&&(i.stencilFunc(Se,he,De),ee=Se,ne=he,ce=De)},setOp:function(Se,he,De){(ue!==Se||we!==he||te!==De)&&(i.stencilOp(Se,he,De),ue=Se,we=he,te=De)},setLocked:function(Se){A=Se},setClear:function(Se){Pe!==Se&&(i.clearStencil(Se),Pe=Se)},reset:function(){A=!1,G=null,ee=null,ne=null,ce=null,ue=null,we=null,te=null,Pe=null}}}let r=new t,a=new n,l=new s,o={},c=new WeakMap,u={},m={},h={},Q=new WeakMap,g=[],M=null,f=!1,p=null,b=null,L=null,T=null,E=null,S=null,d=null,y=new Ge(0,0,0),H=0,w=!1,D=null,z=null,V=null,F=null,k=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(Z)[1]),B=K>=1):Z.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),B=K>=2);let $=null,Qe={},ge=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),q=new Je().fromArray(ge),fe=new Je().fromArray(Oe);function xe(A,G,ee,ne){let ce=new Uint8Array(4),ue=i.createTexture();i.bindTexture(A,ue),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<ee;we++)A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?i.texImage3D(G,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(G+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return ue}let Te={};Te[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),pe(i.DEPTH_TEST),a.setFunc(Ji),nt(!1),un(zo),pe(i.CULL_FACE),at(Li);function pe(A){u[A]!==!0&&(i.enable(A),u[A]=!0)}function Ie(A){u[A]!==!1&&(i.disable(A),u[A]=!1)}function ut(A,G){return A===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===G&&h[i.READ_FRAMEBUFFER]===G?!1:(i.bindFramebuffer(i.FRAMEBUFFER,G),h[i.DRAW_FRAMEBUFFER]=G,h[i.READ_FRAMEBUFFER]=G,!0):h[A]===G?!1:(i.bindFramebuffer(A,G),h[A]=G,!0)}function Ae(A){return A===i.FRAMEBUFFER&&(A=i.DRAW_FRAMEBUFFER),h[A]||null}function Ye(A,G){let ee=g,ne=!1;if(A){ee=Q.get(G),ee===void 0&&(ee=[],Q.set(G,ee));let ce=A.textures;if(ee.length!==ce.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,we=ce.length;ue<we;ue++)ee[ue]=i.COLOR_ATTACHMENT0+ue;ee.length=ce.length,ne=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,ne=!0);ne&&i.drawBuffers(ee)}function tt(A){return M!==A?(i.useProgram(A),M=A,!0):!1}let Be={[Ri]:i.FUNC_ADD,[Lc]:i.FUNC_SUBTRACT,[Rc]:i.FUNC_REVERSE_SUBTRACT};Be[Cc]=i.MIN,Be[Vc]=i.MAX;let xt={[Hc]:i.ZERO,[Ic]:i.ONE,[Pc]:i.SRC_COLOR,[Wo]:i.SRC_ALPHA,[Bc]:i.SRC_ALPHA_SATURATE,[Fc]:i.DST_COLOR,[Nc]:i.DST_ALPHA,[Dc]:i.ONE_MINUS_SRC_COLOR,[Xo]:i.ONE_MINUS_SRC_ALPHA,[Oc]:i.ONE_MINUS_DST_COLOR,[Uc]:i.ONE_MINUS_DST_ALPHA,[zc]:i.CONSTANT_COLOR,[kc]:i.ONE_MINUS_CONSTANT_COLOR,[Zc]:i.CONSTANT_ALPHA,[Gc]:i.ONE_MINUS_CONSTANT_ALPHA};function at(A,G,ee,ne,ce,ue,we,te,Pe,Se){if(A===Li){f===!0&&(Ie(i.BLEND),f=!1);return}if(f===!1&&(pe(i.BLEND),f=!0),A!==wc){if(A!==p||Se!==w){if((b!==Ri||E!==Ri)&&(i.blendEquation(i.FUNC_ADD),b=Ri,E=Ri),Se)switch(A){case ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ko:i.blendFunc(i.ONE,i.ONE);break;case Zo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Go:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Le("WebGLState: Invalid blending: ",A);break}else switch(A){case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ko:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zo:Le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Go:Le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Le("WebGLState: Invalid blending: ",A);break}L=null,T=null,S=null,d=null,y.set(0,0,0),H=0,p=A,w=Se}return}ce=ce||G,ue=ue||ee,we=we||ne,(G!==b||ce!==E)&&(i.blendEquationSeparate(Be[G],Be[ce]),b=G,E=ce),(ee!==L||ne!==T||ue!==S||we!==d)&&(i.blendFuncSeparate(xt[ee],xt[ne],xt[ue],xt[we]),L=ee,T=ne,S=ue,d=we),(te.equals(y)===!1||Pe!==H)&&(i.blendColor(te.r,te.g,te.b,Pe),y.copy(te),H=Pe),p=A,w=!1}function $t(A,G){A.side===an?Ie(i.CULL_FACE):pe(i.CULL_FACE);let ee=A.side===Vt;G&&(ee=!ee),nt(ee),A.blending===ss&&A.transparent===!1?at(Li):at(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);let ne=A.stencilWrite;l.setTest(ne),ne&&(l.setMask(A.stencilWriteMask),l.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),l.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),Ft(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(A){D!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),D=A)}function un(A){A!==Tc?(pe(i.CULL_FACE),A!==z&&(A===zo?i.cullFace(i.BACK):A===Ac?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),z=A}function Mt(A){A!==V&&(B&&i.lineWidth(A),V=A)}function Ft(A,G,ee){A?(pe(i.POLYGON_OFFSET_FILL),(F!==G||k!==ee)&&(F=G,k=ee,a.getReversed()&&(G=-G,ee=-ee),i.polygonOffset(G,ee))):Ie(i.POLYGON_OFFSET_FILL)}function jt(A){A?pe(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function en(A){A===void 0&&(A=i.TEXTURE0+J-1),$!==A&&(i.activeTexture(A),$=A)}function C(A,G,ee){ee===void 0&&($===null?ee=i.TEXTURE0+J-1:ee=$);let ne=Qe[ee];ne===void 0&&(ne={type:void 0,texture:void 0},Qe[ee]=ne),(ne.type!==A||ne.texture!==G)&&($!==ee&&(i.activeTexture(ee),$=ee),i.bindTexture(A,G||Te[A]),ne.type=A,ne.texture=G)}function tn(){let A=Qe[$];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function it(){try{i.compressedTexImage2D(...arguments)}catch(A){Le("WebGLState:",A)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(A){Le("WebGLState:",A)}}function re(){try{i.texSubImage2D(...arguments)}catch(A){Le("WebGLState:",A)}}function ft(){try{i.texSubImage3D(...arguments)}catch(A){Le("WebGLState:",A)}}function Ee(){try{i.compressedTexSubImage2D(...arguments)}catch(A){Le("WebGLState:",A)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(A){Le("WebGLState:",A)}}function v(){try{i.texStorage2D(...arguments)}catch(A){Le("WebGLState:",A)}}function _(){try{i.texStorage3D(...arguments)}catch(A){Le("WebGLState:",A)}}function I(){try{i.texImage2D(...arguments)}catch(A){Le("WebGLState:",A)}}function j(){try{i.texImage3D(...arguments)}catch(A){Le("WebGLState:",A)}}function Y(A){return m[A]!==void 0?m[A]:i.getParameter(A)}function ie(A,G){m[A]!==G&&(i.pixelStorei(A,G),m[A]=G)}function ae(A){q.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),q.copy(A))}function W(A){fe.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),fe.copy(A))}function X(A,G){let ee=c.get(G);ee===void 0&&(ee=new WeakMap,c.set(G,ee));let ne=ee.get(A);ne===void 0&&(ne=i.getUniformBlockIndex(G,A.name),i.uniformBlockBinding(G,ne,ne),ee.set(A,ne))}function se(A,G,ee){let ce=c.get(G).get(A);o[ce]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,ce,ee),o[ce]=ee)}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},m={},$=null,Qe={},h={},o={},Q=new WeakMap,g=[],M=null,f=!1,p=null,b=null,L=null,T=null,E=null,S=null,d=null,y=new Ge(0,0,0),H=0,w=!1,D=null,z=null,V=null,F=null,k=null,q.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:pe,disable:Ie,bindFramebuffer:ut,getBoundFramebuffer:Ae,drawBuffers:Ye,useProgram:tt,setBlending:at,setMaterial:$t,setFlipSided:nt,setCullFace:un,setLineWidth:Mt,setPolygonOffset:Ft,setScissorTest:jt,activeTexture:en,bindTexture:C,unbindTexture:tn,compressedTexImage2D:it,compressedTexImage3D:st,texImage2D:I,texImage3D:j,pixelStorei:ie,getParameter:Y,updateUBOMapping:X,uniformBlockBinding:se,texStorage2D:v,texStorage3D:_,texSubImage2D:re,texSubImage3D:ft,compressedTexSubImage2D:Ee,compressedTexSubImage3D:He,scissor:ae,viewport:W,reset:_e}}function C0(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,u=new WeakMap,m=new Set,h,Q=new WeakMap,g=new Set,M=new FinalizationRegistry(v=>g.delete(v)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(v,_){return f?new OffscreenCanvas(v,_):Ts("canvas")}function b(v,_,I){let j=1,Y=He(v);if((Y.width>I||Y.height>I)&&(j=I/Math.max(Y.width,Y.height)),j<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let ie=Math.floor(j*Y.width),ae=Math.floor(j*Y.height);h===void 0&&(h=p(ie,ae));let W=_?p(ie,ae):h;return W.width=ie,W.height=ae,W.getContext("2d").drawImage(v,0,0,ie,ae),Ce("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+ie+"x"+ae+")."),W}else return"data"in v&&Ce("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),v;return v}function L(v){return v.type===on&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:v.generateMipmaps}function T(v){i.generateMipmap(v)}function E(v){return v.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?i.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(v,_,I,j,Y,ie=!1){if(v!==null){if(i[v]!==void 0)return i[v];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let ae;j&&(ae=e.get("EXT_texture_norm16"),ae||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=_;if(_===i.RED&&(I===i.FLOAT&&(W=i.R32F),I===i.HALF_FLOAT&&(W=i.R16F),I===i.UNSIGNED_BYTE&&(W=i.R8),I===i.UNSIGNED_SHORT&&ae&&(W=ae.R16_EXT),I===i.SHORT&&ae&&(W=ae.R16_SNORM_EXT)),_===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(W=i.R8UI),I===i.UNSIGNED_SHORT&&(W=i.R16UI),I===i.UNSIGNED_INT&&(W=i.R32UI),I===i.BYTE&&(W=i.R8I),I===i.SHORT&&(W=i.R16I),I===i.INT&&(W=i.R32I)),_===i.RG&&(I===i.FLOAT&&(W=i.RG32F),I===i.HALF_FLOAT&&(W=i.RG16F),I===i.UNSIGNED_BYTE&&(W=i.RG8),I===i.UNSIGNED_SHORT&&ae&&(W=ae.RG16_EXT),I===i.SHORT&&ae&&(W=ae.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(W=i.RG8UI),I===i.UNSIGNED_SHORT&&(W=i.RG16UI),I===i.UNSIGNED_INT&&(W=i.RG32UI),I===i.BYTE&&(W=i.RG8I),I===i.SHORT&&(W=i.RG16I),I===i.INT&&(W=i.RG32I)),_===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(W=i.RGB8UI),I===i.UNSIGNED_SHORT&&(W=i.RGB16UI),I===i.UNSIGNED_INT&&(W=i.RGB32UI),I===i.BYTE&&(W=i.RGB8I),I===i.SHORT&&(W=i.RGB16I),I===i.INT&&(W=i.RGB32I)),_===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),I===i.UNSIGNED_INT&&(W=i.RGBA32UI),I===i.BYTE&&(W=i.RGBA8I),I===i.SHORT&&(W=i.RGBA16I),I===i.INT&&(W=i.RGBA32I)),_===i.RGB&&(I===i.UNSIGNED_SHORT&&ae&&(W=ae.RGB16_EXT),I===i.SHORT&&ae&&(W=ae.RGB16_SNORM_EXT),I===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),I===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),_===i.RGBA){let X=ie?Ss:ke.getTransfer(Y);I===i.FLOAT&&(W=i.RGBA32F),I===i.HALF_FLOAT&&(W=i.RGBA16F),I===i.UNSIGNED_BYTE&&(W=X===qe?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT&&ae&&(W=ae.RGBA16_EXT),I===i.SHORT&&ae&&(W=ae.RGBA16_SNORM_EXT),I===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function d(v,_){let I;return v?_===null||_===xn||_===Ci?I=i.DEPTH24_STENCIL8:_===on?I=i.DEPTH32F_STENCIL8:_===rs&&(I=i.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===xn||_===Ci?I=i.DEPTH_COMPONENT24:_===on?I=i.DEPTH_COMPONENT32F:_===rs&&(I=i.DEPTH_COMPONENT16),I}function y(v,_){return L(v)===!0||v.isFramebufferTexture&&v.minFilter!==rt&&v.minFilter!==vt?Math.log2(Math.max(_.width,_.height))+1:v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?_.mipmaps.length:1}function H(v){let _=new WeakRef(v);n.get(v).__ref=_,g.add(_),M.register(v,_,_)}function w(v){let _=n.get(v).__ref;_!==void 0&&(g.delete(_),M.unregister(_))}function D(v){V(v.target)}function z(v){F(v.target)}function V(v){v.removeEventListener("dispose",D),w(v),J(v),v.isVideoTexture&&u.delete(v),v.isHTMLTexture&&m.delete(v)}function F(v){v.removeEventListener("dispose",z),w(v),K(v)}function k(){for(let v of g){let _=v.deref();_!==void 0&&(_.isRenderTarget===!0?F(_):V(_))}g.clear(),m.clear()}function J(v){let _=n.get(v);if(_.__webglInit===void 0)return;let I=v.source,j=Q.get(I);if(j){let Y=j[_.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&B(v),Object.keys(j).length===0&&Q.delete(I)}n.remove(v)}function B(v){let _=n.get(v);i.deleteTexture(_.__webglTexture);let I=v.source,j=Q.get(I);delete j[_.__cacheKey],a.memory.textures--}function K(v){let _=n.get(v);_.__depthDisposeCallback&&_.__depthDisposeCallback();let I=v.depthTexture;if(I&&I.renderTarget===v&&V(I),v.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(_.__webglFramebuffer[Y]))for(let ie=0;ie<_.__webglFramebuffer[Y].length;ie++)i.deleteFramebuffer(_.__webglFramebuffer[Y][ie]);else i.deleteFramebuffer(_.__webglFramebuffer[Y]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Y])}else{if(Array.isArray(_.__webglFramebuffer))for(let Y=0;Y<_.__webglFramebuffer.length;Y++)i.deleteFramebuffer(_.__webglFramebuffer[Y]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Y=0;Y<_.__webglColorRenderbuffer.length;Y++)_.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Y]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let j=v.textures;for(let Y=0,ie=j.length;Y<ie;Y++){let ae=n.get(j[Y]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),a.memory.textures--),n.remove(j[Y])}n.remove(v)}let Z=0;function $(){Z=0}function Qe(){return Z}function ge(v){Z=v}function Oe(){let v=Z;return v>=s.maxTextures&&Ce("WebGLTextures: Trying to use "+(v+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,v}function q(v){let _=[];return _.push(v.wrapS),_.push(v.wrapT),_.push(v.wrapR||0),_.push(v.magFilter),_.push(v.minFilter),_.push(v.anisotropy),_.push(v.internalFormat),_.push(v.format),_.push(v.type),_.push(v.generateMipmaps),_.push(v.mipmapsAutoUpdate),_.push(v.premultiplyAlpha),_.push(v.flipY),_.push(v.unpackAlignment),_.push(v.colorSpace),_.join()}function fe(v,_){let I=n.get(v);if(v.isVideoTexture&&ft(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&I.__version!==v.version){let j=v.image;if(j===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{at(I,v,_);return}}else v.isExternalTexture&&(I.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+_)}function xe(v,_){let I=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&I.__version!==v.version){at(I,v,_);return}else v.isExternalTexture&&(I.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+_)}function Te(v,_){let I=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&I.__version!==v.version){at(I,v,_);return}t.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+_)}function pe(v,_){let I=n.get(v);if(v.version>0&&I.__version!==v.version){$t(I,v,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+_)}let Ie={[zr]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[kr]:i.MIRRORED_REPEAT},ut={[rt]:i.NEAREST,[pa]:i.NEAREST_MIPMAP_NEAREST,[il]:i.NEAREST_MIPMAP_LINEAR,[vt]:i.LINEAR,[qc]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},Ae={[$c]:i.NEVER,[pl]:i.ALWAYS,[jc]:i.LESS,[dl]:i.LEQUAL,[e1]:i.EQUAL,[fl]:i.GEQUAL,[t1]:i.GREATER,[n1]:i.NOTEQUAL};function Ye(v,_){let I=_.magFilter,j=_.minFilter;if(_.type===on&&_.format!==En&&_.format!==Vn&&e.has("OES_texture_float_linear")===!1&&((I!==rt||j!==rt&&j!==pa)&&An("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),I=rt,j=j!==rt&&j!==vt&&_.mipmaps.length>0?pa:rt),i.texParameteri(v,i.TEXTURE_WRAP_S,Ie[_.wrapS]),i.texParameteri(v,i.TEXTURE_WRAP_T,Ie[_.wrapT]),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,Ie[_.wrapR]),i.texParameteri(v,i.TEXTURE_MAG_FILTER,ut[I]),i.texParameteri(v,i.TEXTURE_MIN_FILTER,ut[j]),_.compareFunction&&(i.texParameteri(v,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(v,i.TEXTURE_COMPARE_FUNC,Ae[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===rt||_.minFilter!==il&&_.minFilter!==qn||_.type===on&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(v,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function tt(v,_){let I=!1;v.__webglInit===void 0&&(v.__webglInit=!0,_.addEventListener("dispose",D),H(_));let j=_.source,Y=Q.get(j);Y===void 0&&(Y={},Q.set(j,Y));let ie=q(_);if(ie!==v.__cacheKey){Y[ie]===void 0&&(Y[ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,I=!0),Y[ie].usedTimes++;let ae=Y[v.__cacheKey];ae!==void 0&&(Y[v.__cacheKey].usedTimes--,ae.usedTimes===0&&B(_)),v.__cacheKey=ie,v.__webglTexture=Y[ie].texture}return I}function Be(v,_,I){return Math.floor(Math.floor(v/I)/_)}function xt(v,_,I,j){let ie=v.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,I,j,_.data);else{ie.sort((_e,A)=>_e.start-A.start);let ae=0;for(let _e=1;_e<ie.length;_e++){let A=ie[ae],G=ie[_e],ee=A.start+A.count,ne=Be(G.start,_.width,4),ce=Be(A.start,_.width,4);G.start<=ee+1&&ne===ce&&Be(G.start+G.count-1,_.width,4)===ne?A.count=Math.max(A.count,G.start+G.count-A.start):(++ae,ie[ae]=G)}ie.length=ae+1;let W=t.getParameter(i.UNPACK_ROW_LENGTH),X=t.getParameter(i.UNPACK_SKIP_PIXELS),se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let _e=0,A=ie.length;_e<A;_e++){let G=ie[_e],ee=Math.floor(G.start/4),ne=Math.ceil(G.count/4),ce=ee%_.width,ue=Math.floor(ee/_.width),we=ne,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue),t.texSubImage2D(i.TEXTURE_2D,0,ce,ue,we,te,I,j,_.data)}v.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,W),t.pixelStorei(i.UNPACK_SKIP_PIXELS,X),t.pixelStorei(i.UNPACK_SKIP_ROWS,se)}}function at(v,_,I){let j=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(j=i.TEXTURE_3D);let Y=tt(v,_),ie=_.source;t.bindTexture(j,v.__webglTexture,i.TEXTURE0+I);let ae=n.get(ie);if(ie.version!==ae.__version||Y===!0){if(t.activeTexture(i.TEXTURE0+I),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let te=ke.getPrimaries(ke.workingColorSpace),Pe=_.colorSpace===ln?null:ke.getPrimaries(_.colorSpace),Se=_.colorSpace===ln||te===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let X=b(_.image,!1,s.maxTextureSize);X=Ee(_,X);let se=r.convert(_.format,_.colorSpace),_e=r.convert(_.type),A=S(_.internalFormat,se,_e,_.normalized,_.colorSpace,_.isVideoTexture);Ye(j,_);let G,ee=_.mipmaps,ne=_.isVideoTexture!==!0,ce=ae.__version===void 0||Y===!0,ue=ie.dataReady,we=y(_,X);if(_.isDepthTexture)A=d(_.format===Vn,_.type),ce&&(ne?t.texStorage2D(i.TEXTURE_2D,1,A,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,A,X.width,X.height,0,se,_e,null));else if(_.isDataTexture)if(ee.length>0){ne&&ce&&t.texStorage2D(i.TEXTURE_2D,we,A,ee[0].width,ee[0].height);for(let te=0,Pe=ee.length;te<Pe;te++)G=ee[te],ne?ue&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,G.width,G.height,se,_e,G.data):t.texImage2D(i.TEXTURE_2D,te,A,G.width,G.height,0,se,_e,G.data);_.generateMipmaps=!1}else ne?(ce&&t.texStorage2D(i.TEXTURE_2D,we,A,X.width,X.height),ue&&xt(_,X,se,_e)):t.texImage2D(i.TEXTURE_2D,0,A,X.width,X.height,0,se,_e,X.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ne&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,A,ee[0].width,ee[0].height,X.depth);for(let te=0,Pe=ee.length;te<Pe;te++)if(G=ee[te],_.format!==vn)if(se!==null)if(ne){if(ue)if(_.layerUpdates.size>0){let Se=vl(G.width,G.height,_.format,_.type);for(let he of _.layerUpdates){let De=G.data.subarray(he*Se/G.data.BYTES_PER_ELEMENT,(he+1)*Se/G.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,he,G.width,G.height,1,se,De)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,G.width,G.height,X.depth,se,G.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,A,G.width,G.height,X.depth,0,G.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,G.width,G.height,X.depth,se,_e,G.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,A,G.width,G.height,X.depth,0,se,_e,G.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ne&&ce&&t.texStorage2D(i.TEXTURE_2D,we,A,ee[0].width,ee[0].height);for(let te=0,Pe=ee.length;te<Pe;te++)G=ee[te],_.format!==vn?se!==null?ne?ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,G.width,G.height,se,G.data):t.compressedTexImage2D(i.TEXTURE_2D,te,A,G.width,G.height,0,G.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?ue&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,G.width,G.height,se,_e,G.data):t.texImage2D(i.TEXTURE_2D,te,A,G.width,G.height,0,se,_e,G.data)}else if(_.isDataArrayTexture)if(ne){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,A,X.width,X.height,X.depth),ue)if(_.layerUpdates.size>0){let te=vl(X.width,X.height,_.format,_.type);for(let Pe of _.layerUpdates){let Se=X.data.subarray(Pe*te/X.data.BYTES_PER_ELEMENT,(Pe+1)*te/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pe,X.width,X.height,1,se,_e,Se)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,se,_e,X.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,A,X.width,X.height,X.depth,0,se,_e,X.data);else if(_.isData3DTexture)ne?(ce&&t.texStorage3D(i.TEXTURE_3D,we,A,X.width,X.height,X.depth),ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,se,_e,X.data)):t.texImage3D(i.TEXTURE_3D,0,A,X.width,X.height,X.depth,0,se,_e,X.data);else if(_.isFramebufferTexture){if(ce)if(ne)t.texStorage2D(i.TEXTURE_2D,we,A,X.width,X.height);else{let te=X.width,Pe=X.height;for(let Se=0;Se<we;Se++)t.texImage2D(i.TEXTURE_2D,Se,A,te,Pe,0,se,_e,null),te>>=1,Pe>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),X.hasAttribute("drawable")||X.setAttribute("drawable",""),X.parentNode!==te){te.appendChild(X),m.add(_),te.onpaint=De=>{let ht=De.changedElements;for(let hn of m)ht.includes(hn.image)&&(hn.needsUpdate=!0)},te.requestPaint();return}let Pe;try{Pe=te.getElementImageDefaultSize(X)}catch(De){if(De.name!=="InvalidStateError")throw De;te.requestPaint();return}let Se=Math.ceil(Pe.width),he=Math.ceil(Pe.height);if(Se===0||he===0)return;(ce||v.__width!==Se||v.__height!==he)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Se,he,0,i.RGBA,i.UNSIGNED_BYTE,null),v.__width=Se,v.__height=he),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,X,{width:Se,height:he}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(ne&&ce){let te=He(ee[0]);t.texStorage2D(i.TEXTURE_2D,we,A,te.width,te.height)}for(let te=0,Pe=ee.length;te<Pe;te++)G=ee[te],ne?ue&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,se,_e,G):t.texImage2D(i.TEXTURE_2D,te,A,se,_e,G);_.generateMipmaps=!1}else if(ne){if(ce){let te=He(X);t.texStorage2D(i.TEXTURE_2D,we,A,te.width,te.height)}ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se,_e,X)}else t.texImage2D(i.TEXTURE_2D,0,A,se,_e,X);L(_)&&_.mipmapsAutoUpdate===!0&&T(j),ae.__version=ie.version,_.onUpdate&&_.onUpdate(_)}v.__version=_.version}function $t(v,_,I){if(_.image.length!==6)return;let j=tt(v,_),Y=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+I);let ie=n.get(Y);if(Y.version!==ie.__version||j===!0){t.activeTexture(i.TEXTURE0+I);let ae=ke.getPrimaries(ke.workingColorSpace),W=_.colorSpace===ln?null:ke.getPrimaries(_.colorSpace),X=_.colorSpace===ln||ae===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let se=_.isCompressedTexture||_.image[0].isCompressedTexture,_e=_.image[0]&&_.image[0].isDataTexture,A=[];for(let he=0;he<6;he++)!se&&!_e?A[he]=b(_.image[he],!0,s.maxCubemapSize):A[he]=_e?_.image[he].image:_.image[he],A[he]=Ee(_,A[he]);let G=A[0],ee=r.convert(_.format,_.colorSpace),ne=r.convert(_.type),ce=S(_.internalFormat,ee,ne,_.normalized,_.colorSpace),ue=_.isVideoTexture!==!0,we=ie.__version===void 0||j===!0,te=Y.dataReady,Pe=y(_,G);Ye(i.TEXTURE_CUBE_MAP,_);let Se;if(_.isDepthTexture){if(ce=d(_.format===Vn,_.type),we)if(ue)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ce,G.width,G.height);else for(let he=0;he<6;he++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ce,G.width,G.height,0,ee,ne,null)}else if(se){ue&&we&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,ce,G.width,G.height);for(let he=0;he<6;he++){Se=A[he].mipmaps;for(let De=0;De<Se.length;De++){let ht=Se[De];_.format!==vn?ee!==null?ue?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,De,0,0,ht.width,ht.height,ee,ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,De,ce,ht.width,ht.height,0,ht.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,De,0,0,ht.width,ht.height,ee,ne,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,De,ce,ht.width,ht.height,0,ee,ne,ht.data)}}}else{if(Se=_.mipmaps,ue&&we){Se.length>0&&Pe++;let he=He(A[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,ce,he.width,he.height)}for(let he=0;he<6;he++)if(_e){ue?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,A[he].width,A[he].height,ee,ne,A[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ce,A[he].width,A[he].height,0,ee,ne,A[he].data);for(let De=0;De<Se.length;De++){let hn=Se[De].image[he].image;ue?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,De+1,0,0,hn.width,hn.height,ee,ne,hn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,De+1,ce,hn.width,hn.height,0,ee,ne,hn.data)}}else{ue?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ee,ne,A[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ce,ee,ne,A[he]);for(let De=0;De<Se.length;De++){let ht=Se[De];ue?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,De+1,0,0,ee,ne,ht.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,De+1,ce,ee,ne,ht.image[he])}}}L(_)&&_.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),ie.__version=Y.version,_.onUpdate&&_.onUpdate(_)}v.__version=_.version}function nt(v,_,I,j,Y,ie){let ae=r.convert(I.format,I.colorSpace),W=r.convert(I.type),X=S(I.internalFormat,ae,W,I.normalized,I.colorSpace),se=n.get(_),_e=n.get(I);if(_e.__renderTarget=_,!se.__hasExternalTextures){let A=Math.max(1,_.width>>ie),G=Math.max(1,_.height>>ie);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?t.texImage3D(Y,ie,X,A,G,_.depth,0,ae,W,null):t.texImage2D(Y,ie,X,A,G,0,ae,W,null)}t.bindFramebuffer(i.FRAMEBUFFER,v),re(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Y,_e.__webglTexture,0,st(_)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,Y,_e.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function un(v,_,I){if(i.bindRenderbuffer(i.RENDERBUFFER,v),_.depthBuffer){let j=_.depthTexture,Y=j&&j.isDepthTexture?j.type:null,ie=d(_.stencilBuffer,Y),ae=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;re(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st(_),ie,_.width,_.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,st(_),ie,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ie,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,v)}else{let j=_.textures;for(let Y=0;Y<j.length;Y++){let ie=j[Y],ae=r.convert(ie.format,ie.colorSpace),W=r.convert(ie.type),X=S(ie.internalFormat,ae,W,ie.normalized,ie.colorSpace);re(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st(_),X,_.width,_.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,st(_),X,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,X,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(v,_,I){let j=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,v),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=n.get(_.depthTexture);Y.__renderTarget=_;let ie=j?_.depthTexture.image[0]:_.depthTexture.image;(!Y.__webglTexture||ie.width!==_.width||ie.height!==_.height)&&(ie.width=_.width,ie.height=_.height,_.depthTexture.needsUpdate=!0),j?pe(_.depthTexture,0):fe(_.depthTexture,0);let ae=Y.__webglTexture,W=st(_),X=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+I:i.TEXTURE_2D,se=_.depthTexture.format===Vn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===En)re(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,X,ae,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,se,X,ae,0);else if(_.depthTexture.format===Vn)re(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,X,ae,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,se,X,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ft(v){let _=n.get(v),I=v.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==v.depthTexture){let j=v.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),j){let Y=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,j.removeEventListener("dispose",Y)};j.addEventListener("dispose",Y),_.__depthDisposeCallback=Y}_.__boundDepthTexture=j}if(v.depthTexture&&!_.__autoAllocateDepthBuffer)if(I)for(let j=0;j<6;j++)Mt(_.__webglFramebuffer[j],v,j);else v.texture.mipmaps.length>0?Mt(_.__webglFramebuffer[0],v,0):Mt(_.__webglFramebuffer,v,0);else if(I){_.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[j]),_.__webglDepthbuffer[j]===void 0)_.__webglDepthbuffer[j]=i.createRenderbuffer(),un(_.__webglDepthbuffer[j],v,!1);else{let Y=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=_.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,ie)}}else if(v.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),un(_.__webglDepthbuffer,v,!1);else{let Y=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(v,_,I){let j=n.get(v);_!==void 0&&nt(j.__webglFramebuffer,v,v.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&Ft(v)}function en(v){let _=v.texture,I=n.get(v),j=n.get(_);v.addEventListener("dispose",z),H(v);let Y=v.textures,ie=v.isWebGLCubeRenderTarget===!0,ae=Y.length>1;if(ae||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=_.version,a.memory.textures++),ie){I.__webglFramebuffer=[];for(let W=0;W<6;W++)if(_.mipmaps.length>0){I.__webglFramebuffer[W]=[];for(let X=0;X<_.mipmaps.length;X++)I.__webglFramebuffer[W][X]=i.createFramebuffer()}else I.__webglFramebuffer[W]=i.createFramebuffer()}else{if(_.mipmaps.length>0){I.__webglFramebuffer=[];for(let W=0;W<_.mipmaps.length;W++)I.__webglFramebuffer[W]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(ae)for(let W=0,X=Y.length;W<X;W++){let se=n.get(Y[W]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),a.memory.textures++)}if(v.samples>0&&re(v)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let W=0;W<Y.length;W++){let X=Y[W];I.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[W]);let se=r.convert(X.format,X.colorSpace),_e=r.convert(X.type),A=S(X.internalFormat,se,_e,X.normalized,X.colorSpace,v.isXRRenderTarget===!0),G=st(v);i.renderbufferStorageMultisample(i.RENDERBUFFER,G,A,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,I.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),v.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),un(I.__webglDepthRenderbuffer,v,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,_);for(let W=0;W<6;W++)if(_.mipmaps.length>0)for(let X=0;X<_.mipmaps.length;X++)nt(I.__webglFramebuffer[W][X],v,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,X);else nt(I.__webglFramebuffer[W],v,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);L(_)?T(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let W=0,X=Y.length;W<X;W++){let se=Y[W],_e=n.get(se),A=i.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(A=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(A,_e.__webglTexture),Ye(A,se),nt(I.__webglFramebuffer,v,se,i.COLOR_ATTACHMENT0+W,A,0),L(se)&&T(A)}t.unbindTexture()}else{let W=i.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(W=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,j.__webglTexture),Ye(W,_),_.mipmaps.length>0)for(let X=0;X<_.mipmaps.length;X++)nt(I.__webglFramebuffer[X],v,_,i.COLOR_ATTACHMENT0,W,X);else nt(I.__webglFramebuffer,v,_,i.COLOR_ATTACHMENT0,W,0);L(_)?T(W):_.mipmaps.length>0&&i.texParameteri(W,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}v.depthBuffer&&Ft(v)}function C(v){let _=v.textures;for(let I=0,j=_.length;I<j;I++){let Y=_[I];if(L(Y)&&Y.mipmapsAutoUpdate===!0){let ie=E(v),ae=n.get(Y).__webglTexture;t.bindTexture(ie,ae),T(ie),t.unbindTexture()}}}let tn=[];function it(v){if(v.samples>0){if(re(v)===!1){let _=v.textures,I=v.width,j=v.height,Y=i.COLOR_BUFFER_BIT,ie=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=n.get(v),W=_.length>1;if(W)for(let se=0;se<_.length;se++)t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),v.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let se=0;se<_.length;se++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ae.__webglColorRenderbuffer[se]);let _e=n.get(_[se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,I,j,0,0,I,j,Y,i.NEAREST),o===!0&&(tn.length=0,tn.push(i.COLOR_ATTACHMENT0+se),v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&tn.push(ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let se=0;se<_.length;se++){t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,ae.__webglColorRenderbuffer[se]);let _e=n.get(_[se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&o){let _=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function st(v){return Math.min(s.maxSamples,v.samples)}function re(v){let _=n.get(v);return v.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ft(v){let _=a.render.frame;u.get(v)!==_&&(u.set(v,_),v.update())}function Ee(v,_){let I=v.colorSpace,j=v.format,Y=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||I!==ys&&I!==ln&&(ke.getTransfer(I)===qe?(j!==vn||Y!==Wt)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Le("WebGLTextures: Unsupported texture color space:",I)),_}function He(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(c.width=v.naturalWidth||v.width,c.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(c.width=v.displayWidth,c.height=v.displayHeight):(c.width=v.width,c.height=v.height),c}this.allocateTextureUnit=Oe,this.resetTextureUnits=$,this.getTextureUnits=Qe,this.setTextureUnits=ge,this.setTexture2D=fe,this.setTexture2DArray=xe,this.setTexture3D=Te,this.setTextureCube=pe,this.rebindTextures=jt,this.setupRenderTarget=en,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=re,this.dispose=k}function V0(i,e){function t(n,s=ln){let r,a=ke.getTransfer(s);if(n===Wt)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===al)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ol)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sl)return i.BYTE;if(n===rl)return i.SHORT;if(n===rs)return i.UNSIGNED_SHORT;if(n===ma)return i.INT;if(n===xn)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===ll)return i.ALPHA;if(n===cl)return i.RGB;if(n===vn)return i.RGBA;if(n===En)return i.DEPTH_COMPONENT;if(n===Vn)return i.DEPTH_STENCIL;if(n===ul)return i.RED;if(n===_a)return i.RED_INTEGER;if(n===ui)return i.RG;if(n===xa)return i.RG_INTEGER;if(n===Ma)return i.RGBA_INTEGER;if(n===ks||n===Zs||n===Gs||n===Ws)if(a===qe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ks)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ks)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ws)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===va||n===ya||n===Sa||n===ba)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ta||n===Aa||n===Ea||n===wa||n===La||n===Xs||n===Ra)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ta||n===Aa)return a===qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ea)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wa)return r.COMPRESSED_R11_EAC;if(n===La)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xs)return r.COMPRESSED_RG11_EAC;if(n===Ra)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ca||n===Va||n===Ha||n===Ia||n===Pa||n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Za)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ca)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Va)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ha)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ia)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pa)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Da)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Na)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ua)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fa)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oa)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ba)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===za)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ka)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Za)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ga||n===Wa||n===Xa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ga)return a===qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qa||n===Ya||n===qs||n===Ja)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ya)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ci?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var H0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I0=`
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

}`,Cl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ds(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ct({vertexShader:H0,fragmentShader:I0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vl=class extends wn{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,u=null,m=null,h=null,Q=null,g=null,M=typeof XRWebGLBinding<"u",f=new Cl,p={},b=t.getContextAttributes(),L=null,T=null,E=[],S=[],d=new Ue,y=null,H=null,w=new wt;w.viewport=new Je;let D=new wt;D.viewport=new Je;let z=[w,D],V=new fa,F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let fe=E[q];return fe===void 0&&(fe=new ji,E[q]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(q){let fe=E[q];return fe===void 0&&(fe=new ji,E[q]=fe),fe.getGripSpace()},this.getHand=function(q){let fe=E[q];return fe===void 0&&(fe=new ji,E[q]=fe),fe.getHandSpace()};function J(q){let fe=S.indexOf(q.inputSource);if(fe===-1)return;let xe=E[fe];xe!==void 0&&(xe.update(q.inputSource,q.frame,c||a),xe.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",K);for(let q=0;q<E.length;q++){let fe=S[q];fe!==null&&(S[q]=null,E[q].disconnect(fe))}F=null,k=null,f.reset();for(let q in p)delete p[q];if(e.setRenderTarget(L),Q=null,h=null,m=null,s=null,T=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(d.width,d.height,!1),H!==null){let q=H.camera;q.fov=H.fov,q.zoom=H.zoom,q.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){l=q,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:Q},this.getBinding=function(){return m===null&&M&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(L=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",B),s.addEventListener("inputsourceschange",K),b.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(d),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Te=null,pe=null;b.depth&&(pe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=b.stencil?Vn:En,Te=b.stencil?Ci:xn);let Ie={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};m=this.getBinding(),h=m.createProjectionLayer(Ie),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),T=new Zt(h.textureWidth,h.textureHeight,{format:vn,type:Wt,depthTexture:new Wn(h.textureWidth,h.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let xe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};Q=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:Q}),e.setPixelRatio(1),e.setSize(Q.framebufferWidth,Q.framebufferHeight,!1),T=new Zt(Q.framebufferWidth,Q.framebufferHeight,{format:vn,type:Wt,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:Q.ignoreDepthValues===!1,resolveStencilBuffer:Q.ignoreDepthValues===!1,storeMultisampledDepthBuffer:Q.ignoreDepthValues===!1,storeMultisampledStencilBuffer:Q.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),Oe.setContext(s),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function K(q){for(let fe=0;fe<q.removed.length;fe++){let xe=q.removed[fe],Te=S.indexOf(xe);Te>=0&&(S[Te]=null,E[Te].disconnect(xe))}for(let fe=0;fe<q.added.length;fe++){let xe=q.added[fe],Te=S.indexOf(xe);if(Te===-1){for(let Ie=0;Ie<E.length;Ie++)if(Ie>=S.length){S.push(xe),Te=Ie;break}else if(S[Ie]===null){S[Ie]=xe,Te=Ie;break}if(Te===-1)break}let pe=E[Te];pe&&pe.connect(xe)}}function Z(q,fe){fe===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(fe.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let fe=q.near,xe=q.far;f.texture!==null&&(f.depthNear>0&&(fe=f.depthNear),f.depthFar>0&&(xe=f.depthFar)),V.near=D.near=w.near=fe,V.far=D.far=w.far=xe,(F!==V.near||k!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),F=V.near,k=V.far),V.layers.mask=q.layers.mask|6,w.layers.mask=V.layers.mask&-5,D.layers.mask=V.layers.mask&-3;let Te=q.parent,pe=V.cameras;Z(V,Te);for(let Ie=0;Ie<pe.length;Ie++)Z(pe[Ie],Te);V.projectionMatrix.copy(w.projectionMatrix),V.projectionMatrixInverse.copy(w.projectionMatrixInverse),H===null&&q.isPerspectiveCamera&&(H={camera:q,fov:q.fov,zoom:q.zoom}),$(q,V,Te)};function $(q,fe,xe){xe===null?q.matrix.copy(fe.matrixWorld):(q.matrix.copy(xe.matrixWorld),q.matrix.invert(),q.matrix.multiply(fe.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(fe.projectionMatrix),q.projectionMatrixInverse.copy(fe.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Gr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(h===null&&Q===null))return o},this.setFoveation=function(q){o=q,h!==null&&(h.fixedFoveation=q),Q!==null&&Q.fixedFoveation!==void 0&&(Q.fixedFoveation=q)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(V)},this.getCameraTexture=function(q){return p[q]};let Qe=null;function ge(q,fe){if(u=fe.getViewerPose(c||a),g=fe,u!==null){let xe=u.views;Q!==null&&(e.setRenderTargetFramebuffer(T,Q.framebuffer),e.setRenderTarget(T));let Te=!1;xe.length!==V.cameras.length&&(V.cameras.length=0,Te=!0);for(let Ae=0;Ae<xe.length;Ae++){let Ye=xe[Ae],tt=null;if(Q!==null)tt=Q.getViewport(Ye);else{let xt=m.getViewSubImage(h,Ye);tt=xt.viewport,Ae===0&&(e.setRenderTargetTextures(T,xt.colorTexture,xt.depthStencilTexture),e.setRenderTarget(T))}let Be=z[Ae];Be===void 0&&(Be=new wt,Be.layers.enable(Ae),Be.viewport=new Je,z[Ae]=Be),Be.matrix.fromArray(Ye.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Ye.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(tt.x,tt.y,tt.width,tt.height),Ae===0&&(V.matrix.copy(Be.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Te===!0&&V.cameras.push(Be)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){m=n.getBinding();let Ae=m.getDepthInformation(xe[0]);Ae&&Ae.isValid&&Ae.texture&&f.init(Ae,s.renderState)}if(pe&&pe.includes("camera-access")&&M){e.state.unbindTexture(),m=n.getBinding();for(let Ae=0;Ae<xe.length;Ae++){let Ye=xe[Ae].camera;if(Ye){let tt=p[Ye];tt||(tt=new Ds,p[Ye]=tt);let Be=m.getCameraImage(Ye);tt.sourceTexture=Be}}}}for(let xe=0;xe<E.length;xe++){let Te=S[xe],pe=E[xe];Te!==null&&pe!==void 0&&pe.update(Te,fe,c||a)}Qe&&Qe(q,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),g=null}let Oe=new H1;Oe.setAnimationLoop(ge),this.setAnimationLoop=function(q){Qe=q},this.dispose=function(){}}},P0=new lt,k1=new Ve;k1.set(-1,0,0,0,1,0,0,0,1);function D0(i,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,_l(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,b,L,T){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),m(f,p)):p.isMeshPhongMaterial?(r(f,p),u(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),h(f,p),p.isMeshPhysicalMaterial&&Q(f,p,T)):p.isMeshMatcapMaterial?(r(f,p),g(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),M(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&l(f,p)):p.isPointsMaterial?o(f,p,b,L):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Vt&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Vt&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let b=e.get(p),L=b.envMap,T=b.envMapRotation;L&&(f.envMap.value=L,f.envMapRotation.value.setFromMatrix4(P0.makeRotationFromEuler(T)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(k1),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function l(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function o(f,p,b,L){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*b,f.scale.value=L*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function u(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function m(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function h(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function Q(f,p,b){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vt&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function M(f,p){let b=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N0(i,e,t,n){let s={},r={};function a(b,L){let T=L.program;n.uniformBlockBinding(b,T,s[b.id])}function l(b,L){let T=s[b.id];T===void 0&&(g(b),T=o(b),s[b.id]=T,b.addEventListener("dispose",f));let E=L.program;n.updateUBOMapping(b,E);let S=e.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function o(b){let L=i.createBuffer(),T=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function c(b){let L=s[b.id],T=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let S=0,d=T.length;S<d;S++){let y=T[S];if(Array.isArray(y))for(let H=0,w=y.length;H<w;H++)u(y[H],S,H,E);else u(y,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,L,T,E){if(h(b,L,T,E)===!0){let S=b.__offset,d=b.value;if(Array.isArray(d)){let y=0;for(let H=0;H<d.length;H++){let w=d[H],D=M(w,!0);m(w,b.__data,y),y+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else m(d,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,b.__data)}}function m(b,L,T){typeof b=="number"||typeof b=="boolean"?L[T]=b:b.isMatrix3?(L[T]=b.elements[0],L[T+1]=b.elements[1],L[T+2]=b.elements[2],L[T+3]=0,L[T+4]=b.elements[3],L[T+5]=b.elements[4],L[T+6]=b.elements[5],L[T+7]=0,L[T+8]=b.elements[6],L[T+9]=b.elements[7],L[T+10]=b.elements[8],L[T+11]=0):ArrayBuffer.isView(b)?L.set(b.subarray(0,L.length-T),T):b.toArray(L,T)}function h(b,L,T,E){let S=b.value,d=L+"_"+T;if(Array.isArray(S)){E[d]===void 0&&(E[d]=[]);let y=E[d],H=!1;for(let w=0;w<S.length;w++)Q(S[w],y,w)===!0&&(H=!0);return H}return Q(S,E,d)}function Q(b,L,T){if(L[T]===void 0)return typeof b=="number"||typeof b=="boolean"?L[T]=b:ArrayBuffer.isView(b)?L[T]=b.slice():L[T]=b.clone(),!0;{let E=L[T];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return L[T]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function g(b){let L=b.uniforms,T=0,E=16;for(let d=0,y=L.length;d<y;d++){let H=Array.isArray(L[d])?L[d]:[L[d]];for(let w=0,D=H.length;w<D;w++){let z=H[w],V=Array.isArray(z.value)?z.value:[z.value],F=Array.isArray(L[d])||Array.isArray(z.value),k=T;for(let B=0,K=V.length;B<K;B++){let Z=V[B],$=M(Z,F),Qe=T%E,ge=Qe%$.boundary,Oe=Qe+ge;T+=ge,Oe!==0&&E-Oe<$.storage&&(T+=E-Oe),B===0&&(k=T),T+=$.storage}let J=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new J((T-k)/Float32Array.BYTES_PER_ELEMENT),z.__offset=k}}let S=T%E;return S>0&&(T+=E-S),b.__size=T,b.__cache={},this}function M(b,L){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=16,T.storage=48):b.isMatrix4?(T.boundary=16,T.storage=64):b.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(T.boundary=16,T.storage=b.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",b),L===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function f(b){let L=b.target;L.removeEventListener("dispose",f),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:l,dispose:p}}var U0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hn=null;function F0(){return Hn===null&&(Hn=new Kr(U0,16,16,ui,Mn),Hn.name="DFG_LUT",Hn.minFilter=vt,Hn.magFilter=vt,Hn.wrapS=Tn,Hn.wrapT=Tn,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}var io=class{constructor(e={}){let{canvas:t=s1(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:Q=Wt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let M=Q,f=new Set([Ma,xa,_a]),p=new Set([Wt,xn,rs,Ci,Qa,ga]),b=new Uint32Array(4),L=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,d=[],y=[],H=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,D=!1,z=null,V=null,F=null,k=null;this._outputColorSpace=zt;let J=0,B=0,K=null,Z=-1,$=null,Qe=new Je,ge=new Je,Oe=null,q=new Ge(0),fe=0,xe=t.width,Te=t.height,pe=1,Ie=null,ut=null,Ae=new Je(0,0,xe,Te),Ye=new Je(0,0,xe,Te),tt=!1,Be=new wi,xt=new $r,at=!1,$t=!1,nt=new lt,un=new U,Mt=new Je,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function en(){return K===null?pe:1}let C=n;function tn(x,R){return t.getContext(x,R)}let it,st,re,ft,Ee,He,v,_,I,j,Y,ie,ae,W,X,se,_e,A,G,ee,ne,ce,ue;try{let x={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",he,!1),C===null){let R="webgl2";if(C=tn(R,x),C===null)throw tn(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(x){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Le("WebGLRenderer: "+x.message),x}function we(){it=new Jf(C),it.init(),ne=new V0(C,it),st=new Ff(C,it,e,ne),re=new R0(C,it),st.reversedDepthBuffer&&h&&re.buffers.depth.setReversed(!0),V=C.createFramebuffer(),F=C.createFramebuffer(),k=C.createFramebuffer(),ft=new jf(C),Ee=new Q0,He=new C0(C,it,re,Ee,st,ne,ft),v=new Yf(w),_=new Ku(C),ce=new Nf(C,_),I=new Kf(C,_,ft,ce),j=new t2(C,I,_,ce,ft),A=new e2(C,st,He),X=new Of(Ee),Y=new m0(w,v,it,st,ce,X),ie=new D0(w,Ee),ae=new _0,W=new b0(it),_e=new Df(w,v,re,j,g,o),se=new L0(w,j,st),ue=new N0(C,ft,st,re),G=new Uf(C,it,ft),ee=new $f(C,it,ft),ft.programs=Y.programs,w.capabilities=st,w.extensions=it,w.properties=Ee,w.renderLists=ae,w.shadowMap=se,w.state=re,w.info=ft}M!==Wt&&(H=new i2(M,t.width,t.height,l,s,r));let te=new Vl(w,C);this.xr=te,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let x=it.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=it.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(x){x===void 0||x===pe||(pe=x,this.setSize(xe,Te,!1))},this.getSize=function(x){return x.set(xe,Te)},this.setSize=function(x,R,O=!0){if(te.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=x,Te=R,t.width=Math.floor(x*pe),t.height=Math.floor(R*pe),O===!0&&(t.style.width=x+"px",t.style.height=R+"px"),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,x,R)},this.getDrawingBufferSize=function(x){return x.set(xe*pe,Te*pe).floor()},this.setDrawingBufferSize=function(x,R,O){xe=x,Te=R,pe=O,t.width=Math.floor(x*O),t.height=Math.floor(R*O),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,x,R)},this.setEffects=function(x){if(M===Wt){Le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let R=0;R<x.length;R++)if(x[R].isOutputPass===!0){Ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(Qe)},this.getViewport=function(x){return x.copy(Ae)},this.setViewport=function(x,R,O,P){x.isVector4?Ae.set(x.x,x.y,x.z,x.w):Ae.set(x,R,O,P),re.viewport(Qe.copy(Ae).multiplyScalar(en()).round())},this.getScissor=function(x){return x.copy(Ye)},this.setScissor=function(x,R,O,P){x.isVector4?Ye.set(x.x,x.y,x.z,x.w):Ye.set(x,R,O,P),re.scissor(ge.copy(Ye).multiplyScalar(en()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(x){re.setScissorTest(tt=x)},this.setOpaqueSort=function(x){Ie=x},this.setTransparentSort=function(x){ut=x},this.getClearColor=function(x){return x.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(x=!0,R=!0,O=!0){let P=0;if(x){let N=!1;if(K!==null){let oe=K.texture.format;N=f.has(oe)}if(N){let oe=K.texture.type,Me=p.has(oe),le=_e.getClearColor(),me=_e.getClearAlpha(),be=le.r,Re=le.g,ze=le.b;Me?(b[0]=be,b[1]=Re,b[2]=ze,b[3]=me,C.clearBufferuiv(C.COLOR,0,b)):(L[0]=be,L[1]=Re,L[2]=ze,L[3]=me,C.clearBufferiv(C.COLOR,0,L))}else P|=C.COLOR_BUFFER_BIT}R&&(P|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),O&&(P|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P!==0&&C.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),z=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",he,!1),H!==null&&H.dispose(),_e.dispose(),ae.dispose(),W.dispose(),He.dispose(),Ee.dispose(),v.dispose(),j.dispose(),I.dispose(),ce.dispose(),ue.dispose(),Y.dispose(),te.dispose(),te.removeEventListener("sessionstart",Gl),te.removeEventListener("sessionend",Wl),_i.stop()};function Pe(x){x.preventDefault(),Ql("WebGLRenderer: Context Lost."),D=!0}function Se(){Ql("WebGLRenderer: Context Restored."),D=!1;let x=ft.autoReset,R=se.enabled,O=se.autoUpdate,P=se.needsUpdate,N=se.type;we(),ft.autoReset=x,se.enabled=R,se.autoUpdate=O,se.needsUpdate=P,se.type=N}function he(x){Le("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function De(x){let R=x.target;R.removeEventListener("dispose",De),ht(R)}function ht(x){hn(x),Ee.remove(x)}function hn(x){let R=Ee.get(x).programs;R!==void 0&&(R.forEach(function(O){Y.releaseProgram(O)}),(x.isShaderMaterial||x.isNodeMaterial)&&Y.releaseShaderCache(x))}this.renderBufferDirect=function(x,R,O,P,N,oe){R===null&&(R=Ft);let Me=N.isMesh&&N.matrixWorld.determinantAffine()<0,le=lu(x,R,O,P,N);re.setMaterial(P,Me);let me=O.index,be=1;if(P.wireframe===!0){if(me=I.getWireframeAttribute(O),me===void 0)return;be=2}let Re=O.drawRange,ze=O.attributes.position,ye=Re.start*be,Fe=(Re.start+Re.count)*be;oe!==null&&(ye=Math.max(ye,oe.start*be),Fe=Math.min(Fe,(oe.start+oe.count)*be)),me!==null?(ye=Math.max(ye,0),Fe=Math.min(Fe,me.count)):ze!=null&&(ye=Math.max(ye,0),Fe=Math.min(Fe,ze.count));let ot=Fe-ye;if(ot<0||ot===1/0)return;ce.setup(N,P,le,O,me);let $e,Ke=G;if(me!==null&&($e=_.get(me),Ke=ee,Ke.setIndex($e)),N.isMesh)P.wireframe===!0?(re.setLineWidth(P.wireframeLinewidth*en()),Ke.setMode(C.LINES)):Ke.setMode(C.TRIANGLES);else if(N.isLine){let yt=P.linewidth;yt===void 0&&(yt=1),re.setLineWidth(yt*en()),N.isLineSegments?Ke.setMode(C.LINES):N.isLineLoop?Ke.setMode(C.LINE_LOOP):Ke.setMode(C.LINE_STRIP)}else N.isPoints?Ke.setMode(C.POINTS):N.isSprite&&Ke.setMode(C.TRIANGLES);if(N.isBatchedMesh)if(it.get("WEBGL_multi_draw"))Ke.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let yt=N._multiDrawStarts,ve=N._multiDrawCounts,Et=N._multiDrawCount,Xe=me?_.get(me).bytesPerElement:1,xi=Ee.get(P).currentProgram.getUniforms();for(let St=0;St<Et;St++)xi.setValue(C,"_gl_DrawID",St),Ke.render(yt[St]/Xe,ve[St])}else if(N.isInstancedMesh)Ke.renderInstances(ye,ot,N.count);else if(O.isInstancedBufferGeometry){let yt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,ve=Math.min(O.instanceCount,yt);Ke.renderInstances(ye,ot,ve)}else Ke.render(ye,ot)};function Zl(x,R,O,P){z!==null&&x.isNodeMaterial&&z.setObject(P,x),at===!0&&X.setState(x,O,!1),x.transparent===!0&&x.side===an&&x.forceSinglePass===!1?(x.side=Vt,x.needsUpdate=!0,Qs(x,R,P),x.side=li,x.needsUpdate=!0,Qs(x,R,P),x.side=an):Qs(x,R,P)}this.compile=function(x,R,O=null){O===null&&(O=x),z!==null&&z.renderStart(x,R,O),S=W.get(O),S.init(R),y.push(S),O.traverseVisible(function(N){N.isLight&&N.layers.test(R.layers)&&(S.pushLight(N),N.castShadow&&S.pushShadow(N))}),x!==O&&x.traverseVisible(function(N){N.isLight&&N.layers.test(R.layers)&&(S.pushLight(N),N.castShadow&&S.pushShadow(N))}),S.setupLights(),z!==null&&z.updateLights(S.state.lightsArray),$t=this.localClippingEnabled,at=X.init(this.clippingPlanes,$t),at===!0&&X.setGlobalState(this.clippingPlanes,R),z!==null&&se.render(S.state.shadowsArray,O,R);let P=new Set;return x.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let oe=N.material;if(oe)if(Array.isArray(oe))for(let Me=0;Me<oe.length;Me++){let le=oe[Me];Zl(le,O,R,N),P.add(le)}else Zl(oe,O,R,N),P.add(oe)}),S=y.pop(),z!==null&&z.renderEnd(),P},this.compileAsync=function(x,R,O=null){let P=this.compile(x,R,O);return new Promise(N=>{function oe(){if(P.forEach(function(Me){let me=Ee.get(Me).currentProgram;(me===void 0||me.isReady())&&P.delete(Me)}),P.size===0){N(x);return}setTimeout(oe,10)}it.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let uo=null;function au(x){uo&&uo(x)}function Gl(){_i.stop()}function Wl(){_i.start()}let _i=new H1;_i.setAnimationLoop(au),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(x){uo=x,te.setAnimationLoop(x),x===null?_i.stop():_i.start()},te.addEventListener("sessionstart",Gl),te.addEventListener("sessionend",Wl),this.render=function(x,R){if(R!==void 0&&R.isCamera!==!0){Le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;z!==null&&z.renderStart(x,R);let O=te.enabled===!0&&te.isPresenting===!0,P=H!==null&&(K===null||O)&&H.begin(w,K);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(R),R=te.getCamera()),x.isScene===!0&&x.onBeforeRender(w,x,R,K),S=W.get(x,y.length),S.init(R),S.state.textureUnits=He.getTextureUnits(),y.push(S),nt.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?xt.setFromArrayCamera(R):Be.setFromProjectionMatrix(nt,sn,R.reversedDepth),$t=this.localClippingEnabled,at=X.init(this.clippingPlanes,$t),E=ae.get(x,d.length),E.init(),d.push(E),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let Me=w.xr.getDepthSensingMesh();Me!==null&&ho(Me,R,-1/0,w.sortObjects)}ho(x,R,0,w.sortObjects),E.finish(),z!==null&&z.updateLights(S.state.lightsArray),w.sortObjects===!0&&E.sort(Ie,ut),jt=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,jt&&_e.addToRenderList(E,x),this.info.autoReset===!0&&this.info.reset(),at===!0&&X.beginShadows();let N=S.state.shadowsArray;if(se.render(N,x,R),at===!0&&X.endShadows(),(P&&H.hasRenderPass())===!1){let Me=E.opaque,le=E.transmissive;if(S.setupLights(),R.isArrayCamera){let me=R.cameras;if(le.length>0)for(let be=0,Re=me.length;be<Re;be++){let ze=me[be];ql(Me,le,x,ze)}jt&&_e.render(x);for(let be=0,Re=me.length;be<Re;be++){let ze=me[be];Xl(E,x,ze,ze.viewport)}}else le.length>0&&ql(Me,le,x,R),jt&&_e.render(x),Xl(E,x,R)}K!==null&&B===0&&(He.updateMultisampleRenderTarget(K),He.updateRenderTargetMipmap(K)),P&&H.end(w),x.isScene===!0&&x.onAfterRender(w,x,R),ce.resetDefaultState(),Z=-1,$=null,y.pop(),y.length>0?(S=y[y.length-1],He.setTextureUnits(S.state.textureUnits),at===!0&&X.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,d.pop(),d.length>0?E=d[d.length-1]:E=null,z!==null&&z.renderEnd()};function ho(x,R,O,P){if(x.visible===!1)return;if(x.layers.test(R.layers)){if(x.isGroup)O=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(R);else if(x.isLight)S.pushLight(x),x.castShadow&&S.pushShadow(x);else if(x.isSprite){let Me=R.isArrayCamera?xt:Be;if(!x.frustumCulled||x.intersectsFrustum(Me)){P&&Mt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(nt);let le=j.update(x),me=x.material;me.visible&&E.push(x,le,me,O,Mt.z,null,R)}}else if(x.isMesh||x.isLine||x.isPoints){let Me=R.isArrayCamera?xt:Be;if(!x.frustumCulled||x.intersectsFrustum(Me)){let le=j.update(x),me=x.material;if(P&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Mt.copy(x.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Mt.copy(le.boundingSphere.center)),Mt.applyMatrix4(x.matrixWorld).applyMatrix4(nt)),Array.isArray(me)){let be=le.groups;for(let Re=0,ze=be.length;Re<ze;Re++){let ye=be[Re],Fe=me[ye.materialIndex];Fe&&Fe.visible&&E.push(x,le,Fe,O,Mt.z,ye,R)}}else me.visible&&E.push(x,le,me,O,Mt.z,null,R)}}}let oe=x.children;for(let Me=0,le=oe.length;Me<le;Me++)ho(oe[Me],R,O,P)}function Xl(x,R,O,P){let{opaque:N,transmissive:oe,transparent:Me}=x;S.setupLightsView(O),at===!0&&X.setGlobalState(w.clippingPlanes,O),P&&re.viewport(Qe.copy(P)),N.length>0&&ar(N,R,O),oe.length>0&&ar(oe,R,O),Me.length>0&&ar(Me,R,O),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function ql(x,R,O,P){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[P.id]===void 0){let ye=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[P.id]=new Zt(1,1,{generateMipmaps:!0,type:ye?Mn:Wt,minFilter:qn,samples:Math.max(4,st.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ke.workingColorSpace})}let oe=S.state.transmissionRenderTarget[P.id],Me=P.viewport||Qe;oe.setSize(Me.z*w.transmissionResolutionScale,Me.w*w.transmissionResolutionScale);let le=w.getRenderTarget(),me=w.getActiveCubeFace(),be=w.getActiveMipmapLevel();w.setRenderTarget(oe),w.getClearColor(q),fe=w.getClearAlpha(),fe<1&&w.setClearColor(16777215,.5),w.clear(),jt&&_e.render(O);let Re=w.toneMapping;w.toneMapping=Cn;let ze=P.viewport;if(P.viewport!==void 0&&(P.viewport=void 0),S.setupLightsView(P),at===!0&&X.setGlobalState(w.clippingPlanes,P),ar(x,O,P),He.updateMultisampleRenderTarget(oe),He.updateRenderTargetMipmap(oe),it.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Fe=0,ot=R.length;Fe<ot;Fe++){let $e=R[Fe],{object:Ke,geometry:yt,material:ve,group:Et}=$e;if(ve.side===an&&Ke.layers.test(P.layers)){let Xe=ve.side;ve.side=Vt,ve.needsUpdate=!0,Yl(Ke,O,P,yt,ve,Et),ve.side=Xe,ve.needsUpdate=!0,ye=!0}}ye===!0&&(He.updateMultisampleRenderTarget(oe),He.updateRenderTargetMipmap(oe))}w.setRenderTarget(le,me,be),w.setClearColor(q,fe),ze!==void 0&&(P.viewport=ze),w.toneMapping=Re}function ar(x,R,O){let P=R.isScene===!0?R.overrideMaterial:null;for(let N=0,oe=x.length;N<oe;N++){let Me=x[N],{object:le,geometry:me,group:be}=Me,Re=Me.material;Re.allowOverride===!0&&P!==null&&(Re=P),le.layers.test(O.layers)&&Yl(le,R,O,me,Re,be)}}function Yl(x,R,O,P,N,oe){z!==null&&N.isNodeMaterial&&z.setObject(x,N),x.onBeforeRender(w,R,O,P,N,oe),x.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),N.onBeforeRender(w,R,O,P,x,oe),N.transparent===!0&&N.side===an&&N.forceSinglePass===!1?(N.side=Vt,N.needsUpdate=!0,w.renderBufferDirect(O,R,P,N,x,oe),N.side=li,N.needsUpdate=!0,w.renderBufferDirect(O,R,P,N,x,oe),N.side=an):w.renderBufferDirect(O,R,P,N,x,oe),x.onAfterRender(w,R,O,P,N,oe)}function Jl(x){let R=0;for(let O of x)O.texture!==null&&R++;return R}function Qs(x,R,O){R.isScene!==!0&&(R=Ft);let P=Ee.get(x),N=S.state.lights,oe=S.state.shadowsArray,Me=N.state.version,le=Y.getParameters(x,N.state,oe,R,O,S.state.lightProbeGridArray),me=Y.getProgramCacheKey(le),be=P.programs;P.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,P.fog=R.fog;let Re=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;P.envMap=v.get(x.envMap||P.environment,Re),P.envMapRotation=P.environment!==null&&x.envMap===null?R.environmentRotation:x.envMapRotation,be===void 0&&(x.addEventListener("dispose",De),be=new Map,P.programs=be,P.programVariants=new Map);let ze=be.get(me);if(ze!==void 0){if(P.currentProgram===ze&&P.lightsStateVersion===Me)return $l(x,le),ze}else le.uniforms=Y.getUniforms(x),z!==null&&x.isNodeMaterial&&z.build(x,O,le),x.onBeforeCompile(le,w),ze=Y.acquireProgram(le,me),be.set(me,ze),P.uniforms=le.uniforms;let ye=P.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(ye.clippingPlanes=X.uniform),$l(x,le),P.needsLights=uu(x),P.lightsStateVersion=Me,P.needsLights&&(ye.ambientLightColor.value=N.state.ambient,ye.sunLights.value=N.state.sun,ye.sunLightShadows.value=N.state.sunShadow,ye.directionalLights.value=N.state.directional,ye.directionalLightShadows.value=N.state.directionalShadow,ye.spotLights.value=N.state.spot,ye.spotLightShadows.value=N.state.spotShadow,ye.rectAreaLights.value=N.state.rectArea,ye.ltc_1.value=N.state.rectAreaLTC1,ye.ltc_2.value=N.state.rectAreaLTC2,ye.pointLights.value=N.state.point,ye.pointLightShadows.value=N.state.pointShadow,ye.hemisphereLights.value=N.state.hemi,ye.sunShadowMatrix.value=N.state.sunShadowMatrix,ye.sunShadowCascade.value=N.state.sunShadowCascade,ye.directionalShadowMatrix.value=N.state.directionalShadowMatrix,ye.spotLightMatrix.value=N.state.spotLightMatrix,ye.spotLightMap.value=N.state.spotLightMap,ye.pointShadowMatrix.value=N.state.pointShadowMatrix),P.numLightProbeGrids=Jl(S.state.lightProbeGridArray),P.currentProgram=ze,P.uniformsList=null,ze}function ou(x,R,O,P,N){let oe=Ee.get(x),Me=oe.currentProgram.id+","+P+","+N,le=oe.programVariants.get(Me);return le===void 0?(le=Qs(x,R,O),oe.programVariants.set(Me,le)):(oe.currentProgram=le,oe.uniformsList=null,oe.outputColorSpace=P,oe.toneMapping=N),le}function Kl(x){if(x.uniformsList===null){let R=x.currentProgram.getUniforms();x.uniformsList=as.seqWithValue(R.seq,x.uniforms)}return x.uniformsList}function $l(x,R){let O=Ee.get(x);O.outputColorSpace=R.outputColorSpace,O.batching=R.batching,O.batchingColor=R.batchingColor,O.instancing=R.instancing,O.instancingColor=R.instancingColor,O.instancingMorph=R.instancingMorph,O.skinning=R.skinning,O.morphTargets=R.morphTargets,O.morphNormals=R.morphNormals,O.morphColors=R.morphColors,O.morphTargetsCount=R.morphTargetsCount,O.numClippingPlanes=R.numClippingPlanes,O.numIntersection=R.numClipIntersection,O.vertexAlphas=R.vertexAlphas,O.vertexTangents=R.vertexTangents,O.toneMapping=R.toneMapping}function lu(x,R,O,P,N){R.isScene!==!0&&(R=Ft),He.resetTextureUnits();let oe=R.fog,Me=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?R.environment:null,le=K===null?w.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ke.workingColorSpace,me=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap,be=v.get(P.envMap||Me,me),Re=P.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,ze=!!O.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),ye=!!O.morphAttributes.position,Fe=!!O.morphAttributes.normal,ot=!!O.morphAttributes.color,$e=Cn;P.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&($e=w.toneMapping);let Ke=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,yt=Ke!==void 0?Ke.length:0,ve=Ee.get(P),Et=S.state.lights;if(at===!0&&($t===!0||x!==$)){let je=x===$&&P.id===Z;X.setState(P,x,je)}let Xe=!1,xi=!1;P.version===ve.__version?ve.needsLights&&ve.lightsStateVersion!==Et.state.version||N.isBatchedMesh&&ve.batching===!1||!N.isBatchedMesh&&ve.batching===!0||N.isBatchedMesh&&ve.batchingColor===!0&&N._colorsTexture===null||N.isBatchedMesh&&ve.batchingColor===!1&&N._colorsTexture!==null||N.isInstancedMesh&&ve.instancing===!1||!N.isInstancedMesh&&ve.instancing===!0||N.isSkinnedMesh&&ve.skinning===!1||!N.isSkinnedMesh&&ve.skinning===!0||N.isInstancedMesh&&ve.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&ve.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&ve.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&ve.instancingMorph===!1&&N.morphTexture!==null||ve.envMap!==be||P.fog===!0&&ve.fog!==oe||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==X.numPlanes||ve.numIntersection!==X.numIntersection)||ve.vertexAlphas!==Re||ve.vertexTangents!==ze||ve.morphTargets!==ye||ve.morphNormals!==Fe||ve.morphColors!==ot||ve.morphTargetsCount!==yt||ve.numLightProbeGrids!==Jl(S.state.lightProbeGridArray)?Xe=!0:(ve.outputColorSpace!==le||ve.toneMapping!==$e)&&(xi=!0):(Xe=!0,ve.__version=P.version);let St=ve.currentProgram;(Xe===!0||xi===!0)&&(St=xi===!0?ou(P,R,N,le,$e):Qs(P,R,N),z&&P.isNodeMaterial&&z.onUpdateProgram(P,St,ve));let or=!1,Kn=!1,Mi=!1,We=St.getUniforms(),gt=ve.uniforms;if(re.useProgram(St.program)&&(or=!0,Kn=!0,Mi=!0),P.id!==Z&&(Z=P.id,Kn=!0),or||$!==x){re.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),We.setValue(C,"projectionMatrix",x.projectionMatrix),We.setValue(C,"viewMatrix",x.matrixWorldInverse);let pt=We.map.cameraPosition;pt!==void 0&&pt.setValue(C,un.setFromMatrixPosition(x.matrixWorld)),st.logarithmicDepthBuffer&&We.setValue(C,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)&&We.setValue(C,"isOrthographic",x.isOrthographicCamera===!0),$!==x&&($=x,Kn=!0,Mi=!0)}if(ve.needsLights&&(Et.state.sunShadowMap.length>0&&We.setValue(C,"sunShadowMap",Et.state.sunShadowMap,He),Et.state.directionalShadowMap.length>0&&We.setValue(C,"directionalShadowMap",Et.state.directionalShadowMap,He),Et.state.spotShadowMap.length>0&&We.setValue(C,"spotShadowMap",Et.state.spotShadowMap,He),Et.state.pointShadowMap.length>0&&We.setValue(C,"pointShadowMap",Et.state.pointShadowMap,He)),N.isSkinnedMesh){We.setOptional(C,N,"bindMatrix"),We.setOptional(C,N,"bindMatrixInverse");let je=N.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),We.setValue(C,"boneTexture",je.boneTexture,He))}N.isBatchedMesh&&(We.setOptional(C,N,"batchingTexture"),We.setValue(C,"batchingTexture",N._matricesTexture,He),We.setOptional(C,N,"batchingIdTexture"),We.setValue(C,"batchingIdTexture",N._indirectTexture,He),We.setOptional(C,N,"batchingColorTexture"),N._colorsTexture!==null&&We.setValue(C,"batchingColorTexture",N._colorsTexture,He));let dn=O.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&A.update(N,O,St),(Kn||ve.receiveShadow!==N.receiveShadow)&&(ve.receiveShadow=N.receiveShadow,We.setValue(C,"receiveShadow",N.receiveShadow)),(P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial)&&P.envMap===null&&R.environment!==null&&(gt.envMapIntensity.value=R.environmentIntensity),gt.dfgLUT!==void 0&&(gt.dfgLUT.value=F0()),Kn){if(We.setValue(C,"toneMappingExposure",w.toneMappingExposure),ve.needsLights&&cu(gt,Mi),oe&&P.fog===!0&&ie.refreshFogUniforms(gt,oe),ie.refreshMaterialUniforms(gt,P,pe,Te,S.state.transmissionRenderTarget[x.id]),ve.needsLights&&ve.numLightProbeGrids>0){let je=T,pt=0;for(let yn of S.state.lightProbeGridArray)yn.texture!==null&&(je.textures[pt]=yn.texture,je.min[pt]=yn.boundingBox.min,je.max[pt]=yn.boundingBox.max,je.resolution[pt]=yn.resolution,je.intensity[pt]=yn.intensity,pt++);for(let yn in je)je[yn].length=pt;gt.probesSH.value=je.textures,gt.probesMin.value=je.min,gt.probesMax.value=je.max,gt.probesResolution.value=je.resolution,gt.probesIntensity.value=je.intensity}as.upload(C,Kl(ve),gt,He)}if(P.isShaderMaterial&&P.uniformsNeedUpdate===!0&&(as.upload(C,Kl(ve),gt,He),P.uniformsNeedUpdate=!1),P.isSpriteMaterial&&We.setValue(C,"center",N.center),We.setValue(C,"modelViewMatrix",N.modelViewMatrix),We.setValue(C,"normalMatrix",N.normalMatrix),We.setValue(C,"modelMatrix",N.matrixWorld),P.uniformsGroups!==void 0){let je=P.uniformsGroups;for(let pt=0,yn=je.length;pt<yn;pt++){let ec=je[pt];ue.update(ec,St),ue.bind(ec,St)}}return St}function cu(x,R){x.ambientLightColor.needsUpdate=R,x.sunLights.needsUpdate=R,x.sunLightShadows.needsUpdate=R,x.directionalLights.needsUpdate=R,x.directionalLightShadows.needsUpdate=R,x.pointLights.needsUpdate=R,x.pointLightShadows.needsUpdate=R,x.spotLights.needsUpdate=R,x.spotLightShadows.needsUpdate=R,x.rectAreaLights.needsUpdate=R,x.hemisphereLights.needsUpdate=R}function uu(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(x,R,O){let P=Ee.get(x);P.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,P.__autoAllocateDepthBuffer===!1&&(P.__useRenderToTexture=!1),Ee.get(x.texture).__webglTexture=R,Ee.get(x.depthTexture).__webglTexture=P.__autoAllocateDepthBuffer?void 0:O,P.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,R){let O=Ee.get(x);O.__webglFramebuffer=R,O.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(x,R=0,O=0){K=x,J=R,B=O;let P=null,N=!1,oe=!1;if(x){let le=Ee.get(x);if(le.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(C.FRAMEBUFFER,le.__webglFramebuffer),Qe.copy(x.viewport),ge.copy(x.scissor),Oe=x.scissorTest,re.viewport(Qe),re.scissor(ge),re.setScissorTest(Oe),Z=-1;return}else if(le.__webglFramebuffer===void 0)He.setupRenderTarget(x);else if(le.__hasExternalTextures)He.rebindTextures(x,Ee.get(x.texture).__webglTexture,Ee.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Re=x.depthTexture;if(le.__boundDepthTexture!==Re){if(Re!==null&&Ee.has(Re)&&(x.width!==Re.image.width||x.height!==Re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(x)}}let me=x.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(oe=!0);let be=Ee.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(be[R])?P=be[R][O]:P=be[R],N=!0):x.samples>0&&He.useMultisampledRTT(x)===!1?P=Ee.get(x).__webglMultisampledFramebuffer:Array.isArray(be)?P=be[O]:P=be,Qe.copy(x.viewport),ge.copy(x.scissor),Oe=x.scissorTest}else Qe.copy(Ae).multiplyScalar(pe).round(),ge.copy(Ye).multiplyScalar(pe).round(),Oe=tt;if(O!==0&&(P=V),re.bindFramebuffer(C.FRAMEBUFFER,P)&&re.drawBuffers(x,P),re.viewport(Qe),re.scissor(ge),re.setScissorTest(Oe),N){let le=Ee.get(x.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+R,le.__webglTexture,O)}else if(oe){let le=R;for(let me=0;me<x.textures.length;me++){let be=Ee.get(x.textures[me]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+me,be.__webglTexture,O,le)}}else if(x!==null&&O!==0){let le=Ee.get(x.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,le.__webglTexture,O)}Z=-1};function jl(x){let R=Ee.get(x);return(R.__readFormat!==x.format||R.__readType!==x.type)&&(R.__readFormat=x.format,R.__readType=x.type,R.__formatReadable=st.textureFormatReadable(x.format),R.__typeReadable=st.textureTypeReadable(x.type)),R}this.readRenderTargetPixels=function(x,R,O,P,N,oe,Me,le=0){if(!(x&&x.isWebGLRenderTarget)){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Ee.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Me!==void 0&&(me=me[Me]),Array.isArray(me)&&(me=me[0]),me){let be=re.getBoundFramebuffer(C.READ_FRAMEBUFFER);re.bindFramebuffer(C.READ_FRAMEBUFFER,me);try{let Re=x.textures[le],ze=Re.format,ye=Re.type;x.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+le);let Fe=jl(Re);if(Fe.__formatReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=x.width-P&&O>=0&&O<=x.height-N&&C.readPixels(R,O,P,N,ne.convert(ze),ne.convert(ye),oe)}finally{re.bindFramebuffer(C.READ_FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(x,R,O,P,N,oe,Me,le=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Ee.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Me!==void 0&&(me=me[Me]),Array.isArray(me)&&(me=me[0]),me)if(R>=0&&R<=x.width-P&&O>=0&&O<=x.height-N){let be=re.getBoundFramebuffer(C.READ_FRAMEBUFFER);re.bindFramebuffer(C.READ_FRAMEBUFFER,me);let Re=x.textures[le],ze=Re.format,ye=Re.type;x.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+le);let Fe=jl(Re);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ot),C.bufferData(C.PIXEL_PACK_BUFFER,oe.byteLength,C.STREAM_READ),C.readPixels(R,O,P,N,ne.convert(ze),ne.convert(ye),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(C.READ_FRAMEBUFFER,be);let $e=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await a1(C,$e,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ot),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,oe),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(ot),C.deleteSync($e),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,R=null,O=0){let P=Math.pow(2,-O),N=Math.floor(x.image.width*P),oe=Math.floor(x.image.height*P),Me=R!==null?R.x:0,le=R!==null?R.y:0;He.setTexture2D(x,0),re.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,O,0,0,Me,le,N,oe),re.unbindTexture()},this.copyTextureToTexture=function(x,R,O=null,P=null,N=0,oe=0){let Me,le,me,be,Re,ze,ye,Fe,ot,$e=x.isCompressedTexture?x.mipmaps[oe]:x.image;if(O!==null)Me=O.max.x-O.min.x,le=O.max.y-O.min.y,me=O.isBox3?O.max.z-O.min.z:1,be=O.min.x,Re=O.min.y,ze=O.isBox3?O.min.z:0;else{let We=Math.pow(2,-N);Me=Math.floor(x.width*We),le=Math.floor(x.height*We),x.isDataArrayTexture?me=$e.depth:x.isData3DTexture?me=Math.floor($e.depth*We):me=1,be=0,Re=0,ze=0}P!==null?(ye=P.x,Fe=P.y,ot=P.z):(ye=0,Fe=0,ot=0);let Ke=ne.convert(R.format),yt=ne.convert(R.type),ve;R.isData3DTexture?(He.setTexture3D(R,0),ve=C.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(He.setTexture2DArray(R,0),ve=C.TEXTURE_2D_ARRAY):(He.setTexture2D(R,0),ve=C.TEXTURE_2D),re.activeTexture(C.TEXTURE0),re.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,R.flipY),re.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),re.pixelStorei(C.UNPACK_ALIGNMENT,R.unpackAlignment);let Et=re.getParameter(C.UNPACK_ROW_LENGTH),Xe=re.getParameter(C.UNPACK_IMAGE_HEIGHT),xi=re.getParameter(C.UNPACK_SKIP_PIXELS),St=re.getParameter(C.UNPACK_SKIP_ROWS),or=re.getParameter(C.UNPACK_SKIP_IMAGES);re.pixelStorei(C.UNPACK_ROW_LENGTH,$e.width),re.pixelStorei(C.UNPACK_IMAGE_HEIGHT,$e.height),re.pixelStorei(C.UNPACK_SKIP_PIXELS,be),re.pixelStorei(C.UNPACK_SKIP_ROWS,Re),re.pixelStorei(C.UNPACK_SKIP_IMAGES,ze);let Kn=x.isDataArrayTexture||x.isData3DTexture,Mi=R.isDataArrayTexture||R.isData3DTexture;if(x.isDepthTexture){let We=Ee.get(x),gt=Ee.get(R),dn=Ee.get(We.__renderTarget),je=Ee.get(gt.__renderTarget);re.bindFramebuffer(C.READ_FRAMEBUFFER,dn.__webglFramebuffer),re.bindFramebuffer(C.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let pt=0;pt<me;pt++)Kn&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ee.get(x).__webglTexture,N,ze+pt),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ee.get(R).__webglTexture,oe,ot+pt)),C.blitFramebuffer(be,Re,be+Me,Re+le,ye,Fe,ye+Me,Fe+le,C.DEPTH_BUFFER_BIT,C.NEAREST);re.bindFramebuffer(C.READ_FRAMEBUFFER,null),re.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(N!==0||x.isRenderTargetTexture||Ee.has(x)){let We=Ee.get(x),gt=Ee.get(R);re.bindFramebuffer(C.READ_FRAMEBUFFER,F),re.bindFramebuffer(C.DRAW_FRAMEBUFFER,k);for(let dn=0;dn<me;dn++)Kn?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,We.__webglTexture,N,ze+dn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,We.__webglTexture,N),Mi?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,gt.__webglTexture,oe,ot+dn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,gt.__webglTexture,oe),N!==0?C.blitFramebuffer(be,Re,be+Me,Re+le,ye,Fe,ye+Me,Fe+le,C.COLOR_BUFFER_BIT,C.NEAREST):Mi?C.copyTexSubImage3D(ve,oe,ye,Fe,ot+dn,be,Re,Me,le):C.copyTexSubImage2D(ve,oe,ye,Fe,be,Re,Me,le);re.bindFramebuffer(C.READ_FRAMEBUFFER,null),re.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Mi?x.isDataTexture||x.isData3DTexture?C.texSubImage3D(ve,oe,ye,Fe,ot,Me,le,me,Ke,yt,$e.data):R.isCompressedArrayTexture?C.compressedTexSubImage3D(ve,oe,ye,Fe,ot,$e.width,$e.height,me,Ke,$e.data):C.texSubImage3D(ve,oe,ye,Fe,ot,Me,le,me,Ke,yt,$e):x.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,oe,ye,Fe,Me,le,Ke,yt,$e.data):x.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,oe,ye,Fe,$e.width,$e.height,Ke,$e.data):C.texSubImage2D(C.TEXTURE_2D,oe,ye,Fe,Me,le,Ke,yt,$e);re.pixelStorei(C.UNPACK_ROW_LENGTH,Et),re.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Xe),re.pixelStorei(C.UNPACK_SKIP_PIXELS,xi),re.pixelStorei(C.UNPACK_SKIP_ROWS,St),re.pixelStorei(C.UNPACK_SKIP_IMAGES,or),oe===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&C.generateMipmap(ve),re.unbindTexture()},this.initRenderTarget=function(x){Ee.get(x).__webglFramebuffer===void 0&&He.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?He.setTextureCube(x,0):x.isData3DTexture?He.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?He.setTexture2DArray(x,0):He.setTexture2D(x,0),re.unbindTexture()},this.resetState=function(){J=0,B=0,K=null,re.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=ke._getUnpackColorSpace()}};var ct={boy:{genis:[1280,982],dar:[520,1987]},rs:17,h:54,dugum:[{id:"v",tur:"daire",r:62,ad:"VenoX",detay:"Chrome eklentisi ve Tampermonkey scripti yapıyorum. Bir de VenoX World diye bir oyun yapıyoruz.",ust:null,renk:["#ff5470","#ffd23f"],yazi:["M20.3 -21.7 12.7 0H7.7L0.2 -21.7H4.9L9.8 -6.6Q10 -6.1 10.1 -5.7Q10.2 -5.3 10.3 -4.8H10.4Q10.5 -5.4 10.6 -5.7Q10.7 -6.1 10.8 -6.6L15.7 -21.7ZM36.1 -6.6H25.8Q25.9 -4.8 26.9 -3.8Q27.9 -2.8 29.5 -2.8Q30.6 -2.8 31.4 -3.3Q32.2 -3.8 32.9 -4.8L36 -3Q34.8 -1.3 33.2 -0.5Q31.5 0.4 29.4 0.4Q25.8 0.4 23.6 -1.7Q21.5 -3.8 21.5 -7.6Q21.5 -11.3 23.7 -13.6Q25.9 -15.9 29.1 -15.9Q32.5 -15.9 34.3 -13.9Q36.1 -11.9 36.1 -8ZM32.1 -9.4Q32.1 -11.1 31.3 -12Q30.6 -12.8 29.3 -12.8Q27.8 -12.8 26.9 -11.9Q26 -10.9 25.8 -9.4ZM53.7 0H49.4V-9Q49.4 -10.6 48.7 -11.6Q48 -12.5 46.7 -12.5Q45.3 -12.5 44.4 -11.5Q43.5 -10.4 43.5 -8.8V0H39.2V-15.5H43.5V-13.5H43.5Q44.3 -14.6 45.6 -15.2Q47 -15.9 48.4 -15.9Q51 -15.9 52.3 -14.2Q53.7 -12.6 53.7 -9.6ZM64.6 0.4Q60.9 0.4 58.6 -1.8Q56.4 -4 56.4 -7.7Q56.4 -11.4 58.7 -13.6Q61 -15.9 64.8 -15.9Q68.6 -15.9 70.8 -13.6Q73 -11.4 73 -7.9Q73 -4.3 70.7 -1.9Q68.3 0.4 64.6 0.4ZM64.8 -3Q66.7 -3 67.6 -4.3Q68.6 -5.7 68.6 -7.8Q68.6 -10 67.6 -11.2Q66.6 -12.5 64.8 -12.5Q62.9 -12.5 61.8 -11.2Q60.8 -9.8 60.8 -7.7Q60.8 -5.6 61.8 -4.3Q62.8 -3 64.8 -3ZM93.7 0H88.4L84.4 -7.2Q84.3 -7.6 84.2 -7.8Q84.1 -8 83.9 -8.3H83.9Q83.8 -7.9 83.6 -7.7Q83.5 -7.5 83.3 -7.2L79.2 0H74.2L81 -10.9L74.7 -21.7H79.9L83.4 -15.2Q83.6 -14.8 83.8 -14.6Q83.9 -14.3 84.1 -13.9H84.2Q84.4 -14.3 84.5 -14.6Q84.7 -14.9 84.9 -15.3L88.6 -21.7H93.5L87.1 -11Z",93.9],genis:[640,113.9],adres:"https://github.com/VenoXisTaken",dar:[260,92]},{id:"cx",tur:"kart",ad:"Chrome Extension",altyazi:"Sitelere özellik ekler",detay:"Kullandığım sitelere yeni özellik ekleyen Chrome eklentileri yapıyorum. VenoX World de eklenti olarak kuruluyor.",ust:"v",kume:"cx",renk:["#5b9dff","#7b6cff"],yazi:["M11 -1.4Q10.1 -0.6 9.1 -0.2Q8.1 0.2 6.7 0.2Q3.9 0.2 2.3 -1.4Q0.7 -3 0.7 -5.9Q0.7 -8.8 2.4 -10.6Q4.1 -12.5 6.9 -12.5Q8.2 -12.5 9.2 -12.1Q10.1 -11.7 10.9 -10.9L9.7 -9.4Q9.1 -9.9 8.5 -10.2Q7.8 -10.4 7 -10.4Q5.3 -10.4 4.2 -9.2Q3.1 -8.1 3.1 -6.1Q3.1 -4.1 4.1 -3Q5.2 -1.9 6.9 -1.9Q7.7 -1.9 8.4 -2.1Q9.1 -2.4 9.7 -2.9ZM20.7 0H18.4V-5Q18.4 -6.1 18 -6.6Q17.6 -7.2 16.8 -7.2Q16 -7.2 15.5 -6.6Q14.9 -5.9 14.9 -5V0H12.7V-13H14.9V-7.5H15Q15.5 -8.2 16.2 -8.6Q16.9 -9 17.7 -9Q19.2 -9 19.9 -8.1Q20.7 -7.2 20.7 -5.4ZM28.1 -6.8Q27.9 -6.9 27.7 -6.9Q27.5 -6.9 27.3 -6.9Q26.3 -6.9 25.8 -6.2Q25.2 -5.5 25.2 -4.3V0H22.9V-8.8H25.2V-7.1H25.2Q25.6 -8 26.1 -8.5Q26.7 -8.9 27.6 -8.9Q27.8 -8.9 28 -8.9Q28.2 -8.8 28.5 -8.8ZM33.7 0.2Q31.6 0.2 30.4 -1Q29.2 -2.2 29.2 -4.3Q29.2 -6.5 30.5 -7.7Q31.7 -9 33.9 -9Q36 -9 37.2 -7.7Q38.4 -6.5 38.4 -4.5Q38.4 -2.4 37.1 -1.1Q35.9 0.2 33.7 0.2ZM33.8 -1.6Q34.9 -1.6 35.5 -2.3Q36.1 -3.1 36.1 -4.4Q36.1 -5.7 35.5 -6.5Q34.9 -7.2 33.8 -7.2Q32.7 -7.2 32.1 -6.4Q31.5 -5.7 31.5 -4.4Q31.5 -3 32.1 -2.3Q32.7 -1.6 33.8 -1.6ZM53.7 0H51.4V-5Q51.4 -6.1 51 -6.6Q50.6 -7.2 49.8 -7.2Q49.1 -7.2 48.6 -6.5Q48.1 -5.9 48.1 -4.9V0H45.8V-5.1Q45.8 -6.1 45.4 -6.7Q45 -7.2 44.2 -7.2Q43.5 -7.2 43 -6.6Q42.5 -5.9 42.5 -4.9V0H40.2V-8.8H42.5V-7.5H42.6Q43 -8.2 43.7 -8.6Q44.4 -9 45.3 -9Q46.2 -9 46.9 -8.5Q47.5 -8.1 47.8 -7.4Q48.3 -8.2 49.1 -8.6Q49.8 -9 50.8 -9Q52.2 -9 52.9 -8.1Q53.7 -7.2 53.7 -5.4ZM63.5 -3.8H57.6Q57.7 -2.6 58.3 -2.1Q58.9 -1.5 60 -1.5Q60.5 -1.5 61 -1.7Q61.6 -2 62.1 -2.5L63.4 -1.3Q62.6 -0.5 61.7 -0.2Q60.8 0.2 59.7 0.2Q57.7 0.2 56.5 -1Q55.3 -2.1 55.3 -4.3Q55.3 -6.4 56.6 -7.7Q57.8 -9 59.6 -9Q61.4 -9 62.5 -7.9Q63.5 -6.7 63.5 -4.6ZM61.3 -5.3Q61.3 -6.3 60.9 -6.8Q60.4 -7.3 59.6 -7.3Q58.8 -7.3 58.3 -6.8Q57.7 -6.2 57.6 -5.3ZM77.1 0H70.1V-12.3H76.9V-10.3H72.4V-7.2H76.5V-5.2H72.4V-1.9H77.1ZM86.6 -8.8 83.7 -4.4 86.6 0H84L82.6 -2.5Q82.5 -2.6 82.4 -2.8Q82.3 -3 82.2 -3.2H82.2Q82.1 -3.1 82 -2.9Q82 -2.7 81.8 -2.5L80.4 0H77.9L80.8 -4.3L78 -8.8H80.5L81.9 -6.2Q82.1 -6 82.1 -5.8Q82.2 -5.6 82.3 -5.4H82.3Q82.4 -5.6 82.5 -5.8Q82.6 -6 82.7 -6.2L84.2 -8.8ZM93.1 -0.3Q92.7 -0.1 92.2 0.1Q91.7 0.2 91.2 0.2Q89.9 0.2 89.2 -0.5Q88.5 -1.1 88.5 -2.4V-7H87.1V-8.8H88.5V-10.9L90.8 -11.5V-8.8H92.9V-7H90.8V-2.5Q90.8 -2 91 -1.7Q91.2 -1.5 91.6 -1.5Q91.9 -1.5 92.1 -1.6Q92.3 -1.6 92.5 -1.8ZM102.2 -3.8H96.3Q96.4 -2.6 97 -2.1Q97.6 -1.5 98.6 -1.5Q99.2 -1.5 99.7 -1.7Q100.3 -2 100.8 -2.5L102.1 -1.3Q101.3 -0.5 100.4 -0.2Q99.5 0.2 98.4 0.2Q96.4 0.2 95.2 -1Q94 -2.1 94 -4.3Q94 -6.4 95.2 -7.7Q96.5 -9 98.3 -9Q100.1 -9 101.2 -7.9Q102.2 -6.7 102.2 -4.6ZM100 -5.3Q100 -6.3 99.6 -6.8Q99.1 -7.3 98.3 -7.3Q97.5 -7.3 97 -6.8Q96.4 -6.2 96.3 -5.3ZM112 0H109.8V-5Q109.8 -6.1 109.3 -6.6Q108.9 -7.2 108.1 -7.2Q107.3 -7.2 106.8 -6.6Q106.2 -5.9 106.2 -5V0H104V-8.8H106.2V-7.4H106.3Q106.7 -8.2 107.5 -8.6Q108.2 -9 109.1 -9Q110.5 -9 111.3 -8Q112 -7.1 112 -5.4ZM113.5 -0.9 114.6 -2.4Q115.1 -1.9 115.7 -1.7Q116.2 -1.5 116.9 -1.5Q117.6 -1.5 117.9 -1.7Q118.3 -2 118.3 -2.4Q118.3 -2.8 118 -3.1Q117.7 -3.3 116.9 -3.5Q115.2 -3.8 114.5 -4.4Q113.9 -5.1 113.9 -6.2Q113.9 -7.4 114.8 -8.2Q115.7 -9 117.2 -9Q118.1 -9 118.8 -8.7Q119.5 -8.5 120.1 -8L119.1 -6.6Q118.6 -7 118.1 -7.1Q117.7 -7.3 117.2 -7.3Q116.6 -7.3 116.2 -7.1Q115.9 -6.8 115.9 -6.4Q115.9 -6 116.2 -5.8Q116.6 -5.6 117.5 -5.4Q118.9 -5.1 119.6 -4.4Q120.3 -3.8 120.3 -2.7Q120.3 -1.3 119.4 -0.6Q118.4 0.2 116.8 0.2Q115.9 0.2 115 -0.1Q114.2 -0.4 113.5 -0.9ZM123.2 -10.2Q122.6 -10.2 122.2 -10.6Q121.8 -11 121.8 -11.5Q121.8 -12.1 122.2 -12.5Q122.6 -12.9 123.2 -12.9Q123.8 -12.9 124.2 -12.5Q124.6 -12.1 124.6 -11.5Q124.6 -11 124.2 -10.6Q123.8 -10.2 123.2 -10.2ZM124.3 0H122V-8.8H124.3ZM130.7 0.2Q128.6 0.2 127.4 -1Q126.2 -2.2 126.2 -4.3Q126.2 -6.5 127.4 -7.7Q128.7 -9 130.9 -9Q133 -9 134.2 -7.7Q135.4 -6.5 135.4 -4.5Q135.4 -2.4 134.1 -1.1Q132.8 0.2 130.7 0.2ZM130.8 -1.6Q131.9 -1.6 132.5 -2.3Q133.1 -3.1 133.1 -4.4Q133.1 -5.7 132.5 -6.5Q131.9 -7.2 130.8 -7.2Q129.7 -7.2 129.1 -6.4Q128.5 -5.7 128.5 -4.4Q128.5 -3 129.1 -2.3Q129.7 -1.6 130.8 -1.6ZM145.3 0H143V-5Q143 -6.1 142.6 -6.6Q142.2 -7.2 141.4 -7.2Q140.6 -7.2 140 -6.6Q139.5 -5.9 139.5 -5V0H137.2V-8.8H139.5V-7.4H139.5Q140 -8.2 140.7 -8.6Q141.4 -9 142.3 -9Q143.8 -9 144.5 -8Q145.3 -7.1 145.3 -5.4Z",146.3],alt:["M0.5 -0.9 1.1 -1.7Q1.6 -1.3 2.2 -1.1Q2.8 -0.9 3.6 -0.9Q4.4 -0.9 5 -1.3Q5.5 -1.7 5.5 -2.5Q5.5 -3.2 5.1 -3.6Q4.6 -4 3.5 -4.4Q2.2 -4.8 1.5 -5.4Q0.9 -6 0.9 -7.1Q0.9 -8.2 1.7 -9Q2.6 -9.7 3.9 -9.7Q4.6 -9.7 5.2 -9.5Q5.9 -9.3 6.5 -8.9L6 -8.1Q5.5 -8.4 5 -8.5Q4.4 -8.6 3.8 -8.6Q3 -8.6 2.5 -8.3Q2 -7.9 2 -7.2Q2 -6.5 2.5 -6.2Q2.9 -5.8 4 -5.4Q5.4 -5 6.1 -4.3Q6.7 -3.7 6.7 -2.6Q6.7 -1.4 5.8 -0.6Q5 0.2 3.5 0.2Q2.6 0.2 1.9 -0.1Q1.1 -0.3 0.5 -0.9ZM9 -8.4Q8.6 -8.4 8.4 -8.6Q8.2 -8.8 8.2 -9.2Q8.2 -9.5 8.4 -9.7Q8.6 -10 9 -10Q9.3 -10 9.5 -9.7Q9.8 -9.5 9.8 -9.2Q9.8 -8.8 9.5 -8.6Q9.3 -8.4 9 -8.4ZM9.5 0H8.4V-6.8H9.5ZM15 -0.1Q14.7 0 14.4 0.1Q14.2 0.1 13.8 0.1Q13 0.1 12.5 -0.3Q12 -0.8 12 -1.7V-5.8H10.9V-6.8H12V-8.5L13.2 -8.8V-6.8H14.9V-5.8H13.2V-1.8Q13.2 -1.3 13.4 -1Q13.6 -0.8 14 -0.8Q14.2 -0.8 14.4 -0.8Q14.6 -0.9 14.7 -1ZM21.9 -3.1H17.1Q17.1 -2 17.7 -1.4Q18.2 -0.8 19.2 -0.8Q19.7 -0.8 20.2 -1Q20.6 -1.1 21.1 -1.4L21.7 -0.7Q21.1 -0.3 20.5 -0.1Q19.9 0.2 19.2 0.2Q17.6 0.2 16.8 -0.8Q15.9 -1.7 15.9 -3.3Q15.9 -4.9 16.8 -6Q17.6 -7 19 -7Q20.4 -7 21.1 -6.1Q21.9 -5.2 21.9 -3.7ZM20.7 -4.1Q20.7 -5 20.3 -5.5Q19.8 -6 19 -6Q18.2 -6 17.7 -5.5Q17.2 -4.9 17.1 -4.1ZM23.5 0V-10.1H24.6V0ZM32.3 -3.1H27.5Q27.5 -2 28.1 -1.4Q28.7 -0.8 29.7 -0.8Q30.1 -0.8 30.6 -1Q31.1 -1.1 31.5 -1.4L32.1 -0.7Q31.5 -0.3 30.9 -0.1Q30.3 0.2 29.6 0.2Q28.1 0.2 27.2 -0.8Q26.3 -1.7 26.3 -3.3Q26.3 -4.9 27.2 -6Q28.1 -7 29.5 -7Q30.8 -7 31.5 -6.1Q32.3 -5.2 32.3 -3.7ZM31.1 -4.1Q31.1 -5 30.7 -5.5Q30.2 -6 29.4 -6Q28.7 -6 28.1 -5.5Q27.6 -4.9 27.5 -4.1ZM37.3 -5.8Q37.2 -5.9 37.1 -5.9Q37 -5.9 36.8 -5.9Q36 -5.9 35.5 -5.2Q35 -4.5 35 -3.5V0H33.9V-6.8H35V-5.5H35.1Q35.3 -6.2 35.8 -6.5Q36.2 -6.9 36.9 -6.9Q37.1 -6.9 37.2 -6.9Q37.4 -6.9 37.5 -6.8ZM44.2 -3.1H39.4Q39.4 -2 40 -1.4Q40.6 -0.8 41.6 -0.8Q42 -0.8 42.5 -1Q43 -1.1 43.4 -1.4L44 -0.7Q43.4 -0.3 42.8 -0.1Q42.2 0.2 41.5 0.2Q40 0.2 39.1 -0.8Q38.2 -1.7 38.2 -3.3Q38.2 -4.9 39.1 -6Q40 -7 41.4 -7Q42.7 -7 43.4 -6.1Q44.2 -5.2 44.2 -3.7ZM43 -4.1Q43 -5 42.6 -5.5Q42.1 -6 41.3 -6Q40.6 -6 40 -5.5Q39.5 -4.9 39.4 -4.1ZM52.3 0.2Q50.8 0.2 49.9 -0.8Q49 -1.7 49 -3.3Q49 -5 49.9 -6Q50.9 -7 52.5 -7Q54 -7 54.9 -6Q55.7 -5.1 55.7 -3.4Q55.7 -1.8 54.8 -0.8Q53.9 0.2 52.3 0.2ZM52.4 -0.8Q53.4 -0.8 54 -1.5Q54.6 -2.2 54.6 -3.4Q54.6 -4.6 54 -5.3Q53.4 -6 52.4 -6Q51.4 -6 50.8 -5.3Q50.2 -4.6 50.2 -3.4Q50.2 -2.2 50.8 -1.5Q51.4 -0.8 52.4 -0.8ZM53.6 -8.1Q53.3 -8.1 53.1 -8.3Q52.9 -8.5 52.9 -8.7Q52.9 -9 53.1 -9.2Q53.3 -9.4 53.6 -9.4Q53.9 -9.4 54.1 -9.2Q54.3 -9 54.3 -8.7Q54.3 -8.5 54.1 -8.3Q53.9 -8.1 53.6 -8.1ZM51 -8.1Q50.7 -8.1 50.5 -8.3Q50.3 -8.5 50.3 -8.7Q50.3 -9 50.5 -9.2Q50.7 -9.4 51 -9.4Q51.3 -9.4 51.5 -9.2Q51.7 -9 51.7 -8.7Q51.7 -8.5 51.5 -8.3Q51.3 -8.1 51 -8.1ZM62.2 -6.4 58.2 -1H62.1V0H56.6V-0.4L60.5 -5.8H56.9V-6.8H62.2ZM69 -3.1H64.2Q64.3 -2 64.8 -1.4Q65.4 -0.8 66.4 -0.8Q66.9 -0.8 67.4 -1Q67.8 -1.1 68.3 -1.4L68.8 -0.7Q68.3 -0.3 67.7 -0.1Q67.1 0.2 66.3 0.2Q64.8 0.2 63.9 -0.8Q63.1 -1.7 63.1 -3.3Q63.1 -4.9 63.9 -6Q64.8 -7 66.2 -7Q67.6 -7 68.3 -6.1Q69 -5.2 69 -3.7ZM67.9 -4.1Q67.9 -5 67.4 -5.5Q67 -6 66.2 -6Q65.4 -6 64.9 -5.5Q64.4 -4.9 64.3 -4.1ZM70.7 0V-10.1H71.8V0ZM74 0V-10.1H75.1V0ZM77.8 -8.4Q77.5 -8.4 77.3 -8.6Q77 -8.8 77 -9.2Q77 -9.5 77.3 -9.7Q77.5 -10 77.8 -10Q78.2 -10 78.4 -9.7Q78.6 -9.5 78.6 -9.2Q78.6 -8.8 78.4 -8.6Q78.2 -8.4 77.8 -8.4ZM78.4 0H77.3V-6.8H78.4ZM86.2 0H84.7L81.7 -3.3H81.7V0H80.6V-10.1H81.7V-3.7H81.7L84.5 -6.8H86L82.9 -3.5ZM96.5 -3.1H91.7Q91.7 -2 92.3 -1.4Q92.9 -0.8 93.9 -0.8Q94.4 -0.8 94.8 -1Q95.3 -1.1 95.7 -1.4L96.3 -0.7Q95.8 -0.3 95.2 -0.1Q94.5 0.2 93.8 0.2Q92.3 0.2 91.4 -0.8Q90.5 -1.7 90.5 -3.3Q90.5 -4.9 91.4 -6Q92.3 -7 93.7 -7Q95 -7 95.8 -6.1Q96.5 -5.2 96.5 -3.7ZM95.4 -4.1Q95.4 -5 94.9 -5.5Q94.5 -6 93.7 -6Q92.9 -6 92.4 -5.5Q91.8 -4.9 91.7 -4.1ZM103.8 0H102.2L99.3 -3.3H99.3V0H98.1V-10.1H99.3V-3.7H99.3L102.1 -6.8H103.6L100.5 -3.5ZM104.9 0V-10.1H106.1V0ZM113.7 -3.1H108.9Q108.9 -2 109.5 -1.4Q110.1 -0.8 111.1 -0.8Q111.6 -0.8 112 -1Q112.5 -1.1 112.9 -1.4L113.5 -0.7Q113 -0.3 112.4 -0.1Q111.8 0.2 111 0.2Q109.5 0.2 108.6 -0.8Q107.8 -1.7 107.8 -3.3Q107.7 -4.9 108.6 -6Q109.5 -7 110.9 -7Q112.2 -7 113 -6.1Q113.7 -5.2 113.7 -3.7ZM112.6 -4.1Q112.6 -5 112.1 -5.5Q111.7 -6 110.9 -6Q110.1 -6 109.6 -5.5Q109 -4.9 108.9 -4.1ZM118.7 -5.8Q118.6 -5.9 118.5 -5.9Q118.4 -5.9 118.2 -5.9Q117.4 -5.9 116.9 -5.2Q116.5 -4.5 116.5 -3.5V0H115.3V-6.8H116.5V-5.5H116.5Q116.7 -6.2 117.2 -6.5Q117.7 -6.9 118.3 -6.9Q118.5 -6.9 118.7 -6.9Q118.8 -6.9 119 -6.8Z",119],rozet:null,w:218,simge:{d:"M12 0C8.21 0 4.831 1.757 2.632 4.501l3.953 6.848A5.454 5.454 0 0 1 12 6.545h10.691A12 12 0 0 0 12 0zM1.931 5.47A11.943 11.943 0 0 0 0 12c0 6.012 4.42 10.991 10.189 11.864l3.953-6.847a5.45 5.45 0 0 1-6.865-2.29zm13.342 2.166a5.446 5.446 0 0 1 1.45 7.09l.002.001h-.002l-5.344 9.257c.206.01.413.016.621.016 6.627 0 12-5.373 12-12 0-1.54-.29-3.011-.818-4.364zM12 16.364a4.364 4.364 0 1 1 0-8.728 4.364 4.364 0 0 1 0 8.728Z",dolu:1},genis:[270,117.5],adres:null,dar:[134,218]},{id:"tm",tur:"kart",ad:"Tampermonkey",altyazi:"Siteleri değiştiren scriptler",detay:"Sitelerin görünüşünü ve işleyişini değiştiren Tampermonkey scriptleri yazıyorum.",ust:"v",kume:"tm",renk:["#2fd6b0","#7be05a"],yazi:["M9.5 -10.3H6V0H3.7V-10.3H0.3V-12.3H9.5ZM18 0H15.8V-1.2H15.7Q15.3 -0.5 14.6 -0.1Q14 0.2 13.1 0.2Q12 0.2 11.2 -0.5Q10.4 -1.2 10.4 -2.4Q10.4 -3.6 11.2 -4.3Q12 -5.1 13.5 -5.3L15.8 -5.6V-5.8Q15.8 -6.6 15.4 -7Q14.9 -7.3 14.2 -7.3Q13.6 -7.3 13 -7.1Q12.4 -6.8 11.9 -6.3L10.7 -7.5Q11.4 -8.2 12.3 -8.6Q13.2 -9 14.4 -9Q16.2 -9 17.1 -8.1Q18 -7.2 18 -5.4ZM15.8 -3.6V-4.1L14 -3.9Q13.2 -3.8 12.9 -3.5Q12.5 -3.2 12.5 -2.6Q12.5 -2.1 12.9 -1.8Q13.2 -1.4 13.8 -1.4Q14.7 -1.4 15.2 -2Q15.8 -2.6 15.8 -3.6ZM33.6 0H31.4V-5Q31.4 -6.1 31 -6.6Q30.6 -7.2 29.8 -7.2Q29 -7.2 28.5 -6.5Q28.1 -5.9 28.1 -4.9V0H25.8V-5.1Q25.8 -6.1 25.4 -6.7Q25 -7.2 24.2 -7.2Q23.4 -7.2 23 -6.6Q22.5 -5.9 22.5 -4.9V0H20.2V-8.8H22.5V-7.5H22.5Q23 -8.2 23.7 -8.6Q24.4 -9 25.3 -9Q26.2 -9 26.9 -8.5Q27.5 -8.1 27.8 -7.4Q28.3 -8.2 29.1 -8.6Q29.8 -9 30.8 -9Q32.2 -9 32.9 -8.1Q33.6 -7.2 33.6 -5.4ZM38.2 -1H38.1V4H35.9V-8.8H38.1V-7.4H38.2Q38.7 -8.2 39.4 -8.6Q40.1 -9 41.1 -9Q42.8 -9 43.7 -7.8Q44.7 -6.6 44.7 -4.6Q44.7 -2.4 43.6 -1.1Q42.5 0.2 40.7 0.2Q39.9 0.2 39.2 -0.1Q38.6 -0.4 38.2 -1ZM38.1 -4.7V-3.8Q38.1 -2.8 38.7 -2.2Q39.2 -1.6 40.1 -1.6Q41.2 -1.6 41.8 -2.4Q42.3 -3.2 42.3 -4.6Q42.3 -5.9 41.8 -6.5Q41.3 -7.2 40.3 -7.2Q39.3 -7.2 38.7 -6.5Q38.1 -5.8 38.1 -4.7ZM54.1 -3.8H48.2Q48.3 -2.6 48.9 -2.1Q49.5 -1.5 50.6 -1.5Q51.1 -1.5 51.7 -1.7Q52.3 -2 52.8 -2.5L54 -1.3Q53.3 -0.5 52.4 -0.2Q51.5 0.2 50.4 0.2Q48.3 0.2 47.1 -1Q46 -2.1 46 -4.3Q46 -6.4 47.2 -7.7Q48.4 -9 50.2 -9Q52 -9 53.1 -7.9Q54.1 -6.7 54.1 -4.6ZM52 -5.3Q52 -6.3 51.5 -6.8Q51.1 -7.3 50.2 -7.3Q49.4 -7.3 48.9 -6.8Q48.4 -6.2 48.2 -5.3ZM61.1 -6.8Q60.9 -6.9 60.7 -6.9Q60.5 -6.9 60.2 -6.9Q59.3 -6.9 58.7 -6.2Q58.2 -5.5 58.2 -4.3V0H55.9V-8.8H58.2V-7.1H58.2Q58.5 -8 59.1 -8.5Q59.7 -8.9 60.5 -8.9Q60.8 -8.9 61 -8.9Q61.2 -8.8 61.4 -8.8ZM76.1 0H73.8V-5Q73.8 -6.1 73.4 -6.6Q73.1 -7.2 72.2 -7.2Q71.5 -7.2 71 -6.5Q70.5 -5.9 70.5 -4.9V0H68.3V-5.1Q68.3 -6.1 67.9 -6.7Q67.5 -7.2 66.7 -7.2Q65.9 -7.2 65.4 -6.6Q65 -5.9 65 -4.9V0H62.7V-8.8H65V-7.5H65Q65.4 -8.2 66.2 -8.6Q66.9 -9 67.8 -9Q68.7 -9 69.3 -8.5Q70 -8.1 70.3 -7.4Q70.8 -8.2 71.5 -8.6Q72.3 -9 73.2 -9Q74.6 -9 75.4 -8.1Q76.1 -7.2 76.1 -5.4ZM82.4 0.2Q80.3 0.2 79 -1Q77.8 -2.2 77.8 -4.3Q77.8 -6.5 79.1 -7.7Q80.3 -9 82.5 -9Q84.6 -9 85.8 -7.7Q87 -6.5 87 -4.5Q87 -2.4 85.7 -1.1Q84.5 0.2 82.4 0.2ZM82.4 -1.6Q83.5 -1.6 84.1 -2.3Q84.7 -3.1 84.7 -4.4Q84.7 -5.7 84.1 -6.5Q83.5 -7.2 82.4 -7.2Q81.3 -7.2 80.7 -6.4Q80.1 -5.7 80.1 -4.4Q80.1 -3 80.7 -2.3Q81.3 -1.6 82.4 -1.6ZM96.9 0H94.6V-5Q94.6 -6.1 94.2 -6.6Q93.8 -7.2 93 -7.2Q92.2 -7.2 91.7 -6.6Q91.1 -5.9 91.1 -5V0H88.9V-8.8H91.1V-7.4H91.2Q91.6 -8.2 92.4 -8.6Q93.1 -9 94 -9Q95.4 -9 96.2 -8Q96.9 -7.1 96.9 -5.4ZM107.4 0H104.6L101.5 -4.3H101.4V0H99.1V-13H101.4V-4.8H101.5L104.4 -8.8H107.2L103.7 -4.6ZM116.2 -3.8H110.3Q110.4 -2.6 111 -2.1Q111.6 -1.5 112.7 -1.5Q113.2 -1.5 113.8 -1.7Q114.3 -2 114.9 -2.5L116.1 -1.3Q115.4 -0.5 114.5 -0.2Q113.6 0.2 112.4 0.2Q110.4 0.2 109.2 -1Q108.1 -2.1 108.1 -4.3Q108.1 -6.4 109.3 -7.7Q110.5 -9 112.3 -9Q114.1 -9 115.2 -7.9Q116.2 -6.7 116.2 -4.6ZM114.1 -5.3Q114.1 -6.3 113.6 -6.8Q113.2 -7.3 112.3 -7.3Q111.5 -7.3 111 -6.8Q110.4 -6.2 110.3 -5.3ZM126 -8.8 122 1.6Q121.6 2.8 120.7 3.5Q119.9 4.1 118.7 4.1Q118.3 4.1 117.9 4Q117.5 4 117.1 3.8L117.8 2.2Q118 2.3 118.2 2.3Q118.3 2.3 118.5 2.3Q119 2.3 119.3 2.1Q119.6 1.9 119.8 1.5L120.4 0.1L116.9 -8.8H119.4L121.3 -3.1Q121.4 -2.8 121.4 -2.6Q121.5 -2.3 121.5 -2H121.6Q121.6 -2.3 121.7 -2.5Q121.7 -2.7 121.8 -3L123.7 -8.8Z",126.1],alt:["M0.5 -0.9 1.1 -1.7Q1.6 -1.3 2.2 -1.1Q2.8 -0.9 3.6 -0.9Q4.4 -0.9 5 -1.3Q5.5 -1.7 5.5 -2.5Q5.5 -3.2 5.1 -3.6Q4.6 -4 3.5 -4.4Q2.2 -4.8 1.5 -5.4Q0.9 -6 0.9 -7.1Q0.9 -8.2 1.7 -9Q2.6 -9.7 3.9 -9.7Q4.6 -9.7 5.2 -9.5Q5.9 -9.3 6.5 -8.9L6 -8.1Q5.5 -8.4 5 -8.5Q4.4 -8.6 3.8 -8.6Q3 -8.6 2.5 -8.3Q2 -7.9 2 -7.2Q2 -6.5 2.5 -6.2Q2.9 -5.8 4 -5.4Q5.4 -5 6.1 -4.3Q6.7 -3.7 6.7 -2.6Q6.7 -1.4 5.8 -0.6Q5 0.2 3.5 0.2Q2.6 0.2 1.9 -0.1Q1.1 -0.3 0.5 -0.9ZM9 -8.4Q8.6 -8.4 8.4 -8.6Q8.2 -8.8 8.2 -9.2Q8.2 -9.5 8.4 -9.7Q8.6 -10 9 -10Q9.3 -10 9.5 -9.7Q9.8 -9.5 9.8 -9.2Q9.8 -8.8 9.5 -8.6Q9.3 -8.4 9 -8.4ZM9.5 0H8.4V-6.8H9.5ZM15 -0.1Q14.7 0 14.4 0.1Q14.2 0.1 13.8 0.1Q13 0.1 12.5 -0.3Q12 -0.8 12 -1.7V-5.8H10.9V-6.8H12V-8.5L13.2 -8.8V-6.8H14.9V-5.8H13.2V-1.8Q13.2 -1.3 13.4 -1Q13.6 -0.8 14 -0.8Q14.2 -0.8 14.4 -0.8Q14.6 -0.9 14.7 -1ZM21.9 -3.1H17.1Q17.1 -2 17.7 -1.4Q18.2 -0.8 19.2 -0.8Q19.7 -0.8 20.2 -1Q20.6 -1.1 21.1 -1.4L21.7 -0.7Q21.1 -0.3 20.5 -0.1Q19.9 0.2 19.2 0.2Q17.6 0.2 16.8 -0.8Q15.9 -1.7 15.9 -3.3Q15.9 -4.9 16.8 -6Q17.6 -7 19 -7Q20.4 -7 21.1 -6.1Q21.9 -5.2 21.9 -3.7ZM20.7 -4.1Q20.7 -5 20.3 -5.5Q19.8 -6 19 -6Q18.2 -6 17.7 -5.5Q17.2 -4.9 17.1 -4.1ZM23.5 0V-10.1H24.6V0ZM32.3 -3.1H27.5Q27.5 -2 28.1 -1.4Q28.7 -0.8 29.7 -0.8Q30.1 -0.8 30.6 -1Q31.1 -1.1 31.5 -1.4L32.1 -0.7Q31.5 -0.3 30.9 -0.1Q30.3 0.2 29.6 0.2Q28.1 0.2 27.2 -0.8Q26.3 -1.7 26.3 -3.3Q26.3 -4.9 27.2 -6Q28.1 -7 29.5 -7Q30.8 -7 31.5 -6.1Q32.3 -5.2 32.3 -3.7ZM31.1 -4.1Q31.1 -5 30.7 -5.5Q30.2 -6 29.4 -6Q28.7 -6 28.1 -5.5Q27.6 -4.9 27.5 -4.1ZM37.3 -5.8Q37.2 -5.9 37.1 -5.9Q37 -5.9 36.8 -5.9Q36 -5.9 35.5 -5.2Q35 -4.5 35 -3.5V0H33.9V-6.8H35V-5.5H35.1Q35.3 -6.2 35.8 -6.5Q36.2 -6.9 36.9 -6.9Q37.1 -6.9 37.2 -6.9Q37.4 -6.9 37.5 -6.8ZM39.3 -8.4Q38.9 -8.4 38.7 -8.6Q38.5 -8.8 38.5 -9.2Q38.5 -9.5 38.7 -9.7Q38.9 -10 39.3 -10Q39.6 -10 39.8 -9.7Q40.1 -9.5 40.1 -9.2Q40.1 -8.8 39.8 -8.6Q39.6 -8.4 39.3 -8.4ZM39.8 0H38.7V-6.8H39.8ZM50.3 -1.1Q50 -0.5 49.4 -0.2Q48.8 0.2 48 0.2Q46.7 0.2 45.9 -0.8Q45.2 -1.7 45.2 -3.2Q45.2 -4.9 46 -5.9Q46.9 -7 48.3 -7Q49 -7 49.5 -6.7Q50 -6.4 50.3 -5.9H50.4V-10.1H51.5V0H50.4V-1.1ZM46.3 -3.3Q46.3 -2.1 46.9 -1.5Q47.4 -0.8 48.3 -0.8Q49.2 -0.8 49.8 -1.4Q50.4 -2.1 50.4 -3.1V-4.1Q50.4 -4.9 49.8 -5.4Q49.3 -6 48.4 -6Q47.5 -6 46.9 -5.3Q46.3 -4.6 46.3 -3.3ZM59.2 -3.1H54.4Q54.4 -2 55 -1.4Q55.5 -0.8 56.5 -0.8Q57 -0.8 57.5 -1Q57.9 -1.1 58.4 -1.4L59 -0.7Q58.4 -0.3 57.8 -0.1Q57.2 0.2 56.5 0.2Q54.9 0.2 54.1 -0.8Q53.2 -1.7 53.2 -3.3Q53.2 -4.9 54.1 -6Q54.9 -7 56.3 -7Q57.7 -7 58.4 -6.1Q59.2 -5.2 59.2 -3.7ZM58 -4.1Q58 -5 57.6 -5.5Q57.1 -6 56.3 -6Q55.5 -6 55 -5.5Q54.5 -4.9 54.4 -4.1ZM66.6 -0.4Q66.6 1.4 65.7 2.3Q64.8 3.2 63.2 3.2Q62.5 3.2 61.9 3Q61.2 2.9 60.6 2.5L61.1 1.7Q61.6 2 62.1 2.1Q62.6 2.2 63.2 2.2Q64.3 2.2 64.9 1.6Q65.5 1 65.5 -0.2V-1.1H65.5Q65.1 -0.5 64.5 -0.2Q63.9 0.2 63.2 0.2Q61.9 0.2 61.1 -0.7Q60.3 -1.7 60.3 -3.2Q60.3 -4.9 61.2 -5.9Q62 -7 63.4 -7Q64.1 -7 64.6 -6.7Q65.1 -6.4 65.5 -5.9H65.5V-6.8H66.6ZM65.5 -3.1V-4.1Q65.5 -4.9 65 -5.4Q64.4 -6 63.6 -6Q62.6 -6 62 -5.3Q61.5 -4.6 61.5 -3.3Q61.5 -2.1 62 -1.4Q62.5 -0.8 63.4 -0.8Q64.4 -0.8 64.9 -1.4Q65.5 -2.1 65.5 -3.1ZM65.4 -9.8Q65.4 -9 64.8 -8.5Q64.3 -8.1 63.5 -8.1Q62.8 -8.1 62.3 -8.5Q61.8 -9 61.7 -9.8H62.4Q62.5 -9.3 62.8 -9Q63 -8.7 63.6 -8.7Q64 -8.7 64.3 -9Q64.7 -9.3 64.7 -9.8ZM69.4 -8.4Q69 -8.4 68.8 -8.6Q68.6 -8.8 68.6 -9.2Q68.6 -9.5 68.8 -9.7Q69 -10 69.4 -10Q69.7 -10 70 -9.7Q70.2 -9.5 70.2 -9.2Q70.2 -8.8 70 -8.6Q69.7 -8.4 69.4 -8.4ZM69.9 0H68.8V-6.8H69.9ZM71.5 -0.6 72.1 -1.4Q72.5 -1.1 72.9 -0.9Q73.3 -0.8 73.8 -0.8Q74.5 -0.8 74.9 -1Q75.2 -1.3 75.2 -1.8Q75.2 -2.2 74.9 -2.5Q74.6 -2.8 73.9 -2.9Q72.6 -3.3 72.2 -3.8Q71.7 -4.3 71.7 -5Q71.7 -5.8 72.3 -6.4Q73 -7 74.1 -7Q74.7 -7 75.2 -6.8Q75.7 -6.6 76.2 -6.3L75.6 -5.5Q75.2 -5.8 74.8 -5.9Q74.5 -6 74.1 -6Q73.4 -6 73.1 -5.8Q72.7 -5.5 72.7 -5.1Q72.7 -4.6 73.1 -4.4Q73.4 -4.2 74.2 -4Q75.3 -3.7 75.8 -3.2Q76.3 -2.7 76.3 -1.9Q76.3 -0.9 75.6 -0.4Q74.9 0.2 73.8 0.2Q73.1 0.2 72.5 -0Q72 -0.2 71.5 -0.6ZM74.2 0V0.7Q74.8 0.7 75.2 1Q75.5 1.2 75.5 1.7Q75.5 2.3 75.1 2.6Q74.6 2.9 73.8 2.9Q73.6 2.9 73.5 2.9Q73.3 2.9 73.2 2.8L73.2 2.3Q73.4 2.3 73.5 2.3Q73.6 2.3 73.7 2.3Q74.2 2.3 74.4 2.1Q74.6 2 74.6 1.7Q74.6 1.4 74.4 1.3Q74.2 1.2 73.8 1.2Q73.7 1.2 73.7 1.2Q73.6 1.2 73.5 1.2V0ZM81.3 -0.1Q81 0 80.7 0.1Q80.4 0.1 80 0.1Q79.2 0.1 78.8 -0.3Q78.3 -0.8 78.3 -1.7V-5.8H77.1V-6.8H78.3V-8.5L79.4 -8.8V-6.8H81.1V-5.8H79.4V-1.8Q79.4 -1.3 79.6 -1Q79.8 -0.8 80.2 -0.8Q80.4 -0.8 80.6 -0.8Q80.8 -0.9 80.9 -1ZM83.2 -8.4Q82.8 -8.4 82.6 -8.6Q82.4 -8.8 82.4 -9.2Q82.4 -9.5 82.6 -9.7Q82.8 -10 83.2 -10Q83.5 -10 83.8 -9.7Q84 -9.5 84 -9.2Q84 -8.8 83.8 -8.6Q83.5 -8.4 83.2 -8.4ZM83.7 0H82.6V-6.8H83.7ZM89.3 -5.8Q89.2 -5.9 89.1 -5.9Q89 -5.9 88.8 -5.9Q88 -5.9 87.5 -5.2Q87 -4.5 87 -3.5V0H85.9V-6.8H87V-5.5H87.1Q87.3 -6.2 87.8 -6.5Q88.3 -6.9 88.9 -6.9Q89.1 -6.9 89.2 -6.9Q89.4 -6.9 89.5 -6.8ZM96.2 -3.1H91.4Q91.4 -2 92 -1.4Q92.6 -0.8 93.6 -0.8Q94.1 -0.8 94.5 -1Q95 -1.1 95.4 -1.4L96 -0.7Q95.4 -0.3 94.8 -0.1Q94.2 0.2 93.5 0.2Q92 0.2 91.1 -0.8Q90.2 -1.7 90.2 -3.3Q90.2 -4.9 91.1 -6Q92 -7 93.4 -7Q94.7 -7 95.5 -6.1Q96.2 -5.2 96.2 -3.7ZM95 -4.1Q95 -5 94.6 -5.5Q94.1 -6 93.4 -6Q92.6 -6 92.1 -5.5Q91.5 -4.9 91.4 -4.1ZM103.5 0H102.4V-3.9Q102.4 -5 102 -5.5Q101.6 -6 100.8 -6Q100 -6 99.5 -5.4Q98.9 -4.8 98.9 -3.9V0H97.8V-6.8H98.9V-5.7H99Q99.4 -6.3 99.9 -6.6Q100.5 -7 101.2 -7Q102.3 -7 102.9 -6.2Q103.5 -5.5 103.5 -4.2ZM108.6 -0.6 109.1 -1.4Q109.6 -1.1 110 -0.9Q110.4 -0.8 110.9 -0.8Q111.6 -0.8 111.9 -1Q112.3 -1.3 112.3 -1.8Q112.3 -2.2 112 -2.5Q111.7 -2.8 111 -2.9Q109.7 -3.3 109.2 -3.8Q108.8 -4.3 108.8 -5Q108.8 -5.8 109.4 -6.4Q110 -7 111.2 -7Q111.7 -7 112.2 -6.8Q112.7 -6.6 113.2 -6.3L112.7 -5.5Q112.2 -5.8 111.9 -5.9Q111.5 -6 111.1 -6Q110.5 -6 110.2 -5.8Q109.8 -5.5 109.8 -5.1Q109.8 -4.6 110.2 -4.4Q110.5 -4.2 111.3 -4Q112.3 -3.7 112.9 -3.2Q113.4 -2.7 113.4 -1.9Q113.4 -0.9 112.7 -0.4Q112 0.2 110.9 0.2Q110.2 0.2 109.6 -0Q109 -0.2 108.6 -0.6ZM119.9 -0.5Q119.4 -0.2 118.9 0Q118.4 0.2 117.9 0.2Q116.4 0.2 115.5 -0.7Q114.5 -1.6 114.5 -3.3Q114.5 -4.9 115.5 -5.9Q116.4 -7 118 -7Q118.6 -7 119.1 -6.8Q119.6 -6.7 120.1 -6.3L119.5 -5.5Q119.2 -5.8 118.8 -5.9Q118.4 -6 118 -6Q116.9 -6 116.3 -5.3Q115.7 -4.5 115.7 -3.4Q115.7 -2.1 116.3 -1.5Q116.9 -0.8 117.9 -0.8Q118.3 -0.8 118.6 -0.9Q119 -1 119.4 -1.3ZM124.8 -5.8Q124.7 -5.9 124.6 -5.9Q124.4 -5.9 124.3 -5.9Q123.5 -5.9 123 -5.2Q122.5 -4.5 122.5 -3.5V0H121.4V-6.8H122.5V-5.5H122.6Q122.8 -6.2 123.3 -6.5Q123.7 -6.9 124.4 -6.9Q124.6 -6.9 124.7 -6.9Q124.9 -6.9 125 -6.8ZM126.8 -8.4Q126.4 -8.4 126.2 -8.6Q126 -8.8 126 -9.2Q126 -9.5 126.2 -9.7Q126.4 -10 126.8 -10Q127.1 -10 127.3 -9.7Q127.6 -9.5 127.6 -9.2Q127.6 -8.8 127.3 -8.6Q127.1 -8.4 126.8 -8.4ZM127.3 0H126.2V-6.8H127.3ZM130.6 -1H130.6V3.1H129.5V-6.8H130.6V-5.6H130.6Q131 -6.3 131.6 -6.6Q132.2 -7 133 -7Q134.3 -7 135 -6Q135.8 -5.1 135.8 -3.6Q135.8 -1.9 135 -0.9Q134.1 0.2 132.7 0.2Q132 0.2 131.5 -0.1Q131 -0.4 130.6 -1ZM130.6 -3.7V-2.8Q130.6 -2 131.2 -1.4Q131.7 -0.8 132.5 -0.8Q133.5 -0.8 134.1 -1.5Q134.6 -2.3 134.6 -3.6Q134.6 -4.7 134.1 -5.4Q133.6 -6 132.7 -6Q131.8 -6 131.2 -5.4Q130.6 -4.7 130.6 -3.7ZM140.8 -0.1Q140.5 0 140.2 0.1Q140 0.1 139.6 0.1Q138.8 0.1 138.3 -0.3Q137.8 -0.8 137.8 -1.7V-5.8H136.7V-6.8H137.8V-8.5L139 -8.8V-6.8H140.7V-5.8H139V-1.8Q139 -1.3 139.2 -1Q139.4 -0.8 139.8 -0.8Q140 -0.8 140.2 -0.8Q140.4 -0.9 140.5 -1ZM142.2 0V-10.1H143.3V0ZM151 -3.1H146.2Q146.2 -2 146.8 -1.4Q147.3 -0.8 148.4 -0.8Q148.8 -0.8 149.3 -1Q149.8 -1.1 150.2 -1.4L150.8 -0.7Q150.2 -0.3 149.6 -0.1Q149 0.2 148.3 0.2Q146.7 0.2 145.9 -0.8Q145 -1.7 145 -3.3Q145 -4.9 145.9 -6Q146.8 -7 148.1 -7Q149.5 -7 150.2 -6.1Q151 -5.2 151 -3.7ZM149.8 -4.1Q149.8 -5 149.4 -5.5Q148.9 -6 148.1 -6Q147.4 -6 146.8 -5.5Q146.3 -4.9 146.2 -4.1ZM156 -5.8Q155.9 -5.9 155.8 -5.9Q155.6 -5.9 155.5 -5.9Q154.7 -5.9 154.2 -5.2Q153.7 -4.5 153.7 -3.5V0H152.6V-6.8H153.7V-5.5H153.7Q154 -6.2 154.5 -6.5Q154.9 -6.9 155.6 -6.9Q155.8 -6.9 155.9 -6.9Q156.1 -6.9 156.2 -6.8Z",156.3],rozet:null,w:228,simge:{d:"M5.955.002C3-.071.275 2.386.043 5.335c-.069 3.32-.011 6.646-.03 9.969.06 1.87-.276 3.873.715 5.573 1.083 2.076 3.456 3.288 5.77 3.105 4.003-.011 8.008.022 12.011-.017 2.953-.156 5.478-2.815 5.482-5.772-.007-4.235.023-8.473-.015-12.708C23.82 2.533 21.16.007 18.205.003c-4.083-.005-8.167 0-12.25-.002zm.447 12.683c2.333-.046 4.506 1.805 4.83 4.116.412 2.287-1.056 4.716-3.274 5.411-2.187.783-4.825-.268-5.874-2.341-1.137-2.039-.52-4.827 1.37-6.197a4.896 4.896 0 012.948-.99zm11.245 0c2.333-.046 4.505 1.805 4.829 4.116.413 2.287-1.056 4.716-3.273 5.411-2.188.783-4.825-.268-5.875-2.341-1.136-2.039-.52-4.827 1.37-6.197a4.896 4.896 0 012.949-.99z",dolu:1},genis:[1012,105],adres:null,dar:[376,250]},{id:"d",tur:"daire",r:74,ad:"VenoX World",detay:"Arkadaşlarla tarayıcıda oynanan ev. İçinde 23 oyun ve yer var.",ust:"v",kume:"d",renk:["#ff5470","#4cc9ff"],yazi:["M17.7 -18.9 11 0H6.7L0.2 -18.9H4.3L8.6 -5.7Q8.7 -5.3 8.8 -5Q8.9 -4.7 9 -4.2H9Q9.2 -4.7 9.2 -5Q9.3 -5.3 9.4 -5.8L13.7 -18.9ZM31.5 -5.7H22.5Q22.5 -4.2 23.4 -3.3Q24.3 -2.5 25.7 -2.5Q26.6 -2.5 27.3 -2.9Q28.1 -3.3 28.6 -4.2L31.4 -2.6Q30.3 -1.1 28.9 -0.4Q27.5 0.3 25.6 0.3Q22.4 0.3 20.6 -1.5Q18.7 -3.3 18.7 -6.6Q18.7 -9.9 20.7 -11.8Q22.6 -13.8 25.4 -13.8Q28.3 -13.8 29.9 -12.1Q31.5 -10.4 31.5 -7ZM28 -8.2Q28 -9.7 27.3 -10.4Q26.6 -11.2 25.5 -11.2Q24.2 -11.2 23.4 -10.3Q22.6 -9.5 22.4 -8.2ZM46.8 0H43V-7.8Q43 -9.3 42.4 -10.1Q41.8 -10.9 40.7 -10.9Q39.4 -10.9 38.6 -10Q37.9 -9.1 37.9 -7.7V0H34.1V-13.5H37.9V-11.7H37.9Q38.6 -12.7 39.7 -13.3Q40.9 -13.8 42.1 -13.8Q44.4 -13.8 45.6 -12.4Q46.8 -11 46.8 -8.4ZM56.3 0.3Q53 0.3 51.1 -1.6Q49.1 -3.5 49.1 -6.7Q49.1 -9.9 51.1 -11.9Q53.1 -13.8 56.5 -13.8Q59.8 -13.8 61.7 -11.9Q63.6 -9.9 63.6 -6.9Q63.6 -3.7 61.5 -1.7Q59.5 0.3 56.3 0.3ZM56.4 -2.6Q58.1 -2.6 58.9 -3.8Q59.8 -4.9 59.8 -6.8Q59.8 -8.7 58.9 -9.8Q58 -10.9 56.4 -10.9Q54.8 -10.9 53.8 -9.7Q52.9 -8.6 52.9 -6.7Q52.9 -4.9 53.8 -3.7Q54.7 -2.6 56.4 -2.6ZM81.6 0H77L73.5 -6.3Q73.4 -6.6 73.3 -6.8Q73.2 -6.9 73.1 -7.2H73.1Q73 -6.9 72.8 -6.7Q72.7 -6.5 72.6 -6.3L69 0H64.7L70.6 -9.5L65.1 -18.9H69.6L72.7 -13.2Q72.9 -12.9 73 -12.7Q73.1 -12.4 73.3 -12.1H73.3Q73.5 -12.5 73.6 -12.7Q73.8 -13 73.9 -13.3L77.1 -18.9H81.4L75.9 -9.6Z",81.8],alt:["M26.3 -18.9 21.4 0H17.1L13.8 -12.3Q13.6 -12.7 13.6 -13Q13.5 -13.3 13.4 -13.7H13.4Q13.3 -13.3 13.2 -13Q13.2 -12.7 13.1 -12.3L9.7 0H5.2L0.2 -18.9H4.3L7.3 -6.1Q7.4 -5.7 7.5 -5.4Q7.5 -5.2 7.6 -4.6H7.7Q7.8 -5.2 7.9 -5.4Q7.9 -5.7 8.1 -6.2L11.6 -18.9H15.6L18.9 -6Q19 -5.6 19.1 -5.4Q19.2 -5.1 19.3 -4.7H19.3Q19.4 -5.2 19.4 -5.4Q19.5 -5.6 19.6 -6.1L22.5 -18.9ZM34.6 0.3Q31.3 0.3 29.4 -1.6Q27.4 -3.5 27.4 -6.7Q27.4 -9.9 29.4 -11.9Q31.4 -13.8 34.8 -13.8Q38.1 -13.8 40 -11.9Q41.9 -9.9 41.9 -6.9Q41.9 -3.7 39.8 -1.7Q37.8 0.3 34.6 0.3ZM34.7 -2.6Q36.4 -2.6 37.2 -3.8Q38.1 -4.9 38.1 -6.8Q38.1 -8.7 37.2 -9.8Q36.3 -10.9 34.7 -10.9Q33.1 -10.9 32.1 -9.7Q31.2 -8.6 31.2 -6.7Q31.2 -4.9 32.1 -3.7Q33 -2.6 34.7 -2.6ZM52.7 -10.2Q52.3 -10.4 51.9 -10.4Q51.5 -10.5 51.1 -10.5Q49.8 -10.5 49 -9.4Q48.2 -8.4 48.2 -6.5V0H44.5V-13.5H48.2V-11.1H48.3Q48.7 -12.4 49.6 -13.1Q50.5 -13.7 51.8 -13.7Q52.3 -13.7 52.7 -13.7Q53.2 -13.6 53.6 -13.4ZM55.4 0V-20H59.1V0ZM71.8 -1.8Q71.1 -0.7 70 -0.2Q68.9 0.3 67.5 0.3Q64.9 0.3 63.3 -1.5Q61.7 -3.3 61.7 -6.4Q61.7 -9.8 63.5 -11.8Q65.2 -13.8 68.2 -13.8Q69.4 -13.8 70.4 -13.3Q71.4 -12.8 71.8 -12.1H71.9V-20H75.6V0H71.9V-1.8ZM65.5 -6.6Q65.5 -4.7 66.3 -3.7Q67.2 -2.6 68.7 -2.6Q70.1 -2.6 71 -3.7Q71.9 -4.7 71.9 -6.5V-7.7Q71.9 -9.1 71.1 -10Q70.2 -10.9 68.8 -10.9Q67.3 -10.9 66.4 -9.7Q65.5 -8.6 65.5 -6.6Z",77.3],genis:[634,498.4],adres:"https://github.com/VenoXisTaken/venox-world",dar:[260,388]},{id:"oda",tur:"kart",ad:"Oyun odası",altyazi:"Bilgisayar başı",detay:"Evdeki bilgisayarlardan açılan büyük oyunlar.",ust:"d",kume:"oda",renk:["#ff6881","#ff7054"],yazi:["M6.6 0.2Q3.9 0.2 2.3 -1.5Q0.7 -3.2 0.7 -6Q0.7 -8.9 2.3 -10.7Q4 -12.5 6.8 -12.5Q9.4 -12.5 11 -10.7Q12.6 -9 12.6 -6.2Q12.6 -3.3 10.9 -1.6Q9.3 0.2 6.6 0.2ZM6.6 -1.8Q8.2 -1.8 9.2 -3Q10.1 -4.1 10.1 -6.1Q10.1 -8.1 9.2 -9.3Q8.3 -10.4 6.7 -10.4Q5.1 -10.4 4.1 -9.2Q3.1 -8.1 3.1 -6.1Q3.1 -4.2 4.1 -3Q5 -1.8 6.6 -1.8ZM22.5 -8.8 18.5 1.6Q18 2.8 17.2 3.5Q16.4 4.1 15.2 4.1Q14.7 4.1 14.4 4Q14 4 13.6 3.8L14.2 2.2Q14.4 2.3 14.6 2.3Q14.8 2.3 15 2.3Q15.4 2.3 15.7 2.1Q16 1.9 16.2 1.5L16.8 0.1L13.4 -8.8H15.9L17.7 -3.1Q17.8 -2.8 17.9 -2.6Q17.9 -2.3 18 -2H18Q18.1 -2.3 18.1 -2.5Q18.2 -2.7 18.3 -3L20.2 -8.8ZM31.6 -0H29.3V-1.3H29.3Q28.8 -0.6 28.2 -0.2Q27.5 0.2 26.6 0.2Q25.1 0.2 24.3 -0.7Q23.6 -1.6 23.6 -3.4V-8.8H25.8V-3.7Q25.8 -2.7 26.2 -2.1Q26.6 -1.6 27.5 -1.6Q28.3 -1.6 28.8 -2.2Q29.3 -2.8 29.3 -3.7V-8.8H31.6ZM42.1 0H39.8V-5Q39.8 -6.1 39.4 -6.6Q39 -7.2 38.2 -7.2Q37.3 -7.2 36.8 -6.6Q36.3 -5.9 36.3 -5V0H34V-8.8H36.3V-7.4H36.3Q36.8 -8.2 37.5 -8.6Q38.2 -9 39.1 -9Q40.6 -9 41.3 -8Q42.1 -7.1 42.1 -5.4ZM52.9 0.2Q50.8 0.2 49.5 -1Q48.3 -2.2 48.3 -4.3Q48.3 -6.5 49.6 -7.7Q50.9 -9 53 -9Q55.1 -9 56.3 -7.7Q57.5 -6.5 57.5 -4.5Q57.5 -2.4 56.3 -1.1Q55 0.2 52.9 0.2ZM53 -1.6Q54.1 -1.6 54.6 -2.3Q55.2 -3.1 55.2 -4.4Q55.2 -5.7 54.6 -6.5Q54.1 -7.2 52.9 -7.2Q51.9 -7.2 51.2 -6.4Q50.6 -5.7 50.6 -4.4Q50.6 -3 51.2 -2.3Q51.8 -1.6 53 -1.6ZM65.3 -1.3Q64.8 -0.5 64.1 -0.2Q63.4 0.2 62.5 0.2Q60.8 0.2 59.8 -1Q58.8 -2.1 58.8 -4.2Q58.8 -6.4 59.9 -7.7Q61 -9 62.9 -9Q63.7 -9 64.3 -8.6Q65 -8.3 65.3 -7.7H65.4V-13H67.6V0H65.4V-1.3ZM61.1 -4.3Q61.1 -3 61.7 -2.3Q62.3 -1.6 63.2 -1.6Q64.2 -1.6 64.8 -2.3Q65.4 -3 65.4 -4.2V-5Q65.4 -5.9 64.8 -6.6Q64.2 -7.2 63.3 -7.2Q62.3 -7.2 61.7 -6.4Q61.1 -5.6 61.1 -4.3ZM76.9 0H74.8V-1.2H74.7Q74.3 -0.5 73.6 -0.1Q73 0.2 72.1 0.2Q71 0.2 70.2 -0.5Q69.4 -1.2 69.4 -2.4Q69.4 -3.6 70.2 -4.3Q70.9 -5.1 72.5 -5.3L74.8 -5.6V-5.8Q74.8 -6.6 74.3 -7Q73.9 -7.3 73.2 -7.3Q72.6 -7.3 72 -7.1Q71.4 -6.8 70.8 -6.3L69.7 -7.5Q70.4 -8.2 71.3 -8.6Q72.2 -9 73.4 -9Q75.2 -9 76 -8.1Q76.9 -7.2 76.9 -5.4ZM74.8 -3.6V-4.1L72.9 -3.9Q72.2 -3.8 71.9 -3.5Q71.5 -3.2 71.5 -2.6Q71.5 -2.1 71.9 -1.8Q72.2 -1.4 72.8 -1.4Q73.7 -1.4 74.2 -2Q74.8 -2.6 74.8 -3.6ZM78.4 -0.9 79.5 -2.4Q80 -1.9 80.6 -1.7Q81.2 -1.5 81.8 -1.5Q82.5 -1.5 82.9 -1.7Q83.2 -2 83.2 -2.4Q83.2 -2.8 82.9 -3.1Q82.6 -3.3 81.8 -3.5Q80.2 -3.8 79.5 -4.4Q78.8 -5.1 78.8 -6.2Q78.8 -7.4 79.7 -8.2Q80.7 -9 82.2 -9Q83 -9 83.7 -8.7Q84.5 -8.5 85.1 -8L84 -6.6Q83.5 -7 83.1 -7.1Q82.6 -7.3 82.1 -7.3Q81.5 -7.3 81.2 -7.1Q80.8 -6.8 80.8 -6.4Q80.8 -6 81.2 -5.8Q81.5 -5.6 82.4 -5.4Q83.9 -5.1 84.6 -4.4Q85.3 -3.8 85.3 -2.7Q85.3 -1.3 84.3 -0.6Q83.3 0.2 81.8 0.2Q80.8 0.2 80 -0.1Q79.1 -0.4 78.4 -0.9ZM87 0V-8.8H89.3V0Z",90.4],alt:["M1.2 0V-9.5H4Q5.2 -9.5 6 -8.9Q6.7 -8.3 6.7 -7.3Q6.7 -6.5 6.3 -5.9Q5.8 -5.3 5.1 -5.1V-5.1Q6 -4.9 6.6 -4.3Q7.2 -3.7 7.2 -2.7Q7.2 -1.5 6.3 -0.8Q5.4 0 4 0ZM2.4 -8.5V-5.4H3.5Q4.4 -5.4 5 -5.9Q5.5 -6.3 5.5 -7.1Q5.5 -7.8 5 -8.1Q4.6 -8.5 3.7 -8.5ZM2.4 -4.4V-1H3.9Q4.9 -1 5.4 -1.5Q5.9 -2 5.9 -2.8Q5.9 -3.6 5.4 -4Q4.8 -4.4 3.7 -4.4ZM9.5 -8.4Q9.1 -8.4 8.9 -8.6Q8.7 -8.8 8.7 -9.2Q8.7 -9.5 8.9 -9.7Q9.1 -10 9.5 -10Q9.8 -10 10.1 -9.7Q10.3 -9.5 10.3 -9.2Q10.3 -8.8 10.1 -8.6Q9.8 -8.4 9.5 -8.4ZM10 0H8.9V-6.8H10ZM12.2 0V-10.1H13.3V0ZM21.4 -0.4Q21.4 1.4 20.5 2.3Q19.5 3.2 17.9 3.2Q17.2 3.2 16.6 3Q16 2.9 15.3 2.5L15.8 1.7Q16.3 2 16.8 2.1Q17.3 2.2 17.9 2.2Q19 2.2 19.6 1.6Q20.2 1 20.2 -0.2V-1.1H20.2Q19.8 -0.5 19.2 -0.2Q18.7 0.2 17.9 0.2Q16.6 0.2 15.8 -0.7Q15 -1.7 15 -3.2Q15 -4.9 15.9 -5.9Q16.8 -7 18.2 -7Q18.9 -7 19.4 -6.7Q19.9 -6.4 20.2 -5.9H20.2V-6.8H21.4ZM20.2 -3.1V-4.1Q20.2 -4.9 19.7 -5.4Q19.1 -6 18.3 -6Q17.3 -6 16.8 -5.3Q16.2 -4.6 16.2 -3.3Q16.2 -2.1 16.7 -1.4Q17.3 -0.8 18.2 -0.8Q19.1 -0.8 19.7 -1.4Q20.2 -2.1 20.2 -3.1ZM24.1 -8.4Q23.8 -8.4 23.5 -8.6Q23.3 -8.8 23.3 -9.2Q23.3 -9.5 23.5 -9.7Q23.8 -10 24.1 -10Q24.5 -10 24.7 -9.7Q24.9 -9.5 24.9 -9.2Q24.9 -8.8 24.7 -8.6Q24.5 -8.4 24.1 -8.4ZM24.7 0H23.5V-6.8H24.7ZM26.2 -0.6 26.8 -1.4Q27.2 -1.1 27.6 -0.9Q28.1 -0.8 28.6 -0.8Q29.2 -0.8 29.6 -1Q30 -1.3 30 -1.8Q30 -2.2 29.6 -2.5Q29.3 -2.8 28.6 -2.9Q27.4 -3.3 26.9 -3.8Q26.4 -4.3 26.4 -5Q26.4 -5.8 27.1 -6.4Q27.7 -7 28.8 -7Q29.4 -7 29.9 -6.8Q30.4 -6.6 30.9 -6.3L30.3 -5.5Q29.9 -5.8 29.5 -5.9Q29.2 -6 28.8 -6Q28.2 -6 27.8 -5.8Q27.5 -5.5 27.5 -5.1Q27.5 -4.6 27.8 -4.4Q28.2 -4.2 28.9 -4Q30 -3.7 30.5 -3.2Q31 -2.7 31 -1.9Q31 -0.9 30.4 -0.4Q29.7 0.2 28.5 0.2Q27.9 0.2 27.3 -0Q26.7 -0.2 26.2 -0.6ZM37.5 0H36.4V-1H36.4Q36 -0.4 35.5 -0.1Q35 0.2 34.3 0.2Q33.3 0.2 32.7 -0.4Q32.2 -1 32.2 -1.9Q32.2 -2.7 32.8 -3.3Q33.4 -3.9 34.5 -4L36.4 -4.3V-4.5Q36.4 -5.3 36 -5.7Q35.6 -6 34.9 -6Q34.4 -6 33.9 -5.8Q33.4 -5.6 33 -5.2L32.3 -5.8Q32.9 -6.4 33.5 -6.7Q34.2 -7 35 -7Q36.3 -7 36.9 -6.3Q37.5 -5.7 37.5 -4.4ZM36.4 -2.8V-3.4L34.7 -3.2Q34 -3.1 33.6 -2.8Q33.3 -2.5 33.3 -2Q33.3 -1.4 33.6 -1.1Q34 -0.8 34.5 -0.8Q35.4 -0.8 35.9 -1.3Q36.4 -1.9 36.4 -2.8ZM45.1 -6.8 41.9 1.3Q41.5 2.3 40.9 2.7Q40.3 3.2 39.6 3.2Q39.3 3.2 39.2 3.2Q39 3.1 38.8 3.1L39 2.1Q39.2 2.2 39.3 2.2Q39.4 2.2 39.5 2.2Q39.9 2.2 40.2 2Q40.5 1.8 40.7 1.4L41.3 -0L38.6 -6.8H39.9L41.7 -1.7Q41.7 -1.6 41.7 -1.5Q41.8 -1.3 41.8 -1.1H41.9Q41.9 -1.2 41.9 -1.3Q41.9 -1.5 42 -1.6L43.9 -6.8ZM51.1 0H49.9V-1H49.9Q49.6 -0.4 49 -0.1Q48.5 0.2 47.9 0.2Q46.9 0.2 46.3 -0.4Q45.7 -1 45.7 -1.9Q45.7 -2.7 46.3 -3.3Q46.9 -3.9 48 -4L49.9 -4.3V-4.5Q49.9 -5.3 49.6 -5.7Q49.2 -6 48.5 -6Q48 -6 47.5 -5.8Q47 -5.6 46.6 -5.2L45.9 -5.8Q46.4 -6.4 47.1 -6.7Q47.8 -7 48.6 -7Q49.8 -7 50.4 -6.3Q51.1 -5.7 51.1 -4.4ZM49.9 -2.8V-3.4L48.3 -3.2Q47.6 -3.1 47.2 -2.8Q46.8 -2.5 46.8 -2Q46.8 -1.4 47.2 -1.1Q47.5 -0.8 48.1 -0.8Q48.9 -0.8 49.4 -1.3Q49.9 -1.9 49.9 -2.8ZM56.5 -5.8Q56.4 -5.9 56.3 -5.9Q56.2 -5.9 56 -5.9Q55.2 -5.9 54.7 -5.2Q54.3 -4.5 54.3 -3.5V0H53.1V-6.8H54.3V-5.5H54.3Q54.5 -6.2 55 -6.5Q55.5 -6.9 56.1 -6.9Q56.3 -6.9 56.5 -6.9Q56.6 -6.9 56.8 -6.8ZM62.7 -0.9H62.7V0H61.6V-10.1H62.7V-5.6H62.7Q63.1 -6.3 63.7 -6.6Q64.3 -7 65.1 -7Q66.4 -7 67.1 -6Q67.9 -5.1 67.9 -3.6Q67.9 -1.9 67.1 -0.9Q66.2 0.2 64.8 0.2Q64.1 0.2 63.6 -0.1Q63.1 -0.4 62.7 -0.9ZM62.7 -3.7V-2.8Q62.7 -2 63.2 -1.4Q63.8 -0.8 64.6 -0.8Q65.6 -0.8 66.2 -1.5Q66.7 -2.3 66.7 -3.6Q66.7 -4.7 66.2 -5.4Q65.7 -6 64.8 -6Q63.9 -6 63.3 -5.4Q62.7 -4.7 62.7 -3.7ZM74.4 0H73.3V-1H73.3Q72.9 -0.4 72.4 -0.1Q71.9 0.2 71.2 0.2Q70.3 0.2 69.7 -0.4Q69.1 -1 69.1 -1.9Q69.1 -2.7 69.7 -3.3Q70.3 -3.9 71.4 -4L73.3 -4.3V-4.5Q73.3 -5.3 72.9 -5.7Q72.5 -6 71.9 -6Q71.3 -6 70.8 -5.8Q70.4 -5.6 70 -5.2L69.3 -5.8Q69.8 -6.4 70.5 -6.7Q71.1 -7 71.9 -7Q73.2 -7 73.8 -6.3Q74.4 -5.7 74.4 -4.4ZM73.3 -2.8V-3.4L71.7 -3.2Q70.9 -3.1 70.6 -2.8Q70.2 -2.5 70.2 -2Q70.2 -1.4 70.6 -1.1Q70.9 -0.8 71.4 -0.8Q72.3 -0.8 72.8 -1.3Q73.3 -1.9 73.3 -2.8ZM75.9 -0.6 76.5 -1.4Q76.9 -1.1 77.3 -0.9Q77.7 -0.8 78.2 -0.8Q78.9 -0.8 79.3 -1Q79.6 -1.3 79.6 -1.8Q79.6 -2.2 79.3 -2.5Q79 -2.8 78.3 -2.9Q77 -3.3 76.6 -3.8Q76.1 -4.3 76.1 -5Q76.1 -5.8 76.7 -6.4Q77.4 -7 78.5 -7Q79.1 -7 79.6 -6.8Q80.1 -6.6 80.6 -6.3L80 -5.5Q79.6 -5.8 79.2 -5.9Q78.8 -6 78.4 -6Q77.8 -6 77.5 -5.8Q77.1 -5.5 77.1 -5.1Q77.1 -4.6 77.5 -4.4Q77.8 -4.2 78.6 -4Q79.7 -3.7 80.2 -3.2Q80.7 -2.7 80.7 -1.9Q80.7 -0.9 80 -0.4Q79.3 0.2 78.2 0.2Q77.5 0.2 76.9 -0Q76.4 -0.2 75.9 -0.6ZM78.6 0V0.7Q79.2 0.7 79.6 1Q79.9 1.2 79.9 1.7Q79.9 2.3 79.4 2.6Q79 2.9 78.2 2.9Q77.9 2.9 77.8 2.9Q77.7 2.9 77.5 2.8L77.6 2.3Q77.8 2.3 77.9 2.3Q78 2.3 78.1 2.3Q78.6 2.3 78.8 2.1Q79 2 79 1.7Q79 1.4 78.8 1.3Q78.6 1.2 78.2 1.2Q78.1 1.2 78.1 1.2Q78 1.2 77.9 1.2V0ZM82.3 0V-6.8H83.5V0Z",84.5],rozet:["M0.6 -0.9 1.3 -1.5Q1.7 -1.1 2.2 -1Q2.7 -0.8 3.3 -0.8Q4.2 -0.8 4.7 -1.3Q5.3 -1.8 5.3 -2.7Q5.3 -3.6 4.7 -4.1Q4.1 -4.6 3 -4.6Q2.6 -4.6 2.2 -4.6Q1.7 -4.6 1.4 -4.5L1.7 -9.1H6V-8.1H2.7L2.5 -5.5Q2.7 -5.5 2.9 -5.5Q3.1 -5.5 3.3 -5.5Q4.8 -5.5 5.6 -4.8Q6.4 -4 6.4 -2.8Q6.4 -1.5 5.5 -0.6Q4.7 0.2 3.3 0.2Q2.5 0.2 1.9 -0.1Q1.2 -0.3 0.6 -0.9ZM14.3 0.2Q12.8 0.2 12 -0.8Q11.1 -1.7 11.1 -3.2Q11.1 -4.8 12 -5.7Q12.9 -6.6 14.4 -6.7Q15.9 -6.7 16.7 -5.8Q17.6 -4.8 17.6 -3.3Q17.6 -1.7 16.7 -0.8Q15.8 0.2 14.3 0.2ZM14.4 -0.8Q15.4 -0.8 15.9 -1.4Q16.4 -2.1 16.4 -3.2Q16.4 -4.4 15.9 -5.1Q15.4 -5.7 14.4 -5.7Q13.4 -5.7 12.8 -5.1Q12.2 -4.4 12.2 -3.2Q12.2 -2.1 12.8 -1.4Q13.4 -0.8 14.4 -0.8ZM24.4 -6.5 21.4 1.3Q21 2.2 20.5 2.6Q19.9 3.1 19.2 3.1Q19 3.1 18.8 3Q18.6 3 18.4 2.9L18.7 2Q18.8 2.1 18.9 2.1Q19 2.1 19.1 2.1Q19.5 2.1 19.8 1.9Q20.1 1.7 20.2 1.3L20.8 -0L18.3 -6.5H19.5L21.2 -1.6Q21.2 -1.5 21.2 -1.4Q21.3 -1.3 21.3 -1.1H21.4Q21.4 -1.2 21.4 -1.3Q21.5 -1.4 21.5 -1.6L23.3 -6.5ZM30.8 0H29.8V-1H29.7Q29.4 -0.4 28.9 -0.1Q28.4 0.2 27.7 0.2Q26.6 0.2 26 -0.5Q25.4 -1.2 25.4 -2.6V-6.5H26.5V-2.8Q26.5 -1.8 26.9 -1.3Q27.2 -0.8 28 -0.8Q28.8 -0.8 29.3 -1.3Q29.8 -1.9 29.8 -2.8V-6.5H30.8ZM38.3 0H37.3V-3.7Q37.3 -4.7 36.9 -5.2Q36.5 -5.7 35.8 -5.7Q35 -5.7 34.5 -5.2Q34 -4.6 34 -3.7V0H32.9V-6.5H34V-5.4H34Q34.4 -6 34.9 -6.4Q35.4 -6.7 36.1 -6.7Q37.2 -6.7 37.8 -6Q38.3 -5.3 38.3 -4Z",39.2],w:232,simge:{d:"M7 7.500h10a5 5 0 0 1 5 5.200a4 4 0 0 1-7.200 2.600H9.200a4 4 0 0 1-7.200-2.600a5 5 0 0 1 5-5.200zM7.500 10v4M5.500 12h4M16 11h.01M18 13h.01",dolu:0},genis:[905,364.9],adres:null,dar:[260,516],onceki:"d"},{id:"oda0",tur:"kart",ad:"Gece Otoyolu",altyazi:"Araba sürme",detay:"Gece otoyolunda sürüş. Kendi arabanla gelir ya da arkadaşının yanına binersin. Trafikte makas atar, müzik açar, sahilde durursunuz.",ust:"oda",kume:"oda",renk:["#ff6899","#ff7654"],yazi:["M11.3 -1Q10.4 -0.5 9.3 -0.1Q8.1 0.2 6.9 0.2Q4 0.2 2.3 -1.4Q0.7 -3 0.7 -5.9Q0.7 -8.8 2.4 -10.6Q4.1 -12.5 7 -12.5Q8.3 -12.5 9.4 -12.1Q10.4 -11.7 11.3 -11L10.1 -9.5Q9.4 -10 8.7 -10.2Q7.9 -10.5 7 -10.5Q5.3 -10.5 4.2 -9.3Q3.1 -8.2 3.1 -6.1Q3.1 -3.9 4.2 -2.9Q5.2 -1.8 7 -1.8Q7.5 -1.8 8 -1.9Q8.5 -2 8.9 -2.2V-4.8H6.4V-6.7H11.3ZM21.1 -3.8H15.2Q15.3 -2.6 15.9 -2.1Q16.5 -1.5 17.6 -1.5Q18.1 -1.5 18.7 -1.7Q19.3 -2 19.8 -2.5L21 -1.3Q20.3 -0.5 19.4 -0.2Q18.5 0.2 17.4 0.2Q15.3 0.2 14.1 -1Q13 -2.1 13 -4.3Q13 -6.4 14.2 -7.7Q15.4 -9 17.2 -9Q19 -9 20.1 -7.9Q21.1 -6.7 21.1 -4.6ZM19 -5.3Q19 -6.3 18.5 -6.8Q18.1 -7.3 17.2 -7.3Q16.4 -7.3 15.9 -6.8Q15.4 -6.2 15.2 -5.3ZM30 -1Q29.3 -0.4 28.6 -0.1Q27.8 0.2 26.9 0.2Q24.8 0.2 23.6 -1Q22.3 -2.2 22.3 -4.2Q22.3 -6.4 23.6 -7.7Q24.9 -9 27 -9Q27.9 -9 28.7 -8.7Q29.4 -8.4 30 -7.8L28.8 -6.5Q28.4 -6.8 27.9 -7Q27.5 -7.2 27 -7.2Q25.9 -7.2 25.3 -6.4Q24.7 -5.7 24.7 -4.3Q24.7 -3 25.3 -2.3Q26 -1.6 27 -1.6Q27.4 -1.6 27.9 -1.8Q28.3 -1.9 28.7 -2.3ZM39.2 -3.8H33.3Q33.3 -2.6 34 -2.1Q34.6 -1.5 35.6 -1.5Q36.1 -1.5 36.7 -1.7Q37.3 -2 37.8 -2.5L39.1 -1.3Q38.3 -0.5 37.4 -0.2Q36.5 0.2 35.4 0.2Q33.4 0.2 32.2 -1Q31 -2.1 31 -4.3Q31 -6.4 32.2 -7.7Q33.4 -9 35.3 -9Q37.1 -9 38.1 -7.9Q39.2 -6.7 39.2 -4.6ZM37 -5.3Q37 -6.3 36.6 -6.8Q36.1 -7.3 35.3 -7.3Q34.5 -7.3 34 -6.8Q33.4 -6.2 33.3 -5.3ZM50.9 0.2Q48.2 0.2 46.6 -1.5Q45 -3.2 45 -6Q45 -8.9 46.6 -10.7Q48.3 -12.5 51.1 -12.5Q53.7 -12.5 55.3 -10.7Q56.9 -9 56.9 -6.2Q56.9 -3.3 55.2 -1.6Q53.6 0.2 50.9 0.2ZM50.9 -1.8Q52.5 -1.8 53.5 -3Q54.4 -4.1 54.4 -6.1Q54.4 -8.1 53.5 -9.3Q52.6 -10.4 51 -10.4Q49.4 -10.4 48.4 -9.2Q47.4 -8.1 47.4 -6.1Q47.4 -4.2 48.4 -3Q49.4 -1.8 50.9 -1.8ZM63.9 -0.3Q63.5 -0.1 63 0.1Q62.6 0.2 62 0.2Q60.7 0.2 60 -0.5Q59.3 -1.1 59.3 -2.4V-7H57.9V-8.8H59.3V-10.9L61.6 -11.5V-8.8H63.7V-7H61.6V-2.5Q61.6 -2 61.8 -1.7Q62 -1.5 62.4 -1.5Q62.7 -1.5 62.9 -1.6Q63.1 -1.6 63.3 -1.8ZM69.4 0.2Q67.3 0.2 66.1 -1Q64.8 -2.2 64.8 -4.3Q64.9 -6.5 66.1 -7.7Q67.4 -9 69.6 -9Q71.7 -9 72.9 -7.7Q74.1 -6.5 74.1 -4.5Q74.1 -2.4 72.8 -1.1Q71.5 0.2 69.4 0.2ZM69.5 -1.6Q70.6 -1.6 71.2 -2.3Q71.8 -3.1 71.8 -4.4Q71.8 -5.7 71.2 -6.5Q70.6 -7.2 69.5 -7.2Q68.4 -7.2 67.8 -6.4Q67.2 -5.7 67.2 -4.4Q67.2 -3 67.8 -2.3Q68.4 -1.6 69.5 -1.6ZM83.9 -8.8 80 1.6Q79.5 2.8 78.7 3.5Q77.8 4.1 76.7 4.1Q76.2 4.1 75.8 4Q75.4 4 75.1 3.8L75.7 2.2Q75.9 2.3 76.1 2.3Q76.3 2.3 76.5 2.3Q76.9 2.3 77.2 2.1Q77.5 1.9 77.7 1.5L78.3 0.1L74.8 -8.8H77.3L79.2 -3.1Q79.3 -2.8 79.3 -2.6Q79.4 -2.3 79.5 -2H79.5Q79.5 -2.3 79.6 -2.5Q79.7 -2.7 79.8 -3L81.6 -8.8ZM89.2 0.2Q87.1 0.2 85.9 -1Q84.6 -2.2 84.6 -4.3Q84.6 -6.5 85.9 -7.7Q87.2 -9 89.3 -9Q91.5 -9 92.7 -7.7Q93.9 -6.5 93.9 -4.5Q93.9 -2.4 92.6 -1.1Q91.3 0.2 89.2 0.2ZM89.3 -1.6Q90.4 -1.6 91 -2.3Q91.5 -3.1 91.5 -4.4Q91.5 -5.7 91 -6.5Q90.4 -7.2 89.3 -7.2Q88.2 -7.2 87.6 -6.4Q87 -5.7 87 -4.4Q87 -3 87.6 -2.3Q88.2 -1.6 89.3 -1.6ZM95.7 0V-13H98V0ZM108.3 -0H106V-1.3H106Q105.5 -0.6 104.8 -0.2Q104.1 0.2 103.3 0.2Q101.8 0.2 101 -0.7Q100.2 -1.6 100.2 -3.4V-8.8H102.5V-3.7Q102.5 -2.7 102.9 -2.1Q103.3 -1.6 104.1 -1.6Q105 -1.6 105.5 -2.2Q106 -2.8 106 -3.7V-8.8H108.3Z",109.5],alt:["M0.1 0 3.8 -9.5H5L8.7 0H7.4L6.4 -2.5H2.3L1.4 0ZM2.7 -3.6H6L4.5 -7.7Q4.5 -7.8 4.5 -7.9Q4.4 -8.1 4.4 -8.3H4.4Q4.3 -8.1 4.3 -8Q4.2 -7.8 4.2 -7.7ZM13.3 -5.8Q13.2 -5.9 13.1 -5.9Q12.9 -5.9 12.8 -5.9Q12 -5.9 11.5 -5.2Q11 -4.5 11 -3.5V0H9.9V-6.8H11V-5.5H11Q11.3 -6.2 11.8 -6.5Q12.2 -6.9 12.9 -6.9Q13.1 -6.9 13.2 -6.9Q13.4 -6.9 13.5 -6.8ZM19.5 0H18.4V-1H18.4Q18 -0.4 17.5 -0.1Q17 0.2 16.3 0.2Q15.3 0.2 14.8 -0.4Q14.2 -1 14.2 -1.9Q14.2 -2.7 14.8 -3.3Q15.4 -3.9 16.5 -4L18.4 -4.3V-4.5Q18.4 -5.3 18 -5.7Q17.6 -6 17 -6Q16.4 -6 15.9 -5.8Q15.4 -5.6 15 -5.2L14.4 -5.8Q14.9 -6.4 15.6 -6.7Q16.2 -7 17 -7Q18.3 -7 18.9 -6.3Q19.5 -5.7 19.5 -4.4ZM18.4 -2.8V-3.4L16.7 -3.2Q16 -3.1 15.7 -2.8Q15.3 -2.5 15.3 -2Q15.3 -1.4 15.6 -1.1Q16 -0.8 16.5 -0.8Q17.4 -0.8 17.9 -1.3Q18.4 -1.9 18.4 -2.8ZM22.7 -0.9H22.7V0H21.6V-10.1H22.7V-5.6H22.7Q23.1 -6.3 23.7 -6.6Q24.3 -7 25.1 -7Q26.4 -7 27.1 -6Q27.9 -5.1 27.9 -3.6Q27.9 -1.9 27.1 -0.9Q26.2 0.2 24.8 0.2Q24.1 0.2 23.6 -0.1Q23.1 -0.4 22.7 -0.9ZM22.7 -3.7V-2.8Q22.7 -2 23.3 -1.4Q23.8 -0.8 24.6 -0.8Q25.6 -0.8 26.2 -1.5Q26.7 -2.3 26.7 -3.6Q26.7 -4.7 26.2 -5.4Q25.7 -6 24.8 -6Q23.9 -6 23.3 -5.4Q22.7 -4.7 22.7 -3.7ZM34.4 0H33.3V-1H33.3Q32.9 -0.4 32.4 -0.1Q31.9 0.2 31.2 0.2Q30.3 0.2 29.7 -0.4Q29.1 -1 29.1 -1.9Q29.1 -2.7 29.7 -3.3Q30.3 -3.9 31.4 -4L33.3 -4.3V-4.5Q33.3 -5.3 32.9 -5.7Q32.5 -6 31.9 -6Q31.3 -6 30.9 -5.8Q30.4 -5.6 30 -5.2L29.3 -5.8Q29.8 -6.4 30.5 -6.7Q31.1 -7 31.9 -7Q33.2 -7 33.8 -6.3Q34.4 -5.7 34.4 -4.4ZM33.3 -2.8V-3.4L31.7 -3.2Q30.9 -3.1 30.6 -2.8Q30.2 -2.5 30.2 -2Q30.2 -1.4 30.6 -1.1Q30.9 -0.8 31.4 -0.8Q32.3 -0.8 32.8 -1.3Q33.3 -1.9 33.3 -2.8ZM39.5 -0.6 40.1 -1.4Q40.5 -1.1 41 -0.9Q41.4 -0.8 41.9 -0.8Q42.6 -0.8 42.9 -1Q43.3 -1.3 43.3 -1.8Q43.3 -2.2 43 -2.5Q42.7 -2.8 42 -2.9Q40.7 -3.3 40.2 -3.8Q39.7 -4.3 39.7 -5Q39.7 -5.8 40.4 -6.4Q41 -7 42.1 -7Q42.7 -7 43.2 -6.8Q43.7 -6.6 44.2 -6.3L43.7 -5.5Q43.2 -5.8 42.9 -5.9Q42.5 -6 42.1 -6Q41.5 -6 41.1 -5.8Q40.8 -5.5 40.8 -5.1Q40.8 -4.6 41.1 -4.4Q41.5 -4.2 42.3 -4Q43.3 -3.7 43.8 -3.2Q44.4 -2.7 44.4 -1.9Q44.4 -0.9 43.7 -0.4Q43 0.2 41.9 0.2Q41.2 0.2 40.6 -0Q40 -0.2 39.5 -0.6ZM51.5 0H50.4V-1.1H50.4Q50 -0.5 49.5 -0.1Q49 0.2 48.3 0.2Q47.1 0.2 46.5 -0.6Q45.8 -1.3 45.8 -2.7V-6.8H47V-2.9Q47 -1.8 47.4 -1.3Q47.8 -0.8 48.6 -0.8Q49.4 -0.8 49.9 -1.4Q50.4 -2 50.4 -2.9V-6.8H51.5ZM50 -8.1Q49.7 -8.1 49.5 -8.3Q49.3 -8.5 49.3 -8.7Q49.3 -9 49.5 -9.2Q49.7 -9.4 50 -9.4Q50.3 -9.4 50.5 -9.2Q50.7 -9 50.7 -8.7Q50.7 -8.5 50.5 -8.3Q50.3 -8.1 50 -8.1ZM47.4 -8.1Q47.1 -8.1 46.9 -8.3Q46.7 -8.5 46.7 -8.7Q46.7 -9 46.9 -9.2Q47.1 -9.4 47.4 -9.4Q47.7 -9.4 47.9 -9.2Q48.1 -9 48.1 -8.7Q48.1 -8.5 47.9 -8.3Q47.7 -8.1 47.4 -8.1ZM57.1 -5.8Q57 -5.9 56.9 -5.9Q56.7 -5.9 56.6 -5.9Q55.8 -5.9 55.3 -5.2Q54.8 -4.5 54.8 -3.5V0H53.7V-6.8H54.8V-5.5H54.9Q55.1 -6.2 55.6 -6.5Q56 -6.9 56.7 -6.9Q56.9 -6.9 57 -6.9Q57.2 -6.9 57.3 -6.8ZM68.2 0H67.1V-3.9Q67.1 -5 66.7 -5.5Q66.4 -6 65.6 -6Q64.9 -6 64.4 -5.4Q63.9 -4.8 63.9 -3.9V0H62.8V-4Q62.8 -5 62.4 -5.5Q62 -6 61.2 -6Q60.5 -6 60.1 -5.4Q59.6 -4.8 59.6 -3.9V0H58.5V-6.8H59.6V-5.7H59.6Q60 -6.3 60.5 -6.7Q61.1 -7 61.8 -7Q62.5 -7 63 -6.6Q63.5 -6.2 63.7 -5.6Q64.1 -6.3 64.6 -6.6Q65.2 -7 65.9 -7Q67.1 -7 67.6 -6.3Q68.2 -5.6 68.2 -4.2ZM75.7 -3.1H70.9Q70.9 -2 71.5 -1.4Q72.1 -0.8 73.1 -0.8Q73.6 -0.8 74 -1Q74.5 -1.1 74.9 -1.4L75.5 -0.7Q75 -0.3 74.4 -0.1Q73.7 0.2 73 0.2Q71.5 0.2 70.6 -0.8Q69.7 -1.7 69.7 -3.3Q69.7 -4.9 70.6 -6Q71.5 -7 72.9 -7Q74.2 -7 75 -6.1Q75.7 -5.2 75.7 -3.7ZM74.6 -4.1Q74.6 -5 74.1 -5.5Q73.7 -6 72.9 -6Q72.1 -6 71.6 -5.5Q71 -4.9 70.9 -4.1Z",76.2],rozet:null,w:182,simge:{d:"M4.500 20.500L9 3.500M19.500 20.500L15 3.500M12 4v2.500M12 10.500v3M12 17.500v3",dolu:0},genis:[1e3,238.5],adres:null,dar:[103,586]},{id:"oda1",tur:"kart",ad:"Saplandık!",altyazi:"Ralli oyunu",detay:"Dört kişilik ralli oyunu: çamurlu ormanda cip ile yük taşırsınız. Biri sürer, biri tabletteki haritadan yolu tarif eder, arkadakiler çalgı çalar ve ikram eder. İnip ormanda takılabilirsiniz.",ust:"oda",kume:"oda",renk:["#ff6889","#ff8254"],yazi:["M0.6 -1.4 1.9 -2.9Q2.6 -2.3 3.3 -2Q4 -1.7 4.8 -1.7Q5.9 -1.7 6.4 -2.2Q6.9 -2.6 6.9 -3.3Q6.9 -4.1 6.5 -4.5Q6 -4.9 4.8 -5.2Q2.9 -5.7 2 -6.5Q1.1 -7.4 1.1 -8.8Q1.1 -10.4 2.3 -11.4Q3.4 -12.5 5.4 -12.5Q6.4 -12.5 7.4 -12.1Q8.3 -11.8 9 -11.1L7.7 -9.6Q7.1 -10.1 6.5 -10.3Q6 -10.5 5.3 -10.5Q4.4 -10.5 3.9 -10.1Q3.4 -9.7 3.4 -9.1Q3.4 -8.4 3.8 -8.1Q4.3 -7.7 5.5 -7.4Q7.5 -6.9 8.4 -6Q9.2 -5.1 9.2 -3.6Q9.2 -1.9 8.1 -0.8Q6.9 0.2 4.8 0.2Q3.5 0.2 2.4 -0.2Q1.3 -0.6 0.6 -1.4ZM18 0H15.8V-1.2H15.8Q15.3 -0.5 14.7 -0.1Q14 0.2 13.2 0.2Q12 0.2 11.2 -0.5Q10.4 -1.2 10.4 -2.4Q10.4 -3.6 11.2 -4.3Q12 -5.1 13.5 -5.3L15.8 -5.6V-5.8Q15.8 -6.6 15.4 -7Q14.9 -7.3 14.2 -7.3Q13.6 -7.3 13 -7.1Q12.4 -6.8 11.9 -6.3L10.7 -7.5Q11.4 -8.2 12.3 -8.6Q13.3 -9 14.4 -9Q16.2 -9 17.1 -8.1Q18 -7.2 18 -5.4ZM15.8 -3.6V-4.1L14 -3.9Q13.3 -3.8 12.9 -3.5Q12.5 -3.2 12.5 -2.6Q12.5 -2.1 12.9 -1.8Q13.3 -1.4 13.8 -1.4Q14.7 -1.4 15.3 -2Q15.8 -2.6 15.8 -3.6ZM22.5 -1H22.5V4H20.2V-8.8H22.5V-7.4H22.5Q23 -8.2 23.8 -8.6Q24.5 -9 25.4 -9Q27.1 -9 28.1 -7.8Q29 -6.6 29 -4.6Q29 -2.4 28 -1.1Q26.9 0.2 25.1 0.2Q24.2 0.2 23.6 -0.1Q23 -0.4 22.5 -1ZM22.5 -4.7V-3.8Q22.5 -2.8 23 -2.2Q23.6 -1.6 24.5 -1.6Q25.5 -1.6 26.1 -2.4Q26.7 -3.2 26.7 -4.6Q26.7 -5.9 26.2 -6.5Q25.7 -7.2 24.7 -7.2Q23.7 -7.2 23.1 -6.5Q22.5 -5.8 22.5 -4.7ZM30.9 0V-13H33.2V0ZM42.5 0H40.3V-1.2H40.3Q39.8 -0.5 39.2 -0.1Q38.5 0.2 37.7 0.2Q36.5 0.2 35.7 -0.5Q34.9 -1.2 34.9 -2.4Q34.9 -3.6 35.7 -4.3Q36.5 -5.1 38 -5.3L40.3 -5.6V-5.8Q40.3 -6.6 39.9 -7Q39.4 -7.3 38.7 -7.3Q38.1 -7.3 37.5 -7.1Q36.9 -6.8 36.4 -6.3L35.2 -7.5Q35.9 -8.2 36.8 -8.6Q37.7 -9 38.9 -9Q40.7 -9 41.6 -8.1Q42.5 -7.2 42.5 -5.4ZM40.3 -3.6V-4.1L38.5 -3.9Q37.7 -3.8 37.4 -3.5Q37 -3.2 37 -2.6Q37 -2.1 37.4 -1.8Q37.8 -1.4 38.3 -1.4Q39.2 -1.4 39.8 -2Q40.3 -2.6 40.3 -3.6ZM52.8 0H50.5V-5Q50.5 -6.1 50.1 -6.6Q49.7 -7.2 48.9 -7.2Q48.1 -7.2 47.5 -6.6Q47 -5.9 47 -5V0H44.7V-8.8H47V-7.4H47Q47.5 -8.2 48.2 -8.6Q49 -9 49.9 -9Q51.3 -9 52 -8Q52.8 -7.1 52.8 -5.4ZM61 -1.3Q60.5 -0.5 59.8 -0.2Q59.1 0.2 58.2 0.2Q56.5 0.2 55.5 -1Q54.5 -2.1 54.5 -4.2Q54.5 -6.4 55.6 -7.7Q56.7 -9 58.5 -9Q59.4 -9 60 -8.6Q60.6 -8.3 61 -7.7H61V-13H63.3V0H61V-1.3ZM56.8 -4.3Q56.8 -3 57.4 -2.3Q57.9 -1.6 58.9 -1.6Q59.9 -1.6 60.5 -2.3Q61 -3 61 -4.2V-5Q61 -5.9 60.5 -6.6Q59.9 -7.2 59 -7.2Q58 -7.2 57.4 -6.4Q56.8 -5.6 56.8 -4.3ZM65.7 0V-8.8H68V0ZM78.6 0H75.8L72.7 -4.3H72.6V0H70.3V-13H72.6V-4.8H72.7L75.6 -8.8H78.4L74.9 -4.6ZM82.5 -12.3 82.2 -3.8H80.4L80.1 -12.3ZM81.3 0.2Q80.7 0.2 80.3 -0.2Q79.9 -0.6 79.9 -1.1Q79.9 -1.7 80.3 -2.1Q80.7 -2.5 81.3 -2.5Q81.9 -2.5 82.3 -2.1Q82.7 -1.7 82.7 -1.1Q82.7 -0.6 82.3 -0.2Q81.9 0.2 81.3 0.2Z",84],alt:["M8 0H6.6L5 -2.7Q4.6 -3.4 4.2 -3.7Q3.9 -3.9 3.5 -3.9H2.4V0H1.2V-9.5H4.1Q5.4 -9.5 6.2 -8.9Q7 -8.2 7 -6.9Q7 -5.9 6.5 -5.2Q6 -4.6 5.1 -4.2V-4.2Q5.4 -4 5.6 -3.8Q5.8 -3.6 6.1 -3.2ZM2.4 -8.5V-4.9H3.9Q4.7 -4.9 5.3 -5.4Q5.8 -6 5.8 -6.8Q5.8 -7.6 5.3 -8Q4.8 -8.5 3.9 -8.5ZM14.1 0H13V-1H12.9Q12.6 -0.4 12.1 -0.1Q11.6 0.2 10.9 0.2Q9.9 0.2 9.3 -0.4Q8.7 -1 8.7 -1.9Q8.7 -2.7 9.3 -3.3Q9.9 -3.9 11 -4L13 -4.3V-4.5Q13 -5.3 12.6 -5.7Q12.2 -6 11.5 -6Q11 -6 10.5 -5.8Q10 -5.6 9.6 -5.2L8.9 -5.8Q9.5 -6.4 10.1 -6.7Q10.8 -7 11.6 -7Q12.8 -7 13.5 -6.3Q14.1 -5.7 14.1 -4.4ZM13 -2.8V-3.4L11.3 -3.2Q10.6 -3.1 10.2 -2.8Q9.9 -2.5 9.9 -2Q9.9 -1.4 10.2 -1.1Q10.6 -0.8 11.1 -0.8Q11.9 -0.8 12.4 -1.3Q13 -1.9 13 -2.8ZM16.2 0V-10.1H17.3V0ZM19.5 0V-10.1H20.6V0ZM23.3 -8.4Q23 -8.4 22.8 -8.6Q22.5 -8.8 22.5 -9.2Q22.5 -9.5 22.8 -9.7Q23 -10 23.3 -10Q23.7 -10 23.9 -9.7Q24.1 -9.5 24.1 -9.2Q24.1 -8.8 23.9 -8.6Q23.7 -8.4 23.3 -8.4ZM23.9 0H22.8V-6.8H23.9ZM32.6 0.2Q31 0.2 30.1 -0.8Q29.2 -1.7 29.2 -3.3Q29.2 -5 30.2 -6Q31.1 -7 32.7 -7Q34.3 -7 35.1 -6Q36 -5.1 36 -3.4Q36 -1.8 35.1 -0.8Q34.1 0.2 32.6 0.2ZM32.7 -0.8Q33.7 -0.8 34.3 -1.5Q34.8 -2.2 34.8 -3.4Q34.8 -4.6 34.3 -5.3Q33.7 -6 32.7 -6Q31.6 -6 31 -5.3Q30.4 -4.6 30.4 -3.4Q30.4 -2.2 31 -1.5Q31.6 -0.8 32.7 -0.8ZM43.2 -6.8 40 1.3Q39.6 2.3 39 2.7Q38.5 3.2 37.7 3.2Q37.5 3.2 37.3 3.2Q37.1 3.1 36.9 3.1L37.2 2.1Q37.3 2.2 37.4 2.2Q37.5 2.2 37.6 2.2Q38.1 2.2 38.3 2Q38.6 1.8 38.8 1.4L39.4 -0L36.7 -6.8H38L39.8 -1.7Q39.8 -1.6 39.8 -1.5Q39.9 -1.3 39.9 -1.1H40Q40 -1.2 40 -1.3Q40.1 -1.5 40.1 -1.6L42 -6.8ZM49.9 0H48.7V-1.1H48.7Q48.4 -0.5 47.8 -0.1Q47.3 0.2 46.6 0.2Q45.4 0.2 44.8 -0.6Q44.2 -1.3 44.2 -2.7V-6.8H45.3V-2.9Q45.3 -1.8 45.7 -1.3Q46.1 -0.8 46.9 -0.8Q47.7 -0.8 48.2 -1.4Q48.7 -2 48.7 -2.9V-6.8H49.9ZM57.7 0H56.6V-3.9Q56.6 -5 56.2 -5.5Q55.8 -6 55 -6Q54.2 -6 53.7 -5.4Q53.2 -4.8 53.2 -3.9V0H52V-6.8H53.2V-5.7H53.2Q53.6 -6.3 54.1 -6.6Q54.7 -7 55.4 -7Q56.5 -7 57.1 -6.2Q57.7 -5.5 57.7 -4.2ZM65.3 0H64.1V-1.1H64.1Q63.8 -0.5 63.3 -0.1Q62.7 0.2 62 0.2Q60.8 0.2 60.2 -0.6Q59.6 -1.3 59.6 -2.7V-6.8H60.7V-2.9Q60.7 -1.8 61.1 -1.3Q61.5 -0.8 62.3 -0.8Q63.1 -0.8 63.6 -1.4Q64.1 -2 64.1 -2.9V-6.8H65.3Z",66.4],rozet:null,w:156,simge:{d:"M3 16v-5.500L6 5h8.500l3 5.500H21V16h-1.500M3 10.500h14.500M10.500 5v5.500M9 16h5.500M4.1 16.5a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0zM14.6 16.5a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0z",dolu:0},genis:[782,267],adres:null,dar:[430,600]},{id:"oda2",tur:"kart",ad:"REDLINE",altyazi:"Motor simülatörü",detay:"İsteyen motor sürer, isteyen araba, hepsi aynı odada. Motorda tek teker kaldırılır, arabada el freni çekilir.",ust:"oda",kume:"oda",renk:["#ff6879","#ff8e54"],yazi:["M11 0H8.3L6.5 -3.2Q6 -4.1 5.6 -4.4Q5.3 -4.7 4.7 -4.7H3.8V0H1.4V-12.3H5.6Q7.6 -12.3 8.7 -11.4Q9.8 -10.5 9.8 -8.8Q9.8 -7.6 9.1 -6.7Q8.4 -5.8 7.2 -5.4V-5.4Q7.7 -5.2 8.1 -4.7Q8.5 -4.3 8.8 -3.7ZM3.8 -10.4V-6.5H5.2Q6.2 -6.5 6.8 -7.1Q7.4 -7.7 7.4 -8.6Q7.4 -9.5 6.8 -10Q6.3 -10.4 5.3 -10.4ZM19.6 0H12.5V-12.3H19.3V-10.3H14.8V-7.2H19V-5.2H14.8V-1.9H19.6ZM21.6 0V-12.3H25.6Q28.9 -12.3 30.5 -10.8Q32.2 -9.3 32.2 -6.3Q32.2 -3.4 30.4 -1.7Q28.6 0 25.6 0ZM23.9 -10.3V-1.9H25.5Q27.5 -1.9 28.6 -3.1Q29.7 -4.2 29.7 -6.2Q29.7 -8.2 28.6 -9.3Q27.5 -10.3 25.5 -10.3ZM41.2 0H34.2V-12.3H36.6V-2H41.2ZM45.2 0H42.9V-12.3H45.2ZM58.7 0H56.3L50.8 -8.3Q50.6 -8.6 50.5 -8.9Q50.4 -9.1 50.3 -9.3H50.3Q50.3 -9 50.3 -8.5Q50.3 -8 50.3 -7.4V0H48.1V-12.3H50.7L56 -4.1Q56.2 -3.9 56.3 -3.6Q56.4 -3.4 56.6 -3.2H56.6Q56.6 -3.4 56.5 -3.8Q56.5 -4.3 56.5 -4.9V-12.3H58.7ZM68.7 0H61.6V-12.3H68.4V-10.3H63.9V-7.2H68.1V-5.2H63.9V-1.9H68.7Z",69.3],alt:["M11 0H9.8V-6.4Q9.8 -6.7 9.9 -7.2Q9.9 -7.6 9.9 -8.2H9.9Q9.8 -7.9 9.8 -7.6Q9.7 -7.4 9.6 -7.3L6.4 0H5.8L2.6 -7.2Q2.5 -7.4 2.5 -7.6Q2.4 -7.9 2.3 -8.2H2.3Q2.3 -7.9 2.3 -7.4Q2.3 -7 2.3 -6.3V0H1.2V-9.5H2.8L5.7 -2.9Q5.8 -2.6 5.9 -2.3Q6 -2 6.1 -1.8H6.1Q6.3 -2.2 6.4 -2.5Q6.5 -2.8 6.6 -3L9.5 -9.5H11ZM16.2 0.2Q14.7 0.2 13.8 -0.8Q12.9 -1.7 12.9 -3.3Q12.9 -5 13.8 -6Q14.7 -7 16.3 -7Q17.9 -7 18.7 -6Q19.6 -5.1 19.6 -3.4Q19.6 -1.8 18.7 -0.8Q17.7 0.2 16.2 0.2ZM16.3 -0.8Q17.3 -0.8 17.9 -1.5Q18.4 -2.2 18.4 -3.4Q18.4 -4.6 17.9 -5.3Q17.3 -6 16.3 -6Q15.2 -6 14.6 -5.3Q14 -4.6 14 -3.4Q14 -2.2 14.6 -1.5Q15.2 -0.8 16.3 -0.8ZM24.6 -0.1Q24.3 0 24.1 0.1Q23.8 0.1 23.4 0.1Q22.6 0.1 22.1 -0.3Q21.7 -0.8 21.7 -1.7V-5.8H20.5V-6.8H21.7V-8.5L22.8 -8.8V-6.8H24.5V-5.8H22.8V-1.8Q22.8 -1.3 23 -1Q23.2 -0.8 23.6 -0.8Q23.8 -0.8 24 -0.8Q24.2 -0.9 24.3 -1ZM28.8 0.2Q27.3 0.2 26.4 -0.8Q25.5 -1.7 25.5 -3.3Q25.5 -5 26.5 -6Q27.4 -7 29 -7Q30.5 -7 31.4 -6Q32.2 -5.1 32.2 -3.4Q32.2 -1.8 31.3 -0.8Q30.4 0.2 28.8 0.2ZM28.9 -0.8Q30 -0.8 30.5 -1.5Q31.1 -2.2 31.1 -3.4Q31.1 -4.6 30.5 -5.3Q30 -6 28.9 -6Q27.9 -6 27.3 -5.3Q26.7 -4.6 26.7 -3.4Q26.7 -2.2 27.3 -1.5Q27.9 -0.8 28.9 -0.8ZM37.4 -5.8Q37.2 -5.9 37.1 -5.9Q37 -5.9 36.8 -5.9Q36 -5.9 35.6 -5.2Q35.1 -4.5 35.1 -3.5V0H34V-6.8H35.1V-5.5H35.1Q35.3 -6.2 35.8 -6.5Q36.3 -6.9 36.9 -6.9Q37.1 -6.9 37.3 -6.9Q37.4 -6.9 37.6 -6.8ZM41.8 -0.6 42.4 -1.4Q42.8 -1.1 43.2 -0.9Q43.6 -0.8 44.1 -0.8Q44.8 -0.8 45.2 -1Q45.5 -1.3 45.5 -1.8Q45.5 -2.2 45.2 -2.5Q44.9 -2.8 44.2 -2.9Q42.9 -3.3 42.5 -3.8Q42 -4.3 42 -5Q42 -5.8 42.6 -6.4Q43.3 -7 44.4 -7Q45 -7 45.5 -6.8Q46 -6.6 46.5 -6.3L45.9 -5.5Q45.5 -5.8 45.1 -5.9Q44.7 -6 44.4 -6Q43.7 -6 43.4 -5.8Q43 -5.5 43 -5.1Q43 -4.6 43.4 -4.4Q43.7 -4.2 44.5 -4Q45.6 -3.7 46.1 -3.2Q46.6 -2.7 46.6 -1.9Q46.6 -0.9 45.9 -0.4Q45.2 0.2 44.1 0.2Q43.4 0.2 42.8 -0Q42.3 -0.2 41.8 -0.6ZM48.8 -8.4Q48.5 -8.4 48.2 -8.6Q48 -8.8 48 -9.2Q48 -9.5 48.2 -9.7Q48.5 -10 48.8 -10Q49.2 -10 49.4 -9.7Q49.6 -9.5 49.6 -9.2Q49.6 -8.8 49.4 -8.6Q49.2 -8.4 48.8 -8.4ZM49.4 0H48.2V-6.8H49.4ZM61.2 0H60.1V-3.9Q60.1 -5 59.8 -5.5Q59.4 -6 58.6 -6Q57.9 -6 57.4 -5.4Q56.9 -4.8 56.9 -3.9V0H55.8V-4Q55.8 -5 55.4 -5.5Q55.1 -6 54.3 -6Q53.6 -6 53.1 -5.4Q52.7 -4.8 52.7 -3.9V0H51.5V-6.8H52.7V-5.7H52.7Q53.1 -6.3 53.6 -6.7Q54.1 -7 54.8 -7Q55.5 -7 56 -6.6Q56.5 -6.2 56.7 -5.6Q57.1 -6.3 57.7 -6.6Q58.2 -7 59 -7Q60.1 -7 60.7 -6.3Q61.2 -5.6 61.2 -4.2ZM68.8 0H67.7V-1.1H67.6Q67.3 -0.5 66.8 -0.1Q66.2 0.2 65.5 0.2Q64.3 0.2 63.7 -0.6Q63.1 -1.3 63.1 -2.7V-6.8H64.2V-2.9Q64.2 -1.8 64.6 -1.3Q65 -0.8 65.9 -0.8Q66.6 -0.8 67.2 -1.4Q67.7 -2 67.7 -2.9V-6.8H68.8ZM67.3 -8.1Q67 -8.1 66.8 -8.3Q66.6 -8.5 66.6 -8.7Q66.6 -9 66.8 -9.2Q67 -9.4 67.3 -9.4Q67.5 -9.4 67.7 -9.2Q67.9 -9 67.9 -8.7Q67.9 -8.5 67.7 -8.3Q67.6 -8.1 67.3 -8.1ZM64.7 -8.1Q64.4 -8.1 64.2 -8.3Q64 -8.5 64 -8.7Q64 -9 64.2 -9.2Q64.4 -9.4 64.7 -9.4Q65 -9.4 65.2 -9.2Q65.4 -9 65.4 -8.7Q65.4 -8.5 65.2 -8.3Q65 -8.1 64.7 -8.1ZM71 0V-10.1H72.1V0ZM79.1 0H78V-1H78Q77.6 -0.4 77.1 -0.1Q76.6 0.2 75.9 0.2Q74.9 0.2 74.3 -0.4Q73.8 -1 73.8 -1.9Q73.8 -2.7 74.4 -3.3Q74.9 -3.9 76.1 -4L78 -4.3V-4.5Q78 -5.3 77.6 -5.7Q77.2 -6 76.5 -6Q76 -6 75.5 -5.8Q75 -5.6 74.6 -5.2L73.9 -5.8Q74.5 -6.4 75.1 -6.7Q75.8 -7 76.6 -7Q77.8 -7 78.5 -6.3Q79.1 -5.7 79.1 -4.4ZM78 -2.8V-3.4L76.3 -3.2Q75.6 -3.1 75.2 -2.8Q74.9 -2.5 74.9 -2Q74.9 -1.4 75.2 -1.1Q75.6 -0.8 76.1 -0.8Q77 -0.8 77.5 -1.3Q78 -1.9 78 -2.8ZM84.5 -0.1Q84.2 0 83.9 0.1Q83.6 0.1 83.3 0.1Q82.5 0.1 82 -0.3Q81.5 -0.8 81.5 -1.7V-5.8H80.4V-6.8H81.5V-8.5L82.7 -8.8V-6.8H84.4V-5.8H82.7V-1.8Q82.7 -1.3 82.9 -1Q83.1 -0.8 83.5 -0.8Q83.7 -0.8 83.9 -0.8Q84 -0.9 84.2 -1ZM88.7 0.2Q87.2 0.2 86.3 -0.8Q85.4 -1.7 85.4 -3.3Q85.4 -5 86.3 -6Q87.3 -7 88.9 -7Q90.4 -7 91.3 -6Q92.1 -5.1 92.1 -3.4Q92.1 -1.8 91.2 -0.8Q90.3 0.2 88.7 0.2ZM88.8 -0.8Q89.8 -0.8 90.4 -1.5Q91 -2.2 91 -3.4Q91 -4.6 90.4 -5.3Q89.8 -6 88.8 -6Q87.8 -6 87.2 -5.3Q86.5 -4.6 86.5 -3.4Q86.5 -2.2 87.2 -1.5Q87.8 -0.8 88.8 -0.8ZM90 -8.1Q89.7 -8.1 89.5 -8.3Q89.3 -8.5 89.3 -8.7Q89.3 -9 89.5 -9.2Q89.7 -9.4 90 -9.4Q90.3 -9.4 90.5 -9.2Q90.7 -9 90.7 -8.7Q90.7 -8.5 90.5 -8.3Q90.3 -8.1 90 -8.1ZM87.4 -8.1Q87.1 -8.1 86.9 -8.3Q86.7 -8.5 86.7 -8.7Q86.7 -9 86.9 -9.2Q87.1 -9.4 87.4 -9.4Q87.7 -9.4 87.9 -9.2Q88.1 -9 88.1 -8.7Q88.1 -8.5 87.9 -8.3Q87.7 -8.1 87.4 -8.1ZM97.2 -5.8Q97.1 -5.9 97 -5.9Q96.9 -5.9 96.7 -5.9Q95.9 -5.9 95.4 -5.2Q95 -4.5 95 -3.5V0H93.8V-6.8H95V-5.5H95Q95.2 -6.2 95.7 -6.5Q96.2 -6.9 96.8 -6.9Q97 -6.9 97.2 -6.9Q97.3 -6.9 97.5 -6.8ZM104.2 0H103V-1.1H103Q102.7 -0.5 102.1 -0.1Q101.6 0.2 100.9 0.2Q99.7 0.2 99.1 -0.6Q98.5 -1.3 98.5 -2.7V-6.8H99.6V-2.9Q99.6 -1.8 100 -1.3Q100.4 -0.8 101.2 -0.8Q102 -0.8 102.5 -1.4Q103 -2 103 -2.9V-6.8H104.2ZM102.6 -8.1Q102.4 -8.1 102.2 -8.3Q102 -8.5 102 -8.7Q102 -9 102.2 -9.2Q102.3 -9.4 102.6 -9.4Q102.9 -9.4 103.1 -9.2Q103.3 -9 103.3 -8.7Q103.3 -8.5 103.1 -8.3Q102.9 -8.1 102.6 -8.1ZM100.1 -8.1Q99.8 -8.1 99.6 -8.3Q99.4 -8.5 99.4 -8.7Q99.4 -9 99.6 -9.2Q99.8 -9.4 100 -9.4Q100.3 -9.4 100.5 -9.2Q100.7 -9 100.7 -8.7Q100.7 -8.5 100.5 -8.3Q100.3 -8.1 100.1 -8.1Z",105.2],rozet:null,w:177,simge:{d:"M2.0 15.5a3.5 3.5 0 1 0 7.0 0a3.5 3.5 0 1 0 -7.0 0zM15.0 15.5a3.5 3.5 0 1 0 7.0 0a3.5 3.5 0 1 0 -7.0 0zM5.500 15.500L9 10.500h6l-3 5H5.500M13 6.500h3l2.500 9M6.500 9.500h3",dolu:0},genis:[1148,313.3],adres:null,dar:[108.5,651]},{id:"oda3",tur:"kart",ad:"F-16",altyazi:"Uçak savaşı",detay:"Uçakla hava savaşı. Dalga dalga düşman uçağı gelir, köprüyü ve kendini korursun.",ust:"oda",kume:"oda",renk:["#ff6869","#ff9a54"],yazi:["M8.2 -10.3H3.8V-6.9H7.9V-5H3.8V0H1.4V-12.3H8.2ZM10 -3.9V-5.6H14.7V-3.9ZM21.2 0H19V-9.7Q18.5 -9.4 17.9 -9.1Q17.2 -8.9 16.6 -8.7L16 -10.5Q17.1 -10.8 18.1 -11.4Q19.2 -11.9 19.9 -12.5H21.2ZM32.1 -4Q32.1 -2.2 31 -1Q29.9 0.2 28.1 0.2Q26.1 0.2 25 -1.2Q23.9 -2.7 23.9 -5.5Q23.9 -7.1 24.3 -8.4Q24.6 -9.8 25.4 -10.8Q26.1 -11.6 27 -12Q27.8 -12.5 29 -12.5Q29.8 -12.5 30.6 -12.1Q31.3 -11.8 32 -11.1L30.6 -9.9Q30.3 -10.3 29.9 -10.5Q29.5 -10.7 28.9 -10.7Q28.3 -10.7 27.9 -10.4Q27.4 -10.2 27 -9.7Q26.6 -9.2 26.4 -8.4Q26.1 -7.6 26.1 -6.6H26.2Q26.7 -7.2 27.3 -7.5Q28 -7.8 28.8 -7.8Q30.3 -7.8 31.2 -6.8Q32.1 -5.7 32.1 -4ZM30 -3.9Q30 -4.9 29.5 -5.5Q29 -6.1 28.2 -6.1Q27.3 -6.1 26.7 -5.4Q26.2 -4.8 26.2 -3.9Q26.2 -2.9 26.7 -2.3Q27.3 -1.6 28.1 -1.6Q29 -1.6 29.5 -2.2Q30 -2.8 30 -3.9Z",33],alt:["M8.2 -3.8Q8.2 -1.9 7.3 -0.9Q6.4 0.2 4.6 0.2Q2.9 0.2 2 -0.8Q1.1 -1.8 1.1 -3.7V-9.5H2.3V-3.8Q2.3 -2.3 2.9 -1.6Q3.5 -0.9 4.7 -0.9Q5.9 -0.9 6.5 -1.6Q7.1 -2.3 7.1 -3.7V-9.5H8.2ZM15.3 -0.5Q14.9 -0.2 14.4 0Q13.9 0.2 13.3 0.2Q11.8 0.2 10.9 -0.7Q10 -1.6 10 -3.3Q10 -4.9 10.9 -5.9Q11.8 -7 13.4 -7Q14 -7 14.5 -6.8Q15 -6.7 15.5 -6.3L15 -5.5Q14.6 -5.8 14.2 -5.9Q13.9 -6 13.4 -6Q12.3 -6 11.7 -5.3Q11.1 -4.5 11.1 -3.4Q11.1 -2.1 11.8 -1.5Q12.4 -0.8 13.4 -0.8Q13.7 -0.8 14.1 -0.9Q14.4 -1 14.8 -1.3ZM13.3 0V0.7Q13.9 0.7 14.2 1Q14.6 1.2 14.6 1.7Q14.6 2.3 14.1 2.6Q13.6 2.9 12.9 2.9Q12.6 2.9 12.5 2.9Q12.4 2.9 12.2 2.8L12.3 2.3Q12.4 2.3 12.6 2.3Q12.7 2.3 12.8 2.3Q13.2 2.3 13.5 2.1Q13.7 2 13.7 1.7Q13.7 1.4 13.5 1.3Q13.3 1.2 12.8 1.2Q12.8 1.2 12.7 1.2Q12.7 1.2 12.6 1.2V0ZM21.7 0H20.6V-1H20.5Q20.2 -0.4 19.7 -0.1Q19.1 0.2 18.5 0.2Q17.5 0.2 16.9 -0.4Q16.3 -1 16.3 -1.9Q16.3 -2.7 16.9 -3.3Q17.5 -3.9 18.6 -4L20.6 -4.3V-4.5Q20.6 -5.3 20.2 -5.7Q19.8 -6 19.1 -6Q18.6 -6 18.1 -5.8Q17.6 -5.6 17.2 -5.2L16.5 -5.8Q17.1 -6.4 17.7 -6.7Q18.4 -7 19.2 -7Q20.4 -7 21.1 -6.3Q21.7 -5.7 21.7 -4.4ZM20.6 -2.8V-3.4L18.9 -3.2Q18.2 -3.1 17.8 -2.8Q17.4 -2.5 17.4 -2Q17.4 -1.4 17.8 -1.1Q18.1 -0.8 18.7 -0.8Q19.5 -0.8 20 -1.3Q20.6 -1.9 20.6 -2.8ZM29.4 0H27.9L24.9 -3.3H24.9V0H23.7V-10.1H24.9V-3.7H24.9L27.7 -6.8H29.2L26.1 -3.5ZM33.6 -0.6 34.2 -1.4Q34.6 -1.1 35 -0.9Q35.4 -0.8 35.9 -0.8Q36.6 -0.8 37 -1Q37.3 -1.3 37.3 -1.8Q37.3 -2.2 37 -2.5Q36.7 -2.8 36 -2.9Q34.7 -3.3 34.3 -3.8Q33.8 -4.3 33.8 -5Q33.8 -5.8 34.4 -6.4Q35.1 -7 36.2 -7Q36.7 -7 37.3 -6.8Q37.8 -6.6 38.2 -6.3L37.7 -5.5Q37.3 -5.8 36.9 -5.9Q36.5 -6 36.1 -6Q35.5 -6 35.2 -5.8Q34.8 -5.5 34.8 -5.1Q34.8 -4.6 35.2 -4.4Q35.5 -4.2 36.3 -4Q37.4 -3.7 37.9 -3.2Q38.4 -2.7 38.4 -1.9Q38.4 -0.9 37.7 -0.4Q37 0.2 35.9 0.2Q35.2 0.2 34.6 -0Q34 -0.2 33.6 -0.6ZM44.9 0H43.7V-1H43.7Q43.4 -0.4 42.8 -0.1Q42.3 0.2 41.7 0.2Q40.7 0.2 40.1 -0.4Q39.5 -1 39.5 -1.9Q39.5 -2.7 40.1 -3.3Q40.7 -3.9 41.8 -4L43.7 -4.3V-4.5Q43.7 -5.3 43.3 -5.7Q43 -6 42.3 -6Q41.8 -6 41.3 -5.8Q40.8 -5.6 40.4 -5.2L39.7 -5.8Q40.2 -6.4 40.9 -6.7Q41.6 -7 42.4 -7Q43.6 -7 44.2 -6.3Q44.9 -5.7 44.9 -4.4ZM43.7 -2.8V-3.4L42.1 -3.2Q41.4 -3.1 41 -2.8Q40.6 -2.5 40.6 -2Q40.6 -1.4 41 -1.1Q41.3 -0.8 41.8 -0.8Q42.7 -0.8 43.2 -1.3Q43.7 -1.9 43.7 -2.8ZM52.3 -6.8 49.6 0H48.5L45.9 -6.8H47.2L48.9 -1.9Q49 -1.6 49 -1.4Q49.1 -1.2 49.1 -1H49.1Q49.2 -1.2 49.2 -1.5Q49.3 -1.7 49.4 -1.9L51.1 -6.8ZM58.3 0H57.2V-1H57.2Q56.8 -0.4 56.3 -0.1Q55.8 0.2 55.1 0.2Q54.2 0.2 53.6 -0.4Q53 -1 53 -1.9Q53 -2.7 53.6 -3.3Q54.2 -3.9 55.3 -4L57.2 -4.3V-4.5Q57.2 -5.3 56.8 -5.7Q56.4 -6 55.8 -6Q55.2 -6 54.8 -5.8Q54.3 -5.6 53.9 -5.2L53.2 -5.8Q53.7 -6.4 54.4 -6.7Q55 -7 55.8 -7Q57.1 -7 57.7 -6.3Q58.3 -5.7 58.3 -4.4ZM57.2 -2.8V-3.4L55.6 -3.2Q54.8 -3.1 54.5 -2.8Q54.1 -2.5 54.1 -2Q54.1 -1.4 54.5 -1.1Q54.8 -0.8 55.3 -0.8Q56.2 -0.8 56.7 -1.3Q57.2 -1.9 57.2 -2.8ZM59.8 -0.6 60.4 -1.4Q60.8 -1.1 61.2 -0.9Q61.6 -0.8 62.2 -0.8Q62.8 -0.8 63.2 -1Q63.5 -1.3 63.5 -1.8Q63.5 -2.2 63.2 -2.5Q62.9 -2.8 62.2 -2.9Q60.9 -3.3 60.5 -3.8Q60 -4.3 60 -5Q60 -5.8 60.6 -6.4Q61.3 -7 62.4 -7Q63 -7 63.5 -6.8Q64 -6.6 64.5 -6.3L63.9 -5.5Q63.5 -5.8 63.1 -5.9Q62.8 -6 62.4 -6Q61.7 -6 61.4 -5.8Q61 -5.5 61 -5.1Q61 -4.6 61.4 -4.4Q61.7 -4.2 62.5 -4Q63.6 -3.7 64.1 -3.2Q64.6 -2.7 64.6 -1.9Q64.6 -0.9 63.9 -0.4Q63.3 0.2 62.1 0.2Q61.4 0.2 60.9 -0Q60.3 -0.2 59.8 -0.6ZM62.6 0V0.7Q63.1 0.7 63.5 1Q63.8 1.2 63.8 1.7Q63.8 2.3 63.4 2.6Q62.9 2.9 62.1 2.9Q61.9 2.9 61.8 2.9Q61.7 2.9 61.5 2.8L61.5 2.3Q61.7 2.3 61.8 2.3Q61.9 2.3 62 2.3Q62.5 2.3 62.7 2.1Q62.9 2 62.9 1.7Q62.9 1.4 62.7 1.3Q62.5 1.2 62.1 1.2Q62.1 1.2 62 1.2Q61.9 1.2 61.8 1.2V0ZM66.2 0V-6.8H67.4V0Z",68.5],rozet:null,w:140,simge:{d:"M12 2.500l1.500 6.500 7.500 5v2l-7.500-2-.500 5 2.500 2h-7l2.500-2-.500-5L3 16v-2l7.500-5z",dolu:0},genis:[1160,393.4],adres:null,dar:[430,665]},{id:"oda4",tur:"kart",ad:"Amiral Battı",altyazi:"Gemi batırma",detay:"Teknelerini koya saklar, rakibinkini bulmaya çalışırsın. Vuran bir kez daha atar. Rakip yoksa bilgisayar oynar.",ust:"oda",kume:"oda",renk:["#ff7868","#ffa754"],yazi:["M0.1 0 4.6 -12.3H7.3L11.8 0H9.3L8.3 -2.8H3.6L2.6 0ZM4.1 -4.7H7.7L6.2 -9.3Q6.1 -9.5 6.1 -9.7Q6 -9.9 6 -10.1H5.9Q5.9 -9.9 5.8 -9.7Q5.8 -9.5 5.7 -9.3ZM26.5 0H24.3V-5Q24.3 -6.1 23.9 -6.6Q23.5 -7.2 22.7 -7.2Q22 -7.2 21.5 -6.5Q21 -5.9 21 -4.9V0H18.7V-5.1Q18.7 -6.1 18.3 -6.7Q17.9 -7.2 17.1 -7.2Q16.4 -7.2 15.9 -6.6Q15.4 -5.9 15.4 -4.9V0H13.1V-8.8H15.4V-7.5H15.4Q15.9 -8.2 16.6 -8.6Q17.3 -9 18.2 -9Q19.1 -9 19.8 -8.5Q20.4 -8.1 20.7 -7.4Q21.2 -8.2 22 -8.6Q22.7 -9 23.7 -9Q25.1 -9 25.8 -8.1Q26.5 -7.2 26.5 -5.4ZM29.9 -10.2Q29.3 -10.2 28.9 -10.6Q28.5 -11 28.5 -11.5Q28.5 -12.1 28.9 -12.5Q29.3 -12.9 29.9 -12.9Q30.6 -12.9 30.9 -12.5Q31.3 -12.1 31.3 -11.5Q31.3 -11 30.9 -10.6Q30.6 -10.2 29.9 -10.2ZM31.1 0H28.8V-8.8H31.1ZM38.6 -6.8Q38.4 -6.9 38.2 -6.9Q38 -6.9 37.8 -6.9Q36.8 -6.9 36.3 -6.2Q35.7 -5.5 35.7 -4.3V0H33.5V-8.8H35.7V-7.1H35.8Q36.1 -8 36.7 -8.5Q37.3 -8.9 38.1 -8.9Q38.3 -8.9 38.5 -8.9Q38.8 -8.8 39 -8.8ZM47.2 0H45V-1.2H45Q44.5 -0.5 43.8 -0.1Q43.2 0.2 42.3 0.2Q41.2 0.2 40.4 -0.5Q39.6 -1.2 39.6 -2.4Q39.6 -3.6 40.4 -4.3Q41.2 -5.1 42.7 -5.3L45 -5.6V-5.8Q45 -6.6 44.6 -7Q44.1 -7.3 43.4 -7.3Q42.8 -7.3 42.2 -7.1Q41.6 -6.8 41.1 -6.3L39.9 -7.5Q40.6 -8.2 41.5 -8.6Q42.4 -9 43.6 -9Q45.4 -9 46.3 -8.1Q47.2 -7.2 47.2 -5.4ZM45 -3.6V-4.1L43.2 -3.9Q42.4 -3.8 42.1 -3.5Q41.7 -3.2 41.7 -2.6Q41.7 -2.1 42.1 -1.8Q42.4 -1.4 43 -1.4Q43.9 -1.4 44.5 -2Q45 -2.6 45 -3.6ZM49.4 0V-13H51.7V0ZM58.9 0V-12.3H63Q65 -12.3 66 -11.5Q67 -10.7 67 -9.3Q67 -8.3 66.5 -7.6Q65.9 -6.8 65 -6.5V-6.5Q66.2 -6.3 66.8 -5.5Q67.5 -4.8 67.5 -3.6Q67.5 -2 66.4 -1Q65.2 0 63.2 0ZM61.2 -10.4V-7.2H62.5Q63.5 -7.2 64 -7.6Q64.6 -8.1 64.6 -8.9Q64.6 -9.7 64.1 -10.1Q63.6 -10.4 62.6 -10.4ZM61.2 -5.4V-1.8H62.8Q63.9 -1.8 64.5 -2.3Q65.1 -2.8 65.1 -3.6Q65.1 -4.5 64.5 -4.9Q63.9 -5.4 62.8 -5.4ZM76.3 0H74.1V-1.2H74.1Q73.7 -0.5 73 -0.1Q72.3 0.2 71.5 0.2Q70.3 0.2 69.5 -0.5Q68.8 -1.2 68.8 -2.4Q68.8 -3.6 69.5 -4.3Q70.3 -5.1 71.9 -5.3L74.2 -5.6V-5.8Q74.2 -6.6 73.7 -7Q73.3 -7.3 72.6 -7.3Q71.9 -7.3 71.3 -7.1Q70.8 -6.8 70.2 -6.3L69.1 -7.5Q69.8 -8.2 70.7 -8.6Q71.6 -9 72.7 -9Q74.5 -9 75.4 -8.1Q76.3 -7.2 76.3 -5.4ZM74.2 -3.6V-4.1L72.3 -3.9Q71.6 -3.8 71.2 -3.5Q70.9 -3.2 70.9 -2.6Q70.9 -2.1 71.2 -1.8Q71.6 -1.4 72.2 -1.4Q73.1 -1.4 73.6 -2Q74.2 -2.6 74.2 -3.6ZM83.8 -0.3Q83.4 -0.1 82.9 0.1Q82.4 0.2 81.8 0.2Q80.5 0.2 79.8 -0.5Q79.2 -1.1 79.2 -2.4V-7H77.7V-8.8H79.2V-10.9L81.4 -11.5V-8.8H83.5V-7H81.4V-2.5Q81.4 -2 81.6 -1.7Q81.8 -1.5 82.3 -1.5Q82.5 -1.5 82.7 -1.6Q82.9 -1.6 83.1 -1.8ZM90.4 -0.3Q90 -0.1 89.5 0.1Q89.1 0.2 88.5 0.2Q87.2 0.2 86.5 -0.5Q85.8 -1.1 85.8 -2.4V-7H84.4V-8.8H85.8V-10.9L88.1 -11.5V-8.8H90.2V-7H88.1V-2.5Q88.1 -2 88.3 -1.7Q88.5 -1.5 88.9 -1.5Q89.2 -1.5 89.4 -1.6Q89.6 -1.6 89.8 -1.8ZM91.9 0V-8.8H94.2V0Z",95.4],alt:["M8.4 -0.7Q7.7 -0.3 6.9 -0.1Q6.1 0.2 5.2 0.2Q3.1 0.2 1.8 -1.1Q0.6 -2.4 0.6 -4.6Q0.6 -6.9 2 -8.3Q3.3 -9.7 5.5 -9.7Q6.3 -9.7 7.1 -9.5Q7.8 -9.3 8.4 -8.8L7.9 -8Q7.3 -8.3 6.8 -8.5Q6.2 -8.6 5.5 -8.6Q3.9 -8.6 2.9 -7.6Q1.8 -6.6 1.8 -4.7Q1.8 -2.8 2.7 -1.9Q3.7 -0.9 5.3 -0.9Q5.9 -0.9 6.4 -1Q6.9 -1.1 7.3 -1.4V-3.9H5.2V-5H8.4ZM16 -3.1H11.2Q11.2 -2 11.8 -1.4Q12.3 -0.8 13.4 -0.8Q13.8 -0.8 14.3 -1Q14.8 -1.1 15.2 -1.4L15.8 -0.7Q15.2 -0.3 14.6 -0.1Q14 0.2 13.3 0.2Q11.7 0.2 10.9 -0.8Q10 -1.7 10 -3.3Q10 -4.9 10.9 -6Q11.8 -7 13.1 -7Q14.5 -7 15.2 -6.1Q16 -5.2 16 -3.7ZM14.8 -4.1Q14.8 -5 14.4 -5.5Q13.9 -6 13.1 -6Q12.4 -6 11.8 -5.5Q11.3 -4.9 11.2 -4.1ZM27.3 0H26.2V-3.9Q26.2 -5 25.8 -5.5Q25.5 -6 24.7 -6Q24 -6 23.5 -5.4Q23 -4.8 23 -3.9V0H21.9V-4Q21.9 -5 21.5 -5.5Q21.1 -6 20.3 -6Q19.6 -6 19.2 -5.4Q18.7 -4.8 18.7 -3.9V0H17.6V-6.8H18.7V-5.7H18.7Q19.1 -6.3 19.6 -6.7Q20.2 -7 20.9 -7Q21.6 -7 22.1 -6.6Q22.6 -6.2 22.8 -5.6Q23.2 -6.3 23.7 -6.6Q24.3 -7 25 -7Q26.2 -7 26.7 -6.3Q27.3 -5.6 27.3 -4.2ZM29.9 -8.4Q29.6 -8.4 29.3 -8.6Q29.1 -8.8 29.1 -9.2Q29.1 -9.5 29.3 -9.7Q29.6 -10 29.9 -10Q30.2 -10 30.5 -9.7Q30.7 -9.5 30.7 -9.2Q30.7 -8.8 30.5 -8.6Q30.2 -8.4 29.9 -8.4ZM30.4 0H29.3V-6.8H30.4ZM37.4 -0.9H37.4V0H36.3V-10.1H37.4V-5.6H37.4Q37.8 -6.3 38.4 -6.6Q39 -7 39.8 -7Q41.1 -7 41.8 -6Q42.6 -5.1 42.6 -3.6Q42.6 -1.9 41.7 -0.9Q40.9 0.2 39.5 0.2Q38.8 0.2 38.3 -0.1Q37.8 -0.4 37.4 -0.9ZM37.4 -3.7V-2.8Q37.4 -2 37.9 -1.4Q38.5 -0.8 39.3 -0.8Q40.3 -0.8 40.9 -1.5Q41.4 -2.3 41.4 -3.6Q41.4 -4.7 40.9 -5.4Q40.4 -6 39.5 -6Q38.5 -6 38 -5.4Q37.4 -4.7 37.4 -3.7ZM49.1 0H48V-1H48Q47.6 -0.4 47.1 -0.1Q46.6 0.2 45.9 0.2Q45 0.2 44.4 -0.4Q43.8 -1 43.8 -1.9Q43.8 -2.7 44.4 -3.3Q45 -3.9 46.1 -4L48 -4.3V-4.5Q48 -5.3 47.6 -5.7Q47.2 -6 46.6 -6Q46 -6 45.5 -5.8Q45.1 -5.6 44.6 -5.2L44 -5.8Q44.5 -6.4 45.2 -6.7Q45.8 -7 46.6 -7Q47.9 -7 48.5 -6.3Q49.1 -5.7 49.1 -4.4ZM48 -2.8V-3.4L46.3 -3.2Q45.6 -3.1 45.3 -2.8Q44.9 -2.5 44.9 -2Q44.9 -1.4 45.2 -1.1Q45.6 -0.8 46.1 -0.8Q47 -0.8 47.5 -1.3Q48 -1.9 48 -2.8ZM54.5 -0.1Q54.2 0 53.9 0.1Q53.7 0.1 53.3 0.1Q52.5 0.1 52 -0.3Q51.5 -0.8 51.5 -1.7V-5.8H50.4V-6.8H51.5V-8.5L52.7 -8.8V-6.8H54.4V-5.8H52.7V-1.8Q52.7 -1.3 52.9 -1Q53.1 -0.8 53.5 -0.8Q53.7 -0.8 53.9 -0.8Q54.1 -0.9 54.2 -1ZM55.9 0V-6.8H57V0ZM62.6 -5.8Q62.4 -5.9 62.3 -5.9Q62.2 -5.9 62.1 -5.9Q61.2 -5.9 60.8 -5.2Q60.3 -4.5 60.3 -3.5V0H59.2V-6.8H60.3V-5.5H60.3Q60.6 -6.2 61 -6.5Q61.5 -6.9 62.1 -6.9Q62.3 -6.9 62.5 -6.9Q62.7 -6.9 62.8 -6.8ZM73.7 0H72.5V-3.9Q72.5 -5 72.2 -5.5Q71.8 -6 71 -6Q70.3 -6 69.9 -5.4Q69.4 -4.8 69.4 -3.9V0H68.2V-4Q68.2 -5 67.9 -5.5Q67.5 -6 66.7 -6Q66 -6 65.5 -5.4Q65.1 -4.8 65.1 -3.9V0H64V-6.8H65.1V-5.7H65.1Q65.5 -6.3 66 -6.7Q66.5 -7 67.2 -7Q67.9 -7 68.4 -6.6Q69 -6.2 69.1 -5.6Q69.5 -6.3 70.1 -6.6Q70.7 -7 71.4 -7Q72.5 -7 73.1 -6.3Q73.7 -5.6 73.7 -4.2ZM80.5 0H79.4V-1H79.4Q79 -0.4 78.5 -0.1Q78 0.2 77.3 0.2Q76.4 0.2 75.8 -0.4Q75.2 -1 75.2 -1.9Q75.2 -2.7 75.8 -3.3Q76.4 -3.9 77.5 -4L79.4 -4.3V-4.5Q79.4 -5.3 79 -5.7Q78.6 -6 78 -6Q77.4 -6 76.9 -5.8Q76.5 -5.6 76 -5.2L75.4 -5.8Q75.9 -6.4 76.6 -6.7Q77.2 -7 78 -7Q79.3 -7 79.9 -6.3Q80.5 -5.7 80.5 -4.4ZM79.4 -2.8V-3.4L77.7 -3.2Q77 -3.1 76.7 -2.8Q76.3 -2.5 76.3 -2Q76.3 -1.4 76.6 -1.1Q77 -0.8 77.5 -0.8Q78.4 -0.8 78.9 -1.3Q79.4 -1.9 79.4 -2.8Z",81.5],rozet:null,w:167,simge:{d:"M3 14.500h18L18.500 20h-13zM6.500 14.500V10H14l2.500 4.500M10 10V5.500h4.500",dolu:0},genis:[1118,471.7],adres:null,dar:[95.5,716]},{id:"spor",tur:"kart",ad:"Spor salonu",altyazi:"Top ve raket",detay:"Evin yanındaki spor salonu.",ust:"d",kume:"spor",renk:["#ffa450","#ffda3d"],yazi:["M0.6 -1.4 1.9 -2.9Q2.6 -2.3 3.3 -2Q4 -1.7 4.8 -1.7Q5.9 -1.7 6.4 -2.2Q6.9 -2.6 6.9 -3.3Q6.9 -4.1 6.5 -4.5Q6 -4.9 4.8 -5.2Q2.9 -5.7 2 -6.5Q1.1 -7.4 1.1 -8.8Q1.1 -10.4 2.3 -11.4Q3.4 -12.5 5.4 -12.5Q6.4 -12.5 7.4 -12.1Q8.3 -11.8 9 -11.1L7.7 -9.6Q7.1 -10.1 6.5 -10.3Q6 -10.5 5.3 -10.5Q4.4 -10.5 3.9 -10.1Q3.4 -9.7 3.4 -9.1Q3.4 -8.4 3.8 -8.1Q4.3 -7.7 5.5 -7.4Q7.5 -6.9 8.4 -6Q9.2 -5.1 9.2 -3.6Q9.2 -1.9 8.1 -0.8Q6.9 0.2 4.8 0.2Q3.5 0.2 2.4 -0.2Q1.3 -0.6 0.6 -1.4ZM13.4 -1H13.3V4H11.1V-8.8H13.3V-7.4H13.4Q13.9 -8.2 14.6 -8.6Q15.3 -9 16.3 -9Q18 -9 18.9 -7.8Q19.9 -6.6 19.9 -4.6Q19.9 -2.4 18.8 -1.1Q17.7 0.2 15.9 0.2Q15.1 0.2 14.4 -0.1Q13.8 -0.4 13.4 -1ZM13.3 -4.7V-3.8Q13.3 -2.8 13.9 -2.2Q14.4 -1.6 15.3 -1.6Q16.4 -1.6 16.9 -2.4Q17.5 -3.2 17.5 -4.6Q17.5 -5.9 17 -6.5Q16.5 -7.2 15.5 -7.2Q14.5 -7.2 13.9 -6.5Q13.3 -5.8 13.3 -4.7ZM25.7 0.2Q23.6 0.2 22.4 -1Q21.2 -2.2 21.2 -4.3Q21.2 -6.5 22.4 -7.7Q23.7 -9 25.9 -9Q28 -9 29.2 -7.7Q30.4 -6.5 30.4 -4.5Q30.4 -2.4 29.1 -1.1Q27.9 0.2 25.7 0.2ZM25.8 -1.6Q26.9 -1.6 27.5 -2.3Q28.1 -3.1 28.1 -4.4Q28.1 -5.7 27.5 -6.5Q26.9 -7.2 25.8 -7.2Q24.7 -7.2 24.1 -6.4Q23.5 -5.7 23.5 -4.4Q23.5 -3 24.1 -2.3Q24.7 -1.6 25.8 -1.6ZM37.4 -6.8Q37.2 -6.9 37 -6.9Q36.8 -6.9 36.6 -6.9Q35.6 -6.9 35.1 -6.2Q34.5 -5.5 34.5 -4.3V0H32.2V-8.8H34.5V-7.1H34.5Q34.9 -8 35.4 -8.5Q36 -8.9 36.8 -8.9Q37.1 -8.9 37.3 -8.9Q37.5 -8.8 37.8 -8.8ZM42.8 -0.9 43.9 -2.4Q44.4 -1.9 45 -1.7Q45.5 -1.5 46.2 -1.5Q46.9 -1.5 47.2 -1.7Q47.6 -2 47.6 -2.4Q47.6 -2.8 47.3 -3.1Q47 -3.3 46.2 -3.5Q44.6 -3.8 43.9 -4.4Q43.2 -5.1 43.2 -6.2Q43.2 -7.4 44.1 -8.2Q45.1 -9 46.5 -9Q47.4 -9 48.1 -8.7Q48.9 -8.5 49.4 -8L48.4 -6.6Q47.9 -7 47.5 -7.1Q47 -7.3 46.5 -7.3Q45.9 -7.3 45.5 -7.1Q45.2 -6.8 45.2 -6.4Q45.2 -6 45.5 -5.8Q45.9 -5.6 46.8 -5.4Q48.3 -5.1 49 -4.4Q49.6 -3.8 49.6 -2.7Q49.6 -1.3 48.7 -0.6Q47.7 0.2 46.2 0.2Q45.2 0.2 44.3 -0.1Q43.5 -0.4 42.8 -0.9ZM58.3 0H56.1V-1.2H56.1Q55.6 -0.5 55 -0.1Q54.3 0.2 53.5 0.2Q52.3 0.2 51.5 -0.5Q50.7 -1.2 50.7 -2.4Q50.7 -3.6 51.5 -4.3Q52.3 -5.1 53.8 -5.3L56.1 -5.6V-5.8Q56.1 -6.6 55.7 -7Q55.2 -7.3 54.5 -7.3Q53.9 -7.3 53.3 -7.1Q52.7 -6.8 52.2 -6.3L51 -7.5Q51.7 -8.2 52.6 -8.6Q53.5 -9 54.7 -9Q56.5 -9 57.4 -8.1Q58.3 -7.2 58.3 -5.4ZM56.1 -3.6V-4.1L54.3 -3.9Q53.5 -3.8 53.2 -3.5Q52.8 -3.2 52.8 -2.6Q52.8 -2.1 53.2 -1.8Q53.6 -1.4 54.1 -1.4Q55 -1.4 55.6 -2Q56.1 -2.6 56.1 -3.6ZM60.5 0V-13H62.8V0ZM69.2 0.2Q67.1 0.2 65.9 -1Q64.6 -2.2 64.7 -4.3Q64.7 -6.5 65.9 -7.7Q67.2 -9 69.4 -9Q71.5 -9 72.7 -7.7Q73.9 -6.5 73.9 -4.5Q73.9 -2.4 72.6 -1.1Q71.3 0.2 69.2 0.2ZM69.3 -1.6Q70.4 -1.6 71 -2.3Q71.6 -3.1 71.6 -4.4Q71.6 -5.7 71 -6.5Q70.4 -7.2 69.3 -7.2Q68.2 -7.2 67.6 -6.4Q67 -5.7 67 -4.4Q67 -3 67.6 -2.3Q68.2 -1.6 69.3 -1.6ZM83.8 0H81.5V-5Q81.5 -6.1 81.1 -6.6Q80.7 -7.2 79.9 -7.2Q79.1 -7.2 78.5 -6.6Q78 -5.9 78 -5V0H75.7V-8.8H78V-7.4H78Q78.5 -8.2 79.2 -8.6Q79.9 -9 80.8 -9Q82.3 -9 83 -8Q83.8 -7.1 83.8 -5.4ZM93.9 -0H91.7V-1.3H91.6Q91.2 -0.6 90.5 -0.2Q89.8 0.2 88.9 0.2Q87.4 0.2 86.6 -0.7Q85.9 -1.6 85.9 -3.4V-8.8H88.1V-3.7Q88.1 -2.7 88.5 -2.1Q89 -1.6 89.8 -1.6Q90.6 -1.6 91.1 -2.2Q91.7 -2.8 91.7 -3.7V-8.8H93.9Z",95.1],alt:["M6.9 -8.5H4.1V0H3V-8.5H0.2V-9.5H6.9ZM11.1 0.2Q9.6 0.2 8.7 -0.8Q7.8 -1.7 7.8 -3.3Q7.8 -5 8.7 -6Q9.7 -7 11.2 -7Q12.8 -7 13.6 -6Q14.5 -5.1 14.5 -3.4Q14.5 -1.8 13.6 -0.8Q12.7 0.2 11.1 0.2ZM11.2 -0.8Q12.2 -0.8 12.8 -1.5Q13.3 -2.2 13.3 -3.4Q13.3 -4.6 12.8 -5.3Q12.2 -6 11.2 -6Q10.1 -6 9.5 -5.3Q8.9 -4.6 8.9 -3.4Q8.9 -2.2 9.5 -1.5Q10.2 -0.8 11.2 -0.8ZM17.4 -1H17.3V3.1H16.2V-6.8H17.3V-5.6H17.4Q17.8 -6.3 18.4 -6.6Q19 -7 19.7 -7Q21 -7 21.8 -6Q22.5 -5.1 22.5 -3.6Q22.5 -1.9 21.7 -0.9Q20.9 0.2 19.4 0.2Q18.8 0.2 18.2 -0.1Q17.7 -0.4 17.4 -1ZM17.3 -3.7V-2.8Q17.3 -2 17.9 -1.4Q18.4 -0.8 19.3 -0.8Q20.2 -0.8 20.8 -1.5Q21.4 -2.3 21.4 -3.6Q21.4 -4.7 20.8 -5.4Q20.3 -6 19.4 -6Q18.5 -6 17.9 -5.4Q17.3 -4.7 17.3 -3.7ZM33.3 -6.8 30.6 0H29.4L26.9 -6.8H28.1L29.8 -1.9Q29.9 -1.6 30 -1.4Q30 -1.2 30.1 -1H30.1Q30.1 -1.2 30.2 -1.5Q30.2 -1.7 30.3 -1.9L32.1 -6.8ZM39.9 -3.1H35.1Q35.2 -2 35.7 -1.4Q36.3 -0.8 37.3 -0.8Q37.8 -0.8 38.3 -1Q38.7 -1.1 39.2 -1.4L39.7 -0.7Q39.2 -0.3 38.6 -0.1Q38 0.2 37.2 0.2Q35.7 0.2 34.8 -0.8Q34 -1.7 34 -3.3Q34 -4.9 34.8 -6Q35.7 -7 37.1 -7Q38.5 -7 39.2 -6.1Q39.9 -5.2 39.9 -3.7ZM38.8 -4.1Q38.8 -5 38.3 -5.5Q37.9 -6 37.1 -6Q36.3 -6 35.8 -5.5Q35.3 -4.9 35.1 -4.1ZM48.6 -5.8Q48.5 -5.9 48.4 -5.9Q48.3 -5.9 48.1 -5.9Q47.3 -5.9 46.8 -5.2Q46.3 -4.5 46.3 -3.5V0H45.2V-6.8H46.3V-5.5H46.4Q46.6 -6.2 47.1 -6.5Q47.6 -6.9 48.2 -6.9Q48.4 -6.9 48.5 -6.9Q48.7 -6.9 48.8 -6.8ZM54.8 0H53.7V-1H53.7Q53.3 -0.4 52.8 -0.1Q52.3 0.2 51.6 0.2Q50.7 0.2 50.1 -0.4Q49.5 -1 49.5 -1.9Q49.5 -2.7 50.1 -3.3Q50.7 -3.9 51.8 -4L53.7 -4.3V-4.5Q53.7 -5.3 53.3 -5.7Q52.9 -6 52.3 -6Q51.7 -6 51.3 -5.8Q50.8 -5.6 50.4 -5.2L49.7 -5.8Q50.2 -6.4 50.9 -6.7Q51.5 -7 52.3 -7Q53.6 -7 54.2 -6.3Q54.8 -5.7 54.8 -4.4ZM53.7 -2.8V-3.4L52.1 -3.2Q51.3 -3.1 51 -2.8Q50.6 -2.5 50.6 -2Q50.6 -1.4 51 -1.1Q51.3 -0.8 51.8 -0.8Q52.7 -0.8 53.2 -1.3Q53.7 -1.9 53.7 -2.8ZM62.6 0H61L58.1 -3.3H58V0H56.9V-10.1H58V-3.7H58.1L60.9 -6.8H62.4L59.2 -3.5ZM69.2 -3.1H64.4Q64.4 -2 65 -1.4Q65.6 -0.8 66.6 -0.8Q67.1 -0.8 67.5 -1Q68 -1.1 68.4 -1.4L69 -0.7Q68.4 -0.3 67.8 -0.1Q67.2 0.2 66.5 0.2Q65 0.2 64.1 -0.8Q63.2 -1.7 63.2 -3.3Q63.2 -4.9 64.1 -6Q65 -7 66.4 -7Q67.7 -7 68.5 -6.1Q69.2 -5.2 69.2 -3.7ZM68.1 -4.1Q68 -5 67.6 -5.5Q67.1 -6 66.4 -6Q65.6 -6 65.1 -5.5Q64.5 -4.9 64.4 -4.1ZM74.1 -0.1Q73.9 0 73.6 0.1Q73.3 0.1 72.9 0.1Q72.1 0.1 71.6 -0.3Q71.2 -0.8 71.2 -1.7V-5.8H70V-6.8H71.2V-8.5L72.3 -8.8V-6.8H74V-5.8H72.3V-1.8Q72.3 -1.3 72.5 -1Q72.7 -0.8 73.1 -0.8Q73.3 -0.8 73.5 -0.8Q73.7 -0.9 73.8 -1Z",74.4],rozet:["M0.7 -0.7 1.2 -1.5Q1.7 -1.1 2.2 -0.9Q2.7 -0.8 3.3 -0.8Q4.2 -0.8 4.7 -1.2Q5.2 -1.7 5.2 -2.5Q5.2 -3.4 4.6 -3.8Q4 -4.2 2.7 -4.2H2V-5.2H2.7Q3.8 -5.2 4.4 -5.6Q4.9 -6 4.9 -6.9Q4.9 -7.6 4.5 -8Q4 -8.3 3.4 -8.3Q2.9 -8.3 2.4 -8.2Q2 -8 1.5 -7.6L0.9 -8.3Q1.5 -8.8 2.1 -9Q2.7 -9.3 3.5 -9.3Q4.6 -9.3 5.3 -8.7Q6 -8 6 -7Q6 -6.2 5.6 -5.6Q5.1 -5 4.3 -4.8V-4.7Q5.2 -4.6 5.8 -4.1Q6.3 -3.5 6.3 -2.5Q6.3 -1.3 5.5 -0.6Q4.7 0.2 3.3 0.2Q2.6 0.2 1.9 -0.1Q1.3 -0.3 0.7 -0.7ZM14.3 0.2Q12.8 0.2 12 -0.8Q11.1 -1.7 11.1 -3.2Q11.1 -4.8 12 -5.7Q12.9 -6.6 14.4 -6.7Q15.9 -6.7 16.7 -5.8Q17.6 -4.8 17.6 -3.3Q17.6 -1.7 16.7 -0.8Q15.8 0.2 14.3 0.2ZM14.4 -0.8Q15.4 -0.8 15.9 -1.4Q16.4 -2.1 16.4 -3.2Q16.4 -4.4 15.9 -5.1Q15.4 -5.7 14.4 -5.7Q13.4 -5.7 12.8 -5.1Q12.2 -4.4 12.2 -3.2Q12.2 -2.1 12.8 -1.4Q13.4 -0.8 14.4 -0.8ZM24.4 -6.5 21.4 1.3Q21 2.2 20.5 2.6Q19.9 3.1 19.2 3.1Q19 3.1 18.8 3Q18.6 3 18.4 2.9L18.7 2Q18.8 2.1 18.9 2.1Q19 2.1 19.1 2.1Q19.5 2.1 19.8 1.9Q20.1 1.7 20.2 1.3L20.8 -0L18.3 -6.5H19.5L21.2 -1.6Q21.2 -1.5 21.2 -1.4Q21.3 -1.3 21.3 -1.1H21.4Q21.4 -1.2 21.4 -1.3Q21.5 -1.4 21.5 -1.6L23.3 -6.5ZM30.8 0H29.8V-1H29.7Q29.4 -0.4 28.9 -0.1Q28.4 0.2 27.7 0.2Q26.6 0.2 26 -0.5Q25.4 -1.2 25.4 -2.6V-6.5H26.5V-2.8Q26.5 -1.8 26.9 -1.3Q27.2 -0.8 28 -0.8Q28.8 -0.8 29.3 -1.3Q29.8 -1.9 29.8 -2.8V-6.5H30.8ZM38.3 0H37.3V-3.7Q37.3 -4.7 36.9 -5.2Q36.5 -5.7 35.8 -5.7Q35 -5.7 34.5 -5.2Q34 -4.6 34 -3.7V0H32.9V-6.5H34V-5.4H34Q34.4 -6 34.9 -6.4Q35.4 -6.7 36.1 -6.7Q37.2 -6.7 37.8 -6Q38.3 -5.3 38.3 -4Z",39.2],w:236,simge:{d:"M4 9.500v5M7 6.500v11M17 6.500v11M20 9.500v5M7 12h10",dolu:0},genis:[930,569.6],adres:null,dar:[260,792],onceki:"oda"},{id:"spor0",tur:"kart",ad:"Basketbol",altyazi:"Şut yarışı",detay:"60 saniyede en çok sayıyı at. Çizginin dışı 3 sayı, alevli noktadan atış fazladan puan. Savunmacı gelince kandırıp atarsın.",ust:"spor",kume:"spor",renk:["#ff8850","#ffe03d"],yazi:["M1.4 0V-12.3H5.6Q7.5 -12.3 8.6 -11.5Q9.6 -10.7 9.6 -9.3Q9.6 -8.3 9 -7.6Q8.5 -6.8 7.5 -6.5V-6.5Q8.7 -6.3 9.4 -5.5Q10.1 -4.8 10.1 -3.6Q10.1 -2 8.9 -1Q7.7 0 5.8 0ZM3.8 -10.4V-7.2H5.1Q6 -7.2 6.6 -7.6Q7.2 -8.1 7.2 -8.9Q7.2 -9.7 6.6 -10.1Q6.1 -10.4 5.1 -10.4ZM3.8 -5.4V-1.8H5.4Q6.5 -1.8 7.1 -2.3Q7.7 -2.8 7.7 -3.6Q7.7 -4.5 7 -4.9Q6.4 -5.4 5.3 -5.4ZM18.9 0H16.7V-1.2H16.7Q16.2 -0.5 15.6 -0.1Q14.9 0.2 14.1 0.2Q12.9 0.2 12.1 -0.5Q11.3 -1.2 11.3 -2.4Q11.3 -3.6 12.1 -4.3Q12.9 -5.1 14.5 -5.3L16.7 -5.6V-5.8Q16.7 -6.6 16.3 -7Q15.8 -7.3 15.1 -7.3Q14.5 -7.3 13.9 -7.1Q13.3 -6.8 12.8 -6.3L11.6 -7.5Q12.3 -8.2 13.2 -8.6Q14.2 -9 15.3 -9Q17.1 -9 18 -8.1Q18.9 -7.2 18.9 -5.4ZM16.7 -3.6V-4.1L14.9 -3.9Q14.2 -3.8 13.8 -3.5Q13.4 -3.2 13.4 -2.6Q13.4 -2.1 13.8 -1.8Q14.2 -1.4 14.7 -1.4Q15.6 -1.4 16.2 -2Q16.7 -2.6 16.7 -3.6ZM20.4 -0.9 21.5 -2.4Q22 -1.9 22.5 -1.7Q23.1 -1.5 23.8 -1.5Q24.4 -1.5 24.8 -1.7Q25.2 -2 25.2 -2.4Q25.2 -2.8 24.9 -3.1Q24.6 -3.3 23.8 -3.5Q22.1 -3.8 21.4 -4.4Q20.7 -5.1 20.7 -6.2Q20.7 -7.4 21.7 -8.2Q22.6 -9 24.1 -9Q24.9 -9 25.7 -8.7Q26.4 -8.5 27 -8L26 -6.6Q25.5 -7 25 -7.1Q24.6 -7.3 24.1 -7.3Q23.4 -7.3 23.1 -7.1Q22.8 -6.8 22.8 -6.4Q22.8 -6 23.1 -5.8Q23.5 -5.6 24.4 -5.4Q25.8 -5.1 26.5 -4.4Q27.2 -3.8 27.2 -2.7Q27.2 -1.3 26.3 -0.6Q25.3 0.2 23.7 0.2Q22.8 0.2 21.9 -0.1Q21.1 -0.4 20.4 -0.9ZM37.2 0H34.4L31.2 -4.3H31.2V0H28.9V-13H31.2V-4.8H31.2L34.2 -8.8H36.9L33.5 -4.6ZM46 -3.8H40.1Q40.2 -2.6 40.8 -2.1Q41.4 -1.5 42.4 -1.5Q43 -1.5 43.5 -1.7Q44.1 -2 44.6 -2.5L45.9 -1.3Q45.1 -0.5 44.2 -0.2Q43.3 0.2 42.2 0.2Q40.2 0.2 39 -1Q37.8 -2.1 37.8 -4.3Q37.8 -6.4 39 -7.7Q40.3 -9 42.1 -9Q43.9 -9 45 -7.9Q46 -6.7 46 -4.6ZM43.8 -5.3Q43.8 -6.3 43.4 -6.8Q42.9 -7.3 42.1 -7.3Q41.3 -7.3 40.8 -6.8Q40.2 -6.2 40.1 -5.3ZM52.9 -0.3Q52.6 -0.1 52.1 0.1Q51.6 0.2 51 0.2Q49.7 0.2 49 -0.5Q48.3 -1.1 48.3 -2.4V-7H46.9V-8.8H48.3V-10.9L50.6 -11.5V-8.8H52.7V-7H50.6V-2.5Q50.6 -2 50.8 -1.7Q51 -1.5 51.5 -1.5Q51.7 -1.5 51.9 -1.6Q52.1 -1.6 52.3 -1.8ZM56.7 -1H56.7V0H54.4V-13H56.7V-7.5H56.7Q57.2 -8.2 58 -8.6Q58.7 -9 59.6 -9Q61.3 -9 62.3 -7.8Q63.2 -6.6 63.2 -4.6Q63.2 -2.4 62.1 -1.1Q61.1 0.2 59.3 0.2Q58.4 0.2 57.8 -0.1Q57.1 -0.4 56.7 -1ZM56.7 -4.7V-3.7Q56.7 -2.8 57.2 -2.2Q57.8 -1.6 58.7 -1.6Q59.7 -1.6 60.3 -2.4Q60.9 -3.2 60.9 -4.6Q60.9 -5.8 60.4 -6.5Q59.8 -7.2 58.9 -7.2Q57.9 -7.2 57.3 -6.5Q56.7 -5.8 56.7 -4.7ZM69.1 0.2Q67 0.2 65.8 -1Q64.5 -2.2 64.5 -4.3Q64.5 -6.5 65.8 -7.7Q67.1 -9 69.2 -9Q71.3 -9 72.5 -7.7Q73.7 -6.5 73.7 -4.5Q73.7 -2.4 72.5 -1.1Q71.2 0.2 69.1 0.2ZM69.2 -1.6Q70.3 -1.6 70.9 -2.3Q71.4 -3.1 71.4 -4.4Q71.4 -5.7 70.8 -6.5Q70.3 -7.2 69.2 -7.2Q68.1 -7.2 67.5 -6.4Q66.8 -5.7 66.8 -4.4Q66.8 -3 67.4 -2.3Q68.1 -1.6 69.2 -1.6ZM75.6 0V-13H77.9V0Z",79.1],alt:["M0.5 -0.9 1.1 -1.7Q1.6 -1.3 2.2 -1.1Q2.8 -0.9 3.6 -0.9Q4.4 -0.9 5 -1.3Q5.5 -1.7 5.5 -2.5Q5.5 -3.2 5.1 -3.6Q4.6 -4 3.5 -4.4Q2.2 -4.8 1.5 -5.4Q0.9 -6 0.9 -7.1Q0.9 -8.2 1.7 -9Q2.6 -9.7 3.9 -9.7Q4.6 -9.7 5.2 -9.5Q5.9 -9.3 6.5 -8.9L6 -8.1Q5.5 -8.4 5 -8.5Q4.4 -8.6 3.8 -8.6Q3 -8.6 2.5 -8.3Q2 -7.9 2 -7.2Q2 -6.5 2.5 -6.2Q2.9 -5.8 4 -5.4Q5.4 -5 6.1 -4.3Q6.7 -3.7 6.7 -2.6Q6.7 -1.4 5.8 -0.6Q5 0.2 3.5 0.2Q2.6 0.2 1.9 -0.1Q1.1 -0.3 0.5 -0.9ZM4.1 0V0.7Q4.6 0.7 5 1Q5.3 1.2 5.3 1.7Q5.3 2.3 4.9 2.6Q4.4 2.9 3.6 2.9Q3.4 2.9 3.3 2.9Q3.2 2.9 3 2.8L3 2.3Q3.2 2.3 3.3 2.3Q3.4 2.3 3.5 2.3Q4 2.3 4.2 2.1Q4.4 2 4.4 1.7Q4.4 1.4 4.2 1.3Q4 1.2 3.6 1.2Q3.6 1.2 3.5 1.2Q3.4 1.2 3.3 1.2V0ZM13.9 0H12.8V-1.1H12.8Q12.4 -0.5 11.9 -0.1Q11.4 0.2 10.7 0.2Q9.5 0.2 8.8 -0.6Q8.2 -1.3 8.2 -2.7V-6.8H9.4V-2.9Q9.4 -1.8 9.8 -1.3Q10.2 -0.8 11 -0.8Q11.8 -0.8 12.3 -1.4Q12.8 -2 12.8 -2.9V-6.8H13.9ZM19.4 -0.1Q19.1 0 18.8 0.1Q18.6 0.1 18.2 0.1Q17.4 0.1 16.9 -0.3Q16.4 -0.8 16.4 -1.7V-5.8H15.3V-6.8H16.4V-8.5L17.6 -8.8V-6.8H19.3V-5.8H17.6V-1.8Q17.6 -1.3 17.8 -1Q18 -0.8 18.4 -0.8Q18.6 -0.8 18.8 -0.8Q19 -0.9 19.1 -1ZM29.9 -6.8 26.7 1.3Q26.3 2.3 25.8 2.7Q25.2 3.2 24.4 3.2Q24.2 3.2 24 3.2Q23.8 3.1 23.6 3.1L23.9 2.1Q24 2.2 24.1 2.2Q24.2 2.2 24.4 2.2Q24.8 2.2 25.1 2Q25.3 1.8 25.5 1.4L26.1 -0L23.4 -6.8H24.7L26.5 -1.7Q26.5 -1.6 26.6 -1.5Q26.6 -1.3 26.7 -1.1H26.7Q26.7 -1.2 26.8 -1.3Q26.8 -1.5 26.8 -1.6L28.7 -6.8ZM35.9 0H34.8V-1H34.8Q34.4 -0.4 33.9 -0.1Q33.4 0.2 32.7 0.2Q31.7 0.2 31.1 -0.4Q30.6 -1 30.6 -1.9Q30.6 -2.7 31.2 -3.3Q31.8 -3.9 32.9 -4L34.8 -4.3V-4.5Q34.8 -5.3 34.4 -5.7Q34 -6 33.3 -6Q32.8 -6 32.3 -5.8Q31.8 -5.6 31.4 -5.2L30.7 -5.8Q31.3 -6.4 31.9 -6.7Q32.6 -7 33.4 -7Q34.7 -7 35.3 -6.3Q35.9 -5.7 35.9 -4.4ZM34.8 -2.8V-3.4L33.1 -3.2Q32.4 -3.1 32 -2.8Q31.7 -2.5 31.7 -2Q31.7 -1.4 32 -1.1Q32.4 -0.8 32.9 -0.8Q33.8 -0.8 34.3 -1.3Q34.8 -1.9 34.8 -2.8ZM41.4 -5.8Q41.3 -5.9 41.1 -5.9Q41 -5.9 40.9 -5.9Q40.1 -5.9 39.6 -5.2Q39.1 -4.5 39.1 -3.5V0H38V-6.8H39.1V-5.5H39.1Q39.4 -6.2 39.8 -6.5Q40.3 -6.9 40.9 -6.9Q41.2 -6.9 41.3 -6.9Q41.5 -6.9 41.6 -6.8ZM42.8 0V-6.8H43.9V0ZM45.5 -0.6 46 -1.4Q46.5 -1.1 46.9 -0.9Q47.3 -0.8 47.8 -0.8Q48.5 -0.8 48.8 -1Q49.2 -1.3 49.2 -1.8Q49.2 -2.2 48.9 -2.5Q48.6 -2.8 47.9 -2.9Q46.6 -3.3 46.1 -3.8Q45.7 -4.3 45.7 -5Q45.7 -5.8 46.3 -6.4Q46.9 -7 48 -7Q48.6 -7 49.1 -6.8Q49.6 -6.6 50.1 -6.3L49.6 -5.5Q49.1 -5.8 48.8 -5.9Q48.4 -6 48 -6Q47.4 -6 47 -5.8Q46.7 -5.5 46.7 -5.1Q46.7 -4.6 47 -4.4Q47.4 -4.2 48.2 -4Q49.2 -3.7 49.7 -3.2Q50.3 -2.7 50.3 -1.9Q50.3 -0.9 49.6 -0.4Q48.9 0.2 47.8 0.2Q47.1 0.2 46.5 -0Q45.9 -0.2 45.5 -0.6ZM48.2 0V0.7Q48.8 0.7 49.1 1Q49.5 1.2 49.5 1.7Q49.5 2.3 49 2.6Q48.6 2.9 47.8 2.9Q47.5 2.9 47.4 2.9Q47.3 2.9 47.1 2.8L47.2 2.3Q47.4 2.3 47.5 2.3Q47.6 2.3 47.7 2.3Q48.1 2.3 48.4 2.1Q48.6 2 48.6 1.7Q48.6 1.4 48.4 1.3Q48.2 1.2 47.7 1.2Q47.7 1.2 47.6 1.2Q47.6 1.2 47.5 1.2V0ZM51.9 0V-6.8H53V0Z",54.1],rozet:null,w:151,simge:{d:"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0zM12 3v18M3 12h18M5.600 5.600c3.600 3.600 3.600 9.200 0 12.800M18.400 5.600c-3.600 3.600-3.600 9.200 0 12.800",dolu:0},genis:[1172,550],adres:null,dar:[87.5,862]},{id:"spor1",tur:"kart",ad:"Bowling",altyazi:"Lobut devirme",detay:"Herkes kendi kulvarında atar. Strike ve spare sonraki atışları da kazandırır.",ust:"spor",kume:"spor",renk:["#ff9a50","#ffee3d"],yazi:["M1.4 0V-12.3H5.6Q7.5 -12.3 8.6 -11.5Q9.6 -10.7 9.6 -9.3Q9.6 -8.3 9 -7.6Q8.5 -6.8 7.5 -6.5V-6.5Q8.7 -6.3 9.4 -5.5Q10.1 -4.8 10.1 -3.6Q10.1 -2 8.9 -1Q7.7 0 5.8 0ZM3.8 -10.4V-7.2H5.1Q6 -7.2 6.6 -7.6Q7.2 -8.1 7.2 -8.9Q7.2 -9.7 6.6 -10.1Q6.1 -10.4 5.1 -10.4ZM3.8 -5.4V-1.8H5.4Q6.5 -1.8 7.1 -2.3Q7.7 -2.8 7.7 -3.6Q7.7 -4.5 7 -4.9Q6.4 -5.4 5.3 -5.4ZM16 0.2Q13.9 0.2 12.6 -1Q11.4 -2.2 11.4 -4.3Q11.4 -6.5 12.7 -7.7Q14 -9 16.1 -9Q18.2 -9 19.4 -7.7Q20.6 -6.5 20.6 -4.5Q20.6 -2.4 19.4 -1.1Q18.1 0.2 16 0.2ZM16.1 -1.6Q17.2 -1.6 17.7 -2.3Q18.3 -3.1 18.3 -4.4Q18.3 -5.7 17.7 -6.5Q17.2 -7.2 16.1 -7.2Q15 -7.2 14.4 -6.4Q13.7 -5.7 13.7 -4.4Q13.7 -3 14.3 -2.3Q14.9 -1.6 16.1 -1.6ZM34.6 -8.8 32.1 0H29.7L28.2 -5.5Q28.2 -5.7 28.1 -5.9Q28.1 -6.1 28.1 -6.4H28.1Q28 -6.1 28 -5.9Q27.9 -5.7 27.9 -5.5L26.3 0H24L21.4 -8.8H23.7L25.2 -2.8Q25.2 -2.7 25.2 -2.5Q25.3 -2.2 25.3 -2H25.4Q25.4 -2.2 25.4 -2.5Q25.5 -2.7 25.5 -2.9L27.2 -8.8H29.3L30.8 -2.8Q30.9 -2.7 30.9 -2.5Q30.9 -2.3 31 -2H31Q31 -2.2 31.1 -2.4Q31.1 -2.6 31.2 -2.8L32.5 -8.8ZM36 0V-13H38.3V0ZM41.8 -10.2Q41.2 -10.2 40.8 -10.6Q40.4 -11 40.4 -11.5Q40.4 -12.1 40.8 -12.5Q41.2 -12.9 41.8 -12.9Q42.4 -12.9 42.8 -12.5Q43.2 -12.1 43.2 -11.5Q43.2 -11 42.8 -10.6Q42.4 -10.2 41.8 -10.2ZM42.9 0H40.7V-8.8H42.9ZM53.4 0H51.1V-5Q51.1 -6.1 50.7 -6.6Q50.3 -7.2 49.5 -7.2Q48.7 -7.2 48.1 -6.6Q47.6 -5.9 47.6 -5V0H45.3V-8.8H47.6V-7.4H47.6Q48.1 -8.2 48.8 -8.6Q49.5 -9 50.4 -9Q51.9 -9 52.6 -8Q53.4 -7.1 53.4 -5.4ZM63.9 -0.7Q63.9 1.5 62.6 2.8Q61.3 4.1 59 4.1Q57.9 4.1 57 3.8Q56.1 3.5 55.4 3L56.4 1.5Q57 2 57.6 2.2Q58.2 2.4 59 2.4Q60.2 2.4 60.9 1.7Q61.6 0.9 61.6 -0.4V-1.2H61.6Q61.1 -0.5 60.4 -0.2Q59.7 0.2 58.8 0.2Q57.1 0.2 56.1 -1Q55.1 -2.1 55.1 -4.1Q55.1 -6.4 56.2 -7.7Q57.3 -9 59.1 -9Q59.9 -9 60.5 -8.7Q61.2 -8.3 61.6 -7.7H61.6V-8.8H63.9ZM61.6 -4.1V-5Q61.6 -5.9 61.1 -6.5Q60.5 -7.2 59.6 -7.2Q58.6 -7.2 58 -6.4Q57.4 -5.6 57.4 -4.2Q57.4 -3 57.9 -2.3Q58.5 -1.6 59.5 -1.6Q60.4 -1.6 61 -2.3Q61.6 -3 61.6 -4.1Z",65.1],alt:["M6.2 0H1.2V-9.5H2.4V-1H6.2ZM10.4 0.2Q8.8 0.2 7.9 -0.8Q7 -1.7 7 -3.3Q7 -5 8 -6Q8.9 -7 10.5 -7Q12 -7 12.9 -6Q13.8 -5.1 13.8 -3.4Q13.8 -1.8 12.8 -0.8Q11.9 0.2 10.4 0.2ZM10.4 -0.8Q11.5 -0.8 12 -1.5Q12.6 -2.2 12.6 -3.4Q12.6 -4.6 12 -5.3Q11.5 -6 10.4 -6Q9.4 -6 8.8 -5.3Q8.2 -4.6 8.2 -3.4Q8.2 -2.2 8.8 -1.5Q9.4 -0.8 10.4 -0.8ZM16.6 -0.9H16.6V0H15.5V-10.1H16.6V-5.6H16.6Q17 -6.3 17.6 -6.6Q18.2 -7 19 -7Q20.3 -7 21 -6Q21.8 -5.1 21.8 -3.6Q21.8 -1.9 21 -0.9Q20.1 0.2 18.7 0.2Q18 0.2 17.5 -0.1Q17 -0.4 16.6 -0.9ZM16.6 -3.7V-2.8Q16.6 -2 17.1 -1.4Q17.7 -0.8 18.5 -0.8Q19.5 -0.8 20.1 -1.5Q20.6 -2.3 20.6 -3.6Q20.6 -4.7 20.1 -5.4Q19.6 -6 18.7 -6Q17.8 -6 17.2 -5.4Q16.6 -4.7 16.6 -3.7ZM29 0H27.9V-1.1H27.9Q27.5 -0.5 27 -0.1Q26.5 0.2 25.8 0.2Q24.6 0.2 23.9 -0.6Q23.3 -1.3 23.3 -2.7V-6.8H24.5V-2.9Q24.5 -1.8 24.9 -1.3Q25.3 -0.8 26.1 -0.8Q26.9 -0.8 27.4 -1.4Q27.9 -2 27.9 -2.9V-6.8H29ZM34.5 -0.1Q34.2 0 33.9 0.1Q33.7 0.1 33.3 0.1Q32.5 0.1 32 -0.3Q31.5 -0.8 31.5 -1.7V-5.8H30.4V-6.8H31.5V-8.5L32.7 -8.8V-6.8H34.4V-5.8H32.7V-1.8Q32.7 -1.3 32.9 -1Q33.1 -0.8 33.5 -0.8Q33.7 -0.8 33.9 -0.8Q34.1 -0.9 34.2 -1ZM44.2 -1.1Q43.8 -0.5 43.3 -0.2Q42.7 0.2 41.9 0.2Q40.6 0.2 39.8 -0.8Q39.1 -1.7 39.1 -3.2Q39.1 -4.9 39.9 -5.9Q40.8 -7 42.2 -7Q42.9 -7 43.4 -6.7Q43.9 -6.4 44.2 -5.9H44.2V-10.1H45.4V0H44.2V-1.1ZM40.2 -3.3Q40.2 -2.1 40.8 -1.5Q41.3 -0.8 42.2 -0.8Q43.1 -0.8 43.7 -1.4Q44.2 -2.1 44.2 -3.1V-4.1Q44.2 -4.9 43.7 -5.4Q43.2 -6 42.3 -6Q41.3 -6 40.8 -5.3Q40.2 -4.6 40.2 -3.3ZM53 -3.1H48.2Q48.3 -2 48.8 -1.4Q49.4 -0.8 50.4 -0.8Q50.9 -0.8 51.4 -1Q51.8 -1.1 52.3 -1.4L52.8 -0.7Q52.3 -0.3 51.7 -0.1Q51.1 0.2 50.3 0.2Q48.8 0.2 47.9 -0.8Q47.1 -1.7 47.1 -3.3Q47.1 -4.9 47.9 -6Q48.8 -7 50.2 -7Q51.6 -7 52.3 -6.1Q53 -5.2 53 -3.7ZM51.9 -4.1Q51.9 -5 51.4 -5.5Q51 -6 50.2 -6Q49.4 -6 48.9 -5.5Q48.4 -4.9 48.2 -4.1ZM60.1 -6.8 57.4 0H56.2L53.7 -6.8H54.9L56.6 -1.9Q56.7 -1.6 56.8 -1.4Q56.8 -1.2 56.8 -1H56.9Q56.9 -1.2 57 -1.5Q57 -1.7 57.1 -1.9L58.9 -6.8ZM61.8 -8.4Q61.5 -8.4 61.2 -8.6Q61 -8.8 61 -9.2Q61 -9.5 61.2 -9.7Q61.5 -10 61.8 -10Q62.1 -10 62.4 -9.7Q62.6 -9.5 62.6 -9.2Q62.6 -8.8 62.4 -8.6Q62.1 -8.4 61.8 -8.4ZM62.4 0H61.2V-6.8H62.4ZM67.9 -5.8Q67.8 -5.9 67.7 -5.9Q67.6 -5.9 67.4 -5.9Q66.6 -5.9 66.1 -5.2Q65.6 -4.5 65.6 -3.5V0H64.5V-6.8H65.6V-5.5H65.7Q65.9 -6.2 66.4 -6.5Q66.9 -6.9 67.5 -6.9Q67.7 -6.9 67.8 -6.9Q68 -6.9 68.1 -6.8ZM79 0H77.9V-3.9Q77.9 -5 77.5 -5.5Q77.2 -6 76.4 -6Q75.7 -6 75.2 -5.4Q74.7 -4.8 74.7 -3.9V0H73.6V-4Q73.6 -5 73.2 -5.5Q72.8 -6 72.1 -6Q71.4 -6 70.9 -5.4Q70.4 -4.8 70.4 -3.9V0H69.3V-6.8H70.4V-5.7H70.5Q70.8 -6.3 71.4 -6.7Q71.9 -7 72.6 -7Q73.3 -7 73.8 -6.6Q74.3 -6.2 74.5 -5.6Q74.9 -6.3 75.4 -6.6Q76 -7 76.8 -7Q77.9 -7 78.4 -6.3Q79 -5.6 79 -4.2ZM86.5 -3.1H81.7Q81.8 -2 82.3 -1.4Q82.9 -0.8 83.9 -0.8Q84.4 -0.8 84.9 -1Q85.3 -1.1 85.8 -1.4L86.3 -0.7Q85.8 -0.3 85.2 -0.1Q84.6 0.2 83.8 0.2Q82.3 0.2 81.4 -0.8Q80.6 -1.7 80.6 -3.3Q80.6 -4.9 81.4 -6Q82.3 -7 83.7 -7Q85.1 -7 85.8 -6.1Q86.5 -5.2 86.5 -3.7ZM85.4 -4.1Q85.4 -5 84.9 -5.5Q84.5 -6 83.7 -6Q82.9 -6 82.4 -5.5Q81.9 -4.9 81.7 -4.1Z",87.1],rozet:null,w:159,simge:{d:"M12 2.500c-2.100 0-2.700 2-2.200 4c.500 1.900-.200 2.900-1 4.500c-1.500 3.500-1 7 .500 10.500h5.400c1.500-3.500 2-7 .500-10.500c-.800-1.600-1.500-2.600-1-4.500c.500-2-.100-4-2.200-4zM9.900 8.500h4.200",dolu:0},genis:[1168,626.6],adres:null,dar:[428.5,876]},{id:"spor2",tur:"kart",ad:"Masa tenisi",altyazi:"Karşılıklı maç",detay:"Raketi fareyle gezdirirsin. Yukarı savurursan sert ve falsolu gider, basılı tutarsan smaç olur.",ust:"spor",kume:"spor",renk:["#ffad50","#fffc3d"],yazi:["M14.9 0H12.6V-7.6Q12.6 -8.2 12.7 -8.7Q12.7 -9.3 12.7 -9.9H12.7Q12.6 -9.5 12.5 -9.2Q12.4 -8.9 12.3 -8.7L9 0H7.3L3.9 -8.6Q3.9 -8.8 3.8 -9.1Q3.7 -9.4 3.6 -9.9H3.5Q3.5 -9.3 3.6 -8.6Q3.6 -7.9 3.6 -7.2V0H1.4V-12.3H4.8L7.7 -4.6Q7.9 -4.1 8 -3.8Q8.1 -3.4 8.2 -3.1H8.2Q8.4 -3.5 8.5 -3.9Q8.6 -4.2 8.8 -4.6L11.7 -12.3H14.9ZM24.5 0H22.3V-1.2H22.3Q21.8 -0.5 21.2 -0.1Q20.5 0.2 19.7 0.2Q18.5 0.2 17.7 -0.5Q16.9 -1.2 16.9 -2.4Q16.9 -3.6 17.7 -4.3Q18.5 -5.1 20 -5.3L22.3 -5.6V-5.8Q22.3 -6.6 21.9 -7Q21.4 -7.3 20.7 -7.3Q20.1 -7.3 19.5 -7.1Q18.9 -6.8 18.4 -6.3L17.2 -7.5Q17.9 -8.2 18.8 -8.6Q19.7 -9 20.9 -9Q22.7 -9 23.6 -8.1Q24.5 -7.2 24.5 -5.4ZM22.3 -3.6V-4.1L20.5 -3.9Q19.7 -3.8 19.4 -3.5Q19 -3.2 19 -2.6Q19 -2.1 19.4 -1.8Q19.8 -1.4 20.3 -1.4Q21.2 -1.4 21.8 -2Q22.3 -2.6 22.3 -3.6ZM26 -0.9 27 -2.4Q27.6 -1.9 28.1 -1.7Q28.7 -1.5 29.4 -1.5Q30 -1.5 30.4 -1.7Q30.8 -2 30.8 -2.4Q30.8 -2.8 30.5 -3.1Q30.1 -3.3 29.4 -3.5Q27.7 -3.8 27 -4.4Q26.3 -5.1 26.3 -6.2Q26.3 -7.4 27.3 -8.2Q28.2 -9 29.7 -9Q30.5 -9 31.3 -8.7Q32 -8.5 32.6 -8L31.6 -6.6Q31.1 -7 30.6 -7.1Q30.2 -7.3 29.6 -7.3Q29 -7.3 28.7 -7.1Q28.3 -6.8 28.3 -6.4Q28.3 -6 28.7 -5.8Q29 -5.6 29.9 -5.4Q31.4 -5.1 32.1 -4.4Q32.8 -3.8 32.8 -2.7Q32.8 -1.3 31.8 -0.6Q30.9 0.2 29.3 0.2Q28.3 0.2 27.5 -0.1Q26.7 -0.4 26 -0.9ZM41.4 0H39.3V-1.2H39.2Q38.8 -0.5 38.1 -0.1Q37.5 0.2 36.6 0.2Q35.5 0.2 34.7 -0.5Q33.9 -1.2 33.9 -2.4Q33.9 -3.6 34.7 -4.3Q35.4 -5.1 37 -5.3L39.3 -5.6V-5.8Q39.3 -6.6 38.8 -7Q38.4 -7.3 37.7 -7.3Q37 -7.3 36.5 -7.1Q35.9 -6.8 35.3 -6.3L34.2 -7.5Q34.9 -8.2 35.8 -8.6Q36.7 -9 37.9 -9Q39.7 -9 40.5 -8.1Q41.4 -7.2 41.4 -5.4ZM39.3 -3.6V-4.1L37.4 -3.9Q36.7 -3.8 36.4 -3.5Q36 -3.2 36 -2.6Q36 -2.1 36.4 -1.8Q36.7 -1.4 37.3 -1.4Q38.2 -1.4 38.7 -2Q39.3 -2.6 39.3 -3.6ZM53.4 -0.3Q53 -0.1 52.6 0.1Q52.1 0.2 51.5 0.2Q50.2 0.2 49.5 -0.5Q48.8 -1.1 48.8 -2.4V-7H47.4V-8.8H48.8V-10.9L51.1 -11.5V-8.8H53.2V-7H51.1V-2.5Q51.1 -2 51.3 -1.7Q51.5 -1.5 52 -1.5Q52.2 -1.5 52.4 -1.6Q52.6 -1.6 52.8 -1.8ZM62.5 -3.8H56.6Q56.7 -2.6 57.3 -2.1Q57.9 -1.5 59 -1.5Q59.5 -1.5 60.1 -1.7Q60.6 -2 61.2 -2.5L62.4 -1.3Q61.7 -0.5 60.8 -0.2Q59.9 0.2 58.7 0.2Q56.7 0.2 55.5 -1Q54.4 -2.1 54.4 -4.3Q54.4 -6.4 55.6 -7.7Q56.8 -9 58.6 -9Q60.4 -9 61.5 -7.9Q62.5 -6.7 62.5 -4.6ZM60.4 -5.3Q60.4 -6.3 59.9 -6.8Q59.5 -7.3 58.6 -7.3Q57.8 -7.3 57.3 -6.8Q56.7 -6.2 56.6 -5.3ZM72.3 0H70.1V-5Q70.1 -6.1 69.7 -6.6Q69.3 -7.2 68.4 -7.2Q67.6 -7.2 67.1 -6.6Q66.6 -5.9 66.6 -5V0H64.3V-8.8H66.6V-7.4H66.6Q67.1 -8.2 67.8 -8.6Q68.5 -9 69.4 -9Q70.8 -9 71.6 -8Q72.3 -7.1 72.3 -5.4ZM75.7 -10.2Q75.1 -10.2 74.7 -10.6Q74.3 -11 74.3 -11.5Q74.3 -12.1 74.7 -12.5Q75.1 -12.9 75.7 -12.9Q76.3 -12.9 76.7 -12.5Q77.1 -12.1 77.1 -11.5Q77.1 -11 76.7 -10.6Q76.3 -10.2 75.7 -10.2ZM76.8 0H74.6V-8.8H76.8ZM78.5 -0.9 79.6 -2.4Q80.1 -1.9 80.6 -1.7Q81.2 -1.5 81.9 -1.5Q82.5 -1.5 82.9 -1.7Q83.3 -2 83.3 -2.4Q83.3 -2.8 83 -3.1Q82.7 -3.3 81.9 -3.5Q80.2 -3.8 79.5 -4.4Q78.8 -5.1 78.8 -6.2Q78.8 -7.4 79.8 -8.2Q80.7 -9 82.2 -9Q83 -9 83.8 -8.7Q84.5 -8.5 85.1 -8L84.1 -6.6Q83.6 -7 83.1 -7.1Q82.7 -7.3 82.2 -7.3Q81.5 -7.3 81.2 -7.1Q80.9 -6.8 80.9 -6.4Q80.9 -6 81.2 -5.8Q81.6 -5.6 82.5 -5.4Q83.9 -5.1 84.6 -4.4Q85.3 -3.8 85.3 -2.7Q85.3 -1.3 84.3 -0.6Q83.4 0.2 81.8 0.2Q80.9 0.2 80 -0.1Q79.2 -0.4 78.5 -0.9ZM88.2 -10.2Q87.6 -10.2 87.2 -10.6Q86.8 -11 86.8 -11.5Q86.8 -12.1 87.2 -12.5Q87.6 -12.9 88.2 -12.9Q88.8 -12.9 89.2 -12.5Q89.6 -12.1 89.6 -11.5Q89.6 -11 89.2 -10.6Q88.8 -10.2 88.2 -10.2ZM89.3 0H87V-8.8H89.3Z",90.5],alt:["M7.9 0H6.3L2.7 -4.3Q2.6 -4.5 2.5 -4.6Q2.5 -4.6 2.4 -4.7H2.4V0H1.2V-9.5H2.4V-5.1H2.4Q2.5 -5.1 2.5 -5.2Q2.6 -5.3 2.7 -5.4L6.2 -9.5H7.6L3.6 -5ZM13.9 0H12.7V-1H12.7Q12.4 -0.4 11.8 -0.1Q11.3 0.2 10.6 0.2Q9.7 0.2 9.1 -0.4Q8.5 -1 8.5 -1.9Q8.5 -2.7 9.1 -3.3Q9.7 -3.9 10.8 -4L12.7 -4.3V-4.5Q12.7 -5.3 12.3 -5.7Q12 -6 11.3 -6Q10.8 -6 10.3 -5.8Q9.8 -5.6 9.4 -5.2L8.7 -5.8Q9.2 -6.4 9.9 -6.7Q10.5 -7 11.4 -7Q12.6 -7 13.2 -6.3Q13.9 -5.7 13.9 -4.4ZM12.7 -2.8V-3.4L11.1 -3.2Q10.4 -3.1 10 -2.8Q9.6 -2.5 9.6 -2Q9.6 -1.4 10 -1.1Q10.3 -0.8 10.8 -0.8Q11.7 -0.8 12.2 -1.3Q12.7 -1.9 12.7 -2.8ZM19.3 -5.8Q19.2 -5.9 19.1 -5.9Q19 -5.9 18.8 -5.9Q18 -5.9 17.5 -5.2Q17.1 -4.5 17.1 -3.5V0H15.9V-6.8H17.1V-5.5H17.1Q17.3 -6.2 17.8 -6.5Q18.3 -6.9 18.9 -6.9Q19.1 -6.9 19.3 -6.9Q19.4 -6.9 19.6 -6.8ZM20.1 -0.6 20.7 -1.4Q21.1 -1.1 21.5 -0.9Q22 -0.8 22.5 -0.8Q23.1 -0.8 23.5 -1Q23.8 -1.3 23.8 -1.8Q23.8 -2.2 23.5 -2.5Q23.2 -2.8 22.5 -2.9Q21.3 -3.3 20.8 -3.8Q20.3 -4.3 20.3 -5Q20.3 -5.8 20.9 -6.4Q21.6 -7 22.7 -7Q23.3 -7 23.8 -6.8Q24.3 -6.6 24.8 -6.3L24.2 -5.5Q23.8 -5.8 23.4 -5.9Q23.1 -6 22.7 -6Q22 -6 21.7 -5.8Q21.4 -5.5 21.4 -5.1Q21.4 -4.6 21.7 -4.4Q22 -4.2 22.8 -4Q23.9 -3.7 24.4 -3.2Q24.9 -2.7 24.9 -1.9Q24.9 -0.9 24.2 -0.4Q23.6 0.2 22.4 0.2Q21.7 0.2 21.2 -0Q20.6 -0.2 20.1 -0.6ZM22.9 0V0.7Q23.4 0.7 23.8 1Q24.1 1.2 24.1 1.7Q24.1 2.3 23.7 2.6Q23.2 2.9 22.4 2.9Q22.2 2.9 22.1 2.9Q22 2.9 21.8 2.8L21.8 2.3Q22 2.3 22.1 2.3Q22.2 2.3 22.3 2.3Q22.8 2.3 23 2.1Q23.2 2 23.2 1.7Q23.2 1.4 23 1.3Q22.8 1.2 22.4 1.2Q22.4 1.2 22.3 1.2Q22.2 1.2 22.1 1.2V0ZM26.5 0V-6.8H27.7V0ZM29.8 0V-10.1H31V0ZM33.1 0V-6.8H34.3V0ZM42.1 0H40.6L37.6 -3.3H37.6V0H36.4V-10.1H37.6V-3.7H37.6L40.4 -6.8H41.9L38.8 -3.5ZM43.2 0V-10.1H44.4V0ZM46.5 0V-6.8H47.7V0ZM63.2 0H62.1V-3.9Q62.1 -5 61.7 -5.5Q61.4 -6 60.6 -6Q59.9 -6 59.4 -5.4Q58.9 -4.8 58.9 -3.9V0H57.8V-4Q57.8 -5 57.4 -5.5Q57 -6 56.3 -6Q55.5 -6 55.1 -5.4Q54.6 -4.8 54.6 -3.9V0H53.5V-6.8H54.6V-5.7H54.7Q55 -6.3 55.5 -6.7Q56.1 -7 56.8 -7Q57.5 -7 58 -6.6Q58.5 -6.2 58.7 -5.6Q59.1 -6.3 59.6 -6.6Q60.2 -7 61 -7Q62.1 -7 62.6 -6.3Q63.2 -5.6 63.2 -4.2ZM70.1 0H68.9V-1H68.9Q68.6 -0.4 68 -0.1Q67.5 0.2 66.9 0.2Q65.9 0.2 65.3 -0.4Q64.7 -1 64.7 -1.9Q64.7 -2.7 65.3 -3.3Q65.9 -3.9 67 -4L68.9 -4.3V-4.5Q68.9 -5.3 68.5 -5.7Q68.2 -6 67.5 -6Q67 -6 66.5 -5.8Q66 -5.6 65.6 -5.2L64.9 -5.8Q65.4 -6.4 66.1 -6.7Q66.8 -7 67.6 -7Q68.8 -7 69.4 -6.3Q70.1 -5.7 70.1 -4.4ZM68.9 -2.8V-3.4L67.3 -3.2Q66.6 -3.1 66.2 -2.8Q65.8 -2.5 65.8 -2Q65.8 -1.4 66.2 -1.1Q66.5 -0.8 67.1 -0.8Q67.9 -0.8 68.4 -1.3Q68.9 -1.9 68.9 -2.8ZM77 -0.5Q76.6 -0.2 76.1 0Q75.6 0.2 75 0.2Q73.5 0.2 72.6 -0.7Q71.7 -1.6 71.7 -3.3Q71.7 -4.9 72.6 -5.9Q73.5 -7 75.1 -7Q75.7 -7 76.2 -6.8Q76.7 -6.7 77.2 -6.3L76.7 -5.5Q76.3 -5.8 75.9 -5.9Q75.6 -6 75.1 -6Q74 -6 73.4 -5.3Q72.8 -4.5 72.8 -3.4Q72.8 -2.1 73.5 -1.5Q74.1 -0.8 75.1 -0.8Q75.4 -0.8 75.8 -0.9Q76.1 -1 76.5 -1.3ZM75 0V0.7Q75.6 0.7 75.9 1Q76.3 1.2 76.3 1.7Q76.3 2.3 75.8 2.6Q75.3 2.9 74.6 2.9Q74.3 2.9 74.2 2.9Q74.1 2.9 73.9 2.8L74 2.3Q74.1 2.3 74.3 2.3Q74.4 2.3 74.4 2.3Q74.9 2.3 75.1 2.1Q75.4 2 75.4 1.7Q75.4 1.4 75.2 1.3Q75 1.2 74.5 1.2Q74.5 1.2 74.4 1.2Q74.4 1.2 74.3 1.2V0Z",77.4],rozet:null,w:162,simge:{d:"M9 14.500c-3-3-2.500-7 .500-9.500s7.500-2.500 10 0s2.500 6.500 0 9.500c-2 2.300-5 2.500-7.500 1.200zM9 14.500l3 1.200-5.500 5.600a1.900 1.900 0 0 1-2.800-2.800z",dolu:0},genis:[984,671.1],adres:null,dar:[101,927]},{id:"bahce",tur:"kart",ad:"Bahçe ve deniz",altyazi:"Dışarısı",detay:"Evin dışı: çiftlik, koy ve bahçe.",ust:"d",kume:"bahce",renk:["#53d78c","#45d4b2"],yazi:["M1.4 0V-12.3H5.6Q7.5 -12.3 8.6 -11.5Q9.6 -10.7 9.6 -9.3Q9.6 -8.3 9 -7.6Q8.5 -6.8 7.5 -6.5V-6.5Q8.7 -6.3 9.4 -5.5Q10.1 -4.8 10.1 -3.6Q10.1 -2 8.9 -1Q7.7 0 5.8 0ZM3.8 -10.4V-7.2H5.1Q6 -7.2 6.6 -7.6Q7.2 -8.1 7.2 -8.9Q7.2 -9.7 6.6 -10.1Q6.1 -10.4 5.1 -10.4ZM3.8 -5.4V-1.8H5.4Q6.5 -1.8 7.1 -2.3Q7.7 -2.8 7.7 -3.6Q7.7 -4.5 7 -4.9Q6.4 -5.4 5.3 -5.4ZM18.9 0H16.7V-1.2H16.7Q16.2 -0.5 15.6 -0.1Q14.9 0.2 14.1 0.2Q12.9 0.2 12.1 -0.5Q11.3 -1.2 11.3 -2.4Q11.3 -3.6 12.1 -4.3Q12.9 -5.1 14.5 -5.3L16.7 -5.6V-5.8Q16.7 -6.6 16.3 -7Q15.8 -7.3 15.1 -7.3Q14.5 -7.3 13.9 -7.1Q13.3 -6.8 12.8 -6.3L11.6 -7.5Q12.3 -8.2 13.2 -8.6Q14.2 -9 15.3 -9Q17.1 -9 18 -8.1Q18.9 -7.2 18.9 -5.4ZM16.7 -3.6V-4.1L14.9 -3.9Q14.2 -3.8 13.8 -3.5Q13.4 -3.2 13.4 -2.6Q13.4 -2.1 13.8 -1.8Q14.2 -1.4 14.7 -1.4Q15.6 -1.4 16.2 -2Q16.7 -2.6 16.7 -3.6ZM29.2 0H26.9V-5Q26.9 -6.1 26.5 -6.6Q26.1 -7.2 25.3 -7.2Q24.5 -7.2 23.9 -6.6Q23.4 -5.9 23.4 -5V0H21.1V-13H23.4V-7.5H23.4Q23.9 -8.2 24.6 -8.6Q25.3 -9 26.2 -9Q27.7 -9 28.4 -8.1Q29.2 -7.2 29.2 -5.4ZM38.5 -1Q37.8 -0.4 37.1 -0.1Q36.3 0.2 35.4 0.2Q33.3 0.2 32.1 -1Q30.9 -2.2 30.9 -4.2Q30.9 -6.4 32.1 -7.7Q33.4 -9 35.5 -9Q36.5 -9 37.2 -8.7Q37.9 -8.4 38.5 -7.8L37.3 -6.5Q36.9 -6.8 36.5 -7Q36 -7.2 35.5 -7.2Q34.4 -7.2 33.8 -6.4Q33.2 -5.7 33.2 -4.3Q33.2 -3 33.8 -2.3Q34.5 -1.6 35.5 -1.6Q35.9 -1.6 36.4 -1.8Q36.8 -1.9 37.3 -2.3ZM35.7 0V0.8Q36.5 0.8 36.9 1.1Q37.3 1.5 37.3 2.1Q37.3 3 36.6 3.4Q36 3.8 34.8 3.8Q34.5 3.8 34.4 3.8Q34.2 3.8 33.9 3.8L34 2.8Q34.2 2.8 34.3 2.8Q34.5 2.8 34.6 2.8Q35.2 2.8 35.4 2.6Q35.7 2.5 35.7 2.1Q35.7 1.8 35.5 1.7Q35.2 1.5 34.7 1.5Q34.7 1.5 34.6 1.5Q34.5 1.5 34.4 1.6V0ZM47.7 -3.8H41.8Q41.9 -2.6 42.5 -2.1Q43.1 -1.5 44.1 -1.5Q44.7 -1.5 45.2 -1.7Q45.8 -2 46.3 -2.5L47.6 -1.3Q46.8 -0.5 45.9 -0.2Q45 0.2 43.9 0.2Q41.9 0.2 40.7 -1Q39.5 -2.1 39.5 -4.3Q39.5 -6.4 40.7 -7.7Q42 -9 43.8 -9Q45.6 -9 46.7 -7.9Q47.7 -6.7 47.7 -4.6ZM45.5 -5.3Q45.5 -6.3 45.1 -6.8Q44.6 -7.3 43.8 -7.3Q43 -7.3 42.5 -6.8Q41.9 -6.2 41.8 -5.3ZM61.9 -8.8 58.6 0H56.1L52.9 -8.8H55.3L57.1 -3.1Q57.2 -2.7 57.3 -2.4Q57.4 -2.1 57.4 -1.8H57.4Q57.5 -2.1 57.6 -2.4Q57.6 -2.7 57.7 -3.1L59.6 -8.8ZM70.8 -3.8H64.9Q65 -2.6 65.6 -2.1Q66.2 -1.5 67.3 -1.5Q67.8 -1.5 68.4 -1.7Q68.9 -2 69.5 -2.5L70.7 -1.3Q70 -0.5 69.1 -0.2Q68.2 0.2 67 0.2Q65 0.2 63.8 -1Q62.7 -2.1 62.7 -4.3Q62.7 -6.4 63.9 -7.7Q65.1 -9 66.9 -9Q68.7 -9 69.8 -7.9Q70.8 -6.7 70.8 -4.6ZM68.7 -5.3Q68.7 -6.3 68.2 -6.8Q67.7 -7.3 66.9 -7.3Q66.1 -7.3 65.6 -6.8Q65 -6.2 64.9 -5.3ZM83.1 -1.3Q82.6 -0.5 81.9 -0.2Q81.2 0.2 80.3 0.2Q78.6 0.2 77.6 -1Q76.6 -2.1 76.6 -4.2Q76.6 -6.4 77.7 -7.7Q78.8 -9 80.6 -9Q81.5 -9 82.1 -8.6Q82.7 -8.3 83.1 -7.7H83.1V-13H85.4V0H83.1V-1.3ZM78.9 -4.3Q78.9 -3 79.5 -2.3Q80 -1.6 81 -1.6Q82 -1.6 82.5 -2.3Q83.1 -3 83.1 -4.2V-5Q83.1 -5.9 82.6 -6.6Q82 -7.2 81.1 -7.2Q80.1 -7.2 79.5 -6.4Q78.9 -5.6 78.9 -4.3ZM95.4 -3.8H89.5Q89.5 -2.6 90.2 -2.1Q90.8 -1.5 91.8 -1.5Q92.3 -1.5 92.9 -1.7Q93.5 -2 94 -2.5L95.3 -1.3Q94.5 -0.5 93.6 -0.2Q92.7 0.2 91.6 0.2Q89.6 0.2 88.4 -1Q87.2 -2.1 87.2 -4.3Q87.2 -6.4 88.4 -7.7Q89.6 -9 91.5 -9Q93.3 -9 94.3 -7.9Q95.4 -6.7 95.4 -4.6ZM93.2 -5.3Q93.2 -6.3 92.8 -6.8Q92.3 -7.3 91.5 -7.3Q90.7 -7.3 90.2 -6.8Q89.6 -6.2 89.5 -5.3ZM105.2 0H102.9V-5Q102.9 -6.1 102.5 -6.6Q102.1 -7.2 101.3 -7.2Q100.5 -7.2 100 -6.6Q99.4 -5.9 99.4 -5V0H97.1V-8.8H99.4V-7.4H99.5Q99.9 -8.2 100.7 -8.6Q101.4 -9 102.3 -9Q103.7 -9 104.5 -8Q105.2 -7.1 105.2 -5.4ZM108.6 -10.2Q108 -10.2 107.6 -10.6Q107.2 -11 107.2 -11.5Q107.2 -12.1 107.6 -12.5Q108 -12.9 108.6 -12.9Q109.2 -12.9 109.6 -12.5Q110 -12.1 110 -11.5Q110 -11 109.6 -10.6Q109.2 -10.2 108.6 -10.2ZM109.7 0H107.4V-8.8H109.7ZM118.6 -7.6 114.1 -1.7H118.7V0H111.1V-1L115.7 -7H111.5V-8.8H118.6Z",119],alt:["M1.2 0V-9.5H3.9Q6.4 -9.5 7.7 -8.4Q8.9 -7.2 8.9 -4.9Q8.9 -2.7 7.5 -1.3Q6.1 0 3.8 0ZM2.4 -8.5V-1H3.8Q5.7 -1 6.7 -2Q7.7 -3 7.7 -4.9Q7.7 -6.7 6.7 -7.6Q5.8 -8.5 3.9 -8.5ZM10.6 0V-6.8H11.8V0ZM13.3 -0.6 13.9 -1.4Q14.3 -1.1 14.7 -0.9Q15.2 -0.8 15.7 -0.8Q16.3 -0.8 16.7 -1Q17.1 -1.3 17.1 -1.8Q17.1 -2.2 16.7 -2.5Q16.4 -2.8 15.7 -2.9Q14.5 -3.3 14 -3.8Q13.5 -4.3 13.5 -5Q13.5 -5.8 14.2 -6.4Q14.8 -7 15.9 -7Q16.5 -7 17 -6.8Q17.5 -6.6 18 -6.3L17.4 -5.5Q17 -5.8 16.6 -5.9Q16.3 -6 15.9 -6Q15.3 -6 14.9 -5.8Q14.6 -5.5 14.6 -5.1Q14.6 -4.6 14.9 -4.4Q15.3 -4.2 16 -4Q17.1 -3.7 17.6 -3.2Q18.1 -2.7 18.1 -1.9Q18.1 -0.9 17.5 -0.4Q16.8 0.2 15.6 0.2Q15 0.2 14.4 -0Q13.8 -0.2 13.3 -0.6ZM16.1 0V0.7Q16.7 0.7 17 1Q17.3 1.2 17.3 1.7Q17.3 2.3 16.9 2.6Q16.4 2.9 15.6 2.9Q15.4 2.9 15.3 2.9Q15.2 2.9 15 2.8L15.1 2.3Q15.2 2.3 15.3 2.3Q15.4 2.3 15.5 2.3Q16 2.3 16.2 2.1Q16.5 2 16.5 1.7Q16.5 1.4 16.2 1.3Q16 1.2 15.6 1.2Q15.6 1.2 15.5 1.2Q15.4 1.2 15.3 1.2V0ZM24.6 0H23.5V-1H23.5Q23.1 -0.4 22.6 -0.1Q22.1 0.2 21.4 0.2Q20.4 0.2 19.8 -0.4Q19.3 -1 19.3 -1.9Q19.3 -2.7 19.9 -3.3Q20.4 -3.9 21.6 -4L23.5 -4.3V-4.5Q23.5 -5.3 23.1 -5.7Q22.7 -6 22 -6Q21.5 -6 21 -5.8Q20.5 -5.6 20.1 -5.2L19.4 -5.8Q20 -6.4 20.6 -6.7Q21.3 -7 22.1 -7Q23.3 -7 24 -6.3Q24.6 -5.7 24.6 -4.4ZM23.5 -2.8V-3.4L21.8 -3.2Q21.1 -3.1 20.7 -2.8Q20.4 -2.5 20.4 -2Q20.4 -1.4 20.7 -1.1Q21.1 -0.8 21.6 -0.8Q22.5 -0.8 23 -1.3Q23.5 -1.9 23.5 -2.8ZM30.1 -5.8Q30 -5.9 29.8 -5.9Q29.7 -5.9 29.6 -5.9Q28.7 -5.9 28.3 -5.2Q27.8 -4.5 27.8 -3.5V0H26.7V-6.8H27.8V-5.5H27.8Q28.1 -6.2 28.5 -6.5Q29 -6.9 29.6 -6.9Q29.9 -6.9 30 -6.9Q30.2 -6.9 30.3 -6.8ZM31.5 0V-6.8H32.6V0ZM34.1 -0.6 34.7 -1.4Q35.2 -1.1 35.6 -0.9Q36 -0.8 36.5 -0.8Q37.2 -0.8 37.5 -1Q37.9 -1.3 37.9 -1.8Q37.9 -2.2 37.6 -2.5Q37.3 -2.8 36.6 -2.9Q35.3 -3.3 34.8 -3.8Q34.3 -4.3 34.3 -5Q34.3 -5.8 35 -6.4Q35.6 -7 36.7 -7Q37.3 -7 37.8 -6.8Q38.3 -6.6 38.8 -6.3L38.3 -5.5Q37.8 -5.8 37.5 -5.9Q37.1 -6 36.7 -6Q36.1 -6 35.7 -5.8Q35.4 -5.5 35.4 -5.1Q35.4 -4.6 35.7 -4.4Q36.1 -4.2 36.9 -4Q37.9 -3.7 38.4 -3.2Q39 -2.7 39 -1.9Q39 -0.9 38.3 -0.4Q37.6 0.2 36.5 0.2Q35.8 0.2 35.2 -0Q34.6 -0.2 34.1 -0.6ZM40.6 0V-6.8H41.7V0Z",42.8],rozet:["M5.7 -9.2V-3.1H6.7V-2.1H5.7V0.1H4.6V-2.1H0.3V-3Q0.9 -3.7 1.6 -4.5Q2.2 -5.3 2.7 -6.1Q3.3 -6.9 3.8 -7.6Q4.2 -8.4 4.6 -9.2ZM1.6 -3.1H4.6V-7.5Q4.2 -6.7 3.8 -6.1Q3.3 -5.4 3 -4.9Q2.6 -4.3 2.2 -3.9Q1.9 -3.5 1.6 -3.1ZM14.3 0.2Q12.9 0.2 12 -0.8Q11.1 -1.7 11.1 -3.2Q11.1 -4.8 12 -5.7Q12.9 -6.6 14.5 -6.7Q15.9 -6.7 16.8 -5.8Q17.6 -4.8 17.6 -3.3Q17.6 -1.7 16.7 -0.8Q15.8 0.2 14.3 0.2ZM14.4 -0.8Q15.4 -0.8 15.9 -1.4Q16.5 -2.1 16.5 -3.2Q16.5 -4.4 15.9 -5.1Q15.4 -5.7 14.4 -5.7Q13.4 -5.7 12.8 -5.1Q12.2 -4.4 12.2 -3.2Q12.2 -2.1 12.8 -1.4Q13.4 -0.8 14.4 -0.8ZM24.5 -6.5 21.4 1.3Q21 2.2 20.5 2.6Q19.9 3.1 19.2 3.1Q19 3.1 18.8 3Q18.6 3 18.5 2.9L18.7 2Q18.8 2.1 18.9 2.1Q19.1 2.1 19.2 2.1Q19.6 2.1 19.8 1.9Q20.1 1.7 20.3 1.3L20.8 -0L18.3 -6.5H19.5L21.2 -1.6Q21.2 -1.5 21.3 -1.4Q21.3 -1.3 21.4 -1.1H21.4Q21.4 -1.2 21.4 -1.3Q21.5 -1.4 21.5 -1.6L23.3 -6.5ZM30.9 0H29.8V-1H29.8Q29.4 -0.4 28.9 -0.1Q28.4 0.2 27.7 0.2Q26.6 0.2 26 -0.5Q25.4 -1.2 25.4 -2.6V-6.5H26.5V-2.8Q26.5 -1.8 26.9 -1.3Q27.3 -0.8 28 -0.8Q28.8 -0.8 29.3 -1.3Q29.8 -1.9 29.8 -2.8V-6.5H30.9ZM38.4 0H37.3V-3.7Q37.3 -4.7 36.9 -5.2Q36.5 -5.7 35.8 -5.7Q35 -5.7 34.5 -5.2Q34 -4.6 34 -3.7V0H32.9V-6.5H34V-5.4H34Q34.4 -6 34.9 -6.4Q35.5 -6.7 36.2 -6.7Q37.2 -6.7 37.8 -6Q38.4 -5.3 38.4 -4Z",39.3],w:260,simge:{d:"M12 21v-6.500M12 14.500c-5 0-7.500-3-5.800-6C5.300 5 8.500 3 12 3s6.700 2 5.800 5.500c1.700 3-.800 6-5.800 6zM12 17.500l2.500-2",dolu:0},genis:[858,767.2],adres:null,dar:[260,1003],onceki:"spor"},{id:"bahce0",tur:"kart",ad:"Jetski",altyazi:"Deniz yarışı",detay:"Koyda jetskiye biner, kapılardan sırayla geçerek yarışırsınız.",ust:"bahce",kume:"bahce",renk:["#53d777","#45d4b6"],yazi:["M6.3 -3.8Q6.3 -1.8 5.3 -0.8Q4.3 0.2 2.5 0.2Q1.9 0.2 1.3 0Q0.7 -0.1 0.1 -0.5L1 -2.2Q1.4 -2 1.7 -1.9Q2 -1.8 2.3 -1.8Q3.1 -1.8 3.5 -2.2Q3.9 -2.7 3.9 -3.8L4 -12.3H6.3ZM16.4 -3.8H10.5Q10.6 -2.6 11.2 -2.1Q11.8 -1.5 12.9 -1.5Q13.4 -1.5 14 -1.7Q14.5 -2 15.1 -2.5L16.3 -1.3Q15.6 -0.5 14.7 -0.2Q13.8 0.2 12.6 0.2Q10.6 0.2 9.4 -1Q8.3 -2.1 8.3 -4.3Q8.3 -6.4 9.5 -7.7Q10.7 -9 12.5 -9Q14.3 -9 15.4 -7.9Q16.4 -6.7 16.4 -4.6ZM14.3 -5.3Q14.3 -6.3 13.8 -6.8Q13.4 -7.3 12.5 -7.3Q11.7 -7.3 11.2 -6.8Q10.6 -6.2 10.5 -5.3ZM23.4 -0.3Q23 -0.1 22.5 0.1Q22 0.2 21.4 0.2Q20.1 0.2 19.4 -0.5Q18.8 -1.1 18.8 -2.4V-7H17.3V-8.8H18.8V-10.9L21 -11.5V-8.8H23.1V-7H21V-2.5Q21 -2 21.2 -1.7Q21.4 -1.5 21.9 -1.5Q22.1 -1.5 22.3 -1.6Q22.5 -1.6 22.7 -1.8ZM24.1 -0.9 25.2 -2.4Q25.7 -1.9 26.2 -1.7Q26.8 -1.5 27.5 -1.5Q28.1 -1.5 28.5 -1.7Q28.9 -2 28.9 -2.4Q28.9 -2.8 28.6 -3.1Q28.2 -3.3 27.5 -3.5Q25.8 -3.8 25.1 -4.4Q24.4 -5.1 24.4 -6.2Q24.4 -7.4 25.4 -8.2Q26.3 -9 27.8 -9Q28.6 -9 29.4 -8.7Q30.1 -8.5 30.7 -8L29.7 -6.6Q29.2 -7 28.7 -7.1Q28.3 -7.3 27.7 -7.3Q27.1 -7.3 26.8 -7.1Q26.5 -6.8 26.5 -6.4Q26.5 -6 26.8 -5.8Q27.2 -5.6 28.1 -5.4Q29.5 -5.1 30.2 -4.4Q30.9 -3.8 30.9 -2.7Q30.9 -1.3 29.9 -0.6Q29 0.2 27.4 0.2Q26.4 0.2 25.6 -0.1Q24.8 -0.4 24.1 -0.9ZM40.9 0H38.1L34.9 -4.3H34.9V0H32.6V-13H34.9V-4.8H34.9L37.9 -8.8H40.6L37.2 -4.6ZM43.2 -10.2Q42.6 -10.2 42.2 -10.6Q41.8 -11 41.8 -11.5Q41.8 -12.1 42.2 -12.5Q42.6 -12.9 43.2 -12.9Q43.8 -12.9 44.2 -12.5Q44.6 -12.1 44.6 -11.5Q44.6 -11 44.2 -10.6Q43.8 -10.2 43.2 -10.2ZM44.3 0H42.1V-8.8H44.3Z",45.5],alt:["M1.2 0V-9.5H3.9Q6.4 -9.5 7.7 -8.4Q8.9 -7.2 8.9 -4.9Q8.9 -2.7 7.5 -1.3Q6.1 0 3.8 0ZM2.4 -8.5V-1H3.8Q5.7 -1 6.7 -2Q7.7 -3 7.7 -4.9Q7.7 -6.7 6.7 -7.6Q5.8 -8.5 3.9 -8.5ZM16.1 -3.1H11.3Q11.4 -2 11.9 -1.4Q12.5 -0.8 13.5 -0.8Q14 -0.8 14.5 -1Q14.9 -1.1 15.4 -1.4L15.9 -0.7Q15.4 -0.3 14.8 -0.1Q14.2 0.2 13.4 0.2Q11.9 0.2 11 -0.8Q10.2 -1.7 10.2 -3.3Q10.2 -4.9 11 -6Q11.9 -7 13.3 -7Q14.6 -7 15.4 -6.1Q16.1 -5.2 16.1 -3.7ZM15 -4.1Q15 -5 14.5 -5.5Q14.1 -6 13.3 -6Q12.5 -6 12 -5.5Q11.5 -4.9 11.3 -4.1ZM23.4 0H22.3V-3.9Q22.3 -5 21.9 -5.5Q21.5 -6 20.7 -6Q19.9 -6 19.4 -5.4Q18.9 -4.8 18.9 -3.9V0H17.7V-6.8H18.9V-5.7H18.9Q19.3 -6.3 19.8 -6.6Q20.4 -7 21.1 -7Q22.3 -7 22.8 -6.2Q23.4 -5.5 23.4 -4.2ZM26 -8.4Q25.7 -8.4 25.5 -8.6Q25.2 -8.8 25.2 -9.2Q25.2 -9.5 25.5 -9.7Q25.7 -10 26 -10Q26.4 -10 26.6 -9.7Q26.8 -9.5 26.8 -9.2Q26.8 -8.8 26.6 -8.6Q26.4 -8.4 26 -8.4ZM26.6 0H25.5V-6.8H26.6ZM33.5 -6.4 29.5 -1H33.4V0H27.9V-0.4L31.8 -5.8H28.2V-6.8H33.5ZM44 -6.8 40.8 1.3Q40.4 2.3 39.8 2.7Q39.3 3.2 38.5 3.2Q38.3 3.2 38.1 3.2Q37.9 3.1 37.7 3.1L38 2.1Q38.1 2.2 38.2 2.2Q38.3 2.2 38.5 2.2Q38.9 2.2 39.2 2Q39.4 1.8 39.6 1.4L40.2 -0L37.5 -6.8H38.8L40.6 -1.7Q40.6 -1.6 40.7 -1.5Q40.7 -1.3 40.7 -1.1H40.8Q40.8 -1.2 40.8 -1.3Q40.9 -1.5 40.9 -1.6L42.8 -6.8ZM50 0H48.9V-1H48.8Q48.5 -0.4 48 -0.1Q47.5 0.2 46.8 0.2Q45.8 0.2 45.2 -0.4Q44.6 -1 44.6 -1.9Q44.6 -2.7 45.2 -3.3Q45.8 -3.9 46.9 -4L48.9 -4.3V-4.5Q48.9 -5.3 48.5 -5.7Q48.1 -6 47.4 -6Q46.9 -6 46.4 -5.8Q45.9 -5.6 45.5 -5.2L44.8 -5.8Q45.4 -6.4 46 -6.7Q46.7 -7 47.5 -7Q48.7 -7 49.4 -6.3Q50 -5.7 50 -4.4ZM48.9 -2.8V-3.4L47.2 -3.2Q46.5 -3.1 46.1 -2.8Q45.8 -2.5 45.8 -2Q45.8 -1.4 46.1 -1.1Q46.5 -0.8 47 -0.8Q47.8 -0.8 48.4 -1.3Q48.9 -1.9 48.9 -2.8ZM55.5 -5.8Q55.3 -5.9 55.2 -5.9Q55.1 -5.9 55 -5.9Q54.1 -5.9 53.7 -5.2Q53.2 -4.5 53.2 -3.5V0H52.1V-6.8H53.2V-5.5H53.2Q53.5 -6.2 53.9 -6.5Q54.4 -6.9 55 -6.9Q55.2 -6.9 55.4 -6.9Q55.6 -6.9 55.7 -6.8ZM56.9 0V-6.8H58V0ZM59.5 -0.6 60.1 -1.4Q60.5 -1.1 61 -0.9Q61.4 -0.8 61.9 -0.8Q62.6 -0.8 62.9 -1Q63.3 -1.3 63.3 -1.8Q63.3 -2.2 63 -2.5Q62.6 -2.8 62 -2.9Q60.7 -3.3 60.2 -3.8Q59.7 -4.3 59.7 -5Q59.7 -5.8 60.4 -6.4Q61 -7 62.1 -7Q62.7 -7 63.2 -6.8Q63.7 -6.6 64.2 -6.3L63.7 -5.5Q63.2 -5.8 62.9 -5.9Q62.5 -6 62.1 -6Q61.5 -6 61.1 -5.8Q60.8 -5.5 60.8 -5.1Q60.8 -4.6 61.1 -4.4Q61.5 -4.2 62.3 -4Q63.3 -3.7 63.8 -3.2Q64.4 -2.7 64.4 -1.9Q64.4 -0.9 63.7 -0.4Q63 0.2 61.9 0.2Q61.2 0.2 60.6 -0Q60 -0.2 59.5 -0.6ZM62.3 0V0.7Q62.9 0.7 63.2 1Q63.6 1.2 63.6 1.7Q63.6 2.3 63.1 2.6Q62.6 2.9 61.9 2.9Q61.6 2.9 61.5 2.9Q61.4 2.9 61.2 2.8L61.3 2.3Q61.4 2.3 61.6 2.3Q61.7 2.3 61.8 2.3Q62.2 2.3 62.5 2.1Q62.7 2 62.7 1.7Q62.7 1.4 62.5 1.3Q62.3 1.2 61.8 1.2Q61.8 1.2 61.7 1.2Q61.7 1.2 61.6 1.2V0ZM66 0V-6.8H67.1V0Z",68.2],rozet:null,w:140,simge:{d:"M3 13.500h12.500l5.500-1.500-2 4.500H6zM8 13.500l2-4.500h4.500M13.500 9l3 4.500M3 20.300c1.500 0 1.500-1 3-1s1.500 1 3 1 1.500-1 3-1 1.500 1 3 1 1.500-1 3-1 1.500 1 3 1",dolu:0},genis:[1100,745.8],adres:null,dar:[82,1073]},{id:"bahce1",tur:"kart",ad:"At yarışı",altyazi:"Engelli koşu",detay:"Dörtnala kalkar, kulvar değiştirir, engellerden atlarsın. Nefesini bitirirsen at yorulur, temiz atlayış nefes kazandırır.",ust:"bahce",kume:"bahce",renk:["#53d785","#45d4c1"],yazi:["M0.1 0 4.6 -12.3H7.3L11.8 0H9.3L8.3 -2.8H3.6L2.6 0ZM4.1 -4.7H7.7L6.2 -9.3Q6.1 -9.5 6.1 -9.7Q6 -9.9 6 -10.1H5.9Q5.9 -9.9 5.8 -9.7Q5.8 -9.5 5.7 -9.3ZM18.3 -0.3Q17.9 -0.1 17.4 0.1Q17 0.2 16.4 0.2Q15.1 0.2 14.4 -0.5Q13.7 -1.1 13.7 -2.4V-7H12.3V-8.8H13.7V-10.9L16 -11.5V-8.8H18.1V-7H16V-2.5Q16 -2 16.2 -1.7Q16.4 -1.5 16.8 -1.5Q17.1 -1.5 17.3 -1.6Q17.5 -1.6 17.7 -1.8ZM32.4 -8.8 28.4 1.6Q27.9 2.8 27.1 3.5Q26.3 4.1 25.1 4.1Q24.7 4.1 24.3 4Q23.9 4 23.5 3.8L24.1 2.2Q24.3 2.3 24.5 2.3Q24.7 2.3 24.9 2.3Q25.3 2.3 25.6 2.1Q26 1.9 26.2 1.5L26.8 0.1L23.3 -8.8H25.8L27.6 -3.1Q27.7 -2.8 27.8 -2.6Q27.8 -2.3 27.9 -2H27.9Q28 -2.3 28 -2.5Q28.1 -2.7 28.2 -3L30.1 -8.8ZM40.5 0H38.4V-1.2H38.3Q37.9 -0.5 37.2 -0.1Q36.6 0.2 35.7 0.2Q34.6 0.2 33.8 -0.5Q33 -1.2 33 -2.4Q33 -3.6 33.8 -4.3Q34.5 -5.1 36.1 -5.3L38.4 -5.6V-5.8Q38.4 -6.6 37.9 -7Q37.5 -7.3 36.8 -7.3Q36.2 -7.3 35.6 -7.1Q35 -6.8 34.4 -6.3L33.3 -7.5Q34 -8.2 34.9 -8.6Q35.8 -9 37 -9Q38.8 -9 39.6 -8.1Q40.5 -7.2 40.5 -5.4ZM38.4 -3.6V-4.1L36.5 -3.9Q35.8 -3.8 35.5 -3.5Q35.1 -3.2 35.1 -2.6Q35.1 -2.1 35.5 -1.8Q35.8 -1.4 36.4 -1.4Q37.3 -1.4 37.8 -2Q38.4 -2.6 38.4 -3.6ZM48 -6.8Q47.8 -6.9 47.6 -6.9Q47.4 -6.9 47.1 -6.9Q46.2 -6.9 45.6 -6.2Q45.1 -5.5 45.1 -4.3V0H42.8V-8.8H45.1V-7.1H45.1Q45.4 -8 46 -8.5Q46.6 -8.9 47.4 -8.9Q47.7 -8.9 47.9 -8.9Q48.1 -8.8 48.3 -8.8ZM49.6 0V-8.8H51.9V0ZM53.5 -0.9 54.6 -2.4Q55.1 -1.9 55.6 -1.7Q56.2 -1.5 56.9 -1.5Q57.5 -1.5 57.9 -1.7Q58.3 -2 58.3 -2.4Q58.3 -2.8 58 -3.1Q57.7 -3.3 56.9 -3.5Q55.2 -3.8 54.5 -4.4Q53.8 -5.1 53.8 -6.2Q53.8 -7.4 54.8 -8.2Q55.7 -9 57.2 -9Q58.1 -9 58.8 -8.7Q59.5 -8.5 60.1 -8L59.1 -6.6Q58.6 -7 58.1 -7.1Q57.7 -7.3 57.2 -7.3Q56.5 -7.3 56.2 -7.1Q55.9 -6.8 55.9 -6.4Q55.9 -6 56.2 -5.8Q56.6 -5.6 57.5 -5.4Q58.9 -5.1 59.6 -4.4Q60.3 -3.8 60.3 -2.7Q60.3 -1.3 59.4 -0.6Q58.4 0.2 56.8 0.2Q55.9 0.2 55 -0.1Q54.2 -0.4 53.5 -0.9ZM57.5 0V0.8Q58.3 0.8 58.7 1.1Q59.1 1.5 59.1 2.1Q59.1 3 58.5 3.4Q57.8 3.8 56.6 3.8Q56.4 3.8 56.2 3.8Q56 3.8 55.7 3.8L55.9 2.8Q56 2.8 56.2 2.8Q56.3 2.8 56.5 2.8Q57 2.8 57.3 2.6Q57.6 2.5 57.6 2.1Q57.6 1.8 57.3 1.7Q57.1 1.5 56.6 1.5Q56.5 1.5 56.4 1.5Q56.3 1.5 56.2 1.6V0ZM62 0V-8.8H64.3V0Z",65.5],alt:["M6.3 0H1.2V-9.5H6.1V-8.5H2.4V-5.4H5.8V-4.3H2.4V-1H6.3ZM13.6 0H12.5V-3.9Q12.5 -5 12.1 -5.5Q11.7 -6 11 -6Q10.2 -6 9.6 -5.4Q9.1 -4.8 9.1 -3.9V0H8V-6.8H9.1V-5.7H9.1Q9.5 -6.3 10.1 -6.6Q10.6 -7 11.4 -7Q12.5 -7 13.1 -6.2Q13.6 -5.5 13.6 -4.2ZM21.5 -0.4Q21.5 1.4 20.6 2.3Q19.7 3.2 18.1 3.2Q17.4 3.2 16.7 3Q16.1 2.9 15.5 2.5L16 1.7Q16.5 2 17 2.1Q17.5 2.2 18.1 2.2Q19.2 2.2 19.8 1.6Q20.4 1 20.4 -0.2V-1.1H20.4Q20 -0.5 19.4 -0.2Q18.8 0.2 18 0.2Q16.8 0.2 16 -0.7Q15.2 -1.7 15.2 -3.2Q15.2 -4.9 16.1 -5.9Q16.9 -7 18.3 -7Q19 -7 19.5 -6.7Q20 -6.4 20.4 -5.9H20.4V-6.8H21.5ZM20.4 -3.1V-4.1Q20.4 -4.9 19.8 -5.4Q19.3 -6 18.5 -6Q17.5 -6 16.9 -5.3Q16.4 -4.6 16.4 -3.3Q16.4 -2.1 16.9 -1.4Q17.4 -0.8 18.3 -0.8Q19.3 -0.8 19.8 -1.4Q20.4 -2.1 20.4 -3.1ZM29.2 -3.1H24.4Q24.4 -2 25 -1.4Q25.6 -0.8 26.6 -0.8Q27.1 -0.8 27.5 -1Q28 -1.1 28.4 -1.4L29 -0.7Q28.4 -0.3 27.8 -0.1Q27.2 0.2 26.5 0.2Q25 0.2 24.1 -0.8Q23.2 -1.7 23.2 -3.3Q23.2 -4.9 24.1 -6Q25 -7 26.4 -7Q27.7 -7 28.5 -6.1Q29.2 -5.2 29.2 -3.7ZM28 -4.1Q28 -5 27.6 -5.5Q27.1 -6 26.4 -6Q25.6 -6 25 -5.5Q24.5 -4.9 24.4 -4.1ZM30.8 0V-10.1H31.9V0ZM34.1 0V-10.1H35.2V0ZM38 -8.4Q37.6 -8.4 37.4 -8.6Q37.2 -8.8 37.2 -9.2Q37.2 -9.5 37.4 -9.7Q37.6 -10 38 -10Q38.3 -10 38.6 -9.7Q38.8 -9.5 38.8 -9.2Q38.8 -8.8 38.6 -8.6Q38.3 -8.4 38 -8.4ZM38.5 0H37.4V-6.8H38.5ZM50 0H48.5L45.5 -3.3H45.5V0H44.4V-10.1H45.5V-3.7H45.5L48.3 -6.8H49.8L46.7 -3.5ZM54 0.2Q52.5 0.2 51.6 -0.8Q50.7 -1.7 50.7 -3.3Q50.7 -5 51.6 -6Q52.6 -7 54.2 -7Q55.7 -7 56.6 -6Q57.4 -5.1 57.4 -3.4Q57.4 -1.8 56.5 -0.8Q55.6 0.2 54 0.2ZM54.1 -0.8Q55.1 -0.8 55.7 -1.5Q56.3 -2.2 56.3 -3.4Q56.3 -4.6 55.7 -5.3Q55.1 -6 54.1 -6Q53.1 -6 52.5 -5.3Q51.9 -4.6 51.9 -3.4Q51.9 -2.2 52.5 -1.5Q53.1 -0.8 54.1 -0.8ZM58.5 -0.6 59.1 -1.4Q59.5 -1.1 60 -0.9Q60.4 -0.8 60.9 -0.8Q61.5 -0.8 61.9 -1Q62.3 -1.3 62.3 -1.8Q62.3 -2.2 61.9 -2.5Q61.6 -2.8 61 -2.9Q59.7 -3.3 59.2 -3.8Q58.7 -4.3 58.7 -5Q58.7 -5.8 59.4 -6.4Q60 -7 61.1 -7Q61.7 -7 62.2 -6.8Q62.7 -6.6 63.2 -6.3L62.6 -5.5Q62.2 -5.8 61.9 -5.9Q61.5 -6 61.1 -6Q60.5 -6 60.1 -5.8Q59.8 -5.5 59.8 -5.1Q59.8 -4.6 60.1 -4.4Q60.5 -4.2 61.3 -4Q62.3 -3.7 62.8 -3.2Q63.3 -2.7 63.3 -1.9Q63.3 -0.9 62.7 -0.4Q62 0.2 60.8 0.2Q60.2 0.2 59.6 -0Q59 -0.2 58.5 -0.6ZM61.3 0V0.7Q61.9 0.7 62.2 1Q62.5 1.2 62.5 1.7Q62.5 2.3 62.1 2.6Q61.6 2.9 60.9 2.9Q60.6 2.9 60.5 2.9Q60.4 2.9 60.2 2.8L60.3 2.3Q60.4 2.3 60.5 2.3Q60.6 2.3 60.7 2.3Q61.2 2.3 61.4 2.1Q61.7 2 61.7 1.7Q61.7 1.4 61.5 1.3Q61.2 1.2 60.8 1.2Q60.8 1.2 60.7 1.2Q60.7 1.2 60.5 1.2V0ZM70.5 0H69.4V-1.1H69.3Q69 -0.5 68.5 -0.1Q67.9 0.2 67.2 0.2Q66 0.2 65.4 -0.6Q64.8 -1.3 64.8 -2.7V-6.8H65.9V-2.9Q65.9 -1.8 66.4 -1.3Q66.8 -0.8 67.6 -0.8Q68.4 -0.8 68.9 -1.4Q69.4 -2 69.4 -2.9V-6.8H70.5Z",71.6],rozet:null,w:144,simge:{d:"M7.500 3v8.500a4.500 4.500 0 0 0 9 0V3H20v8.500a8 8 0 0 1-16 0V3zM5.800 7h.01M5.800 11h.01M18.200 7h.01M18.200 11h.01M12 17.800h.01",dolu:0},genis:[1124,831.3],adres:null,dar:[436,1087]},{id:"bahce2",tur:"kart",ad:"Okçuluk",altyazi:"Hedef vurma",detay:"75 saniyede en çok puanı topla. Yayı basılı tutup gerersin, ok uzakta düşer, rüzgâr da hesaba katılır. Uzak ve gezen hedefler daha çok puan verir.",ust:"bahce",kume:"bahce",renk:["#53d793","#45d4cb"],yazi:["M6.6 0.2Q3.9 0.2 2.3 -1.5Q0.7 -3.2 0.7 -6Q0.7 -8.9 2.3 -10.7Q4 -12.5 6.8 -12.5Q9.4 -12.5 11 -10.7Q12.6 -9 12.6 -6.2Q12.6 -3.3 10.9 -1.6Q9.3 0.2 6.6 0.2ZM6.6 -1.8Q8.2 -1.8 9.2 -3Q10.1 -4.1 10.1 -6.1Q10.1 -8.1 9.2 -9.3Q8.3 -10.4 6.7 -10.4Q5.1 -10.4 4.1 -9.2Q3.1 -8.1 3.1 -6.1Q3.1 -4.2 4.1 -3Q5 -1.8 6.6 -1.8ZM22.7 0H19.9L16.7 -4.3H16.7V0H14.4V-13H16.7V-4.8H16.7L19.7 -8.8H22.4L19 -4.6ZM31 -1Q30.3 -0.4 29.6 -0.1Q28.8 0.2 27.9 0.2Q25.8 0.2 24.6 -1Q23.3 -2.2 23.3 -4.2Q23.3 -6.4 24.6 -7.7Q25.9 -9 28 -9Q28.9 -9 29.7 -8.7Q30.4 -8.4 31 -7.8L29.8 -6.5Q29.4 -6.8 28.9 -7Q28.5 -7.2 28 -7.2Q26.9 -7.2 26.3 -6.4Q25.7 -5.7 25.7 -4.3Q25.7 -3 26.3 -2.3Q27 -1.6 28 -1.6Q28.4 -1.6 28.9 -1.8Q29.3 -1.9 29.7 -2.3ZM28.2 0V0.8Q29 0.8 29.4 1.1Q29.8 1.5 29.8 2.1Q29.8 3 29.1 3.4Q28.5 3.8 27.2 3.8Q27 3.8 26.8 3.8Q26.7 3.8 26.4 3.8L26.5 2.8Q26.7 2.8 26.8 2.8Q27 2.8 27.1 2.8Q27.7 2.8 27.9 2.6Q28.2 2.5 28.2 2.1Q28.2 1.8 28 1.7Q27.7 1.5 27.2 1.5Q27.2 1.5 27.1 1.5Q27 1.5 26.9 1.6V0ZM40.5 -0H38.2V-1.3H38.2Q37.7 -0.6 37 -0.2Q36.3 0.2 35.5 0.2Q34 0.2 33.2 -0.7Q32.4 -1.6 32.4 -3.4V-8.8H34.7V-3.7Q34.7 -2.7 35.1 -2.1Q35.5 -1.6 36.3 -1.6Q37.2 -1.6 37.7 -2.2Q38.2 -2.8 38.2 -3.7V-8.8H40.5ZM42.9 0V-13H45.1V0ZM55.4 -0H53.2V-1.3H53.1Q52.7 -0.6 52 -0.2Q51.3 0.2 50.5 0.2Q48.9 0.2 48.2 -0.7Q47.4 -1.6 47.4 -3.4V-8.8H49.6V-3.7Q49.6 -2.7 50.1 -2.1Q50.5 -1.6 51.3 -1.6Q52.1 -1.6 52.7 -2.2Q53.2 -2.8 53.2 -3.7V-8.8H55.4ZM66.1 0H63.3L60.1 -4.3H60.1V0H57.8V-13H60.1V-4.8H60.1L63.1 -8.8H65.8L62.4 -4.6Z",66.1],alt:["M8.4 0H7.3V-4.3H2.4V0H1.2V-9.5H2.4V-5.4H7.3V-9.5H8.4ZM16.3 -3.1H11.5Q11.5 -2 12.1 -1.4Q12.6 -0.8 13.6 -0.8Q14.1 -0.8 14.6 -1Q15 -1.1 15.5 -1.4L16.1 -0.7Q15.5 -0.3 14.9 -0.1Q14.3 0.2 13.5 0.2Q12 0.2 11.2 -0.8Q10.3 -1.7 10.3 -3.3Q10.3 -4.9 11.2 -6Q12 -7 13.4 -7Q14.8 -7 15.5 -6.1Q16.3 -5.2 16.3 -3.7ZM15.1 -4.1Q15.1 -5 14.7 -5.5Q14.2 -6 13.4 -6Q12.6 -6 12.1 -5.5Q11.6 -4.9 11.5 -4.1ZM22.6 -1.1Q22.2 -0.5 21.6 -0.2Q21 0.2 20.2 0.2Q18.9 0.2 18.2 -0.8Q17.4 -1.7 17.4 -3.2Q17.4 -4.9 18.3 -5.9Q19.1 -7 20.5 -7Q21.2 -7 21.7 -6.7Q22.3 -6.4 22.6 -5.9H22.6V-10.1H23.7V0H22.6V-1.1ZM18.6 -3.3Q18.6 -2.1 19.1 -1.5Q19.6 -0.8 20.6 -0.8Q21.5 -0.8 22 -1.4Q22.6 -2.1 22.6 -3.1V-4.1Q22.6 -4.9 22.1 -5.4Q21.5 -6 20.7 -6Q19.7 -6 19.1 -5.3Q18.6 -4.6 18.6 -3.3ZM31.4 -3.1H26.6Q26.6 -2 27.2 -1.4Q27.8 -0.8 28.8 -0.8Q29.3 -0.8 29.7 -1Q30.2 -1.1 30.6 -1.4L31.2 -0.7Q30.6 -0.3 30 -0.1Q29.4 0.2 28.7 0.2Q27.2 0.2 26.3 -0.8Q25.4 -1.7 25.4 -3.3Q25.4 -4.9 26.3 -6Q27.2 -7 28.6 -7Q29.9 -7 30.7 -6.1Q31.4 -5.2 31.4 -3.7ZM30.2 -4.1Q30.2 -5 29.8 -5.5Q29.3 -6 28.6 -6Q27.8 -6 27.3 -5.5Q26.7 -4.9 26.6 -4.1ZM36.3 -9.1Q36.1 -9.2 36 -9.2Q35.8 -9.3 35.6 -9.3Q35.1 -9.3 34.8 -9Q34.6 -8.7 34.6 -8.1V-6.8H36.1V-5.8H34.6V0H33.4V-5.8H32.3V-6.8H33.4V-8.1Q33.4 -9.1 34 -9.7Q34.6 -10.2 35.7 -10.2Q35.9 -10.2 36.2 -10.2Q36.4 -10.1 36.6 -10ZM46.4 -6.8 43.7 0H42.5L40 -6.8H41.2L42.9 -1.9Q43 -1.6 43.1 -1.4Q43.1 -1.2 43.2 -1H43.2Q43.2 -1.2 43.3 -1.5Q43.3 -1.7 43.4 -1.9L45.2 -6.8ZM53.1 0H51.9V-1.1H51.9Q51.6 -0.5 51 -0.1Q50.5 0.2 49.8 0.2Q48.6 0.2 48 -0.6Q47.4 -1.3 47.4 -2.7V-6.8H48.5V-2.9Q48.5 -1.8 48.9 -1.3Q49.3 -0.8 50.1 -0.8Q50.9 -0.8 51.4 -1.4Q51.9 -2 51.9 -2.9V-6.8H53.1ZM58.6 -5.8Q58.5 -5.9 58.4 -5.9Q58.3 -5.9 58.1 -5.9Q57.3 -5.9 56.8 -5.2Q56.4 -4.5 56.4 -3.5V0H55.2V-6.8H56.4V-5.5H56.4Q56.6 -6.2 57.1 -6.5Q57.6 -6.9 58.2 -6.9Q58.4 -6.9 58.6 -6.9Q58.7 -6.9 58.8 -6.8ZM69.7 0H68.6V-3.9Q68.6 -5 68.2 -5.5Q67.9 -6 67.1 -6Q66.4 -6 65.9 -5.4Q65.4 -4.8 65.4 -3.9V0H64.3V-4Q64.3 -5 63.9 -5.5Q63.5 -6 62.8 -6Q62.1 -6 61.6 -5.4Q61.1 -4.8 61.1 -3.9V0H60V-6.8H61.1V-5.7H61.2Q61.5 -6.3 62.1 -6.7Q62.6 -7 63.3 -7Q64 -7 64.5 -6.6Q65 -6.2 65.2 -5.6Q65.6 -6.3 66.2 -6.6Q66.7 -7 67.5 -7Q68.6 -7 69.2 -6.3Q69.7 -5.6 69.7 -4.2ZM76.6 0H75.5V-1H75.4Q75.1 -0.4 74.6 -0.1Q74.1 0.2 73.4 0.2Q72.4 0.2 71.8 -0.4Q71.2 -1 71.2 -1.9Q71.2 -2.7 71.8 -3.3Q72.4 -3.9 73.5 -4L75.5 -4.3V-4.5Q75.5 -5.3 75.1 -5.7Q74.7 -6 74 -6Q73.5 -6 73 -5.8Q72.5 -5.6 72.1 -5.2L71.4 -5.8Q72 -6.4 72.6 -6.7Q73.3 -7 74.1 -7Q75.3 -7 76 -6.3Q76.6 -5.7 76.6 -4.4ZM75.5 -2.8V-3.4L73.8 -3.2Q73.1 -3.1 72.7 -2.8Q72.4 -2.5 72.4 -2Q72.4 -1.4 72.7 -1.1Q73.1 -0.8 73.6 -0.8Q74.4 -0.8 74.9 -1.3Q75.5 -1.9 75.5 -2.8Z",77.6],rozet:null,w:150,simge:{d:"M6 3.500C14.500 4 20 9.500 20.500 18M6 3.500L20.500 18M3.500 20.500L15 9M15 9l.300 3M15 9l-3-.300M3.500 20.500v-3.300M3.500 20.500h3.300",dolu:0},genis:[990,900.7],adres:null,dar:[95,1138]},{id:"bahce3",tur:"kart",ad:"Saklambaç",altyazi:"Kılık değiştirme",detay:"Kuklalar eşya kılığına girip saklanır. Birlikte botları ararsınız ya da biriniz ebe olur. Sahte eşyalara dikkat.",ust:"bahce",kume:"bahce",renk:["#53d7a2","#45d3d4"],yazi:["M0.6 -1.4 1.9 -2.9Q2.6 -2.3 3.3 -2Q4 -1.7 4.8 -1.7Q5.9 -1.7 6.4 -2.2Q6.9 -2.6 6.9 -3.3Q6.9 -4.1 6.5 -4.5Q6 -4.9 4.8 -5.2Q2.9 -5.7 2 -6.5Q1.1 -7.4 1.1 -8.8Q1.1 -10.4 2.3 -11.4Q3.4 -12.5 5.4 -12.5Q6.4 -12.5 7.4 -12.1Q8.3 -11.8 9 -11.1L7.7 -9.6Q7.1 -10.1 6.5 -10.3Q6 -10.5 5.3 -10.5Q4.4 -10.5 3.9 -10.1Q3.4 -9.7 3.4 -9.1Q3.4 -8.4 3.8 -8.1Q4.3 -7.7 5.5 -7.4Q7.5 -6.9 8.4 -6Q9.2 -5.1 9.2 -3.6Q9.2 -1.9 8.1 -0.8Q6.9 0.2 4.8 0.2Q3.5 0.2 2.4 -0.2Q1.3 -0.6 0.6 -1.4ZM18 0H15.8V-1.2H15.8Q15.3 -0.5 14.7 -0.1Q14 0.2 13.2 0.2Q12 0.2 11.2 -0.5Q10.4 -1.2 10.4 -2.4Q10.4 -3.6 11.2 -4.3Q12 -5.1 13.5 -5.3L15.8 -5.6V-5.8Q15.8 -6.6 15.4 -7Q14.9 -7.3 14.2 -7.3Q13.6 -7.3 13 -7.1Q12.4 -6.8 11.9 -6.3L10.7 -7.5Q11.4 -8.2 12.3 -8.6Q13.3 -9 14.4 -9Q16.2 -9 17.1 -8.1Q18 -7.2 18 -5.4ZM15.8 -3.6V-4.1L14 -3.9Q13.3 -3.8 12.9 -3.5Q12.5 -3.2 12.5 -2.6Q12.5 -2.1 12.9 -1.8Q13.3 -1.4 13.8 -1.4Q14.7 -1.4 15.3 -2Q15.8 -2.6 15.8 -3.6ZM28.5 0H25.7L22.5 -4.3H22.5V0H20.2V-13H22.5V-4.8H22.5L25.5 -8.8H28.2L24.8 -4.6ZM29.7 0V-13H32V0ZM41.3 0H39.1V-1.2H39.1Q38.6 -0.5 38 -0.1Q37.3 0.2 36.5 0.2Q35.3 0.2 34.5 -0.5Q33.7 -1.2 33.7 -2.4Q33.7 -3.6 34.5 -4.3Q35.3 -5.1 36.8 -5.3L39.1 -5.6V-5.8Q39.1 -6.6 38.7 -7Q38.2 -7.3 37.5 -7.3Q36.9 -7.3 36.3 -7.1Q35.7 -6.8 35.2 -6.3L34 -7.5Q34.7 -8.2 35.6 -8.6Q36.6 -9 37.7 -9Q39.5 -9 40.4 -8.1Q41.3 -7.2 41.3 -5.4ZM39.1 -3.6V-4.1L37.3 -3.9Q36.6 -3.8 36.2 -3.5Q35.8 -3.2 35.8 -2.6Q35.8 -2.1 36.2 -1.8Q36.6 -1.4 37.1 -1.4Q38 -1.4 38.6 -2Q39.1 -2.6 39.1 -3.6ZM57 0H54.7V-5Q54.7 -6.1 54.3 -6.6Q53.9 -7.2 53.1 -7.2Q52.4 -7.2 51.9 -6.5Q51.4 -5.9 51.4 -4.9V0H49.1V-5.1Q49.1 -6.1 48.7 -6.7Q48.3 -7.2 47.5 -7.2Q46.8 -7.2 46.3 -6.6Q45.8 -5.9 45.8 -4.9V0H43.5V-8.8H45.8V-7.5H45.8Q46.3 -8.2 47 -8.6Q47.7 -9 48.6 -9Q49.5 -9 50.2 -8.5Q50.8 -8.1 51.1 -7.4Q51.6 -8.2 52.4 -8.6Q53.1 -9 54.1 -9Q55.5 -9 56.2 -8.1Q57 -7.2 57 -5.4ZM61.5 -1H61.5V0H59.2V-13H61.5V-7.5H61.5Q62 -8.2 62.7 -8.6Q63.5 -9 64.4 -9Q66.1 -9 67.1 -7.8Q68 -6.6 68 -4.6Q68 -2.4 66.9 -1.1Q65.9 0.2 64 0.2Q63.2 0.2 62.6 -0.1Q61.9 -0.4 61.5 -1ZM61.4 -4.7V-3.7Q61.4 -2.8 62 -2.2Q62.6 -1.6 63.5 -1.6Q64.5 -1.6 65.1 -2.4Q65.7 -3.2 65.7 -4.6Q65.7 -5.8 65.1 -6.5Q64.6 -7.2 63.6 -7.2Q62.7 -7.2 62.1 -6.5Q61.4 -5.8 61.4 -4.7ZM76.8 0H74.6V-1.2H74.6Q74.1 -0.5 73.4 -0.1Q72.8 0.2 72 0.2Q70.8 0.2 70 -0.5Q69.2 -1.2 69.2 -2.4Q69.2 -3.6 70 -4.3Q70.8 -5.1 72.3 -5.3L74.6 -5.6V-5.8Q74.6 -6.6 74.2 -7Q73.7 -7.3 73 -7.3Q72.4 -7.3 71.8 -7.1Q71.2 -6.8 70.7 -6.3L69.5 -7.5Q70.2 -8.2 71.1 -8.6Q72 -9 73.2 -9Q75 -9 75.9 -8.1Q76.8 -7.2 76.8 -5.4ZM74.6 -3.6V-4.1L72.8 -3.9Q72 -3.8 71.7 -3.5Q71.3 -3.2 71.3 -2.6Q71.3 -2.1 71.7 -1.8Q72 -1.4 72.6 -1.4Q73.5 -1.4 74.1 -2Q74.6 -2.6 74.6 -3.6ZM86.1 -1Q85.5 -0.4 84.7 -0.1Q83.9 0.2 83 0.2Q80.9 0.2 79.7 -1Q78.5 -2.2 78.5 -4.2Q78.5 -6.4 79.8 -7.7Q81 -9 83.1 -9Q84.1 -9 84.8 -8.7Q85.6 -8.4 86.1 -7.8L84.9 -6.5Q84.5 -6.8 84.1 -7Q83.7 -7.2 83.1 -7.2Q82.1 -7.2 81.4 -6.4Q80.8 -5.7 80.8 -4.3Q80.8 -3 81.5 -2.3Q82.1 -1.6 83.2 -1.6Q83.6 -1.6 84 -1.8Q84.5 -1.9 84.9 -2.3ZM83.3 0V0.8Q84.1 0.8 84.5 1.1Q84.9 1.5 84.9 2.1Q84.9 3 84.3 3.4Q83.6 3.8 82.4 3.8Q82.1 3.8 82 3.8Q81.8 3.8 81.5 3.8L81.6 2.8Q81.8 2.8 82 2.8Q82.1 2.8 82.2 2.8Q82.8 2.8 83.1 2.6Q83.3 2.5 83.3 2.1Q83.3 1.8 83.1 1.7Q82.8 1.5 82.3 1.5Q82.3 1.5 82.2 1.5Q82.1 1.5 82 1.6V0Z",86.5],alt:["M7.9 0H6.3L2.7 -4.3Q2.6 -4.5 2.5 -4.6Q2.5 -4.6 2.4 -4.7H2.4V0H1.2V-9.5H2.4V-5.1H2.4Q2.5 -5.1 2.5 -5.2Q2.6 -5.3 2.7 -5.4L6.2 -9.5H7.6L3.6 -5ZM9 0V-6.8H10.1V0ZM12.3 0V-10.1H13.4V0ZM15.6 0V-6.8H16.7V0ZM24.6 0H23L20.1 -3.3H20V0H18.9V-10.1H20V-3.7H20.1L22.9 -6.8H24.4L21.2 -3.5ZM34.1 -1.1Q33.7 -0.5 33.1 -0.2Q32.5 0.2 31.7 0.2Q30.4 0.2 29.7 -0.8Q28.9 -1.7 28.9 -3.2Q28.9 -4.9 29.8 -5.9Q30.6 -7 32 -7Q32.7 -7 33.2 -6.7Q33.7 -6.4 34.1 -5.9H34.1V-10.1H35.2V0H34.1V-1.1ZM30.1 -3.3Q30.1 -2.1 30.6 -1.5Q31.1 -0.8 32 -0.8Q33 -0.8 33.5 -1.4Q34.1 -2.1 34.1 -3.1V-4.1Q34.1 -4.9 33.5 -5.4Q33 -6 32.2 -6Q31.2 -6 30.6 -5.3Q30.1 -4.6 30.1 -3.3ZM42.9 -3.1H38.1Q38.1 -2 38.7 -1.4Q39.3 -0.8 40.3 -0.8Q40.7 -0.8 41.2 -1Q41.7 -1.1 42.1 -1.4L42.7 -0.7Q42.1 -0.3 41.5 -0.1Q40.9 0.2 40.2 0.2Q38.7 0.2 37.8 -0.8Q36.9 -1.7 36.9 -3.3Q36.9 -4.9 37.8 -6Q38.7 -7 40.1 -7Q41.4 -7 42.1 -6.1Q42.9 -5.2 42.9 -3.7ZM41.7 -4.1Q41.7 -5 41.3 -5.5Q40.8 -6 40 -6Q39.3 -6 38.7 -5.5Q38.2 -4.9 38.1 -4.1ZM50.4 -0.4Q50.4 1.4 49.4 2.3Q48.5 3.2 46.9 3.2Q46.2 3.2 45.6 3Q44.9 2.9 44.3 2.5L44.8 1.7Q45.3 2 45.8 2.1Q46.3 2.2 46.9 2.2Q48 2.2 48.6 1.6Q49.2 1 49.2 -0.2V-1.1H49.2Q48.8 -0.5 48.2 -0.2Q47.7 0.2 46.9 0.2Q45.6 0.2 44.8 -0.7Q44 -1.7 44 -3.2Q44 -4.9 44.9 -5.9Q45.8 -7 47.2 -7Q47.8 -7 48.4 -6.7Q48.9 -6.4 49.2 -5.9H49.2V-6.8H50.4ZM49.2 -3.1V-4.1Q49.2 -4.9 48.7 -5.4Q48.1 -6 47.3 -6Q46.3 -6 45.8 -5.3Q45.2 -4.6 45.2 -3.3Q45.2 -2.1 45.7 -1.4Q46.3 -0.8 47.2 -0.8Q48.1 -0.8 48.7 -1.4Q49.2 -2.1 49.2 -3.1ZM49.1 -9.8Q49.1 -9 48.6 -8.5Q48 -8.1 47.3 -8.1Q46.5 -8.1 46 -8.5Q45.5 -9 45.5 -9.8H46.1Q46.2 -9.3 46.5 -9Q46.8 -8.7 47.3 -8.7Q47.7 -8.7 48.1 -9Q48.4 -9.3 48.4 -9.8ZM53.1 -8.4Q52.8 -8.4 52.5 -8.6Q52.3 -8.8 52.3 -9.2Q52.3 -9.5 52.5 -9.7Q52.8 -10 53.1 -10Q53.4 -10 53.7 -9.7Q53.9 -9.5 53.9 -9.2Q53.9 -8.8 53.7 -8.6Q53.4 -8.4 53.1 -8.4ZM53.7 0H52.5V-6.8H53.7ZM55.2 -0.6 55.8 -1.4Q56.2 -1.1 56.6 -0.9Q57.1 -0.8 57.6 -0.8Q58.2 -0.8 58.6 -1Q59 -1.3 59 -1.8Q59 -2.2 58.6 -2.5Q58.3 -2.8 57.6 -2.9Q56.4 -3.3 55.9 -3.8Q55.4 -4.3 55.4 -5Q55.4 -5.8 56.1 -6.4Q56.7 -7 57.8 -7Q58.4 -7 58.9 -6.8Q59.4 -6.6 59.9 -6.3L59.3 -5.5Q58.9 -5.8 58.5 -5.9Q58.2 -6 57.8 -6Q57.1 -6 56.8 -5.8Q56.5 -5.5 56.5 -5.1Q56.5 -4.6 56.8 -4.4Q57.1 -4.2 57.9 -4Q59 -3.7 59.5 -3.2Q60 -2.7 60 -1.9Q60 -0.9 59.3 -0.4Q58.7 0.2 57.5 0.2Q56.9 0.2 56.3 -0Q55.7 -0.2 55.2 -0.6ZM58 0V0.7Q58.6 0.7 58.9 1Q59.2 1.2 59.2 1.7Q59.2 2.3 58.8 2.6Q58.3 2.9 57.5 2.9Q57.3 2.9 57.2 2.9Q57.1 2.9 56.9 2.8L57 2.3Q57.1 2.3 57.2 2.3Q57.3 2.3 57.4 2.3Q57.9 2.3 58.1 2.1Q58.4 2 58.4 1.7Q58.4 1.4 58.1 1.3Q57.9 1.2 57.5 1.2Q57.5 1.2 57.4 1.2Q57.3 1.2 57.2 1.2V0ZM65 -0.1Q64.7 0 64.4 0.1Q64.1 0.1 63.8 0.1Q62.9 0.1 62.5 -0.3Q62 -0.8 62 -1.7V-5.8H60.8V-6.8H62V-8.5L63.1 -8.8V-6.8H64.9V-5.8H63.1V-1.8Q63.1 -1.3 63.3 -1Q63.6 -0.8 64 -0.8Q64.2 -0.8 64.3 -0.8Q64.5 -0.9 64.7 -1ZM66.9 -8.4Q66.6 -8.4 66.3 -8.6Q66.1 -8.8 66.1 -9.2Q66.1 -9.5 66.3 -9.7Q66.6 -10 66.9 -10Q67.3 -10 67.5 -9.7Q67.7 -9.5 67.7 -9.2Q67.7 -8.8 67.5 -8.6Q67.3 -8.4 66.9 -8.4ZM67.5 0H66.3V-6.8H67.5ZM73 -5.8Q72.9 -5.9 72.8 -5.9Q72.7 -5.9 72.5 -5.9Q71.7 -5.9 71.2 -5.2Q70.8 -4.5 70.8 -3.5V0H69.6V-6.8H70.8V-5.5H70.8Q71 -6.2 71.5 -6.5Q72 -6.9 72.6 -6.9Q72.8 -6.9 73 -6.9Q73.1 -6.9 73.3 -6.8ZM84.1 0H83V-3.9Q83 -5 82.6 -5.5Q82.3 -6 81.5 -6Q80.8 -6 80.3 -5.4Q79.8 -4.8 79.8 -3.9V0H78.7V-4Q78.7 -5 78.3 -5.5Q77.9 -6 77.2 -6Q76.5 -6 76 -5.4Q75.6 -4.8 75.6 -3.9V0H74.4V-6.8H75.6V-5.7H75.6Q75.9 -6.3 76.5 -6.7Q77 -7 77.7 -7Q78.4 -7 78.9 -6.6Q79.4 -6.2 79.6 -5.6Q80 -6.3 80.6 -6.6Q81.1 -7 81.9 -7Q83 -7 83.6 -6.3Q84.1 -5.6 84.1 -4.2ZM91.7 -3.1H86.8Q86.9 -2 87.4 -1.4Q88 -0.8 89 -0.8Q89.5 -0.8 90 -1Q90.4 -1.1 90.9 -1.4L91.4 -0.7Q90.9 -0.3 90.3 -0.1Q89.7 0.2 88.9 0.2Q87.4 0.2 86.6 -0.8Q85.7 -1.7 85.7 -3.3Q85.7 -4.9 86.6 -6Q87.4 -7 88.8 -7Q90.2 -7 90.9 -6.1Q91.7 -5.2 91.7 -3.7ZM90.5 -4.1Q90.5 -5 90 -5.5Q89.6 -6 88.8 -6Q88 -6 87.5 -5.5Q87 -4.9 86.9 -4.1Z",92.2],rozet:null,w:164,simge:{d:"M2.500 12C6.500 5.500 17.500 5.500 21.500 12C17.500 18.500 6.500 18.500 2.500 12zM9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z",dolu:0},genis:[800,922],adres:null,dar:[418,1152]},{id:"kar",tur:"kart",ad:"Kar ve buz",altyazi:"Kışlık yerler",detay:"Kayak dağı ve donmuş göl.",ust:"d",kume:"kar",renk:["#60cfff","#4c8eff"],yazi:["M11 0H8.1L4.1 -5.3Q4 -5.4 4 -5.6Q3.9 -5.7 3.8 -5.9H3.8V0H1.4V-12.3H3.8V-6.6H3.8Q3.9 -6.7 3.9 -6.8Q4 -7 4.1 -7.2L7.9 -12.3H10.7L6.1 -6.4ZM19.1 0H17V-1.2H16.9Q16.5 -0.5 15.8 -0.1Q15.2 0.2 14.3 0.2Q13.2 0.2 12.4 -0.5Q11.6 -1.2 11.6 -2.4Q11.6 -3.6 12.3 -4.3Q13.1 -5.1 14.7 -5.3L17 -5.6V-5.8Q17 -6.6 16.5 -7Q16.1 -7.3 15.4 -7.3Q14.7 -7.3 14.2 -7.1Q13.6 -6.8 13 -6.3L11.9 -7.5Q12.6 -8.2 13.5 -8.6Q14.4 -9 15.6 -9Q17.4 -9 18.2 -8.1Q19.1 -7.2 19.1 -5.4ZM17 -3.6V-4.1L15.1 -3.9Q14.4 -3.8 14 -3.5Q13.7 -3.2 13.7 -2.6Q13.7 -2.1 14.1 -1.8Q14.4 -1.4 15 -1.4Q15.9 -1.4 16.4 -2Q17 -2.6 17 -3.6ZM26.6 -6.8Q26.4 -6.9 26.2 -6.9Q26 -6.9 25.7 -6.9Q24.8 -6.9 24.2 -6.2Q23.7 -5.5 23.7 -4.3V0H21.4V-8.8H23.7V-7.1H23.7Q24 -8 24.6 -8.5Q25.2 -8.9 26 -8.9Q26.3 -8.9 26.5 -8.9Q26.7 -8.8 26.9 -8.8ZM40.6 -8.8 37.3 0H34.8L31.6 -8.8H34L35.8 -3.1Q35.9 -2.7 36 -2.4Q36.1 -2.1 36.1 -1.8H36.1Q36.2 -2.1 36.3 -2.4Q36.4 -2.7 36.5 -3.1L38.3 -8.8ZM49.5 -3.8H43.6Q43.7 -2.6 44.3 -2.1Q44.9 -1.5 46 -1.5Q46.5 -1.5 47.1 -1.7Q47.6 -2 48.2 -2.5L49.4 -1.3Q48.7 -0.5 47.8 -0.2Q46.9 0.2 45.8 0.2Q43.7 0.2 42.5 -1Q41.4 -2.1 41.4 -4.3Q41.4 -6.4 42.6 -7.7Q43.8 -9 45.6 -9Q47.4 -9 48.5 -7.9Q49.5 -6.7 49.5 -4.6ZM47.4 -5.3Q47.4 -6.3 46.9 -6.8Q46.5 -7.3 45.6 -7.3Q44.8 -7.3 44.3 -6.8Q43.7 -6.2 43.6 -5.3ZM58.2 -1H58.1V0H55.8V-13H58.1V-7.5H58.2Q58.7 -8.2 59.4 -8.6Q60.1 -9 61.1 -9Q62.8 -9 63.7 -7.8Q64.6 -6.6 64.6 -4.6Q64.6 -2.4 63.6 -1.1Q62.5 0.2 60.7 0.2Q59.8 0.2 59.2 -0.1Q58.6 -0.4 58.2 -1ZM58.1 -4.7V-3.7Q58.1 -2.8 58.7 -2.2Q59.2 -1.6 60.1 -1.6Q61.2 -1.6 61.7 -2.4Q62.3 -3.2 62.3 -4.6Q62.3 -5.8 61.8 -6.5Q61.2 -7.2 60.3 -7.2Q59.3 -7.2 58.7 -6.5Q58.1 -5.8 58.1 -4.7ZM74.4 -0H72.1V-1.3H72.1Q71.6 -0.6 70.9 -0.2Q70.3 0.2 69.4 0.2Q67.9 0.2 67.1 -0.7Q66.3 -1.6 66.3 -3.4V-8.8H68.6V-3.7Q68.6 -2.7 69 -2.1Q69.4 -1.6 70.3 -1.6Q71.1 -1.6 71.6 -2.2Q72.1 -2.8 72.1 -3.7V-8.8H74.4ZM83.3 -7.6 78.8 -1.7H83.4V0H75.8V-1L80.4 -7H76.2V-8.8H83.3Z",83.7],alt:["M7.9 0H6.3L2.7 -4.3Q2.6 -4.5 2.5 -4.6Q2.5 -4.6 2.4 -4.7H2.4V0H1.2V-9.5H2.4V-5.1H2.4Q2.5 -5.1 2.5 -5.2Q2.6 -5.3 2.7 -5.4L6.2 -9.5H7.6L3.6 -5ZM9 0V-6.8H10.1V0ZM11.7 -0.6 12.3 -1.4Q12.7 -1.1 13.1 -0.9Q13.6 -0.8 14.1 -0.8Q14.7 -0.8 15.1 -1Q15.4 -1.3 15.4 -1.8Q15.4 -2.2 15.1 -2.5Q14.8 -2.8 14.1 -2.9Q12.9 -3.3 12.4 -3.8Q11.9 -4.3 11.9 -5Q11.9 -5.8 12.5 -6.4Q13.2 -7 14.3 -7Q14.9 -7 15.4 -6.8Q15.9 -6.6 16.4 -6.3L15.8 -5.5Q15.4 -5.8 15 -5.9Q14.7 -6 14.3 -6Q13.6 -6 13.3 -5.8Q13 -5.5 13 -5.1Q13 -4.6 13.3 -4.4Q13.6 -4.2 14.4 -4Q15.5 -3.7 16 -3.2Q16.5 -2.7 16.5 -1.9Q16.5 -0.9 15.8 -0.4Q15.2 0.2 14 0.2Q13.3 0.2 12.8 -0Q12.2 -0.2 11.7 -0.6ZM14.5 0V0.7Q15 0.7 15.4 1Q15.7 1.2 15.7 1.7Q15.7 2.3 15.3 2.6Q14.8 2.9 14 2.9Q13.8 2.9 13.7 2.9Q13.6 2.9 13.4 2.8L13.4 2.3Q13.6 2.3 13.7 2.3Q13.8 2.3 13.9 2.3Q14.4 2.3 14.6 2.1Q14.8 2 14.8 1.7Q14.8 1.4 14.6 1.3Q14.4 1.2 14 1.2Q14 1.2 13.9 1.2Q13.8 1.2 13.7 1.2V0ZM18.1 0V-10.1H19.3V0ZM21.4 0V-6.8H22.6V0ZM30.4 0H28.9L25.9 -3.3H25.9V0H24.7V-10.1H25.9V-3.7H25.9L28.7 -6.8H30.2L27.1 -3.5ZM40.7 -6.8 37.5 1.3Q37.1 2.3 36.5 2.7Q36 3.2 35.2 3.2Q35 3.2 34.8 3.2Q34.6 3.1 34.4 3.1L34.7 2.1Q34.8 2.2 34.9 2.2Q35 2.2 35.1 2.2Q35.6 2.2 35.8 2Q36.1 1.8 36.3 1.4L36.9 -0L34.2 -6.8H35.5L37.3 -1.7Q37.3 -1.6 37.3 -1.5Q37.4 -1.3 37.4 -1.1H37.5Q37.5 -1.2 37.5 -1.3Q37.6 -1.5 37.6 -1.6L39.5 -6.8ZM47.3 -3.1H42.5Q42.6 -2 43.1 -1.4Q43.7 -0.8 44.7 -0.8Q45.2 -0.8 45.7 -1Q46.1 -1.1 46.6 -1.4L47.1 -0.7Q46.6 -0.3 46 -0.1Q45.4 0.2 44.6 0.2Q43.1 0.2 42.2 -0.8Q41.4 -1.7 41.4 -3.3Q41.4 -4.9 42.2 -6Q43.1 -7 44.5 -7Q45.9 -7 46.6 -6.1Q47.3 -5.2 47.3 -3.7ZM46.2 -4.1Q46.2 -5 45.7 -5.5Q45.3 -6 44.5 -6Q43.7 -6 43.2 -5.5Q42.7 -4.9 42.6 -4.1ZM52.4 -5.8Q52.2 -5.9 52.1 -5.9Q52 -5.9 51.9 -5.9Q51 -5.9 50.6 -5.2Q50.1 -4.5 50.1 -3.5V0H49V-6.8H50.1V-5.5H50.1Q50.4 -6.2 50.8 -6.5Q51.3 -6.9 51.9 -6.9Q52.1 -6.9 52.3 -6.9Q52.4 -6.9 52.6 -6.8ZM53.7 0V-10.1H54.9V0ZM62.6 -3.1H57.7Q57.8 -2 58.3 -1.4Q58.9 -0.8 59.9 -0.8Q60.4 -0.8 60.9 -1Q61.3 -1.1 61.8 -1.4L62.3 -0.7Q61.8 -0.3 61.2 -0.1Q60.6 0.2 59.8 0.2Q58.3 0.2 57.5 -0.8Q56.6 -1.7 56.6 -3.3Q56.6 -4.9 57.5 -6Q58.3 -7 59.7 -7Q61.1 -7 61.8 -6.1Q62.6 -5.2 62.6 -3.7ZM61.4 -4.1Q61.4 -5 60.9 -5.5Q60.5 -6 59.7 -6Q58.9 -6 58.4 -5.5Q57.9 -4.9 57.8 -4.1ZM67.6 -5.8Q67.4 -5.9 67.3 -5.9Q67.2 -5.9 67.1 -5.9Q66.2 -5.9 65.8 -5.2Q65.3 -4.5 65.3 -3.5V0H64.2V-6.8H65.3V-5.5H65.3Q65.6 -6.2 66 -6.5Q66.5 -6.9 67.1 -6.9Q67.3 -6.9 67.5 -6.9Q67.7 -6.9 67.8 -6.8Z",67.9],rozet:["M0.8 0V-0.5Q0.8 -1.1 0.9 -1.5Q1.1 -1.9 1.3 -2.4Q1.6 -2.8 2.1 -3.2Q2.6 -3.5 3.3 -4Q3.7 -4.4 4.1 -4.7Q4.4 -5 4.6 -5.4Q4.8 -5.6 4.9 -6Q5 -6.3 5 -6.7Q5 -7.4 4.6 -7.9Q4.1 -8.3 3.4 -8.3Q2.8 -8.3 2.3 -8.1Q1.7 -7.8 1.3 -7.3L0.6 -7.9Q1.2 -8.6 1.9 -8.9Q2.6 -9.3 3.5 -9.3Q4.7 -9.3 5.4 -8.5Q6.1 -7.8 6.1 -6.8Q6.1 -6.3 6 -5.8Q5.8 -5.3 5.6 -5Q5.3 -4.6 4.9 -4.2Q4.6 -3.8 4.1 -3.5Q3.4 -3 3 -2.7Q2.6 -2.4 2.4 -2.1Q2.1 -1.9 2 -1.6Q1.9 -1.3 1.9 -1H6.4V0ZM14.3 0.2Q12.8 0.2 12 -0.8Q11.1 -1.7 11.1 -3.2Q11.1 -4.8 12 -5.7Q12.9 -6.6 14.4 -6.7Q15.9 -6.7 16.7 -5.8Q17.6 -4.8 17.6 -3.3Q17.6 -1.7 16.7 -0.8Q15.8 0.2 14.3 0.2ZM14.4 -0.8Q15.4 -0.8 15.9 -1.4Q16.4 -2.1 16.4 -3.2Q16.4 -4.4 15.9 -5.1Q15.4 -5.7 14.4 -5.7Q13.4 -5.7 12.8 -5.1Q12.2 -4.4 12.2 -3.2Q12.2 -2.1 12.8 -1.4Q13.4 -0.8 14.4 -0.8ZM24.4 -6.5 21.4 1.3Q21 2.2 20.5 2.6Q19.9 3.1 19.2 3.1Q19 3.1 18.8 3Q18.6 3 18.4 2.9L18.7 2Q18.8 2.1 18.9 2.1Q19 2.1 19.1 2.1Q19.5 2.1 19.8 1.9Q20.1 1.7 20.2 1.3L20.8 -0L18.3 -6.5H19.5L21.2 -1.6Q21.2 -1.5 21.2 -1.4Q21.3 -1.3 21.3 -1.1H21.4Q21.4 -1.2 21.4 -1.3Q21.5 -1.4 21.5 -1.6L23.3 -6.5ZM30.8 0H29.8V-1H29.7Q29.4 -0.4 28.9 -0.1Q28.4 0.2 27.7 0.2Q26.6 0.2 26 -0.5Q25.4 -1.2 25.4 -2.6V-6.5H26.5V-2.8Q26.5 -1.8 26.9 -1.3Q27.2 -0.8 28 -0.8Q28.8 -0.8 29.3 -1.3Q29.8 -1.9 29.8 -2.8V-6.5H30.8ZM38.3 0H37.3V-3.7Q37.3 -4.7 36.9 -5.2Q36.5 -5.7 35.8 -5.7Q35 -5.7 34.5 -5.2Q34 -4.6 34 -3.7V0H32.9V-6.5H34V-5.4H34Q34.4 -6 34.9 -6.4Q35.4 -6.7 36.1 -6.7Q37.2 -6.7 37.8 -6Q38.3 -5.3 38.3 -4Z",39.2],w:225,simge:{d:"M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M9.500 4.500L12 7l2.500-2.500M9.500 19.500L12 17l2.500 2.500",dolu:0},genis:[600,717.3],adres:null,dar:[260,1228],onceki:"bahce"},{id:"kar0",tur:"kart",ad:"Kayak",altyazi:"Yokuş aşağı yarış",detay:"Dev bir pistten inersin: slalom kapıları, rampalar ve engeller var. Yarışa katılabilir, kızakla da inebilirsin. Yukarı teleferik çıkarır.",ust:"kar",kume:"kar",renk:["#60e9ff","#4c89ff"],yazi:["M11 0H8.1L4.1 -5.3Q4 -5.4 4 -5.6Q3.9 -5.7 3.8 -5.9H3.8V0H1.4V-12.3H3.8V-6.6H3.8Q3.9 -6.7 3.9 -6.8Q4 -7 4.1 -7.2L7.9 -12.3H10.7L6.1 -6.4ZM19.1 0H17V-1.2H16.9Q16.5 -0.5 15.8 -0.1Q15.2 0.2 14.3 0.2Q13.2 0.2 12.4 -0.5Q11.6 -1.2 11.6 -2.4Q11.6 -3.6 12.3 -4.3Q13.1 -5.1 14.7 -5.3L17 -5.6V-5.8Q17 -6.6 16.5 -7Q16.1 -7.3 15.4 -7.3Q14.7 -7.3 14.2 -7.1Q13.6 -6.8 13 -6.3L11.9 -7.5Q12.6 -8.2 13.5 -8.6Q14.4 -9 15.6 -9Q17.4 -9 18.2 -8.1Q19.1 -7.2 19.1 -5.4ZM17 -3.6V-4.1L15.1 -3.9Q14.4 -3.8 14 -3.5Q13.7 -3.2 13.7 -2.6Q13.7 -2.1 14.1 -1.8Q14.4 -1.4 15 -1.4Q15.9 -1.4 16.4 -2Q17 -2.6 17 -3.6ZM29.4 -8.8 25.4 1.6Q25 2.8 24.1 3.5Q23.3 4.1 22.1 4.1Q21.7 4.1 21.3 4Q20.9 4 20.6 3.8L21.2 2.2Q21.4 2.3 21.6 2.3Q21.7 2.3 22 2.3Q22.4 2.3 22.7 2.1Q23 1.9 23.2 1.5L23.8 0.1L20.3 -8.8H22.8L24.7 -3.1Q24.8 -2.8 24.8 -2.6Q24.9 -2.3 24.9 -2H25Q25 -2.3 25.1 -2.5Q25.1 -2.7 25.2 -3L27.1 -8.8ZM37.6 0H35.4V-1.2H35.4Q34.9 -0.5 34.3 -0.1Q33.6 0.2 32.8 0.2Q31.6 0.2 30.8 -0.5Q30 -1.2 30 -2.4Q30 -3.6 30.8 -4.3Q31.6 -5.1 33.1 -5.3L35.4 -5.6V-5.8Q35.4 -6.6 35 -7Q34.5 -7.3 33.8 -7.3Q33.2 -7.3 32.6 -7.1Q32 -6.8 31.5 -6.3L30.3 -7.5Q31 -8.2 31.9 -8.6Q32.9 -9 34 -9Q35.8 -9 36.7 -8.1Q37.6 -7.2 37.6 -5.4ZM35.4 -3.6V-4.1L33.6 -3.9Q32.9 -3.8 32.5 -3.5Q32.1 -3.2 32.1 -2.6Q32.1 -2.1 32.5 -1.8Q32.9 -1.4 33.4 -1.4Q34.3 -1.4 34.9 -2Q35.4 -2.6 35.4 -3.6ZM48.1 0H45.3L42.1 -4.3H42.1V0H39.8V-13H42.1V-4.8H42.1L45.1 -8.8H47.8L44.4 -4.6Z",48.1],alt:["M7.5 -9.5 4.3 -3.5V0H3.2V-3.5L0.1 -9.5H1.4L3.5 -5.3Q3.6 -5.2 3.6 -5.1Q3.7 -4.9 3.8 -4.7H3.8Q3.8 -4.8 3.9 -4.9Q3.9 -5.1 4 -5.3L6.2 -9.5ZM11.5 0.2Q10 0.2 9.1 -0.8Q8.2 -1.7 8.2 -3.3Q8.2 -5 9.1 -6Q10.1 -7 11.7 -7Q13.2 -7 14 -6Q14.9 -5.1 14.9 -3.4Q14.9 -1.8 14 -0.8Q13.1 0.2 11.5 0.2ZM11.6 -0.8Q12.6 -0.8 13.2 -1.5Q13.7 -2.2 13.7 -3.4Q13.7 -4.6 13.2 -5.3Q12.6 -6 11.6 -6Q10.5 -6 9.9 -5.3Q9.3 -4.6 9.3 -3.4Q9.3 -2.2 9.9 -1.5Q10.6 -0.8 11.6 -0.8ZM22.3 0H20.7L17.8 -3.3H17.8V0H16.6V-10.1H17.8V-3.7H17.8L20.6 -6.8H22.1L18.9 -3.5ZM29 0H27.8V-1.1H27.8Q27.4 -0.5 26.9 -0.1Q26.4 0.2 25.7 0.2Q24.5 0.2 23.9 -0.6Q23.3 -1.3 23.3 -2.7V-6.8H24.4V-2.9Q24.4 -1.8 24.8 -1.3Q25.2 -0.8 26 -0.8Q26.8 -0.8 27.3 -1.4Q27.8 -2 27.8 -2.9V-6.8H29ZM30.5 -0.6 31.1 -1.4Q31.5 -1.1 31.9 -0.9Q32.4 -0.8 32.9 -0.8Q33.5 -0.8 33.9 -1Q34.2 -1.3 34.2 -1.8Q34.2 -2.2 33.9 -2.5Q33.6 -2.8 32.9 -2.9Q31.7 -3.3 31.2 -3.8Q30.7 -4.3 30.7 -5Q30.7 -5.8 31.3 -6.4Q32 -7 33.1 -7Q33.7 -7 34.2 -6.8Q34.7 -6.6 35.2 -6.3L34.6 -5.5Q34.2 -5.8 33.8 -5.9Q33.5 -6 33.1 -6Q32.4 -6 32.1 -5.8Q31.8 -5.5 31.8 -5.1Q31.8 -4.6 32.1 -4.4Q32.4 -4.2 33.2 -4Q34.3 -3.7 34.8 -3.2Q35.3 -2.7 35.3 -1.9Q35.3 -0.9 34.6 -0.4Q34 0.2 32.8 0.2Q32.1 0.2 31.6 -0Q31 -0.2 30.5 -0.6ZM33.3 0V0.7Q33.8 0.7 34.2 1Q34.5 1.2 34.5 1.7Q34.5 2.3 34.1 2.6Q33.6 2.9 32.8 2.9Q32.6 2.9 32.5 2.9Q32.4 2.9 32.2 2.8L32.2 2.3Q32.4 2.3 32.5 2.3Q32.6 2.3 32.7 2.3Q33.2 2.3 33.4 2.1Q33.6 2 33.6 1.7Q33.6 1.4 33.4 1.3Q33.2 1.2 32.8 1.2Q32.8 1.2 32.7 1.2Q32.6 1.2 32.5 1.2V0ZM45.4 0H44.3V-1H44.3Q43.9 -0.4 43.4 -0.1Q42.9 0.2 42.2 0.2Q41.3 0.2 40.7 -0.4Q40.1 -1 40.1 -1.9Q40.1 -2.7 40.7 -3.3Q41.3 -3.9 42.4 -4L44.3 -4.3V-4.5Q44.3 -5.3 43.9 -5.7Q43.5 -6 42.9 -6Q42.3 -6 41.9 -5.8Q41.4 -5.6 41 -5.2L40.3 -5.8Q40.8 -6.4 41.5 -6.7Q42.1 -7 42.9 -7Q44.2 -7 44.8 -6.3Q45.4 -5.7 45.4 -4.4ZM44.3 -2.8V-3.4L42.7 -3.2Q41.9 -3.1 41.6 -2.8Q41.2 -2.5 41.2 -2Q41.2 -1.4 41.6 -1.1Q41.9 -0.8 42.4 -0.8Q43.3 -0.8 43.8 -1.3Q44.3 -1.9 44.3 -2.8ZM46.9 -0.6 47.5 -1.4Q47.9 -1.1 48.3 -0.9Q48.7 -0.8 49.3 -0.8Q49.9 -0.8 50.3 -1Q50.6 -1.3 50.6 -1.8Q50.6 -2.2 50.3 -2.5Q50 -2.8 49.3 -2.9Q48 -3.3 47.6 -3.8Q47.1 -4.3 47.1 -5Q47.1 -5.8 47.7 -6.4Q48.4 -7 49.5 -7Q50.1 -7 50.6 -6.8Q51.1 -6.6 51.6 -6.3L51 -5.5Q50.6 -5.8 50.2 -5.9Q49.9 -6 49.5 -6Q48.8 -6 48.5 -5.8Q48.2 -5.5 48.2 -5.1Q48.2 -4.6 48.5 -4.4Q48.8 -4.2 49.6 -4Q50.7 -3.7 51.2 -3.2Q51.7 -2.7 51.7 -1.9Q51.7 -0.9 51 -0.4Q50.4 0.2 49.2 0.2Q48.5 0.2 48 -0Q47.4 -0.2 46.9 -0.6ZM49.7 0V0.7Q50.2 0.7 50.6 1Q50.9 1.2 50.9 1.7Q50.9 2.3 50.5 2.6Q50 2.9 49.2 2.9Q49 2.9 48.9 2.9Q48.8 2.9 48.6 2.8L48.6 2.3Q48.8 2.3 48.9 2.3Q49 2.3 49.1 2.3Q49.6 2.3 49.8 2.1Q50 2 50 1.7Q50 1.4 49.8 1.3Q49.6 1.2 49.2 1.2Q49.2 1.2 49.1 1.2Q49 1.2 48.9 1.2V0ZM58.2 0H57.1V-1H57Q56.7 -0.4 56.2 -0.1Q55.7 0.2 55 0.2Q54 0.2 53.4 -0.4Q52.8 -1 52.8 -1.9Q52.8 -2.7 53.4 -3.3Q54 -3.9 55.1 -4L57.1 -4.3V-4.5Q57.1 -5.3 56.7 -5.7Q56.3 -6 55.6 -6Q55.1 -6 54.6 -5.8Q54.1 -5.6 53.7 -5.2L53 -5.8Q53.6 -6.4 54.2 -6.7Q54.9 -7 55.7 -7Q56.9 -7 57.6 -6.3Q58.2 -5.7 58.2 -4.4ZM57.1 -2.8V-3.4L55.4 -3.2Q54.7 -3.1 54.3 -2.8Q54 -2.5 54 -2Q54 -1.4 54.3 -1.1Q54.7 -0.8 55.2 -0.8Q56 -0.8 56.5 -1.3Q57.1 -1.9 57.1 -2.8ZM66.1 -0.4Q66.1 1.4 65.2 2.3Q64.3 3.2 62.7 3.2Q62 3.2 61.3 3Q60.7 2.9 60.1 2.5L60.5 1.7Q61.1 2 61.6 2.1Q62.1 2.2 62.7 2.2Q63.8 2.2 64.4 1.6Q65 1 65 -0.2V-1.1H64.9Q64.6 -0.5 64 -0.2Q63.4 0.2 62.6 0.2Q61.3 0.2 60.6 -0.7Q59.8 -1.7 59.8 -3.2Q59.8 -4.9 60.6 -5.9Q61.5 -7 62.9 -7Q63.6 -7 64.1 -6.7Q64.6 -6.4 64.9 -5.9H65V-6.8H66.1ZM65 -3.1V-4.1Q65 -4.9 64.4 -5.4Q63.9 -6 63.1 -6Q62.1 -6 61.5 -5.3Q61 -4.6 61 -3.3Q61 -2.1 61.5 -1.4Q62 -0.8 62.9 -0.8Q63.8 -0.8 64.4 -1.4Q65 -2.1 65 -3.1ZM64.9 -9.8Q64.8 -9 64.3 -8.5Q63.8 -8.1 63 -8.1Q62.2 -8.1 61.7 -8.5Q61.2 -9 61.2 -9.8H61.9Q61.9 -9.3 62.2 -9Q62.5 -8.7 63 -8.7Q63.5 -8.7 63.8 -9Q64.1 -9.3 64.2 -9.8ZM68.3 0V-6.8H69.4V0ZM80.7 -6.8 77.5 1.3Q77.1 2.3 76.6 2.7Q76 3.2 75.2 3.2Q75 3.2 74.8 3.2Q74.6 3.1 74.4 3.1L74.7 2.1Q74.8 2.2 74.9 2.2Q75.1 2.2 75.2 2.2Q75.6 2.2 75.9 2Q76.2 1.8 76.3 1.4L76.9 -0L74.3 -6.8H75.5L77.3 -1.7Q77.3 -1.6 77.4 -1.5Q77.4 -1.3 77.5 -1.1H77.5Q77.5 -1.2 77.6 -1.3Q77.6 -1.5 77.7 -1.6L79.6 -6.8ZM86.7 0H85.6V-1H85.6Q85.2 -0.4 84.7 -0.1Q84.2 0.2 83.5 0.2Q82.6 0.2 82 -0.4Q81.4 -1 81.4 -1.9Q81.4 -2.7 82 -3.3Q82.6 -3.9 83.7 -4L85.6 -4.3V-4.5Q85.6 -5.3 85.2 -5.7Q84.8 -6 84.2 -6Q83.6 -6 83.1 -5.8Q82.7 -5.6 82.2 -5.2L81.6 -5.8Q82.1 -6.4 82.8 -6.7Q83.4 -7 84.2 -7Q85.5 -7 86.1 -6.3Q86.7 -5.7 86.7 -4.4ZM85.6 -2.8V-3.4L83.9 -3.2Q83.2 -3.1 82.9 -2.8Q82.5 -2.5 82.5 -2Q82.5 -1.4 82.8 -1.1Q83.2 -0.8 83.7 -0.8Q84.6 -0.8 85.1 -1.3Q85.6 -1.9 85.6 -2.8ZM92.2 -5.8Q92.1 -5.9 92 -5.9Q91.8 -5.9 91.7 -5.9Q90.9 -5.9 90.4 -5.2Q89.9 -4.5 89.9 -3.5V0H88.8V-6.8H89.9V-5.5H89.9Q90.2 -6.2 90.7 -6.5Q91.1 -6.9 91.8 -6.9Q92 -6.9 92.1 -6.9Q92.3 -6.9 92.4 -6.8ZM93.6 0V-6.8H94.7V0ZM96.3 -0.6 96.9 -1.4Q97.3 -1.1 97.7 -0.9Q98.1 -0.8 98.6 -0.8Q99.3 -0.8 99.6 -1Q100 -1.3 100 -1.8Q100 -2.2 99.7 -2.5Q99.4 -2.8 98.7 -2.9Q97.4 -3.3 96.9 -3.8Q96.5 -4.3 96.5 -5Q96.5 -5.8 97.1 -6.4Q97.8 -7 98.9 -7Q99.4 -7 99.9 -6.8Q100.5 -6.6 100.9 -6.3L100.4 -5.5Q100 -5.8 99.6 -5.9Q99.2 -6 98.8 -6Q98.2 -6 97.9 -5.8Q97.5 -5.5 97.5 -5.1Q97.5 -4.6 97.9 -4.4Q98.2 -4.2 99 -4Q100 -3.7 100.6 -3.2Q101.1 -2.7 101.1 -1.9Q101.1 -0.9 100.4 -0.4Q99.7 0.2 98.6 0.2Q97.9 0.2 97.3 -0Q96.7 -0.2 96.3 -0.6ZM99 0V0.7Q99.6 0.7 99.9 1Q100.3 1.2 100.3 1.7Q100.3 2.3 99.8 2.6Q99.4 2.9 98.6 2.9Q98.3 2.9 98.2 2.9Q98.1 2.9 97.9 2.8L98 2.3Q98.2 2.3 98.3 2.3Q98.4 2.3 98.5 2.3Q98.9 2.3 99.2 2.1Q99.4 2 99.4 1.7Q99.4 1.4 99.2 1.3Q99 1.2 98.6 1.2Q98.5 1.2 98.5 1.2Q98.4 1.2 98.3 1.2V0Z",101.6],rozet:null,w:174,simge:{d:"M13.7 4.8a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0zM3.500 15.500l16 5.800M8 9l5-1 1.500 3.500-3 2.500 1.500 4.500M14 9.500l3.500 2",dolu:0},genis:[504,841.9],adres:null,dar:[99,1298]},{id:"kar1",tur:"kart",ad:"Buz hokeyi",altyazi:"Takım maçı",detay:"Donmuş gölde 10 kişiye kadar maç. Diske yaklaşınca sopan kapar, basılı tutup bırakınca şut çekersin. Eksik oyuncuyu botlar tamamlar.",ust:"kar",kume:"kar",renk:["#60d8ff","#4c7cff"],yazi:["M1.4 0V-12.3H5.6Q7.5 -12.3 8.6 -11.5Q9.6 -10.7 9.6 -9.3Q9.6 -8.3 9 -7.6Q8.5 -6.8 7.5 -6.5V-6.5Q8.7 -6.3 9.4 -5.5Q10.1 -4.8 10.1 -3.6Q10.1 -2 8.9 -1Q7.7 0 5.8 0ZM3.8 -10.4V-7.2H5.1Q6 -7.2 6.6 -7.6Q7.2 -8.1 7.2 -8.9Q7.2 -9.7 6.6 -10.1Q6.1 -10.4 5.1 -10.4ZM3.8 -5.4V-1.8H5.4Q6.5 -1.8 7.1 -2.3Q7.7 -2.8 7.7 -3.6Q7.7 -4.5 7 -4.9Q6.4 -5.4 5.3 -5.4ZM19.9 -0H17.6V-1.3H17.6Q17.1 -0.6 16.4 -0.2Q15.7 0.2 14.9 0.2Q13.4 0.2 12.6 -0.7Q11.8 -1.6 11.8 -3.4V-8.8H14.1V-3.7Q14.1 -2.7 14.5 -2.1Q14.9 -1.6 15.7 -1.6Q16.6 -1.6 17.1 -2.2Q17.6 -2.8 17.6 -3.7V-8.8H19.9ZM28.7 -7.6 24.3 -1.7H28.8V0H21.3V-1L25.8 -7H21.7V-8.8H28.7ZM42.9 0H40.6V-5Q40.6 -6.1 40.2 -6.6Q39.8 -7.2 39 -7.2Q38.2 -7.2 37.7 -6.6Q37.2 -5.9 37.2 -5V0H34.9V-13H37.2V-7.5H37.2Q37.7 -8.2 38.4 -8.6Q39.1 -9 39.9 -9Q41.4 -9 42.2 -8.1Q42.9 -7.2 42.9 -5.4ZM49.2 0.2Q47.1 0.2 45.8 -1Q44.6 -2.2 44.6 -4.3Q44.6 -6.5 45.9 -7.7Q47.2 -9 49.3 -9Q51.4 -9 52.6 -7.7Q53.8 -6.5 53.8 -4.5Q53.8 -2.4 52.6 -1.1Q51.3 0.2 49.2 0.2ZM49.3 -1.6Q50.4 -1.6 50.9 -2.3Q51.5 -3.1 51.5 -4.4Q51.5 -5.7 50.9 -6.5Q50.4 -7.2 49.2 -7.2Q48.2 -7.2 47.5 -6.4Q46.9 -5.7 46.9 -4.4Q46.9 -3 47.5 -2.3Q48.1 -1.6 49.3 -1.6ZM63.9 0H61.1L58 -4.3H57.9V0H55.7V-13H57.9V-4.8H58L61 -8.8H63.7L60.3 -4.6ZM72.7 -3.8H66.9Q66.9 -2.6 67.5 -2.1Q68.1 -1.5 69.2 -1.5Q69.7 -1.5 70.3 -1.7Q70.9 -2 71.4 -2.5L72.7 -1.3Q71.9 -0.5 71 -0.2Q70.1 0.2 69 0.2Q66.9 0.2 65.7 -1Q64.6 -2.1 64.6 -4.3Q64.6 -6.4 65.8 -7.7Q67 -9 68.8 -9Q70.7 -9 71.7 -7.9Q72.7 -6.7 72.7 -4.6ZM70.6 -5.3Q70.6 -6.3 70.1 -6.8Q69.7 -7.3 68.9 -7.3Q68.1 -7.3 67.5 -6.8Q67 -6.2 66.8 -5.3ZM82.5 -8.8 78.6 1.6Q78.1 2.8 77.3 3.5Q76.4 4.1 75.3 4.1Q74.8 4.1 74.4 4Q74 4 73.7 3.8L74.3 2.2Q74.5 2.3 74.7 2.3Q74.9 2.3 75.1 2.3Q75.5 2.3 75.8 2.1Q76.1 1.9 76.3 1.5L76.9 0.1L73.4 -8.8H75.9L77.8 -3.1Q77.9 -2.8 77.9 -2.6Q78 -2.3 78 -2H78.1Q78.1 -2.3 78.2 -2.5Q78.3 -2.7 78.3 -3L80.2 -8.8ZM84.9 -10.2Q84.3 -10.2 83.9 -10.6Q83.5 -11 83.5 -11.5Q83.5 -12.1 83.9 -12.5Q84.3 -12.9 84.9 -12.9Q85.5 -12.9 85.9 -12.5Q86.3 -12.1 86.3 -11.5Q86.3 -11 85.9 -10.6Q85.5 -10.2 84.9 -10.2ZM86 0H83.8V-8.8H86Z",87.2],alt:["M6.9 -8.5H4.1V0H3V-8.5H0.2V-9.5H6.9ZM13.1 0H12V-1H11.9Q11.6 -0.4 11.1 -0.1Q10.5 0.2 9.9 0.2Q8.9 0.2 8.3 -0.4Q7.7 -1 7.7 -1.9Q7.7 -2.7 8.3 -3.3Q8.9 -3.9 10 -4L12 -4.3V-4.5Q12 -5.3 11.6 -5.7Q11.2 -6 10.5 -6Q10 -6 9.5 -5.8Q9 -5.6 8.6 -5.2L7.9 -5.8Q8.5 -6.4 9.1 -6.7Q9.8 -7 10.6 -7Q11.8 -7 12.5 -6.3Q13.1 -5.7 13.1 -4.4ZM12 -2.8V-3.4L10.3 -3.2Q9.6 -3.1 9.2 -2.8Q8.8 -2.5 8.8 -2Q8.8 -1.4 9.2 -1.1Q9.5 -0.8 10.1 -0.8Q10.9 -0.8 11.4 -1.3Q12 -1.9 12 -2.8ZM20.8 0H19.3L16.3 -3.3H16.3V0H15.1V-10.1H16.3V-3.7H16.3L19.1 -6.8H20.6L17.5 -3.5ZM21.9 0V-6.8H23.1V0ZM34.9 0H33.8V-3.9Q33.8 -5 33.5 -5.5Q33.1 -6 32.3 -6Q31.6 -6 31.1 -5.4Q30.7 -4.8 30.7 -3.9V0H29.5V-4Q29.5 -5 29.1 -5.5Q28.8 -6 28 -6Q27.3 -6 26.8 -5.4Q26.4 -4.8 26.4 -3.9V0H25.2V-6.8H26.4V-5.7H26.4Q26.8 -6.3 27.3 -6.7Q27.8 -7 28.5 -7Q29.2 -7 29.7 -6.6Q30.2 -6.2 30.4 -5.6Q30.8 -6.3 31.4 -6.6Q31.9 -7 32.7 -7Q33.8 -7 34.4 -6.3Q34.9 -5.6 34.9 -4.2ZM50.3 0H49.2V-3.9Q49.2 -5 48.8 -5.5Q48.5 -6 47.7 -6Q47 -6 46.5 -5.4Q46 -4.8 46 -3.9V0H44.9V-4Q44.9 -5 44.5 -5.5Q44.1 -6 43.4 -6Q42.7 -6 42.2 -5.4Q41.8 -4.8 41.8 -3.9V0H40.6V-6.8H41.8V-5.7H41.8Q42.1 -6.3 42.7 -6.7Q43.2 -7 43.9 -7Q44.6 -7 45.1 -6.6Q45.6 -6.2 45.8 -5.6Q46.2 -6.3 46.8 -6.6Q47.3 -7 48.1 -7Q49.2 -7 49.8 -6.3Q50.3 -5.6 50.3 -4.2ZM57.2 0H56.1V-1H56Q55.7 -0.4 55.2 -0.1Q54.7 0.2 54 0.2Q53 0.2 52.4 -0.4Q51.8 -1 51.8 -1.9Q51.8 -2.7 52.4 -3.3Q53 -3.9 54.1 -4L56.1 -4.3V-4.5Q56.1 -5.3 55.7 -5.7Q55.3 -6 54.6 -6Q54.1 -6 53.6 -5.8Q53.1 -5.6 52.7 -5.2L52 -5.8Q52.6 -6.4 53.2 -6.7Q53.9 -7 54.7 -7Q55.9 -7 56.6 -6.3Q57.2 -5.7 57.2 -4.4ZM56.1 -2.8V-3.4L54.4 -3.2Q53.7 -3.1 53.3 -2.8Q53 -2.5 53 -2Q53 -1.4 53.3 -1.1Q53.7 -0.8 54.2 -0.8Q55 -0.8 55.6 -1.3Q56.1 -1.9 56.1 -2.8ZM64.2 -0.5Q63.7 -0.2 63.2 0Q62.7 0.2 62.1 0.2Q60.6 0.2 59.7 -0.7Q58.8 -1.6 58.8 -3.3Q58.8 -4.9 59.7 -5.9Q60.7 -7 62.3 -7Q62.8 -7 63.3 -6.8Q63.8 -6.7 64.3 -6.3L63.8 -5.5Q63.4 -5.8 63 -5.9Q62.7 -6 62.2 -6Q61.1 -6 60.5 -5.3Q60 -4.5 60 -3.4Q60 -2.1 60.6 -1.5Q61.2 -0.8 62.2 -0.8Q62.5 -0.8 62.9 -0.9Q63.3 -1 63.6 -1.3ZM62.1 0V0.7Q62.7 0.7 63 1Q63.4 1.2 63.4 1.7Q63.4 2.3 62.9 2.6Q62.5 2.9 61.7 2.9Q61.4 2.9 61.3 2.9Q61.2 2.9 61 2.8L61.1 2.3Q61.3 2.3 61.4 2.3Q61.5 2.3 61.6 2.3Q62 2.3 62.3 2.1Q62.5 2 62.5 1.7Q62.5 1.4 62.3 1.3Q62.1 1.2 61.7 1.2Q61.6 1.2 61.6 1.2Q61.5 1.2 61.4 1.2V0ZM65.7 0V-6.8H66.8V0Z",67.9],rozet:null,w:159,simge:{d:"M5 3.500l7 12.500c.700 1.300 1.700 2 3.200 2H20v3h-5.500c-2.300 0-4-1-5-2.900L2.800 4.800zM17 14.500h4",dolu:0},genis:[618,920.3],adres:null,dar:[428.5,1312]},{id:"masa",tur:"kart",ad:"Masa kulübü",altyazi:"Sakin oyunlar",detay:"Masa başında oynanan oyunlar.",ust:"d",kume:"masa",renk:["#ffd652","#edff3f"],yazi:["M14.9 0H12.6V-7.6Q12.6 -8.2 12.7 -8.7Q12.7 -9.3 12.7 -9.9H12.7Q12.6 -9.5 12.5 -9.2Q12.4 -8.9 12.3 -8.7L9 0H7.3L3.9 -8.6Q3.9 -8.8 3.8 -9.1Q3.7 -9.4 3.6 -9.9H3.5Q3.5 -9.3 3.6 -8.6Q3.6 -7.9 3.6 -7.2V0H1.4V-12.3H4.8L7.7 -4.6Q7.9 -4.1 8 -3.8Q8.1 -3.4 8.2 -3.1H8.2Q8.4 -3.5 8.5 -3.9Q8.6 -4.2 8.8 -4.6L11.7 -12.3H14.9ZM24.5 0H22.3V-1.2H22.3Q21.8 -0.5 21.2 -0.1Q20.5 0.2 19.7 0.2Q18.5 0.2 17.7 -0.5Q16.9 -1.2 16.9 -2.4Q16.9 -3.6 17.7 -4.3Q18.5 -5.1 20 -5.3L22.3 -5.6V-5.8Q22.3 -6.6 21.9 -7Q21.4 -7.3 20.7 -7.3Q20.1 -7.3 19.5 -7.1Q18.9 -6.8 18.4 -6.3L17.2 -7.5Q17.9 -8.2 18.8 -8.6Q19.7 -9 20.9 -9Q22.7 -9 23.6 -8.1Q24.5 -7.2 24.5 -5.4ZM22.3 -3.6V-4.1L20.5 -3.9Q19.7 -3.8 19.4 -3.5Q19 -3.2 19 -2.6Q19 -2.1 19.4 -1.8Q19.8 -1.4 20.3 -1.4Q21.2 -1.4 21.8 -2Q22.3 -2.6 22.3 -3.6ZM26 -0.9 27 -2.4Q27.6 -1.9 28.1 -1.7Q28.7 -1.5 29.4 -1.5Q30 -1.5 30.4 -1.7Q30.8 -2 30.8 -2.4Q30.8 -2.8 30.5 -3.1Q30.1 -3.3 29.4 -3.5Q27.7 -3.8 27 -4.4Q26.3 -5.1 26.3 -6.2Q26.3 -7.4 27.3 -8.2Q28.2 -9 29.7 -9Q30.5 -9 31.3 -8.7Q32 -8.5 32.6 -8L31.6 -6.6Q31.1 -7 30.6 -7.1Q30.2 -7.3 29.6 -7.3Q29 -7.3 28.7 -7.1Q28.3 -6.8 28.3 -6.4Q28.3 -6 28.7 -5.8Q29 -5.6 29.9 -5.4Q31.4 -5.1 32.1 -4.4Q32.8 -3.8 32.8 -2.7Q32.8 -1.3 31.8 -0.6Q30.9 0.2 29.3 0.2Q28.3 0.2 27.5 -0.1Q26.7 -0.4 26 -0.9ZM41.4 0H39.3V-1.2H39.2Q38.8 -0.5 38.1 -0.1Q37.5 0.2 36.6 0.2Q35.5 0.2 34.7 -0.5Q33.9 -1.2 33.9 -2.4Q33.9 -3.6 34.7 -4.3Q35.4 -5.1 37 -5.3L39.3 -5.6V-5.8Q39.3 -6.6 38.8 -7Q38.4 -7.3 37.7 -7.3Q37 -7.3 36.5 -7.1Q35.9 -6.8 35.3 -6.3L34.2 -7.5Q34.9 -8.2 35.8 -8.6Q36.7 -9 37.9 -9Q39.7 -9 40.5 -8.1Q41.4 -7.2 41.4 -5.4ZM39.3 -3.6V-4.1L37.4 -3.9Q36.7 -3.8 36.4 -3.5Q36 -3.2 36 -2.6Q36 -2.1 36.4 -1.8Q36.7 -1.4 37.3 -1.4Q38.2 -1.4 38.7 -2Q39.3 -2.6 39.3 -3.6ZM56.5 0H53.7L50.6 -4.3H50.5V0H48.2V-13H50.5V-4.8H50.6L53.5 -8.8H56.3L52.8 -4.6ZM65.6 -0H63.3V-1.3H63.3Q62.9 -0.6 62.2 -0.2Q61.5 0.2 60.6 0.2Q59.1 0.2 58.3 -0.7Q57.6 -1.6 57.6 -3.4V-8.8H59.8V-3.7Q59.8 -2.7 60.2 -2.1Q60.6 -1.6 61.5 -1.6Q62.3 -1.6 62.8 -2.2Q63.3 -2.8 63.3 -3.7V-8.8H65.6ZM68 0V-13H70.3V0ZM80.6 -0H78.3V-1.3H78.3Q77.8 -0.6 77.1 -0.2Q76.4 0.2 75.6 0.2Q74.1 0.2 73.3 -0.7Q72.5 -1.6 72.5 -3.4V-8.8H74.8V-3.7Q74.8 -2.7 75.2 -2.1Q75.6 -1.6 76.4 -1.6Q77.3 -1.6 77.8 -2.2Q78.3 -2.8 78.3 -3.7V-8.8H80.6ZM78.4 -10.2Q77.9 -10.2 77.6 -10.5Q77.3 -10.8 77.3 -11.3Q77.3 -11.8 77.6 -12.1Q77.9 -12.4 78.4 -12.4Q78.9 -12.4 79.3 -12.1Q79.6 -11.8 79.6 -11.3Q79.6 -10.8 79.3 -10.5Q78.9 -10.2 78.4 -10.2ZM74.7 -10.2Q74.2 -10.2 73.9 -10.5Q73.6 -10.8 73.6 -11.3Q73.6 -11.8 73.9 -12.1Q74.2 -12.4 74.7 -12.4Q75.2 -12.4 75.6 -12.1Q75.9 -11.8 75.9 -11.3Q75.9 -10.8 75.6 -10.5Q75.2 -10.2 74.7 -10.2ZM85.3 -1H85.2V0H83V-13H85.2V-7.5H85.3Q85.8 -8.2 86.5 -8.6Q87.2 -9 88.2 -9Q89.9 -9 90.8 -7.8Q91.8 -6.6 91.8 -4.6Q91.8 -2.4 90.7 -1.1Q89.6 0.2 87.8 0.2Q87 0.2 86.3 -0.1Q85.7 -0.4 85.3 -1ZM85.2 -4.7V-3.7Q85.2 -2.8 85.8 -2.2Q86.3 -1.6 87.2 -1.6Q88.3 -1.6 88.9 -2.4Q89.4 -3.2 89.4 -4.6Q89.4 -5.8 88.9 -6.5Q88.4 -7.2 87.4 -7.2Q86.4 -7.2 85.8 -6.5Q85.2 -5.8 85.2 -4.7ZM101.5 -0H99.3V-1.3H99.2Q98.8 -0.6 98.1 -0.2Q97.4 0.2 96.5 0.2Q95 0.2 94.2 -0.7Q93.5 -1.6 93.5 -3.4V-8.8H95.7V-3.7Q95.7 -2.7 96.1 -2.1Q96.6 -1.6 97.4 -1.6Q98.2 -1.6 98.7 -2.2Q99.3 -2.8 99.3 -3.7V-8.8H101.5ZM99.4 -10.2Q98.9 -10.2 98.6 -10.5Q98.2 -10.8 98.2 -11.3Q98.2 -11.8 98.6 -12.1Q98.9 -12.4 99.4 -12.4Q99.9 -12.4 100.2 -12.1Q100.6 -11.8 100.6 -11.3Q100.6 -10.8 100.2 -10.5Q99.9 -10.2 99.4 -10.2ZM95.7 -10.2Q95.2 -10.2 94.8 -10.5Q94.5 -10.8 94.5 -11.3Q94.5 -11.8 94.9 -12.1Q95.2 -12.4 95.7 -12.4Q96.2 -12.4 96.5 -12.1Q96.8 -11.8 96.8 -11.3Q96.8 -10.8 96.5 -10.5Q96.2 -10.2 95.7 -10.2Z",102.7],alt:["M0.5 -0.9 1.1 -1.7Q1.6 -1.3 2.2 -1.1Q2.8 -0.9 3.6 -0.9Q4.4 -0.9 5 -1.3Q5.5 -1.7 5.5 -2.5Q5.5 -3.2 5.1 -3.6Q4.6 -4 3.5 -4.4Q2.2 -4.8 1.5 -5.4Q0.9 -6 0.9 -7.1Q0.9 -8.2 1.7 -9Q2.6 -9.7 3.9 -9.7Q4.6 -9.7 5.2 -9.5Q5.9 -9.3 6.5 -8.9L6 -8.1Q5.5 -8.4 5 -8.5Q4.4 -8.6 3.8 -8.6Q3 -8.6 2.5 -8.3Q2 -7.9 2 -7.2Q2 -6.5 2.5 -6.2Q2.9 -5.8 4 -5.4Q5.4 -5 6.1 -4.3Q6.7 -3.7 6.7 -2.6Q6.7 -1.4 5.8 -0.6Q5 0.2 3.5 0.2Q2.6 0.2 1.9 -0.1Q1.1 -0.3 0.5 -0.9ZM13.2 0H12.1V-1H12.1Q11.7 -0.4 11.2 -0.1Q10.7 0.2 10 0.2Q9.1 0.2 8.5 -0.4Q7.9 -1 7.9 -1.9Q7.9 -2.7 8.5 -3.3Q9.1 -3.9 10.2 -4L12.1 -4.3V-4.5Q12.1 -5.3 11.7 -5.7Q11.3 -6 10.7 -6Q10.1 -6 9.6 -5.8Q9.2 -5.6 8.8 -5.2L8.1 -5.8Q8.6 -6.4 9.3 -6.7Q9.9 -7 10.7 -7Q12 -7 12.6 -6.3Q13.2 -5.7 13.2 -4.4ZM12.1 -2.8V-3.4L10.5 -3.2Q9.7 -3.1 9.4 -2.8Q9 -2.5 9 -2Q9 -1.4 9.4 -1.1Q9.7 -0.8 10.2 -0.8Q11.1 -0.8 11.6 -1.3Q12.1 -1.9 12.1 -2.8ZM21 0H19.4L16.5 -3.3H16.4V0H15.3V-10.1H16.4V-3.7H16.5L19.3 -6.8H20.7L17.6 -3.5ZM22.7 -8.4Q22.3 -8.4 22.1 -8.6Q21.9 -8.8 21.9 -9.2Q21.9 -9.5 22.1 -9.7Q22.3 -10 22.7 -10Q23 -10 23.2 -9.7Q23.5 -9.5 23.5 -9.2Q23.5 -8.8 23.2 -8.6Q23 -8.4 22.7 -8.4ZM23.2 0H22.1V-6.8H23.2ZM31.1 0H29.9V-3.9Q29.9 -5 29.6 -5.5Q29.2 -6 28.4 -6Q27.6 -6 27 -5.4Q26.5 -4.8 26.5 -3.9V0H25.4V-6.8H26.5V-5.7H26.5Q26.9 -6.3 27.5 -6.6Q28 -7 28.8 -7Q29.9 -7 30.5 -6.2Q31.1 -5.5 31.1 -4.2ZM39.6 0.2Q38.1 0.2 37.2 -0.8Q36.3 -1.7 36.3 -3.3Q36.3 -5 37.2 -6Q38.2 -7 39.8 -7Q41.3 -7 42.2 -6Q43 -5.1 43 -3.4Q43 -1.8 42.1 -0.8Q41.2 0.2 39.6 0.2ZM39.7 -0.8Q40.7 -0.8 41.3 -1.5Q41.9 -2.2 41.9 -3.4Q41.9 -4.6 41.3 -5.3Q40.7 -6 39.7 -6Q38.7 -6 38 -5.3Q37.4 -4.6 37.4 -3.4Q37.4 -2.2 38.1 -1.5Q38.7 -0.8 39.7 -0.8ZM50.2 -6.8 47 1.3Q46.6 2.3 46.1 2.7Q45.5 3.2 44.7 3.2Q44.5 3.2 44.3 3.2Q44.1 3.1 43.9 3.1L44.2 2.1Q44.3 2.2 44.4 2.2Q44.6 2.2 44.7 2.2Q45.1 2.2 45.4 2Q45.7 1.8 45.8 1.4L46.4 -0L43.8 -6.8H45L46.8 -1.7Q46.8 -1.6 46.9 -1.5Q46.9 -1.3 47 -1.1H47Q47 -1.2 47.1 -1.3Q47.1 -1.5 47.2 -1.6L49.1 -6.8ZM56.9 0H55.8V-1.1H55.8Q55.4 -0.5 54.9 -0.1Q54.4 0.2 53.7 0.2Q52.4 0.2 51.8 -0.6Q51.2 -1.3 51.2 -2.7V-6.8H52.4V-2.9Q52.4 -1.8 52.8 -1.3Q53.2 -0.8 54 -0.8Q54.8 -0.8 55.3 -1.4Q55.8 -2 55.8 -2.9V-6.8H56.9ZM64.8 0H63.6V-3.9Q63.6 -5 63.2 -5.5Q62.9 -6 62.1 -6Q61.3 -6 60.7 -5.4Q60.2 -4.8 60.2 -3.9V0H59.1V-6.8H60.2V-5.7H60.2Q60.6 -6.3 61.2 -6.6Q61.7 -7 62.5 -7Q63.6 -7 64.2 -6.2Q64.8 -5.5 64.8 -4.2ZM66.8 0V-10.1H67.9V0ZM74.9 0H73.8V-1H73.8Q73.4 -0.4 72.9 -0.1Q72.4 0.2 71.7 0.2Q70.8 0.2 70.2 -0.4Q69.6 -1 69.6 -1.9Q69.6 -2.7 70.2 -3.3Q70.8 -3.9 71.9 -4L73.8 -4.3V-4.5Q73.8 -5.3 73.4 -5.7Q73 -6 72.4 -6Q71.8 -6 71.3 -5.8Q70.9 -5.6 70.5 -5.2L69.8 -5.8Q70.3 -6.4 71 -6.7Q71.6 -7 72.4 -7Q73.7 -7 74.3 -6.3Q74.9 -5.7 74.9 -4.4ZM73.8 -2.8V-3.4L72.1 -3.2Q71.4 -3.1 71.1 -2.8Q70.7 -2.5 70.7 -2Q70.7 -1.4 71 -1.1Q71.4 -0.8 71.9 -0.8Q72.8 -0.8 73.3 -1.3Q73.8 -1.9 73.8 -2.8ZM80.4 -5.8Q80.3 -5.9 80.2 -5.9Q80 -5.9 79.9 -5.9Q79.1 -5.9 78.6 -5.2Q78.1 -4.5 78.1 -3.5V0H77V-6.8H78.1V-5.5H78.2Q78.4 -6.2 78.9 -6.5Q79.3 -6.9 80 -6.9Q80.2 -6.9 80.3 -6.9Q80.5 -6.9 80.6 -6.8Z",80.7],rozet:["M0.7 -0.7 1.2 -1.5Q1.7 -1.1 2.2 -0.9Q2.7 -0.8 3.3 -0.8Q4.2 -0.8 4.7 -1.2Q5.2 -1.7 5.2 -2.5Q5.2 -3.4 4.6 -3.8Q4 -4.2 2.7 -4.2H2V-5.2H2.7Q3.8 -5.2 4.4 -5.6Q4.9 -6 4.9 -6.9Q4.9 -7.6 4.5 -8Q4 -8.3 3.4 -8.3Q2.9 -8.3 2.4 -8.2Q2 -8 1.5 -7.6L0.9 -8.3Q1.5 -8.8 2.1 -9Q2.7 -9.3 3.5 -9.3Q4.6 -9.3 5.3 -8.7Q6 -8 6 -7Q6 -6.2 5.6 -5.6Q5.1 -5 4.3 -4.8V-4.7Q5.2 -4.6 5.8 -4.1Q6.3 -3.5 6.3 -2.5Q6.3 -1.3 5.5 -0.6Q4.7 0.2 3.3 0.2Q2.6 0.2 1.9 -0.1Q1.3 -0.3 0.7 -0.7ZM14.3 0.2Q12.8 0.2 12 -0.8Q11.1 -1.7 11.1 -3.2Q11.1 -4.8 12 -5.7Q12.9 -6.6 14.4 -6.7Q15.9 -6.7 16.7 -5.8Q17.6 -4.8 17.6 -3.3Q17.6 -1.7 16.7 -0.8Q15.8 0.2 14.3 0.2ZM14.4 -0.8Q15.4 -0.8 15.9 -1.4Q16.4 -2.1 16.4 -3.2Q16.4 -4.4 15.9 -5.1Q15.4 -5.7 14.4 -5.7Q13.4 -5.7 12.8 -5.1Q12.2 -4.4 12.2 -3.2Q12.2 -2.1 12.8 -1.4Q13.4 -0.8 14.4 -0.8ZM24.4 -6.5 21.4 1.3Q21 2.2 20.5 2.6Q19.9 3.1 19.2 3.1Q19 3.1 18.8 3Q18.6 3 18.4 2.9L18.7 2Q18.8 2.1 18.9 2.1Q19 2.1 19.1 2.1Q19.5 2.1 19.8 1.9Q20.1 1.7 20.2 1.3L20.8 -0L18.3 -6.5H19.5L21.2 -1.6Q21.2 -1.5 21.2 -1.4Q21.3 -1.3 21.3 -1.1H21.4Q21.4 -1.2 21.4 -1.3Q21.5 -1.4 21.5 -1.6L23.3 -6.5ZM30.8 0H29.8V-1H29.7Q29.4 -0.4 28.9 -0.1Q28.4 0.2 27.7 0.2Q26.6 0.2 26 -0.5Q25.4 -1.2 25.4 -2.6V-6.5H26.5V-2.8Q26.5 -1.8 26.9 -1.3Q27.2 -0.8 28 -0.8Q28.8 -0.8 29.3 -1.3Q29.8 -1.9 29.8 -2.8V-6.5H30.8ZM38.3 0H37.3V-3.7Q37.3 -4.7 36.9 -5.2Q36.5 -5.7 35.8 -5.7Q35 -5.7 34.5 -5.2Q34 -4.6 34 -3.7V0H32.9V-6.5H34V-5.4H34Q34.4 -6 34.9 -6.4Q35.4 -6.7 36.1 -6.7Q37.2 -6.7 37.8 -6Q38.3 -5.3 38.3 -4Z",39.2],w:244,simge:{d:"M6.500 4h11A2.500 2.500 0 0 1 20 6.500v11a2.500 2.500 0 0 1-2.500 2.500h-11A2.500 2.500 0 0 1 4 17.500v-11A2.500 2.500 0 0 1 6.500 4zM8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01",dolu:0},genis:[342,772.5],adres:null,dar:[260,1388],onceki:"kar"},{id:"masa0",tur:"kart",ad:"Jenga",altyazi:"Kule oyunu",detay:"Kütüğü seçip kendine çeker ya da itersin. Önce yokla, zorluyorsa bırak. Çıkanı tepeye koyarsın, kuleyi deviren kaybeder.",ust:"masa",kume:"masa",renk:["#ffba52","#e7ff3f"],yazi:["M6.3 -3.8Q6.3 -1.8 5.3 -0.8Q4.3 0.2 2.5 0.2Q1.9 0.2 1.3 0Q0.7 -0.1 0.1 -0.5L1 -2.2Q1.4 -2 1.7 -1.9Q2 -1.8 2.3 -1.8Q3.1 -1.8 3.5 -2.2Q3.9 -2.7 3.9 -3.8L4 -12.3H6.3ZM16.4 -3.8H10.5Q10.6 -2.6 11.2 -2.1Q11.8 -1.5 12.9 -1.5Q13.4 -1.5 14 -1.7Q14.5 -2 15.1 -2.5L16.3 -1.3Q15.6 -0.5 14.7 -0.2Q13.8 0.2 12.6 0.2Q10.6 0.2 9.4 -1Q8.3 -2.1 8.3 -4.3Q8.3 -6.4 9.5 -7.7Q10.7 -9 12.5 -9Q14.3 -9 15.4 -7.9Q16.4 -6.7 16.4 -4.6ZM14.3 -5.3Q14.3 -6.3 13.8 -6.8Q13.4 -7.3 12.5 -7.3Q11.7 -7.3 11.2 -6.8Q10.6 -6.2 10.5 -5.3ZM26.2 0H24V-5Q24 -6.1 23.6 -6.6Q23.2 -7.2 22.3 -7.2Q21.5 -7.2 21 -6.6Q20.5 -5.9 20.5 -5V0H18.2V-8.8H20.5V-7.4H20.5Q21 -8.2 21.7 -8.6Q22.4 -9 23.3 -9Q24.7 -9 25.5 -8Q26.2 -7.1 26.2 -5.4ZM36.7 -0.7Q36.7 1.5 35.5 2.8Q34.2 4.1 31.8 4.1Q30.7 4.1 29.8 3.8Q29 3.5 28.2 3L29.2 1.5Q29.8 2 30.4 2.2Q31 2.4 31.8 2.4Q33.1 2.4 33.8 1.7Q34.5 0.9 34.5 -0.4V-1.2H34.4Q34 -0.5 33.3 -0.2Q32.6 0.2 31.6 0.2Q29.9 0.2 28.9 -1Q27.9 -2.1 27.9 -4.1Q27.9 -6.4 29.1 -7.7Q30.2 -9 32 -9Q32.8 -9 33.4 -8.7Q34 -8.3 34.4 -7.7H34.5V-8.8H36.7ZM34.5 -4.1V-5Q34.5 -5.9 33.9 -6.5Q33.3 -7.2 32.5 -7.2Q31.4 -7.2 30.8 -6.4Q30.2 -5.6 30.2 -4.2Q30.2 -3 30.8 -2.3Q31.3 -1.6 32.3 -1.6Q33.3 -1.6 33.9 -2.3Q34.5 -3 34.5 -4.1ZM46 0H43.9V-1.2H43.8Q43.4 -0.5 42.7 -0.1Q42.1 0.2 41.2 0.2Q40.1 0.2 39.3 -0.5Q38.5 -1.2 38.5 -2.4Q38.5 -3.6 39.3 -4.3Q40 -5.1 41.6 -5.3L43.9 -5.6V-5.8Q43.9 -6.6 43.4 -7Q43 -7.3 42.3 -7.3Q41.7 -7.3 41.1 -7.1Q40.5 -6.8 39.9 -6.3L38.8 -7.5Q39.5 -8.2 40.4 -8.6Q41.3 -9 42.5 -9Q44.3 -9 45.1 -8.1Q46 -7.2 46 -5.4ZM43.9 -3.6V-4.1L42 -3.9Q41.3 -3.8 41 -3.5Q40.6 -3.2 40.6 -2.6Q40.6 -2.1 41 -1.8Q41.3 -1.4 41.9 -1.4Q42.8 -1.4 43.3 -2Q43.9 -2.6 43.9 -3.6Z",47.1],alt:["M7.9 0H6.3L2.7 -4.3Q2.6 -4.5 2.5 -4.6Q2.5 -4.6 2.4 -4.7H2.4V0H1.2V-9.5H2.4V-5.1H2.4Q2.5 -5.1 2.5 -5.2Q2.6 -5.3 2.7 -5.4L6.2 -9.5H7.6L3.6 -5ZM14.6 0H13.4V-1.1H13.4Q13.1 -0.5 12.5 -0.1Q12 0.2 11.3 0.2Q10.1 0.2 9.5 -0.6Q8.9 -1.3 8.9 -2.7V-6.8H10V-2.9Q10 -1.8 10.4 -1.3Q10.8 -0.8 11.6 -0.8Q12.4 -0.8 12.9 -1.4Q13.4 -2 13.4 -2.9V-6.8H14.6ZM16.7 0V-10.1H17.9V0ZM25.5 -3.1H20.7Q20.7 -2 21.3 -1.4Q21.9 -0.8 22.9 -0.8Q23.4 -0.8 23.8 -1Q24.3 -1.1 24.7 -1.4L25.3 -0.7Q24.8 -0.3 24.2 -0.1Q23.6 0.2 22.8 0.2Q21.3 0.2 20.4 -0.8Q19.6 -1.7 19.6 -3.3Q19.5 -4.9 20.4 -6Q21.3 -7 22.7 -7Q24 -7 24.8 -6.1Q25.5 -5.2 25.5 -3.7ZM24.4 -4.1Q24.4 -5 23.9 -5.5Q23.5 -6 22.7 -6Q21.9 -6 21.4 -5.5Q20.8 -4.9 20.7 -4.1ZM33.7 0.2Q32.1 0.2 31.2 -0.8Q30.3 -1.7 30.3 -3.3Q30.3 -5 31.3 -6Q32.2 -7 33.8 -7Q35.3 -7 36.2 -6Q37.1 -5.1 37.1 -3.4Q37.1 -1.8 36.1 -0.8Q35.2 0.2 33.7 0.2ZM33.7 -0.8Q34.8 -0.8 35.3 -1.5Q35.9 -2.2 35.9 -3.4Q35.9 -4.6 35.3 -5.3Q34.8 -6 33.7 -6Q32.7 -6 32.1 -5.3Q31.5 -4.6 31.5 -3.4Q31.5 -2.2 32.1 -1.5Q32.7 -0.8 33.7 -0.8ZM44.3 -6.8 41 1.3Q40.7 2.3 40.1 2.7Q39.5 3.2 38.8 3.2Q38.5 3.2 38.4 3.2Q38.2 3.1 38 3.1L38.2 2.1Q38.4 2.2 38.5 2.2Q38.6 2.2 38.7 2.2Q39.1 2.2 39.4 2Q39.7 1.8 39.9 1.4L40.5 -0L37.8 -6.8H39.1L40.9 -1.7Q40.9 -1.6 40.9 -1.5Q41 -1.3 41 -1.1H41.1Q41.1 -1.2 41.1 -1.3Q41.1 -1.5 41.2 -1.6L43.1 -6.8ZM51 0H49.8V-1.1H49.8Q49.5 -0.5 48.9 -0.1Q48.4 0.2 47.7 0.2Q46.5 0.2 45.9 -0.6Q45.3 -1.3 45.3 -2.7V-6.8H46.4V-2.9Q46.4 -1.8 46.8 -1.3Q47.2 -0.8 48 -0.8Q48.8 -0.8 49.3 -1.4Q49.8 -2 49.8 -2.9V-6.8H51ZM58.8 0H57.7V-3.9Q57.7 -5 57.3 -5.5Q56.9 -6 56.1 -6Q55.3 -6 54.8 -5.4Q54.3 -4.8 54.3 -3.9V0H53.1V-6.8H54.3V-5.7H54.3Q54.7 -6.3 55.2 -6.6Q55.8 -7 56.5 -7Q57.6 -7 58.2 -6.2Q58.8 -5.5 58.8 -4.2ZM66.4 0H65.2V-1.1H65.2Q64.9 -0.5 64.3 -0.1Q63.8 0.2 63.1 0.2Q61.9 0.2 61.3 -0.6Q60.7 -1.3 60.7 -2.7V-6.8H61.8V-2.9Q61.8 -1.8 62.2 -1.3Q62.6 -0.8 63.4 -0.8Q64.2 -0.8 64.7 -1.4Q65.2 -2 65.2 -2.9V-6.8H66.4Z",67.4],rozet:null,w:139,simge:{d:"M5 16h14v4H5zM5 12h14v4H5zM5 8h14v4H5zM9.700 12v4M14.300 12v4M9 4h5.500v4H9z",dolu:0},genis:[128,752.9],adres:null,dar:[81.5,1458]},{id:"masa1",tur:"kart",ad:"Çiz Bil",altyazi:"Çizim tahmini",detay:"Dev tahtada sırayla çizilir, ötekiler yazarak bilir. Ne kadar çabuk bilirsen o kadar çok puan alırsın.",ust:"masa",kume:"masa",renk:["#ffcd52","#d9ff3f"],yazi:["M11 -1.4Q10.1 -0.6 9.1 -0.2Q8.1 0.2 6.7 0.2Q3.9 0.2 2.3 -1.4Q0.7 -3 0.7 -5.9Q0.7 -8.8 2.4 -10.6Q4.1 -12.5 6.9 -12.5Q8.2 -12.5 9.2 -12.1Q10.1 -11.7 10.9 -10.9L9.7 -9.4Q9.1 -9.9 8.5 -10.2Q7.8 -10.4 7 -10.4Q5.3 -10.4 4.2 -9.2Q3.1 -8.1 3.1 -6.1Q3.1 -4.1 4.1 -3Q5.2 -1.9 6.9 -1.9Q7.7 -1.9 8.4 -2.1Q9.1 -2.4 9.7 -2.9ZM6.9 0V0.8Q7.7 0.8 8.1 1.1Q8.5 1.5 8.5 2.1Q8.5 3 7.9 3.4Q7.2 3.8 6 3.8Q5.7 3.8 5.6 3.8Q5.4 3.8 5.1 3.8L5.2 2.8Q5.4 2.8 5.5 2.8Q5.7 2.8 5.8 2.8Q6.4 2.8 6.7 2.6Q6.9 2.5 6.9 2.1Q6.9 1.8 6.7 1.7Q6.4 1.5 5.9 1.5Q5.9 1.5 5.8 1.5Q5.7 1.5 5.6 1.6V0ZM13.8 -10.2Q13.2 -10.2 12.8 -10.6Q12.4 -11 12.4 -11.5Q12.4 -12.1 12.8 -12.5Q13.2 -12.9 13.8 -12.9Q14.4 -12.9 14.8 -12.5Q15.2 -12.1 15.2 -11.5Q15.2 -11 14.8 -10.6Q14.4 -10.2 13.8 -10.2ZM14.9 0H12.7V-8.8H14.9ZM23.8 -7.6 19.4 -1.7H23.9V0H16.3V-1L20.9 -7H16.7V-8.8H23.8ZM30.2 0V-12.3H34.4Q36.3 -12.3 37.3 -11.5Q38.4 -10.7 38.4 -9.3Q38.4 -8.3 37.8 -7.6Q37.2 -6.8 36.3 -6.5V-6.5Q37.5 -6.3 38.2 -5.5Q38.9 -4.8 38.9 -3.6Q38.9 -2 37.7 -1Q36.5 0 34.5 0ZM32.5 -10.4V-7.2H33.9Q34.8 -7.2 35.4 -7.6Q35.9 -8.1 35.9 -8.9Q35.9 -9.7 35.4 -10.1Q34.9 -10.4 33.9 -10.4ZM32.5 -5.4V-1.8H34.2Q35.2 -1.8 35.8 -2.3Q36.4 -2.8 36.4 -3.6Q36.4 -4.5 35.8 -4.9Q35.2 -5.4 34.1 -5.4ZM41.9 -10.2Q41.3 -10.2 40.9 -10.6Q40.5 -11 40.5 -11.5Q40.5 -12.1 40.9 -12.5Q41.3 -12.9 41.9 -12.9Q42.5 -12.9 42.9 -12.5Q43.3 -12.1 43.3 -11.5Q43.3 -11 42.9 -10.6Q42.5 -10.2 41.9 -10.2ZM43 0H40.7V-8.8H43ZM45.4 0V-13H47.7V0Z",48.9],alt:["M8.1 -0.7Q7.4 -0.3 6.7 -0.1Q6 0.2 5.2 0.2Q3 0.2 1.8 -1.1Q0.6 -2.5 0.6 -4.6Q0.6 -6.9 1.9 -8.3Q3.3 -9.7 5.4 -9.7Q6.2 -9.7 6.8 -9.5Q7.5 -9.3 8.1 -8.9L7.6 -8Q7.1 -8.3 6.5 -8.5Q6 -8.6 5.4 -8.6Q3.8 -8.6 2.8 -7.6Q1.8 -6.5 1.8 -4.7Q1.8 -2.9 2.8 -1.9Q3.7 -0.9 5.2 -0.9Q5.9 -0.9 6.4 -1.1Q7 -1.2 7.6 -1.6ZM5.1 0V0.7Q5.7 0.7 6 1Q6.3 1.2 6.3 1.7Q6.3 2.3 5.9 2.6Q5.4 2.9 4.6 2.9Q4.4 2.9 4.3 2.9Q4.2 2.9 4 2.8L4.1 2.3Q4.2 2.3 4.3 2.3Q4.4 2.3 4.5 2.3Q5 2.3 5.2 2.1Q5.5 2 5.5 1.7Q5.5 1.4 5.3 1.3Q5 1.2 4.6 1.2Q4.6 1.2 4.5 1.2Q4.4 1.2 4.3 1.2V0ZM10.2 -8.4Q9.9 -8.4 9.7 -8.6Q9.4 -8.8 9.4 -9.2Q9.4 -9.5 9.7 -9.7Q9.9 -10 10.2 -10Q10.6 -10 10.8 -9.7Q11.1 -9.5 11.1 -9.2Q11.1 -8.8 10.8 -8.6Q10.6 -8.4 10.2 -8.4ZM10.8 0H9.7V-6.8H10.8ZM17.7 -6.4 13.7 -1H17.7V0H12.1V-0.4L16.1 -5.8H12.5V-6.8H17.7ZM19.6 -8.4Q19.3 -8.4 19.1 -8.6Q18.8 -8.8 18.8 -9.2Q18.8 -9.5 19.1 -9.7Q19.3 -10 19.6 -10Q20 -10 20.2 -9.7Q20.5 -9.5 20.5 -9.2Q20.5 -8.8 20.2 -8.6Q20 -8.4 19.6 -8.4ZM20.2 0H19.1V-6.8H20.2ZM32.1 0H30.9V-3.9Q30.9 -5 30.6 -5.5Q30.2 -6 29.4 -6Q28.7 -6 28.3 -5.4Q27.8 -4.8 27.8 -3.9V0H26.7V-4Q26.7 -5 26.3 -5.5Q25.9 -6 25.1 -6Q24.4 -6 24 -5.4Q23.5 -4.8 23.5 -3.9V0H22.4V-6.8H23.5V-5.7H23.5Q23.9 -6.3 24.4 -6.7Q25 -7 25.6 -7Q26.3 -7 26.9 -6.6Q27.4 -6.2 27.6 -5.6Q27.9 -6.3 28.5 -6.6Q29.1 -7 29.8 -7Q31 -7 31.5 -6.3Q32.1 -5.6 32.1 -4.2ZM41.1 -0.1Q40.8 0 40.5 0.1Q40.2 0.1 39.9 0.1Q39 0.1 38.6 -0.3Q38.1 -0.8 38.1 -1.7V-5.8H36.9V-6.8H38.1V-8.5L39.2 -8.8V-6.8H41V-5.8H39.2V-1.8Q39.2 -1.3 39.4 -1Q39.6 -0.8 40.1 -0.8Q40.3 -0.8 40.4 -0.8Q40.6 -0.9 40.8 -1ZM47.3 0H46.1V-1H46.1Q45.8 -0.4 45.3 -0.1Q44.7 0.2 44.1 0.2Q43.1 0.2 42.5 -0.4Q41.9 -1 41.9 -1.9Q41.9 -2.7 42.5 -3.3Q43.1 -3.9 44.2 -4L46.1 -4.3V-4.5Q46.1 -5.3 45.8 -5.7Q45.4 -6 44.7 -6Q44.2 -6 43.7 -5.8Q43.2 -5.6 42.8 -5.2L42.1 -5.8Q42.7 -6.4 43.3 -6.7Q44 -7 44.8 -7Q46 -7 46.6 -6.3Q47.3 -5.7 47.3 -4.4ZM46.1 -2.8V-3.4L44.5 -3.2Q43.8 -3.1 43.4 -2.8Q43 -2.5 43 -2Q43 -1.4 43.4 -1.1Q43.7 -0.8 44.3 -0.8Q45.1 -0.8 45.6 -1.3Q46.1 -1.9 46.1 -2.8ZM55 0H53.9V-3.9Q53.9 -5 53.5 -5.5Q53.1 -6 52.3 -6Q51.5 -6 51 -5.4Q50.5 -4.8 50.5 -3.9V0H49.3V-10.1H50.5V-5.7H50.5Q50.9 -6.3 51.4 -6.6Q52 -7 52.7 -7Q53.9 -7 54.4 -6.3Q55 -5.6 55 -4.2ZM66.7 0H65.6V-3.9Q65.6 -5 65.3 -5.5Q64.9 -6 64.1 -6Q63.4 -6 62.9 -5.4Q62.5 -4.8 62.5 -3.9V0H61.3V-4Q61.3 -5 60.9 -5.5Q60.6 -6 59.8 -6Q59.1 -6 58.6 -5.4Q58.2 -4.8 58.2 -3.9V0H57V-6.8H58.2V-5.7H58.2Q58.6 -6.3 59.1 -6.7Q59.6 -7 60.3 -7Q61 -7 61.5 -6.6Q62 -6.2 62.2 -5.6Q62.6 -6.3 63.2 -6.6Q63.7 -7 64.5 -7Q65.6 -7 66.2 -6.3Q66.7 -5.6 66.7 -4.2ZM69.3 -8.4Q69 -8.4 68.8 -8.6Q68.5 -8.8 68.5 -9.2Q68.5 -9.5 68.8 -9.7Q69 -10 69.3 -10Q69.7 -10 69.9 -9.7Q70.2 -9.5 70.2 -9.2Q70.2 -8.8 69.9 -8.6Q69.7 -8.4 69.3 -8.4ZM69.9 0H68.8V-6.8H69.9ZM77.8 0H76.6V-3.9Q76.6 -5 76.2 -5.5Q75.8 -6 75.1 -6Q74.3 -6 73.7 -5.4Q73.2 -4.8 73.2 -3.9V0H72.1V-6.8H73.2V-5.7H73.2Q73.6 -6.3 74.2 -6.6Q74.7 -7 75.5 -7Q76.6 -7 77.2 -6.2Q77.8 -5.5 77.8 -4.2ZM80.4 -8.4Q80 -8.4 79.8 -8.6Q79.5 -8.8 79.5 -9.2Q79.5 -9.5 79.8 -9.7Q80 -10 80.4 -10Q80.7 -10 80.9 -9.7Q81.2 -9.5 81.2 -9.2Q81.2 -8.8 80.9 -8.6Q80.7 -8.4 80.4 -8.4ZM80.9 0H79.8V-6.8H80.9Z",82],rozet:null,w:154,simge:{d:"M4 20l1.200-4.500L16.500 4.200a1.700 1.700 0 0 1 2.400 0l.900.900a1.700 1.700 0 0 1 0 2.400L8.500 18.800zM14.500 6.200l3.300 3.300",dolu:0},genis:[140,838.4],adres:null,dar:[431,1472]},{id:"masa2",tur:"kart",ad:"Dama",altyazi:"Türk daması",detay:"Türk daması. Aynı kulüpte Dört Taş ve XOX da var. Bahçedeki dev XOX’ta taşları yürüyerek koyarsın.",ust:"masa",kume:"masa",renk:["#ffe052","#cbff3f"],yazi:["M1.4 0V-12.3H5.5Q8.7 -12.3 10.3 -10.8Q12 -9.3 12 -6.3Q12 -3.4 10.2 -1.7Q8.4 0 5.4 0ZM3.8 -10.3V-1.9H5.3Q7.3 -1.9 8.4 -3.1Q9.5 -4.2 9.5 -6.2Q9.5 -8.2 8.4 -9.3Q7.4 -10.3 5.3 -10.3ZM20.7 0H18.6V-1.2H18.5Q18.1 -0.5 17.4 -0.1Q16.8 0.2 15.9 0.2Q14.8 0.2 14 -0.5Q13.2 -1.2 13.2 -2.4Q13.2 -3.6 14 -4.3Q14.8 -5.1 16.3 -5.3L18.6 -5.6V-5.8Q18.6 -6.6 18.1 -7Q17.7 -7.3 17 -7.3Q16.4 -7.3 15.8 -7.1Q15.2 -6.8 14.7 -6.3L13.5 -7.5Q14.2 -8.2 15.1 -8.6Q16 -9 17.2 -9Q19 -9 19.9 -8.1Q20.7 -7.2 20.7 -5.4ZM18.6 -3.6V-4.1L16.7 -3.9Q16 -3.8 15.7 -3.5Q15.3 -3.2 15.3 -2.6Q15.3 -2.1 15.7 -1.8Q16 -1.4 16.6 -1.4Q17.5 -1.4 18 -2Q18.6 -2.6 18.6 -3.6ZM36.4 0H34.2V-5Q34.2 -6.1 33.8 -6.6Q33.4 -7.2 32.6 -7.2Q31.8 -7.2 31.3 -6.5Q30.8 -5.9 30.8 -4.9V0H28.6V-5.1Q28.6 -6.1 28.2 -6.7Q27.8 -7.2 27 -7.2Q26.2 -7.2 25.8 -6.6Q25.3 -5.9 25.3 -4.9V0H23V-8.8H25.3V-7.5H25.3Q25.7 -8.2 26.5 -8.6Q27.2 -9 28.1 -9Q29 -9 29.6 -8.5Q30.3 -8.1 30.6 -7.4Q31.1 -8.2 31.9 -8.6Q32.6 -9 33.6 -9Q34.9 -9 35.7 -8.1Q36.4 -7.2 36.4 -5.4ZM45.6 0H43.4V-1.2H43.4Q42.9 -0.5 42.3 -0.1Q41.6 0.2 40.8 0.2Q39.6 0.2 38.8 -0.5Q38 -1.2 38 -2.4Q38 -3.6 38.8 -4.3Q39.6 -5.1 41.1 -5.3L43.4 -5.6V-5.8Q43.4 -6.6 43 -7Q42.5 -7.3 41.8 -7.3Q41.2 -7.3 40.6 -7.1Q40 -6.8 39.5 -6.3L38.3 -7.5Q39 -8.2 39.9 -8.6Q40.9 -9 42 -9Q43.8 -9 44.7 -8.1Q45.6 -7.2 45.6 -5.4ZM43.4 -3.6V-4.1L41.6 -3.9Q40.9 -3.8 40.5 -3.5Q40.1 -3.2 40.1 -2.6Q40.1 -2.1 40.5 -1.8Q40.9 -1.4 41.4 -1.4Q42.3 -1.4 42.9 -2Q43.4 -2.6 43.4 -3.6Z",46.6],alt:["M6.9 -8.5H4.1V0H3V-8.5H0.2V-9.5H6.9ZM13.8 0H12.6V-1.1H12.6Q12.3 -0.5 11.7 -0.1Q11.2 0.2 10.5 0.2Q9.3 0.2 8.7 -0.6Q8.1 -1.3 8.1 -2.7V-6.8H9.2V-2.9Q9.2 -1.8 9.6 -1.3Q10 -0.8 10.8 -0.8Q11.6 -0.8 12.1 -1.4Q12.6 -2 12.6 -2.9V-6.8H13.8ZM12.2 -8.1Q12 -8.1 11.8 -8.3Q11.6 -8.5 11.6 -8.7Q11.6 -9 11.8 -9.2Q12 -9.4 12.2 -9.4Q12.5 -9.4 12.7 -9.2Q12.9 -9 12.9 -8.7Q12.9 -8.5 12.7 -8.3Q12.5 -8.1 12.2 -8.1ZM9.7 -8.1Q9.4 -8.1 9.2 -8.3Q9 -8.5 9 -8.7Q9 -9 9.2 -9.2Q9.4 -9.4 9.7 -9.4Q9.9 -9.4 10.1 -9.2Q10.3 -9 10.3 -8.7Q10.3 -8.5 10.1 -8.3Q9.9 -8.1 9.7 -8.1ZM19.3 -5.8Q19.2 -5.9 19.1 -5.9Q19 -5.9 18.8 -5.9Q18 -5.9 17.5 -5.2Q17.1 -4.5 17.1 -3.5V0H15.9V-6.8H17.1V-5.5H17.1Q17.3 -6.2 17.8 -6.5Q18.3 -6.9 18.9 -6.9Q19.1 -6.9 19.3 -6.9Q19.4 -6.9 19.6 -6.8ZM26.4 0H24.8L21.9 -3.3H21.9V0H20.7V-10.1H21.9V-3.7H21.9L24.7 -6.8H26.2L23.1 -3.5ZM35.9 -1.1Q35.5 -0.5 34.9 -0.2Q34.3 0.2 33.5 0.2Q32.2 0.2 31.5 -0.8Q30.7 -1.7 30.7 -3.2Q30.7 -4.9 31.6 -5.9Q32.4 -7 33.8 -7Q34.5 -7 35 -6.7Q35.5 -6.4 35.9 -5.9H35.9V-10.1H37V0H35.9V-1.1ZM31.9 -3.3Q31.9 -2.1 32.4 -1.5Q32.9 -0.8 33.9 -0.8Q34.8 -0.8 35.3 -1.4Q35.9 -2.1 35.9 -3.1V-4.1Q35.9 -4.9 35.3 -5.4Q34.8 -6 34 -6Q33 -6 32.4 -5.3Q31.9 -4.6 31.9 -3.3ZM44 0H42.9V-1H42.9Q42.5 -0.4 42 -0.1Q41.5 0.2 40.8 0.2Q39.9 0.2 39.3 -0.4Q38.7 -1 38.7 -1.9Q38.7 -2.7 39.3 -3.3Q39.9 -3.9 41 -4L42.9 -4.3V-4.5Q42.9 -5.3 42.5 -5.7Q42.1 -6 41.5 -6Q40.9 -6 40.4 -5.8Q40 -5.6 39.6 -5.2L38.9 -5.8Q39.4 -6.4 40.1 -6.7Q40.7 -7 41.5 -7Q42.8 -7 43.4 -6.3Q44 -5.7 44 -4.4ZM42.9 -2.8V-3.4L41.3 -3.2Q40.5 -3.1 40.2 -2.8Q39.8 -2.5 39.8 -2Q39.8 -1.4 40.2 -1.1Q40.5 -0.8 41 -0.8Q41.9 -0.8 42.4 -1.3Q42.9 -1.9 42.9 -2.8ZM55.8 0H54.7V-3.9Q54.7 -5 54.3 -5.5Q54 -6 53.2 -6Q52.5 -6 52 -5.4Q51.5 -4.8 51.5 -3.9V0H50.4V-4Q50.4 -5 50 -5.5Q49.6 -6 48.9 -6Q48.2 -6 47.7 -5.4Q47.2 -4.8 47.2 -3.9V0H46.1V-6.8H47.2V-5.7H47.3Q47.6 -6.3 48.2 -6.7Q48.7 -7 49.4 -7Q50.1 -7 50.6 -6.6Q51.1 -6.2 51.3 -5.6Q51.7 -6.3 52.2 -6.6Q52.8 -7 53.6 -7Q54.7 -7 55.2 -6.3Q55.8 -5.6 55.8 -4.2ZM62.7 0H61.6V-1H61.5Q61.2 -0.4 60.7 -0.1Q60.1 0.2 59.5 0.2Q58.5 0.2 57.9 -0.4Q57.3 -1 57.3 -1.9Q57.3 -2.7 57.9 -3.3Q58.5 -3.9 59.6 -4L61.6 -4.3V-4.5Q61.6 -5.3 61.2 -5.7Q60.8 -6 60.1 -6Q59.6 -6 59.1 -5.8Q58.6 -5.6 58.2 -5.2L57.5 -5.8Q58.1 -6.4 58.7 -6.7Q59.4 -7 60.2 -7Q61.4 -7 62.1 -6.3Q62.7 -5.7 62.7 -4.4ZM61.6 -2.8V-3.4L59.9 -3.2Q59.2 -3.1 58.8 -2.8Q58.4 -2.5 58.4 -2Q58.4 -1.4 58.8 -1.1Q59.1 -0.8 59.7 -0.8Q60.5 -0.8 61 -1.3Q61.6 -1.9 61.6 -2.8ZM64.1 -0.6 64.7 -1.4Q65.1 -1.1 65.6 -0.9Q66 -0.8 66.5 -0.8Q67.2 -0.8 67.5 -1Q67.9 -1.3 67.9 -1.8Q67.9 -2.2 67.6 -2.5Q67.2 -2.8 66.6 -2.9Q65.3 -3.3 64.8 -3.8Q64.3 -4.3 64.3 -5Q64.3 -5.8 65 -6.4Q65.6 -7 66.7 -7Q67.3 -7 67.8 -6.8Q68.3 -6.6 68.8 -6.3L68.2 -5.5Q67.8 -5.8 67.5 -5.9Q67.1 -6 66.7 -6Q66.1 -6 65.7 -5.8Q65.4 -5.5 65.4 -5.1Q65.4 -4.6 65.7 -4.4Q66.1 -4.2 66.9 -4Q67.9 -3.7 68.4 -3.2Q68.9 -2.7 68.9 -1.9Q68.9 -0.9 68.3 -0.4Q67.6 0.2 66.5 0.2Q65.8 0.2 65.2 -0Q64.6 -0.2 64.1 -0.6ZM70.6 0V-6.8H71.7V0Z",72.8],rozet:null,w:145,simge:{d:"M4 4h16v16H4zM12 4v16M4 12h16M6.3 8a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0zM14.3 16a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0 -3.4 0z",dolu:0},genis:[318,907.8],adres:null,dar:[92.5,1523]},{id:"bar",tur:"kart",ad:"Yalancılar Barı",altyazi:"Blöf ve düello",detay:"Blöf masası, bilardo, dart ve piyano.",ust:"d",kume:"bar",renk:["#be93ff","#db7cff"],yazi:["M10.3 -12.3 6.3 -4.4V0H4V-4.3L0.1 -12.3H2.7L5 -7.4Q5 -7.3 5.1 -7.1Q5.1 -6.9 5.2 -6.5H5.3Q5.3 -6.8 5.4 -7Q5.5 -7.2 5.6 -7.3L7.9 -12.3ZM18.5 0H16.3V-1.2H16.3Q15.8 -0.5 15.2 -0.1Q14.5 0.2 13.7 0.2Q12.5 0.2 11.7 -0.5Q10.9 -1.2 10.9 -2.4Q10.9 -3.6 11.7 -4.3Q12.5 -5.1 14.1 -5.3L16.3 -5.6V-5.8Q16.3 -6.6 15.9 -7Q15.5 -7.3 14.7 -7.3Q14.1 -7.3 13.5 -7.1Q12.9 -6.8 12.4 -6.3L11.3 -7.5Q11.9 -8.2 12.9 -8.6Q13.8 -9 14.9 -9Q16.7 -9 17.6 -8.1Q18.5 -7.2 18.5 -5.4ZM16.3 -3.6V-4.1L14.5 -3.9Q13.8 -3.8 13.4 -3.5Q13.1 -3.2 13.1 -2.6Q13.1 -2.1 13.4 -1.8Q13.8 -1.4 14.4 -1.4Q15.2 -1.4 15.8 -2Q16.3 -2.6 16.3 -3.6ZM20.8 0V-13H23V0ZM32.3 0H30.2V-1.2H30.1Q29.7 -0.5 29 -0.1Q28.4 0.2 27.5 0.2Q26.4 0.2 25.6 -0.5Q24.8 -1.2 24.8 -2.4Q24.8 -3.6 25.6 -4.3Q26.3 -5.1 27.9 -5.3L30.2 -5.6V-5.8Q30.2 -6.6 29.7 -7Q29.3 -7.3 28.6 -7.3Q28 -7.3 27.4 -7.1Q26.8 -6.8 26.2 -6.3L25.1 -7.5Q25.8 -8.2 26.7 -8.6Q27.6 -9 28.8 -9Q30.6 -9 31.5 -8.1Q32.3 -7.2 32.3 -5.4ZM30.2 -3.6V-4.1L28.3 -3.9Q27.6 -3.8 27.3 -3.5Q26.9 -3.2 26.9 -2.6Q26.9 -2.1 27.3 -1.8Q27.6 -1.4 28.2 -1.4Q29.1 -1.4 29.6 -2Q30.2 -2.6 30.2 -3.6ZM42.7 0H40.4V-5Q40.4 -6.1 40 -6.6Q39.6 -7.2 38.8 -7.2Q37.9 -7.2 37.4 -6.6Q36.9 -5.9 36.9 -5V0H34.6V-8.8H36.9V-7.4H36.9Q37.4 -8.2 38.1 -8.6Q38.8 -9 39.7 -9Q41.2 -9 41.9 -8Q42.7 -7.1 42.7 -5.4ZM52 -1Q51.3 -0.4 50.6 -0.1Q49.8 0.2 48.9 0.2Q46.8 0.2 45.6 -1Q44.3 -2.2 44.3 -4.2Q44.3 -6.4 45.6 -7.7Q46.9 -9 49 -9Q50 -9 50.7 -8.7Q51.4 -8.4 52 -7.8L50.8 -6.5Q50.4 -6.8 49.9 -7Q49.5 -7.2 49 -7.2Q47.9 -7.2 47.3 -6.4Q46.7 -5.7 46.7 -4.3Q46.7 -3 47.3 -2.3Q48 -1.6 49 -1.6Q49.4 -1.6 49.9 -1.8Q50.3 -1.9 50.7 -2.3ZM53.6 0V-8.8H55.9V0ZM58.2 0V-13H60.5V0ZM69.8 0H67.7V-1.2H67.6Q67.2 -0.5 66.5 -0.1Q65.9 0.2 65 0.2Q63.8 0.2 63.1 -0.5Q62.3 -1.2 62.3 -2.4Q62.3 -3.6 63 -4.3Q63.8 -5.1 65.4 -5.3L67.7 -5.6V-5.8Q67.7 -6.6 67.2 -7Q66.8 -7.3 66.1 -7.3Q65.4 -7.3 64.9 -7.1Q64.3 -6.8 63.7 -6.3L62.6 -7.5Q63.3 -8.2 64.2 -8.6Q65.1 -9 66.3 -9Q68 -9 68.9 -8.1Q69.8 -7.2 69.8 -5.4ZM67.7 -3.6V-4.1L65.8 -3.9Q65.1 -3.8 64.7 -3.5Q64.4 -3.2 64.4 -2.6Q64.4 -2.1 64.8 -1.8Q65.1 -1.4 65.7 -1.4Q66.6 -1.4 67.1 -2Q67.7 -2.6 67.7 -3.6ZM77.3 -6.8Q77.1 -6.9 76.9 -6.9Q76.7 -6.9 76.4 -6.9Q75.5 -6.9 74.9 -6.2Q74.4 -5.5 74.4 -4.3V0H72.1V-8.8H74.4V-7.1H74.4Q74.7 -8 75.3 -8.5Q75.9 -8.9 76.7 -8.9Q77 -8.9 77.2 -8.9Q77.4 -8.8 77.6 -8.8ZM83.7 0V-12.3H87.8Q89.7 -12.3 90.8 -11.5Q91.8 -10.7 91.8 -9.3Q91.8 -8.3 91.3 -7.6Q90.7 -6.8 89.8 -6.5V-6.5Q90.9 -6.3 91.6 -5.5Q92.3 -4.8 92.3 -3.6Q92.3 -2 91.1 -1Q90 0 88 0ZM86 -10.4V-7.2H87.3Q88.3 -7.2 88.8 -7.6Q89.4 -8.1 89.4 -8.9Q89.4 -9.7 88.9 -10.1Q88.4 -10.4 87.4 -10.4ZM86 -5.4V-1.8H87.6Q88.7 -1.8 89.3 -2.3Q89.9 -2.8 89.9 -3.6Q89.9 -4.5 89.3 -4.9Q88.7 -5.4 87.5 -5.4ZM101.1 0H98.9V-1.2H98.9Q98.5 -0.5 97.8 -0.1Q97.1 0.2 96.3 0.2Q95.1 0.2 94.3 -0.5Q93.5 -1.2 93.5 -2.4Q93.5 -3.6 94.3 -4.3Q95.1 -5.1 96.7 -5.3L98.9 -5.6V-5.8Q98.9 -6.6 98.5 -7Q98.1 -7.3 97.3 -7.3Q96.7 -7.3 96.1 -7.1Q95.5 -6.8 95 -6.3L93.9 -7.5Q94.6 -8.2 95.5 -8.6Q96.4 -9 97.5 -9Q99.3 -9 100.2 -8.1Q101.1 -7.2 101.1 -5.4ZM98.9 -3.6V-4.1L97.1 -3.9Q96.4 -3.8 96 -3.5Q95.7 -3.2 95.7 -2.6Q95.7 -2.1 96 -1.8Q96.4 -1.4 97 -1.4Q97.9 -1.4 98.4 -2Q98.9 -2.6 98.9 -3.6ZM108.5 -6.8Q108.3 -6.9 108.1 -6.9Q107.9 -6.9 107.7 -6.9Q106.7 -6.9 106.2 -6.2Q105.6 -5.5 105.6 -4.3V0H103.4V-8.8H105.6V-7.1H105.7Q106 -8 106.6 -8.5Q107.2 -8.9 108 -8.9Q108.2 -8.9 108.5 -8.9Q108.7 -8.8 108.9 -8.8ZM110.2 0V-8.8H112.4V0Z",113.6],alt:["M1.2 0V-9.5H4Q5.2 -9.5 6 -8.9Q6.7 -8.3 6.7 -7.3Q6.7 -6.5 6.3 -5.9Q5.8 -5.3 5.1 -5.1V-5.1Q6 -4.9 6.6 -4.3Q7.2 -3.7 7.2 -2.7Q7.2 -1.5 6.3 -0.8Q5.4 0 4 0ZM2.4 -8.5V-5.4H3.5Q4.4 -5.4 5 -5.9Q5.5 -6.3 5.5 -7.1Q5.5 -7.8 5 -8.1Q4.6 -8.5 3.7 -8.5ZM2.4 -4.4V-1H3.9Q4.9 -1 5.4 -1.5Q5.9 -2 5.9 -2.8Q5.9 -3.6 5.4 -4Q4.8 -4.4 3.7 -4.4ZM8.9 0V-10.1H10V0ZM15.1 0.2Q13.6 0.2 12.6 -0.8Q11.7 -1.7 11.7 -3.3Q11.7 -5 12.7 -6Q13.6 -7 15.2 -7Q16.8 -7 17.6 -6Q18.5 -5.1 18.5 -3.4Q18.5 -1.8 17.6 -0.8Q16.6 0.2 15.1 0.2ZM15.2 -0.8Q16.2 -0.8 16.8 -1.5Q17.3 -2.2 17.3 -3.4Q17.3 -4.6 16.8 -5.3Q16.2 -6 15.2 -6Q14.1 -6 13.5 -5.3Q12.9 -4.6 12.9 -3.4Q12.9 -2.2 13.5 -1.5Q14.1 -0.8 15.2 -0.8ZM16.4 -8.1Q16.1 -8.1 15.9 -8.3Q15.7 -8.5 15.7 -8.7Q15.7 -9 15.9 -9.2Q16.1 -9.4 16.3 -9.4Q16.6 -9.4 16.8 -9.2Q17 -9 17 -8.7Q17 -8.5 16.8 -8.3Q16.6 -8.1 16.4 -8.1ZM13.8 -8.1Q13.5 -8.1 13.3 -8.3Q13.1 -8.5 13.1 -8.7Q13.1 -9 13.3 -9.2Q13.5 -9.4 13.8 -9.4Q14 -9.4 14.2 -9.2Q14.4 -9 14.4 -8.7Q14.4 -8.5 14.3 -8.3Q14.1 -8.1 13.8 -8.1ZM23.5 -9.1Q23.3 -9.2 23.1 -9.2Q23 -9.3 22.8 -9.3Q22.3 -9.3 22 -9Q21.7 -8.7 21.7 -8.1V-6.8H23.3V-5.8H21.7V0H20.6V-5.8H19.4V-6.8H20.6V-8.1Q20.6 -9.1 21.2 -9.7Q21.8 -10.2 22.8 -10.2Q23.1 -10.2 23.3 -10.2Q23.6 -10.1 23.8 -10ZM33.5 -6.8 30.8 0H29.7L27.1 -6.8H28.4L30.1 -1.9Q30.2 -1.6 30.2 -1.4Q30.3 -1.2 30.3 -1H30.4Q30.4 -1.2 30.4 -1.5Q30.5 -1.7 30.6 -1.9L32.3 -6.8ZM40.2 -3.1H35.4Q35.4 -2 36 -1.4Q36.6 -0.8 37.6 -0.8Q38.1 -0.8 38.5 -1Q39 -1.1 39.4 -1.4L40 -0.7Q39.4 -0.3 38.8 -0.1Q38.2 0.2 37.5 0.2Q36 0.2 35.1 -0.8Q34.2 -1.7 34.2 -3.3Q34.2 -4.9 35.1 -6Q36 -7 37.4 -7Q38.7 -7 39.5 -6.1Q40.2 -5.2 40.2 -3.7ZM39.1 -4.1Q39 -5 38.6 -5.5Q38.2 -6 37.4 -6Q36.6 -6 36.1 -5.5Q35.5 -4.9 35.4 -4.1ZM50.2 -1.1Q49.8 -0.5 49.2 -0.2Q48.6 0.2 47.8 0.2Q46.5 0.2 45.8 -0.8Q45 -1.7 45 -3.2Q45 -4.9 45.9 -5.9Q46.7 -7 48.1 -7Q48.8 -7 49.3 -6.7Q49.8 -6.4 50.2 -5.9H50.2V-10.1H51.3V0H50.2V-1.1ZM46.2 -3.3Q46.2 -2.1 46.7 -1.5Q47.2 -0.8 48.2 -0.8Q49.1 -0.8 49.6 -1.4Q50.2 -2.1 50.2 -3.1V-4.1Q50.2 -4.9 49.7 -5.4Q49.1 -6 48.3 -6Q47.3 -6 46.7 -5.3Q46.2 -4.6 46.2 -3.3ZM59 0H57.9V-1.1H57.9Q57.5 -0.5 57 -0.1Q56.5 0.2 55.8 0.2Q54.6 0.2 54 -0.6Q53.3 -1.3 53.3 -2.7V-6.8H54.5V-2.9Q54.5 -1.8 54.9 -1.3Q55.3 -0.8 56.1 -0.8Q56.9 -0.8 57.4 -1.4Q57.9 -2 57.9 -2.9V-6.8H59ZM57.5 -8.1Q57.2 -8.1 57 -8.3Q56.8 -8.5 56.8 -8.7Q56.8 -9 57 -9.2Q57.2 -9.4 57.5 -9.4Q57.8 -9.4 58 -9.2Q58.2 -9 58.2 -8.7Q58.2 -8.5 58 -8.3Q57.8 -8.1 57.5 -8.1ZM54.9 -8.1Q54.6 -8.1 54.4 -8.3Q54.2 -8.5 54.2 -8.7Q54.2 -9 54.4 -9.2Q54.6 -9.4 54.9 -9.4Q55.2 -9.4 55.4 -9.2Q55.6 -9 55.6 -8.7Q55.6 -8.5 55.4 -8.3Q55.2 -8.1 54.9 -8.1ZM66.7 -3.1H61.9Q61.9 -2 62.5 -1.4Q63.1 -0.8 64.1 -0.8Q64.6 -0.8 65 -1Q65.5 -1.1 65.9 -1.4L66.5 -0.7Q65.9 -0.3 65.3 -0.1Q64.7 0.2 64 0.2Q62.5 0.2 61.6 -0.8Q60.7 -1.7 60.7 -3.3Q60.7 -4.9 61.6 -6Q62.5 -7 63.9 -7Q65.2 -7 66 -6.1Q66.7 -5.2 66.7 -3.7ZM65.5 -4.1Q65.5 -5 65.1 -5.5Q64.6 -6 63.9 -6Q63.1 -6 62.6 -5.5Q62 -4.9 61.9 -4.1ZM68.3 0V-10.1H69.4V0ZM71.6 0V-10.1H72.7V0ZM77.8 0.2Q76.3 0.2 75.4 -0.8Q74.5 -1.7 74.5 -3.3Q74.5 -5 75.4 -6Q76.3 -7 77.9 -7Q79.5 -7 80.3 -6Q81.2 -5.1 81.2 -3.4Q81.2 -1.8 80.3 -0.8Q79.3 0.2 77.8 0.2ZM77.9 -0.8Q78.9 -0.8 79.5 -1.5Q80 -2.2 80 -3.4Q80 -4.6 79.5 -5.3Q78.9 -6 77.9 -6Q76.8 -6 76.2 -5.3Q75.6 -4.6 75.6 -3.4Q75.6 -2.2 76.2 -1.5Q76.8 -0.8 77.9 -0.8Z",81.8],rozet:["M0.7 -0.7 1.2 -1.5Q1.7 -1.1 2.2 -0.9Q2.7 -0.8 3.3 -0.8Q4.2 -0.8 4.7 -1.2Q5.2 -1.7 5.2 -2.5Q5.2 -3.4 4.6 -3.8Q4 -4.2 2.7 -4.2H2V-5.2H2.7Q3.8 -5.2 4.4 -5.6Q4.9 -6 4.9 -6.9Q4.9 -7.6 4.5 -8Q4 -8.3 3.4 -8.3Q2.9 -8.3 2.4 -8.2Q2 -8 1.5 -7.6L0.9 -8.3Q1.5 -8.8 2.1 -9Q2.7 -9.3 3.5 -9.3Q4.6 -9.3 5.3 -8.7Q6 -8 6 -7Q6 -6.2 5.6 -5.6Q5.1 -5 4.3 -4.8V-4.7Q5.2 -4.6 5.8 -4.1Q6.3 -3.5 6.3 -2.5Q6.3 -1.3 5.5 -0.6Q4.7 0.2 3.3 0.2Q2.6 0.2 1.9 -0.1Q1.3 -0.3 0.7 -0.7ZM14.3 0.2Q12.8 0.2 12 -0.8Q11.1 -1.7 11.1 -3.2Q11.1 -4.8 12 -5.7Q12.9 -6.6 14.4 -6.7Q15.9 -6.7 16.7 -5.8Q17.6 -4.8 17.6 -3.3Q17.6 -1.7 16.7 -0.8Q15.8 0.2 14.3 0.2ZM14.4 -0.8Q15.4 -0.8 15.9 -1.4Q16.4 -2.1 16.4 -3.2Q16.4 -4.4 15.9 -5.1Q15.4 -5.7 14.4 -5.7Q13.4 -5.7 12.8 -5.1Q12.2 -4.4 12.2 -3.2Q12.2 -2.1 12.8 -1.4Q13.4 -0.8 14.4 -0.8ZM24.4 -6.5 21.4 1.3Q21 2.2 20.5 2.6Q19.9 3.1 19.2 3.1Q19 3.1 18.8 3Q18.6 3 18.4 2.9L18.7 2Q18.8 2.1 18.9 2.1Q19 2.1 19.1 2.1Q19.5 2.1 19.8 1.9Q20.1 1.7 20.2 1.3L20.8 -0L18.3 -6.5H19.5L21.2 -1.6Q21.2 -1.5 21.2 -1.4Q21.3 -1.3 21.3 -1.1H21.4Q21.4 -1.2 21.4 -1.3Q21.5 -1.4 21.5 -1.6L23.3 -6.5ZM30.8 0H29.8V-1H29.7Q29.4 -0.4 28.9 -0.1Q28.4 0.2 27.7 0.2Q26.6 0.2 26 -0.5Q25.4 -1.2 25.4 -2.6V-6.5H26.5V-2.8Q26.5 -1.8 26.9 -1.3Q27.2 -0.8 28 -0.8Q28.8 -0.8 29.3 -1.3Q29.8 -1.9 29.8 -2.8V-6.5H30.8ZM38.3 0H37.3V-3.7Q37.3 -4.7 36.9 -5.2Q36.5 -5.7 35.8 -5.7Q35 -5.7 34.5 -5.2Q34 -4.6 34 -3.7V0H32.9V-6.5H34V-5.4H34Q34.4 -6 34.9 -6.4Q35.4 -6.7 36.1 -6.7Q37.2 -6.7 37.8 -6Q38.3 -5.3 38.3 -4Z",39.2],w:255,simge:{d:"M4.500 4h15L12 12.500zM12 12.500V20M8 20h8M7 7h10",dolu:0},genis:[312,569.6],adres:null,dar:[260,1599],onceki:"masa"},{id:"bar0",tur:"kart",ad:"Yalancı masası",altyazi:"Blöf oyunu",detay:"Masanın kartını oynadığını söylersin, ister doğru ister yalan. Yakalanan pamuk topunun fitilini çeker, altı fitilden biri dolu.",ust:"bar",kume:"bar",renk:["#ac93ff","#df7cff"],yazi:["M10.3 -12.3 6.3 -4.4V0H4V-4.3L0.1 -12.3H2.7L5 -7.4Q5 -7.3 5.1 -7.1Q5.1 -6.9 5.2 -6.5H5.3Q5.3 -6.8 5.4 -7Q5.5 -7.2 5.6 -7.3L7.9 -12.3ZM18.5 0H16.3V-1.2H16.3Q15.8 -0.5 15.2 -0.1Q14.5 0.2 13.7 0.2Q12.5 0.2 11.7 -0.5Q10.9 -1.2 10.9 -2.4Q10.9 -3.6 11.7 -4.3Q12.5 -5.1 14.1 -5.3L16.3 -5.6V-5.8Q16.3 -6.6 15.9 -7Q15.5 -7.3 14.7 -7.3Q14.1 -7.3 13.5 -7.1Q12.9 -6.8 12.4 -6.3L11.3 -7.5Q11.9 -8.2 12.9 -8.6Q13.8 -9 14.9 -9Q16.7 -9 17.6 -8.1Q18.5 -7.2 18.5 -5.4ZM16.3 -3.6V-4.1L14.5 -3.9Q13.8 -3.8 13.4 -3.5Q13.1 -3.2 13.1 -2.6Q13.1 -2.1 13.4 -1.8Q13.8 -1.4 14.4 -1.4Q15.2 -1.4 15.8 -2Q16.3 -2.6 16.3 -3.6ZM20.8 0V-13H23V0ZM32.3 0H30.2V-1.2H30.1Q29.7 -0.5 29 -0.1Q28.4 0.2 27.5 0.2Q26.4 0.2 25.6 -0.5Q24.8 -1.2 24.8 -2.4Q24.8 -3.6 25.6 -4.3Q26.3 -5.1 27.9 -5.3L30.2 -5.6V-5.8Q30.2 -6.6 29.7 -7Q29.3 -7.3 28.6 -7.3Q28 -7.3 27.4 -7.1Q26.8 -6.8 26.2 -6.3L25.1 -7.5Q25.8 -8.2 26.7 -8.6Q27.6 -9 28.8 -9Q30.6 -9 31.5 -8.1Q32.3 -7.2 32.3 -5.4ZM30.2 -3.6V-4.1L28.3 -3.9Q27.6 -3.8 27.3 -3.5Q26.9 -3.2 26.9 -2.6Q26.9 -2.1 27.3 -1.8Q27.6 -1.4 28.2 -1.4Q29.1 -1.4 29.6 -2Q30.2 -2.6 30.2 -3.6ZM42.7 0H40.4V-5Q40.4 -6.1 40 -6.6Q39.6 -7.2 38.8 -7.2Q37.9 -7.2 37.4 -6.6Q36.9 -5.9 36.9 -5V0H34.6V-8.8H36.9V-7.4H36.9Q37.4 -8.2 38.1 -8.6Q38.8 -9 39.7 -9Q41.2 -9 41.9 -8Q42.7 -7.1 42.7 -5.4ZM52 -1Q51.3 -0.4 50.6 -0.1Q49.8 0.2 48.9 0.2Q46.8 0.2 45.6 -1Q44.3 -2.2 44.3 -4.2Q44.3 -6.4 45.6 -7.7Q46.9 -9 49 -9Q50 -9 50.7 -8.7Q51.4 -8.4 52 -7.8L50.8 -6.5Q50.4 -6.8 49.9 -7Q49.5 -7.2 49 -7.2Q47.9 -7.2 47.3 -6.4Q46.7 -5.7 46.7 -4.3Q46.7 -3 47.3 -2.3Q48 -1.6 49 -1.6Q49.4 -1.6 49.9 -1.8Q50.3 -1.9 50.7 -2.3ZM53.6 0V-8.8H55.9V0ZM76.2 0H73.9V-5Q73.9 -6.1 73.6 -6.6Q73.2 -7.2 72.4 -7.2Q71.6 -7.2 71.1 -6.5Q70.6 -5.9 70.6 -4.9V0H68.4V-5.1Q68.4 -6.1 68 -6.7Q67.6 -7.2 66.8 -7.2Q66 -7.2 65.5 -6.6Q65.1 -5.9 65.1 -4.9V0H62.8V-8.8H65.1V-7.5H65.1Q65.5 -8.2 66.3 -8.6Q67 -9 67.9 -9Q68.8 -9 69.4 -8.5Q70.1 -8.1 70.4 -7.4Q70.9 -8.2 71.6 -8.6Q72.4 -9 73.3 -9Q74.7 -9 75.5 -8.1Q76.2 -7.2 76.2 -5.4ZM85.4 0H83.2V-1.2H83.2Q82.7 -0.5 82.1 -0.1Q81.4 0.2 80.6 0.2Q79.4 0.2 78.6 -0.5Q77.8 -1.2 77.8 -2.4Q77.8 -3.6 78.6 -4.3Q79.4 -5.1 80.9 -5.3L83.2 -5.6V-5.8Q83.2 -6.6 82.8 -7Q82.3 -7.3 81.6 -7.3Q81 -7.3 80.4 -7.1Q79.8 -6.8 79.3 -6.3L78.1 -7.5Q78.8 -8.2 79.7 -8.6Q80.6 -9 81.8 -9Q83.6 -9 84.5 -8.1Q85.4 -7.2 85.4 -5.4ZM83.2 -3.6V-4.1L81.4 -3.9Q80.6 -3.8 80.3 -3.5Q79.9 -3.2 79.9 -2.6Q79.9 -2.1 80.3 -1.8Q80.7 -1.4 81.2 -1.4Q82.1 -1.4 82.7 -2Q83.2 -2.6 83.2 -3.6ZM86.9 -0.9 87.9 -2.4Q88.5 -1.9 89 -1.7Q89.6 -1.5 90.3 -1.5Q90.9 -1.5 91.3 -1.7Q91.7 -2 91.7 -2.4Q91.7 -2.8 91.4 -3.1Q91 -3.3 90.3 -3.5Q88.6 -3.8 87.9 -4.4Q87.2 -5.1 87.2 -6.2Q87.2 -7.4 88.2 -8.2Q89.1 -9 90.6 -9Q91.4 -9 92.2 -8.7Q92.9 -8.5 93.5 -8L92.5 -6.6Q92 -7 91.5 -7.1Q91.1 -7.3 90.5 -7.3Q89.9 -7.3 89.6 -7.1Q89.2 -6.8 89.2 -6.4Q89.2 -6 89.6 -5.8Q89.9 -5.6 90.8 -5.4Q92.3 -5.1 93 -4.4Q93.7 -3.8 93.7 -2.7Q93.7 -1.3 92.7 -0.6Q91.8 0.2 90.2 0.2Q89.2 0.2 88.4 -0.1Q87.6 -0.4 86.9 -0.9ZM102.3 0H100.2V-1.2H100.1Q99.7 -0.5 99 -0.1Q98.4 0.2 97.5 0.2Q96.4 0.2 95.6 -0.5Q94.8 -1.2 94.8 -2.4Q94.8 -3.6 95.6 -4.3Q96.3 -5.1 97.9 -5.3L100.2 -5.6V-5.8Q100.2 -6.6 99.7 -7Q99.3 -7.3 98.6 -7.3Q97.9 -7.3 97.4 -7.1Q96.8 -6.8 96.2 -6.3L95.1 -7.5Q95.8 -8.2 96.7 -8.6Q97.6 -9 98.8 -9Q100.6 -9 101.4 -8.1Q102.3 -7.2 102.3 -5.4ZM100.2 -3.6V-4.1L98.3 -3.9Q97.6 -3.8 97.3 -3.5Q96.9 -3.2 96.9 -2.6Q96.9 -2.1 97.3 -1.8Q97.6 -1.4 98.2 -1.4Q99.1 -1.4 99.6 -2Q100.2 -2.6 100.2 -3.6ZM103.8 -0.9 104.9 -2.4Q105.4 -1.9 106 -1.7Q106.6 -1.5 107.2 -1.5Q107.9 -1.5 108.3 -1.7Q108.6 -2 108.6 -2.4Q108.6 -2.8 108.3 -3.1Q108 -3.3 107.2 -3.5Q105.6 -3.8 104.9 -4.4Q104.2 -5.1 104.2 -6.2Q104.2 -7.4 105.1 -8.2Q106.1 -9 107.6 -9Q108.4 -9 109.1 -8.7Q109.9 -8.5 110.5 -8L109.4 -6.6Q108.9 -7 108.5 -7.1Q108 -7.3 107.5 -7.3Q106.9 -7.3 106.6 -7.1Q106.2 -6.8 106.2 -6.4Q106.2 -6 106.6 -5.8Q106.9 -5.6 107.8 -5.4Q109.3 -5.1 110 -4.4Q110.7 -3.8 110.7 -2.7Q110.7 -1.3 109.7 -0.6Q108.7 0.2 107.2 0.2Q106.2 0.2 105.4 -0.1Q104.5 -0.4 103.8 -0.9ZM112.4 0V-8.8H114.6V0Z",115.8],alt:["M1.2 0V-9.5H4Q5.2 -9.5 6 -8.9Q6.7 -8.3 6.7 -7.3Q6.7 -6.5 6.3 -5.9Q5.8 -5.3 5.1 -5.1V-5.1Q6 -4.9 6.6 -4.3Q7.2 -3.7 7.2 -2.7Q7.2 -1.5 6.3 -0.8Q5.4 0 4 0ZM2.4 -8.5V-5.4H3.5Q4.4 -5.4 5 -5.9Q5.5 -6.3 5.5 -7.1Q5.5 -7.8 5 -8.1Q4.6 -8.5 3.7 -8.5ZM2.4 -4.4V-1H3.9Q4.9 -1 5.4 -1.5Q5.9 -2 5.9 -2.8Q5.9 -3.6 5.4 -4Q4.8 -4.4 3.7 -4.4ZM8.9 0V-10.1H10V0ZM15.1 0.2Q13.6 0.2 12.6 -0.8Q11.7 -1.7 11.7 -3.3Q11.7 -5 12.7 -6Q13.6 -7 15.2 -7Q16.8 -7 17.6 -6Q18.5 -5.1 18.5 -3.4Q18.5 -1.8 17.6 -0.8Q16.6 0.2 15.1 0.2ZM15.2 -0.8Q16.2 -0.8 16.8 -1.5Q17.3 -2.2 17.3 -3.4Q17.3 -4.6 16.8 -5.3Q16.2 -6 15.2 -6Q14.1 -6 13.5 -5.3Q12.9 -4.6 12.9 -3.4Q12.9 -2.2 13.5 -1.5Q14.1 -0.8 15.2 -0.8ZM16.4 -8.1Q16.1 -8.1 15.9 -8.3Q15.7 -8.5 15.7 -8.7Q15.7 -9 15.9 -9.2Q16.1 -9.4 16.3 -9.4Q16.6 -9.4 16.8 -9.2Q17 -9 17 -8.7Q17 -8.5 16.8 -8.3Q16.6 -8.1 16.4 -8.1ZM13.8 -8.1Q13.5 -8.1 13.3 -8.3Q13.1 -8.5 13.1 -8.7Q13.1 -9 13.3 -9.2Q13.5 -9.4 13.8 -9.4Q14 -9.4 14.2 -9.2Q14.4 -9 14.4 -8.7Q14.4 -8.5 14.3 -8.3Q14.1 -8.1 13.8 -8.1ZM23.5 -9.1Q23.3 -9.2 23.1 -9.2Q23 -9.3 22.8 -9.3Q22.3 -9.3 22 -9Q21.7 -8.7 21.7 -8.1V-6.8H23.3V-5.8H21.7V0H20.6V-5.8H19.4V-6.8H20.6V-8.1Q20.6 -9.1 21.2 -9.7Q21.8 -10.2 22.8 -10.2Q23.1 -10.2 23.3 -10.2Q23.6 -10.1 23.8 -10ZM31 0.2Q29.5 0.2 28.6 -0.8Q27.7 -1.7 27.7 -3.3Q27.7 -5 28.6 -6Q29.6 -7 31.2 -7Q32.7 -7 33.5 -6Q34.4 -5.1 34.4 -3.4Q34.4 -1.8 33.5 -0.8Q32.6 0.2 31 0.2ZM31.1 -0.8Q32.1 -0.8 32.7 -1.5Q33.3 -2.2 33.3 -3.4Q33.3 -4.6 32.7 -5.3Q32.1 -6 31.1 -6Q30.1 -6 29.4 -5.3Q28.8 -4.6 28.8 -3.4Q28.8 -2.2 29.4 -1.5Q30.1 -0.8 31.1 -0.8ZM41.6 -6.8 38.4 1.3Q38 2.3 37.5 2.7Q36.9 3.2 36.1 3.2Q35.9 3.2 35.7 3.2Q35.5 3.1 35.3 3.1L35.6 2.1Q35.7 2.2 35.8 2.2Q36 2.2 36.1 2.2Q36.5 2.2 36.8 2Q37.1 1.8 37.2 1.4L37.8 -0L35.2 -6.8H36.4L38.2 -1.7Q38.2 -1.6 38.3 -1.5Q38.3 -1.3 38.4 -1.1H38.4Q38.4 -1.2 38.5 -1.3Q38.5 -1.5 38.5 -1.6L40.4 -6.8ZM48.3 0H47.2V-1.1H47.1Q46.8 -0.5 46.3 -0.1Q45.7 0.2 45 0.2Q43.8 0.2 43.2 -0.6Q42.6 -1.3 42.6 -2.7V-6.8H43.7V-2.9Q43.7 -1.8 44.2 -1.3Q44.6 -0.8 45.4 -0.8Q46.2 -0.8 46.7 -1.4Q47.2 -2 47.2 -2.9V-6.8H48.3ZM56.2 0H55V-3.9Q55 -5 54.6 -5.5Q54.2 -6 53.5 -6Q52.7 -6 52.1 -5.4Q51.6 -4.8 51.6 -3.9V0H50.5V-6.8H51.6V-5.7H51.6Q52 -6.3 52.6 -6.6Q53.1 -7 53.9 -7Q55 -7 55.6 -6.2Q56.2 -5.5 56.2 -4.2ZM63.7 0H62.6V-1.1H62.6Q62.2 -0.5 61.7 -0.1Q61.2 0.2 60.5 0.2Q59.2 0.2 58.6 -0.6Q58 -1.3 58 -2.7V-6.8H59.2V-2.9Q59.2 -1.8 59.6 -1.3Q60 -0.8 60.8 -0.8Q61.6 -0.8 62.1 -1.4Q62.6 -2 62.6 -2.9V-6.8H63.7Z",64.8],rozet:null,w:188,simge:{d:"M4 5.500c5 1.500 11 1.500 16 0c.500 7-2 13.500-8 15c-6-1.500-8.500-8-8-15zM7.500 10.500c1-.800 2.200-.800 3.200 0M13.300 10.500c1-.800 2.200-.800 3.200 0M9 15.500c2 1.300 4 1.300 6 0",dolu:0},genis:[128,498.4],adres:null,dar:[106,1669]},{id:"bar1",tur:"kart",ad:"Bilardo",altyazi:"Sekiz top",detay:"Sekiz top: kendi grubunu bitirir, sonra siyahı sokarsın. Fareyle nişan alıp basılı tutarak gücü ayarlarsın.",ust:"bar",kume:"bar",renk:["#b893ff","#e97cff"],yazi:["M1.4 0V-12.3H5.6Q7.5 -12.3 8.6 -11.5Q9.6 -10.7 9.6 -9.3Q9.6 -8.3 9 -7.6Q8.5 -6.8 7.5 -6.5V-6.5Q8.7 -6.3 9.4 -5.5Q10.1 -4.8 10.1 -3.6Q10.1 -2 8.9 -1Q7.7 0 5.8 0ZM3.8 -10.4V-7.2H5.1Q6 -7.2 6.6 -7.6Q7.2 -8.1 7.2 -8.9Q7.2 -9.7 6.6 -10.1Q6.1 -10.4 5.1 -10.4ZM3.8 -5.4V-1.8H5.4Q6.5 -1.8 7.1 -2.3Q7.7 -2.8 7.7 -3.6Q7.7 -4.5 7 -4.9Q6.4 -5.4 5.3 -5.4ZM13.1 -10.2Q12.5 -10.2 12.1 -10.6Q11.7 -11 11.7 -11.5Q11.7 -12.1 12.1 -12.5Q12.5 -12.9 13.1 -12.9Q13.7 -12.9 14.1 -12.5Q14.5 -12.1 14.5 -11.5Q14.5 -11 14.1 -10.6Q13.7 -10.2 13.1 -10.2ZM14.2 0H12V-8.8H14.2ZM16.6 0V-13H18.9V0ZM28.2 0H26V-1.2H26Q25.6 -0.5 24.9 -0.1Q24.2 0.2 23.4 0.2Q22.2 0.2 21.4 -0.5Q20.6 -1.2 20.6 -2.4Q20.6 -3.6 21.4 -4.3Q22.2 -5.1 23.8 -5.3L26.1 -5.6V-5.8Q26.1 -6.6 25.6 -7Q25.2 -7.3 24.5 -7.3Q23.8 -7.3 23.2 -7.1Q22.7 -6.8 22.1 -6.3L21 -7.5Q21.7 -8.2 22.6 -8.6Q23.5 -9 24.6 -9Q26.4 -9 27.3 -8.1Q28.2 -7.2 28.2 -5.4ZM26.1 -3.6V-4.1L24.2 -3.9Q23.5 -3.8 23.1 -3.5Q22.8 -3.2 22.8 -2.6Q22.8 -2.1 23.1 -1.8Q23.5 -1.4 24.1 -1.4Q25 -1.4 25.5 -2Q26.1 -2.6 26.1 -3.6ZM35.6 -6.8Q35.4 -6.9 35.2 -6.9Q35.1 -6.9 34.8 -6.9Q33.8 -6.9 33.3 -6.2Q32.7 -5.5 32.7 -4.3V0H30.5V-8.8H32.7V-7.1H32.8Q33.1 -8 33.7 -8.5Q34.3 -8.9 35.1 -8.9Q35.3 -8.9 35.6 -8.9Q35.8 -8.8 36 -8.8ZM43.2 -1.3Q42.7 -0.5 42 -0.2Q41.3 0.2 40.4 0.2Q38.7 0.2 37.7 -1Q36.7 -2.1 36.7 -4.2Q36.7 -6.4 37.8 -7.7Q38.9 -9 40.8 -9Q41.6 -9 42.2 -8.6Q42.9 -8.3 43.2 -7.7H43.2V-13H45.5V0H43.2V-1.3ZM39 -4.3Q39 -3 39.6 -2.3Q40.1 -1.6 41.1 -1.6Q42.1 -1.6 42.7 -2.3Q43.3 -3 43.3 -4.2V-5Q43.3 -5.9 42.7 -6.6Q42.1 -7.2 41.2 -7.2Q40.2 -7.2 39.6 -6.4Q39 -5.6 39 -4.3ZM51.9 0.2Q49.8 0.2 48.6 -1Q47.4 -2.2 47.4 -4.3Q47.4 -6.5 48.6 -7.7Q49.9 -9 52.1 -9Q54.2 -9 55.4 -7.7Q56.6 -6.5 56.6 -4.5Q56.6 -2.4 55.3 -1.1Q54 0.2 51.9 0.2ZM52 -1.6Q53.1 -1.6 53.7 -2.3Q54.3 -3.1 54.3 -4.4Q54.3 -5.7 53.7 -6.5Q53.1 -7.2 52 -7.2Q50.9 -7.2 50.3 -6.4Q49.7 -5.7 49.7 -4.4Q49.7 -3 50.3 -2.3Q50.9 -1.6 52 -1.6Z",57.2],alt:["M0.5 -0.9 1.1 -1.7Q1.6 -1.3 2.2 -1.1Q2.8 -0.9 3.6 -0.9Q4.4 -0.9 5 -1.3Q5.5 -1.7 5.5 -2.5Q5.5 -3.2 5.1 -3.6Q4.6 -4 3.5 -4.4Q2.2 -4.8 1.5 -5.4Q0.9 -6 0.9 -7.1Q0.9 -8.2 1.7 -9Q2.6 -9.7 3.9 -9.7Q4.6 -9.7 5.2 -9.5Q5.9 -9.3 6.5 -8.9L6 -8.1Q5.5 -8.4 5 -8.5Q4.4 -8.6 3.8 -8.6Q3 -8.6 2.5 -8.3Q2 -7.9 2 -7.2Q2 -6.5 2.5 -6.2Q2.9 -5.8 4 -5.4Q5.4 -5 6.1 -4.3Q6.7 -3.7 6.7 -2.6Q6.7 -1.4 5.8 -0.6Q5 0.2 3.5 0.2Q2.6 0.2 1.9 -0.1Q1.1 -0.3 0.5 -0.9ZM13.9 -3.1H9.1Q9.1 -2 9.7 -1.4Q10.3 -0.8 11.3 -0.8Q11.7 -0.8 12.2 -1Q12.7 -1.1 13.1 -1.4L13.7 -0.7Q13.1 -0.3 12.5 -0.1Q11.9 0.2 11.2 0.2Q9.7 0.2 8.8 -0.8Q7.9 -1.7 7.9 -3.3Q7.9 -4.9 8.8 -6Q9.7 -7 11.1 -7Q12.4 -7 13.1 -6.1Q13.9 -5.2 13.9 -3.7ZM12.7 -4.1Q12.7 -5 12.3 -5.5Q11.8 -6 11 -6Q10.3 -6 9.7 -5.5Q9.2 -4.9 9.1 -4.1ZM21.2 0H19.6L16.7 -3.3H16.6V0H15.5V-10.1H16.6V-3.7H16.7L19.5 -6.8H21L17.8 -3.5ZM22.9 -8.4Q22.5 -8.4 22.3 -8.6Q22.1 -8.8 22.1 -9.2Q22.1 -9.5 22.3 -9.7Q22.5 -10 22.9 -10Q23.2 -10 23.5 -9.7Q23.7 -9.5 23.7 -9.2Q23.7 -8.8 23.5 -8.6Q23.2 -8.4 22.9 -8.4ZM23.4 0H22.3V-6.8H23.4ZM30.3 -6.4 26.3 -1H30.3V0H24.7V-0.4L28.7 -5.8H25.1V-6.8H30.3ZM38.7 -0.1Q38.4 0 38.1 0.1Q37.8 0.1 37.5 0.1Q36.6 0.1 36.2 -0.3Q35.7 -0.8 35.7 -1.7V-5.8H34.5V-6.8H35.7V-8.5L36.8 -8.8V-6.8H38.6V-5.8H36.8V-1.8Q36.8 -1.3 37 -1Q37.2 -0.8 37.7 -0.8Q37.9 -0.8 38 -0.8Q38.2 -0.9 38.4 -1ZM42.9 0.2Q41.4 0.2 40.5 -0.8Q39.6 -1.7 39.6 -3.3Q39.6 -5 40.5 -6Q41.4 -7 43 -7Q44.6 -7 45.4 -6Q46.3 -5.1 46.3 -3.4Q46.3 -1.8 45.4 -0.8Q44.5 0.2 42.9 0.2ZM43 -0.8Q44 -0.8 44.6 -1.5Q45.1 -2.2 45.1 -3.4Q45.1 -4.6 44.6 -5.3Q44 -6 43 -6Q41.9 -6 41.3 -5.3Q40.7 -4.6 40.7 -3.4Q40.7 -2.2 41.3 -1.5Q41.9 -0.8 43 -0.8ZM49.2 -1H49.1V3.1H48V-6.8H49.1V-5.6H49.2Q49.6 -6.3 50.2 -6.6Q50.7 -7 51.5 -7Q52.8 -7 53.6 -6Q54.3 -5.1 54.3 -3.6Q54.3 -1.9 53.5 -0.9Q52.7 0.2 51.2 0.2Q50.6 0.2 50 -0.1Q49.5 -0.4 49.2 -1ZM49.1 -3.7V-2.8Q49.1 -2 49.7 -1.4Q50.2 -0.8 51.1 -0.8Q52 -0.8 52.6 -1.5Q53.2 -2.3 53.2 -3.6Q53.2 -4.7 52.6 -5.4Q52.1 -6 51.2 -6Q50.3 -6 49.7 -5.4Q49.1 -4.7 49.1 -3.7Z",54.9],rozet:null,w:129,simge:{d:"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0zM8 9.8a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM12 8v3.500",dolu:0},genis:[106,582.1],adres:null,dar:[443.5,1683]},{id:"bar2",tur:"kart",ad:"Dart",altyazi:"Sayı düellosu",detay:"101, 201 ya da 301’den geriye sayılır, tam sıfıra inen kazanır. Arkadaşına meydan okur ya da tek başına atarsın.",ust:"bar",kume:"bar",renk:["#c493ff","#f27cff"],yazi:["M1.4 0V-12.3H5.5Q8.7 -12.3 10.3 -10.8Q12 -9.3 12 -6.3Q12 -3.4 10.2 -1.7Q8.4 0 5.4 0ZM3.8 -10.3V-1.9H5.3Q7.3 -1.9 8.4 -3.1Q9.5 -4.2 9.5 -6.2Q9.5 -8.2 8.4 -9.3Q7.4 -10.3 5.3 -10.3ZM20.7 0H18.6V-1.2H18.5Q18.1 -0.5 17.4 -0.1Q16.8 0.2 15.9 0.2Q14.8 0.2 14 -0.5Q13.2 -1.2 13.2 -2.4Q13.2 -3.6 14 -4.3Q14.8 -5.1 16.3 -5.3L18.6 -5.6V-5.8Q18.6 -6.6 18.1 -7Q17.7 -7.3 17 -7.3Q16.4 -7.3 15.8 -7.1Q15.2 -6.8 14.7 -6.3L13.5 -7.5Q14.2 -8.2 15.1 -8.6Q16 -9 17.2 -9Q19 -9 19.9 -8.1Q20.7 -7.2 20.7 -5.4ZM18.6 -3.6V-4.1L16.7 -3.9Q16 -3.8 15.7 -3.5Q15.3 -3.2 15.3 -2.6Q15.3 -2.1 15.7 -1.8Q16 -1.4 16.6 -1.4Q17.5 -1.4 18 -2Q18.6 -2.6 18.6 -3.6ZM28.2 -6.8Q28 -6.9 27.8 -6.9Q27.6 -6.9 27.4 -6.9Q26.4 -6.9 25.8 -6.2Q25.3 -5.5 25.3 -4.3V0H23V-8.8H25.3V-7.1H25.3Q25.6 -8 26.2 -8.5Q26.8 -8.9 27.6 -8.9Q27.9 -8.9 28.1 -8.9Q28.3 -8.8 28.5 -8.8ZM35 -0.3Q34.6 -0.1 34.1 0.1Q33.6 0.2 33 0.2Q31.7 0.2 31 -0.5Q30.4 -1.1 30.4 -2.4V-7H28.9V-8.8H30.4V-10.9L32.6 -11.5V-8.8H34.7V-7H32.6V-2.5Q32.6 -2 32.8 -1.7Q33.1 -1.5 33.5 -1.5Q33.7 -1.5 33.9 -1.6Q34.1 -1.6 34.3 -1.8Z",35.2],alt:["M0.5 -0.9 1.1 -1.7Q1.6 -1.3 2.2 -1.1Q2.8 -0.9 3.6 -0.9Q4.4 -0.9 5 -1.3Q5.5 -1.7 5.5 -2.5Q5.5 -3.2 5.1 -3.6Q4.6 -4 3.5 -4.4Q2.2 -4.8 1.5 -5.4Q0.9 -6 0.9 -7.1Q0.9 -8.2 1.7 -9Q2.6 -9.7 3.9 -9.7Q4.6 -9.7 5.2 -9.5Q5.9 -9.3 6.5 -8.9L6 -8.1Q5.5 -8.4 5 -8.5Q4.4 -8.6 3.8 -8.6Q3 -8.6 2.5 -8.3Q2 -7.9 2 -7.2Q2 -6.5 2.5 -6.2Q2.9 -5.8 4 -5.4Q5.4 -5 6.1 -4.3Q6.7 -3.7 6.7 -2.6Q6.7 -1.4 5.8 -0.6Q5 0.2 3.5 0.2Q2.6 0.2 1.9 -0.1Q1.1 -0.3 0.5 -0.9ZM13.2 0H12.1V-1H12.1Q11.7 -0.4 11.2 -0.1Q10.7 0.2 10 0.2Q9.1 0.2 8.5 -0.4Q7.9 -1 7.9 -1.9Q7.9 -2.7 8.5 -3.3Q9.1 -3.9 10.2 -4L12.1 -4.3V-4.5Q12.1 -5.3 11.7 -5.7Q11.3 -6 10.7 -6Q10.1 -6 9.6 -5.8Q9.2 -5.6 8.8 -5.2L8.1 -5.8Q8.6 -6.4 9.3 -6.7Q9.9 -7 10.7 -7Q12 -7 12.6 -6.3Q13.2 -5.7 13.2 -4.4ZM12.1 -2.8V-3.4L10.5 -3.2Q9.7 -3.1 9.4 -2.8Q9 -2.5 9 -2Q9 -1.4 9.4 -1.1Q9.7 -0.8 10.2 -0.8Q11.1 -0.8 11.6 -1.3Q12.1 -1.9 12.1 -2.8ZM20.8 -6.8 17.6 1.3Q17.2 2.3 16.6 2.7Q16.1 3.2 15.3 3.2Q15.1 3.2 14.9 3.2Q14.7 3.1 14.5 3.1L14.8 2.1Q14.9 2.2 15 2.2Q15.1 2.2 15.2 2.2Q15.7 2.2 15.9 2Q16.2 1.8 16.4 1.4L17 -0L14.3 -6.8H15.6L17.4 -1.7Q17.4 -1.6 17.5 -1.5Q17.5 -1.3 17.5 -1.1H17.6Q17.6 -1.2 17.6 -1.3Q17.7 -1.5 17.7 -1.6L19.6 -6.8ZM21.9 0V-6.8H23.1V0ZM33.6 -1.1Q33.2 -0.5 32.6 -0.2Q32.1 0.2 31.3 0.2Q30 0.2 29.2 -0.8Q28.4 -1.7 28.4 -3.2Q28.4 -4.9 29.3 -5.9Q30.1 -7 31.6 -7Q32.3 -7 32.8 -6.7Q33.3 -6.4 33.6 -5.9H33.6V-10.1H34.8V0H33.6V-1.1ZM29.6 -3.3Q29.6 -2.1 30.1 -1.5Q30.7 -0.8 31.6 -0.8Q32.5 -0.8 33.1 -1.4Q33.6 -2.1 33.6 -3.1V-4.1Q33.6 -4.9 33.1 -5.4Q32.5 -6 31.7 -6Q30.7 -6 30.2 -5.3Q29.6 -4.6 29.6 -3.3ZM42.5 0H41.3V-1.1H41.3Q41 -0.5 40.4 -0.1Q39.9 0.2 39.2 0.2Q38 0.2 37.4 -0.6Q36.8 -1.3 36.8 -2.7V-6.8H37.9V-2.9Q37.9 -1.8 38.3 -1.3Q38.7 -0.8 39.5 -0.8Q40.3 -0.8 40.8 -1.4Q41.3 -2 41.3 -2.9V-6.8H42.5ZM40.9 -8.1Q40.7 -8.1 40.5 -8.3Q40.3 -8.5 40.3 -8.7Q40.3 -9 40.5 -9.2Q40.6 -9.4 40.9 -9.4Q41.2 -9.4 41.4 -9.2Q41.6 -9 41.6 -8.7Q41.6 -8.5 41.4 -8.3Q41.2 -8.1 40.9 -8.1ZM38.4 -8.1Q38.1 -8.1 37.9 -8.3Q37.7 -8.5 37.7 -8.7Q37.7 -9 37.9 -9.2Q38.1 -9.4 38.3 -9.4Q38.6 -9.4 38.8 -9.2Q39 -9 39 -8.7Q39 -8.5 38.8 -8.3Q38.6 -8.1 38.4 -8.1ZM50.1 -3.1H45.3Q45.3 -2 45.9 -1.4Q46.5 -0.8 47.5 -0.8Q48 -0.8 48.4 -1Q48.9 -1.1 49.3 -1.4L49.9 -0.7Q49.4 -0.3 48.8 -0.1Q48.2 0.2 47.4 0.2Q45.9 0.2 45 -0.8Q44.2 -1.7 44.2 -3.3Q44.2 -4.9 45 -6Q45.9 -7 47.3 -7Q48.6 -7 49.4 -6.1Q50.1 -5.2 50.1 -3.7ZM49 -4.1Q49 -5 48.5 -5.5Q48.1 -6 47.3 -6Q46.5 -6 46 -5.5Q45.4 -4.9 45.3 -4.1ZM51.7 0V-10.1H52.9V0ZM55 0V-10.1H56.2V0ZM61.2 0.2Q59.7 0.2 58.8 -0.8Q57.9 -1.7 57.9 -3.3Q57.9 -5 58.8 -6Q59.8 -7 61.4 -7Q62.9 -7 63.8 -6Q64.6 -5.1 64.6 -3.4Q64.6 -1.8 63.7 -0.8Q62.8 0.2 61.2 0.2ZM61.3 -0.8Q62.3 -0.8 62.9 -1.5Q63.5 -2.2 63.5 -3.4Q63.5 -4.6 62.9 -5.3Q62.3 -6 61.3 -6Q60.3 -6 59.6 -5.3Q59 -4.6 59 -3.4Q59 -2.2 59.6 -1.5Q60.3 -0.8 61.3 -0.8ZM65.7 -0.6 66.3 -1.4Q66.7 -1.1 67.1 -0.9Q67.6 -0.8 68.1 -0.8Q68.7 -0.8 69.1 -1Q69.5 -1.3 69.5 -1.8Q69.5 -2.2 69.1 -2.5Q68.8 -2.8 68.1 -2.9Q66.9 -3.3 66.4 -3.8Q65.9 -4.3 65.9 -5Q65.9 -5.8 66.6 -6.4Q67.2 -7 68.3 -7Q68.9 -7 69.4 -6.8Q69.9 -6.6 70.4 -6.3L69.8 -5.5Q69.4 -5.8 69 -5.9Q68.7 -6 68.3 -6Q67.6 -6 67.3 -5.8Q67 -5.5 67 -5.1Q67 -4.6 67.3 -4.4Q67.6 -4.2 68.4 -4Q69.5 -3.7 70 -3.2Q70.5 -2.7 70.5 -1.9Q70.5 -0.9 69.8 -0.4Q69.2 0.2 68 0.2Q67.4 0.2 66.8 -0Q66.2 -0.2 65.7 -0.6ZM77.7 0H76.6V-1.1H76.5Q76.2 -0.5 75.7 -0.1Q75.1 0.2 74.4 0.2Q73.2 0.2 72.6 -0.6Q72 -1.3 72 -2.7V-6.8H73.1V-2.9Q73.1 -1.8 73.5 -1.3Q73.9 -0.8 74.7 -0.8Q75.5 -0.8 76.1 -1.4Q76.6 -2 76.6 -2.9V-6.8H77.7Z",78.8],rozet:null,w:151,simge:{d:"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0zM7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0zM10.8 12a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0z",dolu:0},genis:[150,665.7],adres:null,dar:[95.5,1734]},{id:"salon",tur:"kart",ad:"Salon",altyazi:"Evin içi",detay:"Evin ortası: kart masası, sinema ve atari makineleri.",ust:"d",kume:"salon",renk:["#ff91d1","#ff7a9c"],yazi:["M0.6 -1.4 1.9 -2.9Q2.6 -2.3 3.3 -2Q4 -1.7 4.8 -1.7Q5.9 -1.7 6.4 -2.2Q6.9 -2.6 6.9 -3.3Q6.9 -4.1 6.5 -4.5Q6 -4.9 4.8 -5.2Q2.9 -5.7 2 -6.5Q1.1 -7.4 1.1 -8.8Q1.1 -10.4 2.3 -11.4Q3.4 -12.5 5.4 -12.5Q6.4 -12.5 7.4 -12.1Q8.3 -11.8 9 -11.1L7.7 -9.6Q7.1 -10.1 6.5 -10.3Q6 -10.5 5.3 -10.5Q4.4 -10.5 3.9 -10.1Q3.4 -9.7 3.4 -9.1Q3.4 -8.4 3.8 -8.1Q4.3 -7.7 5.5 -7.4Q7.5 -6.9 8.4 -6Q9.2 -5.1 9.2 -3.6Q9.2 -1.9 8.1 -0.8Q6.9 0.2 4.8 0.2Q3.5 0.2 2.4 -0.2Q1.3 -0.6 0.6 -1.4ZM18 0H15.8V-1.2H15.8Q15.3 -0.5 14.7 -0.1Q14 0.2 13.2 0.2Q12 0.2 11.2 -0.5Q10.4 -1.2 10.4 -2.4Q10.4 -3.6 11.2 -4.3Q12 -5.1 13.5 -5.3L15.8 -5.6V-5.8Q15.8 -6.6 15.4 -7Q14.9 -7.3 14.2 -7.3Q13.6 -7.3 13 -7.1Q12.4 -6.8 11.9 -6.3L10.7 -7.5Q11.4 -8.2 12.3 -8.6Q13.3 -9 14.4 -9Q16.2 -9 17.1 -8.1Q18 -7.2 18 -5.4ZM15.8 -3.6V-4.1L14 -3.9Q13.3 -3.8 12.9 -3.5Q12.5 -3.2 12.5 -2.6Q12.5 -2.1 12.9 -1.8Q13.3 -1.4 13.8 -1.4Q14.7 -1.4 15.3 -2Q15.8 -2.6 15.8 -3.6ZM20.2 0V-13H22.5V0ZM28.9 0.2Q26.8 0.2 25.6 -1Q24.4 -2.2 24.4 -4.3Q24.4 -6.5 25.6 -7.7Q26.9 -9 29.1 -9Q31.2 -9 32.4 -7.7Q33.6 -6.5 33.6 -4.5Q33.6 -2.4 32.3 -1.1Q31 0.2 28.9 0.2ZM29 -1.6Q30.1 -1.6 30.7 -2.3Q31.3 -3.1 31.3 -4.4Q31.3 -5.7 30.7 -6.5Q30.1 -7.2 29 -7.2Q27.9 -7.2 27.3 -6.4Q26.7 -5.7 26.7 -4.4Q26.7 -3 27.3 -2.3Q27.9 -1.6 29 -1.6ZM43.5 0H41.2V-5Q41.2 -6.1 40.8 -6.6Q40.4 -7.2 39.6 -7.2Q38.8 -7.2 38.2 -6.6Q37.7 -5.9 37.7 -5V0H35.4V-8.8H37.7V-7.4H37.7Q38.2 -8.2 38.9 -8.6Q39.6 -9 40.5 -9Q42 -9 42.7 -8Q43.5 -7.1 43.5 -5.4Z",44.5],alt:["M6.3 0H1.2V-9.5H6.1V-8.5H2.4V-5.4H5.8V-4.3H2.4V-1H6.3ZM13.4 -6.8 10.7 0H9.5L7 -6.8H8.2L9.9 -1.9Q10 -1.6 10.1 -1.4Q10.1 -1.2 10.2 -1H10.2Q10.2 -1.2 10.3 -1.5Q10.3 -1.7 10.4 -1.9L12.2 -6.8ZM15.1 -8.4Q14.8 -8.4 14.5 -8.6Q14.3 -8.8 14.3 -9.2Q14.3 -9.5 14.5 -9.7Q14.8 -10 15.1 -10Q15.5 -10 15.7 -9.7Q15.9 -9.5 15.9 -9.2Q15.9 -8.8 15.7 -8.6Q15.5 -8.4 15.1 -8.4ZM15.7 0H14.5V-6.8H15.7ZM23.5 0H22.4V-3.9Q22.4 -5 22 -5.5Q21.6 -6 20.8 -6Q20 -6 19.5 -5.4Q19 -4.8 19 -3.9V0H17.8V-6.8H19V-5.7H19Q19.4 -6.3 19.9 -6.6Q20.5 -7 21.2 -7Q22.3 -7 22.9 -6.2Q23.5 -5.5 23.5 -4.2ZM29.8 -8.4Q29.4 -8.4 29.2 -8.6Q29 -8.8 29 -9.2Q29 -9.5 29.2 -9.7Q29.4 -10 29.8 -10Q30.1 -10 30.3 -9.7Q30.6 -9.5 30.6 -9.2Q30.6 -8.8 30.3 -8.6Q30.1 -8.4 29.8 -8.4ZM30.3 0H29.2V-6.8H30.3ZM37.4 -0.5Q36.9 -0.2 36.4 0Q35.9 0.2 35.3 0.2Q33.9 0.2 32.9 -0.7Q32 -1.6 32 -3.3Q32 -4.9 33 -5.9Q33.9 -7 35.5 -7Q36.1 -7 36.6 -6.8Q37.1 -6.7 37.5 -6.3L37 -5.5Q36.6 -5.8 36.3 -5.9Q35.9 -6 35.5 -6Q34.4 -6 33.8 -5.3Q33.2 -4.5 33.2 -3.4Q33.2 -2.1 33.8 -1.5Q34.4 -0.8 35.4 -0.8Q35.8 -0.8 36.1 -0.9Q36.5 -1 36.8 -1.3ZM35.3 0V0.7Q35.9 0.7 36.3 1Q36.6 1.2 36.6 1.7Q36.6 2.3 36.2 2.6Q35.7 2.9 34.9 2.9Q34.7 2.9 34.5 2.9Q34.4 2.9 34.3 2.8L34.3 2.3Q34.5 2.3 34.6 2.3Q34.7 2.3 34.8 2.3Q35.3 2.3 35.5 2.1Q35.7 2 35.7 1.7Q35.7 1.4 35.5 1.3Q35.3 1.2 34.9 1.2Q34.8 1.2 34.8 1.2Q34.7 1.2 34.6 1.2V0ZM39.5 -8.4Q39.1 -8.4 38.9 -8.6Q38.7 -8.8 38.7 -9.2Q38.7 -9.5 38.9 -9.7Q39.1 -10 39.5 -10Q39.8 -10 40 -9.7Q40.3 -9.5 40.3 -9.2Q40.3 -8.8 40 -8.6Q39.8 -8.4 39.5 -8.4ZM40 0H38.9V-6.8H40Z",41.1],rozet:["M0.7 -0.7 1.2 -1.5Q1.7 -1.1 2.2 -0.9Q2.7 -0.8 3.3 -0.8Q4.2 -0.8 4.7 -1.2Q5.2 -1.7 5.2 -2.5Q5.2 -3.4 4.6 -3.8Q4 -4.2 2.7 -4.2H2V-5.2H2.7Q3.8 -5.2 4.4 -5.6Q4.9 -6 4.9 -6.9Q4.9 -7.6 4.5 -8Q4 -8.3 3.4 -8.3Q2.9 -8.3 2.4 -8.2Q2 -8 1.5 -7.6L0.9 -8.3Q1.5 -8.8 2.1 -9Q2.7 -9.3 3.5 -9.3Q4.6 -9.3 5.3 -8.7Q6 -8 6 -7Q6 -6.2 5.6 -5.6Q5.1 -5 4.3 -4.8V-4.7Q5.2 -4.6 5.8 -4.1Q6.3 -3.5 6.3 -2.5Q6.3 -1.3 5.5 -0.6Q4.7 0.2 3.3 0.2Q2.6 0.2 1.9 -0.1Q1.3 -0.3 0.7 -0.7ZM16.8 -6.5 13.7 1.3Q13.4 2.2 12.8 2.6Q12.3 3.1 11.6 3.1Q11.3 3.1 11.2 3Q11 3 10.8 2.9L11 2Q11.2 2.1 11.3 2.1Q11.4 2.1 11.5 2.1Q11.9 2.1 12.2 1.9Q12.4 1.7 12.6 1.3L13.2 -0L10.6 -6.5H11.8L13.6 -1.6Q13.6 -1.5 13.6 -1.4Q13.6 -1.3 13.7 -1.1H13.7Q13.8 -1.2 13.8 -1.3Q13.8 -1.4 13.9 -1.6L15.7 -6.5ZM23.2 -3H18.6Q18.6 -1.9 19.2 -1.3Q19.7 -0.8 20.7 -0.8Q21.1 -0.8 21.6 -0.9Q22 -1.1 22.4 -1.4L23 -0.7Q22.4 -0.3 21.9 -0.1Q21.3 0.2 20.6 0.2Q19.1 0.2 18.3 -0.7Q17.5 -1.6 17.5 -3.2Q17.5 -4.7 18.3 -5.7Q19.1 -6.7 20.5 -6.7Q21.8 -6.7 22.5 -5.8Q23.2 -5 23.2 -3.5ZM22.1 -3.9Q22.1 -4.8 21.6 -5.3Q21.2 -5.8 20.5 -5.8Q19.7 -5.8 19.2 -5.2Q18.7 -4.7 18.6 -3.9ZM28 -5.6Q27.8 -5.6 27.7 -5.6Q27.6 -5.6 27.5 -5.6Q26.7 -5.6 26.2 -5Q25.8 -4.3 25.8 -3.3V0H24.7V-6.5H25.8V-5.2H25.8Q26 -5.9 26.5 -6.3Q27 -6.6 27.6 -6.6Q27.8 -6.6 27.9 -6.6Q28 -6.6 28.2 -6.5Z",28.3],w:175,simge:{d:"M4 11l8-7 8 7M6 9.500V20h12V9.500M10 20v-5.500h4V20",dolu:0},genis:[374,366.7],adres:null,dar:[260,1810],onceki:"bar"},{id:"salon0",tur:"kart",ad:"Kart masası",altyazi:"Kart tahmini",detay:"Salondaki masada altı kişiye kadar kart oynanır, oynamayan evde gezmeye devam eder. 20 deste, 949 kart var.",ust:"salon",kume:"salon",renk:["#ff91e3","#ff7a98"],yazi:["M11 0H8.1L4.1 -5.3Q4 -5.4 4 -5.6Q3.9 -5.7 3.8 -5.9H3.8V0H1.4V-12.3H3.8V-6.6H3.8Q3.9 -6.7 3.9 -6.8Q4 -7 4.1 -7.2L7.9 -12.3H10.7L6.1 -6.4ZM19.1 0H17V-1.2H16.9Q16.5 -0.5 15.8 -0.1Q15.2 0.2 14.3 0.2Q13.2 0.2 12.4 -0.5Q11.6 -1.2 11.6 -2.4Q11.6 -3.6 12.3 -4.3Q13.1 -5.1 14.7 -5.3L17 -5.6V-5.8Q17 -6.6 16.5 -7Q16.1 -7.3 15.4 -7.3Q14.7 -7.3 14.2 -7.1Q13.6 -6.8 13 -6.3L11.9 -7.5Q12.6 -8.2 13.5 -8.6Q14.4 -9 15.6 -9Q17.4 -9 18.2 -8.1Q19.1 -7.2 19.1 -5.4ZM17 -3.6V-4.1L15.1 -3.9Q14.4 -3.8 14 -3.5Q13.7 -3.2 13.7 -2.6Q13.7 -2.1 14.1 -1.8Q14.4 -1.4 15 -1.4Q15.9 -1.4 16.4 -2Q17 -2.6 17 -3.6ZM26.6 -6.8Q26.4 -6.9 26.2 -6.9Q26 -6.9 25.7 -6.9Q24.8 -6.9 24.2 -6.2Q23.7 -5.5 23.7 -4.3V0H21.4V-8.8H23.7V-7.1H23.7Q24 -8 24.6 -8.5Q25.2 -8.9 26 -8.9Q26.3 -8.9 26.5 -8.9Q26.7 -8.8 26.9 -8.8ZM33.4 -0.3Q33 -0.1 32.5 0.1Q32 0.2 31.4 0.2Q30.1 0.2 29.4 -0.5Q28.8 -1.1 28.8 -2.4V-7H27.3V-8.8H28.8V-10.9L31 -11.5V-8.8H33.1V-7H31V-2.5Q31 -2 31.2 -1.7Q31.4 -1.5 31.9 -1.5Q32.1 -1.5 32.3 -1.6Q32.5 -1.6 32.7 -1.8ZM52.8 0H50.5V-5Q50.5 -6.1 50.1 -6.6Q49.8 -7.2 48.9 -7.2Q48.2 -7.2 47.7 -6.5Q47.2 -5.9 47.2 -4.9V0H45V-5.1Q45 -6.1 44.6 -6.7Q44.2 -7.2 43.4 -7.2Q42.6 -7.2 42.1 -6.6Q41.7 -5.9 41.7 -4.9V0H39.4V-8.8H41.7V-7.5H41.7Q42.1 -8.2 42.9 -8.6Q43.6 -9 44.5 -9Q45.4 -9 46 -8.5Q46.7 -8.1 47 -7.4Q47.5 -8.2 48.2 -8.6Q49 -9 49.9 -9Q51.3 -9 52.1 -8.1Q52.8 -7.2 52.8 -5.4ZM62 0H59.8V-1.2H59.8Q59.3 -0.5 58.6 -0.1Q58 0.2 57.1 0.2Q56 0.2 55.2 -0.5Q54.4 -1.2 54.4 -2.4Q54.4 -3.6 55.2 -4.3Q56 -5.1 57.5 -5.3L59.8 -5.6V-5.8Q59.8 -6.6 59.4 -7Q58.9 -7.3 58.2 -7.3Q57.6 -7.3 57 -7.1Q56.4 -6.8 55.9 -6.3L54.7 -7.5Q55.4 -8.2 56.3 -8.6Q57.2 -9 58.4 -9Q60.2 -9 61.1 -8.1Q62 -7.2 62 -5.4ZM59.8 -3.6V-4.1L58 -3.9Q57.2 -3.8 56.9 -3.5Q56.5 -3.2 56.5 -2.6Q56.5 -2.1 56.9 -1.8Q57.2 -1.4 57.8 -1.4Q58.7 -1.4 59.2 -2Q59.8 -2.6 59.8 -3.6ZM63.5 -0.9 64.5 -2.4Q65 -1.9 65.6 -1.7Q66.2 -1.5 66.9 -1.5Q67.5 -1.5 67.9 -1.7Q68.3 -2 68.3 -2.4Q68.3 -2.8 67.9 -3.1Q67.6 -3.3 66.9 -3.5Q65.2 -3.8 64.5 -4.4Q63.8 -5.1 63.8 -6.2Q63.8 -7.4 64.8 -8.2Q65.7 -9 67.2 -9Q68 -9 68.8 -8.7Q69.5 -8.5 70.1 -8L69.1 -6.6Q68.6 -7 68.1 -7.1Q67.6 -7.3 67.1 -7.3Q66.5 -7.3 66.2 -7.1Q65.8 -6.8 65.8 -6.4Q65.8 -6 66.2 -5.8Q66.5 -5.6 67.4 -5.4Q68.9 -5.1 69.6 -4.4Q70.3 -3.8 70.3 -2.7Q70.3 -1.3 69.3 -0.6Q68.4 0.2 66.8 0.2Q65.8 0.2 65 -0.1Q64.1 -0.4 63.5 -0.9ZM78.9 0H76.7V-1.2H76.7Q76.3 -0.5 75.6 -0.1Q74.9 0.2 74.1 0.2Q72.9 0.2 72.1 -0.5Q71.4 -1.2 71.4 -2.4Q71.4 -3.6 72.1 -4.3Q72.9 -5.1 74.5 -5.3L76.8 -5.6V-5.8Q76.8 -6.6 76.3 -7Q75.9 -7.3 75.2 -7.3Q74.5 -7.3 73.9 -7.1Q73.4 -6.8 72.8 -6.3L71.7 -7.5Q72.4 -8.2 73.3 -8.6Q74.2 -9 75.3 -9Q77.1 -9 78 -8.1Q78.9 -7.2 78.9 -5.4ZM76.8 -3.6V-4.1L74.9 -3.9Q74.2 -3.8 73.8 -3.5Q73.5 -3.2 73.5 -2.6Q73.5 -2.1 73.8 -1.8Q74.2 -1.4 74.8 -1.4Q75.7 -1.4 76.2 -2Q76.8 -2.6 76.8 -3.6ZM80.4 -0.9 81.5 -2.4Q82 -1.9 82.6 -1.7Q83.2 -1.5 83.8 -1.5Q84.5 -1.5 84.8 -1.7Q85.2 -2 85.2 -2.4Q85.2 -2.8 84.9 -3.1Q84.6 -3.3 83.8 -3.5Q82.2 -3.8 81.5 -4.4Q80.8 -5.1 80.8 -6.2Q80.8 -7.4 81.7 -8.2Q82.7 -9 84.2 -9Q85 -9 85.7 -8.7Q86.5 -8.5 87 -8L86 -6.6Q85.5 -7 85.1 -7.1Q84.6 -7.3 84.1 -7.3Q83.5 -7.3 83.1 -7.1Q82.8 -6.8 82.8 -6.4Q82.8 -6 83.1 -5.8Q83.5 -5.6 84.4 -5.4Q85.9 -5.1 86.6 -4.4Q87.3 -3.8 87.3 -2.7Q87.3 -1.3 86.3 -0.6Q85.3 0.2 83.8 0.2Q82.8 0.2 82 -0.1Q81.1 -0.4 80.4 -0.9ZM89 0V-8.8H91.2V0Z",92.4],alt:["M7.9 0H6.3L2.7 -4.3Q2.6 -4.5 2.5 -4.6Q2.5 -4.6 2.4 -4.7H2.4V0H1.2V-9.5H2.4V-5.1H2.4Q2.5 -5.1 2.5 -5.2Q2.6 -5.3 2.7 -5.4L6.2 -9.5H7.6L3.6 -5ZM13.9 0H12.7V-1H12.7Q12.4 -0.4 11.8 -0.1Q11.3 0.2 10.6 0.2Q9.7 0.2 9.1 -0.4Q8.5 -1 8.5 -1.9Q8.5 -2.7 9.1 -3.3Q9.7 -3.9 10.8 -4L12.7 -4.3V-4.5Q12.7 -5.3 12.3 -5.7Q12 -6 11.3 -6Q10.8 -6 10.3 -5.8Q9.8 -5.6 9.4 -5.2L8.7 -5.8Q9.2 -6.4 9.9 -6.7Q10.5 -7 11.4 -7Q12.6 -7 13.2 -6.3Q13.9 -5.7 13.9 -4.4ZM12.7 -2.8V-3.4L11.1 -3.2Q10.4 -3.1 10 -2.8Q9.6 -2.5 9.6 -2Q9.6 -1.4 10 -1.1Q10.3 -0.8 10.8 -0.8Q11.7 -0.8 12.2 -1.3Q12.7 -1.9 12.7 -2.8ZM19.3 -5.8Q19.2 -5.9 19.1 -5.9Q19 -5.9 18.8 -5.9Q18 -5.9 17.5 -5.2Q17.1 -4.5 17.1 -3.5V0H15.9V-6.8H17.1V-5.5H17.1Q17.3 -6.2 17.8 -6.5Q18.3 -6.9 18.9 -6.9Q19.1 -6.9 19.3 -6.9Q19.4 -6.9 19.6 -6.8ZM24 -0.1Q23.8 0 23.5 0.1Q23.2 0.1 22.8 0.1Q22 0.1 21.5 -0.3Q21.1 -0.8 21.1 -1.7V-5.8H19.9V-6.8H21.1V-8.5L22.2 -8.8V-6.8H23.9V-5.8H22.2V-1.8Q22.2 -1.3 22.4 -1Q22.6 -0.8 23 -0.8Q23.2 -0.8 23.4 -0.8Q23.6 -0.9 23.7 -1ZM32.4 -0.1Q32.1 0 31.8 0.1Q31.5 0.1 31.1 0.1Q30.3 0.1 29.9 -0.3Q29.4 -0.8 29.4 -1.7V-5.8H28.2V-6.8H29.4V-8.5L30.5 -8.8V-6.8H32.3V-5.8H30.5V-1.8Q30.5 -1.3 30.7 -1Q30.9 -0.8 31.4 -0.8Q31.5 -0.8 31.7 -0.8Q31.9 -0.9 32.1 -1ZM38.6 0H37.4V-1H37.4Q37.1 -0.4 36.5 -0.1Q36 0.2 35.4 0.2Q34.4 0.2 33.8 -0.4Q33.2 -1 33.2 -1.9Q33.2 -2.7 33.8 -3.3Q34.4 -3.9 35.5 -4L37.4 -4.3V-4.5Q37.4 -5.3 37 -5.7Q36.7 -6 36 -6Q35.5 -6 35 -5.8Q34.5 -5.6 34.1 -5.2L33.4 -5.8Q33.9 -6.4 34.6 -6.7Q35.3 -7 36.1 -7Q37.3 -7 37.9 -6.3Q38.6 -5.7 38.6 -4.4ZM37.4 -2.8V-3.4L35.8 -3.2Q35.1 -3.1 34.7 -2.8Q34.3 -2.5 34.3 -2Q34.3 -1.4 34.7 -1.1Q35 -0.8 35.5 -0.8Q36.4 -0.8 36.9 -1.3Q37.4 -1.9 37.4 -2.8ZM46.3 0H45.2V-3.9Q45.2 -5 44.8 -5.5Q44.4 -6 43.6 -6Q42.8 -6 42.3 -5.4Q41.8 -4.8 41.8 -3.9V0H40.6V-10.1H41.8V-5.7H41.8Q42.2 -6.3 42.7 -6.6Q43.3 -7 44 -7Q45.2 -7 45.7 -6.3Q46.3 -5.6 46.3 -4.2ZM58 0H56.9V-3.9Q56.9 -5 56.6 -5.5Q56.2 -6 55.4 -6Q54.7 -6 54.2 -5.4Q53.8 -4.8 53.8 -3.9V0H52.6V-4Q52.6 -5 52.2 -5.5Q51.9 -6 51.1 -6Q50.4 -6 49.9 -5.4Q49.5 -4.8 49.5 -3.9V0H48.3V-6.8H49.5V-5.7H49.5Q49.9 -6.3 50.4 -6.7Q50.9 -7 51.6 -7Q52.3 -7 52.8 -6.6Q53.3 -6.2 53.5 -5.6Q53.9 -6.3 54.5 -6.6Q55 -7 55.8 -7Q56.9 -7 57.5 -6.3Q58 -5.6 58 -4.2ZM60.6 -8.4Q60.3 -8.4 60.1 -8.6Q59.8 -8.8 59.8 -9.2Q59.8 -9.5 60.1 -9.7Q60.3 -10 60.6 -10Q61 -10 61.2 -9.7Q61.4 -9.5 61.4 -9.2Q61.4 -8.8 61.2 -8.6Q61 -8.4 60.6 -8.4ZM61.2 0H60.1V-6.8H61.2ZM69 0H67.9V-3.9Q67.9 -5 67.5 -5.5Q67.1 -6 66.4 -6Q65.5 -6 65 -5.4Q64.5 -4.8 64.5 -3.9V0H63.4V-6.8H64.5V-5.7H64.5Q64.9 -6.3 65.5 -6.6Q66 -7 66.7 -7Q67.9 -7 68.5 -6.2Q69 -5.5 69 -4.2ZM71.6 -8.4Q71.3 -8.4 71.1 -8.6Q70.8 -8.8 70.8 -9.2Q70.8 -9.5 71.1 -9.7Q71.3 -10 71.6 -10Q72 -10 72.2 -9.7Q72.5 -9.5 72.5 -9.2Q72.5 -8.8 72.2 -8.6Q72 -8.4 71.6 -8.4ZM72.2 0H71.1V-6.8H72.2Z",73.3],rozet:null,w:164,simge:{d:"M8.500 3.500h10a1.500 1.500 0 0 1 1.500 1.500v13a1.500 1.500 0 0 1-1.500 1.500h-10A1.500 1.500 0 0 1 7 18V5a1.500 1.500 0 0 1 1.500-1.500zM13.500 8l2.500 3.500-2.500 3.500-2.500-3.500zM4 6.500v13a2 2 0 0 0 2 2h9.500",dolu:0},genis:[420,254.5],adres:null,dar:[94,1880]},{id:"salon1",tur:"kart",ad:"Sinema",altyazi:"Birlikte izleme",detay:"Dev perde ve 28 koltuk. Açılan video herkeste aynı anda oynar.",ust:"salon",kume:"salon",renk:["#ff91d7","#ff7a8f"],yazi:["M0.6 -1.4 1.9 -2.9Q2.6 -2.3 3.3 -2Q4 -1.7 4.8 -1.7Q5.9 -1.7 6.4 -2.2Q6.9 -2.6 6.9 -3.3Q6.9 -4.1 6.5 -4.5Q6 -4.9 4.8 -5.2Q2.9 -5.7 2 -6.5Q1.1 -7.4 1.1 -8.8Q1.1 -10.4 2.3 -11.4Q3.4 -12.5 5.4 -12.5Q6.4 -12.5 7.4 -12.1Q8.3 -11.8 9 -11.1L7.7 -9.6Q7.1 -10.1 6.5 -10.3Q6 -10.5 5.3 -10.5Q4.4 -10.5 3.9 -10.1Q3.4 -9.7 3.4 -9.1Q3.4 -8.4 3.8 -8.1Q4.3 -7.7 5.5 -7.4Q7.5 -6.9 8.4 -6Q9.2 -5.1 9.2 -3.6Q9.2 -1.9 8.1 -0.8Q6.9 0.2 4.8 0.2Q3.5 0.2 2.4 -0.2Q1.3 -0.6 0.6 -1.4ZM12.2 -10.2Q11.6 -10.2 11.2 -10.6Q10.8 -11 10.8 -11.5Q10.8 -12.1 11.2 -12.5Q11.6 -12.9 12.2 -12.9Q12.8 -12.9 13.2 -12.5Q13.6 -12.1 13.6 -11.5Q13.6 -11 13.2 -10.6Q12.8 -10.2 12.2 -10.2ZM13.3 0H11.1V-8.8H13.3ZM23.8 0H21.5V-5Q21.5 -6.1 21.1 -6.6Q20.7 -7.2 19.9 -7.2Q19.1 -7.2 18.5 -6.6Q18 -5.9 18 -5V0H15.7V-8.8H18V-7.4H18Q18.5 -8.2 19.2 -8.6Q19.9 -9 20.8 -9Q22.3 -9 23 -8Q23.8 -7.1 23.8 -5.4ZM33.6 -3.8H27.7Q27.8 -2.6 28.4 -2.1Q29 -1.5 30.1 -1.5Q30.6 -1.5 31.2 -1.7Q31.8 -2 32.3 -2.5L33.5 -1.3Q32.8 -0.5 31.9 -0.2Q31 0.2 29.9 0.2Q27.8 0.2 26.6 -1Q25.5 -2.1 25.5 -4.3Q25.5 -6.4 26.7 -7.7Q27.9 -9 29.7 -9Q31.6 -9 32.6 -7.9Q33.6 -6.7 33.6 -4.6ZM31.5 -5.3Q31.5 -6.3 31 -6.8Q30.6 -7.3 29.7 -7.3Q28.9 -7.3 28.4 -6.8Q27.9 -6.2 27.7 -5.3ZM48.8 0H46.5V-5Q46.5 -6.1 46.2 -6.6Q45.8 -7.2 45 -7.2Q44.2 -7.2 43.7 -6.5Q43.2 -5.9 43.2 -4.9V0H41V-5.1Q41 -6.1 40.6 -6.7Q40.2 -7.2 39.4 -7.2Q38.6 -7.2 38.1 -6.6Q37.7 -5.9 37.7 -4.9V0H35.4V-8.8H37.7V-7.5H37.7Q38.1 -8.2 38.9 -8.6Q39.6 -9 40.5 -9Q41.4 -9 42 -8.5Q42.7 -8.1 43 -7.4Q43.5 -8.2 44.2 -8.6Q45 -9 45.9 -9Q47.3 -9 48.1 -8.1Q48.8 -7.2 48.8 -5.4ZM58 0H55.8V-1.2H55.8Q55.3 -0.5 54.6 -0.1Q54 0.2 53.2 0.2Q52 0.2 51.2 -0.5Q50.4 -1.2 50.4 -2.4Q50.4 -3.6 51.2 -4.3Q52 -5.1 53.5 -5.3L55.8 -5.6V-5.8Q55.8 -6.6 55.4 -7Q54.9 -7.3 54.2 -7.3Q53.6 -7.3 53 -7.1Q52.4 -6.8 51.9 -6.3L50.7 -7.5Q51.4 -8.2 52.3 -8.6Q53.2 -9 54.4 -9Q56.2 -9 57.1 -8.1Q58 -7.2 58 -5.4ZM55.8 -3.6V-4.1L54 -3.9Q53.2 -3.8 52.9 -3.5Q52.5 -3.2 52.5 -2.6Q52.5 -2.1 52.9 -1.8Q53.3 -1.4 53.8 -1.4Q54.7 -1.4 55.3 -2Q55.8 -2.6 55.8 -3.6Z",59],alt:["M1.2 0V-9.5H4Q5.2 -9.5 6 -8.9Q6.7 -8.3 6.7 -7.3Q6.7 -6.5 6.3 -5.9Q5.8 -5.3 5.1 -5.1V-5.1Q6 -4.9 6.6 -4.3Q7.2 -3.7 7.2 -2.7Q7.2 -1.5 6.3 -0.8Q5.4 0 4 0ZM2.4 -8.5V-5.4H3.5Q4.4 -5.4 5 -5.9Q5.5 -6.3 5.5 -7.1Q5.5 -7.8 5 -8.1Q4.6 -8.5 3.7 -8.5ZM2.4 -4.4V-1H3.9Q4.9 -1 5.4 -1.5Q5.9 -2 5.9 -2.8Q5.9 -3.6 5.4 -4Q4.8 -4.4 3.7 -4.4ZM9.5 -8.4Q9.1 -8.4 8.9 -8.6Q8.7 -8.8 8.7 -9.2Q8.7 -9.5 8.9 -9.7Q9.1 -10 9.5 -10Q9.8 -10 10.1 -9.7Q10.3 -9.5 10.3 -9.2Q10.3 -8.8 10.1 -8.6Q9.8 -8.4 9.5 -8.4ZM10 0H8.9V-6.8H10ZM15.6 -5.8Q15.5 -5.9 15.4 -5.9Q15.3 -5.9 15.1 -5.9Q14.3 -5.9 13.8 -5.2Q13.3 -4.5 13.3 -3.5V0H12.2V-6.8H13.3V-5.5H13.4Q13.6 -6.2 14.1 -6.5Q14.6 -6.9 15.2 -6.9Q15.4 -6.9 15.5 -6.9Q15.7 -6.9 15.8 -6.8ZM17 0V-10.1H18.1V0ZM20.9 -8.4Q20.5 -8.4 20.3 -8.6Q20.1 -8.8 20.1 -9.2Q20.1 -9.5 20.3 -9.7Q20.5 -10 20.9 -10Q21.2 -10 21.5 -9.7Q21.7 -9.5 21.7 -9.2Q21.7 -8.8 21.5 -8.6Q21.2 -8.4 20.9 -8.4ZM21.4 0H20.3V-6.8H21.4ZM29.3 0H27.7L24.8 -3.3H24.7V0H23.6V-10.1H24.7V-3.7H24.8L27.6 -6.8H29L25.9 -3.5ZM33.7 -0.1Q33.4 0 33.1 0.1Q32.9 0.1 32.5 0.1Q31.7 0.1 31.2 -0.3Q30.7 -0.8 30.7 -1.7V-5.8H29.6V-6.8H30.7V-8.5L31.9 -8.8V-6.8H33.6V-5.8H31.9V-1.8Q31.9 -1.3 32.1 -1Q32.3 -0.8 32.7 -0.8Q32.9 -0.8 33.1 -0.8Q33.3 -0.9 33.4 -1ZM40.6 -3.1H35.8Q35.8 -2 36.4 -1.4Q36.9 -0.8 38 -0.8Q38.4 -0.8 38.9 -1Q39.4 -1.1 39.8 -1.4L40.4 -0.7Q39.8 -0.3 39.2 -0.1Q38.6 0.2 37.9 0.2Q36.3 0.2 35.5 -0.8Q34.6 -1.7 34.6 -3.3Q34.6 -4.9 35.5 -6Q36.4 -7 37.7 -7Q39.1 -7 39.8 -6.1Q40.6 -5.2 40.6 -3.7ZM39.4 -4.1Q39.4 -5 39 -5.5Q38.5 -6 37.7 -6Q37 -6 36.4 -5.5Q35.9 -4.9 35.8 -4.1ZM46.4 -8.4Q46.1 -8.4 45.8 -8.6Q45.6 -8.8 45.6 -9.2Q45.6 -9.5 45.8 -9.7Q46.1 -10 46.4 -10Q46.8 -10 47 -9.7Q47.2 -9.5 47.2 -9.2Q47.2 -8.8 47 -8.6Q46.8 -8.4 46.4 -8.4ZM47 0H45.8V-6.8H47ZM53.9 -6.4 49.9 -1H53.8V0H48.3V-0.4L52.2 -5.8H48.6V-6.8H53.9ZM55.2 0V-10.1H56.4V0ZM64 -3.1H59.2Q59.3 -2 59.8 -1.4Q60.4 -0.8 61.4 -0.8Q61.9 -0.8 62.4 -1Q62.8 -1.1 63.3 -1.4L63.8 -0.7Q63.3 -0.3 62.7 -0.1Q62.1 0.2 61.3 0.2Q59.8 0.2 58.9 -0.8Q58.1 -1.7 58.1 -3.3Q58.1 -4.9 58.9 -6Q59.8 -7 61.2 -7Q62.6 -7 63.3 -6.1Q64 -5.2 64 -3.7ZM62.9 -4.1Q62.9 -5 62.4 -5.5Q62 -6 61.2 -6Q60.4 -6 59.9 -5.5Q59.4 -4.9 59.3 -4.1ZM75.4 0H74.2V-3.9Q74.2 -5 73.9 -5.5Q73.5 -6 72.7 -6Q72 -6 71.6 -5.4Q71.1 -4.8 71.1 -3.9V0H69.9V-4Q69.9 -5 69.6 -5.5Q69.2 -6 68.4 -6Q67.7 -6 67.3 -5.4Q66.8 -4.8 66.8 -3.9V0H65.7V-6.8H66.8V-5.7H66.8Q67.2 -6.3 67.7 -6.7Q68.2 -7 68.9 -7Q69.6 -7 70.1 -6.6Q70.7 -6.2 70.9 -5.6Q71.2 -6.3 71.8 -6.6Q72.4 -7 73.1 -7Q74.2 -7 74.8 -6.3Q75.4 -5.6 75.4 -4.2ZM82.9 -3.1H78.1Q78.1 -2 78.7 -1.4Q79.3 -0.8 80.3 -0.8Q80.7 -0.8 81.2 -1Q81.7 -1.1 82.1 -1.4L82.7 -0.7Q82.1 -0.3 81.5 -0.1Q80.9 0.2 80.2 0.2Q78.7 0.2 77.8 -0.8Q76.9 -1.7 76.9 -3.3Q76.9 -4.9 77.8 -6Q78.7 -7 80.1 -7Q81.4 -7 82.1 -6.1Q82.9 -5.2 82.9 -3.7ZM81.7 -4.1Q81.7 -5 81.3 -5.5Q80.8 -6 80 -6Q79.3 -6 78.7 -5.5Q78.2 -4.9 78.1 -4.1Z",83.4],rozet:null,w:155,simge:{d:"M3.500 9.500h17V20h-17zM3.500 9.500l-.800-3.300L18.500 2.800l.800 3.300zM8 5l2.500 3M13 4l2.500 3",dolu:0},genis:[184,286.6],adres:null,dar:[430.5,1894]},{id:"salon2",tur:"kart",ad:"Atari",altyazi:"Üç klasik oyun",detay:"Üç oyun var: Keçeman, Uzay Kuşu ve Yılan. Sen oynarken yanındakiler ekranını canlı izler.",ust:"salon",kume:"salon",renk:["#ff91cb","#ff7a85"],yazi:["M0.1 0 4.6 -12.3H7.3L11.8 0H9.3L8.3 -2.8H3.6L2.6 0ZM4.1 -4.7H7.7L6.2 -9.3Q6.1 -9.5 6.1 -9.7Q6 -9.9 6 -10.1H5.9Q5.9 -9.9 5.8 -9.7Q5.8 -9.5 5.7 -9.3ZM18.3 -0.3Q17.9 -0.1 17.4 0.1Q17 0.2 16.4 0.2Q15.1 0.2 14.4 -0.5Q13.7 -1.1 13.7 -2.4V-7H12.3V-8.8H13.7V-10.9L16 -11.5V-8.8H18.1V-7H16V-2.5Q16 -2 16.2 -1.7Q16.4 -1.5 16.8 -1.5Q17.1 -1.5 17.3 -1.6Q17.5 -1.6 17.7 -1.8ZM26.7 0H24.5V-1.2H24.5Q24 -0.5 23.4 -0.1Q22.7 0.2 21.9 0.2Q20.7 0.2 19.9 -0.5Q19.1 -1.2 19.1 -2.4Q19.1 -3.6 19.9 -4.3Q20.7 -5.1 22.3 -5.3L24.5 -5.6V-5.8Q24.5 -6.6 24.1 -7Q23.7 -7.3 22.9 -7.3Q22.3 -7.3 21.7 -7.1Q21.1 -6.8 20.6 -6.3L19.5 -7.5Q20.2 -8.2 21.1 -8.6Q22 -9 23.1 -9Q24.9 -9 25.8 -8.1Q26.7 -7.2 26.7 -5.4ZM24.5 -3.6V-4.1L22.7 -3.9Q22 -3.8 21.6 -3.5Q21.3 -3.2 21.3 -2.6Q21.3 -2.1 21.6 -1.8Q22 -1.4 22.6 -1.4Q23.5 -1.4 24 -2Q24.5 -2.6 24.5 -3.6ZM34.1 -6.8Q33.9 -6.9 33.7 -6.9Q33.5 -6.9 33.3 -6.9Q32.3 -6.9 31.8 -6.2Q31.2 -5.5 31.2 -4.3V0H29V-8.8H31.2V-7.1H31.3Q31.6 -8 32.2 -8.5Q32.8 -8.9 33.6 -8.9Q33.8 -8.9 34.1 -8.9Q34.3 -8.8 34.5 -8.8ZM36.9 -10.2Q36.3 -10.2 35.9 -10.6Q35.5 -11 35.5 -11.5Q35.5 -12.1 35.9 -12.5Q36.3 -12.9 36.9 -12.9Q37.5 -12.9 37.9 -12.5Q38.3 -12.1 38.3 -11.5Q38.3 -11 37.9 -10.6Q37.5 -10.2 36.9 -10.2ZM38 0H35.7V-8.8H38Z",39.2],alt:["M8.2 -3.8Q8.2 -1.9 7.3 -0.9Q6.4 0.2 4.6 0.2Q2.9 0.2 2 -0.8Q1.1 -1.8 1.1 -3.7V-9.5H2.3V-3.8Q2.3 -2.3 2.9 -1.6Q3.5 -0.9 4.7 -0.9Q5.9 -0.9 6.5 -1.6Q7.1 -2.3 7.1 -3.7V-9.5H8.2ZM5.9 -10.4Q5.6 -10.4 5.5 -10.6Q5.3 -10.8 5.3 -11.1Q5.3 -11.4 5.4 -11.5Q5.6 -11.7 5.9 -11.7Q6.2 -11.7 6.4 -11.5Q6.6 -11.3 6.6 -11.1Q6.6 -10.8 6.4 -10.6Q6.2 -10.4 5.9 -10.4ZM3.4 -10.4Q3.1 -10.4 2.9 -10.6Q2.7 -10.8 2.7 -11.1Q2.7 -11.4 2.9 -11.5Q3.1 -11.7 3.3 -11.7Q3.6 -11.7 3.8 -11.5Q4 -11.3 4 -11.1Q4 -10.8 3.8 -10.6Q3.6 -10.4 3.4 -10.4ZM15.3 -0.5Q14.9 -0.2 14.4 0Q13.9 0.2 13.3 0.2Q11.8 0.2 10.9 -0.7Q10 -1.6 10 -3.3Q10 -4.9 10.9 -5.9Q11.8 -7 13.4 -7Q14 -7 14.5 -6.8Q15 -6.7 15.5 -6.3L15 -5.5Q14.6 -5.8 14.2 -5.9Q13.9 -6 13.4 -6Q12.3 -6 11.7 -5.3Q11.1 -4.5 11.1 -3.4Q11.1 -2.1 11.8 -1.5Q12.4 -0.8 13.4 -0.8Q13.7 -0.8 14.1 -0.9Q14.4 -1 14.8 -1.3ZM13.3 0V0.7Q13.9 0.7 14.2 1Q14.6 1.2 14.6 1.7Q14.6 2.3 14.1 2.6Q13.6 2.9 12.9 2.9Q12.6 2.9 12.5 2.9Q12.4 2.9 12.2 2.8L12.3 2.3Q12.4 2.3 12.6 2.3Q12.7 2.3 12.8 2.3Q13.2 2.3 13.5 2.1Q13.7 2 13.7 1.7Q13.7 1.4 13.5 1.3Q13.3 1.2 12.8 1.2Q12.8 1.2 12.7 1.2Q12.7 1.2 12.6 1.2V0ZM26.2 0H24.6L21.6 -3.3H21.6V0H20.5V-10.1H21.6V-3.7H21.6L24.5 -6.8H25.9L22.8 -3.5ZM27.3 0V-10.1H28.4V0ZM35.4 0H34.3V-1H34.3Q33.9 -0.4 33.4 -0.1Q32.9 0.2 32.2 0.2Q31.3 0.2 30.7 -0.4Q30.1 -1 30.1 -1.9Q30.1 -2.7 30.7 -3.3Q31.3 -3.9 32.4 -4L34.3 -4.3V-4.5Q34.3 -5.3 33.9 -5.7Q33.5 -6 32.9 -6Q32.3 -6 31.8 -5.8Q31.4 -5.6 30.9 -5.2L30.3 -5.8Q30.8 -6.4 31.5 -6.7Q32.1 -7 32.9 -7Q34.2 -7 34.8 -6.3Q35.4 -5.7 35.4 -4.4ZM34.3 -2.8V-3.4L32.6 -3.2Q31.9 -3.1 31.6 -2.8Q31.2 -2.5 31.2 -2Q31.2 -1.4 31.5 -1.1Q31.9 -0.8 32.4 -0.8Q33.3 -0.8 33.8 -1.3Q34.3 -1.9 34.3 -2.8ZM36.9 -0.6 37.5 -1.4Q37.9 -1.1 38.3 -0.9Q38.7 -0.8 39.2 -0.8Q39.9 -0.8 40.3 -1Q40.6 -1.3 40.6 -1.8Q40.6 -2.2 40.3 -2.5Q40 -2.8 39.3 -2.9Q38 -3.3 37.6 -3.8Q37.1 -4.3 37.1 -5Q37.1 -5.8 37.7 -6.4Q38.4 -7 39.5 -7Q40 -7 40.6 -6.8Q41.1 -6.6 41.5 -6.3L41 -5.5Q40.6 -5.8 40.2 -5.9Q39.8 -6 39.4 -6Q38.8 -6 38.5 -5.8Q38.1 -5.5 38.1 -5.1Q38.1 -4.6 38.5 -4.4Q38.8 -4.2 39.6 -4Q40.7 -3.7 41.2 -3.2Q41.7 -2.7 41.7 -1.9Q41.7 -0.9 41 -0.4Q40.3 0.2 39.2 0.2Q38.5 0.2 37.9 -0Q37.4 -0.2 36.9 -0.6ZM43.9 -8.4Q43.6 -8.4 43.3 -8.6Q43.1 -8.8 43.1 -9.2Q43.1 -9.5 43.3 -9.7Q43.6 -10 43.9 -10Q44.2 -10 44.5 -9.7Q44.7 -9.5 44.7 -9.2Q44.7 -8.8 44.5 -8.6Q44.2 -8.4 43.9 -8.4ZM44.5 0H43.3V-6.8H44.5ZM52.3 0H50.7L47.8 -3.3H47.8V0H46.6V-10.1H47.8V-3.7H47.8L50.6 -6.8H52.1L49 -3.5ZM59.9 0.2Q58.4 0.2 57.5 -0.8Q56.6 -1.7 56.6 -3.3Q56.6 -5 57.5 -6Q58.5 -7 60.1 -7Q61.6 -7 62.5 -6Q63.3 -5.1 63.3 -3.4Q63.3 -1.8 62.4 -0.8Q61.5 0.2 59.9 0.2ZM60 -0.8Q61 -0.8 61.6 -1.5Q62.2 -2.2 62.2 -3.4Q62.2 -4.6 61.6 -5.3Q61 -6 60 -6Q59 -6 58.4 -5.3Q57.8 -4.6 57.8 -3.4Q57.8 -2.2 58.4 -1.5Q59 -0.8 60 -0.8ZM70.5 -6.8 67.3 1.3Q67 2.3 66.4 2.7Q65.8 3.2 65 3.2Q64.8 3.2 64.6 3.2Q64.4 3.1 64.3 3.1L64.5 2.1Q64.6 2.2 64.8 2.2Q64.9 2.2 65 2.2Q65.4 2.2 65.7 2Q66 1.8 66.2 1.4L66.7 -0L64.1 -6.8H65.3L67.1 -1.7Q67.2 -1.6 67.2 -1.5Q67.2 -1.3 67.3 -1.1H67.3Q67.4 -1.2 67.4 -1.3Q67.4 -1.5 67.5 -1.6L69.4 -6.8ZM77.2 0H76.1V-1.1H76.1Q75.7 -0.5 75.2 -0.1Q74.7 0.2 74 0.2Q72.8 0.2 72.2 -0.6Q71.5 -1.3 71.5 -2.7V-6.8H72.7V-2.9Q72.7 -1.8 73.1 -1.3Q73.5 -0.8 74.3 -0.8Q75.1 -0.8 75.6 -1.4Q76.1 -2 76.1 -2.9V-6.8H77.2ZM85.1 0H83.9V-3.9Q83.9 -5 83.6 -5.5Q83.2 -6 82.4 -6Q81.6 -6 81.1 -5.4Q80.5 -4.8 80.5 -3.9V0H79.4V-6.8H80.5V-5.7H80.6Q80.9 -6.3 81.5 -6.6Q82.1 -7 82.8 -7Q83.9 -7 84.5 -6.2Q85.1 -5.5 85.1 -4.2Z",86],rozet:null,w:158,simge:{d:"M9.6 5.2a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0zM12 7.600V15M5 15h14v5.500H5zM16 17.800h.01",dolu:0},genis:[126,377.4],adres:null,dar:[99,1945]}],bag:[{a:{genis:"v",dar:"v"},b:"cx",yon:{genis:"x",dar:"y"}},{a:{genis:"v",dar:"v"},b:"tm",yon:{genis:"x",dar:"y"}},{a:{genis:"v",dar:"v"},b:"d",yon:{genis:"y",dar:"y"}},{a:{genis:"d",dar:"d"},b:"oda",yon:{genis:"x",dar:"y"}},{a:{genis:"oda",dar:"oda"},b:"oda0",yon:{genis:"y",dar:"k"}},{a:{genis:"oda",dar:"oda"},b:"oda1",yon:{genis:"y",dar:"k"}},{a:{genis:"oda",dar:"oda"},b:"oda2",yon:{genis:"x",dar:"k"}},{a:{genis:"oda",dar:"oda"},b:"oda3",yon:{genis:"x",dar:"k"}},{a:{genis:"oda",dar:"oda"},b:"oda4",yon:{genis:"x",dar:"k"}},{a:{genis:"d",dar:"oda"},b:"spor",yon:{genis:"x",dar:"y"}},{a:{genis:"spor",dar:"spor"},b:"spor0",yon:{genis:"x",dar:"k"}},{a:{genis:"spor",dar:"spor"},b:"spor1",yon:{genis:"x",dar:"k"}},{a:{genis:"spor",dar:"spor"},b:"spor2",yon:{genis:"y",dar:"k"}},{a:{genis:"d",dar:"spor"},b:"bahce",yon:{genis:"y",dar:"y"}},{a:{genis:"bahce",dar:"bahce"},b:"bahce0",yon:{genis:"x",dar:"k"}},{a:{genis:"bahce",dar:"bahce"},b:"bahce1",yon:{genis:"x",dar:"k"}},{a:{genis:"bahce",dar:"bahce"},b:"bahce2",yon:{genis:"y",dar:"k"}},{a:{genis:"bahce",dar:"bahce"},b:"bahce3",yon:{genis:"y",dar:"k"}},{a:{genis:"d",dar:"bahce"},b:"kar",yon:{genis:"y",dar:"y"}},{a:{genis:"kar",dar:"kar"},b:"kar0",yon:{genis:"y",dar:"k"}},{a:{genis:"kar",dar:"kar"},b:"kar1",yon:{genis:"y",dar:"k"}},{a:{genis:"d",dar:"kar"},b:"masa",yon:{genis:"y",dar:"y"}},{a:{genis:"masa",dar:"masa"},b:"masa0",yon:{genis:"x",dar:"k"}},{a:{genis:"masa",dar:"masa"},b:"masa1",yon:{genis:"x",dar:"k"}},{a:{genis:"masa",dar:"masa"},b:"masa2",yon:{genis:"y",dar:"k"}},{a:{genis:"d",dar:"masa"},b:"bar",yon:{genis:"x",dar:"y"}},{a:{genis:"bar",dar:"bar"},b:"bar0",yon:{genis:"y",dar:"k"}},{a:{genis:"bar",dar:"bar"},b:"bar1",yon:{genis:"x",dar:"k"}},{a:{genis:"bar",dar:"bar"},b:"bar2",yon:{genis:"y",dar:"k"}},{a:{genis:"d",dar:"bar"},b:"salon",yon:{genis:"x",dar:"y"}},{a:{genis:"salon",dar:"salon"},b:"salon0",yon:{genis:"y",dar:"k"}},{a:{genis:"salon",dar:"salon"},b:"salon1",yon:{genis:"x",dar:"k"}},{a:{genis:"salon",dar:"salon"},b:"salon2",yon:{genis:"x",dar:"k"}},{a:{genis:"oda0"},b:"oda2",yon:{genis:"x"},kesik:1},{a:{genis:"bahce0"},b:"bahce1",yon:{genis:"y"},kesik:1},{a:{genis:"bar1"},b:"bar2",yon:{genis:"y"},kesik:1},{a:{genis:"kar0"},b:"kar1",yon:{genis:"y"},kesik:1},{a:{genis:"spor0"},b:"spor1",yon:{genis:"y"},kesik:1},{a:{genis:"masa0"},b:"masa1",yon:{genis:"y"},kesik:1},{a:{genis:"salon1"},b:"salon2",yon:{genis:"y"},kesik:1}],kume:["oda","spor","bahce","kar","masa","bar","salon"]};var gi=i=>document.querySelector(i),cn=gi("#sahne"),hi=gi("#panel"),B0=gi("#icerik"),Pi=gi("#ipucu"),Fl=new URLSearchParams(location.search),Un=Fl.has("kayit"),Ii=!Un&&(Fl.has("sakin")||matchMedia("(prefers-reduced-motion: reduce)").matches),{min:ds,max:us,abs:Pl,sin:Z1,cos:Hl,hypot:ir,exp:oo,PI:z0}=Math,fs=(i,e=0,t=1)=>ds(t,us(e,i)),lo=i=>(i=fs(i),i*i*(3-2*i)),Jn;try{Jn=new io({canvas:cn,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:Un})}catch{cn.remove(),Pi.remove();let i=gi("#yedek");throw i.src=innerWidth/innerHeight<.8?"assets/graf-dar.svg":"assets/graf.svg",i.style.display="block",new Error("WebGL yok")}Jn.setClearColor(1316121);Jn.sortObjects=!0;var rr=new ws,Pt=new wt(32,1,10,9e3),Jt=Math.tan(16*z0/180),Kt={uT:{value:0},uEkran:{value:new Ue(1,1)},uOran:{value:1},uAcilis:{value:0},uKam:{value:new U},uHiz:{value:new Ue},uGren:{value:Un?0:1}},It=ct.dugum.map((i,e)=>({...i,i:e,daire:i.tur==="daire",p:new U,v:new U,ev:new U,z:i.tur==="daire"?0:ct.kume.includes(i.id)?6:e*37%25-12,faz:e*1.7,belir:0,isik:1,uzer:0})),Yt=Object.fromEntries(It.map(i=>[i.id,i])),Ol=i=>It.filter(e=>e.ust===i),X1=i=>Ol(i).flatMap(e=>[e,...X1(e.id)]),hs=ct.kume.map(i=>Yt[i]),Fn="genis",Dn=ct.boy.genis,k0=(i,e,t)=>{let s=document.createElement("canvas");s.width=Math.ceil(i*4),s.height=Math.ceil(e*4);let r=s.getContext("2d");r.fillStyle="#000",r.fillRect(0,0,s.width,s.height),r.globalCompositeOperation="lighter",r.scale(4,4),t(r);let a=new Is(s);return a.colorSpace=ln,a.generateMipmaps=!0,a.minFilter=qn,a.magFilter=vt,a.anisotropy=8,a},Z0=(i,e,t,n,s)=>{i.save(),i.translate(t,n),i.scale(s/24,s/24);let r=new Path2D(e.d);e.dolu?(i.fillStyle="#f00",i.fill(r)):(i.strokeStyle="#f00",i.lineWidth=1.7,i.lineCap=i.lineJoin="round",i.stroke(r)),i.restore()},cs=(i,e,t,n,s="#f00")=>{i.save(),i.translate(t,n),i.fillStyle=s,i.fill(new Path2D(e[0])),i.restore()},G0="varying vec2 vP;uniform vec2 uBoy;uniform float uBuyu;void main(){vP=(uv-.5)*uBoy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position.xy*uBoy*uBuyu,0.,1.);}",ao=hs.length,q1=`precision highp float;varying vec2 vP;uniform vec2 uBoy;uniform float uT,uIsik,uBelir,uUzer,uFaz;uniform vec3 uR1,uR2;uniform sampler2D uDoku;
float cizgi(float d,float w){float a=fwidth(d);return 1.-smoothstep(w*.5,w*.5+a*1.2,abs(d));}
float dolu(float d){float a=fwidth(d);return 1.-smoothstep(-a*.6,a*.6,d);}
vec3 ton(float k){return mix(uR2,uR1,.5+.5*sin(k));}
void ust(inout vec4 c,vec3 r,float a){float o=a+c.a*(1.-a);c.rgb=o>0.?(r*a+c.rgb*c.a*(1.-a))/o:r;c.a=o;}`,Y1="c.a*=mix(.24,1.,uIsik)*uBelir;gl_FragColor=vec4(c.rgb*mix(.75,1.,uIsik),c.a);}",W0=`${q1}uniform float uKume;void main(){vec4 c=vec4(0.);vec2 k=uBoy*.5-14.;vec2 q=abs(vP)-k+15.;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-15.;
vec2 g=abs(vP+vec2(0.,4.))-k+15.;float s=length(max(g,0.))+min(max(g.x,g.y),0.)-15.;ust(c,vec3(0.),(1.-smoothstep(-5.,9.,s))*.42);ust(c,uR1,(1.-smoothstep(0.,13.,abs(d)))*.16*uUzer);
ust(c,mix(vec3(.088,.092,.108),vec3(.143,.15,.174),vP.y/(2.*k.y)+.5),dolu(d));ust(c,uR1,dolu(d)*(.06+.065*uKume+.09*uUzer));
float f=vP.x*.018+vP.y*.03-uT*.6+uFaz;ust(c,ton(f),cizgi(d+.6,.5)*(.26+.26*uKume+.42*uUzer));
float r=length(vP-vec2(-k.x+${11+ct.rs}.,0.));ust(c,uR1,exp(-pow((r-${ct.rs}.)/4.6,2.))*(.3+.08*sin(uT*.9+uFaz)+.2*uUzer));ust(c,uR1,dolu(r-${ct.rs}.)*.2);ust(c,ton(f+1.2),cizgi(r-${ct.rs}.,1.7));
vec3 t=texture2D(uDoku,vP/uBoy+.5).rgb;ust(c,mix(uR1,vec3(1.),.14),t.g);ust(c,vec3(.665,.69,.73),t.b);ust(c,vec3(1.),t.r);${Y1}`,X0=`${q1}uniform vec3 uYay[${ao}];uniform float uR,uCok;void main(){vec4 c=vec4(0.);float r=length(vP),a=atan(vP.y,vP.x),n=.5+.5*sin(uT*.6+uFaz);float w=fract((1.5707963-a+uT*.16)/6.2831853);
vec3 h=mix(mix(uR1,vec3(1.,.604,.239),smoothstep(0.,.5,abs(fract(w+.1)*2.-1.))),uR2,smoothstep(.5,1.,abs(fract(w+.1)*2.-1.)));float ara=1.;
if(uCok>.5){float s=w*${ao}.;int j=int(floor(s));for(int i=0;i<${ao};i++)if(i==j)h=uYay[i];float e=min(fract(s),1.-fract(s))*6.2831853/${ao}.*uR;ara=smoothstep(3.,4.5,e);}
ust(c,h,exp(-pow((r-uR)/13.,2.))*(.24+.06*n+.12*uUzer));ust(c,h,exp(-pow((r-uR)/34.,2.))*.075);ust(c,vec3(1.),cizgi(r-uR-13.,.5)*.1);
ust(c,mix(vec3(.088,.092,.108),vec3(.15,.157,.18),vP.y/(2.*uR)+.5),dolu(r-uR));ust(c,h,cizgi(r-uR,3.4)*ara);ust(c,vec3(1.),texture2D(uDoku,vP/uBoy+.5).r);${Y1}`,Dl=new si(1,1),Il=i=>{let e=new Ge;return e.setStyle(i,ln),new U(e.r,e.g,e.b)};for(let i of It){let e,t,n;i.yw=i.daire?i.r+14:i.w/2,i.yust=i.yalt=i.daire?i.r+14:ct.h/2,i.daire?(e=t=(i.r+70)*2,n=s=>{i.alt?(cs(s,i.yazi,(e-i.yazi[1])/2,t/2-3),cs(s,i.alt,(e-i.alt[1])/2,t/2+27)):cs(s,i.yazi,(e-i.yazi[1])/2,t/2+10.5)}):(e=i.w+28,t=ct.h+28,n=s=>{let a=t/2,l=36+ct.rs*2;if(Z0(s,i.simge,25+ct.rs-9,a-9,18),cs(s,i.yazi,l,a-2.6),cs(s,i.alt,l,a+15.4,"#00f"),i.rozet){let o=i.rozet[1]+18,c=14+i.w-o-11;s.beginPath(),s.roundRect(c,a-12.5,o,25,7.5),s.fillStyle="rgb(0,40,0)",s.fill(),s.lineWidth=1,s.strokeStyle="rgb(0,60,0)",s.stroke(),cs(s,i.rozet,c+9,a+4.5,"#0f0")}}),i.u={uT:Kt.uT,uBoy:{value:new Ue(e,t)},uBuyu:{value:1},uIsik:{value:1},uBelir:{value:0},uUzer:{value:0},uFaz:{value:i.faz},uR1:{value:Il(i.renk[0])},uR2:{value:Il(i.renk[1])},uDoku:{value:k0(e,t,n)}},i.daire?Object.assign(i.u,{uYay:{value:hs.map(s=>Il(s.renk[0]))},uR:{value:i.r},uCok:{value:i.id==="d"?1:0}}):i.u.uKume={value:i.kume===i.id?1:0},i.m=new Rt(Dl,new Ct({uniforms:i.u,vertexShader:G0,fragmentShader:i.daire?X0:W0,transparent:!0,depthTest:!1,depthWrite:!1})),i.m.renderOrder=10+i.i,i.m.frustumCulled=!1,rr.add(i.m)}var er=56,Bl=new _n,J1=new Float32Array((er+1)*6),K1=[];for(let i=0;i<=er;i++)if(J1.set([i/er,-1,0,i/er,1,0],i*6),i<er){let e=i*2;K1.push(e,e+1,e+2,e+1,e+3,e+2)}Bl.setAttribute("position",new kt(J1,3));Bl.setIndex(K1);var q0=`uniform vec3 uA,uB,uC,uE;uniform vec2 uEkran;uniform float uOran;varying float vK,vS;varying vec3 vW;
vec3 bz(float t){float u=1.-t;return u*u*u*uA+3.*u*u*t*uC+3.*u*t*t*uE+t*t*t*uB;}void main(){float t=position.x;vec3 w=bz(t);vW=w;vK=t;vS=position.y;mat4 m=projectionMatrix*viewMatrix;vec4 a=m*vec4(w,1.),b=m*vec4(bz(t+.01),1.),z=m*vec4(bz(t-.01),1.);
vec2 d=normalize((b.xy/b.w-z.xy/z.w)*uEkran+1e-5);a.xy+=vec2(-d.y,d.x)*position.y*9.*uOran/uEkran*2.*a.w;gl_Position=a;}`,Y0=`precision highp float;varying float vK,vS;varying vec3 vW;uniform vec3 uA,uB,uR1,uR2;uniform vec4 uKa,uKb;uniform float uT,uCiz,uIsik,uVur,uFaz,uHizi,uAkis,uKesik,uBoyu;
bool ic(vec3 m,vec4 k){vec2 q=abs(vW.xy-m.xy);return k.z>.5?length(q)<k.x:max(q.x-k.x,q.y-k.y)<0.;}
void main(){if(vK>uCiz||ic(uA,uKa)||ic(uB,uKb))discard;float s=abs(vS)*9.,c=1.-smoothstep(.5,1.35,s);
if(uKesik>.5){gl_FragColor=vec4(uR1,c*.4*step(.42,fract(vK*uBoyu/12.))*uAkis*mix(.2,1.,uIsik));return;}
float f=fract(uT*uHizi+uFaz)*1.7-.1,b=(f-vK)*uBoyu,q=exp(-(b*b+s*s*7.)*.011),o=exp(-(b*b*.5+s*s)*.16),z=b>0.?exp(-b*.022)*c:0.;q*=uAkis;o*=uAkis;z*=uAkis;
float uc=exp(-abs(uCiz-vK)*40.)*step(uCiz,.999)*c;float a=c*(.56+.4*uVur)+q*.42+o+z*.6+uc;gl_FragColor=vec4(mix(mix(uR1,uR2,vK*.3),vec3(1.),clamp(o*1.1+uc*.6+z*.25,0.,1.)),min(a,1.)*mix(.18,1.,uIsik));}`,$1=i=>new Je(i.daire?i.r+1:i.w/2-1,i.daire?0:ct.h/2-1,i.daire?1:0,0),j1=ct.bag.map((i,e)=>{let t=Yt[i.b],n={uT:Kt.uT,uEkran:Kt.uEkran,uOran:Kt.uOran,uA:{value:new U},uB:{value:t.p},uC:{value:new U},uE:{value:new U},uR1:t.u.uR1,uR2:t.u.uR2,uKa:{value:new Je},uKb:{value:$1(t)},uCiz:{value:0},uIsik:{value:1},uVur:{value:0},uAkis:{value:0},uFaz:{value:e*.618%1},uHizi:{value:.11+e*7%5*.014},uKesik:{value:i.kesik?1:0},uBoyu:{value:100}},s=new Rt(Bl,new Ct({uniforms:n,vertexShader:q0,fragmentShader:Y0,transparent:!0,depthTest:!1,depthWrite:!1,side:an}));return s.frustumCulled=!1,s.renderOrder=5,rr.add(s),{g:i,a:t,b:t,u:n,m:s}}),J0=()=>{for(let i of j1){let e=Yt[i.g.a[Fn]];i.m.visible=!!e,e&&(i.a=e,i.yon=i.g.yon[Fn],i.u.uA.value=e.p,i.u.uKa.value=$1(e))}};{let i=new Rt(new si(2,2),new Ct({uniforms:Kt,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vN;void main(){vN=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;varying vec2 vN;uniform float uT,uAcilis,uOran,uGren;uniform vec2 uEkran;uniform vec3 uKam;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.;a*=.5;}return s;}
void main(){float o=uEkran.x/uEkran.y;vec2 w=uKam.xy+vN*vec2(o,1.)*${Jt.toFixed(5)}*(uKam.z+140.);vec2 q=(uKam.xy*.55+vN*vec2(o,1.)*(420.+uKam.z*.09))*.0021;float t=uT*.012;
vec2 e=vec2(fbm(q+vec2(t,0.)),fbm(q+vec2(4.2,-t*1.3)));float d=fbm(q*1.15+e*1.7+vec2(-t,t*.6));d=smoothstep(.34,.86,d);
vec3 c=vec3(.074,.078,.089)+vec3(.115,.119,.13)*d*(.55+.45*e.x)*uGren;c*=1.-.3*uGren*dot(vN*vec2(.75,.85),vN*vec2(.75,.85));
float a=64.,px=2.*${Jt.toFixed(5)}*(uKam.z+140.)/uEkran.y;vec2 g=abs((fract(w/a)-.5)*a);float k=max(max(g.x-2.6,g.y-.1),0.),l=max(max(g.y-2.6,g.x-.1),0.);c+=vec3(.8,.83,.88)*(1.-smoothstep(0.,px*1.3,min(k,l)))*.3*smoothstep(5.,1.6,px*uOran);
c+=(h(gl_FragCoord.xy+fract(uT)*71.)-.5)*.018*uGren;gl_FragColor=vec4(max(c,0.)*uAcilis,1.);}`}));i.frustumCulled=!1,i.renderOrder=0,rr.add(i)}{let e=new Fs;e.index=Dl.index,e.setAttribute("position",Dl.attributes.position);let t=new Float32Array(440),n=9,s=()=>(n=n*16807%2147483647)/2147483647;for(let a=0;a<110;a++)t.set([(s()-.5)*1900,(s()-.5)*1500,s()*520-200,s()],a*4);e.setAttribute("aY",new Vs(t,4)),e.instanceCount=110;let r=new Rt(e,new Ct({uniforms:Kt,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`attribute vec4 aY;uniform float uT,uOran;uniform vec2 uEkran,uHiz;varying vec2 vP;varying float vA;
void main(){vec3 w=aY.xyz+vec3(sin(uT*.07+aY.w*40.),cos(uT*.06+aY.w*70.),0.)*26.;vec4 c=projectionMatrix*viewMatrix*vec4(w,1.);float b=(1.6+aY.w*1.8)*uOran;float z=length(uHiz);vec2 y=z>.01?uHiz/z:vec2(1.,0.);float u=min(z*.35,16.)*uOran;
vP=position.xy*2.;vec2 k=y*position.x*(b+u)+vec2(-y.y,y.x)*position.y*b;c.xy+=k/uEkran*2.*c.w;gl_Position=c;vA=(.12+.3*aY.w)*(.6+.4*sin(uT*.5+aY.w*60.))*b/(b+u*.5);}`,fragmentShader:"precision highp float;varying vec2 vP;varying float vA;uniform float uAcilis;void main(){float d=length(vP);gl_FragColor=vec4(.78,.82,.87,(1.-smoothstep(.2,1.,d))*vA*uAcilis);}"}));r.frustumCulled=!1,r.renderOrder=2,Un||rr.add(r)}var _t={x:0,y:0,z:1600},Dt={x:0,y:0,z:1600},G1={x:0,y:0,z:0},fi=1600,qt=1,Ut=1,sr=1,K0=()=>{let[i,e]=Dn,t=$0();for(let n of It){let s=n[Fn];n.ev.set(s[0]-t[0],t[1]-s[1],n.z)}J0(),tr.x=i/2-t[0],tr.y=t[1]-e/2},$0=()=>Yt.d[Fn],tr={x:0,y:0},ps=()=>({x:tr.x,y:Fn==="dar"?tr.y+Dn[1]/2-fi*Jt:tr.y,z:fi});function co(){qt=innerWidth,Ut=innerHeight;let i=ds(devicePixelRatio||1,2);Jn.setPixelRatio(i),Jn.setSize(qt,Ut,!1),Kt.uOran.value=i,Kt.uEkran.value.set(qt*i,Ut*i),Pt.aspect=qt/Ut,Pt.updateProjectionMatrix();let e=qt/Ut<.8?"dar":"genis",t=!co.oldu;if(e!==Fn||t){Fn=e,Dn=ct.boy[e],K0();for(let n of It)n.p.copy(n.ev)}fi=Fn==="dar"?Dn[0]/2/(Jt*Pt.aspect)*1.02:us(Dn[1]/2/Jt,Dn[0]/2/(Jt*Pt.aspect))*1.03,!pi&&Qi!=="acilis"&&!t&&Nn(ps()),co.oldu=!0}var Nn=(i,e=1)=>{_t.x=i.x,_t.y=i.y,_t.z=i.z,sr=e},Nl=(i,e)=>{let t=hi.classList.contains("acik")?hi.getBoundingClientRect():null,n=t&&t.width>qt*.7,s=t&&!n?qt-(qt-t.left):qt,r=n?t.top:Ut,a=i.id==="v"||i.id==="d"&&Fn==="dar"?[i]:[i,...Ol(i.id)],l=ds(...a.map(Q=>Q.ev.x-Q.yw)),o=us(...a.map(Q=>Q.ev.x+Q.yw)),c=ds(...a.map(Q=>Q.ev.y-Q.yalt)),u=us(...a.map(Q=>Q.ev.y+Q.yust)),m=us(fi*e,us((o-l+44)/s,(u-c+60)/r)*Ut/2/Jt),h=m*Jt/(Ut/2);return{x:(l+o)/2+(qt-s)/2*h,y:(c+u)/2-(Ut-r)/2*h,z:m}},pi=null,mi=null,Xt=-1,Qi="acilis",Pn=0,js=i=>i.replace(/[&<>"]/g,e=>`&#${e.charCodeAt(0)};`);function ms(i,e){if(pi=i,Xt=-1,Pn=0,Pi.classList.remove("acik"),Qi==="acilis"&&kl(),!i){hi.classList.remove("acik"),Nn(ps());return}let t=Ol(i.id);hi.style.setProperty("--r1",i.renk[0]),B0.innerHTML=`<h1>${js(i.ad)}</h1><p>${js(i.detay)}</p>${t.length?`<ul>${t.map(n=>`<li><button data-git="${n.id}"><b>${js(n.ad)}</b>${js(n.detay)}</button></li>`).join("")}</ul>`:""}${i.adres||i.ust?`<div class="alt">${i.adres?`<a href="${i.adres}" target="_blank" rel="noopener">GitHub’da aç</a>`:""}${i.ust?`<button data-git="${i.ust}">${js(Yt[i.ust].ad)}</button>`:""}</div>`:""}`,hi.scrollTop=0,hi.classList.add("acik"),Nn(Nl(i,i.id==="v"||i.id==="d"?.8:ct.kume.includes(i.id)?.6:.46)),e==="klavye"&&gi("#kapat").focus({preventScroll:!0})}hi.addEventListener("click",i=>{let e=i.target.closest("[data-git]");e&&ms(Yt[e.dataset.git],i.detail===0?"klavye":"")});var eu=null,tu=()=>{let i=hi.contains(document.activeElement);ms(null),i&&eu?.focus({preventScroll:!0})};gi("#kapat").onclick=tu;addEventListener("keydown",i=>{i.key==="Escape"&&pi&&tu()});for(let i of It){let e=document.createElement("button");e.textContent=i.ad,e.onfocus=()=>{mi=i},e.onblur=()=>{mi=null},e.onclick=()=>{eu=e,ms(i,"klavye")},gi("#liste").append(e)}var zl=(i,e,t=0)=>{let n=(Pt.position.z-t)*Jt;return{x:Pt.position.x+(i/qt*2-1)*n*Pt.aspect,y:Pt.position.y-(e/Ut*2-1)*n}},nu=(i,e)=>{let t=null;for(let n of It){if(n.belir<.6)continue;let s=zl(i,e,n.p.z),r=s.x-n.p.x,a=s.y-n.p.y;(n.daire?ir(r,a)<n.yw:Pl(r)<n.yw+3&&a<n.yust+3&&a>-n.yalt-3)&&(t=n)}return t},Yn=new Map,Nt=null,Ht=null,nr=0,iu=()=>{Pn=0,Qi==="acilis"&&kl(),Xt>=0&&(Xt=-1,Nn({...Dt,z:Dt.z}))};cn.addEventListener("pointerdown",i=>{if(cn.setPointerCapture(i.pointerId),Yn.set(i.pointerId,{x:i.clientX,y:i.clientY}),iu(),Yn.size===1){let e=nu(i.clientX,i.clientY);if(Ht={x:i.clientX,y:i.clientY,t:performance.now(),d:e,oynadi:!1},e){let t=zl(i.clientX,i.clientY,e.p.z);Nt={d:e,dx:e.p.x-t.x,dy:e.p.y-t.y,x:e.p.x,y:e.p.y}}}else{Nt=null,Ht=null;let[e,t]=[...Yn.values()];nr=ir(e.x-t.x,e.y-t.y)}});cn.addEventListener("pointermove",i=>{let e=Yn.get(i.pointerId);if(!e){i.pointerType!=="touch"&&(mi=nu(i.clientX,i.clientY),cn.classList.toggle("uzer",!!mi));return}let t=i.clientX-e.x,n=i.clientY-e.y,s=[...Yn.values()].map(a=>({...a}));e.x=i.clientX,e.y=i.clientY,Pn=0,Ht&&ir(i.clientX-Ht.x,i.clientY-Ht.y)>5&&!Ht.oynadi&&(Ht.oynadi=!0,cn.classList.add("tut"),Pi.classList.remove("acik"));let r=Pt.position.z*Jt/(Ut/2);if(Yn.size===2){let[a,l]=[...Yn.values()],o=ir(a.x-l.x,a.y-l.y),c=(a.x+l.x)/2,u=(a.y+l.y)/2;_t.x-=(c-(s[0].x+s[1].x)/2)*r,_t.y+=(u-(s[0].y+s[1].y)/2)*r,nr&&ru(nr/o,c,u),nr=o,sr=5,Pi.classList.remove("acik")}else if(Nt){if(Ht?.oynadi){let a=zl(i.clientX,i.clientY,Nt.d.p.z);Nt.x=a.x+Nt.dx,Nt.y=a.y+Nt.dy}}else Ht?.oynadi&&(_t.x=fs(_t.x-t*r,-Dn[0]*.75,Dn[0]*.75),_t.y=fs(_t.y+n*r,-Dn[1]*.75,Dn[1]*.75),sr=5)});var su=i=>{Yn.delete(i.pointerId)&&(cn.classList.remove("tut"),nr=0,Ht&&!Ht.oynadi&&i.type==="pointerup"&&(Ht.d?ms(Ht.d):pi&&ms(null)),Nt=null,Ht=null,i.pointerType==="touch"&&(mi=null))};cn.addEventListener("pointerup",su);cn.addEventListener("pointercancel",su);cn.addEventListener("pointerleave",()=>{Yn.size||(mi=null)});function ru(i,e,t){let n=fs(_t.z*i,fi*.22,fi*1.7),s=n/_t.z,r=(e/qt*2-1)*Jt*Pt.aspect,a=-(t/Ut*2-1)*Jt;_t.x+=r*_t.z*(1-s),_t.y+=a*_t.z*(1-s),_t.z=n}cn.addEventListener("wheel",i=>{i.preventDefault(),iu(),Pi.classList.remove("acik"),ru(oo(fs(i.deltaY*(i.deltaMode?30:1),-240,240)*.0016),i.clientX,i.clientY),sr=2.4},{passive:!1});var Hi=0,di=0,kl=()=>{Qi="serbest",di=99,Kt.uAcilis.value=1,Nn(ps())};function j0(i){Qi==="acilis"?(di+=i,Kt.uAcilis.value=lo(di/2.2),di>1.9&&Nn(ps(),.55),di>6&&(Qi="serbest",Pn=Un?99:22,Un||Pi.classList.add("acik"))):!pi&&!Ii&&(Pn+=i,Xt<0&&Pn>30?(Xt=0,Pn=0,Nn(Nl(hs[0],.62),.4)):Xt>=0&&Pn>(Un?1.9:5.5)&&(Pn=0,++Xt>=hs.length?(Xt=-1,Nn(ps(),.4),Pn=-15):Nn(Nl(hs[Xt],.62),.4)))}var W1=i=>i.id==="v"?.5:i.kume===i.id&&!ct.kume.includes(i.id)?2.1:ct.kume.includes(i.id)?2.7+ct.kume.indexOf(i.id)*.12:3.3+ct.kume.indexOf(i.kume)*.12+ +i.id.slice(-1)*.09,e3=(i,e,t,n,s)=>{let r=1+2*s*n,a=1/(r+s*s*n*n);return[(r*i+s*e+s*s*n*n*t)*a,(e+s*n*n*(t-i))*a]};function Ul(i){Hi+=i,Kt.uT.value=Hi,j0(i);let e=2.1*Math.sqrt(sr)*1.5,t=Dt.x,n=Dt.y;for(let o of["x","y","z"])[Dt[o],G1[o]]=Ii?[_t[o],0]:e3(Dt[o],G1[o],_t[o],e,i);Pt.position.set(Dt.x+(Ii||Un?0:Z1(Hi*.11)*5),Dt.y+(Ii||Un?0:Hl(Hi*.09)*4),Dt.z),Kt.uKam.value.copy(Pt.position);let s=Dt.z*Jt/(Ut/2);Kt.uHiz.value.set((t-Dt.x)/s,(n-Dt.y)/s).multiplyScalar(i?1/60/i:0);let r=pi||Qi!=="acilis"&&mi||(Xt>=0?hs[Xt]:null),a=r&&r.id!=="v"?new Set([r.id,r.ust,Yt[r.ust]?.ust,"v",...X1(r.id).map(o=>o.id)]):null,l=1-oo(-i*5);for(let o of It){o.isik+=((a&&!a.has(o.id)?0:1)-o.isik)*l,o.uzer+=((o===mi||o===pi?1:0)-o.uzer)*(1-oo(-i*10));let c=W1(o),u=fs((di-c)/.9);o.belir=lo(u*1.4);let m=u>=1?1:1-.16*oo(-5*u)*Hl(9*u);o.u.uBuyu.value=m*(1+.025*o.uzer),o.u.uBelir.value=o.belir,o.u.uIsik.value=o.isik,o.u.uUzer.value=o.uzer;let h=Yt[o.ust],Q=h?h.daire?.3:.85:0,g=Ii?0:1,M=o.ev.x+(h?(h.p.x-h.ev.x)*Q:0)+Z1(Hi*.55+o.faz)*1.6*g,f=o.ev.y+(h?(h.p.y-h.ev.y)*Q:0)+Hl(Hi*.47+o.faz*1.3)*2*g;Nt?.d===o&&Ht?.oynadi?(o.v.x=(Nt.x-o.p.x)*14,o.v.y=(Nt.y-o.p.y)*14):(o.v.x+=((M-o.p.x)*46-o.v.x*8.5)*i,o.v.y+=((f-o.p.y)*46-o.v.y*8.5)*i)}for(let o=0;o<It.length;o++)for(let c=o+1;c<It.length;c++){let u=It[o],m=It[c],h=u.p.x,Q=u.p.y+(u.yust-u.yalt)/2,g=m.p.x,M=m.p.y+(m.yust-m.yalt)/2,f=u.yw+m.yw+5-Pl(h-g),p=(u.yust+u.yalt+m.yust+m.yalt)/2+5-Pl(Q-M);if(f<=0||p<=0)continue;let b=Nt?.d===u?0:1,L=Nt?.d===m?0:1;if(f<p){let T=Math.sign(h-g||1)*f*120*i;u.v.x+=T*b,m.v.x-=T*L}else{let T=Math.sign(Q-M||1)*p*120*i;u.v.y+=T*b,m.v.y-=T*L}}for(let o of It)o.p.x+=o.v.x*i,o.p.y+=o.v.y*i,o.p.z=o.ev.z,o.m.position.set(o.p.x,o.p.y,o.p.z);for(let{a:o,b:c,u,yon:m,g:h,m:Q}of j1){if(!Q.visible)continue;let g=W1(c)-.8,M=o.p,f=c.p,p=(M.x+f.x)/2,b=(M.y+f.y)/2;u.uCiz.value=h.kesik?1:lo((di-g)/1.1),u.uAkis.value=lo((di-g-1.4)/1.4)*(Ii&&!h.kesik?0:1),u.uBoyu.value=ir(M.x-f.x,M.y-f.y)*1.08,m==="x"?(u.uC.value.set(p,M.y,M.z),u.uE.value.set(p,f.y,f.z)):m==="y"?(u.uC.value.set(M.x,b,M.z),u.uE.value.set(f.x,b,f.z)):(u.uC.value.set(M.x,f.y,M.z),u.uE.value.set(M.x,f.y,f.z));let L=ds(o.isik,c.isik);u.uIsik.value=L;let T=a&&a.has(o.id)&&a.has(c.id)?1:0;u.uVur.value+=(T-u.uVur.value)*l}Jn.render(rr,Pt)}addEventListener("resize",co);co();Ii?(Object.assign(Dt,ps()),kl(),Pi.classList.add("acik")):(Object.assign(Dt,{x:Yt.v.ev.x,y:Yt.v.ev.y,z:fi*1.9}),Nn({x:Yt.v.ev.x,y:Yt.v.ev.y,z:fi*(Fn==="dar"?.8:.42)},.75));if(Un)globalThis.graf={adim:Ul,D:It,get tur(){return Xt},get T(){return Hi}};else{let i=0,e=t=>{let n=ds((t-(i||t))/1e3,.1);i=t;let s=Math.ceil(n/.02)||1;if(s>1)for(let r=1;r<s;r++)t3(n/s);Ul(n/s),requestAnimationFrame(e)};requestAnimationFrame(e)}function t3(i){let e=Jn.render;Jn.render=()=>{};try{Ul(i)}finally{Jn.render=e}}Fl.has("dene")&&(globalThis.graf={D:It,sec:ms,bul:Yt,kam:Pt,get tur(){return Xt},get secili(){return pi},get durum(){return Qi},ekran:i=>{let e=i.p.clone().project(Pt);return[(e.x+1)/2*qt,(1-e.y)/2*Ut]}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
