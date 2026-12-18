var Pc=(()=>{for(var i=new Uint8Array(128),t=0;t<64;t++)i[t<26?t+65:t<52?t+71:t<62?t-4:t*4-205]=t;return e=>{for(var n=e.length,s=new Uint8Array((n-(e[n-1]=="=")-(e[n-2]=="="))*3/4|0),r=0,o=0;r<n;){var a=i[e.charCodeAt(r++)],l=i[e.charCodeAt(r++)],c=i[e.charCodeAt(r++)],h=i[e.charCodeAt(r++)];s[o++]=a<<2|l>>4,s[o++]=l<<4|c>>2,s[o++]=c<<6|h}return s}})();var Kl="170";var Iu=0,Lc=1,Pu=2;var kh=1,Lu=2,wn=3,Yn=0,Ue=1,ze=2,Wn=0,Oi=1,Nc=2,Dc=3,Uc=4,Nu=5,ri=100,Du=101,Uu=102,qu=103,Ou=104,Fu=200,Bu=201,zu=202,Vu=203,Aa=204,Ra=205,ku=206,Hu=207,Gu=208,Wu=209,Xu=210,Yu=211,Zu=212,Ju=213,$u=214,Ca=0,Ia=1,Pa=2,Hi=3,La=4,Na=5,Da=6,Ua=7,Ql=0,Ku=1,Qu=2,Xn=0,ju=1,td=2,ed=3,nd=4,id=5,sd=6,rd=7;var Hh=300,Gi=301,Wi=302,qa=303,Oa=304,mo=306,Fa=1e3,li=1001,Ba=1002,nn=1003,od=1004;var nr=1005;var hn=1006,Yo=1007;var ci=1008;var In=1009,Gh=1010,Wh=1011,Ts=1012,jl=1013,hi=1014,An=1015,Fs=1016,tc=1017,ec=1018,Xi=1020,Xh=35902,Yh=1021,Zh=1022,en=1023,Jh=1024,$h=1025,Fi=1026,Yi=1027,Kh=1028,nc=1029,Qh=1030,ic=1031;var sc=1033,Ir=33776,Pr=33777,Lr=33778,Nr=33779,za=35840,Va=35841,ka=35842,Ha=35843,Ga=36196,Wa=37492,Xa=37496,Ya=37808,Za=37809,Ja=37810,$a=37811,Ka=37812,Qa=37813,ja=37814,tl=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,al=37821,Dr=36492,ll=36494,cl=36495,jh=36283,hl=36284,ul=36285,dl=36286;var Ur=2300,fl=2301,Zo=2302,qc=2400,Oc=2401,Fc=2402;var ad=3200,ld=3201;var rc=0,cd=1,Gn="",Xe="srgb",ns="srgb-linear",go="linear",ne="srgb";var vi=7680;var Bc=519,hd=512,ud=513,dd=514,tu=515,fd=516,pd=517,md=518,gd=519,zc=35044;var Vc="300 es",Rn=2e3,qr=2001,Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kc=1234567,Ms=Math.PI/180,As=180/Math.PI;function _i(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Te[i&255]+Te[i>>8&255]+Te[i>>16&255]+Te[i>>24&255]+"-"+Te[t&255]+Te[t>>8&255]+"-"+Te[t>>16&15|64]+Te[t>>24&255]+"-"+Te[e&63|128]+Te[e>>8&255]+"-"+Te[e>>16&255]+Te[e>>24&255]+Te[n&255]+Te[n>>8&255]+Te[n>>16&255]+Te[n>>24&255]).toLowerCase()}function Se(i,t,e){return Math.max(t,Math.min(e,i))}function oc(i,t){return(i%t+t)%t}function _d(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function xd(i,t,e){return i!==t?(e-i)/(t-i):0}function Ss(i,t,e){return(1-e)*i+e*t}function yd(i,t,e,n){return Ss(i,t,1-Math.exp(-e*n))}function vd(i,t=1){return t-Math.abs(oc(i,t*2)-t)}function Md(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Sd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function bd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ed(i,t){return i+Math.random()*(t-i)}function wd(i){return i*(.5-Math.random())}function Td(i){i!==void 0&&(kc=i);let t=kc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ad(i){return i*Ms}function Rd(i){return i*As}function Cd(i){return(i&i-1)===0&&i!==0}function Id(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Pd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ld(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Di(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var dn={DEG2RAD:Ms,RAD2DEG:As,generateUUID:_i,clamp:Se,euclideanModulo:oc,mapLinear:_d,inverseLerp:xd,lerp:Ss,damp:yd,pingpong:vd,smoothstep:Md,smootherstep:Sd,randInt:bd,randFloat:Ed,randFloatSpread:wd,seededRandom:Td,degToRad:Ad,radToDeg:Rd,isPowerOfTwo:Cd,ceilPowerOfTwo:Id,floorPowerOfTwo:Pd,setQuaternionFromProperEuler:Ld,normalize:Le,denormalize:Di},ot=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],S=s[1],y=s[4],x=s[7],L=s[2],A=s[5],R=s[8];return r[0]=o*_+a*S+l*L,r[3]=o*m+a*y+l*A,r[6]=o*p+a*x+l*R,r[1]=c*_+h*S+u*L,r[4]=c*m+h*y+u*A,r[7]=c*p+h*x+u*R,r[2]=d*_+f*S+g*L,r[5]=d*m+f*y+g*A,r[8]=d*p+f*x+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Jo.makeScale(t,e)),this}rotate(t){return this.premultiply(Jo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Jo=new zt;function eu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nd(){let i=Rs("canvas");return i.style.display="block",i}var Hc={};function ys(i){i in Hc||(Hc[i]=!0,console.warn(i))}function Dd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ud(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function qd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Yt={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(i.r=Cn(i.r),i.g=Cn(i.g),i.b=Cn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gn?go:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Cn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gc=[.64,.33,.3,.6,.15,.06],Wc=[.2126,.7152,.0722],Xc=[.3127,.329],Yc=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zc=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt.define({[ns]:{primaries:Gc,whitePoint:Xc,transfer:go,toXYZ:Yc,fromXYZ:Zc,luminanceCoefficients:Wc,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:Gc,whitePoint:Xc,transfer:ne,toXYZ:Yc,fromXYZ:Zc,luminanceCoefficients:Wc,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}});var Mi,pl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Mi===void 0&&(Mi=Rs("canvas")),Mi.width=t.width,Mi.height=t.height;let n=Mi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Mi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cn(e[n]/255)*255):e[n]=Cn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Od=0,Or=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=_i(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($o(s[o].image)):r.push($o(s[o]))}else r=$o(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function $o(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fd=0,Ve=class i extends Zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=li,s=li,r=hn,o=ci,a=en,l=In,c=i.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=_i(),this.name="",this.source=new Or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fa:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case Ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fa:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case Ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Hh;Ve.DEFAULT_ANISOTROPY=1;var fe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,x=(f+1)/2,L=(p+1)/2,A=(h+d)/4,R=(u+_)/4,I=(g+m)/4;return y>x&&y>L?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=R/n):x>L?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=I/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=R/r,s=I/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ml=class extends Zn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ve(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Or(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends ml{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fr=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gl=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*_,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let L=Math.sqrt(y),A=Math.atan2(L,p*S);m=Math.sin(m*A)/L,a=Math.sin(a*A)/L}let x=a*S;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+_*x,m===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ko.copy(this).projectOnVector(t),this.sub(Ko)}reflect(t){return this.sub(Ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ko=new T,Jc=new sn,Ln=class{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qe):Qe.fromBufferAttribute(r,o),Qe.applyMatrix4(t.matrixWorld),this.expandByPoint(Qe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ir.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ir.copy(n.boundingBox)),ir.applyMatrix4(t.matrixWorld),this.union(ir)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qe),Qe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ps),sr.subVectors(this.max,ps),Si.subVectors(t.a,ps),bi.subVectors(t.b,ps),Ei.subVectors(t.c,ps),Fn.subVectors(bi,Si),Bn.subVectors(Ei,bi),Qn.subVectors(Si,Ei);let e=[0,-Fn.z,Fn.y,0,-Bn.z,Bn.y,0,-Qn.z,Qn.y,Fn.z,0,-Fn.x,Bn.z,0,-Bn.x,Qn.z,0,-Qn.x,-Fn.y,Fn.x,0,-Bn.y,Bn.x,0,-Qn.y,Qn.x,0];return!Qo(e,Si,bi,Ei,sr)||(e=[1,0,0,0,1,0,0,0,1],!Qo(e,Si,bi,Ei,sr))?!1:(rr.crossVectors(Fn,Bn),e=[rr.x,rr.y,rr.z],Qo(e,Si,bi,Ei,sr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},yn=[new T,new T,new T,new T,new T,new T,new T,new T],Qe=new T,ir=new Ln,Si=new T,bi=new T,Ei=new T,Fn=new T,Bn=new T,Qn=new T,ps=new T,sr=new T,rr=new T,jn=new T;function Qo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){jn.fromArray(i,r);let a=s.x*Math.abs(jn.x)+s.y*Math.abs(jn.y)+s.z*Math.abs(jn.z),l=t.dot(jn),c=e.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Bd=new Ln,ms=new T,jo=new T,Zi=class{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ms.subVectors(t,this.center);let e=ms.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ms,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ms.copy(t.center).add(jo)),this.expandByPoint(ms.copy(t.center).sub(jo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},vn=new T,ta=new T,or=new T,zn=new T,ea=new T,ar=new T,na=new T,Br=class{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vn.copy(this.origin).addScaledVector(this.direction,e),vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ta.copy(t).add(e).multiplyScalar(.5),or.copy(e).sub(t).normalize(),zn.copy(this.origin).sub(ta);let r=t.distanceTo(e)*.5,o=-this.direction.dot(or),a=zn.dot(this.direction),l=-zn.dot(or),c=zn.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ta).addScaledVector(or,d),f}intersectSphere(t,e){vn.subVectors(t.center,this.origin);let n=vn.dot(this.direction),s=vn.dot(vn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vn)!==null}intersectTriangle(t,e,n,s,r){ea.subVectors(e,t),ar.subVectors(n,t),na.crossVectors(ea,ar);let o=this.direction.dot(na),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zn.subVectors(this.origin,t);let l=a*this.direction.dot(ar.crossVectors(zn,ar));if(l<0)return null;let c=a*this.direction.dot(ea.cross(zn));if(c<0||l+c>o)return null;let h=-a*zn.dot(na);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/wi.setFromMatrixColumn(t,0).length(),r=1/wi.setFromMatrixColumn(t,1).length(),o=1/wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zd,t,Vd)}lookAt(t,e,n){let s=this.elements;return Oe.subVectors(t,e),Oe.lengthSq()===0&&(Oe.z=1),Oe.normalize(),Vn.crossVectors(n,Oe),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Oe.x+=1e-4:Oe.z+=1e-4,Oe.normalize(),Vn.crossVectors(n,Oe)),Vn.normalize(),lr.crossVectors(Oe,Vn),s[0]=Vn.x,s[4]=lr.x,s[8]=Oe.x,s[1]=Vn.y,s[5]=lr.y,s[9]=Oe.y,s[2]=Vn.z,s[6]=lr.z,s[10]=Oe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],y=n[7],x=n[11],L=n[15],A=s[0],R=s[4],I=s[8],b=s[12],v=s[1],P=s[5],z=s[9],O=s[13],V=s[2],Z=s[6],k=s[10],j=s[14],H=s[3],at=s[7],pt=s[11],vt=s[15];return r[0]=o*A+a*v+l*V+c*H,r[4]=o*R+a*P+l*Z+c*at,r[8]=o*I+a*z+l*k+c*pt,r[12]=o*b+a*O+l*j+c*vt,r[1]=h*A+u*v+d*V+f*H,r[5]=h*R+u*P+d*Z+f*at,r[9]=h*I+u*z+d*k+f*pt,r[13]=h*b+u*O+d*j+f*vt,r[2]=g*A+_*v+m*V+p*H,r[6]=g*R+_*P+m*Z+p*at,r[10]=g*I+_*z+m*k+p*pt,r[14]=g*b+_*O+m*j+p*vt,r[3]=S*A+y*v+x*V+L*H,r[7]=S*R+y*P+x*Z+L*at,r[11]=S*I+y*z+x*k+L*pt,r[15]=S*b+y*O+x*j+L*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+_*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],S=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,y=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,x=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,L=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,A=e*S+n*y+s*x+r*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=S*R,t[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*R,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*R,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*R,t[4]=y*R,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*R,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*R,t[8]=x*R,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*p-e*u*p)*R,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*R,t[12]=L*R,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*R,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,S=l*c,y=l*h,x=l*u,L=n.x,A=n.y,R=n.z;return s[0]=(1-(_+p))*L,s[1]=(f+x)*L,s[2]=(g-y)*L,s[3]=0,s[4]=(f-x)*A,s[5]=(1-(d+p))*A,s[6]=(m+S)*A,s[7]=0,s[8]=(g+y)*R,s[9]=(m-S)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=wi.set(s[0],s[1],s[2]).length(),o=wi.set(s[4],s[5],s[6]).length(),a=wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],je.copy(this);let c=1/r,h=1/o,u=1/a;return je.elements[0]*=c,je.elements[1]*=c,je.elements[2]*=c,je.elements[4]*=h,je.elements[5]*=h,je.elements[6]*=h,je.elements[8]*=u,je.elements[9]*=u,je.elements[10]*=u,e.setFromRotationMatrix(je),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Rn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(a===Rn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===qr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Rn){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,f=(n+s)*h,g,_;if(a===Rn)g=(o+r)*u,_=-2*u;else if(a===qr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},wi=new T,je=new Qt,zd=new T(0,0,0),Vd=new T(1,1,1),Vn=new T,lr=new T,Oe=new T,$c=new Qt,Kc=new sn,rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $c.makeRotationFromQuaternion(t),this.setFromRotationMatrix($c,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kc.setFromEuler(this),this.setFromQuaternion(Kc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kd=0,Qc=new T,Ti=new sn,Mn=new Qt,cr=new T,gs=new T,Hd=new T,Gd=new sn,jc=new T(1,0,0),th=new T(0,1,0),eh=new T(0,0,1),nh={type:"added"},Wd={type:"removed"},Ai={type:"childadded",child:null},ia={type:"childremoved",child:null},Ee=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new T,e=new rn,n=new sn,s=new T(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new zt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.premultiply(Ti),this}rotateX(t){return this.rotateOnAxis(jc,t)}rotateY(t){return this.rotateOnAxis(th,t)}rotateZ(t){return this.rotateOnAxis(eh,t)}translateOnAxis(t,e){return Qc.copy(t).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jc,t)}translateY(t){return this.translateOnAxis(th,t)}translateZ(t){return this.translateOnAxis(eh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cr.copy(t):cr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(gs,cr,this.up):Mn.lookAt(cr,gs,this.up),this.quaternion.setFromRotationMatrix(Mn),s&&(Mn.extractRotation(s.matrixWorld),Ti.setFromRotationMatrix(Mn),this.quaternion.premultiply(Ti.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nh),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wd),ia.child=t,this.dispatchEvent(ia),ia.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nh),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,t,Hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,Gd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ee.DEFAULT_UP=new T(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=new T,Sn=new T,sa=new T,bn=new T,Ri=new T,Ci=new T,ih=new T,ra=new T,oa=new T,aa=new T,la=new fe,ca=new fe,ha=new fe,oi=class i{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),tn.subVectors(t,e),s.cross(tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){tn.subVectors(s,e),Sn.subVectors(n,e),sa.subVectors(t,e);let o=tn.dot(tn),a=tn.dot(Sn),l=tn.dot(sa),c=Sn.dot(Sn),h=Sn.dot(sa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bn.x),l.addScaledVector(o,bn.y),l.addScaledVector(a,bn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return la.setScalar(0),ca.setScalar(0),ha.setScalar(0),la.fromBufferAttribute(t,e),ca.fromBufferAttribute(t,n),ha.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(la,r.x),o.addScaledVector(ca,r.y),o.addScaledVector(ha,r.z),o}static isFrontFacing(t,e,n,s){return tn.subVectors(n,e),Sn.subVectors(t,e),tn.cross(Sn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return tn.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),tn.cross(Sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ri.subVectors(s,n),Ci.subVectors(r,n),ra.subVectors(t,n);let l=Ri.dot(ra),c=Ci.dot(ra);if(l<=0&&c<=0)return e.copy(n);oa.subVectors(t,s);let h=Ri.dot(oa),u=Ci.dot(oa);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ri,o);aa.subVectors(t,r);let f=Ri.dot(aa),g=Ci.dot(aa);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ci,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return ih.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(ih,a);let p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Ri,o).addScaledVector(Ci,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},hr={h:0,s:0,l:0};function ua(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Yt.workingColorSpace){if(t=oc(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ua(o,r,t+1/3),this.g=ua(o,r,t),this.b=ua(o,r,t-1/3)}return Yt.toWorkingColorSpace(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=nu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return Yt.fromWorkingColorSpace(Ae.copy(this),t),Math.round(Se(Ae.r*255,0,255))*65536+Math.round(Se(Ae.g*255,0,255))*256+Math.round(Se(Ae.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace(Ae.copy(this),e);let n=Ae.r,s=Ae.g,r=Ae.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=Xe){Yt.fromWorkingColorSpace(Ae.copy(this),t);let e=Ae.r,n=Ae.g,s=Ae.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(hr);let n=Ss(kn.h,hr.h,e),s=Ss(kn.s,hr.s,e),r=Ss(kn.l,hr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ae=new Pt;Pt.NAMES=nu;var Xd=0,Nn=class extends Zn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=_i(),this.name="",this.blending=Oi,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ra,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ra&&(n.blendDst=this.blendDst),this.blendEquation!==ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Cs=class extends Nn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ge=new T,ur=new ot,Re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zc,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ur.fromBufferAttribute(this,e),ur.applyMatrix3(t),this.setXY(e,ur.x,ur.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Di(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Di(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Di(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zc&&(t.usage=this.usage),t}};var Vr=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var kr=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Gt=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yd=0,We=new Qt,da=new Ee,Ii=new T,Fe=new Ln,_s=new Ln,Me=new T,pe=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(eu(t)?kr:Vr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return We.makeRotationFromQuaternion(t),this.applyMatrix4(We),this}rotateX(t){return We.makeRotationX(t),this.applyMatrix4(We),this}rotateY(t){return We.makeRotationY(t),this.applyMatrix4(We),this}rotateZ(t){return We.makeRotationZ(t),this.applyMatrix4(We),this}translate(t,e,n){return We.makeTranslation(t,e,n),this.applyMatrix4(We),this}scale(t,e,n){return We.makeScale(t,e,n),this.applyMatrix4(We),this}lookAt(t){return da.lookAt(t),da.updateMatrix(),this.applyMatrix4(da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Gt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fe.setFromBufferAttribute(r),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,Fe.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,Fe.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(Fe.min),this.boundingBox.expandByPoint(Fe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){let n=this.boundingSphere.center;if(Fe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_s.setFromBufferAttribute(a),this.morphTargetsRelative?(Me.addVectors(Fe.min,_s.min),Fe.expandByPoint(Me),Me.addVectors(Fe.max,_s.max),Fe.expandByPoint(Me)):(Fe.expandByPoint(_s.min),Fe.expandByPoint(_s.max))}Fe.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Me.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Me));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Me.fromBufferAttribute(a,c),l&&(Ii.fromBufferAttribute(t,c),Me.add(Ii)),s=Math.max(s,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new T,l[I]=new T;let c=new T,h=new T,u=new T,d=new ot,f=new ot,g=new ot,_=new T,m=new T;function p(I,b,v){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[I].add(_),a[b].add(_),a[v].add(_),l[I].add(m),l[b].add(m),l[v].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,b=S.length;I<b;++I){let v=S[I],P=v.start,z=v.count;for(let O=P,V=P+z;O<V;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let y=new T,x=new T,L=new T,A=new T;function R(I){L.fromBufferAttribute(s,I),A.copy(L);let b=a[I];y.copy(b),y.sub(L.multiplyScalar(L.dot(b))).normalize(),x.crossVectors(A,b);let P=x.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,P)}for(let I=0,b=S.length;I<b;++I){let v=S[I],P=v.start,z=v.count;for(let O=P,V=P+z;O<V;O+=3)R(t.getX(O+0)),R(t.getX(O+1)),R(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new T,r=new T,o=new T,a=new T,l=new T,c=new T,h=new T,u=new T;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Re(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sh=new Qt,ti=new Br,dr=new Zi,rh=new T,fr=new T,pr=new T,mr=new T,fa=new T,gr=new T,oh=new T,_r=new T,ue=class extends Ee{constructor(t=new pe,e=new Cs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){gr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(fa.fromBufferAttribute(u,t),o?gr.addScaledVector(fa,h):gr.addScaledVector(fa.sub(e),h))}e.add(gr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(r),ti.copy(t.ray).recast(t.near),!(dr.containsPoint(ti.origin)===!1&&(ti.intersectSphere(dr,rh)===null||ti.origin.distanceToSquared(rh)>(t.far-t.near)**2))&&(sh.copy(r).invert(),ti.copy(t.ray).applyMatrix4(sh),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ti)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,L=y;x<L;x+=3){let A=a.getX(x),R=a.getX(x+1),I=a.getX(x+2);s=xr(this,p,t,n,c,h,u,A,R,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let S=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=xr(this,o,t,n,c,h,u,S,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,L=y;x<L;x+=3){let A=x,R=x+1,I=x+2;s=xr(this,p,t,n,c,h,u,A,R,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let S=m,y=m+1,x=m+2;s=xr(this,o,t,n,c,h,u,S,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Zd(i,t,e,n,s,r,o,a){let l;if(t.side===Ue?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Yn,a),l===null)return null;_r.copy(a),_r.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(_r);return c<e.near||c>e.far?null:{distance:c,point:_r.clone(),object:i}}function xr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,fr),i.getVertexPosition(l,pr),i.getVertexPosition(c,mr);let h=Zd(i,t,e,n,fr,pr,mr,oh);if(h){let u=new T;oi.getBarycoord(oh,fr,pr,mr,u),s&&(h.uv=oi.getInterpolatedAttribute(s,a,l,c,u,new ot)),r&&(h.uv1=oi.getInterpolatedAttribute(r,a,l,c,u,new ot)),o&&(h.normal=oi.getInterpolatedAttribute(o,a,l,c,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new T,materialIndex:0};oi.getNormal(fr,pr,mr,d.normal),h.face=d,h.barycoord=u}return h}var ui=class i extends pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2));function g(_,m,p,S,y,x,L,A,R,I,b){let v=x/R,P=L/I,z=x/2,O=L/2,V=A/2,Z=R+1,k=I+1,j=0,H=0,at=new T;for(let pt=0;pt<k;pt++){let vt=pt*P-O;for(let Ot=0;Ot<Z;Ot++){let Jt=Ot*v-z;at[_]=Jt*S,at[m]=vt*y,at[p]=V,c.push(at.x,at.y,at.z),at[_]=0,at[m]=0,at[p]=A>0?1:-1,h.push(at.x,at.y,at.z),u.push(Ot/R),u.push(1-pt/I),j+=1}}for(let pt=0;pt<I;pt++)for(let vt=0;vt<R;vt++){let Ot=d+vt+Z*pt,Jt=d+vt+Z*(pt+1),Y=d+(vt+1)+Z*(pt+1),nt=d+(vt+1)+Z*pt;l.push(Ot,Jt,nt),l.push(Jt,Y,nt),H+=6}a.addGroup(f,H,b),f+=H,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ji(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ne(i){let t={};for(let e=0;e<i.length;e++){let n=Ji(i[e]);for(let s in n)t[s]=n[s]}return t}function Jd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function iu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var $d={clone:Ji,merge:Ne},Kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends Nn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kd,this.fragmentShader=Qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ji(t.uniforms),this.uniformsGroups=Jd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Hr=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Rn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hn=new T,ah=new ot,lh=new ot,Be=class extends Hr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=As*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return As*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z)}getViewSize(t,e){return this.getViewBounds(t,ah,lh),e.subVectors(lh,ah)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ms*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Pi=-90,Li=1,_l=class extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(Pi,Li,t,e);s.layers=this.layers,this.add(s);let r=new Be(Pi,Li,t,e);r.layers=this.layers,this.add(r);let o=new Be(Pi,Li,t,e);o.layers=this.layers,this.add(o);let a=new Be(Pi,Li,t,e);a.layers=this.layers,this.add(a);let l=new Be(Pi,Li,t,e);l.layers=this.layers,this.add(l);let c=new Be(Pi,Li,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Gr=class extends Ve{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Gi,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xl=class extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Gr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ui(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:Wn});r.uniforms.tEquirect.value=e;let o=new ue(s,r),a=e.minFilter;return e.minFilter===ci&&(e.minFilter=hn),new _l(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},pa=new T,jd=new T,tf=new zt,Tn=class{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pa.subVectors(n,e).cross(jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(pa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||tf.getNormalMatrix(t),s=this.coplanarPoint(pa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ei=new Zi,yr=new T,Is=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,o=new Tn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],S=s[13],y=s[14],x=s[15];if(n[0].setComponents(l-r,d-c,m-f,x-p).normalize(),n[1].setComponents(l+r,d+c,m+f,x+p).normalize(),n[2].setComponents(l+o,d+h,m+g,x+S).normalize(),n[3].setComponents(l-o,d-h,m-g,x-S).normalize(),n[4].setComponents(l-a,d-u,m-_,x-y).normalize(),e===Rn)n[5].setComponents(l+a,d+u,m+_,x+y).normalize();else if(e===qr)n[5].setComponents(a,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(t){return ei.center.set(0,0,0),ei.radius=.7071067811865476,ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yr.x=s.normal.x>0?t.max.x:t.min.x,yr.y=s.normal.y>0?t.max.y:t.min.y,yr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function su(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ef(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Wr=class i extends pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let S=p*d-o;for(let y=0;y<c;y++){let x=y*u-r;g.push(x,-S,0),_.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let y=S+c*p,x=S+c*(p+1),L=S+1+c*(p+1),A=S+1+c*p;f.push(y,x,A),f.push(x,L,A)}this.setIndex(f),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(_,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sf=`#ifdef USE_ALPHAHASH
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
#endif`,rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cf=`#ifdef USE_AOMAP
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
#endif`,hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uf=`#ifdef USE_BATCHING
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
#endif`,df=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gf=`#ifdef USE_IRIDESCENCE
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
#endif`,_f=`#ifdef USE_BUMPMAP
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tf=`#define PI 3.141592653589793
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
} // validated`,Af=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rf=`vec3 transformedNormal = objectNormal;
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
#endif`,Cf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Df=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gf=`#ifdef USE_GRADIENTMAP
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
}`,Wf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zf=`uniform bool receiveShadow;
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
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,$f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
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
#endif`,ep=`struct PhysicalMaterial {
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
}`,np=`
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,op=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dp=`#if defined( USE_POINTS_UV )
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
#endif`,fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xp=`#ifdef USE_MORPHTARGETS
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
#endif`,yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wp=`#ifdef USE_NORMALMAP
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
#endif`,Tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Op=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vp=`float getShadowMask() {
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
}`,kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hp=`#ifdef USE_SKINNING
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
#endif`,Gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,Xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$p=`#ifdef USE_TRANSMISSION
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
#endif`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,im=`uniform sampler2D t2D;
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`#include <common>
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
}`,cm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,hm=`#define DISTANCE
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
}`,um=`#define DISTANCE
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`uniform float scale;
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#include <common>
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
}`,_m=`uniform vec3 diffuse;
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
}`,xm=`#define LAMBERT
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
}`,ym=`#define LAMBERT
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
}`,vm=`#define MATCAP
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
}`,Mm=`#define MATCAP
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
}`,Sm=`#define NORMAL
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
}`,bm=`#define NORMAL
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
}`,Em=`#define PHONG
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
}`,wm=`#define PHONG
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
}`,Tm=`#define STANDARD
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
}`,Am=`#define STANDARD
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
}`,Rm=`#define TOON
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
}`,Cm=`#define TOON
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
}`,Im=`uniform float size;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,Nm=`uniform vec3 color;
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
}`,Dm=`uniform float rotation;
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
}`,Um=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:nf,alphahash_pars_fragment:sf,alphamap_fragment:rf,alphamap_pars_fragment:of,alphatest_fragment:af,alphatest_pars_fragment:lf,aomap_fragment:cf,aomap_pars_fragment:hf,batching_pars_vertex:uf,batching_vertex:df,begin_vertex:ff,beginnormal_vertex:pf,bsdfs:mf,iridescence_fragment:gf,bumpmap_pars_fragment:_f,clipping_planes_fragment:xf,clipping_planes_pars_fragment:yf,clipping_planes_pars_vertex:vf,clipping_planes_vertex:Mf,color_fragment:Sf,color_pars_fragment:bf,color_pars_vertex:Ef,color_vertex:wf,common:Tf,cube_uv_reflection_fragment:Af,defaultnormal_vertex:Rf,displacementmap_pars_vertex:Cf,displacementmap_vertex:If,emissivemap_fragment:Pf,emissivemap_pars_fragment:Lf,colorspace_fragment:Nf,colorspace_pars_fragment:Df,envmap_fragment:Uf,envmap_common_pars_fragment:qf,envmap_pars_fragment:Of,envmap_pars_vertex:Ff,envmap_physical_pars_fragment:Jf,envmap_vertex:Bf,fog_vertex:zf,fog_pars_vertex:Vf,fog_fragment:kf,fog_pars_fragment:Hf,gradientmap_pars_fragment:Gf,lightmap_pars_fragment:Wf,lights_lambert_fragment:Xf,lights_lambert_pars_fragment:Yf,lights_pars_begin:Zf,lights_toon_fragment:$f,lights_toon_pars_fragment:Kf,lights_phong_fragment:Qf,lights_phong_pars_fragment:jf,lights_physical_fragment:tp,lights_physical_pars_fragment:ep,lights_fragment_begin:np,lights_fragment_maps:ip,lights_fragment_end:sp,logdepthbuf_fragment:rp,logdepthbuf_pars_fragment:op,logdepthbuf_pars_vertex:ap,logdepthbuf_vertex:lp,map_fragment:cp,map_pars_fragment:hp,map_particle_fragment:up,map_particle_pars_fragment:dp,metalnessmap_fragment:fp,metalnessmap_pars_fragment:pp,morphinstance_vertex:mp,morphcolor_vertex:gp,morphnormal_vertex:_p,morphtarget_pars_vertex:xp,morphtarget_vertex:yp,normal_fragment_begin:vp,normal_fragment_maps:Mp,normal_pars_fragment:Sp,normal_pars_vertex:bp,normal_vertex:Ep,normalmap_pars_fragment:wp,clearcoat_normal_fragment_begin:Tp,clearcoat_normal_fragment_maps:Ap,clearcoat_pars_fragment:Rp,iridescence_pars_fragment:Cp,opaque_fragment:Ip,packing:Pp,premultiplied_alpha_fragment:Lp,project_vertex:Np,dithering_fragment:Dp,dithering_pars_fragment:Up,roughnessmap_fragment:qp,roughnessmap_pars_fragment:Op,shadowmap_pars_fragment:Fp,shadowmap_pars_vertex:Bp,shadowmap_vertex:zp,shadowmask_pars_fragment:Vp,skinbase_vertex:kp,skinning_pars_vertex:Hp,skinning_vertex:Gp,skinnormal_vertex:Wp,specularmap_fragment:Xp,specularmap_pars_fragment:Yp,tonemapping_fragment:Zp,tonemapping_pars_fragment:Jp,transmission_fragment:$p,transmission_pars_fragment:Kp,uv_pars_fragment:Qp,uv_pars_vertex:jp,uv_vertex:tm,worldpos_vertex:em,background_vert:nm,background_frag:im,backgroundCube_vert:sm,backgroundCube_frag:rm,cube_vert:om,cube_frag:am,depth_vert:lm,depth_frag:cm,distanceRGBA_vert:hm,distanceRGBA_frag:um,equirect_vert:dm,equirect_frag:fm,linedashed_vert:pm,linedashed_frag:mm,meshbasic_vert:gm,meshbasic_frag:_m,meshlambert_vert:xm,meshlambert_frag:ym,meshmatcap_vert:vm,meshmatcap_frag:Mm,meshnormal_vert:Sm,meshnormal_frag:bm,meshphong_vert:Em,meshphong_frag:wm,meshphysical_vert:Tm,meshphysical_frag:Am,meshtoon_vert:Rm,meshtoon_frag:Cm,points_vert:Im,points_frag:Pm,shadow_vert:Lm,shadow_frag:Nm,sprite_vert:Dm,sprite_frag:Um},lt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},cn={basic:{uniforms:Ne([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Ne([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Ne([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Ne([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Ne([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Ne([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Ne([lt.points,lt.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Ne([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Ne([lt.common,lt.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Ne([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Ne([lt.sprite,lt.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:Ne([lt.common,lt.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:Ne([lt.lights,lt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};cn.physical={uniforms:Ne([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var vr={r:0,b:0,g:0},ni=new rn,qm=new Qt;function Om(i,t,e,n,s,r,o){let a=new Pt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?e:t).get(y)),y}function _(S){let y=!1,x=g(S);x===null?p(a,l):x&&x.isColor&&(p(x,1),y=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,y){let x=g(y);x&&(x.isCubeTexture||x.mapping===mo)?(h===void 0&&(h=new ue(new ui(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:Ji(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ni.copy(y.backgroundRotation),ni.x*=-1,ni.y*=-1,ni.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qm.makeRotationFromEuler(ni)),h.material.toneMapped=Yt.getTransfer(x.colorSpace)!==ne,(u!==x||d!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ue(new Wr(2,2),new un({name:"BackgroundMaterial",uniforms:Ji(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(x.colorSpace)!==ne,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,y){S.getRGB(vr,iu(i)),n.buffers.color.setClear(vr.r,vr.g,vr.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:_,addToRenderList:m}}function Fm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,P,z,O,V){let Z=!1,k=u(O,z,P);r!==k&&(r=k,c(r.object)),Z=f(v,O,z,V),Z&&g(v,O,z,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,x(v,P,z,O),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,P,z){let O=z.wireframe===!0,V=n[v.id];V===void 0&&(V={},n[v.id]=V);let Z=V[P.id];Z===void 0&&(Z={},V[P.id]=Z);let k=Z[O];return k===void 0&&(k=d(l()),Z[O]=k),k}function d(v){let P=[],z=[],O=[];for(let V=0;V<e;V++)P[V]=0,z[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:O,object:v,attributes:{},index:null}}function f(v,P,z,O){let V=r.attributes,Z=P.attributes,k=0,j=z.getAttributes();for(let H in j)if(j[H].location>=0){let pt=V[H],vt=Z[H];if(vt===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(vt=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(vt=v.instanceColor)),pt===void 0||pt.attribute!==vt||vt&&pt.data!==vt.data)return!0;k++}return r.attributesNum!==k||r.index!==O}function g(v,P,z,O){let V={},Z=P.attributes,k=0,j=z.getAttributes();for(let H in j)if(j[H].location>=0){let pt=Z[H];pt===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(pt=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(pt=v.instanceColor));let vt={};vt.attribute=pt,pt&&pt.data&&(vt.data=pt.data),V[H]=vt,k++}r.attributes=V,r.attributesNum=k,r.index=O}function _(){let v=r.newAttributes;for(let P=0,z=v.length;P<z;P++)v[P]=0}function m(v){p(v,0)}function p(v,P){let z=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;z[v]=1,O[v]===0&&(i.enableVertexAttribArray(v),O[v]=1),V[v]!==P&&(i.vertexAttribDivisor(v,P),V[v]=P)}function S(){let v=r.newAttributes,P=r.enabledAttributes;for(let z=0,O=P.length;z<O;z++)P[z]!==v[z]&&(i.disableVertexAttribArray(z),P[z]=0)}function y(v,P,z,O,V,Z,k){k===!0?i.vertexAttribIPointer(v,P,z,V,Z):i.vertexAttribPointer(v,P,z,O,V,Z)}function x(v,P,z,O){_();let V=O.attributes,Z=z.getAttributes(),k=P.defaultAttributeValues;for(let j in Z){let H=Z[j];if(H.location>=0){let at=V[j];if(at===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(at=v.instanceColor)),at!==void 0){let pt=at.normalized,vt=at.itemSize,Ot=t.get(at);if(Ot===void 0)continue;let Jt=Ot.buffer,Y=Ot.type,nt=Ot.bytesPerElement,Mt=Y===i.INT||Y===i.UNSIGNED_INT||at.gpuType===jl;if(at.isInterleavedBufferAttribute){let st=at.data,Rt=st.stride,Dt=at.offset;if(st.isInstancedInterleavedBuffer){for(let Lt=0;Lt<H.locationSize;Lt++)p(H.location+Lt,st.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Lt=0;Lt<H.locationSize;Lt++)m(H.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let Lt=0;Lt<H.locationSize;Lt++)y(H.location+Lt,vt/H.locationSize,Y,pt,Rt*nt,(Dt+vt/H.locationSize*Lt)*nt,Mt)}else{if(at.isInstancedBufferAttribute){for(let st=0;st<H.locationSize;st++)p(H.location+st,at.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let st=0;st<H.locationSize;st++)m(H.location+st);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let st=0;st<H.locationSize;st++)y(H.location+st,vt/H.locationSize,Y,pt,vt*nt,vt/H.locationSize*st*nt,Mt)}}else if(k!==void 0){let pt=k[j];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(H.location,pt);break;case 3:i.vertexAttrib3fv(H.location,pt);break;case 4:i.vertexAttrib4fv(H.location,pt);break;default:i.vertexAttrib1fv(H.location,pt)}}}}S()}function L(){I();for(let v in n){let P=n[v];for(let z in P){let O=P[z];for(let V in O)h(O[V].object),delete O[V];delete P[z]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let P=n[v.id];for(let z in P){let O=P[z];for(let V in O)h(O[V].object),delete O[V];delete P[z]}delete n[v.id]}function R(v){for(let P in n){let z=n[P];if(z[v.id]===void 0)continue;let O=z[v.id];for(let V in O)h(O[V].object),delete O[V];delete z[v.id]}}function I(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function Bm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function zm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==en&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let I=R===Fs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==In&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==An&&!I)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:L,maxSamples:A}}function Vm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Tn,a=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,y=S*4,x=p.clippingState||null;l.value=x,x=h(g,d,y,f);for(let L=0;L!==y;++L)x[L]=e[L];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==_;++y,x+=4)o.copy(u[y]).applyMatrix4(S,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function km(i){let t=new WeakMap;function e(o,a){return a===qa?o.mapping=Gi:a===Oa&&(o.mapping=Wi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===qa||a===Oa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new xl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var $i=class extends Hr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ui=4,ch=[.125,.215,.35,.446,.526,.582],ai=20,ma=new $i,hh=new Pt,ga=null,_a=0,xa=0,ya=!1,si=(1+Math.sqrt(5))/2,Ni=1/si,uh=[new T(-si,Ni,0),new T(si,Ni,0),new T(-Ni,0,si),new T(Ni,0,si),new T(0,si,-Ni),new T(0,si,Ni),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],Xr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ga=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),xa=this._renderer.getActiveMipmapLevel(),ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ga,_a,xa),this._renderer.xr.enabled=ya,t.scissorTest=!1,Mr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gi||t.mapping===Wi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ga=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),xa=this._renderer.getActiveMipmapLevel(),ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:Fs,format:en,colorSpace:ns,depthBuffer:!1},s=dh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hm(r)),this._blurMaterial=Gm(r,t,e)}return s}_compileMaterial(t){let e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,ma)}_sceneToCubeUV(t,e,n,s){let a=new Be(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(hh),h.toneMapping=Xn,h.autoClear=!1;let f=new Cs({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),g=new ue(new ui,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(hh),_=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):S===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let y=this._cubeSize;Mr(s,S*y,p>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Gi||t.mapping===Wi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Mr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ma)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=uh[(s-r-1)%uh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ue(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ai-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ai;m>ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ai}`);let p=[],S=0;for(let R=0;R<ai;++R){let I=R/_,b=Math.exp(-I*I/2);p.push(b),R===0?S+=b:R<m&&(S+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let x=this._sizeLods[s],L=3*x*(s>y-Ui?s-y+Ui:0),A=4*(this._cubeSize-x);Mr(e,L,A,3*x,2*x),l.setRenderTarget(e),l.render(u,ma)}};function Hm(i){let t=[],e=[],n=[],s=i,r=i-Ui+1+ch.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ui?l=ch[o-i+Ui-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*f),y=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let A=0;A<f;A++){let R=A%3*2/3-1,I=A>2?0:-1,b=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];S.set(b,_*g*A),y.set(d,m*g*A);let v=[A,A,A,A,A,A];x.set(v,p*g*A)}let L=new pe;L.setAttribute("position",new Re(S,_)),L.setAttribute("uv",new Re(y,m)),L.setAttribute("faceIndex",new Re(x,p)),t.push(L),s>Ui&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function dh(i,t,e){let n=new Pn(i,t,e);return n.texture.mapping=mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Gm(i,t,e){let n=new Float32Array(ai),s=new T(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ac(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function fh(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ac(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function ph(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function ac(){return`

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
	`}function Wm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===qa||l===Oa,h=l===Gi||l===Wi;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Xr(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Xr(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Xm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ys("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ym(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let S=f.array;_=f.version;for(let y=0,x=S.length;y<x;y+=3){let L=S[y+0],A=S[y+1],R=S[y+2];d.push(L,A,A,R,R,L)}}else if(g!==void 0){let S=g.array;_=g.version;for(let y=0,x=S.length/3-1;y<x;y+=3){let L=y+0,A=y+1,R=y+2;d.push(L,A,A,R,R,L)}}else return;let m=new(eu(d)?kr:Vr)(d,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Zm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*_[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Jm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $m(i,t,e){let n=new WeakMap,s=new fe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,L=1;x>t.maxTextureSize&&(L=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let A=new Float32Array(x*L*4*u),R=new Fr(A,x,L,u);R.type=An,R.needsUpdate=!0;let I=y*4;for(let v=0;v<u;v++){let P=m[v],z=p[v],O=S[v],V=x*L*4*v;for(let Z=0;Z<P.count;Z++){let k=Z*I;f===!0&&(s.fromBufferAttribute(P,Z),A[V+k+0]=s.x,A[V+k+1]=s.y,A[V+k+2]=s.z,A[V+k+3]=0),g===!0&&(s.fromBufferAttribute(z,Z),A[V+k+4]=s.x,A[V+k+5]=s.y,A[V+k+6]=s.z,A[V+k+7]=0),_===!0&&(s.fromBufferAttribute(O,Z),A[V+k+8]=s.x,A[V+k+9]=s.y,A[V+k+10]=s.z,A[V+k+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new ot(x,L)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Km(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Yr=class extends Ve{constructor(t,e,n,s,r,o,a,l,c,h=Fi){if(h!==Fi&&h!==Yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Fi&&(n=hi),n===void 0&&h===Yi&&(n=Xi),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ru=new Ve,mh=new Yr(1,1),ou=new Fr,au=new gl,lu=new Gr,gh=[],_h=[],xh=new Float32Array(16),yh=new Float32Array(9),vh=new Float32Array(4);function is(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gh[s];if(r===void 0&&(r=new Float32Array(s),gh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _o(i,t){let e=_h[t];e===void 0&&(e=new Int32Array(t),_h[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Qm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2fv(this.addr,t),ye(e,t)}}function t0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;i.uniform3fv(this.addr,t),ye(e,t)}}function e0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4fv(this.addr,t),ye(e,t)}}function n0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(xe(e,n))return;vh.set(n),i.uniformMatrix2fv(this.addr,!1,vh),ye(e,n)}}function i0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(xe(e,n))return;yh.set(n),i.uniformMatrix3fv(this.addr,!1,yh),ye(e,n)}}function s0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(xe(e,n))return;xh.set(n),i.uniformMatrix4fv(this.addr,!1,xh),ye(e,n)}}function r0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function o0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2iv(this.addr,t),ye(e,t)}}function a0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3iv(this.addr,t),ye(e,t)}}function l0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4iv(this.addr,t),ye(e,t)}}function c0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function h0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2uiv(this.addr,t),ye(e,t)}}function u0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3uiv(this.addr,t),ye(e,t)}}function d0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4uiv(this.addr,t),ye(e,t)}}function f0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(mh.compareFunction=tu,r=mh):r=ru,e.setTexture2D(t||r,s)}function p0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||au,s)}function m0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||lu,s)}function g0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ou,s)}function _0(i){switch(i){case 5126:return Qm;case 35664:return jm;case 35665:return t0;case 35666:return e0;case 35674:return n0;case 35675:return i0;case 35676:return s0;case 5124:case 35670:return r0;case 35667:case 35671:return o0;case 35668:case 35672:return a0;case 35669:case 35673:return l0;case 5125:return c0;case 36294:return h0;case 36295:return u0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return g0}}function x0(i,t){i.uniform1fv(this.addr,t)}function y0(i,t){let e=is(t,this.size,2);i.uniform2fv(this.addr,e)}function v0(i,t){let e=is(t,this.size,3);i.uniform3fv(this.addr,e)}function M0(i,t){let e=is(t,this.size,4);i.uniform4fv(this.addr,e)}function S0(i,t){let e=is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function b0(i,t){let e=is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function E0(i,t){let e=is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function w0(i,t){i.uniform1iv(this.addr,t)}function T0(i,t){i.uniform2iv(this.addr,t)}function A0(i,t){i.uniform3iv(this.addr,t)}function R0(i,t){i.uniform4iv(this.addr,t)}function C0(i,t){i.uniform1uiv(this.addr,t)}function I0(i,t){i.uniform2uiv(this.addr,t)}function P0(i,t){i.uniform3uiv(this.addr,t)}function L0(i,t){i.uniform4uiv(this.addr,t)}function N0(i,t,e){let n=this.cache,s=t.length,r=_o(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ru,r[o])}function D0(i,t,e){let n=this.cache,s=t.length,r=_o(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||au,r[o])}function U0(i,t,e){let n=this.cache,s=t.length,r=_o(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||lu,r[o])}function q0(i,t,e){let n=this.cache,s=t.length,r=_o(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ou,r[o])}function O0(i){switch(i){case 5126:return x0;case 35664:return y0;case 35665:return v0;case 35666:return M0;case 35674:return S0;case 35675:return b0;case 35676:return E0;case 5124:case 35670:return w0;case 35667:case 35671:return T0;case 35668:case 35672:return A0;case 35669:case 35673:return R0;case 5125:return C0;case 36294:return I0;case 36295:return P0;case 36296:return L0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return D0;case 35680:case 36300:case 36308:case 36293:return U0;case 36289:case 36303:case 36311:case 36292:return q0}}var yl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_0(e.type)}},vl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=O0(e.type)}},Ml=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},va=/(\w+)(\])?(\[|\.)?/g;function Mh(i,t){i.seq.push(t),i.map[t.id]=t}function F0(i,t,e){let n=i.name,s=n.length;for(va.lastIndex=0;;){let r=va.exec(n),o=va.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Mh(e,c===void 0?new yl(a,i,t):new vl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ml(a),Mh(e,u)),e=u}}}var zi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);F0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Sh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var B0=37297,z0=0;function V0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var bh=new zt;function k0(i){Yt._getMatrix(bh,Yt.workingColorSpace,i);let t=`mat3( ${bh.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(i)){case go:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Eh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+V0(i.getShaderSource(t),o)}else return s}function H0(i,t){let e=k0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function G0(i,t){let e;switch(t){case ju:e="Linear";break;case td:e="Reinhard";break;case ed:e="Cineon";break;case nd:e="ACESFilmic";break;case sd:e="AgX";break;case rd:e="Neutral";break;case id:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sr=new T;function W0(){Yt.getLuminanceCoefficients(Sr);let i=Sr.x.toFixed(4),t=Sr.y.toFixed(4),e=Sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function Y0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function vs(i){return i!==""}function wh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Th(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var J0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sl(i){return i.replace(J0,K0)}var $0=new Map;function K0(i,t){let e=kt[t];if(e===void 0){let n=$0.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Sl(e)}var Q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ah(i){return i.replace(Q0,j0)}function j0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function tg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Lu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(t="SHADOWMAP_TYPE_VSM"),t}function eg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gi:case Wi:t="ENVMAP_TYPE_CUBE";break;case mo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ng(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Wi:t="ENVMAP_MODE_REFRACTION";break}return t}function ig(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ql:t="ENVMAP_BLENDING_MULTIPLY";break;case Ku:t="ENVMAP_BLENDING_MIX";break;case Qu:t="ENVMAP_BLENDING_ADD";break}return t}function sg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function rg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=tg(e),c=eg(e),h=ng(e),u=ig(e),d=sg(e),f=X0(e),g=Y0(r),_=s.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vs).join(`
`),p.length>0&&(p+=`
`)):(m=[Rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),p=[Rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?kt.tonemapping_pars_fragment:"",e.toneMapping!==Xn?G0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,H0("linearToOutputTexel",e.outputColorSpace),W0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vs).join(`
`)),o=Sl(o),o=wh(o,e),o=Th(o,e),a=Sl(a),a=wh(a,e),a=Th(a,e),o=Ah(o),a=Ah(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=S+m+o,x=S+p+a,L=Sh(s,s.VERTEX_SHADER,y),A=Sh(s,s.FRAGMENT_SHADER,x);s.attachShader(_,L),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(P){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(L).trim(),V=s.getShaderInfoLog(A).trim(),Z=!0,k=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,L,A);else{let j=Eh(s,L,"vertex"),H=Eh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+j+`
`+H)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||V==="")&&(k=!1);k&&(P.diagnostics={runnable:Z,programLog:z,vertexShader:{log:O,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(L),s.deleteShader(A),I=new zi(s,_),b=Z0(s,_)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,B0)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=A,this}var og=0,bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new El(t),e.set(t,n)),n}},El=class{constructor(t){this.id=og++,this.code=t,this.usedTimes=0}};function ag(i,t,e,n,s,r,o){let a=new zr,l=new bl,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,v,P,z,O){let V=z.fog,Z=O.geometry,k=b.isMeshStandardMaterial?z.environment:null,j=(b.isMeshStandardMaterial?e:t).get(b.envMap||k),H=j&&j.mapping===mo?j.image.height:null,at=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let pt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,vt=pt!==void 0?pt.length:0,Ot=0;Z.morphAttributes.position!==void 0&&(Ot=1),Z.morphAttributes.normal!==void 0&&(Ot=2),Z.morphAttributes.color!==void 0&&(Ot=3);let Jt,Y,nt,Mt;if(at){let te=cn[at];Jt=te.vertexShader,Y=te.fragmentShader}else Jt=b.vertexShader,Y=b.fragmentShader,l.update(b),nt=l.getVertexShaderID(b),Mt=l.getFragmentShaderID(b);let st=i.getRenderTarget(),Rt=i.state.buffers.depth.getReversed(),Dt=O.isInstancedMesh===!0,Lt=O.isBatchedMesh===!0,Xt=!!b.map,$=!!b.matcap,et=!!j,C=!!b.aoMap,Tt=!!b.lightMap,Q=!!b.bumpMap,_t=!!b.normalMap,rt=!!b.displacementMap,Ct=!!b.emissiveMap,mt=!!b.metalnessMap,w=!!b.roughnessMap,M=b.anisotropy>0,q=b.clearcoat>0,W=b.dispersion>0,K=b.iridescence>0,X=b.sheen>0,St=b.transmission>0,ct=M&&!!b.anisotropyMap,gt=q&&!!b.clearcoatMap,Ht=q&&!!b.clearcoatNormalMap,tt=q&&!!b.clearcoatRoughnessMap,xt=K&&!!b.iridescenceMap,It=K&&!!b.iridescenceThicknessMap,Nt=X&&!!b.sheenColorMap,yt=X&&!!b.sheenRoughnessMap,Wt=!!b.specularMap,Vt=!!b.specularColorMap,se=!!b.specularIntensityMap,N=St&&!!b.transmissionMap,ht=St&&!!b.thicknessMap,G=!!b.gradientMap,J=!!b.alphaMap,ft=b.alphaTest>0,ut=!!b.alphaHash,Ft=!!b.extensions,de=Xn;b.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(de=i.toneMapping);let we={shaderID:at,shaderType:b.type,shaderName:b.name,vertexShader:Jt,fragmentShader:Y,defines:b.defines,customVertexShaderID:nt,customFragmentShaderID:Mt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Lt,batchingColor:Lt&&O._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&O.instanceColor!==null,instancingMorph:Dt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ns,alphaToCoverage:!!b.alphaToCoverage,map:Xt,matcap:$,envMap:et,envMapMode:et&&j.mapping,envMapCubeUVHeight:H,aoMap:C,lightMap:Tt,bumpMap:Q,normalMap:_t,displacementMap:d&&rt,emissiveMap:Ct,normalMapObjectSpace:_t&&b.normalMapType===cd,normalMapTangentSpace:_t&&b.normalMapType===rc,metalnessMap:mt,roughnessMap:w,anisotropy:M,anisotropyMap:ct,clearcoat:q,clearcoatMap:gt,clearcoatNormalMap:Ht,clearcoatRoughnessMap:tt,dispersion:W,iridescence:K,iridescenceMap:xt,iridescenceThicknessMap:It,sheen:X,sheenColorMap:Nt,sheenRoughnessMap:yt,specularMap:Wt,specularColorMap:Vt,specularIntensityMap:se,transmission:St,transmissionMap:N,thicknessMap:ht,gradientMap:G,opaque:b.transparent===!1&&b.blending===Oi&&b.alphaToCoverage===!1,alphaMap:J,alphaTest:ft,alphaHash:ut,combine:b.combine,mapUv:Xt&&_(b.map.channel),aoMapUv:C&&_(b.aoMap.channel),lightMapUv:Tt&&_(b.lightMap.channel),bumpMapUv:Q&&_(b.bumpMap.channel),normalMapUv:_t&&_(b.normalMap.channel),displacementMapUv:rt&&_(b.displacementMap.channel),emissiveMapUv:Ct&&_(b.emissiveMap.channel),metalnessMapUv:mt&&_(b.metalnessMap.channel),roughnessMapUv:w&&_(b.roughnessMap.channel),anisotropyMapUv:ct&&_(b.anisotropyMap.channel),clearcoatMapUv:gt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Ht&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:It&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:yt&&_(b.sheenRoughnessMap.channel),specularMapUv:Wt&&_(b.specularMap.channel),specularColorMapUv:Vt&&_(b.specularColorMap.channel),specularIntensityMapUv:se&&_(b.specularIntensityMap.channel),transmissionMapUv:N&&_(b.transmissionMap.channel),thicknessMapUv:ht&&_(b.thicknessMap.channel),alphaMapUv:J&&_(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(_t||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Z.attributes.uv&&(Xt||J),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Rt,skinning:O.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Ot,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:Xt&&b.map.isVideoTexture===!0&&Yt.getTransfer(b.map.colorSpace)===ne,decodeVideoTextureEmissive:Ct&&b.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(b.emissiveMap.colorSpace)===ne,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ze,flipSided:b.side===Ue,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ft&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&b.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function p(b){let v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)v.push(P),v.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(S(v,b),y(v,b),v.push(i.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function S(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function y(b,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let v=g[b.type],P;if(v){let z=cn[v];P=$d.clone(z.uniforms)}else P=b.uniforms;return P}function L(b,v){let P;for(let z=0,O=h.length;z<O;z++){let V=h[z];if(V.cacheKey===v){P=V,++P.usedTimes;break}}return P===void 0&&(P=new rg(i,v,b,r),h.push(P)),P}function A(b){if(--b.usedTimes===0){let v=h.indexOf(b);h[v]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:L,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:I}}function lg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function cg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ch(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ih(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||cg),n.length>1&&n.sort(d||Ch),s.length>1&&s.sort(d||Ch)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function hg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ih,i.set(n,[o])):s>=r.length?(o=new Ih,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ug(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new Pt};break;case"SpotLight":e={position:new T,direction:new T,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new T,halfWidth:new T,halfHeight:new T};break}return i[t.id]=e,e}}}function dg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var fg=0;function pg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function mg(i){let t=new ug,e=dg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new T);let s=new T,r=new Qt,o=new Qt;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,S=0,y=0,x=0,L=0,A=0,R=0;c.sort(pg);for(let b=0,v=c.length;b<v;b++){let P=c[b],z=P.color,O=P.intensity,V=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=z.r*O,u+=z.g*O,d+=z.b*O;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],O);R++}else if(P.isDirectionalLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,H=e.get(P);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=P.shadow.matrix,S++}n.directional[f]=k,f++}else if(P.isSpotLight){let k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(z).multiplyScalar(O),k.distance=V,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[_]=k;let j=P.shadow;if(P.map&&(n.spotLightMap[L]=P.map,L++,j.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[_]=j.matrix,P.castShadow){let H=e.get(P);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=Z,x++}_++}else if(P.isRectAreaLight){let k=t.get(P);k.color.copy(z).multiplyScalar(O),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=k,m++}else if(P.isPointLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let j=P.shadow,H=e.get(P);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=k,g++}else if(P.isHemisphereLight){let k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(O),k.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==S||I.numPointShadows!==y||I.numSpotShadows!==x||I.numSpotMaps!==L||I.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=S,I.numPointShadows=y,I.numSpotShadows=x,I.numSpotMaps=L,I.numLightProbes=R,n.version=fg++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let y=c[p];if(y.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Ph(i){let t=new mg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function gg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ph(i),t.set(s,[a])):r>=o.length?(a=new Ph(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var wl=class extends Nn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tl=class extends Nn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},_g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xg=`uniform sampler2D shadow_pass;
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
}`;function yg(i,t,e){let n=new Is,s=new ot,r=new ot,o=new fe,a=new wl({depthPacking:ld}),l=new Tl,c={},h=e.maxTextureSize,u={[Yn]:Ue,[Ue]:Yn,[ze]:ze},d=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:_g,fragmentShader:xg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new pe;g.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ue(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kh;let p=this.type;this.render=function(A,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=i.getRenderTarget(),v=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Wn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let O=p!==wn&&this.type===wn,V=p===wn&&this.type!==wn;for(let Z=0,k=A.length;Z<k;Z++){let j=A[Z],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let at=H.getFrameExtents();if(s.multiply(at),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,H.mapSize.y=r.y)),H.map===null||O===!0||V===!0){let vt=this.type!==wn?{minFilter:nn,magFilter:nn}:{};H.map!==null&&H.map.dispose(),H.map=new Pn(s.x,s.y,vt),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let pt=H.getViewportCount();for(let vt=0;vt<pt;vt++){let Ot=H.getViewport(vt);o.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),z.viewport(o),H.updateMatrices(j,vt),n=H.getFrustum(),x(R,I,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===wn&&S(H,I),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,v,P)};function S(A,R){let I=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Pn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,I,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,I,f,_,null)}function y(A,R,I,b){let v=null,P=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)v=P;else if(v=I.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let z=v.uuid,O=R.uuid,V=c[z];V===void 0&&(V={},c[z]=V);let Z=V[O];Z===void 0&&(Z=v.clone(),V[O]=Z,R.addEventListener("dispose",L)),v=Z}if(v.visible=R.visible,v.wireframe=R.wireframe,b===wn?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:u[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let z=i.properties.get(v);z.light=I}return v}function x(A,R,I,b,v){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===wn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let O=t.update(A),V=A.material;if(Array.isArray(V)){let Z=O.groups;for(let k=0,j=Z.length;k<j;k++){let H=Z[k],at=V[H.materialIndex];if(at&&at.visible){let pt=y(A,at,b,v);A.onBeforeShadow(i,A,R,I,O,pt,H),i.renderBufferDirect(I,null,O,pt,A,H),A.onAfterShadow(i,A,R,I,O,pt,H)}}}else if(V.visible){let Z=y(A,V,b,v);A.onBeforeShadow(i,A,R,I,O,Z,null),i.renderBufferDirect(I,null,O,Z,A,null),A.onAfterShadow(i,A,R,I,O,Z,null)}}let z=A.children;for(let O=0,V=z.length;O<V;O++)x(z[O],R,I,b,v)}function L(A){A.target.removeEventListener("dispose",L);for(let I in c){let b=c[I],v=A.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}var vg={[Ca]:Ia,[Pa]:Da,[La]:Ua,[Hi]:Na,[Ia]:Ca,[Da]:Pa,[Ua]:La,[Na]:Hi};function Mg(i,t){function e(){let N=!1,ht=new fe,G=null,J=new fe(0,0,0,0);return{setMask:function(ft){G!==ft&&!N&&(i.colorMask(ft,ft,ft,ft),G=ft)},setLocked:function(ft){N=ft},setClear:function(ft,ut,Ft,de,we){we===!0&&(ft*=de,ut*=de,Ft*=de),ht.set(ft,ut,Ft,de),J.equals(ht)===!1&&(i.clearColor(ft,ut,Ft,de),J.copy(ht))},reset:function(){N=!1,G=null,J.set(-1,0,0,0)}}}function n(){let N=!1,ht=!1,G=null,J=null,ft=null;return{setReversed:function(ut){if(ht!==ut){let Ft=t.get("EXT_clip_control");ht?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);let de=ft;ft=null,this.setClear(de)}ht=ut},getReversed:function(){return ht},setTest:function(ut){ut?st(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(ut){G!==ut&&!N&&(i.depthMask(ut),G=ut)},setFunc:function(ut){if(ht&&(ut=vg[ut]),J!==ut){switch(ut){case Ca:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case Pa:i.depthFunc(i.LESS);break;case Hi:i.depthFunc(i.LEQUAL);break;case La:i.depthFunc(i.EQUAL);break;case Na:i.depthFunc(i.GEQUAL);break;case Da:i.depthFunc(i.GREATER);break;case Ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=ut}},setLocked:function(ut){N=ut},setClear:function(ut){ft!==ut&&(ht&&(ut=1-ut),i.clearDepth(ut),ft=ut)},reset:function(){N=!1,G=null,J=null,ft=null,ht=!1}}}function s(){let N=!1,ht=null,G=null,J=null,ft=null,ut=null,Ft=null,de=null,we=null;return{setTest:function(te){N||(te?st(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(te){ht!==te&&!N&&(i.stencilMask(te),ht=te)},setFunc:function(te,$e,_n){(G!==te||J!==$e||ft!==_n)&&(i.stencilFunc(te,$e,_n),G=te,J=$e,ft=_n)},setOp:function(te,$e,_n){(ut!==te||Ft!==$e||de!==_n)&&(i.stencilOp(te,$e,_n),ut=te,Ft=$e,de=_n)},setLocked:function(te){N=te},setClear:function(te){we!==te&&(i.clearStencil(te),we=te)},reset:function(){N=!1,ht=null,G=null,J=null,ft=null,ut=null,Ft=null,de=null,we=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,y=null,x=null,L=null,A=null,R=new Pt(0,0,0),I=0,b=!1,v=null,P=null,z=null,O=null,V=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,j=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=j>=2);let at=null,pt={},vt=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),Jt=new fe().fromArray(vt),Y=new fe().fromArray(Ot);function nt(N,ht,G,J){let ft=new Uint8Array(4),ut=i.createTexture();i.bindTexture(N,ut),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<G;Ft++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(ht+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return ut}let Mt={};Mt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(Hi),Q(!1),_t(Lc),st(i.CULL_FACE),C(Wn);function st(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Rt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Dt(N,ht){return u[N]!==ht?(i.bindFramebuffer(N,ht),u[N]=ht,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ht),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function Lt(N,ht){let G=f,J=!1;if(N){G=d.get(ht),G===void 0&&(G=[],d.set(ht,G));let ft=N.textures;if(G.length!==ft.length||G[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Ft=ft.length;ut<Ft;ut++)G[ut]=i.COLOR_ATTACHMENT0+ut;G.length=ft.length,J=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,J=!0);J&&i.drawBuffers(G)}function Xt(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let $={[ri]:i.FUNC_ADD,[Du]:i.FUNC_SUBTRACT,[Uu]:i.FUNC_REVERSE_SUBTRACT};$[qu]=i.MIN,$[Ou]=i.MAX;let et={[Fu]:i.ZERO,[Bu]:i.ONE,[zu]:i.SRC_COLOR,[Aa]:i.SRC_ALPHA,[Xu]:i.SRC_ALPHA_SATURATE,[Gu]:i.DST_COLOR,[ku]:i.DST_ALPHA,[Vu]:i.ONE_MINUS_SRC_COLOR,[Ra]:i.ONE_MINUS_SRC_ALPHA,[Wu]:i.ONE_MINUS_DST_COLOR,[Hu]:i.ONE_MINUS_DST_ALPHA,[Yu]:i.CONSTANT_COLOR,[Zu]:i.ONE_MINUS_CONSTANT_COLOR,[Ju]:i.CONSTANT_ALPHA,[$u]:i.ONE_MINUS_CONSTANT_ALPHA};function C(N,ht,G,J,ft,ut,Ft,de,we,te){if(N===Wn){_===!0&&(Rt(i.BLEND),_=!1);return}if(_===!1&&(st(i.BLEND),_=!0),N!==Nu){if(N!==m||te!==b){if((p!==ri||x!==ri)&&(i.blendEquation(i.FUNC_ADD),p=ri,x=ri),te)switch(N){case Oi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nc:i.blendFunc(i.ONE,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,y=null,L=null,A=null,R.set(0,0,0),I=0,m=N,b=te}return}ft=ft||ht,ut=ut||G,Ft=Ft||J,(ht!==p||ft!==x)&&(i.blendEquationSeparate($[ht],$[ft]),p=ht,x=ft),(G!==S||J!==y||ut!==L||Ft!==A)&&(i.blendFuncSeparate(et[G],et[J],et[ut],et[Ft]),S=G,y=J,L=ut,A=Ft),(de.equals(R)===!1||we!==I)&&(i.blendColor(de.r,de.g,de.b,we),R.copy(de),I=we),m=N,b=!1}function Tt(N,ht){N.side===ze?Rt(i.CULL_FACE):st(i.CULL_FACE);let G=N.side===Ue;ht&&(G=!G),Q(G),N.blending===Oi&&N.transparent===!1?C(Wn):C(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let J=N.stencilWrite;a.setTest(J),J&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ct(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(N){v!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),v=N)}function _t(N){N!==Iu?(st(i.CULL_FACE),N!==P&&(N===Lc?i.cullFace(i.BACK):N===Pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),P=N}function rt(N){N!==z&&(k&&i.lineWidth(N),z=N)}function Ct(N,ht,G){N?(st(i.POLYGON_OFFSET_FILL),(O!==ht||V!==G)&&(i.polygonOffset(ht,G),O=ht,V=G)):Rt(i.POLYGON_OFFSET_FILL)}function mt(N){N?st(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function w(N){N===void 0&&(N=i.TEXTURE0+Z-1),at!==N&&(i.activeTexture(N),at=N)}function M(N,ht,G){G===void 0&&(at===null?G=i.TEXTURE0+Z-1:G=at);let J=pt[G];J===void 0&&(J={type:void 0,texture:void 0},pt[G]=J),(J.type!==N||J.texture!==ht)&&(at!==G&&(i.activeTexture(G),at=G),i.bindTexture(N,ht||Mt[N]),J.type=N,J.texture=ht)}function q(){let N=pt[at];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function W(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ht(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function It(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(N){Jt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Jt.copy(N))}function yt(N){Y.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Y.copy(N))}function Wt(N,ht){let G=c.get(ht);G===void 0&&(G=new WeakMap,c.set(ht,G));let J=G.get(N);J===void 0&&(J=i.getUniformBlockIndex(ht,N.name),G.set(N,J))}function Vt(N,ht){let J=c.get(ht).get(N);l.get(ht)!==J&&(i.uniformBlockBinding(ht,J,N.__bindingPointIndex),l.set(ht,J))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},at=null,pt={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,y=null,x=null,L=null,A=null,R=new Pt(0,0,0),I=0,b=!1,v=null,P=null,z=null,O=null,V=null,Jt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:Rt,bindFramebuffer:Dt,drawBuffers:Lt,useProgram:Xt,setBlending:C,setMaterial:Tt,setFlipSided:Q,setCullFace:_t,setLineWidth:rt,setPolygonOffset:Ct,setScissorTest:mt,activeTexture:w,bindTexture:M,unbindTexture:q,compressedTexImage2D:W,compressedTexImage3D:K,texImage2D:xt,texImage3D:It,updateUBOMapping:Wt,uniformBlockBinding:Vt,texStorage2D:Ht,texStorage3D:tt,texSubImage2D:X,texSubImage3D:St,compressedTexSubImage2D:ct,compressedTexSubImage3D:gt,scissor:Nt,viewport:yt,reset:se}}function Lh(i,t,e,n){let s=Sg(n);switch(e){case Yh:return i*t;case Jh:return i*t;case $h:return i*t*2;case Kh:return i*t/s.components*s.byteLength;case nc:return i*t/s.components*s.byteLength;case Qh:return i*t*2/s.components*s.byteLength;case ic:return i*t*2/s.components*s.byteLength;case Zh:return i*t*3/s.components*s.byteLength;case en:return i*t*4/s.components*s.byteLength;case sc:return i*t*4/s.components*s.byteLength;case Ir:case Pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lr:case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Va:case Ha:return Math.max(i,16)*Math.max(t,8)/4;case za:case ka:return Math.max(i,8)*Math.max(t,8)/2;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Dr:case ll:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jh:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ul:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sg(i){switch(i){case In:case Gh:return{byteLength:1,components:1};case Ts:case Wh:case Fs:return{byteLength:2,components:1};case tc:case ec:return{byteLength:2,components:4};case hi:case jl:case An:return{byteLength:4,components:1};case Xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function bg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,M){return f?new OffscreenCanvas(w,M):Rs("canvas")}function _(w,M,q){let W=1,K=mt(w);if((K.width>q||K.height>q)&&(W=q/Math.max(K.width,K.height)),W<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let X=Math.floor(W*K.width),St=Math.floor(W*K.height);u===void 0&&(u=g(X,St));let ct=M?g(X,St):u;return ct.width=X,ct.height=St,ct.getContext("2d").drawImage(w,0,0,X,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+X+"x"+St+")."),ct}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(w,M,q,W,K=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let X=M;if(M===i.RED&&(q===i.FLOAT&&(X=i.R32F),q===i.HALF_FLOAT&&(X=i.R16F),q===i.UNSIGNED_BYTE&&(X=i.R8)),M===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(X=i.R8UI),q===i.UNSIGNED_SHORT&&(X=i.R16UI),q===i.UNSIGNED_INT&&(X=i.R32UI),q===i.BYTE&&(X=i.R8I),q===i.SHORT&&(X=i.R16I),q===i.INT&&(X=i.R32I)),M===i.RG&&(q===i.FLOAT&&(X=i.RG32F),q===i.HALF_FLOAT&&(X=i.RG16F),q===i.UNSIGNED_BYTE&&(X=i.RG8)),M===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(X=i.RG8UI),q===i.UNSIGNED_SHORT&&(X=i.RG16UI),q===i.UNSIGNED_INT&&(X=i.RG32UI),q===i.BYTE&&(X=i.RG8I),q===i.SHORT&&(X=i.RG16I),q===i.INT&&(X=i.RG32I)),M===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(X=i.RGB8UI),q===i.UNSIGNED_SHORT&&(X=i.RGB16UI),q===i.UNSIGNED_INT&&(X=i.RGB32UI),q===i.BYTE&&(X=i.RGB8I),q===i.SHORT&&(X=i.RGB16I),q===i.INT&&(X=i.RGB32I)),M===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),q===i.UNSIGNED_INT&&(X=i.RGBA32UI),q===i.BYTE&&(X=i.RGBA8I),q===i.SHORT&&(X=i.RGBA16I),q===i.INT&&(X=i.RGBA32I)),M===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),M===i.RGBA){let St=K?go:Yt.getTransfer(W);q===i.FLOAT&&(X=i.RGBA32F),q===i.HALF_FLOAT&&(X=i.RGBA16F),q===i.UNSIGNED_BYTE&&(X=St===ne?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(w,M){let q;return w?M===null||M===hi||M===Xi?q=i.DEPTH24_STENCIL8:M===An?q=i.DEPTH32F_STENCIL8:M===Ts&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===hi||M===Xi?q=i.DEPTH_COMPONENT24:M===An?q=i.DEPTH_COMPONENT32F:M===Ts&&(q=i.DEPTH_COMPONENT16),q}function L(w,M){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==nn&&w.minFilter!==hn?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function A(w){let M=w.target;M.removeEventListener("dispose",A),I(M),M.isVideoTexture&&h.delete(M)}function R(w){let M=w.target;M.removeEventListener("dispose",R),v(M)}function I(w){let M=n.get(w);if(M.__webglInit===void 0)return;let q=w.source,W=d.get(q);if(W){let K=W[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&b(w),Object.keys(W).length===0&&d.delete(q)}n.remove(w)}function b(w){let M=n.get(w);i.deleteTexture(M.__webglTexture);let q=w.source,W=d.get(q);delete W[M.__cacheKey],o.memory.textures--}function v(w){let M=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(M.__webglFramebuffer[W]))for(let K=0;K<M.__webglFramebuffer[W].length;K++)i.deleteFramebuffer(M.__webglFramebuffer[W][K]);else i.deleteFramebuffer(M.__webglFramebuffer[W]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[W])}else{if(Array.isArray(M.__webglFramebuffer))for(let W=0;W<M.__webglFramebuffer.length;W++)i.deleteFramebuffer(M.__webglFramebuffer[W]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let W=0;W<M.__webglColorRenderbuffer.length;W++)M.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[W]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let q=w.textures;for(let W=0,K=q.length;W<K;W++){let X=n.get(q[W]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(q[W])}n.remove(w)}let P=0;function z(){P=0}function O(){let w=P;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),P+=1,w}function V(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function Z(w,M){let q=n.get(w);if(w.isVideoTexture&&rt(w),w.isRenderTargetTexture===!1&&w.version>0&&q.__version!==w.version){let W=w.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(q,w,M);return}}e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+M)}function k(w,M){let q=n.get(w);if(w.version>0&&q.__version!==w.version){Y(q,w,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+M)}function j(w,M){let q=n.get(w);if(w.version>0&&q.__version!==w.version){Y(q,w,M);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+M)}function H(w,M){let q=n.get(w);if(w.version>0&&q.__version!==w.version){nt(q,w,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+M)}let at={[Fa]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},pt={[nn]:i.NEAREST,[od]:i.NEAREST_MIPMAP_NEAREST,[nr]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[Yo]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},vt={[hd]:i.NEVER,[gd]:i.ALWAYS,[ud]:i.LESS,[tu]:i.LEQUAL,[dd]:i.EQUAL,[md]:i.GEQUAL,[fd]:i.GREATER,[pd]:i.NOTEQUAL};function Ot(w,M){if(M.type===An&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===hn||M.magFilter===Yo||M.magFilter===nr||M.magFilter===ci||M.minFilter===hn||M.minFilter===Yo||M.minFilter===nr||M.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,at[M.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,at[M.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,at[M.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,pt[M.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,pt[M.minFilter]),M.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,vt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===nn||M.minFilter!==nr&&M.minFilter!==ci||M.type===An&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Jt(w,M){let q=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",A));let W=M.source,K=d.get(W);K===void 0&&(K={},d.set(W,K));let X=V(M);if(X!==w.__cacheKey){K[X]===void 0&&(K[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),K[X].usedTimes++;let St=K[w.__cacheKey];St!==void 0&&(K[w.__cacheKey].usedTimes--,St.usedTimes===0&&b(M)),w.__cacheKey=X,w.__webglTexture=K[X].texture}return q}function Y(w,M,q){let W=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(W=i.TEXTURE_3D);let K=Jt(w,M),X=M.source;e.bindTexture(W,w.__webglTexture,i.TEXTURE0+q);let St=n.get(X);if(X.version!==St.__version||K===!0){e.activeTexture(i.TEXTURE0+q);let ct=Yt.getPrimaries(Yt.workingColorSpace),gt=M.colorSpace===Gn?null:Yt.getPrimaries(M.colorSpace),Ht=M.colorSpace===Gn||ct===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let tt=_(M.image,!1,s.maxTextureSize);tt=Ct(M,tt);let xt=r.convert(M.format,M.colorSpace),It=r.convert(M.type),Nt=y(M.internalFormat,xt,It,M.colorSpace,M.isVideoTexture);Ot(W,M);let yt,Wt=M.mipmaps,Vt=M.isVideoTexture!==!0,se=St.__version===void 0||K===!0,N=X.dataReady,ht=L(M,tt);if(M.isDepthTexture)Nt=x(M.format===Yi,M.type),se&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,Nt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,Nt,tt.width,tt.height,0,xt,It,null));else if(M.isDataTexture)if(Wt.length>0){Vt&&se&&e.texStorage2D(i.TEXTURE_2D,ht,Nt,Wt[0].width,Wt[0].height);for(let G=0,J=Wt.length;G<J;G++)yt=Wt[G],Vt?N&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,yt.width,yt.height,xt,It,yt.data):e.texImage2D(i.TEXTURE_2D,G,Nt,yt.width,yt.height,0,xt,It,yt.data);M.generateMipmaps=!1}else Vt?(se&&e.texStorage2D(i.TEXTURE_2D,ht,Nt,tt.width,tt.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt.width,tt.height,xt,It,tt.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,tt.width,tt.height,0,xt,It,tt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Vt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,Nt,Wt[0].width,Wt[0].height,tt.depth);for(let G=0,J=Wt.length;G<J;G++)if(yt=Wt[G],M.format!==en)if(xt!==null)if(Vt){if(N)if(M.layerUpdates.size>0){let ft=Lh(yt.width,yt.height,M.format,M.type);for(let ut of M.layerUpdates){let Ft=yt.data.subarray(ut*ft/yt.data.BYTES_PER_ELEMENT,(ut+1)*ft/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,ut,yt.width,yt.height,1,xt,Ft)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,yt.width,yt.height,tt.depth,xt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,Nt,yt.width,yt.height,tt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,yt.width,yt.height,tt.depth,xt,It,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,G,Nt,yt.width,yt.height,tt.depth,0,xt,It,yt.data)}else{Vt&&se&&e.texStorage2D(i.TEXTURE_2D,ht,Nt,Wt[0].width,Wt[0].height);for(let G=0,J=Wt.length;G<J;G++)yt=Wt[G],M.format!==en?xt!==null?Vt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,yt.width,yt.height,xt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,G,Nt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?N&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,yt.width,yt.height,xt,It,yt.data):e.texImage2D(i.TEXTURE_2D,G,Nt,yt.width,yt.height,0,xt,It,yt.data)}else if(M.isDataArrayTexture)if(Vt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,Nt,tt.width,tt.height,tt.depth),N)if(M.layerUpdates.size>0){let G=Lh(tt.width,tt.height,M.format,M.type);for(let J of M.layerUpdates){let ft=tt.data.subarray(J*G/tt.data.BYTES_PER_ELEMENT,(J+1)*G/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,tt.width,tt.height,1,xt,It,ft)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,xt,It,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,tt.width,tt.height,tt.depth,0,xt,It,tt.data);else if(M.isData3DTexture)Vt?(se&&e.texStorage3D(i.TEXTURE_3D,ht,Nt,tt.width,tt.height,tt.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,xt,It,tt.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,tt.width,tt.height,tt.depth,0,xt,It,tt.data);else if(M.isFramebufferTexture){if(se)if(Vt)e.texStorage2D(i.TEXTURE_2D,ht,Nt,tt.width,tt.height);else{let G=tt.width,J=tt.height;for(let ft=0;ft<ht;ft++)e.texImage2D(i.TEXTURE_2D,ft,Nt,G,J,0,xt,It,null),G>>=1,J>>=1}}else if(Wt.length>0){if(Vt&&se){let G=mt(Wt[0]);e.texStorage2D(i.TEXTURE_2D,ht,Nt,G.width,G.height)}for(let G=0,J=Wt.length;G<J;G++)yt=Wt[G],Vt?N&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,xt,It,yt):e.texImage2D(i.TEXTURE_2D,G,Nt,xt,It,yt);M.generateMipmaps=!1}else if(Vt){if(se){let G=mt(tt);e.texStorage2D(i.TEXTURE_2D,ht,Nt,G.width,G.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,It,tt)}else e.texImage2D(i.TEXTURE_2D,0,Nt,xt,It,tt);m(M)&&p(W),St.__version=X.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function nt(w,M,q){if(M.image.length!==6)return;let W=Jt(w,M),K=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+q);let X=n.get(K);if(K.version!==X.__version||W===!0){e.activeTexture(i.TEXTURE0+q);let St=Yt.getPrimaries(Yt.workingColorSpace),ct=M.colorSpace===Gn?null:Yt.getPrimaries(M.colorSpace),gt=M.colorSpace===Gn||St===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Ht=M.isCompressedTexture||M.image[0].isCompressedTexture,tt=M.image[0]&&M.image[0].isDataTexture,xt=[];for(let J=0;J<6;J++)!Ht&&!tt?xt[J]=_(M.image[J],!0,s.maxCubemapSize):xt[J]=tt?M.image[J].image:M.image[J],xt[J]=Ct(M,xt[J]);let It=xt[0],Nt=r.convert(M.format,M.colorSpace),yt=r.convert(M.type),Wt=y(M.internalFormat,Nt,yt,M.colorSpace),Vt=M.isVideoTexture!==!0,se=X.__version===void 0||W===!0,N=K.dataReady,ht=L(M,It);Ot(i.TEXTURE_CUBE_MAP,M);let G;if(Ht){Vt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Wt,It.width,It.height);for(let J=0;J<6;J++){G=xt[J].mipmaps;for(let ft=0;ft<G.length;ft++){let ut=G[ft];M.format!==en?Nt!==null?Vt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,0,0,ut.width,ut.height,Nt,ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,Wt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,0,0,ut.width,ut.height,Nt,yt,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,Wt,ut.width,ut.height,0,Nt,yt,ut.data)}}}else{if(G=M.mipmaps,Vt&&se){G.length>0&&ht++;let J=mt(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Wt,J.width,J.height)}for(let J=0;J<6;J++)if(tt){Vt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,xt[J].width,xt[J].height,Nt,yt,xt[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Wt,xt[J].width,xt[J].height,0,Nt,yt,xt[J].data);for(let ft=0;ft<G.length;ft++){let Ft=G[ft].image[J].image;Vt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,0,0,Ft.width,Ft.height,Nt,yt,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,Wt,Ft.width,Ft.height,0,Nt,yt,Ft.data)}}else{Vt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Nt,yt,xt[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Wt,Nt,yt,xt[J]);for(let ft=0;ft<G.length;ft++){let ut=G[ft];Vt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,0,0,Nt,yt,ut.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,Wt,Nt,yt,ut.image[J])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),X.__version=K.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function Mt(w,M,q,W,K,X){let St=r.convert(q.format,q.colorSpace),ct=r.convert(q.type),gt=y(q.internalFormat,St,ct,q.colorSpace),Ht=n.get(M),tt=n.get(q);if(tt.__renderTarget=M,!Ht.__hasExternalTextures){let xt=Math.max(1,M.width>>X),It=Math.max(1,M.height>>X);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,X,gt,xt,It,M.depth,0,St,ct,null):e.texImage2D(K,X,gt,xt,It,0,St,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),_t(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,K,tt.__webglTexture,0,Q(M)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,K,tt.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(w,M,q){if(i.bindRenderbuffer(i.RENDERBUFFER,w),M.depthBuffer){let W=M.depthTexture,K=W&&W.isDepthTexture?W.type:null,X=x(M.stencilBuffer,K),St=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=Q(M);_t(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,X,M.width,M.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,X,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,X,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,w)}else{let W=M.textures;for(let K=0;K<W.length;K++){let X=W[K],St=r.convert(X.format,X.colorSpace),ct=r.convert(X.type),gt=y(X.internalFormat,St,ct,X.colorSpace),Ht=Q(M);q&&_t(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,gt,M.width,M.height):_t(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht,gt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,gt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(M.depthTexture);W.__renderTarget=M,(!W.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Z(M.depthTexture,0);let K=W.__webglTexture,X=Q(M);if(M.depthTexture.format===Fi)_t(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(M.depthTexture.format===Yi)_t(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Dt(w){let M=n.get(w),q=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let W=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),W){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,W.removeEventListener("dispose",K)};W.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=W}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Rt(M.__webglFramebuffer,w)}else if(q){M.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[W]),M.__webglDepthbuffer[W]===void 0)M.__webglDepthbuffer[W]=i.createRenderbuffer(),st(M.__webglDepthbuffer[W],w,!1);else{let K=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=M.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,X)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),st(M.__webglDepthbuffer,w,!1);else{let W=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(w,M,q){let W=n.get(w);M!==void 0&&Mt(W.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Dt(w)}function Xt(w){let M=w.texture,q=n.get(w),W=n.get(M);w.addEventListener("dispose",R);let K=w.textures,X=w.isWebGLCubeRenderTarget===!0,St=K.length>1;if(St||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=M.version,o.memory.textures++),X){q.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer[ct]=[];for(let gt=0;gt<M.mipmaps.length;gt++)q.__webglFramebuffer[ct][gt]=i.createFramebuffer()}else q.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer=[];for(let ct=0;ct<M.mipmaps.length;ct++)q.__webglFramebuffer[ct]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(St)for(let ct=0,gt=K.length;ct<gt;ct++){let Ht=n.get(K[ct]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&_t(w)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ct=0;ct<K.length;ct++){let gt=K[ct];q.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ct]);let Ht=r.convert(gt.format,gt.colorSpace),tt=r.convert(gt.type),xt=y(gt.internalFormat,Ht,tt,gt.colorSpace,w.isXRRenderTarget===!0),It=Q(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,xt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,q.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),st(q.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Ot(i.TEXTURE_CUBE_MAP,M);for(let ct=0;ct<6;ct++)if(M.mipmaps&&M.mipmaps.length>0)for(let gt=0;gt<M.mipmaps.length;gt++)Mt(q.__webglFramebuffer[ct][gt],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,gt);else Mt(q.__webglFramebuffer[ct],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ct=0,gt=K.length;ct<gt;ct++){let Ht=K[ct],tt=n.get(Ht);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture),Ot(i.TEXTURE_2D,Ht),Mt(q.__webglFramebuffer,w,Ht,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,0),m(Ht)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ct=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,W.__webglTexture),Ot(ct,M),M.mipmaps&&M.mipmaps.length>0)for(let gt=0;gt<M.mipmaps.length;gt++)Mt(q.__webglFramebuffer[gt],w,M,i.COLOR_ATTACHMENT0,ct,gt);else Mt(q.__webglFramebuffer,w,M,i.COLOR_ATTACHMENT0,ct,0);m(M)&&p(ct),e.unbindTexture()}w.depthBuffer&&Dt(w)}function $(w){let M=w.textures;for(let q=0,W=M.length;q<W;q++){let K=M[q];if(m(K)){let X=S(w),St=n.get(K).__webglTexture;e.bindTexture(X,St),p(X),e.unbindTexture()}}}let et=[],C=[];function Tt(w){if(w.samples>0){if(_t(w)===!1){let M=w.textures,q=w.width,W=w.height,K=i.COLOR_BUFFER_BIT,X=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(w),ct=M.length>1;if(ct)for(let gt=0;gt<M.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let gt=0;gt<M.length;gt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[gt]);let Ht=n.get(M[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ht,0)}i.blitFramebuffer(0,0,q,W,0,0,q,W,K,i.NEAREST),l===!0&&(et.length=0,C.length=0,et.push(i.COLOR_ATTACHMENT0+gt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(et.push(X),C.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let gt=0;gt<M.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,St.__webglColorRenderbuffer[gt]);let Ht=n.get(M[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let M=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Q(w){return Math.min(s.maxSamples,w.samples)}function _t(w){let M=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function rt(w){let M=o.render.frame;h.get(w)!==M&&(h.set(w,M),w.update())}function Ct(w,M){let q=w.colorSpace,W=w.format,K=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||q!==ns&&q!==Gn&&(Yt.getTransfer(q)===ne?(W!==en||K!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),M}function mt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=z,this.setTexture2D=Z,this.setTexture2DArray=k,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=Lt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=_t}function Eg(i,t){function e(n,s=Gn){let r,o=Yt.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gh)return i.BYTE;if(n===Wh)return i.SHORT;if(n===Ts)return i.UNSIGNED_SHORT;if(n===jl)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Fs)return i.HALF_FLOAT;if(n===Yh)return i.ALPHA;if(n===Zh)return i.RGB;if(n===en)return i.RGBA;if(n===Jh)return i.LUMINANCE;if(n===$h)return i.LUMINANCE_ALPHA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===Yi)return i.DEPTH_STENCIL;if(n===Kh)return i.RED;if(n===nc)return i.RED_INTEGER;if(n===Qh)return i.RG;if(n===ic)return i.RG_INTEGER;if(n===sc)return i.RGBA_INTEGER;if(n===Ir||n===Pr||n===Lr||n===Nr)if(o===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===za||n===Va||n===ka||n===Ha)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ga||n===Wa||n===Xa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ga||n===Wa)return o===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xa)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===Qa||n===ja||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ja)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$a)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ka)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qa)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ja)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===il)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dr||n===ll||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dr)return o===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jh||n===hl||n===ul||n===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Al=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},be=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},wg={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ag=`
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

}`,Rl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ve,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new un({vertexShader:Tg,fragmentShader:Ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new Wr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cl=class extends Zn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=new Rl,m=e.getContextAttributes(),p=null,S=null,y=[],x=[],L=new ot,A=null,R=new Be;R.viewport=new fe;let I=new Be;I.viewport=new fe;let b=[R,I],v=new Al,P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let nt=y[Y];return nt===void 0&&(nt=new bs,y[Y]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Y){let nt=y[Y];return nt===void 0&&(nt=new bs,y[Y]=nt),nt.getGripSpace()},this.getHand=function(Y){let nt=y[Y];return nt===void 0&&(nt=new bs,y[Y]=nt),nt.getHandSpace()};function O(Y){let nt=x.indexOf(Y.inputSource);if(nt===-1)return;let Mt=y[nt];Mt!==void 0&&(Mt.update(Y.inputSource,Y.frame,c||o),Mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<y.length;Y++){let nt=x[Y];nt!==null&&(x[Y]=null,y[Y].disconnect(nt))}P=null,z=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,S=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Pn(f.framebufferWidth,f.framebufferHeight,{format:en,type:In,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let nt=null,Mt=null,st=null;m.depth&&(st=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?Yi:Fi,Mt=m.stencil?Xi:hi);let Rt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Pn(d.textureWidth,d.textureHeight,{format:en,type:In,depthTexture:new Yr(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(Y){for(let nt=0;nt<Y.removed.length;nt++){let Mt=Y.removed[nt],st=x.indexOf(Mt);st>=0&&(x[st]=null,y[st].disconnect(Mt))}for(let nt=0;nt<Y.added.length;nt++){let Mt=Y.added[nt],st=x.indexOf(Mt);if(st===-1){for(let Dt=0;Dt<y.length;Dt++)if(Dt>=x.length){x.push(Mt),st=Dt;break}else if(x[Dt]===null){x[Dt]=Mt,st=Dt;break}if(st===-1)break}let Rt=y[st];Rt&&Rt.connect(Mt)}}let k=new T,j=new T;function H(Y,nt,Mt){k.setFromMatrixPosition(nt.matrixWorld),j.setFromMatrixPosition(Mt.matrixWorld);let st=k.distanceTo(j),Rt=nt.projectionMatrix.elements,Dt=Mt.projectionMatrix.elements,Lt=Rt[14]/(Rt[10]-1),Xt=Rt[14]/(Rt[10]+1),$=(Rt[9]+1)/Rt[5],et=(Rt[9]-1)/Rt[5],C=(Rt[8]-1)/Rt[0],Tt=(Dt[8]+1)/Dt[0],Q=Lt*C,_t=Lt*Tt,rt=st/(-C+Tt),Ct=rt*-C;if(nt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ct),Y.translateZ(rt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Rt[10]===-1)Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let mt=Lt+rt,w=Xt+rt,M=Q-Ct,q=_t+(st-Ct),W=$*Xt/w*mt,K=et*Xt/w*mt;Y.projectionMatrix.makePerspective(M,q,W,K,mt,w),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function at(Y,nt){nt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(nt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let nt=Y.near,Mt=Y.far;_.texture!==null&&(_.depthNear>0&&(nt=_.depthNear),_.depthFar>0&&(Mt=_.depthFar)),v.near=I.near=R.near=nt,v.far=I.far=R.far=Mt,(P!==v.near||z!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),P=v.near,z=v.far),R.layers.mask=Y.layers.mask|2,I.layers.mask=Y.layers.mask|4,v.layers.mask=R.layers.mask|I.layers.mask;let st=Y.parent,Rt=v.cameras;at(v,st);for(let Dt=0;Dt<Rt.length;Dt++)at(Rt[Dt],st);Rt.length===2?H(v,R,I):v.projectionMatrix.copy(R.projectionMatrix),pt(Y,v,st)};function pt(Y,nt,Mt){Mt===null?Y.matrix.copy(nt.matrixWorld):(Y.matrix.copy(Mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(nt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=As*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let vt=null;function Ot(Y,nt){if(h=nt.getViewerPose(c||o),g=nt,h!==null){let Mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let st=!1;Mt.length!==v.cameras.length&&(v.cameras.length=0,st=!0);for(let Dt=0;Dt<Mt.length;Dt++){let Lt=Mt[Dt],Xt=null;if(f!==null)Xt=f.getViewport(Lt);else{let et=u.getViewSubImage(d,Lt);Xt=et.viewport,Dt===0&&(t.setRenderTargetTextures(S,et.colorTexture,d.ignoreDepthValues?void 0:et.depthStencilTexture),t.setRenderTarget(S))}let $=b[Dt];$===void 0&&($=new Be,$.layers.enable(Dt),$.viewport=new fe,b[Dt]=$),$.matrix.fromArray(Lt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Lt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Dt===0&&(v.matrix.copy($.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),st===!0&&v.cameras.push($)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){let Dt=u.getDepthInformation(Mt[0]);Dt&&Dt.isValid&&Dt.texture&&_.init(t,Dt,s.renderState)}}for(let Mt=0;Mt<y.length;Mt++){let st=x[Mt],Rt=y[Mt];st!==null&&Rt!==void 0&&Rt.update(st,nt,c||o)}vt&&vt(Y,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let Jt=new su;Jt.setAnimationLoop(Ot),this.setAnimationLoop=function(Y){vt=Y},this.dispose=function(){}}},ii=new rn,Rg=new Qt;function Cg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,iu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ue&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ue&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),y=S.envMap,x=S.envMapRotation;y&&(m.envMap.value=y,ii.copy(x),ii.x*=-1,ii.y*=-1,ii.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),m.envMapRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(ii)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ue&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ig(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){let x=y.program;n.uniformBlockBinding(S,x)}function c(S,y){let x=s[S.id];x===void 0&&(g(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",m));let L=y.program;n.updateUBOMapping(S,L);let A=t.render.frame;r[S.id]!==A&&(d(S),r[S.id]=A)}function h(S){let y=u();S.__bindingPointIndex=y;let x=i.createBuffer(),L=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,L,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let y=s[S.id],x=S.uniforms,L=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,R=x.length;A<R;A++){let I=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,v=I.length;b<v;b++){let P=I[b];if(f(P,A,b,L)===!0){let z=P.__offset,O=Array.isArray(P.value)?P.value:[P.value],V=0;for(let Z=0;Z<O.length;Z++){let k=O[Z],j=_(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,z+V,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,V),V+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,y,x,L){let A=S.value,R=y+"_"+x;if(L[R]===void 0)return typeof A=="number"||typeof A=="boolean"?L[R]=A:L[R]=A.clone(),!0;{let I=L[R];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return L[R]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(S){let y=S.uniforms,x=0,L=16;for(let R=0,I=y.length;R<I;R++){let b=Array.isArray(y[R])?y[R]:[y[R]];for(let v=0,P=b.length;v<P;v++){let z=b[v],O=Array.isArray(z.value)?z.value:[z.value];for(let V=0,Z=O.length;V<Z;V++){let k=O[V],j=_(k),H=x%L,at=H%j.boundary,pt=H+at;x+=at,pt!==0&&L-pt<j.storage&&(x+=L-pt),z.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=j.storage}}}let A=x%L;return A>0&&(x+=L-A),S.__size=x,S.__cache={},this}function _(S){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){let y=S.target;y.removeEventListener("dispose",m);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Zr=class{constructor(t={}){let{canvas:e=Nd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xe,this.toneMapping=Xn,this.toneMappingExposure=1;let x=this,L=!1,A=0,R=0,I=null,b=-1,v=null,P=new fe,z=new fe,O=null,V=new Pt(0),Z=0,k=e.width,j=e.height,H=1,at=null,pt=null,vt=new fe(0,0,k,j),Ot=new fe(0,0,k,j),Jt=!1,Y=new Is,nt=!1,Mt=!1,st=new Qt,Rt=new Qt,Dt=new T,Lt=new fe,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function et(){return I===null?H:1}let C=n;function Tt(E,D){return e.getContext(E,D)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Kl}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ut,!1),C===null){let D="webgl2";if(C=Tt(D,E),C===null)throw Tt(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Q,_t,rt,Ct,mt,w,M,q,W,K,X,St,ct,gt,Ht,tt,xt,It,Nt,yt,Wt,Vt,se,N;function ht(){Q=new Xm(C),Q.init(),Vt=new Eg(C,Q),_t=new zm(C,Q,t,Vt),rt=new Mg(C,Q),_t.reverseDepthBuffer&&d&&rt.buffers.depth.setReversed(!0),Ct=new Jm(C),mt=new lg,w=new bg(C,Q,rt,mt,_t,Vt,Ct),M=new km(x),q=new Wm(x),W=new ef(C),se=new Fm(C,W),K=new Ym(C,W,Ct,se),X=new Km(C,K,W,Ct),Nt=new $m(C,_t,w),tt=new Vm(mt),St=new ag(x,M,q,Q,_t,se,tt),ct=new Cg(x,mt),gt=new hg,Ht=new gg(Q),It=new Om(x,M,q,rt,X,f,l),xt=new yg(x,X,_t),N=new Ig(C,Ct,_t,rt),yt=new Bm(C,Q,Ct),Wt=new Zm(C,Q,Ct),Ct.programs=St.programs,x.capabilities=_t,x.extensions=Q,x.properties=mt,x.renderLists=gt,x.shadowMap=xt,x.state=rt,x.info=Ct}ht();let G=new Cl(x,C);this.xr=G,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let E=Q.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Q.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(k,j,!1))},this.getSize=function(E){return E.set(k,j)},this.setSize=function(E,D,F=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,j=D,e.width=Math.floor(E*H),e.height=Math.floor(D*H),F===!0&&(e.style.width=E+"px",e.style.height=D+"px"),this.setViewport(0,0,E,D)},this.getDrawingBufferSize=function(E){return E.set(k*H,j*H).floor()},this.setDrawingBufferSize=function(E,D,F){k=E,j=D,H=F,e.width=Math.floor(E*F),e.height=Math.floor(D*F),this.setViewport(0,0,E,D)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(vt)},this.setViewport=function(E,D,F,B){E.isVector4?vt.set(E.x,E.y,E.z,E.w):vt.set(E,D,F,B),rt.viewport(P.copy(vt).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(Ot)},this.setScissor=function(E,D,F,B){E.isVector4?Ot.set(E.x,E.y,E.z,E.w):Ot.set(E,D,F,B),rt.scissor(z.copy(Ot).multiplyScalar(H).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(E){rt.setScissorTest(Jt=E)},this.setOpaqueSort=function(E){at=E},this.setTransparentSort=function(E){pt=E},this.getClearColor=function(E){return E.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(E=!0,D=!0,F=!0){let B=0;if(E){let U=!1;if(I!==null){let it=I.texture.format;U=it===sc||it===ic||it===nc}if(U){let it=I.texture.type,dt=it===In||it===hi||it===Ts||it===Xi||it===tc||it===ec,bt=It.getClearColor(),Et=It.getClearAlpha(),Ut=bt.r,Bt=bt.g,wt=bt.b;dt?(g[0]=Ut,g[1]=Bt,g[2]=wt,g[3]=Et,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Ut,_[1]=Bt,_[2]=wt,_[3]=Et,C.clearBufferiv(C.COLOR,0,_))}else B|=C.COLOR_BUFFER_BIT}D&&(B|=C.DEPTH_BUFFER_BIT),F&&(B|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),gt.dispose(),Ht.dispose(),mt.dispose(),M.dispose(),q.dispose(),X.dispose(),se.dispose(),N.dispose(),St.dispose(),G.dispose(),G.removeEventListener("sessionstart",bc),G.removeEventListener("sessionend",Ec),Kn.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let E=Ct.autoReset,D=xt.enabled,F=xt.autoUpdate,B=xt.needsUpdate,U=xt.type;ht(),Ct.autoReset=E,xt.enabled=D,xt.autoUpdate=F,xt.needsUpdate=B,xt.type=U}function ut(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ft(E){let D=E.target;D.removeEventListener("dispose",Ft),de(D)}function de(E){we(E),mt.remove(E)}function we(E){let D=mt.get(E).programs;D!==void 0&&(D.forEach(function(F){St.releaseProgram(F)}),E.isShaderMaterial&&St.releaseShaderCache(E))}this.renderBufferDirect=function(E,D,F,B,U,it){D===null&&(D=Xt);let dt=U.isMesh&&U.matrixWorld.determinant()<0,bt=Au(E,D,F,B,U);rt.setMaterial(B,dt);let Et=F.index,Ut=1;if(B.wireframe===!0){if(Et=K.getWireframeAttribute(F),Et===void 0)return;Ut=2}let Bt=F.drawRange,wt=F.attributes.position,Zt=Bt.start*Ut,re=(Bt.start+Bt.count)*Ut;it!==null&&(Zt=Math.max(Zt,it.start*Ut),re=Math.min(re,(it.start+it.count)*Ut)),Et!==null?(Zt=Math.max(Zt,0),re=Math.min(re,Et.count)):wt!=null&&(Zt=Math.max(Zt,0),re=Math.min(re,wt.count));let oe=re-Zt;if(oe<0||oe===1/0)return;se.setup(U,B,bt,F,Et);let De,$t=yt;if(Et!==null&&(De=W.get(Et),$t=Wt,$t.setIndex(De)),U.isMesh)B.wireframe===!0?(rt.setLineWidth(B.wireframeLinewidth*et()),$t.setMode(C.LINES)):$t.setMode(C.TRIANGLES);else if(U.isLine){let At=B.linewidth;At===void 0&&(At=1),rt.setLineWidth(At*et()),U.isLineSegments?$t.setMode(C.LINES):U.isLineLoop?$t.setMode(C.LINE_LOOP):$t.setMode(C.LINE_STRIP)}else U.isPoints?$t.setMode(C.POINTS):U.isSprite&&$t.setMode(C.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)$t.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))$t.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let At=U._multiDrawStarts,xn=U._multiDrawCounts,Kt=U._multiDrawCount,Ke=Et?W.get(Et).bytesPerElement:1,yi=mt.get(B).currentProgram.getUniforms();for(let qe=0;qe<Kt;qe++)yi.setValue(C,"_gl_DrawID",qe),$t.render(At[qe]/Ke,xn[qe])}else if(U.isInstancedMesh)$t.renderInstances(Zt,oe,U.count);else if(F.isInstancedBufferGeometry){let At=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,xn=Math.min(F.instanceCount,At);$t.renderInstances(Zt,oe,xn)}else $t.render(Zt,oe)};function te(E,D,F){E.transparent===!0&&E.side===ze&&E.forceSinglePass===!1?(E.side=Ue,E.needsUpdate=!0,er(E,D,F),E.side=Yn,E.needsUpdate=!0,er(E,D,F),E.side=ze):er(E,D,F)}this.compile=function(E,D,F=null){F===null&&(F=E),p=Ht.get(F),p.init(D),y.push(p),F.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),E!==F&&E.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let B=new Set;return E.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let it=U.material;if(it)if(Array.isArray(it))for(let dt=0;dt<it.length;dt++){let bt=it[dt];te(bt,F,U),B.add(bt)}else te(it,F,U),B.add(it)}),y.pop(),p=null,B},this.compileAsync=function(E,D,F=null){let B=this.compile(E,D,F);return new Promise(U=>{function it(){if(B.forEach(function(dt){mt.get(dt).currentProgram.isReady()&&B.delete(dt)}),B.size===0){U(E);return}setTimeout(it,10)}Q.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let $e=null;function _n(E){$e&&$e(E)}function bc(){Kn.stop()}function Ec(){Kn.start()}let Kn=new su;Kn.setAnimationLoop(_n),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(E){$e=E,G.setAnimationLoop(E),E===null?Kn.stop():Kn.start()},G.addEventListener("sessionstart",bc),G.addEventListener("sessionend",Ec),this.render=function(E,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(D),D=G.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,D,I),p=Ht.get(E,y.length),p.init(D),y.push(p),Rt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Y.setFromProjectionMatrix(Rt),Mt=this.localClippingEnabled,nt=tt.init(this.clippingPlanes,Mt),m=gt.get(E,S.length),m.init(),S.push(m),G.enabled===!0&&G.isPresenting===!0){let it=x.xr.getDepthSensingMesh();it!==null&&Xo(it,D,-1/0,x.sortObjects)}Xo(E,D,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(at,pt),$=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,$&&It.addToRenderList(m,E),this.info.render.frame++,nt===!0&&tt.beginShadows();let F=p.state.shadowsArray;xt.render(F,E,D),nt===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=m.opaque,U=m.transmissive;if(p.setupLights(),D.isArrayCamera){let it=D.cameras;if(U.length>0)for(let dt=0,bt=it.length;dt<bt;dt++){let Et=it[dt];Tc(B,U,E,Et)}$&&It.render(E);for(let dt=0,bt=it.length;dt<bt;dt++){let Et=it[dt];wc(m,E,Et,Et.viewport)}}else U.length>0&&Tc(B,U,E,D),$&&It.render(E),wc(m,E,D);I!==null&&(w.updateMultisampleRenderTarget(I),w.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(x,E,D),se.resetDefaultState(),b=-1,v=null,y.pop(),y.length>0?(p=y[y.length-1],nt===!0&&tt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Xo(E,D,F,B){if(E.visible===!1)return;if(E.layers.test(D.layers)){if(E.isGroup)F=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(D);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){B&&Lt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Rt);let dt=X.update(E),bt=E.material;bt.visible&&m.push(E,dt,bt,F,Lt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){let dt=X.update(E),bt=E.material;if(B&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Lt.copy(E.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Lt.copy(dt.boundingSphere.center)),Lt.applyMatrix4(E.matrixWorld).applyMatrix4(Rt)),Array.isArray(bt)){let Et=dt.groups;for(let Ut=0,Bt=Et.length;Ut<Bt;Ut++){let wt=Et[Ut],Zt=bt[wt.materialIndex];Zt&&Zt.visible&&m.push(E,dt,Zt,F,Lt.z,wt)}}else bt.visible&&m.push(E,dt,bt,F,Lt.z,null)}}let it=E.children;for(let dt=0,bt=it.length;dt<bt;dt++)Xo(it[dt],D,F,B)}function wc(E,D,F,B){let U=E.opaque,it=E.transmissive,dt=E.transparent;p.setupLightsView(F),nt===!0&&tt.setGlobalState(x.clippingPlanes,F),B&&rt.viewport(P.copy(B)),U.length>0&&tr(U,D,F),it.length>0&&tr(it,D,F),dt.length>0&&tr(dt,D,F),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Tc(E,D,F,B){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[B.id]===void 0&&(p.state.transmissionRenderTarget[B.id]=new Pn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Fs:In,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));let it=p.state.transmissionRenderTarget[B.id],dt=B.viewport||P;it.setSize(dt.z,dt.w);let bt=x.getRenderTarget();x.setRenderTarget(it),x.getClearColor(V),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),$&&It.render(F);let Et=x.toneMapping;x.toneMapping=Xn;let Ut=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),p.setupLightsView(B),nt===!0&&tt.setGlobalState(x.clippingPlanes,B),tr(E,F,B),w.updateMultisampleRenderTarget(it),w.updateRenderTargetMipmap(it),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let wt=0,Zt=D.length;wt<Zt;wt++){let re=D[wt],oe=re.object,De=re.geometry,$t=re.material,At=re.group;if($t.side===ze&&oe.layers.test(B.layers)){let xn=$t.side;$t.side=Ue,$t.needsUpdate=!0,Ac(oe,F,B,De,$t,At),$t.side=xn,$t.needsUpdate=!0,Bt=!0}}Bt===!0&&(w.updateMultisampleRenderTarget(it),w.updateRenderTargetMipmap(it))}x.setRenderTarget(bt),x.setClearColor(V,Z),Ut!==void 0&&(B.viewport=Ut),x.toneMapping=Et}function tr(E,D,F){let B=D.isScene===!0?D.overrideMaterial:null;for(let U=0,it=E.length;U<it;U++){let dt=E[U],bt=dt.object,Et=dt.geometry,Ut=B===null?dt.material:B,Bt=dt.group;bt.layers.test(F.layers)&&Ac(bt,D,F,Et,Ut,Bt)}}function Ac(E,D,F,B,U,it){E.onBeforeRender(x,D,F,B,U,it),E.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),U.onBeforeRender(x,D,F,B,E,it),U.transparent===!0&&U.side===ze&&U.forceSinglePass===!1?(U.side=Ue,U.needsUpdate=!0,x.renderBufferDirect(F,D,B,U,E,it),U.side=Yn,U.needsUpdate=!0,x.renderBufferDirect(F,D,B,U,E,it),U.side=ze):x.renderBufferDirect(F,D,B,U,E,it),E.onAfterRender(x,D,F,B,U,it)}function er(E,D,F){D.isScene!==!0&&(D=Xt);let B=mt.get(E),U=p.state.lights,it=p.state.shadowsArray,dt=U.state.version,bt=St.getParameters(E,U.state,it,D,F),Et=St.getProgramCacheKey(bt),Ut=B.programs;B.environment=E.isMeshStandardMaterial?D.environment:null,B.fog=D.fog,B.envMap=(E.isMeshStandardMaterial?q:M).get(E.envMap||B.environment),B.envMapRotation=B.environment!==null&&E.envMap===null?D.environmentRotation:E.envMapRotation,Ut===void 0&&(E.addEventListener("dispose",Ft),Ut=new Map,B.programs=Ut);let Bt=Ut.get(Et);if(Bt!==void 0){if(B.currentProgram===Bt&&B.lightsStateVersion===dt)return Cc(E,bt),Bt}else bt.uniforms=St.getUniforms(E),E.onBeforeCompile(bt,x),Bt=St.acquireProgram(bt,Et),Ut.set(Et,Bt),B.uniforms=bt.uniforms;let wt=B.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(wt.clippingPlanes=tt.uniform),Cc(E,bt),B.needsLights=Cu(E),B.lightsStateVersion=dt,B.needsLights&&(wt.ambientLightColor.value=U.state.ambient,wt.lightProbe.value=U.state.probe,wt.directionalLights.value=U.state.directional,wt.directionalLightShadows.value=U.state.directionalShadow,wt.spotLights.value=U.state.spot,wt.spotLightShadows.value=U.state.spotShadow,wt.rectAreaLights.value=U.state.rectArea,wt.ltc_1.value=U.state.rectAreaLTC1,wt.ltc_2.value=U.state.rectAreaLTC2,wt.pointLights.value=U.state.point,wt.pointLightShadows.value=U.state.pointShadow,wt.hemisphereLights.value=U.state.hemi,wt.directionalShadowMap.value=U.state.directionalShadowMap,wt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,wt.spotShadowMap.value=U.state.spotShadowMap,wt.spotLightMatrix.value=U.state.spotLightMatrix,wt.spotLightMap.value=U.state.spotLightMap,wt.pointShadowMap.value=U.state.pointShadowMap,wt.pointShadowMatrix.value=U.state.pointShadowMatrix),B.currentProgram=Bt,B.uniformsList=null,Bt}function Rc(E){if(E.uniformsList===null){let D=E.currentProgram.getUniforms();E.uniformsList=zi.seqWithValue(D.seq,E.uniforms)}return E.uniformsList}function Cc(E,D){let F=mt.get(E);F.outputColorSpace=D.outputColorSpace,F.batching=D.batching,F.batchingColor=D.batchingColor,F.instancing=D.instancing,F.instancingColor=D.instancingColor,F.instancingMorph=D.instancingMorph,F.skinning=D.skinning,F.morphTargets=D.morphTargets,F.morphNormals=D.morphNormals,F.morphColors=D.morphColors,F.morphTargetsCount=D.morphTargetsCount,F.numClippingPlanes=D.numClippingPlanes,F.numIntersection=D.numClipIntersection,F.vertexAlphas=D.vertexAlphas,F.vertexTangents=D.vertexTangents,F.toneMapping=D.toneMapping}function Au(E,D,F,B,U){D.isScene!==!0&&(D=Xt),w.resetTextureUnits();let it=D.fog,dt=B.isMeshStandardMaterial?D.environment:null,bt=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ns,Et=(B.isMeshStandardMaterial?q:M).get(B.envMap||dt),Ut=B.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Bt=!!F.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),wt=!!F.morphAttributes.position,Zt=!!F.morphAttributes.normal,re=!!F.morphAttributes.color,oe=Xn;B.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(oe=x.toneMapping);let De=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,$t=De!==void 0?De.length:0,At=mt.get(B),xn=p.state.lights;if(nt===!0&&(Mt===!0||E!==v)){let Ge=E===v&&B.id===b;tt.setState(B,E,Ge)}let Kt=!1;B.version===At.__version?(At.needsLights&&At.lightsStateVersion!==xn.state.version||At.outputColorSpace!==bt||U.isBatchedMesh&&At.batching===!1||!U.isBatchedMesh&&At.batching===!0||U.isBatchedMesh&&At.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&At.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&At.instancing===!1||!U.isInstancedMesh&&At.instancing===!0||U.isSkinnedMesh&&At.skinning===!1||!U.isSkinnedMesh&&At.skinning===!0||U.isInstancedMesh&&At.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&At.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&At.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&At.instancingMorph===!1&&U.morphTexture!==null||At.envMap!==Et||B.fog===!0&&At.fog!==it||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==tt.numPlanes||At.numIntersection!==tt.numIntersection)||At.vertexAlphas!==Ut||At.vertexTangents!==Bt||At.morphTargets!==wt||At.morphNormals!==Zt||At.morphColors!==re||At.toneMapping!==oe||At.morphTargetsCount!==$t)&&(Kt=!0):(Kt=!0,At.__version=B.version);let Ke=At.currentProgram;Kt===!0&&(Ke=er(B,D,U));let yi=!1,qe=!1,ds=!1,ae=Ke.getUniforms(),ln=At.uniforms;if(rt.useProgram(Ke.program)&&(yi=!0,qe=!0,ds=!0),B.id!==b&&(b=B.id,qe=!0),yi||v!==E){rt.buffers.depth.getReversed()?(st.copy(E.projectionMatrix),Ud(st),qd(st),ae.setValue(C,"projectionMatrix",st)):ae.setValue(C,"projectionMatrix",E.projectionMatrix),ae.setValue(C,"viewMatrix",E.matrixWorldInverse);let qn=ae.map.cameraPosition;qn!==void 0&&qn.setValue(C,Dt.setFromMatrixPosition(E.matrixWorld)),_t.logarithmicDepthBuffer&&ae.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ae.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,qe=!0,ds=!0)}if(U.isSkinnedMesh){ae.setOptional(C,U,"bindMatrix"),ae.setOptional(C,U,"bindMatrixInverse");let Ge=U.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),ae.setValue(C,"boneTexture",Ge.boneTexture,w))}U.isBatchedMesh&&(ae.setOptional(C,U,"batchingTexture"),ae.setValue(C,"batchingTexture",U._matricesTexture,w),ae.setOptional(C,U,"batchingIdTexture"),ae.setValue(C,"batchingIdTexture",U._indirectTexture,w),ae.setOptional(C,U,"batchingColorTexture"),U._colorsTexture!==null&&ae.setValue(C,"batchingColorTexture",U._colorsTexture,w));let fs=F.morphAttributes;if((fs.position!==void 0||fs.normal!==void 0||fs.color!==void 0)&&Nt.update(U,F,Ke),(qe||At.receiveShadow!==U.receiveShadow)&&(At.receiveShadow=U.receiveShadow,ae.setValue(C,"receiveShadow",U.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(ln.envMap.value=Et,ln.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&D.environment!==null&&(ln.envMapIntensity.value=D.environmentIntensity),qe&&(ae.setValue(C,"toneMappingExposure",x.toneMappingExposure),At.needsLights&&Ru(ln,ds),it&&B.fog===!0&&ct.refreshFogUniforms(ln,it),ct.refreshMaterialUniforms(ln,B,H,j,p.state.transmissionRenderTarget[E.id]),zi.upload(C,Rc(At),ln,w)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(zi.upload(C,Rc(At),ln,w),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ae.setValue(C,"center",U.center),ae.setValue(C,"modelViewMatrix",U.modelViewMatrix),ae.setValue(C,"normalMatrix",U.normalMatrix),ae.setValue(C,"modelMatrix",U.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let Ge=B.uniformsGroups;for(let qn=0,On=Ge.length;qn<On;qn++){let Ic=Ge[qn];N.update(Ic,Ke),N.bind(Ic,Ke)}}return Ke}function Ru(E,D){E.ambientLightColor.needsUpdate=D,E.lightProbe.needsUpdate=D,E.directionalLights.needsUpdate=D,E.directionalLightShadows.needsUpdate=D,E.pointLights.needsUpdate=D,E.pointLightShadows.needsUpdate=D,E.spotLights.needsUpdate=D,E.spotLightShadows.needsUpdate=D,E.rectAreaLights.needsUpdate=D,E.hemisphereLights.needsUpdate=D}function Cu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,D,F){mt.get(E.texture).__webglTexture=D,mt.get(E.depthTexture).__webglTexture=F;let B=mt.get(E);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=F===void 0,B.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,D){let F=mt.get(E);F.__webglFramebuffer=D,F.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(E,D=0,F=0){I=E,A=D,R=F;let B=!0,U=null,it=!1,dt=!1;if(E){let Et=mt.get(E);if(Et.__useDefaultFramebuffer!==void 0)rt.bindFramebuffer(C.FRAMEBUFFER,null),B=!1;else if(Et.__webglFramebuffer===void 0)w.setupRenderTarget(E);else if(Et.__hasExternalTextures)w.rebindTextures(E,mt.get(E.texture).__webglTexture,mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let wt=E.depthTexture;if(Et.__boundDepthTexture!==wt){if(wt!==null&&mt.has(wt)&&(E.width!==wt.image.width||E.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(E)}}let Ut=E.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(dt=!0);let Bt=mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Bt[D])?U=Bt[D][F]:U=Bt[D],it=!0):E.samples>0&&w.useMultisampledRTT(E)===!1?U=mt.get(E).__webglMultisampledFramebuffer:Array.isArray(Bt)?U=Bt[F]:U=Bt,P.copy(E.viewport),z.copy(E.scissor),O=E.scissorTest}else P.copy(vt).multiplyScalar(H).floor(),z.copy(Ot).multiplyScalar(H).floor(),O=Jt;if(rt.bindFramebuffer(C.FRAMEBUFFER,U)&&B&&rt.drawBuffers(E,U),rt.viewport(P),rt.scissor(z),rt.setScissorTest(O),it){let Et=mt.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+D,Et.__webglTexture,F)}else if(dt){let Et=mt.get(E.texture),Ut=D||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Et.__webglTexture,F||0,Ut)}b=-1},this.readRenderTargetPixels=function(E,D,F,B,U,it,dt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&dt!==void 0&&(bt=bt[dt]),bt){rt.bindFramebuffer(C.FRAMEBUFFER,bt);try{let Et=E.texture,Ut=Et.format,Bt=Et.type;if(!_t.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=E.width-B&&F>=0&&F<=E.height-U&&C.readPixels(D,F,B,U,Vt.convert(Ut),Vt.convert(Bt),it)}finally{let Et=I!==null?mt.get(I).__webglFramebuffer:null;rt.bindFramebuffer(C.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(E,D,F,B,U,it,dt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&dt!==void 0&&(bt=bt[dt]),bt){let Et=E.texture,Ut=Et.format,Bt=Et.type;if(!_t.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=E.width-B&&F>=0&&F<=E.height-U){rt.bindFramebuffer(C.FRAMEBUFFER,bt);let wt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,wt),C.bufferData(C.PIXEL_PACK_BUFFER,it.byteLength,C.STREAM_READ),C.readPixels(D,F,B,U,Vt.convert(Ut),Vt.convert(Bt),0);let Zt=I!==null?mt.get(I).__webglFramebuffer:null;rt.bindFramebuffer(C.FRAMEBUFFER,Zt);let re=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Dd(C,re,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,wt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,it),C.deleteBuffer(wt),C.deleteSync(re),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,D=null,F=0){E.isTexture!==!0&&(ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,E=arguments[1]);let B=Math.pow(2,-F),U=Math.floor(E.image.width*B),it=Math.floor(E.image.height*B),dt=D!==null?D.x:0,bt=D!==null?D.y:0;w.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,F,0,0,dt,bt,U,it),rt.unbindTexture()},this.copyTextureToTexture=function(E,D,F=null,B=null,U=0){E.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1],D=arguments[2],U=arguments[3]||0,F=null);let it,dt,bt,Et,Ut,Bt,wt,Zt,re,oe=E.isCompressedTexture?E.mipmaps[U]:E.image;F!==null?(it=F.max.x-F.min.x,dt=F.max.y-F.min.y,bt=F.isBox3?F.max.z-F.min.z:1,Et=F.min.x,Ut=F.min.y,Bt=F.isBox3?F.min.z:0):(it=oe.width,dt=oe.height,bt=oe.depth||1,Et=0,Ut=0,Bt=0),B!==null?(wt=B.x,Zt=B.y,re=B.z):(wt=0,Zt=0,re=0);let De=Vt.convert(D.format),$t=Vt.convert(D.type),At;D.isData3DTexture?(w.setTexture3D(D,0),At=C.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(w.setTexture2DArray(D,0),At=C.TEXTURE_2D_ARRAY):(w.setTexture2D(D,0),At=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,D.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,D.unpackAlignment);let xn=C.getParameter(C.UNPACK_ROW_LENGTH),Kt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Ke=C.getParameter(C.UNPACK_SKIP_PIXELS),yi=C.getParameter(C.UNPACK_SKIP_ROWS),qe=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,oe.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,oe.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Et),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ut),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Bt);let ds=E.isDataArrayTexture||E.isData3DTexture,ae=D.isDataArrayTexture||D.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let ln=mt.get(E),fs=mt.get(D),Ge=mt.get(ln.__renderTarget),qn=mt.get(fs.__renderTarget);rt.bindFramebuffer(C.READ_FRAMEBUFFER,Ge.__webglFramebuffer),rt.bindFramebuffer(C.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let On=0;On<bt;On++)ds&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,mt.get(E).__webglTexture,U,Bt+On),E.isDepthTexture?(ae&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,mt.get(D).__webglTexture,U,re+On),C.blitFramebuffer(Et,Ut,it,dt,wt,Zt,it,dt,C.DEPTH_BUFFER_BIT,C.NEAREST)):ae?C.copyTexSubImage3D(At,U,wt,Zt,re+On,Et,Ut,it,dt):C.copyTexSubImage2D(At,U,wt,Zt,re+On,Et,Ut,it,dt);rt.bindFramebuffer(C.READ_FRAMEBUFFER,null),rt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else ae?E.isDataTexture||E.isData3DTexture?C.texSubImage3D(At,U,wt,Zt,re,it,dt,bt,De,$t,oe.data):D.isCompressedArrayTexture?C.compressedTexSubImage3D(At,U,wt,Zt,re,it,dt,bt,De,oe.data):C.texSubImage3D(At,U,wt,Zt,re,it,dt,bt,De,$t,oe):E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,U,wt,Zt,it,dt,De,$t,oe.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,U,wt,Zt,oe.width,oe.height,De,oe.data):C.texSubImage2D(C.TEXTURE_2D,U,wt,Zt,it,dt,De,$t,oe);C.pixelStorei(C.UNPACK_ROW_LENGTH,xn),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Kt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ke),C.pixelStorei(C.UNPACK_SKIP_ROWS,yi),C.pixelStorei(C.UNPACK_SKIP_IMAGES,qe),U===0&&D.generateMipmaps&&C.generateMipmap(At),rt.unbindTexture()},this.copyTextureToTexture3D=function(E,D,F=null,B=null,U=0){return E.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,B=arguments[1]||null,E=arguments[2],D=arguments[3],U=arguments[4]||0),ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,D,F,B,U)},this.initRenderTarget=function(E){mt.get(E).__webglFramebuffer===void 0&&w.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),rt.unbindTexture()},this.resetState=function(){A=0,R=0,I=null,rt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var Ki=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Jr=class extends Nn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$r=new T,Kr=new T,Nh=new Qt,xs=new Br,br=new Zi,Ma=new T,Dh=new T,Il=class extends Ee{constructor(t=new pe,e=new Jr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)$r.fromBufferAttribute(e,s-1),Kr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=$r.distanceTo(Kr);t.setAttribute("lineDistance",new Gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(s),br.radius+=r,t.ray.intersectsSphere(br)===!1)return;Nh.copy(s).invert(),xs.copy(t.ray).applyMatrix4(Nh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){let p=h.getX(_),S=h.getX(_+1),y=Er(this,t,xs,l,p,S);y&&e.push(y)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=Er(this,t,xs,l,_,m);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){let p=Er(this,t,xs,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){let _=Er(this,t,xs,l,g-1,f);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Er(i,t,e,n,s,r){let o=i.geometry.attributes.position;if($r.fromBufferAttribute(o,s),Kr.fromBufferAttribute(o,r),e.distanceSqToSegment($r,Kr,Ma,Dh)>n)return;Ma.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ma);if(!(l<t.near||l>t.far))return{distance:l,point:Dh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Ye=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ot:new T);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new T,s=[],r=[],o=[],a=new T,l=new Qt;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new T)}r[0]=new T,o[0]=new T;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Se(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Se(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ps=class extends Ye{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pl=class extends Ps{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function lc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var wr=new T,Sa=new lc,ba=new lc,Ea=new lc,Qi=class extends Ye{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new T){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(wr.subVectors(s[0],s[1]).add(s[0]),c=wr);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(wr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Sa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),ba.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),Ea.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Sa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ba.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ea.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Sa.calc(l),ba.calc(l),Ea.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new T().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Pg(i,t){let e=1-i;return e*e*t}function Lg(i,t){return 2*(1-i)*i*t}function Ng(i,t){return i*i*t}function Es(i,t,e,n){return Pg(i,t)+Lg(i,e)+Ng(i,n)}function Dg(i,t){let e=1-i;return e*e*e*t}function Ug(i,t){let e=1-i;return 3*e*e*i*t}function qg(i,t){return 3*(1-i)*i*i*t}function Og(i,t){return i*i*i*t}function ws(i,t,e,n,s){return Dg(i,t)+Ug(i,e)+qg(i,n)+Og(i,s)}var Qr=class extends Ye{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ws(t,s.x,r.x,o.x,a.x),ws(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ll=class extends Ye{constructor(t=new T,e=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new T){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ws(t,s.x,r.x,o.x,a.x),ws(t,s.y,r.y,o.y,a.y),ws(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jr=class extends Ye{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nl=class extends Ye{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends Ye{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Es(t,s.x,r.x,o.x),Es(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends Ye{constructor(t=new T,e=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new T){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Es(t,s.x,r.x,o.x),Es(t,s.y,r.y,o.y),Es(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends Ye{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Uh(a,l.x,c.x,h.x,u.x),Uh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},io=Object.freeze({__proto__:null,ArcCurve:Pl,CatmullRomCurve3:Qi,CubicBezierCurve:Qr,CubicBezierCurve3:Ll,EllipseCurve:Ps,LineCurve:jr,LineCurve3:Nl,QuadraticBezierCurve:to,QuadraticBezierCurve3:eo,SplineCurve:no}),Dl=class extends Ye{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new io[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new io[s.type]().fromJSON(s))}return this}},Ls=class extends Dl{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new jr(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new to(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Qr(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new no(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Ps(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var di=class i extends pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;S(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(f,2));function S(){let x=new T,L=new T,A=0,R=(e-t)/n;for(let I=0;I<=r;I++){let b=[],v=I/r,P=v*(e-t)+t;for(let z=0;z<=s;z++){let O=z/s,V=O*l+a,Z=Math.sin(V),k=Math.cos(V);L.x=P*Z,L.y=-v*n+m,L.z=P*k,u.push(L.x,L.y,L.z),x.set(Z,R,k).normalize(),d.push(x.x,x.y,x.z),f.push(O,1-v),b.push(g++)}_.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){let v=_[b][I],P=_[b+1][I],z=_[b+1][I+1],O=_[b][I+1];(t>0||b!==0)&&(h.push(v,P,O),A+=3),(e>0||b!==r-1)&&(h.push(P,z,O),A+=3)}c.addGroup(p,A,0),p+=A}function y(x){let L=g,A=new ot,R=new T,I=0,b=x===!0?t:e,v=x===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;let P=g;for(let z=0;z<=s;z++){let V=z/s*l+a,Z=Math.cos(V),k=Math.sin(V);R.x=b*k,R.y=m*v,R.z=b*Z,u.push(R.x,R.y,R.z),d.push(0,v,0),A.x=Z*.5+.5,A.y=k*.5*v+.5,f.push(A.x,A.y),g++}for(let z=0;z<s;z++){let O=L+z,V=P+z;x===!0?h.push(V,V+1,O):h.push(V+1,V,O),I+=3}c.addGroup(p,I,x===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ul=class i extends pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let y=new T,x=new T,L=new T;for(let A=0;A<e.length;A+=3)f(e[A+0],y),f(e[A+1],x),f(e[A+2],L),l(y,x,L,S)}function l(S,y,x,L){let A=L+1,R=[];for(let I=0;I<=A;I++){R[I]=[];let b=S.clone().lerp(x,I/A),v=y.clone().lerp(x,I/A),P=A-I;for(let z=0;z<=P;z++)z===0&&I===A?R[I][z]=b:R[I][z]=b.clone().lerp(v,z/P)}for(let I=0;I<A;I++)for(let b=0;b<2*(A-I)-1;b++){let v=Math.floor(b/2);b%2===0?(d(R[I][v+1]),d(R[I+1][v]),d(R[I][v])):(d(R[I][v+1]),d(R[I+1][v+1]),d(R[I+1][v]))}}function c(S){let y=new T;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(S),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let S=new T;for(let y=0;y<r.length;y+=3){S.x=r[y+0],S.y=r[y+1],S.z=r[y+2];let x=m(S)/2/Math.PI+.5,L=p(S)/Math.PI+.5;o.push(x,1-L)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){let y=o[S+0],x=o[S+2],L=o[S+4],A=Math.max(y,x,L),R=Math.min(y,x,L);A>.9&&R<.1&&(y<.2&&(o[S+0]+=1),x<.2&&(o[S+2]+=1),L<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,y){let x=S*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){let S=new T,y=new T,x=new T,L=new T,A=new ot,R=new ot,I=new ot;for(let b=0,v=0;b<r.length;b+=9,v+=6){S.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),A.set(o[v+0],o[v+1]),R.set(o[v+2],o[v+3]),I.set(o[v+4],o[v+5]),L.copy(S).add(y).add(x).divideScalar(3);let P=m(L);_(A,v+0,S,P),_(R,v+2,y,P),_(I,v+4,x,P)}}function _(S,y,x,L){L<0&&S.x===1&&(o[y]=S.x-1),x.x===0&&x.z===0&&(o[y]=L/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Vi=class extends Ls{constructor(t){super(t),this.uuid=_i(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ls().fromJSON(s))}return this}},Fg={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=cu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=Hg(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Ns(r,o,e,a,l,f,0),o}};function cu(i,t,e,n,s){let r,o;if(s===t1(i,t,e,n)>0)for(r=t;r<e;r+=n)o=qh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=qh(r,i[r],i[r+1],o);return o&&xo(o,o.next)&&(Us(o),o=o.next),o}function fi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(xo(e,e.next)||he(e.prev,e,e.next)===0)){if(Us(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ns(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Zg(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?zg(i,n,s,r):Bg(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Us(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Vg(fi(i),t,e),Ns(i,t,e,n,s,r,2)):o===2&&kg(i,t,e,n,s,r):Ns(fi(i),t,e,n,s,r,1);break}}}function Bg(i){let t=i.prev,e=i,n=i.next;if(he(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&qi(s,a,r,l,o,c,g.x,g.y)&&he(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(he(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=ql(f,g,t,e,n),S=ql(_,m,t,e,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=p&&x&&x.z<=S;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&qi(a,h,l,u,c,d,y.x,y.y)&&he(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&qi(a,h,l,u,c,d,x.x,x.y)&&he(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&qi(a,h,l,u,c,d,y.x,y.y)&&he(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=S;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&qi(a,h,l,u,c,d,x.x,x.y)&&he(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Vg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!xo(s,r)&&hu(s,n,n.next,r)&&Ds(s,r)&&Ds(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Us(n),Us(n.next),n=i=r),n=n.next}while(n!==i);return fi(n)}function kg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Kg(o,a)){let l=uu(o,a);o=fi(o,o.next),l=fi(l,l.next),Ns(o,t,e,n,s,r,0),Ns(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Hg(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=cu(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push($g(c));for(s.sort(Gg),r=0;r<s.length;r++)e=Wg(s[r],e);return e}function Gg(i,t){return i.x-t.x}function Wg(i,t){let e=Xg(i,t);if(!e)return t;let n=uu(e,i);return fi(n,n.next),fi(e,e.next)}function Xg(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&qi(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Ds(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Yg(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Yg(i,t){return he(i.prev,i,t.prev)<0&&he(t.next,i,i.next)<0}function Zg(i,t,e,n){let s=i;do s.z===0&&(s.z=ql(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jg(s)}function Jg(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function ql(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $g(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Kg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Qg(i,t)&&(Ds(i,t)&&Ds(t,i)&&jg(i,t)&&(he(i.prev,i,t.prev)||he(i,t.prev,t))||xo(i,t)&&he(i.prev,i,i.next)>0&&he(t.prev,t,t.next)>0)}function he(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function xo(i,t){return i.x===t.x&&i.y===t.y}function hu(i,t,e,n){let s=Ar(he(i,t,e)),r=Ar(he(i,t,n)),o=Ar(he(e,n,i)),a=Ar(he(e,n,t));return!!(s!==r&&o!==a||s===0&&Tr(i,e,t)||r===0&&Tr(i,n,t)||o===0&&Tr(e,i,n)||a===0&&Tr(e,t,n))}function Tr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ar(i){return i>0?1:i<0?-1:0}function Qg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ds(i,t){return he(i.prev,i,i.next)<0?he(i,t,i.next)>=0&&he(i,i.prev,t)>=0:he(i,t,i.prev)<0||he(i,i.next,t)<0}function jg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function uu(i,t){let e=new Ol(i.i,i.x,i.y),n=new Ol(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function qh(i,t,e,n){let s=new Ol(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Us(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ol(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function t1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ki=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Oh(t),Fh(n,t);let o=t.length;e.forEach(Oh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Fh(n,e[l]);let a=Fg.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Oh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Fh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var so=class i extends pe{constructor(t=new Vi([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Gt(s,3)),this.setAttribute("uv",new Gt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:e1,y,x=!1,L,A,R,I;p&&(y=p.getSpacedPoints(h),x=!0,d=!1,L=p.computeFrenetFrames(h,!1),A=new T,R=new T,I=new T),d||(m=0,f=0,g=0,_=0);let b=a.extractPoints(c),v=b.shape,P=b.holes;if(!ki.isClockWise(v)){v=v.reverse();for(let $=0,et=P.length;$<et;$++){let C=P[$];ki.isClockWise(C)&&(P[$]=C.reverse())}}let O=ki.triangulateShape(v,P),V=v;for(let $=0,et=P.length;$<et;$++){let C=P[$];v=v.concat(C)}function Z($,et,C){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(et,C)}let k=v.length,j=O.length;function H($,et,C){let Tt,Q,_t,rt=$.x-et.x,Ct=$.y-et.y,mt=C.x-$.x,w=C.y-$.y,M=rt*rt+Ct*Ct,q=rt*w-Ct*mt;if(Math.abs(q)>Number.EPSILON){let W=Math.sqrt(M),K=Math.sqrt(mt*mt+w*w),X=et.x-Ct/W,St=et.y+rt/W,ct=C.x-w/K,gt=C.y+mt/K,Ht=((ct-X)*w-(gt-St)*mt)/(rt*w-Ct*mt);Tt=X+rt*Ht-$.x,Q=St+Ct*Ht-$.y;let tt=Tt*Tt+Q*Q;if(tt<=2)return new ot(Tt,Q);_t=Math.sqrt(tt/2)}else{let W=!1;rt>Number.EPSILON?mt>Number.EPSILON&&(W=!0):rt<-Number.EPSILON?mt<-Number.EPSILON&&(W=!0):Math.sign(Ct)===Math.sign(w)&&(W=!0),W?(Tt=-Ct,Q=rt,_t=Math.sqrt(M)):(Tt=rt,Q=Ct,_t=Math.sqrt(M/2))}return new ot(Tt/_t,Q/_t)}let at=[];for(let $=0,et=V.length,C=et-1,Tt=$+1;$<et;$++,C++,Tt++)C===et&&(C=0),Tt===et&&(Tt=0),at[$]=H(V[$],V[C],V[Tt]);let pt=[],vt,Ot=at.concat();for(let $=0,et=P.length;$<et;$++){let C=P[$];vt=[];for(let Tt=0,Q=C.length,_t=Q-1,rt=Tt+1;Tt<Q;Tt++,_t++,rt++)_t===Q&&(_t=0),rt===Q&&(rt=0),vt[Tt]=H(C[Tt],C[_t],C[rt]);pt.push(vt),Ot=Ot.concat(vt)}for(let $=0;$<m;$++){let et=$/m,C=f*Math.cos(et*Math.PI/2),Tt=g*Math.sin(et*Math.PI/2)+_;for(let Q=0,_t=V.length;Q<_t;Q++){let rt=Z(V[Q],at[Q],Tt);st(rt.x,rt.y,-C)}for(let Q=0,_t=P.length;Q<_t;Q++){let rt=P[Q];vt=pt[Q];for(let Ct=0,mt=rt.length;Ct<mt;Ct++){let w=Z(rt[Ct],vt[Ct],Tt);st(w.x,w.y,-C)}}}let Jt=g+_;for(let $=0;$<k;$++){let et=d?Z(v[$],Ot[$],Jt):v[$];x?(R.copy(L.normals[0]).multiplyScalar(et.x),A.copy(L.binormals[0]).multiplyScalar(et.y),I.copy(y[0]).add(R).add(A),st(I.x,I.y,I.z)):st(et.x,et.y,0)}for(let $=1;$<=h;$++)for(let et=0;et<k;et++){let C=d?Z(v[et],Ot[et],Jt):v[et];x?(R.copy(L.normals[$]).multiplyScalar(C.x),A.copy(L.binormals[$]).multiplyScalar(C.y),I.copy(y[$]).add(R).add(A),st(I.x,I.y,I.z)):st(C.x,C.y,u/h*$)}for(let $=m-1;$>=0;$--){let et=$/m,C=f*Math.cos(et*Math.PI/2),Tt=g*Math.sin(et*Math.PI/2)+_;for(let Q=0,_t=V.length;Q<_t;Q++){let rt=Z(V[Q],at[Q],Tt);st(rt.x,rt.y,u+C)}for(let Q=0,_t=P.length;Q<_t;Q++){let rt=P[Q];vt=pt[Q];for(let Ct=0,mt=rt.length;Ct<mt;Ct++){let w=Z(rt[Ct],vt[Ct],Tt);x?st(w.x,w.y+y[h-1].y,y[h-1].x+C):st(w.x,w.y,u+C)}}}Y(),nt();function Y(){let $=s.length/3;if(d){let et=0,C=k*et;for(let Tt=0;Tt<j;Tt++){let Q=O[Tt];Rt(Q[2]+C,Q[1]+C,Q[0]+C)}et=h+m*2,C=k*et;for(let Tt=0;Tt<j;Tt++){let Q=O[Tt];Rt(Q[0]+C,Q[1]+C,Q[2]+C)}}else{for(let et=0;et<j;et++){let C=O[et];Rt(C[2],C[1],C[0])}for(let et=0;et<j;et++){let C=O[et];Rt(C[0]+k*h,C[1]+k*h,C[2]+k*h)}}n.addGroup($,s.length/3-$,0)}function nt(){let $=s.length/3,et=0;Mt(V,et),et+=V.length;for(let C=0,Tt=P.length;C<Tt;C++){let Q=P[C];Mt(Q,et),et+=Q.length}n.addGroup($,s.length/3-$,1)}function Mt($,et){let C=$.length;for(;--C>=0;){let Tt=C,Q=C-1;Q<0&&(Q=$.length-1);for(let _t=0,rt=h+m*2;_t<rt;_t++){let Ct=k*_t,mt=k*(_t+1),w=et+Tt+Ct,M=et+Q+Ct,q=et+Q+mt,W=et+Tt+mt;Dt(w,M,q,W)}}}function st($,et,C){l.push($),l.push(et),l.push(C)}function Rt($,et,C){Lt($),Lt(et),Lt(C);let Tt=s.length/3,Q=S.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);Xt(Q[0]),Xt(Q[1]),Xt(Q[2])}function Dt($,et,C,Tt){Lt($),Lt(et),Lt(Tt),Lt(et),Lt(C),Lt(Tt);let Q=s.length/3,_t=S.generateSideWallUV(n,s,Q-6,Q-3,Q-2,Q-1);Xt(_t[0]),Xt(_t[1]),Xt(_t[3]),Xt(_t[1]),Xt(_t[2]),Xt(_t[3])}function Lt($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function Xt($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return n1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new io[s.type]().fromJSON(s)),new i(n,t.options)}},e1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ot(r,o),new ot(a,l),new ot(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ot(o,1-l),new ot(c,1-u),new ot(d,1-g),new ot(_,1-p)]:[new ot(a,1-l),new ot(h,1-u),new ot(f,1-g),new ot(m,1-p)]}};function n1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var pi=class i extends Ul{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ro=class i extends pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new T,d=new T,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let S=[],y=p/n,x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let L=0;L<=e;L++){let A=L/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+x,1-y),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let y=h[p][S+1],x=h[p][S],L=h[p+1][S],A=h[p+1][S+1];(p!==0||o>0)&&f.push(y,x,A),(p!==n-1||l<Math.PI)&&f.push(x,L,A)}this.setIndex(f),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(_,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ji=class i extends pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new T,u=new T,d=new T;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,S=(s+1)*f+g;o.push(_,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new Gt(a,3)),this.setAttribute("normal",new Gt(l,3)),this.setAttribute("uv",new Gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var qs=class i extends pe{constructor(t=new eo(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new T,l=new T,c=new ot,h=new T,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(f,2));function _(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),S(),p()}function m(y){h=t.getPointAt(y/e,h);let x=o.normals[y],L=o.binormals[y];for(let A=0;A<=s;A++){let R=A/s*Math.PI*2,I=Math.sin(R),b=-Math.cos(R);l.x=b*x.x+I*L.x,l.y=b*x.y+I*L.y,l.z=b*x.z+I*L.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let x=1;x<=s;x++){let L=(s+1)*(y-1)+(x-1),A=(s+1)*y+(x-1),R=(s+1)*y+x,I=(s+1)*(y-1)+x;g.push(L,A,I),g.push(A,R,I)}}function S(){for(let y=0;y<=e;y++)for(let x=0;x<=s;x++)c.x=y/e,c.y=x/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new io[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ze=class extends Nn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var oo=class extends Nn{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Pt(16777215),this.specular=new Pt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Rr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function i1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fl=class extends ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qc,endingEnd:qc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oc:r=t,a=2*e-n;break;case Fc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oc:o=t,l=2*n-e;break;case Fc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,S=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*_+.5*g,x=f*m-f*_;for(let L=0;L!==a;++L)r[L]=p*o[h+L]+S*o[c+L]+y*o[l+L]+x*o[u+L];return r}},Bl=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},zl=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},on=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rr(e,this.TimeBufferType),this.values=Rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Rr(t.times,Array),values:Rr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case fl:e=this.InterpolantFactoryMethodLinear;break;case Zo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return Zo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&i1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=fl;var mi=class extends on{constructor(t,e,n){super(t,e,n)}};mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Ur;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends on{};Vl.prototype.ValueTypeName="color";var kl=class extends on{};kl.prototype.ValueTypeName="number";var Hl=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ao=class extends on{InterpolantFactoryMethodLinear(t){return new Hl(this.times,this.values,this.getValueSize(),t)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends on{constructor(t,e,n){super(t,e,n)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Ur;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends on{};Gl.prototype.ValueTypeName="vector";var lo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Wl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},s1=new Wl,Jn=class{constructor(t){this.manager=t!==void 0?t:s1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Jn.DEFAULT_MATERIAL_NAME="__DEFAULT";var En={},Xl=class extends Error{constructor(t,e){super(t),this.response=e}},co=class extends Jn{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=lo.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(En[t]!==void 0){En[t].push({onLoad:e,onProgress:n,onError:s});return}En[t]=[],En[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=En[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,m=new ReadableStream({start(p){S();function S(){u.read().then(({done:y,value:x})=>{if(y)p.close();else{_+=x.byteLength;let L=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let A=0,R=h.length;A<R;A++){let I=h[A];I.onProgress&&I.onProgress(L)}p.enqueue(x),S()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Xl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{lo.add(t,c);let h=En[t];delete En[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=En[t];if(h===void 0)throw this.manager.itemError(t),c;delete En[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var Yl=class extends Jn{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=lo.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Rs("img");function l(){h(),lo.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var es=class extends Jn{constructor(t){super(t)}load(t,e,n,s){let r=new Ve,o=new Yl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ho=class extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},uo=class extends ho{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},wa=new Qt,Bh=new T,zh=new T,Zl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Bh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bh),zh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zh),e.updateMatrixWorld(),wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Jl=class extends Zl{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Os=class extends ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new Jl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var cc="\\[\\]\\.:\\/",r1=new RegExp("["+cc+"]","g"),hc="[^"+cc+"]",o1="[^"+cc.replace("\\.","")+"]",a1=/((?:WC+[\/:])*)/.source.replace("WC",hc),l1=/(WCOD+)?/.source.replace("WCOD",o1),c1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hc),h1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hc),u1=new RegExp("^"+a1+l1+c1+h1+"$"),d1=["material","materials","bones","map"],$l=class{constructor(t,e,n){let s=n||ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(r1,"")}static parseTrackName(t){let e=u1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);d1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ce.Composite=$l;ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray];ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P1=new Float32Array(1);var Vh=new T,Cr,Ta,fo=class extends Ee{constructor(t=new T(0,0,1),e=new T(0,0,0),n=1,s=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",Cr===void 0&&(Cr=new pe,Cr.setAttribute("position",new Gt([0,0,0,0,1,0],3)),Ta=new di(0,.5,1,5,1),Ta.translate(0,-.5,0)),this.position.copy(e),this.line=new Il(Cr,new Jr({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new ue(Ta,new Cs({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,o)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Vh.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Vh,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}};var po=class{constructor(){this.type="ShapePath",this.color=new Pt,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new Ls,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,o){return this.currentPath.bezierCurveTo(t,e,n,s,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(p){let S=[];for(let y=0,x=p.length;y<x;y++){let L=p[y],A=new Vi;A.curves=L.curves,S.push(A)}return S}function n(p,S){let y=S.length,x=!1;for(let L=y-1,A=0;A<y;L=A++){let R=S[L],I=S[A],b=I.x-R.x,v=I.y-R.y;if(Math.abs(v)>Number.EPSILON){if(v<0&&(R=S[A],b=-b,I=S[L],v=-v),p.y<R.y||p.y>I.y)continue;if(p.y===R.y){if(p.x===R.x)return!0}else{let P=v*(p.x-R.x)-b*(p.y-R.y);if(P===0)return!0;if(P<0)continue;x=!x}}else{if(p.y!==R.y)continue;if(I.x<=p.x&&p.x<=R.x||R.x<=p.x&&p.x<=I.x)return!0}}return x}let s=ki.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,l,c=[];if(r.length===1)return a=r[0],l=new Vi,l.curves=a.curves,c.push(l),c;let h=!s(r[0].getPoints());h=t?!h:h;let u=[],d=[],f=[],g=0,_;d[g]=void 0,f[g]=[];for(let p=0,S=r.length;p<S;p++)a=r[p],_=a.getPoints(),o=s(_),o=t?!o:o,o?(!h&&d[g]&&g++,d[g]={s:new Vi,p:_},d[g].s.curves=a.curves,h&&g++,f[g]=[]):f[g].push({h:a,p:_[0]});if(!d[0])return e(r);if(d.length>1){let p=!1,S=0;for(let y=0,x=d.length;y<x;y++)u[y]=[];for(let y=0,x=d.length;y<x;y++){let L=f[y];for(let A=0;A<L.length;A++){let R=L[A],I=!0;for(let b=0;b<d.length;b++)n(R.p,d[b].p)&&(y!==b&&S++,I?(I=!1,u[b].push(R)):p=!0);I&&u[y].push(R)}}S>0&&p===!1&&(f=u)}let m;for(let p=0,S=d.length;p<S;p++){l=d[p].s,c.push(l),m=f[p];for(let y=0,x=m.length;y<x;y++)l.holes.push(m[y].h)}return c}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kl);var yo=Pc("Z2xURgIAAABscQEAlCAAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6Iktocm9ub3MgZ2xURiBCbGVuZGVyIEkvTyB2My4zLjMyIiwidmVyc2lvbiI6IjIuMCJ9LCJzY2VuZSI6MCwic2NlbmVzIjpbeyJuYW1lIjoiU2NlbmUiLCJub2RlcyI6WzI5XX1dLCJub2RlcyI6W3sibmFtZSI6InBpbmt5LWZpbmdlci10aXAiLCJyb3RhdGlvbiI6Wy0wLjQ3ODQyMDAxOTE0OTc4MDMsMC42MTkzNzEyMzUzNzA2MzYsMC41MTUxMjEwNDI3Mjg0MjQxLDAuMzQ5NDkxMDg5NTgyNDQzMjRdLCJzY2FsZSI6WzEuMDAwMDAwMjM4NDE4NTc5LDEuMDAwMDAwMTE5MjA5Mjg5NiwwLjk5OTk5OTk0MDM5NTM1NTJdLCJ0cmFuc2xhdGlvbiI6Wy0wLjAxNTU2MjQ5NTIxNjcyNzI1NywtMC4wODE5MjA3NDI5ODg1ODY0MywwLjA2MDA0NDk2NjYzODA4ODIyNl19LHsibmFtZSI6InBpbmt5LWZpbmdlci1waGFsYW54LWRpc3RhbCIsInJvdGF0aW9uIjpbLTAuNDgyMDM3NDU0ODQzNTIxMSwwLjYyMTU3MzAzMDk0ODYzODksMC41MTA0ODMzODQxMzIzODUzLDAuMzQ3NDA5NzU0OTkxNTMxMzddLCJzY2FsZSI6WzEsMSwwLjk5OTk5OTk0MDM5NTM1NTJdLCJ0cmFuc2xhdGlvbiI6Wy0wLjAxNjM1MjI2NzkzNTg3MjA3OCwtMC4wNzA0MTY5NTcxMzk5Njg4NywwLjA1NzA2ODc4NzUxNTE2MzQyXX0seyJuYW1lIjoicGlua3ktZmluZ2VyLXBoYWxhbngtaW50ZXJtZWRpYXRlIiwicm90YXRpb24iOlstMC41MTgwNzkyMjEyNDg2MjY3LDAuNjI3NDI1OTY4NjQ3MDAzMiwwLjQ5Nzk0Mjg2NDg5NDg2Njk0LDAuMjk5OTcyNjIzNTg2NjU0NjZdLCJzY2FsZSI6WzAuOTk5OTk5ODgwNzkwNzEwNCwwLjk5OTk5OTk0MDM5NTM1NTIsMC45OTk5OTk5NDAzOTUzNTUyXSwidHJhbnNsYXRpb24iOlstMC4wMTkyMDY5MDc2MDAxNjQ0MTMsLTAuMDUxNDE2NjgwMjE2Nzg5MjQ2LDAuMDUwNDgxMzg2NDgyNzE1NjFdfSx7Im5hbWUiOiJwaW5reS1maW5nZXItcGhhbGFueC1wcm94aW1hbCIsInJvdGF0aW9uIjpbLTAuNTIzOTc5OTYxODcyMTAwOCwwLjU4NzU4NzExODE0ODgwMzcsMC41MTYzMzcwMzcwODY0ODY4LDAuMzM3MDIwMDM5NTU4NDEwNjRdLCJ0cmFuc2xhdGlvbiI6Wy0wLjAyMzYzMjk3MzQzMjU0MDg5NCwtMC4wMTc5MDk1ODY0Mjk1OTU5NDcsMC4wNDMxNjgwMDgzMjc0ODQxM119LHsibmFtZSI6InBpbmt5LWZpbmdlci1tZXRhY2FycGFsIiwicm90YXRpb24iOlstMC40NzI3NjcxMTQ2MzkyODIyLDAuNjM4NjcyNTkwMjU1NzM3MywwLjUzMzY1MjQ4NDQxNjk2MTcsMC4yODk0ODg3NjI2MTcxMTEyXSwic2NhbGUiOlswLjk5OTk5OTgyMTE4NjA2NTcsMC45OTk5OTk5NDAzOTUzNTUyLDFdLCJ0cmFuc2xhdGlvbiI6Wy0wLjAyNzkwNDMyNzk1ODgyMjI1LDAuMDIxOTEyNjg4Mzg5NDIwNTEsMC4wMzExMTI1MTgxNjE1MzUyNjNdfSx7Im5hbWUiOiJyaW5nLWZpbmdlci10aXAiLCJyb3RhdGlvbiI6Wy0wLjUxMTQ1MzQ0OTcyNjEwNDcsMC41NzM3ODA5NTM4ODQxMjQ4LDAuNTAzODIwMDYxNjgzNjU0OCwwLjM5NDE1MjQzMjY4MDEzXSwic2NhbGUiOlswLjk5OTk5OTk0MDM5NTM1NTIsMC45OTk5OTk5NDAzOTUzNTUyLDAuOTk5OTk5OTQwMzk1MzU1Ml0sInRyYW5zbGF0aW9uIjpbLTAuMDIyMzgxOTM4OTkzOTMwODE3LC0wLjEwNzU4NTg2MjI3ODkzODMsMC4wNDM2MzY2MDUxNDM1NDcwNl19LHsibmFtZSI6InJpbmctZmluZ2VyLXBoYWxhbngtZGlzdGFsIiwicm90YXRpb24iOlstMC41MTU3NDI1NDAzNTk0OTcxLDAuNTgwMTY3MTc0MzM5Mjk0NCwwLjUwMjM0ODcyMTAyNzM3NDMsMC4zODA4NjkzODg1ODAzMjIyN10sInNjYWxlIjpbMC45OTk5OTk5NDAzOTUzNTUyLDEsMV0sInRyYW5zbGF0aW9uIjpbLTAuMDIzMTU1NTQwMjI3ODkwMDE1LC0wLjA5NTkwMTY4Mjk3MjkwODAyLDAuMDQxMzA2MTE1Njg2ODkzNDZdfSx7Im5hbWUiOiJyaW5nLWZpbmdlci1waGFsYW54LWludGVybWVkaWF0ZSIsInJvdGF0aW9uIjpbLTAuNTQxMzM1ODgwNzU2Mzc4MiwwLjU3NjQ1OTQwNzgwNjM5NjUsMC40OTY3NjEyMDI4MTIxOTQ4LDAuMzU3NjAwNzE4NzM2NjQ4NTZdLCJzY2FsZSI6WzEuMDAwMDAwMTE5MjA5Mjg5NiwxLDFdLCJ0cmFuc2xhdGlvbiI6Wy0wLjAyNjQzOTM1NzU0ODk1MjEwMywtMC4wNzAzMjgxOTA5MjI3MzcxMiwwLjAzNDg3NTAyNzgzNTM2OTExXX0seyJuYW1lIjoicmluZy1maW5nZXItcGhhbGFueC1wcm94aW1hbCIsInJvdGF0aW9uIjpbLTAuNTUzMzUyNzEzNTg0ODk5OSwwLjU1Nzk0NzgxNDQ2NDU2OTEsMC40ODYyMjU1NzUyMDg2NjM5NCwwLjM4MjIwMzkwNjc3NDUyMDldLCJzY2FsZSI6WzAuOTk5OTk5OTQwMzk1MzU1MiwwLjk5OTk5OTk0MDM5NTM1NTIsMV0sInRyYW5zbGF0aW9uIjpbLTAuMDMwNzk0ODU1MjA3MjA0ODIsLTAuMDI4NzA3NTM0MDc0NzgzMzI1LDAuMDI1NTc5MTgwNTY4NDU2NjVdfSx7Im5hbWUiOiJyaW5nLWZpbmdlci1tZXRhY2FycGFsIiwicm90YXRpb24iOlstMC40OTAyNzIxMDQ3NDAxNDI4LDAuNTk5MzUxODgyOTM0NTcwMywwLjUxODkxOTIyOTUwNzQ0NjMsMC4zNjIxMjM0ODkzNzk4ODI4XSwic2NhbGUiOlswLjk5OTk5OTk0MDM5NTM1NTIsMC45OTk5OTk5NDAzOTUzNTUyLDFdLCJ0cmFuc2xhdGlvbiI6Wy0wLjAzMTYxNzY2NzUyNjAwNjcsMC4wMjg5OTU3MTg4MDY5ODIwNCwwLjAxNjM3OTc2MjQ0MDkxOTg3Nl19LHsibmFtZSI6Im1pZGRsZS1maW5nZXItdGlwIiwicm90YXRpb24iOlstMC40ODM3NjgzNzM3Mjc3OTg0NiwwLjU3OTkxMjcyMjExMDc0ODMsMC40NjYwMjc3OTYyNjg0NjMxMywwLjQ2MDk2MzgxNTQ1MDY2ODMzXSwidHJhbnNsYXRpb24iOlstMC4wMjg1NjA3Njg4MTI4OTQ4MiwtMC4xMjE0MjE0NzEyMzgxMzYyOSwwLjAxNTQxNjMwMTc4Njg5OTU2N119LHsibmFtZSI6Im1pZGRsZS1maW5nZXItcGhhbGFueC1kaXN0YWwiLCJyb3RhdGlvbiI6Wy0wLjQ5Mjg0NjE2MTEyNzA5MDQ1LDAuNTg2MDUzNzI5MDU3MzEyLDAuNDU0OTY0NjA3OTU0MDI1MjcsMC40NTQ1ODg2ODE0NTk0MjY5XSwidHJhbnNsYXRpb24iOlstMC4wMjc1MzEzODU0MjE3NTI5MywtMC4xMDkzNjkzOTcxNjMzOTExMSwwLjAxMzc5OTg2NjY2MTQyOTQwNV19LHsibmFtZSI6Im1pZGRsZS1maW5nZXItcGhhbGFueC1pbnRlcm1lZGlhdGUiLCJyb3RhdGlvbiI6Wy0wLjUzOTQyODIzNDEwMDM0MTgsMC41MTAzMjIwMzQzNTg5NzgzLDAuNTA1ODE2MzQwNDQ2NDcyMiwwLjQzOTAxOTg4ODYzOTQ1MDFdLCJzY2FsZSI6WzAuOTk5OTk5OTQwMzk1MzU1MiwwLjk5OTk5OTk0MDM5NTM1NTIsMC45OTk5OTk4ODA3OTA3MTA0XSwidHJhbnNsYXRpb24iOlstMC4wMzAzMDI3MTQ1NTY0NTU2MTIsLTAuMDgyMTI5MjY5ODM4MzMzMTMsMC4wMTA3NTQyMjM5MTI5NTQzM119LHsibmFtZSI6Im1pZGRsZS1maW5nZXItcGhhbGFueC1wcm94aW1hbCIsInJvdGF0aW9uIjpbLTAuNTQyMjMyOTkwMjY0ODkyNiwwLjUwMDA3MDc1MDcxMzM0ODQsMC41MDU5MzI1Njk1MDM3ODQyLDAuNDQ3MTUyMDE4NTQ3MDU4MV0sInRyYW5zbGF0aW9uIjpbLTAuMDM0NzgxMDA1MjMzNTI2MjMsLTAuMDM1NjYwMzcxMTg0MzQ5MDYsMC4wMDYzODgwMzk3OTM4MTkxODldfSx7Im5hbWUiOiJtaWRkbGUtZmluZ2VyLW1ldGFjYXJwYWwiLCJyb3RhdGlvbiI6Wy0wLjQ3NTc2NTQ2NjY5MDA2MzUsMC41MTc5MTM1Nzk5NDA3OTU5LDAuNTM2MjgxMzQ3Mjc0NzgwMywwLjQ2NjcwNjU3Mzk2MzE2NTNdLCJ0cmFuc2xhdGlvbiI6Wy0wLjAzMTYxNzY2NzUyNjAwNjcsMC4wMjY4Nzk4OTkyMDM3NzczMTMsMC4wMDQ4NTQ4MDAxNzk2MDA3MTZdfSx7Im5hbWUiOiJpbmRleC1maW5nZXItdGlwIiwicm90YXRpb24iOlstMC41MDc2NDY2Nzk4NzgyMzQ5LDAuNTQxNjU4MTYzMDcwNjc4NywwLjQ2MjUxMzU2NjAxNzE1MDksMC40ODQ3NDk5NDMwMTc5NTk2XSwidHJhbnNsYXRpb24iOlstMC4wMjUxNjUwMTc2OTQyMzQ4NDgsLTAuMTEzNDMxMjMwMTg3NDE2MDgsLTAuMDExMzExMTQxNzc0MDU4MzQyXX0seyJuYW1lIjoiaW5kZXgtZmluZ2VyLXBoYWxhbngtZGlzdGFsIiwicm90YXRpb24iOlstMC41MTM3ODUwMDQ2MTU3ODM3LDAuNTQwMDUxMjIxODQ3NTM0MiwwLjQ2MTA1MzA3MzQwNjIxOTUsMC40ODE0NTU3NzMxMTUxNTgxXSwic2NhbGUiOlswLjk5OTk5OTk0MDM5NTM1NTIsMSwwLjk5OTk5OTg4MDc5MDcxMDRdLCJ0cmFuc2xhdGlvbiI6Wy0wLjAyNDU1NTExNjg5MTg2MDk2MiwtMC4xMDE5MzM4MDcxMzQ2MjgzLC0wLjAxMjU3NzY4MjczMzUzNTc2N119LHsibmFtZSI6ImluZGV4LWZpbmdlci1waGFsYW54LWludGVybWVkaWF0ZSIsInJvdGF0aW9uIjpbLTAuNTM4MjMxNDMyNDM3ODk2NywwLjQ4OTE5NTg4MzI3NDA3ODM3LDAuNTA1MjM1ODUwODExMDA0NiwwLjQ2NDQ2ODUwODk1ODgxNjUzXSwidHJhbnNsYXRpb24iOlstMC4wMjY3NzM3MDYwNzg1MjkzNTgsLTAuMDc3NzY4MjM2Mzk4Njk2OSwtMC4wMTM5MDgwMDI1MjU1NjgwMDhdfSx7Im5hbWUiOiJpbmRleC1maW5nZXItcGhhbGFueC1wcm94aW1hbCIsInJvdGF0aW9uIjpbLTAuNTQ0NDIzNjM5Nzc0MzIyNSwwLjQ3MjI3ODYyNDc3MzAyNTUsMC40OTU0NjY4ODc5NTA4OTcyLDAuNDg0ODM4NTc1MTI0NzQwNl0sInNjYWxlIjpbMC45OTk5OTk5NDAzOTUzNTUyLDAuOTk5OTk5OTQwMzk1MzU1MiwwLjk5OTk5OTk0MDM5NTM1NTJdLCJ0cmFuc2xhdGlvbiI6Wy0wLjAzMDAwNzcwNTA5MjQzMDExNSwtMC4wMzYwMDk5ODk2Nzg4NTk3MSwtMC4wMTU0MzY3NDI0NTQ3NjcyMjddfSx7Im5hbWUiOiJpbmRleC1maW5nZXItbWV0YWNhcnBhbCIsInJvdGF0aW9uIjpbLTAuNDUzMjY1NDI4NTQzMDkwOCwwLjQ0MzU5NzQ2NTc1MzU1NTMsMC41NjcwMjk1MzU3NzA0MTYzLDAuNTI1NTk0MzUzNjc1ODQyM10sInNjYWxlIjpbMC45OTk5OTk5NDAzOTUzNTUyLDAuOTk5OTk5ODgwNzkwNzEwNCwwLjk5OTk5OTk0MDM5NTM1NTJdLCJ0cmFuc2xhdGlvbiI6Wy0wLjAzMTgzNjA5OTkyMjY1NzAxLDAuMDE5NTgyNzM5MDk5ODYwMTksLTAuMDAxMzc3ODg0Mjk4NTYzMDAzNV19LHsibmFtZSI6InRodW1iLXRpcCIsInJvdGF0aW9uIjpbLTAuMzQ0OTc4OTI4NTY1OTc5LC0wLjExMjk0NTA0MjU1MDU2MzgxLDAuMjA4MDk4NDg2MDY1ODY0NTYsMC45MDgyNTU0NTc4NzgxMTI4XSwic2NhbGUiOlswLjk5OTk5OTk0MDM5NTM1NTIsMC45OTk5OTk5NDAzOTUzNTUyLDFdLCJ0cmFuc2xhdGlvbiI6WzAuMDExNTg3OTUwNDAxMDA4MTI5LC0wLjAzNTY5MTgxMjYzNDQ2ODA4LC0wLjA2OTc4NDY1NjE2NzAzMDMzXX0seyJuYW1lIjoidGh1bWItcGhhbGFueC1kaXN0YWwiLCJyb3RhdGlvbiI6Wy0wLjM0MTk0Mjc1NzM2ODA4Nzc3LC0wLjEwODE4MTg3MTQ3Mzc4OTIyLDAuMjExNTE5OTI2Nzg2NDIyNzMsMC45MDkxOTI2MjE3MDc5MTYzXSwidHJhbnNsYXRpb24iOlswLjAwNjM4NzY1NzQ4NTkwMjMwOSwtMC4wMjcxMzcwMjYxOTA3NTc3NSwtMC4wNTg3OTg2NDA5NjY0MTU0MDVdfSx7Im5hbWUiOiJ0aHVtYi1waGFsYW54LXByb3hpbWFsIiwicm90YXRpb24iOlstMC40MTg4OTk5NTMzNjUzMjU5LC0wLjAzMDE3MDE3MjQ1MjkyNjYzNiwwLjI1NTEzNjQzMDI2MzUxOTMsMC44NzA5Mjk1MzkyMDM2NDM4XSwidHJhbnNsYXRpb24iOlstMC4wMDMwMTY1MjQ5NDgxNzk3MjIsLTAuMDAzMjMyNDEyMDQwMjMzNjEyLC0wLjAzNjg0MTc3MjQ5NjcwMDI5XX0seyJuYW1lIjoidGh1bWItbWV0YWNhcnBhbCIsInJvdGF0aW9uIjpbLTAuNDcwMzI0Njk1MTEwMzIxMDQsLTAuMTI4MjI1ODE4Mjc2NDA1MzMsMC4yNDEyOTk4MjI5MjY1MjEzLDAuODM5MTIyODkxNDI2MDg2NF0sInNjYWxlIjpbMC45OTk5OTk5NDAzOTUzNTUyLDAuOTk5OTk5ODgwNzkwNzEwNCwwLjk5OTk5OTk0MDM5NTM1NTJdLCJ0cmFuc2xhdGlvbiI6Wy0wLjAxODE2NjQ0NTE5NTY3NDg5NiwwLjAyMDAyNzgyMTg4MzU1OTIyNywtMC4wMTk5MTQ1NTYyOTQ2Nzk2NF19LHsibmFtZSI6IndyaXN0Iiwicm90YXRpb24iOlstMC41LDAuNDk5OTk5ODgwNzkwNzEwNDUsMC41MDAwMDAxMTkyMDkyODk2LDAuNV0sInRyYW5zbGF0aW9uIjpbLTAuMDM3MzI0MTYwMzM3NDQ4MTIsMC4wNTU5ODYyNDQyMzE0NjI0OCwwLjAwODExMzk0ODYyODMwNjM4OV19LHsibWVzaCI6MCwibmFtZSI6ImxfaGFuZE1lc2hOb2RlIiwic2tpbiI6MH0seyJuYW1lIjoieHJfc3RhbmRhcmRfdHJpZ2dlcl9wcmVzc2VkX21heCIsInJvdGF0aW9uIjpbLTAuNzA3MTA2ODg4Mjk0MjIsMCwwLjcwNzEwNjY0OTg3NTY0MDksMy4wOTA4NjI2NzY5MTMyNzVlLTA4XSwidHJhbnNsYXRpb24iOlstMC4wMzczMjQxNjAzMzc0NDgxMiwwLjA1NTk4NjI0NDIzMTQ2MjQ4LDAuMDA4MTEzOTQ4NjI4MzA2Mzg5XX0seyJuYW1lIjoieHJfc3RhbmRhcmRfdHJpZ2dlcl9wcmVzc2VkX21pbiIsInJvdGF0aW9uIjpbLTAuNzA3MTA2ODg4Mjk0MjIsMCwwLjcwNzEwNjY0OTg3NTY0MDksMy4wOTA4NjI2NzY5MTMyNzVlLTA4XSwidHJhbnNsYXRpb24iOlstMC4wMzczMjQxNjAzMzc0NDgxMiwwLjA1NTk4NjI0NDIzMTQ2MjQ4LDAuMDA4MTEzOTQ4NjI4MzA2Mzg5XX0seyJuYW1lIjoieHJfc3RhbmRhcmRfdHJpZ2dlcl9wcmVzc2VkX3ZhbHVlIiwicm90YXRpb24iOlstMC43MDcxMDY4ODgyOTQyMiwwLDAuNzA3MTA2NjQ5ODc1NjQwOSwzLjA5MDg2MjY3NjkxMzI3NWUtMDhdLCJ0cmFuc2xhdGlvbiI6Wy0wLjAzNzMyNDE2MDMzNzQ0ODEyLDAuMDU1OTg2MjQ0MjMxNDYyNDgsMC4wMDgxMTM5NDg2MjgzMDYzODldfSx7ImNoaWxkcmVuIjpbMjUsMjYsMjcsMjgsMCwxLDIsMyw0LDUsNiw3LDgsOSwxMCwxMSwxMiwxMywxNCwxNSwxNiwxNywxOCwxOSwyMCwyMSwyMiwyMywyNF0sIm5hbWUiOiJBcm1hdHVyZSJ9XSwibWF0ZXJpYWxzIjpbeyJuYW1lIjoiRGVmYXVsdF9NYXRlcmlhbCIsInBick1ldGFsbGljUm91Z2huZXNzIjp7ImJhc2VDb2xvckZhY3RvciI6WzAuNSwwLjUsMC41LDFdLCJtZXRhbGxpY0ZhY3RvciI6MCwicm91Z2huZXNzRmFjdG9yIjowLjU1Mjc4NjQwOTg1NDg4ODl9fV0sIm1lc2hlcyI6W3sibmFtZSI6Ik1lc2giLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjowLCJOT1JNQUwiOjEsIlRFWENPT1JEXzAiOjIsIkpPSU5UU18wIjozLCJXRUlHSFRTXzAiOjR9LCJpbmRpY2VzIjo1LCJtYXRlcmlhbCI6MH1dfV0sInNraW5zIjpbeyJpbnZlcnNlQmluZE1hdHJpY2VzIjo2LCJqb2ludHMiOlswLDEsMiwzLDQsNSw2LDcsOCw5LDEwLDExLDEyLDEzLDE0LDE1LDE2LDE3LDE4LDE5LDIwLDIxLDIyLDIzLDI0XSwibmFtZSI6IkFybWF0dXJlIn1dLCJhY2Nlc3NvcnMiOlt7ImJ1ZmZlclZpZXciOjAsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoxMzYwLCJtYXgiOlswLjAyMDQ0MjQwNzU3ODIyOTkwNCwwLjA3ODM0MzgwODY1MDk3MDQ2LDAuMDY2Mzk1MzU3MjUxMTY3M10sIm1pbiI6Wy0wLjA1NjU3OTQ5Mjk4NjIwMjI0LC0wLjEzMzY5NzA2MjczMDc4OTE4LC0wLjA3OTUxMDQzNTQ2MTk5Nzk5XSwidHlwZSI6IlZFQzMifSx7ImJ1ZmZlclZpZXciOjEsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoxMzYwLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjEzNjAsInR5cGUiOiJWRUMyIn0seyJidWZmZXJWaWV3IjozLCJjb21wb25lbnRUeXBlIjo1MTIxLCJjb3VudCI6MTM2MCwidHlwZSI6IlZFQzQifSx7ImJ1ZmZlclZpZXciOjQsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoxMzYwLCJ0eXBlIjoiVkVDNCJ9LHsiYnVmZmVyVmlldyI6NSwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjY5NDIsInR5cGUiOiJTQ0FMQVIifSx7ImJ1ZmZlclZpZXciOjYsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoyNSwidHlwZSI6Ik1BVDQifV0sImJ1ZmZlclZpZXdzIjpbeyJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjE2MzIwLCJieXRlT2Zmc2V0IjowLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MTYzMjAsImJ5dGVPZmZzZXQiOjE2MzIwLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MTA4ODAsImJ5dGVPZmZzZXQiOjMyNjQwLCJ0YXJnZXQiOjM0OTYyfSx7ImJ1ZmZlciI6MCwiYnl0ZUxlbmd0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FRYAABUWAAAVFgAAFhUAABYVAAAXFhMAFxMWABcTFgAXExYAFxMWDhcTDgAXEw4WFw4TGBgXAAAYFwAAGBcOABgXDgAYFw4JGBcAABgXAAAYFwAAGBcAABcTGBYXExgWFxgTFhcYAAAHAAAABwAAAAcAAAAHAAAABwAAAAcAAAAHCAAABwYAAAcIAAAHBgAABwYIAAcGCAAHCAAABwgGAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAcGAAAHBgAABgcAAAYHAAAHBgAABwYAAAcGCAAHCAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABwgAAAcIAAAHCAAABwgAAAcIAAAHCAAABwgAAAcIAAAGAAAABgAAAAYHAAAGBwAABgAAAAYAAAAGAAAABgAAAAYHAAAGBwAABgAAAAYHAAAGBwAABgcAAAYAAAAGAAAABwgAAAgHDQAHCAAACAcAAAcIAAAIBwAABwgAAAgHAAAHCAAACAcAAAcIAAAIBwAABwgAAAgHAAAHCAAACAcNAAcIAAAIBw0ABwYAAAYHAAAHBgAABwYAAAYHAAAHBgAABgcAAAcGAAAHBgAABwYAAAcGAAAHBgAABwYAAAYHAAAHBgAABgcAAAYHAAAHBgAABwYAAAcGAAAHBgAABwYAAAIBAwACAwEAAgEDAAIDAQACAQMAAgMBAAIBAwACAQAAAgEDAAIBAAACAQAAAgEDAAIBAAACAQAAAgEDAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAECAAABAgAAAQIAAAECAAACAQMAAgMBAAIDAQABAgAAAQIAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAACAQMAAgMBAAIDAQACAwEAAQIAAAECAAABAgAAAQAAAAEAAAABAgAAAQIAAAECAAABAAAAAQIAAAEAAAACAwEAAgMBAAIDAQACAwEAAgMBAAIDAQACAwAAAgMBAAIDAQACAwAAAgMAAAIDAAACAwEAAgMBAAIDAAACAwAAAgMAAAIDAAACAwAAAgEDAAIBAAABAgAAAQIAAAIBAwACAQAAAQIAAAIBAAABAgAAAQIAAAECAAACAQAAAQIAAAECAAACAQAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEBEAABARAAAQEQAAEBEAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABARAAAQEQAAEAAAABAAAAAQEQAAEBEAABAAAAAQAAAAEAAAABARAAAQEQAAEAAAABAAAAAQEQAAEAAAABESAAAREhAAERIAABESEAAREhAAERIQABESEAAREhAAERIAABESEAASDRMAEg0TERITDQASDRETEg0TABINExESDRMOEg0AABINEwASDRMREhMRABITEQASExEAEgAAABITAAASExEAEhEYDRITDQASEQAAEhEAABESAAASEQAAERIAABESAAASEQAAEhEAABESAAASEQAAEhEAABIRAAAREgAAERASABEQEgAQEQAAEBEAABARAAAQEQAAERASABARAAAREBIAEBEAABEQEgAQEQAAEBEAABARAAAQEQAAEBEAABARAAAQEQAAERAAABEQAAAREBIAEhENABIRAAASEQ0AEhEAABIRDQASEQAAEhEAABIRAAASEQAADA0LAAwNCwAMCw0ADA0LAAwNCwAMDQsACwAAAAsAAAALAAAACwAAAAsAAAALAAAADAsNAAwLDQAMDQsADA0LAAsAAAALAAAACwAAAAsAAAALAAAACwAAAAsMAAALDAAACwwAAAsMAAAMCwAADAsAAAwLAAAMCwAACwAAAAsAAAALDAAACwAAAAsAAAALDAAACwAAAAsAAAALAAAACwAAAAsMAAALDAAACwAAAAsMAAAMDQsADA0AAA0MAAANDAAADQwIAA0MCAANDAgADQwAAAsMAAALDAAACwwAAAwLAAAMCw0ADAsAAAwLDQALDAAACwwAAAsMAAAODQAADg0IAA4NCAAODQgADgkNCA4JDQgODQAADg0AAA4YAAAOGAAADhMYAA4TGAAJCAAACQ4IDQkIAAAJDggNCQQIAwkECAMJCA0ACQ4IDQQJCAMECQgDBAkDCAQJCAMIDQkOCA0OCQgNCQAIDQkOEg0TDhINEw4SDQ4TEg0TDgMIBAkIAwkEAwgJBAgDCQQIAwQJCA0JAwgNCQMSEw0OEhMNDhITAAASEwAAEhMAABITDQASEwAAEhMNABITDQ4SDRMOEg0OEw0SDhMSDQ4TDRIOEw4NExITEg4NCA0JAAgNCQAICQ0ACAAAAAgNBwkICQ4NDggNCQgDCQAIGAcACAMJAAgEBwADCQQIAwgJBAMICQQDCAQJAwkECAkDCAQXGAAAFxgWABcYAAAXGAAAFxgAABcYAAAXExgAFxgAABcYDhMXGA4TFxgOABcYAAAXGAAAFxgAABgXDgAXGAAAFxgAABcYAAAXGAAAFhUAABgXAAAYFwAAGBcAABgXAAANDggSDQ4SEw0OCBIODRMSDhcTCA4TFwgOExcNDhMXDQ4JFxMOFwkTDgkEFw4JFwQXDhMADhcJExcOCRMEAwgABAMIAAQDCAAEAwgABAkDCAQDCQgJBAgDCQQIDgQJAwgECQMICQ4IBAkOCAQOCQgNDgkIDQ4NExIODQgJDg0TCQkOBAgJDgQIDgkIFw4JCAMJBA4DCQQOAwQJAwgECQMIBAMAAAQDCAAECQMIBAkDCAQAAAAEAwAADgkXEw4JDQgODQkIFQAAABUAAAAVAAAAFQAAABUAAAAVAAAAFRYAABYXFQAWFQAAFhcVABYVAAAVFgAAFRYAABYVAAAWFQAAFRYAABUWAAAVFgAAFRYAABcYDgkXGA4TFxgOCRcTFg4XExYAFxMWABcTFgAWFQAAFhUAABITDQ4SDRMODQgOCQ0OEggNCA4JDQ4SCAgDCQQICQ0DAwgECQMECAADBAgAAwQCAAMEAAATEhcAExIXABMSDg0TEg0AFxMWGBcTGBYTFxYSExcWEhMXEhYTFxYSExcWEhMXFgATFxYAFxMWABMXFgATFxYAExcAABMXFhITFxIAExIXABMXEgATFxYAExcWGBMXFhgTFxIAExIXDRMXAAATFwAAFRYAABUAAAAWFRcAFRYAABUWAAAWFQAAFRYAABcOEwAXEw4WFw4YExcYEw4VAAAAFQAAABUAAAAXDhMAExcYABgXAAAYFwAAFxgAABgXAAAYFwAAExcYDhgTFw4YFwAAEw4YFxMYDhcYDgAAAwQJCAMECQgEGAAABAAAAAQAAAAEAAAABAAAAAQAAAAECAMABAgAAAQDAAAEAwgAAwQIAAMECQADBAgAAwQCAAQDCAAEAwgABAAAAAQAAAAEAwAABAMAAAQDAAAEAwAABAMAAAQYAAAEGAAABBgAABcOCRgXDgkYBAAAAAQYAAAEAAAABBgAAAQAAAAEGAAABBgAABgEAAAEGAAABBgJFwkEDhgECRgXBBgJFxgEFwkYDgkXBBgAAAQYAAAEGAAAGAkAABgJBBcYCQAAGAkXABgJAAAYCQAAGAQJABgECQAYBAAAGAQAAAQYAAAEGAAAGAQAABgEAAAYFwAAGBcAABgXAAAYBAkXGAQJFwQYAAAEGAAABBgJABgECQAEGAAABBgJFwQYAAAJBAgDCQQIAwkOCA0JDggNDhMNEg4TDQAJDggNCQ4IDQkECAMECQgDCQ4YCAkOGAgJDhgACQ4YAAQJGAgECQgABAkYAAQJGAAICQ0DCAkDAAkIDQAJCAMEDg0SCA4TDRIOGAAADhgNAA4YAAAOGAAACQ4YAAkYBAAJGA4ACRgAAA4JGAAOCRgNCQ4YAAkEGAAJGAgACQQYAAkEGAgECRgABAkYAAQJGAAEGAkABAkAAA4NCBINDggSDg0ICQ0IDgkODQgSDgkNCBMOEg0TDhcSEw4XABMOFwATFw4YEw4YFxMOGAATDg0ACQgDAAkIBAMDBAIAAwQIAgMEAgADBAAAAwQAAAMEAAADBAkYAwQIAAMIBAkDCAkEAwQICQgNCQAIDQcJCA0JAAgNBwkIAwkACAcDBAgHDQMIDQkACA0HCQgDCQQDAggAAwIAAAMCBAADAgQAAwIIAAMCCAADAggAAwIIAAMIAgkSEQ0AEhENABIRDQASEQ0AEhEAABIRAAASEQAAEhEAAA0MCBINEggODQgJAA0IGAANDAgADQgYAA0MCAANCA4MDQ4MAA0MAAANDA4SDQwAAA0SEwwNDBIADQwSAA0SDgAIBAcAFhcEABYXGAAWFxgAFhcYABYXGAAWFxgAFhcYABYXGAAWFxgAFhcTABYXAAAWFxgAFhcTABYXAAANCBgADQgJEg0IGAANEg4IDRIOAA0SEwwNDhIIDRIOCA0SDgwNEg4ADQgYAA0IGAANCAkMDQ4IEgwNAAAMDQAADA0AAA0MAAANDAAADQwAAAwLDQAMCw0ADAsAAAwLAAAMCw0ADAsAAAwNAAAMDQAADA0AAAwNAAANDAAADQwAAAwNAAAMDQsADQwAAAwNAAANDAAADAsAAAwLAAAMCwAADAsNAA0MAAANDAAADQwAAA0MAAANDAAADQwAAA0MAAASEQ0AERASABEQEgAREBIAERASABEQEgAREBIAERIQABEQEgAREhAAERIQABESEAAIBwMACAcNAAgHAwAIBwAACAcDAAgHAAAIBw0ACAcNAAgHDQAMCw0ADAsNAAwLDQAHCAAAAwIAAAMCAAADAgAAAwIAAAMCAAADAgAAAwIIAAMCCAADAggABAkIAAQYCQAYCQQABAkDCBgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGA4AABgAAAAYAAAAGAAAABgAAAAYAAAAGAQAABgJAAAYBAAAGAQAABgAAAAYCQAAGAAAABcWEwAXFhMAFxYAABYXGAAWFxMAFhcTABYXEwAWFxMAFxYEABYXGAAXFhgAFhcYABcWGAAWFxgAFxYYABYXGAAXFhgAFhcYABcWGAAWFxgAFxYYABcWExgXFhgEFxgWABcYFgAXGBYAFxgWABcYFgAXExYYFxYTABYXEwAWFxMAFhcTABYXEwAXFhMAFxMWGBcWEwAWFxMABAMIAAQDCAAEAwgABAMIAAQDCAAEAwkIBAMICQQJAwgEAwgJCQgEAwkIAwQJCA4DCAkNAw4JCA0ICQ4NDg0ICQ0OCAkODQgJDQ4ICQQDCAAECRgXBAkAAAQJFwAJBA4XDgkTFw4TCRcOEw0XDhMNCQ4TDRIOCQ0IExIXABMSFwATEhcABwgGAAcGCAAGBwAABwYIAAYHAAAGAAAABwgAAAcIAAAGAAAABgcAAAcIAAAIBw0ABgcAAAIBAwABAgAAAQAAAAIBAwACAQMAAgEDAAIDAQABAAAAAQIAAAIDAQACAwAAAQIAAAECAAAQEQAAEBEAABARAAAQAAAAERASABEQEgAREhAAEAAAABITEQAREhAAEhEAABEQAAAQEQAAEBEAABARAAAMCw0ADA0LAAsMAAALDAAADAsNAAsAAAALDAAADA0LAAwNCwANDBIADQwAAAwLAAAMCwAACwwAAAsMAAAJBAgDDgkNCA4TDQAECQgDCA0JDggNDgkIDQkAFxYTAAQAAAAEAwAAFxYYABcYFgADBAgAEhMOABITDhcTFxIWExcSABMXFhITFxYAExcWABMXFhIXFhMYFxgWExgEAAAYBAAAGAAAABgAAAAYBAAABBgAAAQYAAAECQgDCQ4IDQMICQQDCAQJAwIEAAMCCAASEQAADRIOEw0MAAASEQAAERIQABEQEgAYAAAAGAAAABgAAAAYAAAAFxgAAAQDAAAEAwgAExcWABMXFgADBAgJAwQIAAgJDQMICQMEAwgECQgNDgkNDhITDQ4IEg0OCAkNDhITCA0JDg0IDgkIDQ4JExIXABMSDQAEAwgABAMAAAkOCA0JDggNCQQDCAQJAwgOEw0SEw4SDQ4JDQgODQgSCQgNAwkIAwQEAwkIExIODRITDQ4SEw0OEhMNDhITDg0SEw4NEg0TDhMXEhYTFxYOExcOFhMXDhYTEg0OEhMNDhMSDg0TEg4NExIODRMSDg0SEw0OEhMNDhMXDhITFw4SExIXFhMSFwATFxIOEw4XEhMOEhcTEg4XExIXDhMSFxYTFxIWFxMWDhYVAAAWFQAAFhcTABYXEwAXGA4AFxYYABgAAAAYAAAAGAQAAAQYCRcEGAAAGAAAABgAAAAXFhgAFxYTAAgHDQADAggAExIOABMSDg0OExgACQQYABMSDg0TDhINEw4SDRMODRINEg4TDRIOEw0SDhMNEw4SEw4NEhMOEg0TDhINEw4XEhMOFxITFw4WFxMOFhcTFg4XFhMAExcWABMSFwAYAAAACQ4YABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAABgAAAAYAAAAGAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAAAAgD8AAAAAAAAAAAAAAAAAAIA/AAAAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAAAAG9PfT9SJCw8AAAAAAAAAABesn0/k2gTPAAAAAAAAAAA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GwAaABQAGwAcAB0AHgAdAB8AHgAgACEAIgAhACMAIgAkACUAJgAlACcAJgAaABIAFAASABAAFAAoACkAKgApACsAKgAbACwAGQAsAC0AGQAuAC8AMAAwADEALgAyADMANAA0ADUAMgA2ADcAMwAzADIANgA4ADcAOQA3ADYAOQA6ADgAOwA4ADkAOwA8AD0APgA9AD8APgBAAEEAQgBBAEMAQgApACgABQAoAAgABQAHAB0AAgAdABwAAgAJAAsALQALABkALQANABEADgARABIADgAZAAsAGgALAAwAGgASABoADgAaAAwADgBEAEUAGwBFACwAGwAbABQARAAUABUARAA4ADoARgA6AEcARgBIAEkASgBJAEMASgBLAEwATQBNAE4ASwBPAFAAUQBQAFIAUQAPABYAEwATABAADwBQAE8AHwBPAB4AHwArAEsATgBOACoAKwBTAFQAVQBUAFYAVQBXAFgAWQBYAFoAWQBYAFcAVgBXAFUAVgBbAFwAXQBdAF4AXwBgAGEAYgBhAGMAYgBkAGUAZgBlAGcAZgBoAGkAagBpAGsAagBsAG0AaABtAGkAaABuAG8AcABvAHEAcAByAHMAdABzAHUAdABwAHEAdABxAHIAdAB2AHcAeAB3AHkAeAB2AHoAdwB6AHsAdwB8AHMAfQBzAHIAfQB+AH8AgAB/AIEAgABvAG4AggBuAIMAggCEAIUAhgCFAIcAhgCEAIYAiACGAIkAiABpAIoAawCKAIsAawB1AIwAdACMAI0AdAB0AI0AcACNAI4AcABwAI4AbgCOAI8AbgCDAG4AkABuAI8AkABpAG0AigBtAJEAigCSAJMAlACTAJUAlACUAJYAkgCWAJcAkgCYAJkAmgCZAJsAmgCZAJwAmwCcAJ0AmwCeAJ8AoACfAKEAoACeAKAAmgCgAJgAmgCiAKMApACjAKUApACmAKQApwCkAKUApwCoAKkAqgCpAKsAqgCsAKoArQCqAKsArQCuAKwArwCsAK0ArwCwAK4AsQCuAK8AsQCyALMAogCzAKMAogCHAIUAoQCFAKAAoQCcAJkAiQCZAIgAiQCgAIUAmACFAIQAmACZAJgAiACYAIQAiAB2AHgAkgB4AJMAkgCSAJcAdgCXAHoAdgCBAH8AtAB/ALUAtABxALYAcgC2AH0AcgC3ALgAuQC4ALoAuQBvAIIAuwCCALwAuwBqAL0AaAC9AL4AaABsAGgAvwBoAL4AvwBxAG8AtgBvALsAtgC0ALUAtwC1ALgAtwDAAMEAwgDBAMMAwgDDAMQAwgDEAMUAwgC+AL0AwgC9AMAAwgDFAL8AwgC/AL4AwgC0ALYAgQC2ALsAgQC2ALQAfQC0ALcAfQB9ALcAfAC3ALkAfAC8AIAAuwCAAIEAuwDGAMcAxQDHAL8AxQDIAMAAyQDAAL0AyQDKAMsAzADLAM0AzADOAM8AygDPAMsAygDQANEA0gDRANMA0gDKAMwA1ADMANUA1ADKANQAzgDUANYAzgDRANAA1wDQANgA1wDZANoA2wDaANwA2wDdAN4A2QDeANoA2QDfAOAA4QDgAOIA4QDjANgA5ADYAOUA5ADmAOcA6ADnAOkA6ADqAOsA7ADrAO0A7ADqAOwA7gDsAO8A7gDoAPAA5gDwAOEA5gDhAPAA3wDwAPEA3wDyAPMA0gDzAPQA0gDSAPQA0AD0APUA0ADYANAA5QDQAPUA5QD2AOIA9wDiAPgA9wD5APoA+wD6APwA+wD7AP0A+QD9AP4A+QDnAP8A6QD/AAAB6QDNAMsAAQHLAAIBAQEDAQQBAQEEAc0AAQHzAAUB9AAFAQYB9AD0AAYB9QAGAQcB9QD1AAcB5QAHAQgB5QDlAAgB5AAIAQkB5ADLAM8AAgHPAAoBAgHtAOsAAAHrAOkAAAHvAPEA7gDxAPAA7gDpAOsA6ADrAOoA6ADwAOgA7gDoAOoA7gDZANsA+QDbAPoA+QD+AN0A+QDdANkA+QACAQsBAQELAQwBAQEBAQwBAwEMAQ0BAwEFAQ4BBgEOAQ8BBgEPARABBgEQAQcBBgEQAREBBwERAQgBBwERARIBCAESAQkBCAEKARMBAgETAQsBAgHjABQB2AAUAdcA2ADXABUB0QAVAfcA0QAWAfsAFwH7APwAFwEYAfIA0wDyANIA0wDUANUAGQHVABoBGQEbAdYAGQHWANQAGQEWARkBHAEZARoBHAEXARsBFgEbARkBFgEdAR4BHwEeARUBHwHgACAB4gAgAfgA4gD3ABUB9gAVAR4B9gDTANEA+ADRAPcA+AAYAdMAIAHTAPgAIAEVAdcAHwHXABQBHwEhASIBFwEiARsBFwHhAOIA5gDiAPYA5gD7ABYB/QAWARwB/QD/AOcAHQHnAB4BHQHmAPYA5wD2AB4B5wAjASQBJQEkASYBJQEjAScBJAEnASgBJAEpASoBKwEqASwBKwEtAS4BLwEuATABLwEtAS8BMQEvATIBMQEqASkBMwEpATQBMwE1ATMBNgEzATcBNgE4ATkBOgE5ATsBOgE6ATwBOAE8AT0BOAE+ASoBNQEqATMBNQE+AT8BKgE/ASwBKgE3AUABNgFAAUEBNgFCAUMBRAFDAUUBRAFGAUcBSAFHAUkBSAFEAUUBSgFFAUsBSgEwAS4BQQEuATYBQQEyAT8BMQE/AT4BMQE2AS4BNQEuAS0BNQE+ATUBMQE1AS0BMQEjASUBOAElATkBOAE9AScBOAEnASMBOAFMAU0BTgFNAU8BTgFQAVEBTAFRAU0BTAFSAVMBVAFTAVUBVAFWAVcBWAFXAVkBWAFaAVsBVgFbAVcBVgFPAVwBTgFcAV0BTgFCAUQBXgFEAV8BXgFgAUIBYQFCAV4BYQFiAWMBZAFjAWUBZAFiAWQBZgFkAWcBZgFmAWcBSAFnAWgBSAFIAWgBRgFoAWkBRgFKAWoBRAFqAV8BRAFrAWwBbQFsAW4BbQE0ASkBbQEpAW8BbQFwAXEBcgFxAXMBcgF0AXUBcAF1AXEBcAFyAXYBcAF2AXcBcAFwAXcBdAF3AXgBdAF5AXoBewF6AW4BewFvASkBfAEpASsBfAF6ATQBbgE0AW0BbgFvAX0BbQF9AWsBbQF8AX4BbwF+AX0BbwFsAX8BbgF/AXsBbgGAAV4BgQFeAV8BgQFhAV4BggFeAYABggGDAWQBhAFkAWUBhAGFAWcBgwFnAWQBgwGGAWgBhQFoAWcBhQGHAWkBhgFpAWgBhgGBAV8BiAFfAWoBiAF2ATwBdwE8AToBdwE7AXgBOgF4AXcBOgF6AXkBNwF5AUABNwF6ATcBNAE3ATMBNAGJAYoBiwGKAYwBiwGNAY4BiQGOAYoBiQGPAZABkQGQAZIBkQGPAZMBkAGTAZQBkAGVAZYBlwGWAZgBlwGZAZoBmwGaAZwBmwGZAZsBnQGbAZ4BnQGfAaABoQGgAaIBoQGjAaQBpQGkAaYBpQGnAaEBqAGhAakBqAGqAasBrAGrAa0BrAGtAa4BrAGuAa8BrAGwAZ8BpwGfAaEBpwGwAbEBnwGxAbIBnwGoAakBswGpAbQBswG1AbYBtwG2AbgBtwGaAagBnAGoAbMBnAGeAbEBnQGxAbABnQGoAZoBpwGaAZkBpwGwAacBnQGnAZkBnQGsAY8BqgGPAZEBqgGsAa8BjwGvAZMBjwG5AboBuwG6AbwBuwG9AaABsgGgAZ8BsgG+Aa0BvwGtAasBvwHAAcEBwgHBAcMBwgGuAa0BxAGtAb4BxAGpAcUBtAHFAcYBtAGhAaIBqQGiAcUBqQHHAcgByQHIAcoByQHJAcoBywHKAcwBywHJAc0BxwHNAc4BxwHPAdAB0QHQAdIB0QHTAdQB1QHUAdYB1QHVAdcB0wHXAdgB0wHZAdoB0wHaAdQB0wHbAdwB3QHcAd4B3QHfAeAB4QHgAeIB4QFQAUwB4wFMAeQB4wHlAeMB5gHjAeQB5gHnAegB6QHoAeoB6QHqAesB7AHrAe0B7AHuAeQBTgHkAUwBTgFdAe8BTgHvAe4BTgFdAfAB8QHwAfIB8QHzAfQBVgH0AVoBVgFYAfUBVgH1AfMBVgFSAfYBWAH2AfUBWAFUAfcBUgH3AfYBUgH4AfkB+gH5AfsB+gH7AfwB+gH8Af0B+gHfAeEB/gHhAf8B/gEAAv4BAQL+AQICAQIDAgQC3wEEAuAB3wEFAgYCBwIGAggCBwIJAgoCCwIKAgwCCwINAg4CCQIOAgoCCQIPAhACZwAQAmYAZwARAhICYAASAmEAYAATAhQCDwIUAhACDwJlABUCZwAVAhYCZwBnABYCDwIWAhECDwIPAhECEwIRAmAAEwJYABcCWgAXAhgCWgAZAhoCGwIaAhwCGwIbAl0AGQJdAB0CGQIeAh8CHAIfAhsCHAIUAhMCIAITAiECIAJiACECYAAhAhMCYABdABsCWwAbAh8CWwA3ADgAIgI4AEYAIgIXADQAMwAzABgAFwA+AD8AUgA/AFEAUgAzADcAGAA3ACICGABMADAALwAvAE0ATAAVABMAIgITABgAIgJFAEQARwBEAEYARwAiAkYAFQBGAEQAFQAjAiQCJQIkAiYCJQIkAmMAJgJjAGEAJgInAigCKQIoAioCKQIrAiwCLQIsAi4CLQIvAjACMQIwAjICMQIrAjMCNAIzAjUCNAI2AjcCOAI3AjkCOAI3AjYCOgI2AjsCOgI8Aj0CPgI9Aj8CPgI9AjwCQAI8AkECQAJAAkECQgJBAkMCQgIqAkQCRQJEAkYCRQJHAkgCSQJIAkoCSQJLAkwCRwJMAkgCRwJMAksCTQJLAk4CTQJPAlACUQJQAlICUQJTAlQCTwJUAlACTwIsAisCVQIrAjQCVQJWAlcCRgJXAkUCRgJYAgQAWQIEAAEAWQJaAlkCAABZAgEAAABbAlwCXQJcAl4CXQJfAmACYQJgAmICYQIAAFsCWgJbAl0CWgJjAmQCJABkAiUAJABlAmYCZwJmAmgCZwJcAmkCXgJpAmoCXgIdAmsCbAJrAm0CbAJuAm8CcAJvAnECcAJyAnMCYAJzAmICYAJ0AnUC7gF1AuQB7gF2AncCeAJ3AnkCeAJ6AuoBewLqAewBewJ8AukBegLpAeoBegJ9An4CfwJ+AoACfwKBAoIC8gGCAvEB8gH1AYMC8wGDAoQC8wGFAoYCZACGAmUAZACHAogCiQKIAooCiQKLAowChwKMAogChwKNAo4CiwKOAowCiwKPApACkQKQApICkQKTApQCkQKUApUCkQKRApUCjwKVApYCjwKXApgClgKYAo8ClgKZApUCmgKVApQCmgKbApYCmQKWApUCmQKcApcCmwKXApYCmwIjAJ0CIgCdAp4CIgBBAJ8CQwCfAkoAQwCgAqECIQChAiMAIQBCAEMAogJDAEkAogJqAmkCcgJpAnMCcgKjAqECSAChAkkASAChAqMCIwCjAp0CIwBZAKQCpQKkAlkAWgCkAloApgJaABgCpgIXAlgApwJYAFYApwKhAqACSQCgAqICSQCoAiIAqQIiAJ4CqQIgACIAqgIiAKgCqgKrAqUCMwKlAqQCMwIzAqQCNQKkAqYCNQIVAmUArAJlAIYCrAISAq0CYQCtAiYCYQCtAq4CJgKuAiUCJgISAhECrwIRAhYCrwKtAhICsAISAq8CsAKwArECrQKxAq4CrQIVArICFgKyAq8CFgKwAq8CswKvArICswKzArQCsAK0ArECsAK1ArYCsgK2ArMCsgK2ArcCswK3ArQCswK4Ag0CuQINAgkCuQK6ArsCvAK7Ar0CvAK+Ar8CwAK/AsECwALCAr4CwwK+AsACwwLEAsUCxgLFAscCxgLIAsICyQLCAsMCyQK8Ar0CygK9AssCygLMAs0CvgLNAr8CvgK+AsICzALCAs4CzALPAtACOQLQAjgCOQK8AtECugLRAtICugLKAtMCvALTAtECvAIwAtQCMgLUAtUCMgLWAtcC2ALXAtkC2ALYAtkC2gLZAtsC2gLRAtwC0gLcAt0C0gLTAt4C0QLeAtwC0QLfAuAC1QLgAjIC1QLgAt8C4QLfAuIC4QLjAl8A5AJfAOMCawLXAuUC2QLlAuYC2QLnAtsC5gLbAtkC5gLoAukC6gLpAusC6gLsAu0C7gLtAu8C7gLwAu8C8QLvAu0C8QLyAvMC9ALzAvUC9AJeAPYC9wL2AvgC9wL5AvoC5AL6AuMC5ALpAvkC6wL5AuQC6wLyAtwC+wLcAt4C+wLwAvwC7wL8Av0C7wL+Au4C/QLuAu8C/QL9Av8C/gL/AgAD/gL8AgED/QIBA/8C/QICA94BAwPeAdwBAwMEA9YBBQPWAdQBBQPIAccBBgPHAQcDBgPWAQQDCAMEAwkDCAMKAwsDAgMLA94BAgMMAw0DDgMNAw8DDgMQAxEDEgMRAxMDEgMUAxUDFgMVAxcDFgMWAwMCFAMDAt8BFAMYA8gBGQPIAQYDGQPQAc8BGgPPARsDGgMcA9ABHQPQARoDHQMeAx8DIAMfAyEDIAMaAxsDIgMbAyMDIgMdAxoDJAMaAyIDJAMPAyUDHgMlAx8DHgMNAyYDDwMmAyUDDwMnAyUDKAMlAyYDKAMSAxMDKQMTAyoDKQMTAysDKgMrAywDKgMRAy0DEwMtAysDEwMuAy8DMAMvAzEDMAP7AS8D/AEvAy4D/AEyA8oBGAPKAcgBGAPKATIDzAEyAzMDzAE0AzUDmgI1A5kCmgI2A5sCNQObApkCNQM3A5wCNgOcApsCNgOyAhUCOAMVAqwCOAOyAjgDtQI4AzkDtQI3AzYDOgM2AzsDOgM8Az0D1QE9A9cB1QHVAdYBPAPWAQgDPAN/Aj4DfQI+Az8DfQJAA0EDfwJBAz4DfwLFAkIDxwJCA0MDxwJEA0IDuQJCA8UCuQJFA0QDCQJEA7kCCQIJAgsCRQMLAkYDRQNHA0gDfQJIA34CfQJJA0oDSwNKA0wDSwNNA+sB6AHrAeoB6AHrAU4D7QFOA08D7QHtAU8DSQNPA0oDSQPsAe0BUAPtAUkDUAMAAgUCFAMFAhUDFAP+Af8BAgL/AVEDAgL+AQAC3wEAAhQD3wEFAgACBgIAAgECBgIHAlIDBQJSAxUDBQJTAz8DVAM/Az4DVANVA0MDVgNDA0IDVgNCA0QDVgNEA1cDVgNEA0UDVwNFA1gDVwNFA0YDWANGA1kDWANaA1sDUwNbAz8DUwNPAU0BXANNAV0DXANeA1UBXwNVAVMBXwNfA1MBYANTAVkBYANgA1kBYQNZAVcBYQNhA1cBYgNXAVsBYgNcA2MDTwFjA1wBTwFkA2UDuQFlA2YDuQG5AWYDugFmA2cDugFoA2kDagNpA2sDagNrA2wDagNsA20DagNsA24DbQNuA28DbQNuA3ADbwNwA3EDbwNyA3MDZANzA2UDZAPrAU0DTgNNA3QDTgMxAHUDdgN2Ay4AMQA1AHcDeAN4AzIANQAyAHgDeQN5AzYAMgA2AHkDegN6AzkANgB6A3sDOQB7AzsAOQB8A30DPAB9Az0APABBAEAAfgNAAH8DfgN9A4ADPQCAA2ECPQB+A4EDQQCBA58CQQCAA4IDYQKCA18CYQKDA4QDhQOEA3YChQOGA3MDhwNzA4gDhwOJA4QDZQOEA2YDZQN3AnYCiQN2AoQDiQN3AokDigOJA4YDigOJA2UDhgNlA3MDhgOLA4wDbgOMA3ADbgP7AfkBiwP5AYwDiwONA44DjwOOAzEDjwNpA40DawONA48DawNsA2sDkANrA48DkAOQA48DLwOPAzEDLwOQA4sDbAOLA24DbAMvA/sBkAP7AYsDkAORA4wBkgOMAYoBkgOSA4oBkwOKAY4BkwOSA5QDkQOUA5UDkQOTA5YDkgOWA5QDkgOXA5gDmQOYA5oDmQOXA5kDmwOZA5wDmwOdA54DnwOeA6ADnwOdA7YBngO2AZgBngOfA6EDnQOhA6IDnQO2AZ0DuAGdA6IDuAG2AbUBmAG1AZcBmAGfA6ADowOgA6QDowOlA6YDlQOmA5EDlQOjA6cDnwOnA6EDnwPAAaUBwQGlAaYBwQGjAagDpAGoA6kDpAGqA6sDnAOrA5sDnAOsA2QDuwFkA7kBuwFoA2oDrQNqA64DrQOuA2oDrwNqA20DrwNtA28DrwNvA7ADrwNvA3EDsANxA7EDsAOyA3IDrANyA2QDrANdA7MDgAGzA4IBgAG0A2sBtQNrAX0BtQO1A30BtgN9AX4BtgNxAbcDcwG3A7gDcwF1AbkDcQG5A7cDcQG6A2wBtANsAWsBtAN/AWwBuwNsAboDuwO1A7wDtAO8A70DtAO8A7UDvgO1A7YDvgNDAbgDRQG4A7cDRQFFAbcDSwG3A7kDSwG9A0kBtANJAboDtAO6A0kBuwNJAUcBuwO9A2YBSQFmAUgBSQG+A2MBvANjAWIBvAO8A2IBvQNiAWYBvQO/A6UAwAOlAKMAwAOnAKUAwQOlAL8DwQPCA6sAwwOrAKkAwwOtAKsAxAOrAMIDxAOvAK0AxQOtAMQDxQPFA8YDrwDGA7EArwDAA6MAxwOjALMAxwOkAcgDpgHIA8kDpgHIA6QBygOkAakDygOJAYsBlwOLAZgDlwOJAZcDjQGXA5sDjQHJA5YBpgGWAcEBpgHJA54DlgGeA5gBlgGgA8gDpAPIA8oDpAPIA6ADyQOgA54DyQPBAZYBwwGWAZUBwwGKAKIAiwCiAKQAiwCLAKQAywOkAKYAywOMAKgAjQCoAKoAjQCNAKoAjgCqAKwAjgCsAK4AjgCuAI8AjgCuALAAjwCwAJAAjwCRALIAigCyAKIAigCaAJsAtQCbALgAtQDBAJYAwwCWAJQAwwCUAJUAwwCVAMQAwwCbAJ0AuACdALoAuACfAJ4AfgCeAH8AfgCeAJoAfwCaALUAfwDMAwwBzQMMAQsBzQPOAw0BzAMNAQwBzAPPAw8B0AMPAQ4B0APRAxABzwMQAQ8BzwPSAxEB0QMRARAB0QPTAxIB0gMSAREB0gPNAwsB1AMLARMB1APbAd0BwALdAcMCwALAAsEC2wHBAtUD2wErAy0DugItA7sCugIsAysD0gIrA7oC0gLdAtYD0gLWAywD0gIqAywD1wMsA9YD1wPdAd4B2APeAQsD2APZA9oD2wPaA9wD2wPbA9wD3QPcA94D3QPdA94D3wPeA+AD3wPfA+AD4QPgA+ID4QPjA+QD5QPkA+YD5QPnA+MD6APjA+UD6APpA+oD6APqA+cD6APrA+wD7QPsA+4D7QPvA/AD8QPwA/ID8QPzA/QD9QP0A/YD9QP3A9wD+APcA9oD+AP5A94D9wPeA9wD9wP6A+AD+QPgA94D+QP7A+ID+gPiA+AD+gPkA+MD/APjA/0D/AP9A+MD/gPjA+cD/gP+A+cD/wPnA+oD/wPiA/sD6gP7A/8D6gPsAwAE7gMABAEE7gPwA+8DAgTvAwMEAgT0A/MDBATzAwUEBATzAwYEBQQGBAcEBQQIBAkECgQJBAsECgQMBCMCDQQjAiUCDQT4AwwE9wMMBA0E9wMNBCUCDgQlAq4CDgT3Aw0E+QMNBA4E+QP5Aw4E+gMOBA8E+gMOBK4CDwSuArECDwT6Aw8E+wMPBBAE+wMPBLECEASxArQCEAQgAyEDEQQhAxIEEQQRBBIE/QMSBPwD/QMTBBQEEQQUBCADEQT+AxME/QMTBBEE/QMVBLcCEwS3AhQEEwT/AxUE/gMVBBME/gO3AhUEtAIVBBAEtAL7AxAE/wMQBBUE/wP4AhYE9wIWBBcE9wIABBcEAQQXBBYEAQToAuoCGATqAhkEGAQYBBkEAwQZBAIEAwTtAuwCGgTsAhsEGgQaBBsEBQQbBAQEBQTxAu0CHATtAhoEHAQFBAcEGgQHBBwEGgT0AvUCHQT1Ah4EHQQJBAgEHwQIBCAEHwQfBCAE1gMgBNcD1gMhBCIEIwQiBCQEIwQlBHYDdQN1AyYEJQR+A38DJAR/AyMEJAQkBCcEfgMnBIEDfgMoBCkEKgQpBCsEKgQqBCsELAQrBC0ELAQsBC0ELgQtBC8ELgQuBC8EMAQvBDEEMAQyBDMENAQzBDUENAQsBHkDeAN4AyoELAQuBHoDeQN5AywELgQwBHsDegN6Ay4EMAQ0BH0DfAN8AzIENAQqBHgDdwN3AygEKgQpBDYEKwQ2BDcEKwQrBDcELQQ3BDgELQQtBDgELwQ4BDkELwQvBDkEMQQ5BDoEMQQzBDsENQQ7BDwENQQ9BFQAIQRUACIEIQQiBD4EJAQ+BCcEJAQ/BEAEQQRABEIEQQRDBEQEKQREBDYEKQQlBCYERQQmBEYERQTCAsgCzgLIAkcEzgJIBEkESgRJBEsESgRKBEsETARLBE0ETAROBE8EUARPBFEEUARQBFEEUgRRBFMEUgRSBFMEVARTBFUEVARWBFcEWARXBFkEWAQ4AkgENgJIBEoENgJMBDsCSgQ7AjYCSgQ+Ak4EPAJOBFAEPAJSBEECUARBAjwCUARUBEMCUgRDAkECUgRYBFkEKQJZBCcCKQJXAlYERQJWBFgERQJIBDgCWgQ4AtACWgTXAtYCWwTWAlwEWwQqAkUCKQJFAlgEKQLhAl0E4AJdBF4E4AJJAi8CRwIvAjECRwJRAlwETwJcBNYCTwJPAtYCUwLWAtgCUwJVAl8ELAJfBGAELAIsAmAELgJgBGEELgIxAjICXgQyAuACXgRdBE4CXgROAksCXgRgBGIEYQRiBGMEYQRkBFYCYgRWAkYCYgRfBGQEYARkBGIEYARIAkACSgJAAkICSgJMAj0CSAI9AkACSAJNAj8CTAI/Aj0CTAJQAjcCUgI3AjoCUgI3AlACOQJQAlQCOQJEAmMERgJjBGIERgKBAmUEggJlBGYEggLNAssCvwLLAr0CvwL0AfMBZwTzAYQCZwQ+BCIEUwAiBFQAUwBoBGkEawBpBGoAawDIAGoEwABqBMEAwAC/AMcAbADHAGsEbACWAGwElwBsBG0ElwBsAGsEbQBrBG4EbQDLA2gEiwBoBGsAiwBtAG4EkQBuBG8EkQBwBHEEkwBxBJUAkwCXAG0EegBtBHsAegByBHMEsgBzBLMAsgB5AHAEeABwBJMAeABpBMkAagDJAL0AagDEAHQExQB0BMYAxQAEAXUEzQB1BMwAzQD9AHYE/gB2BHcE/gDMAHUE1QB1BHgE1QB5BHoE1gB6BM4A1gB6BHsEzgB7BM8AzgB8BH0E+gB9BPwA+gD+AHcE3QB3BN4A3QDPAHsECgF7BH4ECgHcAHwE2wB8BPoA2wB+BH8ECgF/BBMBCgHVAHgEGgF4BIAEGgH8AH0EFwF9BCEBFwGABIEEGgGBBBwBGgEiAXkEGwF5BNYAGwEcAYEE/QCBBHYE/QCCBIMEOwGDBHgBOwE8AYQEPQGEBIUEPQF1AYYEuQOGBIcEuQNDAUIBiARCAWABiASJBIIEOQGCBDsBOQE9AYUEJwGFBCgBJwEmAYkEJQGJBDkBJQFcAYoEXQGKBPABXQGLBIwESgGMBGoBSgGNBI4EcwGOBHIBcwGDBI8EeAGPBHQBeAGOBJAEcgGQBHYBcgGPBIYEdAGGBHUBdAF2AZAEPAGQBIQEPAGLAYwBkQSMAZIEkQSuAZMErwGTBJQErwGrA5UEmwOVBI0BmwOWBJcEqgGXBKsBqgGvAZQEkwGUBJQBkwGYBJkEjgGZBJMDjgGSAZYEkQGWBKoBkQFyA7IDmgSyA5sEmgScBJ0EmAOdBJoDmAO/AasBngSrAZcEngTEAZ8ErgGfBJMErgEoAyYDoAQmA9kBoAQbA80BIwPNAaEEIwPPAc4BGwPOAc0BGwPLAaEEyQGhBM0ByQHRAaIEzwGiBM4BzwHHAc4BBwPOAaIEBwMmAw0D2QENA9oB2QHTAdgB2QHYAaAE2QGjBNUDEQPVAy0DEQPVA6ME2wGjBNwB2wGFA3YCpAR2AqUEpARLA6YESQOmBFADSQNGBEAEjgJABKcEjgJTAtgCqATYAtoCqASoBKkEUwKpBFQCUwI1BDwEqgQ8BKsEqgSsBEADgAJAA38CgALxAYICrQSCAq4ErQSvBLAEsQSTApECkgJFBEYEjQJGBI4CjQKQArIEkgKzBLQEsQSYApcChQKXAoYChQKsAoYCnAKGApcCnAK1BKoEtgSqBKsEtgTzArcE9QK3BLgE9QK5BLoEuwS6BB4EuwTzArwEtwS9BPwC8AK+BKMEEAOjBBEDEAMDA9wBvgTcAaMEvgS/BNoBDAPaAQ0DDAMFA9QBvwTUAdoBvwScAjcDrAI3AzgDrAI4AzcDOQM3AzoDOQNHA1sDwARbA8EEwARUAz4DwgQ+A0EDwgTBBFsDwwRbA1oDwwRdA00BswNNAVEBswOKBFwBxARcAWMDxASaBIgDcgOIA3MDcgOEA4MDZgODA2cDZgOKA4YDxQSGA4cDxQSmA5IEkQOSBIwBkQOZBMYEkwPGBJYDkwNjA4gBxASIAccExASHBMgEuQPIBEsBuQPJBI0EuAONBHMBuAOIBMkEQwHJBLgDQwHIBIsESwGLBEoBSwGRBJwEiwGcBJgDiwGVBJgEjQGYBI4BjQFvBHIEkQByBLIAkQDEAJUAdASVAHEEdATBAGoElgBqBGwElgDBArsC1QO7Ai0D1QPKBMsEzATLBM0EzATLBMoEuQTKBLoEuQT1ArgEHgS4BLsEHgQ2BGQANwRkAGYANwQ3BGYAOARmABACOAQ4BBACOQQQAhQCOQQ5BBQCOgQUAiACOgQ7BB4CPAQeAhwCPAS2BKsEzgSrBBoCzgSnAlYAPQRWAFQAPQRxAowCpwSMAo4CpwREBIUCNgSFAmQANgTPBEkEWgTPBNAESQSpBM8CVALPAjkCVAK/Ar0CwQK9ArsCwQLRBNIEkALSBLIEkAJEBEME0QRDBNIE0QTRBJgCRASYAoUCRASQAo8C0QSPApgC0QTTBE0E1ARNBEsE1ARJBNAESwTQBNQESwTVBFME1gRTBFEE1gRPBNcEUQTXBNYEUQTYBFUE1QRVBFME1QTZBCgC2gQoAicC2gTaBCcC2wQnAlkE2wTaBHkC2QR5AtwE2QTVBHsC2AR7At0E2ATWBHoC1QR6AnsC1QTXBHwC1gR8AnoC1gRXBN4EWQTeBNsEWQTbBHgC2gR4AnkC2gTQBIAC1ASAAn4C1ATUBH4C0wR+AkgD0wTeBN8E2wTfBHgC2wRnBIQC4ASEAuEE4ATiBMQC4wTEAsYC4wTPBKwE0ASsBIAC0ATJAuIEyALiBOMEyAIEAgMC5AQDAuUE5ATkBOUECQPlBAgDCQMOAg0C5gQNAucE5gTmBOcECgPnBAsDCgP8AegE/QHoBOkE/QEzAzID6gQyA+sE6gTrBC4D6gQuAzAD6gToBPwB6wT8AS4D6wQYA+gEMgPoBOsEMgPsBO0EPAPtBD0DPAM8AwgD7AQIA+UE7AQDAhYD5QQWA+wE5QTuBOcEuALnBA0CuALhBIQC7wSEAoMC7wToBBgD6QQYAxkD6QQWAxcD7AQXA+0E7ASaAuEENAPhBO8ENAPYAwsD7gQLA+cE7gTgBOEElALhBJoClAJHBMgC4wRJBEgEWgSUApMC4ASwBGYEZQTvAfAE7gHwBHQC7gHwBPEEdALxBPIEdALxBPAE8wTwBPQE8wTyBPUEdAL1BHUCdAL2BPcE+AT3BPkE+AT6BPsE/AT7BP0E/AT8BP0E/gT9BP8E/gTyBAAF9QQABQEF9QQCBfYEAwX2BPgEAwWvBAQFZgRmBLAErwRmBAUFggIFBa4EggItAqsCKwKrAjMCKwIGBQIFBwUCBQMFBwUBBQAF+gQABfsE+gQIBf4ECQX+BP8ECQWJAooC9gSKAvcE9gQKBQsFBgUGBQkFCgX7BPEE/QTxBPME/QTxBPsE8gT7BAAF8gQGBQsFiQILBQwFiQL5BPcEDQX3BIoCDQUOBQ8FZQIPBWYCZQImACcAWAInAAQAWAJnAmgCYwJoAmQCYwJBBEIEEAVCBBEFEAXOBBoCEgUaAhkCEgUSBRkCbAIZAh0CbAIPBTEAZgIxADAAZgIlACsAJwArACkAJwAcAB4AWwIeAFwCWwInACkABAApAAUABABiAj8AYQI/AD0AYQICABwAAAAcAFsCAAA8BBwCqwQcAhoCqwRmAjAAaAIwAEwAaAJRAHMCTwBzAmkCTwCAA30DEwV9AzQEEwVPAGkCHgBpAlwCHgAlAGQCKwBkAksAKwBdAF8AHQJfAGsCHQImBEIERgRCBEAERgRvAogCcQKIAowCcQI/AGICUQBiAnMCUQBMAEsAaAJLAGQCaALUAm0C1QJtAmsC1QLVAmsC3wJrAuMC3wL0At0C8gLdAtwC8gIUBRUFHQQVBRYFHQT6AuIC4wLiAt8C4wL7ArwE8gK8BPMC8gL/AuUCAAPlAhcFAAPlAv8C5gL/AgED5gLmAgED5wIBAxgF5wIPBQ4FEQUOBRAFEQUPBREFdQN1AzEADwUVBRQFGQUUBRoFGQXKBBoFugQaBRQFugTdAvQCFgX0Ah0EFgW6BBQFHgQUBR0EHgQmBHUDEQURBUIEJgQ0BDUEEwU1BKoEEwWCA4ADGwWAAxMFGwUbBRMFtQQTBaoEtQQcBacEPwSnBEAEPwT8Ar0EAQO9BBgFAQNwAnECHAVxAqcEHAUNBYoCbwKKAogCbwJbBBcF1wIXBeUC1wJcA10DgQFdA4ABgQGEAV4DgwFeA18DgwGDAV8DhQFfA2ADhQGFAWADhgFgA2EDhgGGAWEDhwFhA2IDhwFjA1wDiAFcA4EBiAG7AZUDrAOVA5QDrAOlA5UDvAGVA7sBvAGuA6EDrQOhA6cDrQOvA6IDrgOiA6EDrgO4AaIDsAOiA68DsAOxA7cBsAO3AbgBsAOyA5YDmwSWA8YEmwSUA5YDrAOWA7IDrAPAA08DvwNPA04DvwNOA3QDvwN0A8EDvwMIAgYCwwMGAsIDwwMGAgECwgMBAsQDwgMBAgICxAMCAsUDxAMCAlEDxQNRA8YDxQMdBUwDxwNMA0oDxwPHA0oDwANKA08DwAPNA1MDzANTA1QDzAPMA1QDzgNUA8IEzgPQA1UDzwNVA1YDzwNWA1cDzwNXA9EDzwNXA1gD0QNYA9ID0QNYA1kD0gNZA9MD0gPDBFoDHgVaA9QDHgXUA1oDzQNaA1MDzQOIAWoBxwRqAYwExwTHA7MAHQWzAHMEHQXUAxMBHgUTAX8EHgUdAxQEHAMUBLcCHAPvAV0BrQRdAfEBrQT0BB8F8wQfBSAF8wT9BPME/wTzBCAF/wQKBQkFIAUJBf8EIAUIBQkFBwUJBQYFBwVHAjECSwIxAl4ESwJeAF0AXABcAPYCXgDEAZoDnwSaA50EnwTEAb4BmgO+AZkDmgO/AZwDvgGcA5kDvgGeBKoDvwGqA5wDvwHFAcABxgHAAcIBxgGlAcABogHAAcUBogGgAaMBogGjAaUBogGjAaABqAOgAb0BqAO3ArYCHAO2AiEFHAMgAxQEJAMUBB0DJAPXAyIFKgMiBSkDKgPdAdgDwwLYA8kCwwLiBMkC7gTJAtgD7gS4AsQC7gTEAuIE7gTEArgCxQK4ArkCxQJfAF4A5AJeAOsC5AJeAPcC6wL3AuoC6wL3AhcE6gIXBBkE6gICBBkEAAQZBBcEAAQCBAAE8AMABOwD8APwA+wD8gPsA+sD8gNYAVkBUgFZAVMBUgGDAvUBIwX1AfYBIwXvBIMCJAWDAiMFJAUkBSUF7wQlBTQD7wQ1AzQDJgU0AyUFJgUmBTsDNQM7AzYDNQPSAdABIQXQARwDIQV1AicF5AEnBeYB5AF9Aj8DRwM/A1sDRwPfBKUEeAKlBHYCeAKKA9wEdwLcBHkCdwJ1AvUEJwX1BCgFJwX1BAEFKAUBBSkFKAUqBSkF+gQpBQEF+gRQA90E7AHdBHsC7AErBSoF/AQqBfoE/AQsBSsF/gQrBfwE/gQtBSwFCAUsBf4ECAUuBS0FBwUtBQgFBwUHBQMFLgUDBS8FLgUDBfgELwX4BDAFLwX4BPkEMAX5BDEFMAUxBfkEMgX5BA0FMgVvAm4CDQVuAjIFDQUpBCgEQwQoBDMFQwQ0BdIEMwXSBEMEMwXSBDQFsgSNAosCswSHArQEiwK0BLMEiwKvBAwFBAUMBQsFBAUKBSAFHwUfBTUFCgWtBPQE7wH0BPAE7wGtBK4E9ASuBB8F9AQ1BR8FBQUfBa4EBQU1BQQFCwULBQoFNQVmBAQFBQUEBTUFBQW0BIcCDAWHAokCDAUMBa8EtASvBLEEtASJAvYEBgX2BAIFBgUlAycDHwMnAyIFHwPXAyEDIgUhAx8DIgUhA9cDEgTXAyAEEgQSBCAE/AMgBAgE/AMKBOQDCATkA/wDCATkAwoE5gMKBDYF5gMOAw8DNwUPAx4DNwUgAyQDHgMkAzcFHgMWBR8E3QIfBNYD3QIVBQkEFgUJBB8EFgUJBBUFCwQVBRkFCwThA+ID6QPiA+oD6QP1AzgF8wM4BQYE8wM5BTYFCwQ2BQoECwQ6BTsFGgU7BRkFGgXMBDoFygQ6BRoFygQ7BTkFGQU5BQsEGQU8BT0FPgU9BT8FPgU+BT8FQAU/BUEFQAVABUEFQgVCBUEFQwVDBUEFRAVBBUUFRAVEBUUFRgVFBUcFRgVGBUcFSAVIBUcFSQVHBUoFSQVJBUoFSwVLBUoFTAVMBUoFTQVKBU4FTQVNBU4FTwX2AfcB+gH3AfgB+gH6Af0B9gH9ASMF9gH9AekEIwXpBCQFIwXiAeABjgPgATEDjgMEAjAD4AEwAzED4AEwAwQC6gQEAuQE6gQMAgoCUgMKAhUDUgMOAhcDCgIXAxUDCgIXAw4C7QQOAuYE7QSKA8UE5gHFBOUB5gHmAScFigMnBdwEigMnBSgF3AQoBdkE3AQoBSkF2QQpBSgC2QSkBKUEpgSlBFADpgTdBFAD3wRQA6UE3wTYBN0E3gTdBN8E3gRVBNgEVwTYBN4EVwRHA8AE6QHABOcB6QFIA0cDfAJHA+kBfALTBEgD1wRIA3wC1wRNBNMETwTTBNcETwQJAzMD5AQzA+oE5AQEA8wBCQPMATMDCQMKAz0D5gQ9A+0E5gQCA9cBCgPXAT0DCgPpBBkDJAUZAyUFJAUZAwYDJQUGAyYFJQUGAwcDJgUHAzsDJgUHA6IEOwOiBDoDOwM5AzoD0QE6A6IE0QHRAdIBOQPSAbUCOQO2ArUCIQW1AtIBIQUFA8sBBAPLAcwBBAOhBMsBvwTLAQUDvwQjA6EEDAOhBL8EDAMiAyMDDgMjAwwDDgMkAyIDNwUiAw4DNwUDA9gBAgPYAdcBAgO+BKAEAwOgBNgBAwOgBL4EKAO+BBADKAMSAycDEAMnAygDEAMiBScDKQMnAxIDKQNMBE0ETgRNBE8ETgQ7AkwEPgJMBE4EPgI+Aj8COwI/AjoCOwJSAjoCTQI6Aj8CTQJNAk4CUgJOAlECUgJcBFECXQRRAk4CXQRbBFwE4QJcBF0E4QLhAuICWwTiAhcFWwQAAxcF+gIXBeIC+gL+AgAD+QIAA/oC+QLuAv4C6QL+AvkC6QLuAukC7ALpAugC7AIYBBsE6AIbBOwC6AIbBBgEBAQYBAMEBATvA/QDAwT0AwQEAwT0A+8D9gPvA/ED9gNEAioCKwUqAioFKwVjBEQCLAVEAisFLAVhBGMELQVjBCwFLQUuAmEELgVhBC0FLgUuBS8FLgIvBS0CLgIvBTAFLQIwBasCLQIwBTEFqwIxBaUCqwIyBVkAMQVZAKUCMQVuAlcAMgVXAFkAMgVwAlUAbgJVAFcAbgIcBVMAcAJTAFUAcAI/BD4EHAU+BFMAHAVBBCcEPwQnBD4EPwQnBEEEgQNBBBAFgQMOBZ8CEAWfAoEDEAVlAkoADgVKAJ8CDgVKAGUCSABlAmcCSABIAGcCowJnAmMCowIkAJ0CYwKdAqMCYwImAJ4CJACeAp0CJACeAiYAqQImAFgCqQKoAqkCWQKpAlgCWQKqAqgCWgKoAlkCWgJaAl0CqgJdAiAAqgJdAl4CIABeAiEAIABeAmoCIQBqAqACIQByAqICagKiAqACagJgAkIAcgJCAKICcgJCAGACQABgAl8CQACCA38DXwJ/A0AAXwLOBKcCtgSnAj0EtgRsAm0CGAJtAqYCGAIwAi8CNAIvAlUCNAJUBFUEVgRVBFcEVgRDAlQEVwJUBFYEVwJCAkMCVgJDAlcCVgJKAkICZARCAlYCZARJAkoCXwRKAmQEXwQvAkkCVQJJAl8EVQI0AjUCMAI1AtQCMAJtAtQCpgLUAjUCpgIXAhIFGAISBWwCGAKnAs4EFwLOBBIFFwIhBLUEPQS1BLYEPQQjBBsFIQQbBbUEIQR/A4IDIwSCAxsFIwQpBSoFKAIqBSoCKAKpi5i+GeRzv4SXdb0AAACADCluvojlPDxf9ng/AAAAAGECbb/1fZs+rGlmvgAAAICdqgI9ZY0DvbTrvD0AAIA/F3mWvjQ1dL+Y1na9AAAAgBRrer6o5mY8ajN4PwAAAADtjGy/L2+ZPtsfc74AAACA0Yz7PBjhAb1FjaU9AACAP1QCkb7o53K/BOAOvgAAAABX57O+7fYFvaaHbz8AAAAASHJkv+3HoD6J9aW+AAAAgDx4sDyUdxK9bBl9PQAAgD8tGGW+krt2vziGFL4AAAAArhSJvj6WqL2PwHU/AAAAAJHpb78u2IE+1GB1vgAAAICX0Pg8FS0QvWiAxTwAAIA/6k/Fviuxab+DCwq+AAAAAP3+lr7i4Ye8xZN0PwAAAABM1l+/FN3QPriQhr4AAACAvbK7PG7VGr0rVIe8AACAP/IaKr447Xu/nB6BvQAAAAChUEK+H6H8vH45ez8AAAAAk7l3v9cuMz4v+jm+AAAAgJ42lDxIFQe9DJHlPQAAgD90Kja+3Ch7vysenL0AAAAAMfRcvmhHFr39ynk/AAAAAC/Jdb+bl0I+thdSvgAAAIDFOnM8fZ0Lvb5izT0AAIA/NfMhvv+5er/TjgC+AAAAAFSkib5rFqO9VLt1PwAAAACrOnO/xwM+PrtbgL4AAACAaJ0kPN2CG73sXJU9AACAPyl3w717OX2/HZPkvQAAAABstXu+dYyuvTQvdz8AAAAAjvB2v4jr9D1upnC+AAAAgL18cDzVURO9wSn4PAAAgD94lYO+CKl2v6YTmb0AAAAAO/NYvpEBnrzII3o/AAAAAAhicb/6rYg+iPVLvgAAAICaj1w8kWYMvY+64LwAAIA/YA7bvYSgfb8Lf6s9AAAAgPiYBr4Z1Mc97ot8PwAAAAAdTHy/OI/BPW8JEL4AAAAAAnN6u9yukrzep/49AACAP4amzr2jxn2/DsusPQAAAIAx9ie+AEDNPeM5ez8AAAAATDV7v1h0rj2T2zC+AAAAAMwi67tLao+8OHPlPQAAgD/zWgW9E6R+vyPtx70AAAAA0fvZvfnTv73yaX0/AAAAAMdofr9GkS49uZTSvQAAAIDicns6A9kcvTi1oj0AAIA/Pd5FvA6pfr/Axc+9AAAAAGUEuL1ovMy9R619PwAAAAAd8n6/CrasPOaUtL0AAACAD2gzO/7eHL3rlwQ9AACAP0Kw5L1VTn6/YQvcvAAAAIAMUv47cZDkvILkfz8AAAAAJmR+v20q5D0kXTE8AAAAgA06jjrBlf+83n7jvAAAgD+/nG+8yZN/vwKJYz0AAACAoPHPve50aD0iQ34/AAAAAEOmfr8kkxE84kzRvQAAAABJib28nUCYvM055z0AAIA/tXMKvIG3f78veD09AAAAgCNN472rJEA9hCJ+PwAAAADBaH6/hVNVO5nc470AAAAAU8bEvARtobwfs849AACAP4m9MTyA9X6/+ym3vQAAAIDjkmq9NiS4vZCKfj8AAAAAk5B/v1qeubt6nW29AAAAgJbYk7y8Lgq9Ms6XPQAAgD/24YA9fqN+vzX5pr0AAACAFW4KvRmPq70W9H4/AAAAAJdYf7/qbHW9X0kfvQAAAIDsRHG89mYKvQJqBj0AAIA/WewVvVyJf79ue0O9AAAAgASTRj5M9Fy9rsJ6PwAAAAAw93q/nuTZPJQ8SD4AAACA6+HOuw1g+7zFYKe8AACAP+VLYz/bpJm+t46yvgAAAIAJcek+/+QsP/xjFD8AAACAVUJ8PVV1LL8HiTw/AAAAgNR3KDyFKZ+87OabPQAAgD/FGWM/SwyfvkTIrr4AAACAws7qPi06LT/wdRM/AAAAgNY9VT175Cq/cyQ+PwAAAIAyNyE8YtyavPfWez0AAIA/njReP92Y1r4sWYi+AAAAgPd68D7L0wQ/XNo2PwAAAADgESW+N7w+v5CwJT8AAACAOD7sup173byzq888AACAPzHFWT+mlZG+fWTivgAAAIAkjAY/3tzhPms5Oj8AAAAAIhJBvGLoWb8dUwY/AAAAgJnFmTvPjv28CBtHvAAAgD8nAJCyAACAv///n7QAAACAAwCANP//n7QAAIA/AAAAAAAAgL/9/8cpAwCANAAAAIBP8AQ8NOEYvdlRZb0AAIA/");var pu=new DataView(yo.buffer).getUint32(12,!0),dc=JSON.parse(new TextDecoder().decode(yo.subarray(20,20+pu)));function vo(i,t,e){let n=dc.accessors[i],s=dc.bufferViews[n.bufferView];return new t(yo.buffer,28+pu+(s.byteOffset||0)+(n.byteOffset||0),e*n.count)}var du=vo(0,Float32Array,3),p1=vo(5,Uint16Array,1),m1=vo(3,Uint8Array,4),fu=vo(4,Float32Array,4),mu=([i,t,e])=>new T(e-.0081,.056-t,i+.03732).multiplyScalar(25),uc=dc.nodes.slice(0,25).map(i=>mu(i.translation));function fc(i,t,e=!1){let n=uc.map(()=>new Qt);function s(d,f,g){let _=uc[d];n[d].multiply(new Qt().makeTranslation(_.x,_.y,_.z)).multiply(new Qt()["makeRotation"+f](g*Math.PI/180)).multiply(new Qt().makeTranslation(-_.x,-_.y,-_.z))}let r=t==="bar",o=t==="ball";for(let d=0;d<4;d++){let f=5*d+3,g=r?[59,83,53]:o?[22,37,30]:t==="flat"?[-5,-3,0]:[3,7,4];for(let _=f;_>=f-3;_--)n[_].copy(n[_+1]),_===f&&s(_,"Z",[12,9,5,-1][d]),_>f-3&&s(_,"X",g[f-_])}s(23,"Y",r?49:o?9:-18),s(23,"X",r?22:o?4:-25),n[22].copy(n[23]),s(22,"Y",r?36:o?17:-9),n[21].copy(n[22]),s(21,"Y",r?24:o?23:0),n[20].copy(n[21]);let a=new pe,l=[],c=[],h=new Pt(e?"#70b4ed":"#ffc092");for(let d=0;d<du.length/3;d++){let f=mu(du.subarray(3*d,3*d+3)),g=new T;for(let m=4*d;m<4*d+4;m++)fu[m]&&g.addScaledVector(f.clone().applyMatrix4(n[m1[m]]),fu[m]);let _=.89+.1*Math.sin(f.y*1.2)+.1*Math.max(0,f.y-3);c.push(...h.clone().multiplyScalar(_).toArray()),l.push(...g.toArray())}a.setAttribute("position",new Gt(l,3)),a.setAttribute("color",new Gt(c,3)),a.setIndex(new Re(p1,1)),a.computeVertexNormals(),i.imageWrapper.visible=!1;let u=new ue(a,new Ze({vertexColors:!0,roughness:.68,side:ze}));return u.scale.x=e?-1:1,i.add(u),uc[10].clone().applyMatrix4(n[10])}var Ce={HEAD:"antiquewhite",SHOES:"gray",PELVIS:"antiquewhite",JOINTS:"burlywood",LIMBS:"antiquewhite",TORSO:"bisque",NAILS:"burlywood"};function le(i){return i*Math.PI/180}function _e(i){return Number((i*180/Math.PI).toFixed(1))}function me(i){return Math.sin(le(i))}function ee(i){return Math.cos(le(i))}function Dn(i,t,e){function n(o,a,l){return o<a&&o++,o>l&&o--,a<=o&&o<=l?.5+.5*Math.cos((o-a)/(l-a)*2*Math.PI-Math.PI):0}for(var s=0,r=1;s<e.length;s++)r+=n(i,e[s][0],e[s][1])*n(t,e[s][2],e[s][3])/e[s][4];return r}var Je=new Ki;var Mo=class extends so{constructor(t,e={}){let n=e.font;if(n===void 0)super();else{let s=n.generateShapes(t,e.size);e.depth===void 0&&e.height!==void 0&&console.warn("THREE.TextGeometry: .height is now depreciated. Please use .depth instead"),e.depth=e.depth!==void 0?e.depth:e.height!==void 0?e.height:50,e.bevelThickness===void 0&&(e.bevelThickness=10),e.bevelSize===void 0&&(e.bevelSize=8),e.bevelEnabled===void 0&&(e.bevelEnabled=!1),super(s,e)}this.type="TextGeometry"}};var So=class extends Jn{constructor(t){super(t)}load(t,e,n,s){let r=this,o=new co(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){let l=r.parse(JSON.parse(a));e&&e(l)},n,s)}parse(t){return new pc(t)}},pc=class{constructor(t){this.isFont=!0,this.type="Font",this.data=t}generateShapes(t,e=100){let n=[],s=g1(t,e,this.data);for(let r=0,o=s.length;r<o;r++)n.push(...s[r].toShapes());return n}};function g1(i,t,e){let n=Array.from(i),s=t/e.resolution,r=(e.boundingBox.yMax-e.boundingBox.yMin+e.underlineThickness)*s,o=[],a=0,l=0;for(let c=0;c<n.length;c++){let h=n[c];if(h===`
`)a=0,l-=r;else{let u=_1(h,s,a,l,e);a+=u.offsetX,o.push(u.path)}}return o}function _1(i,t,e,n,s){let r=s.glyphs[i]||s.glyphs["?"];if(!r){console.error('THREE.Font: character "'+i+'" does not exists in font family '+s.familyName+".");return}let o=new po,a,l,c,h,u,d,f,g;if(r.o){let _=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let m=0,p=_.length;m<p;)switch(_[m++]){case"m":a=_[m++]*t+e,l=_[m++]*t+n,o.moveTo(a,l);break;case"l":a=_[m++]*t+e,l=_[m++]*t+n,o.lineTo(a,l);break;case"q":c=_[m++]*t+e,h=_[m++]*t+n,u=_[m++]*t+e,d=_[m++]*t+n,o.quadraticCurveTo(u,d,c,h);break;case"b":c=_[m++]*t+e,h=_[m++]*t+n,u=_[m++]*t+e,d=_[m++]*t+n,f=_[m++]*t+e,g=_[m++]*t+n,o.bezierCurveTo(u,d,f,g,c,h);break}}return{offsetX:r.ha*t,path:o}}var gu=new So().parse({glyphs:{S:{x_min:50,x_max:639,ha:699,o:"m 88 208 q 179 88 122 131 q 318 46 237 46 q 457 98 397 46 q 518 227 518 150 q 401 400 518 336 q 184 498 293 448 q 68 688 68 566 q 156 880 68 811 q 370 950 244 950 q 480 936 430 950 q 597 891 530 922 q 570 822 583 858 q 553 756 558 786 l 539 756 q 354 897 502 897 q 231 855 282 897 q 181 742 181 813 q 298 580 181 640 q 519 483 408 531 q 639 286 639 413 q 538 68 639 152 q 301 -15 438 -15 q 166 2 229 -15 q 50 59 104 19 q 68 135 62 104 q 75 205 75 166 l 88 208 "},"/":{x_min:-36.03125,x_max:404.15625,ha:383,o:"m -36 -125 l 340 1025 l 404 1024 l 28 -126 l -36 -125 "},y:{x_min:4.171875,x_max:665.28125,ha:664,o:"m 4 654 l 86 647 l 165 654 q 202 536 188 577 q 241 431 215 495 l 363 129 l 473 413 q 552 654 519 537 q 606 647 583 647 q 665 654 633 647 q 416 125 531 388 q 223 -372 301 -137 l 187 -366 q 141 -366 163 -366 q 112 -372 122 -370 l 290 -22 q 4 654 170 294 "},g:{x_min:32,x_max:672,ha:688,o:"m 81 123 q 112 201 81 169 q 193 252 144 233 l 193 262 q 97 329 130 277 q 64 447 64 380 q 141 610 64 549 q 323 672 218 672 q 421 661 357 672 q 500 650 486 651 l 672 654 l 672 582 q 599 592 635 587 q 537 597 563 597 q 607 458 607 548 q 527 294 607 356 q 342 232 447 232 q 291 235 319 232 q 255 239 262 239 q 208 220 228 239 q 188 173 188 201 q 221 120 188 136 q 296 104 254 104 l 427 104 q 603 56 534 104 q 672 -93 672 9 q 560 -299 672 -226 q 309 -372 448 -372 q 115 -327 199 -372 q 32 -183 32 -283 q 76 -62 32 -110 q 193 8 121 -13 q 112 51 143 25 q 81 123 81 77 m 332 278 q 439 332 401 278 q 478 457 478 386 q 441 575 478 525 q 338 625 404 625 q 232 570 271 625 q 194 447 194 515 q 230 328 194 379 q 332 278 266 278 m 337 -316 q 491 -270 423 -316 q 559 -141 559 -224 q 500 -29 559 -62 q 353 3 441 3 q 199 -36 263 3 q 136 -162 136 -76 q 195 -277 136 -238 q 337 -316 255 -316 "},e:{x_min:41,x_max:645.15625,ha:681,o:"m 406 42 q 602 130 523 42 l 618 125 q 611 86 614 104 q 609 44 609 67 q 497 0 561 14 q 370 -15 434 -15 q 130 73 220 -15 q 41 311 41 161 q 127 563 41 455 q 356 672 214 672 q 563 592 482 672 q 645 385 645 512 l 643 331 l 313 335 l 179 331 q 235 126 179 210 q 406 42 291 42 m 511 392 l 513 436 q 470 563 513 509 q 356 618 427 618 q 230 553 268 618 q 179 388 191 488 l 511 392 "},J:{x_min:-71,x_max:277,ha:385,o:"m 118 -40 q 131 62 128 9 q 135 184 135 115 q 132 462 135 325 q 127 690 130 598 q 111 932 123 782 q 159 928 129 932 q 193 925 189 925 q 238 927 221 925 q 277 932 256 929 q 268 665 277 843 q 260 457 260 487 l 260 165 q 260 107 260 147 q 260 48 260 68 q 169 -155 260 -88 q -62 -222 79 -222 l -71 -180 q 50 -134 1 -166 q 118 -40 100 -102 "},D:{x_min:108,x_max:991,ha:1043,o:"m 126 465 q 117 704 126 536 q 108 931 108 872 l 210 929 q 350 934 251 929 q 477 939 449 939 q 579 936 553 939 q 709 917 605 934 q 902 775 814 900 q 991 483 991 650 q 852 130 991 261 q 491 0 713 0 l 378 0 l 228 7 l 203 7 q 148 4 173 7 q 108 0 123 1 q 117 239 108 70 q 126 465 126 408 m 402 64 q 724 168 609 64 q 840 479 840 273 q 730 774 840 671 q 428 878 621 878 q 345 873 400 878 q 262 869 289 869 l 255 497 l 255 376 l 262 76 q 332 68 292 72 q 402 64 373 64 "},w:{x_min:4.171875,x_max:1052.78125,ha:1047,o:"m 4 655 q 55 648 41 648 q 86 647 69 647 q 165 654 120 647 q 190 540 176 587 q 238 394 204 492 l 329 141 q 498 654 419 386 q 551 647 526 647 q 609 654 577 647 q 637 544 620 601 q 677 420 654 487 l 770 135 l 872 413 q 911 532 893 472 q 944 654 930 592 q 979 647 970 648 q 1000 647 988 647 q 1052 654 1022 647 q 961 457 1002 555 q 871 235 919 359 q 782 0 824 110 q 755 3 772 0 q 733 6 738 6 q 708 3 724 6 q 686 0 692 0 q 650 127 667 72 q 611 239 632 183 l 518 494 q 432 258 475 382 q 348 0 390 134 q 325 3 336 1 q 297 5 313 5 q 269 3 284 5 q 245 0 254 1 q 162 244 200 140 q 86 447 125 347 q 4 655 47 546 "},$:{x_min:89,x_max:666,ha:749,o:"m 139 186 l 146 186 q 213 91 165 119 q 342 50 261 63 l 342 416 q 142 515 196 458 q 89 648 89 573 q 164 819 89 752 q 342 886 239 886 q 330 985 342 936 l 359 979 l 404 984 q 400 924 401 945 q 399 886 399 904 q 510 874 457 886 q 605 834 562 862 q 582 788 592 808 q 555 729 572 768 l 547 729 q 495 810 535 783 q 399 837 455 837 l 399 520 q 610 419 554 479 q 666 277 666 359 q 588 87 666 164 q 399 0 511 9 l 399 -32 q 399 -63 399 -48 q 405 -125 400 -78 l 368 -121 l 329 -125 l 342 0 q 210 13 273 0 q 98 58 147 27 l 139 186 m 342 836 q 237 787 278 826 q 196 686 196 748 q 237 588 196 626 q 342 537 279 551 l 342 836 m 553 231 q 513 337 553 300 q 399 402 473 375 l 399 51 q 512 113 471 66 q 553 231 553 159 "},"\\":{x_min:-36,x_max:403.140625,ha:383,o:"m -36 1025 l 28 1025 l 403 -125 l 340 -125 l -36 1025 "},"-":{x_min:58.328125,x_max:388.890625,ha:449,o:"m 58 390 l 388 390 l 388 273 l 58 273 l 58 390 "},Q:{x_min:51,x_max:1074.609375,ha:1119,o:"m 566 -14 q 194 113 338 -14 q 51 465 51 241 q 192 820 51 690 q 559 950 333 950 q 892 853 754 950 q 1047 654 1031 756 q 1065 525 1062 551 q 1068 462 1068 499 q 1065 405 1068 429 q 1050 305 1062 381 q 960 144 1038 229 q 748 6 881 59 l 930 -112 q 1004 -161 963 -136 q 1074 -200 1045 -186 q 1008 -228 1035 -214 q 951 -267 980 -243 q 876 -208 912 -234 q 803 -154 841 -182 l 606 -14 l 566 -14 m 202 468 q 290 163 202 283 q 559 43 379 43 q 826 163 738 43 q 915 468 915 284 q 825 770 915 651 q 559 889 735 889 q 348 826 429 889 q 225 638 267 763 q 202 468 202 552 "},M:{x_min:55,x_max:1165,ha:1238,o:"m 190 950 l 243 950 q 331 772 291 851 q 412 612 370 693 q 504 436 454 532 l 626 214 q 742 435 671 298 q 882 711 813 572 q 1001 950 952 850 l 1052 950 q 1082 649 1067 791 q 1118 341 1098 508 q 1165 0 1139 174 q 1121 8 1139 5 q 1088 11 1103 11 q 1049 6 1071 11 q 1008 0 1027 2 q 998 226 1008 109 q 974 461 989 343 q 944 695 959 579 l 748 312 q 610 0 665 152 l 594 1 l 576 0 q 227 685 402 364 l 188 307 q 172 128 175 179 q 168 0 168 77 q 138 4 157 1 q 110 6 118 6 q 81 4 93 6 q 55 0 68 2 q 121 333 89 168 q 171 652 152 498 q 190 950 190 805 "},C:{x_min:51,x_max:881.5625,ha:913,o:"m 828 737 q 552 889 733 889 q 295 768 383 889 q 207 469 207 647 q 299 177 207 305 q 551 50 391 50 q 710 86 637 50 q 855 189 783 122 l 870 183 q 858 122 862 147 q 855 69 855 97 q 521 -15 699 -15 q 180 116 309 -15 q 51 462 51 248 q 189 820 51 690 q 556 950 327 950 q 719 930 638 950 q 881 875 799 911 q 857 809 867 843 q 845 737 847 775 l 828 737 "},"!":{x_min:136,x_max:312,ha:449,o:"m 223 156 q 285 130 259 156 q 312 68 312 105 q 285 8 312 32 q 223 -15 259 -15 q 161 9 187 -15 q 136 68 136 33 q 160 130 136 105 q 223 156 185 156 m 150 752 l 144 841 q 161 919 144 888 q 223 950 178 950 q 282 925 260 950 q 304 863 304 901 q 299 808 304 845 q 295 752 295 770 l 246 250 q 223 250 238 250 q 199 250 206 250 l 150 752 "},"{":{x_min:116,x_max:567.390625,ha:683,o:"m 491 909 q 421 874 445 909 q 397 792 397 839 l 397 744 l 397 583 q 368 434 397 493 q 263 354 339 376 q 367 272 338 332 q 397 125 397 212 l 397 -35 q 414 -149 397 -108 q 471 -197 431 -191 q 529 -204 511 -204 q 567 -204 548 -204 l 567 -276 q 387 -239 459 -276 q 315 -105 315 -203 l 315 -28 l 315 132 q 296 244 315 194 q 240 303 277 294 q 176 314 204 312 q 116 317 148 317 l 116 389 q 270 429 225 389 q 315 576 315 469 l 315 737 q 348 918 315 870 q 450 977 381 966 q 567 983 503 983 l 567 912 l 491 909 "},X:{x_min:0,x_max:739,ha:739,o:"m 200 285 l 318 456 q 18 932 159 718 q 63 929 33 932 q 109 926 94 926 q 168 929 147 926 q 198 932 188 932 q 296 743 244 841 q 391 568 348 644 l 489 726 q 597 932 548 825 q 627 927 614 929 q 661 926 641 926 q 693 929 671 926 q 728 932 715 932 q 616 781 673 862 q 524 652 558 700 l 427 512 q 523 347 480 419 q 614 197 566 275 q 739 0 662 119 q 686 3 719 0 q 647 6 652 6 q 595 4 618 6 q 558 0 572 1 q 459 197 512 97 q 353 398 405 298 l 265 249 q 174 96 193 130 q 127 0 155 62 q 89 3 113 0 q 62 6 65 6 q 26 4 43 6 q 0 0 9 1 l 200 285 "},"#":{x_min:78,x_max:972.4375,ha:1050,o:"m 497 647 l 675 647 l 791 969 l 877 968 l 761 647 l 972 647 l 948 576 l 736 576 l 671 390 l 896 390 l 873 319 l 644 319 l 531 0 l 446 0 l 559 319 l 382 319 l 266 0 l 182 0 l 294 319 l 78 319 l 102 390 l 320 390 l 386 576 l 151 576 l 176 647 l 410 647 l 526 969 l 610 969 l 497 647 m 472 576 l 407 390 l 587 390 l 650 576 l 472 576 "},")":{x_min:65.671875,x_max:332,ha:449,o:"m 332 376 q 271 81 332 217 q 96 -183 211 -54 q 65 -151 83 -164 q 193 104 155 -16 q 232 386 232 226 q 191 661 232 533 q 65 918 150 789 q 96 950 87 933 q 273 681 215 816 q 332 376 332 545 "},"}":{x_min:114,x_max:567,ha:683,o:"m 369 576 q 405 438 369 487 q 527 389 441 389 l 567 389 l 567 317 q 415 278 461 317 q 369 132 369 239 l 369 -28 q 319 -229 369 -182 q 114 -276 270 -276 l 114 -204 q 252 -172 218 -204 q 286 -83 286 -141 l 286 -35 l 286 125 q 314 271 286 212 q 418 354 342 329 q 311 435 337 382 q 286 584 286 488 l 286 745 q 268 860 286 818 q 191 913 251 903 l 114 913 l 114 983 l 186 982 q 287 960 242 982 q 346 900 331 938 q 365 822 362 862 q 369 737 369 783 l 369 576 "},a:{x_min:44,x_max:653.734375,ha:647,o:"m 233 -15 q 99 33 154 -15 q 44 162 44 82 q 105 302 44 273 q 302 363 167 331 q 444 448 437 395 q 401 567 444 519 q 287 615 359 615 q 190 587 231 615 q 124 508 149 560 l 95 519 l 103 591 q 204 651 148 631 q 323 672 260 672 q 499 623 443 672 q 555 457 555 574 l 555 132 q 566 70 555 86 q 616 55 578 55 l 653 55 l 653 26 q 594 4 624 15 q 536 -6 564 -6 q 468 15 492 -6 q 436 83 445 38 q 341 9 387 34 q 233 -15 294 -15 m 175 185 q 204 99 175 135 q 282 63 234 63 q 389 106 343 63 q 436 211 436 150 l 436 344 q 239 294 304 320 q 175 185 175 268 "},"\u2014":{x_min:226.390625,x_max:1138.890625,ha:1367,o:"m 226 375 l 1138 375 l 1138 292 l 226 292 l 226 375 "},"=":{x_min:169.4375,x_max:969.453125,ha:1139,o:"m 969 499 l 169 499 l 169 564 l 969 564 l 969 499 m 969 248 l 169 248 l 169 315 l 969 315 l 969 248 "},N:{x_min:98,x_max:911.890625,ha:1011,o:"m 112 230 q 114 486 112 315 q 117 741 117 656 l 117 950 l 166 950 q 326 766 239 865 q 468 606 413 667 q 610 451 524 544 l 821 227 l 821 604 q 816 765 821 685 q 803 931 812 845 l 855 927 l 911 931 q 901 831 906 884 q 897 741 897 779 q 894 413 897 619 q 892 165 892 207 l 892 -15 l 849 -15 q 730 125 796 50 q 589 281 664 201 l 193 702 l 193 330 q 212 -1 193 169 l 149 2 l 98 -1 q 108 125 105 79 q 112 230 112 170 "},2:{x_min:22,x_max:622,ha:749,o:"m 449 648 q 410 789 449 727 q 298 851 371 851 q 173 802 219 851 q 128 676 128 753 l 118 673 q 84 740 100 712 q 47 799 69 768 q 313 911 158 911 q 507 844 426 911 q 589 667 589 777 q 527 479 589 555 q 315 258 466 404 l 169 118 l 442 118 q 531 123 485 118 q 622 136 576 129 q 617 102 619 117 q 616 68 616 87 q 617 37 616 54 q 622 0 619 20 q 438 4 562 0 q 252 8 315 8 q 142 7 195 8 q 22 0 88 6 l 22 40 q 234 238 155 158 q 380 430 312 319 q 449 648 449 541 "},Z:{x_min:6.9375,x_max:801.390625,ha:828,o:"m 6 36 q 222 324 112 176 q 425 605 333 473 l 597 857 l 433 857 q 59 836 247 857 l 65 883 l 59 932 q 262 927 134 932 q 427 922 390 922 q 622 927 491 922 q 801 932 754 932 l 801 904 q 594 629 709 785 q 399 361 479 473 q 201 77 319 249 l 427 77 q 581 82 520 77 q 801 103 643 87 l 797 68 l 795 54 l 797 34 l 801 0 q 504 4 683 0 q 325 8 326 8 q 166 4 272 8 q 6 0 61 0 l 6 36 "},u:{x_min:90,x_max:662.21875,ha:754,o:"m 653 497 l 653 156 q 654 83 653 122 q 661 -1 656 44 q 623 3 632 2 q 596 4 615 4 q 572 3 581 4 q 533 -1 563 2 l 536 117 q 439 18 491 51 q 313 -15 386 -15 q 147 48 199 -15 q 96 227 96 112 l 96 352 l 96 516 l 90 654 q 158 647 125 647 q 189 648 178 647 q 226 654 200 650 q 220 450 226 586 q 215 246 215 314 q 248 114 215 163 q 361 66 281 66 q 473 112 426 66 q 527 225 520 158 q 536 340 536 282 q 531 497 536 393 q 527 654 527 601 q 572 647 563 647 q 595 647 581 647 q 626 648 616 647 q 662 654 637 650 l 653 497 "},k:{x_min:97,x_max:677.5625,ha:683,o:"m 104 656 q 100 873 104 741 q 97 1025 97 1005 q 164 1018 134 1018 q 231 1025 196 1018 q 227 825 231 962 q 223 622 223 687 l 223 377 l 245 377 q 507 654 391 506 q 563 647 538 647 q 616 647 589 647 q 648 652 638 651 l 349 398 l 548 165 q 608 93 577 127 q 677 19 638 59 l 677 0 q 628 3 659 0 q 591 6 597 6 q 544 3 567 6 q 510 0 520 0 q 438 101 473 54 q 360 197 402 148 l 269 308 l 252 324 l 223 326 q 227 164 223 272 q 231 0 231 55 q 200 4 215 2 q 164 5 185 5 q 127 3 146 5 q 97 0 108 1 q 100 386 97 151 q 104 656 104 620 "},s:{x_min:68,x_max:531,ha:593,o:"m 117 161 q 172 69 130 102 q 276 36 214 36 q 378 67 333 36 q 424 152 424 98 q 334 260 424 224 q 168 320 251 290 q 79 460 79 366 q 147 612 79 552 q 310 672 216 672 q 400 660 355 672 q 500 627 446 649 l 461 508 l 448 508 q 401 587 433 561 q 314 614 369 614 q 223 584 262 614 q 185 505 185 555 q 358 375 185 427 q 531 197 531 322 q 450 39 531 93 q 259 -15 369 -15 q 68 23 162 -15 l 103 161 l 117 161 "},B:{x_min:109,x_max:751,ha:801,o:"m 127 559 q 109 931 127 759 l 203 929 q 338 932 244 929 q 438 935 432 935 q 629 883 549 935 q 709 726 709 832 q 638 579 709 633 q 464 504 567 524 q 673 438 595 490 q 751 268 751 387 q 639 66 751 133 q 382 0 528 0 l 232 6 q 162 3 211 6 q 109 0 113 0 q 118 287 109 86 q 127 559 127 488 m 256 257 l 256 149 l 261 61 l 337 57 q 526 108 450 57 q 602 266 602 159 q 523 428 602 386 q 312 471 444 471 l 256 471 l 256 257 m 569 706 q 507 834 569 788 q 361 879 446 879 l 261 875 q 252 709 252 798 l 252 522 q 476 558 384 522 q 569 706 569 595 "},"?":{x_min:128,x_max:520,ha:601,o:"m 307 156 q 367 130 342 156 q 392 68 392 105 q 367 7 392 30 q 307 -15 343 -15 q 244 8 269 -15 q 220 68 220 32 q 244 130 220 105 q 307 156 269 156 m 329 250 q 214 290 261 250 q 168 399 168 331 q 287 595 168 479 q 406 776 406 712 q 371 858 406 823 q 292 894 337 894 q 207 867 243 894 q 162 794 171 840 l 150 794 q 142 835 146 822 q 128 894 139 849 q 210 936 165 922 q 305 950 255 950 q 457 893 394 950 q 520 748 520 837 q 398 550 520 657 q 276 370 276 443 q 293 316 276 337 q 343 296 310 296 q 397 302 372 296 l 383 256 q 357 251 365 252 q 329 250 348 250 "},H:{x_min:108,x_max:927.453125,ha:1036,o:"m 258 318 q 263 143 258 255 q 268 0 268 30 q 229 3 255 0 q 188 8 202 8 q 148 3 174 8 q 108 0 121 0 q 117 239 108 70 q 126 465 126 408 q 122 711 126 620 q 108 932 119 803 q 153 928 124 932 q 188 925 183 925 q 231 928 204 925 q 268 932 259 932 q 263 719 268 854 q 258 547 258 584 l 517 543 l 777 547 q 773 786 777 641 q 769 932 769 930 q 814 928 785 932 q 848 925 842 925 q 894 928 864 925 q 927 932 923 932 q 914 798 919 868 q 909 659 909 729 l 909 448 l 909 283 q 916 135 909 238 q 924 0 924 31 q 885 4 911 0 q 846 8 860 8 q 807 4 832 8 q 769 0 781 0 q 773 101 769 37 q 777 177 777 164 l 777 318 l 777 468 q 604 468 720 468 q 431 468 489 468 l 258 468 l 258 318 "},c:{x_min:36,x_max:613.78125,ha:644,o:"m 606 119 l 594 41 q 493 -3 548 7 q 365 -15 438 -15 q 131 79 227 -15 q 36 312 36 173 q 134 576 36 480 q 399 672 233 672 q 513 658 459 672 q 613 616 566 645 q 586 492 597 563 l 571 492 q 510 586 550 553 q 406 619 470 619 q 235 532 294 619 q 176 327 176 445 q 237 125 176 209 q 415 42 299 42 q 594 122 520 42 l 606 119 "},"\u2022":{x_min:204.171875,x_max:795.828125,ha:1003,o:"m 501 789 q 709 702 622 789 q 795 493 795 615 q 709 286 795 372 q 501 201 623 201 q 290 286 377 201 q 204 493 204 371 q 226 605 204 550 q 312 725 248 661 q 501 789 376 789 "},"(":{x_min:114,x_max:380.5625,ha:449,o:"m 114 388 q 175 684 114 545 q 351 950 237 822 q 380 918 361 933 q 253 660 291 782 q 215 379 215 538 q 256 103 215 231 q 380 -151 297 -25 q 351 -183 361 -167 q 173 84 232 -50 q 114 388 114 219 "},U:{x_min:101,x_max:919.0625,ha:1015,o:"m 181 926 q 228 929 195 926 q 263 932 262 932 q 251 804 255 853 q 248 697 248 755 l 248 457 q 315 134 248 212 q 515 57 382 57 q 733 129 654 57 q 813 334 813 201 l 813 458 l 813 655 q 810 797 813 733 q 798 931 807 862 q 827 927 813 929 q 859 926 841 926 q 888 929 868 926 q 919 932 907 932 q 905 779 909 853 q 902 600 902 705 l 902 366 q 793 81 902 178 q 492 -15 685 -15 q 211 66 307 -15 q 116 323 116 147 l 116 425 l 116 698 q 109 826 116 759 q 101 931 103 893 q 138 927 120 929 q 181 926 156 926 "},F:{x_min:108,x_max:613.5625,ha:671,o:"m 258 316 q 263 142 258 254 q 268 0 268 30 q 229 3 255 0 q 188 8 202 8 q 148 3 174 8 q 108 0 121 0 q 117 239 108 70 q 126 465 126 408 q 122 711 126 620 q 108 932 119 802 l 358 928 l 613 931 l 610 886 l 613 836 q 505 855 549 851 q 388 860 460 860 l 260 860 l 258 671 l 258 528 l 398 528 q 587 541 480 528 l 584 497 l 587 451 l 394 463 l 258 463 l 258 316 "},"\xAD":{x_min:0,x_max:683.328125,ha:683,o:"m 0 374 l 683 374 l 683 289 l 0 289 l 0 374 "},":":{x_min:134,x_max:309,ha:446,o:"m 222 636 q 284 611 259 636 q 309 548 309 586 q 284 486 309 512 q 222 461 260 461 q 160 486 186 461 q 134 548 134 511 q 159 610 134 584 q 222 636 185 636 m 221 156 q 283 131 257 156 q 309 69 309 107 q 284 8 309 32 q 221 -15 259 -15 q 159 9 185 -15 q 134 69 134 33 q 159 131 134 107 q 221 156 185 156 "},"*":{x_min:94,x_max:580,ha:675,o:"m 336 940 q 367 944 349 940 q 389 948 385 948 q 368 850 375 902 q 362 747 362 799 q 522 873 442 800 q 548 812 539 829 q 580 778 556 796 q 386 702 485 750 q 476 661 427 680 q 575 629 524 643 q 521 535 539 587 q 441 604 478 573 q 362 661 403 634 q 369 564 362 615 q 391 459 377 513 q 360 463 379 459 q 336 467 340 467 q 306 463 325 467 q 282 459 288 459 q 304 568 296 522 q 313 661 313 615 q 152 535 221 602 q 128 589 138 569 q 97 630 117 608 q 185 661 140 643 q 287 704 231 679 q 189 746 234 728 q 94 777 145 763 q 125 818 113 795 q 150 873 137 841 q 227 805 184 839 q 313 747 269 771 q 309 810 313 784 q 282 950 305 836 q 310 942 297 945 q 336 940 324 940 "},V:{x_min:0,x_max:852.78125,ha:853,o:"m 190 477 l 74 759 l 0 932 l 83 926 q 134 929 98 926 q 173 931 170 931 q 206 829 187 884 q 248 704 224 773 l 308 548 l 454 153 l 586 502 q 729 931 666 713 l 790 927 l 852 931 q 643 467 748 720 q 470 0 538 215 q 445 4 457 1 q 418 6 432 6 q 384 3 399 6 q 366 0 368 0 q 279 256 331 123 q 190 477 226 389 "},"\xA0":{x_min:0,x_max:0,ha:375},0:{x_min:48,x_max:699,ha:749,o:"m 372 909 q 621 773 544 909 q 699 451 699 637 q 627 116 699 252 q 372 -19 556 -19 q 120 114 193 -19 q 48 444 48 247 q 120 774 48 639 q 372 909 193 909 m 187 365 q 226 137 187 238 q 373 37 266 37 q 457 62 421 37 q 519 142 494 88 q 552 271 545 196 q 559 455 559 346 q 526 736 559 622 q 371 851 493 851 q 245 783 280 851 q 198 647 210 716 q 187 444 187 577 l 187 365 "},i:{x_min:91.765625,x_max:244,ha:342,o:"m 100 144 l 100 520 l 93 654 q 161 648 130 648 q 194 649 182 648 q 229 654 207 650 q 221 579 224 616 q 219 505 219 543 q 224 240 219 417 q 229 0 229 63 q 197 3 212 1 q 161 5 181 5 q 116 2 131 5 q 91 0 100 0 l 100 144 m 168 963 q 223 940 202 963 q 244 881 244 917 q 222 831 244 849 q 168 813 200 813 q 115 833 137 813 q 93 885 93 853 q 113 941 93 919 q 168 963 134 963 "},"]":{x_min:83,x_max:332,ha:449,o:"m 209 -154 l 83 -158 l 85 -129 l 85 -98 q 183 -104 128 -104 l 229 -104 l 232 386 l 232 880 l 185 880 q 134 877 162 880 q 83 872 107 874 l 85 903 l 85 932 l 205 929 l 332 929 q 326 852 332 909 q 321 766 321 794 l 321 455 l 321 2 l 332 -158 l 209 -154 "},m:{x_min:91,x_max:1075,ha:1167,o:"m 101 155 l 101 494 q 98 568 101 529 q 91 654 96 606 q 155 647 123 647 l 221 654 l 216 537 q 317 638 261 604 q 450 672 373 672 q 629 547 581 672 q 733 639 677 606 q 860 672 789 672 q 1018 606 968 672 q 1069 429 1069 540 l 1069 298 l 1069 136 l 1075 0 q 1038 3 1063 0 q 1006 6 1013 6 q 968 3 992 6 q 938 0 943 0 q 944 203 938 68 q 950 406 950 338 q 918 536 950 486 q 810 587 887 587 q 699 540 745 587 q 648 452 653 493 q 642 376 643 410 q 641 326 641 342 l 641 314 q 644 132 641 258 q 647 0 647 6 q 607 4 621 2 q 581 5 593 5 q 542 2 570 5 q 514 0 515 0 q 519 168 514 55 q 524 321 524 280 l 524 406 q 490 534 524 482 q 383 587 457 587 q 273 541 314 587 q 223 436 231 496 q 216 314 216 376 q 219 133 216 244 q 222 0 222 22 q 183 3 207 0 q 154 6 159 6 q 117 4 134 6 q 91 0 100 1 l 101 155 "},8:{x_min:59,x_max:689,ha:749,o:"m 110 696 q 187 853 110 797 q 370 909 264 909 q 558 854 480 909 q 636 694 636 800 q 589 575 636 621 q 467 510 543 529 l 467 499 q 630 413 572 475 q 689 247 689 351 q 597 51 689 120 q 374 -18 505 -18 q 149 48 239 -18 q 59 247 59 115 q 118 414 59 347 q 281 499 178 480 l 281 510 q 157 570 205 521 q 110 696 110 619 m 371 531 q 472 577 437 531 q 507 693 507 624 q 470 810 507 764 q 366 856 433 856 q 271 807 305 856 q 238 693 238 758 q 271 578 238 625 q 371 531 305 531 m 373 31 q 505 97 461 31 q 550 255 550 164 q 506 415 550 348 q 373 482 462 482 q 239 416 283 482 q 195 255 195 351 q 240 96 195 162 q 373 31 285 31 "},R:{x_min:109,x_max:806.234375,ha:785,o:"m 261 0 q 223 3 248 0 q 185 8 198 8 q 148 5 168 8 q 109 0 127 2 q 118 306 109 90 q 127 598 127 523 q 122 761 127 672 q 109 931 117 849 l 203 929 l 409 935 q 618 882 529 935 q 708 719 708 830 q 634 559 708 615 q 442 473 560 503 q 620 240 533 355 q 806 0 708 124 l 732 5 l 610 0 q 449 240 529 127 q 283 455 369 353 l 251 455 l 251 307 q 256 138 251 245 q 261 0 261 31 m 570 699 q 504 835 570 791 q 344 879 439 879 l 261 875 q 253 772 255 834 q 251 701 251 709 l 251 504 q 479 542 388 504 q 570 699 570 581 "},o:{x_min:41,x_max:710,ha:753,o:"m 371 -15 q 131 78 222 -15 q 41 322 41 172 q 133 573 41 474 q 378 672 225 672 q 619 574 528 672 q 710 326 710 477 q 617 80 710 175 q 371 -15 525 -15 m 377 619 q 226 530 272 619 q 180 327 180 441 q 227 125 180 216 q 375 35 274 35 q 524 123 478 35 q 570 326 570 211 q 524 529 570 440 q 377 619 479 619 "},5:{x_min:75,x_max:654,ha:749,o:"m 116 201 q 176 77 131 120 q 303 35 221 35 q 454 98 396 35 q 512 255 512 161 q 457 407 512 346 q 313 469 403 469 q 170 417 227 469 l 150 428 l 158 526 q 158 662 158 570 q 158 801 158 754 l 147 888 l 383 879 l 412 879 q 628 887 520 879 q 624 848 626 870 q 622 818 622 826 l 626 760 l 425 761 l 227 761 q 221 631 227 717 q 216 500 216 544 q 375 536 296 536 q 572 465 491 536 q 654 279 654 394 q 550 60 654 139 q 304 -18 447 -18 q 179 -6 231 -18 q 75 34 127 4 q 101 201 87 118 l 116 201 "},7:{x_min:122.609375,x_max:729.5625,ha:749,o:"m 461 553 l 586 770 l 362 770 q 129 755 232 770 q 133 786 132 769 q 135 820 135 804 q 128 888 135 853 l 408 883 l 729 887 l 729 871 q 463 429 582 641 q 251 0 344 216 l 194 8 q 153 5 169 8 q 122 0 137 2 q 214 146 179 91 q 333 339 249 201 q 461 553 417 477 "},K:{x_min:108,x_max:856.625,ha:821,o:"m 255 314 q 261 132 255 250 q 268 0 268 13 q 229 4 255 0 q 188 8 202 8 q 148 4 174 8 q 108 0 121 0 q 117 239 108 70 q 126 465 126 408 q 122 712 126 621 q 108 932 119 803 q 153 928 124 932 q 188 925 183 925 q 231 928 203 925 q 267 932 259 932 l 255 671 l 255 499 q 480 693 375 586 q 687 932 585 800 q 732 932 710 932 q 777 932 753 932 l 837 932 q 606 727 720 830 q 389 522 493 623 q 525 358 465 426 q 666 202 586 290 q 856 0 747 115 l 746 0 q 692 -1 716 0 q 644 -8 669 -2 q 571 92 610 44 q 477 204 532 140 l 255 459 l 255 314 "},",":{x_min:40.28125,x_max:272.21875,ha:374,o:"m 131 75 q 160 147 144 120 q 213 175 176 175 q 272 119 272 175 q 259 67 272 91 q 231 18 245 43 l 73 -243 l 40 -231 l 131 75 "},d:{x_min:55,x_max:676,ha:758,o:"m 668 762 l 672 137 l 676 -1 q 638 3 653 1 q 611 5 623 5 q 574 2 597 5 q 547 -1 551 -1 l 557 119 q 336 -15 484 -15 q 127 86 200 -15 q 55 330 55 187 q 127 569 55 467 q 332 672 199 672 q 457 643 402 672 q 551 556 513 615 l 551 756 l 551 789 l 551 818 q 542 1025 551 927 q 609 1018 576 1018 q 639 1019 628 1018 q 675 1025 651 1020 l 668 762 m 374 57 q 515 139 473 57 q 557 332 557 222 q 513 522 557 437 q 374 607 470 607 q 236 522 278 607 q 194 332 194 438 q 235 141 194 225 q 374 57 277 57 "},E:{x_min:108,x_max:613.5625,ha:686,o:"m 126 465 q 122 711 126 620 q 108 932 119 802 l 353 928 l 610 931 l 606 884 l 610 836 q 508 853 562 847 q 408 860 453 860 l 260 860 l 258 671 l 258 528 l 398 528 q 587 541 480 528 l 584 497 l 587 451 l 394 463 l 258 463 l 258 316 l 264 73 q 456 76 380 73 q 613 94 531 80 l 610 47 l 613 0 l 358 4 l 108 0 q 117 239 108 70 q 126 465 126 408 "},Y:{x_min:-28,x_max:746,ha:707,o:"m 297 177 l 297 386 q 191 570 256 458 q 84 750 125 682 q -28 932 42 819 q 24 928 -9 932 q 63 925 59 925 q 112 927 91 925 q 146 932 134 930 q 207 800 174 866 q 275 676 239 735 l 389 475 q 509 688 451 575 q 627 932 567 801 l 683 926 q 715 927 701 926 q 746 932 729 929 q 555 627 640 769 l 432 415 l 432 240 q 435 101 432 198 q 438 0 438 5 q 401 4 426 1 q 361 6 376 6 q 319 4 334 6 q 284 0 304 2 q 292 88 288 36 q 297 177 297 140 "},'"':{x_min:64,x_max:315,ha:379,o:"m 133 587 l 64 587 l 64 957 l 133 957 l 133 587 m 315 587 l 247 587 l 247 957 l 315 957 l 315 587 "},"|":{x_min:305,x_max:376,ha:683,o:"m 376 448 l 305 448 l 305 956 l 376 956 l 376 448 m 376 -233 l 305 -233 l 305 272 l 376 272 l 376 -233 "},b:{x_min:78,x_max:703,ha:758,o:"m 152 1018 q 219 1025 181 1018 q 212 916 214 966 q 210 788 210 866 l 210 755 l 210 555 q 419 672 283 672 q 629 569 555 672 q 703 322 703 466 q 630 79 703 173 q 414 -15 558 -15 q 296 8 350 -15 q 193 79 242 31 q 160 49 175 64 q 120 -1 145 33 l 78 -1 q 87 106 82 43 q 92 213 92 169 l 92 545 q 88 784 92 625 q 85 1025 85 944 q 152 1018 119 1018 m 383 605 q 243 520 285 605 q 202 323 202 435 q 245 133 202 218 q 383 48 288 48 q 522 132 480 48 q 564 326 564 217 q 522 519 564 434 q 383 605 480 605 "},q:{x_min:54,x_max:675,ha:758,o:"m 608 -368 q 579 -368 591 -368 q 540 -373 567 -369 q 549 -213 548 -312 q 551 -101 551 -115 l 551 99 q 339 -15 476 -15 q 130 82 207 -15 q 54 316 54 180 q 125 564 54 456 q 333 672 197 672 q 464 636 407 672 q 557 535 520 601 q 546 655 557 594 q 586 649 576 650 q 611 648 597 648 q 674 655 640 648 l 671 433 q 669 163 671 298 q 666 -106 668 27 l 675 -373 q 643 -369 658 -370 q 608 -368 627 -368 m 373 48 q 515 134 473 48 q 557 331 557 220 q 511 514 557 433 q 372 596 466 596 q 234 512 276 596 q 193 322 193 429 q 236 133 193 218 q 373 48 279 48 "},z:{x_min:15.28125,x_max:606.9375,ha:647,o:"m 15 29 q 164 224 88 124 q 302 416 240 323 l 418 586 l 270 586 q 181 581 218 586 q 62 565 145 577 l 68 609 l 62 654 q 181 648 115 650 q 330 646 248 646 l 363 646 l 393 646 q 606 654 500 646 l 606 626 q 453 428 545 549 q 317 246 361 306 q 194 68 273 185 l 343 68 q 456 72 400 68 q 594 86 513 77 l 588 42 l 594 0 l 280 8 q 148 4 237 8 q 15 0 59 0 l 15 29 "},"[":{x_min:116,x_max:364.609375,ha:449,o:"m 127 2 l 127 386 l 127 769 l 116 932 l 235 929 l 364 929 l 363 908 l 363 872 q 263 880 313 880 l 216 880 l 216 387 l 216 -105 l 264 -105 q 329 -102 308 -105 q 364 -98 351 -99 l 363 -123 l 363 -158 l 237 -154 l 116 -158 q 121 -81 116 -138 q 127 2 127 -24 "},L:{x_min:108,x_max:627.453125,ha:629,o:"m 126 465 q 122 712 126 621 q 108 932 119 803 q 149 930 126 932 q 188 926 173 927 q 233 929 202 926 q 268 932 265 932 q 263 797 268 883 q 258 684 258 711 q 261 332 258 577 q 264 73 264 86 l 402 73 q 512 78 458 73 q 627 94 566 84 l 624 47 l 627 0 l 358 4 l 108 0 q 117 239 108 70 q 126 465 126 408 "}," ":{x_min:0,x_max:0,ha:375},P:{x_min:109,x_max:722,ha:736,o:"m 127 559 q 109 931 127 759 l 231 927 q 337 931 270 927 q 416 935 403 935 q 632 874 543 935 q 722 694 722 814 q 616 493 722 564 q 371 422 510 422 l 252 422 q 257 200 252 348 q 262 0 262 52 q 224 3 249 0 q 185 8 199 8 q 147 5 168 8 q 109 0 127 2 q 118 287 109 85 q 127 559 127 488 m 576 684 q 515 826 576 773 q 364 879 455 879 l 262 875 q 254 781 257 827 q 252 688 252 735 l 252 476 q 507 530 439 476 q 576 684 576 584 "},_:{x_min:0,x_max:683.328125,ha:683,o:"m 683 -322 l 0 -322 l 0 -256 l 683 -256 l 683 -322 "},"+":{x_min:169,x_max:970,ha:1139,o:"m 603 441 l 970 441 l 970 374 l 603 374 l 603 0 l 536 0 l 536 374 l 169 374 l 169 441 l 536 441 l 536 816 l 603 816 l 603 441 "},"'":{x_min:88.890625,x_max:306.9375,ha:374,o:"m 169 858 q 196 923 177 896 q 250 951 215 951 q 289 937 272 951 q 306 903 306 923 q 295 858 306 883 q 269 812 284 833 l 122 568 l 88 576 l 169 858 "},T:{x_min:11,x_max:713,ha:725,o:"m 11 839 l 15 884 l 11 932 q 194 927 72 932 q 361 922 316 922 q 544 927 421 922 q 713 932 668 932 q 707 883 707 911 q 707 861 707 870 q 713 834 707 852 q 609 850 666 843 q 504 857 552 857 l 428 857 q 426 767 428 830 q 424 701 424 704 l 428 220 q 442 0 428 122 q 362 8 401 3 q 323 5 344 8 q 282 0 301 2 q 289 132 282 40 q 296 259 296 225 l 296 683 l 296 857 q 11 839 164 857 "},j:{x_min:-55,x_max:248,ha:342,o:"m 113 391 q 106 543 113 444 q 100 654 100 641 q 144 648 135 648 q 167 648 153 648 q 202 649 189 648 q 241 654 214 650 q 237 507 241 595 q 234 405 234 419 l 234 -13 l 234 -109 q 154 -303 234 -234 q -55 -372 74 -372 l -55 -333 q 78 -267 44 -323 q 113 -103 113 -212 l 113 -26 l 113 391 m 171 963 q 226 940 205 963 q 248 881 248 917 q 226 831 248 849 q 171 813 204 813 q 116 833 139 813 q 94 885 94 853 q 115 941 94 919 q 171 963 136 963 "},1:{x_min:72,x_max:472,ha:749,o:"m 334 626 q 331 722 334 655 q 329 793 329 788 q 228 737 278 765 q 133 673 177 709 q 102 713 124 688 q 72 743 80 737 q 274 827 177 780 q 458 935 372 875 l 472 929 q 463 552 472 804 q 455 259 455 300 l 459 0 q 421 5 441 2 q 384 8 401 8 q 349 5 367 8 q 312 0 330 2 q 329 289 324 133 q 334 626 334 445 "},"<":{x_min:176,x_max:961.109375,ha:1139,o:"m 279 406 l 960 130 l 961 56 l 176 379 l 176 432 l 960 756 l 960 682 l 279 406 "},t:{x_min:18,x_max:415.21875,ha:425,o:"m 18 586 l 22 630 l 18 654 q 133 643 80 643 q 131 732 133 669 q 129 799 129 796 q 199 827 163 811 q 263 863 234 843 q 252 758 255 811 q 250 643 250 705 q 334 645 310 643 q 401 654 358 647 l 398 618 l 401 586 q 248 594 323 594 l 243 258 l 243 162 q 272 76 243 109 q 353 43 301 43 q 387 44 369 43 q 415 48 405 46 l 415 4 q 349 -10 378 -5 q 290 -15 319 -15 q 174 18 221 -15 q 123 118 128 51 l 123 200 l 129 387 l 133 594 q 84 592 113 594 q 18 586 55 590 "},W:{x_min:0,x_max:1306.953125,ha:1307,o:"m 0 932 q 47 927 31 929 q 76 926 62 926 q 121 929 88 926 q 155 931 154 931 q 262 547 200 750 l 380 171 q 470 437 415 272 q 552 693 525 602 q 619 931 580 784 l 672 926 q 700 928 684 926 q 726 931 716 930 q 825 604 787 727 q 883 419 862 482 q 969 171 904 357 l 1087 522 q 1143 720 1120 623 q 1187 931 1166 816 q 1221 929 1197 931 q 1247 926 1245 926 q 1280 928 1262 926 q 1306 931 1298 930 q 1131 467 1218 716 q 990 0 1045 217 q 963 4 980 1 q 937 7 947 7 q 904 3 925 7 q 880 0 883 0 q 761 385 831 184 l 641 733 l 491 287 q 402 0 438 133 q 370 3 391 0 q 344 7 350 7 q 315 4 327 7 q 287 0 302 2 q 206 296 252 142 q 122 568 161 450 q 0 932 83 686 "},">":{x_min:176.390625,x_max:963,ha:1139,o:"m 963 379 l 176 56 l 176 130 l 858 406 l 176 682 l 176 756 l 962 432 l 963 379 "},v:{x_min:0,x_max:658.328125,ha:654,o:"m 0 655 q 54 648 38 648 q 86 647 69 647 q 113 647 100 647 q 168 654 127 648 q 252 402 204 529 l 358 134 l 470 436 q 543 654 508 533 q 570 650 554 651 q 600 648 586 648 q 636 648 618 648 q 658 654 652 652 q 506 340 577 502 q 372 0 436 177 q 347 5 362 2 q 319 8 333 8 q 296 5 309 8 q 272 0 283 2 q 200 206 234 120 q 0 655 165 292 "},"&":{x_min:76,x_max:917.671875,ha:975,o:"m 360 -18 q 160 41 245 -18 q 76 211 76 101 q 137 382 76 315 q 314 515 199 448 q 249 618 273 569 q 225 722 225 668 q 287 872 225 812 q 441 932 349 932 q 581 891 520 932 q 643 777 643 851 q 588 640 643 701 q 453 532 533 579 q 568 390 509 459 q 690 253 627 321 q 815 530 792 379 l 829 530 l 887 466 q 814 327 856 396 q 727 209 772 259 q 807 115 760 169 q 917 0 853 61 q 855 1 896 0 q 791 2 813 2 l 739 0 l 649 110 q 515 15 586 48 q 360 -18 445 -18 m 341 475 q 234 380 267 419 q 201 273 201 340 q 258 125 201 190 q 401 61 316 61 q 508 86 458 61 q 606 154 559 111 l 341 475 m 547 770 q 524 854 547 823 q 454 886 502 886 q 363 851 402 886 q 325 769 325 817 q 344 685 325 718 q 422 575 363 652 q 514 661 481 615 q 547 770 547 708 "},I:{x_min:109,x_max:271,ha:385,o:"m 127 465 q 123 711 127 620 q 109 932 120 803 q 154 927 129 929 q 190 925 179 925 q 238 928 209 925 q 271 931 266 931 q 263 788 271 887 q 256 659 256 690 l 256 448 l 256 283 q 263 135 256 238 q 271 0 271 31 q 231 3 258 0 q 190 8 204 8 q 151 5 172 8 q 109 0 129 2 q 118 239 109 70 q 127 465 127 408 "},G:{x_min:51,x_max:942,ha:1001,o:"m 581 -15 q 198 107 345 -15 q 51 459 51 229 q 196 815 51 680 q 566 950 342 950 q 755 929 659 950 q 930 869 852 909 q 906 802 916 836 q 895 737 897 769 l 874 737 q 739 855 808 818 q 571 893 670 893 q 305 770 406 893 q 204 479 204 647 q 298 168 204 291 q 577 46 393 46 q 689 56 640 46 q 790 94 738 66 q 794 184 790 123 q 798 251 798 246 q 794 337 798 280 q 790 423 790 394 q 830 417 821 418 q 863 416 838 416 q 901 419 880 416 q 941 425 923 422 l 936 236 q 939 121 936 201 q 942 37 942 41 q 757 -1 843 11 q 581 -15 672 -15 "},r:{x_min:89,x_max:465.390625,ha:488,o:"m 99 120 l 99 400 l 99 433 q 91 654 99 548 q 125 648 114 650 q 162 647 136 647 q 232 654 195 647 q 223 588 226 626 q 220 516 220 550 q 313 628 264 589 q 437 668 362 668 l 465 668 l 459 604 l 465 537 q 427 544 448 541 q 383 551 407 548 q 256 482 292 551 q 220 312 220 413 q 222 131 220 256 q 225 0 225 6 l 157 6 l 89 0 l 99 120 "},x:{x_min:1,x_max:635,ha:632,o:"m 264 316 l 158 461 q 78 563 120 508 q 5 655 36 619 q 97 647 51 647 q 141 649 120 647 q 177 654 162 651 q 249 538 214 592 q 334 415 284 484 q 420 533 377 473 q 501 654 464 592 q 523 650 508 652 q 550 647 539 648 q 616 654 582 647 l 371 365 q 477 210 434 267 q 635 0 519 152 q 587 3 616 0 q 551 6 558 6 q 501 4 523 6 q 465 0 479 1 q 380 140 407 98 q 295 264 352 183 q 172 84 194 117 q 123 0 151 51 l 66 5 q 33 2 55 5 q 1 0 10 0 q 131 154 63 72 q 264 316 199 236 "},h:{x_min:92,x_max:665,ha:758,o:"m 102 136 l 102 859 q 100 934 102 894 q 94 1025 98 975 q 136 1018 126 1019 q 158 1018 146 1018 q 226 1025 188 1018 q 222 957 223 1001 q 221 888 221 913 l 221 868 l 221 543 q 322 637 264 602 q 450 672 380 672 q 608 606 558 672 q 659 429 659 541 l 659 298 l 659 136 l 665 0 q 633 3 648 1 q 597 5 617 5 q 560 3 580 5 q 529 0 540 1 q 534 202 529 68 q 540 405 540 337 q 503 533 540 481 q 394 586 467 586 q 256 508 291 586 q 221 313 221 430 q 224 133 221 244 q 227 0 227 22 q 188 3 211 0 q 161 6 164 6 q 123 4 137 6 q 92 0 108 2 l 102 136 "},".":{x_min:100,x_max:274,ha:374,o:"m 187 156 q 248 130 223 156 q 274 68 274 105 q 248 8 274 32 q 187 -15 223 -15 q 125 8 150 -15 q 100 68 100 32 q 125 130 100 105 q 187 156 150 156 "},";":{x_min:72.609375,x_max:312,ha:446,o:"m 224 636 q 287 611 262 636 q 312 548 312 586 q 287 486 312 511 q 224 461 262 461 q 162 486 188 461 q 137 548 137 512 q 162 611 137 586 q 224 636 187 636 m 164 75 q 198 157 182 140 q 244 175 214 175 q 304 119 304 175 q 296 75 304 93 q 262 18 287 56 l 103 -243 l 72 -231 l 164 75 "},f:{x_min:12,x_max:432.546875,ha:397,o:"m 127 324 l 127 597 q 66 595 92 597 q 12 588 39 594 l 14 626 l 12 654 q 79 648 38 649 q 127 647 121 647 q 192 901 127 777 q 378 1025 257 1025 q 409 1022 400 1025 q 432 1015 418 1019 l 415 896 q 371 911 395 905 q 325 918 347 918 q 252 886 278 918 q 227 805 227 855 q 235 713 227 760 q 246 647 243 665 q 330 650 276 647 q 396 654 384 654 q 391 642 393 647 q 389 633 389 637 l 388 622 l 389 610 q 396 589 389 609 q 323 595 357 594 q 246 597 289 597 l 246 366 q 250 183 246 305 q 254 0 254 60 q 213 3 238 0 q 183 6 187 6 q 144 4 161 6 q 116 0 127 1 q 121 160 116 52 q 127 324 127 269 "},A:{x_min:-15.28125,x_max:838.890625,ha:825,o:"m 257 639 l 387 950 q 402 945 395 947 q 417 944 409 944 q 452 950 437 944 q 576 629 536 733 q 686 359 617 526 q 838 0 755 192 q 789 3 820 0 q 751 6 758 6 q 700 4 723 6 q 663 0 677 1 q 600 199 622 137 q 543 353 579 260 l 377 358 l 215 353 l 162 205 q 130 110 145 160 q 101 0 115 59 l 44 5 q 6 2 20 5 q -15 0 -8 0 q 76 211 30 105 q 158 404 121 318 q 257 639 195 490 m 378 419 l 513 425 l 379 761 l 246 425 l 378 419 "},6:{x_min:64,x_max:692,ha:749,o:"m 464 859 q 267 730 324 859 q 210 442 210 602 q 315 514 262 488 q 431 540 367 540 q 618 462 545 540 q 692 270 692 385 q 604 65 692 145 q 390 -15 516 -15 q 142 93 221 -15 q 64 377 64 201 q 167 745 64 581 q 462 909 270 909 q 524 905 501 909 q 579 890 547 902 l 574 827 q 521 851 547 844 q 464 859 495 859 m 554 258 q 510 409 554 347 q 380 471 466 471 q 255 409 300 471 q 210 264 210 348 q 253 105 210 172 q 384 39 297 39 q 485 73 441 39 q 540 148 529 108 q 552 206 551 187 q 554 258 554 225 "},O:{x_min:51,x_max:1068,ha:1119,o:"m 51 465 q 192 820 51 690 q 559 950 333 950 q 892 853 754 950 q 1047 654 1031 757 q 1065 525 1062 551 q 1068 462 1068 500 q 1065 402 1068 426 q 1047 277 1062 379 q 894 80 1031 175 q 560 -15 756 -15 q 447 -10 496 -15 q 304 29 398 -5 q 130 186 210 64 q 51 465 51 308 m 202 468 q 290 162 202 282 q 559 42 379 42 q 826 162 738 42 q 915 468 915 283 q 825 770 915 651 q 559 889 735 889 q 348 826 429 889 q 225 639 267 764 q 202 468 202 552 "},n:{x_min:89,x_max:661,ha:754,o:"m 99 155 l 99 495 q 97 569 99 530 q 91 655 95 608 q 153 648 122 648 l 219 656 l 218 539 q 319 635 260 599 q 451 672 378 672 q 591 624 528 672 q 654 501 654 576 l 654 299 l 654 136 l 661 0 q 629 3 644 1 q 593 5 613 5 q 556 3 576 5 q 525 0 536 1 q 530 222 525 80 q 535 406 535 364 q 501 536 535 485 q 389 587 467 587 q 253 508 288 587 q 218 313 218 430 q 220 132 218 258 q 222 0 222 6 q 184 3 208 0 q 155 6 159 6 q 117 3 141 6 q 89 0 93 0 l 99 155 "},3:{x_min:75,x_max:644,ha:749,o:"m 241 465 l 238 512 l 294 510 q 424 554 375 510 q 474 680 474 599 q 434 805 474 754 q 322 856 394 856 q 220 818 257 856 q 164 711 183 780 l 153 706 q 127 767 136 747 q 99 819 118 788 q 220 886 162 863 q 348 909 278 909 q 526 857 450 909 q 603 706 603 805 q 542 564 603 617 q 383 479 482 511 q 567 423 490 479 q 644 262 644 366 q 542 55 644 129 q 302 -18 441 -18 q 183 -6 240 -18 q 75 32 127 5 q 99 189 91 116 l 113 188 q 182 73 136 115 q 302 31 229 31 q 448 92 392 31 q 505 246 505 154 q 451 389 505 333 q 312 446 398 446 q 238 435 279 446 l 241 465 "},9:{x_min:57,x_max:688,ha:749,o:"m 261 38 q 475 166 405 38 q 546 451 546 295 q 442 378 494 403 q 325 354 389 354 q 132 428 208 354 q 57 617 57 502 q 148 828 57 748 q 372 909 240 909 q 612 801 536 909 q 688 520 688 693 q 574 143 688 305 q 252 -18 461 -18 q 186 -14 211 -18 q 127 0 161 -11 l 113 90 q 180 51 143 64 q 261 38 218 38 m 372 419 q 501 482 457 419 q 546 634 546 545 q 504 790 546 725 q 373 855 462 855 q 238 791 284 855 q 193 637 193 727 q 238 482 193 545 q 372 419 284 419 "},l:{x_min:100,x_max:237.5,ha:342,o:"m 107 118 l 107 881 q 104 965 107 915 q 101 1025 101 1016 q 169 1018 138 1018 q 237 1025 203 1018 q 228 872 230 948 q 226 684 226 797 l 226 512 l 232 111 l 237 0 q 205 3 220 1 q 169 5 189 5 q 131 3 152 5 q 100 0 111 1 l 107 118 "},4:{x_min:39,x_max:691.78125,ha:749,o:"m 453 252 l 177 257 l 39 253 l 39 291 q 204 522 111 392 q 345 721 297 653 q 475 906 394 789 l 527 906 l 581 906 q 575 805 581 872 q 569 705 569 739 l 569 343 l 598 343 q 644 344 620 343 q 690 350 667 345 l 683 297 q 686 270 683 287 q 691 244 689 254 q 568 253 629 253 l 568 137 l 569 0 l 505 6 l 437 0 q 450 120 447 51 q 453 252 453 190 m 453 767 l 344 626 q 230 465 298 562 q 144 343 162 368 l 453 343 l 453 767 "},p:{x_min:83,x_max:702,ha:758,o:"m 91 -106 q 89 202 91 47 q 87 513 88 358 l 83 655 q 109 650 95 652 q 146 648 124 648 q 177 650 165 648 q 213 655 188 651 q 202 535 202 591 q 297 637 246 602 q 425 672 349 672 q 630 567 558 672 q 702 322 702 463 q 629 84 702 183 q 423 -15 556 -15 q 210 99 287 -15 l 210 -101 q 214 -244 210 -148 q 219 -373 219 -340 q 185 -369 201 -370 q 151 -368 170 -368 q 130 -368 138 -368 q 83 -373 123 -368 q 87 -240 83 -329 q 91 -106 91 -151 m 384 596 q 245 514 289 596 q 202 328 202 433 q 244 134 202 220 q 383 48 286 48 q 520 131 478 48 q 563 322 563 215 q 519 509 563 423 q 384 596 475 596 "}},cssFontWeight:"normal",ascender:1267,underlinePosition:-133,cssFontStyle:"normal",boundingBox:{yMin:-373.75,xMin:-71,yMax:1267,xMax:1511},resolution:1e3,original_font_information:{postscript_name:"Optimer-Regular",version_string:"Version 1.00 2004 initial release",vendor_url:"http://www.magenta.gr/",full_font_name:"Optimer",font_family_name:"Optimer",copyright:"Copyright (c) Magenta Ltd., 2004",description:"",trademark:"",designer:"",designer_url:"",unique_font_identifier:"Magenta Ltd.:Optimer:22-10-104",license_url:"http://www.ellak.gr/fonts/MgOpen/license.html",license_description:`Copyright (c) 2004 by MAGENTA Ltd. All Rights Reserved.\r
\r
Permission is hereby granted, free of charge, to any person obtaining a copy of the fonts accompanying this license ("Fonts") and associated documentation files (the "Font Software"), to reproduce and distribute the Font Software, including without limitation the rights to use, copy, merge, publish, distribute, and/or sell copies of the Font Software, and to permit persons to whom the Font Software is furnished to do so, subject to the following conditions: \r
\r
The above copyright and this permission notice shall be included in all copies of one or more of the Font Software typefaces.\r
\r
The Font Software may be modified, altered, or added to, and in particular the designs of glyphs or characters in the Fonts may be modified and additional glyphs or characters may be added to the Fonts, only if the fonts are renamed to names not containing the word "MgOpen", or if the modifications are accepted for inclusion in the Font Software itself by the each appointed Administrator.\r
\r
This License becomes null and void to the extent applicable to Fonts or Font Software that has been modified and is distributed under the "MgOpen" name.\r
\r
The Font Software may be sold as part of a larger software package but no copy of one or more of the Font Software typefaces may be sold by itself. \r
\r
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL MAGENTA OR PERSONS OR BODIES IN CHARGE OF ADMINISTRATION AND MAINTENANCE OF THE FONT SOFTWARE BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE FONT SOFTWARE.`,manufacturer_name:"Magenta Ltd.",font_sub_family_name:"Regular"},descender:-374,familyName:"Optimer",lineHeight:1640,underlineThickness:20});var x1=new Ki,y1=new oo({color:"crimson"}),v1={font:gu,size:2.5,depth:.2,curveSegments:8,bevelEnabled:!1},jt=class extends be{constructor(t,e,n,s){super();var r=n.sy||n[1];s?(this.image=new s(t?t.feminine:!1,n),s==be&&(this.image.name="Joint.image")):(this.image=new be,this.image.name="Joint.imageWrapper.image"),this.image.castShadow=!0,this.imageWrapper=new be,this.imageWrapper.add(this.image),this.imageWrapper.castShadow=!0,this.imageWrapper.name="Joint.imageWrapper",this.add(this.imageWrapper),this.castShadow=!0,this.yVal=r,this.parentJoint=t,t&&(this.position.set(0,s?t.yVal:t.yVal/4,0),t.imageWrapper.add(this),this.feminine=t.feminine),e&&this.position.set(e[0],e[1],e[2]),this.minRot=new T,this.maxRot=new T,this.name="Joint"}get z(){return this.rotation.reorder("YXZ"),this.rotation.z*180/Math.PI}set z(t){this.rotation.reorder("YXZ"),this.rotation.z=t*Math.PI/180}get x(){return this.rotation.reorder("YZX"),this.rotation.x*180/Math.PI}set x(t){this.rotation.reorder("YZX"),this.rotation.x=t*Math.PI/180}get y(){return this.rotation.reorder("ZXY"),this.rotation.y*180/Math.PI}set y(t){this.rotation.reorder("ZXY"),this.rotation.y=t*Math.PI/180}reset(){this.rotation.set(0,0,0)}get posture(){return this.rotation.reorder("XYZ"),[_e(this.rotation.x),_e(this.rotation.y),_e(this.rotation.z)]}set posture(t){this.rotation.set(le(t[0]),le(t[1]),le(t[2]),"XYZ")}getBumper(t,e,n){var s=new T(t,e,n);return this.image.localToWorld(s),this.parentJoint.image.worldToLocal(s),s}hide(t){this.image.visible=!1,t&&this.traverse(e=>{e.image&&e.hide()})}show(t){this.image.visible=!0,t&&this.traverse(e=>{e.image&&e.show()})}attach(t){this.imageWrapper.add(t)}detach(t){this.imageWrapper.children.includes(this.imageWrapper.getObjectById(t.id))&&this.imageWrapper.remove(this.imageWrapper.getObjectById(t.id))}point(t,e,n){return(window.scene??x1).worldToLocal(this.localToWorld(new T(t,e,n)))}recolor(t,e=t){var n=this.image;typeof t=="string"&&(t=new Pt(t)),typeof e=="string"&&(e=new Pt(e)),n.material instanceof Array?(n.material[0].color=t,n.material[1].color=e):(n.material.color=t,n.children.length>0&&(n.children[0].material.color=e))}select(t){this.traverse(function(e){e.material instanceof Array?(e.material[0]&&e.material[0].emissive&&e.material[0].emissive.setRGB(0,t?-1:0,t?-.4:0),e.material[1]&&e.material[1].emissive&&e.material[1].emissive.setRGB(0,t?-1:0,t?-.4:0)):e.material&&e.material.emissive&&e.material.emissive.setRGB(0,t?-1:0,t?-.4:0)})}label(t,e,n=.5,s=0,r=1,o=0,a=0){var l=new Mo(t,v1),c=new ue(l,y1);l.computeBoundingBox();var h=l.boundingBox;return c.position.set(s,e,n*(h.max.x-h.min.x)),c.rotation.z=Math.PI/2*o,c.rotation.y=Math.PI/2*r,c.rotation.x=Math.PI/2*a,c.castShadow=!0,this.attach(c),c}};var bo=class extends jt{constructor(t){super(null,null,[1,1,1],be),this.feminine=t,this.minRot=new T(Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY),this.maxRot=new T(Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY),this.name="Body"}get bend(){return-this.z}set bend(t){this.z=-t}get tilt(){return-this.x}set tilt(t){this.x=-t}get turn(){return this.y}set turn(t){this.y=t}};var Eo=class extends pe{constructor(t=(s,r,o)=>o.set(s,r,Math.cos(s)*Math.sin(r)),e=8,n=8){super(),this.type="ParametricGeometry",this.parameters={func:t,slices:e,stacks:n};let s=[],r=[],o=[],a=[],l=1e-5,c=new T,h=new T,u=new T,d=new T,f=new T,g=e+1;for(let _=0;_<=n;_++){let m=_/n;for(let p=0;p<=e;p++){let S=p/e;t(S,m,h),r.push(h.x,h.y,h.z),S-l>=0?(t(S-l,m,u),d.subVectors(h,u)):(t(S+l,m,u),d.subVectors(u,h)),m-l>=0?(t(S,m-l,u),f.subVectors(h,u)):(t(S,m+l,u),f.subVectors(u,h)),c.crossVectors(d,f).normalize(),o.push(c.x,c.y,c.z),a.push(S,m)}}for(let _=0;_<n;_++)for(let m=0;m<e;m++){let p=_*g+m,S=_*g+m+1,y=(_+1)*g+m+1,x=(_+1)*g+m;s.push(p,S,x),s.push(S,y,x)}this.setIndex(s),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(o,3)),this.setAttribute("uv",new Gt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function xu(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new pe,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=_u(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=_u(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function _u(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Re(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function yu(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let S=0,y=a.length;S<y;S++){let x=a[S],L=i.attributes[x];l[x]=new L.constructor(new L.array.constructor(L.count*L.itemSize),L.itemSize,L.normalized);let A=i.morphAttributes[x];A&&(c[x]||(c[x]=[]),A.forEach((R,I)=>{let b=new R.array.constructor(R.count*R.itemSize);c[x][I]=new R.constructor(b,R.itemSize,R.normalized)}))}let f=t*.5,g=Math.log10(1/t),_=Math.pow(10,g),m=f*_;for(let S=0;S<r;S++){let y=n?n.getX(S):S,x="";for(let L=0,A=a.length;L<A;L++){let R=a[L],I=i.getAttribute(R),b=I.itemSize;for(let v=0;v<b;v++)x+=`${~~(I[u[v]](y)*_+m)},`}if(x in e)h.push(e[x]);else{for(let L=0,A=a.length;L<A;L++){let R=a[L],I=i.getAttribute(R),b=i.morphAttributes[R],v=I.itemSize,P=l[R],z=c[R];for(let O=0;O<v;O++){let V=u[O],Z=d[O];if(P[Z](o,I[V](y)),b)for(let k=0,j=b.length;k<j;k++)z[k][Z](o,b[k][V](y))}}e[x]=o,h.push(o),o++}}let p=i.clone();for(let S in i.attributes){let y=l[S];if(p.setAttribute(S,new y.constructor(y.array.slice(0,o*y.itemSize),y.itemSize,y.normalized)),S in c)for(let x=0;x<c[S].length;x++){let L=c[S][x];p.morphAttributes[S][x]=new L.constructor(L.array.slice(0,o*L.itemSize),L.itemSize,L.normalized)}}return p.setIndex(h),p}var M1=new pi(1,2),S1=new es().load("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABAAQMAAACQp+OdAAAABlBMVEX////Ly8vsgL9iAAAAHElEQVQoz2OgEPyHAjgDjxoKGWTaRRkYDR/8AAAU9d8hJ6+ZxgAAAABJRU5ErkJggg=="),ke=class extends ue{constructor(t,e,n,s=3,r=3){t=t??S1,super(new Eo(n,s,r),new Ze({color:e,map:t,side:ze,roughness:1,metalness:0})),this.name="ParametricShape",this.receiveShadow=!0,this.castShadow=!0}addJointSphere(t,e){var n=new pi(t,t>1?2:1).translate(0,e,0);this.geometry=xu([this.geometry,yu(n)],!0),this.material=[this.material,new Ze({color:Ce.JOINTS})]}addSphere(t,e,n=0,s=0){var r=new ue(M1,new Ze({color:Ce.JOINTS}));return r.name="ParametricShape.Sphere",r.castShadow=!0,r.receiveShadow=!0,r.scale.setScalar(t),r.position.set(n,e,s),this.add(r),r}recolor(t,e=t){this.material instanceof Array?(this.material[0].color.set(t),this.material[1].color.set(e)):(this.material.color.set(t),this.children.length>0&&this.children[0].material.color.set(e))}};var wo=class extends ke{constructor(t,e){var n=e[0],s=e[1],r=e[2],o=e[3],a=e[4],l=e[5],c=e[6];super(null,Ce.TORSO,function(h,u,d){h<.3&&(h=dn.smoothstep(h,0,1));var f=l+c*ee(o+a*h);t&&(f+=Dn(h,u,[[.35,.85,.7,.95,2],[.35,.85,.55,.8,2]])-1),u=360*u+90;var g=n*(.3+f)*ee(u)/2,_=s*h,m=r*f*me(u)/2,p=n*ee(u)*ee(180*h-90)/2,S=s*(1/2+me(180*h-90)/2),y=r*me(u)*ee(180*h-90)/2,x=Math.pow(Math.abs(2*h-1),16),L=Math.pow(Math.abs(2*h-1),2);p<0&&(L=x),d.set(g*(1-L)+L*p,_*(1-x)+x*S,m*(1-x)+x*y)},20,20),this.addSphere(2,0),this.name="TorsoShape"}};var To=class extends jt{constructor(t){super(t,[-2,4,0],[5,17,10,t.feminine?10:80,t.feminine?520:380,t.feminine?.8:.9,t.feminine?.25:.2],wo),this.minRot=new T(-25,-50,-60),this.maxRot=new T(25,50,25),this.name="Torso"}get bend(){return-this.z}set bend(t){this.z=-t}get tilt(){return-this.x}set tilt(t){this.x=-t}get turn(){return this.y}set turn(t){this.y=t}};var Ie=class extends ke{constructor(t,e,n=10,s=12){var r=e[0],o=e[1],a=e[2],l=e[3],c=e[4],h=e[5],u=e[6],d=e[7];super(null,Ce.LIMBS,function(f,g,_){f=dn.smoothstep(f,0,1),g=360*g;var m=h+u*ee(l+c*f);_.set(r*m*ee(g)/2,o*f,a*m*me(g)/2);var p=new T(r*ee(g)*ee(170*f-85)/2,o*(1/2+me(180*f-90)/2),a*me(g)*ee(180*f-90)/2);_=_.lerp(p,Math.pow(Math.abs(2*f-1),16))},n,s),d&&this.addJointSphere(d,0),this.name="LimbShape"}};var Ao=class extends jt{constructor(t){super(t,[0,15,0],[2,t.feminine?5:4,2,45,60,1,.2,0],Ie),this.minRot=new T(-45/2,-90/2,-60),this.maxRot=new T(45/2,90/2,50/2),this.name="Neck"}};var b1=new es().load("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABABAMAAABYR2ztAAAAGFBMVEX////Ly8v5+fne3t5GRkby8vK4uLi/v7/GbmKXAAAAZklEQVRIx2MYQUAQHQgQVkBtwEjICkbK3MAkQFABpj+R5ZkJKTAxImCFSSkhBamYVgiQrAADEHQkIW+iqiBCAfXjAkMHpgKqgyHgBiwBRfu4ECScYEZGvkD1JxEKhkA5OVTqi8EOAOyFJCGMDsu4AAAAAElFTkSuQmCC"),Ro=class extends ke{constructor(t,e){super(b1,Ce.HEAD,function(n,s,r){var o=Dn(n,s,[[.4,.9,0,1,-3],[0,1,0,.1,3],[0,1,.9,1,3],[1,1.05,.55,.85,-3],[1,1.05,.15,.45,-3],[.93,1.08,.4,.6,8],[0,.7,.05,.95,3],[-.2,.2,-.15,1.15,-6],[-.07,.07,.45,.55,20],[-.07,.01,.35,.55,10],[-.07,.01,.45,.65,10]]);n=360*n,s=180*s-90;var a=(1+(t?1:2)*me(n)*ee(s))/4;r.set(o*e.sx*ee(n)*ee(s),o*e.sy*me(n)*ee(s),(o+a)*e.sz*me(s))},32,32),this.name="HeadShape"}};var Co=class i extends jt{static SIZE={sx:3*1.5,sy:4*1.5,sz:2.5*1.5};constructor(t){super(t,[1,3+1.5,0],i.SIZE,Ro),this.minRot=new T(-45/2,-90/2,-60/2),this.maxRot=new T(45/2,90/2,50/2),this.name="Head"}get nod(){return-2*this.z}set nod(t){this.z=-t/2,this.parentJoint.z=-t/2}get tilt(){return-2*this.x}set tilt(t){this.x=-t/2,this.parentJoint.x=-t/2}get turn(){return 2*this.y}set turn(t){this.y=t/2,this.parentJoint.y=t/2}get posture(){return this.rotation.reorder("XYZ"),[_e(this.rotation.x),_e(this.rotation.y),_e(this.rotation.z)]}set posture(t){this.rotation.set(le(t[0]),le(t[1]),le(t[2]),"XYZ"),this.parentJoint.rotation.set(le(t[0]),le(t[1]),le(t[2]),"XYZ")}};var Bs=class extends jt{constructor(t,e){super(t,[-1,-3,4*e],[4,15,4,-70,220,1,.4,2],Ie),this.leftOrRight=e,this.imageWrapper.rotation.set(Math.PI,0,0),this.name="Leg"}biologicallyImpossibleLevel(){var t=0;this.image.updateWorldMatrix(!0);var e=this.getBumper(5,0,0);e.x<0&&(t+=-e.x),this.rotation.reorder("ZXY");var n=this.y;return n>60&&(t+=n-60),n<-60&&(t+=-60-n),t}get raise(){return this.z}set raise(t){this.z=t}get straddle(){return-this.leftOrRight*this.x}set straddle(t){this.x=-this.leftOrRight*t}get turn(){return-this.leftOrRight*this.y}set turn(t){this.y=-this.leftOrRight*t}};var zs=class extends jt{constructor(t){super(t,null,[4,14,4,-40,290,.65,.25,1.5],Ie),this.minRot=new T(0,0,0),this.maxRot=new T(0,0,150),this.name="Knee"}get bend(){return this.z}set bend(t){this.z=t}get posture(){return this.rotation.reorder("XYZ"),[_e(this.rotation.z)]}set posture(t){this.rotation.set(0,0,le(t[0]),"XYZ")}};var Io=class extends ke{constructor(t,e){super(null,Ce.PELVIS,function(n,s,r){var o=Dn(n,s,[[.6,.95,0,1,4],[.7,1,.475,.525,-13],[-.2,.3,0,.3,-4],[-.2,.3,-.3,0,-4]]);n=360*n-90,s=180*s-90,r.set(-1.5+o*e[0]*ee(n)*Math.pow(ee(s),.6),o*e[1]*me(n)*Math.pow(ee(s),.6),o*e[2]*me(s))},20,10),this.name="PelvisShape"}};var Po=class extends jt{constructor(t){super(t,null,[3,4,t.feminine?5.5:5],Io),this.minRot=new T(Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY),this.maxRot=new T(Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY),this.name="Pelvis"}recolor(t){typeof t=="string"&&(t=new Pt(t)),this.image.material.color=t}};var Lo=class extends ke{constructor(t,e){super(null,Ce.SHOES,function(n,s,r){var o=Dn(n,s,[[.6,1.1,.05,.95,1],[.6,.68,.35,.65,t?1.2:1e3]]);n=360*n,s=180*s-90,r.set((3*o-2)*e.sx*(ee(n)*ee(s)+(t?Math.pow(me(n+180),2)*ee(s)-1:0))-(t?0:2),e.sy*me(n)*ee(s)+2,e.sz*me(s))},24,12),t&&(this.add(new ke(null,Ce.LIMBS,function(n,s,r){var o=Dn(n,s,[[.6,1.1,.05,.95,.5]]);n=360*n,s=180*s-90,r.set(.3*(3*o-2)*e.sx*(ee(n)*ee(s)),.8*e.sy*me(n)*ee(s)+2,.6*e.sz*me(s))},12,12)),this.geometry.rotateZ(.4),this.children[0].rotation.set(0,0,.4)),this.rotation.z=-Math.PI/2,this.name="ShoeShape"}};var Vs=class i extends jt{static SIZE={sx:1,sy:4,sz:2};constructor(t){super(t,null,i.SIZE,Lo),this.leftOrRight=t.parentJoint.leftOrRight,this.minRot=new T(-25,-30,-70),this.maxRot=new T(25,30,80),this.name="Ankle"}get bend(){return-this.z}set bend(t){this.z=-t}get tilt(){return this.leftOrRight*this.x}set tilt(t){this.x=this.leftOrRight*t}get turn(){return this.leftOrRight*this.y}set turn(t){this.y=this.leftOrRight*t}};var ks=class extends jt{constructor(t,e){super(t,[0,14,e*(t.feminine?5:6)],[3.5,11,2.5,-90,360,.9,.2,1.5],Ie),this.leftOrRight=e,this.imageWrapper.rotation.set(0,0,Math.PI),this.name="Arm"}biologicallyImpossibleLevel(){var t=0;this.image.updateWorldMatrix(!0);var e=this.getBumper(0,15,-0*5*this.leftOrRight);e.z*this.leftOrRight<-3&&(t+=-3-e.z*this.leftOrRight),e.x<-7&&e.y>0&&(t=e.y),this.rotation.reorder("ZXY");var n=this.rotation.y*180/Math.PI,s=-90,r=90;return n>r&&(t+=n-r),n<s&&(t+=s-n),t}get raise(){return this.z}set raise(t){this.z=t}get straddle(){return-this.leftOrRight*this.x}set straddle(t){this.x=-this.leftOrRight*t}get turn(){return-this.leftOrRight*this.y}set turn(t){this.y=-this.leftOrRight*t}};var Hs=class extends jt{constructor(t){super(t,null,[2.5,11,2,-40,150,.5,.45,1.1],Ie),this.minRot=new T(0,0,0),this.maxRot=new T(0,0,150),this.name="Elbow"}get bend(){return this.z}set bend(t){this.z=t}get posture(){return this.rotation.reorder("XYZ"),[_e(this.rotation.z)]}set posture(t){this.rotation.set(0,0,le(t[0]),"XYZ")}};var Gs=class extends jt{constructor(t){super(t,null,[1,2.2,2.5,-90,120,.5,.3,1/2],Ie),this.leftOrRight=t.parentJoint.leftOrRight,this.imageWrapper.rotation.set(0,-this.leftOrRight*Math.PI/2,0),this.leftOrRight==-1?(this.minRot=new T(-20,-90,-90),this.maxRot=new T(35,90,90)):(this.minRot=new T(-35,-90,-90),this.maxRot=new T(20,90,90)),this.name="Wrist"}biologicallyImpossibleLevel(){var t=0,e=new T,n=new T,s=new T;this.matrixWorld.extractBasis(e,n,s);var r=new T,o=new T,a=new T;this.parentJoint.matrixWorld.extractBasis(r,o,a);var l=n.dot(o);l<0&&(t+=-l);var c=s.dot(a);return c<0&&(t+=-c),t}get bend(){return-this.leftOrRight*this.x}set bend(t){this.x=-this.leftOrRight*t}get tilt(){return this.leftOrRight*this.z}set tilt(t){this.z=this.leftOrRight*t}get turn(){return this.leftOrRight*this.y}set turn(t){this.y=this.leftOrRight*t}};var E1=new pi(1,2),ss=class extends jt{constructor(t,e,n){super(t,null,e,Ie),this.minRot=new T(0,0,-10),this.maxRot=new T(0,0,100),n>0&&(this.nail=new ue(E1,new Ze({color:Ce.NAILS})),this.nail.name="nail",this.nail.castShadow=!0,this.nail.receiveShadow=!0,this.nail.scale.set(.05,.2*n,.1*n),this.nail.position.set(e[0]/4.5,e[1]*.75,0),this.nail.rotation.set(0,0,.1),this.nail.recolor=function(s){typeof s=="string"&&(s=new Pt(s)),this.parent.nail.material.color=s},this.add(this.nail)),this.name="Phalange"}get bend(){return this.z}set bend(t){this.z=t}hide(t){super.hide(t),this.nail&&(this.nail.visible=!1)}show(t){super.show(t),this.nail&&(this.show.visible=!1)}};var He=class extends ss{constructor(t,e,n){var s=n==0,r=[1.1,.95,1,.95,.8][n],o=[1,.95,1,.95,.8][n],a=[1.5,1,1,1,1][n],l=[0,-20,-15,-25,-35][n]*e,c=[50,35,15,15,20][n]*e;super(t,[.8*o,.8*r*(s?1.4:1),.8*a,0,45,.3,.4,.25],0),this.position.x=[-.3,0,.15,.15,.03][n],this.position.y=[.5,2.2,2.3,2.2,2.1][n],this.position.z=[.8,.7,.225,-.25,-.7][n]*e,this.mid=new ss(this,[.6*o,.7*r*(s?1.1:1),.6*a,0,60,.3,.4,.15],0),this.tip=new ss(this.mid,[.5*o,.6*r*(s?1.1:1),.5*a,0,60,.3,.4,.1],a),this.leftOrRight=e,this.y=s?-this.leftOrRight*90:0,this.minRot=new T(Math.min(l,c),Math.min(this.y,2*this.y),s?-90:-10),this.maxRot=new T(Math.max(l,c),Math.max(this.y,2*this.y),s?45:120),this.mid.minRot=new T(0,0,0),this.mid.maxRot=new T(0,0,s?90:120),this.tip.minRot=new T(0,0,0),this.tip.maxRot=new T(0,0,s?90:120),this.name="Finger"}get bend(){return this.z}set bend(t){this.z=t}get straddle(){return-this.leftOrRight*this.x}set straddle(t){this.x=-this.leftOrRight*t}get turn(){return-this.leftOrRight*this.y}set turn(t){this.y=-this.leftOrRight*t}get posture(){return this.rotation.reorder("XYZ"),this.mid.rotation.reorder("XYZ"),this.tip.rotation.reorder("XYZ"),[_e(this.rotation.x),_e(this.rotation.y),_e(this.rotation.z),_e(this.mid.rotation.x),_e(this.mid.rotation.z),_e(this.tip.rotation.x),_e(this.tip.rotation.z)]}set posture(t){this.rotation.reorder("XYZ"),this.rotation.x=le(t[0]),this.rotation.y=le(t[1]),this.rotation.z=le(t[2]),this.mid.rotation.set(le(t[3]),0,le(t[4]),"XYZ"),this.tip.rotation.set(le(t[5]),0,le(t[6]),"XYZ")}};var Ws=class extends jt{constructor(t,e,n,s,r){super(null,null,{},null),this.finger_0=t,this.finger_1=e,this.finger_2=n,this.finger_3=s,this.finger_4=r,this.imageWrapper=this.finger_2.imageWrapper,this.name="Fingers"}get bend(){return this.finger_1.bend}set bend(t){this.finger_0.bend=t/2,this.finger_1.bend=t,this.finger_2.bend=t,this.finger_3.bend=t,this.finger_4.bend=t,this.finger_0.mid.bend=t/2,this.finger_1.mid.bend=t,this.finger_2.mid.bend=t,this.finger_3.mid.bend=t,this.finger_4.mid.bend=t,this.finger_0.tip.bend=t/2,this.finger_1.tip.bend=t,this.finger_2.tip.bend=t,this.finger_3.tip.bend=t,this.finger_4.tip.bend=t}recolor(t,e=t){this.finger_0.recolor(t,e),this.finger_1.recolor(t,e),this.finger_2.recolor(t,e),this.finger_3.recolor(t,e),this.finger_4.recolor(t,e),this.finger_0.mid.recolor(t,e),this.finger_1.mid.recolor(t,e),this.finger_2.mid.recolor(t,e),this.finger_3.mid.recolor(t,e),this.finger_4.mid.recolor(t,e),this.finger_0.tip.recolor(t,e),this.finger_1.tip.recolor(t,e),this.finger_2.tip.recolor(t,e),this.finger_3.tip.recolor(t,e),this.finger_4.tip.recolor(t,e)}hide(t){this.finger_0.hide(t),this.finger_1.hide(t),this.finger_2.hide(t),this.finger_3.hide(t),this.finger_4.hide(t),this.finger_0.mid.hide(t),this.finger_1.mid.hide(t),this.finger_2.mid.hide(t),this.finger_3.mid.hide(t),this.finger_4.mid.hide(t),this.finger_0.tip.hide(t),this.finger_1.tip.hide(t),this.finger_2.tip.hide(t),this.finger_3.tip.hide(t),this.finger_4.tip.hide(t)}show(t){this.finger_0.show(t),this.finger_1.show(t),this.finger_2.show(t),this.finger_3.show(t),this.finger_4.show(t),this.finger_0.mid.show(t),this.finger_1.mid.show(t),this.finger_2.mid.show(t),this.finger_3.mid.show(t),this.finger_4.mid.show(t),this.finger_0.tip.show(t),this.finger_1.tip.show(t),this.finger_2.tip.show(t),this.finger_3.tip.show(t),this.finger_4.tip.show(t)}};var Xs=class extends jt{constructor(t,e,n,s,r){super(null,null,{},null),this.nail_0=t.tip.nail,this.nail_1=e.tip.nail,this.nail_2=n.tip.nail,this.nail_3=s.tip.nail,this.nail_4=r.tip.nail,this.name="Nails"}recolor(t){this.nail_0.recolor(t),this.nail_1.recolor(t),this.nail_2.recolor(t),this.nail_3.recolor(t),this.nail_4.recolor(t)}};var No=new Ln,gc=class extends Error{constructor(t){super("Posture data version "+t+" is incompatible with the currently supported version "+7+"."),this.name="IncompatibleMannequinError"}},Do=class extends be{constructor(t,e=1){super(),this.name="Mannequin";let n=-1,s=1;this.rawHeight=1,this.feminine=t,this.body=new bo(t),this.pelvis=new Po(this.body),this.torso=new To(this.pelvis),this.neck=new Ao(this.torso),this.head=new Co(this.neck),this.l_leg=new Bs(this.pelvis,n),this.l_knee=new zs(this.l_leg),this.l_ankle=new Vs(this.l_knee),this.r_leg=new Bs(this.pelvis,s),this.r_knee=new zs(this.r_leg),this.r_ankle=new Vs(this.r_knee),this.l_arm=new ks(this.torso,n),this.l_elbow=new Hs(this.l_arm),this.l_wrist=new Gs(this.l_elbow),this.l_finger_0=new He(this.l_wrist,n,0),this.l_finger_1=new He(this.l_wrist,n,1),this.l_finger_2=new He(this.l_wrist,n,2),this.l_finger_3=new He(this.l_wrist,n,3),this.l_finger_4=new He(this.l_wrist,n,4),this.l_fingers=new Ws(this.l_finger_0,this.l_finger_1,this.l_finger_2,this.l_finger_3,this.l_finger_4),this.l_nails=new Xs(this.l_finger_0,this.l_finger_1,this.l_finger_2,this.l_finger_3,this.l_finger_4),this.r_arm=new ks(this.torso,s),this.r_elbow=new Hs(this.r_arm),this.r_wrist=new Gs(this.r_elbow),this.r_finger_0=new He(this.r_wrist,s,0),this.r_finger_1=new He(this.r_wrist,s,1),this.r_finger_2=new He(this.r_wrist,s,2),this.r_finger_3=new He(this.r_wrist,s,3),this.r_finger_4=new He(this.r_wrist,s,4),this.r_fingers=new Ws(this.r_finger_0,this.r_finger_1,this.r_finger_2,this.r_finger_3,this.r_finger_4),this.r_nails=new Xs(this.r_finger_0,this.r_finger_1,this.r_finger_2,this.r_finger_3,this.r_finger_4),this.add(this.body);var r=1.5/(.5+e);this.head.scale.set(r,r,r),this.head.position.y=dn.mapLinear(e,1.8,1.15,4.7,5.8),this.castShadow=!0,this.receiveShadow=!0,Je.add(this),this.updateMatrix(),this.updateWorldMatrix(),this.body.turn=-90,this.torso.bend=2,this.head.nod=-10,this.l_arm.raise=-5,this.r_arm.raise=-5,this.l_arm.straddle=7,this.r_arm.straddle=7,this.l_elbow.bend=15,this.r_elbow.bend=15,this.l_wrist.bend=5,this.r_wrist.bend=5,this.l_finger_0.straddle=-20,this.r_finger_0.straddle=-20,this.l_finger_0.bend=-15,this.l_finger_1.bend=10,this.l_finger_2.bend=10,this.l_finger_3.bend=10,this.l_finger_4.bend=10,this.l_finger_0.mid.bend=10,this.l_finger_1.mid.bend=10,this.l_finger_2.mid.bend=10,this.l_finger_3.mid.bend=10,this.l_finger_4.mid.bend=10,this.l_finger_0.tip.bend=10,this.l_finger_1.tip.bend=10,this.l_finger_2.tip.bend=10,this.l_finger_3.tip.bend=10,this.l_finger_4.tip.bend=10,this.r_finger_0.bend=-15,this.r_finger_1.bend=10,this.r_finger_2.bend=10,this.r_finger_3.bend=10,this.r_finger_4.bend=10,this.r_finger_0.mid.bend=10,this.r_finger_1.mid.bend=10,this.r_finger_2.mid.bend=10,this.r_finger_3.mid.bend=10,this.r_finger_4.mid.bend=10,this.r_finger_0.tip.bend=10,this.r_finger_1.tip.bend=10,this.r_finger_2.tip.bend=10,this.r_finger_3.tip.bend=10,this.r_finger_4.tip.bend=10,this.updateMatrixWorld(!0),this.stepOnGround(),this.scale.setScalar(e/this.rawHeight),this.stepOnGround()}get bend(){return-this.body.z}set bend(t){this.body.z=-t}get tilt(){return this.body.x}set tilt(t){this.body.x=t}get turn(){return this.body.y}set turn(t){this.body.y=t}get posture(){var t=[[Number(this.body.position.x.toFixed(1)),Number(this.body.position.y.toFixed(1)),Number(this.body.position.z.toFixed(1))],this.body.posture,this.torso.posture,this.head.posture,this.l_leg.posture,this.l_knee.posture,this.l_ankle.posture,this.r_leg.posture,this.r_knee.posture,this.r_ankle.posture,this.l_arm.posture,this.l_elbow.posture,this.l_wrist.posture,this.l_finger_0.posture,this.l_finger_1.posture,this.l_finger_2.posture,this.l_finger_3.posture,this.l_finger_4.posture,this.r_arm.posture,this.r_elbow.posture,this.r_wrist.posture,this.r_finger_0.posture,this.r_finger_1.posture,this.r_finger_2.posture,this.r_finger_3.posture,this.r_finger_4.posture];return{version:7,data:t}}set posture(t){if(t.version!=7)throw new gc(t.version);var e=0;this.body.position.set(...t.data[e++]),this.body.posture=t.data[e++],this.torso.posture=t.data[e++],this.head.posture=t.data[e++],this.l_leg.posture=t.data[e++],this.l_knee.posture=t.data[e++],this.l_ankle.posture=t.data[e++],this.r_leg.posture=t.data[e++],this.r_knee.posture=t.data[e++],this.r_ankle.posture=t.data[e++],this.l_arm.posture=t.data[e++],this.l_elbow.posture=t.data[e++],this.l_wrist.posture=t.data[e++],this.l_finger_0.posture=t.data[e++],this.l_finger_1.posture=t.data[e++],this.l_finger_2.posture=t.data[e++],this.l_finger_3.posture=t.data[e++],this.l_finger_4.posture=t.data[e++],this.r_arm.posture=t.data[e++],this.r_elbow.posture=t.data[e++],this.r_wrist.posture=t.data[e++],this.r_finger_0.posture=t.data[e++],this.r_finger_1.posture=t.data[e++],this.r_finger_2.posture=t.data[e++],this.r_finger_3.posture=t.data[e++],this.r_finger_4.posture=t.data[e++]}get postureString(){return JSON.stringify(this.posture)}set postureString(t){this.posture=JSON.parse(t)}stepOnGround(){this.position.y=0,this.updateMatrixWorld(!0),No.setFromObject(this,!0),this.position.y=-No.min.y+-.7-.01,this.rawHeight=No.max.y-No.min.y,this.updateMatrixWorld(!0)}recolor(t,e,n,s,r,o,a){t&&this.head.recolor(t),e&&(this.l_ankle.recolor(e),this.r_ankle.recolor(e)),n&&this.pelvis.recolor(n),o&&this.torso.recolor(o,s),a&&this.l_nails.recolor(a),r&&(this.l_leg.recolor(r,s),this.l_knee.recolor(r,s),this.l_fingers.recolor(r,s),this.l_arm.recolor(r,s),this.l_elbow.recolor(r,s),this.l_wrist.recolor(r,s),this.r_leg.recolor(r,s),this.r_knee.recolor(r,s),this.r_fingers.recolor(r,s),this.r_arm.recolor(r,s),this.r_elbow.recolor(r,s),this.r_wrist.recolor(r,s))}};var ie=(...i)=>new T(...i),Js=ie(0,1,0),T1=ie(0,0,1),an=i=>i.getWorldPosition(ie()),Fo=new Zr({antialias:!0,alpha:!0}),pn=Fo.domElement,Ys=new $i(-1,1,1,-1,.01,20),Mu=new Os(16774113,2.25);Mu.position.set(3,5,4);Je.add(Mu,new uo(16777215,9874125,1.54));var qt=new Do(!1,1.75),Pe=qt.l_wrist,rs=qt.l_elbow,ko="#fa7629",_c="#00a38e",$n="#234769",qo="#ffc092",A1="#3962bb";qt.recolor(qo,$n,$n,$n,qo,_c,qo);qt.traverse(i=>{if(i.isMesh)for(let t of[i.material].flat())t.map=null});for(let i of["l_","r_"])qt[i+"leg"].recolor($n,$n),qt[i+"knee"].recolor($n,$n),qt[i+"fingers"].bend=5;Pe.recolor("#ffb371",ko);var js=ex===6||ex===8,Su=ex===7||ex===9,mn=ex===1||ex===2,Ho=js||Su,bu=new Os(12778239,1.5);bu.position.set(-3,2,-4);Je.add(bu);fc(Pe,ex===3?"ball":[5,7,9].includes(ex)?"bar":js?"flat":"open");var R1=fc(qt.r_wrist,"flat",mn);for(let i of["l_","r_"])$s(.76,i==="r_"&&mn?"#70b4ed":qo,qt[i+"wrist"]).scale.set(1.02,1.07,.83);var Eu=fn(new di(.91,.88,.38,40),ko,Pe);Eu.scale.z=.74;Eu.position.y=-.09;function fn(i,t,e=Je){let n=new ue(i,new Ze({color:t,roughness:.56}));return e.add(n),n}function $s(i,t,e){return fn(new ro(i,32,22),t,e)}function Uo(i,t,e,n,s,r,o){let a=fn(new ui(n,s,r),o);return a.position.set(i,t,e),a}function vc(i,t){let e=fn(new di(i,i,1,24),t);return(n,s)=>{let r=s.clone().sub(n);e.position.lerpVectors(n,s,.5),e.scale.y=r.length(),e.quaternion.setFromUnitVectors(Js,r.normalize())}}function vu(i){let t=new fo(Js,ie(),.1,i,.02,.015);Je.add(t),t.line.visible=!1;let e=vc(.0033,i);return(n,s,r)=>{s.normalize(),t.position.copy(n),t.setDirection(s),t.setLength(r,.023,.02),e(n,n.clone().addScaledVector(s,r-.019))}}var Go=fn(new ji(.88,.045,10,40),ko,Pe);Go.rotation.x=Math.PI/2;Go.scale.y=.78;Go.position.y=.1;var xc=[["\uC5C4\uC9C0 \uCABD\uC73C\uB85C \uC0B4\uC9DD \uD3B4\uAE30","\uC0C8\uB07C\uC190\uAC00\uB77D \uCABD\uC73C\uB85C \uAD7D\uD788\uAE30","\uB300\uAC01\uC120\uC744 \uB530\uB77C \uB3CC\uC544\uC624\uAE30"],["\uC5C4\uC9C0 \uCABD \uC544\uB798\uD314\uC5D0 \uC624\uB978\uC190 \uB300\uAE30","\uB3CC\uB9AC\uB824\uB294 \uD798\uB9CC \uC8FC\uACE0 \uC6C0\uC9C1\uC784 \uB9C9\uAE30","\uD798 \uD480\uAE30 \xB7 \uC911\uB9BD \uC720\uC9C0"],["\uC190\uB4F1\uC758 \uC57D\uC9C0\xB7\uC18C\uC9C0 \uCABD \uBC1B\uCE58\uAE30","\uC190\uB4F1 \uBC14\uAE65\uCABD\uC73C\uB85C \uD798\uB9CC \uC8FC\uAE30","\uD798 \uD480\uAE30 \xB7 \uC911\uB9BD \uC720\uC9C0"],["\uACF5 \uC7A1\uAE30 \xB7 \uC5C4\uC9C0 \uCABD\uC73C\uB85C \uD3B4\uAE30","\uACF5\uACFC \uC190\uBAA9\uC744 \uB300\uAC01\uC120\uC73C\uB85C \uC774\uB3D9","\uCC9C\uCC9C\uD788 \uB418\uB3CC\uB9AC\uAE30"],["\uC544\uB798\uD314 \uACE0\uC815 \xB7 \uC190\uBAA9 \uC911\uB9BD","\uC0C8\uB07C\uC190\uAC00\uB77D \uCABD\uC73C\uB85C \uC0B4\uC9DD \uD3B4\uAE30","\uC911\uB9BD\uC73C\uB85C \uCC9C\uCC9C\uD788 \uBCF5\uADC0"],["\uB9C9\uB300 \uC138\uC6B0\uAE30 \xB7 \uC544\uB798\uD314 \uACE0\uC815","\uB9C9\uB300 \uB05D\uC758 \uD754\uB4E4\uB9BC \uC870\uC808","\uD754\uB4E4\uB9BC \uC904\uC774\uAE30"],["\uBCBD\uC758 \uACF5\uC5D0 \uC190 \uB300\uAE30","\uACF5\uC744 \uACE0\uC815\uD558\uACE0 \uAC00\uBCCD\uAC8C \uC9C0\uC9C0","\uCCB4\uC911\uC744 \uB4A4\uB85C \uD68C\uC218"],["\uC624\uB978\uCABD \uACE8\uBC18 \uC55E\uC5D0\uC11C \uC2DC\uC791","\uC67C\uCABD \uC704 \uB300\uAC01\uC120\uC73C\uB85C \uD3BC\uCE58\uAE30","\uAC19\uC740 \uACBD\uB85C\uB85C \uB0B4\uB9AC\uAE30"],["\uC5B4\uAE68\uB108\uBE44\uB85C \uBCBD \uC9DA\uAE30","\uBAB8\uD1B5\uC744 \uACE7\uAC8C \uC720\uC9C0\uD558\uBA70 \uC811\uADFC","\uBCBD\uC744 \uBC00\uC5B4 \uB3CC\uC544\uC624\uAE30"],["\uC624\uB978\uBC1C \uCABD\uC5D0\uC11C \uBC34\uB4DC \uC7A1\uAE30","\uC67C\uCABD \uC704\uB85C \uB300\uAC01\uC120 \uB2F9\uAE30\uAE30","\uC7A5\uB825\uC744 \uC870\uC808\uD558\uBA70 \uBCF5\uADC0"]][ex],as=ie(),gn,Un,Ks,Qs,ls;if(!Ho){Je.attach(rs),Je.remove(qt),rs.rotation.set(0,0,0);let i=Pe.position.y*rs.scale.y;rs.position.set(0,-i,0);let t=new be;Je.add(t),t.add(rs);let e=mn||ex===4||ex===5;if(t.rotation.z=e?-Math.PI/2:0,as.set(e?-.012:0,e?0:-.065,0),gn=ex===2||ex===4?2.45:e?.51:-.88,Un=e?.4:.23,Ks=e?.255:.3,Qs=e?.39:.35,as.y=e?0:.026,ex===0||ex===3||ex===4){if(ex===3){qt.l_fingers.bend=34;let o=$s(1.28,"#c44550",Pe);o.position.set(.01,2.16,1.68);for(let a of[-.48,.48]){let l=fn(new ji(1.196,.024,8,48),"#ffb394",o);l.position.z=a,l.rotation.y=.3,l.position.x=a*.3}qt.l_finger_0.bend=27}let n=[],s=$s(.007,"#8bffdf"),r=o=>(ex===4?Pe.rotation.set(-.29*o,0,-.15*o):Pe.rotation.set(-.32+.64*o,0,.22-.5*o),Pe.localToWorld(ie(0,ex===3?4.5:5.25,0)));for(let o=0;o<=32;o++)n.push(r(o/32));fn(new qs(new Qi(n),32,.002,8,!1),"#48dbc2"),ls=o=>s.position.copy(r(o))}else if(mn){let n=qt.r_elbow;Je.attach(n),qt.r_fingers.recolor("#75b4e3","#75b4e3"),qt.r_wrist.recolor("#75b4e3",A1),qt.r_fingers.bend=4;let s=ex===1?ie(-.042,.027,.015):ie(.048,-.012,-.011),r=ex===1?ie(-.25,.76,-.6).normalize():ie(-.12,.75,.65).normalize();n.quaternion.setFromUnitVectors(Js,r),n.position.set(0,0,0);let o=qt.r_wrist.localToWorld(R1);n.position.copy(s).sub(o);let a=vu(16745254),l=vu(4632063),c=ex===1?ie(0,0,1):ie(0,-.52,-.86);if(ex===1){let h=[];for(let u=0;u<=26;u++){let d=u/26*2-1;h.push(ie(-.113,.078*Math.cos(d),.078*Math.sin(d)))}fn(new qs(new Qi(h),28,.003,8,!1),ko)}ls=h=>{let u=.045+.05*h;a(ex===1?ie(-.113,.045,.065):ie(.11,-.025,-.027),ex===1?ie(0,-.85,.53):c.clone(),u),l(s.clone().add(ie(.004,.018,0)).addScaledVector(c,.114),c.clone().negate(),u),Go.material.emissive.setRGB(h*.45,h*.13,0)}}else{qt.l_fingers.bend=55;let n=Pe.localToWorld(ie(0,2.13,1.03)),s=Array.from({length:24},(r,o)=>vc(.016,o<7?"#982e47":"#cf4151"));as.set(-.022,.123,0),Ks=.46,Qs=.42,gn=-.67,ls=(r,o)=>{let a=n.clone().addScaledVector(Js,-.068),l=Math.sin(o*8*Math.PI)*.057*r;s.forEach((c,h)=>{let u=(h+1)/s.length,d=n.clone().add(ie(l*u*u,.38*u-.068,0));c(a,d),a=d})}}}if(Ho){let n=function(a,l,c){let h=l.clone().normalize(),u=h.clone().cross(c).normalize(),d=u.clone().cross(h),f=new sn().setFromRotationMatrix(new Qt().makeBasis(u,h,d));a.quaternion.copy(a.parent.getWorldQuaternion(new sn).invert().multiply(f))},s=function(a,l,c,h,u){let d=qt[a+"arm"],f=qt[a+"elbow"],g=qt[a+"wrist"],_=an(d),m=l.clone().sub(_),p=Math.min(m.length(),t+e-.001);m.normalize();let S=(p*p+t*t-e*e)/(2*p),y=Math.sqrt(Math.max(0,t*t-S*S)),x=_.clone().addScaledVector(m,S).addScaledVector(c.addScaledVector(m,-c.dot(m)).normalize(),y);n(d,_.clone().sub(x),u),n(f,l.clone().sub(x),u),n(g,h||l.clone().sub(x),u)},i=qt.position.clone(),t=an(qt.l_elbow).distanceTo(an(qt.l_arm)),e=an(Pe).distanceTo(an(rs));qt.body.rotation.set(0,-Math.PI/2,0,"YXZ"),qt.torso.rotation.set(0,0,0),qt.l_arm.rotation.set(0,0,0),qt.r_arm.rotation.set(0,0,0),qt.head.nod=0;let r=an(qt.l_leg),o=an(qt.l_arm);if(js){let a=ex===6,l=o.z+t+e-.013,c=l+(a?.366:.021),h=o.y-.09,u=Uo(0,o.y,c+.018,1.29,1.23,.038,"#8cbacd");u.material.transparent=!0,u.material.opacity=.16,u.material.depthWrite=!1;for(let f=-2;f<=2;f++)Uo(0,o.y+.21*f,c,1.29,.002,.002,"#aecbd8");if(a){let f=$s(.175,"#218d9f");f.position.set(o.x,h+.058,c-.175);for(let g=-4;g<=4;g++){let _=Math.sqrt(.030624999999999996-(g*.032)**2),m=fn(new ji(_,.0012,6,52),"#137383",f);m.rotation.x=Math.PI/2,m.position.y=g*.032}}let d=an(qt.l_ankle);as.set(0,h-.12,c*.34),gn=1.9,Un=.13,Ks=1.29,Qs=1.54,ls=f=>{qt.position.copy(i),qt.body.rotation.z=-(a?.035:.068)*f,qt.position.add(d.clone().sub(an(qt.l_ankle)));for(let g of a?["l_"]:["l_","r_"]){let _=g==="l_"?1:-1;s(g,ie(o.x*_,h,l),ie(.95*_,-1,0),Js,T1)}}}else{qt.l_leg.raise=qt.r_leg.raise=90,qt.l_knee.bend=qt.r_knee.bend=90,Uo(0,r.y-.09,r.z+.1,.52,.04,.4,"#598ba6");for(let c of[-1,1])Uo(.22*c,r.y-.32,r.z+.1,.03,.45,.03,"#547488");let a=an(qt.r_ankle).add(ie(0,-.04,.08)),l=ex===9?vc(.012,_c):null;if(qt.l_fingers.bend=58,!l){let c=fn(new di(.43,.43,4,16),$n,Pe);c.position.set(0,2,1),c.rotation.z=Math.PI/2;for(let h of[-1,1])$s(.84,_c,Pe).position.set(2*h,2,1)}as.set(.09,r.y+.16,.08),gn=.31,Un=.09,Ks=1.85,Qs=1.62,ls=c=>{let h=ie(-.32+.7*c,-.33+.65*c,.28+.22*Math.sin(c*Math.PI));h.setLength(Math.min(h.length(),.56)),s("l_",o.clone().add(h),ie(.84,-1,-.25),null,ie(-1+.8*c,.16,1)),qt.head.turn=-16+35*c,l&&l(a,Pe.localToWorld(ie(0,2.13,1.03)))}}}var yc=[gn,Un],C1=js?[1.2,.55]:Su?[-.84,.21]:mn?[ex===1?-.65:3.64,.8]:ex===4?[1.54,.75]:ex===5?[.89,.25]:[.73,.05],Oo=0,cs=1;function us(){let i=pn.clientWidth/Math.max(1,pn.clientHeight),t=Math.max(Ks,Qs/i)/cs;Object.assign(Ys,{top:t/2,bottom:-t/2,left:-t*i/2,right:t*i/2});let e=as.clone();cs>1&&(Ho?e.lerp(an(Pe),js?.67:.55):ex===5?e.set(.014,.041,0):mn||e.lerp(Pe.localToWorld(ie(0,1.6,0)),.75)),Ys.position.setFromSphericalCoords(5,Math.PI/2-Un,gn).add(e),Ys.lookAt(e),Ys.updateProjectionMatrix(),Fo.render(Je,Ys)}var Bo=mn?5500:ex===5?6500:7e3,Mc=mn&&config.has("hold");function Sc(i){Mc&&(i=.49),el("seek").value=Math.round(i*1e3);let t=dn.clamp((i-.12)/.37,0,1)-dn.clamp((i-.61)/.37,0,1),e=.5-.5*Math.cos(Math.PI*t);ls(e,i);let n=i<.12?0:i<.61?1:2;el("cue").textContent!==xc[n]&&(el("part").textContent=["\uC900\uBE44",mn?"\uD798 \uBC29\uD5A5":"\uB3D9\uC791",mn?"\uC774\uC644":"\uBCF5\uADC0"][n],el("cue").textContent=xc[n]),us()}el("image").hidden=!0;el("image").style.display="none";document.querySelector("main").append(pn);function wu(){Fo.setPixelRatio(Math.min(2,devicePixelRatio)),Fo.setSize(pn.clientWidth,pn.clientHeight,!1),us()}var xi=null;pn.onpointerdown=i=>{pn.setPointerCapture(i.pointerId),xi=[i.clientX,i.clientY,gn,Un]};pn.onpointermove=i=>{xi&&(gn=xi[2]-(i.clientX-xi[0])*.011,Un=dn.clamp(xi[3]+(i.clientY-xi[1])*.011,-1.43,1.43),us())};pn.onlostpointercapture=()=>xi=null;el("zoom").onclick=()=>{cs=cs===1?Ho?1.82:1.48:1,el("zoom").textContent=cs===1?"\uD655\uB300":"\uCD95\uC18C",us()};el("angle").onclick=()=>{Oo=(Oo+1)%3,[gn,Un]=[yc,C1,[yc[0]+Math.PI,.28]][Oo],us()};el("reset").onclick=()=>{Oo=0,[gn,Un]=yc,cs=1,el("zoom").textContent="\uD655\uB300",us()};var os=config.get("speed")==="0.5"?.5:1,zo=0,Zs=0,hs=matchMedia("(prefers-reduced-motion:reduce)").matches,Vo=!1;el("seek").oninput=i=>{hs=!0,zo=Bo*Number(i.target.value)/1e3,Wo(),Sc(zo/Bo)};function Wo(){el("play").textContent=hs||Vo?"\uC7AC\uC0DD":"\uC815\uC9C0",el("play").disabled=Vo,Zs=0}el("play").onclick=()=>{hs=!hs,Wo()};el("speed").textContent=os+"\xD7";el("speed").onclick=()=>{os=os===1?.5:1,el("speed").textContent=os+"\xD7",parent.postMessage({pace:os},location.origin)};addEventListener("message",i=>{i.source===parent&&i.origin===location.origin&&typeof i.data?.paused=="boolean"&&(Vo=i.data.paused,Wo())});addEventListener("resize",wu);function Tu(i){!Mc&&!hs&&!Vo&&!document.hidden&&i-Zs>=16&&(Zs&&(zo+=Math.min(150,i-Zs)*os),Zs=i,Sc(zo%Bo/Bo)),requestAnimationFrame(Tu)}Mc&&(el("play").hidden=el("speed").hidden=el("seek").hidden=!0,document.body.classList.add("still"),xc[1]="\uC190\uBAA9 \uACE0\uC815 \xB7 \uD0C0\uC774\uBA38\uC5D0 \uB9DE\uCDB0 \uD798 \uC720\uC9C0");Wo();wu();Sc(0);pn.addEventListener("webglcontextlost",()=>{hs=!0,el("image").style.display="block",fallback()});parent.postMessage({tfReady:!0},location.origin);requestAnimationFrame(Tu);
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
