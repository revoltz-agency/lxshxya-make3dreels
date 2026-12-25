(()=>{var Bl=0,va=1,Ol=2;var xr=1,gl=2,an=3,_n=0,wt=1,It=2,Mn=0,Kn=1,ba=2,_a=3,ya=4,Wl=5,Ln=100,zl=101,Vl=102,Hl=103,Gl=104,ql=200,Xl=201,Yl=202,Zl=203,rs=204,ss=205,Jl=206,$l=207,Kl=208,jl=209,Ql=210,ec=211,tc=212,nc=213,ic=214,Ps=0,Rs=1,ks=2,jn=3,Is=4,Ds=5,Fs=6,Ls=7,Sa=0,rc=1,sc=2,En=0,oc=1,ac=2,lc=3,cc=4,hc=5,uc=6,fc=7;var Ta=300,ii=301,ri=302,Us=303,Ns=304,Mr=306,os=1e3,Fn=1001,as=1002,Ht=1003,dc=1004;var Er=1005;var $t=1006,Bs=1007;var Wn=1008;var en=1009,xa=1010,Ma=1011,Li=1012,Os=1013,zn=1014,ln=1015,Ui=1016,gs=1017,Ws=1018,Ni=1020,Ea=35902,Aa=35899,Ca=1021,wa=1022,Gt=1023,wi=1026,Bi=1027,Pa=1028,zs=1029,Ra=1030,Vs=1031;var Hs=1033,Ar=33776,Cr=33777,wr=33778,Pr=33779,Gs=35840,qs=35841,Xs=35842,Ys=35843,Zs=36196,Js=37492,$s=37496,Ks=37808,js=37809,Qs=37810,eo=37811,to=37812,no=37813,io=37814,ro=37815,so=37816,oo=37817,ao=37818,lo=37819,co=37820,ho=37821,uo=36492,fo=36494,po=36495,mo=36283,vo=36284,bo=36285,_o=36286;var $i=2300,ls=2301,is=2302,aa=2400,la=2401,ca=2402;var pc=3200,mc=3201;var ka=0,vc=1,An="",At="srgb",Qn="srgb-linear",Ki="linear",Je="srgb";var $n=7680;var ha=519,bc=512,_c=513,yc=514,Ia=515,Sc=516,Tc=517,xc=518,Mc=519,ua=35044;var Da="300 es",Jt=2e3,ji=2001;var yn=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bo=Math.PI/180,cs=180/Math.PI;function Rr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yt[e&255]+yt[e>>8&255]+yt[e>>16&255]+yt[e>>24&255]+"-"+yt[t&255]+yt[t>>8&255]+"-"+yt[t>>16&15|64]+yt[t>>24&255]+"-"+yt[n&63|128]+yt[n>>8&255]+"-"+yt[n>>16&255]+yt[n>>24&255]+yt[i&255]+yt[i>>8&255]+yt[i>>16&255]+yt[i>>24&255]).toLowerCase()}function He(e,t,n){return Math.max(t,Math.min(n,e))}function cu(e,t){return(e%t+t)%t}function Oo(e,t,n){return(1-n)*e+n*t}function qi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Rt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var We=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=He(this.x,t.x,n.x),this.y=He(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=He(this.x,t,n),this.y=He(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(He(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(t=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=r}static slerpFlat(t,n,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],f=s[o+0],m=s[o+1],y=s[o+2],S=s[o+3];if(a===0){t[n+0]=c,t[n+1]=l,t[n+2]=h,t[n+3]=u;return}if(a===1){t[n+0]=f,t[n+1]=m,t[n+2]=y,t[n+3]=S;return}if(u!==S||c!==f||l!==m||h!==y){let d=1-a,p=c*f+l*m+h*y+u*S,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let M=Math.sqrt(_),T=Math.atan2(M,p*v);d=Math.sin(d*T)/M,a=Math.sin(a*T)/M}let b=a*v;if(c=c*d+f*b,l=l*d+m*b,h=h*d+y*b,u=u*d+S*b,d===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[n]=c,t[n+1]=l,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],f=s[o+1],m=s[o+2],y=s[o+3];return t[n]=a*y+h*u+c*m-l*f,t[n+1]=c*y+h*f+l*u-a*m,t[n+2]=l*y+h*m+a*f-c*u,t[n+3]=h*y-a*u-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,r){return this._x=t,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),f=c(i/2),m=c(r/2),y=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*m*y,this._y=l*m*u-f*h*y,this._z=l*h*y+f*m*u,this._w=l*h*u-f*m*y;break;case"YXZ":this._x=f*h*u+l*m*y,this._y=l*m*u-f*h*y,this._z=l*h*y-f*m*u,this._w=l*h*u+f*m*y;break;case"ZXY":this._x=f*h*u-l*m*y,this._y=l*m*u+f*h*y,this._z=l*h*y+f*m*u,this._w=l*h*u-f*m*y;break;case"ZYX":this._x=f*h*u-l*m*y,this._y=l*m*u+f*h*y,this._z=l*h*y-f*m*u,this._w=l*h*u+f*m*y;break;case"YZX":this._x=f*h*u+l*m*y,this._y=l*m*u+f*h*y,this._z=l*h*y-f*m*u,this._w=l*h*u-f*m*y;break;case"XZY":this._x=f*h*u-l*m*y,this._y=l*m*u-f*h*y,this._z=l*h*y+f*m*u,this._w=l*h*u+f*m*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],c=n[9],l=n[2],h=n[6],u=n[10],f=i+a+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(s-l)*m,this._z=(o-r)*m}else if(i>a&&i>u){let m=2*Math.sqrt(1+i-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-i-u);this._w=(s-l)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-i-a);this._w=(o-r)/m,this._x=(s+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,r=t._y,s=t._z,o=t._w,a=n._x,c=n._y,l=n._z,h=n._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-n;return this._w=m*o+n*this._w,this._x=m*i+n*this._x,this._y=m*r+n*this._y,this._z=m*s+n*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-n)*h)/l,f=Math.sin(n*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(n),s*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(vl.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(vl.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*i),h=2*(a*n-s*r),u=2*(s*i-o*n);return this.x=n+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=He(this.x,t.x,n.x),this.y=He(this.y,t.y,n.y),this.z=He(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=He(this.x,t,n),this.y=He(this.y,t,n),this.z=He(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,r=t.y,s=t.z,o=n.x,a=n.y,c=n.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return go.copy(this).projectOnVector(t),this.sub(go)}reflect(t){return this.sub(go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(He(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return n*n+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let r=Math.sin(n)*t;return this.x=r*Math.sin(i),this.y=Math.cos(n)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},go=new O,vl=new Sn,Ue=class e{constructor(t,n,i,r,s,o,a,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,c,l)}set(t,n,i,r,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=n,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],m=i[5],y=i[8],S=r[0],d=r[3],p=r[6],v=r[1],_=r[4],b=r[7],M=r[2],T=r[5],w=r[8];return s[0]=o*S+a*v+c*M,s[3]=o*d+a*_+c*T,s[6]=o*p+a*b+c*w,s[1]=l*S+h*v+u*M,s[4]=l*d+h*_+u*T,s[7]=l*p+h*b+u*w,s[2]=f*S+m*v+y*M,s[5]=f*d+m*_+y*T,s[8]=f*p+m*b+y*w,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return n*o*h-n*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*s,m=l*s-o*c,y=n*u+i*f+r*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/y;return t[0]=u*S,t[1]=(r*l-h*i)*S,t[2]=(a*i-r*o)*S,t[3]=f*S,t[4]=(h*n-r*c)*S,t[5]=(r*s-a*n)*S,t[6]=m*S,t[7]=(i*c-l*n)*S,t[8]=(o*n-i*s)*S,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(Wo.makeScale(t,n)),this}rotate(t){return this.premultiply(Wo.makeRotation(-t)),this}translate(t,n){return this.premultiply(Wo.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wo=new Ue;function Fa(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Qi(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Ec(){let e=Qi("canvas");return e.style.display="block",e}var bl={};function Pi(e){e in bl||(bl[e]=!0,console.warn(e))}function Ac(e,t,n){return new Promise(function(i,r){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:r();break;case e.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}var _l=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hu(){let e={enabled:!0,workingColorSpace:Qn,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Je&&(r.r=bn(r.r),r.g=bn(r.g),r.b=bn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Je&&(r.r=Ci(r.r),r.g=Ci(r.g),r.b=Ci(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===An?Ki:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Pi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Pi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Qn]:{primaries:t,whitePoint:i,transfer:Ki,toXYZ:_l,fromXYZ:yl,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:t,whitePoint:i,transfer:Je,toXYZ:_l,fromXYZ:yl,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),e}var qe=hu();function bn(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ci(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var pi,hs=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{pi===void 0&&(pi=Qi("canvas")),pi.width=t.width,pi.height=t.height;let r=pi.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=pi}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Qi("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=bn(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(bn(n[i]/255)*255):n[i]=bn(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},uu=0,Ri=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=Rr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(zo(r[o].image)):s.push(zo(r[o]))}else s=zo(r);i.url=s}return n||(t.images[this.uuid]=i),i}};function zo(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?hs.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fu=0,Vo=new O,kt=class e extends yn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Fn,r=Fn,s=$t,o=Wn,a=Gt,c=en,l=e.DEFAULT_ANISOTROPY,h=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Rr(),this.name="",this.source=new Ri(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vo).x}get height(){return this.source.getSize(Vo).y}get depth(){return this.source.getSize(Vo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ta)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case os:t.x=t.x-Math.floor(t.x);break;case Fn:t.x=t.x<0?0:1;break;case as:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case os:t.y=t.y-Math.floor(t.y);break;case Fn:t.y=t.y<0?0:1;break;case as:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=Ta;kt.DEFAULT_ANISOTROPY=1;var at=class e{constructor(t=0,n=0,i=0,r=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,r){return this.x=t,this.y=n,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,r,s,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],m=c[5],y=c[9],S=c[2],d=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-S)<.01&&Math.abs(y-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+S)<.1&&Math.abs(y+d)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(l+1)/2,b=(m+1)/2,M=(p+1)/2,T=(h+f)/4,w=(u+S)/4,P=(y+d)/4;return _>b&&_>M?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=T/i,s=w/i):b>M?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=T/r,s=P/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=w/s,r=P/s),this.set(i,r,s,n),this}let v=Math.sqrt((d-y)*(d-y)+(u-S)*(u-S)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(d-y)/v,this.y=(u-S)/v,this.z=(f-h)/v,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=He(this.x,t.x,n.x),this.y=He(this.y,t.y,n.y),this.z=He(this.z,t.z,n.z),this.w=He(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=He(this.x,t,n),this.y=He(this.y,t,n),this.z=He(this.z,t,n),this.w=He(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(He(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},us=class extends yn{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new at(0,0,t,n),this.scissorTest=!1,this.viewport=new at(0,0,t,n);let r={width:t,height:n,depth:i.depth},s=new kt(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},t.textures[n].image);this.textures[n].source=new Ri(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends us{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},er=class extends kt{constructor(t=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fs=class extends kt{constructor(t=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class{constructor(t=new O(1/0,1/0,1/0),n=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Xt.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Xt.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Xt.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xt):Xt.fromBufferAttribute(s,o),Xt.applyMatrix4(t.matrixWorld),this.expandByPoint(Xt);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Br.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Br.copy(i.boundingBox)),Br.applyMatrix4(t.matrixWorld),this.union(Br)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xt),Xt.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xi),Or.subVectors(this.max,Xi),mi.subVectors(t.a,Xi),vi.subVectors(t.b,Xi),bi.subVectors(t.c,Xi),Cn.subVectors(vi,mi),wn.subVectors(bi,vi),Xn.subVectors(mi,bi);let n=[0,-Cn.z,Cn.y,0,-wn.z,wn.y,0,-Xn.z,Xn.y,Cn.z,0,-Cn.x,wn.z,0,-wn.x,Xn.z,0,-Xn.x,-Cn.y,Cn.x,0,-wn.y,wn.x,0,-Xn.y,Xn.x,0];return!Ho(n,mi,vi,bi,Or)||(n=[1,0,0,0,1,0,0,0,1],!Ho(n,mi,vi,bi,Or))?!1:(gr.crossVectors(Cn,wn),n=[gr.x,gr.y,gr.z],Ho(n,mi,vi,bi,Or))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xt).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xt).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fn=[new O,new O,new O,new O,new O,new O,new O,new O],Xt=new O,Br=new Un,mi=new O,vi=new O,bi=new O,Cn=new O,wn=new O,Xn=new O,Xi=new O,Or=new O,gr=new O,Yn=new O;function Ho(e,t,n,i,r){for(let s=0,o=e.length-3;s<=o;s+=3){Yn.fromArray(e,s);let a=r.x*Math.abs(Yn.x)+r.y*Math.abs(Yn.y)+r.z*Math.abs(Yn.z),c=t.dot(Yn),l=n.dot(Yn),h=i.dot(Yn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var du=new Un,Yi=new O,Go=new O,ei=class{constructor(t=new O,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):du.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yi.subVectors(t,this.center);let n=Yi.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Yi,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yi.copy(t.center).add(Go)),this.expandByPoint(Yi.copy(t.center).sub(Go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},dn=new O,qo=new O,Wr=new O,Pn=new O,Xo=new O,zr=new O,Yo=new O,tr=class{constructor(t=new O,n=new O(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,dn)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=dn.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(dn.copy(this.origin).addScaledVector(this.direction,n),dn.distanceToSquared(t))}distanceSqToSegment(t,n,i,r){qo.copy(t).add(n).multiplyScalar(.5),Wr.copy(n).sub(t).normalize(),Pn.copy(this.origin).sub(qo);let s=t.distanceTo(n)*.5,o=-this.direction.dot(Wr),a=Pn.dot(this.direction),c=-Pn.dot(Wr),l=Pn.lengthSq(),h=Math.abs(1-o*o),u,f,m,y;if(h>0)if(u=o*c-a,f=o*a-c,y=s*h,u>=0)if(f>=-y)if(f<=y){let S=1/h;u*=S,f*=S,m=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f<=-y?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),m=-u*u+f*(f+2*c)+l):f<=y?(u=0,f=Math.min(Math.max(-s,-c),s),m=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),m=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(qo).addScaledVector(Wr,f),m}intersectSphere(t,n){dn.subVectors(t.center,this.origin);let i=dn.dot(this.direction),r=dn.dot(dn)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,n):this.at(a,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(t){return this.intersectBox(t,dn)!==null}intersectTriangle(t,n,i,r,s){Xo.subVectors(n,t),zr.subVectors(i,t),Yo.crossVectors(Xo,zr);let o=this.direction.dot(Yo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pn.subVectors(this.origin,t);let c=a*this.direction.dot(zr.crossVectors(Pn,zr));if(c<0)return null;let l=a*this.direction.dot(Xo.cross(Pn));if(l<0||c+l>o)return null;let h=-a*Pn.dot(Yo);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ct=class e{constructor(t,n,i,r,s,o,a,c,l,h,u,f,m,y,S,d){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,c,l,h,u,f,m,y,S,d)}set(t,n,i,r,s,o,a,c,l,h,u,f,m,y,S,d){let p=this.elements;return p[0]=t,p[4]=n,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=m,p[7]=y,p[11]=S,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,r=1/_i.setFromMatrixColumn(t,0).length(),s=1/_i.setFromMatrixColumn(t,1).length(),o=1/_i.setFromMatrixColumn(t,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,m=o*u,y=a*h,S=a*u;n[0]=c*h,n[4]=-c*u,n[8]=l,n[1]=m+y*l,n[5]=f-S*l,n[9]=-a*c,n[2]=S-f*l,n[6]=y+m*l,n[10]=o*c}else if(t.order==="YXZ"){let f=c*h,m=c*u,y=l*h,S=l*u;n[0]=f+S*a,n[4]=y*a-m,n[8]=o*l,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=m*a-y,n[6]=S+f*a,n[10]=o*c}else if(t.order==="ZXY"){let f=c*h,m=c*u,y=l*h,S=l*u;n[0]=f-S*a,n[4]=-o*u,n[8]=y+m*a,n[1]=m+y*a,n[5]=o*h,n[9]=S-f*a,n[2]=-o*l,n[6]=a,n[10]=o*c}else if(t.order==="ZYX"){let f=o*h,m=o*u,y=a*h,S=a*u;n[0]=c*h,n[4]=y*l-m,n[8]=f*l+S,n[1]=c*u,n[5]=S*l+f,n[9]=m*l-y,n[2]=-l,n[6]=a*c,n[10]=o*c}else if(t.order==="YZX"){let f=o*c,m=o*l,y=a*c,S=a*l;n[0]=c*h,n[4]=S-f*u,n[8]=y*u+m,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-l*h,n[6]=m*u+y,n[10]=f-S*u}else if(t.order==="XZY"){let f=o*c,m=o*l,y=a*c,S=a*l;n[0]=c*h,n[4]=-u,n[8]=l*h,n[1]=f*u+S,n[5]=o*h,n[9]=m*u-y,n[2]=y*u-m,n[6]=a*h,n[10]=S*u+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pu,t,mu)}lookAt(t,n,i){let r=this.elements;return Ut.subVectors(t,n),Ut.lengthSq()===0&&(Ut.z=1),Ut.normalize(),Rn.crossVectors(i,Ut),Rn.lengthSq()===0&&(Math.abs(i.z)===1?Ut.x+=1e-4:Ut.z+=1e-4,Ut.normalize(),Rn.crossVectors(i,Ut)),Rn.normalize(),Vr.crossVectors(Ut,Rn),r[0]=Rn.x,r[4]=Vr.x,r[8]=Ut.x,r[1]=Rn.y,r[5]=Vr.y,r[9]=Ut.y,r[2]=Rn.z,r[6]=Vr.z,r[10]=Ut.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],m=i[13],y=i[2],S=i[6],d=i[10],p=i[14],v=i[3],_=i[7],b=i[11],M=i[15],T=r[0],w=r[4],P=r[8],x=r[12],E=r[1],k=r[5],L=r[9],z=r[13],q=r[2],X=r[6],V=r[10],W=r[14],N=r[3],K=r[7],re=r[11],de=r[15];return s[0]=o*T+a*E+c*q+l*N,s[4]=o*w+a*k+c*X+l*K,s[8]=o*P+a*L+c*V+l*re,s[12]=o*x+a*z+c*W+l*de,s[1]=h*T+u*E+f*q+m*N,s[5]=h*w+u*k+f*X+m*K,s[9]=h*P+u*L+f*V+m*re,s[13]=h*x+u*z+f*W+m*de,s[2]=y*T+S*E+d*q+p*N,s[6]=y*w+S*k+d*X+p*K,s[10]=y*P+S*L+d*V+p*re,s[14]=y*x+S*z+d*W+p*de,s[3]=v*T+_*E+b*q+M*N,s[7]=v*w+_*k+b*X+M*K,s[11]=v*P+_*L+b*V+M*re,s[15]=v*x+_*z+b*W+M*de,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],m=t[14],y=t[3],S=t[7],d=t[11],p=t[15];return y*(+s*c*u-r*l*u-s*a*f+i*l*f+r*a*m-i*c*m)+S*(+n*c*m-n*l*f+s*o*f-r*o*m+r*l*h-s*c*h)+d*(+n*l*u-n*a*m-s*o*u+i*o*m+s*a*h-i*l*h)+p*(-r*a*h-n*c*u+n*a*f+r*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=n,r[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],m=t[11],y=t[12],S=t[13],d=t[14],p=t[15],v=u*d*l-S*f*l+S*c*m-a*d*m-u*c*p+a*f*p,_=y*f*l-h*d*l-y*c*m+o*d*m+h*c*p-o*f*p,b=h*S*l-y*u*l+y*a*m-o*S*m-h*a*p+o*u*p,M=y*u*c-h*S*c-y*a*f+o*S*f+h*a*d-o*u*d,T=n*v+i*_+r*b+s*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return t[0]=v*w,t[1]=(S*f*s-u*d*s-S*r*m+i*d*m+u*r*p-i*f*p)*w,t[2]=(a*d*s-S*c*s+S*r*l-i*d*l-a*r*p+i*c*p)*w,t[3]=(u*c*s-a*f*s-u*r*l+i*f*l+a*r*m-i*c*m)*w,t[4]=_*w,t[5]=(h*d*s-y*f*s+y*r*m-n*d*m-h*r*p+n*f*p)*w,t[6]=(y*c*s-o*d*s-y*r*l+n*d*l+o*r*p-n*c*p)*w,t[7]=(o*f*s-h*c*s+h*r*l-n*f*l-o*r*m+n*c*m)*w,t[8]=b*w,t[9]=(y*u*s-h*S*s-y*i*m+n*S*m+h*i*p-n*u*p)*w,t[10]=(o*S*s-y*a*s+y*i*l-n*S*l-o*i*p+n*a*p)*w,t[11]=(h*a*s-o*u*s-h*i*l+n*u*l+o*i*m-n*a*m)*w,t[12]=M*w,t[13]=(h*S*r-y*u*r+y*i*f-n*S*f-h*i*d+n*u*d)*w,t[14]=(y*a*r-o*S*r-y*i*c+n*S*c+o*i*d-n*a*d)*w,t[15]=(o*u*r-h*a*r+h*i*c-n*u*c-o*i*f+n*a*f)*w,this}scale(t){let n=this.elements,i=t.x,r=t.y,s=t.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,n,r,1,0,0,0,0,1),this}compose(t,n,i){let r=this.elements,s=n._x,o=n._y,a=n._z,c=n._w,l=s+s,h=o+o,u=a+a,f=s*l,m=s*h,y=s*u,S=o*h,d=o*u,p=a*u,v=c*l,_=c*h,b=c*u,M=i.x,T=i.y,w=i.z;return r[0]=(1-(S+p))*M,r[1]=(m+b)*M,r[2]=(y-_)*M,r[3]=0,r[4]=(m-b)*T,r[5]=(1-(f+p))*T,r[6]=(d+v)*T,r[7]=0,r[8]=(y+_)*w,r[9]=(d-v)*w,r[10]=(1-(f+S))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,n,i){let r=this.elements,s=_i.set(r[0],r[1],r[2]).length(),o=_i.set(r[4],r[5],r[6]).length(),a=_i.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Yt.copy(this);let l=1/s,h=1/o,u=1/a;return Yt.elements[0]*=l,Yt.elements[1]*=l,Yt.elements[2]*=l,Yt.elements[4]*=h,Yt.elements[5]*=h,Yt.elements[6]*=h,Yt.elements[8]*=u,Yt.elements[9]*=u,Yt.elements[10]*=u,n.setFromRotationMatrix(Yt),i.x=s,i.y=o,i.z=a,this}makePerspective(t,n,i,r,s,o,a=Jt,c=!1){let l=this.elements,h=2*s/(n-t),u=2*s/(i-r),f=(n+t)/(n-t),m=(i+r)/(i-r),y,S;if(c)y=s/(o-s),S=o*s/(o-s);else if(a===Jt)y=-(o+s)/(o-s),S=-2*o*s/(o-s);else if(a===ji)y=-o/(o-s),S=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=y,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,n,i,r,s,o,a=Jt,c=!1){let l=this.elements,h=2/(n-t),u=2/(i-r),f=-(n+t)/(n-t),m=-(i+r)/(i-r),y,S;if(c)y=1/(o-s),S=o/(o-s);else if(a===Jt)y=-2/(o-s),S=-(o+s)/(o-s);else if(a===ji)y=-1/(o-s),S=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=y,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},_i=new O,Yt=new ct,pu=new O(0,0,0),mu=new O(1,1,1),Rn=new O,Vr=new O,Ut=new O,Sl=new ct,Tl=new Sn,Kt=class e{constructor(t=0,n=0,i=0,r=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,r=this._order){return this._x=t,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],m=r[10];switch(n){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Sl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sl,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Tl.setFromEuler(this),this.setFromQuaternion(Tl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kt.DEFAULT_ORDER="XYZ";var nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vu=0,xl=new O,yi=new Sn,pn=new ct,Hr=new O,Zi=new O,bu=new O,_u=new Sn,Ml=new O(1,0,0),El=new O(0,1,0),Al=new O(0,0,1),Cl={type:"added"},yu={type:"removed"},Si={type:"childadded",child:null},Zo={type:"childremoved",child:null},vt=class e extends yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=Rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new O,n=new Kt,i=new Sn,r=new O(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ct},normalMatrix:{value:new Ue}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return yi.setFromAxisAngle(t,n),this.quaternion.multiply(yi),this}rotateOnWorldAxis(t,n){return yi.setFromAxisAngle(t,n),this.quaternion.premultiply(yi),this}rotateX(t){return this.rotateOnAxis(Ml,t)}rotateY(t){return this.rotateOnAxis(El,t)}rotateZ(t){return this.rotateOnAxis(Al,t)}translateOnAxis(t,n){return xl.copy(t).applyQuaternion(this.quaternion),this.position.add(xl.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Ml,t)}translateY(t){return this.translateOnAxis(El,t)}translateZ(t){return this.translateOnAxis(Al,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Hr.copy(t):Hr.set(t,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(Zi,Hr,this.up):pn.lookAt(Hr,Zi,this.up),this.quaternion.setFromRotationMatrix(pn),r&&(pn.extractRotation(r.matrixWorld),yi.setFromRotationMatrix(pn),this.quaternion.premultiply(yi.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cl),Si.child=t,this.dispatchEvent(Si),Si.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(yu),Zo.child=t,this.dispatchEvent(Zo),Zo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cl),Si.child=t,this.dispatchEvent(Si),Si.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,t,bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,_u,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(n){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),m=o(t.animations),y=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),y.length>0&&(i.nodes=y)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};vt.DEFAULT_UP=new O(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zt=new O,mn=new O,Jo=new O,vn=new O,Ti=new O,xi=new O,wl=new O,$o=new O,Ko=new O,jo=new O,Qo=new at,ea=new at,ta=new at,Dn=class e{constructor(t=new O,n=new O,i=new O){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,r){r.subVectors(i,n),Zt.subVectors(t,n),r.cross(Zt);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,n,i,r,s){Zt.subVectors(r,n),mn.subVectors(i,n),Jo.subVectors(t,n);let o=Zt.dot(Zt),a=Zt.dot(mn),c=Zt.dot(Jo),l=mn.dot(mn),h=mn.dot(Jo),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,m=(l*c-a*h)*f,y=(o*h-a*c)*f;return s.set(1-m-y,y,m)}static containsPoint(t,n,i,r){return this.getBarycoord(t,n,i,r,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,n,i,r,s,o,a,c){return this.getBarycoord(t,n,i,r,vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,vn.x),c.addScaledVector(o,vn.y),c.addScaledVector(a,vn.z),c)}static getInterpolatedAttribute(t,n,i,r,s,o){return Qo.setScalar(0),ea.setScalar(0),ta.setScalar(0),Qo.fromBufferAttribute(t,n),ea.fromBufferAttribute(t,i),ta.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Qo,s.x),o.addScaledVector(ea,s.y),o.addScaledVector(ta,s.z),o}static isFrontFacing(t,n,i,r){return Zt.subVectors(i,n),mn.subVectors(t,n),Zt.cross(mn).dot(r)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,r){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,n,i,r){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zt.subVectors(this.c,this.b),mn.subVectors(this.a,this.b),Zt.cross(mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,r,s){return e.getInterpolation(t,this.a,this.b,this.c,n,i,r,s)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,r=this.b,s=this.c,o,a;Ti.subVectors(r,i),xi.subVectors(s,i),$o.subVectors(t,i);let c=Ti.dot($o),l=xi.dot($o);if(c<=0&&l<=0)return n.copy(i);Ko.subVectors(t,r);let h=Ti.dot(Ko),u=xi.dot(Ko);if(h>=0&&u<=h)return n.copy(r);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),n.copy(i).addScaledVector(Ti,o);jo.subVectors(t,s);let m=Ti.dot(jo),y=xi.dot(jo);if(y>=0&&m<=y)return n.copy(s);let S=m*l-c*y;if(S<=0&&l>=0&&y<=0)return a=l/(l-y),n.copy(i).addScaledVector(xi,a);let d=h*y-m*u;if(d<=0&&u-h>=0&&m-y>=0)return wl.subVectors(s,r),a=(u-h)/(u-h+(m-y)),n.copy(r).addScaledVector(wl,a);let p=1/(d+S+f);return o=S*p,a=f*p,n.copy(i).addScaledVector(Ti,o).addScaledVector(xi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function na(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ze=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=At){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qe.colorSpaceToWorking(this,n),this}setRGB(t,n,i,r=qe.workingColorSpace){return this.r=t,this.g=n,this.b=i,qe.colorSpaceToWorking(this,r),this}setHSL(t,n,i,r=qe.workingColorSpace){if(t=cu(t,1),n=He(n,0,1),i=He(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=na(o,s,t+1/3),this.g=na(o,s,t),this.b=na(o,s,t-1/3)}return qe.colorSpaceToWorking(this,r),this}setStyle(t,n=At){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=At){let i=Cc[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bn(t.r),this.g=bn(t.g),this.b=bn(t.b),this}copyLinearToSRGB(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=At){return qe.workingToColorSpace(St.copy(this),t),Math.round(He(St.r*255,0,255))*65536+Math.round(He(St.g*255,0,255))*256+Math.round(He(St.b*255,0,255))}getHexString(t=At){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=qe.workingColorSpace){qe.workingToColorSpace(St.copy(this),n);let i=St.r,r=St.g,s=St.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,n=qe.workingColorSpace){return qe.workingToColorSpace(St.copy(this),n),t.r=St.r,t.g=St.g,t.b=St.b,t}getStyle(t=At){qe.workingToColorSpace(St.copy(this),t);let n=St.r,i=St.g,r=St.b;return t!==At?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,n,i){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+n,kn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(kn),t.getHSL(Gr);let i=Oo(kn.h,Gr.h,n),r=Oo(kn.s,Gr.s,n),s=Oo(kn.l,Gr.l,n);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},St=new ze;ze.NAMES=Cc;var Su=0,Tn=class extends yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=Rr(),this.name="",this.type="Material",this.blending=Kn,this.side=_n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rs,this.blendDst=ss,this.blendEquation=Ln,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=jn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ha,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$n,this.stencilZFail=$n,this.stencilZPass=$n,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Kn&&(i.blending=this.blending),this.side!==_n&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rs&&(i.blendSrc=this.blendSrc),this.blendDst!==ss&&(i.blendDst=this.blendDst),this.blendEquation!==Ln&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==jn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ha&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$n&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$n&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$n&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(n){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xn=class extends Tn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=Sa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ut=new O,qr=new We,Tu=0,Ct=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tu++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=ua,this.updateRanges=[],this.gpuType=ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=n.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)qr.fromBufferAttribute(this,n),qr.applyMatrix3(t),this.setXY(n,qr.x,qr.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)ut.fromBufferAttribute(this,n),ut.applyMatrix3(t),this.setXYZ(n,ut.x,ut.y,ut.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)ut.fromBufferAttribute(this,n),ut.applyMatrix4(t),this.setXYZ(n,ut.x,ut.y,ut.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)ut.fromBufferAttribute(this,n),ut.applyNormalMatrix(t),this.setXYZ(n,ut.x,ut.y,ut.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)ut.fromBufferAttribute(this,n),ut.transformDirection(t),this.setXYZ(n,ut.x,ut.y,ut.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=qi(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Rt(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=qi(n,this.array)),n}setX(t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=qi(n,this.array)),n}setY(t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=qi(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=qi(n,this.array)),n}setW(t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Rt(n,this.array),i=Rt(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,r){return t*=this.itemSize,this.normalized&&(n=Rt(n,this.array),i=Rt(i,this.array),r=Rt(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,n,i,r,s){return t*=this.itemSize,this.normalized&&(n=Rt(n,this.array),i=Rt(i,this.array),r=Rt(r,this.array),s=Rt(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ua&&(t.usage=this.usage),t}};var ir=class extends Ct{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var rr=class extends Ct{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var Qe=class extends Ct{constructor(t,n,i){super(new Float32Array(t),n,i)}},xu=0,zt=new ct,ia=new vt,Mi=new O,Nt=new Un,Ji=new Un,mt=new O,bt=class e extends yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=Rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fa(t)?rr:ir)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ue().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zt.makeRotationFromQuaternion(t),this.applyMatrix4(zt),this}rotateX(t){return zt.makeRotationX(t),this.applyMatrix4(zt),this}rotateY(t){return zt.makeRotationY(t),this.applyMatrix4(zt),this}rotateZ(t){return zt.makeRotationZ(t),this.applyMatrix4(zt),this}translate(t,n,i){return zt.makeTranslation(t,n,i),this.applyMatrix4(zt),this}scale(t,n,i){return zt.makeScale(t,n,i),this.applyMatrix4(zt),this}lookAt(t){return ia.lookAt(t),ia.updateMatrix(),this.applyMatrix4(ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(i,3))}else{let i=Math.min(t.length,n.count);for(let r=0;r<i;r++){let s=t[r];n.setXYZ(r,s.x,s.y,s.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];Nt.setFromBufferAttribute(s),this.morphTargetsRelative?(mt.addVectors(this.boundingBox.min,Nt.min),this.boundingBox.expandByPoint(mt),mt.addVectors(this.boundingBox.max,Nt.max),this.boundingBox.expandByPoint(mt)):(this.boundingBox.expandByPoint(Nt.min),this.boundingBox.expandByPoint(Nt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Nt.setFromBufferAttribute(t),n)for(let s=0,o=n.length;s<o;s++){let a=n[s];Ji.setFromBufferAttribute(a),this.morphTargetsRelative?(mt.addVectors(Nt.min,Ji.min),Nt.expandByPoint(mt),mt.addVectors(Nt.max,Ji.max),Nt.expandByPoint(mt)):(Nt.expandByPoint(Ji.min),Nt.expandByPoint(Ji.max))}Nt.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)mt.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(mt));if(n)for(let s=0,o=n.length;s<o;s++){let a=n[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)mt.fromBufferAttribute(a,l),c&&(Mi.fromBufferAttribute(t,l),mt.add(Mi)),r=Math.max(r,i.distanceToSquared(mt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<i.count;P++)a[P]=new O,c[P]=new O;let l=new O,h=new O,u=new O,f=new We,m=new We,y=new We,S=new O,d=new O;function p(P,x,E){l.fromBufferAttribute(i,P),h.fromBufferAttribute(i,x),u.fromBufferAttribute(i,E),f.fromBufferAttribute(s,P),m.fromBufferAttribute(s,x),y.fromBufferAttribute(s,E),h.sub(l),u.sub(l),m.sub(f),y.sub(f);let k=1/(m.x*y.y-y.x*m.y);isFinite(k)&&(S.copy(h).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(k),d.copy(u).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(k),a[P].add(S),a[x].add(S),a[E].add(S),c[P].add(d),c[x].add(d),c[E].add(d))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,x=v.length;P<x;++P){let E=v[P],k=E.start,L=E.count;for(let z=k,q=k+L;z<q;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let _=new O,b=new O,M=new O,T=new O;function w(P){M.fromBufferAttribute(r,P),T.copy(M);let x=a[P];_.copy(x),_.sub(M.multiplyScalar(M.dot(x))).normalize(),b.crossVectors(T,x);let k=b.dot(c[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,k)}for(let P=0,x=v.length;P<x;++P){let E=v[P],k=E.start,L=E.count;for(let z=k,q=k+L;z<q;z+=3)w(t.getX(z+0)),w(t.getX(z+1)),w(t.getX(z+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ct(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let r=new O,s=new O,o=new O,a=new O,c=new O,l=new O,h=new O,u=new O;if(t)for(let f=0,m=t.count;f<m;f+=3){let y=t.getX(f+0),S=t.getX(f+1),d=t.getX(f+2);r.fromBufferAttribute(n,y),s.fromBufferAttribute(n,S),o.fromBufferAttribute(n,d),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,y),c.fromBufferAttribute(i,S),l.fromBufferAttribute(i,d),a.add(h),c.add(h),l.add(h),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(d,l.x,l.y,l.z)}else for(let f=0,m=n.count;f<m;f+=3)r.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)mt.fromBufferAttribute(t,n),mt.normalize(),t.setXYZ(n,mt.x,mt.y,mt.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),m=0,y=0;for(let S=0,d=c.length;S<d;S++){a.isInterleavedBufferAttribute?m=c[S]*a.data.stride+a.offset:m=c[S]*h;for(let p=0;p<h;p++)f[y++]=l[m++]}return new Ct(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,i);n.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],m=t(f,i);c.push(m)}n.morphAttributes[a]=c}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let m=l[u];h.push(m.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(n))}let s=t.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(n));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pl=new ct,Zn=new tr,Xr=new ei,Rl=new O,Yr=new O,Zr=new O,Jr=new O,ra=new O,$r=new O,kl=new O,Kr=new O,xt=class extends vt{constructor(t=new bt,n=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){$r.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(ra.fromBufferAttribute(u,t),o?$r.addScaledVector(ra,h):$r.addScaledVector(ra.sub(n),h))}n.add($r)}return n}raycast(t,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xr.copy(i.boundingSphere),Xr.applyMatrix4(s),Zn.copy(t.ray).recast(t.near),!(Xr.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(Xr,Rl)===null||Zn.origin.distanceToSquared(Rl)>(t.far-t.near)**2))&&(Pl.copy(s).invert(),Zn.copy(t.ray).applyMatrix4(Pl),!(i.boundingBox!==null&&Zn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Zn)))}_computeIntersections(t,n,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,S=f.length;y<S;y++){let d=f[y],p=o[d.materialIndex],v=Math.max(d.start,m.start),_=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let b=v,M=_;b<M;b+=3){let T=a.getX(b),w=a.getX(b+1),P=a.getX(b+2);r=jr(this,p,t,i,l,h,u,T,w,P),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=d.materialIndex,n.push(r))}}else{let y=Math.max(0,m.start),S=Math.min(a.count,m.start+m.count);for(let d=y,p=S;d<p;d+=3){let v=a.getX(d),_=a.getX(d+1),b=a.getX(d+2);r=jr(this,o,t,i,l,h,u,v,_,b),r&&(r.faceIndex=Math.floor(d/3),n.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let y=0,S=f.length;y<S;y++){let d=f[y],p=o[d.materialIndex],v=Math.max(d.start,m.start),_=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let b=v,M=_;b<M;b+=3){let T=b,w=b+1,P=b+2;r=jr(this,p,t,i,l,h,u,T,w,P),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=d.materialIndex,n.push(r))}}else{let y=Math.max(0,m.start),S=Math.min(c.count,m.start+m.count);for(let d=y,p=S;d<p;d+=3){let v=d,_=d+1,b=d+2;r=jr(this,o,t,i,l,h,u,v,_,b),r&&(r.faceIndex=Math.floor(d/3),n.push(r))}}}};function Mu(e,t,n,i,r,s,o,a){let c;if(t.side===wt?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,t.side===_n,a),c===null)return null;Kr.copy(a),Kr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Kr);return l<n.near||l>n.far?null:{distance:l,point:Kr.clone(),object:e}}function jr(e,t,n,i,r,s,o,a,c,l){e.getVertexPosition(a,Yr),e.getVertexPosition(c,Zr),e.getVertexPosition(l,Jr);let h=Mu(e,t,n,i,Yr,Zr,Jr,kl);if(h){let u=new O;Dn.getBarycoord(kl,Yr,Zr,Jr,u),r&&(h.uv=Dn.getInterpolatedAttribute(r,a,c,l,u,new We)),s&&(h.uv1=Dn.getInterpolatedAttribute(s,a,c,l,u,new We)),o&&(h.normal=Dn.getInterpolatedAttribute(o,a,c,l,u,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new O,materialIndex:0};Dn.getNormal(Yr,Zr,Jr,f.normal),h.face=f,h.barycoord=u}return h}var jt=class e extends bt{constructor(t=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,m=0;y("z","y","x",-1,-1,i,n,t,o,s,0),y("z","y","x",1,-1,i,n,-t,o,s,1),y("x","z","y",1,1,t,i,n,r,o,2),y("x","z","y",1,-1,t,i,-n,r,o,3),y("x","y","z",1,-1,t,n,i,r,s,4),y("x","y","z",-1,-1,t,n,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function y(S,d,p,v,_,b,M,T,w,P,x){let E=b/w,k=M/P,L=b/2,z=M/2,q=T/2,X=w+1,V=P+1,W=0,N=0,K=new O;for(let re=0;re<V;re++){let de=re*k-z;for(let Ie=0;Ie<X;Ie++){let Fe=Ie*E-L;K[S]=Fe*v,K[d]=de*_,K[p]=q,l.push(K.x,K.y,K.z),K[S]=0,K[d]=0,K[p]=T>0?1:-1,h.push(K.x,K.y,K.z),u.push(Ie/w),u.push(1-re/P),W+=1}}for(let re=0;re<P;re++)for(let de=0;de<w;de++){let Ie=f+de+X*re,Fe=f+de+X*(re+1),ge=f+(de+1)+X*(re+1),Ye=f+(de+1)+X*re;c.push(Ie,Fe,Ye),c.push(Fe,ge,Ye),N+=6}a.addGroup(m,N,x),m+=N,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function si(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let r=e[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone():Array.isArray(r)?t[n][i]=r.slice():t[n][i]=r}}return t}function Mt(e){let t={};for(let n=0;n<e.length;n++){let i=si(e[n]);for(let r in i)t[r]=i[r]}return t}function Eu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function La(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qe.workingColorSpace}var wc={clone:si,merge:Mt},Au=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends Tn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Au,this.fragmentShader=Cu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=si(t.uniforms),this.uniformsGroups=Eu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},sr=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Jt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},In=new O,Il=new We,Dl=new We,Tt=class extends sr{constructor(t=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=cs*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Bo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cs*2*Math.atan(Math.tan(Bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(In.x,In.y).multiplyScalar(-t/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(In.x,In.y).multiplyScalar(-t/In.z)}getViewSize(t,n){return this.getViewBounds(t,Il,Dl),n.subVectors(Dl,Il)}setViewOffset(t,n,i,r,s,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Bo*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,n-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Ei=-90,Ai=1,ds=class extends vt{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tt(Ei,Ai,t,n);r.layers=this.layers,this.add(r);let s=new Tt(Ei,Ai,t,n);s.layers=this.layers,this.add(s);let o=new Tt(Ei,Ai,t,n);o.layers=this.layers,this.add(o);let a=new Tt(Ei,Ai,t,n);a.layers=this.layers,this.add(a);let c=new Tt(Ei,Ai,t,n);c.layers=this.layers,this.add(c);let l=new Tt(Ei,Ai,t,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,c]=n;for(let l of n)this.remove(l);if(t===Jt)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ji)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of n)this.add(l),l.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(n,s),t.setRenderTarget(i,1,r),t.render(n,o),t.setRenderTarget(i,2,r),t.render(n,a),t.setRenderTarget(i,3,r),t.render(n,c),t.setRenderTarget(i,4,r),t.render(n,l),i.texture.generateMipmaps=S,t.setRenderTarget(i,5,r),t.render(n,h),t.setRenderTarget(u,f,m),t.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},or=class extends kt{constructor(t=[],n=ii,i,r,s,o,a,c,l,h){super(t,n,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ps=class extends on{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new or(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new jt(5,5,5),s=new Qt({name:"CubemapFromEquirect",uniforms:si(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wt,blending:Mn});s.uniforms.tEquirect.value=n;let o=new xt(r,s),a=n.minFilter;return n.minFilter===Wn&&(n.minFilter=$t),new ds(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,r);t.setRenderTarget(s)}},Vt=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},wu={type:"move"},ki=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let S of t.hand.values()){let d=n.getJointPose(S,i),p=this._getHandJoint(l,S);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,y=.005;l.inputState.pinching&&f>m+y?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-y&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=n.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=n.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wu)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Vt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},ar=class e{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(t),this.density=n}clone(){return new e(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var lr=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kt,this.environmentIntensity=1,this.environmentRotation=new Kt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var sa=new O,Pu=new O,Ru=new Ue,sn=class{constructor(t=new O(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,r){return this.normal.set(t,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let r=sa.subVectors(i,n).cross(Pu.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(sa),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||Ru.getNormalMatrix(t),r=this.coplanarPoint(sa).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Jn=new ei,ku=new We(.5,.5),Qr=new O,Ii=class{constructor(t=new sn,n=new sn,i=new sn,r=new sn,s=new sn,o=new sn){this.planes=[t,n,i,r,s,o]}set(t,n,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Jt,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],m=s[7],y=s[8],S=s[9],d=s[10],p=s[11],v=s[12],_=s[13],b=s[14],M=s[15];if(r[0].setComponents(l-o,m-h,p-y,M-v).normalize(),r[1].setComponents(l+o,m+h,p+y,M+v).normalize(),r[2].setComponents(l+a,m+u,p+S,M+_).normalize(),r[3].setComponents(l-a,m-u,p-S,M-_).normalize(),i)r[4].setComponents(c,f,d,b).normalize(),r[5].setComponents(l-c,m-f,p-d,M-b).normalize();else if(r[4].setComponents(l-c,m-f,p-d,M-b).normalize(),n===Jt)r[5].setComponents(l+c,m+f,p+d,M+b).normalize();else if(n===ji)r[5].setComponents(c,f,d,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Jn.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(t){Jn.center.set(0,0,0);let n=ku.distanceTo(t.center);return Jn.radius=.7071067811865476+n,Jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(t){let n=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(Qr.x=r.normal.x>0?t.max.x:t.min.x,Qr.y=r.normal.y>0?t.max.y:t.min.y,Qr.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Di=class extends Tn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fl=new ct,fa=new tr,es=new ei,ts=new O,cr=class extends vt{constructor(t=new bt,n=new Di){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),es.copy(i.boundingSphere),es.applyMatrix4(r),es.radius+=s,t.ray.intersectsSphere(es)===!1)return;Fl.copy(r).invert(),fa.copy(t.ray).applyMatrix4(Fl);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let y=f,S=m;y<S;y++){let d=l.getX(y);ts.fromBufferAttribute(u,d),Ll(ts,d,c,r,t,n,this)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let y=f,S=m;y<S;y++)ts.fromBufferAttribute(u,y),Ll(ts,y,c,r,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ll(e,t,n,i,r,s,o){let a=fa.distanceSqToPoint(e);if(a<n){let c=new O;fa.closestPointToPoint(e,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var hr=class extends kt{constructor(t,n,i,r,s,o,a,c,l){super(t,n,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ur=class extends kt{constructor(t,n,i=zn,r,s,o,a=Ht,c=Ht,l,h=wi,u=1){if(h!==wi&&h!==Bi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:n,depth:u};super(f,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ri(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},fr=class extends kt{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var dr=class e extends bt{constructor(t=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);let s=[],o=[],a=[],c=[],l=new O,h=new We;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=n;u++,f+=3){let m=i+u/n*r;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=n;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(a,3)),this.setAttribute("uv",new Qe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Nn=class e extends bt{constructor(t=1,n=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],m=[],y=0,S=[],d=i/2,p=0;v(),o===!1&&(t>0&&_(!0),n>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(m,2));function v(){let b=new O,M=new O,T=0,w=(n-t)/i;for(let P=0;P<=s;P++){let x=[],E=P/s,k=E*(n-t)+t;for(let L=0;L<=r;L++){let z=L/r,q=z*c+a,X=Math.sin(q),V=Math.cos(q);M.x=k*X,M.y=-E*i+d,M.z=k*V,u.push(M.x,M.y,M.z),b.set(X,w,V).normalize(),f.push(b.x,b.y,b.z),m.push(z,1-E),x.push(y++)}S.push(x)}for(let P=0;P<r;P++)for(let x=0;x<s;x++){let E=S[x][P],k=S[x+1][P],L=S[x+1][P+1],z=S[x][P+1];(t>0||x!==0)&&(h.push(E,k,z),T+=3),(n>0||x!==s-1)&&(h.push(k,L,z),T+=3)}l.addGroup(p,T,0),p+=T}function _(b){let M=y,T=new We,w=new O,P=0,x=b===!0?t:n,E=b===!0?1:-1;for(let L=1;L<=r;L++)u.push(0,d*E,0),f.push(0,E,0),m.push(.5,.5),y++;let k=y;for(let L=0;L<=r;L++){let q=L/r*c+a,X=Math.cos(q),V=Math.sin(q);w.x=x*V,w.y=d*E,w.z=x*X,u.push(w.x,w.y,w.z),f.push(0,E,0),T.x=X*.5+.5,T.y=V*.5*E+.5,m.push(T.x,T.y),y++}for(let L=0;L<r;L++){let z=M+L,q=k+L;b===!0?h.push(q,q+1,z):h.push(q+1,q,z),P+=3}l.addGroup(p,P,b===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bn=class e extends Nn{constructor(t=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ms=class e extends bt{constructor(t=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:r};let s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(s.slice(),3)),this.setAttribute("uv",new Qe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new O,b=new O,M=new O;for(let T=0;T<n.length;T+=3)m(n[T+0],_),m(n[T+1],b),m(n[T+2],M),c(_,b,M,v)}function c(v,_,b,M){let T=M+1,w=[];for(let P=0;P<=T;P++){w[P]=[];let x=v.clone().lerp(b,P/T),E=_.clone().lerp(b,P/T),k=T-P;for(let L=0;L<=k;L++)L===0&&P===T?w[P][L]=x:w[P][L]=x.clone().lerp(E,L/k)}for(let P=0;P<T;P++)for(let x=0;x<2*(T-P)-1;x++){let E=Math.floor(x/2);x%2===0?(f(w[P][E+1]),f(w[P+1][E]),f(w[P][E])):(f(w[P][E+1]),f(w[P+1][E+1]),f(w[P+1][E]))}}function l(v){let _=new O;for(let b=0;b<s.length;b+=3)_.x=s[b+0],_.y=s[b+1],_.z=s[b+2],_.normalize().multiplyScalar(v),s[b+0]=_.x,s[b+1]=_.y,s[b+2]=_.z}function h(){let v=new O;for(let _=0;_<s.length;_+=3){v.x=s[_+0],v.y=s[_+1],v.z=s[_+2];let b=d(v)/2/Math.PI+.5,M=p(v)/Math.PI+.5;o.push(b,1-M)}y(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],b=o[v+2],M=o[v+4],T=Math.max(_,b,M),w=Math.min(_,b,M);T>.9&&w<.1&&(_<.2&&(o[v+0]+=1),b<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function m(v,_){let b=v*3;_.x=t[b+0],_.y=t[b+1],_.z=t[b+2]}function y(){let v=new O,_=new O,b=new O,M=new O,T=new We,w=new We,P=new We;for(let x=0,E=0;x<s.length;x+=9,E+=6){v.set(s[x+0],s[x+1],s[x+2]),_.set(s[x+3],s[x+4],s[x+5]),b.set(s[x+6],s[x+7],s[x+8]),T.set(o[E+0],o[E+1]),w.set(o[E+2],o[E+3]),P.set(o[E+4],o[E+5]),M.copy(v).add(_).add(b).divideScalar(3);let k=d(M);S(T,E+0,v,k),S(w,E+2,_,k),S(P,E+4,b,k)}}function S(v,_,b,M){M<0&&v.x===1&&(o[_]=v.x-1),b.x===0&&b.z===0&&(o[_]=M/2/Math.PI+.5)}function d(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},pr=class e extends ms{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,n),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}};var mr=class e extends bt{constructor(t=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:r};let s=t/2,o=n/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=t/a,f=n/c,m=[],y=[],S=[],d=[];for(let p=0;p<h;p++){let v=p*f-o;for(let _=0;_<l;_++){let b=_*u-s;y.push(b,-v,0),S.push(0,0,1),d.push(_/a),d.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let _=v+l*p,b=v+l*(p+1),M=v+1+l*(p+1),T=v+1+l*p;m.push(_,b,T),m.push(b,M,T)}this.setIndex(m),this.setAttribute("position",new Qe(y,3)),this.setAttribute("normal",new Qe(S,3)),this.setAttribute("uv",new Qe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},vr=class e extends bt{constructor(t=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],h=[],u=t,f=(n-t)/r,m=new O,y=new We;for(let S=0;S<=r;S++){for(let d=0;d<=i;d++){let p=s+d/i*o;m.x=u*Math.cos(p),m.y=u*Math.sin(p),c.push(m.x,m.y,m.z),l.push(0,0,1),y.x=(m.x/n+1)/2,y.y=(m.y/n+1)/2,h.push(y.x,y.y)}u+=f}for(let S=0;S<r;S++){let d=S*(i+1);for(let p=0;p<i;p++){let v=p+d,_=v,b=v+i+1,M=v+i+2,T=v+1;a.push(_,b,T),a.push(b,M,T)}}this.setIndex(a),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Fi=class e extends bt{constructor(t=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new O,f=new O,m=[],y=[],S=[],d=[];for(let p=0;p<=i;p++){let v=[],_=p/i,b=0;p===0&&o===0?b=.5/n:p===i&&c===Math.PI&&(b=-.5/n);for(let M=0;M<=n;M++){let T=M/n;u.x=-t*Math.cos(r+T*s)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(r+T*s)*Math.sin(o+_*a),y.push(u.x,u.y,u.z),f.copy(u).normalize(),S.push(f.x,f.y,f.z),d.push(T+b,1-_),v.push(l++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<n;v++){let _=h[p][v+1],b=h[p][v],M=h[p+1][v],T=h[p+1][v+1];(p!==0||o>0)&&m.push(_,b,T),(p!==i-1||c<Math.PI)&&m.push(b,M,T)}this.setIndex(m),this.setAttribute("position",new Qe(y,3)),this.setAttribute("normal",new Qe(S,3)),this.setAttribute("uv",new Qe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ti=class extends Tn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var vs=class extends Tn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bs=class extends Tn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ns(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Iu(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var ni=class{constructor(t,n,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];n:{e:{let o;t:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=n[++i],t<r)break e}o=n.length;break t}if(!(t>=s)){let a=n[1];t<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=n[--i-1],t>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;t<n[a]?o=a:i=a+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)n[o]=i[s+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_s=class extends ni{constructor(t,n,i,r){super(t,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:aa,endingEnd:aa}}intervalChanged_(t,n,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case la:s=t,a=2*n-i;break;case ca:s=r.length-2,a=n+r[s]-r[s+1];break;default:s=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case la:o=t,c=2*i-n;break;case ca:o=1,c=i+r[1]-r[0];break;default:o=t-1,c=n}let l=(i-n)*.5,h=this.valueSize;this._weightPrev=l/(n-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,y=(i-n)/(r-n),S=y*y,d=S*y,p=-f*d+2*f*S-f*y,v=(1+f)*d+(-1.5-2*f)*S+(-.5+f)*y+1,_=(-1-m)*d+(1.5+m)*S+.5*y,b=m*d-m*S;for(let M=0;M!==a;++M)s[M]=p*o[h+M]+v*o[l+M]+_*o[c+M]+b*o[u+M];return s}},ys=class extends ni{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-n)/(r-n),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}},Ss=class extends ni{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Bt=class{constructor(t,n,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ns(n,this.TimeBufferType),this.values=ns(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:ns(t.times,Array),values:ns(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ss(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ys(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _s(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case $i:n=this.InterpolantFactoryMethodDiscrete;break;case ls:n=this.InterpolantFactoryMethodLinear;break;case is:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $i;case this.InterpolantFactoryMethodLinear:return ls;case this.InterpolantFactoryMethodSmooth:return is}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=t}return this}trim(t,n){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>n;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&Iu(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===is,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(r)c=!0;else{let u=a*i,f=u-i,m=u+i;for(let y=0;y!==i;++y){let S=n[u+y];if(S!==n[f+y]||S!==n[m+y]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let m=0;m!==i;++m)n[f+m]=n[u+m]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)n[c+l]=n[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=n.slice(0,o*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,t,n);return r.createInterpolant=this.createInterpolant,r}};Bt.prototype.ValueTypeName="";Bt.prototype.TimeBufferType=Float32Array;Bt.prototype.ValueBufferType=Float32Array;Bt.prototype.DefaultInterpolation=ls;var On=class extends Bt{constructor(t,n,i){super(t,n,i)}};On.prototype.ValueTypeName="bool";On.prototype.ValueBufferType=Array;On.prototype.DefaultInterpolation=$i;On.prototype.InterpolantFactoryMethodLinear=void 0;On.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Bt{constructor(t,n,i,r){super(t,n,i,r)}};Ts.prototype.ValueTypeName="color";var xs=class extends Bt{constructor(t,n,i,r){super(t,n,i,r)}};xs.prototype.ValueTypeName="number";var Ms=class extends ni{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-n)/(r-n),l=t*a;for(let h=l+a;l!==h;l+=4)Sn.slerpFlat(s,0,o,l-a,o,l,c);return s}},br=class extends Bt{constructor(t,n,i,r){super(t,n,i,r)}InterpolantFactoryMethodLinear(t){return new Ms(this.times,this.values,this.getValueSize(),t)}};br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;var gn=class extends Bt{constructor(t,n,i){super(t,n,i)}};gn.prototype.ValueTypeName="string";gn.prototype.ValueBufferType=Array;gn.prototype.DefaultInterpolation=$i;gn.prototype.InterpolantFactoryMethodLinear=void 0;gn.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Bt{constructor(t,n,i,r){super(t,n,i,r)}};Es.prototype.ValueTypeName="vector";var As=class{constructor(t,n,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let m=l[u],y=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Pc=new As,Cs=class{constructor(t){this.manager=t!==void 0?t:Pc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(r,s){i.load(t,r,n,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Cs.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=class extends vt{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},yr=class extends _r{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}},oa=new ct,Ul=new O,Nl=new O,da=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ii,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;Ul.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ul),Nl.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Nl),n.updateMatrixWorld(),oa.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oa,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(oa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Sr=class extends sr{constructor(t=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+n,c=r-n;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},pa=class extends da{constructor(){super(new Sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tr=class extends _r{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new pa}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ws=class extends Tt{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ua="\\[\\]\\.:\\/",Du=new RegExp("["+Ua+"]","g"),Na="[^"+Ua+"]",Fu="[^"+Ua.replace("\\.","")+"]",Lu=/((?:WC+[\/:])*)/.source.replace("WC",Na),Uu=/(WCOD+)?/.source.replace("WCOD",Fu),Nu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Na),Bu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Na),Ou=new RegExp("^"+Lu+Uu+Nu+Bu+"$"),gu=["material","materials","bones","map"],ma=class{constructor(t,n,i){let r=i||nt.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,r)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},nt=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Du,"")}static parseTrackName(t){let n=Ou.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);gu.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===n||a.uuid===n)return a;let c=i(a.children);if(c)return c}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[n++]=i[r]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nt.Composite=ma;nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nt.prototype.GetterByBindingType=[nt.prototype._getValue_direct,nt.prototype._getValue_array,nt.prototype._getValue_arrayElement,nt.prototype._getValue_toArray];nt.prototype.SetterByBindingTypeAndVersioning=[[nt.prototype._setValue_direct,nt.prototype._setValue_direct_setNeedsUpdate,nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_array,nt.prototype._setValue_array_setNeedsUpdate,nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_arrayElement,nt.prototype._setValue_arrayElement_setNeedsUpdate,nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_fromArray,nt.prototype._setValue_fromArray_setNeedsUpdate,nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nm=new Float32Array(1);function Ba(e,t,n,i){let r=Wu(i);switch(n){case Ca:return e*t;case Pa:return e*t/r.components*r.byteLength;case zs:return e*t/r.components*r.byteLength;case Ra:return e*t*2/r.components*r.byteLength;case Vs:return e*t*2/r.components*r.byteLength;case wa:return e*t*3/r.components*r.byteLength;case Gt:return e*t*4/r.components*r.byteLength;case Hs:return e*t*4/r.components*r.byteLength;case Ar:case Cr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case wr:case Pr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case qs:case Ys:return Math.max(e,16)*Math.max(t,8)/4;case Gs:case Xs:return Math.max(e,8)*Math.max(t,8)/2;case Zs:case Js:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case $s:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ks:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case js:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Qs:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case eo:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case to:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case no:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case io:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ro:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case so:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case oo:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ao:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case lo:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case co:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ho:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case uo:case fo:case po:return Math.ceil(e/4)*Math.ceil(t/4)*16;case mo:case vo:return Math.ceil(e/4)*Math.ceil(t/4)*8;case bo:case _o:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Wu(e){switch(e){case en:case xa:return{byteLength:1,components:1};case Li:case Ma:case Ui:return{byteLength:2,components:1};case gs:case Ws:return{byteLength:2,components:4};case zn:case Os:case ln:return{byteLength:4,components:1};case Ea:case Aa:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function jc(){let e=null,t=!1,n=null,i=null;function r(s,o){n(s,o),i=e.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){n=s},setContext:function(s){e=s}}}function Vu(e){let t=new WeakMap;function n(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=e.createBuffer();e.bindBuffer(c,f),e.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=e.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=e.SHORT;else if(l instanceof Uint32Array)m=e.UNSIGNED_INT;else if(l instanceof Int32Array)m=e.INT;else if(l instanceof Int8Array)m=e.BYTE;else if(l instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(e.bindBuffer(l,a),u.length===0)e.bufferSubData(l,0,h);else{u.sort((m,y)=>m.start-y.start);let f=0;for(let m=1;m<u.length;m++){let y=u[f],S=u[m];S.start<=y.start+y.count+1?y.count=Math.max(y.count,S.start+S.count-y.start):(++f,u[f]=S)}u.length=f+1;for(let m=0,y=u.length;m<y;m++){let S=u[m];e.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(e.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,n(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Hu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gu=`#ifdef USE_ALPHAHASH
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
#endif`,qu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ju=`#ifdef USE_AOMAP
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
#endif`,$u=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ku=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ju=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nf=`#ifdef USE_IRIDESCENCE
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
#endif`,rf=`#ifdef USE_BUMPMAP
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
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,df=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,pf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mf=`vec3 transformedNormal = objectNormal;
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
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xf=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Mf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,If=`#ifdef USE_GRADIENTMAP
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
}`,Df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uf=`uniform bool receiveShadow;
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
#endif`,Nf=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,Bf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Vf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Hf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Gf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$f=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qf=`#if defined( USE_POINTS_UV )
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
#endif`,ed=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,td=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,id=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sd=`#ifdef USE_MORPHTARGETS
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
#endif`,od=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ad=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ld=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ud=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fd=`#ifdef USE_NORMALMAP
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
#endif`,dd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,md=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_d=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,yd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Td=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Md=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ed=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ad=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Cd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,Pd=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Rd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kd=`#ifdef USE_SKINNING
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
#endif`,Id=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dd=`#ifdef USE_SKINNING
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
#endif`,Fd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ld=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ud=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bd=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Od=`#ifdef USE_TRANSMISSION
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
#endif`,gd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gd=`uniform sampler2D t2D;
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
}`,qd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jd=`#include <common>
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
}`,$d=`#if DEPTH_PACKING == 3200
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
}`,Kd=`#define DISTANCE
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
}`,jd=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,Qd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ep=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tp=`uniform float scale;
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
}`,np=`uniform vec3 diffuse;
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
}`,ip=`#include <common>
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
}`,rp=`uniform vec3 diffuse;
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
}`,sp=`#define LAMBERT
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
}`,op=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ap=`#define MATCAP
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
}`,lp=`#define MATCAP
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
}`,cp=`#define NORMAL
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
}`,hp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,up=`#define PHONG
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
}`,fp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,dp=`#define STANDARD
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
}`,pp=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,mp=`#define TOON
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
}`,vp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,bp=`uniform float size;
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
}`,_p=`uniform vec3 diffuse;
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
}`,yp=`#include <common>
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
}`,Sp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Tp=`uniform float rotation;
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
}`,xp=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:Hu,alphahash_pars_fragment:Gu,alphamap_fragment:qu,alphamap_pars_fragment:Xu,alphatest_fragment:Yu,alphatest_pars_fragment:Zu,aomap_fragment:Ju,aomap_pars_fragment:$u,batching_pars_vertex:Ku,batching_vertex:ju,begin_vertex:Qu,beginnormal_vertex:ef,bsdfs:tf,iridescence_fragment:nf,bumpmap_pars_fragment:rf,clipping_planes_fragment:sf,clipping_planes_pars_fragment:of,clipping_planes_pars_vertex:af,clipping_planes_vertex:lf,color_fragment:cf,color_pars_fragment:hf,color_pars_vertex:uf,color_vertex:ff,common:df,cube_uv_reflection_fragment:pf,defaultnormal_vertex:mf,displacementmap_pars_vertex:vf,displacementmap_vertex:bf,emissivemap_fragment:_f,emissivemap_pars_fragment:yf,colorspace_fragment:Sf,colorspace_pars_fragment:Tf,envmap_fragment:xf,envmap_common_pars_fragment:Mf,envmap_pars_fragment:Ef,envmap_pars_vertex:Af,envmap_physical_pars_fragment:Nf,envmap_vertex:Cf,fog_vertex:wf,fog_pars_vertex:Pf,fog_fragment:Rf,fog_pars_fragment:kf,gradientmap_pars_fragment:If,lightmap_pars_fragment:Df,lights_lambert_fragment:Ff,lights_lambert_pars_fragment:Lf,lights_pars_begin:Uf,lights_toon_fragment:Bf,lights_toon_pars_fragment:Of,lights_phong_fragment:gf,lights_phong_pars_fragment:Wf,lights_physical_fragment:zf,lights_physical_pars_fragment:Vf,lights_fragment_begin:Hf,lights_fragment_maps:Gf,lights_fragment_end:qf,logdepthbuf_fragment:Xf,logdepthbuf_pars_fragment:Yf,logdepthbuf_pars_vertex:Zf,logdepthbuf_vertex:Jf,map_fragment:$f,map_pars_fragment:Kf,map_particle_fragment:jf,map_particle_pars_fragment:Qf,metalnessmap_fragment:ed,metalnessmap_pars_fragment:td,morphinstance_vertex:nd,morphcolor_vertex:id,morphnormal_vertex:rd,morphtarget_pars_vertex:sd,morphtarget_vertex:od,normal_fragment_begin:ad,normal_fragment_maps:ld,normal_pars_fragment:cd,normal_pars_vertex:hd,normal_vertex:ud,normalmap_pars_fragment:fd,clearcoat_normal_fragment_begin:dd,clearcoat_normal_fragment_maps:pd,clearcoat_pars_fragment:md,iridescence_pars_fragment:vd,opaque_fragment:bd,packing:_d,premultiplied_alpha_fragment:yd,project_vertex:Sd,dithering_fragment:Td,dithering_pars_fragment:xd,roughnessmap_fragment:Md,roughnessmap_pars_fragment:Ed,shadowmap_pars_fragment:Ad,shadowmap_pars_vertex:Cd,shadowmap_vertex:wd,shadowmask_pars_fragment:Pd,skinbase_vertex:Rd,skinning_pars_vertex:kd,skinning_vertex:Id,skinnormal_vertex:Dd,specularmap_fragment:Fd,specularmap_pars_fragment:Ld,tonemapping_fragment:Ud,tonemapping_pars_fragment:Nd,transmission_fragment:Bd,transmission_pars_fragment:Od,uv_pars_fragment:gd,uv_pars_vertex:Wd,uv_vertex:zd,worldpos_vertex:Vd,background_vert:Hd,background_frag:Gd,backgroundCube_vert:qd,backgroundCube_frag:Xd,cube_vert:Yd,cube_frag:Zd,depth_vert:Jd,depth_frag:$d,distanceRGBA_vert:Kd,distanceRGBA_frag:jd,equirect_vert:Qd,equirect_frag:ep,linedashed_vert:tp,linedashed_frag:np,meshbasic_vert:ip,meshbasic_frag:rp,meshlambert_vert:sp,meshlambert_frag:op,meshmatcap_vert:ap,meshmatcap_frag:lp,meshnormal_vert:cp,meshnormal_frag:hp,meshphong_vert:up,meshphong_frag:fp,meshphysical_vert:dp,meshphysical_frag:pp,meshtoon_vert:mp,meshtoon_frag:vp,points_vert:bp,points_frag:_p,shadow_vert:yp,shadow_frag:Sp,sprite_vert:Tp,sprite_frag:xp},ae={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},cn={basic:{uniforms:Mt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Mt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new ze(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Mt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Mt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Mt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new ze(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Mt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Mt([ae.points,ae.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Mt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Mt([ae.common,ae.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Mt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Mt([ae.sprite,ae.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Mt([ae.common,ae.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Mt([ae.lights,ae.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};cn.physical={uniforms:Mt([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var yo={r:0,b:0,g:0},oi=new Kt,Mp=new ct;function Ep(e,t,n,i,r,s,o){let a=new ze(0),c=s===!0?0:1,l,h,u=null,f=0,m=null;function y(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?n:t).get(b)),b}function S(_){let b=!1,M=y(_);M===null?p(a,c):M&&M.isColor&&(p(M,1),b=!0);let T=e.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function d(_,b){let M=y(b);M&&(M.isCubeTexture||M.mapping===Mr)?(h===void 0&&(h=new xt(new jt(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:si(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,w,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),oi.copy(b.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Mp.makeRotationFromEuler(oi)),h.material.toneMapped=qe.getTransfer(M.colorSpace)!==Je,(u!==M||f!==M.version||m!==e.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,m=e.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new xt(new mr(2,2),new Qt({name:"BackgroundMaterial",uniforms:si(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=qe.getTransfer(M.colorSpace)!==Je,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||m!==e.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,m=e.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,b){_.getRGB(yo,La(e)),i.buffers.color.setClear(yo.r,yo.g,yo.b,b,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,b=1){a.set(_),c=b,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:S,addToRenderList:d,dispose:v}}function Ap(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(E,k,L,z,q){let X=!1,V=u(z,L,k);s!==V&&(s=V,l(s.object)),X=m(E,z,L,q),X&&y(E,z,L,q),q!==null&&t.update(q,e.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,b(E,k,L,z),q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return e.createVertexArray()}function l(E){return e.bindVertexArray(E)}function h(E){return e.deleteVertexArray(E)}function u(E,k,L){let z=L.wireframe===!0,q=i[E.id];q===void 0&&(q={},i[E.id]=q);let X=q[k.id];X===void 0&&(X={},q[k.id]=X);let V=X[z];return V===void 0&&(V=f(c()),X[z]=V),V}function f(E){let k=[],L=[],z=[];for(let q=0;q<n;q++)k[q]=0,L[q]=0,z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:L,attributeDivisors:z,object:E,attributes:{},index:null}}function m(E,k,L,z){let q=s.attributes,X=k.attributes,V=0,W=L.getAttributes();for(let N in W)if(W[N].location>=0){let re=q[N],de=X[N];if(de===void 0&&(N==="instanceMatrix"&&E.instanceMatrix&&(de=E.instanceMatrix),N==="instanceColor"&&E.instanceColor&&(de=E.instanceColor)),re===void 0||re.attribute!==de||de&&re.data!==de.data)return!0;V++}return s.attributesNum!==V||s.index!==z}function y(E,k,L,z){let q={},X=k.attributes,V=0,W=L.getAttributes();for(let N in W)if(W[N].location>=0){let re=X[N];re===void 0&&(N==="instanceMatrix"&&E.instanceMatrix&&(re=E.instanceMatrix),N==="instanceColor"&&E.instanceColor&&(re=E.instanceColor));let de={};de.attribute=re,re&&re.data&&(de.data=re.data),q[N]=de,V++}s.attributes=q,s.attributesNum=V,s.index=z}function S(){let E=s.newAttributes;for(let k=0,L=E.length;k<L;k++)E[k]=0}function d(E){p(E,0)}function p(E,k){let L=s.newAttributes,z=s.enabledAttributes,q=s.attributeDivisors;L[E]=1,z[E]===0&&(e.enableVertexAttribArray(E),z[E]=1),q[E]!==k&&(e.vertexAttribDivisor(E,k),q[E]=k)}function v(){let E=s.newAttributes,k=s.enabledAttributes;for(let L=0,z=k.length;L<z;L++)k[L]!==E[L]&&(e.disableVertexAttribArray(L),k[L]=0)}function _(E,k,L,z,q,X,V){V===!0?e.vertexAttribIPointer(E,k,L,q,X):e.vertexAttribPointer(E,k,L,z,q,X)}function b(E,k,L,z){S();let q=z.attributes,X=L.getAttributes(),V=k.defaultAttributeValues;for(let W in X){let N=X[W];if(N.location>=0){let K=q[W];if(K===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(K=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(K=E.instanceColor)),K!==void 0){let re=K.normalized,de=K.itemSize,Ie=t.get(K);if(Ie===void 0)continue;let Fe=Ie.buffer,ge=Ie.type,Ye=Ie.bytesPerElement,J=ge===e.INT||ge===e.UNSIGNED_INT||K.gpuType===Os;if(K.isInterleavedBufferAttribute){let Q=K.data,pe=Q.stride,ke=K.offset;if(Q.isInstancedInterleavedBuffer){for(let Me=0;Me<N.locationSize;Me++)p(N.location+Me,Q.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Me=0;Me<N.locationSize;Me++)d(N.location+Me);e.bindBuffer(e.ARRAY_BUFFER,Fe);for(let Me=0;Me<N.locationSize;Me++)_(N.location+Me,de/N.locationSize,ge,re,pe*Ye,(ke+de/N.locationSize*Me)*Ye,J)}else{if(K.isInstancedBufferAttribute){for(let Q=0;Q<N.locationSize;Q++)p(N.location+Q,K.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Q=0;Q<N.locationSize;Q++)d(N.location+Q);e.bindBuffer(e.ARRAY_BUFFER,Fe);for(let Q=0;Q<N.locationSize;Q++)_(N.location+Q,de/N.locationSize,ge,re,de*Ye,de/N.locationSize*Q*Ye,J)}}else if(V!==void 0){let re=V[W];if(re!==void 0)switch(re.length){case 2:e.vertexAttrib2fv(N.location,re);break;case 3:e.vertexAttrib3fv(N.location,re);break;case 4:e.vertexAttrib4fv(N.location,re);break;default:e.vertexAttrib1fv(N.location,re)}}}}v()}function M(){P();for(let E in i){let k=i[E];for(let L in k){let z=k[L];for(let q in z)h(z[q].object),delete z[q];delete k[L]}delete i[E]}}function T(E){if(i[E.id]===void 0)return;let k=i[E.id];for(let L in k){let z=k[L];for(let q in z)h(z[q].object),delete z[q];delete k[L]}delete i[E.id]}function w(E){for(let k in i){let L=i[k];if(L[E.id]===void 0)continue;let z=L[E.id];for(let q in z)h(z[q].object),delete z[q];delete L[E.id]}}function P(){x(),o=!0,s!==r&&(s=r,l(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:x,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:S,enableAttribute:d,disableUnusedAttributes:v}}function Cp(e,t,n){let i;function r(l){i=l}function s(l,h){e.drawArrays(i,l,h),n.update(h,i,1)}function o(l,h,u){u!==0&&(e.drawArraysInstanced(i,l,h,u),n.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let m=0;for(let y=0;y<u;y++)m+=h[y];n.update(m,i,1)}function c(l,h,u,f){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<l.length;y++)o(l[y],h[y],f[y]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let y=0;for(let S=0;S<u;S++)y+=h[S]*f[S];n.update(y,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function wp(e,t,n,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==Gt&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let P=w===Ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==en&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ln&&!P)}function c(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),d=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=y>0,T=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:y,maxTextureSize:S,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:M,maxSamples:T}}function Pp(e){let t=this,n=null,i=0,r=!1,s=!1,o=new sn,a=new Ue,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||i!==0||r;return r=f,i=u.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){n=h(u,f,0)},this.setState=function(u,f,m){let y=u.clippingPlanes,S=u.clipIntersection,d=u.clipShadows,p=e.get(u);if(!r||y===null||y.length===0||s&&!d)s?h(null):l();else{let v=s?0:i,_=v*4,b=p.clippingState||null;c.value=b,b=h(y,f,_,m);for(let M=0;M!==_;++M)b[M]=n[M];p.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,m,y){let S=u!==null?u.length:0,d=null;if(S!==0){if(d=c.value,y!==!0||d===null){let p=m+S*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(d===null||d.length<p)&&(d=new Float32Array(p));for(let _=0,b=m;_!==S;++_,b+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(d,b),d[b+3]=o.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,d}}function Rp(e){let t=new WeakMap;function n(o,a){return a===Us?o.mapping=ii:a===Ns&&(o.mapping=ri),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Us||a===Ns)if(t.has(o)){let c=t.get(o).texture;return n(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ps(c.height);return l.fromEquirectangularTexture(e,o),t.set(o,l),o.addEventListener("dispose",r),n(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var gi=4,Rc=[.125,.215,.35,.446,.526,.582],ci=20,Oa=new Sr,kc=new ze,ga=null,Wa=0,za=0,Va=!1,li=(1+Math.sqrt(5))/2,Oi=1/li,Ic=[new O(-li,Oi,0),new O(li,Oi,0),new O(-Oi,0,li),new O(Oi,0,li),new O(0,li,-Oi),new O(0,li,Oi),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],kp=new O,xo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,r=100,s={}){let{size:o=256,position:a=kp}=s;ga=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,a),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ga,Wa,za),this._renderer.xr.enabled=Va,t.scissorTest=!1,So(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===ii||t.mapping===ri?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ga=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:Ui,format:Gt,colorSpace:Qn,depthBuffer:!1},r=Dc(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dc(t,n,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ip(s)),this._blurMaterial=Dp(s,t,n)}return r}_compileMaterial(t){let n=new xt(this._lodPlanes[0],t);this._renderer.compile(n,Oa)}_sceneToCubeUV(t,n,i,r,s){let c=new Tt(90,1,n,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,m=u.toneMapping;u.getClearColor(kc),u.toneMapping=En,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let S=new xn({name:"PMREM.Background",side:wt,depthWrite:!1,depthTest:!1}),d=new xt(new jt,S),p=!1,v=t.background;v?v.isColor&&(S.color.copy(v),t.background=null,p=!0):(S.color.copy(kc),p=!0);for(let _=0;_<6;_++){let b=_%3;b===0?(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[_],s.y,s.z)):b===1?(c.up.set(0,0,l[_]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[_],s.z)):(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[_]));let M=this._cubeSize;So(r,b*M,_>2?M:0,M,M),u.setRenderTarget(r),p&&u.render(d,c),u.render(t,c)}d.geometry.dispose(),d.material.dispose(),u.toneMapping=m,u.autoClear=f,t.background=v}_textureToCubeUV(t,n){let i=this._renderer,r=t.mapping===ii||t.mapping===ri;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fc());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new xt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;So(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(o,Oa)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ic[(r-s-1)%Ic.length];this._blur(t,s-1,s,o,a)}n.autoClear=i}_blur(t,n,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,n,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new xt(this._lodPlanes[r],l),f=l.uniforms,m=this._sizeLods[i]-1,y=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*ci-1),S=s/y,d=isFinite(s)?1+Math.floor(h*S):ci;d>ci&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${ci}`);let p=[],v=0;for(let w=0;w<ci;++w){let P=w/S,x=Math.exp(-P*P/2);p.push(x),w===0?v+=x:w<d&&(v+=2*x)}for(let w=0;w<p.length;w++)p[w]=p[w]/v;f.envMap.value=t.texture,f.samples.value=d,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=y,f.mipInt.value=_-i;let b=this._sizeLods[r],M=3*b*(r>_-gi?r-_+gi:0),T=4*(this._cubeSize-b);So(n,M,T,3*b,2*b),c.setRenderTarget(n),c.render(u,Oa)}};function Ip(e){let t=[],n=[],i=[],r=e,s=e-gi+1+Rc.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);n.push(a);let c=1/a;o>e-gi?c=Rc[o-e+gi-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,y=6,S=3,d=2,p=1,v=new Float32Array(S*y*m),_=new Float32Array(d*y*m),b=new Float32Array(p*y*m);for(let T=0;T<m;T++){let w=T%3*2/3-1,P=T>2?0:-1,x=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];v.set(x,S*y*T),_.set(f,d*y*T);let E=[T,T,T,T,T,T];b.set(E,p*y*T)}let M=new bt;M.setAttribute("position",new Ct(v,S)),M.setAttribute("uv",new Ct(_,d)),M.setAttribute("faceIndex",new Ct(b,p)),t.push(M),r>gi&&r--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Dc(e,t,n){let i=new on(e,t,n);return i.texture.mapping=Mr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function So(e,t,n,i,r){e.viewport.set(t,n,i,r),e.scissor.set(t,n,i,r)}function Dp(e,t,n){let i=new Float32Array(ci),r=new O(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ja(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Fc(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ja(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Lc(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function ja(){return`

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
	`}function Fp(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Us||c===Ns,h=c===ii||c===ri;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return n===null&&(n=new xo(e)),u=l?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return l&&m&&m.height>0||h&&m&&r(m)?(n===null&&(n=new xo(e)),u=l?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function Lp(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&Pi("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Up(e,t,n,i){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let y in f.attributes)t.remove(f.attributes[y]);f.removeEventListener("dispose",o),delete r[f.id];let m=s.get(f);m&&(t.remove(m),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,n.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)t.update(f[m],e.ARRAY_BUFFER)}function l(u){let f=[],m=u.index,y=u.attributes.position,S=0;if(m!==null){let v=m.array;S=m.version;for(let _=0,b=v.length;_<b;_+=3){let M=v[_+0],T=v[_+1],w=v[_+2];f.push(M,T,T,w,w,M)}}else if(y!==void 0){let v=y.array;S=y.version;for(let _=0,b=v.length/3-1;_<b;_+=3){let M=_+0,T=_+1,w=_+2;f.push(M,T,T,w,w,M)}}else return;let d=new(Fa(f)?rr:ir)(f,1);d.version=S;let p=s.get(u);p&&t.remove(p),s.set(u,d)}function h(u){let f=s.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Np(e,t,n){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,m){e.drawElements(i,m,s,f*o),n.update(m,i,1)}function l(f,m,y){y!==0&&(e.drawElementsInstanced(i,m,s,f*o,y),n.update(m,i,y))}function h(f,m,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,f,0,y);let d=0;for(let p=0;p<y;p++)d+=m[p];n.update(d,i,1)}function u(f,m,y,S){if(y===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<f.length;p++)l(f[p]/o,m[p],S[p]);else{d.multiDrawElementsInstancedWEBGL(i,m,0,s,f,0,S,0,y);let p=0;for(let v=0;v<y;v++)p+=m[v]*S[v];n.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Bp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(s/3);break;case e.LINES:n.lines+=a*(s/2);break;case e.LINE_STRIP:n.lines+=a*(s-1);break;case e.LINE_LOOP:n.lines+=a*s;break;case e.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function Op(e,t,n){let i=new WeakMap,r=new at;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let x=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;m===!0&&(_=1),y===!0&&(_=2),S===!0&&(_=3);let b=a.attributes.position.count*_,M=1;b>t.maxTextureSize&&(M=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*M*4*u),w=new er(T,b,M,u);w.type=ln,w.needsUpdate=!0;let P=_*4;for(let E=0;E<u;E++){let k=d[E],L=p[E],z=v[E],q=b*M*4*E;for(let X=0;X<k.count;X++){let V=X*P;m===!0&&(r.fromBufferAttribute(k,X),T[q+V+0]=r.x,T[q+V+1]=r.y,T[q+V+2]=r.z,T[q+V+3]=0),y===!0&&(r.fromBufferAttribute(L,X),T[q+V+4]=r.x,T[q+V+5]=r.y,T[q+V+6]=r.z,T[q+V+7]=0),S===!0&&(r.fromBufferAttribute(z,X),T[q+V+8]=r.x,T[q+V+9]=r.y,T[q+V+10]=r.z,T[q+V+11]=z.itemSize===4?r.w:1)}}f={count:u,texture:w,size:new We(b,M)},i.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let m=0;for(let S=0;S<l.length;S++)m+=l[S];let y=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(e,"morphTargetBaseInfluence",y),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),c.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:s}}function gp(e,t,n,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==l&&(t.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:s,dispose:o}}var Qc=new kt,Uc=new ur(1,1),eh=new er,th=new fs,nh=new or,Nc=[],Bc=[],Oc=new Float32Array(16),gc=new Float32Array(9),Wc=new Float32Array(4);function zi(e,t,n){let i=e[0];if(i<=0||i>0)return e;let r=t*n,s=Nc[r];if(s===void 0&&(s=new Float32Array(r),Nc[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(s,a)}return s}function ft(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function dt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Eo(e,t){let n=Bc[t];n===void 0&&(n=new Int32Array(t),Bc[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Wp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function zp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ft(n,t))return;e.uniform2fv(this.addr,t),dt(n,t)}}function Vp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ft(n,t))return;e.uniform3fv(this.addr,t),dt(n,t)}}function Hp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ft(n,t))return;e.uniform4fv(this.addr,t),dt(n,t)}}function Gp(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(ft(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),dt(n,t)}else{if(ft(n,i))return;Wc.set(i),e.uniformMatrix2fv(this.addr,!1,Wc),dt(n,i)}}function qp(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(ft(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),dt(n,t)}else{if(ft(n,i))return;gc.set(i),e.uniformMatrix3fv(this.addr,!1,gc),dt(n,i)}}function Xp(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(ft(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),dt(n,t)}else{if(ft(n,i))return;Oc.set(i),e.uniformMatrix4fv(this.addr,!1,Oc),dt(n,i)}}function Yp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Zp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ft(n,t))return;e.uniform2iv(this.addr,t),dt(n,t)}}function Jp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ft(n,t))return;e.uniform3iv(this.addr,t),dt(n,t)}}function $p(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ft(n,t))return;e.uniform4iv(this.addr,t),dt(n,t)}}function Kp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function jp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ft(n,t))return;e.uniform2uiv(this.addr,t),dt(n,t)}}function Qp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ft(n,t))return;e.uniform3uiv(this.addr,t),dt(n,t)}}function e0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ft(n,t))return;e.uniform4uiv(this.addr,t),dt(n,t)}}function t0(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let s;this.type===e.SAMPLER_2D_SHADOW?(Uc.compareFunction=Ia,s=Uc):s=Qc,n.setTexture2D(t||s,r)}function n0(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||th,r)}function i0(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||nh,r)}function r0(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||eh,r)}function s0(e){switch(e){case 5126:return Wp;case 35664:return zp;case 35665:return Vp;case 35666:return Hp;case 35674:return Gp;case 35675:return qp;case 35676:return Xp;case 5124:case 35670:return Yp;case 35667:case 35671:return Zp;case 35668:case 35672:return Jp;case 35669:case 35673:return $p;case 5125:return Kp;case 36294:return jp;case 36295:return Qp;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return r0}}function o0(e,t){e.uniform1fv(this.addr,t)}function a0(e,t){let n=zi(t,this.size,2);e.uniform2fv(this.addr,n)}function l0(e,t){let n=zi(t,this.size,3);e.uniform3fv(this.addr,n)}function c0(e,t){let n=zi(t,this.size,4);e.uniform4fv(this.addr,n)}function h0(e,t){let n=zi(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function u0(e,t){let n=zi(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function f0(e,t){let n=zi(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function d0(e,t){e.uniform1iv(this.addr,t)}function p0(e,t){e.uniform2iv(this.addr,t)}function m0(e,t){e.uniform3iv(this.addr,t)}function v0(e,t){e.uniform4iv(this.addr,t)}function b0(e,t){e.uniform1uiv(this.addr,t)}function _0(e,t){e.uniform2uiv(this.addr,t)}function y0(e,t){e.uniform3uiv(this.addr,t)}function S0(e,t){e.uniform4uiv(this.addr,t)}function T0(e,t,n){let i=this.cache,r=t.length,s=Eo(n,r);ft(i,s)||(e.uniform1iv(this.addr,s),dt(i,s));for(let o=0;o!==r;++o)n.setTexture2D(t[o]||Qc,s[o])}function x0(e,t,n){let i=this.cache,r=t.length,s=Eo(n,r);ft(i,s)||(e.uniform1iv(this.addr,s),dt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(t[o]||th,s[o])}function M0(e,t,n){let i=this.cache,r=t.length,s=Eo(n,r);ft(i,s)||(e.uniform1iv(this.addr,s),dt(i,s));for(let o=0;o!==r;++o)n.setTextureCube(t[o]||nh,s[o])}function E0(e,t,n){let i=this.cache,r=t.length,s=Eo(n,r);ft(i,s)||(e.uniform1iv(this.addr,s),dt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(t[o]||eh,s[o])}function A0(e){switch(e){case 5126:return o0;case 35664:return a0;case 35665:return l0;case 35666:return c0;case 35674:return h0;case 35675:return u0;case 35676:return f0;case 5124:case 35670:return d0;case 35667:case 35671:return p0;case 35668:case 35672:return m0;case 35669:case 35673:return v0;case 5125:return b0;case 36294:return _0;case 36295:return y0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return x0;case 35680:case 36300:case 36308:case 36293:return M0;case 36289:case 36303:case 36311:case 36292:return E0}}var Ga=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=s0(n.type)}},qa=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=A0(n.type)}},Xa=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,n[a.id],i)}}},Ha=/(\w+)(\])?(\[|\.)?/g;function zc(e,t){e.seq.push(t),e.map[t.id]=t}function C0(e,t,n){let i=e.name,r=i.length;for(Ha.lastIndex=0;;){let s=Ha.exec(i),o=Ha.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){zc(n,l===void 0?new Ga(a,e,t):new qa(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new Xa(a),zc(n,u)),n=u}}}var Wi=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(n,r),o=t.getUniformLocation(n,s.name);C0(s,o,this)}}setValue(t,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(t,i,r)}setOptional(t,n,i){let r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let s=0,o=n.length;s!==o;++s){let a=n[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,n){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in n&&i.push(o)}return i}};function Vc(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var w0=37297,P0=0;function R0(e,t){let n=e.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,n.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Hc=new Ue;function k0(e){qe._getMatrix(Hc,qe.workingColorSpace,e);let t=`mat3( ${Hc.elements.map(n=>n.toFixed(4))} )`;switch(qe.getTransfer(e)){case Ki:return[t,"LinearTransferOETF"];case Je:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Gc(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=(e.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+R0(e.getShaderSource(t),a)}else return s}function I0(e,t){let n=k0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function D0(e,t){let n;switch(t){case oc:n="Linear";break;case ac:n="Reinhard";break;case lc:n="Cineon";break;case cc:n="ACESFilmic";break;case uc:n="AgX";break;case fc:n="Neutral";break;case hc:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var To=new O;function F0(){qe.getLuminanceCoefficients(To);let e=To.x.toFixed(4),t=To.y.toFixed(4),n=To.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L0(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function U0(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function N0(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=e.getActiveAttrib(t,r),o=s.name,a=1;s.type===e.FLOAT_MAT2&&(a=2),s.type===e.FLOAT_MAT3&&(a=3),s.type===e.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function kr(e){return e!==""}function qc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var B0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ya(e){return e.replace(B0,g0)}var O0=new Map;function g0(e,t){let n=Oe[t];if(n===void 0){let i=O0.get(t);if(i!==void 0)n=Oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ya(n)}var W0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yc(e){return e.replace(W0,z0)}function z0(e,t,n,i){let r="";for(let s=parseInt(t);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Zc(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function V0(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===xr?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===gl?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===an&&(t="SHADOWMAP_TYPE_VSM"),t}function H0(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case ii:case ri:t="ENVMAP_TYPE_CUBE";break;case Mr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function G0(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===ri&&(t="ENVMAP_MODE_REFRACTION"),t}function q0(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Sa:t="ENVMAP_BLENDING_MULTIPLY";break;case rc:t="ENVMAP_BLENDING_MIX";break;case sc:t="ENVMAP_BLENDING_ADD";break}return t}function X0(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Y0(e,t,n,i){let r=e.getContext(),s=n.defines,o=n.vertexShader,a=n.fragmentShader,c=V0(n),l=H0(n),h=G0(n),u=q0(n),f=X0(n),m=L0(n),y=U0(s),S=r.createProgram(),d,p,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(kr).join(`
`),d.length>0&&(d+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(kr).join(`
`),p.length>0&&(p+=`
`)):(d=[Zc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),p=[Zc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==En?"#define TONE_MAPPING":"",n.toneMapping!==En?Oe.tonemapping_pars_fragment:"",n.toneMapping!==En?D0("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,I0("linearToOutputTexel",n.outputColorSpace),F0(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(kr).join(`
`)),o=Ya(o),o=qc(o,n),o=Xc(o,n),a=Ya(a),a=qc(a,n),a=Xc(a,n),o=Yc(o),a=Yc(a),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,p=["#define varying in",n.glslVersion===Da?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Da?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+d+o,b=v+p+a,M=Vc(r,r.VERTEX_SHADER,_),T=Vc(r,r.FRAGMENT_SHADER,b);r.attachShader(S,M),r.attachShader(S,T),n.index0AttributeName!==void 0?r.bindAttribLocation(S,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function w(k){if(e.debug.checkShaderErrors){let L=r.getProgramInfoLog(S)||"",z=r.getShaderInfoLog(M)||"",q=r.getShaderInfoLog(T)||"",X=L.trim(),V=z.trim(),W=q.trim(),N=!0,K=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(N=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,S,M,T);else{let re=Gc(r,M,"vertex"),de=Gc(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+X+`
`+re+`
`+de)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(V===""||W==="")&&(K=!1);K&&(k.diagnostics={runnable:N,programLog:X,vertexShader:{log:V,prefix:d},fragmentShader:{log:W,prefix:p}})}r.deleteShader(M),r.deleteShader(T),P=new Wi(r,S),x=N0(r,S)}let P;this.getUniforms=function(){return P===void 0&&w(this),P};let x;this.getAttributes=function(){return x===void 0&&w(this),x};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(S,w0)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=P0++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=M,this.fragmentShader=T,this}var Z0=0,Za=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Ja(t),n.set(t,i)),i}},Ja=class{constructor(t){this.id=Z0++,this.code=t,this.usedTimes=0}};function J0(e,t,n,i,r,s,o){let a=new nr,c=new Za,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,m=r.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,E,k,L,z){let q=L.fog,X=z.geometry,V=x.isMeshStandardMaterial?L.environment:null,W=(x.isMeshStandardMaterial?n:t).get(x.envMap||V),N=W&&W.mapping===Mr?W.image.height:null,K=y[x.type];x.precision!==null&&(m=r.getMaxPrecision(x.precision),m!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",m,"instead."));let re=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,de=re!==void 0?re.length:0,Ie=0;X.morphAttributes.position!==void 0&&(Ie=1),X.morphAttributes.normal!==void 0&&(Ie=2),X.morphAttributes.color!==void 0&&(Ie=3);let Fe,ge,Ye,J;if(K){let Ze=cn[K];Fe=Ze.vertexShader,ge=Ze.fragmentShader}else Fe=x.vertexShader,ge=x.fragmentShader,c.update(x),Ye=c.getVertexShaderID(x),J=c.getFragmentShaderID(x);let Q=e.getRenderTarget(),pe=e.state.buffers.depth.getReversed(),ke=z.isInstancedMesh===!0,Me=z.isBatchedMesh===!0,Ge=!!x.map,_t=!!x.matcap,I=!!W,it=!!x.aoMap,Le=!!x.lightMap,Pe=!!x.bumpMap,be=!!x.normalMap,rt=!!x.displacementMap,_e=!!x.emissiveMap,Be=!!x.metalnessMap,pt=!!x.roughnessMap,ht=x.anisotropy>0,R=x.clearcoat>0,A=x.dispersion>0,g=x.iridescence>0,Z=x.sheen>0,j=x.transmission>0,Y=ht&&!!x.anisotropyMap,xe=R&&!!x.clearcoatMap,se=R&&!!x.clearcoatNormalMap,ye=R&&!!x.clearcoatRoughnessMap,Se=g&&!!x.iridescenceMap,ne=g&&!!x.iridescenceThicknessMap,he=Z&&!!x.sheenColorMap,we=Z&&!!x.sheenRoughnessMap,Te=!!x.specularMap,le=!!x.specularColorMap,Ne=!!x.specularIntensityMap,F=j&&!!x.transmissionMap,ie=j&&!!x.thicknessMap,oe=!!x.gradientMap,fe=!!x.alphaMap,ee=x.alphaTest>0,$=!!x.alphaHash,ve=!!x.extensions,De=En;x.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(De=e.toneMapping);let et={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Fe,fragmentShader:ge,defines:x.defines,customVertexShaderID:Ye,customFragmentShaderID:J,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:m,batching:Me,batchingColor:Me&&z._colorsTexture!==null,instancing:ke,instancingColor:ke&&z.instanceColor!==null,instancingMorph:ke&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?e.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Qn,alphaToCoverage:!!x.alphaToCoverage,map:Ge,matcap:_t,envMap:I,envMapMode:I&&W.mapping,envMapCubeUVHeight:N,aoMap:it,lightMap:Le,bumpMap:Pe,normalMap:be,displacementMap:f&&rt,emissiveMap:_e,normalMapObjectSpace:be&&x.normalMapType===vc,normalMapTangentSpace:be&&x.normalMapType===ka,metalnessMap:Be,roughnessMap:pt,anisotropy:ht,anisotropyMap:Y,clearcoat:R,clearcoatMap:xe,clearcoatNormalMap:se,clearcoatRoughnessMap:ye,dispersion:A,iridescence:g,iridescenceMap:Se,iridescenceThicknessMap:ne,sheen:Z,sheenColorMap:he,sheenRoughnessMap:we,specularMap:Te,specularColorMap:le,specularIntensityMap:Ne,transmission:j,transmissionMap:F,thicknessMap:ie,gradientMap:oe,opaque:x.transparent===!1&&x.blending===Kn&&x.alphaToCoverage===!1,alphaMap:fe,alphaTest:ee,alphaHash:$,combine:x.combine,mapUv:Ge&&S(x.map.channel),aoMapUv:it&&S(x.aoMap.channel),lightMapUv:Le&&S(x.lightMap.channel),bumpMapUv:Pe&&S(x.bumpMap.channel),normalMapUv:be&&S(x.normalMap.channel),displacementMapUv:rt&&S(x.displacementMap.channel),emissiveMapUv:_e&&S(x.emissiveMap.channel),metalnessMapUv:Be&&S(x.metalnessMap.channel),roughnessMapUv:pt&&S(x.roughnessMap.channel),anisotropyMapUv:Y&&S(x.anisotropyMap.channel),clearcoatMapUv:xe&&S(x.clearcoatMap.channel),clearcoatNormalMapUv:se&&S(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&S(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&S(x.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&S(x.iridescenceThicknessMap.channel),sheenColorMapUv:he&&S(x.sheenColorMap.channel),sheenRoughnessMapUv:we&&S(x.sheenRoughnessMap.channel),specularMapUv:Te&&S(x.specularMap.channel),specularColorMapUv:le&&S(x.specularColorMap.channel),specularIntensityMapUv:Ne&&S(x.specularIntensityMap.channel),transmissionMapUv:F&&S(x.transmissionMap.channel),thicknessMapUv:ie&&S(x.thicknessMap.channel),alphaMapUv:fe&&S(x.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(be||ht),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(Ge||fe),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:z.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Ie,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:e.shadowMap.enabled&&k.length>0,shadowMapType:e.shadowMap.type,toneMapping:De,decodeVideoTexture:Ge&&x.map.isVideoTexture===!0&&qe.getTransfer(x.map.colorSpace)===Je,decodeVideoTextureEmissive:_e&&x.emissiveMap.isVideoTexture===!0&&qe.getTransfer(x.emissiveMap.colorSpace)===Je,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===It,flipSided:x.side===wt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ve&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&x.extensions.multiDraw===!0||Me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function p(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let k in x.defines)E.push(k),E.push(x.defines[k]);return x.isRawShaderMaterial===!1&&(v(E,x),_(E,x),E.push(e.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function v(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function _(x,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),x.push(a.mask)}function b(x){let E=y[x.type],k;if(E){let L=cn[E];k=wc.clone(L.uniforms)}else k=x.uniforms;return k}function M(x,E){let k;for(let L=0,z=h.length;L<z;L++){let q=h[L];if(q.cacheKey===E){k=q,++k.usedTimes;break}}return k===void 0&&(k=new Y0(e,E,x,s),h.push(k)),k}function T(x){if(--x.usedTimes===0){let E=h.indexOf(x);h[E]=h[h.length-1],h.pop(),x.destroy()}}function w(x){c.remove(x)}function P(){c.dispose()}return{getParameters:d,getProgramCacheKey:p,getUniforms:b,acquireProgram:M,releaseProgram:T,releaseShaderCache:w,programs:h,dispose:P}}function $0(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function r(o,a,c){e.get(o)[a]=c}function s(){e=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:s}}function K0(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Jc(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function $c(){let e=[],t=0,n=[],i=[],r=[];function s(){t=0,n.length=0,i.length=0,r.length=0}function o(u,f,m,y,S,d){let p=e[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:m,groupOrder:y,renderOrder:u.renderOrder,z:S,group:d},e[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=m,p.groupOrder=y,p.renderOrder=u.renderOrder,p.z=S,p.group=d),t++,p}function a(u,f,m,y,S,d){let p=o(u,f,m,y,S,d);m.transmission>0?i.push(p):m.transparent===!0?r.push(p):n.push(p)}function c(u,f,m,y,S,d){let p=o(u,f,m,y,S,d);m.transmission>0?i.unshift(p):m.transparent===!0?r.unshift(p):n.unshift(p)}function l(u,f){n.length>1&&n.sort(u||K0),i.length>1&&i.sort(f||Jc),r.length>1&&r.sort(f||Jc)}function h(){for(let u=t,f=e.length;u<f;u++){let m=e[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function j0(){let e=new WeakMap;function t(i,r){let s=e.get(i),o;return s===void 0?(o=new $c,e.set(i,[o])):r>=s.length?(o=new $c,s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Q0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new O,color:new ze};break;case"SpotLight":n={position:new O,direction:new O,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new ze,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":n={color:new ze,position:new O,halfWidth:new O,halfHeight:new O};break}return e[t.id]=n,n}}}function em(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var tm=0;function nm(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function im(e){let t=new Q0,n=em(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);let r=new O,s=new ct,o=new ct;function a(l){let h=0,u=0,f=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let m=0,y=0,S=0,d=0,p=0,v=0,_=0,b=0,M=0,T=0,w=0;l.sort(nm);for(let x=0,E=l.length;x<E;x++){let k=l[x],L=k.color,z=k.intensity,q=k.distance,X=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)h+=L.r*z,u+=L.g*z,f+=L.b*z;else if(k.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(k.sh.coefficients[V],z);w++}else if(k.isDirectionalLight){let V=t.get(k);if(V.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let W=k.shadow,N=n.get(k);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,i.directionalShadow[m]=N,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=k.shadow.matrix,v++}i.directional[m]=V,m++}else if(k.isSpotLight){let V=t.get(k);V.position.setFromMatrixPosition(k.matrixWorld),V.color.copy(L).multiplyScalar(z),V.distance=q,V.coneCos=Math.cos(k.angle),V.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),V.decay=k.decay,i.spot[S]=V;let W=k.shadow;if(k.map&&(i.spotLightMap[M]=k.map,M++,W.updateMatrices(k),k.castShadow&&T++),i.spotLightMatrix[S]=W.matrix,k.castShadow){let N=n.get(k);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,i.spotShadow[S]=N,i.spotShadowMap[S]=X,b++}S++}else if(k.isRectAreaLight){let V=t.get(k);V.color.copy(L).multiplyScalar(z),V.halfWidth.set(k.width*.5,0,0),V.halfHeight.set(0,k.height*.5,0),i.rectArea[d]=V,d++}else if(k.isPointLight){let V=t.get(k);if(V.color.copy(k.color).multiplyScalar(k.intensity),V.distance=k.distance,V.decay=k.decay,k.castShadow){let W=k.shadow,N=n.get(k);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,N.shadowCameraNear=W.camera.near,N.shadowCameraFar=W.camera.far,i.pointShadow[y]=N,i.pointShadowMap[y]=X,i.pointShadowMatrix[y]=k.shadow.matrix,_++}i.point[y]=V,y++}else if(k.isHemisphereLight){let V=t.get(k);V.skyColor.copy(k.color).multiplyScalar(z),V.groundColor.copy(k.groundColor).multiplyScalar(z),i.hemi[p]=V,p++}}d>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let P=i.hash;(P.directionalLength!==m||P.pointLength!==y||P.spotLength!==S||P.rectAreaLength!==d||P.hemiLength!==p||P.numDirectionalShadows!==v||P.numPointShadows!==_||P.numSpotShadows!==b||P.numSpotMaps!==M||P.numLightProbes!==w)&&(i.directional.length=m,i.spot.length=S,i.rectArea.length=d,i.point.length=y,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=b+M-T,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=w,P.directionalLength=m,P.pointLength=y,P.spotLength=S,P.rectAreaLength=d,P.hemiLength=p,P.numDirectionalShadows=v,P.numPointShadows=_,P.numSpotShadows=b,P.numSpotMaps=M,P.numLightProbes=w,i.version=tm++)}function c(l,h){let u=0,f=0,m=0,y=0,S=0,d=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let _=l[p];if(_.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(d),u++}else if(_.isSpotLight){let b=i.spot[m];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(d),m++}else if(_.isRectAreaLight){let b=i.rectArea[y];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(d),o.identity(),s.copy(_.matrixWorld),s.premultiply(d),o.extractRotation(s),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(d),f++}else if(_.isHemisphereLight){let b=i.hemi[S];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(d),S++}}}return{setup:a,setupView:c,state:i}}function Kc(e){let t=new im(e),n=[],i=[];function r(h){l.camera=h,n.length=0,i.length=0}function s(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function c(h){t.setupView(n,h)}let l={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function rm(e){let t=new WeakMap;function n(r,s=0){let o=t.get(r),a;return o===void 0?(a=new Kc(e),t.set(r,[a])):s>=o.length?(a=new Kc(e),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:n,dispose:i}}var sm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,om=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function am(e,t,n){let i=new Ii,r=new We,s=new We,o=new at,a=new vs({depthPacking:mc}),c=new bs,l={},h=n.maxTextureSize,u={[_n]:wt,[wt]:_n,[It]:It},f=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:sm,fragmentShader:om}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let y=new bt;y.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new xt(y,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let p=this.type;this.render=function(T,w,P){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;let x=e.getRenderTarget(),E=e.getActiveCubeFace(),k=e.getActiveMipmapLevel(),L=e.state;L.setBlending(Mn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let z=p!==an&&this.type===an,q=p===an&&this.type!==an;for(let X=0,V=T.length;X<V;X++){let W=T[X],N=W.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let K=N.getFrameExtents();if(r.multiply(K),s.copy(N.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/K.x),r.x=s.x*K.x,N.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/K.y),r.y=s.y*K.y,N.mapSize.y=s.y)),N.map===null||z===!0||q===!0){let de=this.type!==an?{minFilter:Ht,magFilter:Ht}:{};N.map!==null&&N.map.dispose(),N.map=new on(r.x,r.y,de),N.map.texture.name=W.name+".shadowMap",N.camera.updateProjectionMatrix()}e.setRenderTarget(N.map),e.clear();let re=N.getViewportCount();for(let de=0;de<re;de++){let Ie=N.getViewport(de);o.set(s.x*Ie.x,s.y*Ie.y,s.x*Ie.z,s.y*Ie.w),L.viewport(o),N.updateMatrices(W,de),i=N.getFrustum(),b(w,P,N.camera,W,this.type)}N.isPointLightShadow!==!0&&this.type===an&&v(N,P),N.needsUpdate=!1}p=this.type,d.needsUpdate=!1,e.setRenderTarget(x,E,k)};function v(T,w){let P=t.update(S);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new on(r.x,r.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(w,null,P,f,S,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(w,null,P,m,S,null)}function _(T,w,P,x){let E=null,k=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(k!==void 0)E=k;else if(E=P.isPointLight===!0?c:a,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let L=E.uuid,z=w.uuid,q=l[L];q===void 0&&(q={},l[L]=q);let X=q[z];X===void 0&&(X=E.clone(),q[z]=X,w.addEventListener("dispose",M)),E=X}if(E.visible=w.visible,E.wireframe=w.wireframe,x===an?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:u[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,P.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=e.properties.get(E);L.light=P}return E}function b(T,w,P,x,E){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===an)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let z=t.update(T),q=T.material;if(Array.isArray(q)){let X=z.groups;for(let V=0,W=X.length;V<W;V++){let N=X[V],K=q[N.materialIndex];if(K&&K.visible){let re=_(T,K,x,E);T.onBeforeShadow(e,T,w,P,z,re,N),e.renderBufferDirect(P,null,z,re,T,N),T.onAfterShadow(e,T,w,P,z,re,N)}}}else if(q.visible){let X=_(T,q,x,E);T.onBeforeShadow(e,T,w,P,z,X,null),e.renderBufferDirect(P,null,z,X,T,null),T.onAfterShadow(e,T,w,P,z,X,null)}}let L=T.children;for(let z=0,q=L.length;z<q;z++)b(L[z],w,P,x,E)}function M(T){T.target.removeEventListener("dispose",M);for(let P in l){let x=l[P],E=T.target.uuid;E in x&&(x[E].dispose(),delete x[E])}}}var lm={[Ps]:Rs,[ks]:Fs,[Is]:Ls,[jn]:Ds,[Rs]:Ps,[Fs]:ks,[Ls]:Is,[Ds]:jn};function cm(e,t){function n(){let F=!1,ie=new at,oe=null,fe=new at(0,0,0,0);return{setMask:function(ee){oe!==ee&&!F&&(e.colorMask(ee,ee,ee,ee),oe=ee)},setLocked:function(ee){F=ee},setClear:function(ee,$,ve,De,et){et===!0&&(ee*=De,$*=De,ve*=De),ie.set(ee,$,ve,De),fe.equals(ie)===!1&&(e.clearColor(ee,$,ve,De),fe.copy(ie))},reset:function(){F=!1,oe=null,fe.set(-1,0,0,0)}}}function i(){let F=!1,ie=!1,oe=null,fe=null,ee=null;return{setReversed:function($){if(ie!==$){let ve=t.get("EXT_clip_control");$?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),ie=$;let De=ee;ee=null,this.setClear(De)}},getReversed:function(){return ie},setTest:function($){$?Q(e.DEPTH_TEST):pe(e.DEPTH_TEST)},setMask:function($){oe!==$&&!F&&(e.depthMask($),oe=$)},setFunc:function($){if(ie&&($=lm[$]),fe!==$){switch($){case Ps:e.depthFunc(e.NEVER);break;case Rs:e.depthFunc(e.ALWAYS);break;case ks:e.depthFunc(e.LESS);break;case jn:e.depthFunc(e.LEQUAL);break;case Is:e.depthFunc(e.EQUAL);break;case Ds:e.depthFunc(e.GEQUAL);break;case Fs:e.depthFunc(e.GREATER);break;case Ls:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}fe=$}},setLocked:function($){F=$},setClear:function($){ee!==$&&(ie&&($=1-$),e.clearDepth($),ee=$)},reset:function(){F=!1,oe=null,fe=null,ee=null,ie=!1}}}function r(){let F=!1,ie=null,oe=null,fe=null,ee=null,$=null,ve=null,De=null,et=null;return{setTest:function(Ze){F||(Ze?Q(e.STENCIL_TEST):pe(e.STENCIL_TEST))},setMask:function(Ze){ie!==Ze&&!F&&(e.stencilMask(Ze),ie=Ze)},setFunc:function(Ze,un,rn){(oe!==Ze||fe!==un||ee!==rn)&&(e.stencilFunc(Ze,un,rn),oe=Ze,fe=un,ee=rn)},setOp:function(Ze,un,rn){($!==Ze||ve!==un||De!==rn)&&(e.stencilOp(Ze,un,rn),$=Ze,ve=un,De=rn)},setLocked:function(Ze){F=Ze},setClear:function(Ze){et!==Ze&&(e.clearStencil(Ze),et=Ze)},reset:function(){F=!1,ie=null,oe=null,fe=null,ee=null,$=null,ve=null,De=null,et=null}}}let s=new n,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,m=[],y=null,S=!1,d=null,p=null,v=null,_=null,b=null,M=null,T=null,w=new ze(0,0,0),P=0,x=!1,E=null,k=null,L=null,z=null,q=null,X=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,W=0,N=e.getParameter(e.VERSION);N.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(N)[1]),V=W>=1):N.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),V=W>=2);let K=null,re={},de=e.getParameter(e.SCISSOR_BOX),Ie=e.getParameter(e.VIEWPORT),Fe=new at().fromArray(de),ge=new at().fromArray(Ie);function Ye(F,ie,oe,fe){let ee=new Uint8Array(4),$=e.createTexture();e.bindTexture(F,$),e.texParameteri(F,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(F,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ve=0;ve<oe;ve++)F===e.TEXTURE_3D||F===e.TEXTURE_2D_ARRAY?e.texImage3D(ie,0,e.RGBA,1,1,fe,0,e.RGBA,e.UNSIGNED_BYTE,ee):e.texImage2D(ie+ve,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ee);return $}let J={};J[e.TEXTURE_2D]=Ye(e.TEXTURE_2D,e.TEXTURE_2D,1),J[e.TEXTURE_CUBE_MAP]=Ye(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[e.TEXTURE_2D_ARRAY]=Ye(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),J[e.TEXTURE_3D]=Ye(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(e.DEPTH_TEST),o.setFunc(jn),Pe(!1),be(va),Q(e.CULL_FACE),it(Mn);function Q(F){h[F]!==!0&&(e.enable(F),h[F]=!0)}function pe(F){h[F]!==!1&&(e.disable(F),h[F]=!1)}function ke(F,ie){return u[F]!==ie?(e.bindFramebuffer(F,ie),u[F]=ie,F===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=ie),F===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=ie),!0):!1}function Me(F,ie){let oe=m,fe=!1;if(F){oe=f.get(ie),oe===void 0&&(oe=[],f.set(ie,oe));let ee=F.textures;if(oe.length!==ee.length||oe[0]!==e.COLOR_ATTACHMENT0){for(let $=0,ve=ee.length;$<ve;$++)oe[$]=e.COLOR_ATTACHMENT0+$;oe.length=ee.length,fe=!0}}else oe[0]!==e.BACK&&(oe[0]=e.BACK,fe=!0);fe&&e.drawBuffers(oe)}function Ge(F){return y!==F?(e.useProgram(F),y=F,!0):!1}let _t={[Ln]:e.FUNC_ADD,[zl]:e.FUNC_SUBTRACT,[Vl]:e.FUNC_REVERSE_SUBTRACT};_t[Hl]=e.MIN,_t[Gl]=e.MAX;let I={[ql]:e.ZERO,[Xl]:e.ONE,[Yl]:e.SRC_COLOR,[rs]:e.SRC_ALPHA,[Ql]:e.SRC_ALPHA_SATURATE,[Kl]:e.DST_COLOR,[Jl]:e.DST_ALPHA,[Zl]:e.ONE_MINUS_SRC_COLOR,[ss]:e.ONE_MINUS_SRC_ALPHA,[jl]:e.ONE_MINUS_DST_COLOR,[$l]:e.ONE_MINUS_DST_ALPHA,[ec]:e.CONSTANT_COLOR,[tc]:e.ONE_MINUS_CONSTANT_COLOR,[nc]:e.CONSTANT_ALPHA,[ic]:e.ONE_MINUS_CONSTANT_ALPHA};function it(F,ie,oe,fe,ee,$,ve,De,et,Ze){if(F===Mn){S===!0&&(pe(e.BLEND),S=!1);return}if(S===!1&&(Q(e.BLEND),S=!0),F!==Wl){if(F!==d||Ze!==x){if((p!==Ln||b!==Ln)&&(e.blendEquation(e.FUNC_ADD),p=Ln,b=Ln),Ze)switch(F){case Kn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ba:e.blendFunc(e.ONE,e.ONE);break;case _a:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ya:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Kn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ba:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case _a:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ya:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}v=null,_=null,M=null,T=null,w.set(0,0,0),P=0,d=F,x=Ze}return}ee=ee||ie,$=$||oe,ve=ve||fe,(ie!==p||ee!==b)&&(e.blendEquationSeparate(_t[ie],_t[ee]),p=ie,b=ee),(oe!==v||fe!==_||$!==M||ve!==T)&&(e.blendFuncSeparate(I[oe],I[fe],I[$],I[ve]),v=oe,_=fe,M=$,T=ve),(De.equals(w)===!1||et!==P)&&(e.blendColor(De.r,De.g,De.b,et),w.copy(De),P=et),d=F,x=!1}function Le(F,ie){F.side===It?pe(e.CULL_FACE):Q(e.CULL_FACE);let oe=F.side===wt;ie&&(oe=!oe),Pe(oe),F.blending===Kn&&F.transparent===!1?it(Mn):it(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let fe=F.stencilWrite;a.setTest(fe),fe&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),_e(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Q(e.SAMPLE_ALPHA_TO_COVERAGE):pe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(F){E!==F&&(F?e.frontFace(e.CW):e.frontFace(e.CCW),E=F)}function be(F){F!==Bl?(Q(e.CULL_FACE),F!==k&&(F===va?e.cullFace(e.BACK):F===Ol?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):pe(e.CULL_FACE),k=F}function rt(F){F!==L&&(V&&e.lineWidth(F),L=F)}function _e(F,ie,oe){F?(Q(e.POLYGON_OFFSET_FILL),(z!==ie||q!==oe)&&(e.polygonOffset(ie,oe),z=ie,q=oe)):pe(e.POLYGON_OFFSET_FILL)}function Be(F){F?Q(e.SCISSOR_TEST):pe(e.SCISSOR_TEST)}function pt(F){F===void 0&&(F=e.TEXTURE0+X-1),K!==F&&(e.activeTexture(F),K=F)}function ht(F,ie,oe){oe===void 0&&(K===null?oe=e.TEXTURE0+X-1:oe=K);let fe=re[oe];fe===void 0&&(fe={type:void 0,texture:void 0},re[oe]=fe),(fe.type!==F||fe.texture!==ie)&&(K!==oe&&(e.activeTexture(oe),K=oe),e.bindTexture(F,ie||J[F]),fe.type=F,fe.texture=ie)}function R(){let F=re[K];F!==void 0&&F.type!==void 0&&(e.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function A(){try{e.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function g(){try{e.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{e.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{e.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{e.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xe(){try{e.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{e.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ye(){try{e.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Se(){try{e.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ne(){try{e.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function he(F){Fe.equals(F)===!1&&(e.scissor(F.x,F.y,F.z,F.w),Fe.copy(F))}function we(F){ge.equals(F)===!1&&(e.viewport(F.x,F.y,F.z,F.w),ge.copy(F))}function Te(F,ie){let oe=l.get(ie);oe===void 0&&(oe=new WeakMap,l.set(ie,oe));let fe=oe.get(F);fe===void 0&&(fe=e.getUniformBlockIndex(ie,F.name),oe.set(F,fe))}function le(F,ie){let fe=l.get(ie).get(F);c.get(ie)!==fe&&(e.uniformBlockBinding(ie,fe,F.__bindingPointIndex),c.set(ie,fe))}function Ne(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},K=null,re={},u={},f=new WeakMap,m=[],y=null,S=!1,d=null,p=null,v=null,_=null,b=null,M=null,T=null,w=new ze(0,0,0),P=0,x=!1,E=null,k=null,L=null,z=null,q=null,Fe.set(0,0,e.canvas.width,e.canvas.height),ge.set(0,0,e.canvas.width,e.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Q,disable:pe,bindFramebuffer:ke,drawBuffers:Me,useProgram:Ge,setBlending:it,setMaterial:Le,setFlipSided:Pe,setCullFace:be,setLineWidth:rt,setPolygonOffset:_e,setScissorTest:Be,activeTexture:pt,bindTexture:ht,unbindTexture:R,compressedTexImage2D:A,compressedTexImage3D:g,texImage2D:Se,texImage3D:ne,updateUBOMapping:Te,uniformBlockBinding:le,texStorage2D:se,texStorage3D:ye,texSubImage2D:Z,texSubImage3D:j,compressedTexSubImage2D:Y,compressedTexSubImage3D:xe,scissor:he,viewport:we,reset:Ne}}function hm(e,t,n,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new We,h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(R,A){return m?new OffscreenCanvas(R,A):Qi("canvas")}function S(R,A,g){let Z=1,j=ht(R);if((j.width>g||j.height>g)&&(Z=g/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Y=Math.floor(Z*j.width),xe=Math.floor(Z*j.height);u===void 0&&(u=y(Y,xe));let se=A?y(Y,xe):u;return se.width=Y,se.height=xe,se.getContext("2d").drawImage(R,0,0,Y,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+xe+")."),se}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function d(R){return R.generateMipmaps}function p(R){e.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(R,A,g,Z,j=!1){if(R!==null){if(e[R]!==void 0)return e[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=A;if(A===e.RED&&(g===e.FLOAT&&(Y=e.R32F),g===e.HALF_FLOAT&&(Y=e.R16F),g===e.UNSIGNED_BYTE&&(Y=e.R8)),A===e.RED_INTEGER&&(g===e.UNSIGNED_BYTE&&(Y=e.R8UI),g===e.UNSIGNED_SHORT&&(Y=e.R16UI),g===e.UNSIGNED_INT&&(Y=e.R32UI),g===e.BYTE&&(Y=e.R8I),g===e.SHORT&&(Y=e.R16I),g===e.INT&&(Y=e.R32I)),A===e.RG&&(g===e.FLOAT&&(Y=e.RG32F),g===e.HALF_FLOAT&&(Y=e.RG16F),g===e.UNSIGNED_BYTE&&(Y=e.RG8)),A===e.RG_INTEGER&&(g===e.UNSIGNED_BYTE&&(Y=e.RG8UI),g===e.UNSIGNED_SHORT&&(Y=e.RG16UI),g===e.UNSIGNED_INT&&(Y=e.RG32UI),g===e.BYTE&&(Y=e.RG8I),g===e.SHORT&&(Y=e.RG16I),g===e.INT&&(Y=e.RG32I)),A===e.RGB_INTEGER&&(g===e.UNSIGNED_BYTE&&(Y=e.RGB8UI),g===e.UNSIGNED_SHORT&&(Y=e.RGB16UI),g===e.UNSIGNED_INT&&(Y=e.RGB32UI),g===e.BYTE&&(Y=e.RGB8I),g===e.SHORT&&(Y=e.RGB16I),g===e.INT&&(Y=e.RGB32I)),A===e.RGBA_INTEGER&&(g===e.UNSIGNED_BYTE&&(Y=e.RGBA8UI),g===e.UNSIGNED_SHORT&&(Y=e.RGBA16UI),g===e.UNSIGNED_INT&&(Y=e.RGBA32UI),g===e.BYTE&&(Y=e.RGBA8I),g===e.SHORT&&(Y=e.RGBA16I),g===e.INT&&(Y=e.RGBA32I)),A===e.RGB&&(g===e.UNSIGNED_INT_5_9_9_9_REV&&(Y=e.RGB9_E5),g===e.UNSIGNED_INT_10F_11F_11F_REV&&(Y=e.R11F_G11F_B10F)),A===e.RGBA){let xe=j?Ki:qe.getTransfer(Z);g===e.FLOAT&&(Y=e.RGBA32F),g===e.HALF_FLOAT&&(Y=e.RGBA16F),g===e.UNSIGNED_BYTE&&(Y=xe===Je?e.SRGB8_ALPHA8:e.RGBA8),g===e.UNSIGNED_SHORT_4_4_4_4&&(Y=e.RGBA4),g===e.UNSIGNED_SHORT_5_5_5_1&&(Y=e.RGB5_A1)}return(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function b(R,A){let g;return R?A===null||A===zn||A===Ni?g=e.DEPTH24_STENCIL8:A===ln?g=e.DEPTH32F_STENCIL8:A===Li&&(g=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===zn||A===Ni?g=e.DEPTH_COMPONENT24:A===ln?g=e.DEPTH_COMPONENT32F:A===Li&&(g=e.DEPTH_COMPONENT16),g}function M(R,A){return d(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ht&&R.minFilter!==$t?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function T(R){let A=R.target;A.removeEventListener("dispose",T),P(A),A.isVideoTexture&&h.delete(A)}function w(R){let A=R.target;A.removeEventListener("dispose",w),E(A)}function P(R){let A=i.get(R);if(A.__webglInit===void 0)return;let g=R.source,Z=f.get(g);if(Z){let j=Z[A.__cacheKey];j.usedTimes--,j.usedTimes===0&&x(R),Object.keys(Z).length===0&&f.delete(g)}i.remove(R)}function x(R){let A=i.get(R);e.deleteTexture(A.__webglTexture);let g=R.source,Z=f.get(g);delete Z[A.__cacheKey],o.memory.textures--}function E(R){let A=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(A.__webglFramebuffer[Z]))for(let j=0;j<A.__webglFramebuffer[Z].length;j++)e.deleteFramebuffer(A.__webglFramebuffer[Z][j]);else e.deleteFramebuffer(A.__webglFramebuffer[Z]);A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer[Z])}else{if(Array.isArray(A.__webglFramebuffer))for(let Z=0;Z<A.__webglFramebuffer.length;Z++)e.deleteFramebuffer(A.__webglFramebuffer[Z]);else e.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&e.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Z=0;Z<A.__webglColorRenderbuffer.length;Z++)A.__webglColorRenderbuffer[Z]&&e.deleteRenderbuffer(A.__webglColorRenderbuffer[Z]);A.__webglDepthRenderbuffer&&e.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let g=R.textures;for(let Z=0,j=g.length;Z<j;Z++){let Y=i.get(g[Z]);Y.__webglTexture&&(e.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(g[Z])}i.remove(R)}let k=0;function L(){k=0}function z(){let R=k;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),k+=1,R}function q(R){let A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function X(R,A){let g=i.get(R);if(R.isVideoTexture&&Be(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&g.__version!==R.version){let Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(g,R,A);return}}else R.isExternalTexture&&(g.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,g.__webglTexture,e.TEXTURE0+A)}function V(R,A){let g=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&g.__version!==R.version){J(g,R,A);return}n.bindTexture(e.TEXTURE_2D_ARRAY,g.__webglTexture,e.TEXTURE0+A)}function W(R,A){let g=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&g.__version!==R.version){J(g,R,A);return}n.bindTexture(e.TEXTURE_3D,g.__webglTexture,e.TEXTURE0+A)}function N(R,A){let g=i.get(R);if(R.version>0&&g.__version!==R.version){Q(g,R,A);return}n.bindTexture(e.TEXTURE_CUBE_MAP,g.__webglTexture,e.TEXTURE0+A)}let K={[os]:e.REPEAT,[Fn]:e.CLAMP_TO_EDGE,[as]:e.MIRRORED_REPEAT},re={[Ht]:e.NEAREST,[dc]:e.NEAREST_MIPMAP_NEAREST,[Er]:e.NEAREST_MIPMAP_LINEAR,[$t]:e.LINEAR,[Bs]:e.LINEAR_MIPMAP_NEAREST,[Wn]:e.LINEAR_MIPMAP_LINEAR},de={[bc]:e.NEVER,[Mc]:e.ALWAYS,[_c]:e.LESS,[Ia]:e.LEQUAL,[yc]:e.EQUAL,[xc]:e.GEQUAL,[Sc]:e.GREATER,[Tc]:e.NOTEQUAL};function Ie(R,A){if(A.type===ln&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===$t||A.magFilter===Bs||A.magFilter===Er||A.magFilter===Wn||A.minFilter===$t||A.minFilter===Bs||A.minFilter===Er||A.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(R,e.TEXTURE_WRAP_S,K[A.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,K[A.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,K[A.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,re[A.magFilter]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,re[A.minFilter]),A.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,de[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ht||A.minFilter!==Er&&A.minFilter!==Wn||A.type===ln&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let g=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,g.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Fe(R,A){let g=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",T));let Z=A.source,j=f.get(Z);j===void 0&&(j={},f.set(Z,j));let Y=q(A);if(Y!==R.__cacheKey){j[Y]===void 0&&(j[Y]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,g=!0),j[Y].usedTimes++;let xe=j[R.__cacheKey];xe!==void 0&&(j[R.__cacheKey].usedTimes--,xe.usedTimes===0&&x(A)),R.__cacheKey=Y,R.__webglTexture=j[Y].texture}return g}function ge(R,A,g){return Math.floor(Math.floor(R/g)/A)}function Ye(R,A,g,Z){let Y=R.updateRanges;if(Y.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,A.width,A.height,g,Z,A.data);else{Y.sort((ne,he)=>ne.start-he.start);let xe=0;for(let ne=1;ne<Y.length;ne++){let he=Y[xe],we=Y[ne],Te=he.start+he.count,le=ge(we.start,A.width,4),Ne=ge(he.start,A.width,4);we.start<=Te+1&&le===Ne&&ge(we.start+we.count-1,A.width,4)===le?he.count=Math.max(he.count,we.start+we.count-he.start):(++xe,Y[xe]=we)}Y.length=xe+1;let se=e.getParameter(e.UNPACK_ROW_LENGTH),ye=e.getParameter(e.UNPACK_SKIP_PIXELS),Se=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,A.width);for(let ne=0,he=Y.length;ne<he;ne++){let we=Y[ne],Te=Math.floor(we.start/4),le=Math.ceil(we.count/4),Ne=Te%A.width,F=Math.floor(Te/A.width),ie=le,oe=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ne),e.pixelStorei(e.UNPACK_SKIP_ROWS,F),n.texSubImage2D(e.TEXTURE_2D,0,Ne,F,ie,oe,g,Z,A.data)}R.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,se),e.pixelStorei(e.UNPACK_SKIP_PIXELS,ye),e.pixelStorei(e.UNPACK_SKIP_ROWS,Se)}}function J(R,A,g){let Z=e.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Z=e.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Z=e.TEXTURE_3D);let j=Fe(R,A),Y=A.source;n.bindTexture(Z,R.__webglTexture,e.TEXTURE0+g);let xe=i.get(Y);if(Y.version!==xe.__version||j===!0){n.activeTexture(e.TEXTURE0+g);let se=qe.getPrimaries(qe.workingColorSpace),ye=A.colorSpace===An?null:qe.getPrimaries(A.colorSpace),Se=A.colorSpace===An||se===ye?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let ne=S(A.image,!1,r.maxTextureSize);ne=pt(A,ne);let he=s.convert(A.format,A.colorSpace),we=s.convert(A.type),Te=_(A.internalFormat,he,we,A.colorSpace,A.isVideoTexture);Ie(Z,A);let le,Ne=A.mipmaps,F=A.isVideoTexture!==!0,ie=xe.__version===void 0||j===!0,oe=Y.dataReady,fe=M(A,ne);if(A.isDepthTexture)Te=b(A.format===Bi,A.type),ie&&(F?n.texStorage2D(e.TEXTURE_2D,1,Te,ne.width,ne.height):n.texImage2D(e.TEXTURE_2D,0,Te,ne.width,ne.height,0,he,we,null));else if(A.isDataTexture)if(Ne.length>0){F&&ie&&n.texStorage2D(e.TEXTURE_2D,fe,Te,Ne[0].width,Ne[0].height);for(let ee=0,$=Ne.length;ee<$;ee++)le=Ne[ee],F?oe&&n.texSubImage2D(e.TEXTURE_2D,ee,0,0,le.width,le.height,he,we,le.data):n.texImage2D(e.TEXTURE_2D,ee,Te,le.width,le.height,0,he,we,le.data);A.generateMipmaps=!1}else F?(ie&&n.texStorage2D(e.TEXTURE_2D,fe,Te,ne.width,ne.height),oe&&Ye(A,ne,he,we)):n.texImage2D(e.TEXTURE_2D,0,Te,ne.width,ne.height,0,he,we,ne.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){F&&ie&&n.texStorage3D(e.TEXTURE_2D_ARRAY,fe,Te,Ne[0].width,Ne[0].height,ne.depth);for(let ee=0,$=Ne.length;ee<$;ee++)if(le=Ne[ee],A.format!==Gt)if(he!==null)if(F){if(oe)if(A.layerUpdates.size>0){let ve=Ba(le.width,le.height,A.format,A.type);for(let De of A.layerUpdates){let et=le.data.subarray(De*ve/le.data.BYTES_PER_ELEMENT,(De+1)*ve/le.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,De,le.width,le.height,1,he,et)}A.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,0,le.width,le.height,ne.depth,he,le.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ee,Te,le.width,le.height,ne.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?oe&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,0,le.width,le.height,ne.depth,he,we,le.data):n.texImage3D(e.TEXTURE_2D_ARRAY,ee,Te,le.width,le.height,ne.depth,0,he,we,le.data)}else{F&&ie&&n.texStorage2D(e.TEXTURE_2D,fe,Te,Ne[0].width,Ne[0].height);for(let ee=0,$=Ne.length;ee<$;ee++)le=Ne[ee],A.format!==Gt?he!==null?F?oe&&n.compressedTexSubImage2D(e.TEXTURE_2D,ee,0,0,le.width,le.height,he,le.data):n.compressedTexImage2D(e.TEXTURE_2D,ee,Te,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?oe&&n.texSubImage2D(e.TEXTURE_2D,ee,0,0,le.width,le.height,he,we,le.data):n.texImage2D(e.TEXTURE_2D,ee,Te,le.width,le.height,0,he,we,le.data)}else if(A.isDataArrayTexture)if(F){if(ie&&n.texStorage3D(e.TEXTURE_2D_ARRAY,fe,Te,ne.width,ne.height,ne.depth),oe)if(A.layerUpdates.size>0){let ee=Ba(ne.width,ne.height,A.format,A.type);for(let $ of A.layerUpdates){let ve=ne.data.subarray($*ee/ne.data.BYTES_PER_ELEMENT,($+1)*ee/ne.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,$,ne.width,ne.height,1,he,we,ve)}A.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,he,we,ne.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Te,ne.width,ne.height,ne.depth,0,he,we,ne.data);else if(A.isData3DTexture)F?(ie&&n.texStorage3D(e.TEXTURE_3D,fe,Te,ne.width,ne.height,ne.depth),oe&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,he,we,ne.data)):n.texImage3D(e.TEXTURE_3D,0,Te,ne.width,ne.height,ne.depth,0,he,we,ne.data);else if(A.isFramebufferTexture){if(ie)if(F)n.texStorage2D(e.TEXTURE_2D,fe,Te,ne.width,ne.height);else{let ee=ne.width,$=ne.height;for(let ve=0;ve<fe;ve++)n.texImage2D(e.TEXTURE_2D,ve,Te,ee,$,0,he,we,null),ee>>=1,$>>=1}}else if(Ne.length>0){if(F&&ie){let ee=ht(Ne[0]);n.texStorage2D(e.TEXTURE_2D,fe,Te,ee.width,ee.height)}for(let ee=0,$=Ne.length;ee<$;ee++)le=Ne[ee],F?oe&&n.texSubImage2D(e.TEXTURE_2D,ee,0,0,he,we,le):n.texImage2D(e.TEXTURE_2D,ee,Te,he,we,le);A.generateMipmaps=!1}else if(F){if(ie){let ee=ht(ne);n.texStorage2D(e.TEXTURE_2D,fe,Te,ee.width,ee.height)}oe&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,he,we,ne)}else n.texImage2D(e.TEXTURE_2D,0,Te,he,we,ne);d(A)&&p(Z),xe.__version=Y.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function Q(R,A,g){if(A.image.length!==6)return;let Z=Fe(R,A),j=A.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+g);let Y=i.get(j);if(j.version!==Y.__version||Z===!0){n.activeTexture(e.TEXTURE0+g);let xe=qe.getPrimaries(qe.workingColorSpace),se=A.colorSpace===An?null:qe.getPrimaries(A.colorSpace),ye=A.colorSpace===An||xe===se?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Se=A.isCompressedTexture||A.image[0].isCompressedTexture,ne=A.image[0]&&A.image[0].isDataTexture,he=[];for(let $=0;$<6;$++)!Se&&!ne?he[$]=S(A.image[$],!0,r.maxCubemapSize):he[$]=ne?A.image[$].image:A.image[$],he[$]=pt(A,he[$]);let we=he[0],Te=s.convert(A.format,A.colorSpace),le=s.convert(A.type),Ne=_(A.internalFormat,Te,le,A.colorSpace),F=A.isVideoTexture!==!0,ie=Y.__version===void 0||Z===!0,oe=j.dataReady,fe=M(A,we);Ie(e.TEXTURE_CUBE_MAP,A);let ee;if(Se){F&&ie&&n.texStorage2D(e.TEXTURE_CUBE_MAP,fe,Ne,we.width,we.height);for(let $=0;$<6;$++){ee=he[$].mipmaps;for(let ve=0;ve<ee.length;ve++){let De=ee[ve];A.format!==Gt?Te!==null?F?oe&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve,0,0,De.width,De.height,Te,De.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve,Ne,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?oe&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve,0,0,De.width,De.height,Te,le,De.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve,Ne,De.width,De.height,0,Te,le,De.data)}}}else{if(ee=A.mipmaps,F&&ie){ee.length>0&&fe++;let $=ht(he[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,fe,Ne,$.width,$.height)}for(let $=0;$<6;$++)if(ne){F?oe&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,he[$].width,he[$].height,Te,le,he[$].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ne,he[$].width,he[$].height,0,Te,le,he[$].data);for(let ve=0;ve<ee.length;ve++){let et=ee[ve].image[$].image;F?oe&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve+1,0,0,et.width,et.height,Te,le,et.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve+1,Ne,et.width,et.height,0,Te,le,et.data)}}else{F?oe&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Te,le,he[$]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ne,Te,le,he[$]);for(let ve=0;ve<ee.length;ve++){let De=ee[ve];F?oe&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve+1,0,0,Te,le,De.image[$]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve+1,Ne,Te,le,De.image[$])}}}d(A)&&p(e.TEXTURE_CUBE_MAP),Y.__version=j.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function pe(R,A,g,Z,j,Y){let xe=s.convert(g.format,g.colorSpace),se=s.convert(g.type),ye=_(g.internalFormat,xe,se,g.colorSpace),Se=i.get(A),ne=i.get(g);if(ne.__renderTarget=A,!Se.__hasExternalTextures){let he=Math.max(1,A.width>>Y),we=Math.max(1,A.height>>Y);j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY?n.texImage3D(j,Y,ye,he,we,A.depth,0,xe,se,null):n.texImage2D(j,Y,ye,he,we,0,xe,se,null)}n.bindFramebuffer(e.FRAMEBUFFER,R),_e(A)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Z,j,ne.__webglTexture,0,rt(A)):(j===e.TEXTURE_2D||j>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Z,j,ne.__webglTexture,Y),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ke(R,A,g){if(e.bindRenderbuffer(e.RENDERBUFFER,R),A.depthBuffer){let Z=A.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,Y=b(A.stencilBuffer,j),xe=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=rt(A);_e(A)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,se,Y,A.width,A.height):g?e.renderbufferStorageMultisample(e.RENDERBUFFER,se,Y,A.width,A.height):e.renderbufferStorage(e.RENDERBUFFER,Y,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,xe,e.RENDERBUFFER,R)}else{let Z=A.textures;for(let j=0;j<Z.length;j++){let Y=Z[j],xe=s.convert(Y.format,Y.colorSpace),se=s.convert(Y.type),ye=_(Y.internalFormat,xe,se,Y.colorSpace),Se=rt(A);g&&_e(A)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se,ye,A.width,A.height):_e(A)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se,ye,A.width,A.height):e.renderbufferStorage(e.RENDERBUFFER,ye,A.width,A.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Me(R,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(A.depthTexture);Z.__renderTarget=A,(!Z.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),X(A.depthTexture,0);let j=Z.__webglTexture,Y=rt(A);if(A.depthTexture.format===wi)_e(A)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0,Y):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0);else if(A.depthTexture.format===Bi)_e(A)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0,Y):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ge(R){let A=i.get(R),g=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){let Z=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Z){let j=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),A.__depthDisposeCallback=j}A.__boundDepthTexture=Z}if(R.depthTexture&&!A.__autoAllocateDepthBuffer){if(g)throw new Error("target.depthTexture not supported in Cube render targets");let Z=R.texture.mipmaps;Z&&Z.length>0?Me(A.__webglFramebuffer[0],R):Me(A.__webglFramebuffer,R)}else if(g){A.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer[Z]),A.__webglDepthbuffer[Z]===void 0)A.__webglDepthbuffer[Z]=e.createRenderbuffer(),ke(A.__webglDepthbuffer[Z],R,!1);else{let j=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=A.__webglDepthbuffer[Z];e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,Y)}}else{let Z=R.texture.mipmaps;if(Z&&Z.length>0?n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=e.createRenderbuffer(),ke(A.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=A.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,Y)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function _t(R,A,g){let Z=i.get(R);A!==void 0&&pe(Z.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),g!==void 0&&Ge(R)}function I(R){let A=R.texture,g=i.get(R),Z=i.get(A);R.addEventListener("dispose",w);let j=R.textures,Y=R.isWebGLCubeRenderTarget===!0,xe=j.length>1;if(xe||(Z.__webglTexture===void 0&&(Z.__webglTexture=e.createTexture()),Z.__version=A.version,o.memory.textures++),Y){g.__webglFramebuffer=[];for(let se=0;se<6;se++)if(A.mipmaps&&A.mipmaps.length>0){g.__webglFramebuffer[se]=[];for(let ye=0;ye<A.mipmaps.length;ye++)g.__webglFramebuffer[se][ye]=e.createFramebuffer()}else g.__webglFramebuffer[se]=e.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){g.__webglFramebuffer=[];for(let se=0;se<A.mipmaps.length;se++)g.__webglFramebuffer[se]=e.createFramebuffer()}else g.__webglFramebuffer=e.createFramebuffer();if(xe)for(let se=0,ye=j.length;se<ye;se++){let Se=i.get(j[se]);Se.__webglTexture===void 0&&(Se.__webglTexture=e.createTexture(),o.memory.textures++)}if(R.samples>0&&_e(R)===!1){g.__webglMultisampledFramebuffer=e.createFramebuffer(),g.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,g.__webglMultisampledFramebuffer);for(let se=0;se<j.length;se++){let ye=j[se];g.__webglColorRenderbuffer[se]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,g.__webglColorRenderbuffer[se]);let Se=s.convert(ye.format,ye.colorSpace),ne=s.convert(ye.type),he=_(ye.internalFormat,Se,ne,ye.colorSpace,R.isXRRenderTarget===!0),we=rt(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,we,he,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+se,e.RENDERBUFFER,g.__webglColorRenderbuffer[se])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(g.__webglDepthRenderbuffer=e.createRenderbuffer(),ke(g.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Y){n.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture),Ie(e.TEXTURE_CUBE_MAP,A);for(let se=0;se<6;se++)if(A.mipmaps&&A.mipmaps.length>0)for(let ye=0;ye<A.mipmaps.length;ye++)pe(g.__webglFramebuffer[se][ye],R,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye);else pe(g.__webglFramebuffer[se],R,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);d(A)&&p(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(xe){for(let se=0,ye=j.length;se<ye;se++){let Se=j[se],ne=i.get(Se),he=e.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(he=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(he,ne.__webglTexture),Ie(he,Se),pe(g.__webglFramebuffer,R,Se,e.COLOR_ATTACHMENT0+se,he,0),d(Se)&&p(he)}n.unbindTexture()}else{let se=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(se=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(se,Z.__webglTexture),Ie(se,A),A.mipmaps&&A.mipmaps.length>0)for(let ye=0;ye<A.mipmaps.length;ye++)pe(g.__webglFramebuffer[ye],R,A,e.COLOR_ATTACHMENT0,se,ye);else pe(g.__webglFramebuffer,R,A,e.COLOR_ATTACHMENT0,se,0);d(A)&&p(se),n.unbindTexture()}R.depthBuffer&&Ge(R)}function it(R){let A=R.textures;for(let g=0,Z=A.length;g<Z;g++){let j=A[g];if(d(j)){let Y=v(R),xe=i.get(j).__webglTexture;n.bindTexture(Y,xe),p(Y),n.unbindTexture()}}}let Le=[],Pe=[];function be(R){if(R.samples>0){if(_e(R)===!1){let A=R.textures,g=R.width,Z=R.height,j=e.COLOR_BUFFER_BIT,Y=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xe=i.get(R),se=A.length>1;if(se)for(let Se=0;Se<A.length;Se++)n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);let ye=R.texture.mipmaps;ye&&ye.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Se=0;Se<A.length;Se++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=e.STENCIL_BUFFER_BIT)),se){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,xe.__webglColorRenderbuffer[Se]);let ne=i.get(A[Se]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ne,0)}e.blitFramebuffer(0,0,g,Z,0,0,g,Z,j,e.NEAREST),c===!0&&(Le.length=0,Pe.length=0,Le.push(e.COLOR_ATTACHMENT0+Se),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Le.push(Y),Pe.push(Y),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Pe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Le))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),se)for(let Se=0;Se<A.length;Se++){n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.RENDERBUFFER,xe.__webglColorRenderbuffer[Se]);let ne=i.get(A[Se]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.TEXTURE_2D,ne,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let A=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[A])}}}function rt(R){return Math.min(r.maxSamples,R.samples)}function _e(R){let A=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Be(R){let A=o.render.frame;h.get(R)!==A&&(h.set(R,A),R.update())}function pt(R,A){let g=R.colorSpace,Z=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||g!==Qn&&g!==An&&(qe.getTransfer(g)===Je?(Z!==Gt||j!==en)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",g)),A}function ht(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=L,this.setTexture2D=X,this.setTexture2DArray=V,this.setTexture3D=W,this.setTextureCube=N,this.rebindTextures=_t,this.setupRenderTarget=I,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=_e}function um(e,t){function n(i,r=An){let s,o=qe.getTransfer(r);if(i===en)return e.UNSIGNED_BYTE;if(i===gs)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ws)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Ea)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Aa)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===xa)return e.BYTE;if(i===Ma)return e.SHORT;if(i===Li)return e.UNSIGNED_SHORT;if(i===Os)return e.INT;if(i===zn)return e.UNSIGNED_INT;if(i===ln)return e.FLOAT;if(i===Ui)return e.HALF_FLOAT;if(i===Ca)return e.ALPHA;if(i===wa)return e.RGB;if(i===Gt)return e.RGBA;if(i===wi)return e.DEPTH_COMPONENT;if(i===Bi)return e.DEPTH_STENCIL;if(i===Pa)return e.RED;if(i===zs)return e.RED_INTEGER;if(i===Ra)return e.RG;if(i===Vs)return e.RG_INTEGER;if(i===Hs)return e.RGBA_INTEGER;if(i===Ar||i===Cr||i===wr||i===Pr)if(o===Je)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ar)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Cr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ar)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Cr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gs||i===qs||i===Xs||i===Ys)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Gs)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qs)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xs)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ys)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zs||i===Js||i===$s)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Zs||i===Js)return o===Je?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===$s)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ks||i===js||i===Qs||i===eo||i===to||i===no||i===io||i===ro||i===so||i===oo||i===ao||i===lo||i===co||i===ho)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ks)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===js)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qs)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===eo)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===to)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===no)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===io)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ro)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===so)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===oo)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ao)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lo)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===co)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ho)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uo||i===fo||i===po)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===uo)return o===Je?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===po)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mo||i===vo||i===bo||i===_o)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===mo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===vo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_o)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ni?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var fm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dm=`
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

}`,$a=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new fr(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Qt({vertexShader:fm,fragmentShader:dm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new xt(new mr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ka=class extends yn{constructor(t,n){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,m=null,y=null,S=typeof XRWebGLBinding<"u",d=new $a,p={},v=n.getContextAttributes(),_=null,b=null,M=[],T=[],w=new We,P=null,x=new Tt;x.viewport=new at;let E=new Tt;E.viewport=new at;let k=[x,E],L=new ws,z=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Q=M[J];return Q===void 0&&(Q=new ki,M[J]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(J){let Q=M[J];return Q===void 0&&(Q=new ki,M[J]=Q),Q.getGripSpace()},this.getHand=function(J){let Q=M[J];return Q===void 0&&(Q=new ki,M[J]=Q),Q.getHandSpace()};function X(J){let Q=T.indexOf(J.inputSource);if(Q===-1)return;let pe=M[Q];pe!==void 0&&(pe.update(J.inputSource,J.frame,l||o),pe.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",W);for(let J=0;J<M.length;J++){let Q=T[J];Q!==null&&(T[J]=null,M[J].disconnect(Q))}z=null,q=null,d.reset();for(let J in p)delete p[J];t.setRenderTarget(_),m=null,f=null,u=null,r=null,b=null,Ye.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(_=t.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",V),r.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await n.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(w),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,ke=null,Me=null;v.depth&&(Me=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,pe=v.stencil?Bi:wi,ke=v.stencil?Ni:zn);let Ge={colorFormat:n.RGBA8,depthFormat:Me,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Ge),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new on(f.textureWidth,f.textureHeight,{format:Gt,type:en,depthTexture:new ur(f.textureWidth,f.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let pe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,n,pe),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new on(m.framebufferWidth,m.framebufferHeight,{format:Gt,type:en,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Ye.setContext(r),Ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function W(J){for(let Q=0;Q<J.removed.length;Q++){let pe=J.removed[Q],ke=T.indexOf(pe);ke>=0&&(T[ke]=null,M[ke].disconnect(pe))}for(let Q=0;Q<J.added.length;Q++){let pe=J.added[Q],ke=T.indexOf(pe);if(ke===-1){for(let Ge=0;Ge<M.length;Ge++)if(Ge>=T.length){T.push(pe),ke=Ge;break}else if(T[Ge]===null){T[Ge]=pe,ke=Ge;break}if(ke===-1)break}let Me=M[ke];Me&&Me.connect(pe)}}let N=new O,K=new O;function re(J,Q,pe){N.setFromMatrixPosition(Q.matrixWorld),K.setFromMatrixPosition(pe.matrixWorld);let ke=N.distanceTo(K),Me=Q.projectionMatrix.elements,Ge=pe.projectionMatrix.elements,_t=Me[14]/(Me[10]-1),I=Me[14]/(Me[10]+1),it=(Me[9]+1)/Me[5],Le=(Me[9]-1)/Me[5],Pe=(Me[8]-1)/Me[0],be=(Ge[8]+1)/Ge[0],rt=_t*Pe,_e=_t*be,Be=ke/(-Pe+be),pt=Be*-Pe;if(Q.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(pt),J.translateZ(Be),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Me[10]===-1)J.projectionMatrix.copy(Q.projectionMatrix),J.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let ht=_t+Be,R=I+Be,A=rt-pt,g=_e+(ke-pt),Z=it*I/R*ht,j=Le*I/R*ht;J.projectionMatrix.makePerspective(A,g,Z,j,ht,R),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function de(J,Q){Q===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Q.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let Q=J.near,pe=J.far;d.texture!==null&&(d.depthNear>0&&(Q=d.depthNear),d.depthFar>0&&(pe=d.depthFar)),L.near=E.near=x.near=Q,L.far=E.far=x.far=pe,(z!==L.near||q!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,q=L.far),L.layers.mask=J.layers.mask|6,x.layers.mask=L.layers.mask&3,E.layers.mask=L.layers.mask&5;let ke=J.parent,Me=L.cameras;de(L,ke);for(let Ge=0;Ge<Me.length;Ge++)de(Me[Ge],ke);Me.length===2?re(L,x,E):L.projectionMatrix.copy(x.projectionMatrix),Ie(J,L,ke)};function Ie(J,Q,pe){pe===null?J.matrix.copy(Q.matrixWorld):(J.matrix.copy(pe.matrixWorld),J.matrix.invert(),J.matrix.multiply(Q.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Q.projectionMatrix),J.projectionMatrixInverse.copy(Q.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=cs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(L)},this.getCameraTexture=function(J){return p[J]};let Fe=null;function ge(J,Q){if(h=Q.getViewerPose(l||o),y=Q,h!==null){let pe=h.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let ke=!1;pe.length!==L.cameras.length&&(L.cameras.length=0,ke=!0);for(let I=0;I<pe.length;I++){let it=pe[I],Le=null;if(m!==null)Le=m.getViewport(it);else{let be=u.getViewSubImage(f,it);Le=be.viewport,I===0&&(t.setRenderTargetTextures(b,be.colorTexture,be.depthStencilTexture),t.setRenderTarget(b))}let Pe=k[I];Pe===void 0&&(Pe=new Tt,Pe.layers.enable(I),Pe.viewport=new at,k[I]=Pe),Pe.matrix.fromArray(it.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(it.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Le.x,Le.y,Le.width,Le.height),I===0&&(L.matrix.copy(Pe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ke===!0&&L.cameras.push(Pe)}let Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){u=i.getBinding();let I=u.getDepthInformation(pe[0]);I&&I.isValid&&I.texture&&d.init(I,r.renderState)}if(Me&&Me.includes("camera-access")&&S){t.state.unbindTexture(),u=i.getBinding();for(let I=0;I<pe.length;I++){let it=pe[I].camera;if(it){let Le=p[it];Le||(Le=new fr,p[it]=Le);let Pe=u.getCameraImage(it);Le.sourceTexture=Pe}}}}for(let pe=0;pe<M.length;pe++){let ke=T[pe],Me=M[pe];ke!==null&&Me!==void 0&&Me.update(ke,Q,l||o)}Fe&&Fe(J,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),y=null}let Ye=new jc;Ye.setAnimationLoop(ge),this.setAnimationLoop=function(J){Fe=J},this.dispose=function(){}}},ai=new Kt,pm=new ct;function mm(e,t){function n(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function i(d,p){p.color.getRGB(d.fogColor.value,La(e)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function r(d,p,v,_,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(d,p):p.isMeshToonMaterial?(s(d,p),u(d,p)):p.isMeshPhongMaterial?(s(d,p),h(d,p)):p.isMeshStandardMaterial?(s(d,p),f(d,p),p.isMeshPhysicalMaterial&&m(d,p,b)):p.isMeshMatcapMaterial?(s(d,p),y(d,p)):p.isMeshDepthMaterial?s(d,p):p.isMeshDistanceMaterial?(s(d,p),S(d,p)):p.isMeshNormalMaterial?s(d,p):p.isLineBasicMaterial?(o(d,p),p.isLineDashedMaterial&&a(d,p)):p.isPointsMaterial?c(d,p,v,_):p.isSpriteMaterial?l(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,n(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,n(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,n(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===wt&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,n(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===wt&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,n(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,n(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let v=t.get(p),_=v.envMap,b=v.envMapRotation;_&&(d.envMap.value=_,ai.copy(b),ai.x*=-1,ai.y*=-1,ai.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),d.envMapRotation.value.setFromMatrix4(pm.makeRotationFromEuler(ai)),d.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,d.aoMapTransform))}function o(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,n(p.map,d.mapTransform))}function a(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function c(d,p,v,_){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*v,d.scale.value=_*.5,p.map&&(d.map.value=p.map,n(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,n(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function l(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,n(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,n(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function u(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function f(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,v){d.ior.value=p.ior,p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wt&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,d.specularIntensityMapTransform))}function y(d,p){p.matcap&&(d.matcap.value=p.matcap)}function S(d,p){let v=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function vm(e,t,n,i){let r={},s={},o=[],a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let b=_.program;i.uniformBlockBinding(v,b)}function l(v,_){let b=r[v.id];b===void 0&&(y(v),b=h(v),r[v.id]=b,v.addEventListener("dispose",d));let M=_.program;i.updateUBOMapping(v,M);let T=t.render.frame;s[v.id]!==T&&(f(v),s[v.id]=T)}function h(v){let _=u();v.__bindingPointIndex=_;let b=e.createBuffer(),M=v.__size,T=v.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,M,T),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,_,b),b}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=r[v.id],b=v.uniforms,M=v.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let T=0,w=b.length;T<w;T++){let P=Array.isArray(b[T])?b[T]:[b[T]];for(let x=0,E=P.length;x<E;x++){let k=P[x];if(m(k,T,x,M)===!0){let L=k.__offset,z=Array.isArray(k.value)?k.value:[k.value],q=0;for(let X=0;X<z.length;X++){let V=z[X],W=S(V);typeof V=="number"||typeof V=="boolean"?(k.__data[0]=V,e.bufferSubData(e.UNIFORM_BUFFER,L+q,k.__data)):V.isMatrix3?(k.__data[0]=V.elements[0],k.__data[1]=V.elements[1],k.__data[2]=V.elements[2],k.__data[3]=0,k.__data[4]=V.elements[3],k.__data[5]=V.elements[4],k.__data[6]=V.elements[5],k.__data[7]=0,k.__data[8]=V.elements[6],k.__data[9]=V.elements[7],k.__data[10]=V.elements[8],k.__data[11]=0):(V.toArray(k.__data,q),q+=W.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,L,k.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(v,_,b,M){let T=v.value,w=_+"_"+b;if(M[w]===void 0)return typeof T=="number"||typeof T=="boolean"?M[w]=T:M[w]=T.clone(),!0;{let P=M[w];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return M[w]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function y(v){let _=v.uniforms,b=0,M=16;for(let w=0,P=_.length;w<P;w++){let x=Array.isArray(_[w])?_[w]:[_[w]];for(let E=0,k=x.length;E<k;E++){let L=x[E],z=Array.isArray(L.value)?L.value:[L.value];for(let q=0,X=z.length;q<X;q++){let V=z[q],W=S(V),N=b%M,K=N%W.boundary,re=N+K;b+=K,re!==0&&M-re<W.storage&&(b+=M-re),L.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=b,b+=W.storage}}}let T=b%M;return T>0&&(b+=M-T),v.__size=b,v.__cache={},this}function S(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function d(v){let _=v.target;_.removeEventListener("dispose",d);let b=o.indexOf(_.__bindingPointIndex);o.splice(b,1),e.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(let v in r)e.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Mo=class{constructor(t={}){let{canvas:n=Ec(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let y=new Uint32Array(4),S=new Int32Array(4),d=null,p=null,v=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,M=!1;this._outputColorSpace=At;let T=0,w=0,P=null,x=-1,E=null,k=new at,L=new at,z=null,q=new ze(0),X=0,V=n.width,W=n.height,N=1,K=null,re=null,de=new at(0,0,V,W),Ie=new at(0,0,V,W),Fe=!1,ge=new Ii,Ye=!1,J=!1,Q=new ct,pe=new O,ke=new at,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function _t(){return P===null?N:1}let I=i;function it(C,U){return n.getContext(C,U)}try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",oe,!1),n.addEventListener("webglcontextrestored",fe,!1),n.addEventListener("webglcontextcreationerror",ee,!1),I===null){let U="webgl2";if(I=it(U,C),I===null)throw it(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Le,Pe,be,rt,_e,Be,pt,ht,R,A,g,Z,j,Y,xe,se,ye,Se,ne,he,we,Te,le,Ne;function F(){Le=new Lp(I),Le.init(),Te=new um(I,Le),Pe=new wp(I,Le,t,Te),be=new cm(I,Le),Pe.reversedDepthBuffer&&f&&be.buffers.depth.setReversed(!0),rt=new Bp(I),_e=new $0,Be=new hm(I,Le,be,_e,Pe,Te,rt),pt=new Rp(b),ht=new Fp(b),R=new Vu(I),le=new Ap(I,R),A=new Up(I,R,rt,le),g=new gp(I,A,R,rt),ne=new Op(I,Pe,Be),se=new Pp(_e),Z=new J0(b,pt,ht,Le,Pe,le,se),j=new mm(b,_e),Y=new j0,xe=new rm(Le),Se=new Ep(b,pt,ht,be,g,m,c),ye=new am(b,g,Pe),Ne=new vm(I,rt,Pe,be),he=new Cp(I,Le,rt),we=new Np(I,Le,rt),rt.programs=Z.programs,b.capabilities=Pe,b.extensions=Le,b.properties=_e,b.renderLists=Y,b.shadowMap=ye,b.state=be,b.info=rt}F();let ie=new Ka(b,I);this.xr=ie,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let C=Le.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Le.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(C){C!==void 0&&(N=C,this.setSize(V,W,!1))},this.getSize=function(C){return C.set(V,W)},this.setSize=function(C,U,H=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=C,W=U,n.width=Math.floor(C*N),n.height=Math.floor(U*N),H===!0&&(n.style.width=C+"px",n.style.height=U+"px"),this.setViewport(0,0,C,U)},this.getDrawingBufferSize=function(C){return C.set(V*N,W*N).floor()},this.setDrawingBufferSize=function(C,U,H){V=C,W=U,N=H,n.width=Math.floor(C*H),n.height=Math.floor(U*H),this.setViewport(0,0,C,U)},this.getCurrentViewport=function(C){return C.copy(k)},this.getViewport=function(C){return C.copy(de)},this.setViewport=function(C,U,H,G){C.isVector4?de.set(C.x,C.y,C.z,C.w):de.set(C,U,H,G),be.viewport(k.copy(de).multiplyScalar(N).round())},this.getScissor=function(C){return C.copy(Ie)},this.setScissor=function(C,U,H,G){C.isVector4?Ie.set(C.x,C.y,C.z,C.w):Ie.set(C,U,H,G),be.scissor(L.copy(Ie).multiplyScalar(N).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(C){be.setScissorTest(Fe=C)},this.setOpaqueSort=function(C){K=C},this.setTransparentSort=function(C){re=C},this.getClearColor=function(C){return C.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(C=!0,U=!0,H=!0){let G=0;if(C){let B=!1;if(P!==null){let te=P.texture.format;B=te===Hs||te===Vs||te===zs}if(B){let te=P.texture.type,ce=te===en||te===zn||te===Li||te===Ni||te===gs||te===Ws,me=Se.getClearColor(),ue=Se.getClearAlpha(),Ce=me.r,Re=me.g,Ee=me.b;ce?(y[0]=Ce,y[1]=Re,y[2]=Ee,y[3]=ue,I.clearBufferuiv(I.COLOR,0,y)):(S[0]=Ce,S[1]=Re,S[2]=Ee,S[3]=ue,I.clearBufferiv(I.COLOR,0,S))}else G|=I.COLOR_BUFFER_BIT}U&&(G|=I.DEPTH_BUFFER_BIT),H&&(G|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",oe,!1),n.removeEventListener("webglcontextrestored",fe,!1),n.removeEventListener("webglcontextcreationerror",ee,!1),Se.dispose(),Y.dispose(),xe.dispose(),_e.dispose(),pt.dispose(),ht.dispose(),g.dispose(),le.dispose(),Ne.dispose(),Z.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",rn),ie.removeEventListener("sessionend",hl),Gn.stop()};function oe(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=rt.autoReset,U=ye.enabled,H=ye.autoUpdate,G=ye.needsUpdate,B=ye.type;F(),rt.autoReset=C,ye.enabled=U,ye.autoUpdate=H,ye.needsUpdate=G,ye.type=B}function ee(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $(C){let U=C.target;U.removeEventListener("dispose",$),ve(U)}function ve(C){De(C),_e.remove(C)}function De(C){let U=_e.get(C).programs;U!==void 0&&(U.forEach(function(H){Z.releaseProgram(H)}),C.isShaderMaterial&&Z.releaseShaderCache(C))}this.renderBufferDirect=function(C,U,H,G,B,te){U===null&&(U=Me);let ce=B.isMesh&&B.matrixWorld.determinant()<0,me=iu(C,U,H,G,B);be.setMaterial(G,ce);let ue=H.index,Ce=1;if(G.wireframe===!0){if(ue=A.getWireframeAttribute(H),ue===void 0)return;Ce=2}let Re=H.drawRange,Ee=H.attributes.position,Ve=Re.start*Ce,$e=(Re.start+Re.count)*Ce;te!==null&&(Ve=Math.max(Ve,te.start*Ce),$e=Math.min($e,(te.start+te.count)*Ce)),ue!==null?(Ve=Math.max(Ve,0),$e=Math.min($e,ue.count)):Ee!=null&&(Ve=Math.max(Ve,0),$e=Math.min($e,Ee.count));let lt=$e-Ve;if(lt<0||lt===1/0)return;le.setup(B,G,me,H,ue);let tt,je=he;if(ue!==null&&(tt=R.get(ue),je=we,je.setIndex(tt)),B.isMesh)G.wireframe===!0?(be.setLineWidth(G.wireframeLinewidth*_t()),je.setMode(I.LINES)):je.setMode(I.TRIANGLES);else if(B.isLine){let Ae=G.linewidth;Ae===void 0&&(Ae=1),be.setLineWidth(Ae*_t()),B.isLineSegments?je.setMode(I.LINES):B.isLineLoop?je.setMode(I.LINE_LOOP):je.setMode(I.LINE_STRIP)}else B.isPoints?je.setMode(I.POINTS):B.isSprite&&je.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Pi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),je.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))je.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ae=B._multiDrawStarts,st=B._multiDrawCounts,Xe=B._multiDrawCount,Ft=ue?R.get(ue).bytesPerElement:1,di=_e.get(G).currentProgram.getUniforms();for(let Lt=0;Lt<Xe;Lt++)di.setValue(I,"_gl_DrawID",Lt),je.render(Ae[Lt]/Ft,st[Lt])}else if(B.isInstancedMesh)je.renderInstances(Ve,lt,B.count);else if(H.isInstancedBufferGeometry){let Ae=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,st=Math.min(H.instanceCount,Ae);je.renderInstances(Ve,lt,st)}else je.render(Ve,lt)};function et(C,U,H){C.transparent===!0&&C.side===It&&C.forceSinglePass===!1?(C.side=wt,C.needsUpdate=!0,Nr(C,U,H),C.side=_n,C.needsUpdate=!0,Nr(C,U,H),C.side=It):Nr(C,U,H)}this.compile=function(C,U,H=null){H===null&&(H=C),p=xe.get(H),p.init(U),_.push(p),H.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),C!==H&&C.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let G=new Set;return C.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let te=B.material;if(te)if(Array.isArray(te))for(let ce=0;ce<te.length;ce++){let me=te[ce];et(me,H,B),G.add(me)}else et(te,H,B),G.add(te)}),p=_.pop(),G},this.compileAsync=function(C,U,H=null){let G=this.compile(C,U,H);return new Promise(B=>{function te(){if(G.forEach(function(ce){_e.get(ce).currentProgram.isReady()&&G.delete(ce)}),G.size===0){B(C);return}setTimeout(te,10)}Le.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Ze=null;function un(C){Ze&&Ze(C)}function rn(){Gn.stop()}function hl(){Gn.start()}let Gn=new jc;Gn.setAnimationLoop(un),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(C){Ze=C,ie.setAnimationLoop(C),C===null?Gn.stop():Gn.start()},ie.addEventListener("sessionstart",rn),ie.addEventListener("sessionend",hl),this.render=function(C,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(U),U=ie.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,U,P),p=xe.get(C,_.length),p.init(U),_.push(p),Q.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),ge.setFromProjectionMatrix(Q,Jt,U.reversedDepth),J=this.localClippingEnabled,Ye=se.init(this.clippingPlanes,J),d=Y.get(C,v.length),d.init(),v.push(d),ie.enabled===!0&&ie.isPresenting===!0){let te=b.xr.getDepthSensingMesh();te!==null&&Uo(te,U,-1/0,b.sortObjects)}Uo(C,U,0,b.sortObjects),d.finish(),b.sortObjects===!0&&d.sort(K,re),Ge=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Ge&&Se.addToRenderList(d,C),this.info.render.frame++,Ye===!0&&se.beginShadows();let H=p.state.shadowsArray;ye.render(H,C,U),Ye===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=d.opaque,B=d.transmissive;if(p.setupLights(),U.isArrayCamera){let te=U.cameras;if(B.length>0)for(let ce=0,me=te.length;ce<me;ce++){let ue=te[ce];fl(G,B,C,ue)}Ge&&Se.render(C);for(let ce=0,me=te.length;ce<me;ce++){let ue=te[ce];ul(d,C,ue,ue.viewport)}}else B.length>0&&fl(G,B,C,U),Ge&&Se.render(C),ul(d,C,U);P!==null&&w===0&&(Be.updateMultisampleRenderTarget(P),Be.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(b,C,U),le.resetDefaultState(),x=-1,E=null,_.pop(),_.length>0?(p=_[_.length-1],Ye===!0&&se.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?d=v[v.length-1]:d=null};function Uo(C,U,H,G){if(C.visible===!1)return;if(C.layers.test(U.layers)){if(C.isGroup)H=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(U);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ge.intersectsSprite(C)){G&&ke.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Q);let ce=g.update(C),me=C.material;me.visible&&d.push(C,ce,me,H,ke.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ge.intersectsObject(C))){let ce=g.update(C),me=C.material;if(G&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ke.copy(C.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),ke.copy(ce.boundingSphere.center)),ke.applyMatrix4(C.matrixWorld).applyMatrix4(Q)),Array.isArray(me)){let ue=ce.groups;for(let Ce=0,Re=ue.length;Ce<Re;Ce++){let Ee=ue[Ce],Ve=me[Ee.materialIndex];Ve&&Ve.visible&&d.push(C,ce,Ve,H,ke.z,Ee)}}else me.visible&&d.push(C,ce,me,H,ke.z,null)}}let te=C.children;for(let ce=0,me=te.length;ce<me;ce++)Uo(te[ce],U,H,G)}function ul(C,U,H,G){let B=C.opaque,te=C.transmissive,ce=C.transparent;p.setupLightsView(H),Ye===!0&&se.setGlobalState(b.clippingPlanes,H),G&&be.viewport(k.copy(G)),B.length>0&&Ur(B,U,H),te.length>0&&Ur(te,U,H),ce.length>0&&Ur(ce,U,H),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function fl(C,U,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new on(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?Ui:en,minFilter:Wn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let te=p.state.transmissionRenderTarget[G.id],ce=G.viewport||k;te.setSize(ce.z*b.transmissionResolutionScale,ce.w*b.transmissionResolutionScale);let me=b.getRenderTarget(),ue=b.getActiveCubeFace(),Ce=b.getActiveMipmapLevel();b.setRenderTarget(te),b.getClearColor(q),X=b.getClearAlpha(),X<1&&b.setClearColor(16777215,.5),b.clear(),Ge&&Se.render(H);let Re=b.toneMapping;b.toneMapping=En;let Ee=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),Ye===!0&&se.setGlobalState(b.clippingPlanes,G),Ur(C,H,G),Be.updateMultisampleRenderTarget(te),Be.updateRenderTargetMipmap(te),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let $e=0,lt=U.length;$e<lt;$e++){let tt=U[$e],je=tt.object,Ae=tt.geometry,st=tt.material,Xe=tt.group;if(st.side===It&&je.layers.test(G.layers)){let Ft=st.side;st.side=wt,st.needsUpdate=!0,dl(je,H,G,Ae,st,Xe),st.side=Ft,st.needsUpdate=!0,Ve=!0}}Ve===!0&&(Be.updateMultisampleRenderTarget(te),Be.updateRenderTargetMipmap(te))}b.setRenderTarget(me,ue,Ce),b.setClearColor(q,X),Ee!==void 0&&(G.viewport=Ee),b.toneMapping=Re}function Ur(C,U,H){let G=U.isScene===!0?U.overrideMaterial:null;for(let B=0,te=C.length;B<te;B++){let ce=C[B],me=ce.object,ue=ce.geometry,Ce=ce.group,Re=ce.material;Re.allowOverride===!0&&G!==null&&(Re=G),me.layers.test(H.layers)&&dl(me,U,H,ue,Re,Ce)}}function dl(C,U,H,G,B,te){C.onBeforeRender(b,U,H,G,B,te),C.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),B.onBeforeRender(b,U,H,G,C,te),B.transparent===!0&&B.side===It&&B.forceSinglePass===!1?(B.side=wt,B.needsUpdate=!0,b.renderBufferDirect(H,U,G,B,C,te),B.side=_n,B.needsUpdate=!0,b.renderBufferDirect(H,U,G,B,C,te),B.side=It):b.renderBufferDirect(H,U,G,B,C,te),C.onAfterRender(b,U,H,G,B,te)}function Nr(C,U,H){U.isScene!==!0&&(U=Me);let G=_e.get(C),B=p.state.lights,te=p.state.shadowsArray,ce=B.state.version,me=Z.getParameters(C,B.state,te,U,H),ue=Z.getProgramCacheKey(me),Ce=G.programs;G.environment=C.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(C.isMeshStandardMaterial?ht:pt).get(C.envMap||G.environment),G.envMapRotation=G.environment!==null&&C.envMap===null?U.environmentRotation:C.envMapRotation,Ce===void 0&&(C.addEventListener("dispose",$),Ce=new Map,G.programs=Ce);let Re=Ce.get(ue);if(Re!==void 0){if(G.currentProgram===Re&&G.lightsStateVersion===ce)return ml(C,me),Re}else me.uniforms=Z.getUniforms(C),C.onBeforeCompile(me,b),Re=Z.acquireProgram(me,ue),Ce.set(ue,Re),G.uniforms=me.uniforms;let Ee=G.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ee.clippingPlanes=se.uniform),ml(C,me),G.needsLights=su(C),G.lightsStateVersion=ce,G.needsLights&&(Ee.ambientLightColor.value=B.state.ambient,Ee.lightProbe.value=B.state.probe,Ee.directionalLights.value=B.state.directional,Ee.directionalLightShadows.value=B.state.directionalShadow,Ee.spotLights.value=B.state.spot,Ee.spotLightShadows.value=B.state.spotShadow,Ee.rectAreaLights.value=B.state.rectArea,Ee.ltc_1.value=B.state.rectAreaLTC1,Ee.ltc_2.value=B.state.rectAreaLTC2,Ee.pointLights.value=B.state.point,Ee.pointLightShadows.value=B.state.pointShadow,Ee.hemisphereLights.value=B.state.hemi,Ee.directionalShadowMap.value=B.state.directionalShadowMap,Ee.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ee.spotShadowMap.value=B.state.spotShadowMap,Ee.spotLightMatrix.value=B.state.spotLightMatrix,Ee.spotLightMap.value=B.state.spotLightMap,Ee.pointShadowMap.value=B.state.pointShadowMap,Ee.pointShadowMatrix.value=B.state.pointShadowMatrix),G.currentProgram=Re,G.uniformsList=null,Re}function pl(C){if(C.uniformsList===null){let U=C.currentProgram.getUniforms();C.uniformsList=Wi.seqWithValue(U.seq,C.uniforms)}return C.uniformsList}function ml(C,U){let H=_e.get(C);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function iu(C,U,H,G,B){U.isScene!==!0&&(U=Me),Be.resetTextureUnits();let te=U.fog,ce=G.isMeshStandardMaterial?U.environment:null,me=P===null?b.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Qn,ue=(G.isMeshStandardMaterial?ht:pt).get(G.envMap||ce),Ce=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Re=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ee=!!H.morphAttributes.position,Ve=!!H.morphAttributes.normal,$e=!!H.morphAttributes.color,lt=En;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(lt=b.toneMapping);let tt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,je=tt!==void 0?tt.length:0,Ae=_e.get(G),st=p.state.lights;if(Ye===!0&&(J===!0||C!==E)){let Et=C===E&&G.id===x;se.setState(G,C,Et)}let Xe=!1;G.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==st.state.version||Ae.outputColorSpace!==me||B.isBatchedMesh&&Ae.batching===!1||!B.isBatchedMesh&&Ae.batching===!0||B.isBatchedMesh&&Ae.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ae.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ae.instancing===!1||!B.isInstancedMesh&&Ae.instancing===!0||B.isSkinnedMesh&&Ae.skinning===!1||!B.isSkinnedMesh&&Ae.skinning===!0||B.isInstancedMesh&&Ae.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ae.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ae.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ae.instancingMorph===!1&&B.morphTexture!==null||Ae.envMap!==ue||G.fog===!0&&Ae.fog!==te||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==se.numPlanes||Ae.numIntersection!==se.numIntersection)||Ae.vertexAlphas!==Ce||Ae.vertexTangents!==Re||Ae.morphTargets!==Ee||Ae.morphNormals!==Ve||Ae.morphColors!==$e||Ae.toneMapping!==lt||Ae.morphTargetsCount!==je)&&(Xe=!0):(Xe=!0,Ae.__version=G.version);let Ft=Ae.currentProgram;Xe===!0&&(Ft=Nr(G,U,B));let di=!1,Lt=!1,Gi=!1,ot=Ft.getUniforms(),gt=Ae.uniforms;if(be.useProgram(Ft.program)&&(di=!0,Lt=!0,Gi=!0),G.id!==x&&(x=G.id,Lt=!0),di||E!==C){be.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ot.setValue(I,"projectionMatrix",C.projectionMatrix),ot.setValue(I,"viewMatrix",C.matrixWorldInverse);let Pt=ot.map.cameraPosition;Pt!==void 0&&Pt.setValue(I,pe.setFromMatrixPosition(C.matrixWorld)),Pe.logarithmicDepthBuffer&&ot.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ot.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),E!==C&&(E=C,Lt=!0,Gi=!0)}if(B.isSkinnedMesh){ot.setOptional(I,B,"bindMatrix"),ot.setOptional(I,B,"bindMatrixInverse");let Et=B.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),ot.setValue(I,"boneTexture",Et.boneTexture,Be))}B.isBatchedMesh&&(ot.setOptional(I,B,"batchingTexture"),ot.setValue(I,"batchingTexture",B._matricesTexture,Be),ot.setOptional(I,B,"batchingIdTexture"),ot.setValue(I,"batchingIdTexture",B._indirectTexture,Be),ot.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&ot.setValue(I,"batchingColorTexture",B._colorsTexture,Be));let Wt=H.morphAttributes;if((Wt.position!==void 0||Wt.normal!==void 0||Wt.color!==void 0)&&ne.update(B,H,Ft),(Lt||Ae.receiveShadow!==B.receiveShadow)&&(Ae.receiveShadow=B.receiveShadow,ot.setValue(I,"receiveShadow",B.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(gt.envMap.value=ue,gt.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(gt.envMapIntensity.value=U.environmentIntensity),Lt&&(ot.setValue(I,"toneMappingExposure",b.toneMappingExposure),Ae.needsLights&&ru(gt,Gi),te&&G.fog===!0&&j.refreshFogUniforms(gt,te),j.refreshMaterialUniforms(gt,G,N,W,p.state.transmissionRenderTarget[C.id]),Wi.upload(I,pl(Ae),gt,Be)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Wi.upload(I,pl(Ae),gt,Be),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ot.setValue(I,"center",B.center),ot.setValue(I,"modelViewMatrix",B.modelViewMatrix),ot.setValue(I,"normalMatrix",B.normalMatrix),ot.setValue(I,"modelMatrix",B.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Et=G.uniformsGroups;for(let Pt=0,No=Et.length;Pt<No;Pt++){let qn=Et[Pt];Ne.update(qn,Ft),Ne.bind(qn,Ft)}}return Ft}function ru(C,U){C.ambientLightColor.needsUpdate=U,C.lightProbe.needsUpdate=U,C.directionalLights.needsUpdate=U,C.directionalLightShadows.needsUpdate=U,C.pointLights.needsUpdate=U,C.pointLightShadows.needsUpdate=U,C.spotLights.needsUpdate=U,C.spotLightShadows.needsUpdate=U,C.rectAreaLights.needsUpdate=U,C.hemisphereLights.needsUpdate=U}function su(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,U,H){let G=_e.get(C);G.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),_e.get(C.texture).__webglTexture=U,_e.get(C.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:H,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,U){let H=_e.get(C);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0};let ou=I.createFramebuffer();this.setRenderTarget=function(C,U=0,H=0){P=C,T=U,w=H;let G=!0,B=null,te=!1,ce=!1;if(C){let ue=_e.get(C);if(ue.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(I.FRAMEBUFFER,null),G=!1;else if(ue.__webglFramebuffer===void 0)Be.setupRenderTarget(C);else if(ue.__hasExternalTextures)Be.rebindTextures(C,_e.get(C.texture).__webglTexture,_e.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ee=C.depthTexture;if(ue.__boundDepthTexture!==Ee){if(Ee!==null&&_e.has(Ee)&&(C.width!==Ee.image.width||C.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(C)}}let Ce=C.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(ce=!0);let Re=_e.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Re[U])?B=Re[U][H]:B=Re[U],te=!0):C.samples>0&&Be.useMultisampledRTT(C)===!1?B=_e.get(C).__webglMultisampledFramebuffer:Array.isArray(Re)?B=Re[H]:B=Re,k.copy(C.viewport),L.copy(C.scissor),z=C.scissorTest}else k.copy(de).multiplyScalar(N).floor(),L.copy(Ie).multiplyScalar(N).floor(),z=Fe;if(H!==0&&(B=ou),be.bindFramebuffer(I.FRAMEBUFFER,B)&&G&&be.drawBuffers(C,B),be.viewport(k),be.scissor(L),be.setScissorTest(z),te){let ue=_e.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,ue.__webglTexture,H)}else if(ce){let ue=U;for(let Ce=0;Ce<C.textures.length;Ce++){let Re=_e.get(C.textures[Ce]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ce,Re.__webglTexture,H,ue)}}else if(C!==null&&H!==0){let ue=_e.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ue.__webglTexture,H)}x=-1},this.readRenderTargetPixels=function(C,U,H,G,B,te,ce,me=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=_e.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ce!==void 0&&(ue=ue[ce]),ue){be.bindFramebuffer(I.FRAMEBUFFER,ue);try{let Ce=C.textures[me],Re=Ce.format,Ee=Ce.type;if(!Pe.textureFormatReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(Ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=C.width-G&&H>=0&&H<=C.height-B&&(C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+me),I.readPixels(U,H,G,B,Te.convert(Re),Te.convert(Ee),te))}finally{let Ce=P!==null?_e.get(P).__webglFramebuffer:null;be.bindFramebuffer(I.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(C,U,H,G,B,te,ce,me=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=_e.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ce!==void 0&&(ue=ue[ce]),ue)if(U>=0&&U<=C.width-G&&H>=0&&H<=C.height-B){be.bindFramebuffer(I.FRAMEBUFFER,ue);let Ce=C.textures[me],Re=Ce.format,Ee=Ce.type;if(!Pe.textureFormatReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ve),I.bufferData(I.PIXEL_PACK_BUFFER,te.byteLength,I.STREAM_READ),C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+me),I.readPixels(U,H,G,B,Te.convert(Re),Te.convert(Ee),0);let $e=P!==null?_e.get(P).__webglFramebuffer:null;be.bindFramebuffer(I.FRAMEBUFFER,$e);let lt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ac(I,lt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ve),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,te),I.deleteBuffer(Ve),I.deleteSync(lt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,U=null,H=0){let G=Math.pow(2,-H),B=Math.floor(C.image.width*G),te=Math.floor(C.image.height*G),ce=U!==null?U.x:0,me=U!==null?U.y:0;Be.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,H,0,0,ce,me,B,te),be.unbindTexture()};let au=I.createFramebuffer(),lu=I.createFramebuffer();this.copyTextureToTexture=function(C,U,H=null,G=null,B=0,te=null){te===null&&(B!==0?(Pi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=B,B=0):te=0);let ce,me,ue,Ce,Re,Ee,Ve,$e,lt,tt=C.isCompressedTexture?C.mipmaps[te]:C.image;if(H!==null)ce=H.max.x-H.min.x,me=H.max.y-H.min.y,ue=H.isBox3?H.max.z-H.min.z:1,Ce=H.min.x,Re=H.min.y,Ee=H.isBox3?H.min.z:0;else{let Wt=Math.pow(2,-B);ce=Math.floor(tt.width*Wt),me=Math.floor(tt.height*Wt),C.isDataArrayTexture?ue=tt.depth:C.isData3DTexture?ue=Math.floor(tt.depth*Wt):ue=1,Ce=0,Re=0,Ee=0}G!==null?(Ve=G.x,$e=G.y,lt=G.z):(Ve=0,$e=0,lt=0);let je=Te.convert(U.format),Ae=Te.convert(U.type),st;U.isData3DTexture?(Be.setTexture3D(U,0),st=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Be.setTexture2DArray(U,0),st=I.TEXTURE_2D_ARRAY):(Be.setTexture2D(U,0),st=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);let Xe=I.getParameter(I.UNPACK_ROW_LENGTH),Ft=I.getParameter(I.UNPACK_IMAGE_HEIGHT),di=I.getParameter(I.UNPACK_SKIP_PIXELS),Lt=I.getParameter(I.UNPACK_SKIP_ROWS),Gi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,tt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,tt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ce),I.pixelStorei(I.UNPACK_SKIP_ROWS,Re),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ee);let ot=C.isDataArrayTexture||C.isData3DTexture,gt=U.isDataArrayTexture||U.isData3DTexture;if(C.isDepthTexture){let Wt=_e.get(C),Et=_e.get(U),Pt=_e.get(Wt.__renderTarget),No=_e.get(Et.__renderTarget);be.bindFramebuffer(I.READ_FRAMEBUFFER,Pt.__webglFramebuffer),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,No.__webglFramebuffer);for(let qn=0;qn<ue;qn++)ot&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_e.get(C).__webglTexture,B,Ee+qn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_e.get(U).__webglTexture,te,lt+qn)),I.blitFramebuffer(Ce,Re,ce,me,Ve,$e,ce,me,I.DEPTH_BUFFER_BIT,I.NEAREST);be.bindFramebuffer(I.READ_FRAMEBUFFER,null),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||C.isRenderTargetTexture||_e.has(C)){let Wt=_e.get(C),Et=_e.get(U);be.bindFramebuffer(I.READ_FRAMEBUFFER,au),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,lu);for(let Pt=0;Pt<ue;Pt++)ot?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Wt.__webglTexture,B,Ee+Pt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Wt.__webglTexture,B),gt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Et.__webglTexture,te,lt+Pt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Et.__webglTexture,te),B!==0?I.blitFramebuffer(Ce,Re,ce,me,Ve,$e,ce,me,I.COLOR_BUFFER_BIT,I.NEAREST):gt?I.copyTexSubImage3D(st,te,Ve,$e,lt+Pt,Ce,Re,ce,me):I.copyTexSubImage2D(st,te,Ve,$e,Ce,Re,ce,me);be.bindFramebuffer(I.READ_FRAMEBUFFER,null),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else gt?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(st,te,Ve,$e,lt,ce,me,ue,je,Ae,tt.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(st,te,Ve,$e,lt,ce,me,ue,je,tt.data):I.texSubImage3D(st,te,Ve,$e,lt,ce,me,ue,je,Ae,tt):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,te,Ve,$e,ce,me,je,Ae,tt.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,te,Ve,$e,tt.width,tt.height,je,tt.data):I.texSubImage2D(I.TEXTURE_2D,te,Ve,$e,ce,me,je,Ae,tt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Xe),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ft),I.pixelStorei(I.UNPACK_SKIP_PIXELS,di),I.pixelStorei(I.UNPACK_SKIP_ROWS,Lt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Gi),te===0&&U.generateMipmaps&&I.generateMipmap(st),be.unbindTexture()},this.initRenderTarget=function(C){_e.get(C).__webglFramebuffer===void 0&&Be.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Be.setTextureCube(C,0):C.isData3DTexture?Be.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Be.setTexture2DArray(C,0):Be.setTexture2D(C,0),be.unbindTexture()},this.resetState=function(){T=0,w=0,P=null,be.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(t),n.unpackColorSpace=qe._getUnpackColorSpace()}};var rh=e=>e.outfit==="worker"||e.outfit==="genie"||e.outfit==="mao"||e.outfit==="kpa",Vn=(e,t)=>{let n=parseInt(e.slice(1,7),16),i=r=>Math.max(0,Math.min(255,Math.round(r*t))).toString(16).padStart(2,"0");return"#"+i(n>>16)+i(n>>8&255)+i(n&255)},Vi=e=>{let t=Math.sin(e*91.7+13.1)*43758.5;return t-Math.floor(t)};function sh(e,t,n){if(t.tail===void 0)return;let i=t.tail,r=t.tailCol??"#8A62C8",s=Math.sin(i*2.2)*16,o=Math.sin(i*2.2+1.3)*22,a=()=>{e.beginPath(),e.moveTo(70,280),e.bezierCurveTo(60,330,120+s,340,104+o*.5,382),e.bezierCurveTo(96+o,408,132+o,432,150+o*1.1,420),e.bezierCurveTo(166+o,410,150+o,396,140+o*.8,404),e.bezierCurveTo(158+s,380,180+s*.6,340,188,280),e.closePath()};e.save(),e.lineJoin="round",e.fillStyle=r,a(),e.fill(),e.save(),a(),e.clip();let c=e.createLinearGradient(0,280,0,430);c.addColorStop(0,"rgba(255,255,255,0.05)"),c.addColorStop(1,"rgba(255,230,255,0.4)"),e.fillStyle=c,e.fillRect(40,270,200,170),e.strokeStyle=Vn(r,.72),e.lineWidth=3;for(let h=0;h<4;h++){let u=300+h*26;e.beginPath(),e.moveTo(80+h*6+s*(h/4),u),e.quadraticCurveTo(128+s*.5,u+14,176-h*10+s*(h/4),u-4),e.stroke()}let l=e.createLinearGradient(80,0,190,0);l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(.55,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(40,10,60,0.35)"),e.fillStyle=l,e.fillRect(40,270,200,170),e.restore(),e.strokeStyle=n,e.lineWidth=8,a(),e.stroke();for(let h=0;h<3;h++){let u=(i*.5+h/3)%1,f=150+o+Math.sin(u*6+h)*18,m=420+u*30,y=9*(1-u)+3;e.fillStyle=r,e.globalAlpha=1-u,e.beginPath(),e.arc(f,m,y,0,7),e.fill(),e.lineWidth=3.5,e.stroke(),e.globalAlpha=1}e.restore()}function oh(e,t,n){let i=Vn(t.coat,.78),r=Vn(t.coat,1.12);if(t.outfit==="worker"){e.fillStyle="#EDE6D6",e.beginPath(),e.moveTo(112,180),e.lineTo(144,180),e.lineTo(128,200),e.closePath(),e.fill(),e.fillStyle=i,e.strokeStyle=n,e.lineWidth=3;for(let o of[1,-1]){let a=c=>o>0?c:256-c;e.beginPath(),e.moveTo(a(98),182),e.lineTo(a(118),182),e.lineTo(a(124),200),e.lineTo(a(106),204),e.lineTo(a(96),194),e.closePath(),e.fill(),e.stroke()}e.strokeStyle=n,e.lineWidth=2.6,e.beginPath(),e.moveTo(130,200),e.lineTo(128,300),e.stroke(),e.fillStyle="#2A241E";for(let o of[218,244,270])e.beginPath(),e.arc(134,o,4,0,7),e.fill();for(let o of[86,142])e.fillStyle=r,e.beginPath(),e.roundRect(o,214,28,26,3),e.fill(),e.lineWidth=2.2,e.stroke(),e.fillStyle=i,e.beginPath(),e.moveTo(o-1,212),e.lineTo(o+29,212),e.lineTo(o+27,222),e.lineTo(o+1,222),e.closePath(),e.fill(),e.stroke();e.strokeStyle=n,e.lineWidth=1.6,e.beginPath(),e.moveTo(166,236),e.lineTo(172,244),e.stroke();for(let[o,a,c,l,h,u]of[[150,250,30,26,"#C9A048",.12],[70,264,24,22,"#3C5A82",-.1]])e.save(),e.translate(o+c/2,a+l/2),e.rotate(u),e.fillStyle=h,e.fillRect(-c/2,-l/2,c,l),e.strokeStyle="rgba(30,24,16,0.7)",e.lineWidth=1.4,e.setLineDash([3,3]),e.strokeRect(-c/2+2.5,-l/2+2.5,c-5,l-5),e.setLineDash([]),e.strokeStyle=n,e.lineWidth=2,e.strokeRect(-c/2,-l/2,c,l),e.restore();e.strokeStyle="#A8885A",e.lineWidth=7,e.beginPath(),e.moveTo(60,284),e.quadraticCurveTo(128,292,200,284),e.stroke(),e.strokeStyle="rgba(60,40,20,0.6)",e.lineWidth=1.5;for(let o=64;o<196;o+=6)e.beginPath(),e.moveTo(o,281),e.lineTo(o+4,289),e.stroke();e.fillStyle="#A8885A",e.strokeStyle=n,e.lineWidth=2,e.beginPath(),e.ellipse(104,288,7,6,0,0,7),e.fill(),e.stroke(),e.strokeStyle="#A8885A",e.lineWidth=5,e.beginPath(),e.moveTo(102,292),e.lineTo(96,312),e.moveTo(108,292),e.lineTo(110,314),e.stroke();let s=e.createLinearGradient(0,178,0,240);s.addColorStop(0,"rgba(255,255,255,0.14)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(60,176,140,70);return}if(t.outfit==="genie"){e.fillStyle="#F7F1EA",e.fillRect(60,176,140,120),e.strokeStyle="rgba(160,140,150,0.6)",e.lineWidth=2.4,e.beginPath(),e.moveTo(108,222),e.quadraticCurveTo(118,230,126,224),e.moveTo(130,224),e.quadraticCurveTo(138,230,148,222),e.stroke(),e.strokeStyle="#E2B13C",e.lineWidth=3,e.beginPath(),e.moveTo(108,186),e.quadraticCurveTo(128,214,148,186),e.stroke(),e.fillStyle="#E2B13C",e.strokeStyle=n,e.lineWidth=2,e.beginPath(),e.arc(128,212,8,0,7),e.fill(),e.stroke(),e.fillStyle="#2E9A6A",e.beginPath(),e.arc(128,212,3.6,0,7),e.fill();for(let s of[1,-1]){let o=c=>s>0?c:256-c,a=()=>{e.beginPath(),e.moveTo(o(60),180),e.lineTo(o(104),182),e.quadraticCurveTo(o(98),236,o(112),272),e.lineTo(o(60),276),e.closePath()};e.fillStyle=t.coat==="#F6EFE6"?"#B0242E":t.accent,a(),e.fill(),e.save(),a(),e.clip(),e.fillStyle="rgba(240,200,90,0.55)";for(let c=0;c<14;c++){let l=o(64+Vi(c)*40),h=190+Vi(c+7)*80;e.beginPath(),e.arc(l,h,2.4,0,7),e.fill()}e.restore(),e.strokeStyle="#E2B13C",e.lineWidth=5,e.beginPath(),e.moveTo(o(104),182),e.quadraticCurveTo(o(98),236,o(112),272),e.stroke(),e.strokeStyle=n,e.lineWidth=2,e.beginPath(),e.moveTo(o(107),182),e.quadraticCurveTo(o(101),236,o(115),272),e.stroke()}e.fillStyle="#6E3FA8",e.fillRect(60,268,140,30),e.strokeStyle="rgba(30,10,50,0.45)",e.lineWidth=2;for(let s of[276,286])e.beginPath(),e.moveTo(60,s),e.quadraticCurveTo(128,s+6,200,s),e.stroke();e.strokeStyle=n,e.lineWidth=2.5,e.beginPath(),e.moveTo(60,268),e.quadraticCurveTo(128,274,200,268),e.stroke(),e.fillStyle="#7E4FBA",e.beginPath(),e.ellipse(160,282,10,9,0,0,7),e.fill(),e.stroke();return}if(t.outfit==="mao"){e.strokeStyle="rgba(255,255,255,0.05)",e.lineWidth=1;for(let s=64;s<196;s+=7)e.beginPath(),e.moveTo(s,176),e.lineTo(s,300),e.stroke();e.fillStyle=i,e.strokeStyle=n,e.lineWidth=3,e.beginPath(),e.moveTo(100,182),e.quadraticCurveTo(128,176,156,182),e.lineTo(153,200),e.quadraticCurveTo(128,205,103,200),e.closePath(),e.fill(),e.stroke(),e.strokeStyle=n,e.lineWidth=2.6,e.beginPath(),e.moveTo(128,203),e.lineTo(128,302),e.stroke(),e.fillStyle="#26282E";for(let s of[214,236,258,280])e.beginPath(),e.arc(132,s,4,0,7),e.fill(),e.lineWidth=1.5,e.stroke();e.strokeStyle=n,e.lineWidth=2,e.beginPath(),e.moveTo(146,222),e.lineTo(168,220),e.stroke();for(let[s,o]of[[78,34],[144,34]])e.fillStyle=i,e.beginPath(),e.moveTo(s,262),e.lineTo(s+o,262),e.lineTo(s+o-1,272),e.lineTo(s+1,272),e.closePath(),e.fill(),e.lineWidth=2.2,e.stroke();e.strokeStyle="rgba(255,255,255,0.1)",e.lineWidth=3,e.beginPath(),e.moveTo(74,204),e.quadraticCurveTo(82,250,76,298),e.stroke();return}if(t.outfit==="kpa"){e.fillStyle=i,e.strokeStyle=n,e.lineWidth=3;for(let s of[1,-1]){let o=a=>s>0?a:256-a;e.beginPath(),e.moveTo(o(98),182),e.lineTo(o(118),182),e.lineTo(o(126),204),e.lineTo(o(106),210),e.lineTo(o(94),196),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#C42A2E",e.beginPath(),e.moveTo(o(104),194),e.lineTo(o(116),194),e.lineTo(o(118),203),e.lineTo(o(106),205),e.closePath(),e.fill(),e.fillStyle=i}e.fillStyle="#D8B048";for(let s of[214,232,250,268])e.beginPath(),e.arc(128,s,3.6,0,7),e.fill(),e.lineWidth=1.4,e.stroke();for(let s of[88,142])e.fillStyle=i,e.beginPath(),e.roundRect(s,214,26,9,2),e.fill(),e.lineWidth=2,e.stroke(),e.strokeRect(s,223,26,18);e.fillStyle="#5A3A22",e.fillRect(60,274,136,11),e.lineWidth=2,e.strokeRect(60,274,136,11),e.fillStyle="#D8B048",e.fillRect(120,271,16,17),e.strokeRect(120,271,16,17),e.fillStyle="#C42A2E",ah(e,128,279.5,5);for(let s of[-1,1])e.fillStyle="#3E4A2A",e.beginPath(),e.roundRect(128+s*52-14,182,28,8,3),e.fill(),e.lineWidth=1.6,e.stroke();return}}var ah=(e,t,n,i)=>{e.beginPath();for(let r=0;r<10;r++){let s=-Math.PI/2+r*Math.PI/5,o=r%2?i*.45:i;r?e.lineTo(t+Math.cos(s)*o,n+Math.sin(s)*o):e.moveTo(t+Math.cos(s)*o,n+Math.sin(s)*o)}e.closePath(),e.fill()};function lh(e,t,n,i,r,s){let o=t.hatCol??"#22202a";if(t.hat==="turban"){let a=()=>{e.beginPath(),e.moveTo(n-86,i-40),e.bezierCurveTo(n-112,i-150,n+112,i-150,n+86,i-40),e.quadraticCurveTo(n,i-64,n-86,i-40),e.closePath()};e.fillStyle=o,a(),e.fill(),e.save(),a(),e.clip(),e.strokeStyle=Vn(o,.66),e.lineWidth=4;for(let l=0;l<6;l++)e.beginPath(),e.moveTo(n-100,i-58-l*16),e.quadraticCurveTo(n,i-40-l*22,n+100,i-74-l*12),e.stroke();e.strokeStyle=Vn(o,1.35),e.lineWidth=2.5;for(let l=0;l<6;l++)e.beginPath(),e.moveTo(n-96,i-64-l*16),e.quadraticCurveTo(n,i-46-l*22,n+96,i-80-l*12),e.stroke();let c=e.createLinearGradient(n-90,0,n+90,0);c.addColorStop(0,"rgba(255,240,220,0.15)"),c.addColorStop(.6,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(30,0,20,0.35)"),e.fillStyle=c,e.fillRect(n-120,i-160,240,130),e.restore(),e.strokeStyle=r,e.lineWidth=7,a(),e.stroke(),e.fillStyle="#FBF7EE",e.lineWidth=4,e.beginPath(),e.moveTo(n+4,i-96),e.bezierCurveTo(n+30,i-150,n+70,i-170,n+60,i-196),e.bezierCurveTo(n+44,i-168,n+12,i-140,n-4,i-98),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="rgba(120,110,120,0.6)",e.lineWidth=1.6;for(let l=0;l<6;l++)e.beginPath(),e.moveTo(n+8+l*8,i-110-l*14),e.lineTo(n+20+l*8,i-118-l*14),e.stroke();return e.fillStyle="#E2B13C",e.strokeStyle=r,e.lineWidth=4,e.beginPath(),e.ellipse(n,i-92,18,22,0,0,7),e.fill(),e.stroke(),e.fillStyle="#1E9A6A",e.beginPath(),e.ellipse(n,i-92,10,13,0,0,7),e.fill(),e.lineWidth=2.5,e.stroke(),e.fillStyle="rgba(255,255,255,0.8)",e.beginPath(),e.arc(n-3,i-97,3.2,0,7),e.fill(),!0}if(t.hat==="kimtop"){e.save(),s(),e.clip();for(let l of[-1,1]){let h=e.createLinearGradient(0,i-64,0,i-4);h.addColorStop(0,"rgba(58,54,60,0.62)"),h.addColorStop(.75,"rgba(58,54,60,0.4)"),h.addColorStop(1,"rgba(58,54,60,0)"),e.fillStyle=h,e.beginPath(),e.moveTo(n+l*44,i-78),e.quadraticCurveTo(n+l*100,i-70,n+l*100,i-4),e.lineTo(n+l*82,i-6),e.quadraticCurveTo(n+l*74,i-40,n+l*46,i-58),e.closePath(),e.fill()}e.fillStyle="rgba(30,28,32,0.22)";for(let l=0;l<40;l++){let h=l%2?1:-1,u=n+h*(52+Vi(l)*40),f=i-64+Vi(l+50)*52;e.fillRect(u,f,1.6,1.6)}e.restore();let a=()=>{e.beginPath(),e.moveTo(n-50,i-54),e.bezierCurveTo(n-64,i-80,n-52,i-120,n-12,i-126),e.bezierCurveTo(n+32,i-132,n+64,i-108,n+50,i-54),e.quadraticCurveTo(n+26,i-62,n+4,i-58),e.quadraticCurveTo(n-24,i-63,n-50,i-54),e.closePath()};e.fillStyle=t.hairCol??"#141216",a(),e.fill(),e.save(),a(),e.clip(),e.strokeStyle="rgba(70,66,82,0.55)",e.lineWidth=1.8;for(let[l,h]of[[-34,16],[-12,20],[10,22],[32,18]])e.beginPath(),e.moveTo(n+l,i-60),e.bezierCurveTo(n+l+h*.2,i-86,n+l*.6+h,i-108,n+l*.4+h*1.8,i-128),e.stroke();let c=e.createLinearGradient(n-60,0,n+60,0);return c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(.7,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(0,0,0,0.5)"),e.fillStyle=c,e.fillRect(n-70,i-130,140,90),e.strokeStyle="rgba(210,214,232,0.45)",e.lineWidth=5,e.beginPath(),e.moveTo(n-36,i-112),e.quadraticCurveTo(n-8,i-126,n+24,i-120),e.stroke(),e.restore(),e.strokeStyle=r,e.lineWidth=6,a(),e.stroke(),!0}if(t.hat==="workcap"){let a=()=>{e.beginPath(),e.moveTo(n-82,i-48),e.bezierCurveTo(n-92,i-132,n+92,i-132,n+82,i-48),e.quadraticCurveTo(n,i-64,n-82,i-48),e.closePath()};return e.fillStyle=o,a(),e.fill(),e.save(),a(),e.clip(),e.strokeStyle=Vn(o,.7),e.lineWidth=2.5,e.beginPath(),e.moveTo(n,i-122),e.lineTo(n,i-58),e.moveTo(n-50,i-112),e.quadraticCurveTo(n-40,i-80,n-46,i-54),e.moveTo(n+50,i-112),e.quadraticCurveTo(n+40,i-80,n+46,i-54),e.stroke(),e.fillStyle="rgba(255,255,255,0.1)",e.fillRect(n-90,i-140,90,90),e.fillStyle="rgba(40,40,50,0.2)",e.beginPath(),e.arc(n+40,i-98,9,0,7),e.fill(),e.restore(),e.strokeStyle=r,e.lineWidth=7,a(),e.stroke(),e.fillStyle=Vn(o,.8),e.lineWidth=5,e.beginPath(),e.moveTo(n-70,i-50),e.quadraticCurveTo(n,i-30,n+70,i-50),e.quadraticCurveTo(n,i-58,n-70,i-50),e.closePath(),e.fill(),e.stroke(),e.fillStyle=r,e.beginPath(),e.arc(n,i-124,5,0,7),e.fill(),!0}if(t.hat==="kpacap"){let a=()=>{e.beginPath(),e.moveTo(n-70,i-52),e.lineTo(n-104,i-104),e.quadraticCurveTo(n,i-150,n+104,i-104),e.lineTo(n+70,i-52),e.closePath()};return e.fillStyle=o,a(),e.fill(),e.save(),a(),e.clip(),e.fillStyle="rgba(255,255,255,0.12)",e.beginPath(),e.ellipse(n-20,i-120,70,16,-.05,0,7),e.fill(),e.fillStyle="#C42A2E",e.fillRect(n-110,i-78,220,22),e.restore(),e.strokeStyle=r,e.lineWidth=7,a(),e.stroke(),e.lineWidth=3,e.beginPath(),e.moveTo(n-86,i-78),e.lineTo(n+86,i-78),e.stroke(),e.fillStyle="#E2B13C",e.beginPath(),e.arc(n,i-92,14,0,7),e.fill(),e.lineWidth=3,e.stroke(),e.fillStyle="#C42A2E",ah(e,n,i-92,9),e.fillStyle="#16141A",e.lineWidth=5,e.beginPath(),e.moveTo(n-70,i-54),e.quadraticCurveTo(n,i-30,n+70,i-54),e.quadraticCurveTo(n,i-60,n-70,i-54),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="rgba(255,255,255,0.3)",e.lineWidth=2,e.beginPath(),e.moveTo(n-40,i-46),e.quadraticCurveTo(n,i-38,n+30,i-46),e.stroke(),!0}return!1}function ch(e,t,n,i,r){if(t.outfit==="genie"&&(e.strokeStyle="#E2B13C",e.lineWidth=4,e.beginPath(),e.arc(49,144,8,0,7),e.stroke(),e.fillStyle="#1E1612",e.strokeStyle=r,e.lineWidth=3,e.beginPath(),e.moveTo(116,178),e.quadraticCurveTo(128,184,140,178),e.quadraticCurveTo(136,200,128,214),e.quadraticCurveTo(120,200,116,178),e.closePath(),e.fill(),e.stroke(),e.strokeStyle=r),t.jowls){e.strokeStyle="rgba(150,120,120,0.55)",e.lineWidth=3.5,e.lineCap="round",e.beginPath(),e.arc(128,150,26,Math.PI*.3,Math.PI*.7),e.stroke();for(let s of[-1,1])e.beginPath(),e.moveTo(128+s*44,138),e.quadraticCurveTo(128+s*52,154,128+s*40,166),e.stroke();e.strokeStyle=r,e.lineCap="butt"}if(t.eyeItch){let s=n[0],o=t.eyeItch,a=Math.sin((t.itchPh??0)*9)*3;e.fillStyle="#FCF9F4",e.beginPath(),e.arc(s,i-4,24,0,7),e.fill(),e.fillStyle=`rgba(226,84,84,${.35+.25*o})`,e.beginPath(),e.ellipse(s,i+2,26,22,0,0,7),e.fill(),e.strokeStyle="rgba(190,40,50,0.75)",e.lineWidth=2;for(let c=0;c<6;c++){let l=c*1.05+.3;e.beginPath(),e.moveTo(s+Math.cos(l)*8,i+Math.sin(l)*6),e.lineTo(s+Math.cos(l)*18,i+Math.sin(l)*14+a*.3),e.stroke()}e.strokeStyle=r,e.lineWidth=7.5,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(s-14,i-8+a),e.lineTo(s+6,i+1),e.lineTo(s-14,i+9-a),e.stroke(),e.lineWidth=3;for(let[c,l,h]of[[-26,-18,-.8],[-30,4,0],[-24,22,.8]])e.save(),e.translate(s+c+a,i+l),e.rotate(h),e.beginPath(),e.moveTo(-5,0),e.lineTo(5,0),e.stroke(),e.restore();e.lineCap="butt"}if(t.bino){let s=i+2;e.fillStyle="#1C1A1E",e.strokeStyle=r,e.lineWidth=5;for(let o of n)e.beginPath(),e.roundRect(o-22,s-22,44,44,12),e.fill(),e.stroke();e.beginPath(),e.roundRect(n[0]+14,s-9,n[1]-n[0]-28,18,5),e.fill(),e.stroke();for(let o of n){e.fillStyle="#3A4A6A",e.beginPath(),e.arc(o,s,15,0,7),e.fill(),e.lineWidth=3,e.stroke();let a=e.createRadialGradient(o-5,s-5,1,o,s,15);a.addColorStop(0,"rgba(255,240,200,0.9)"),a.addColorStop(.4,"rgba(120,160,220,0.4)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=a,e.beginPath(),e.arc(o,s,14,0,7),e.fill()}e.fillStyle=r;for(let[o,a]of[[n[0]-26,-1],[n[1]+26,1]])e.beginPath(),e.arc(o,s+8,12,0,7),e.fill()}}function hh(e,t,n,i,r,s,o){if(t.outfit==="genie")for(let[a,c]of[[n,i],[r,s]])e.fillStyle="#E2B13C",e.strokeStyle=o,e.lineWidth=3,e.beginPath(),e.arc(a,c,15,0,7),e.fill(),e.stroke();if(t.limp){let a=t.limpPh??0,c=t.limp,l=Math.sin(a*5),h=r+l*22*c,u=s+62*c;e.strokeStyle=o,e.lineWidth=8.5,e.lineCap="round",e.beginPath(),e.moveTo(r,s),e.bezierCurveTo(r+18*c,s+14*c,r-14*c+l*10,s+34*c,h,u),e.stroke(),e.save(),e.translate(h,u),e.rotate(-l*.5*c),e.fillStyle=o,e.beginPath(),e.moveTo(-9,-4),e.quadraticCurveTo(-12,18,0,24),e.quadraticCurveTo(12,18,9,-4),e.closePath(),e.fill(),e.restore(),e.lineWidth=3.5;for(let f of[-1,1])e.beginPath(),e.moveTo(h+f*22,u-2),e.quadraticCurveTo(h+f*30,u+12,h+f*22,u+26),e.stroke();return[n,i,h,u]}return[n,i,r,s]}var bm=(e,t,n,i,r)=>{let s=e.createLinearGradient(t,n,i,r);return s.addColorStop(0,"#7A5418"),s.addColorStop(.35,"#E8BE58"),s.addColorStop(.5,"#FFE9A0"),s.addColorStop(.7,"#C8922E"),s.addColorStop(1,"#6A4614"),s};function _m(e,t,n,i,r,s=7,o=0,a=1){e.save(),e.translate(t,n),e.scale(i*a,a),e.lineJoin="round",e.lineCap="round";let c=(m,y,S,d)=>bm(e,m,y,S,d),l=()=>{e.beginPath(),e.moveTo(-38,-10),e.bezierCurveTo(-64,-12,-78,-30,-70,-46),e.bezierCurveTo(-62,-60,-40,-52,-36,-30),e.bezierCurveTo(-34,-22,-30,-16,-26,-14)};e.strokeStyle=r,e.lineWidth=15,l(),e.stroke(),e.strokeStyle=c(-80,-60,-30,-10),e.lineWidth=8,l(),e.stroke(),e.strokeStyle="rgba(255,244,200,0.7)",e.lineWidth=2.2,e.beginPath(),e.moveTo(-66,-30),e.bezierCurveTo(-70,-44,-58,-54,-46,-48),e.stroke(),e.fillStyle=c(-26,18,22,34),e.strokeStyle=r,e.lineWidth=4.5,e.beginPath(),e.moveTo(-14,16),e.quadraticCurveTo(-8,24,-20,30),e.lineTo(18,30),e.quadraticCurveTo(6,24,12,16),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.ellipse(-1,31,24,5.5,0,0,7),e.fill(),e.stroke();let h=()=>{e.beginPath(),e.moveTo(-44,-8),e.bezierCurveTo(-52,22,22,32,42,4),e.bezierCurveTo(58,-6,78,-18,98,-30),e.lineTo(93,-43),e.bezierCurveTo(76,-30,60,-22,42,-17),e.quadraticCurveTo(0,-26,-44,-8),e.closePath()};e.fillStyle=c(0,-24,0,26),h(),e.fill(),e.save(),h(),e.clip();let u=e.createLinearGradient(0,-20,0,26);u.addColorStop(0,"rgba(255,248,210,0.35)"),u.addColorStop(.3,"rgba(255,240,190,0)"),u.addColorStop(.75,"rgba(90,50,10,0.25)"),u.addColorStop(1,"rgba(60,30,6,0.55)"),e.fillStyle=u,e.fillRect(-60,-40,170,80),e.strokeStyle="rgba(110,70,16,0.85)",e.lineWidth=1.6,e.beginPath(),e.moveTo(-46,-2),e.quadraticCurveTo(0,10,44,-6),e.moveTo(-44,9),e.quadraticCurveTo(0,21,40,4),e.stroke(),e.lineWidth=1.3;for(let m=0;m<9;m++){let y=-40+m*9.5,S=3.5+5.5*Math.sin((y+46)/90*Math.PI)*.9;e.beginPath(),e.arc(y,S,2.8,Math.PI*.2,Math.PI*1.6),e.stroke()}if(e.strokeStyle="rgba(110,70,16,0.7)",e.lineWidth=1.6,e.beginPath(),e.moveTo(44,-9),e.bezierCurveTo(62,-12,78,-22,95,-36),e.stroke(),o){let m=e.createLinearGradient(0,-24,0,24);m.addColorStop(0,`rgba(150,132,104,${.75*o})`),m.addColorStop(1,`rgba(120,104,80,${.35*o})`),e.fillStyle=m,e.fillRect(-60,-40,170,80);for(let y=0;y<40;y++)e.fillStyle=`rgba(96,80,60,${.35*o})`,e.fillRect(-46+Vi(y)*140,-20+Vi(y+9)*40,2.5,1.6);e.globalCompositeOperation="destination-out",e.fillStyle=`rgba(0,0,0,${.7*o})`;for(let[y,S]of[[-12,-6],[2,-2],[16,-6]])e.beginPath(),e.ellipse(y,S,7,4,-.3,0,7),e.fill();e.globalCompositeOperation="source-over",e.fillStyle=c(0,-24,0,26),e.globalCompositeOperation="destination-over",e.fillRect(-60,-40,170,80),e.globalCompositeOperation="source-over"}e.restore(),e.strokeStyle=r,e.lineWidth=5,h(),e.stroke(),e.save(),e.translate(96,-37),e.rotate(-.62),e.fillStyle=c(-6,-8,6,8),e.beginPath(),e.ellipse(0,0,5,9,0,0,7),e.fill(),e.lineWidth=3,e.stroke(),e.fillStyle="#2A1A0C",e.beginPath(),e.ellipse(.8,0,2.6,5.4,0,0,7),e.fill(),e.restore(),e.fillStyle=c(-28,-22,20,-12),e.strokeStyle=r,e.lineWidth=4,e.beginPath(),e.ellipse(-4,-18,24,6,0,0,7),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-25,-19),e.bezierCurveTo(-24,-40,16,-40,17,-19),e.quadraticCurveTo(-4,-14,-25,-19),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="rgba(110,70,16,0.8)",e.lineWidth=1.5,e.beginPath(),e.moveTo(-20,-24),e.quadraticCurveTo(-4,-20,12,-24),e.stroke(),e.fillStyle=c(-26,-24,-18,-16),e.strokeStyle=r,e.lineWidth=2.5,e.beginPath(),e.roundRect(-30,-24,7,7,2),e.fill(),e.stroke(),e.fillStyle=c(-8,-48,0,-34),e.lineWidth=3.5,e.beginPath(),e.moveTo(-7,-33),e.lineTo(-6,-38),e.lineTo(-2,-38),e.lineTo(-1,-33),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.ellipse(-4,-43,5,6,0,0,7),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-4,-49),e.lineTo(-4,-53),e.stroke();let f=["#E0283A","#20B070","#2A6AE0"];for(let m=0;m<3;m++){let y=-14+m*15,S=6+3.6*Math.sin((y+46)/90*Math.PI)*.9,d=s>>m&1;e.fillStyle=c(y-7,S-7,y+7,S+7),e.strokeStyle=r,e.lineWidth=2.5,e.beginPath(),e.arc(y,S,7.2,0,7),e.fill(),e.stroke();for(let v=0;v<4;v++){let _=v*Math.PI/2+.78;e.fillStyle="#FFE9A0",e.beginPath(),e.arc(y+Math.cos(_)*6,S+Math.sin(_)*6,1.3,0,7),e.fill()}let p=e.createRadialGradient(y-1.5,S-1.5,.5,y,S,5);d?(p.addColorStop(0,"#FFFFFF"),p.addColorStop(.25,f[m]),p.addColorStop(1,Vn(f[m],.45))):(p.addColorStop(0,"#5A5254"),p.addColorStop(1,"#221E20")),e.fillStyle=p,e.beginPath(),e.arc(y,S,4.8,0,7),e.fill(),e.lineWidth=1.6,e.stroke(),d&&(e.fillStyle="rgba(255,255,255,0.95)",e.beginPath(),e.arc(y-1.7,S-1.8,1.3,0,7),e.fill())}o<.7&&(e.strokeStyle="rgba(255,255,240,0.9)",e.lineWidth=3,e.beginPath(),e.moveTo(-34,-10),e.quadraticCurveTo(-20,-17,-2,-16),e.stroke(),e.lineWidth=2.2,e.beginPath(),e.moveTo(50,-15),e.quadraticCurveTo(66,-21,82,-31),e.stroke(),e.fillStyle="rgba(255,255,240,0.95)",e.beginPath(),e.ellipse(-12,-30,3.2,1.8,-.4,0,7),e.fill()),e.restore()}function uh(e,t,n,i,r,s,o){switch(t){case"lamp":return _m(e,n+r*18,i-8,r,s,o.jewelsOn??7,o.dusty??0,.9),!0;case"watch":{e.strokeStyle="#E2B13C",e.lineWidth=2.5,e.beginPath(),e.moveTo(n,i),e.quadraticCurveTo(n-r*20,i+30,n-r*40,i+20),e.stroke(),e.fillStyle="#E2B13C",e.strokeStyle=s,e.lineWidth=4,e.beginPath(),e.arc(n+r*6,i-22,17,0,7),e.fill(),e.stroke(),e.fillStyle="#FBF7EE",e.beginPath(),e.arc(n+r*6,i-22,11.5,0,7),e.fill(),e.lineWidth=2;for(let a=0;a<12;a++){let c=a*Math.PI/6;e.beginPath(),e.moveTo(n+r*6+Math.cos(c)*9,i-22+Math.sin(c)*9),e.lineTo(n+r*6+Math.cos(c)*11,i-22+Math.sin(c)*11),e.stroke()}return e.lineWidth=2.5,e.beginPath(),e.moveTo(n+r*6,i-22),e.lineTo(n+r*6,i-30),e.moveTo(n+r*6,i-22),e.lineTo(n+r*12,i-20),e.stroke(),e.fillStyle="#E2B13C",e.beginPath(),e.arc(n+r*6,i-41,4,0,7),e.fill(),e.lineWidth=2,e.stroke(),!0}case"three":{e.fillStyle=s;for(let[a,c,l]of[[-9,-.18,26],[0,0,30],[9,.18,26]])e.save(),e.translate(n+a*.9,i-6),e.rotate(c),e.beginPath(),e.roundRect(-4.6,-l,9.2,l+4,4.6),e.fill(),e.restore();return!0}case"snap":{e.strokeStyle="#F6D64A",e.lineWidth=4;for(let a=0;a<7;a++){let c=-Math.PI/2+(a-3)*.42;e.beginPath(),e.moveTo(n+Math.cos(c)*18,i+Math.sin(c)*18),e.lineTo(n+Math.cos(c)*34,i+Math.sin(c)*34),e.stroke()}return!0}case"ladle":return e.strokeStyle=s,e.lineWidth=9,e.beginPath(),e.moveTo(n-r*4,i+18),e.lineTo(n+r*34,i-96),e.stroke(),e.strokeStyle="#5A5A60",e.lineWidth=5,e.beginPath(),e.moveTo(n-r*4,i+18),e.lineTo(n+r*34,i-96),e.stroke(),e.fillStyle="#4A4A52",e.strokeStyle=s,e.lineWidth=5,e.beginPath(),e.ellipse(n+r*40,i-110,22,16,r*.3,0,7),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.35)",e.beginPath(),e.ellipse(n+r*34,i-116,8,4,r*.3,0,7),e.fill(),!0;case"bundles":{let a=[[-30,0,.05],[8,-4,-.06],[-12,-22,.1],[20,-28,-.12],[-2,-46,.04],[-34,-40,.3],[30,-52,-.25]];for(let[c,l,h]of a)e.save(),e.translate(n-r*30+c,i+l-8),e.rotate(h),e.fillStyle="#7FA67A",e.strokeStyle=s,e.lineWidth=3.5,e.beginPath(),e.roundRect(-26,-10,52,20,3),e.fill(),e.stroke(),e.fillStyle="#A8C49A",e.fillRect(-23,-7,46,3),e.fillStyle="#F2E6B8",e.fillRect(-5,-10,10,20),e.strokeStyle="rgba(60,40,20,0.6)",e.lineWidth=1.2,e.strokeRect(-5,-10,10,20),e.restore();return!0}}return!1}var fh=e=>["union","frock","csa","csaOff"].includes(e.outfit),hn="#C9A23A",wo="#F2D688",Ir="#1E1714",ym="#4A3A30",hi=(e,t)=>{let n=parseInt(e.slice(1),16),i=n>>16&255,r=n>>8&255,s=n&255,o=a=>Math.max(0,Math.min(255,Math.round(a*t)));return"#"+[o(i),o(r),o(s)].map(a=>a.toString(16).padStart(2,"0")).join("")},Qa=(e,t)=>{e.strokeStyle=`rgba(0,0,0,${t})`,e.lineWidth=1.3;for(let n=-150;n<150;n+=4)e.beginPath(),e.moveTo(60+n,178),e.lineTo(60+n+140,318),e.stroke()},Co=(e,t,n,i,r,s=hn)=>{e.fillStyle=s,e.strokeStyle=r,e.lineWidth=1.3,e.beginPath(),e.arc(t,n,i,0,7),e.fill(),e.stroke(),e.fillStyle=s===hn?wo:"rgba(255,255,255,0.6)",e.beginPath(),e.arc(t-i*.3,n-i*.35,i*.32,0,7),e.fill()},Ao=(e,t,n,i,r,s,o,a,c="rgba(255,240,210,0.35)")=>{e.lineCap="butt",e.strokeStyle=a,e.lineWidth=s+3.5,e.beginPath(),e.moveTo(t,n),e.lineTo(i,r),e.stroke(),e.strokeStyle=o,e.lineWidth=s,e.beginPath(),e.moveTo(t,n),e.lineTo(i,r),e.stroke();let l=i-t,h=r-n,u=Math.hypot(l,h),f=-h/u,m=l/u;e.strokeStyle=c,e.lineWidth=.9,e.setLineDash([2.5,2.5]);for(let y of[-s*.32,s*.32])e.beginPath(),e.moveTo(t+f*y,n+m*y),e.lineTo(i+f*y,r+m*y),e.stroke();e.setLineDash([]),e.lineCap="round"},el=(e,t,n)=>{e.fillStyle=Ir,e.strokeStyle=t,e.lineWidth=2,e.fillRect(62,262,132,12),e.strokeRect(62,262,132,12),e.strokeStyle="rgba(255,240,210,0.25)",e.lineWidth=.9,e.setLineDash([2.5,2.5]),e.beginPath(),e.moveTo(62,264.5),e.lineTo(194,264.5),e.moveTo(62,271.5),e.lineTo(194,271.5),e.stroke(),e.setLineDash([]),e.strokeStyle=t,e.lineWidth=1.6,n==="US"||n==="CS"?(e.fillStyle=hn,e.beginPath(),e.ellipse(128,268,15,10,0,0,7),e.fill(),e.stroke(),e.strokeStyle="rgba(70,50,10,0.8)",e.lineWidth=1,e.beginPath(),e.ellipse(128,268,12.5,8,0,0,7),e.stroke(),e.fillStyle="#5A4210",e.font='900 10px "Open Sans"',e.textAlign="center",e.textBaseline="middle",e.fillText(n,128,268.5),e.textAlign="left",e.textBaseline="alphabetic",e.fillStyle=wo,e.beginPath(),e.ellipse(123,263.5,4,1.4,-.2,0,7),e.fill()):n==="eagle"?(e.fillStyle=hn,e.beginPath(),e.roundRect(116,259,24,18,2),e.fill(),e.stroke(),e.strokeStyle="#D8DCE0",e.lineWidth=1.4,e.beginPath(),e.arc(128,268,6,.3,Math.PI*2-.3),e.stroke(),e.fillStyle="#6A4C12",e.beginPath(),e.moveTo(122,266),e.lineTo(128,263),e.lineTo(134,266),e.lineTo(128,272),e.closePath(),e.fill()):(e.fillStyle="#B8B2A0",e.beginPath(),e.roundRect(119,260,18,16,2),e.fill(),e.stroke(),e.fillStyle=Ir,e.fillRect(123,264,10,8),e.strokeStyle="#B8B2A0",e.lineWidth=1.6,e.beginPath(),e.moveTo(128,262),e.lineTo(128,274),e.stroke())};function dh(e,t,n){let i=t.outfit,r=hi(t.coat,.72),s=hi(t.coat,1.18);if(e.lineCap="round",e.lineJoin="round",i==="union"){Qa(e,.16),e.fillStyle=r,e.strokeStyle=n,e.lineWidth=3;for(let o of[-1,1])e.beginPath(),e.moveTo(128,186),e.quadraticCurveTo(128+o*26,180,128+o*32,190),e.lineTo(128+o*14,206),e.lineTo(128,196),e.closePath(),e.fill(),e.stroke();e.strokeStyle="rgba(0,0,0,0.45)",e.lineWidth=2.2,e.beginPath(),e.moveTo(130,196),e.quadraticCurveTo(133,250,130,300),e.stroke();for(let o of[212,232,252])Co(e,133,o,3.6,n);if(e.strokeStyle="rgba(255,255,255,0.18)",e.lineWidth=1,e.setLineDash([2,2]),e.beginPath(),e.moveTo(96,226),e.lineTo(118,226),e.stroke(),e.setLineDash([]),Ao(e,156,184,96,286,5,"#9C9488",n,"rgba(60,50,40,0.3)"),Ao(e,162,186,104,290,3,"#C8BCA2",n,"rgba(60,50,40,0.25)"),Ao(e,96,184,172,290,8,Ir,n),e.fillStyle=hn,e.strokeStyle=n,e.lineWidth=1.6,e.beginPath(),e.arc(118,216,9,0,7),e.fill(),e.stroke(),e.fillStyle="#7A5A14",e.beginPath(),e.moveTo(112,214),e.quadraticCurveTo(118,208,124,214),e.lineTo(121,219),e.lineTo(118,223),e.lineTo(115,219),e.closePath(),e.fill(),e.fillStyle=wo,e.beginPath(),e.arc(114.5,212.5,2,0,7),e.fill(),el(e,n,"US"),e.fillStyle=Ir,e.strokeStyle=n,e.lineWidth=1.6,e.beginPath(),e.roundRect(146,259,16,17,2),e.fill(),e.stroke(),e.strokeStyle=ym,e.lineWidth=1,e.beginPath(),e.moveTo(147,266),e.quadraticCurveTo(154,270,161,266),e.stroke(),e.strokeStyle="rgba(255,255,255,0.28)",e.lineWidth=1.4,e.setLineDash([4,3]),e.beginPath(),e.moveTo(74,300),e.quadraticCurveTo(128,310,182,300),e.stroke(),e.setLineDash([]),t.stripes){e.fillStyle="#7EA0D0",e.strokeStyle=n,e.lineWidth=2;for(let o=0;o<t.stripes;o++){let a=196+o*8;e.beginPath(),e.moveTo(62,a),e.lineTo(73,a+6),e.lineTo(84,a),e.lineTo(84,a+5),e.lineTo(73,a+11),e.lineTo(62,a+5),e.closePath(),e.fill(),e.stroke()}}}else if(i==="frock"||i==="csaOff"){Qa(e,.12);let o=i==="csaOff";e.fillStyle=s,e.strokeStyle=n,e.lineWidth=2.5,e.beginPath(),e.moveTo(108,190),e.lineTo(148,190),e.lineTo(150,296),e.lineTo(106,296),e.closePath(),e.fill(),e.strokeStyle="rgba(0,0,0,0.4)",e.lineWidth=2,e.beginPath(),e.moveTo(150,192),e.lineTo(152,296),e.stroke();let a=o?[204,218,232,246,260,286]:[202,211,228,237,254,284,293];for(let l of a)for(let h of[112,144])Co(e,h,l,3.2,n,o?"#D8C890":hn);if(e.fillStyle=o?hi(t.coat,.6):"#16141C",e.strokeStyle=n,e.lineWidth=2.5,e.beginPath(),e.moveTo(104,182),e.quadraticCurveTo(128,176,152,182),e.lineTo(150,194),e.quadraticCurveTo(128,190,106,194),e.closePath(),e.fill(),e.stroke(),o){e.fillStyle="#E8C860";for(let l of[111,141])e.fillRect(l,185,4,7)}if(!o)for(let l of[64,166]){e.fillStyle="#E0B040",e.strokeStyle=n,e.lineWidth=1.6,e.beginPath(),e.roundRect(l,186,26,11,2),e.fill(),e.stroke(),e.fillStyle="#121018",e.fillRect(l+2.5,188.5,21,6);let h=t.stripes??1;for(let u=0;u<h;u++){let f=l+13+(h>1?(u-.5)*9:0);e.fillStyle="#E6E8EC",e.beginPath();for(let m=0;m<10;m++){let y=m%2?1.6:3.6,S=-Math.PI/2+m*Math.PI/5;e.lineTo(f+Math.cos(S)*y,191.5+Math.sin(S)*y)}e.closePath(),e.fill()}}let c=o?"#A82A30":"#D8C08A";e.fillStyle=c,e.strokeStyle=n,e.lineWidth=2,e.fillRect(62,262,132,14),e.strokeRect(62,262,132,14),e.strokeStyle="rgba(0,0,0,0.22)",e.lineWidth=1.2;for(let l=66;l<194;l+=5)e.beginPath(),e.moveTo(l,263),e.lineTo(l+2,275),e.stroke();e.fillStyle=c,e.strokeStyle=n,e.lineWidth=2;for(let l of[-5,3])e.beginPath(),e.moveTo(82+l,276),e.lineTo(78+l,306),e.lineTo(88+l,306),e.closePath(),e.fill(),e.stroke();el(e,n,o?"frame":"eagle")}else if(i==="csa"){Qa(e,.18),e.strokeStyle="rgba(0,0,0,0.42)",e.lineWidth=2.2,e.beginPath(),e.moveTo(128,192),e.lineTo(128,278),e.stroke();for(let a of[200,212,224,236,248])Co(e,128,a,3,n,"#B8B2A0");e.fillStyle=r,e.strokeStyle=n,e.lineWidth=2.5,e.beginPath(),e.moveTo(106,182),e.quadraticCurveTo(128,176,150,182),e.lineTo(148,193),e.quadraticCurveTo(128,189,108,193),e.closePath(),e.fill(),e.stroke(),t.accent&&t.accent!==t.coat&&(e.strokeStyle=t.accent,e.lineWidth=2,e.beginPath(),e.moveTo(108,191),e.quadraticCurveTo(128,187,148,191),e.stroke()),Ao(e,154,184,100,284,3,"#C8BCA2",n,"rgba(60,50,40,0.25)");let o=()=>{e.beginPath(),e.moveTo(84,182),e.quadraticCurveTo(110,196,176,284)};e.lineCap="round",e.strokeStyle=n,e.lineWidth=24,o(),e.stroke(),e.strokeStyle=t.bedroll??"#6A5E52",e.lineWidth=18,o(),e.stroke(),e.strokeStyle="rgba(255,255,255,0.18)",e.lineWidth=3,e.beginPath(),e.moveTo(88,180),e.quadraticCurveTo(112,192,178,278),e.stroke(),e.strokeStyle="#2A2018",e.lineWidth=3;for(let a of[.22,.55,.85]){let c=84+92*a+10*Math.sin(a*3),l=182+102*a*a*.7+102*a*.3;e.beginPath(),e.moveTo(c-8,l+6),e.lineTo(c+8,l-6),e.stroke()}el(e,n,"frame")}}function ph(e,t,n,i,r){let s=t.hatCol??"#202638";if(t.hat==="forage"){let o=hi(s,.7),a=hi(s,1.22);e.fillStyle=s,e.strokeStyle=r,e.lineWidth=6,e.beginPath(),e.moveTo(n-70,i-54),e.lineTo(n-66,i-92),e.quadraticCurveTo(n-60,i-132,n-18,i-142),e.quadraticCurveTo(n+34,i-150,n+58,i-128),e.quadraticCurveTo(n+72,i-104,n+70,i-54),e.closePath(),e.fill(),e.stroke(),e.fillStyle=a,e.beginPath(),e.moveTo(n-56,i-126),e.quadraticCurveTo(n-10,i-150,n+52,i-128),e.quadraticCurveTo(n+10,i-134,n-56,i-126),e.closePath(),e.fill(),e.strokeStyle="rgba(0,0,0,0.3)",e.lineWidth=2,e.beginPath(),e.moveTo(n-58,i-118),e.quadraticCurveTo(n,i-128,n+60,i-116),e.stroke(),e.fillStyle=o,e.strokeStyle=r,e.lineWidth=3,e.beginPath(),e.roundRect(n-72,i-76,144,22,4),e.fill(),e.stroke(),e.strokeStyle=Ir,e.lineWidth=4,e.beginPath(),e.moveTo(n-70,i-62),e.lineTo(n+70,i-62),e.stroke();for(let c of[-1,1])Co(e,n+c*66,i-62,3.2,r);return e.fillStyle="#12100E",e.strokeStyle=r,e.lineWidth=3,e.beginPath(),e.moveTo(n-64,i-56),e.quadraticCurveTo(n,i-30,n+64,i-56),e.quadraticCurveTo(n,i-46,n-64,i-56),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="rgba(255,255,255,0.35)",e.lineWidth=1.6,e.beginPath(),e.moveTo(n-40,i-47),e.quadraticCurveTo(n,i-37,n+30,i-46),e.stroke(),e.strokeStyle=hn,e.lineWidth=3,e.beginPath(),e.arc(n-2,i-102,10,.3,Math.PI*1.8),e.stroke(),e.fillStyle=hn,e.beginPath(),e.moveTo(n+8,i-108),e.lineTo(n+18,i-114),e.lineTo(n+18,i-100),e.closePath(),e.fill(),e.fillStyle=wo,e.font='900 11px "Open Sans"',e.textAlign="center",e.fillText(t.signTxt?.slice(0,1)||"D",n-2,i-98),e.textAlign="left",!0}if(t.hat==="slouch"){let o=hi(s,.68),a=hi(s,1.25),c=128;e.fillStyle=o,e.strokeStyle=r,e.lineWidth=6,e.beginPath(),e.ellipse(n,i-62,c,24,0,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.12)",e.beginPath(),e.ellipse(n-10,i-68,c*.86,13,0,Math.PI*1.05,Math.PI*1.95),e.fill(),e.fillStyle=s,e.beginPath(),e.moveTo(n-66,i-64),e.quadraticCurveTo(n-72,i-128,n-28,i-140),e.quadraticCurveTo(n,i-124,n+28,i-140),e.quadraticCurveTo(n+72,i-128,n+66,i-64),e.quadraticCurveTo(n,i-52,n-66,i-64),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="rgba(0,0,0,0.35)",e.lineWidth=2.5,e.beginPath(),e.moveTo(n,i-126),e.lineTo(n+2,i-96),e.stroke(),e.fillStyle=a,e.beginPath(),e.ellipse(n-34,i-112,10,22,.25,0,7),e.fill();let l=t.ribbon??"#14120F";if(e.fillStyle=l,e.strokeStyle=r,e.lineWidth=2.5,e.beginPath(),e.moveTo(n-67,i-80),e.quadraticCurveTo(n,i-70,n+67,i-80),e.lineTo(n+66,i-66),e.quadraticCurveTo(n,i-56,n-66,i-66),e.closePath(),e.fill(),e.stroke(),t.trim){e.strokeStyle=t.trim,e.lineWidth=3,e.beginPath(),e.moveTo(n-66,i-74),e.quadraticCurveTo(n,i-63,n+66,i-74),e.stroke(),e.fillStyle=t.trim,e.strokeStyle=r,e.lineWidth=1.2;for(let h of[-26,-18])e.beginPath(),e.moveTo(n+h,i-66),e.lineTo(n+h-2,i-54),e.stroke(),e.beginPath(),e.ellipse(n+h-2,i-51,3.2,4.5,0,0,7),e.fill(),e.stroke()}return!0}return!1}function mh(e,t,n,i,r,s,o){e.lineJoin="round",e.lineCap="round",e.strokeStyle=s;let a=o.propAng;switch(t){case"musket":case"musketAim":{let c=t==="musketAim"?r*(a??Math.PI/2):r*(a??-.12),l=Math.cos(c),h=Math.sin(c),u=(m,y)=>[n+m*h+y*l,i-m*l+y*h],f=m=>{e.beginPath(),m.forEach(([y,S],d)=>{let[p,v]=u(y,S);d?e.lineTo(p,v):e.moveTo(p,v)}),e.closePath()};e.lineWidth=4,e.strokeStyle=s,e.fillStyle="#B8BEC4",f([[40,-6.5],[204,-3.5],[204,2.5],[40,3.5]]),e.fill(),e.stroke(),e.fillStyle="#7A4A26",f([[-108,-10],[-84,-9],[-22,-5],[-8,-7],[150,-1],[150,7],[-8,9],[-30,13],[-70,17],[-108,20]]),e.fill(),e.stroke(),e.strokeStyle="rgba(40,20,8,0.45)",e.lineWidth=1.4;for(let m of[-96,-80,-60,20,70,110]){let[y,S]=u(m,-4),[d,p]=u(m+14,6);e.beginPath(),e.moveTo(y,S),e.lineTo(d,p),e.stroke()}e.fillStyle="#9AA0A8",e.strokeStyle=s,e.lineWidth=2.2;for(let m of[60,108,146])f([[m,-5],[m+5,-5],[m+5,8],[m,8]]),e.fill(),e.stroke();e.fillStyle="#A8AEB4",f([[-16,5],[14,5],[14,15],[-16,15]]),e.fill(),e.stroke();{let[m,y]=u(-6,6),[S,d]=u(-12,22);e.lineWidth=3.5,e.strokeStyle=s,e.beginPath(),e.moveTo(m,y),e.quadraticCurveTo(m,d,S,d),e.stroke()}{let[m,y]=u(-14,-9),[S,d]=u(-26,-18);e.lineWidth=2.5,e.beginPath(),e.moveTo(m,y),e.quadraticCurveTo(S,y,S,d),e.stroke()}e.strokeStyle="#8A9096",e.lineWidth=2;{let[m,y]=u(40,-8.5),[S,d]=u(206,-6);e.beginPath(),e.moveTo(m,y),e.lineTo(S,d),e.stroke()}e.strokeStyle="#5A3820",e.lineWidth=3;{let[m,y]=u(-86,-12),[S,d]=u(108,-8);e.beginPath(),e.moveTo(m,y),e.quadraticCurveTo((m+S)/2-16*l,(y+d)/2-16*h,S,d),e.stroke()}return o.bayonet&&(e.fillStyle="#C8CED4",e.strokeStyle=s,e.lineWidth=2,f([[196,4],[206,6],[276,2],[206,9]]),e.fill(),e.stroke()),!0}case"log":{let c=n-r*10,l=i-34,h=330,u=24;e.fillStyle="#5C4A3A",e.strokeStyle=s,e.lineWidth=5,e.beginPath(),e.roundRect(c-h/2,l-u,h,u*2,u*.6),e.fill(),e.stroke(),e.strokeStyle="rgba(20,12,8,0.55)",e.lineWidth=2;for(let m=-h/2+14;m<h/2-20;m+=17)e.beginPath(),e.moveTo(c+m,l-u+4),e.quadraticCurveTo(c+m+6,l,c+m+2,l+u-4),e.stroke();e.fillStyle="rgba(255,240,220,0.18)",e.fillRect(c-h/2+10,l-u+5,h-30,6);let f=c+r*(h/2-2);e.fillStyle="#D8B47E",e.strokeStyle=s,e.lineWidth=4,e.beginPath(),e.ellipse(f,l,12,u,0,0,7),e.fill(),e.stroke(),e.strokeStyle="rgba(120,80,40,0.6)",e.lineWidth=1.3;for(let m of[.35,.65])e.beginPath(),e.ellipse(f,l,12*m,u*m,0,0,7),e.stroke();return!0}case"shovel":{let c=r*(a??.5),l=Math.cos(c),h=Math.sin(c),u=(f,m)=>[n+f*h+m*l,i+f*l-m*h];e.strokeStyle=s,e.lineWidth=9;{let[f,m]=u(-70,0),[y,S]=u(150,0);e.beginPath(),e.moveTo(f,m),e.lineTo(y,S),e.stroke(),e.strokeStyle="#A07444",e.lineWidth=5.5,e.stroke()}if(e.fillStyle="#4C4C4E",e.strokeStyle=s,e.lineWidth=4,e.beginPath(),[[146,-16],[150,16],[196,14],[214,0],[196,-14]].forEach(([m,y],S)=>{let[d,p]=u(m,y);S?e.lineTo(d,p):e.moveTo(d,p)}),e.closePath(),e.fill(),e.stroke(),o.dirt){let[f,m]=u(184,0);e.fillStyle="#7A4E32",e.beginPath(),e.ellipse(f,m,20,14,c,0,7),e.fill(),e.strokeStyle=s,e.lineWidth=2.5,e.stroke()}return!0}case"axe":{let c=r*(a??-.4),l=Math.cos(c),h=Math.sin(c),u=(f,m)=>[n+f*h+m*l,i-f*l+m*h];e.strokeStyle=s,e.lineWidth=9;{let[f,m]=u(-30,0),[y,S]=u(170,0);e.beginPath(),e.moveTo(f,m),e.lineTo(y,S),e.stroke(),e.strokeStyle="#C49A62",e.lineWidth=5.5,e.stroke()}e.fillStyle="#3E3E42",e.strokeStyle=s,e.lineWidth=4,e.beginPath(),[[150,-10],[186,-10],[192,-34],[200,-36],[198,14],[186,10],[150,10]].forEach(([m,y],S)=>{let[d,p]=u(m,y);S?e.lineTo(d,p):e.moveTo(d,p)}),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="#E8ECF0",e.lineWidth=2.5;{let[f,m]=u(197,-32),[y,S]=u(196,10);e.beginPath(),e.moveTo(f,m),e.lineTo(y,S),e.stroke()}return!0}case"sword":{let c=r*(a??.35),l=Math.cos(c),h=Math.sin(c),u=(f,m)=>[n+f*h+m*l,i-f*l+m*h];e.fillStyle="#D4DAE0",e.strokeStyle=s,e.lineWidth=3.5,e.beginPath(),[[16,-4],[190,2],[204,6],[190,8],[16,5]].forEach(([m,y],S)=>{let[d,p]=u(m,y);S?e.lineTo(d,p):e.moveTo(d,p)}),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="rgba(255,255,255,0.8)",e.lineWidth=1.5;{let[f,m]=u(30,-1),[y,S]=u(180,3);e.beginPath(),e.moveTo(f,m),e.lineTo(y,S),e.stroke()}e.strokeStyle=hn,e.lineWidth=4;{let[f,m]=u(14,-12),[y,S]=u(-24,0),[d,p]=u(14,12);e.beginPath(),e.moveTo(f,m),e.quadraticCurveTo(y,S-10,d,p),e.stroke()}e.fillStyle=hn,e.strokeStyle=s,e.lineWidth=2;{let[f,m]=u(-14,0);e.beginPath(),e.arc(f,m,6,0,7),e.fill(),e.stroke()}return!0}case"usflag":case"csflag":{let c=o.flagPh??0;e.strokeStyle=s,e.lineWidth=7,e.beginPath(),e.moveTo(n-r*4,i+120),e.lineTo(n+r*6,i-230),e.stroke(),e.strokeStyle="#8A6038",e.lineWidth=3.5,e.stroke();let l=n+r*8,h=i-226,u=190*r,f=120,m=S=>Math.sin(S*5+c)*8*S,y=()=>{e.beginPath();for(let S=0;S<=12;S++){let d=S/12;e.lineTo(l+u*d,h+m(d))}for(let S=12;S>=0;S--){let d=S/12;e.lineTo(l+u*d,h+f+m(d))}e.closePath()};if(e.save(),y(),e.clip(),t==="usflag"){for(let S=0;S<13;S++)e.fillStyle=S%2?"#F4F0E6":"#B8262E",e.fillRect(Math.min(l,l+u)-4,h-12+S*(f+20)/13,Math.abs(u)+8,(f+20)/13+.5);e.fillStyle="#1E2C66",e.fillRect(r>0?l-2:l-80,h-10,82,66),e.fillStyle="#F4F0E6";for(let S=0;S<5;S++)for(let d=0;d<7;d++)e.beginPath(),e.arc(l+r*(8+d*10.5),h+2+S*11+m(d*.05),1.8,0,7),e.fill()}else{e.fillStyle="#B8262E",e.fillRect(Math.min(l,l+u)-4,h-12,Math.abs(u)+8,f+24),e.strokeStyle="#F4F0E6",e.lineWidth=26,e.beginPath(),e.moveTo(l,h),e.lineTo(l+u,h+f),e.moveTo(l+u,h),e.lineTo(l,h+f),e.stroke(),e.strokeStyle="#1E2C66",e.lineWidth=20,e.stroke(),e.fillStyle="#F4F0E6";for(let S=-3;S<=3;S++)if(S)for(let d of[1,-1])e.beginPath(),e.arc(l+u/2+u/2*(S/3.6),h+f/2+d*(f/2)*(S/3.6),3,0,7),e.fill();e.beginPath(),e.arc(l+u/2,h+f/2,3,0,7),e.fill()}e.fillStyle="rgba(0,0,0,0.16)";for(let S=0;S<12;S++){let d=S/12;Math.cos(d*5+c)>.3&&e.fillRect(l+u*d,h-20,u/12,f+40)}return e.restore(),e.strokeStyle=s,e.lineWidth=4,y(),e.stroke(),!0}case"stone":return e.fillStyle="#7C766C",e.strokeStyle=s,e.lineWidth=5,e.beginPath(),e.ellipse(n-r*26,i-6,34,26,.2,0,7),e.fill(),e.stroke(),e.fillStyle="rgba(160,190,140,0.5)",e.beginPath(),e.ellipse(n-r*36,i-14,10,6,.4,0,7),e.fill(),!0}return!1}var ui=e=>{let t=Math.sin(e*91.7+13.1)*43758.5;return t-Math.floor(t)},tl=(e,t)=>{let n=parseInt(e.slice(1,7),16),i=r=>Math.max(0,Math.min(255,Math.round(r*t))).toString(16).padStart(2,"0");return"#"+i(n>>16)+i(n>>8&255)+i(n&255)},Po=e=>e.outfit==="deel"||e.outfit==="lamellar"||e.outfit==="brocade";function bh(e,t,n){let i=t.mounted?336:376,r=t.mounted?44:66,s=()=>{e.beginPath(),e.moveTo(84,258),e.quadraticCurveTo(128-r-4,i-30,128-r,i),e.quadraticCurveTo(128,i+12,128+r,i),e.quadraticCurveTo(128+r+4,i-30,172,258),e.closePath()};e.fillStyle=t.coat,s(),e.fill(),e.save(),s(),e.clip(),e.strokeStyle="rgba(0,0,0,0.08)",e.lineWidth=1.4;for(let a=-160;a<160;a+=5)e.beginPath(),e.moveTo(40+a,250),e.lineTo(40+a+140,i+20),e.stroke();e.strokeStyle="rgba(20,10,10,0.22)",e.lineWidth=3;for(let a of[-34,-12,14,38])e.beginPath(),e.moveTo(128+a*.6,280),e.quadraticCurveTo(128+a*.9,330,128+a*1.25,i+6),e.stroke();t.outfit==="brocade"&&_h(e,t.accent,60,250,140,i-240),t.outfit==="lamellar"&&yh(e,60,262,136,i-262-18,t.armour??"#6A5A44",0),t.outfit!=="lamellar"&&(e.fillStyle=t.trim??t.accent,e.beginPath(),e.moveTo(92,256),e.lineTo(100,256),e.quadraticCurveTo(96,320,128-r+16,i+6),e.lineTo(128-r+6,i+6),e.quadraticCurveTo(86,320,92,256),e.fill(),e.fillStyle=t.trim??t.accent,e.fillRect(40,i-9,180,9)),e.strokeStyle=n,e.lineWidth=2.5,e.beginPath(),e.moveTo(128+r-8,i),e.lineTo(128+r-18,i-34),e.stroke();let o=e.createLinearGradient(70,0,190,0);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.5,"rgba(255,255,255,0)"),o.addColorStop(1,"rgba(20,12,24,0.32)"),e.fillStyle=o,e.fillRect(40,250,180,i),e.restore(),e.strokeStyle=n,e.lineWidth=7,s(),e.stroke()}var _h=(e,t,n,i,r,s)=>{e.strokeStyle=t,e.lineWidth=2;for(let o=i+12;o<i+s;o+=28)for(let a=n+o/28%2*14;a<n+r;a+=28)e.beginPath(),e.arc(a,o,6,0,7),e.stroke(),e.beginPath(),e.moveTo(a-9,o),e.quadraticCurveTo(a-9,o-9,a,o-9),e.moveTo(a+9,o),e.quadraticCurveTo(a+9,o+9,a,o+9),e.stroke()},yh=(e,t,n,i,r,s,o)=>{for(let a=0,c=n;c<n+r;a++,c+=13){for(let l=t-a%2*5;l<t+i;l+=10){let h=tl(s,.85+.3*ui(o+a*31+l));e.fillStyle=h,e.beginPath(),e.roundRect(l,c,9,15,[4,4,1,1]),e.fill(),e.fillStyle="rgba(255,240,210,0.25)",e.fillRect(l+1.5,c+1.5,2,9)}e.fillStyle="rgba(20,10,8,0.55)",e.fillRect(t-6,c+12,i+12,2),e.fillStyle="#B03A2A";for(let l=t;l<t+i;l+=20)e.fillRect(l+3,c+11,3,4)}};function Sh(e,t,n){if(t.outfit==="brocade"&&_h(e,t.accent,60,182,140,120),t.outfit==="lamellar")yh(e,62,196,132,70,t.armour??"#6A5A44",7),e.fillStyle="#C8B070",e.strokeStyle=n,e.lineWidth=3,e.beginPath(),e.arc(128,222,13,0,7),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.5)",e.beginPath(),e.arc(124,218,4,0,7),e.fill();else{let r=()=>{e.beginPath(),e.moveTo(132,184),e.quadraticCurveTo(112,206,84,216),e.lineTo(84,330),e.lineTo(60,330),e.lineTo(60,180),e.closePath()};e.fillStyle=tl(t.coat,1.06),r(),e.fill(),e.strokeStyle=t.trim??t.accent,e.lineWidth=8,e.beginPath(),e.moveTo(136,182),e.quadraticCurveTo(114,206,88,216),e.lineTo(90,300),e.stroke(),e.strokeStyle="rgba(255,255,255,0.35)",e.lineWidth=1.4,e.setLineDash([3,3]),e.beginPath(),e.moveTo(136,188),e.quadraticCurveTo(116,210,94,220),e.stroke(),e.setLineDash([]),e.fillStyle=t.button??"#E0B040",e.strokeStyle=n,e.lineWidth=1.6;for(let[s,o]of[[124,196],[108,208],[92,222]])e.beginPath(),e.arc(s,o,3.6,0,7),e.fill(),e.stroke()}let i=t.sash??"#D8902A";e.fillStyle=i,e.fillRect(56,262,148,22),e.fillStyle="rgba(0,0,0,0.18)";for(let r of[268,274,280])e.fillRect(56,r,148,1.6);e.fillStyle="rgba(255,255,255,0.25)",e.fillRect(56,263,148,3),e.strokeStyle=n,e.lineWidth=2.2,e.beginPath(),e.moveTo(56,262),e.lineTo(204,262),e.moveTo(56,284),e.lineTo(204,284),e.stroke()}function Th(e,t,n){if(t.quiver){e.fillStyle="#7A4A26",e.strokeStyle=n,e.lineWidth=4,e.beginPath(),e.moveTo(176,250),e.lineTo(196,246),e.lineTo(204,318),e.lineTo(186,322),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="#D8C8A0",e.lineWidth=2;for(let r of[262,284,306])e.beginPath(),e.moveTo(180,r),e.lineTo(200,r-3),e.stroke();for(let r=0;r<4;r++)e.fillStyle=r%2?"#F2EEE4":"#9A3A2A",e.strokeStyle=n,e.lineWidth=1.5,e.beginPath(),e.ellipse(180+r*5,238-r%2*4,3,9,.2,0,7),e.fill(),e.stroke()}t.outfit!=="lamellar"&&(e.fillStyle=t.trim??t.accent,e.strokeStyle=n,e.lineWidth=4,e.beginPath(),e.moveTo(100,186),e.quadraticCurveTo(128,178,156,186),e.lineTo(152,196),e.quadraticCurveTo(128,190,104,196),e.closePath(),e.fill(),e.stroke());let i=t.sash??"#D8902A";if(e.fillStyle=i,e.strokeStyle=n,e.lineWidth=3.5,e.beginPath(),e.ellipse(184,273,9,8,0,0,7),e.fill(),e.stroke(),e.beginPath(),e.moveTo(180,278),e.quadraticCurveTo(176,300,182,322),e.lineTo(194,318),e.quadraticCurveTo(190,298,190,278),e.closePath(),e.fill(),e.stroke(),t.bells)for(let r=0;r<7;r++){let s=66+r*21,o=290+Math.sin(r*1.3+(t.bellPh??0))*3;e.strokeStyle=n,e.lineWidth=2,e.beginPath(),e.moveTo(s,284),e.lineTo(s,o),e.stroke(),e.fillStyle="#E8B848",e.lineWidth=2.6,e.beginPath(),e.moveTo(s-6,o+11),e.quadraticCurveTo(s-6,o,s,o),e.quadraticCurveTo(s+6,o,s+6,o+11),e.closePath(),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.6)",e.beginPath(),e.arc(s-2,o+4,1.6,0,7),e.fill()}if(t.paiza){e.strokeStyle="#3A2A1A",e.lineWidth=2,e.beginPath(),e.moveTo(112,190),e.lineTo(128,214),e.lineTo(144,190),e.stroke(),e.fillStyle="#6A5236",e.strokeStyle=n,e.lineWidth=3,e.beginPath(),e.ellipse(128,214,9,6,0,0,7),e.fill(),e.stroke(),e.fillStyle="#5A4630",e.beginPath(),e.arc(128,234,16,0,7),e.fill(),e.stroke(),e.strokeStyle="#E6E2D6",e.lineWidth=1.8;for(let r of[-8,-3,2,7]){e.beginPath(),e.moveTo(128+r,224),e.lineTo(128+r,244),e.stroke();for(let s=226;s<244;s+=5)e.beginPath(),e.moveTo(128+r-1.5,s),e.lineTo(128+r+1.5,s),e.stroke()}}}function nl(e,t,n,i,r,s,o=1){e.lineCap="round",e.beginPath();for(let l=.5;l<=1.001;l+=.04){let[h,u]=t(l);l===.5?e.moveTo(h,u):e.lineTo(h,u)}e.strokeStyle=s,e.lineWidth=19,e.stroke(),e.strokeStyle=r,e.lineWidth=13,e.stroke();let[a,c]=t(.5);e.strokeStyle="#E8D8B0",e.lineWidth=3,e.beginPath(),e.moveTo(a-7,c+2),e.lineTo(a+7,c+2),e.stroke(),e.fillStyle=r,e.strokeStyle=s,e.lineWidth=3.5,e.beginPath(),e.moveTo(n-10*o,i-8),e.quadraticCurveTo(n+8*o,i-10,n+18*o,i-2),e.quadraticCurveTo(n+24*o,i-6,n+22*o,i-13),e.quadraticCurveTo(n+30*o,i-4,n+20*o,i+5),e.lineTo(n-12*o,i+5),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="#E8D8B0",e.lineWidth=1.6,e.beginPath(),e.moveTo(n-6*o,i-3),e.quadraticCurveTo(n+6*o,i-6,n+14*o,i-1),e.stroke()}function xh(e,t,n,i){let o=126+54*i,a=330+(t.legL??0)*20,c=o-8*i,l=412,h=()=>{e.beginPath(),e.moveTo(126-30*i,274),e.quadraticCurveTo(126+30*i,278,o+18*i,a-14),e.lineTo(o+22*i,a+20),e.quadraticCurveTo(126+20*i,a+30,126-34*i,326),e.closePath()},u=f=>[o+(c-o)*f,a+(l-a)*f];nl(e,f=>u(f*1.1-.1),c,l,t.bootCol??"#3A2418",n,i),e.fillStyle=t.coat,h(),e.fill(),e.save(),h(),e.clip(),e.fillStyle="rgba(20,10,20,0.22)",e.fillRect(66,310,160*i,60),e.strokeStyle=t.trim??"#E3B84A",e.lineWidth=9,e.beginPath(),e.moveTo(o+20*i,a-16),e.lineTo(o+24*i,a+22),e.quadraticCurveTo(126+20*i,a+32,126-36*i,328),e.stroke(),e.strokeStyle="rgba(20,10,20,0.3)",e.lineWidth=2.5;for(let f of[.3,.55])e.beginPath(),e.moveTo(126+(o-126)*f,286+20*f),e.quadraticCurveTo(126+(o-126)*f+4*i,316,126+(o-126)*f-2*i,a+22),e.stroke();e.restore(),e.strokeStyle=n,e.lineWidth=6,h(),e.stroke(),e.strokeStyle="#2A2422",e.lineWidth=3,e.beginPath(),e.moveTo(c+2*i,l-30),e.lineTo(c+2*i,l-4),e.stroke(),e.strokeStyle="#8A8478",e.lineWidth=3.5,e.beginPath(),e.ellipse(c+4*i,l+2,13,6,0,0,7),e.stroke()}function Mh(e,t,n,i,r){let s=t.hairCol??"#1E1614";for(let o of[-1,1]){e.fillStyle=s,e.strokeStyle=r,e.lineWidth=4,e.beginPath(),e.ellipse(n+o*84,i+12,11,22,o*.25,0,7),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.12)",e.beginPath(),e.ellipse(n+o*86,i+6,4,10,o*.25,0,7),e.fill(),e.strokeStyle="rgba(0,0,0,0.5)",e.lineWidth=1.6;for(let a of[-10,0,10])e.beginPath(),e.moveTo(n+o*78,i+12+a),e.lineTo(n+o*90,i+10+a),e.stroke()}}function Eh(e,t,n,i,r){let s=t.hatCol??"#8A2A22";if(t.hat==="khan"){e.fillStyle="#B02A22",e.strokeStyle=r,e.lineWidth=4;for(let c of[-1,1])e.beginPath(),e.moveTo(n+c*70,i-54),e.quadraticCurveTo(n+c*98,i-20,n+c*92,i+24),e.lineTo(n+c*80,i+22),e.quadraticCurveTo(n+c*84,i-20,n+c*60,i-50),e.closePath(),e.fill(),e.stroke();let o=()=>{e.beginPath(),e.moveTo(n-74,i-66),e.bezierCurveTo(n-82,i-176,n+82,i-176,n+74,i-66),e.closePath()};e.fillStyle="#F4EFE4",o(),e.fill(),e.save(),o(),e.clip(),e.strokeStyle="rgba(160,150,130,0.35)",e.lineWidth=2.5;for(let c of[-40,-14,14,40])e.beginPath(),e.moveTo(n+c*1.4,i-66),e.quadraticCurveTo(n+c*.8,i-120,n+c*.3,i-150),e.stroke();let a=e.createLinearGradient(n-60,i-150,n+70,i-70);return a.addColorStop(0,"rgba(255,255,255,0.3)"),a.addColorStop(.55,"rgba(255,255,255,0)"),a.addColorStop(1,"rgba(90,80,100,0.35)"),e.fillStyle=a,e.fillRect(n-90,i-180,180,120),e.restore(),e.lineWidth=6.5,o(),e.stroke(),vh(e,n,i-62,88,17,"#3A2A1E",r),e.fillStyle="#C8302A",e.strokeStyle=r,e.lineWidth=4,e.beginPath(),e.arc(n,i-158,11,0,7),e.fill(),e.stroke(),e.fillStyle="#E0B040",e.beginPath(),e.arc(n,i-158,4,0,7),e.fill(),!0}if(t.hat==="mongol"){e.fillStyle=t.ribbon??"#C8302A",e.strokeStyle=r,e.lineWidth=3.5,e.beginPath(),e.moveTo(n+50,i-72),e.quadraticCurveTo(n+96,i-50,n+104,i-4),e.lineTo(n+92,i-2),e.quadraticCurveTo(n+84,i-44,n+44,i-64),e.closePath(),e.fill(),e.stroke();let o=()=>{e.beginPath(),e.moveTo(n-64,i-70),e.quadraticCurveTo(n-50,i-150,n,i-176),e.quadraticCurveTo(n+50,i-150,n+64,i-70),e.closePath()};e.fillStyle=s,o(),e.fill(),e.save(),o(),e.clip(),e.strokeStyle=tl(s,.72),e.lineWidth=3;for(let c of[-30,0,30])e.beginPath(),e.moveTo(n+c*1.6,i-70),e.lineTo(n+c*.15,i-172),e.stroke();let a=e.createLinearGradient(n-60,i-150,n+70,i-70);return a.addColorStop(0,"rgba(255,255,255,0.22)"),a.addColorStop(.55,"rgba(255,255,255,0)"),a.addColorStop(1,"rgba(20,10,20,0.35)"),e.fillStyle=a,e.fillRect(n-90,i-180,180,120),e.restore(),e.lineWidth=6,o(),e.stroke(),vh(e,n,i-66,92,20,t.furCol??"#6A4A2E",r),e.fillStyle="#E0B040",e.strokeStyle=r,e.lineWidth=3.5,e.beginPath(),e.arc(n,i-178,8,0,7),e.fill(),e.stroke(),!0}if(t.hat==="helmM"){e.fillStyle="#4A3A2A",e.strokeStyle=r,e.lineWidth=4,e.beginPath(),e.moveTo(n-92,i-64),e.lineTo(n-104,i+6),e.lineTo(n-80,i+8),e.lineTo(n-74,i-50),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(n+92,i-64),e.lineTo(n+104,i+6),e.lineTo(n+80,i+8),e.lineTo(n+74,i-50),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="#B03A2A",e.lineWidth=2;for(let c of[-1,1])for(let l of[-40,-20,-2])e.beginPath(),e.moveTo(n+c*82,i+l),e.lineTo(n+c*98,i+l),e.stroke();let o=()=>{e.beginPath(),e.moveTo(n-80,i-64),e.bezierCurveTo(n-84,i-140,n-20,i-176,n,i-186),e.bezierCurveTo(n+20,i-176,n+84,i-140,n+80,i-64),e.closePath()};e.fillStyle=t.hatCol??"#6E6A66",o(),e.fill(),e.save(),o(),e.clip();let a=e.createLinearGradient(n-70,i-170,n+80,i-70);a.addColorStop(0,"rgba(255,255,255,0.45)"),a.addColorStop(.45,"rgba(255,255,255,0.05)"),a.addColorStop(1,"rgba(10,10,20,0.45)"),e.fillStyle=a,e.fillRect(n-90,i-190,180,130),e.strokeStyle="rgba(20,16,14,0.6)",e.lineWidth=2.5;for(let c of[-44,-15,15,44])e.beginPath(),e.moveTo(n+c*1.6,i-64),e.quadraticCurveTo(n+c*.9,i-130,n,i-184),e.stroke();e.fillStyle="#C8A050";for(let c of[-44,-15,15,44])for(let l of[-80,-110])e.beginPath(),e.arc(n+c*(l===-80?1.45:1.05),i+l,2.6,0,7),e.fill();return e.restore(),e.lineWidth=6,o(),e.stroke(),e.fillStyle="#B8903A",e.lineWidth=4,e.beginPath(),e.roundRect(n-84,i-72,168,14,5),e.fill(),e.stroke(),e.strokeStyle=r,e.lineWidth=5,e.beginPath(),e.moveTo(n,i-186),e.lineTo(n,i-206),e.stroke(),e.fillStyle="#C0302A",e.lineWidth=3,e.beginPath(),e.moveTo(n,i-204),e.quadraticCurveTo(n-26,i-196,n-34,i-168),e.quadraticCurveTo(n-12,i-182,n,i-196),e.quadraticCurveTo(n+12,i-182,n+34,i-168),e.quadraticCurveTo(n+26,i-196,n,i-204),e.fill(),e.stroke(),!0}if(t.hat==="scarfM"){let o=()=>{e.beginPath(),e.moveTo(n-86,i-8),e.bezierCurveTo(n-96,i-140,n+96,i-140,n+86,i-8),e.quadraticCurveTo(n+64,i-60,n,i-62),e.quadraticCurveTo(n-64,i-60,n-86,i-8),e.closePath()};e.fillStyle=s,o(),e.fill(),e.save(),o(),e.clip(),e.fillStyle="rgba(255,240,200,0.55)";for(let a=0;a<40;a++)e.beginPath(),e.arc(n-90+ui(a)*180,i-130+ui(a+40)*120,2.4,0,7),e.fill();e.restore(),e.strokeStyle=r,e.lineWidth=6.5,o(),e.stroke(),e.fillStyle="#D8503A",e.lineWidth=1.5;for(let a=0;a<=12;a++){let c=a/12,l=n-72+c*144,h=i-58-Math.sin(c*Math.PI)*6;e.beginPath(),e.arc(l,h,4,0,7),e.fill(),e.stroke()}return!0}return!1}var vh=(e,t,n,i,r,s,o)=>{let a=()=>{e.beginPath(),e.moveTo(t-i,n+r*.35);for(let l=0;l<=24;l++){let h=l/24,u=t-i+h*i*2,f=n-r*.6-Math.sin(h*Math.PI)*8+(l%2?-4:2);e.lineTo(u,f)}e.lineTo(t+i,n+r*.35),e.quadraticCurveTo(t,n+r*.8,t-i,n+r*.35),e.closePath()};e.fillStyle=s,a(),e.fill(),e.save(),a(),e.clip();for(let l=0;l<90;l++){let h=t-i+ui(l)*i*2,u=n-r+ui(l+90)*r*1.6;e.strokeStyle=l%3?"rgba(255,240,210,0.22)":"rgba(0,0,0,0.3)",e.lineWidth=1.6,e.beginPath(),e.moveTo(h,u),e.lineTo(h+2,u-6),e.stroke()}let c=e.createLinearGradient(0,n-r,0,n+r);c.addColorStop(0,"rgba(255,255,255,0.18)"),c.addColorStop(1,"rgba(0,0,0,0.35)"),e.fillStyle=c,e.fillRect(t-i-5,n-r-10,i*2+10,r*2+10),e.restore(),e.strokeStyle=o,e.lineWidth=5.5,a(),e.stroke()};function Ah(e,t,n,i,r,s){switch(t){case"bow":{let o=n+r*4,a=i-150,c=i+150,l=h=>{let u=h<0?a:c;return[[o,i],[o-r*26,i+h*60],[o-r*20,i+h*112],[o+r*10,u]]};for(let h of[-1,1]){let u=l(h);e.strokeStyle=s,e.lineWidth=15,e.beginPath(),e.moveTo(u[0][0],u[0][1]),e.bezierCurveTo(u[1][0],u[1][1],u[2][0],u[2][1],u[3][0],u[3][1]),e.stroke(),e.strokeStyle="#B8743A",e.lineWidth=9,e.stroke(),e.strokeStyle="#E8D8A8",e.lineWidth=3,e.beginPath(),e.moveTo(u[0][0]-r*2,u[0][1]),e.bezierCurveTo(u[1][0]-r*3,u[1][1],u[2][0]-r*3,u[2][1],u[3][0]-r*2,u[3][1]),e.stroke(),e.strokeStyle=s,e.lineWidth=9,e.beginPath(),e.moveTo(u[3][0],u[3][1]),e.lineTo(u[3][0]+r*22,u[3][1]+h*26),e.stroke(),e.strokeStyle="#6A4428",e.lineWidth=5,e.stroke(),e.fillStyle="#E8DCC0",e.strokeStyle=s,e.lineWidth=2,e.beginPath(),e.roundRect(u[3][0]-4,u[3][1]-3,8,6,2),e.fill(),e.stroke()}return e.strokeStyle="#F2EAD6",e.lineWidth=2,e.beginPath(),e.moveTo(o+r*32,a+-26+0),e.lineTo(o+r*32,c+26),e.stroke(),e.fillStyle="#4A2A18",e.strokeStyle=s,e.lineWidth=3,e.beginPath(),e.roundRect(o-8,i-16,16,32,5),e.fill(),e.stroke(),!0}case"flask":{let o=n+r*6,a=i+34;return e.fillStyle="#7A4A28",e.strokeStyle=s,e.lineWidth=5,e.beginPath(),e.moveTo(o-6,a-34),e.quadraticCurveTo(o-34,a-4,o-30,a+26),e.quadraticCurveTo(o,a+44,o+30,a+26),e.quadraticCurveTo(o+34,a-4,o+6,a-34),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="#E8D0A0",e.lineWidth=1.8,e.setLineDash([3,3]),e.beginPath(),e.moveTo(o-24,a+4),e.quadraticCurveTo(o,a-20,o+24,a+4),e.moveTo(o-26,a+22),e.quadraticCurveTo(o,a+34,o+26,a+22),e.stroke(),e.setLineDash([]),e.fillStyle="rgba(255,230,190,0.3)",e.beginPath(),e.ellipse(o-12,a+4,6,12,.3,0,7),e.fill(),e.fillStyle="#C8A060",e.strokeStyle=s,e.lineWidth=3,e.beginPath(),e.roundRect(o-7,a-46,14,14,3),e.fill(),e.stroke(),!0}case"spear":return e.strokeStyle=s,e.lineWidth=9,e.beginPath(),e.moveTo(n,i+110),e.lineTo(n+r*8,i-230),e.stroke(),e.strokeStyle="#8A6038",e.lineWidth=5,e.stroke(),e.fillStyle="#C8CCD2",e.strokeStyle=s,e.lineWidth=3.5,e.beginPath(),e.moveTo(n+r*8,i-290),e.quadraticCurveTo(n+r*20,i-250,n+r*9,i-228),e.quadraticCurveTo(n-r*4,i-250,n+r*8,i-290),e.fill(),e.stroke(),e.fillStyle="#C0302A",e.lineWidth=2.5,e.beginPath(),e.moveTo(n+r*8,i-228),e.quadraticCurveTo(n-r*14,i-200,n-r*6,i-176),e.lineTo(n+r*22,i-178),e.quadraticCurveTo(n+r*26,i-204,n+r*8,i-228),e.fill(),e.stroke(),!0;case"torch":{e.strokeStyle=s,e.lineWidth=10,e.beginPath(),e.moveTo(n,i+30),e.lineTo(n+r*6,i-70),e.stroke(),e.strokeStyle="#6A4428",e.lineWidth=6,e.stroke(),e.fillStyle="#3A2A1A",e.strokeStyle=s,e.lineWidth=3,e.beginPath(),e.roundRect(n+r*6-9,i-86,18,20,4),e.fill(),e.stroke();let o=(a,c)=>{e.fillStyle=c,e.beginPath(),e.moveTo(n+r*6-a,i-84),e.quadraticCurveTo(n+r*6-a,i-84-a*1.6,n+r*6+2,i-84-a*3),e.quadraticCurveTo(n+r*6+a,i-84-a*1.5,n+r*6+a,i-84),e.closePath(),e.fill()};return o(20,"#E8641E"),o(13,"#FFB43A"),o(7,"#FFF2B0"),!0}case"scrollM":{e.fillStyle="#F2E6C8",e.strokeStyle=s,e.lineWidth=4,e.beginPath(),e.roundRect(n-14,i-62,28,74,6),e.fill(),e.stroke(),e.fillStyle="#B02A22",e.beginPath(),e.arc(n,i-22,9,0,7),e.fill(),e.stroke(),e.strokeStyle="#7A5A3A",e.lineWidth=2;for(let o of[-52,-6,4])e.beginPath(),e.moveTo(n-12,i+o),e.lineTo(n+12,i+o),e.stroke();return!0}case"aaruul":{e.fillStyle="#F4EEDC",e.strokeStyle=s,e.lineWidth=4,e.beginPath(),e.roundRect(n-18,i-30,36,26,7),e.fill(),e.stroke(),e.fillStyle="rgba(180,160,120,0.5)";for(let o=0;o<8;o++)e.beginPath(),e.arc(n-12+ui(o)*24,i-26+ui(o+7)*18,1.8,0,7),e.fill();return!0}case"silk":{e.fillStyle="#2E5AA8",e.strokeStyle=s,e.lineWidth=4,e.beginPath(),e.roundRect(n-40,i-34,80,30,10),e.fill(),e.stroke(),e.strokeStyle="#E0B040",e.lineWidth=2;for(let o=-30;o<=30;o+=12)e.beginPath(),e.arc(n+o,i-19,4,0,7),e.stroke();return e.fillStyle="#E8C878",e.beginPath(),e.ellipse(n+40,i-19,7,15,0,0,7),e.fill(),e.stroke(),!0}case"ingot":return e.fillStyle="#D8DCE2",e.strokeStyle=s,e.lineWidth=4,e.beginPath(),e.moveTo(n-30,i-30),e.quadraticCurveTo(n,i-14,n+30,i-30),e.quadraticCurveTo(n+22,i-2,n,i-2),e.quadraticCurveTo(n-22,i-2,n-30,i-30),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#FFFFFF",e.beginPath(),e.ellipse(n-8,i-14,6,3,0,0,7),e.fill(),!0;case"whip":return e.strokeStyle=s,e.lineWidth=8,e.beginPath(),e.moveTo(n,i+10),e.lineTo(n+r*30,i-60),e.stroke(),e.strokeStyle="#7A4A26",e.lineWidth=4,e.stroke(),e.strokeStyle=s,e.lineWidth=3,e.beginPath(),e.moveTo(n+r*30,i-60),e.quadraticCurveTo(n+r*60,i-70,n+r*66,i-30),e.stroke(),!0;case"figure":return e.fillStyle="#D8C8A0",e.strokeStyle=s,e.lineWidth=3,e.beginPath(),e.roundRect(n-9,i-40,18,30,4),e.fill(),e.stroke(),e.fillStyle="#F4EFE4",e.beginPath(),e.arc(n,i-48,10,0,7),e.fill(),e.stroke(),!0}return!1}function Ch(e,t,n,i,r,s){let o=t.beard??"#3A2A22",a=i+r*.6,c=()=>{e.beginPath(),e.moveTo(n-30,a),e.quadraticCurveTo(n-30,i+r+40,n-6,i+r+74),e.quadraticCurveTo(n+2,i+r+84,n+6,i+r+70),e.quadraticCurveTo(n+30,i+r+40,n+30,a),e.closePath()};e.fillStyle=o,c(),e.fill(),e.save(),c(),e.clip(),e.strokeStyle="rgba(255,255,255,0.22)",e.lineWidth=2.2;for(let l of[-16,-6,4,14])e.beginPath(),e.moveTo(n+l,i+r-4),e.quadraticCurveTo(n+l*.6+3,i+r+30,n+l*.2,i+r+66),e.stroke();e.fillStyle="rgba(0,0,0,0.25)",e.fillRect(n+4,a,30,120),e.restore(),e.strokeStyle=s,e.lineWidth=5.5,c(),e.stroke()}var wh=e=>e.outfit==="oilskin",Ro=(e,t)=>{let n=parseInt(e.slice(1),16),i=r=>Math.max(0,Math.min(255,Math.round(r*t)));return"#"+[i(n>>16&255),i(n>>8&255),i(n&255)].map(r=>r.toString(16).padStart(2,"0")).join("")};function Ph(e,t,n){let i=Ro(t.coat,.72),r=Ro(t.coat,1.16);e.lineCap="round",e.lineJoin="round";let s=[[78,214,70,250,74,292],[182,210,190,252,184,294],[104,250,98,272,106,296],[150,248,158,270,152,296]];for(let[o,a,c,l,h,u]of s)e.strokeStyle="rgba(70,40,0,0.35)",e.lineWidth=3,e.beginPath(),e.moveTo(o,a),e.quadraticCurveTo(c,l,h,u),e.stroke(),e.strokeStyle="rgba(255,250,220,0.55)",e.lineWidth=1.6,e.beginPath(),e.moveTo(o+4,a+2),e.quadraticCurveTo(c+4,l,h+4,u-2),e.stroke();e.fillStyle="rgba(255,252,230,0.28)",e.beginPath(),e.ellipse(100,230,12,34,.12,0,7),e.fill(),e.fillStyle="#26304A",e.strokeStyle=n,e.lineWidth=3,e.beginPath(),e.moveTo(106,180),e.quadraticCurveTo(128,172,150,180),e.lineTo(148,194),e.quadraticCurveTo(128,200,108,194),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="rgba(255,255,255,0.18)",e.lineWidth=1.2;for(let o=110;o<=146;o+=4)e.beginPath(),e.moveTo(o,181),e.lineTo(o,193),e.stroke();e.fillStyle=i,e.strokeStyle=n,e.lineWidth=3;for(let o of[-1,1])e.beginPath(),e.moveTo(128+o*22,184),e.quadraticCurveTo(128+o*34,176,128+o*40,186),e.lineTo(128+o*30,204),e.quadraticCurveTo(128+o*24,196,128+o*22,184),e.closePath(),e.fill(),e.stroke();e.fillStyle=r,e.beginPath(),e.roundRect(121,198,14,50,3),e.fill(),e.stroke(),e.strokeStyle="rgba(90,60,10,0.5)",e.lineWidth=.9,e.setLineDash([2.5,2.5]),e.beginPath(),e.moveTo(123.5,201),e.lineTo(123.5,245),e.moveTo(132.5,201),e.lineTo(132.5,245),e.stroke(),e.setLineDash([]);for(let o of[208,222,236])e.fillStyle="#3A2A1E",e.strokeStyle=n,e.lineWidth=1.4,e.beginPath(),e.arc(128,o,3.6,0,7),e.fill(),e.stroke(),e.fillStyle="rgba(255,230,190,0.6)",e.beginPath(),e.arc(127,o-1.2,1.2,0,7),e.fill();e.fillStyle=i,e.strokeStyle=n,e.lineWidth=2.4,e.beginPath(),e.roundRect(150,214,30,8,2),e.fill(),e.stroke(),e.strokeStyle="rgba(70,40,0,0.4)",e.lineWidth=1.6,e.beginPath(),e.moveTo(151,223),e.lineTo(150,244),e.lineTo(180,244),e.lineTo(179,223),e.stroke(),e.strokeStyle=i,e.lineWidth=4,e.beginPath(),e.moveTo(60,286),e.quadraticCurveTo(128,296,196,286),e.stroke(),e.strokeStyle=n,e.lineWidth=2.2;for(let o of[-1,1])e.beginPath(),e.moveTo(128+o*6,292),e.quadraticCurveTo(128+o*10,304,128+o*6,314),e.stroke();e.fillStyle="#E8DCC0";for(let o of[-1,1])e.beginPath(),e.arc(128+o*6,315,2.6,0,7),e.fill()}function Rh(e,t,n,i,r){if(t.hat!=="souwester")return!1;let s=t.hatCol??"#F0B82A",o=Ro(s,.7),a=Ro(s,1.2);e.lineCap="round",e.lineJoin="round",e.strokeStyle=r,e.lineWidth=6;for(let l of[-1,1])e.beginPath(),e.moveTo(n+l*72,i-30),e.quadraticCurveTo(n+l*70,i+40,n+l*22,i+82),e.stroke();e.strokeStyle=o,e.lineWidth=3.2;for(let l of[-1,1])e.beginPath(),e.moveTo(n+l*72,i-30),e.quadraticCurveTo(n+l*70,i+40,n+l*22,i+82),e.stroke();e.fillStyle=o,e.strokeStyle=r,e.lineWidth=6,e.beginPath(),e.moveTo(n-92,i-66),e.quadraticCurveTo(n-128,i-28,n-122,i+6),e.quadraticCurveTo(n-100,i-2,n-82,i-30),e.lineTo(n+82,i-30),e.quadraticCurveTo(n+100,i-2,n+122,i+6),e.quadraticCurveTo(n+128,i-28,n+92,i-66),e.closePath(),e.fill(),e.stroke();let c=()=>{e.beginPath(),e.moveTo(n-74,i-60),e.quadraticCurveTo(n-78,i-134,n,i-142),e.quadraticCurveTo(n+78,i-134,n+74,i-60),e.closePath()};e.fillStyle=s,c(),e.fill(),e.stroke(),e.save(),c(),e.clip(),e.strokeStyle="rgba(90,60,0,0.45)",e.lineWidth=2.2;for(let l of[-.5,0,.5])e.beginPath(),e.moveTo(n+l*30,i-140),e.quadraticCurveTo(n+l*96,i-100,n+l*128,i-60),e.stroke();return e.fillStyle="rgba(255,252,228,0.45)",e.beginPath(),e.ellipse(n-30,i-112,13,24,.4,0,7),e.fill(),e.restore(),e.fillStyle=a,e.strokeStyle=r,e.lineWidth=5,e.beginPath(),e.moveTo(n-96,i-60),e.quadraticCurveTo(n,i-78,n+96,i-60),e.quadraticCurveTo(n+90,i-44,n+80,i-40),e.quadraticCurveTo(n,i-54,n-80,i-40),e.quadraticCurveTo(n-90,i-44,n-96,i-60),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="rgba(90,60,0,0.5)",e.lineWidth=1,e.setLineDash([3,3]),e.beginPath(),e.moveTo(n-84,i-50),e.quadraticCurveTo(n,i-64,n+84,i-50),e.stroke(),e.setLineDash([]),!0}var D="#1A1714",kh="#1A1714",Sm="#160C0E",Dt="base",Nh=!1,Bh=(e,t=!1)=>{Dt=e,Nh=e==="locked"&&t},Tm="#F4EBDC",Ot="Open Sans";var il=(e,t,n,i,r,s,o)=>{let a=t+Math.sin(i)*r,c=n+Math.cos(i)*r,l=Math.cos(i),h=-Math.sin(i),u=o??s*.55,f=t+(a-t)/3+l*s,m=n+(c-n)/3+h*s,y=t+(a-t)*2/3+l*u,S=n+(c-n)*2/3+h*u;return e.beginPath(),e.moveTo(t,n),e.bezierCurveTo(f,m,y,S,a,c),e.stroke(),[a,c]},Oh="",gh="",Wh="#2A1C12",zh="#C8392F",sl="",Do=0,Hi="";function ol(e,t,n,i){e.save(),e.translate(t,n),e.scale(i,i),e.strokeStyle=D,e.lineJoin="round",e.fillStyle="#A3202C",e.lineWidth=6,e.beginPath(),e.ellipse(0,-44,60,40,0,Math.PI,0),e.fill(),e.stroke(),e.fillStyle="#E8B83A",e.beginPath(),e.moveTo(-66,0);for(let r=0;r<=4;r++){let s=-66+r*33;e.lineTo(s,-54-(r%2?-8:10)),r<4&&e.lineTo(s+16.5,-18)}e.lineTo(66,0),e.closePath(),e.fill(),e.lineWidth=6.5,e.stroke(),e.fillStyle="#F6D266",e.beginPath(),e.roundRect(-70,-22,140,26,6),e.fill(),e.stroke();for(let[r,s]of[[-44,"#2B6CC8"],[0,"#C8282E"],[44,"#2F9A58"]])e.fillStyle=s,e.lineWidth=3.5,e.beginPath(),e.ellipse(r,-9,9,7,0,0,7),e.fill(),e.stroke();e.fillStyle="#FBF7EE",e.lineWidth=3;for(let r=0;r<=4;r++){let s=-66+r*33;e.beginPath(),e.arc(s,-58-(r%2?-8:10),7,0,7),e.fill(),e.stroke()}e.fillStyle="#E8B83A",e.lineWidth=4,e.beginPath(),e.rect(-5,-104,10,26),e.rect(-13,-96,26,9),e.fill(),e.stroke(),e.strokeStyle="rgba(255,255,240,0.8)",e.lineWidth=3,e.beginPath(),e.moveTo(-58,-16),e.lineTo(-30,-16),e.stroke(),e.restore()}function ko(e,t,n,i,r){if(e.save(),e.lineJoin="round",e.lineCap="round",e.strokeStyle=D,Ah(e,t,n,i,r,D)){e.restore();return}if(uh(e,t,n,i,r,D,al)){e.restore();return}if(mh(e,t,n,i,r,D,al)){e.restore();return}switch(t){case"plate":e.fillStyle="#FBF7EE",e.lineWidth=6,e.beginPath(),e.ellipse(n+r*6,i-26,44,14,r*-.15,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="#6E8FB8",e.lineWidth=3,e.beginPath(),e.ellipse(n+r*6,i-26,30,8,r*-.15,0,Math.PI*2),e.stroke();break;case"globe":{let s=n+r*4,o=i-30,a=30;e.fillStyle="#5B93C9",e.lineWidth=6,e.beginPath(),e.arc(s,o,a,0,Math.PI*2),e.fill(),e.save(),e.clip(),e.fillStyle="#6FAE5C",e.beginPath(),e.ellipse(s-10,o-10,14,10,.5,0,7),e.ellipse(s+14,o+10,12,16,-.3,0,7),e.fill(),e.restore(),e.beginPath(),e.arc(s,o,a,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(255,255,255,0.6)",e.beginPath(),e.arc(s-11,o-12,7,0,7),e.fill();break}case"net":e.lineWidth=6,e.beginPath(),e.moveTo(n,i+20),e.lineTo(n+r*40,i-120),e.stroke(),e.fillStyle="rgba(255,255,255,0.55)",e.lineWidth=5,e.beginPath(),e.ellipse(n+r*54,i-152,30,36,r*.3,0,7),e.fill(),e.stroke(),e.lineWidth=2;for(let s=-2;s<=2;s++)e.beginPath(),e.moveTo(n+r*54+s*10,i-186),e.lineTo(n+r*54+s*10,i-118),e.stroke();break;case"book":e.fillStyle="#8C2F2F",e.lineWidth=5,e.beginPath(),e.roundRect(n-34,i-70,68,84,6),e.fill(),e.stroke(),e.fillStyle="#F2D488",e.textAlign="center",e.font=`900 13px ${Ot}`,e.fillText("EVOLUTION",n,i-36),e.font=`700 10px ${Ot}`,e.fillText("Darwin &",n,i-18),e.fillText("Wallace",n,i-6);break;case"cue":e.lineWidth=7,e.strokeStyle="#B58A4E",e.beginPath(),e.moveTo(n-r*30,i+60),e.lineTo(n+r*50,i-150),e.stroke(),e.strokeStyle="#3a2a1c",e.lineWidth=9,e.beginPath(),e.moveTo(n-r*30,i+60),e.lineTo(n-r*14,i+18),e.stroke();break;case"stick":e.lineWidth=8,e.strokeStyle="#7a5532",e.beginPath(),e.moveTo(n-r*6,i+40),e.lineTo(n+r*14,i-130),e.stroke();break;case"cheques":for(let[s,o,a]of[[-10,-6,-.2],[8,-16,.15]])e.save(),e.translate(n+s,i+o),e.rotate(a),e.fillStyle="#F6EFD8",e.lineWidth=4,e.beginPath(),e.rect(-40,-22,80,44),e.fill(),e.stroke(),e.fillStyle="#2E5A3A",e.textAlign="center",e.font=`900 22px ${Ot}`,e.fillText("\xC2\xA3500",0,8),e.restore();break;case"letter":e.save(),e.translate(n,i-10),e.rotate(-.2*r),e.fillStyle="#F4EAD2",e.lineWidth=4,e.beginPath(),e.rect(-36,-24,72,48),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-36,-24),e.lineTo(0,4),e.lineTo(36,-24),e.stroke(),e.restore();break;case"umbrella":e.lineWidth=6,e.beginPath(),e.moveTo(n,i+10),e.lineTo(n+r*10,i-150),e.stroke(),e.fillStyle="#2b2b33",e.beginPath(),e.moveTo(n+r*10-90,i-140),e.quadraticCurveTo(n+r*10,i-240,n+r*10+90,i-140),e.closePath(),e.fill(),e.stroke();break;case"placard":e.lineWidth=6,e.strokeStyle="#7a5532",e.beginPath(),e.moveTo(n,i+30),e.lineTo(n,i-100),e.stroke(),e.strokeStyle=D,e.fillStyle="#F4EAD2",e.lineWidth=5,e.beginPath(),e.rect(n-60,i-170,120,76),e.fill(),e.stroke(),e.fillStyle="#7A2A20",e.textAlign="center",e.font=`900 40px ${Ot}`,e.fillText("FLAT!",n,i-118);break;case"mug":{let s=n+r*4,o=i-22;e.fillStyle="#F7F2E6",e.lineWidth=5,e.beginPath(),e.roundRect(s-22,o-26,44,50,8),e.fill(),e.stroke(),e.beginPath(),e.arc(s+r*26,o,12,-1.2,1.2),e.stroke(),e.fillStyle="#6B3E22",e.beginPath(),e.ellipse(s,o-24,19,5,0,0,7),e.fill(),e.strokeStyle="rgba(255,255,255,0.7)",e.lineWidth=3;for(let a of[-8,8])e.beginPath(),e.moveTo(s+a,o-36),e.quadraticCurveTo(s+a+8,o-50,s+a,o-62),e.stroke();e.fillStyle="#E2533A",e.fillRect(s-22,o-4,44,10);break}case"rope":{let s=n+r*6,o=i-6;e.strokeStyle="#8A6234",e.lineWidth=9;for(let a=0;a<4;a++)e.beginPath(),e.ellipse(s,o+a*3,34-a*2,40-a*2,0,0,7),e.stroke();e.strokeStyle="#C79A5A",e.lineWidth=3;for(let a=0;a<4;a++)e.beginPath(),e.ellipse(s,o+a*3,34-a*2,40-a*2,0,.4,2.4),e.stroke();break}case"bucket":{let s=n+r*2,o=i+10;e.lineWidth=4,e.beginPath(),e.arc(s,o+4,20,Math.PI*1.05,Math.PI*1.95),e.stroke(),e.fillStyle="#8d9096",e.lineWidth=5,e.beginPath(),e.moveTo(s-24,o+6),e.lineTo(s+24,o+6),e.lineTo(s+18,o+52),e.lineTo(s-18,o+52),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#b9b4a6",e.beginPath(),e.ellipse(s,o+8,22,5,0,0,7),e.fill();break}case"pencil":e.lineWidth=9,e.strokeStyle="#E8B33A",e.beginPath(),e.moveTo(n-r*4,i+22),e.lineTo(n+r*10,i-34),e.stroke(),e.lineWidth=4,e.strokeStyle=D,e.beginPath(),e.moveTo(n+r*10,i-34),e.lineTo(n+r*13,i-46),e.stroke();break;case"telescope":e.save(),e.translate(n,i-6),e.rotate(r*-.9),e.fillStyle="#D9A93A",e.lineWidth=5,e.beginPath(),e.roundRect(-10,-62,20,92,5),e.fill(),e.stroke(),e.fillStyle="#B8862A",e.beginPath(),e.roundRect(-13,-70,26,18,4),e.fill(),e.stroke(),e.fillStyle="#6a4a1e",e.fillRect(-10,-14,20,8),e.restore();break;case"cup":e.fillStyle="#FBF7EE",e.lineWidth=5,e.beginPath(),e.moveTo(n-20,i-34),e.lineTo(n+20,i-34),e.lineTo(n+12,i-8),e.lineTo(n-12,i-8),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#d7c79a",e.beginPath(),e.ellipse(n,i-34,18,4,0,0,7),e.fill();break;case"cards":for(let s=-2;s<=2;s++)e.save(),e.translate(n,i),e.rotate(s*.22),e.fillStyle="#FBF7EE",e.lineWidth=3.5,e.beginPath(),e.roundRect(-13,-52,26,38,4),e.fill(),e.stroke(),e.fillStyle=s%2?"#B23A2E":D,e.beginPath(),e.arc(0,-36,5,0,7),e.fill(),e.restore();break;case"ukulele":e.save(),e.translate(n,i),e.rotate(r*-.7),e.fillStyle="#C98A44",e.lineWidth=5,e.beginPath(),e.ellipse(0,10,22,26,0,0,7),e.fill(),e.stroke(),e.beginPath(),e.ellipse(0,-22,17,18,0,0,7),e.fill(),e.stroke(),e.fillStyle=D,e.beginPath(),e.arc(0,4,7,0,7),e.fill(),e.fillStyle="#6b4320",e.fillRect(-4,-96,8,66),e.strokeRect(-4,-96,8,66),e.restore();break;case"gavel":e.save(),e.translate(n,i),e.rotate(r*-.5),e.lineWidth=8,e.strokeStyle="#6b4320",e.beginPath(),e.moveTo(0,14),e.lineTo(0,-54),e.stroke(),e.fillStyle="#7a4a24",e.strokeStyle=D,e.lineWidth=5,e.beginPath(),e.roundRect(-26,-76,52,24,7),e.fill(),e.stroke(),e.restore();break;case"newspaper":{let s=n-r*54,o=i-30;e.save(),e.translate(s,o),e.rotate(-.04*r),e.fillStyle="#F1EBDC",e.lineWidth=5,e.beginPath(),e.rect(-74,-62,148,112),e.fill(),e.stroke(),e.fillStyle=D,e.textAlign="center",e.textBaseline="alphabetic",e.font=Hi?"800 11px 'Open Sans'":`700 11px ${Ot}`,e.fillText(Oh||(Hi?"OMAHA MORNING NEWS":"THE WASHINGTON DAILY"),0,-48),e.fillRect(-66,-44,132,2.5);{let a=(Hi||"NOT OUR/WAR").split("/"),c=Hi?"Open Sans":Ot,l=Hi?800:900;Dr(e,a[0],0,-14,132,30,l,c),a[1]&&Dr(e,a[1],0,16,132,30,l,c)}e.fillStyle="#9a9384";for(let a=0;a<4;a++)e.fillRect(-66,26+a*6,60,3),e.fillRect(6,26+a*6,60,3);e.restore();break}case"fork":{e.lineWidth=7,e.beginPath(),e.moveTo(n,i+14),e.lineTo(n+r*6,i-66),e.stroke(),e.lineWidth=4;for(let s of[-8,0,8])e.beginPath(),e.moveTo(n+r*6+s,i-66),e.lineTo(n+r*6+s,i-88),e.stroke();e.fillStyle="#7d8590",e.lineWidth=4,e.beginPath(),e.moveTo(n+r*6-46,i-92),e.lineTo(n+r*6+46,i-92),e.lineTo(n+r*6+36,i-80),e.lineTo(n+r*6-40,i-80),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#5c636c",e.fillRect(n+r*6+14,i-104,10,12),e.strokeRect(n+r*6+14,i-104,10,12);break}case"pointer":e.lineWidth=6,e.strokeStyle="#6b4320",e.beginPath(),e.moveTo(n-r*8,i+10),e.lineTo(n+r*92,i-40),e.stroke(),e.fillStyle="#D9A93A",e.beginPath(),e.arc(n+r*92,i-40,6,0,7),e.fill();break;case"pipe":{let s=n+r*4,o=i-4;e.lineWidth=6,e.beginPath(),e.moveTo(s-r*6,o-4),e.quadraticCurveTo(s-r*30,o+2,s-r*52,o-14),e.stroke(),e.fillStyle="#7A4526",e.lineWidth=4.5,e.beginPath(),e.moveTo(s-10,o-30),e.lineTo(s+10,o-30),e.quadraticCurveTo(s+11,o,s,o),e.quadraticCurveTo(s-11,o,s-10,o-30),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#2a1a10",e.beginPath(),e.ellipse(s,o-30,9,3.5,0,0,7),e.fill(),e.strokeStyle="rgba(255,255,255,0.8)",e.lineWidth=4,e.beginPath(),e.moveTo(s,o-38),e.bezierCurveTo(s+14,o-52,s-12,o-66,s+4,o-84),e.stroke();break}case"chalk":e.save(),e.translate(n+r*6,i-14),e.rotate(r*.6),e.fillStyle="#F6F3EA",e.lineWidth=4,e.beginPath(),e.roundRect(-5,-22,10,32,3),e.fill(),e.stroke(),e.restore();break;case"finger":e.fillStyle=D,e.beginPath(),e.roundRect(n-5+r*2,i-34,10,30,5),e.fill();break;case"tray":case"trayEmpty":{let s=n-r*40,o=i-6;if(e.fillStyle="#B07A43",e.lineWidth=5,e.beginPath(),e.roundRect(s-66,o-6,132,14,5),e.fill(),e.stroke(),t==="tray")for(let a of[-40,0,40]){e.fillStyle="#D89A4E",e.beginPath(),e.ellipse(s+a,o-20,21,15,0,0,7),e.fill(),e.stroke(),e.strokeStyle="#F4D9A4",e.lineWidth=3;for(let c of[-8,0,8])e.beginPath(),e.moveTo(s+a+c-4,o-30),e.lineTo(s+a+c+4,o-22),e.stroke();e.strokeStyle=D,e.lineWidth=5}break}case"coin":{let s=n+r*2,o=i-16;e.fillStyle="#D9B04E",e.lineWidth=4.5,e.beginPath(),e.arc(s,o,15,0,7),e.fill(),e.stroke(),e.strokeStyle="#A07A26",e.lineWidth=2.5,e.beginPath(),e.arc(s,o,10.5,0,7),e.stroke(),e.fillStyle="#7A5A1A",e.font="900 11px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("25",s,o+1),e.strokeStyle=D,e.lineWidth=5;break}case"bottle":{let s=n+r*4,o=i-30;e.fillStyle="#A0521C",e.lineWidth=4.5,e.beginPath(),e.roundRect(s-15,o-22,30,44,7),e.fill(),e.stroke(),e.beginPath(),e.roundRect(s-6,o-36,12,16,3),e.fill(),e.stroke(),e.fillStyle="#C49A6C",e.beginPath(),e.roundRect(s-6,o-44,12,9,2),e.fill(),e.stroke(),e.fillStyle="#F1E6C8",e.fillRect(s-12,o-8,24,16),e.fillStyle="#7A1F1F",e.font="900 9px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("TONIC",s,o),e.fillStyle="rgba(255,255,255,0.45)",e.fillRect(s-11,o-18,4,30);break}case"loaf":{let s=n+r*6,o=i-18;e.fillStyle="#D89A4E",e.lineWidth=5,e.beginPath(),e.ellipse(s,o,30,21,0,0,7),e.fill(),e.stroke(),e.strokeStyle="#F4D9A4",e.lineWidth=3.5;for(let a of[-11,0,11])e.beginPath(),e.moveTo(s+a-5,o-12),e.lineTo(s+a+5,o-2),e.stroke();e.strokeStyle=D,e.lineWidth=5;break}case"cabbage":{let s=n+r*4,o=i-22;e.fillStyle="#8DBA5A",e.lineWidth=5,e.beginPath(),e.arc(s,o,22,0,7),e.fill(),e.stroke(),e.strokeStyle="#5E8A3A",e.lineWidth=3,e.beginPath(),e.arc(s-6,o+2,14,-1.2,1.2),e.stroke(),e.beginPath(),e.arc(s+8,o,12,1.9,4.4),e.stroke(),e.strokeStyle=D,e.lineWidth=5;break}case"paddle":{e.lineWidth=7,e.strokeStyle="#6b4320",e.beginPath(),e.moveTo(n,i+8),e.lineTo(n+r*4,i-46),e.stroke(),e.strokeStyle=D,e.fillStyle="#FBF7EE",e.lineWidth=6,e.beginPath(),e.arc(n+r*6,i-92,50,0,7),e.fill(),e.stroke(),e.strokeStyle=zh,e.lineWidth=6,e.beginPath(),e.arc(n+r*6,i-92,41,0,7),e.stroke(),e.fillStyle=Wh,e.textAlign="center",e.textBaseline="middle",Dr(e,gh,n+r*6,i-90,70,40,900,Ot);break}case"cash":{for(let s=-2;s<=2;s++)e.save(),e.translate(n,i-8),e.rotate(s*.16-.1*r),e.fillStyle=s%2?"#8FBF83":"#A8D19A",e.lineWidth=3.5,e.beginPath(),e.rect(-15,-64,30,64),e.fill(),e.stroke(),e.strokeStyle="#4f7a46",e.lineWidth=2.5,e.strokeRect(-10,-58,20,52),e.strokeStyle=D,e.restore();break}case"bill":{e.save(),e.translate(n-r*30,i-16),e.rotate(-.08*r),e.fillStyle="#A8D19A",e.lineWidth=4,e.beginPath(),e.rect(-46,-20,92,40),e.fill(),e.stroke(),e.strokeStyle="#4f7a46",e.lineWidth=2.5,e.strokeRect(-40,-15,80,30),e.fillStyle="#F2EBD2",e.beginPath(),e.ellipse(0,0,13,12,0,0,7),e.fill(),e.strokeStyle="#4f7a46",e.stroke(),e.fillStyle="#2f5a2a",e.textAlign="center",e.textBaseline="middle",e.font=`900 17px ${Ot}`,e.fillText("1",-30,-6),e.fillText("1",30,7),e.restore();break}case"flask":{let s=n+r*4,o=i-40;e.fillStyle="rgba(240,200,80,0.85)",e.lineWidth=4,e.beginPath(),e.arc(s,o,20,0,7),e.fill(),e.stroke(),e.fillStyle="rgba(230,240,245,0.6)",e.beginPath(),e.roundRect(s-6,o-44,12,28,3),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.8)",e.beginPath(),e.ellipse(s-7,o-7,4,7,.4,0,7),e.fill();break}case"egg":e.fillStyle="#FBF4E4",e.lineWidth=4,e.beginPath(),e.ellipse(n+r*2,i-22,14,19,0,0,7),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.9)",e.beginPath(),e.ellipse(n+r*2-5,i-30,3,6,.3,0,7),e.fill();break;case"posy":{e.strokeStyle="#4f7a36",e.lineWidth=4;for(let o of[-8,0,8])e.beginPath(),e.moveTo(n,i+6),e.lineTo(n+o-r*26,i-22),e.stroke();let s=[[-16,-30,"#E2557A"],[0,-40,"#F2C94C"],[16,-30,"#B85CD6"],[-8,-48,"#F28C3A"],[9,-50,"#E2557A"],[0,-26,"#FBF6EA"]];e.strokeStyle=D,e.lineWidth=3;for(let[o,a,c]of s)e.fillStyle=c,e.beginPath(),e.arc(n+o-r*26,i+a,11,0,7),e.fill(),e.stroke(),e.fillStyle="#F7E27A",e.beginPath(),e.arc(n+o-r*26,i+a,3.5,0,7),e.fill();break}case"juniper":{e.save(),e.translate(n,i-10),e.rotate(r*.3),e.fillStyle="#3f5a34",e.lineWidth=4;for(let s of[-10,0,10])e.beginPath(),e.ellipse(s*.6,-30+Math.abs(s),9,26,s*.04,0,7),e.fill(),e.stroke();e.fillStyle="#E8692E",e.beginPath(),e.arc(0,-56,8,0,7),e.fill(),e.restore();break}case"towel":e.fillStyle="#F4EFE2",e.lineWidth=4,e.beginPath(),e.roundRect(n-18,i-12,36,70,8),e.fill(),e.stroke(),e.fillStyle="#5E8FB0",e.fillRect(n-16,i+34,32,6),e.fillRect(n-16,i+44,32,4);break;case"candle":e.fillStyle="#B88A4A",e.lineWidth=4,e.beginPath(),e.ellipse(n,i-4,22,7,0,0,7),e.fill(),e.stroke(),e.fillStyle="#F3E6C4",e.beginPath(),e.roundRect(n-7,i-40,14,36,3),e.fill(),e.stroke(),e.fillStyle="#FFC24A",e.beginPath(),e.ellipse(n,i-52,6,11,0,0,7),e.fill();break;case"coinCup":{let s=n+r*6,o=i-20;e.fillStyle="#F6F1E4",e.lineWidth=5,e.beginPath(),e.moveTo(s-22,o-30),e.lineTo(s+22,o-30),e.lineTo(s+15,o+20),e.lineTo(s-15,o+20),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#C8392F",e.fillRect(s-19,o-14,38,8);for(let[a,c,l]of[[-12,-34,"#E8C25A"],[0,-38,"#D9D9D2"],[12,-33,"#E8C25A"],[-4,-30,"#C9894A"],[7,-41,"#D9D9D2"]])e.fillStyle=l,e.lineWidth=3,e.beginPath(),e.ellipse(s+a,o+c,9,5,0,0,7),e.fill(),e.stroke();break}case"coke":{let s=n+r*4,o=i-22;e.fillStyle="#C8262C",e.lineWidth=5,e.beginPath(),e.roundRect(s-15,o-26,30,52,6),e.fill(),e.stroke(),e.fillStyle="#D8D8D8",e.beginPath(),e.ellipse(s,o-26,13,4,0,0,7),e.fill(),e.stroke(),e.strokeStyle="#FBF6EA",e.lineWidth=3.5,e.beginPath(),e.moveTo(s-12,o+4),e.quadraticCurveTo(s,o-8,s+12,o+2),e.stroke(),e.fillStyle="rgba(255,255,255,0.45)",e.fillRect(s-10,o-20,4,34);break}case"phone":{let s=n+r*4,o=i-30;e.fillStyle="#1d1f26",e.lineWidth=4,e.beginPath(),e.roundRect(s-14,o-26,28,50,6),e.fill(),e.stroke(),e.fillStyle="#7fd0a0",e.fillRect(s-10,o-21,20,38),e.strokeStyle="#1d6a3a",e.lineWidth=3,e.beginPath(),e.moveTo(s-8,o+12),e.lineTo(s-2,o+2),e.lineTo(s+2,o+6),e.lineTo(s+8,o-16),e.stroke();break}case"sign":{e.save(),e.translate(n+r*40,i-66),e.rotate(-.06*r),e.fillStyle="#FBF7EC",e.lineWidth=5,e.beginPath(),e.rect(-78,-50,156,96),e.fill(),e.stroke(),e.fillStyle="#1E7A44",e.textAlign="center",e.textBaseline="middle";let s=sl.split("/");if(s.forEach((o,a)=>Dr(e,o,0,-2+(a-(s.length-1)/2)*36,138,34,900,Ot)),Do>0){let o=Math.min(1,Do);e.globalAlpha=o,e.save(),e.rotate(-.28),e.scale(1.5-.5*o,1.5-.5*o),e.strokeStyle="#D0262B",e.lineWidth=7,e.beginPath(),e.roundRect(-62,-30,124,60,10),e.stroke(),e.fillStyle="#D0262B",e.font=`900 54px ${Ot}`,e.fillText("NO",0,3),e.restore(),e.globalAlpha=1}e.restore();break}case"planner":{e.save(),e.translate(n-r*44,i-40),e.rotate(-.08*r),e.fillStyle="#2C4A7A",e.lineWidth=5,e.beginPath(),e.rect(-70,-56,140,104),e.fill(),e.stroke(),e.fillStyle="#FBF7EC",e.beginPath(),e.rect(-64,-50,128,92),e.fill(),e.stroke(),e.strokeStyle="#B33A2E",e.lineWidth=2.5;for(let s=0;s<9;s++){e.beginPath(),e.moveTo(-58,-40+s*10);for(let o=0;o<10;o++)e.lineTo(-58+o*12,-40+s*10+(o%2?3:-3));e.stroke()}e.fillStyle="#F2D45C",e.strokeStyle=D,e.lineWidth=3;for(let[s,o,a]of[[-58,-62,-.4],[40,-64,.5],[70,10,.9]])e.save(),e.translate(s,o),e.rotate(a),e.fillRect(-14,-12,28,24),e.strokeRect(-14,-12,28,24),e.restore();e.restore();break}case"scroll":{e.save(),e.translate(n+r*44,i-70),e.rotate(-.05*r),e.fillStyle="#F1E2BE",e.lineWidth=5,e.beginPath(),e.rect(-74,-58,148,112),e.fill(),e.stroke(),e.fillStyle="rgba(150,100,40,0.18)";for(let o=0;o<9;o++)e.beginPath(),e.arc(-60+o*37%120,-40+o*53%90,6+o%3*3,0,7),e.fill();for(let o of[-58,54])e.fillStyle="#E2CC98",e.beginPath(),e.roundRect(-82,o-9,164,18,9),e.fill(),e.stroke();e.fillStyle="#3A1E10",e.textAlign="center",e.textBaseline="middle";let s=sl.split("/");s.forEach((o,a)=>Dr(e,o,0,-2+(a-(s.length-1)/2)*27,132,a===0?27:22,800,Ot)),Do>0&&(e.fillStyle="#B3261E",e.beginPath(),e.arc(50,34,13,0,7),e.fill()),e.restore();break}case"rifle":{let s=r*-.1,o=Math.cos(s),a=Math.sin(s),c=(y,S)=>[n+y*a+S*o,i-y*o+S*a],l=y=>{e.beginPath(),y.forEach(([S,d],p)=>{let[v,_]=c(S,d);p?e.lineTo(v,_):e.moveTo(v,_)}),e.closePath()};e.lineWidth=4.5,e.fillStyle="#6E4424",l([[-118,-9],[-60,-7],[-52,-12],[120,-6],[120,6],[-52,8],[-70,14],[-118,16]]),e.fill(),e.stroke(),e.fillStyle="#2A2C30",l([[120,-4],[150,-3],[150,3],[120,4]]),e.fill(),e.stroke(),e.fillStyle="#34363A",l([[-30,8],[-6,8],[-8,30],[-26,30]]),e.fill(),e.stroke(),e.lineWidth=3;let[h,u]=c(-40,-10),[f,m]=c(-40,-26);e.beginPath(),e.moveTo(h,u),e.lineTo(f,m),e.stroke(),e.fillStyle="#2A2C30",e.beginPath(),e.arc(f,m,5,0,7),e.fill(),e.stroke(),e.strokeStyle="rgba(30,20,10,0.55)",e.lineWidth=2;for(let y of[-100,-84,40,80]){let[S,d]=c(y,-6),[p,v]=c(y,6);e.beginPath(),e.moveTo(S,d),e.lineTo(p,v),e.stroke()}e.strokeStyle="#B49A6A",e.lineWidth=3.5;{let[y,S]=c(-96,16),[d,p]=c(70,8);e.beginPath(),e.moveTo(y,S),e.quadraticCurveTo((y+d)/2+10,(S+p)/2+30,d,p),e.stroke()}break}case"spade":{i-=72,e.lineWidth=7,e.strokeStyle="#9A6A3A",e.beginPath(),e.moveTo(n-r*14,i-96),e.lineTo(n+r*20,i+104),e.stroke(),e.strokeStyle=D,e.lineWidth=4,e.fillStyle="#9A6A3A",e.beginPath(),e.ellipse(n-r*16,i-104,14,9,r*.2,0,7),e.fill(),e.stroke(),e.fillStyle="#2A2622",e.beginPath(),e.ellipse(n-r*16,i-104,7,3.5,r*.2,0,7),e.fill(),e.fillStyle="#7A7A78",e.beginPath(),e.moveTo(n+r*6,i+98),e.lineTo(n+r*36,i+92),e.lineTo(n+r*44,i+142),e.quadraticCurveTo(n+r*30,i+160,n+r*18,i+148),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#C8B898",e.beginPath(),e.ellipse(n+r*30,i+138,12,8,.3,0,7),e.fill();break}case"hoe":e.lineWidth=7,e.strokeStyle="#8A5A2E",e.beginPath(),e.moveTo(n-r*18,i-110),e.lineTo(n+r*22,i+120),e.stroke(),e.strokeStyle=D,e.fillStyle="#6E6A66",e.lineWidth=4,e.beginPath(),e.moveTo(n+r*22,i+116),e.lineTo(n+r*56,i+124),e.lineTo(n+r*52,i+138),e.lineTo(n+r*20,i+128),e.closePath(),e.fill(),e.stroke();break;case"wheat":{e.lineWidth=3;for(let s=-4;s<=4;s++)e.strokeStyle="#C99A3A",e.beginPath(),e.moveTo(n+s*2,i+30),e.lineTo(n+s*7,i-46),e.stroke();e.strokeStyle=D;for(let s=-4;s<=4;s++)e.fillStyle=s%2?"#E8B84A":"#F2C95A",e.beginPath(),e.ellipse(n+s*7.5,i-56-Math.abs(s)*2,5,13,s*.12,0,7),e.fill(),e.lineWidth=2.5,e.stroke();e.fillStyle="#8A5A2E",e.fillRect(n-12,i-6,24,7);break}case"charcoal":e.save(),e.translate(n+r*6,i-14),e.rotate(r*.6),e.fillStyle="#2A2626",e.lineWidth=3,e.beginPath(),e.roundRect(-6,-26,12,36,4),e.fill(),e.stroke(),e.restore();break;case"books":{let s=["#8C2F2F","#2C4A7A","#3E6A3E","#B8862E","#5A3A6A","#8C5A2F"];for(let o=0;o<6;o++){let a=74-o%3*6,c=n-r*30+o*7%11-5-a/2,l=i-4-o*19;e.fillStyle=s[o],e.lineWidth=4,e.beginPath(),e.roundRect(c,l-17,a,17,3),e.fill(),e.stroke(),e.fillStyle="#F1E2BE",e.fillRect(c+6,l-12,6,7)}break}case"toise":{e.save(),e.translate(n+r*4,i),e.rotate(r*.04),e.fillStyle="#C8964E",e.lineWidth=4,e.beginPath(),e.rect(-8,-250,16,300),e.fill(),e.stroke(),e.fillStyle="#D8B04A",e.fillRect(-8,-250,16,12),e.fillRect(-8,38,16,12),e.strokeRect(-8,-250,16,12),e.strokeRect(-8,38,16,12),e.strokeStyle=D,e.lineWidth=2;for(let s=0;s<24;s++){let o=-232+s*11.5;e.beginPath(),e.moveTo(-8,o),e.lineTo(s%6?-2:4,o),e.stroke()}e.restore();break}case"quill":e.save(),e.translate(n,i-8),e.rotate(r*.5),e.fillStyle="#FBF7EE",e.lineWidth=3.5,e.beginPath(),e.moveTo(0,18),e.quadraticCurveTo(-16,-30,4,-78),e.quadraticCurveTo(14,-30,0,18),e.fill(),e.stroke(),e.beginPath(),e.moveTo(0,18),e.lineTo(3,-70),e.stroke(),e.restore();break;case"snowball":e.fillStyle="#FFFFFF",e.lineWidth=4,e.beginPath(),e.arc(n+r*4,i-14,16,0,7),e.fill(),e.stroke(),e.fillStyle="rgba(150,180,220,0.5)",e.beginPath(),e.arc(n+r*8,i-9,8,0,7),e.fill();break;case"straw":e.save(),e.translate(n,i-6),e.rotate(r*-1.1),e.strokeStyle=D,e.lineWidth=8,e.beginPath(),e.moveTo(0,0),e.lineTo(0,-92),e.stroke(),e.strokeStyle="#F0C94A",e.lineWidth=4.5,e.beginPath(),e.moveTo(0,0),e.lineTo(0,-92),e.stroke(),e.strokeStyle=D,e.lineWidth=2.5;for(let s of[-30,-62])e.beginPath(),e.moveTo(-4,s),e.lineTo(4,s),e.stroke();e.fillStyle="#E8B84A",e.beginPath(),e.ellipse(0,-100,5,12,0,0,7),e.fill(),e.lineWidth=2.5,e.stroke(),e.restore();break;case"cushion":case"cushionCrown":{let s=n+r*30,o=i-8;e.fillStyle="#A3202C",e.lineWidth=5,e.beginPath(),e.ellipse(s,o,58,15,0,0,7),e.fill(),e.stroke(),e.fillStyle="#E0B040";for(let a of[-1,1])e.beginPath(),e.arc(s+a*58,o+4,6,0,7),e.fill(),e.stroke(),e.fillRect(s+a*58-3,o+8,6,14);t==="cushionCrown"&&ol(e,s,o-8,.62);break}case"crownHeld":ol(e,n,i-24,.7);break;case"flag":{e.strokeStyle="#6A4A2A",e.lineWidth=6,e.beginPath(),e.moveTo(n,i+20),e.lineTo(n,i-120),e.stroke();let s=n+r*2,o=r*66;for(let[a,c]of[[0,"#2B4C9B"],[1,"#FBF7EE"],[2,"#C8282E"]])e.fillStyle=c,e.fillRect(s+o/3*a,i-120,o/3,44);e.strokeStyle=D,e.lineWidth=4,e.strokeRect(s,i-120,o,44),e.fillStyle="#E0B040",e.beginPath(),e.arc(n,i-124,6,0,7),e.fill(),e.stroke();break}case"hanky":e.save(),e.translate(n,i-10),e.rotate(r*.3),e.fillStyle="#FBF7EE",e.lineWidth=4,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(r*30,-40,r*10,-62),e.quadraticCurveTo(r*40,-50,r*46,-20),e.quadraticCurveTo(r*20,-14,0,0),e.fill(),e.stroke(),e.restore();break;case"sack":{e.save(),e.translate(n-r*4,i-30),e.rotate(-r*.5),e.fillStyle="#C9B48A",e.strokeStyle=D,e.lineWidth=5,e.beginPath(),e.moveTo(-34,10),e.quadraticCurveTo(-44,-40,-20,-62),e.quadraticCurveTo(10,-78,34,-60),e.quadraticCurveTo(50,-30,36,10),e.quadraticCurveTo(0,22,-34,10),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="rgba(90,70,40,0.45)",e.lineWidth=1.6;for(let s=-40;s<40;s+=7)e.beginPath(),e.moveTo(s,-70),e.lineTo(s+6,14),e.stroke();for(let s=-66;s<12;s+=7)e.beginPath(),e.moveTo(-40,s),e.lineTo(44,s+3),e.stroke();e.fillStyle="#E8E2D0",e.beginPath(),e.ellipse(-8,-40,9,5,.3,0,7),e.fill(),e.strokeStyle=D,e.lineWidth=4,e.fillStyle="#B8A276",e.beginPath(),e.moveTo(-10,10),e.lineTo(-6,26),e.lineTo(8,26),e.lineTo(10,10),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="#6A5634",e.lineWidth=3,e.beginPath(),e.moveTo(-9,16),e.lineTo(9,18),e.stroke(),e.restore();break}case"grenade":{e.save(),e.translate(n,i),e.rotate(r*.35),e.strokeStyle=D,e.lineWidth=4,e.fillStyle="#B08452",e.beginPath(),e.roundRect(-5,-6,10,60,3),e.fill(),e.stroke(),e.fillStyle="#8A8C80",e.beginPath(),e.roundRect(-8,50,16,8,2),e.fill(),e.stroke(),e.fillStyle="#5E6456",e.beginPath(),e.roundRect(-17,-44,34,40,5),e.fill(),e.stroke(),e.strokeStyle="#3E4238",e.lineWidth=2,e.beginPath(),e.moveTo(-17,-36),e.lineTo(17,-36),e.moveTo(-17,-12),e.lineTo(17,-12),e.stroke(),e.strokeStyle=D,e.lineWidth=3,e.fillStyle="#9A9C90",e.beginPath(),e.roundRect(13,-40,6,22,2),e.fill(),e.stroke(),e.restore();break}case"letterpad":{e.save(),e.translate(n-r*34,i-40),e.rotate(.04*r),e.fillStyle="#7A5A38",e.strokeStyle=D,e.lineWidth=4,e.beginPath(),e.rect(-52,-66,104,128),e.fill(),e.stroke(),e.fillStyle="#F3EBD6",e.lineWidth=3,e.beginPath(),e.rect(-46,-60,92,116),e.fill(),e.stroke(),e.strokeStyle="rgba(80,110,160,0.35)",e.lineWidth=1;for(let s=-40;s<52;s+=11)e.beginPath(),e.moveTo(-42,s),e.lineTo(42,s),e.stroke();e.fillStyle="#3A3446",e.textAlign="left",e.textBaseline="alphabetic",e.font="700 12px 'Open Sans'",e.fillText("Dear Mum,",-40,-44),e.font="700 10px 'Open Sans'";for(let[s,o]of["The LUMP got","me AGAIN.","Tripped. Banged","my head. I hate","the Lump.","   - Alfie x"].entries())e.fillText(o,-40,-28+s*12);e.restore();break}case"paper":e.save(),e.translate(n,i-20),e.rotate(.12*r),e.fillStyle="#EFE7D2",e.lineWidth=4,e.beginPath(),e.rect(-38,-50,76,96),e.fill(),e.stroke(),e.fillStyle=D,e.textAlign="center",e.font=`900 15px ${Ot}`,e.fillText("THE FIELD",0,-30),e.fillStyle="#9a9384";for(let s=0;s<5;s++)e.fillRect(-30,-18+s*12,60,4);e.restore();break}e.restore()}var nn=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},ll="#FBFAF6",Vh="#D3D9E2",xm="#9AA3B0";function Ih(e,t){let n=Math.cos(t.a),i=Math.sin(t.a),r=-i,s=n,o=t.L,a=t.W,c=t.c,l=(b,M)=>[t.x+n*o*b+r*M,t.y+i*o*b+s*M],[h,u]=l(1,c*.55),[f,m]=l(.33,c*.7+a*.45),[y,S]=l(.68,-c*.25+a*.22),[d,p]=l(.68,-c*.25-a*.14),[v,_]=l(.33,c*.7-a*.38);e.beginPath(),e.moveTo(t.x+r*a*.5,t.y+s*a*.5),e.bezierCurveTo(f,m,y,S,h,u),e.bezierCurveTo(d,p,v,_,t.x-r*a*.5,t.y-s*a*.5),e.closePath()}function Dh(e,t,n){let i=e.hairPh??0,r=e.float??0,s=e.turn??0,o=[],a=[],c=[],l=(h,u,f,m,y,S,d,p)=>{for(let v=0;v<u;v++){let _=u===1?.5:v/(u-1),b=f+_*(m-f)+(nn(v+p+21)-.5)*.12,M=Math.cos(b),T=Math.max(0,Math.sin(b)),w=b-Math.sign(M)*(.28+.2*T)+(nn(v+p)-.5)*.35;if(r>0){let k=-Math.PI/2-w;for(;k>Math.PI;)k-=Math.PI*2;for(;k<-Math.PI;)k+=Math.PI*2;w+=k*.55*r}let P=S*(.8+.45*Math.abs(M)+.25*nn(v+p+7))*(1-.35*T)+r*26,x=t+Math.cos(b)*y-s*16+Math.sin(i+v)*1.5,E=n+Math.sin(b)*y*.95-6-r*14;h.push({x,y:E,a:w+Math.sin(i*1.2+v*.7)*.05,L:P*(.75+.5*nn(v+p+11)),W:d*(.85+.35*nn(v+p+3)),c:(nn(v+p+5)-.5)*60-Math.sign(M)*10})}};return l(o,15,Math.PI-.55,Math.PI*2+.55,58,96,72,0),l(a,10,Math.PI-.4,Math.PI*2+.4,66,76,60,40),e.back&&l(c,9,Math.PI-.2,Math.PI*2+.2,26,64,60,80),{back:o,front:a,over:c}}function Fh(e,t,n,i){let r=t.flat();e.lineJoin="round",e.strokeStyle=D,e.lineWidth=15;for(let s of r)Ih(e,s),e.stroke();t.forEach((s,o)=>{for(let a of s){if(Ih(e,a),e.fillStyle=n.tint??(o===0?Vh:ll),e.fill(),n.tint)continue;o>0&&(e.strokeStyle="rgba(120,130,145,0.55)",e.lineWidth=2.5,e.stroke());let c=Math.cos(a.a),l=Math.sin(a.a),h=-l,u=c;e.strokeStyle=o===0?"rgba(130,140,155,0.6)":"rgba(150,160,175,0.6)",e.lineWidth=2.4;for(let f of[.02]){let m=a.x+h*a.W*f+c*a.L*.15,y=a.y+u*a.W*f+l*a.L*.15;e.beginPath(),e.moveTo(m,y),e.quadraticCurveTo(a.x+c*a.L*.55+h*(a.c*.5+a.W*f*.6),a.y+l*a.L*.55+u*(a.c*.5+a.W*f*.6),a.x+c*a.L*.82+h*a.c*.8,a.y+l*a.L*.82+u*a.c*.8),e.stroke()}}}),e.strokeStyle=D,e.lineCap="round",t[0].forEach((s,o)=>{if(o%2)return;let a=Math.cos(s.a),c=Math.sin(s.a),l=-c,h=a,u=s.x+a*s.L+l*s.c,f=s.y+c*s.L+h*s.c,m=16+16*nn(o+90),y=(nn(o+91)-.5)*24+Math.sin(i+o)*4;e.lineWidth=3.5,e.beginPath(),e.moveTo(u-a*4,f-c*4),e.quadraticCurveTo(u+a*m*.5+l*y,f+c*m*.5+h*y,u+a*m,f+c*m),e.stroke()})}function Mm(e,t,n,i){let r=t.float??0,s=t.turn??0,o=t.hairPh??0;e.strokeStyle=D,e.lineWidth=4;for(let[a,c]of[[-.18,44],[.2,36]]){let l=n+a*60-s*12,h=i-76-r*6,u=Math.sign(a);e.beginPath(),e.moveTo(l,h),e.bezierCurveTo(l+u*22,h-c*.4,l-u*6,h-c*.8,l+u*8+Math.sin(o)*3,h-c-r*16),e.stroke()}}var Hh={round:{rx:1,ry:1,n:2,top:0,bot:1,jaw:0},bean:{rx:1.12,ry:.9,n:2.35,top:.05,bot:.9,jaw:.07},squircle:{rx:1,ry:.94,n:2.8,top:0,bot:.97,jaw:.03},egg:{rx:.96,ry:1,n:2.1,top:.07,bot:.92,jaw:.1},kim:{rx:1.12,ry:.96,n:2.5,top:-.1,bot:1.06,jaw:-.07}};function tn(e,t,n,i,r,s=1){let o=Hh[t.headShape??"round"],a=t.headTilt??0;e.beginPath();for(let c=0;c<=96;c++){let l=c/96*Math.PI*2,h=Math.cos(l),u=Math.sin(l),f=o.rx*r*Math.sign(h)*Math.pow(Math.abs(h),2/o.n),m=o.ry*r*Math.sign(u)*Math.pow(Math.abs(u),2/o.n);u<0?f*=1+o.top*-u:(m*=o.bot,f*=1-o.jaw*u),f*=s,m*=s;let y=f*Math.cos(a)-m*Math.sin(a),S=f*Math.sin(a)+m*Math.cos(a);c===0?e.moveTo(n+y,i+S):e.lineTo(n+y,i+S)}e.closePath()}function Io(e,t){e.beginPath(),t.bodyShape==="bell"?(e.moveTo(98,188),e.quadraticCurveTo(128,180,158,188),e.quadraticCurveTo(170,250,184,312),e.quadraticCurveTo(128,324,72,312),e.quadraticCurveTo(86,250,98,188)):t.bodyShape==="barrel"?(e.moveTo(92,190),e.quadraticCurveTo(128,180,164,190),e.quadraticCurveTo(178,250,168,304),e.quadraticCurveTo(128,320,88,304),e.quadraticCurveTo(78,250,92,190)):t.bodyShape==="stout"?(e.moveTo(84,192),e.quadraticCurveTo(128,178,172,192),e.quadraticCurveTo(196,254,180,308),e.quadraticCurveTo(128,326,76,308),e.quadraticCurveTo(60,254,84,192)):e.ellipse(128,250,46,62,0,0,Math.PI*2),e.closePath()}var Lh=(e,t,n)=>{e.save(),e.translate(1.2,2.8),t(),e.lineWidth=n*.85,e.stroke(),e.restore(),t(),e.lineWidth=n,e.stroke()};function Gh(e,t){D=Dt==="locked"?Sm:kh;try{Em(e,t)}finally{D=kh}}var rl={x:.71,y:.71},al={};function Em(e,t){al=t;let n=Dt==="locked";e.lineCap="round",e.lineJoin="round",e.strokeStyle=D;let i=t.turn??0;if(t.hair==="albert"&&!t.back){let v=Dh(t,128,112);Fh(e,[v.back,v.front],t,t.hairPh??0)}let r=t.lean??0,s=t.bodyX??0,o=t.bodyY??0,a=t.sq??0,c=(v,_)=>{let b=(v-128)*(1-a*.5),M=(_-300)*(1+a);return[128+s+b*Math.cos(r)-M*Math.sin(r),300+o+b*Math.sin(r)+M*Math.cos(r)]};for(let[v,_]of t.mounted||t.tail!==void 0?[]:[[117,t.legL],[139,t.legR]]){e.strokeStyle=D,e.lineWidth=Dt==="locked"?8.5:7;let b=v<128?-1:1,M=(t.legBend??(Dt==="locked"?7:4))*b,T=v+Math.sin(_)*128,w=300+Math.cos(_)*128,[P,x]=c(v,300),E=Math.hypot(T-P,w-x),k=Math.sqrt(Math.max(0,16384-E*E))*.55,L=Math.atan2(T-P,w-x),z=Math.cos(L),q=-Math.sin(L),X=M+b*k;if(e.beginPath(),e.moveTo(P,x),e.bezierCurveTo(P+(T-P)/3+z*X,x+(w-x)/3+q*X,P+(T-P)*2/3+z*(X*.7-M*.8),x+(w-x)*2/3+q*(X*.7-M*.8),T,w),e.stroke(),t.bootCol){let V=X,W=X*.7-M*.8,N=P+(T-P)/3+z*V,K=x+(w-x)/3+q*V,re=P+(T-P)*2/3+z*W,de=x+(w-x)*2/3+q*W;nl(e,Fe=>{let ge=1-Fe;return[ge*ge*ge*P+3*ge*ge*Fe*N+3*ge*Fe*Fe*re+Fe*Fe*Fe*T,ge*ge*ge*x+3*ge*ge*Fe*K+3*ge*Fe*Fe*de+Fe*Fe*Fe*w]},T,w,t.bootCol,D,b),e.strokeStyle=D;continue}if(t.puttees||t.boots){let V=W=>{let N=1-W,K=X,re=X*.7-M*.8,de=P+(T-P)/3+z*K,Ie=x+(w-x)/3+q*K,Fe=P+(T-P)*2/3+z*re,ge=x+(w-x)*2/3+q*re;return[N*N*N*P+3*N*N*W*de+3*N*W*W*Fe+W*W*W*T,N*N*N*x+3*N*N*W*Ie+3*N*W*W*ge+W*W*W*w]};e.lineCap="round",e.beginPath();for(let W=.52;W<=1.001;W+=.04){let[N,K]=V(W);W===.52?e.moveTo(N,K):e.lineTo(N,K)}if(e.strokeStyle=D,e.lineWidth=17,e.stroke(),t.puttees){let W=(N,K)=>{e.beginPath();for(let re=N;re<=K+.001;re+=.02){let[de,Ie]=V(re);re===N?e.moveTo(de,Ie):e.lineTo(de,Ie)}};e.strokeStyle=t.puttees,e.lineWidth=11.5,W(.52,.9),e.stroke(),e.strokeStyle="rgba(255,240,200,0.16)",e.lineWidth=3,W(.55,.88),e.stroke(),e.strokeStyle="rgba(20,14,16,0.6)",e.lineWidth=1.7;for(let N=.57;N<.89;N+=.042){let[K,re]=V(N);e.beginPath(),e.moveTo(K-6.5,re-2.5),e.quadraticCurveTo(K,re+2.5,K+6.5,re+2),e.stroke()}{let[N,K]=V(.55);e.strokeStyle=Ke(t.puttees,.62),e.lineWidth=2.4,e.beginPath(),e.moveTo(N-6.5,K),e.lineTo(N+6.5,K+1),e.moveTo(N-6.5,K+3),e.lineTo(N+6.5,K+4),e.stroke()}t.boots&&(e.strokeStyle="#2B1E16",e.lineWidth=12,W(.9,1),e.stroke())}else{e.strokeStyle="#1E1B1C",e.lineWidth=11,e.stroke(),e.strokeStyle="rgba(255,255,255,0.22)",e.lineWidth=2;let[W,N]=V(.6),[K,re]=V(.9);e.beginPath(),e.moveTo(W-3,N),e.lineTo(K-3,re),e.stroke()}e.strokeStyle=D}if(t.shoes==="sandal")e.fillStyle="#5a3a22",e.beginPath(),e.ellipse(T+5,w+4,18,7,0,0,7),e.fill(),e.fillStyle=Tm,e.lineWidth=4,e.beginPath(),e.ellipse(T+5,w-1,15,7.5,0,0,7),e.fill(),e.stroke(),e.strokeStyle="#7A4A2A",e.lineWidth=5,e.beginPath(),e.moveTo(T-4,w-6),e.lineTo(T+10,w+4),e.moveTo(T+12,w-7),e.lineTo(T+2,w+4),e.stroke();else if(t.boots){let V=b;e.fillStyle=D,e.beginPath(),e.ellipse(T+4*V,w+1,17,8.5,0,0,Math.PI*2),e.fill(),e.fillStyle=t.puttees?"#33231A":"#1E1B1C",e.beginPath(),e.ellipse(T+4*V,w-.5,14,6.2,0,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(0,0,0,0.55)",e.lineWidth=1.4,e.beginPath(),e.arc(T+10*V,w-.5,6,Math.PI*.6,Math.PI*1.4),e.stroke(),e.strokeStyle="rgba(255,235,205,0.4)",e.lineWidth=1.8,e.beginPath(),e.ellipse(T+3*V,w-2.5,8,2.4,0,Math.PI*1.1,Math.PI*1.75),e.stroke(),e.fillStyle="#9A958A";for(let W of[-8,-3,2,7,12])e.beginPath(),e.arc(T+4*V+W*V,w+6.2,1,0,7),e.fill();e.strokeStyle=D}else e.fillStyle=D,e.beginPath(),e.ellipse(T+4,w,14,7,0,0,Math.PI*2),e.fill()}if(e.save(),e.translate(128+s,300+o),e.rotate(r),e.scale(1-a*.5,1+a),e.translate(-128,-300),t.tail!==void 0&&sh(e,t,D),Po(t)&&bh(e,t,D),t.robe){e.fillStyle=t.coat,e.strokeStyle=D,e.lineWidth=7;let v=()=>{e.beginPath(),e.moveTo(78,262),e.lineTo(58,362),e.quadraticCurveTo(128,378,198,362),e.lineTo(178,262),e.closePath()};if(t.outfit==="corsican"){e.fillStyle=t.trousers,v(),e.fill(),e.save(),v(),e.clip(),e.strokeStyle="rgba(40,10,14,0.35)",e.lineWidth=2.6;for(let b=-5;b<=5;b++)e.beginPath(),e.moveTo(128+b*10,266),e.lineTo(128+b*13.5,372),e.stroke();e.strokeStyle="rgba(255,220,200,0.18)",e.lineWidth=2;for(let b=-5;b<=5;b++)e.beginPath(),e.moveTo(131+b*10,266),e.lineTo(132+b*13.5,372),e.stroke();for(let[b,M]of[[340,7],[351,4]])e.fillStyle="#D89A34",e.fillRect(50,b,160,M),e.fillStyle="rgba(60,30,10,0.45)",e.fillRect(50,b+M-1.5,160,1.5);let _=e.createLinearGradient(70,0,196,0);_.addColorStop(0,"rgba(255,255,255,0)"),_.addColorStop(.55,"rgba(255,255,255,0)"),_.addColorStop(1,"rgba(30,8,14,0.4)"),e.fillStyle=_,e.fillRect(50,262,160,120),e.restore(),e.strokeStyle=D,e.lineWidth=7,v(),e.stroke()}else{v(),e.fill(),e.stroke(),e.strokeStyle="rgba(0,0,0,0.25)",e.lineWidth=4;for(let _ of[-30,0,30])e.beginPath(),e.moveTo(128+_*.6,300),e.lineTo(128+_,366),e.stroke()}e.fillStyle=D;for(let _ of[-1,1])e.beginPath(),e.ellipse(128+_*26,374,15,7,0,0,7),e.fill()}t.outfit==="tommy"&&!t.back&&(e.lineCap="round",e.strokeStyle=D,e.lineWidth=9,e.beginPath(),e.moveTo(92,270),e.lineTo(72,336),e.stroke(),e.strokeStyle="#9A6C3E",e.lineWidth=5,e.beginPath(),e.moveTo(92,270),e.lineTo(72,336),e.stroke(),e.strokeStyle="rgba(255,230,190,0.35)",e.lineWidth=1.4,e.beginPath(),e.moveTo(90,274),e.lineTo(73,330),e.stroke(),e.strokeStyle=D,e.lineWidth=11,e.beginPath(),e.moveTo(86,268),e.lineTo(58,354),e.stroke(),e.strokeStyle="#2E2218",e.lineWidth=7,e.beginPath(),e.moveTo(86,268),e.lineTo(58,354),e.stroke(),e.strokeStyle="#9EA09C",e.lineWidth=7,e.beginPath(),e.moveTo(61.6,343),e.lineTo(58,354),e.stroke(),e.strokeStyle="rgba(255,240,215,0.3)",e.lineWidth=1.5,e.beginPath(),e.moveTo(84,274),e.lineTo(64,336),e.stroke(),e.fillStyle="#B8A47A",e.strokeStyle=D,e.lineWidth=2,e.save(),e.translate(82,282),e.rotate(.32),e.beginPath(),e.roundRect(-8,-9,16,18,2),e.fill(),e.stroke(),e.restore(),e.fillStyle="#8C8266",e.strokeStyle=D,e.lineWidth=4,e.beginPath(),e.ellipse(172,292,17,22,-.12,0,7),e.fill(),e.stroke(),e.strokeStyle="#B8A47A",e.lineWidth=5,e.beginPath(),e.moveTo(158,278),e.lineTo(186,306),e.moveTo(186,278),e.lineTo(158,306),e.moveTo(155,292),e.lineTo(189,292),e.stroke(),e.strokeStyle="rgba(255,240,210,0.3)",e.lineWidth=2,e.beginPath(),e.ellipse(176,286,8,12,-.12,Math.PI*1.2,Math.PI*1.8),e.stroke(),e.lineCap="butt"),e.strokeStyle=D;let l,h,u,f;e.lineWidth=Dt==="locked"?8.5:7,t.ears?(e.beginPath(),e.moveTo(84,222),e.quadraticCurveTo(10,190,50,128),e.stroke(),e.beginPath(),e.moveTo(172,222),e.quadraticCurveTo(246,190,206,128),e.stroke(),[l,h,u,f]=[50,124,206,124]):([l,h]=il(e,90,220,-t.armL,80,-(t.bendL??(Dt==="locked"?20:8))),[u,f]=il(e,166,220,t.armR,80,t.bendR??(Dt==="locked"?20:8))),t.pack&&(e.fillStyle=t.pack,e.strokeStyle=D,e.lineWidth=7,e.beginPath(),e.roundRect(150,186,62,96,18),e.fill(),e.stroke(),e.fillStyle="rgba(0,0,0,0.18)",e.beginPath(),e.roundRect(170,236,36,34,8),e.fill(),e.strokeStyle="#8a5a12",e.lineWidth=6,e.beginPath(),e.moveTo(186,186),e.quadraticCurveTo(200,160,212,194),e.stroke(),e.strokeStyle=D),e.save(),Io(e,t),e.fillStyle=t.coat,e.fill(),e.clip(),e.fillStyle=t.trousers,e.fillRect(60,292,140,40);let m=()=>{e.strokeStyle="rgba(35,24,14,0.2)",e.lineWidth=2;for(let v=182;v<296;v+=7)for(let _=66;_<194;_+=9){let b=Math.floor(_/9)%2?1:-1;e.beginPath(),e.moveTo(_,v),e.lineTo(_+5,v+3.5*b),e.stroke()}};if(t.outfit==="sport"){e.fillStyle=Ke(t.coat,.62);for(let v=176;v<300;v+=10)for(let _=56;_<204;_+=10){let b=v/10%2*5;e.beginPath(),e.moveTo(_+b,v),e.lineTo(_+b+5,v),e.lineTo(_+b+8,v+3),e.lineTo(_+b+5,v+5),e.lineTo(_+b+5,v+8),e.lineTo(_+b,v+5),e.closePath(),e.fill()}}if(t.outfit==="tweed"&&t.back)m(),e.strokeStyle="rgba(0,0,0,0.3)",e.lineWidth=3,e.beginPath(),e.moveTo(128,196),e.lineTo(128,292),e.stroke(),e.fillStyle="#5E4E3C",e.beginPath(),e.ellipse(128,190,46,12,0,0,7),e.fill();else if(t.outfit==="tweed"){let v=i*14;m(),e.fillStyle="#CDB88E",e.beginPath(),e.moveTo(96+v,184),e.lineTo(160+v,184),e.lineTo(140+v,276),e.lineTo(116+v,276),e.closePath(),e.fill(),e.strokeStyle="rgba(90,70,40,0.35)",e.lineWidth=2.5;for(let _=-3;_<=3;_++)e.beginPath(),e.moveTo(128+v+_*7,222),e.lineTo(128+v+_*5,274),e.stroke();e.fillStyle="#FBF6EA",e.strokeStyle=D,e.lineWidth=3,e.beginPath(),e.moveTo(110+v,186),e.lineTo(128+v,200),e.lineTo(118+v,214),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(146+v,186),e.lineTo(128+v,200),e.lineTo(140+v,214),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#6A2C33",e.beginPath(),e.moveTo(123+v,198),e.lineTo(134+v,198),e.lineTo(132+v,208),e.lineTo(125+v,208),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(125+v,208),e.lineTo(132+v,208),e.lineTo(138+v,246),e.lineTo(130+v,254),e.lineTo(122+v,244),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#5E4E3C",e.lineWidth=3,e.beginPath(),e.moveTo(94+v,184),e.lineTo(112+v,186),e.lineTo(118+v,268),e.lineTo(98+v,222),e.lineTo(86+v,214),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(162+v,184),e.lineTo(144+v,186),e.lineTo(138+v,268),e.lineTo(158+v,222),e.lineTo(170+v,214),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#6E5D49",e.beginPath(),e.roundRect(150+v,236,24,20,3),e.fill(),e.stroke(),e.strokeStyle="#D9A93A",e.lineWidth=3,e.beginPath(),e.moveTo(156+v,238),e.lineTo(156+v,226),e.stroke(),e.fillStyle="#2b2118",e.beginPath(),e.arc(141+v,282,3.5,0,7),e.fill()}else if((t.outfit==="suit"||t.outfit==="sport")&&!t.back){let v=Ke(t.coat,.78);e.fillStyle="#FBF8F0",e.beginPath(),e.moveTo(104,184),e.lineTo(152,184),e.lineTo(133,258),e.lineTo(123,258),e.closePath(),e.fill();let _=t.tie??"#A01E2C";if(e.fillStyle=_,e.strokeStyle=D,e.lineWidth=3,e.beginPath(),e.moveTo(121,190),e.lineTo(135,190),e.lineTo(132,202),e.lineTo(124,202),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(124,202),e.lineTo(132,202),e.lineTo(138,246),e.lineTo(128,258),e.lineTo(118,246),e.closePath(),e.fill(),e.stroke(),t.tie&&t.tie.toUpperCase()==="#A01E2C"){e.strokeStyle="#E8C46A",e.lineWidth=2.2;for(let b of[214,228,242])e.beginPath(),e.moveTo(121,b+3),e.lineTo(135,b-4),e.stroke()}e.fillStyle="#FBF8F0",e.strokeStyle=D,e.lineWidth=3,e.beginPath(),e.moveTo(106,183),e.lineTo(121,189),e.lineTo(114,206),e.lineTo(102,194),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(150,183),e.lineTo(135,189),e.lineTo(142,206),e.lineTo(154,194),e.closePath(),e.fill(),e.stroke();for(let b of[1,-1]){let M=T=>b>0?T:256-T;e.fillStyle=v,e.beginPath(),e.moveTo(M(104),186),e.lineTo(M(94),194),e.lineTo(M(92),208),e.lineTo(M(100),210),e.lineTo(M(90),222),e.lineTo(M(123),268),e.closePath(),e.fill(),e.strokeStyle=D,e.lineWidth=3.2,e.stroke()}e.fillStyle="#FBF8F0",e.beginPath(),e.moveTo(146,236),e.lineTo(150,226),e.lineTo(155,233),e.lineTo(160,225),e.lineTo(164,235),e.closePath(),e.fill(),e.lineWidth=2.5,e.stroke(),e.beginPath(),e.moveTo(144,236),e.lineTo(166,235),e.stroke(),e.fillStyle=D;for(let b of[276,296])e.beginPath(),e.arc(128,b,4,0,7),e.fill()}else if(t.outfit==="apron"){e.fillStyle="#3E6FA8";for(let v=64;v<196;v+=16)e.fillRect(v,180,7,120);e.fillStyle="#F7F4EC",e.strokeStyle=D,e.lineWidth=3,e.beginPath(),e.moveTo(98,214),e.lineTo(158,214),e.lineTo(170,300),e.lineTo(86,300),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(104,214),e.lineTo(110,186),e.moveTo(152,214),e.lineTo(146,186),e.stroke(),e.fillStyle="rgba(210,190,150,0.5)";for(let[v,_,b]of[[112,240,7],[146,262,9],[120,278,5]])e.beginPath(),e.arc(v,_,b,0,7),e.fill()}else if(t.outfit==="uniform"){e.fillStyle="#F4EEDC",e.beginPath(),e.moveTo(110,186),e.lineTo(146,186),e.lineTo(141,294),e.lineTo(115,294),e.closePath(),e.fill(),e.strokeStyle=D,e.lineWidth=3.5,e.beginPath(),e.moveTo(110,188),e.lineTo(114,300),e.moveTo(146,188),e.lineTo(142,300),e.stroke(),e.fillStyle="#D8A93A";for(let v of[214,238,262])e.beginPath(),e.arc(128,v,4.5,0,7),e.fill(),e.lineWidth=2,e.stroke();e.fillStyle="#E0B040";for(let v of[206,230,254,278])for(let _ of[104,152])e.beginPath(),e.arc(_,v,3.6,0,7),e.fill();e.fillStyle="#B8262E",e.beginPath(),e.roundRect(98,180,60,15,5),e.fill(),e.lineWidth=3,e.stroke(),e.strokeStyle="#E8C04A",e.lineWidth=2.5,e.beginPath(),e.moveTo(102,190),e.lineTo(154,190),e.stroke(),e.fillStyle="#C8282E",e.fillRect(156,214,10,9),e.strokeStyle=D,e.lineWidth=2,e.strokeRect(156,214,10,9),e.fillStyle="#FBF7EE",Fr(e,161,232,9),e.lineWidth=2,e.stroke()}else if(t.outfit==="greatcoat"){e.fillStyle="#2E5A3E",e.beginPath(),e.moveTo(114,182),e.lineTo(142,182),e.lineTo(128,214),e.closePath(),e.fill(),e.fillStyle="#B8262E",e.fillRect(116,180,24,8),e.fillStyle=Ke(t.coat,.8),e.strokeStyle=D,e.lineWidth=3.2;for(let v of[1,-1]){let _=b=>v>0?b:256-b;e.beginPath(),e.moveTo(_(96),184),e.lineTo(_(114),184),e.lineTo(_(126),222),e.lineTo(_(112),232),e.lineTo(_(96),206),e.closePath(),e.fill(),e.stroke()}e.fillStyle=D;for(let v of[242,262,282])for(let _ of[114,142])e.beginPath(),e.arc(_,v,4,0,7),e.fill();e.strokeStyle="rgba(0,0,0,0.3)",e.lineWidth=3,e.beginPath(),e.moveTo(128,232),e.lineTo(128,300),e.stroke()}else if(t.outfit==="coronation"){e.fillStyle="#E8B83A";for(let v=0;v<9;v++){let _=82+v*41%96,b=238+Math.floor(v/3)*24;e.beginPath(),e.ellipse(_,b,4,6,0,0,7),e.fill(),e.fillRect(_-7,b-3,14,2.5)}e.fillStyle="#FBF7EE",e.strokeStyle=D,e.lineWidth=4,e.beginPath(),e.moveTo(66,200),e.quadraticCurveTo(128,170,190,200),e.lineTo(196,224),e.quadraticCurveTo(128,238,60,224),e.closePath(),e.fill(),e.stroke(),e.fillStyle=D;for(let v=0;v<8;v++){let _=74+v*15.5,b=206+v%2*10;e.beginPath(),e.moveTo(_,b),e.lineTo(_-3,b+9),e.lineTo(_+3,b+9),e.closePath(),e.fill()}e.strokeStyle="#E0B040",e.lineWidth=4,e.beginPath(),e.arc(128,206,30,.35,Math.PI-.35),e.stroke(),e.fillStyle="#E0B040",e.beginPath(),e.arc(128,238,8,0,7),e.fill(),e.lineWidth=2,e.strokeStyle=D,e.stroke()}else if(t.outfit==="tunic"){let v=Ke(t.coat,.8);e.fillStyle="#F2EEE4",e.beginPath(),e.moveTo(116,182),e.lineTo(140,182),e.lineTo(128,200),e.closePath(),e.fill(),e.fillStyle="#2A2622",e.beginPath(),e.moveTo(124,192),e.lineTo(132,192),e.lineTo(130,206),e.lineTo(126,206),e.closePath(),e.fill(),e.fillStyle=v,e.strokeStyle=D,e.lineWidth=3;for(let _ of[1,-1]){let b=M=>_>0?M:256-M;e.beginPath(),e.moveTo(b(98),184),e.lineTo(b(116),182),e.lineTo(b(124),210),e.lineTo(b(108),222),e.lineTo(b(96),204),e.closePath(),e.fill(),e.stroke()}for(let[_,b]of[[90,226],[142,226]])e.fillStyle=v,e.beginPath(),e.roundRect(_,b,24,9,2),e.fill(),e.stroke(),e.fillStyle=t.accent,e.beginPath(),e.arc(_+12,b+5,2.6,0,7),e.fill();e.fillStyle=t.accent;for(let _ of[232,252])for(let b of[112,144])e.beginPath(),e.arc(b,_,4,0,7),e.fill(),e.lineWidth=1.6,e.stroke();e.fillStyle="#5A3A22",e.fillRect(62,264,132,11),e.lineWidth=2,e.strokeRect(62,264,132,11),e.fillStyle=t.accent,e.fillRect(121,262,14,15),e.strokeRect(121,262,14,15),e.strokeStyle="#5A3A22",e.lineWidth=6,e.beginPath(),e.moveTo(152,186),e.lineTo(100,264),e.stroke(),e.strokeStyle=D,e.lineWidth=1.6;for(let _ of[-3.4,3.4])e.beginPath(),e.moveTo(152+_,186),e.lineTo(100+_,264),e.stroke()}else if(t.outfit==="tommy"){let v=Ke(t.coat,.78),_="#B8A47A",b="#8E7C56",M="#D2C29A",T="#C9A23A",w="#F2D688";e.strokeStyle="rgba(40,30,10,0.13)",e.lineWidth=1.4;for(let x=-150;x<150;x+=4)e.beginPath(),e.moveTo(60+x,178),e.lineTo(60+x+140,318),e.stroke();e.strokeStyle="rgba(30,22,8,0.4)",e.lineWidth=1.5,e.setLineDash([3,3]),e.beginPath(),e.moveTo(80,288),e.quadraticCurveTo(128,298,176,288),e.stroke(),e.setLineDash([]),e.strokeStyle="rgba(30,22,8,0.35)",e.lineWidth=2,e.beginPath(),e.moveTo(80,291),e.quadraticCurveTo(128,301,176,291),e.stroke(),e.fillStyle=v,e.strokeStyle=D,e.lineWidth=3,e.beginPath(),e.moveTo(100,182),e.quadraticCurveTo(128,176,156,182),e.lineTo(150,200),e.lineTo(128,196),e.lineTo(106,200),e.closePath(),e.fill(),e.stroke();for(let x of[111,145])e.fillStyle=T,e.lineWidth=1.2,e.beginPath(),e.ellipse(x,191,3.4,2.6,0,0,7),e.fill(),e.stroke(),e.fillStyle=w,e.beginPath(),e.arc(x-1,190,1,0,7),e.fill();for(let x of[90,142])e.fillStyle=v,e.strokeStyle=D,e.lineWidth=2.4,e.beginPath(),e.roundRect(x,210,26,26,3),e.fill(),e.stroke(),e.strokeStyle="rgba(20,14,4,0.45)",e.lineWidth=1.3,e.beginPath(),e.moveTo(x+9,222),e.lineTo(x+9,236),e.moveTo(x+17,222),e.lineTo(x+17,236),e.stroke(),e.strokeStyle=D,e.beginPath(),e.moveTo(x,210),e.lineTo(x+26,210),e.lineTo(x+26,218),e.lineTo(x+13,223),e.lineTo(x,218),e.closePath(),e.fillStyle=t.coat,e.fill(),e.lineWidth=2.4,e.stroke(),e.fillStyle=T,e.beginPath(),e.arc(x+13,219,2.6,0,7),e.fill(),e.lineWidth=1,e.stroke();e.fillStyle=T;for(let x of[206,226,246,284,300])e.beginPath(),e.arc(128,x,3.6,0,7),e.fill(),e.lineWidth=1.4,e.strokeStyle=D,e.stroke(),e.fillStyle=w,e.beginPath(),e.arc(127,x-1.2,1.1,0,7),e.fill(),e.fillStyle=T;for(let[x,E]of[[101,104],[155,152]]){e.strokeStyle=D,e.lineWidth=11,e.beginPath(),e.moveTo(x,180),e.lineTo(E,228),e.stroke(),e.strokeStyle=_,e.lineWidth=8,e.beginPath(),e.moveTo(x,180),e.lineTo(E,228),e.stroke(),e.strokeStyle=b,e.lineWidth=1;for(let L=184;L<226;L+=4){let z=(L-180)/48,q=x+(E-x)*z;e.beginPath(),e.moveTo(q-3,L),e.lineTo(q+3,L+1.5),e.stroke()}let k=x+(E-x)*.66;e.fillStyle=T,e.strokeStyle=D,e.lineWidth=1.4,e.beginPath(),e.roundRect(k-6.5,208,13,8,1.5),e.fill(),e.stroke(),e.fillStyle="rgba(40,28,8,0.7)",e.fillRect(k-3.5,210.5,7,3),e.fillStyle=w,e.fillRect(k-5,208.8,4,1.2)}let P=(x,E,k,L)=>{e.fillStyle=_,e.strokeStyle=D,e.lineWidth=1.8,e.beginPath(),e.roundRect(x,E,k,L,2),e.fill(),e.stroke(),e.fillStyle=b,e.beginPath(),e.moveTo(x+.8,E+.8),e.lineTo(x+k-.8,E+.8),e.lineTo(x+k-.8,E+6),e.quadraticCurveTo(x+k/2,E+9,x+.8,E+6),e.closePath(),e.fill(),e.strokeStyle=D,e.lineWidth=1,e.beginPath(),e.moveTo(x+.8,E+6),e.quadraticCurveTo(x+k/2,E+9,x+k-.8,E+6),e.stroke(),e.fillStyle=M,e.fillRect(x+1.5,E+L-3,k-3,1),e.fillStyle=T,e.beginPath(),e.arc(x+k/2,E+6.5,1.5,0,7),e.fill()};for(let x of[92,105,139,152])P(x,226,12,17);for(let x of[85,97.5,110,134,146.5,159])P(x,243,12,19);e.fillStyle=_,e.strokeStyle=D,e.lineWidth=2,e.fillRect(62,262,132,13),e.strokeRect(62,262,132,13),e.strokeStyle=b,e.lineWidth=.9;for(let x of[265.5,271.5])e.beginPath(),e.moveTo(62,x),e.lineTo(194,x),e.stroke();if(e.fillStyle=T,e.strokeStyle=D,e.lineWidth=1.6,e.beginPath(),e.roundRect(117,259.5,22,18,2.5),e.fill(),e.stroke(),e.fillStyle="rgba(40,28,8,0.75)",e.fillRect(121,263,6,11),e.fillRect(129,263,6,11),e.fillStyle=w,e.fillRect(119,261,9,1.6),t.stripes){e.fillStyle="#E8DCC0",e.strokeStyle=D,e.lineWidth=2.2;for(let x=0;x<t.stripes;x++){let E=190+x*9;e.beginPath(),e.moveTo(58,E+6),e.lineTo(70,E),e.lineTo(82,E+6),e.lineTo(82,E+11),e.lineTo(70,E+5),e.lineTo(58,E+11),e.closePath(),e.fill(),e.stroke()}}}else if(t.outfit==="poilu"){let v=Ke(t.coat,.78),_=Ke(t.coat,1.12);e.strokeStyle="rgba(30,40,60,0.12)",e.lineWidth=1.4;for(let b=-150;b<150;b+=4)e.beginPath(),e.moveTo(60+b,178),e.lineTo(60+b+140,318),e.stroke();e.fillStyle=v,e.beginPath(),e.moveTo(128,196),e.lineTo(150,186),e.lineTo(144,300),e.lineTo(128,300),e.closePath(),e.fill(),e.strokeStyle=D,e.lineWidth=2.6,e.beginPath(),e.moveTo(140,192),e.lineTo(136,300),e.stroke(),e.fillStyle=t.coat,e.strokeStyle=D,e.lineWidth=3;for(let b of[1,-1]){let M=T=>b>0?T:256-T;e.beginPath(),e.moveTo(M(96),184),e.lineTo(M(124),186),e.lineTo(M(130),204),e.lineTo(M(104),210),e.lineTo(M(92),196),e.closePath(),e.fill(),e.stroke()}for(let b of[1,-1]){let M=T=>b>0?T:256-T;e.fillStyle="#3E4F6E",e.beginPath(),e.moveTo(M(104),194),e.lineTo(M(118),194),e.lineTo(M(120),203),e.lineTo(M(106),205),e.closePath(),e.fill(),e.fillStyle="#E8C040",e.fillRect(M(110)-(b>0?0:4),196,4,6)}e.fillStyle="#D9A93A";for(let b of[214,234,254,274])for(let M of[114,150])e.beginPath(),e.arc(M,b,3.6,0,7),e.fill(),e.lineWidth=1.5,e.stroke();e.fillStyle="#5B6A86";for(let b of[1,-1]){let M=T=>b>0?T:256-T;e.beginPath(),e.moveTo(M(90),300),e.lineTo(M(112),282),e.lineTo(M(118),300),e.closePath(),e.fill(),e.lineWidth=2,e.stroke()}e.strokeStyle="#6B4628",e.lineWidth=6,e.beginPath(),e.moveTo(98,186),e.lineTo(108,264),e.moveTo(158,186),e.lineTo(148,264),e.stroke(),e.strokeStyle="#B8A27A",e.lineWidth=5,e.beginPath(),e.moveTo(154,184),e.lineTo(96,286),e.stroke(),e.strokeStyle="rgba(80,60,30,0.6)",e.lineWidth=1.2,e.setLineDash([3,3]),e.beginPath(),e.moveTo(152,186),e.lineTo(95,284),e.stroke(),e.setLineDash([]),e.fillStyle="#6B4628",e.fillRect(62,262,132,10),e.strokeStyle=D,e.lineWidth=2,e.strokeRect(62,262,132,10),e.fillStyle="#C9CBD0",e.fillRect(122,261,12,12),e.strokeRect(122,261,12,12);for(let b of[88,146])e.fillStyle="#74502E",e.beginPath(),e.roundRect(b,256,22,22,3),e.fill(),e.lineWidth=2.4,e.stroke(),e.fillStyle="#5A3C22",e.fillRect(b,256,22,7),e.fillStyle="#C9CBD0",e.beginPath(),e.arc(b+11,266,2,0,7),e.fill();e.strokeStyle=_,e.lineWidth=1.6,e.beginPath(),e.moveTo(70,226),e.quadraticCurveTo(84,232,92,226),e.stroke()}else if(t.outfit==="feldgrau"){let v=Ke(t.coat,.72);e.strokeStyle="rgba(20,24,16,0.13)",e.lineWidth=1.4;for(let _=-150;_<150;_+=4)e.beginPath(),e.moveTo(60+_,318),e.lineTo(60+_+140,178),e.stroke();e.fillStyle=v,e.strokeStyle=D,e.lineWidth=3,e.beginPath(),e.moveTo(100,182),e.quadraticCurveTo(128,176,156,182),e.lineTo(152,198),e.quadraticCurveTo(128,204,104,198),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="rgba(0,0,0,0.35)",e.lineWidth=2.5,e.beginPath(),e.moveTo(128,202),e.lineTo(128,300),e.stroke();for(let _ of[92,140])e.fillStyle=v,e.strokeStyle=D,e.lineWidth=2.4,e.beginPath(),e.moveTo(_,222),e.lineTo(_+24,222),e.lineTo(_+22,232),e.lineTo(_+12,236),e.lineTo(_+2,232),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#8C8E84",e.beginPath(),e.arc(_+12,229,2.4,0,7),e.fill();e.strokeStyle="#1C1A1A",e.lineWidth=5.5,e.beginPath(),e.moveTo(100,186),e.lineTo(108,262),e.moveTo(156,186),e.lineTo(148,262),e.stroke(),e.fillStyle="#1C1A1A",e.fillRect(62,262,132,10),e.fillStyle="#A8A89C",e.fillRect(122,260,12,14),e.strokeStyle=D,e.lineWidth=1.6,e.strokeRect(122,260,12,14);for(let _ of[76,140])for(let b=0;b<3;b++)e.fillStyle="#26221F",e.beginPath(),e.roundRect(_+b*13,257,12,18,2),e.fill(),e.strokeStyle="rgba(255,255,255,0.18)",e.lineWidth=1,e.beginPath(),e.moveTo(_+b*13+2,262),e.lineTo(_+b*13+10,262),e.stroke()}else if(t.outfit==="overalls"){e.fillStyle=t.accent,e.fillRect(60,176,140,50),e.strokeStyle="rgba(0,0,0,0.25)",e.lineWidth=2;for(let v=70;v<190;v+=12)e.beginPath(),e.moveTo(v,178),e.lineTo(v,224),e.stroke();e.fillStyle=t.coat,e.strokeStyle=D,e.lineWidth=3,e.beginPath(),e.moveTo(100,214),e.lineTo(156,214),e.lineTo(160,300),e.lineTo(96,300),e.closePath(),e.fill(),e.stroke(),e.fillRect(60,250,136,50);for(let v of[104,152])e.beginPath(),e.moveTo(v,214),e.lineTo(v+(v<128?-6:6),180),e.lineWidth=7,e.strokeStyle=t.coat,e.stroke(),e.lineWidth=2,e.strokeStyle=D,e.stroke();e.fillStyle=Ke(t.coat,.82),e.beginPath(),e.roundRect(116,226,24,18,3),e.fill(),e.lineWidth=2,e.stroke(),e.fillStyle="rgba(92,70,44,0.55)";for(let[v,_,b]of[[84,292,9],[168,290,11],[130,296,7]])e.beginPath(),e.arc(v,_,b,0,7),e.fill()}else if(t.outfit==="cadet"){e.fillStyle="#F4EEDC",e.beginPath(),e.moveTo(116,186),e.lineTo(140,186),e.lineTo(128,214),e.closePath(),e.fill(),e.fillStyle="#B8262E",e.beginPath(),e.roundRect(102,180,52,12,5),e.fill(),e.strokeStyle=D,e.lineWidth=3,e.stroke(),e.fillStyle="#FBF7EE";for(let v of[222,242,262,282])e.beginPath(),e.arc(128,v,4,0,7),e.fill(),e.lineWidth=2,e.stroke()}else if(t.outfit==="grenadier"||t.outfit==="soldier"){if(t.outfit==="grenadier"){e.fillStyle="#FBF7EE",e.beginPath(),e.roundRect(104,186,48,78,8),e.fill(),e.strokeStyle=D,e.lineWidth=3,e.stroke(),e.fillStyle="#E0B040";for(let v of[200,220,240])for(let _ of[112,144])e.beginPath(),e.arc(_,v,3.6,0,7),e.fill();e.fillStyle="#B8262E",e.beginPath(),e.roundRect(100,180,56,11,4),e.fill(),e.stroke()}else{e.strokeStyle="#FBF7EE",e.lineWidth=11,e.beginPath(),e.moveTo(88,196),e.lineTo(168,296),e.moveTo(168,196),e.lineTo(88,296),e.stroke(),e.strokeStyle=D,e.lineWidth=2.5;for(let v of[-5.5,5.5])e.beginPath(),e.moveTo(88,196+v),e.lineTo(168,296+v),e.moveTo(168,196+v),e.lineTo(88,296+v),e.stroke();e.fillStyle="#E0B040",e.beginPath(),e.arc(128,246,8,0,7),e.fill(),e.lineWidth=2,e.stroke(),e.fillStyle="#B8262E",e.beginPath(),e.roundRect(102,180,52,11,4),e.fill(),e.stroke()}e.fillStyle="#FBF7EE",e.fillRect(70,286,116,8)}else if(t.outfit==="doctor"||t.outfit==="gent"){e.fillStyle=t.accent,e.beginPath(),e.moveTo(108,186),e.lineTo(148,186),e.lineTo(140,280),e.lineTo(116,280),e.closePath(),e.fill(),e.fillStyle=D;for(let v of[222,242,262])e.beginPath(),e.arc(128,v,3.5,0,7),e.fill();e.fillStyle=Ke(t.coat,.75),e.strokeStyle=D,e.lineWidth=3;for(let v of[1,-1]){let _=b=>v>0?b:256-b;e.beginPath(),e.moveTo(_(100),186),e.lineTo(_(110),188),e.lineTo(_(118),262),e.lineTo(_(96),214),e.closePath(),e.fill(),e.stroke()}e.fillStyle="#FBF8F0",e.beginPath(),e.moveTo(110,182),e.quadraticCurveTo(128,176,146,182),e.lineTo(140,196),e.quadraticCurveTo(128,214,116,196),e.closePath(),e.fill(),e.stroke()}else if(t.outfit==="pope"){e.fillStyle="#E0B040";for(let v of[108,140])e.fillRect(v,184,12,112);e.strokeStyle=D,e.lineWidth=2.5;for(let v of[108,140])e.strokeRect(v,184,12,112);e.fillStyle="#B8262E";for(let v of[114,146])e.fillRect(v-1.5,270,3,14),e.fillRect(v-6,275,12,3)}else if(t.outfit==="corsican"){e.fillStyle="#FBF6EA",e.fillRect(60,176,140,34),e.strokeStyle="rgba(120,100,80,0.45)",e.lineWidth=1.4;for(let v=98;v<160;v+=5)e.beginPath(),e.moveTo(v,184),e.lineTo(v+1.5,204),e.stroke();e.fillStyle=t.coat,e.beginPath(),e.moveTo(56,202),e.quadraticCurveTo(128,216,200,202),e.lineTo(200,266),e.quadraticCurveTo(128,278,56,266),e.closePath(),e.fill(),e.strokeStyle="rgba(255,255,255,0.12)",e.lineWidth=1.5;for(let v of[84,100,156,172])e.beginPath(),e.moveTo(v,210),e.lineTo(v+(v<128?4:-4),266),e.stroke();e.fillStyle=t.accent,e.strokeStyle=D,e.lineWidth=2.5,e.beginPath(),e.moveTo(110,207),e.lineTo(146,207),e.lineTo(128,270),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="#F2E2B0",e.lineWidth=2,e.beginPath();for(let v=0;v<6;v++){let _=211+v*8.5,b=13-v*2;e.moveTo(128-b,_),e.lineTo(128+b-2,_+8.5),e.moveTo(128+b,_),e.lineTo(128-b+2,_+8.5)}e.stroke(),e.fillStyle="#D8A93A";for(let v=0;v<7;v++){let _=211+v*8.5,b=13-v*2;for(let M of[-1,1])e.beginPath(),e.arc(128+M*b,_,1.8,0,7),e.fill()}e.strokeStyle="#C89A3A",e.lineWidth=2.5,e.beginPath(),e.moveTo(56,203),e.quadraticCurveTo(128,217,200,203),e.stroke(),e.fillStyle=t.trousers,e.fillRect(56,268,144,70),e.strokeStyle="rgba(40,10,14,0.35)",e.lineWidth=2.4;for(let v=-5;v<=5;v++)e.beginPath(),e.moveTo(128+v*10,276),e.lineTo(128+v*10.5,330),e.stroke()}else if(t.outfit==="lady"&&!t.back){e.strokeStyle="rgba(0,0,0,0.22)",e.lineWidth=2;for(let v of[96,160])e.beginPath(),e.moveTo(v,196),e.quadraticCurveTo(v+(v<128?6:-6),250,v,286),e.stroke();e.strokeStyle=D,e.lineWidth=3,e.beginPath(),e.moveTo(128,196),e.lineTo(128,292),e.stroke(),e.fillStyle="#FBF8F0";for(let v of[-1,1])e.beginPath(),e.moveTo(128,186),e.quadraticCurveTo(128+v*30,180,128+v*34,194),e.quadraticCurveTo(128+v*22,210,128,198),e.closePath(),e.fill(),e.stroke();for(let v of[222,248,274])e.fillStyle=Ke(t.coat,.7),e.beginPath(),e.arc(128,v,7,0,7),e.fill(),e.lineWidth=2.5,e.stroke(),e.fillStyle="rgba(255,255,255,0.35)",e.beginPath(),e.arc(126,v-2,2.4,0,7),e.fill();e.strokeStyle="rgba(0,0,0,0.3)",e.lineWidth=2.5,e.beginPath(),e.moveTo(64,262),e.quadraticCurveTo(128,272,192,262),e.stroke()}else if(t.outfit==="prison"&&!t.back){e.strokeStyle="rgba(255,255,255,0.12)",e.lineWidth=1.2;for(let v=180;v<296;v+=3)e.beginPath(),e.moveTo(60,v),e.lineTo(200,v),e.stroke();e.fillStyle=Ke(t.coat,.85),e.fillRect(122,186,12,110),e.strokeStyle=D,e.lineWidth=2.5,e.strokeRect(122,186,12,110),e.fillStyle="#F2EEE0";for(let v of[206,232,258,284])e.beginPath(),e.arc(128,v,3,0,7),e.fill();for(let v of[-1,1])e.fillStyle=Ke(t.coat,.9),e.beginPath(),e.roundRect(128+v*34-15,214,30,26,3),e.fill(),e.stroke(),e.beginPath(),e.moveTo(128+v*34-15,222),e.lineTo(128+v*34+15,222),e.stroke();e.fillStyle=Ke(t.coat,.8);for(let v of[-1,1])e.beginPath(),e.moveTo(128,184),e.lineTo(128+v*28,180),e.lineTo(128+v*18,200),e.closePath(),e.fill(),e.stroke();e.fillStyle="#F4F0E2",e.font='900 15px "Open Sans"',e.textAlign="center",e.fillText("4471",94,262),e.textAlign="left"}else if(t.outfit==="waiter"&&!t.back){e.fillStyle=Ke(t.coat,.9),e.strokeStyle=D,e.lineWidth=3;for(let v of[1,-1]){let _=b=>v>0?b:256-b;e.beginPath(),e.moveTo(_(106),186),e.quadraticCurveTo(_(92),214,_(110),250),e.lineTo(_(124),250),e.lineTo(_(120),190),e.closePath(),e.fill(),e.stroke()}e.fillStyle="#FBF8F0",e.beginPath(),e.moveTo(118,188),e.lineTo(138,188),e.lineTo(128,214),e.closePath(),e.fill();for(let v of[228,252,276])for(let _ of[-1,1])e.fillStyle="#D8A23A",e.beginPath(),e.arc(128+_*18,v,4.5,0,7),e.fill(),e.lineWidth=2,e.stroke();e.strokeStyle=Ke(t.coat,.7),e.lineWidth=2.5,e.beginPath(),e.moveTo(64,290),e.lineTo(192,290),e.stroke()}else if(t.outfit==="sweeper"&&!t.back){e.strokeStyle=D,e.lineWidth=3,e.beginPath(),e.moveTo(128,196),e.lineTo(128,296),e.stroke(),e.fillStyle=t.accent,e.fillRect(64,236,128,12),e.strokeRect(64,236,128,12),e.fillStyle=D;for(let v of[214,262,284])e.beginPath(),e.arc(128,v,3.5,0,7),e.fill()}else if(wh(t)&&!t.back)Ph(e,t,D);else if(fh(t)&&!t.back)dh(e,t,D);else if(rh(t)&&!t.back)oh(e,t,D);else if(t.back)e.strokeStyle="rgba(0,0,0,0.28)",e.lineWidth=3,e.beginPath(),e.moveTo(128,192),e.lineTo(128,292),e.stroke();else{e.fillStyle=t.accent,e.beginPath(),e.moveTo(108,188),e.lineTo(148,188),e.lineTo(140,286),e.lineTo(116,286),e.closePath(),e.fill(),e.fillStyle="#FBF6EA",e.beginPath(),e.moveTo(114,186),e.lineTo(142,186),e.lineTo(128,214),e.closePath(),e.fill(),e.strokeStyle=n?D:"rgba(0,0,0,0.28)",e.lineWidth=n?3.5:4,e.beginPath(),e.moveTo(108,190),e.lineTo(102,300),e.moveTo(148,190),e.lineTo(154,300),e.stroke(),e.fillStyle=n?D:"rgba(0,0,0,0.45)";for(let v of[234,256,278])e.beginPath(),e.arc(128,v,n?4:3.5,0,7),e.fill()}if(Po(t)&&!t.back&&Sh(e,t,D),n&&!t.back){e.strokeStyle="rgba(0,0,0,0.075)",e.lineWidth=1.5;for(let v=-150;v<150;v+=5)e.beginPath(),e.moveTo(60+v,178),e.lineTo(60+v+140,318),e.stroke();if(e.strokeStyle="rgba(255,255,255,0.4)",e.lineWidth=1.6,e.setLineDash([5,4]),e.beginPath(),e.moveTo(64,287),e.lineTo(192,287),e.stroke(),e.setLineDash([]),t.outfit==="uniform"){e.strokeStyle="#E0B040",e.lineWidth=2.6,e.beginPath(),e.moveTo(107,186),e.lineTo(111,292),e.moveTo(149,186),e.lineTo(145,292),e.stroke();let v=(_,b)=>{e.fillStyle=b,e.fillRect(64,_,128,5)};v(266,"#2B4FA0"),v(271,"#F4EEDC"),v(276,"#C8282E"),e.strokeStyle=D,e.lineWidth=2,e.strokeRect(64,266,128,15),e.fillStyle="#E0B040",e.beginPath(),e.ellipse(150,274,7,9,0,0,7),e.fill(),e.stroke(),e.strokeStyle="#E0B040",e.lineWidth=2.2;for(let _ of[-3,0,3])e.beginPath(),e.moveTo(150+_,282),e.lineTo(152+_*1.6,300),e.stroke()}else t.outfit==="cadet"?(e.fillStyle="#5A3A22",e.fillRect(64,268,128,11),e.strokeStyle=D,e.lineWidth=2,e.strokeRect(64,268,128,11),e.fillStyle="#D8B050",e.fillRect(122,266,14,15),e.strokeRect(122,266,14,15),e.strokeStyle="rgba(255,255,255,0.45)",e.lineWidth=1.2,e.setLineDash([3,3]),e.beginPath(),e.moveTo(66,271),e.lineTo(120,271),e.moveTo(138,271),e.lineTo(190,271),e.stroke(),e.setLineDash([])):!t.outfit&&t.robe&&(e.fillStyle="#EDE2CC",e.beginPath(),e.moveTo(100,224),e.lineTo(156,224),e.lineTo(166,300),e.lineTo(90,300),e.closePath(),e.fill(),e.strokeStyle=D,e.lineWidth=2.5,e.stroke(),e.strokeStyle="rgba(120,90,60,0.6)",e.lineWidth=1.4,e.setLineDash([4,3]),e.beginPath(),e.moveTo(104,230),e.lineTo(152,230),e.stroke(),e.setLineDash([]),e.strokeStyle=D,e.lineWidth=2,e.strokeRect(112,254,22,16))}if(n){let v=rl.x*(t.shadeSide??1),_=e.createLinearGradient(128-56*v,250-64*rl.y,128+56*v,250+64*rl.y);_.addColorStop(0,"#FFFFFF"),_.addColorStop(.45,"#FFFFFF"),_.addColorStop(1,"rgb(168,172,180)"),e.globalCompositeOperation="multiply",e.fillStyle=_,e.fillRect(60,180,140,140),e.globalCompositeOperation="source-over"}if(e.restore(),t.starry){e.save(),Io(e,t),e.clip(),e.fillStyle="rgba(255,255,255,0.85)";for(let[v,_]of[[92,214],[160,220],[120,262],[88,288],[168,280],[140,300]])Fr(e,v,_,7);e.restore()}if(e.strokeStyle=D,e.lineWidth=n?7:8,n?Lh(e,()=>Io(e,t),8.5):(Io(e,t),e.stroke()),t.outfit==="lady"){e.fillStyle=t.coat,e.strokeStyle=D,e.lineWidth=5,e.beginPath(),e.moveTo(70,262),e.quadraticCurveTo(128,274,186,262),e.lineTo(198,300),e.quadraticCurveTo(128,314,58,300),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="rgba(0,0,0,0.25)",e.lineWidth=2.5;for(let v of[-36,0,36])e.beginPath(),e.moveTo(128+v*.9,274),e.lineTo(128+v*1.2,306),e.stroke()}if(Po(t)&&!t.back&&Th(e,t,D),t.mounted&&xh(e,t,D,t.seatDir??1),t.outfit==="corsican"&&!t.back){for(let[b,M]of[[88,-1],[168,1]]){e.fillStyle="#FBF6EA",e.strokeStyle=D,e.lineWidth=4,e.beginPath(),e.ellipse(b,212,15,13,M*.4,0,7),e.fill(),e.stroke(),e.strokeStyle="rgba(120,100,80,0.5)",e.lineWidth=1.4;for(let T of[-5,0,5])e.beginPath(),e.moveTo(b+T,202),e.lineTo(b+T*1.3,222),e.stroke()}let v=()=>{e.beginPath(),e.moveTo(98,270),e.lineTo(158,270),e.lineTo(172,346),e.lineTo(84,346),e.closePath()};e.fillStyle="#F2EBDC",v(),e.fill(),e.save(),v(),e.clip(),e.fillStyle="rgba(150,120,80,0.10)";for(let b=272;b<346;b+=4)e.fillRect(80,b,100,1.2);e.fillStyle="#2E5A9A",e.fillRect(80,324,100,9),e.fillStyle="#C8282E";for(let b=84;b<178;b+=9)e.beginPath(),e.moveTo(b,328.5),e.lineTo(b+3,325),e.lineTo(b+6,328.5),e.lineTo(b+3,332),e.closePath(),e.fill();let _=e.createLinearGradient(84,0,172,0);_.addColorStop(0,"rgba(0,0,0,0)"),_.addColorStop(.6,"rgba(0,0,0,0)"),_.addColorStop(1,"rgba(60,50,70,0.28)"),e.fillStyle=_,e.fillRect(80,268,100,80),e.restore(),e.strokeStyle=D,e.lineWidth=3,v(),e.stroke(),e.fillStyle="#FBF8F0";for(let b=87;b<170;b+=10)e.beginPath(),e.arc(b+5,347,5,0,Math.PI),e.fill(),e.lineWidth=1.6,e.stroke();e.fillStyle="#F2EBDC",e.lineWidth=2.4,e.beginPath(),e.roundRect(134,286,22,20,4),e.fill(),e.stroke(),e.fillStyle="#C8282E";for(let b=0;b<5;b++){let M=b*1.257;e.beginPath(),e.arc(145+Math.cos(M)*3.5,296+Math.sin(M)*3.5,2.6,0,7),e.fill()}e.fillStyle="#F2C040",e.beginPath(),e.arc(145,296,2,0,7),e.fill(),e.strokeStyle="#8A1E26",e.lineWidth=5,e.beginPath(),e.moveTo(70,270),e.quadraticCurveTo(128,278,186,270),e.stroke(),e.fillStyle="#8A1E26",e.strokeStyle=D,e.lineWidth=2;for(let b of[-1,1])e.beginPath(),e.ellipse(178+b*7,272,7,4.5,b*.5,0,7),e.fill(),e.stroke();e.lineWidth=4,e.strokeStyle="#8A1E26",e.beginPath(),e.moveTo(178,274),e.quadraticCurveTo(182,290,176,304),e.moveTo(178,274),e.quadraticCurveTo(188,288,190,300),e.stroke(),e.fillStyle="#E0503A",e.strokeStyle=D,e.lineWidth=1.2;for(let b=0;b<=10;b++){let M=b/10,T=104+M*48,w=190+Math.sin(M*Math.PI)*11;e.beginPath(),e.arc(T,w,3.2,0,7),e.fill(),e.stroke()}e.fillStyle="#E0B040",e.fillRect(126.5,202,3,11),e.fillRect(123,205,10,3)}if(t.epaulettes&&!t.back)for(let v of[-1,1]){let _=128+v*40;e.strokeStyle=t.epaulettes,e.lineWidth=3.2;for(let b=-4;b<=4;b++)e.beginPath(),e.moveTo(_+b*4.5,196),e.lineTo(_+b*5.2,216),e.stroke();e.fillStyle=t.epaulettes,e.strokeStyle=D,e.lineWidth=4,e.beginPath(),e.ellipse(_,192,24,10,v*.12,0,7),e.fill(),e.stroke(),e.lineWidth=2,e.beginPath(),e.moveTo(_-22,214),e.lineTo(_+22,214),e.stroke()}if(t.blanket){e.fillStyle=t.blanket,e.lineWidth=7,e.beginPath(),e.moveTo(52,206),e.quadraticCurveTo(128,188,204,206),e.lineTo(212,384),e.quadraticCurveTo(128,396,44,384),e.closePath(),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.9)";for(let v=0;v<14;v++)Fr(e,66+v*47%130,226+Math.floor(v/3)*34+v%2*10,7);e.fillStyle="#C9463D",e.fillRect(48,360,162,12)}if(t.scarf){e.fillStyle=t.scarf,e.strokeStyle=D,e.lineWidth=6,e.beginPath(),e.ellipse(128,194,52,16,0,0,Math.PI*2),e.fill(),e.stroke(),e.beginPath(),e.moveTo(150,200),e.lineTo(172,262),e.lineTo(150,268),e.lineTo(134,206),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="rgba(0,0,0,0.22)",e.lineWidth=3;for(let v of[-30,-12,6,24])e.beginPath(),e.moveTo(128+v,182),e.lineTo(128+v+4,206),e.stroke();e.beginPath(),e.moveTo(152,238),e.lineTo(168,234),e.moveTo(156,252),e.lineTo(170,250),e.stroke(),e.strokeStyle=D}t.bowtie&&!t.back&&(e.fillStyle=t.bowtie,e.strokeStyle=D,e.lineWidth=5,e.beginPath(),e.moveTo(128,196),e.lineTo(96,180),e.lineTo(96,214),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(128,196),e.lineTo(160,180),e.lineTo(160,214),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.roundRect(120,187,16,18,4),e.fill(),e.stroke()),gh=t.paddleTxt??"",zh=t.paddleCol??"#C8392F",Wh=t.paddleCol??"#2A1C12",sl=t.signTxt??"",Do=t.stamp??0,Hi=t.paperTxt??"",Oh=t.paperHead??"",t.back||([l,h,u,f]=hh(e,t,l,h,u,f,D)),t.propR&&t.propR!=="none"&&t.propR!=="sign"&&t.propR!=="scroll"&&ko(e,t.propR,u,f,1),t.propL&&t.propL!=="none"&&t.propL!=="sign"&&t.propL!=="scroll"&&ko(e,t.propL,l,h,-1),t.paintLeftProp?.(e,l,h);for(let[v,_]of[[l,h],[u,f]])e.fillStyle=D,e.beginPath(),e.arc(v,_,11,0,Math.PI*2),e.fill();t.hat==="hood"&&!t.back&&(e.fillStyle=t.hatCol??"#E3A72F",e.strokeStyle=D,e.lineWidth=7,e.beginPath(),e.moveTo(62,200),e.quadraticCurveTo(128,168,194,200),e.lineTo(206,236),e.lineTo(184,226),e.lineTo(166,244),e.lineTo(146,228),e.lineTo(128,246),e.lineTo(110,228),e.lineTo(90,244),e.lineTo(72,226),e.lineTo(50,236),e.closePath(),e.fill(),e.stroke()),t.collar&&!t.back&&(e.fillStyle="#FBF6EA",e.strokeStyle=D,e.lineWidth=5,e.beginPath(),e.roundRect(108,184,40,18,6),e.fill(),e.stroke());let y=128,S=112,d=80,p=()=>{e.translate(128+(t.headDX??0),190+(t.headDY??0)),e.rotate(t.headRot??0),e.translate(-128,-190)};if(e.save(),p(),t.beard&&t.beardStyle==="chin"&&!t.back&&Ch(e,t,y,S,d,D),t.braids&&!t.back&&Mh(e,t,y,S,D),n&&Nh&&(e.save(),e.filter=`blur(${.04*d}px)`,e.fillStyle="rgba(26,16,16,0.25)",tn(e,t,y,S,d,1.08),e.fill(),e.restore()),t.bigEars&&!t.back)for(let v of[-1,1]){let _=y+v*(t.headShape==="kim"?90:78),b=S+(t.headShape==="kim"?2:10);e.fillStyle="#F3ECE8",e.strokeStyle=D,e.lineWidth=6.5,e.beginPath(),e.ellipse(_,b,14,23,v*.16,0,7),e.fill(),e.stroke(),e.lineWidth=3.5,e.beginPath(),e.arc(_+v*2,b,8,v>0?-1.2:Math.PI-1.2,v>0?1.2:Math.PI+1.2),e.stroke()}if(n&&!t.tint){e.fillStyle="#FCF9F4",tn(e,t,y,S,d),e.fill(),e.save(),tn(e,t,y,S,d),e.clip();let v=t.shadeSide??1;e.fillStyle="#E2D3DB",e.fillRect(y-d*1.4,S-d*1.4,d*2.8,d*2.8),e.filter=`blur(${Math.round(d*.16)}px)`,e.fillStyle="#FCF9F4",tn(e,t,y-v*.36*d,S-.2*d,d*1),e.fill(),e.filter="none";let _=y-v*.12*d,b=S-.32*d,M=e.createRadialGradient(_,b,.78*d,_,b,1.32*d);M.addColorStop(0,"rgba(226,214,212,0)"),M.addColorStop(1,"rgba(214,200,200,0.6)"),e.fillStyle=M,e.fillRect(y-d*1.3,S-d*1.2,d*2.6,d*2.4),e.restore()}else{let v=e.createRadialGradient(y-26,S-30,10,y,S,d);v.addColorStop(0,t.tint?"#c7a0dc":"#FFFCF4"),v.addColorStop(1,t.tint??"#E6D9BE"),e.fillStyle=v,e.beginPath(),n?tn(e,t,y,S,d):e.arc(y,S,d,0,Math.PI*2),e.fill()}if(t.beard&&t.beardStyle!=="chin"&&t.beardStyle!=="stache"&&(e.save(),tn(e,t,y,S,d-3),e.clip(),e.fillStyle=t.beard,e.beginPath(),e.moveTo(y-78,S+4),e.quadraticCurveTo(y-70,S+96,y,S+100),e.quadraticCurveTo(y+70,S+96,y+78,S+4),e.quadraticCurveTo(y+40,S+30,y+22,S+30),e.quadraticCurveTo(y,S+22,y-22,S+30),e.quadraticCurveTo(y-40,S+30,y-78,S+4),e.fill(),e.fillStyle=t.tint??(n?"#F6F0EE":"#F1E6CF"),e.beginPath(),e.ellipse(y,S+50,26,14,0,0,7),e.fill(),e.restore()),t.chops&&(e.save(),tn(e,t,y,S,d-3),e.clip(),e.fillStyle="#5a3d29",e.beginPath(),e.ellipse(y-66,S+22,18,40,.2,0,7),e.ellipse(y+66,S+22,18,40,-.2,0,7),e.fill(),e.restore()),t.hairStyle&&!t.back&&Am(e,t,y,S,d),e.strokeStyle=D,n?Lh(e,()=>tn(e,t,y,S,d),8):(e.lineWidth=9,e.beginPath(),e.arc(y,S,d,0,Math.PI*2),e.stroke()),t.back){if(t.hair==="albert"){let v=Dh(t,y,S);Fh(e,[v.back,v.front],t,t.hairPh??0);let _=S-4-(t.float??0)*8;if(e.fillStyle=t.tint??Vh,e.strokeStyle=D,e.lineWidth=9,e.beginPath(),e.arc(y,_,84,0,7),e.fill(),e.stroke(),!t.tint){e.fillStyle=ll,e.beginPath(),e.arc(y-8,_-14,64,0,7),e.fill(),e.strokeStyle="rgba(130,140,155,0.6)",e.lineWidth=2.6;for(let b=0;b<9;b++){let M=-Math.PI*.95+b*.24;e.beginPath(),e.moveTo(y+Math.cos(M)*14,_+30+Math.sin(M)*10),e.quadraticCurveTo(y+Math.cos(M)*50+8,_+Math.sin(M)*50,y+Math.cos(M)*78,_+Math.sin(M)*74),e.stroke()}}}}else{if(Cm(e,t,y,S,i),t.earrings){e.strokeStyle="#E0B040",e.lineWidth=3.4;for(let v of[-1,1])e.beginPath(),e.arc(y+v*79,S+26,6.5,0,7),e.stroke();e.strokeStyle=D}t.hair==="albert"&&Mm(e,t,y,S)}if(t.tufts){e.fillStyle=t.tufts,e.strokeStyle=D,e.lineWidth=5;for(let v of[-1,1])e.beginPath(),e.ellipse(y+v*74,S-22,16,26,v*.35,0,7),e.fill(),e.stroke()}if(e.save(),e.translate(0,-(t.hatLift??0)),e.rotate((t.hatLift??0)*.002),Rm(e,t,y,S),e.restore(),t.tearDrops){e.fillStyle="#7EC8F0",e.strokeStyle=D,e.lineWidth=3.5;for(let v of[-1,1])for(let _=0;_<3;_++){let b=128+v*(52+_*22),M=96+_*10-t.tearDrops%1*16;e.beginPath(),e.moveTo(b,M-10),e.quadraticCurveTo(b+v*10,M+6,b,M+9),e.quadraticCurveTo(b-v*10,M+6,b,M-10),e.fill(),e.stroke()}}if(t.beans){let v=Math.round(6+10*Math.min(1,t.beans));for(let _=0;_<v;_++){let b=_*2.39996,M=12+_*37%52,T=128+Math.cos(b)*M,w=112+Math.sin(b)*M*.8+8;e.fillStyle="#B8471E",e.beginPath(),e.ellipse(T,w,7+_%3*2,5+_%2*2,b,0,7),e.fill(),e.fillStyle="#E8B070",e.strokeStyle=D,e.lineWidth=1.6,e.beginPath(),e.ellipse(T+1,w-1,4.2,2.8,b+.5,0,7),e.fill(),e.stroke()}e.strokeStyle=D}if(t.sweat&&(e.fillStyle="#9ed2ef",e.strokeStyle=D,e.lineWidth=4,e.beginPath(),e.moveTo(206,54),e.quadraticCurveTo(222,82,206,90),e.quadraticCurveTo(190,82,206,54),e.fill(),e.stroke()),e.restore(),t.handFront&&!t.back){e.strokeStyle=D,e.lineWidth=Dt==="locked"?8.5:7;let[v,_]=il(e,166,220,t.armR,80,t.bendR??20);t.propR&&t.propR!=="none"&&ko(e,t.propR,v,_,1),e.fillStyle=D,e.beginPath(),e.arc(v,_,11,0,Math.PI*2),e.fill()}if(t.soot&&!t.back){e.fillStyle="rgba(40,34,30,0.35)";for(let[v,_,b]of[[92,140,14],[160,92,10],[150,150,8],[104,70,7]])e.beginPath(),e.arc(v,_,b,0,7),e.fill()}if(t.lump&&(e.fillStyle="#B04A4A",e.strokeStyle=D,e.lineWidth=5,e.beginPath(),e.arc(70,222,15*t.lump,0,7),e.fill(),e.stroke(),e.fillStyle="rgba(255,220,220,0.5)",e.beginPath(),e.arc(66,217,5*t.lump,0,7),e.fill()),t.itch!==void 0){let v=Math.sin(t.itch)*5;e.strokeStyle=D,e.lineWidth=4;for(let[_,b,M]of[[-22,-6,-.6],[22,-10,.6],[0,-26,0]])e.save(),e.translate(u+_+v,f+b),e.rotate(M),e.beginPath(),e.moveTo(-6,0),e.lineTo(6,0),e.stroke(),e.restore()}if(t.propR==="juniper"||t.propL==="juniper"){let[v,_]=t.propR==="juniper"?[u,f]:[l,h],b=t.smokePh??0;e.strokeStyle="rgba(60,60,70,0.5)",e.lineWidth=3;for(let M=0;M<5;M++){let T=(b*.6+M/5)%1,w=10+T*22;e.fillStyle=`rgba(205,210,215,${.75*(1-T)})`,e.beginPath(),e.arc(v+Math.sin(T*7+M)*14,_-70-T*150,w,0,7),e.fill(),e.stroke()}}if(t.steam){e.fillStyle="#ffffff",e.strokeStyle=D,e.lineWidth=4;for(let[v,_,b]of[[30,30,18],[50,12,13],[226,30,18],[206,12,13]])e.beginPath(),e.arc(v,_,b,0,Math.PI*2),e.fill(),e.stroke()}if(t.sand){let v=t.sand;e.fillStyle="#E4D6B4",e.strokeStyle=D,e.lineWidth=3,e.beginPath(),e.ellipse(y+6,S-100,40*v,16*v,.05,Math.PI,0),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#D9C9A2";for(let _=0;_<16;_++){let b=nn(_*3.1)*2-1;e.beginPath(),e.arc(y+b*92,S-70+nn(_*7.7)*16+(_>10?110:0),3+nn(_)*3,0,7),e.fill()}}if(t.dizzy!==void 0){e.fillStyle="#F6CF4A",e.strokeStyle=D,e.lineWidth=3;for(let v=0;v<3;v++){let _=t.dizzy+v*Math.PI*2/3,b=y+Math.cos(_)*84,M=S-112+Math.sin(_)*16;Fr(e,b,M,15),e.stroke()}}for(let[v,_,b,M]of[[t.propR,u,f,1],[t.propL,l,h,-1]])v!=="sign"&&v!=="scroll"||(ko(e,v,_,b,M),e.fillStyle=D,e.beginPath(),e.arc(_,b,11,0,Math.PI*2),e.fill());e.restore()}var Ke=(e,t)=>{let n=parseInt(e.slice(1,7),16),i=r=>Math.max(0,Math.min(255,Math.round(r*t))).toString(16).padStart(2,"0");return"#"+i(n>>16)+i(n>>8&255)+i(n&255)};function Am(e,t,n,i,r){if(e.save(),tn(e,t,n,i,r-1),e.clip(),t.hairStyle==="swept"){let s=()=>{e.moveTo(n-90,i+2),e.lineTo(n-76,i-10),e.quadraticCurveTo(n-70,i-48,n-46,i-57),e.quadraticCurveTo(n-24,i-68,n-2,i-64),e.quadraticCurveTo(n+22,i-70,n+46,i-58),e.quadraticCurveTo(n+70,i-48,n+76,i-10),e.lineTo(n+90,i+2)};e.fillStyle=t.hairCol??"#D8DAE0",e.beginPath(),s(),e.lineTo(n+90,i-120),e.lineTo(n-90,i-120),e.closePath(),e.fill();for(let o of[-1,1])e.beginPath(),e.ellipse(n+o*80,i-2,16,34,0,0,7),e.fill();e.strokeStyle="#9EA2AE",e.lineWidth=2.6;for(let[o,a,c,l,h,u]of[[-40,-58,-34,-70,-18,-80],[-14,-64,-8,-74,10,-84],[12,-64,20,-74,36,-82],[36,-58,46,-66,58,-74],[-62,-44,-64,-58,-54,-70],[62,-44,66,-56,64,-68]])e.beginPath(),e.moveTo(n+o,i+a),e.quadraticCurveTo(n+c,i+l,n+h,i+u),e.stroke();e.strokeStyle=D,e.lineWidth=3.6,e.beginPath(),s(),e.stroke()}else if(t.hairStyle==="side"){let s=t.hairCol??"#1E1A1C",o=()=>{e.moveTo(n-92,i+4),e.lineTo(n-84,i-30),e.quadraticCurveTo(n-72,i-44,n-52,i-46),e.quadraticCurveTo(n-10,i-50,n+30,i-64),e.quadraticCurveTo(n+62,i-58,n+80,i-34),e.lineTo(n+92,i+4)};e.fillStyle=s,e.beginPath(),o(),e.lineTo(n+92,i-130),e.lineTo(n-92,i-130),e.closePath(),e.fill();for(let a of[-1,1])e.beginPath(),e.ellipse(n+a*86,i-8,10,22,0,0,7),e.fill();e.strokeStyle=Ke(s,2.2),e.lineWidth=2.6;for(let[a,c,l,h,u,f]of[[24,-70,-8,-62,-48,-52],[20,-80,-14,-72,-58,-62],[36,-82,52,-76,64,-60],[12,-92,-20,-86,-50,-76]])e.beginPath(),e.moveTo(n+a,i+c),e.quadraticCurveTo(n+l,i+h,n+u,i+f),e.stroke();e.strokeStyle="#F2E8DA",e.lineWidth=2,e.beginPath(),e.moveTo(n+30,i-66),e.lineTo(n+34,i-100),e.stroke(),e.strokeStyle=D,e.lineWidth=3.6,e.beginPath(),o(),e.stroke()}else if(t.hairStyle==="forelock"||t.hairStyle==="curls"||t.hairStyle==="bun"){let s=t.hairCol??"#3A2A22";e.fillStyle=s,e.beginPath(),e.moveTo(n-92,i+6),e.lineTo(n-80,i-36),e.quadraticCurveTo(n-50,i-58,n-16,i-56),e.quadraticCurveTo(n+2,i-46,n+12,i-58),e.quadraticCurveTo(n+52,i-62,n+80,i-36),e.lineTo(n+92,i+6),e.lineTo(n+92,i-130),e.lineTo(n-92,i-130),e.closePath(),e.fill();for(let o of[-1,1])e.beginPath(),e.ellipse(n+o*84,i-6,12,26,0,0,7),e.fill();if(e.strokeStyle=Ke(s,1.8),e.lineWidth=3,t.hairStyle==="forelock"&&(e.beginPath(),e.moveTo(n-8,i-56),e.quadraticCurveTo(n+10,i-44,n-4,i-36),e.stroke()),t.hairStyle==="curls")for(let o of[-56,-24,14,46])e.beginPath(),e.arc(n+o,i-60,9,.3,4.2),e.stroke();t.hairStyle==="bun"&&(e.beginPath(),e.moveTo(n,i-80),e.lineTo(n,i-56),e.stroke()),e.strokeStyle=D,e.lineWidth=3.4,e.beginPath(),e.moveTo(n-80,i-36),e.quadraticCurveTo(n-50,i-58,n-16,i-56),e.quadraticCurveTo(n+2,i-46,n+12,i-58),e.quadraticCurveTo(n+52,i-62,n+80,i-36),e.stroke(),t.hairStyle==="forelock"&&(e.fillStyle=s,e.beginPath(),e.moveTo(n-14,i-56),e.quadraticCurveTo(n+12,i-50,n+4,i-34),e.quadraticCurveTo(n-4,i-44,n-14,i-56),e.fill(),e.lineWidth=3,e.stroke()),e.restore(),t.hairStyle==="bun"&&(e.fillStyle=t.hairCol??"#3A2A22",e.strokeStyle=D,e.lineWidth=5,e.beginPath(),e.arc(n+6,i-84,24,0,7),e.fill(),e.stroke());return}else{let s=()=>{e.moveTo(n-90,i-6),e.lineTo(n-76,i-10),e.quadraticCurveTo(n-70,i-40,n-30,i-42),e.lineTo(n-14,i-52),e.quadraticCurveTo(n+50,i-50,n+74,i-12),e.lineTo(n+90,i-6)};e.fillStyle=t.hairCol??"#1E1B22",e.beginPath(),s(),e.lineTo(n+90,i-120),e.lineTo(n-90,i-120),e.closePath(),e.fill(),e.strokeStyle="#6C6A78",e.lineWidth=5,e.beginPath(),e.arc(n+14,i-26,46,-2.5,-1.45),e.stroke(),e.strokeStyle="#0C0A0E",e.lineWidth=3,e.beginPath(),e.moveTo(n-14,i-52),e.quadraticCurveTo(n-20,i-70,n-10,i-84),e.stroke(),e.strokeStyle=D,e.lineWidth=3.6,e.beginPath(),s(),e.stroke()}e.restore()}function Cm(e,t,n,i,r){let s=(t.look??0)*7,o=n+r*24,a=Dt==="locked",c=t.glasses?28:24,l=a?[o-c+r*5,o+c-r*5]:[o-28+r*6,o+28-r*6],h=a?i-(t.glasses?9:11):i+2;if(t.blush){e.fillStyle="rgba(232,128,110,0.28)";for(let d of l)e.beginPath(),e.arc(d+(d<o?-16:16),h+26,13,0,7),e.fill()}if(t.bags){e.strokeStyle="rgba(26,23,20,0.32)",e.lineWidth=3.5;for(let d of[-52,-42])e.beginPath(),e.moveTo(o-30,i+d+3),e.quadraticCurveTo(o,i+d-4,o+30,i+d+3),e.stroke();for(let d of l)e.beginPath(),e.arc(d,h+9,12,Math.PI*.2,Math.PI*.8),e.stroke()}e.lineWidth=6,e.fillStyle=D,e.strokeStyle=D;for(let d of l){if(t.eyes==="dot"&&a?(e.beginPath(),e.ellipse(d+s,h+2,10.2,13.6,0,0,Math.PI*2),e.fill(),e.fillStyle="#FFFFFF",e.beginPath(),e.arc(d+s+3,h-3,2.6,0,7),e.fill(),e.fillStyle=D):t.eyes==="dot"&&(e.beginPath(),e.arc(d+s,h,t.bags?8.5:7.5,0,Math.PI*2),e.fill(),t.bags&&(e.fillStyle="#fff",e.beginPath(),e.arc(d+s+2.5,h-3,2.6,0,7),e.fill(),e.fillStyle=D)),t.eyes==="ring"&&a?(e.fillStyle="#fff",e.beginPath(),e.arc(d,h,19.5,0,Math.PI*2),e.fill(),e.lineWidth=4.5,e.stroke(),e.fillStyle=D,e.beginPath(),e.arc(d+s*.8,h,5.6,0,Math.PI*2),e.fill()):t.eyes==="ring"&&(e.fillStyle="#fff",e.beginPath(),e.arc(d,h,16,0,Math.PI*2),e.fill(),e.lineWidth=5,e.stroke(),e.fillStyle=D,e.beginPath(),e.arc(d+s*.8,h,6,0,Math.PI*2),e.fill()),t.eyes==="half"&&a){let p=d<o?-1.5:1.5;e.beginPath(),e.ellipse(d+s*.5+p,h-7,12.4,16.5,0,0,Math.PI),e.fill()}else t.eyes==="half"&&(e.beginPath(),e.arc(d+s,h+2,9,0,Math.PI),e.fill(),e.lineWidth=6,e.beginPath(),e.moveTo(d-13,h),e.lineTo(d+13,h),e.stroke());if(t.eyes==="arc"&&(e.lineWidth=7.5,e.lineCap="round",e.beginPath(),e.arc(d,h+7,12.5,Math.PI*1.1,Math.PI*1.9),e.stroke(),e.lineCap="butt"),t.eyes==="line"){e.lineWidth=a?7.5:6;let p=a?15:10;e.beginPath(),e.moveTo(d-p,h),e.lineTo(d+p,h),e.stroke()}if(t.eyes==="shut"){let p=d<o?1:-1;e.lineWidth=7.5,e.lineJoin="round",e.lineCap="round",e.beginPath(),e.moveTo(d-p*11,h-9),e.lineTo(d+p*7,h),e.lineTo(d-p*11,h+9),e.stroke(),e.lineJoin="miter",e.lineCap="butt"}t.eyes==="sparkle"&&(e.fillStyle="#E8B84A",Fr(e,d+s*.5,h,15),e.lineWidth=4,e.stroke(),e.fillStyle="#FFF6D0",e.beginPath(),e.arc(d+s*.5-3,h-4,3.2,0,7),e.fill(),e.fillStyle=D),t.eyes==="wedge"&&((d<o?1:-1)>0?(e.beginPath(),e.ellipse(d+s,h+2,10.2,13.6,0,0,Math.PI*2),e.fill()):(e.lineWidth=7.5,e.lineCap="round",e.beginPath(),e.moveTo(d-13,h-5),e.lineTo(d+2,h+1),e.lineTo(d-13,h+7),e.stroke(),e.lineCap="butt"))}if(t.glasses){for(let d of l)e.fillStyle="rgba(205,228,242,0.2)",e.beginPath(),e.roundRect(d-23,h-22,46,37,10),e.fill(),e.strokeStyle=D,e.lineWidth=4,e.stroke(),e.lineWidth=10,e.beginPath(),e.moveTo(d-22,h-17),e.quadraticCurveTo(d,h-25,d+22,h-17),e.stroke(),e.strokeStyle="#FFFFFF",e.lineWidth=3,e.beginPath(),e.moveTo(d-15,h+4),e.lineTo(d-9,h-3),e.stroke();e.strokeStyle=D,e.lineWidth=5,e.beginPath(),e.moveTo(l[0]+22,h-12),e.quadraticCurveTo(o,h-17,l[1]-22,h-12),e.stroke(),e.lineWidth=4.5;for(let d of[-1,1])e.beginPath(),e.moveTo(o+d*51,h-15),e.lineTo(o+d*74,h-10),e.stroke()}if(ch(e,t,l,h,D),t.specs){e.strokeStyle="#3b3326",e.lineWidth=4;for(let d of l)e.beginPath(),e.arc(d,h,19,0,Math.PI*2),e.stroke();e.beginPath(),e.moveTo(l[0]+19,h-2),e.quadraticCurveTo(o,h-10,l[1]-19,h-2),e.stroke(),e.strokeStyle=D}let u=a&&t.glasses?t.eyes==="ring"?h-38:h-33:a?t.eyes==="ring"?h-32:t.eyes==="half"?h-15:t.eyes==="sparkle"?h-26:h-24:t.eyes==="ring"?h-30:h-26,f=a?18:0,m=d=>a?d===0?[l[0]-f,u-t.brow*9,l[0]+f,u+t.brow*9]:[l[1]-f,u+t.brow*9,l[1]+f,u-t.brow*9]:d===0?[l[0]-17,u-t.brow*8,l[0]+14,u+t.brow*8]:[l[1]-14,u+t.brow*8,l[1]+17,u-t.brow*8];if(t.browCol)for(let d=0;d<2;d++){let[p,v,_,b]=m(d),M=d===0?p:_,T=d===0?v:b,w=d===0?-1:1;for(let[P,x]of[[19,D],[11,t.browCol]])e.strokeStyle=x,e.lineWidth=P,e.beginPath(),e.moveTo(p,v),e.quadraticCurveTo((p+_)/2,Math.min(v,b)-7,_,b),e.stroke(),e.beginPath(),e.moveTo(M,T),e.lineTo(M+w*9,T-9),e.stroke()}else if(a)for(let d=0;d<2;d++){let p=l[d]+(d===0?-3:3),v=d===0?-1:1,_=21,b=T=>-3.2*Math.sin(Math.PI*T)-v*(T-.5)*t.brow*30,M=T=>(2.2+9.4*Math.pow(Math.sin(Math.PI*T),.7))*(t.glasses?1.2:1);e.fillStyle=D,e.beginPath();for(let T=0;T<=20;T++){let w=T/20;e.lineTo(p-_+2*_*w,u+b(w)-M(w)/2)}for(let T=20;T>=0;T--){let w=T/20;e.lineTo(p-_+2*_*w,u+b(w)+M(w)/2)}e.closePath(),e.fill()}else{e.lineWidth=a?11:9,e.strokeStyle=D;let[d,p,v,_]=m(0),[b,M,T,w]=m(1);e.beginPath(),e.moveTo(d,p),e.lineTo(v,_),e.moveTo(b,M),e.lineTo(T,w),e.stroke()}if(t.nose){let d=o+r*14;e.strokeStyle=D,e.lineWidth=5,e.beginPath(),e.moveTo(d-3,i+6),e.quadraticCurveTo(d-14,i+26,d-2,i+27),e.quadraticCurveTo(d+10,i+28,d+9,i+19),e.stroke()}t.mustache&&!t.walrus&&(e.fillStyle=t.beard??D,e.strokeStyle=D,e.lineWidth=3,e.beginPath(),e.ellipse(o-15,i+34,18,7,.25,0,Math.PI*2),e.ellipse(o+15,i+34,18,7,-.25,0,Math.PI*2),e.fill(),e.stroke()),t.brush&&(e.fillStyle=t.beard??"#1E1A1C",e.strokeStyle=D,e.lineWidth=3,e.beginPath(),e.roundRect(o-12,i+6,24,12,2.5),e.fill(),e.stroke());let y=i+(t.walrus?60:t.brush?30:Dt==="locked"?24:50);e.lineWidth=6,e.strokeStyle=D;let S=Dt==="locked"?1.32:1;if(e.save(),e.translate(o,y),e.scale(S,S),e.translate(-o,-y),e.lineCap="round",wm(e,t,o,y),e.restore(),t.walrus){let d=o,p=i+36;e.beginPath(),e.moveTo(d,p-8),e.quadraticCurveTo(d-22,p-18,d-40,p-4),e.quadraticCurveTo(d-52,p+10,d-46,p+22),e.quadraticCurveTo(d-28,p+12,d-10,p+13),e.quadraticCurveTo(d,p+9,d+10,p+13),e.quadraticCurveTo(d+28,p+12,d+46,p+22),e.quadraticCurveTo(d+52,p+10,d+40,p-4),e.quadraticCurveTo(d+22,p-18,d,p-8),e.closePath(),e.fillStyle=t.tint?t.tint:ll,e.fill(),e.strokeStyle=D,e.lineWidth=5,e.stroke(),e.strokeStyle=xm,e.lineWidth=2.5;for(let v=-4;v<=4;v++){if(!v)continue;let _=d+v*9;e.beginPath(),e.moveTo(_,p-4+Math.abs(v)*.5),e.lineTo(_+v*1.6,p+9+Math.abs(v)*1.2),e.stroke()}}}function wm(e,t,n,i){switch(t.mouth){case"line":Dt==="locked"?(e.fillStyle=D,e.beginPath(),e.moveTo(n-14,i),e.quadraticCurveTo(n,i-5,n+14,i),e.quadraticCurveTo(n,i+9,n-14,i),e.fill()):(e.beginPath(),e.moveTo(n-14,i),e.lineTo(n+14,i),e.stroke());break;case"smirk":if(Dt==="locked"){e.save(),e.translate(n+7,i-1),e.rotate(-.38),e.fillStyle=D,e.beginPath(),e.moveTo(-10,0),e.quadraticCurveTo(0,-4,10,0),e.quadraticCurveTo(0,7,-10,0),e.fill(),e.restore();break}e.beginPath(),e.moveTo(n-16,i+2),e.quadraticCurveTo(n+4,i+6,n+20,i-8),e.stroke();break;case"o":e.fillStyle="#6A1E2C",e.beginPath(),e.ellipse(n,i+3,8.5,10.5,0,0,Math.PI*2),e.fill(),e.save(),e.clip(),e.fillStyle="#E0708A",e.beginPath(),e.ellipse(n,i+12,7,5,0,0,7),e.fill(),e.restore(),e.lineWidth=4.5,e.beginPath(),e.ellipse(n,i+3,8.5,10.5,0,0,Math.PI*2),e.stroke();break;case"open":e.fillStyle="#6A1E2C",e.beginPath(),e.ellipse(n,i+4,16,14,0,0,Math.PI*2),e.fill(),e.save(),e.clip(),e.fillStyle="#E0708A",e.beginPath(),e.ellipse(n+2,i+16,11,7,0,0,7),e.fill(),e.fillStyle="#FFFFFF",e.fillRect(n-12,i-12,24,6),e.restore(),e.lineWidth=4.5,e.beginPath(),e.ellipse(n,i+4,16,14,0,0,Math.PI*2),e.stroke();break;case"laughHold":e.fillStyle="#5a1f2a",e.beginPath(),e.ellipse(n,i+2,14,10,0,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=D,e.beginPath(),e.arc(n+18,i+4,13,0,7),e.fill();break;case"squiggle":e.beginPath(),e.moveTo(n-20,i);for(let r=0;r<5;r++)e.lineTo(n-20+(r+1)*8,i+(r%2?0:6));e.stroke();break;case"teeth":{e.fillStyle="#fff",e.beginPath(),e.roundRect(n-26,i-8,52,20,6),e.fill(),e.lineWidth=5,e.stroke(),e.lineWidth=3,e.beginPath(),e.moveTo(n-26,i+2),e.lineTo(n+26,i+2);for(let r=-2;r<=2;r++)e.moveTo(n+r*9,i-8),e.lineTo(n+r*9,i+12);e.stroke();break}case"grin":e.beginPath(),e.moveTo(n-24,i-6),e.quadraticCurveTo(n-2,i+16,n+24,i-10),e.stroke();break;case"smile":e.beginPath(),e.arc(n,i-10,18,Math.PI*.2,Math.PI*.8),e.stroke();break;case"yawn":e.fillStyle="#5a1f2a",e.beginPath(),e.ellipse(n,i+6,13,19,0,0,Math.PI*2),e.fill(),e.stroke();break;case"chew":{let r=t.chewPh??0,s=r*6;e.fillStyle="#F1E4CA",e.lineWidth=5;for(let o of[-1,1])e.beginPath(),e.arc(n+o*40,i-4,17+(o*r>0?3:0),0,7),e.fill(),e.stroke();e.lineWidth=6,e.beginPath(),e.moveTo(n-16+s,i+2),e.quadraticCurveTo(n+s,i+8-r*4,n+16+s,i+2),e.stroke();break}}}function Pm(e,t,n,i,r,s){let o=Hh[e.headShape??"round"],a=e.headTilt??0,c=Math.cos(r),l=Math.sin(r),h=o.rx*i*Math.sign(c)*Math.pow(Math.abs(c),2/o.n),u=o.ry*i*Math.sign(l)*Math.pow(Math.abs(l),2/o.n);return l<0?h*=1+o.top*-l:(u*=o.bot,h*=1-o.jaw*l),h*=s,u*=s,[t+h*Math.cos(a)-u*Math.sin(a),n+h*Math.sin(a)+u*Math.cos(a)]}function Uh(e,t,n,i,r,s,o,a){let l=[];for(let p=0;p<=48;p++)l.push(Pm(t,n,i,80,Math.PI+r-p/48*(Math.PI+2*r),s));let h=()=>{e.beginPath(),l.forEach(([p,v],_)=>_?e.lineTo(p,v):e.moveTo(p,v))};e.lineCap="round",e.lineJoin="round",e.strokeStyle=a,e.lineWidth=10.5,h(),e.stroke(),e.strokeStyle=o,e.lineWidth=6.5,h(),e.stroke(),e.strokeStyle="rgba(255,225,180,0.45)",e.lineWidth=1,e.setLineDash([2.5,2.5]),h(),e.stroke(),e.setLineDash([]);let u=Math.round(48*.2),[f,m]=l[u],[y,S]=l[u+1],d=Math.atan2(S-m,y-f);e.save(),e.translate(f,m),e.rotate(d),e.fillStyle="#C9A23A",e.strokeStyle=a,e.lineWidth=1.8,e.beginPath(),e.roundRect(-6,-6,12,12,2),e.fill(),e.stroke(),e.fillStyle=o,e.fillRect(-3.2,-3.2,6.4,6.4),e.strokeStyle="#F2D688",e.lineWidth=1,e.beginPath(),e.moveTo(0,-5),e.lineTo(0,5),e.stroke(),e.restore();for(let p of[0,48]){let[v,_]=l[p];e.fillStyle="#2A2016",e.beginPath(),e.arc(v,_,3,0,7),e.fill()}e.strokeStyle=a,e.lineCap="butt"}function Rm(e,t,n,i){let r=t.hatCol??"#22202a";if(e.lineWidth=7,e.strokeStyle=D,!Eh(e,t,n,i,D)&&!ph(e,t,n,i,D)&&!Rh(e,t,n,i,D)&&!lh(e,t,n,i,D,()=>tn(e,t,n,i,80))){if(t.hat==="kerchief"){let s=()=>{e.beginPath(),e.moveTo(n-84,i-14),e.bezierCurveTo(n-98,i-128,n+70,i-140,n+92,i-20),e.quadraticCurveTo(n+60,i-58,n+4,i-60),e.quadraticCurveTo(n-54,i-56,n-84,i-14),e.closePath()};for(let[c,l,h]of[[0,.18,52],[10,.5,44]])e.fillStyle=Ke(r,.82),e.strokeStyle=D,e.lineWidth=4.5,e.save(),e.translate(n+86+c*.4,i-12),e.rotate(l),e.beginPath(),e.moveTo(-7,0),e.quadraticCurveTo(-11,h*.55,-1,h),e.lineTo(9,h-5),e.quadraticCurveTo(9,h*.45,7,0),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="#FBF2DC",e.lineWidth=2,e.beginPath(),e.moveTo(-1,h-1),e.lineTo(9,h-6),e.stroke(),e.restore();e.fillStyle=r,s(),e.fill(),e.save(),s(),e.clip();let o=c=>{let l=Math.sin(c*91.7+13.1)*43758.5;return l-Math.floor(l)};e.fillStyle="#FBF2DC";for(let c=0;c<60;c++){let l=n-92+o(c)*184,h=i-130+o(c+50)*120;e.beginPath(),e.arc(l,h,2.2+o(c+9)*1.2,0,7),e.fill()}e.fillStyle="#8A2A22";for(let c=0;c<18;c++){let l=n-92+o(c+200)*184,h=i-130+o(c+260)*120;e.beginPath(),e.arc(l,h,3,0,7),e.fill()}e.strokeStyle=Ke(r,.68),e.lineWidth=3;for(let[c,l,h,u]of[[-52,-48,-40,-104],[-6,-60,6,-116],[44,-52,58,-100]])e.beginPath(),e.moveTo(n+c,i+l),e.quadraticCurveTo(n+(c+h)/2+9,i+(l+u)/2,n+h,i+u),e.stroke();let a=e.createLinearGradient(n-90,i-120,n+90,i);a.addColorStop(0,"rgba(255,240,210,0.12)"),a.addColorStop(.5,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(40,16,8,0.4)"),e.fillStyle=a,e.fillRect(n-100,i-150,200,150),e.restore(),e.strokeStyle=D,e.lineWidth=7,s(),e.stroke(),e.strokeStyle=Ke(r,.72),e.lineWidth=7,e.beginPath(),e.moveTo(n-80,i-18),e.quadraticCurveTo(n-52,i-54,n+4,i-56),e.quadraticCurveTo(n+58,i-54,n+86,i-24),e.stroke(),e.strokeStyle=D,e.lineWidth=2.5,e.beginPath(),e.moveTo(n-78,i-12),e.quadraticCurveTo(n-50,i-49,n+4,i-51),e.quadraticCurveTo(n+56,i-49,n+84,i-19),e.stroke(),e.fillStyle=r,e.lineWidth=4.5,e.beginPath(),e.ellipse(n+88,i-14,11,9,.3,0,7),e.fill(),e.stroke();return}if(t.hat==="bicorne"){let s=c=>{e.beginPath(),e.moveTo(n-120*c,i-44),e.quadraticCurveTo(n-74*c,i-150,n,i-152),e.quadraticCurveTo(n+74*c,i-150,n+120*c,i-44),e.quadraticCurveTo(n+62*c,i-70,n,i-64),e.quadraticCurveTo(n-62*c,i-70,n-120*c,i-44),e.closePath()};e.fillStyle=r,s(1),e.fill(),e.lineWidth=8,e.stroke(),e.strokeStyle="#5A5664",e.lineWidth=3.5,e.beginPath(),e.moveTo(n-104,i-54),e.quadraticCurveTo(n-66,i-138,n,i-140),e.quadraticCurveTo(n+66,i-138,n+104,i-54),e.stroke(),e.strokeStyle="rgba(0,0,0,0.5)",e.lineWidth=3,e.beginPath(),e.moveTo(n-4,i-140),e.lineTo(n-2,i-68),e.stroke();let o=n+58,a=i-92;e.strokeStyle="#E0B040",e.lineWidth=4,e.beginPath(),e.moveTo(o,a),e.lineTo(o+6,i-66),e.stroke(),e.strokeStyle=D,e.lineWidth=3;for(let[c,l]of[[17,"#C8282E"],[12,"#FBF7EE"],[6.5,"#2B4C9B"]])e.fillStyle=l,e.beginPath(),e.arc(o,a,c,0,7),e.fill(),c===17&&e.stroke();return}if(t.hat==="crown"){ol(e,n,i-54,.86);return}if(t.hat==="bearskin"){e.fillStyle=r,e.beginPath(),e.moveTo(n-78,i-40),e.quadraticCurveTo(n-92,i-140,n-64,i-186),e.quadraticCurveTo(n,i-214,n+64,i-186),e.quadraticCurveTo(n+92,i-140,n+78,i-40),e.quadraticCurveTo(n,i-58,n-78,i-40),e.closePath(),e.fill(),e.lineWidth=8,e.stroke(),e.strokeStyle="#4A4552",e.lineWidth=2.5;for(let s=0;s<24;s++){let o=n-64+s*37%128,a=i-70-s*53%128;e.beginPath(),e.arc(o,a,7,.2,2.4),e.stroke()}e.fillStyle="#D8A93A",e.strokeStyle=D,e.lineWidth=3.5,e.beginPath(),e.moveTo(n-32,i-50),e.lineTo(n+32,i-50),e.lineTo(n+24,i-98),e.quadraticCurveTo(n,i-112,n-24,i-98),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#9A6A1A",e.beginPath(),e.arc(n,i-76,9,0,7),e.fill(),e.strokeStyle="#FBF7EE",e.lineWidth=4,e.beginPath(),e.moveTo(n-72,i-112),e.quadraticCurveTo(n,i-90,n+72,i-120),e.stroke(),e.fillStyle="#C8282E",e.strokeStyle=D,e.lineWidth=4,e.beginPath(),e.ellipse(n-72,i-164,12,38,-.12,0,7),e.fill(),e.stroke();return}if(t.hat==="shako"){e.fillStyle=r,e.beginPath(),e.moveTo(n-56,i-50),e.lineTo(n-64,i-150),e.lineTo(n+64,i-150),e.lineTo(n+56,i-50),e.closePath(),e.fill(),e.lineWidth=7,e.stroke(),e.beginPath(),e.ellipse(n+8,i-50,70,12,.04,0,Math.PI),e.fill(),e.stroke(),e.fillStyle="#D8A93A",e.lineWidth=3.5,e.beginPath(),e.moveTo(n,i-128),e.lineTo(n+22,i-98),e.lineTo(n,i-66),e.lineTo(n-22,i-98),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#FBF7EE",e.fillRect(n-60,i-146,120,8),e.fillStyle="#C8282E",e.lineWidth=4,e.beginPath(),e.ellipse(n,i-166,16,14,0,0,7),e.fill(),e.stroke();return}if(t.hat==="mitre"){e.fillStyle="#FBF7EE",e.beginPath(),e.moveTo(n-62,i-48),e.lineTo(n-52,i-150),e.quadraticCurveTo(n-20,i-188,n,i-204),e.quadraticCurveTo(n+20,i-188,n+52,i-150),e.lineTo(n+62,i-48),e.quadraticCurveTo(n,i-60,n-62,i-48),e.closePath(),e.fill(),e.lineWidth=7,e.stroke(),e.fillStyle="#E0B040",e.lineWidth=3,e.beginPath(),e.rect(n-10,i-184,20,132),e.fill(),e.stroke(),e.beginPath(),e.moveTo(n-62,i-48),e.lineTo(n-60,i-72),e.quadraticCurveTo(n,i-84,n+60,i-72),e.lineTo(n+62,i-48),e.quadraticCurveTo(n,i-60,n-62,i-48),e.fill(),e.stroke(),e.fillStyle="#C8282E",e.fillRect(n-3,i-146,6,30),e.fillRect(n-11,i-136,22,6);return}if(t.hat==="adrian"){let s=Ke(r,.72),o=Ke(r,1.18);e.fillStyle=s,e.beginPath(),e.moveTo(n-106,i-60),e.quadraticCurveTo(n-60,i-74,n,i-72),e.quadraticCurveTo(n+60,i-74,n+108,i-58),e.quadraticCurveTo(n+60,i-46,n,i-50),e.quadraticCurveTo(n-60,i-47,n-106,i-60),e.closePath(),e.fill(),e.lineWidth=6,e.stroke();let a=()=>{e.beginPath(),e.moveTo(n-76,i-62),e.bezierCurveTo(n-80,i-150,n+80,i-150,n+76,i-62),e.quadraticCurveTo(n,i-70,n-76,i-62),e.closePath()};e.fillStyle=r,a(),e.fill(),e.save(),a(),e.clip();let c=e.createLinearGradient(n-70,i-140,n+70,i-60);if(c.addColorStop(0,"rgba(255,255,255,0.22)"),c.addColorStop(.5,"rgba(255,255,255,0)"),c.addColorStop(1,"rgba(10,16,30,0.35)"),e.fillStyle=c,e.fillRect(n-90,i-160,180,110),e.strokeStyle=s,e.lineWidth=3,e.beginPath(),e.moveTo(n-74,i-70),e.quadraticCurveTo(n,i-80,n+74,i-70),e.stroke(),e.restore(),e.lineWidth=6.5,a(),e.stroke(),e.fillStyle=o,e.lineWidth=4.5,e.beginPath(),e.moveTo(n-46,i-124),e.quadraticCurveTo(n-6,i-166,n+44,i-130),e.quadraticCurveTo(n-2,i-150,n-46,i-124),e.closePath(),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.5)",e.beginPath(),e.arc(n-18,i-146,2.5,0,7),e.arc(n+14,i-144,2.5,0,7),e.fill(),e.fillStyle=s,e.lineWidth=2.5,e.beginPath(),e.arc(n,i-96,9,0,7),e.fill(),e.stroke(),e.beginPath(),e.moveTo(n-7,i-102),e.quadraticCurveTo(n-10,i-116,n-3,i-122),e.quadraticCurveTo(n,i-112,n+2,i-124),e.quadraticCurveTo(n+10,i-114,n+7,i-102),e.closePath(),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.35)",e.beginPath(),e.arc(n-3,i-99,3,0,7),e.fill(),t.dent){e.fillStyle="#F2EEE6",e.beginPath(),e.ellipse(n+40,i-116,11,9,.3,0,7),e.fill(),e.fillStyle="#1A1416",e.beginPath(),e.ellipse(n+40,i-116,7.5,6,.3,0,7),e.fill(),e.strokeStyle="#E8ECF2",e.lineWidth=2.2;for(let l of[.2,1.6,2.7,4.1,5.3])e.beginPath(),e.moveTo(n+40+Math.cos(l)*9,i-116+Math.sin(l)*8),e.lineTo(n+40+Math.cos(l)*15,i-116+Math.sin(l)*13),e.stroke();e.strokeStyle=D}return}if(t.hat==="brodie"){let s=Ke(r,.7),o=Ke(r,1.2),a="#3A3830";t.back||(e.save(),tn(e,t,n,i,80),e.clip(),e.strokeStyle="#4A3020",e.lineWidth=9,e.beginPath(),e.ellipse(n,i-70,104,25,0,.12,Math.PI-.12),e.stroke(),e.strokeStyle="rgba(210,170,120,0.55)",e.lineWidth=1.1,e.setLineDash([3,3]),e.beginPath(),e.ellipse(n,i-70,104,23.5,0,.18,Math.PI-.18),e.stroke(),e.setLineDash([]),e.restore(),e.strokeStyle=D);let c=()=>{e.beginPath(),e.ellipse(n,i-70,122,26,0,0,Math.PI*2)};e.fillStyle=s,c(),e.fill(),e.save(),c(),e.clip();let l=e.createRadialGradient(n,i-70,20,n,i-70,122);l.addColorStop(0,"rgba(10,8,4,0.55)"),l.addColorStop(.7,"rgba(10,8,4,0.12)"),l.addColorStop(1,"rgba(10,8,4,0)"),e.fillStyle=l,e.fillRect(n-124,i-98,248,56),e.restore(),e.lineWidth=6.5,c(),e.stroke(),e.strokeStyle=o,e.lineWidth=2.5,e.beginPath(),e.ellipse(n,i-72,114,21,0,Math.PI*1.05,Math.PI*1.95),e.stroke(),e.strokeStyle=Ke(r,.5),e.lineWidth=2,e.beginPath(),e.ellipse(n,i-70,114,21.5,0,.08,Math.PI-.08),e.stroke(),e.strokeStyle="rgba(255,240,200,0.35)",e.lineWidth=1.6,e.beginPath(),e.ellipse(n,i-69,118,24,0,.3,Math.PI-.3),e.stroke(),e.fillStyle=a;for(let[f,m]of[[.55,2.2],[1.9,1.8],[2.55,2.4],[.95,1.5]])e.beginPath(),e.arc(n+Math.cos(f)*117,i-70+Math.sin(f)*23,m,0,7),e.fill();e.strokeStyle=D;let h=()=>{e.beginPath(),e.moveTo(n-82,i-74),e.bezierCurveTo(n-84,i-140,n+84,i-140,n+82,i-74),e.quadraticCurveTo(n,i-62,n-82,i-74),e.closePath()};e.fillStyle=r,h(),e.fill(),e.save(),h(),e.clip();let u=e.createLinearGradient(n-70,i-136,n+80,i-66);u.addColorStop(0,"rgba(255,250,230,0.24)"),u.addColorStop(.55,"rgba(255,255,255,0)"),u.addColorStop(1,"rgba(20,16,6,0.38)"),e.fillStyle=u,e.fillRect(n-92,i-150,184,96);for(let f=0;f<140;f++){let m=f*2.399%6.283,y=f*53%86,S=n+Math.cos(m)*y,d=i-102+Math.sin(m)*y*.36;e.fillStyle=f%3?"rgba(50,42,22,0.22)":"rgba(255,245,215,0.2)",e.beginPath(),e.arc(S,d,f%5?1.1:1.8,0,7),e.fill()}e.strokeStyle="rgba(255,248,225,0.35)",e.lineWidth=3,e.beginPath(),e.moveTo(n-60,i-108),e.quadraticCurveTo(n-30,i-128,n+6,i-130),e.stroke(),e.restore(),e.lineWidth=6.5,e.strokeStyle=D,h(),e.stroke(),e.fillStyle="#3A2E20",e.beginPath(),e.arc(n,i-128,4.2,0,7),e.fill(),e.fillStyle="rgba(255,240,200,0.45)",e.beginPath(),e.arc(n-1.2,i-129.4,1.4,0,7),e.fill(),t.back||Uh(e,t,n,i,.66,.87,"#6A4428",D);return}if(t.hat==="stahlhelm"){let s=Ke(r,.7),o=()=>{e.beginPath(),e.moveTo(n-100,i-6),e.quadraticCurveTo(n-96,i-44,n-84,i-72),e.bezierCurveTo(n-76,i-168,n+76,i-168,n+84,i-72),e.quadraticCurveTo(n+96,i-44,n+100,i-6),e.quadraticCurveTo(n+86,i-10,n+72,i-40),e.quadraticCurveTo(n+50,i-64,n,i-60),e.quadraticCurveTo(n-50,i-64,n-72,i-40),e.quadraticCurveTo(n-86,i-10,n-100,i-6),e.closePath()};e.fillStyle=r,o(),e.fill(),e.save(),o(),e.clip();let a=e.createLinearGradient(n-80,i-150,n+90,i-20);a.addColorStop(0,"rgba(255,255,240,0.2)"),a.addColorStop(.5,"rgba(255,255,255,0)"),a.addColorStop(1,"rgba(10,12,6,0.4)"),e.fillStyle=a,e.fillRect(n-110,i-170,220,170),e.strokeStyle=s,e.lineWidth=3,e.beginPath(),e.moveTo(n-84,i-72),e.quadraticCurveTo(n,i-88,n+84,i-72),e.stroke(),e.restore(),e.lineWidth=6.5,o(),e.stroke(),e.fillStyle="#4A4E44",e.lineWidth=2.5;for(let c of[-1,1])e.beginPath(),e.arc(n+c*74,i-92,7,0,7),e.fill(),e.stroke();e.fillStyle="#141212",e.beginPath(),e.moveTo(n-46,i-60),e.quadraticCurveTo(n,i-50,n+46,i-60),e.quadraticCurveTo(n,i-58,n-46,i-60),e.fill(),t.back||Uh(e,t,n,i,.25,.88,"#3C2A1C",D);return}if(t.hat==="porkpie"||t.hat==="fedora"){let s=t.hat==="porkpie"?-8:0;e.fillStyle=r,e.beginPath(),e.ellipse(n,i-64+s,90,13,-.04,0,Math.PI*2),e.fill(),e.stroke(),e.beginPath(),e.moveTo(n-58,i-66+s),e.lineTo(n-56,i-(t.hat==="fedora"?126:112)+s),t.hat==="fedora"?(e.quadraticCurveTo(n-30,i-140+s,n,i-120+s),e.quadraticCurveTo(n+30,i-140+s,n+56,i-126+s)):e.lineTo(n+56,i-112+s),e.lineTo(n+58,i-66+s),e.closePath(),e.fill(),e.stroke(),t.hat==="porkpie"&&(e.strokeStyle="rgba(0,0,0,0.35)",e.lineWidth=3,e.beginPath(),e.ellipse(n,i-110+s,44,5,0,0,Math.PI*2),e.stroke(),e.strokeStyle=D),e.fillStyle=t.accent===t.hatCol?"#2A1E16":"#3A2A1E",e.lineWidth=3,e.beginPath(),e.roundRect(n-57,i-86+s,114,16,3),e.fill(),e.stroke(),e.fillStyle="#E04A2A",e.beginPath(),e.moveTo(n+30,i-86+s),e.lineTo(n+44,i-102+s),e.lineTo(n+40,i-84+s),e.closePath(),e.fill(),e.lineWidth=2,e.stroke();return}if(t.hat==="pillbox"){e.fillStyle=r,e.lineWidth=5,e.beginPath(),e.roundRect(n-40,i-112,80,34,8),e.fill(),e.stroke(),e.beginPath(),e.ellipse(n,i-112,40,9,0,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="rgba(30,20,20,0.45)",e.lineWidth=1.2;for(let s=-3;s<=3;s++)e.beginPath(),e.moveTo(n-40+s*4,i-80),e.lineTo(n-64+s*4,i-56),e.stroke(),e.beginPath(),e.moveTo(n-64,i-80+s*4+12),e.lineTo(n-30,i-80+s*4+12),e.stroke();e.strokeStyle=D;return}if(t.hat==="top")e.fillStyle=r,e.beginPath(),e.ellipse(n,i-62,84,15,0,0,Math.PI*2),e.fill(),e.stroke(),e.beginPath(),e.moveTo(n-50,i-64),e.lineTo(n-56,i-190),e.lineTo(n+56,i-190),e.lineTo(n+50,i-64),e.closePath(),e.fill(),e.stroke(),e.fillStyle=t.accent,e.fillRect(n-50,i-94,100,16),e.beginPath(),e.ellipse(n,i-190,56,10,0,0,Math.PI*2),e.fillStyle=r,e.fill(),e.stroke();else if(t.hat==="bowler")e.fillStyle=r,e.beginPath(),e.ellipse(n,i-58,86,13,0,0,Math.PI*2),e.fill(),e.stroke(),e.beginPath(),e.moveTo(n-56,i-60),e.bezierCurveTo(n-58,i-150,n+58,i-150,n+56,i-60),e.closePath(),e.fill(),e.stroke();else if(t.hat==="peaked")e.fillStyle=r,e.beginPath(),e.moveTo(n-70,i-58),e.quadraticCurveTo(n-104,i-104,n-40,i-112),e.quadraticCurveTo(n+20,i-120,n+96,i-104),e.quadraticCurveTo(n+104,i-80,n+70,i-58),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#2A2622",e.beginPath(),e.roundRect(n-72,i-72,144,18,5),e.fill(),e.stroke(),e.fillStyle="#141214",e.beginPath(),e.moveTo(n-54,i-56),e.quadraticCurveTo(n,i-36,n+58,i-56),e.quadraticCurveTo(n,i-50,n-54,i-56),e.fill(),e.stroke(),e.strokeStyle="rgba(255,255,255,0.35)",e.lineWidth=2,e.beginPath(),e.moveTo(n-30,i-52),e.quadraticCurveTo(n,i-44,n+30,i-52),e.stroke(),e.strokeStyle=D;else if(t.hat==="cap")e.fillStyle=r,e.beginPath(),e.ellipse(n,i-54,80,34,0,Math.PI,0),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.ellipse(n+30,i-54,54,11,.05,0,Math.PI*2),e.fill(),e.stroke();else if(t.hat==="beanie"){e.fillStyle=r,e.beginPath(),e.moveTo(n-80,i-34),e.bezierCurveTo(n-82,i-132,n+82,i-132,n+80,i-34),e.closePath(),e.fill(),e.stroke(),e.fillStyle=t.accent,e.beginPath(),e.roundRect(n-84,i-50,168,26,10),e.fill(),e.stroke(),e.strokeStyle="rgba(0,0,0,0.25)",e.lineWidth=4;for(let s=-3;s<=3;s++)e.beginPath(),e.moveTo(n+s*20,i-54),e.lineTo(n+s*16,i-100),e.stroke();e.strokeStyle=D,e.lineWidth=6,e.fillStyle="#FFF4E0",e.beginPath(),e.arc(n,i-124,20,0,7),e.fill(),e.stroke()}else if(t.hat==="hood"){e.fillStyle=r,e.strokeStyle=D,e.lineWidth=7,e.beginPath(),e.moveTo(n+40,i-74),e.quadraticCurveTo(n+120,i-110,n+138,i-30),e.lineTo(n+120,i-26),e.quadraticCurveTo(n+108,i-80,n+56,i-64),e.closePath(),e.fill(),e.stroke(),t.back?(e.beginPath(),e.arc(n,i,94,0,Math.PI*2),e.fill(),e.stroke()):(e.beginPath(),e.arc(n,i,94,0,Math.PI*2),e.ellipse(n,i+14,64,70,0,0,Math.PI*2,!0),e.fill("evenodd"),e.beginPath(),e.arc(n,i,94,0,Math.PI*2),e.stroke(),e.lineWidth=5,e.beginPath(),e.ellipse(n,i+14,64,70,0,0,Math.PI*2),e.stroke()),e.strokeStyle="rgba(0,0,0,0.18)",e.lineWidth=4;for(let s of[-2.4,-1.57,-.74])e.beginPath(),e.moveTo(n+Math.cos(s)*70,i+14+Math.sin(s)*76),e.lineTo(n+Math.cos(s)*90,i+Math.sin(s)*90),e.stroke()}else if(t.hat==="coif")e.fillStyle=r,e.beginPath(),e.ellipse(n,i-52,76,36,0,Math.PI,0),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.ellipse(n,i-52,80,11,0,0,Math.PI*2),e.fill(),e.stroke();else if(t.hat==="nightcap")e.fillStyle=r,e.beginPath(),e.moveTo(n-82,i-36),e.bezierCurveTo(n-70,i-150,n+60,i-170,n+132,i-70),e.quadraticCurveTo(n+70,i-98,n+82,i-36),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#FBF6EA",e.beginPath(),e.roundRect(n-86,i-52,172,24,10),e.fill(),e.stroke(),e.beginPath(),e.arc(n+136,i-64,17,0,7),e.fill(),e.stroke();else if(t.hat==="visor")e.fillStyle=r,e.beginPath(),e.roundRect(n-86,i-66,172,22,8),e.fill(),e.stroke(),e.beginPath(),e.ellipse(n+30,i-46,64,12,.06,0,Math.PI),e.fill(),e.stroke();else if(t.hat==="chef"){e.fillStyle="#FBF9F3";for(let[s,o,a]of[[-40,-132,32],[0,-150,38],[40,-132,32]])e.beginPath(),e.arc(n+s,i+o,a,0,7),e.fill(),e.stroke();e.beginPath(),e.roundRect(n-52,i-118,104,60,8),e.fill(),e.stroke(),e.fillRect(n-46,i-134,92,26),e.strokeStyle="rgba(0,0,0,0.18)",e.lineWidth=3;for(let s of[-24,0,24])e.beginPath(),e.moveTo(n+s,i-106),e.lineTo(n+s,i-64),e.stroke()}}}function Fr(e,t,n,i){e.beginPath();for(let r=0;r<10;r++){let s=-Math.PI/2+r*Math.PI/5,o=r%2?i*.45:i;e.lineTo(t+Math.cos(s)*o,n+Math.sin(s)*o)}e.closePath(),e.fill()}var Dr=(e,t,n,i,r,s,o=900,a=Ot)=>{let c=s;do e.font=`${o} ${c}px ${a}`,c-=2;while(e.measureText(t).width>r&&c>8);e.fillText(t,n,i)};var qh=Math.PI,Xh={Snowmill:["#41498e","#e88493","#ffeaad","#bdd8ef","#414c77"],Windmill:["#3f91ba","#ffd28a","#fff0b6","#84ac58","#276850"],Meadow:["#387fab","#ffd59a","#fff9bb","#7ea548","#39575a"],Alpine:["#407ca9","#f8bac9","#fff0b0","#ecf6ff","#6776a4"],Aurora:["#101634","#164269","#91ffdc","#93b1de","#253e68"],Village:["#38336c","#d26781","#ffce89","#728fac","#343568"],Castle:["#5e56b3","#f0a39c","#ffde80","#7ca760","#534575"],Desert:["#27779f","#fac27b","#fff4ad","#edac62","#aa4f39"],Canyon:["#373c89","#e89362","#ffeb85","#cd6748","#962f3a"],Oasis:["#1993ae","#f9cc8f","#ffecab","#e9b774","#9f5533"],Volcano:["#372b52","#ab4242","#ffc25b","#58394d","#36293b"],Harbor:["#1b5278","#f19462","#ffdb81","#a77958","#174761"],Bamboo:["#14636c","#cce3a0","#fffabd","#519250","#124a42"],Mars:["#37234d","#cc665c","#ffcab0","#bc5638","#823d43"],Moon:["#070d28","#232655","#83d8ff","#838da1","#455374"],Glacier:["#075ca1","#8edce9","#ffefff","#a1dcf2","#3374a9"],Islands:["#148cc5","#ffbf85","#fff8b2","#f7d18b","#20657b"]};function km(e){for(let t of[!0,!1]){let n=[],i=[],r=[];for(let a of[...e.children]){if(!a.isMesh||a.userData.dynamic||a.material.transparent||!!a.material.isMeshStandardMaterial!==t)continue;a.updateMatrix();let c=a.geometry.index?a.geometry.toNonIndexed():a.geometry;c.applyMatrix4(a.matrix);let{r:l,g:h,b:u}=a.material.color;for(let f=0;f<c.attributes.position.count;f++)i.push(l,h,u);for(let f of c.attributes.position.array)n.push(f);for(let f of c.attributes.normal.array)r.push(f);e.remove(a),a.geometry.dispose(),a.material.dispose()}if(!n.length)continue;let s=new bt;for(let[a,c]of[["position",n],["color",i],["normal",r]])s.setAttribute(a,new Qe(c,3));let o=new xt(s,t?new ti({vertexColors:!0,flatShading:!0}):new xn({vertexColors:!0,side:It}));o.castShadow=o.receiveShadow=t,e.add(o)}}function Yh(e){let{scene:t,name:n,shape:i,box:r,rock:s,rand:o,low:a,cinema:c,dark:l,ground:h}=e,u=[],f=(..._)=>_.includes(n),m=(_,b,M,T,w,P,x=T,E=10)=>i(new Nn(x,T,w,E),P,_,b,M),y=(_,b,M,T,w,P)=>i(new jt(T,w,.03),P,_,b,M,!1),S=f("Aurora","Village","Alpine","Glacier","Snowmill"),d=f("Windmill","Castle","Meadow"),p=f("Harbor","Islands","Oasis");if(S||d||p||f("Canyon","Desert","Moon","Mars","Bamboo","Volcano"))for(let _=0;_<2;_++)for(let b=-5;b<=5;b++){let M=-18+_*7+o(),T=3.1*b+o(),w=(S?4.2:d?2.1:3)+o()*3-_*1.6,P=_?l:"#80789a";f("Canyon")?m(T,w*.43-1,M,2.7,w*1.3,P,1.35,7):d||f("Desert","Oasis","Islands")?s(T,-1,M,3.7,P).scale.set(1.55,w*.24,1):(m(T,w/2-1,M,3.9,w,P,0,7),S&&m(T,w*.85-.97,M,1.18,w*.3,"#ebf7ff",0,7))}function v(_,b,M){m(_,M*.17,b,.075,M*.36,"#553244");for(let T=0;T<3;T++){let w=M*(.245-.046*T),P=M*(.39+.19*T);m(_,P,b,w,.48*M,T===0?"#123643":"#17545a",0,7),S&&m(_,P+M*.06,b,w*.8,M*.39,n==="Aurora"?"#86a3d6":"#ddecff",0,7)}}if(f("Aurora","Village","Alpine","Windmill","Meadow","Castle"))for(let _=0;_<(a?12:28);_++){let b=(1.4+o()*5)*(_%2?1:-1),M=-1.7-o()*6;(n==="Windmill"||n==="Village")&&b<0||v(b,M,(d?.63:1)*(1+o()*2.7))}if(f("Windmill","Snowmill")){m(-.59,1.46,-6.45,.87,2.92,"#ffdda9",.52,18),m(-.59,3.1,-6.45,.77,.92,"#b63431",0,16),r(-.59,.52,-6.45+.74,.47,1,.21,"#50333c"),r(-.59,1.6,-6.45+.65,.24,.39,.08,"#493440");let M=new Vt;t.add(M),M.position.set(-.59,2.72,-6.45+.98),M.scale.setScalar(.89);for(let T=0;T<4;T++){let w=new Vt;M.add(w),w.rotation.z=T*qh/2,w.add(r(0,.93,0,.075,1.86,.08,"#63352a"),r(.17,1.19,0,.29,1.31,.043,"#fff6ce"));for(let P=0;P<5;P++)w.add(r(.17,.57+P*.31,.03,.32,.026,.03,"#b15c42"))}M.add(s(0,0,.07,.19,"#702e24")),u.push(T=>M.rotation.z=.48-T*.66)}if(f("Village","Harbor"))for(let _=0;_<7;_++){let b=(_-3)*1.7,M=-4-o()*1.55,T=1.1+o()*1.12;r(b,T/2,M,1.45,T,1.26,["#864741","#427284","#b17655"][_%3]);for(let w of[-1,1]){r(b+w*.39,T+.28,M,1.08,.16,1.55,S?"#edf3ff":"#632933").rotation.z=-w*.65;for(let P=0;P<2;P++)y(b+w*.36+P*.16,T*.68,M+.65,.13,.36,"#ffd570")}r(b,.38,M+.65,.31,.76,.08,"#422731"),r(b-.51,T+.39,M,.23,.75,.25,"#633b47")}if(n==="Castle"){r(0,1,-5,8,2,1,"#a08c99");for(let _=-7;_<=7;_++)r(_*.56,2,-5,.35,.55,1,"#e9c1a6");for(let _ of[-2.15,0,2.15]){let b=_?3.25:4.3;m(_,b/2,-5,.7,b,"#e3c8b3"),m(_,b+.64,-5,.88,1.5,"#444e8a",0),r(_,b-.62,-4.31,.18,.48,.05,"#543245"),r(_,b+1.68,-5,.04,.71,.04,"#432641"),r(_+.24,b+1.9,-5,.48,.25,.04,"#ed3e32")}}if(p){r(0,-.07,-4,30,.08,6,"#168599");for(let _=0;_<(a?28:93);_++)r(o()*12-6,-.025,-1-o()*5,.12+o()*.58,.015,.045,"#8de4d6");if(n==="Harbor")for(let _=0;_<12;_++)r(0,-.04,1.94-_*.29,2,.08,.27,_%2?"#a37355":"#936047");else for(let _ of[-1,1]){let b=_*1.6,M=-.9;m(b,1.4,M,.12,2.8,"#875236",.068);for(let T=0;T<8;T++){let w=T*qh/4,P=s(b+.59*Math.cos(w),2.71,M+.59*Math.sin(w),.8,T%2?"#38893b":"#24673c");P.scale.set(1,.11,.34),P.rotation.order="YXZ",P.rotation.y=-w,P.rotation.z=-.23}}}if(n==="Bamboo")for(let _=0;_<45;_++){let b=(o()-.5)*12,M=-2-o()*6;if(!(Math.abs(b)<.9)){m(b,3,M,.1,6,_%2?"#377343":"#7c9943");for(let T=0;T<6;T++)m(b,T+.2,M,.12,.066,"#a2b953");for(let T=0;T<3;T++)s(b+.22,o()*4,M,.46,"#3a8039").scale.set(1,.12,.29)}}if(n==="Volcano"){m(-1.6,1.77,-6,4.4,4,"#513348",.94),m(-1.6,3.8,-6,.98,.11,"#ff5d13");for(let _=0;_<7;_++)y(-1.6+_*.12,3.65-_*.26,-5+_*.23,.19,.45,"#ff8533").rotation.z=.37}if(n==="Desert"||n==="Canyon")for(let _=0;_<10;_++){let b=(1.22+o()*4)*(_%2?1:-1),M=-1-o()*5;m(b,.93,M,.13,1.86,"#378260");for(let T of[-1,1])r(b+.15*T,.77+T*.12,M,.34,.15,.16,"#368263"),m(b+T*.32,1+T*.12,M,.09,.6,"#438967")}if(d||n==="Forest")for(let _=0;_<(a?60:c?300:165);_++){let b=o()*6-3,M=o()*4-2.6;if(Math.abs(b)<.54||Math.abs(b)<.9&&M>0)continue;let T=.08+o()*.19;m(b,T*.46,M,.042,T,"#497744",0,4).rotation.z=o()*.65,_%3===0&&s(b,T,M,.05,["#fffad3","#ffb520","#ff6844"][_%5%3])}if(S||d||f("Volcano","Bamboo","Forest")){let _=a?42:c?280:136,b=new Float32Array(_*3);for(let P=0;P<_;P++)b[3*P]=o()*9-4.5,b[3*P+1]=o()*6,b[3*P+2]=-o()*5+.8;let M=new bt,T=new Ct(b.slice(),3);M.setAttribute("position",T);let w=new cr(M,new Di({color:S?"#fffaff":"#ffe086",size:S?.075:.046,transparent:!0,opacity:.8}));t.add(w),u.push(P=>{for(let x=0;x<_;x++)T.setX(x,b[3*x]+.22*Math.sin(P+x)),T.setY(x,(b[3*x+1]+6e3+P*(S?-.63:n==="Volcano"?1:.16))%6);T.needsUpdate=!0})}return km(t),_=>u.forEach(b=>b(_))}function Zh(e,t,n,i){let r="#24162b",s="#ffca4e";e.save(),e.translate(n-12,i-29),e.lineWidth=4,e.strokeStyle=r,e.lineCap="round";function o(h,u,f,m,y,S=0){e.beginPath(),e.ellipse(h,u,f,m,S,0,Math.PI*2),e.fillStyle=y,e.fill(),e.stroke()}function a(h,u,f,m,y=r,S=4){e.beginPath(),e.moveTo(h,u),e.lineTo(f,m),e.strokeStyle=y,e.lineWidth=S,e.stroke(),e.strokeStyle=r,e.lineWidth=4}function c(h,u){e.beginPath(),h.forEach(([f,m])=>e.lineTo(f,m)),e.closePath(),e.fillStyle=u,e.fill(),e.stroke()}let l=()=>c(Array.from({length:10},(h,u)=>{let f=u%2?13:29;return[f*Math.sin(u*Math.PI/5),-f*Math.cos(u*Math.PI/5)]}),s);switch(t){case"apple":case"pear":case"orange":case"peach":case"lemon":o(0,0,t==="lemon"?29:24,t==="pear"?29:24,{apple:"#f54144",orange:"#ff9617",pear:"#bad430",peach:"#ff997e",lemon:"#ffdb40"}[t]),t==="peach"&&a(0,-15,5,14,"#d04b42",3),a(0,-20,2,-34),o(12,-30,12,6,"#71b73f",-.38),a(-13,-5,-10,-11,"#fff2cb",5);break;case"cherry":a(-13,7,0,-34),a(17,2,0,-34),o(-13,7,16,16,"#ef3153"),o(17,2,16,16,"#c62455");break;case"carrot":case"strawberry":case"radish":t==="radish"?o(0,2,20,23,"#e65370"):c([[-22,-17],[22,-17],[t==="carrot"?4:12,19],[0,t==="carrot"?35:27],[-11,17]],t==="carrot"?"#ff9421":"#fc4851");for(let h=-1;h<=1;h++)o(h*9,-25,6,14,"#71b73f",h*.6);if(t==="strawberry")for(let h=-1;h<=1;h++)a(h*8,0,h*8,3,s,3);break;case"balloon":case"lollipop":a(12,28,0,-32),e.translate(0,t==="balloon"?-77:-46),o(0,0,26,t==="balloon"?34:26,"#f95677"),t==="lollipop"?o(0,0,13,13,"#fff5c8"):a(-16,-7,-13,-14,"white",5);break;case"icecream":c([[-20,-8],[20,-8],[6,35]],"#ffbe68"),o(0,-20,24,23,"#ff9ea7"),o(1,-45,8,8,"#ca3044");break;case"compass":o(0,0,28,28,s),o(0,0,22,22,"#fff4d0"),c([[8,-20],[5,5],[-8,20],[-5,-5]],"#ef5555");break;case"magnifier":case"racket":if(a(12,29,-3,-3,r,10),o(-10,-25,25,t==="racket"?32:25,"#a6e5fe"),t==="racket")for(let h=-1;h<=1;h++)a(-10+h*10,-49,-10+h*10,-1,r,2),a(-28,-25+h*12,8,-25+h*12,r,2);break;case"wand":a(12,30,-4,-34,r,9),e.translate(-5,-42),l();break;case"star":l();break;case"key":a(12,30,-7,-16,r,13),a(12,30,-7,-16,s,7),o(-10,-20,17,17,s),o(-10,-20,6,6,r),a(5,12,-6,16,s,7);break;case"gem":c([[-30,-8],[-16,-23],[16,-23],[30,-8],[0,25]],"#50c4fa"),a(-30,-8,30,-8),a(0,25,-9,-8),a(0,25,9,-8);break;case"envelope":c([[-32,-20],[32,-20],[32,20],[-32,20]],"#ffebbb"),c([[-32,-20],[0,3],[32,-20]],"#fff9e8"),o(0,3,7,7,"#ca303c");break;case"rainbow":for(let[h,u]of["#e95768","#ffcb46","#6fb873","#629ae9"].entries())e.beginPath(),e.arc(0,12,33-6*h,Math.PI,2*Math.PI),e.strokeStyle=u,e.lineWidth=7,e.stroke();break;case"snowflake":for(let h=0;h<6;h++){e.rotate(Math.PI/3),a(0,0,0,-32,"#14698d",8),a(0,0,0,-32,"white",4);for(let u of[-1,1])a(0,-19,u*9,-26,"#b2eeff",5)}break}e.restore()}var Hn={modes:{Draft:[360,15,216],Performance:[720,24,360],Standard:[1080,30,540],Cinematic:[1080,30,540]},costumes:{Explorer:["beanie","overalls","ff793e"],Sailor:["souwester","oilskin","ffc432"],Scientist:["none","doctor","edf5f5"],Ranger:["slouch","tweed","428958"],Courier:["cap","worker","df4e37"],Pilot:["peaked","uniform","345795"],Baker:["chef","apron","f2d69c"],Professor:["bowler","tweed","9f683a"],Gardener:["bonnet","overalls","68aa54"],Mayor:["top","suit","353859"],Skipper:["peaked","uniform","173049"],Mechanic:["workcap","overalls","4467bd"],Miner:["brodie","worker","c67535"],Climber:["beanie","greatcoat","c93d43"],Detective:["fedora","tweed","ad834d"],Painter:["cap","apron","648bbe"],Farmer:["slouch","overalls","668a44"],Nurse:["bonnet","doctor","8fcac8"],Prince:["crown","tunic","9e4586"],King:["crown","coronation","a73537"],Runner:["visor","sport","ff7738"],Scholar:["top","gent","38506a"],Shepherd:["hood","tunic","a47455"],Vendor:["porkpie","apron","d08443"],Waiter:["none","waiter","47415c"],Traveler:["kerchief","worker","a8496b"],Inventor:["none","tweed","8a69ba"],Fisher:["dixie","oilskin","5898ad"],Scout:["cap","sport","40827e"],Keeper:["peaked","uniform","222744"]},world:["Orbit","Forest","City","Coast","Windmill","Alpine","Aurora","Village","Desert","Oasis","Canyon","Volcano","Castle","Harbor","Meadow","Bamboo","Mars","Moon","Glacier","Islands","Snowmill"],action:["Tell","Wave","Wonder","Cheer","Nod","Shake","Point","Bow","Shrug","Laugh","Gasp","Listen","Salute","Reach","Dance","Sway","Think","Shiver","Sleep","Yawn","Jump","Duck","Peek","Clap","Celebrate"],camera:["Push in","Pull back","Wide","Portrait","Arc left","Arc right","Rise","Drift"],prop:["none","book","globe","telescope","mug","letter","phone","flask","pencil","plate","net","cue","stick","cheques","umbrella","placard","rope","bucket","cup","cards","ukulele","gavel","newspaper","fork","pointer","chalk","finger","tray","trayEmpty","coin","bottle","loaf","cabbage","paddle","cash","bill","egg","posy","juniper","towel","candle","coinCup","coke","planner","spade","hoe","wheat","charcoal","books","toise","quill","snowball","straw","cushion","crownHeld","flag","hanky","sack","letterpad","paper","lamp","watch","three","snap","ladle","bundles","bow","spear","torch","scrollM","aaruul","silk","ingot","whip","figure","log","shovel","axe","sword","cushionCrown","cherry","apple","orange","peach","pear","balloon","lollipop","icecream","carrot","radish","strawberry","lemon","compass","magnifier","racket","wand","star","key","gem","envelope","rainbow","snowflake"]};var Jh=["lighthouses","height","candy","noon","useless","identical","pattern","exactly"],Dm={atlantic:{coat:"#F3AC20",hat:"#FFC134",uniform:"#183450",highlight:"#FFDB60",keywords:Jh,day:{sea:"#096A80",seaFar:"#58A5B1",zen:"#235CB4",hor:"#FFEBCF",sun:"#FFE3B9",cover:.41,exp:1.74}},classic:{coat:"#E9B52C",hat:"#F0B82A",uniform:"#202A46",highlight:"#FFFFFF",keywords:Jh,day:{}}},Fo=Dm.atlantic;var $h={eyes:"half",mouth:"line",brow:0,armL:.3,armR:.3,legL:.05,legR:-.05,bendL:20,bendR:20},cl={...$h,coat:Fo.coat,trousers:"#2E3440",accent:"#26304A",outfit:"oilskin",hat:"souwester",hatCol:Fo.hat,boots:!0,headShape:"squircle",headTilt:.05,bodyShape:"barrel",mustache:!0,beard:"#6A4128",beardStyle:"stache"},Kh={...$h,coat:Fo.uniform,trousers:"#202A46",accent:"#C9A23A",outfit:"uniform",hat:"peaked",hatCol:"#1A2036",boots:!0,headShape:"egg",headTilt:-.04,bodyShape:"bean",mustache:!0,beard:"#9A9A98",beardStyle:"stache"};var{sin:qt,cos:Fm,PI:jh}=Math;function Qh(e){if(e==="Sailor")return cl;if(e==="Keeper")return Kh;let[t,n,i]=Hn.costumes[e],r="#"+i,s=Object.keys(Hn.costumes).indexOf(e);return{...cl,hat:t,outfit:n,coat:r,hatCol:t==="chef"?"#fff3db":r,accent:s%2?"#ffc757":"#293259",headShape:["squircle","egg","round","bean"][s%4],bodyShape:["barrel","bean","bell"][s%3],beard:void 0,beardStyle:void 0,mustache:["Mayor","Detective","Baker"].includes(e),specs:["Scientist","Inventor","Scholar","Professor"].includes(e),scarf:["Explorer","Climber","Traveler","Courier"].includes(e)?"#ffbf38":void 0,bowtie:e==="Waiter"?"#e24142":void 0,boots:!0}}function eu(e,t,n,i,r,s){let o=qt(jh*n)**2,a=qt(2*jh*n),c=qt(3*t),l=qt(6*t),h=e.prop&&e.prop!=="none",u={armR:.6+.35*c,armL:.28+.09*c,bendR:32,headRot:.069*qt(2.3*t+.4),headDY:2*c+1.5*l,eyes:"dot",mouth:"smile",look:.36*qt(t*1.8),lean:.022*c},f=m=>Object.assign(u,m);switch(e.action){case"Wave":f({armR:2.35+.34*qt(8*t),bendR:45});break;case"Wonder":f({armR:1.85,bendR:95,headRot:.22+.06*c,mouth:"o",brow:-.5});break;case"Cheer":f({armR:2.35+.16*l,armL:2.35+.16*l,eyes:"arc",mouth:"grin"});break;case"Nod":f({headDY:10*l*o,headRot:.09*l,eyes:"arc"});break;case"Shake":f({headDX:9*qt(10*t)*o,headRot:.19*qt(10*t),mouth:"line"});break;case"Point":f({armR:.4+1.62*Math.min(1,n*6),bendR:4,look:.8,lean:.09});break;case"Bow":f({lean:.35*o,headDY:12*o,eyes:o>.44?"shut":"dot",armR:.18});break;case"Shrug":f({armL:.4+.96*o,armR:.4+.96*o,bendL:70,bendR:70,headRot:-.23*o,mouth:"squiggle"});break;case"Laugh":f({eyes:"arc",mouth:"laughHold",headDY:6*qt(14*t),lean:-.11+.04*l,armR:1});break;case"Gasp":f({mouth:"o",eyes:"ring",armR:1.45+o,armL:1.5+o,lean:-.16*o});break;case"Listen":f({armR:2.28,bendR:85,headRot:.24,mouth:"line",look:.8,lean:.12});break;case"Salute":f({armR:.45+2.2*Math.min(1,n*5),bendR:105,mouth:"line"});break;case"Reach":f({armR:1.55+.55*o,bendR:5,bodyX:13*o,lean:.16*o,look:1});break;case"Dance":f({armR:1.7+.7*l,armL:1.7-.7*l,lean:.18*l,bodyY:6*Fm(12*t),eyes:"arc"});break;case"Sway":f({lean:.13*c,headRot:-.1*c,bodyX:7*c,eyes:"shut"});break;case"Think":f({eyes:"half",mouth:"line",headRot:-.21,armR:1.95,bendR:102,look:.72});break;case"Shiver":f({headDX:3*qt(32*t),bodyX:3*qt(32*t),mouth:"teeth",armR:.15,armL:.15});break;case"Sleep":f({eyes:"shut",mouth:"line",headRot:.32,headDY:9+4*c,armR:.19});break;case"Yawn":f({eyes:"shut",mouth:"yawn",headRot:-.2*o,armR:2.1+o*.31});break;case"Jump":f({armR:.3+2.3*o,armL:.3+2.3*o,eyes:"arc",mouth:"grin",legBend:12*o});break;case"Duck":f({bodyY:27*o,legBend:28*o,headDY:10*o,eyes:"half",mouth:"line"});break;case"Peek":f({lean:.22*a,bodyX:16*a,look:a,mouth:"o"});break;case"Clap":f({armR:-.3-.25*l,armL:-.3-.25*l,eyes:"arc",mouth:"grin",headDY:3*l});break;case"Celebrate":f({armR:2.4+.4*l,armL:2.5-.4*l,lean:.1*c,eyes:"sparkle",mouth:"grin"});break}return h&&(u.armL=1.03+.05*c,Hn.prop.indexOf(e.prop)>=Hn.prop.indexOf("cherry")?u.paintLeftProp=(m,y,S)=>Zh(m,e.prop,y,S):u.propL=e.prop),(t+1.05)%3.15<.11&&(u.eyes="shut"),i&&s&&r&&(u.mouth=/[ouɔʊʌ]/.test(r)?"o":/[aeiɑæɪɛəɚɜ]/.test(r)?"open":/[mfvpbt]/.test(r)?"line":"smile"),u}function tu(e,t){if(e!=="Jump")return 0;let n=Math.max(0,Math.min(1,(t-.21)/.58));return 1.46*n*(1-n)}Bh("locked");var Lr=Math.PI,fi=Math.sin,Lo=Math.cos,Lm={...Xh,Orbit:["#111546","#6944ab","#ff9571","#8975b3","#4e4578"],Forest:["#449ac2","#ffc78a","#fff2a4","#638853","#164c48"],Coast:["#247ac3","#ffdab0","#fff1b7","#ead39b","#177d9f"],City:["#222558","#bd5881","#ffab79","#5e507f","#2d3157"]};function Um(e,t){let n=t==="Draft"||t==="Performance",i=t==="Cinematic",r=new lr,[s,o,a,c,l]=Lm[e],h=5,u=()=>(h=h*16807%2147483647)/2147483647,f=document.createElement("canvas");f.width=n?384:1024,f.height=n?576:1536;let m=f.getContext("2d"),y=m.createLinearGradient(0,0,0,1140);if(m.scale(f.width/1024,f.height/1536),y.addColorStop(0,s),y.addColorStop(.65,o),y.addColorStop(1,a),m.fillStyle=y,m.fillRect(0,0,1024,1536),["Aurora","Orbit","Moon","Village","City"].includes(e))for(let T=0;T<460;T++)m.fillStyle="rgba(255,255,245,"+u()+")",m.beginPath(),m.arc(u()*1024,u()*830,u()*2+.45,0,Lr*2),m.fill();if(e==="Aurora"){m.globalCompositeOperation="screen";for(let T=0;T<1024;T+=2){let w=395+114*fi(T*.007)+53*Lo(T*.011),P=m.createLinearGradient(T,w-310,T,w+22);P.addColorStop(0,"#8758ff00"),P.addColorStop(.72,"#00efbb48"),P.addColorStop(.96,"#32ffcebc"),P.addColorStop(1,"#40ffd900"),m.globalAlpha=.7+.2*fi(T*.1)+.1*u(),m.fillStyle=P,m.fillRect(T,w-311,2,335)}}r.background=new hr(f),r.background.colorSpace=At,r.fog=new ar(o,e==="Orbit"?.026:.043),r.add(new yr(16775162,12035565,1.6));let S=new Tr(16768954,2.45);S.position.set(-5,8,2),r.add(S),i&&(S.castShadow=!0,S.shadow.mapSize.set(1024,1024),Object.assign(S.shadow.camera,{left:-7,right:7,bottom:-8,top:8,near:.1,far:28}),S.shadow.camera.updateProjectionMatrix(),S.shadow.bias=-7e-4,S.shadow.normalBias=.025),["Aurora","Village","Moon"].includes(e)&&(S.color.set("#a7cfff"),S.intensity=1.32);function d(T,w,P,x,E,k=!0){let L=new xt(T,k?new ti({color:w,flatShading:!0}):new xn({color:w,side:It}));return L.position.set(P,x,E),r.add(L),L}let p=(T,w,P,x,E,k,L)=>d(new jt(x,E,k),L,T,w,P),v=(T,w,P,x,E)=>d(new pr(x),E,T,w,P),_=d(new Fi(e==="Orbit"?2.55:1.45,n?16:48,n?10:32),a,-1.25,4.5,-9,e==="Orbit");if((e==="Aurora"||e==="Village")&&(_.scale.setScalar(.46),_.position.set(2.2,4.95,-9)),(e==="Windmill"||e==="Snowmill")&&(_.position.set(2.3,5.2,-10),_.scale.setScalar(.72)),e==="Orbit"){let T=_;T.material.flatShading=!1;let w=new Vt;for(let[P,x,E]of[[2.88,3.22,"#ffcd98"],[3.29,3.4,"#ff9678"],[3.45,3.49,"#fff1cb"]]){let k=d(new vr(P,x,96),E,0,0,0,!1);w.add(k)}w.position.copy(T.position),w.rotation.set(1.26,-.16,.2,"ZXY"),r.add(w),d(new Fi(.43,26,18),"#ffe5b6",2,3.6,-6)}if(e==="Forest"||e==="Orbit"||e==="Coast")for(let T=0;T<20;T++){let w=1+u()*3;d(new Bn(2+u()*3,w,6),l,u()*30-15,w/2-.7,-10-u()*9)}if(e==="City"){for(let T=-8;T<=8;T++){let w=1+u()*5,P=-6-u()*4;p(T*1.3,w/2,P,1.18,w,1,T%2?l:c);for(let x=.4;x<w-.12;x+=.46)for(let E of[-.32,0,.32])u()>.48&&d(new jt(.14,.23,.02),u()>.3?"#ffc783":"#95e0ef",T*1.3+E,x,P+.51,!1)}p(0,.13,-1.7,12,.26,.25,l)}if(e==="Forest")for(let T=0;T<(n?18:44);T++){let w=(u()-.5)*18,P=-2-u()*8,x=1.8+u()*3.6;if(!(Math.abs(w)<1.4)){p(w,.45,P,.19,.95,.19,"#613f2f");for(let E=0;E<3;E++)d(new Bn(x*(.24-E*.043),x*.55,8),["#17463b","#28664b","#39825a"][E],w,x*(.37+E*.18),P)}}if(e==="Coast"){p(0,-.19,-9,38,.1,18,l);for(let T=0;T<(n?36:120);T++)p(u()*14-7,-.13,-u()*10,u()*.9,.012,.05,"#7acbc4");for(let T=0;T<6;T++)d(new Nn(.47-T*.032,.502-T*.032,.48,22),T%2?"#fff2df":"#bd3737",-1.52,T*.48+.24,-4.2);p(-1.52,3.06,-4.2,.58,.4,.58,"#334155"),d(new Bn(.51,.32,16),"#a02c35",-1.52,3.42,-4.2),p(-1.52,3.06,-3.9,.37,.24,.026,"#ffda76")}p(0,-.21,["Coast","Harbor","Oasis","Islands"].includes(e)?2:0,30,.4,["Coast","Harbor","Oasis","Islands"].includes(e)?6:30,c);for(let T=0;T<(n?28:86);T++){let w=u()*5-3.6,P=u()*9-4.5,x=.04+u()*.23;if(!(Math.abs(P)<.68||e==="City"||["Coast","Harbor","Oasis","Islands"].includes(e)&&w<-.85))if(e==="Forest")for(let E=0;E<3;E++)d(new Bn(.05,x*1.9,4),E===0?"#a6c447":"#427836",P+E*.06,x*.82,w).rotation.z=.32-E*.32;else v(P,0,w,x,u()>.48?l:c).scale.y=.3+u()*.5}let b=d(new dr(.59,32),"#181630",0,.003,0,!1);b.material.transparent=!0,b.material.opacity=.32,b.rotation.x=-Lr/2,b.scale.y=.45;let M=Yh({scene:r,name:e,shape:d,box:p,rock:v,rand:u,low:n,cinema:i,dark:l,ground:c});return{scene:r,shadow:b,animate:M}}function nu(e,t){let n=new Mo({antialias:t>=540,alpha:!1}),i=new Map,r=e.getContext("2d"),s=new Tt(42,9/16,.05,80);return function(a,c,l){let h=t===144?"Draft":a.mode||"Standard",u=t===540?Hn.modes[h][2]:t,f=u*16/9;(e.width!==u||e.height!==f)&&(n.setSize(u,f),e.width=u,e.height=f),n.shadowMap.enabled=h==="Cinematic",n.shadowMap.type=xr;let m=0,y=l;for(;m<c.length-1&&y>=c[m].duration-1e-6;)y-=c[m++].duration;let S=a.scenes[m],d=c[m],p=Math.min(1,y/d.duration),v=S.world+h;if(!i.has(v)){if(i.size>=2){let[W,{scene:N}]=i.entries().next().value;N.traverse(K=>{K.geometry?.dispose(),K.material?.dispose(),K.shadow?.dispose()}),N.background.dispose(),i.delete(W)}i.set(v,Um(S.world,h))}let{scene:_,shadow:b,animate:M}=i.get(v);M(y);let T=tu(S.action,p);b.material.opacity=.32-.42*T,b.scale.set(1-T*.45,.45-T*.22,1),b.visible=S.actor!=="None";let w=p*p*(3-2*p),P=w-.5,x={Wide:6.4,Portrait:3.93,"Push in":5.95-1.38*w,"Pull back":4.5+1.32*w,Rise:5.55,Drift:5.5}[S.camera]||5.35,E=P*(S.camera==="Arc left"?-.58:S.camera==="Arc right"?.58:S.camera==="Drift"?.36:.14);s.position.set(x*fi(E),S.camera==="Rise"?.72+1.4*w:1.42+.07*fi(p*Lr),x*Lo(E)),s.lookAt(0,S.camera==="Portrait"?1.23:1.29,0),b.position.x=["Windmill","Snowmill"].includes(S.world)?.57:0,n.render(_,s),r.drawImage(n.domElement,0,0);let k=d.words.find(W=>y>=W[1]-.015&&y<W[2]-.015),L=d.phones?.find(W=>y>=W[1]&&y<W[2])?.[0],q=S.world==="Windmill"||S.world==="Snowmill"?.57:0,X=new O(q,T,0).project(s);r.save(),r.scale(u/1080,u/1080);let V=(1-X.y)*960-190*(1920/(2*x*Math.tan(21*Lr/180)*220));if(S.actor!=="None"){r.save(),r.translate((1+X.x)*540,(1-X.y)*960);let W=1920/(2*x*Math.tan(21*Lr/180)*220);r.scale(W,W),r.translate(-128,-432),Gh(r,{...Qh(S.actor),...eu(S,y,p,a.talk,L,k)}),r.restore()}if(S.world==="Snowmill")for(let W=0;W<(h==="Draft"?13:32);W++){let N=W*8.19,K=(y*.24+W*.618)%1;r.save(),r.translate(540+430*fi(N)+72*fi(y*2+N),K*2160-120),r.rotate(.7*fi(N+y*3)+N),r.scale(.55+.42*Lo(W*3.9),.6+.42*Lo(W*3.9)),r.fillStyle="#fffdf1",r.strokeStyle="#9db8d6",r.lineWidth=2,r.beginPath(),r.moveTo(0,45),r.bezierCurveTo(-42,8,-18,-30,14,-62),r.bezierCurveTo(5,-7,42,15,0,45),r.fill(),r.stroke(),r.beginPath(),r.moveTo(-6,61),r.quadraticCurveTo(6,8,9,-44),r.stroke(),r.restore()}if(h==="Cinematic"){let W=r.createRadialGradient(540,900,515,540,900,1200);W.addColorStop(0,"#19073200"),W.addColorStop(1,"#19073255"),r.fillStyle=W,r.fillRect(0,0,1080,1920)}if(d.cta){if(S.actor!=="None"&&V>1055)throw Error("CTA may cover the actor. Change the final framing.");let W=d.cta.split(" ");r.lineJoin="round",r.lineWidth=14,r.strokeStyle="#141122",r.textAlign="center",[W.slice(0,4),W.slice(4,9),W.slice(9)].forEach((N,K)=>{let re=1150+K*103;r.font="900 "+(K===2?88:74)+"px Studio",r.fillStyle=K===2?"#ffed70":"white",r.strokeText(N.join(" "),510,re,839),r.fillText(N.join(" "),510,re,839)})}else if(a.captions&&k){if(S.actor!=="None"&&V>1240)throw Error("Caption may cover the actor. Change the framing.");let W=k[0].replace(/[.,;:!?]+$/,"");r.textAlign="center",r.lineJoin="round",r.lineWidth=15,r.strokeStyle="#161223",r.font=m===0?"900 108px Studio":"900 81px Studio",r.fillStyle="#ffed70",r.strokeText(W,510,1330,838),r.fillText(W,510,1330,838)}return r.restore(),m}}window.makeFilm=nu;location.pathname==="/render.html"&&(window.prepare=async([e,t])=>{await document.fonts.load("900 78px Studio");let n=document.querySelector("canvas"),i=nu(n,Hn.modes[e.mode][0]);window.frame=r=>(i(e,t,r),n.toDataURL("image/jpeg",.96).split(",")[1])});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
